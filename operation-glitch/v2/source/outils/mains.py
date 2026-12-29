# Fabrique les deux mains animÃ©es : blender -b --factory-startup --python mains.py -- <cibles.json> <dossier glb source> <dossier sortie> <main>
# 1. reconstruit un squelette hiÃ©rarchique  2. rÃ©sout chaque doigt par cinÃ©matique inverse (IK) avec limites
# 3. enregistre un clip par touche          4. mesure oÃ¹ la pulpe du doigt se pose, puis exporte en GLB
import bpy, json, sys, math
from mathutils import Vector, Matrix

cib, src, out, main = sys.argv[sys.argv.index("--") + 1:]
C = json.load(open(cib, encoding="utf-8"))
gauche = main == "gauche"
FING = ["thumb", "index-finger", "middle-finger", "ring-finger", "pinky-finger"]
SEG = {f: ([f + "-metacarpal", f + "-phalanx-proximal", f + "-phalanx-distal"] if f == "thumb" else
           [f + "-metacarpal", f + "-phalanx-proximal", f + "-phalanx-intermediate", f + "-phalanx-distal"]) for f in FING}

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=f"{src}/{'left' if gauche else 'right'}.glb")
old = next(o for o in bpy.data.objects if o.type == "ARMATURE")
mesh = next(o for o in bpy.data.objects if o.type == "MESH" and "hand" in o.name.lower())
J = {b.name: (old.matrix_world @ b.head_local).copy() for b in old.data.bones}
V = [(mesh.matrix_world @ v.co).copy() for v in mesh.data.vertices]

# repÃ¨re du jeu : X Ã  droite, Y vers l'Ã©cran, Z en haut, paume vers le bas
A = Matrix(((0, 1, 0), (0, 0, -1), (-1, 0, 0))) if gauche else Matrix(((0, -1, 0), (0, 0, -1), (1, 0, 0)))
s = -1 if gauche else 1
R = Matrix.Rotation(math.radians(C["pose"]["yaw"] * s), 3, "Z") @ Matrix.Rotation(math.radians(C["pose"]["pitch"]), 3, "X") @ Matrix.Rotation(math.radians(C["pose"]["roll"] * s), 3, "Y") @ A
pivot = R @ J["middle-finger-phalanx-proximal"]
home_mid = Vector(C["maisons"][main]["middle-finger"]) / 1000
T = Vector((home_mid.x + s * C["pose"]["dx"] / 1000, home_mid.y - C["pose"]["recul"] / 1000, C["pose"]["haut"] / 1000)) - pivot
J = {k: R @ p + T for k, p in J.items()}
V = [R @ p + T for p in V]

groups = {g.index: g.name for g in mesh.vertex_groups}
def poids(v, names): return sum(g.weight for g in mesh.data.vertices[v].groups if groups[g.group] in names)
# pulpe : le point de peau qui touche la touche
PULPE = {}
for f in FING:
    d, t = J[f + "-phalanx-distal"], J[f + "-tip"]
    way = ((t - d).normalized() * 0.7 + Vector((0, 0, -1)) * 0.72)
    ids = [i for i in range(len(V)) if poids(i, {f + "-phalanx-distal", f + "-tip"}) > 0.6]
    PULPE[f] = max(ids, key=lambda i: V[i].dot(way))

for f in FING:  # le groupe Â« tip Â» rejoint la derniÃ¨re phalange
    a, b = mesh.vertex_groups[f + "-phalanx-distal"], mesh.vertex_groups[f + "-tip"]
    for v in mesh.data.vertices:
        w = sum(g.weight for g in v.groups if g.group in (a.index, b.index))
        if w: a.add([v.index], w, "REPLACE")
for f in FING: mesh.vertex_groups.remove(mesh.vertex_groups[f + "-tip"])
groups = {g.index: g.name for g in mesh.vertex_groups}

for o in list(bpy.data.objects):
    if o is not mesh: bpy.data.objects.remove(o, do_unlink=True)
for m in list(mesh.modifiers): mesh.modifiers.remove(m)
mesh.parent = None; mesh.matrix_world = Matrix.Identity(4)
for i, v in enumerate(mesh.data.vertices): v.co = V[i]
mesh.data.update(); mesh.name = "peau"

arm = bpy.data.objects.new("main", bpy.data.armatures.new("main"))
bpy.context.scene.collection.objects.link(arm)
bpy.context.view_layer.objects.active = arm; arm.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
eb = arm.data.edit_bones
up = (R @ A.inverted() @ Vector((0, 0, 1))).normalized()
w = eb.new("wrist"); w.head = J["wrist"]; w.tail = J["middle-finger-metacarpal"]; w.align_roll(up)
for f in FING:
    par = w
    for i, n in enumerate(SEG[f]):
        b = eb.new(n); b.head = J[n]
        b.tail = J[SEG[f][i + 1]] if i + 1 < len(SEG[f]) else V[PULPE[f]]
        b.parent = par; par = b
        if f == "thumb":  # l'axe de pliage du pouce est penchÃ© vers la paume
            b.align_roll((up + Vector((s, 0, 0)) * -1.1).normalized())
        else: b.align_roll(up)
bpy.ops.object.mode_set(mode="POSE")
mod = mesh.modifiers.new("squelette", "ARMATURE"); mod.object = arm; mesh.parent = arm

LIM = {0: ((-85, 12), (-18, 18)), 1: ((-105, -4), None), 2: ((-65, -8), None)}
DEPART = (-18, -42, -22)  # courbure naturelle : le calcul part de la et s'en eloigne le moins possible
tgt = {}
for f in FING:
    ch = SEG[f][-3:]
    for i, n in enumerate(ch):
        p = arm.pose.bones[n]; p.rotation_mode = "QUATERNION"
        p.lock_ik_y = True; p.use_ik_limit_x = True
        (a, b), z = LIM[i]
        if f == "thumb": (a, b), z = (((-80, 80), (-80, 80)), ((-45, 0), None), ((-60, 0), None))[i]
        p.ik_min_x, p.ik_max_x = math.radians(a), math.radians(b)
        if z: p.use_ik_limit_z = True; p.ik_min_z, p.ik_max_z = math.radians(z[0]), math.radians(z[1])
        else: p.lock_ik_z = True
        p.ik_stiffness_x = (0.0, 0.3, 0.4)[i]
        p.rotation_quaternion = Matrix.Rotation(math.radians((0, -15, -25)[i] if f == "thumb" else DEPART[i]), 4, "X").to_quaternion()
        if i == 0: p.ik_stiffness_z = 0.35
    e = bpy.data.objects.new("cible-" + f, None); bpy.context.scene.collection.objects.link(e); tgt[f] = e
    k = arm.pose.bones[ch[-1]].constraints.new("IK"); k.target = e; k.chain_count = 3; k.iterations = 500
    e.location = Vector(C["maisons"][main][f]) / 1000

bones = [b.name for b in arm.data.bones]
def solve():
    bpy.context.view_layer.update()
    r = {}
    for n in bones:
        p = arm.pose.bones[n]
        r[n] = (p.bone.convert_local_to_pose(p.matrix, p.bone.matrix_local, parent_matrix=p.parent.matrix, parent_matrix_local=p.parent.bone.matrix_local, invert=True)
                if p.parent else p.bone.convert_local_to_pose(p.matrix, p.bone.matrix_local, invert=True)).to_quaternion()
    return r
def pulpe(f):
    return arm.matrix_world @ arm.pose.bones[SEG[f][-1]].tail

lisse = lambda x: x * x * (3 - 2 * x)
def chemin(h, k, voyage, t):  # position de la pulpe au temps t (en images)
    a, b, c, d, e = C["temps"]
    lift = (2 if h.z > 0 else 9 if voyage else 6) / 1000
    if t <= a: return h
    if t <= b:
        x = lisse((t - a) / (b - a)); return h.lerp(k, x) + Vector((0, 0, lift * math.sin(math.pi * min(1, x * 0.93)) + 0.0005))
    if t <= c: return k + Vector((0, 0, 0.002 * (1 - lisse((t - b) / (c - b))) - C["course"] / 1000 * lisse((t - b) / (c - b))))
    if t <= d: return k + Vector((0, 0, -C["course"] / 1000 * (1 - lisse((t - c) / (d - c)))))
    if t <= e:
        x = lisse((t - d) / (e - d)); return k.lerp(h, x) + Vector((0, 0, lift * 0.75 * math.sin(math.pi * x)))
    return h

# le vrai point de contact dépend de la pose : on cherche la peau la plus basse, on recommence trois fois
for tour in range(4):
    bpy.context.view_layer.update()
    nouv = {}
    for f in FING:
        p = arm.pose.bones[SEG[f][-1]]
        bas = (p.matrix.to_3x3() @ p.bone.matrix_local.to_3x3().inverted()).inverted() @ Vector((0, 0, -1))
        ids = [i for i in range(len(V)) if poids(i, {SEG[f][-1]}) > 0.6]
        nouv[f] = V[max(ids, key=lambda i: V[i].dot(bas))]
    if tour == 3: break
    bpy.ops.object.mode_set(mode="EDIT")
    for f in FING:
        b = arm.data.edit_bones[SEG[f][-1]]; z = b.z_axis.copy(); b.tail = nouv[f]; b.align_roll(z)
    bpy.ops.object.mode_set(mode="POSE")
repos = solve(); base = {f: pulpe(f) for f in FING}
angles = {f: [round(-math.degrees(repos[n].to_euler().x)) for n in SEG[f][-3:]] for f in FING}
poignet = round(min((arm.pose.bones["wrist"].matrix @ arm.pose.bones["wrist"].bone.matrix_local.inverted() @ V[i]).z for i in range(len(V)) if poids(i, {"wrist"}) > 0.5) * 1000, 1)
rap = {"maison": {f: round((base[f] - tgt[f].location).length * 1000, 2) for f in FING}, "touches": {}, "angles": angles, "poignet_bas_mm": poignet}
clips = {}
fin = C["temps"][-1] + 4
for t in C["touches"]:
    if t["main"] != main: continue
    f = t["os"]; h = Vector(C["maisons"][main][f]) / 1000; k = Vector(t["pos"]) / 1000
    fr, pire, bouge = [], 0, 0
    for i in range(fin + 1):
        tgt[f].location = chemin(h, k, not t["maison"], i)
        fr.append(solve())
        pire = max(pire, (pulpe(f) - tgt[f].location).length * 1000)
        bouge = max(bouge, max((pulpe(g) - base[g]).length for g in FING if g != f) * 1000)
        if i == C["temps"][2]:
            p = pulpe(f); ecart = (Vector((p.x, p.y)) - Vector((k.x, k.y))).length * 1000
    tgt[f].location = h
    clips[t["id"]] = fr
    rap["touches"][t["id"]] = {"doigt": f, "ecart_mm": round(ecart, 2), "pire_ik_mm": round(pire, 2), "autres_doigts_mm": round(bouge, 3)}

for p in arm.pose.bones:
    for c in list(p.constraints): p.constraints.remove(c)
bpy.context.scene.render.fps = 30
ad = arm.animation_data_create()
clips = {"repos": [repos, repos], **clips}
for nom, fr in clips.items():
    act = bpy.data.actions.new(nom); ad.action = act
    for i, pose in enumerate(fr):
        for n in bones:
            p = arm.pose.bones[n]; p.rotation_mode = "QUATERNION"
            q = pose[n].copy()
            if i and q.dot(fr[i - 1][n]) < 0: q.negate()
            p.rotation_quaternion = q; p.keyframe_insert("rotation_quaternion", frame=i)
    ad.action = None
    tr = ad.nla_tracks.new(); tr.name = nom
    st = tr.strips.new(nom, 0, act); st.name = nom
    if hasattr(st, "action_slot") and st.action_slot is None and act.slots: st.action_slot = act.slots[0]
    tr.mute = False
for n in bones: arm.pose.bones[n].rotation_quaternion = repos[n]
for e in tgt.values(): bpy.data.objects.remove(e, do_unlink=True)
bpy.ops.object.mode_set(mode="OBJECT")
mesh.data.materials.clear(); mesh.data.materials.append(bpy.data.materials.new("peau"))
bpy.ops.export_scene.gltf(filepath=f"{out}/{main}.glb", export_format="GLB", export_yup=True, export_skins=True, export_animations=True,
                          export_animation_mode="NLA_TRACKS", export_force_sampling=True, export_optimize_animation_size=True, export_def_bones=False)
print("RAPPORT " + main + " " + json.dumps(rap))
