#!/usr/bin/env python3
"""Makes the game's sounds out of real recordings (nothing is synthesized).
   Recordings: 0 A.D., Copyright (C) 2009 Wildfire Games, CC BY-SA 3.0 (see CREDITS.md). No music, no instruments.
   python3 make.py <folder binaries/data/mods/public/audio of 0 A.D.> <work folder>   -> sounds.mp3, loops.mp3, map.json next to this file"""
import sys, os, subprocess, json, glob
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve

A, W = sys.argv[1], sys.argv[2]; SR = 44100; R = np.random.default_rng(7)
os.makedirs(W, exist_ok=True)

# ---------------------------------------------------------------- small tools
_c = {}
def rec(p):
    if p not in _c:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{A}/{p}.ogg', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
        x = np.frombuffer(r.stdout, dtype=np.float32).astype(np.float64); x = x - x.mean(); _c[p] = x / (np.abs(x).max() + 1e-9)
    return _c[p].copy()
def sos(kind, f, o=2): return butter(o, np.array(f) / (SR / 2), kind, output='sos')
def lo(x, f, o=2): return sosfilt(sos('lowpass', f, o), x)
def hi(x, f, o=2): return sosfilt(sos('highpass', f, o), x)
def bell(x, f, q, db):
    a = 10 ** (db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q); b = np.array([1 + al * a, -2 * np.cos(w), 1 - al * a]); c = np.array([1 + al / a, -2 * np.cos(w), 1 - al / a]); return sosfilt(np.array([[*b / c[0], 1, c[1] / c[0], c[2] / c[0]]]), x)
def rate(x, r):  # lower r = deeper and longer, like a slower tape
    n = int(len(x) / r); return np.interp(np.arange(n) * r, np.arange(len(x)), lo(x, min(SR * .45, SR * .45 / max(r, 1)), 4) if r > 1 else x)
def edge(x, a=.002, b=.03):
    x = x.copy(); n, m = max(1, int(a * SR)), max(1, int(b * SR)); n = min(n, len(x)); m = min(m, len(x)); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m) ** 1.5; return x
def cut(x, t0=None, t1=None, dur=None, fade=.06):  # from the first real sound on
    h = np.abs(hi(x, 120)); pk = h.max(); i = int(np.argmax(h > pk * .12)) if t0 is None else int(t0 * SR); i = max(0, i - int(.006 * SR)); j = len(x) if t1 is None and dur is None else int(t1 * SR) if t1 else i + int(dur * SR); return edge(x[i:j], .003, min(fade, .5 * (min(j, len(x)) - i) / SR))
def tail(x, t60, at=0.):  # makes it die away sooner
    t = np.arange(len(x)) / SR - at; return x * np.where(t > 0, 10 ** (-3 * np.maximum(t, 0) / t60), 1)
def norm(x, pk=1.): return x / (np.abs(x).max() + 1e-9) * pk
def rms(x): return np.sqrt((x ** 2).mean() + 1e-12)
def mix(dur, *L):  # L: (sound, at, gain)
    n = int(dur * SR); y = np.zeros(n)
    for x, t, g in L:
        i = int(t * SR); m = min(len(x), n - i)
        if m > 0: y[i:i + m] += x[:m] * g
    return y
# the open field: a few soft echoes from the ground and the trees, and a short tail
def field(seed):
    r = np.random.default_rng(seed); n = int(.75 * SR); h = np.zeros(n)
    for t, g, w in [(.014, .30, .012), (.034, .26, .018), (.062, .20, .026), (.11, .15, .04), (.19, .10, .06)]: m = int(w * SR); i = int(t * SR); h[i:i + m] += r.normal(size=m) * np.hanning(m) * g / np.sqrt(m * .375)
    t = np.arange(n) / SR; h += r.normal(size=n) * 10 ** (-3 * t / .9) * .004; return lo(hi(h, 200), 3000)
FL, FR = field(1), field(2)
def air(x, w=.5, k=FL): y = np.concatenate([x, np.zeros(int(.35 * SR))]); return y + fftconvolve(y, k)[:len(y)] * w
def far(x, d): return lo(x, 15000 / (1 + d * 1.6), 1) if d > 0 else x

SW = [f'attack/weapon/sword_attack_{i:02d}' for i in range(1, 16)]; SP = [f'attack/weapon/spear_attack_{i:02d}' for i in range(1, 16)]; PK = [f'attack/weapon/pike_attack_{i:02d}' for i in range(1, 16)]
SM = [f'attack/impact/shield_metal_{i:02d}' for i in [3, 2, 14, 15, 4, 9]]; WD = [f'attack/impact/shield_wood_{i:02d}' for i in range(1, 17)]
YL = [f'actor/human/death/male_death_{i}' for i in [11, 12, 34, 35, 36, 37, 39, 42, 49, 51, 52, 53, 55, 57, 58]]  # long open shouts
HM = [f'actor/human/death/male_death_{i}' for i in [28, 30, 31, 32, 44, 48, 56, 60]] + [f'actor/human/death/death_{i}' for i in [11, 13, 16]]  # short efforts
pick = lambda L: L[R.integers(len(L))]
def seed(k):  # a good throw of the dice, found by listening to hundreds of them
    global R; R = np.random.default_rng(k)
def steel(i, deep=.8):  # blade on blade: the ring of one, the weight of another
    a = cut(rate(rec(f'attack/weapon/swordhit_{BLADE[(i * 5 + 3) % len(BLADE)]}'), deep * R.uniform(.95, 1.05))); b = cut(rate(rec(SM[i % len(SM)]), .8 * R.uniform(.93, 1.08)), dur=.4); c = cut(rec(SW[i % len(SW)]), dur=.4)
    return a, b, c
def thump(i, g=1.): return lo(cut(rec(f'attack/impact/sling_metal_0{[2, 3, 4][i % 3]}'), dur=.3), 900) * g  # a dull blow on wood and leather
def body(i): return cut(rec([f'attack/impact/fleshstab_0{k}' for k in (1, 2, 3)][i % 3] if i % 2 else f'attack/impact/fleshimp_{10 + i % 3}'), dur=.3)
# Which recordings ring true together: tried out by the hundred, the best kept.  blade, speed, shield rim, speed, loudness, blow, loudness, delay
CLASH = [('14', .75, 9, 1.03, 1.06, 2, .29, .009), ('11a', .73, 8, .76, 1.09, 0, .51, .009), ('13a', .98, 3, .73, .61, 1, .01, .007), ('14a', .76, 12, .85, 1., 1, .02, 0.), ('16b', .97, 7, .81, .98, 0, .17, .016), ('11a', .98, 6, .65, .97, 0, .61, .003), ('14', .94, 5, .78, .81, 1, .53, .012), ('15a', .99, 11, .77, .76, 0, .08, .013), ('12b', .74, 5, .72, .83, 0, .66, .001), ('10', .93, 12, .81, 1., 0, .11, .006)]
CUT = [(4, 1.06, 4, .78, 1, .3, 3, .94, .15, 3, .23, .084), (1, .84, 3, .35, 1, .4, 2, .91, .16, 0, .14, .091), (4, .85, 1, .71, 0, .4, 11, .86, .32, 6, .29, .08), (3, .9, 2, .31, 2, 1.2, 13, 1.02, .16, 6, .29, .054), (3, .89, 2, .31, 0, .84, 20, .82, .06, 10, .28, .088), (1, 1.02, 7, .64, 1, .54, 19, .85, .2, 12, .01, .067), (2, .89, 3, .52, 0, .67, 11, .97, .28, 6, .09, .089), (5, 1.03, 6, .64, 1, .91, 3, .81, .27, 12, .05, .097), (0, 1., 2, .29, 2, .34, 21, .98, .12, 12, .15, .088)]
SHIELD = [(11, 1.06, 8, .84, .44, .006, 2, .96, 2, 1.04, .07, 5, .37), (6, .88, 0, 1.03, .4, .019, 0, .93, 2, 1.05, .17, 5, .07), (1, 1.08, 6, 1.04, .5, .005, 0, .62, 9, .89, .13, 1, .47), (11, .84, 9, .93, .63, .019, 1, 1.14, 10, .95, .2, 1, .14), (3, .84, 4, 1.07, .82, .029, 0, .85, 14, 1.06, .27, 0, .18), (10, .75, 10, 1.1, .8, .016, 0, .73, 13, .89, .24, 4, .49), (7, .8, 0, 1.11, .3, .022, 1, .26, 4, .89, .07, 2, .13)]
BOW = [(12, 1.08, 1.093, 2438, 7, .92, 1.09, .057, .36), (12, .95, 1.093, 8135, 1, 1.08, 1.2, .009, .44), (11, 1.02, 1.104, 5718, 7, 1.04, .88, .019, .31), (3, 1.02, 1.093, 4578, 4, 1.1, .97, .04, .39), (2, 1.07, 1.125, 4091, 7, 1.1, .84, .016, .33), (8, .91, 1.115, 2400, 5, 1.19, 1.1, .058, .22), (2, .95, 1.097, 5832, 7, .95, .87, .055, .22), (11, 1.07, 1.125, 3982, 7, 1.04, 1.03, .022, .25), (4, .99, 1.092, 1972, 7, .86, .96, .015, .41)]
HIT = [(2, .96, 12, 1.17, .73, 0, .5, 1, .33, 152), (5, 1.02, 14, 1.01, .47, 0, .6, 6, .4, 195), (1, .97, 11, 1.09, .75, 0, .47, 4, .59, 167), (5, .98, 16, .96, .14, 0, .48, 4, .53, 98), (3, 1.06, 1, 1.04, .15, 2, .88, 7, .03, 139), (1, .9, 15, 1.05, .05, 0, .11, 2, .47, 144), (0, .86, 1, 1.2, .12, 0, .43, 3, .53, 184), (4, .92, 12, 1.06, .17, 1, .17, 7, .49, 107)]
BLADE = ['10', '10a', '11', '11a', '11b', '12', '12b', '13a', '13b', '14', '14a', '15', '15a', '15b', '16', '16a', '16b', '17', '17a', '18', '19', '19a']
FLESH = [f'attack/impact/fleshimp_1{i}' for i in (0, 1, 2)] + [f'attack/impact/fleshstab_0{i}' for i in (1, 2, 3)]
WIND = [f'attack/weapon/arrowfly_0{i}' for i in (3, 4, 5, 6, 7, 8)] + ['attack/weapon/jav_attack_01', 'attack/weapon/jav_attack_05']
QUAKE = [('attack/siege/ram_attack_order', .52, 645, 'actor/human/movement/Footsteps/Footstep_Wood_Walking', .82, 516, .11, .23, 2, .015, .35), ('actor/singlesteps/fs_wood4', .66, 1364, 'attack/impact/siegeprojectilehit_03', .7, 749, .21, .19, 2, .019, .86), ('attack/siege/ram_attack_order', .54, 873, 'attack/impact/siegeprojectilehit_04', .78, 450, .34, .34, 3, .021, .99), ('attack/siege/ram_attack', .48, 1080, 'attack/impact/sling_metal_03', .89, 841, .81, .16, 6, .028, .99), ('attack/siege/ballist_attack_02', .89, 1258, 'actor/singlesteps/fs_wood1', .87, 789, .31, .65, 4, .002, .54)]
CRASH = [(33, 0, .61, .8, .75, .49, .27, .2, .12, 0, 0, .52), (59, 4, .66, .69, .28, .2, .64, .38, .57, 0, 0, .56), (25, 2, .59, .68, .29, .36, .54, .13, .32, 1, 0, .62), (33, 2, .56, .63, .54, .25, .69, .38, .29, 0, 0, .52), (23, 2, .99, .54, .8, .39, .45, .11, .31, 3, .2, .47), (58, 0, .35, .66, .23, .34, .58, .19, .59, 3, .2, .53)]
def clash(i): b, r1, m, r2, g, t, h, d = CLASH[i % len(CLASH)]; return mix(.8, (cut(rate(rec(f'attack/weapon/swordhit_{b}'), r1)), 0, 1), (cut(rate(rec(f'attack/impact/shield_metal_{m:02d}'), r2), dur=.6), d, g), (thump(t), 0, h))
def blow(i): f, rf, w, gw, m, gt, b, rb, gb, q, gs, o = CUT[i % len(CUT)]; return mix(.6, (cut(norm(hi(rec(WIND[w]), 300)), t0=0, dur=.22, fade=.1), 0, gw), (hi(cut(rate(rec(FLESH[f]), rf), dur=.32), 80), o, 1), (thump(m), o, gt), (tail(cut(rate(rec(f'attack/weapon/swordhit_{BLADE[b]}'), rb)), .5), o + .004, gb), (lo(cut(rec(SW[q]), dur=.35), 2500), o, gs))
def board(i): a, r1, b, r2, g2, d, m, gt, q, r3, gs, f, gf = SHIELD[i % len(SHIELD)]; return mix(.45, (rate(cut(rec(WD[a])), r1), 0, 1), (rate(cut(rec(WD[b])), r2), d, g2), (thump(m), 0, gt), (tail(cut(rate(rec(f'attack/impact/shield_metal_{q + 1:02d}'), r3), dur=.4), .4), .003, gs), (hi(cut(rec(FLESH[f]), dur=.25), 150), .005, gf))
ST = [f'actor/singlesteps/fs_grass{i}' for i in range(1, 9)]; GR = [f'actor/singlesteps/fs_gravel{i}' for i in range(1, 9)]
OUT = {}
def put(name, x, g=1., dry=False, dur=None):
    x = x if dry else air(x); x = hi(x, 70); x = norm(x)
    h = np.abs(x); last = len(x) - int(np.argmax(h[::-1] > .012)); x = x[:min(last + int(.03 * SR), int(dur * SR) if dur else len(x))]; OUT.setdefault(name, []).append(edge(x, .001, .07) * g)

# ---------------------------------------------------------------- single sounds
VOLLEY = [(994, 7, .43, 1.98, .72), (83, 16, .33, .66, .77), (1166, 8, 1.24, 2.77, .4), (806, 9, .92, .58, .12), (482, 17, .79, 1.65, .11)]  # dice, arrows, echo, flight, string
RAIN = [(1476, 10, 1.15, 1.03), (764, 7, 1.46, .9), (1466, 10, .44, .97), (1287, 10, 1.23, .85), (79, 12, .34, .8)]
for i in range(len(CLASH)): put('clash', clash(i))
for i in range(len(CUT)): put('cut', blow(i))
for i in range(7): x = cut(rec((SP if i % 2 else PK)[(i * 2 + 1) % 15]), dur=.55); put('stab', mix(.6, (x, 0, 1), (body(i + 1), .05, .6)))
for i in range(len(SHIELD)): put('shield', board(i))
for a, r1, w, r2, g2, m, gt, f, gf, hp in HIT: put('arrowhit', hi(mix(.4, (cut(norm(hi(rec(WIND[f]), 400)), t0=0, dur=.12, fade=.06), 0, gf), (cut(rate(rec(f'attack/impact/arrow_0{a + 1}'), r1), dur=.28), .05, 1), (cut(rate(rec(f'attack/impact/arrow_wood_{w + 1:02d}'), r2), dur=.2), .052, g2), (thump(m), .05, gt)), hp), dry=True)
for i in range(4): put('arrowdirt', mix(.34, (cut(rec(f'attack/impact/arrow_dirt_{[1, 4, 5, 8][i]:02d}'), dur=.24), 0, 1), (cut(hi(rec(f'actor/singlesteps/fs_grass{i + 2}'), 900), dur=.25), .005, .35)), dry=True)
for b, r, t0, lp, f, rf, g, o, w in BOW:  # the string lets go, and the arrow is away
    put('bow', air(mix(.62, (rate(lo(hi(cut(rec(f'attack/weapon/bow_attack_{b:02d}'), t0=t0, dur=.36, fade=.16), 100), lp, 1), r), 0, 1), (rate(cut(norm(hi(rec(WIND[f]), 260)), t0=0, dur=.5, fade=.25), rf), o, g)), w), dry=True)
def volley(n, w, away, snap):
    L = []
    for k in range(n):
        b, r, t0, lp, f, rf, g, o, _ = BOW[int(R.integers(len(BOW)))]; d = R.uniform(.5, 5); t = abs(R.normal(.12, .1)); L.append((far(rate(lo(hi(cut(rec(f'attack/weapon/bow_attack_{b:02d}'), t0=t0, dur=.36, fade=.16), 100), 2600, 1), r * R.uniform(.94, 1.06)), d), t, snap / (1 + d * .4)))
        L.append((far(edge(rate(cut(norm(hi(rec(WIND[f]), 260)), t0=0, dur=.5, fade=.3), rf * R.uniform(.75, 1.05)), .03, .2), d * .5), t + .02, away / (1 + d * .3)))
    return air(mix(1.05, *L), w)
def rain(n, w, snap):
    L = []
    for k in range(n):
        d = R.uniform(.5, 5); t = abs(R.normal(.16, .13)); q = R.random(); x = cut(rec(f'attack/impact/arrow_dirt_{[1, 4, 5, 8, 3, 6][int(R.integers(6))]:02d}'), dur=.24) if q < .5 else cut(rec(f'attack/impact/arrow_0{int(R.integers(6)) + 1}'), dur=.28) if q < .8 else cut(rec(f'attack/impact/arrow_wood_{int(R.integers(21)) + 1:02d}'), dur=.25)
        L.append((far(edge(norm(x), .004, .05), d), t, snap / (1 + d * .4) * R.uniform(.5, 1))); L.append((far(edge(cut(norm(hi(rec(WIND[int(R.integers(8))]), 500)), t0=0, dur=.2, fade=.1), .05, .08), d), max(0, t - .12), .5 / (1 + d * .4)))
    return air(mix(.95, *L), w)
for k, *q in VOLLEY: seed(k); put('volley', volley(*q), dry=True)
for k, *q in RAIN: seed(k); put('rain', rain(*q), dry=True)
seed(7)
for i in range(3): b = rec(f'attack/weapon/bow_attack_{[3, 8, 11][i]:02d}'); put('xbow', mix(.55, (lo(hi(cut(b, t0=1.11, dur=.3), 140), 5000, 1), 0, .7), (cut(rec(WD[[8, 11, 13][i]]), dur=.2), .0, .6), (thump(i), 0, .7), (cut(norm(hi(rec('attack/weapon/arrowfly_06'), 300)), t0=0, dur=.4, fade=.2), .02, .7)), dry=True)
for i in range(3): put('throw', mix(.5, (cut(hi(rec(f'attack/weapon/jav_attack_0{[1, 4, 6][i]}'), 220), t0=0, dur=.45, fade=.2), .03, 1), (cut(rec(HM[i + 1]), dur=.32), 0, .28)))
for i in range(3): put('sling', cut(hi(rec(f'attack/weapon/sling_attack_0{[1, 3, 5][i]}'), 160), t0=.05, dur=.62, fade=.2))
for i in range(3): m = cut(rate(rec(f'attack/weapon/Musket_{[1, 3, 1][i]}'), [1, .92, 1.1][i]), dur=1.3, fade=.6); e = cut(rec(f'attack/impact/siegeprojectilehit_0{[2, 4, 1][i]}'), dur=1.2, fade=.7); put('gun', air(mix(1.5, (np.sign(m) * np.abs(m) ** .6, 0, .7), (hi(e, 110), 0, .9)), 1.1, FR), dry=True, dur=1.3)
for i in range(2): put('fling', cut(rec(f'attack/siege/ballist_attack_0{i + 1}'), dur=1.1, fade=.4))
DB = rec('attack/destruction/explode_debris_20'); BC = rec('attack/destruction/building_collapse_large_01')
for i in range(4): put('boom', mix(1.9, (lo(cut(rec(f'attack/impact/siegeprojectilehit_0{i + 1}'), dur=1.2, fade=.6), 2400), 0, 1), (lo(cut(rate(rec(f'attack/impact/siegeprojectilehit_0{4 - i}'), .6), dur=.8, fade=.5), 420), 0, .9), (edge(norm(BC[int((.6 + i * .9) * SR):int((2.3 + i * .9) * SR)]), .03, 1.2), .05, .32)))
for a, ra, la, b, rb, lb, g, gg, i, at, w in QUAKE: put('quake', air(mix(.8, (edge(lo(cut(rate(rec(a), ra), dur=.5, fade=.35), la), at, .2), 0, 1), (edge(lo(cut(rate(rec(b), rb), dur=.45, fade=.3), lb), at, .2), .02, g), (cut(rec(f'actor/singlesteps/fs_gravel{i}'), dur=.35, fade=.2), .02, gg)), w), dry=True)
for i in range(2): put('crack', mix(.7, (cut(rec(['attack/siege/siege_select_10', 'attack/impact/arrow_wood_07'][i]), dur=.6, fade=.3), 0, .9), (rate(cut(rec(WD[i * 5])), .6), .0, 1)))
HN = ['actor/fauna/animal/horse_attack1', 'actor/fauna/animal/horse_attack2', 'actor/fauna/animal/horse_attack3', 'actor/mounted/death/death_horse_11', 'actor/fauna/animal/horse_death2']
for h in HN: put('neigh', cut(rec(h), dur=1.45, fade=.4))
for n in ['elephant_attack2', 'elephant_attack3', 'elephant_death1']: put('trumpet', cut(rec(f'actor/fauna/animal/{n}'), dur=2.1, fade=.7))
for n in ['elephant_order2', 'elephant_select1', 'elephant_select2']: put('growl', cut(rec(f'actor/fauna/animal/{n}'), dur=.95, fade=.4))
for i, n in enumerate([11, 12, 19, 25, 35, 36, 37, 39, 40, 47, 53, 60]): put('fall', cut(rate(rec(f'actor/human/death/male_death_{n}'), [1, .94, 1.04, .9][i % 4]), dur=.95, fade=.35))

MEN = [f'actor/human/death/male_death_{i}' for i in [11, 12, 19, 34, 35, 36, 37, 39, 40, 42, 49, 51, 52, 53, 55, 57, 58]] + ['actor/human/death/death_15', 'actor/human/death/death_18']
def shout(dur, n, spread, hold, pit=(.84, 1.06), lead=3, w=.8, short=.45):  # many men at once: every voice another pitch, moment and distance
    L, r = [], []
    for side in (L, r):
        for k in range(n):
            v = cut(rate(rec(pick(MEN)), R.uniform(*pit)), fade=.35); d = R.uniform(0, .4) if k < lead else R.uniform(.5, 7); t = abs(R.normal(0, spread)) if k >= lead else R.uniform(0, spread * .5)
            if R.random() < short and k >= lead: v = v[:int(R.uniform(.2, .5) * SR)]
            side.append((edge(far(norm(v), d), R.uniform(.01, .1), .25), t + (R.uniform(0, hold) if k >= lead * 2 else 0), 1 / (1 + d * .5) * R.uniform(.5, 1)))
    return air(mix(dur, *L), w), air(mix(dur, *r), w, FR)
for i, k, th, b1, b2, st, bl, vo, sp, q, ne, w in CRASH:  # riders ride into men: weight, shields, steel, voices, a horse
    seed(i * 7 + k); y = cut(rate(rec(pick(MEN)), R.uniform(.85, 1.05)), dur=.7, fade=.4)
    put('crash', air(mix(1.15, (lo(cut(rate(rec(f'attack/impact/siegeprojectilehit_0{q + 1}'), .8), dur=.5, fade=.35), 600), 0, th), (thump(i), 0, th), (board(i), 0, b1), (board(i + 3), .05, b2), (tail(clash(i), .5), .02, st), (tail(clash(i + 4), .5), .11, st * .7), (blow(i), .02, bl), (blow(i + 5), .1, bl * .7), (cut(rec(SP[i % 15]), dur=.5), .06, sp), (y, .06, vo), *([(cut(rec(HN[k]), dur=1., fade=.5), .12, ne)] if ne else [])), w), dry=True)
for i in (27, 81, 126): seed(i); a, b = shout(2.6, 46, .16, 1.1); put('roar', tail(a, 3.2, 1.3), dry=True, dur=2.7)
for i in (111, 36, 19): seed(i); a, b = shout(1.0, 14, .035, .03, (.86, 1.02), 5, .5, 0); put('order', tail(a, 1.1, .42), dry=True, dur=1.05)
for i in (79, 137): seed(i); a, b = shout(2.0, 22, .3, 1.1, (.92, 1.16), 4, .8, .6); put('panic', tail(a, 2.4, 1.), dry=True, dur=2.1)
seed(46); a, b = shout(4.2, 120, .4, 2.6, (.92, 1.16), 6, 1.1, .4); put('cheer', tail(a, 3.6, 2.8), dry=True, dur=4.2)
def ready():  # shields lifted and steel drawn, without any beat, then the shout
    L = [(rate(cut(rec(pick(WD))), R.uniform(.85, 1.08)), R.uniform(0, .95) ** 1.2, R.uniform(.25, .8)) for _ in range(16)] + [(tail(clash(int(R.integers(40))), .5), R.uniform(.05, 1.), R.uniform(.08, .28)) for _ in range(9)] + [(cut(hi(rec(pick(GR)), 90), dur=.25, fade=.12), R.uniform(0, 1.), R.uniform(.2, .6)) for _ in range(16)]
    a, b = shout(1.5, 26, .08, .2, (.84, 1.05), 5, .6, .1); return mix(2.6, (air(mix(1.3, *L)), 0, .5), (tail(a, 1.7, .6), 1.06, .5))
for i in (150, 88): seed(i); put('ready', ready(), dry=True, dur=2.6)
put('lost', mix(2.4, (cut(rate(rec('actor/human/death/male_death_46'), .86), dur=1.6, fade=.7), .25, .5), (rate(cut(rec(WD[3])), .6), 0, .9), (rate(cut(rec(WD[9])), .66), .16, .7), (tail(steel(5, .7)[0], .7), .05, .5), (tail(steel(8, .66)[1], .5), .3, .3)))
# powder
for i in range(2): put('rocket', mix(1.3, (cut(hi(rec('ambient/weather/windgust_11'), 300), t0=.6, dur=1.1, fade=.5), 0, .6), (cut(hi(rec(f'attack/fire/sp_{17 + i}'), 500), t0=.3, dur=1.1, fade=.8), .0, 1)))
for i in range(3): put('cracker', mix(.5, (cut(rate(hi(rec(f'attack/impact/siegeprojectilehit_0{[2, 4, 1][i]}'), 200), [2, 2.3, 1.8][i]), dur=.4, fade=.25), 0, 1), (cut(rec('actor/singlesteps/fs_sand2'), dur=.3), .0, .4)))
for i in range(2): put('smoke', mix(1.3, (cut(rec(f'attack/impact/sling_stone_0{i + 3}'), dur=.3), 0, .8), (cut(hi(rec(f'attack/fire/sp_{11 + i}'), 260), t0=.5, dur=1.2, fade=1.), .02, .55)))
# buttons and placing: wood, and men stepping into line
for i in range(3): put('tap', cut(rate(rec(WD[[11, 13, 2][i]]), 1.25), dur=.07, fade=.04), .8, dry=True)
for i in range(4): put('place', mix(.5, *[(cut(hi(rec(pick(GR)), 90), dur=.22, fade=.1), abs(R.normal(.02, .03)) + (k // 5) * .15, R.uniform(.4, 1)) for k in range(10)], (rate(cut(rec(WD[i * 3])), .7), .15, .9), (tail(steel(i * 4, .8)[0], .16), .16, .12)), dur=.5)
put('no', mix(.3, (rate(cut(rec(WD[6])), .62), 0, 1), (rate(cut(rec(WD[12])), .6), .1, .8)), .8, dry=True)

# the weather
for i, (f, t0) in enumerate((('thunder_10', None), ('thunder_11', None))): x = rec(f'ambient/weather/{f}'); put('thunder', lo(cut(x, dur=5.2, fade=2.4), 5200), dry=True, dur=5.2)

# the dragon: lions and elephants, slowed down and laid over each other, in a huge space. Wind and spears for his wings, camp fires for his breath,
# falling buildings for his weight. Thrown like the rest: by the thousand, and the one kept that sounds most like a living thing (and least like a drum)
def hall(x, T, g, s):
    r = np.random.default_rng(int(s)); n = int(T * SR); h = r.normal(size=n) * 10 ** (-3 * np.arange(n) / n) * np.minimum(1, np.arange(n) / (.02 * SR)); h = lo(hi(h, 160), 2600); h /= np.sqrt((h ** 2).sum()); y = np.concatenate([x, np.zeros(int(T * .6 * SR))]); w = fftconvolve(y, h)[:len(y)]; return y + w * g * np.abs(x).max() / (np.abs(w).max() + 1e-9)
def rough(x, k): return np.tanh(norm(x) * k) / np.tanh(k)
def swell(n, a, h, r): t = np.arange(n) / SR; return np.clip(t / a, 0, 1) * np.clip((a + h + r - t) / r, 0, 1) ** 1.4
def throat(a, ra, b, rb, c, rc, dur, k, w, th, ti, sd, g2, g3, hp, cry=0):
    x, y, z = [cut(rec(f'actor/fauna/{n}')) for n in (a, b, c)]; t = norm(lo(cut(rec(f'ambient/weather/thunder_1{ti}'), dur=dur), 420))
    L = [(rough(rate(x, ra), k), 0, 1), (rough(rate(x, ra * .76), k), .03, .55), (rate(y, rb), .05, g2), (rough(lo(rate(z, rc), 3200), 1.6), .08, g3), (t, 0, th)]
    if cry: L.append((hi(rate(cut(rec('actor/fauna/animal/elephant_attack2')), .7), 500), .12, cry))
    return hall(hi(mix(dur, *L), hp) * swell(int(dur * SR), .05, dur * .6, dur * .38), 1.8, w, sd)
def breath(a, b, c, ra, rb, rw, ga, gb, gw, gc, k, hp, att, w, dur=2.3):
    n = int(dur * SR); f, g = [rate(rec(f'attack/fire/sp_{[11, 13, 15, 16, 17, 18, 19][i]}'), r)[:n] for i, r in ((a, ra), (b, rb))]; d = lo(hi(rate(rec('ambient/weather/windgust_11'), rw), 220), 3600)[int(.5 * SR):][:n]; q = hi(rate(rec(f'attack/fire/c_{[11, 12, 13, 14, 15, 16, 18][c]}'), .8), 300)[:n]
    return hall(rough(mix(dur, (norm(hi(f, hp)), 0, ga), (norm(hi(g, hp * 1.6)), 0, gb), (norm(d), 0, gw), (norm(q), 0, gc)), k) * swell(n, att, dur * .55, dur * .36), 1.1, w, 4)
def stroke(a, t0, ra, rj, f, gj, gg, dur, att, hp, j):
    n = int(dur * SR); v = rec(f'attack/weapon/jav_attack_0{[1, 3, 4, 5, 6][a]}'); x = lo(hi(rate(rec('ambient/weather/windgust_11')[int(t0 * SR):int((t0 + 1.4) * SR)], ra), hp), f)[:n]; t = np.arange(len(x)) / SR; x = norm(x) * np.clip(t / att, 0, 1) ** 1.5 * np.clip((dur - t) / (dur - att), 0, 1) ** 1.8
    s = lo(hi(rate(cut(v, t0=0, dur=.6, fade=.2), rj), 180), f * 1.5)[:n]; s = norm(s) * np.clip(np.arange(len(s)) / SR / .06, 0, 1); return mix(dur + .1, (x, 0, 1), (s, att * .4, gj), (norm(hi(rate(cut(rec(f'actor/singlesteps/fs_grass{j + 2}'), dur=.3), .5), 250)), att * .7, gg))
def impact(a, b, c, ra, rb, rc, gb, gc, gr, w, sd):
    q = lambda i: rec(f'attack/impact/siegeprojectilehit_0{i + 1}'); z = lo(cut(rate(rec(['attack/siege/ram_attack_order', 'attack/siege/ram_attack'][c]), rc), dur=.6, fade=.45), 800)
    return hall(mix(2.1, (norm(cut(rec(f'attack/destruction/building_collapse_large_0{a + 1}'), dur=1.9, fade=1.1)), .02, gr), (norm(cut(rate(q(b), ra), dur=1.1, fade=.7)), 0, 1), (norm(z), 0, gc), (norm(hi(cut(rate(q((b + 2) % 4), rb), dur=.9, fade=.6), 250)), .03, gb)), 1.3, w, sd)
A1, A2, L2, L3, T3, T2, E1 = 'animal/lion_attack1', 'animal/lion_attack2', 'attack/lion2', 'attack/lion3', 'animal/elephant_attack3', 'animal/elephant_attack2', 'animal/elephant_trained1'
put('drg_roar', throat(A2, .678, L2, .909, E1, .942, 3.167, 1.88, .292, .219, 0, 4, .495, .896, 65.5), dry=True)
for q in ((T2, .823, T3, .816, A1, .58, 2.062, 3.994, .216, .184, 0, 54, .758, .266, 168.5, .24), (A2, .606, L2, .62, E1, .781, 2.458, 1.548, .212, .255, 1, 4, .725, .592, 126.7, .124), (L2, .932, E1, .636, L3, .785, 2.144, 2.741, .357, .022, 1, 34, .629, .471, 196.7)): put('drg_call', throat(*q), dry=True)
for q in ((4, 1, 3, 1.495, 1.064, .573, .786, .739, .982, .359, 1.751, 237.4, .234, .272), (2, 0, 0, 1.814, 1.669, .658, .607, .379, .969, .746, 2.729, 117.3, .214, .199), (0, 5, 1, 1.632, 1.089, .662, .749, .571, .972, .462, 2.196, 112.1, .232, .268)): put('drg_fire', breath(*q), dry=True)
for q in ((2, 1.474, .7, .736, 1308, .911, .001, .837, .161, 379.6, 3), (0, .32, .686, .509, 1850, .996, .013, .756, .109, 196.9, 3), (1, 2.02, .927, .477, 1894, .4, .024, .778, .199, 279.4, 0)): put('drg_wing', stroke(*q), dry=True)
for q in ((0, 3, 0, .56, .714, .485, .44, .499, .493, .13, 23), (0, 3, 0, .591, .629, .784, .667, .694, .315, .408, 6), (0, 1, 1, .59, .809, .637, .756, .557, .489, .321, 19)): put('drg_slam', impact(*q), dry=True)

# the one-man army: his swords come out, he is past you, they cut, he puts them away. Spears and arrows in flight, steel on steel, and a knock on wood
JAVS = [f'attack/weapon/jav_attack_0{i}' for i in (1, 3, 4, 5, 6)]; SHAFT = [f'attack/weapon/arrowfly_0{i}' for i in (3, 4, 5, 6, 7, 8)]; HITS = [f'attack/weapon/swordhit_{b}' for b in BLADE]
def rush(a, b, c, ra, rb, rc, ga, gb, gc, dur, att, hp, lp):
    n = int(dur * SR); L = []
    for k, q, g in ((JAVS[a], ra, ga), (SHAFT[b], rb, gb), (SW[c], rc, gc)): x = norm(lo(hi(rate(cut(rec(k), t0=0, dur=.7, fade=.2), q)[:n], hp), lp)); t = np.arange(len(x)) / SR; L.append((x * np.clip(t / att, 0, 1) ** 1.3 * np.clip((dur - t) / (dur - att), 0, 1) ** 1.4, 0, g))
    return mix(dur, *L)
def drawn(a, b, c, ra, rb, gr, gt, gw, at, k, hp):  # a ring that comes nearer instead of dying away: steel leaving the sheath
    y = rate(cut(rec(HITS[a]), dur=.9), ra)[::-1]; y = norm(hi(y[-int(.42 * SR):], hp)); y = y * np.linspace(0, 1, len(y)) ** k; z = tail(norm(hi(rate(cut(rec(HITS[b]), dur=.9), rb), hp)), .9); return mix(1.25, (y, 0, gr), (rush(c % 5, c % 6, c, .8, .9, .9, .6, .4, .8, .4, .2, 200, 7000), at * .4, gw), (z, .378, gt), (y * .8, .16, gr * .7), (z, .54, gt * .6))
def many(n, T, sd, gs, gb, rg, hp):
    q = np.random.default_rng(sd); L = []
    for i in range(n):
        t = q.uniform(0, T) * (i / max(1, n - 1)) ** .7; j = int(q.integers(60)); L.append((blow(j), t, q.uniform(.5, 1) * gb))
        if i % 2 == 0: L.append((tail(rate(clash(j), q.uniform(.95, 1.2)), rg), t + .01, q.uniform(.4, 1) * gs))
    return hi(mix(.9, *L), hp)
def away(a, b, c, ra, rw, gs, gw, gr, tl, hp):
    z = tail(hi(rate(cut(rec(HITS[a]), dur=.5), ra), hp), tl); w = rate(cut(rec(WD[b]), dur=.25, fade=.1), rw); y = rate(cut(rec(HITS[c]), dur=.7), ra * .9)[::-1]; y = norm(hi(y[-int(.5 * SR):], hp * 1.5)); y = y * np.linspace(0, 1, len(y)) ** 2; return mix(1.05, (y, 0, gr), (norm(z), .47, gs), (norm(w), .47, gw))
seed(5); put('solo_draw', drawn(17, 19, 12, 1.132, 1.02, .51, .23, .5, .16, 2.34, 1352), dry=True)
for q in ((2, 1, 6, 1.048, .814, 1.222, .4, .92, .17, .385, .155, 445, 3500), (0, 1, 7, 1.148, .806, .967, .27, .8, .22, .379, .088, 202, 7473), (0, 1, 10, .749, .814, 1.312, .41, .79, .25, .332, .133, 273, 5541)): put('solo_dash', rush(*q), dry=True)
for q in ((5, .235, 4694, .18, .87, .24, 124), (8, .183, 6243, .36, .71, .37, 114), (7, .096, 5553, .4, .92, .29, 166)): put('solo_cut', many(*q))
put('solo_sheath', away(16, 14, 9, 1.335, .777, .59, .68, .12, .28, 1199))

# ---------------------------------------------------------------- beds: long sounds that go round without a seam
def ring(L):
    n = int(L * SR); return np.zeros((2, n))
def lay(b, x, t, g, pan):
    n = b.shape[1]; i = (np.arange(len(x)) + int(t * SR)) % n; l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4); d = int(abs(pan) * .0006 * SR)
    np.add.at(b[0], (i + (d if pan > 0 else 0)) % n, x * g * l); np.add.at(b[1], (i + (d if pan < 0 else 0)) % n, x * g * r)
def wet(b, w):
    n = b.shape[1]; out = b.copy()
    for c, k in ((0, FL), (1, FR)): h = np.zeros(n); h[:len(k)] = k[:n]; out[c] += np.fft.irfft(np.fft.rfft(b[c]) * np.fft.rfft(h), n) * w
    return out
def fight(L, near, dist, men, pc, pb, ps, ringing, voice, w):
    b = ring(L)
    for k in range(int(near * L)):  # close by: steel, blows, shields, spears
        t, p, g = (k + R.uniform(0, 1)) / near, R.uniform(-.9, .9), R.uniform(.45, 1); q = R.random(); i = int(R.integers(60))
        x = tail(clash(i), ringing) if q < pc else blow(i) if q < pc + pb else board(i) if q < pc + pb + ps else mix(.6, (cut(rec(pick(SP)), dur=.5), 0, 1), (body(k), .04, .5)); lay(b, far(norm(rate(x, R.uniform(.93, 1.07))), R.uniform(0, .6)), t, g * .55, p)
    for k in range(int(dist * L)):  # further off
        d = R.uniform(1.2, 5); q = R.random(); i = int(R.integers(60)); x = tail(clash(i), ringing) if q < pc else board(i) if q < pc + ps + .1 else blow(i); lay(b, far(norm(rate(x, R.uniform(.9, 1.1))), d), R.uniform(0, L), R.uniform(.5, 1) / (1 + d) * .85, R.uniform(-1, 1))
    for k in range(int(men * L)):  # breath, effort, shouts
        d = R.uniform(.2, 4); e = R.random() < .5; x = cut(rate(rec(pick(HM if e else MEN)), R.uniform(.85, 1.08)), dur=.5 if e else .9, fade=.3); lay(b, far(norm(x), d), R.uniform(0, L), R.uniform(.4, .9) / (1 + d * .6) * voice, R.uniform(-.9, .9))
    return wet(b, w)
def crowd(L, n):
    b = ring(L)
    for k in range(int(n * L)):
        d = R.uniform(.3, 8) if R.random() > .06 else R.uniform(0, .6); v = cut(rate(rec(pick(MEN)), R.uniform(.84, 1.06)), fade=.4)
        if R.random() < .49: v = v[:int(R.uniform(.18, .45) * SR)]
        lay(b, edge(far(norm(v), d), R.uniform(.005, .135), .25), (k + R.uniform(0, 1)) / n, R.uniform(.4, 1) / (1 + d * .5), R.uniform(-1, 1))
    return wet(b, .6)
def melee(L, steel, blows, men, voice, weight, ringing, w, near, dmax, pitch):  # a whole line of men fighting: shouts, and steel above them
    b = ring(L)
    for k in range(int(steel * L)):
        d = R.uniform(0, .5) if R.random() < near else R.uniform(.5, dmax); x = tail(clash(int(R.integers(60))), ringing); lay(b, far(norm(rate(x, R.uniform(pitch - .07, pitch + .07))), d), (k + R.uniform(0, 1)) / steel, R.uniform(.35, 1) / (1 + d * .7), R.uniform(-.95, .95))
    for k in range(int(blows * L)):
        d = R.uniform(.2, dmax); x = board(int(R.integers(60))) if R.random() < .5 else blow(int(R.integers(60))); lay(b, far(norm(rate(x, R.uniform(.93, 1.07))), d), R.uniform(0, L), weight * R.uniform(.4, 1) / (1 + d * .7), R.uniform(-.95, .95))
    for k in range(int(men * L)):
        d = R.uniform(.3, 8) if R.random() > .06 else R.uniform(0, .6); v = cut(rate(rec(pick(MEN)), R.uniform(.84, 1.06)), fade=.4); v = v[:int(R.uniform(.18, .45) * SR)] if R.random() < .49 else v
        lay(b, edge(far(norm(v), d), R.uniform(.005, .135), .25), (k + R.uniform(0, 1)) / men, voice * R.uniform(.4, 1) / (1 + d * .5), R.uniform(-1, 1))
    return wet(b, w)
def feet(L, near, men):  # men on grass: a few you can make out, the rest a soft patter behind them
    b = ring(L)
    for m in range(near + men):
        c = m < near; d = R.uniform(.2, 2) if c else R.uniform(2.5, 7); n = int(round(L / R.uniform(.34, .43))); p = R.uniform(-1, 1); o = R.uniform(0, 1); g = R.uniform(.5, 1) / (1 + d * .6) * (1 if c else .5); pit = R.uniform(.9, 1.15)
        for k in range(n): x = edge(hi(rate(rec(pick(GR if R.random() < .4 else ST)), pit), 120), R.uniform(.003, .015), .16); lay(b, far(norm(x), d), (k + o + R.normal(0, .035)) * L / n, g * R.uniform(.5, 1) * .5, p + R.uniform(-.1, .1))
        if m % 3 == 0:
            for k in range(0, n, 2): lay(b, far(norm(tail(cut(rate(rec(f'attack/impact/arrow_metal_{[2, 4, 5, 9][m // 3 % 4]:02d}'), 1.1), dur=.2), .12)), d + 1), (k + o + R.normal(0, .1)) * L / n, g * .05, p)  # mail and buckles
    return wet(b, .45)
def strides():
    L = []
    for i in range(6):
        x = rec(f'actor/mounted/movement/mstep11{i}'); e = np.abs(hi(x, 60)); on = []; j = 0
        while j < len(x):
            if e[j] > .10 * e.max(): on.append(j); j += int(.4 * SR)
            else: j += 20
        for a in on[:3]: L.append(edge(x[max(0, a - 300):a + int(.40 * SR)], .003, .08))
    return [norm(q) for q in L if len(q) > .3 * SR]
SD = strides()
def hooves(L, horses):
    b = ring(L)
    for m in range(horses):
        d = R.uniform(0, 4.75); n = int(round(L / R.uniform(.44, .66))); p = R.uniform(-1, 1); o = R.uniform(0, 1); g = R.uniform(.4, 1) / (1 + d * .8); pit = R.uniform(.84, 1.19); sw = R.uniform(0, 6.28)
        for k in range(n):
            if R.random() < .18: continue
            t = (k + o) * L / n + R.normal(0, .04); e = .65 + .35 * np.sin(sw + 4 * np.pi * t / L); x = rate(SD[int(R.integers(len(SD)))], pit * R.uniform(.96, 1.04)); lay(b, far(mix(.6, (x, 0, 1.), (lo(x, 500), 0, 1.13)), d), t, g * e * R.uniform(.6, 1) * .6, p)
            for q in (0, .095, .19): lay(b, far(edge(norm(hi(rec(pick(ST)), 300)), .004, .2), d), t + q + R.normal(0, .01), g * .05, p)
    return wet(b, .56)
def nature(L):
    b = ring(L); n = b.shape[1]; f = int(1.5 * SR)
    def loop(x, a):
        s = x[int(a * SR):int(a * SR) + n + f].copy(); w = np.linspace(0, 1, f); s[:f] = s[:f] * np.sqrt(w) + s[n:n + f] * np.sqrt(1 - w); return s[:n]
    w = rec('ambient/weather/wind_11'); d = rec('ambient/dayscape/day_temperate_14')
    for c in (0, 1): b[c] += loop(hi(w, 140), 30 + c * 40) * .9 + loop(hi(d, 900), 3 + c * 5) * .55
    return b
def weather(L, f, at, lowcut, top):  # a piece of a long recording, its end laid over its start
    b = ring(L); n = b.shape[1]; v = int(2 * SR); w = np.linspace(0, 1, v); y = lo(hi(rec(f), lowcut), top)
    for c in (0, 1): s = y[int(at[c] * SR):int(at[c] * SR) + n + v].copy(); s[:v] = s[:v] * np.sqrt(w) + s[n:n + v] * np.sqrt(1 - w); b[c] += s[:n]
    return b
def embers(L):  # burning ground: two camp fires, and the roar of the flames under them
    b = ring(L); n = b.shape[1]; f = int(.8 * SR); w = np.linspace(0, 1, f)
    def turn(x, a): s = x[int(a * SR):][:n + f].copy(); s[:f] = s[:f] * np.sqrt(w) + s[n:n + f] * np.sqrt(1 - w); return s[:n]
    for k, r, at, g, p, top in ((18, 1., .43, .83, -.7, 8500), (11, 1.03, .08, .73, .6, 7900)): lay(b, turn(norm(lo(hi(rate(rec(f'attack/fire/c_{k}'), r), 180), top)), at), 0, g, p)
    for k, r, p in ((18, 1.14, -.3), (17, 1.05, .3)): lay(b, turn(norm(lo(hi(rate(rec(f'attack/fire/sp_{k}'), r), 250), 3000)), .02), 0, .5, p)
    return b
BED = {}
for k, n, f in (('few', 186, lambda: fight(8, 2.14, 1.07, .68, .52, .21, .08, .86, .35, .24)), ('many', 861570, lambda: melee(8, 1.486, 1.765, 20.87, 1.048, .194, .469, .594, .434, 3.945, .929)), ('men', 55, lambda: crowd(10, 18.4)), ('feet', 22, lambda: feet(6.4, 5, 12)), ('hooves', 16, lambda: hooves(6.4, 10)), ('field', 1, lambda: nature(12)), ('wet', 1, lambda: weather(10, 'ambient/weather/rain_11', (20, 61), 180, 9000)), ('gale', 1, lambda: weather(12, 'ambient/weather/windstorm_11', (8, 90), 140, 6000)), ('blaze', 1, lambda: embers(3.4))): seed(n); BED[k] = f()

# ---------------------------------------------------------------- loudness, files, map
def loud(x):  # rough ear weighting: what the ear hears most counts most
    y = hi(x, 200); y = y + bell(y, 2500, .7, 5) - y; w = int(.05 * SR); e = np.convolve(y ** 2, np.ones(w) / w, 'same'); return 10 * np.log10(np.max(e) + 1e-9)
WANT = {'thunder': -14, 'arrowdirt': -19, 'tap': -19, 'place': -15, 'no': -17, 'throw': -17, 'sling': -16, 'growl': -14, 'arrowhit': -13, 'bow': -13, 'quake': -11, 'drg_roar': -8, 'drg_call': -9, 'drg_slam': -9, 'drg_wing': -13, 'solo_draw': -10, 'solo_dash': -12, 'solo_cut': -9.5, 'solo_sheath': -10}
meta = {}; sprite = [np.zeros(int(.25 * SR))]; at = .25
click = int(.1 * SR); sprite[0][click:click + 12] = .95  # a mark: every phone's decoder starts a little earlier or later, this tells how much
for k, L in OUT.items():
    meta[k] = []
    for x in L:
        g = 10 ** ((WANT.get(k, -10.5) - loud(x)) / 20); y = x * g; y = np.tanh(y * 1.02) if np.abs(y).max() > .95 else y  # tames the sharpest points only
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', f'{W}/{k}_{len(meta[k])}.wav'], input=y.astype(np.float32).tobytes(), check=True)
        meta[k].append([round(at, 3), round(len(y) / SR, 3)]); sprite += [y, np.zeros(int(.07 * SR))]; at += (len(y) + int(.07 * SR)) / SR
one = np.concatenate(sprite); bm = {}; parts = [np.zeros((2, int(.25 * SR)))]; parts[0][:, click:click + 12] = .95; at = .25; P = .12
for k, b in BED.items():
    b = np.stack([hi(np.concatenate([c, c]), 60)[b.shape[1]:] for c in b]); r = np.sqrt((b ** 2).mean()); g = 10 ** (-17.5 / 20) / r; b = np.tanh(b * g * 1.0) if np.abs(b * g).max() > .98 else b * g; n = b.shape[1]; p = int(P * SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', f'{W}/bed_{k}.wav'], input=b.T.astype(np.float32).tobytes(), check=True)
    bm[k] = [round(at + P, 4), round(n / SR, 4)]; parts.append(np.concatenate([b[:, -p:], b, b[:, :p]], 1)); parts.append(np.zeros((2, int(.05 * SR)))); at += (n + 2 * p + int(.05 * SR)) / SR
two = np.concatenate(parts, 1); H = os.path.dirname(os.path.abspath(__file__))
for f, x, ch, kb in (('sounds', one[None], 1, '56k'), ('loops', two, 2, '80k')):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-ar', '32000', '-c:a', 'libmp3lame', '-b:a', kb, '-compression_level', '0', '-write_xing', '1', '-id3v2_version', '0', f'{H}/{f}.mp3'], input=x.T.astype(np.float32).tobytes(), check=True)
json.dump({'mark': .1, 'one': meta, 'loop': bm}, open(f'{H}/map.json', 'w'), separators=(',', ':'))
print('single', round(one.size / SR, 1), 's', os.path.getsize(f'{H}/sounds.mp3') // 1024, 'KB; loops', round(two.shape[1] / SR, 1), 's', os.path.getsize(f'{H}/loops.mp3') // 1024, 'KB'); print({k: len(v) for k, v in meta.items()})
