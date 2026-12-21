/* ================= 3D ENGINE =================
   WebGL2 anime toon renderer: cast stencil shadows, distance-adaptive ink outlines,
   3-step cel shading with material response (steel, gold, cloth, leather), animated terrain,
   layered anime sky, upgraded effects, and optional MSAA bloom + colour grade post-processing.
   Men are not animated with keyframes: the vertex shader turns each "bone" from a few numbers per man. */
const V3 = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
};
const M4 = {
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  persp(fy, asp, n, f, ox, oy) { const k = 1 / Math.tan(fy / 2), o = new Float32Array(16); o[0] = k / asp; o[5] = k; o[8] = -ox; o[9] = -oy; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; },
  look(e, t) { const z = V3.norm(V3.sub(e, t)), x = V3.norm(V3.cross([0, 1, 0], z)), y = V3.cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V3.dot(x, e), -V3.dot(y, e), -V3.dot(z, e), 1]); },
  inv(m) {
    const o = new Float32Array(16), [a, b, c, d, e, f, g, h, i, j, k, l, n, p, q, r] = m;
    const A = a * f - b * e, B = a * g - c * e, C = a * h - d * e, D = b * g - c * f, E = b * h - d * f, F2 = c * h - d * g, G = i * p - j * n, H = i * q - k * n, I = i * r - l * n, J = j * q - k * p, K = j * r - l * p, L = k * r - l * q;
    let t = A * L - B * K + C * J + D * I - E * H + F2 * G; t = 1 / t;
    o[0] = (f * L - g * K + h * J) * t; o[1] = (c * K - b * L - d * J) * t; o[2] = (p * F2 - q * E + r * D) * t; o[3] = (k * E - j * F2 - l * D) * t; o[4] = (g * I - e * L - h * H) * t; o[5] = (a * L - c * I + d * H) * t; o[6] = (q * C - n * F2 - r * B) * t; o[7] = (i * F2 - k * C + l * B) * t;
    o[8] = (e * K - f * I + h * G) * t; o[9] = (b * I - a * K - d * G) * t; o[10] = (n * E - p * C + r * A) * t; o[11] = (j * C - i * E - l * A) * t; o[12] = (f * H - e * J - g * G) * t; o[13] = (a * J - b * H + c * G) * t; o[14] = (p * B - n * D - q * A) * t; o[15] = (i * D - j * B + k * A) * t; return o;
  }
};

/* ---------- mesh builder ---------- */
class Mesh {
  constructor() { this.v = []; this.ix = []; this.fine = 0; this.low = 0; /* low: the light twin for men far away, rounder parts get fewer corners */ /* small parts (rivets, laces, folds): only drawn when the camera is close */ this.n = 0; this.b = 0; this.p = [0, 0, 0]; this.ink = 1; this.T = null; }
  /* following shapes belong to this bone, turning around this pivot */
  on(b, p) { p = p || [0, 0, 0]; this.cat = b; this.b = this.hand && this.hand[b] || b; this.p = this.T ? this.T.p(p) : p; return this; }
  /* move / turn / scale the shapes added inside fn */
  put(pos, rot, fn, sc = 1) { const old = this.T, [a, b, c] = rot || [0, 0, 0]; const rotv = v => { let [x, y, z] = v, s, k, t; s = Math.sin(a); k = Math.cos(a); t = k * y - s * z; z = s * y + k * z; y = t; s = Math.sin(c); k = Math.cos(c); t = k * x - s * y; y = s * x + k * y; x = t; s = Math.sin(b); k = Math.cos(b); t = k * x + s * z; z = -s * x + k * z; x = t; return [x, y, z]; }; this.T = { p: v => { const r = V3.add(rotv(V3.mul(v, sc)), pos); return old ? old.p(r) : r; }, d: v => { const r = rotv(v); return old ? old.d(r) : r; } }; fn(this); this.T = old; return this; }
  vert(p, n, o, c) { if (this.fine && this.low) return 0; if (this.T) { p = this.T.p(p); n = this.T.d(n); o = this.T.d(o); } const k = this.ink; this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], o[0] * k, o[1] * k, o[2] * k, c, this.b, this.p[0], this.p[1], this.p[2]); return this.n++; }
  tri(a, b, c) { // always wound outwards
    const g = i => this.v.slice(i * 14, i * 14 + 6), A = g(a), B = g(b), C = g(c), f = V3.cross(V3.sub(B, A), V3.sub(C, A)), s = f[0] * (A[3] + B[3] + C[3]) + f[1] * (A[4] + B[4] + C[4]) + f[2] * (A[5] + B[5] + C[5]);
    if (Math.abs(f[0]) + Math.abs(f[1]) + Math.abs(f[2]) < 1e-9) return; if (this.fine && this.low) return; const L = this.ix; if (s < 0) L.push(a, c, b); else L.push(a, b, c);
  }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  ball(x, y, z, rx, ry, rz, col, o = {}) {
    const lo = this.low, s0 = o.seg || 10, r0 = o.ring || 6, sg = lo && s0 > 5 ? Math.max(5, Math.round(s0 * .76)) : s0, rg = lo && r0 > 3 ? Math.max(3, Math.round(r0 * .6)) : r0, a0 = (o.a0 || 0) * Math.PI, a1 = (o.a1 === undefined ? 1 : o.a1) * Math.PI, id = [];
    const add = () => { for (let j = 0; j <= rg; j++) { const th = a0 + (a1 - a0) * j / rg, sy = Math.cos(th), sr = Math.sin(th); id.push([]); for (let i = 0; i <= sg; i++) { const f = i / sg * 6.28318, cx = Math.sin(f) * sr, cz = Math.cos(f) * sr, n = V3.norm([cx / rx, sy / ry, cz / rz]); id[j].push(this.vert([x + cx * rx, y + sy * ry, z + cz * rz], n, n, col)); } } for (let j = 0; j < rg; j++) for (let i = 0; i < sg; i++) this.quad(id[j][i], id[j + 1][i], id[j + 1][i + 1], id[j][i + 1]); };
    if (o.rot) { const c = [x, y, z]; x = y = z = 0; this.put(c, o.rot, add); } else add(); return this;
  }
  /* cylinder or cone from a to b. fl flattens it along its side axis */
  tube(a, b, r0, r1, col, o = {}) {
    const s0 = o.seg || 8, sg = this.low && s0 > 5 ? Math.max(5, Math.round(s0 * .76)) : s0, d = V3.norm(V3.sub(b, a)), len = Math.hypot(...V3.sub(b, a)); let s = Math.abs(d[1]) > .9 ? [1, 0, 0] : V3.norm(V3.cross([0, 1, 0], d)); const t = V3.norm(V3.cross(d, s)); s = V3.cross(t, d);
    const fl = o.fl || 1, sl = (r0 - r1) / len, A = [], B = [], ring = (c, r, arr, e) => { for (let i = 0; i <= sg; i++) { const f = i / sg * 6.28318 + (o.tw || 0), u = Math.cos(f), w = Math.sin(f) * fl, q = V3.add(c, V3.add(V3.mul(s, u * r), V3.mul(t, w * r))), n = V3.norm(V3.add(V3.add(V3.mul(s, u * fl), V3.mul(t, Math.sin(f))), V3.mul(d, sl))); arr.push(this.vert(q, n, V3.norm(V3.add(n, V3.mul(d, e))), col)); } };
    ring(a, r0, A, -.8); ring(b, r1, B, .8); for (let i = 0; i < sg; i++) this.quad(A[i], A[i + 1], B[i + 1], B[i]);
    const cap = (c, r, dir) => { if (r < .03) return; const ids = [], n = V3.mul(d, dir); for (let i = 0; i < sg; i++) { const f = i / sg * 6.28318 + (o.tw || 0), u = Math.cos(f), w = Math.sin(f) * fl, out = V3.add(V3.mul(s, u), V3.mul(t, w)); ids.push(this.vert(V3.add(c, V3.mul(out, r)), n, V3.norm(V3.add(V3.mul(out, 1), V3.mul(n, .8))), o.cap === undefined ? col : o.cap)); } for (let i = 1; i < sg - 1; i++) this.tri(ids[0], ids[i], ids[i + 1]); };
    if (!o.open) { cap(a, r0, -1); cap(b, r1, 1); } return this;
  }
  /* box; tx,tz scale its top */
  box(x, y, z, sx, sy, sz, col, o = {}) {
    const tx = o.tx === undefined ? 1 : o.tx, tz = o.tz === undefined ? 1 : o.tz, h = [sx / 2, sy / 2, sz / 2];
    const add = () => { const P = (i, j, k) => { const u = j > 0 ? tx : 1, w = j > 0 ? tz : 1; return [x + i * h[0] * u, y + j * h[1], z + k * h[2] * w]; }; for (const [ax, s] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]]) { const id = []; for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const c = ax === 0 ? [s, p, q] : ax === 1 ? [p, s, q] : [p, q, s], n = [0, 0, 0]; n[ax] = s; id.push(this.vert(P(...c), n, V3.norm(c), o.cols && o.cols[ax] !== undefined ? o.cols[ax] : col)); } this.quad(...id); } };
    if (o.rot) { const c = [x, y, z]; x = y = z = 0; this.put(c, o.rot, add); } else add(); return this;
  }
  /* thin curved sheet: f(u,v) gives a point, u and v from 0 to 1. Used for capes, flags, big shields */
  sheet(nu, nv, f, col, th = .05, col2) {
    if (this.low) { nu = Math.ceil(nu * .6); nv = Math.ceil(nv * .6); }
    const P = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(f(i / nu, j / nv)); const at = (i, j) => P[clamp(i, 0, nu) + clamp(j, 0, nv) * (nu + 1)];
    for (const sd of [1, -1]) { const id = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const du = V3.sub(at(i + 1, j), at(i - 1, j)), dv = V3.sub(at(i, j + 1), at(i, j - 1)), n = V3.mul(V3.norm(V3.cross(du, dv)), sd), e = V3.add(V3.mul(V3.norm(du), i === 0 ? -1 : i === nu ? 1 : 0), V3.mul(V3.norm(dv), j === 0 ? -1 : j === nv ? 1 : 0)); id.push(this.vert(V3.add(at(i, j), V3.mul(n, th / 2)), n, V3.norm(V3.add(n, V3.mul(e, 1.2))), typeof col === 'function' ? col(i / nu, j / nv, sd) : sd > 0 || col2 === undefined ? col : col2)); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = i + j * (nu + 1); this.quad(id[a], id[a + 1], id[a + nu + 2], id[a + nu + 1]); } }
    return this;
  }
}

/* ---------- shaders ---------- */
const NC = 30; // colours per side
const AVG = {'grass': [0.461, 0.638, 0.238], 'dry': [0.869, 0.689, 0.48], 'snow': [0.907, 0.932, 0.936]}; // the mean colour of each painted ground

const NOISE = `
float hsh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 hsh2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
uniform highp sampler2D uNs; // four random numbers per texel, those of the four corners of a square: one look instead of four long sums
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 c=textureLod(uNs,(i+.5)/256.,0.);return mix(mix(c.x,c.y,f.x),mix(c.z,c.w,f.x),f.y);}`;

const TOON_VS = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aO; layout(location=3) in vec2 aC; layout(location=4) in vec3 aV;
layout(location=5) in vec4 iA; layout(location=6) in vec4 iB; layout(location=7) in vec4 iC; layout(location=8) in vec4 iD;
uniform mat4 uVP; uniform float uT,uInk,uFogD; uniform int uPass,uAct; uniform vec3 uL; uniform vec3 uG0; uniform vec3 uPal[${NC * 2}];
out vec3 vN; out vec3 vW; out vec3 vLP; flat out vec3 vC; flat out int vK; flat out int vB; out float vF; out float vAO;
void rx(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
void ry(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
void rz(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
vec2 two(float v){float a=floor(v/4096.);return vec2(a,v-a*4096.)*.0025-5.12;} // two numbers from one
vec3 pick4(float s,vec3 a,vec3 b,vec3 c,vec3 d){return s<.3?a:s<.6?b:s<.85?c:d;}
void main(){
  vec3 p=aP,n=aN,o=aO; int b=int(aC.y+.5),k=int(aC.x+.5);
  float ph=iB.x,wa=iB.y,at=iB.z,gd=iB.w,aim=iD.x,sd=iD.y,pan=iD.z,ch=iD.w;
  if(uAct==12){ // grass of the film: its light is that of the ground it stands on, and the wind bends the tips
    float y2=aP.y*aP.y; p.x+=(sin(uT*2.3+iA.x*.4+iA.z*.25)*.34+sin(uT*5.1+sd*30.)*.1)*y2; p.z+=sin(uT*1.7+iA.x*.2-iA.z*.35)*.2*y2; n=vec3(0.,1.,0.); }
  else if(uAct==100){ rx(p,iB.x);rx(n,iB.x);rx(o,iB.x); } // arrows and stones: pitch only
  else if(uAct==10){ // the dragon. ph flap, wa how strong, at pitch, gd folded, iC.x height, aim neck (1 down, -1 up), pan roll, ch legs out
    if(b==41){ float s=p.x<0.?-1.:1.,r=max(abs(p.x)-1.,0.),e=1.-gd; float an=e*(wa*(.72*sin(ph)+.1)+wa*.075*r*sin(ph-1.15)+.1-.012*r)+gd*.34,fo=gd*1.24,rr=r*(1.-.44*gd); // skin and bones bend more the further out they are
      float zz=p.z*(1.-.5*gd),q=rr*cos(fo); p=vec3(s*(min(abs(p.x),1.)+q*cos(an)),p.y+q*sin(an)+rr*.12*gd,zz-rr*sin(fo)); float nx=n.x*s,ox=o.x*s; n=vec3(s*(nx*cos(an)-n.y*sin(an)),nx*sin(an)+n.y*cos(an),n.z); o=vec3(s*(ox*cos(an)-o.y*sin(an)),ox*sin(an)+o.y*cos(an),o.z); }
    else if(b==42){ float l=clamp((p.z-2.6)/4.2,0.,1.); vec3 c=vec3(0.,3.2,2.5); p-=c; float a=(aim>0.?aim*.62:aim*.58)*l+.04*sin(uT*1.7),y=.16*sin(uT*1.1+1.)*l*(1.-abs(aim)*.7); rx(p,a);rx(n,a);rx(o,a); ry(p,y);ry(n,y);ry(o,y); p+=c; p.z+=max(aim,0.)*.5*l; }
    else if(b==43){ float l=max(-p.z-3.,0.); p.x+=sin(uT*2.1-l*.5)*l*(.07+.05*ch); p.y+=l*(.05*sin(uT*1.6-l*.4)+.05*wa*sin(ph-1.6-l*.3)+.02-.17*gd*ch)+ch*gd*.12*l*l*.09; }
    else if(b==44||b==45){ p-=aV; float a=(1.-ch)*(b==44?1.25:1.05); rx(p,a);rx(n,a);rx(o,a); p+=aV; }
    vec3 c=vec3(0.,2.7,0.); p-=c; rx(p,at);rx(n,at);rx(o,at); rz(p,pan);rz(n,pan);rz(o,pan); p+=c; p.y+=iC.x-.34*sin(ph)*wa+.03*sin(uT*1.9)*(1.-wa);
  }
  else if(uAct==11){ // one man, two swords. Two numbers travel in each value (see pack). His knees and elbows bend, his back turns, his cloth follows late
    vec2 w0=two(wa),A=two(at),Q=two(gd),W=two(sd),Ln=two(aim),Tw=two(pan),E=two(ch); vec2 Ph=two(ph); ph=Ph.x; float flip=Ph.y,run=max(w0.x,0.),bow=max(-w0.x,0.),lag=w0.y,lean=Ln.x,tk=clamp((Ln.y-1.6)/.9,0.,1.),bk=clamp(-Ln.y,0.,1.),cr=clamp(Ln.y,0.,1.6)*(1.-tk),tb=1.,hk=0.,hs=0.; vec3 c,p2=p,n2=n,o2=o;
    if(b==1||b==2){
      float f=b==1?1.:-1.,th=f*sin(ph)*1.05*run+cr*(b==1?-1.05:.62)-2.05*tk+(b==1?.95:.55)*bk,kn=(.22+1.3*max(0.,-f*cos(ph+.45)))*run+cr*(b==1?1.25:.6)+2.2*tk+(b==1?1.75:1.35)*bk; // tk: rolled up small in the air. bk: both heels behind him, like a bow
      c=vec3(aV.x,.5,.02); p-=c; float a=kn*smoothstep(.64,.38,aP.y); rx(p,a);rx(n,a);rx(o,a); p+=c;
      p-=aV; float z=-f*cr*.2; rz(p,z);rz(n,z);rz(o,z); rx(p,th);rx(n,th);rx(o,th); p+=aV; tb=.12;
    }else if(b==3||b==4||b==20||b==21){
      bool R=b==3||b==20; float s=R?-1.:1.,a;
      if(b>=20){ a=R?W.x:W.y; hk=clamp((a-2.5)*2.,0.,1.); hs=clamp(a-3.,0.,1.); if(a>2.5)a=1.25;
        if(hk>0.){ // on the way into its sheath, on the other hip: edge up, along the line of the sheath
          vec3 U=normalize(vec3(-.19*s,-.3,-1.16)),V=normalize(vec3(0.,1.,0.)-U*U.y),X=cross(-U,V); float l=.82-aP.y,l2=l>.16?.16+(l-.16)*.62:l,t=clamp((l-.16)/1.85,0.,1.),sx=aP.x-.4*s,sz=aP.z-.02+.14*t*t; if(l>.16){sx*=.8;sz*=.55;}
          p2=vec3(-.25*s,1.1,.24)+U*(l2-.15-(1.-hs)*.5)+X*sx+V*sz; n2=X*n.x-U*n.y+V*n.z; o2=X*o.x-U*o.y+V*o.z; }
        c=vec3(.4*s,.82,.02); p-=c; rx(p,a);rx(n,a);rx(o,a); p+=c; }
      a=-(R?E.x:E.y)*(b>=20?1.:smoothstep(1.27,1.09,aP.y)); c=vec3(.4*s,1.18,0.); p-=c; rx(p,a);rx(n,a);rx(o,a); p+=c;
      c=vec3(.36*s,1.5,0.); p-=c; a=(R?Q.x:Q.y)*s; rz(p,a);rz(n,a);rz(o,a); a=R?A.x:A.y; rx(p,a);rx(n,a);rx(o,a); p+=c;
    }
    else if(b==5){ c=vec3(0.,1.66,0.); p-=c; float a=-lean*.62+.02*sin(uT*1.7)+bow,y=-Tw.x*.72; rx(p,a);rx(n,a);rx(o,a); ry(p,y);ry(n,y);ry(o,y); p+=c; }
    else if(b==6||b==9){ // scarf and hair: built straight backwards. They hang, wave, and swing out when he turns
      float k2=b==6?1.:.55,l=max(-(aP.z-aV.z),0.),sg=aP.x<0.?-1.:1.; p.x+=sin(uT*(4.2+run*4.)-l*3.1+sg*.9)*l*.11*k2+lag*l*l*.32*k2+sg*l*.05; p.y+=sin(uT*(3.7+run*5.)-l*3.7+sg)*l*(.07+.07*run)*k2;
      p-=aV; float a=-(1.-clamp(run,0.,1.))*(b==6?1.02:1.18)+.09*sin(uT*1.6+sg)-lean*.75*run; rx(p,a);rx(n,a);rx(o,a); p+=aV; }
    else if(b==8){ float l=clamp(1.05-aP.y,0.,1.); p.z-=l*l*(.62*run+.1+.3*cr)+sin(uT*(3.+run*6.)+aP.x*6.-l*5.)*l*(.035+.07*run); p.x+=lag*l*l*.42+sign(aP.x)*l*l*(.1*run+.22*cr); p.y+=l*l*.22*run; tb=.2; }
    else tb=smoothstep(.95,1.42,aP.y);
    float a=lean*(.3+.7*tb),y=Tw.x*(.25+.75*tb),z=Tw.y*tb; if(b==1||b==2)a=0.;
    c=vec3(0.,.98,0.); p-=c; ry(p,y);ry(n,y);ry(o,y); rz(p,z);rz(n,z);rz(o,z); rx(p,a);rx(n,a);rx(o,a); p+=c;
    if(hk>0.){ tb=smoothstep(.95,1.42,min(p2.y,1.1)); a=lean*(.3+.7*tb); y=Tw.x*(.25+.75*tb); z=Tw.y*tb; p2-=c; ry(p2,y);ry(n2,y);ry(o2,y); rz(p2,z);rz(n2,z);rz(o2,z); rx(p2,a);rx(n2,a);rx(o2,a); p2+=c; p=mix(p,p2,hk); n=normalize(mix(n,n2,hk)); o=mix(o,o2,hk); }
    if(flip!=0.){ c=vec3(0.,1.12,0.); p-=c; rx(p,flip);rx(n,flip);rx(o,flip); p+=c; } // head over heels
    p*=vec3(.95,1.2,.95); n.y*=.85; // tall and slim
    p.y+=iC.x-cr*.34+(.07*abs(cos(ph))-.05)*run+.012*sin(uT*2.1)*(1.-min(run,1.));
  }
  else{
    bool hand=b>=27&&b<=30; if(hand)b=b==27?3:b==28?4:b==29?15:16; // forearms and what they hold: they also turn around the elbow
    float wu=smoothstep(0.,.26,at),st=smoothstep(.26,.4,at),rc=1.-smoothstep(.58,1.,at); if(at<=0.){wu=0.;st=0.;rc=0.;}
    bool rider=b>=14&&b<=18; int q=rider?(b==14?0:b==15?3:b==16?4:b==17?5:6):b; float bob=0.;
    int cw=int(fract(sd*13.71)*4.); ch=clamp(ch*1.9-fract(sd*5.3)*.9,0.,1.); // what kind of winner he is, and not all at once
    vec3 pv=aV; p-=pv; float a=0.,ay=0.,az=0.; vec3 mv=vec3(0.);
    /* men on foot move with their whole body. Every one of them does it a little differently (v), nobody swings like a clock:
       the thigh shoots forward and pushes back slowly, the heel kicks up, the foot rolls, hips and shoulders turn against each other, arms are bent */
    bool foot=b<=6&&uAct!=7&&uAct!=6; float v=fract(sd*17.3),v2=fract(sd*41.7),kd=0.; if(at>=1.99){kd=floor(at*.5);at-=kd*2.;}
    if(foot){ ph+=sd*6.28; wu=smoothstep(0.,.27,at)*(1.-smoothstep(.6,.95,at)); st=smoothstep(.25,.37,at); rc=1.-smoothstep(.55,1.,at); if(at<=0.){wu=0.;st=0.;rc=0.;} else if(at>.37)st+=.16*sin((at-.37)*22.)*exp(-(at-.37)*8.); }
    float die=foot?min(iC.x*3.2,1.):0.,buck=sin(min(iC.x*3.6,1.)*3.14159),dk=floor(v2*3.),hurt=foot&&iC.x<=0.?min(iC.y*1.5,1.):0.; if(die>0.){aim*=1.-die;gd=0.;}
    float w=min(wa,1.2)*(.88+.24*v),still=1.-min(wa,1.),fight=foot&&(uAct==0||uAct==1||uAct==2||uAct==8)?aim*still:0.,idle=foot?still*(1.-die):0.;
    float lead=v>.5||uAct!=0?1.:-1.,shuf=sin(uT*(2.1+v)+sd*50.)*fight*.12,sway=sin(uT*(.7+.5*v)+sd*40.)*idle;
    float lg1=.9*sin(ph)+.2*sin(2.*ph+.9)-.2,lg2=-.9*sin(ph)+.2*sin(2.*ph+.9)-.2; // sin(2ph) is the same for both legs
    float t1=lg1*w*.95-.46*fight*lead+shuf-.42*st*rc*(lead>0.?1.:-.6)+(cw==2?-1.15*ch:0.)+(cw==2?0.:-.1*sway),t2=lg2*w*.95+.42*fight*lead-shuf+.42*st*rc*(lead>0.?.7:-1.)+(cw==2?.75*ch:0.)+(cw==2?0.:.1*sway);
    if(!foot){t1=sin(ph)*.82*wa;t2=-t1;}
    t1+=buck*(dk==1.?-.9:-.35)-.35*die*v; t2+=buck*(dk==1.?-.7:.1)+.3*die*(v-.5);
    if((q==1||q==2)&&foot){ // knees and ankles
      float s0=q==1?1.:-1.,kn=w*(.2+1.75*pow(max(0.,-s0*cos(ph+.3)),1.4)),ank=w*(.75*max(0.,s0*sin(ph))-.4*max(0.,-s0*sin(ph)));
      kn+=(q==1)==(lead>0.)?.62*fight+.42*st*rc:.36*fight+.1*st*rc; kn+=(cw==2?(q==1?1.35:1.5)*ch:0.)+.1*idle*(1.+(q==1?1.:-1.)*sway)+buck*1.2+die*(q==1?.55*v:.8*v2)+.35*hurt;
      vec3 kc=vec3(0.,.1-aV.y,-.02); float an=ank*smoothstep(.17,.07,aP.y); p-=kc; rx(p,an);rx(n,an);rx(o,an); p+=kc;
      kc=vec3(0.,.54-aV.y,.02); float kr=kn*smoothstep(.7,.42,aP.y); p-=kc; rx(p,kr);rx(n,kr);rx(o,kr); p+=kc; }
    if(hand){ // elbows
      float e=uAct==0?(kd<.5?.25+(1.25*wu-1.6*st)*rc:kd<1.5?.3+(.5*wu-.75*st)*rc:kd<2.5?.35+(.8*wu-1.05*st)*rc:.25+(.2*wu+.5*st)*rc)+.75*w-.35*sin(ph)*w+.45*fight*(.7+.6*v):uAct==3&&q==3?1.75*aim*(1.-st*rc):uAct==8?.3+(.8*wu-1.*st)*rc:(uAct==1||uAct==5)&&q==4?.25*gd+.3*w:uAct==2&&q==4?.35+.4*w:0.; if(q==4&&uAct==0)e=.25+.7*w+.35*sin(ph)*w+.3*gd+.25*fight;
      e+=.1*sin(uT*(1.3+v)+sd*31.)*idle+die*(.3+.7*v); e=max(e,-.05);
      vec3 ec=vec3(q==3?-.12:.12,-.3,-.05); if(rider)ec*=.94; p-=ec; rx(p,-e);rx(n,-e);rx(o,-e); p+=ec; }
    if(q==1)a=t1; else if(q==2)a=t2;
    if(b==0&&foot&&aP.y<1.1){ // the skirt of the tunic goes with the legs
      float l=clamp((1.1-aP.y)/.7,0.,1.),sk=mix(t1,t2,smoothstep(-.16,.16,aP.x))*l*.82; vec3 c0=vec3(0.,1.08,0.); p-=c0; rx(p,sk);rx(n,sk);rx(o,sk); p+=c0; p.z+=sin(uT*3.+aP.x*7.+sd*20.)*.02*l*(1.+wa*2.); }
    else if(q==3){
      if(uAct==0){ if(!foot||kd<.5){a=(-1.1*wu+2.5*st)*rc;ay=(-.7*wu+1.3*st)*rc;} // from above across
        else if(kd<1.5){a=(-1.25*wu-.1*st)*rc;ay=(-1.5*wu+2.9*st)*rc;az=.25*wu*rc;} // flat from one side to the other
        else if(kd<2.5){a=(-1.2*wu+.15*st)*rc;ay=(1.05*wu-2.5*st)*rc;az=-.2*wu*rc;} // and back again
        else {a=(.85*wu-2.9*st)*rc;ay=(.5*wu-.9*st)*rc;} } // from below upwards
      else if(uAct==1||uAct==5){a=1.42*aim+(uAct==5?.16*(1.-aim):.08*(1.-aim));mv.z=(-.45*wu+1.5*st)*rc;mv.y=.12*aim;}
      else if(uAct==2){a=(-1.7*wu+3.2*st)*rc;if(foot&&kd>.5){ay=(kd<1.5?-1.:.8)*(.8*wu-1.6*st)*rc;a*=.82;}}
      else if(uAct==3){a=-1.45*aim;mv.z=-.26*aim*(1.-st*rc);ay=.5*aim;}
      else if(uAct==4)a=-1.5*aim+(-.25*st*rc);
      else if(uAct==9){a=1.5*aim+.06*(1.-aim)-.3*st*rc;mv.y=.2*aim;mv.z=(-.12-.22*st*rc)*aim;}
      else if(uAct==8)a=(-.4*wu+.9*st)*rc;
      a+=sin(ph)*(foot?.5:.3)*wa*(uAct==1||uAct==5||uAct==9?.15:1.)*(1.-aim); if(foot&&uAct!=3&&uAct!=4){a+=(.09*sin(uT*(1.5+v)+sd*23.)+.12*(v-.5))*idle-.22*fight*v2;az+=-.1*idle*v2-.06*w;}
    }
    else if(q==4){
      if(uAct==3){a=-1.5*aim;} else if(uAct==4){a=-1.35*aim;} else if(uAct==9){a=-1.15*aim;ay=-.3*aim;} else {a=-sin(ph)*(foot?.42:.22)*wa;mv.z=.22*gd;mv.y=.16*gd;if(foot){a+=.07*sin(uT*(1.2+v2)+sd*29.)*idle-.18*fight+.3*st*rc;az+=.08*idle*v;}}
    }
    else if(q==5){az=sin(ph)*.05*wa;a=.05*sin(uT*1.7+sd*20.)+(-.16*gd);ay=.18*sin(uT*.6+sd*40.)*(1.-wa);if(foot){ay+=.3*smoothstep(.3,.8,sin(uT*(.35+.3*v)+sd*60.))*idle*(1.-aim)*(v2>.5?1.:-1.);a+=-.26*w-.1*fight+.35*hurt+.55*die*(dk==1.?1.:-1.);az+=-.1*sway;}}
    else if(q==6){a=.12+wa*.55+sin(uT*5.+sd*9.)*.07*(1.+wa);}
    else if(b==8)a=sin(ph)*.85*wa; else if(b==9)a=sin(ph+.7)*.85*wa; else if(b==10)a=sin(ph+2.7)*.85*wa; else if(b==11)a=sin(ph+3.3)*.85*wa;
    else if(b==12){a=sin(ph+1.2)*.12*wa+.05*sin(uT*1.3+sd*30.)+(uAct==6?(-.55*wu+.75*st)*rc:0.);}
    else if(b==13)a=.35*wa+.12*sin(uT*3.+sd*12.);
    else if(b==20)a=(uAct==7)?(1.85*st*rc):0.;
    else if(b==21)a=ph;
    else if(b==22)a=.18*sin(uT*1.6+sd*9.)+(uAct==6?(1.1*wu-1.5*st)*rc:0.);
    else if(b==23)ay=.22*sin(uT*2.2+sd*9.); else if(b==24)ay=-.22*sin(uT*2.2+sd*9.);
    else if(b==26){az=.035*sin(uT*1.1+sd*20.);a=.03*sin(uT*.9+sd*11.);}
    if((q==3||q==4)&&foot&&die>0.){float s1=q==3?-1.:1.;a+=(dk==1.?-.7:-2.1-.7*(q==3?v:v2))*die;az+=s1*(.5+.7*(q==3?v2:v))*die;}
    if(q==3||q==4){float up=max(pan*(1.+.12*sin(uT*22.+sd*9.)),0.);a=mix(a,(uAct==1||uAct==5||uAct==9)&&q==3?.5*sin(uT*14.+sd*9.):-2.7,up);if(q==3&&uAct!=1&&uAct!=5&&uAct!=9)a-=(cw==2?.35:cw==0?2.35+.42*sin(uT*5.+sd*40.):2.5+.15*sin(uT*3.+sd*9.))*ch; if(q==4&&cw==3&&!rider)a-=2.4*ch;if((uAct==1||uAct==5||uAct==9)&&q==3)mv.y+=.5*ch;}
    if(b==19){float w=p.x;p.z+=sin(w*2.6-uT*7.+sd*9.)*.16*min(w,1.4);p.y+=sin(w*1.9-uT*6.+sd*9.)*.07*w;n=normalize(n+vec3(-.45*cos(w*2.6-uT*7.+sd*9.),0.,0.));}
    if(a!=0.){rx(p,a);rx(n,a);rx(o,a);} if(ay!=0.){ry(p,ay);ry(n,ay);ry(o,ay);} if(az!=0.){rz(p,az);rz(n,az);rz(o,az);}
    p+=pv+mv;
    bool horse=b>=7&&b<=18;
    if(uAct!=7&&b!=25&&b!=26){
      bool leg=b==1||b==2||(b>=8&&b<=11);
      if(!leg||foot)p.y+=horse?(.5+.5*sin(ph+.5))*.2*wa:foot?(sin(ph+.25)*sin(ph+.25)*.15-.055)*w:abs(sin(ph))*.1*wa;
      if(horse&&!leg){float g=sin(ph)*.05*wa+(uAct==6?(-.2*wu+.22*st)*rc:0.);rx(p,g);}
      if(!horse){p.y*=1.+.014*sin(uT*2.3+sd*20.)*(1.-wa);float ln=.13*wa+(.2*st-.1*wu)*rc-.12*gd+(foot?.05*w+(.1*st-.08*wu)*rc-.3*hurt+buck*(dk==1.?.55:-.3)-.12*die*(dk==1.?-1.:1.):0.);{ // he bends at the waist and turns his shoulders into the blow; his legs stay under him
          float w1=leg?0.:smoothstep(1.0,1.5,b==0?aP.y:2.),tw=((uAct==0||uAct==2||uAct==8?-.62*wu+1.15*st:uAct==1?-.5*wu+.75*st:0.)*rc+(uAct==3?-.75*aim*(1.-st*rc*.4):0.)*(foot&&uAct==0&&kd>.5?kd<1.5?1.35:kd<2.5?-1.1:-.8:1.)+(foot?.36*sin(ph-.25)*w+.22*fight*lead+.1*sin(uT*(1.4+v)+sd*37.)*idle+(v-.5)*1.1*die+.5*hurt*(v2-.5):.16*sin(ph)*wa))*w1; vec3 wc=vec3(0.,1.08,0.); p-=wc; if(b!=5){ry(p,tw);ry(n,tw);ry(o,tw);}else{ry(p,tw*.25);ry(n,tw*.25);ry(o,tw*.25);} float l2=(ln*1.7+.14*fight)*(leg?0.:mix(.25,1.,w1)); rx(p,l2);rx(n,l2);rx(o,l2); p+=wc; p.y-=foot?.1*fight+.09*st*rc+.05*wu*rc+.02*abs(sway)+.022*sin(uT*(4.2+2.*v)+sd*30.)*fight+buck*(dk==1.?.42:.16)+.05*hurt:.075*fight+.05*st*rc; }
        p.z+=(foot?.42*st-.12*wu-.2*hurt/max(rc,.3):.28*st)*rc;
        if(foot){ float yw=-.13*sin(ph)*w,rl=.055*cos(ph)*w+.045*sway; vec3 hc=vec3(0.,leg?1.05:0.,0.); p.x+=(.05*sway-.045*cos(ph)*w)*smoothstep(0.,1.,p.y); p-=hc; ry(p,yw);ry(n,yw); rz(p,leg?rl*.3:rl);rz(n,leg?rl*.3:rl); p+=hc; } }
      else if(rider){p.y+=.012*sin(uT*2.3+sd*20.);}
      if(ch>0.){ // after the victory: some shake their weapon in the air, some leap now and then, some go down on one knee to breathe, some lift both arms and turn around
        if(cw==0)p.y+=max(0.,sin(uT*5.+sd*40.))*.07*ch;
        else if(cw==1){float h=fract(uT*.55+sd*7.);h=h<.42?sin(h/.42*3.14159):0.;p.y+=h*.62*ch;}
        else if(cw==2&&!horse){p.y-=.44*ch;}
        else if(cw==3&&!horse){ry(p,(.7*sin(uT*1.3+sd*20.))*ch);ry(n,(.7*sin(uT*1.3+sd*20.))*ch);p.y+=.05*abs(sin(uT*4.+sd*9.))*ch;}
        else p.y+=.08*abs(sin(uT*4.+sd*9.))*ch;
      }
    }
    float d=iC.x; if(d>0.){float f=min(d*2.6,1.);f=f*f*(3.-2.*f);if(horse){rz(p,1.45*f);rz(n,1.45*f);rz(o,1.45*f);p.y+=.55*f;}else if(foot){ // not like a plank: knees give way, arms fly up, he turns while he falls, and some go down on their knees first
        float g1=dk==1.?smoothstep(.12,.42,d):smoothstep(0.,.36,d),bn=smoothstep(.36,.46,d)*(1.-smoothstep(.46,.58,d)),r1=dk==1.?1.42*g1:-1.5*g1,y1=(dk==2.?1.3:.5)*(v-.5)*2.*g1,z1=dk==2.?.55*(v2>.5?1.:-1.)*sin(g1*3.14)+.25*g1*(v-.5):0.; ry(p,y1);ry(n,y1);ry(o,y1); rz(p,z1);rz(n,z1);rz(o,z1); rx(p,r1);rx(n,r1);rx(o,r1); p.y+=sin(g1*3.14)*(dk==1.?.12:.34)+.25*g1+.07*bn; }
      else{rx(p,-1.5*f);rx(n,-1.5*f);rx(o,-1.5*f);p.y+=sin(f*3.14)*.5+.28*f;}p*=1.-smoothstep(.72,1.,d);}
  }
  /* procedural ambient occlusion: darker near feet, under helmets/brims, under arms and shields.
     Heads stay completely smooth with no face patterns or shadows. */
  float ao=1.;
  bool farHill=b==25&&length(aP.xz)>10.;
  if(uAct!=100&&!farHill){
    ao*=mix(.65,1.,smoothstep(-.04,.55,max(p.y,0.))); // darker near feet and ground base
    if(b==0){
      float armpit=smoothstep(.18,.32,abs(aP.x))*smoothstep(1.05,1.4,aP.y)*smoothstep(1.78,1.55,aP.y);
      ao*=1.-armpit*.24; // under arms / shoulders
      float shSide=smoothstep(.08,.36,aP.x)*smoothstep(-.05,.2,aP.z)*smoothstep(.8,1.3,aP.y);
      ao*=1.-shSide*.16; // behind shield
      ao*=mix(.84,1.,smoothstep(1.9,1.72,aP.y)); // under helmet collar on upper shoulders
    }
    else if(b==14){
      float armpit=smoothstep(.26,.46,abs(aP.x))*smoothstep(-.35,.35,aN.y);
      ao*=1.-armpit*.18;
      ao*=mix(.84,1.,smoothstep(-.55,.25,aN.y));
    }
    else if(b==5||b==17){
      float dy=aP.y-aV.y;
      ao*=mix(.78,1.,smoothstep(0.,.24,dy)); // under neck collar
      if(k==5){
        /* clean uniform brim darkening strictly at the top edge where helmet/turban meets head */
        ao*=mix(1.,.82,smoothstep(.56,.72,dy));
      }else{
        ao*=mix(.84,1.,smoothstep(-.55,.25,aN.y)); // underside of helmet brim / turban folds
      }
    }
    else if(b==3||b==4||b==15||b==16){
      ao*=mix(.80,1.,smoothstep(-.60,.25,aN.y)); // under arms and shield rim
      if(b==4||b==16)ao*=mix(.78,1.,smoothstep(-.35,.20,aN.z)); // inner side of shield
    }
    else if(b==1||b==2){
      ao*=mix(.76,1.,smoothstep(.74,.48,aP.y)); // under tunic hem on upper legs
    }
    else if(b==7){
      ao*=mix(.74,1.,smoothstep(-.65,.20,aN.y)); // under animal belly & saddle cloth
    }
    else if(b==6||b==18){
      ao*=mix(.80,1.,smoothstep(-.25,.35,aN.z)); // inner side of cape
    }
  }
  vAO=clamp(ao,.52,1.);
  vLP=aP;
  p*=iC.z; ry(p,iA.w);ry(n,iA.w);ry(o,iA.w); vec3 w=p+iA.xyz;
  if(uPass==0){float h=max(w.y-iA.y,0.);w.xz-=uL.xz/uL.y*h;w.y=iA.y+.05;}
  vec4 c=uVP*vec4(w,1.);
  if(uPass==1){
    /* ink outline: thinner far away, stronger close up (constant for card thumbnails) */
    float dist=max(c.w,1.);
    float inkSc=uFogD>400.?1.0:mix(1.42,.44,smoothstep(15.,98.,dist));
    w+=o*uInk*c.w*inkSc;
    c=uVP*vec4(w,1.);
  }
  gl_Position=c; vN=n; vW=w; vF=iC.y; vK=k; vB=b;
  int tm=int(iC.w+.5); vec3 col=uPal[k+tm*${NC}]; float hs=fract(sd*7.31);
  if(k==5)col=pick4(hs,vec3(1.,.86,.73),vec3(.94,.74,.58),vec3(.76,.53,.37),vec3(.55,.36,.25));
  else if(k==6)col=pick4(fract(sd*3.7),vec3(.16,.13,.22),vec3(.37,.22,.14),vec3(.72,.46,.2),vec3(.13,.2,.36));
  else if(k==12)col=pick4(fract(sd*5.1),vec3(.58,.36,.22),vec3(.36,.22,.17),vec3(.82,.72,.6),vec3(.25,.21,.26));
  if(k==3||k==4||k==25)col=mix(col,uPal[tm*${NC}],k==4?.30:.20)*.90; // steel mirrors the colours of its own army
  if(uAct==12)col=uG0*mix(.62,1.3,clamp(aP.y*1.7,0.,1.))*mix(vec3(.9,.95,.9),vec3(1.12,1.08,.86),sd);
  vC=uPass==1?mix(col*.14,tm==0?vec3(.04,.06,.20):vec3(.20,.03,.07),.68):col;
}`;

const TOON_FS = `#version 300 es
precision highp float; precision highp int;
in vec3 vN; in vec3 vW; in vec3 vLP; flat in vec3 vC; flat in int vK; flat in int vB; in float vF; in float vAO;
uniform int uPass; uniform vec3 uL,uE,uShade,uFog,uSun,uSkyA,uSkyB,uG0; uniform float uFogD,uSnowT;
out vec4 O;
void main(){
  float dist=length(vW-uE);
  float fog=clamp((dist-uFogD)/(uFogD*1.05),0.,.88);
  if(uPass==0){
    vec3 shC=uShade*vec3(.12,.16,.40);
    O=vec4(shC,.34*(1.-fog*.82));
    return;
  }
  if(uPass==1){
    O=vec4(mix(vC,uFog,fog*fog),1.);
    return;
  }
  vec3 n=normalize(vN),v=normalize(uE-vW),L=normalize(uL);
  int k=vK;
  /* fire (only on ground, torches, rockets, or dragon scale gaps — never on people or animals) */
  if(k==26){
    vec3 fc=vC*1.18+vec3(.14,.08,0.);
    fc=mix(fc,vec3(1.),clamp(vF,0.,1.)*.7);
    O=vec4(mix(fc,uFog,fog*fog),1.);
    return;
  }
  /* visor slits & deep hood interior */
  if(k==11&&(vB==5||vB==17)){
    vec3 ic=mix(vC,vec3(1.),clamp(vF,0.,1.)*.85);
    O=vec4(mix(ic,uFog,fog*fog),1.);
    return;
  }
  bool isSteel=(k==3||k==4||k==25);
  bool isGold=(k==10||k==28);
  bool isCloth=(k==0||k==1||k==2||k==9||k==16||k==23||k==24);
  bool isLeather=(k==7||k==22);
  bool isWood=(k==8||k==20||k==21);
  bool isLeaf=(k==17||k==18);
  bool isScenery=(vB==25||vB==26);
  bool isSkin=(k==5);

  vec3 base=vC;
  float fw=length(fwidth(vLP));
  /* cloth: fine anti-aliased woven textile pattern */
  if(isCloth){
    float wf=smoothstep(.16,.02,fw);
    if(wf>.01){
      float u=vLP.x+vLP.z*.72,w=vLP.y;
      float weave=sin(u*165.)*sin(w*165.);
      float rib=sin((u-w)*72.)*.35;
      base*=1.+(weave*.055+rib*.028)*wf;
    }
  }
  /* leather: dark, rich and matte */
  else if(isLeather){
    float gf=smoothstep(.18,.025,fw);
    float grain=sin(vLP.x*95.+sin(vLP.y*70.)*1.7)*sin(vLP.z*95.+vLP.y*60.);
    base*=.89+grain*.025*gf;
  }
  /* wood / straw: subtle grain */
  else if(isWood){
    float gf=smoothstep(.20,.03,fw);
    float grain=sin(vLP.y*58.+sin(vLP.x*32.+vLP.z*32.)*1.6);
    base*=1.+grain*.038*gf;
  }
  else if(k==11){
    base*=1.05;
  }

  /* 3 clean anime light steps: cool blue shadows, clean midtone, warm sunlit light */
  float d=dot(n,L);
  float lit=d+(vAO-1.)*.44;
  float s1=isCloth?smoothstep(-.12,.05,lit):smoothstep(-.07,.02,lit);
  float s2=isCloth?smoothstep(.42,.58,lit):smoothstep(.47,.56,lit);

  vec3 coolShade=mix(uShade,uShade*vec3(.82,.90,1.16),.46);
  if(isGold)coolShade=mix(coolShade,vec3(.72,.48,.34),.52);
  else if(isLeather)coolShade*=vec3(.86,.86,.92);
  else if(isSkin)coolShade=mix(coolShade,vec3(.78,.64,.72),.32);

  vec3 warmMid=mix(vec3(1.),uSun,.60);
  vec3 warmLight=uSun*vec3(1.13,1.10,1.03);

  vec3 colShadow=base*coolShade;
  vec3 colMid=base*warmMid;
  vec3 colLight=min(base*warmLight+uSun*vec3(.048,.038,.014),vec3(1.04));

  vec3 c=mix(colShadow,colMid,s1);
  c=mix(c,colLight,s2);
  /* warm ground bounce into cool shadow undersides */
  c+=base*uG0*max(-n.y,0.)*(1.-s1)*.16;
  /* darker near feet and under helmets, shields and arms */
  c*=mix(.72,1.,vAO);

  vec3 h=normalize(L+v);
  float ndh=max(dot(n,h),0.);
  float ndv=max(dot(n,v),0.);

  /* steel: painted anime sky reflection + sharp moving highlights */
  if(isSteel){
    vec3 R=reflect(-v,n);
    vec3 envGround=mix(uG0*.72,uSkyB*.85,smoothstep(-.48,0.,R.y));
    vec3 envSky=mix(uSkyB,uSkyA,smoothstep(0.,.65,R.y));
    vec3 envCol=R.y<0.?envGround:envSky;
    float horBand=smoothstep(.16,0.,abs(R.y-.04));
    envCol=mix(envCol,mix(uSkyB,vec3(1.),.45),horBand*.55);
    float reflStr=(k==4)?.12:.20;
    c=mix(c,envCol*(.72+.45*s1),reflStr);
    float sheen=smoothstep(.66,.74,ndh)*.13;
    float glint=smoothstep(.93,.96,ndh)*.62;
    float moveStreak=smoothstep(.76,.83,ndh+.04*sin(vLP.y*24.+ndv*5.))*.09;
    c+=uSun*(sheen+moveStreak)+vec3(1.,.99,.95)*glint;
  }
  /* gold & bronze: warm shine */
  else if(isGold){
    vec3 R=reflect(-v,n);
    vec3 envWarm=mix(vec3(.58,.36,.16),mix(uSkyB,vec3(1.,.86,.48),.6),smoothstep(-.35,.55,R.y));
    c=mix(c,envWarm*(.78+.38*s1),.20);
    float broad=smoothstep(.62,.72,ndh)*.17;
    float crisp=smoothstep(.88,.93,ndh)*.46;
    c+=vec3(1.,.82,.34)*broad+vec3(1.,.97,.82)*crisp;
  }
  /* cloth: soft grazing light */
  else if(isCloth){
    float velvet=smoothstep(.52,.88,1.-ndv)*(.35+.65*s1)*.11;
    c+=base*uSun*velvet;
  }
  /* leather: subtle matte finish */
  else if(isLeather){
    c+=uSun*smoothstep(.62,.88,ndh)*s1*.05;
  }
  /* foliage: sunlit leaf warmth when backlit */
  else if(isLeaf){
    float backLit=smoothstep(.25,.92,dot(v,-L))*smoothstep(-.2,.6,n.y);
    c+=vec3(.24,.30,.06)*uSun*backLit*.36;
  }

  /* bright rim of natural sun/sky light so every soldier stands out from the grass */
  if(!isScenery&&k!=11){
    float rimFres=smoothstep(.54,.78,1.-ndv);
    float rimDir=.38+.62*smoothstep(-.28,.45,d);
    float rimUp=smoothstep(-.40,.22,n.y);
    float rimAmt=(isSteel||isGold)?.16:(isLeather?.14:.20);
    vec3 rimCol=mix(uSun*vec3(1.12,1.05,.92),uSkyB*1.12,.30);
    c+=rimCol*rimFres*rimDir*rimUp*rimAmt*(1.-fog*.7);
  }else if(k==11){
    float rimFres=smoothstep(.62,.84,1.-ndv)*smoothstep(-.25,.35,n.y);
    c+=mix(uSkyB,uSun,.4)*rimFres*.16*(1.-fog*.7);
  }else if(isLeaf){
    float rimFres=smoothstep(.68,.88,1.-ndv)*s1*smoothstep(-.1,.5,n.y);
    c+=uSun*vec3(1.,.96,.78)*rimFres*.12*(1.-fog);
  }

  if(uSnowT>0.&&isScenery&&!isWood)c=mix(c,mix(vec3(.66,.79,.98),vec3(.97,.99,1.),s1),smoothstep(.22,.50,n.y+(length(vLP)<12.?.16*sin(vLP.x*4.+vLP.y*3.+vLP.z*4.):0.))*.88*uSnowT);
  c=mix(c,vec3(1.),clamp(vF,0.,1.)*.62);
  O=vec4(mix(c,uFog,fog*fog),1.);
}`;

const LAND_VS = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN;
uniform mat4 uVP;
out vec3 vW,vN;
void main(){vW=aP;vN=aN;gl_Position=uVP*vec4(aP,1.);}`;

const LAND_FS = `#version 300 es
precision highp float; precision highp int;
in vec3 vW,vN;
uniform vec3 uL,uE,uFog,uShade,uSun,uG[4],uSkyA,uSkyB;
uniform float uFogD,uT,uLine,uWet,uSnow,uPicOn; uniform sampler2D uPic; uniform vec3 uAvg;
uniform vec4 uMar[3],uWod[4],uRiv,uFrd[2];
out vec4 O;
${NOISE}
void main(){
  vec2 p=vW.xz;
  vec3 N=normalize(vN),V=normalize(uE-vW),L=normalize(uL);
  float px=length(fwidth(p));
  float detailFade=smoothstep(.65,.06,px);
  float fineFade=smoothstep(.38,.03,px);
  float isSnow=max(uSnow,smoothstep(.74,.88,min(uG[0].r,min(uG[0].g,uG[0].b))));
  float isGreen=smoothstep(.04,.16,uG[0].g-uG[0].r*.82)*(1.-isSnow);

  /* 4-tone anime grass (or crisp multi-tone snow) */
  float n1=ns(p*.082)+.48*ns(p*.21+7.3);
  float n2=ns(p*.42+19.1);
  vec3 gDeep=uG[1]*vec3(.88,.93,.97);
  vec3 gMid=uG[0];
  vec3 gWarm=mix(uG[0],uG[2],.52);
  vec3 gBright=min(uG[2]*vec3(1.04,1.03,.99),vec3(1.));

  vec3 c=mix(gDeep,gMid,smoothstep(.56,.62,n1));
  c=mix(c,gWarm,smoothstep(.84,.90,n1+.08*n2));
  c=mix(c,gBright,smoothstep(1.08,1.14,n1+.15*n2));

  /* soft wind waves sweeping across the grass */
  float windPhase=dot(p,vec2(.13,.19))-uT*1.65+ns(p*.055)*2.6;
  float windWave=smoothstep(.15,.85,.5+.5*sin(windPhase))*smoothstep(.35,.75,ns(p*.04+vec2(uT*.08,uT*.05)));
  c=mix(c,min(gBright*1.07+vec3(.02,.03,0.),vec3(1.)),windWave*(1.-isSnow)*.28);

  /* small painted grass blades swaying slightly with the wind */
  vec2 bladeOff=vec2(sin(windPhase)*.14,cos(windPhase)*.08)*(1.-isSnow);
  if(detailFade*(1.-isSnow)>.02){
    float bladeA=ns((p+bladeOff)*vec2(3.6,1.35)+3.1);
    float bladeB=ns((p-bladeOff*.6)*vec2(1.9,4.2)+11.7);
    c*=1.+(step(.62,bladeA)-step(.68,bladeB)*.65)*detailFade*(1.-isSnow)*.055;
  }

  /* the painted ground: only its light and dark is used, so every landscape keeps its own colours */
  if(uPicOn>0.){
    float gk=smoothstep(.42,.58,ns(p*.07+31.)); vec2 q1=p/17.,q2=vec2(p.x*.96+p.y*.28,p.y*.96-p.x*.28)/29.+.37,dx1=dFdx(q1),dy1=dFdy(q1),dx2=dFdx(q2),dy2=dFdy(q2);
    vec3 gd=(gk<=0.?textureGrad(uPic,q1,dx1,dy1).rgb:gk>=1.?textureGrad(uPic,q2,dx2,dy2).rgb:mix(textureGrad(uPic,q1,dx1,dy1).rgb,textureGrad(uPic,q2,dx2,dy2).rgb,gk))/uAvg;
    c*=mix(vec3(1.),clamp(gd,.45,1.7),.9*uPicOn);
  }

  /* small scattered wildflowers in lush grass */
  if(isGreen>.05&&fineFade>.02){
    vec2 fc=floor(p*1.15),ff=fract(p*1.15);
    vec2 fj=hsh2(fc);
    float hasFl=step(.84,hsh(fc+17.3))*smoothstep(.55,.95,n1);
    float fd=length(ff-(.2+.6*fj));
    float flMask=smoothstep(.11,.04,fd)*hasFl*fineFade*isGreen;
    float fKind=hsh(fc+91.7);
    vec3 fCol=fKind<.45?vec3(1.,.98,.92):fKind<.82?vec3(1.,.86,.26):vec3(1.,.76,.84);
    c=mix(c,fCol,flMask*.88);
  }

  /* worn earth lane in the middle */
  float earthAmt=0.;
  if(abs(p.x)<31.&&abs(p.y)<23.){
  float laneN=ns(p*.28)*6.8+ns(p*.72)*2.1;
  float lane=smoothstep(23.,3.,abs(p.y)+laneN)*smoothstep(31.,19.,abs(p.x)+ns(p*.36)*5.);
  float wornPatch=smoothstep(.56,.64,ns(p*.16+2.4))*lane;
  vec3 earthDark=uG[3]*vec3(.82,.78,.75);
  vec3 earthCol=mix(uG[3],earthDark,smoothstep(.45,.58,ns(p*.55+5.)));
  earthAmt=clamp(lane*.38+wornPatch*.28,0.,.65);
  c=mix(c,earthCol,earthAmt);
  }

  /* small pebbles along worn earth and slopes */
  if(fineFade>.02){
    vec2 pc=floor(p*2.1),pf=fract(p*2.1);
    vec2 pj=hsh2(pc+31.4);
    float hasPeb=step(.78,hsh(pc+4.9))*(earthAmt*1.45+smoothstep(.12,.35,1.-N.y)*.8)*(1.-isSnow*.65);
    float pd=length((pf-(.22+.56*pj))*vec2(1.,1.25));
    float pMask=smoothstep(.13,.06,pd)*clamp(hasPeb,0.,1.)*fineFade;
    float pTone=hsh(pc+83.1);
    vec3 pCol=mix(vec3(.56,.53,.50),vec3(.82,.77,.68),pTone)*(.85+.25*step(0.,pf.y-pj.y*.56-.22));
    c=mix(c,pCol,pMask*.78);
  }

  /* woods: dappled shade under trees */
  for(int i=0;i<4;i++){
    if(uWod[i].z>0.){
      float d=length((p-uWod[i].xy)/uWod[i].z)+(ns(p*.48)-.5)*.32;
      float wMask=smoothstep(1.08,.96,d);
      float dap=smoothstep(.44,.62,ns(p*.65+vec2(uT*.04,0.)));
      c=mix(c,uG[0]*mix(vec3(.56,.68,.64),vec3(.76,.84,.74),dap),wMask*.74);
    }
  }

  /* mud / marshes: dark wet shine and reflective puddles */
  for(int i=0;i<3;i++){
    if(uMar[i].z>0.){
      float d=length((p-uMar[i].xy)/uMar[i].zw)+(ns(p*.45)-.5)*.35;
      float m=smoothstep(1.06,.98,d);
      float mIn=smoothstep(1.,.90,d);
      float mn=ns(p*.55);
      vec3 mud=mix(vec3(.38,.28,.21),vec3(.27,.20,.17),smoothstep(.46,.56,mn));
      float puddle=smoothstep(.54,.60,ns(p*vec2(.34,.58)+9.));
      vec3 skyRef=mix(uSkyB,uSkyA,.35)*vec3(.72,.82,.88);
      mud=mix(mud,skyRef,puddle*.72);
      float rip=ns(p*vec2(1.4,2.8)+vec2(uT*.28,uT*.16));
      vec3 mN=normalize(vec3((rip-.5)*.22,1.,(ns(p*vec2(2.2,1.2)-uT*.2)-.5)*.22));
      float sp=pow(max(dot(mN,normalize(L+V)),0.),28.);
      float fres=pow(1.-max(dot(mN,V),0.),3.);
      mud+=skyRef*fres*(.22+.32*puddle)+uSun*vec3(1.,.96,.86)*sp*(.38+.75*puddle);
      c=mix(c,mix(c*.68,mud,mIn),m);
    }
  }

  /* rain: darkened wet ground, reflective puddles, and raindrop ripples */
  if(uWet>0.){
    float q=smoothstep(.57,.63,ns(p*vec2(.16,.24)+4.));
    c*=.84;
    vec3 pRef=mix(uSkyB,uSkyA,.42)*vec3(.76,.84,.92);
    float fres=pow(1.-max(dot(N,V),0.),3.);
    float rSpec=pow(max(dot(N,normalize(L+V)),0.),22.)*.45;
    float dropT=fract(uT*1.8+hsh(floor(p*.75))*6.28);
    float dropD=length(fract(p*.75)-.5);
    float ring=smoothstep(.045,0.,abs(dropD-dropT*.36))*(1.-dropT)*fineFade;
    vec3 pud=pRef*(.78+.32*fres)+uSun*rSpec+vec3(.88,.94,1.)*ring*.42;
    c=mix(c,pud,q*.66);
  }

  /* river: moving waves, foam at the edge, and sun sparkles */
  float inRiver=0.;
  if(uRiv.z>0.){
    float wob=(ns(p*vec2(.28,.12))-.5)*.95;
    float e=abs(p.y-uRiv.y)+wob,R=uRiv.w;
    float w1=ns(p*vec2(.32,.85)+vec2(-uT*.62,uT*.08));
    float w2=ns(p*vec2(.75,1.9)+vec2(-uT*1.15,-uT*.22)+4.7);
    float wave=w1*.65+w2*.35;
    vec3 deepW=mix(vec3(.11,.31,.60),uSkyA*.55,.25);
    vec3 midW=mix(vec3(.18,.48,.78),uSkyB*.78,.22);
    vec3 litW=mix(vec3(.38,.72,.92),uSkyB,.38);
    vec3 w=mix(deepW,midW,smoothstep(.42,.50,wave));
    w=mix(w,litW,smoothstep(.66,.73,wave));
    float crest=smoothstep(.79,.84,ns(p*vec2(.55,2.7)+vec2(-uT*1.25,2.4)));
    w=mix(w,vec3(.88,.96,1.),crest*.72);
    float fo=0.;
    for(int i=0;i<2;i++)if(uFrd[i].z>0.)fo=max(fo,smoothstep(1.04,.84,length((p-uFrd[i].xy)/vec2(uFrd[i].z,uFrd[i].w))+(ns(p*.75)-.5)*.18));
    vec3 sh=mix(vec3(.56,.74,.74),vec3(.78,.70,.50),smoothstep(.44,.60,ns(p*vec2(.9,1.2)+2.)));
    sh=mix(sh,vec3(.92,.98,1.),step(.78,ns(p*vec2(.8,2.6)+vec2(-uT*1.35,0.)))*.75);
    sh=mix(sh,vec3(.48,.47,.49),smoothstep(.76,.80,ns(p*1.8+9.))*.75);
    w=mix(w,sh,fo);
    vec3 wN=normalize(vec3((w2-.5)*.26,1.,(w1-.5)*.22));
    float wFres=pow(1.-max(dot(wN,V),0.),3.);
    w=mix(w,mix(uSkyB,vec3(1.),.25),wFres*.38);
    float spDir=pow(max(dot(wN,normalize(L+V)),0.),24.);
    float sparkN=ns(p*vec2(2.6,3.8)+vec2(-uT*2.4,uT*1.3))*ns(p*vec2(4.2,2.1)+vec2(uT*1.7,-uT*1.9));
    float sparkle=smoothstep(.48,.62,sparkN)*(.32+1.35*spDir)*detailFade;
    w+=uSun*vec3(1.15,1.08,.92)*sparkle;
    float bank=smoothstep(R+1.45,R+.35,e);
    c=mix(c,vec3(.62,.53,.37)*.86,bank*.78);
    inRiver=smoothstep(R+.12,R-.12,e);
    c=mix(c,w,inRiver);
    float foamWave=sin(p.x*1.8-uT*3.2+ns(p*.9)*4.)*.08;
    float edgeFoam=smoothstep(.34,.06,abs(e-(R-.14)+foamWave))*(.65+.35*ns(p*2.6-vec2(uT*1.2,0.)));
    float fordFoam=fo*smoothstep(.65,.78,w2)*.42;
    c=mix(c,vec3(.96,.99,1.),clamp(edgeFoam*.85+fordFoam,0.,1.));
  }

  /* hills: clean elevation contour bands */
  float hy=vW.y;
  if(hy>.02){
    float b1=smoothstep(.1,.16,hy),b2=smoothstep(1.3,1.36,hy),b3=smoothstep(2.6,2.66,hy);
    c=mix(c,mix(uG[2],vec3(1.),.08),b1*.42+b2*.24+b3*.22);
    float ln=smoothstep(.16,.1,abs(hy-.16))+smoothstep(.07,.03,abs(hy-1.33))+smoothstep(.06,.02,abs(hy-2.63));
    c*=1.-.18*clamp(ln,0.,1.);
  }

  /* terrain lighting: cool shadows on slopes (crisp blue shadows on snow) */
  float d=dot(N,L),flatd=L.y;
  vec3 terrainShade=isSnow>.5?vec3(.56,.71,.96):mix(uShade,uShade*vec3(.86,.92,1.12),.35);
  float slopeSh=smoothstep(flatd-.05,flatd-.22,d);
  c*=mix(vec3(1.),terrainShade,slopeSh*(isSnow>.5?.68:.44));
  c=mix(c,min(c*1.08+.03,vec3(1.)),smoothstep(flatd+.05,flatd+.09,d)*.58);
  c*=uSun;

  /* snow: crisp small sparkles in the sunlight */
  if(isSnow>.35&&fineFade>.02&&inRiver<.5){
    vec2 sc=floor(p*2.8),sf=fract(p*2.8);
    vec2 sj=hsh2(sc+53.2);
    float sd=length(sf-(.2+.6*sj));
    float ang=sin(dot(V.xz,sj*18.-9.)+hsh(sc)*6.28);
    float spk=smoothstep(.12,.02,sd)*smoothstep(.88,.98,ang)*step(.76,hsh(sc+9.1))*(1.-slopeSh*.85)*fineFade*isSnow;
    c+=vec3(1.15,1.18,1.25)*spk*.95;
  }

  /* drifting soft anime cloud shadows */
  float cs=smoothstep(.58,.66,ns(p*.022+vec2(uT*.022,uT*.013)));
  vec3 clSh=isSnow>.5?vec3(.74,.84,.98):vec3(.84,.88,.97);
  c*=mix(vec3(1.),clSh,cs*(1.-inRiver*.45));

  /* field border dashed line */
  vec2 q=abs(p)-vec2(30.4,44.4);
  float eb=abs(max(q.x,q.y));
  float ds=step(.5,fract((q.x>q.y?p.y:p.x)*.22));
  c=mix(c,vec3(1.),smoothstep(.16+px,.1,eb)*ds*.55*uLine);
  if(max(q.x,q.y)>0.)c*=.92;

  float f=clamp((length(vW-uE)-uFogD*1.08)/(uFogD*1.28),0.,1.);
  O=vec4(mix(c,uFog,f*f*(1.35-.35*f)),1.);
}`;

const SKY_VS = `#version 300 es
precision highp float; precision highp int;
out vec2 vU;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  vU=p*2.-1.;
  gl_Position=vec4(vU,.9999,1.);
}`;

const SKY_FS = `#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform mat4 uIV;
uniform vec3 uE,uA,uB,uC1,uC2,uL,uFog;
uniform float uT,uPicOn,uHillOn; uniform sampler2D uPic,uHill;
out vec4 O;
${NOISE}
float cloud(vec2 p){
  float n=0.,a=.52;
  for(int i=0;i<5;i++){n+=a*ns(p);p=p*2.04+vec2(11.3,7.7);a*=.49;}
  return n;
}
void main(){
  vec4 w=uIV*vec4(vU,1.,1.);
  vec3 r=normalize(w.xyz/w.w-uE);
  vec3 sl=normalize(uL);
  float h=r.y;
  float s=dot(r,sl);

  /* rich layered anime sky gradient */
  vec3 midSky=mix(uB,uA,.54);
  vec3 c=mix(uB,midSky,smoothstep(0.,.26,h));
  c=mix(c,uA,smoothstep(.22,.72,h));
  vec3 sunWarm=mix(uC1,vec3(1.,.90,.66),.55);
  c+=sunWarm*smoothstep(.25,1.,s)*smoothstep(.65,-.05,h)*.18;

  /* seamless cylindrical sky coordinates */
  float az=atan(r.x,-r.z);
  float ed=smoothstep(2.42,3.14159,abs(az))*.5;

  float m=0.;
  if(uPicOn<1.){
  /* layer 1: high sweeping cirrus wisps */
  vec2 qh=vec2(az*1.8+uT*.0045,h*7.5);
  float wn=cloud(qh*vec2(1.4,.85)+vec2(19.2,4.1));
  if(ed>0.){vec2 g=qh-vec2(11.3097*sign(az),0.);wn=mix(wn,cloud(g*vec2(1.4,.85)+vec2(19.2,4.1)),ed);}
  float wisp=smoothstep(.58,.74,wn)*smoothstep(.12,.34,h)*smoothstep(.94,.42,h);
  c=mix(c,mix(uC1,vec3(1.),.25),wisp*.42);

  /* layer 2: big layered billowing anime clouds with bright sunlit edges */
  vec2 q=vec2(az*2.25+uT*.0065,h*4.6);
  vec2 sunStep=vec2(sign(sl.x)*.08,.16);
  float base=smoothstep(.02,.11,h)*smoothstep(.92,.26,h);
  float n=cloud(q*vec2(1.05,1.25)+3.1);
  float nLit=cloud(q*vec2(1.05,1.25)+3.1+sunStep);
  float nDeep=cloud(q*vec2(1.05,1.25)+vec2(3.14,2.82));
  if(ed>0.){
    vec2 g=q-vec2(14.1372*sign(az),0.);
    n=mix(n,cloud(g*vec2(1.05,1.25)+3.1),ed);
    nLit=mix(nLit,cloud(g*vec2(1.05,1.25)+3.1+sunStep),ed);
    nDeep=mix(nDeep,cloud(g*vec2(1.05,1.25)+vec2(3.14,2.82)),ed);
  }
  float dCloud=n*base+.02;
  m=smoothstep(.495,.518,dCloud);
  float clLight=smoothstep(-.025,.035,n-nLit+.012);
  float clTop=smoothstep(.58,.65,n);
  vec3 clMid=mix(uC2,uC1,.58);
  vec3 cl=mix(uC2,clMid,smoothstep(-.04,.02,n-nDeep+.01));
  cl=mix(cl,uC1,clLight*.78);
  cl=mix(cl,min(uC1*1.08+vec3(.04,.03,.01),vec3(1.08)),clTop*.72);
  /* bright sunlit edges on the anime clouds */
  float edgeBand=smoothstep(.492,.514,dCloud)*(1.-smoothstep(.518,.565,dCloud));
  float rimBoost=.42+.58*smoothstep(.20,.96,s);
  vec3 edgeCol=mix(uC1*1.12,vec3(1.12,1.06,.92),.55);
  cl=mix(cl,edgeCol,edgeBand*rimBoost*.92);
  c=mix(c,cl,m*.97);
  }

  /* the painted sky goes round twice, mirrored, so its ends always meet */
  float elev=asin(clamp(h,-1.,1.));
  if(uPicOn>0.){
    vec3 pc=texture(uPic,vec2(az/3.14159265+uT*.0008,clamp(1.-elev/1.15,.004,.996))).rgb;
    c=mix(c,pc,uPicOn*.94); m*=1.-uPicOn*.5;
  }

  /* soft sun rays fanning across the sky */
  vec3 sr=normalize(cross(abs(sl.y)>.95?vec3(1.,0.,0.):vec3(0.,1.,0.),sl));
  vec3 su=cross(sl,sr);
  float rayA=atan(dot(r,su),dot(r,sr));
  float rayPat=(.55+.45*sin(rayA*9.+uT*.09+ns(vec2(rayA*2.2,uT*.04))*2.2))*(.55+.45*sin(rayA*17.-uT*.06+1.1));
  float rayMask=smoothstep(.56,.992,s)*smoothstep(-.03,.16,h)*(1.-m*.62);
  c+=sunWarm*rayPat*rayMask*.22;

  /* sun disc and warm halo */
  c+=sunWarm*.26*smoothstep(.90,1.,s)*(1.-m*.55);
  c=mix(c,vec3(1.15,1.10,.95),smoothstep(.9962,.9976,s)*(1.-m*.7));

  /* light mist at the horizon */
  float mist=smoothstep(.22,-.02,h);
  c=mix(c,mix(uB,uFog,.55),mist*mist*.82);

  if(uHillOn>0.&&elev<.21){
    vec4 hl=texture(uHill,vec2(az/1.04719755,clamp(1.-(elev+.01)/.2,.01,.995)));
    c=mix(c,mix(hl.rgb*mix(vec3(1.),uC1,.5),mix(uB,uFog,.5),.34+.4*smoothstep(.09,0.,elev)),hl.a*uHillOn*step(elev,.189));
  }
  O=vec4(c,1.);
}`;

const FX_VS = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec2 aQ; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; layout(location=3) in vec4 iC;
uniform mat4 uVP; uniform vec3 uR,uU; uniform int uFlat;
out vec2 vU; flat out vec4 vB; flat out vec4 vC; flat out vec2 vS;
void main(){ // iA xyz size | iB rotation, kind, life, aspect | iC colour
  float s=sin(iB.x),c=cos(iB.x); vec2 q=aQ*vec2(1.,iB.w)*iA.w; vec3 w;
  if(uFlat==1){q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);w=iA.xyz+vec3(q.x,0.,q.y);}
  else {q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);w=iA.xyz+uR*q.x+uU*q.y;}
  gl_Position=uVP*vec4(w,1.); vU=aQ; vB=iB; vC=iC; vS=vec2(iA.w,iA.w*iB.w);
}`;

const FX_FS = `#version 300 es
precision highp float; precision highp int;
in vec2 vU; flat in vec4 vB; flat in vec4 vC; flat in vec2 vS;
uniform int uFlat; uniform float uT;
out vec4 O;
${NOISE}
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  vec2 u=vU; int k=int(vB.y+.5); float t=vB.z,r=length(u),a=0.; vec3 c=vC.rgb; float w=fwidth(r)+.002;
  if(uFlat==1){
    vec2 m=u*vS;
    if(k==0){
      float d=rr(m,vS-.12,.75),pw=max(length(fwidth(m))*.7,.004);
      float f=smoothstep(pw,-pw,d),e=smoothstep(.17+pw,.17-pw,abs(d+.17));
      a=max(f*vC.a,e*min(vC.a*2.6+t,1.));
    } // deployment square
    else if(k==1){
      float pw=max(fwidth(r),.002),th=t/max(vS.x,.01);
      float e=smoothstep(th+pw,th-pw,abs(r-1.+th*1.5));
      float an=atan(u.y,u.x);
      e*=step(.32,fract(an*vS.x*.16-uT*.12));
      a=e*vC.a+smoothstep(1.,.98,r)*.07;
    } // range ring
    else if(k==2){a=smoothstep(1.,.97,r)*vC.a;}
    else if(k==3){
      /* double-ring anime shock wave with radial wind streaks */
      float an=atan(u.y,u.x);
      float brk=.86+.14*sin(an*14.+vB.x*7.);
      float lead=smoothstep(t,t-.07,r)*smoothstep(t-.28*(1.-t)-.03,t-.015,r);
      float trail=smoothstep(t*.74,t*.74-.05,r)*smoothstep(t*.54-.03,t*.66+.01,r)*.55;
      a=max(lead*brk,trail)*vC.a*(1.-t*t);
      c=mix(c,vec3(1.12,1.10,1.04),lead*.55);
    } // shock wave
    else if(k==4){
      /* impact crater / dark mark on the ground with ragged rim and radial cracks */
      float an=atan(u.y,u.x);
      float n=ns(u*5.5+vB.x*9.);
      float crk=smoothstep(.82,.96,sin(an*9.+n*5.)*.5+.5)*smoothstep(.15,.72,r)*smoothstep(.92,.55,r);
      float core=smoothstep(.82,.62,r+n*.36);
      float rim=smoothstep(.94,.76,r+n*.26)*(1.-core);
      a=clamp(core+rim*.45+crk*.4,0.,1.)*vC.a;
      c=mix(c*.65,c*1.25,rim*.6);
    } // crater / scorch
    else if(k==8){ // the ground breaks: cracks run outwards from the blow
      float an=atan(u.y,u.x)/6.28319*11.,j=(ns(vec2(r*7.,vB.x*5.))-.5)*1.1+(ns(vec2(r*19.+4.,vB.x*3.))-.5)*.5,id=floor(an+j+.5),q=fract(sin(mod(id+22.,11.)*12.99+vB.x*7.)*4375.5),L=(.5+.5*q)*t;
      float d=abs(an+j-id)*r*.571,wd=.052*max(0.,1.-r/max(L,.01))+.004,pw=max(w,.004); float ck=smoothstep(wd+pw,wd-pw,d)*step(r,L);
      float ro=.3+.13*(ns(vec2(an*1.7+9.,vB.x))-.5)+.0*q,ri=smoothstep(.016+pw,.016-pw,abs(r-ro*t))*step(.35,q); float r2=.58+.2*(ns(vec2(an*1.3+3.,vB.x+5.))-.5); ri=max(ri,smoothstep(.011+pw,.011-pw,abs(r-r2*t))*step(q,.55));
      float hole=smoothstep(.17,.1,r+(ns(u*14.+vB.x)-.5)*.1)*t; a=max(max(ck,ri),hole)*vC.a; float lip=smoothstep(wd+.03,wd+.012,d)*step(r,L); c=mix(vec3(.62,.5,.36),c,clamp(a*1.4,0.,1.)); a=max(a,lip*.45*vC.a);
    }
    else if(k==5){
      float e=smoothstep(.06+w,.055,abs(r-.92)),x=min(abs(u.x),abs(u.y));
      e=max(e,step(x,.035)*step(.55,r)*step(r,1.));
      float p=fract(uT*1.4);
      e=max(e,smoothstep(.05,0.,abs(r-.9*(1.-p)))*p);
      a=e*vC.a+smoothstep(.92,.9,r)*.16;
    } // aim mark
    else if(k==7){
      /* burning ground (ground and objects only — never on people or animals) */
      float n=ns(u*2.4+vec2(vB.x*9.,-uT*2.1));
      float m2=ns(u*5.2+vec2(uT*1.4,vB.x*5.-uT*2.8));
      float R=.80-.34*n;
      float f=smoothstep(R,R-.035,r);
      vec3 fc=mix(vec3(.88,.18,.04),vec3(1.,.54,.10),smoothstep(R-.16,R-.26,r+.14-m2*.34));
      fc=mix(fc,vec3(1.14,.94,.42),smoothstep(R-.30,R-.40,r+m2*.40));
      float gl=smoothstep(1.,.30,r)*.48;
      a=max(f*vC.a,gl*vC.a);
      c=mix(vec3(1.,.44,.08),mix(vec3(.14,.07,.08),fc,smoothstep(R,R-.10,r)),f);
    } // burning ground
    else if(k==6){
      /* billowing cel-shaded ground smoke */
      float n1=ns(u*2.6+vec2(vB.x*7.+uT*.26,uT*.19));
      float n2=ns(u*5.0-vec2(uT*.32,vB.x*3.+uT*.14));
      float R=1.-.30*n1-.10*n2;
      a=smoothstep(R,R-.32,r)*vC.a*.78;
      float topLit=smoothstep(.42,.58,n2+(u.y-u.x)*.22);
      c=mix(vec3(.44,.45,.54),vec3(.84,.85,.90),topLit);
    } // ground smoke
  }else{
    if(k==0){
      /* cel-shaded billowing anime dust / smoke puff */
      float n1=ns(u*2.8+vB.x*5.3);
      float n2=ns(u*5.4-vec2(t*1.2,vB.x*3.1));
      float lobe=min(r,min(length(u-vec2(.22,.14))*.92,length(u+vec2(.20,.12))*.95));
      float R=.96*(1.-t*t*.82);
      float edge=lobe+(n1-.5)*.26+(n2-.5)*.10;
      a=smoothstep(R,R-.07,edge);
      float lit=smoothstep(-.22,.18,u.y-u.x*.45+(n1-.5)*.45);
      vec3 shC=c*vec3(.70,.72,.80);
      vec3 hiC=min(c*1.08+vec3(.04,.03,.02),vec3(1.05));
      c=mix(shC,hiC,lit);
      a*=vC.a*(1.-smoothstep(.72,1.,t));
    } // dust / smoke puff
    else if(k==1){
      /* sharp steel impact spark: blazing core + star flash */
      float an=atan(u.y,u.x);
      float star4=pow(abs(cos(an*2.5)),5.)*.6+pow(abs(cos(an*3.5+.4)),4.)*.4; // five and seven points: four would look like a cross
      float s=r/(.24+.76*star4);
      float R=1.-t*.55;
      float body=smoothstep(R,R-.10,s);
      float coreR=max(.34*(1.-t*.5),.08);
      float core=smoothstep(coreR,.03,r);
      a=max(body,core)*(1.-t*t*t)*vC.a;
      c=mix(c*1.12,vec3(1.20,1.16,1.06),smoothstep(R*.52,R*.24,s)+core*.8);
    } // spark
    else if(k==2){
      /* crisp sweeping sword motion arc (pure steel flash, no magic) */
      vec2 q=u+vec2(0.,.34);
      float l=length(q),an=atan(q.x,q.y);
      float head=-1.25+t*3.9;
      float tail=head-1.65*(1.-t*.55);
      float span=smoothstep(tail,tail+.45,an)*smoothstep(head+.12,head-.05,an)*step(abs(an),1.28);
      float taper=sin(clamp((an-tail)/max(.01,head-tail),0.,1.)*3.14159);
      float th=.23*taper*(1.-t*.55);
      float band=smoothstep(th,th-.045,abs(l-.94));
      float stria=.82+.18*sin(l*36.+an*6.);
      a=band*span*stria*vC.a;
      c=mix(c*1.05,vec3(1.22,1.22,1.25),smoothstep(max(th*.62,.02),0.,abs(l-.94)));
    } // sword arc
    else if(k==3){
      /* thin light trail / motion streak (arrows, wind) */
      float xFade=smoothstep(-1.,-.15,u.x)*smoothstep(1.,.55,u.x);
      float yW=mix(.22,.85,clamp((u.x+1.)*.5,0.,1.));
      float yFade=smoothstep(yW,yW*.18,abs(u.y));
      a=xFade*yFade*vC.a*(1.-t);
      c=mix(c,vec3(1.15,1.12,1.04),smoothstep(.45,0.,abs(u.y))*.65);
    } // streak / arrow trail
    else if(k==4){
      /* falling spark point (if bright) or tumbling earth clod (if earthy) */
      float lum=dot(c,vec3(.3,.59,.11));
      if(lum>.58){
        float g=smoothstep(1.,.12,r);
        a=g*vC.a*(1.-t*t);
        c=mix(c*1.15,vec3(1.22,1.15,.98),smoothstep(.55,.1,r));
      }else{
        float ang=atan(u.y,u.x);
        float rr2=r*(.88+.16*sin(ang*3.+vB.x*5.));
        a=smoothstep(.92,.76,rr2)*vC.a*(1.-smoothstep(.75,1.,t));
        c*=mix(.72,1.12,smoothstep(-.3,.4,u.y-u.x*.3));
      }
    } // dot / falling spark / earth clod
    else if(k==5){
      /* crisp expanding shock ring in the air */
      float lead=smoothstep(.11,.01,abs(r-t));
      float inner=smoothstep(.18,0.,abs(r-t*.84))*.42;
      a=max(lead,inner)*(1.-t*t)*vC.a;
      c=mix(c,vec3(1.14,1.12,1.08),lead*.6);
    } // air ring
    else if(k==6){
      /* leaf, petal, grass blade or snow flake */
      float lum=dot(c,vec3(.3,.59,.11));
      if(lum>.9){
        a=smoothstep(.88,.32,r)*vC.a*(1.-smoothstep(.82,1.,t));
      }else{
        vec2 q=u; q.y*=1.35;
        float leaf=abs(q.x)*1.25+abs(q.y)*.65;
        a=smoothstep(.86,.72,leaf)*vC.a*(1.-smoothstep(.82,1.,t));
        c*=mix(.84,1.10,smoothstep(-.2,.3,u.y-abs(u.x)*.3));
      }
    } // leaf, petal, snow
    else if(k==7){
      /* animated flame (only on ground and objects) */
      vec2 q=u; q.y+=.24; q.x*=1.22+.58*q.y;
      float n=ns(q*vec2(2.4,1.7)+vec2(vB.x*9.,-t*3.6));
      float l=length(q*vec2(1.,.82))+n*.40;
      float R=.98*(1.-t*t*.72);
      a=smoothstep(R,R-.055,l);
      c=mix(vec3(1.18,1.04,.64),vec3(1.06,.60,.12),smoothstep(R*.38,R*.45,l+t*.32));
      c=mix(c,vec3(.92,.22,.05),smoothstep(R*.68,R*.74,l+t*.28));
      c=mix(c,vec3(.18,.12,.16),smoothstep(.56,.94,t)*.88);
      a*=vC.a*(1.-smoothstep(.72,1.,t));
    } // flame
    else if(k==8){
      float d=max(abs(u.y+abs(u.x)*.9-.35)-.3,abs(u.x)-.8);
      a=smoothstep(.03,-.03,d)*(1.-t*t*t);
      c=mix(vec3(1.),c,smoothstep(-.1,-.15,d));
    } // heal up arrow
    else if(k==9){
      float g=smoothstep(1.,0.,r);
      a=g*g*vC.a*(1.-t*t);
    } // soft light flash
    else if(k==10){
      /* drifting low mist wisp */
      vec2 q=u*vec2(.75,1.25);
      float n=ns(q*2.2+vec2(vB.x*5.+uT*.15,uT*.06));
      float g=smoothstep(1.,.15,length(q)+n*.28);
      float env=smoothstep(0.,.22,t)*(1.-smoothstep(.68,1.,t));
      a=g*g*env*vC.a;
    } // drifting mist
    else if(k==11){
      /* floating dust mote in sunlight */
      float g=smoothstep(.9,.08,r);
      float tw=.65+.35*sin(uT*5.+vB.x*11.);
      float env=smoothstep(0.,.2,t)*(1.-smoothstep(.7,1.,t));
      a=g*g*tw*env*vC.a;
      c*=1.12;
    } // sunlight dust mote
  }
  if(a<.01)discard;
  O=vec4(c,a);
}`;

/* ---------- post-processing shaders (soft glow on bright parts, richer contrast, light dark corners) ---------- */
const POST_VS = `#version 300 es
precision highp float; precision highp int;
out vec2 vU;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  vU=p;
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;

const BLOOM_EXT_FS = `#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform sampler2D uTex;
uniform vec2 uPx,uKeep; // uKeep: bright parts only, or the whole picture (for the film)
out vec4 O;
void main(){
  vec3 c=(
    texture(uTex,vU+vec2(-.5,-.5)*uPx).rgb+
    texture(uTex,vU+vec2( .5,-.5)*uPx).rgb+
    texture(uTex,vU+vec2(-.5, .5)*uPx).rgb+
    texture(uTex,vU+vec2( .5, .5)*uPx).rgb
  )*.25;
  float lum=dot(c,vec3(.2126,.7152,.0722));
  float mx=max(c.r,max(c.g,c.b));
  float br=mix(lum,mx,.36);
  float w=smoothstep(.86,1.04,br)*uKeep.x+uKeep.y;
  O=vec4(c*w,1.);
}`;

const BLOOM_BLUR_FS = `#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform sampler2D uTex;
uniform vec2 uDir;
out vec4 O;
void main(){
  vec3 sum=texture(uTex,vU).rgb*.227027;
  float W[4]=float[4](.1945946,.1216216,.054054,.016216);
  for(int i=0;i<4;i++){
    vec2 off=uDir*(float(i+1)*1.38);
    sum+=(texture(uTex,vU+off).rgb+texture(uTex,vU-off).rgb)*W[i];
  }
  O=vec4(sum,1.);
}`;

const POST_COMP_FS = `#version 300 es
precision highp float; precision highp int;
in vec2 vU;
uniform sampler2D uTex,uBloom,uSoft;
uniform vec3 uFoc; // film: height of the sharp band, half its size, how strong
uniform highp sampler2D uDep; uniform vec4 uDof,uFx; // uDof: sharp distance, strength, near, far. uFx: rush, colour edges, impact picture, sunlight
out vec4 O;
void main(){
  vec3 base=texture(uTex,vU).rgb; vec2 cd=vU-.5;
  if(uFx.y>0.){base.r=texture(uTex,vU+cd*uFx.y).r;base.b=texture(uTex,vU-cd*uFx.y).b;}
  if(uFx.x>0.){vec3 s=base;for(int i=1;i<7;i++)s+=texture(uTex,vU-cd*uFx.x*float(i)*smoothstep(.12,.5,length(cd))).rgb;base=s/7.;}
  if(uDof.y>0.){
    float z=texture(uDep,vU).r*2.-1.; z=2.*uDof.z*uDof.w/(uDof.w+uDof.z-z*(uDof.w-uDof.z));
    base=mix(base,texture(uSoft,vU).rgb,clamp(abs(1.-uDof.x/z)*uDof.y-.22,0.,.92));
  }else if(uFoc.z>0.)base=mix(base,texture(uSoft,vU).rgb,smoothstep(uFoc.y,uFoc.y+.30,abs(vU.y-uFoc.x))*uFoc.z);
  vec3 glow=texture(uBloom,vU).rgb;
  /* soft glow on bright parts only */
  vec3 c=base+glow*.44*(1.-base*.32);
  /* richer contrast */
  vec3 sc=c*c*(3.-2.*c);
  c=mix(c,sc,.17);
  /* rich anime vibrance */
  float lum=dot(c,vec3(.2126,.7152,.0722));
  float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
  c=mix(vec3(lum),c,1.+.13*(1.-sat*.5));
  /* gentle highlight shoulder */
  c=c/(vec3(1.)+max(c-vec3(.92),vec3(0.))*.48);
  if(uFx.w>0.){ // the film: warm light, cool shadows, and light that comes in from above
    float l=dot(c,vec3(.3,.59,.11)); c=mix(c,c*mix(vec3(.88,.97,1.16),vec3(1.10,1.02,.88),smoothstep(.18,.72,l)),.75*uFx.w);
    c-=glow*.22*uFx.w; c*=mix(1.,.94,uFx.w); float ray=.5+.5*sin((vU.x*1.7+vU.y*.8)*9.); c+=vec3(1.,.9,.68)*ray*smoothstep(.35,1.,vU.y)*.035*uFx.w;
  }
  if(uFx.z>0.){ // one or two pictures in ink and paper, like the frame of an impact in an anime
    float l=dot(base,vec3(.3,.59,.11)),e=length(vec2(dFdx(l),dFdy(l)))*9.; float ink=smoothstep(.40,.46,l-e*.25); if(uFx.z>1.5)ink=1.-ink; c=mix(vec3(.05,.04,.09),vec3(1.,.98,.94),ink);
  }
  /* light dark corners */
  vec2 d=vU*2.-1.;
  float vig=1.-smoothstep(.64,1.48,length(d*vec2(1.,.90)))*.21;
  c*=vig;
  O=vec4(clamp(c,vec3(0.),vec3(1.)),1.);
}`;

/* ---------- renderer ---------- */
class GLR {
  constructor(cv) {
    const gl = this.gl = cv.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }) || (/[?&]flat\b/.test(location.search) ? new Proxy({}, { get: (t, k) => /^[A-Z_\d]+$/.test(k) ? 1 : () => ({ name: '' }), set: () => true }) : null); /* ?flat: without the picture, to test online play on a machine that has no graphics card */ if (!gl) throw new Error('no webgl2'); this.cv = cv;
    this.toon = this.prog(TOON_VS, TOON_FS); this.landP = this.prog(LAND_VS, LAND_FS); this.sky = this.prog(SKY_VS, SKY_FS); this.fx = this.prog(FX_VS, FX_FS);
    this.postExt = this.prog(POST_VS, BLOOM_EXT_FS); this.postBlur = this.prog(POST_VS, BLOOM_BLUR_FS); this.postComp = this.prog(POST_VS, POST_COMP_FS);
    this.models = {}; this.none = gl.createVertexArray();
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.fxVao = gl.createVertexArray(); gl.bindVertexArray(this.fxVao); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); this.fxBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.fxBuf); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(1 + i); gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(1 + i, 1); } gl.bindVertexArray(null);
    this.env = {};
    { const N = 256, a = new Uint8Array(N * N), b = new Uint8Array(N * N * 4); let s = 9241; for (let i = 0; i < N * N; i++) { s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; a[i] = (s ^ s >>> 13) >>> 11 & 255; } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = (i + j * N) * 4, i1 = i + 1 & 255, j1 = (j + 1 & 255) * N; b[o] = a[i + j * N]; b[o + 1] = a[i1 + j * N]; b[o + 2] = a[i + j1]; b[o + 3] = a[i1 + j1]; }
      this.nsT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.nsT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, b); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindTexture(gl.TEXTURE_2D, null); }
    this._mar = new Float32Array(12); this._wod = new Float32Array(16); this._frd = new Float32Array(8);
    this._skyA = new Float32Array([.28, .62, .98]); this._skyB = new Float32Array([.84, .93, 1]); this._g0 = new Float32Array([.52, .74, .40]);
    const ms = gl.getParameter(gl.MAX_SAMPLES);
    this.maxSamples = typeof ms === 'number' ? Math.min(4, ms) : 0;
    this.noPost = typeof ms !== 'number';
    this.post = null; this._postOn = false; this.pics = {};
  }
  noise(u) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + 2); gl.bindTexture(gl.TEXTURE_2D, this.nsT); gl.uniform1i(u.uNs, 2); gl.activeTexture(gl.TEXTURE0); }
  /* the painted pictures arrive while the game already runs; without them the drawn sky and ground stay */
  pic(unit, name, loc, on, mirror) {
    const gl = this.gl; let q = name && this.pics[name];
    if (name && !q) { q = this.pics[name] = { t: null, a: 0 }; const im = new Image(); im.onload = () => { if (gl.isContextLost()) return; const t = gl.createTexture(), w = mirror ? gl.MIRRORED_REPEAT : gl.REPEAT; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mirror ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, mirror ? gl.CLAMP_TO_EDGE : w); gl.bindTexture(gl.TEXTURE_2D, null); q.t = t; }; im.src = window.ART && ART[name] || 'art/' + name + '.webp'; }
    if (q && q.t) q.a = Math.min(1, q.a + .04);
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, q && q.t || null); gl.uniform1i(loc, unit); gl.uniform1f(on, q ? q.a : 0); gl.activeTexture(gl.TEXTURE0);
  }
  prog(vs, fs) {
    const gl = this.gl, p = gl.createProgram();
    // own smoothstep: the built-in one may not run backwards on every phone
    const fix = s => s.replace(/smoothstep\(/g, 'ss(').replace('precision highp int;', 'precision highp int; float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}');
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, fix(s)); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, nm); } return { p, u };
  }
  /* allocate or resize 4x MSAA offscreen target (with DEPTH24_STENCIL8) and quarter-res bloom buffers */
  ensurePost(w, h) {
    if (this.noPost || w < 4 || h < 4) return false;
    const gl = this.gl;
    if (this.post && this.post.w === w && this.post.h === h) return this.post.ok;
    if (this.post) {
      const P = this.post;
      for (const f of [P.msFbo, P.resFbo, P.bFbo0, P.bFbo1, P.bFbo2, P.dFbo]) if (f) gl.deleteFramebuffer(f);
      for (const r of [P.msCol, P.msDS]) if (r) gl.deleteRenderbuffer(r);
      for (const t of [P.resTex, P.bTex0, P.bTex1, P.bTex2, P.dep]) if (t) gl.deleteTexture(t);
      this.post = null;
    }
    const mkTex = (tw, th) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    const bw = Math.max(2, w >> 2), bh = Math.max(2, h >> 2), smp = this.maxSamples;
    const resTex = mkTex(w, h), resFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, resFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, resTex, 0);
    let msFbo = null, msCol = null, msDS = null, ok = true;
    if (smp > 1) {
      msFbo = gl.createFramebuffer(); msCol = gl.createRenderbuffer(); msDS = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, msCol); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, smp, gl.RGBA8, w, h);
      gl.bindRenderbuffer(gl.RENDERBUFFER, msDS); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, smp, gl.DEPTH24_STENCIL8, w, h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, msFbo);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, msCol);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, msDS);
      ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    } else {
      msDS = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, msDS); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH24_STENCIL8, w, h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, resFbo);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, msDS);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, resFbo);
    ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;

    const bTex0 = mkTex(bw, bh), bFbo0 = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, bFbo0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bTex0, 0);
    ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;

    const bTex1 = mkTex(bw, bh), bFbo1 = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, bFbo1);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bTex1, 0);
    ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;

    const bTex2 = mkTex(bw, bh), bFbo2 = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, bFbo2);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bTex2, 0);

    gl.bindTexture(gl.TEXTURE_2D, null); gl.bindRenderbuffer(gl.RENDERBUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.post = { bFbo2, bTex2, w, h, bw, bh, smp, msFbo, msCol, msDS, resFbo, resTex, bFbo0, bTex0, bFbo1, bTex1, ok };
    return ok;
  }
  /* called by scene.js at the start of frame(): switches off post-processing when lite is true */
  beginPost(lite) {
    const gl = this.gl, w = this.cv.width, h = this.cv.height;
    if (!lite && !gl.isContextLost() && this.ensurePost(w, h)) {
      const P = this.post;
      gl.bindFramebuffer(gl.FRAMEBUFFER, P.msFbo || P.resFbo);
      gl.viewport(0, 0, w, h);
      this._postOn = true;
      return true;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    this._postOn = false;
    return false;
  }
  /* the film: how far away every point is, so that only what the camera looks at is sharp. A phone that cannot do it gets a sharp band instead */
  depth(P) {
    const gl = this.gl; if (!P.dep) { while (gl.getError()) { if (gl.isContextLost()) return; } P.dep = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, P.dep); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH24_STENCIL8, P.w, P.h); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindTexture(gl.TEXTURE_2D, null); P.dFbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, P.dFbo); gl.framebufferTexture2D(gl.DRAW_FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.TEXTURE_2D, P.dep, 0); P.fresh = 1; }
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, P.dFbo); gl.blitFramebuffer(0, 0, P.w, P.h, 0, 0, P.w, P.h, gl.DEPTH_BUFFER_BIT, gl.NEAREST); if (P.fresh) { P.fresh = 0; if (gl.getError()) this.noDep = 1; }
  }
  /* called by scene.js at the end of frame(): resolves MSAA, applies bloom, contrast & subtle vignette */
  endPost() {
    if (!this._postOn || !this.post) return;
    this._postOn = false;
    const gl = this.gl, P = this.post;
    if (P.msFbo) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, P.msFbo);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, P.resFbo);
      gl.blitFramebuffer(0, 0, P.w, P.h, 0, 0, P.w, P.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); if (this.focus && !this.noDep) this.depth(P);
    }
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST);
    gl.bindVertexArray(this.none);

    /* 1. bright-pass extract + downsample */
    gl.bindFramebuffer(gl.FRAMEBUFFER, P.bFbo0); gl.viewport(0, 0, P.bw, P.bh);
    gl.useProgram(this.postExt.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, P.resTex);
    gl.uniform1i(this.postExt.u.uTex, 0); gl.uniform2f(this.postExt.u.uPx, 1 / P.w, 1 / P.h); gl.uniform2f(this.postExt.u.uKeep, 1, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    /* 2. horizontal blur */
    gl.bindFramebuffer(gl.FRAMEBUFFER, P.bFbo1);
    gl.useProgram(this.postBlur.p);
    gl.bindTexture(gl.TEXTURE_2D, P.bTex0);
    gl.uniform1i(this.postBlur.u.uTex, 0); gl.uniform2f(this.postBlur.u.uDir, 1 / P.bw, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    /* 3. vertical blur */
    gl.bindFramebuffer(gl.FRAMEBUFFER, P.bFbo0);
    gl.bindTexture(gl.TEXTURE_2D, P.bTex1);
    gl.uniform2f(this.postBlur.u.uDir, 0, 1 / P.bh);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    /* 3b. film: the whole picture out of focus */
    const F = this.focus; if (F && F[2] > 0) {
      const go = (f, p, t) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.useProgram(p.p); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u.uTex, 0); };
      go(P.bFbo1, this.postExt, P.resTex); gl.uniform2f(this.postExt.u.uPx, 1.8 / P.w, 1.8 / P.h); gl.uniform2f(this.postExt.u.uKeep, 0, 1); gl.drawArrays(gl.TRIANGLES, 0, 3);
      go(P.bFbo2, this.postBlur, P.bTex1); gl.uniform2f(this.postBlur.u.uDir, .9 / P.bw, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      go(P.bFbo1, this.postBlur, P.bTex2); gl.uniform2f(this.postBlur.u.uDir, 0, .9 / P.bh); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    /* 4. composite + contrast + subtle vignette to screen */
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, P.w, P.h);
    gl.useProgram(this.postComp.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, P.resTex); gl.uniform1i(this.postComp.u.uTex, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, P.bTex0); gl.uniform1i(this.postComp.u.uBloom, 1);
    gl.activeTexture(gl.TEXTURE0 + 2); gl.bindTexture(gl.TEXTURE_2D, F ? P.bTex1 : null); gl.uniform1i(this.postComp.u.uSoft, 2); gl.uniform3f(this.postComp.u.uFoc, ...(F || [0, 0, 0]));
    const X = F && this.cine, dep = X && P.dep && !this.noDep; gl.activeTexture(gl.TEXTURE0 + 3); gl.bindTexture(gl.TEXTURE_2D, dep ? P.dep : null); gl.uniform1i(this.postComp.u.uDep, 3); gl.uniform4f(this.postComp.u.uDof, ...(dep ? X.dof : [1, 0, 1, 2])); gl.uniform4f(this.postComp.u.uFx, ...(X ? X.fx : [0, 0, 0, 0]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0 + 2); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.enable(gl.DEPTH_TEST);
  }
  /* low: its twin with fewer corners. Both read the same list of men */
  model(id, mesh, act, low) {
    const gl = this.gl, vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(), nb = this.nb0 || gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.v), gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 2, 36], [4, 3, 44]].forEach(([l, s, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 56, o); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.ix), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, nb); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(5 + i); gl.vertexAttribPointer(5 + i, 4, gl.FLOAT, false, 64, i * 16); gl.vertexAttribDivisor(5 + i, 1); }
    gl.bindVertexArray(null); if (this.nb0) return { vao, n: mesh.ix.length }; this.models[id] = { vao, nb, n: mesh.ix.length, lo: null, near: 0, act, data: new Float32Array(16 * 16), c: 0, tris: mesh.ix.length / 3, verts: mesh.n }; if (low) { this.nb0 = nb; this.models[id].lo = this.model(id, low, act); this.nb0 = null; }
  }
  begin(eye) { this.eye = eye; for (const k in this.models) { this.models[k].c = 0; this.models[k].near = eye ? 1e9 : 0; } }
  inst(id, x, y, z, yaw, ph, wa, at, gd, death, flash, sc, team, aim, seed, pan, ch) {
    const m = team && this.models[id + '_r'] || this.models[id]; if (!m) return; if ((m.c + 1) * 16 > m.data.length) { const d = new Float32Array(m.data.length * 2); d.set(m.data); m.data = d; } const d = m.data, o = m.c++ * 16; if (this.eye) { const q = (x - this.eye[0]) ** 2 + (y - this.eye[1]) ** 2 + (z - this.eye[2]) ** 2; if (q < m.near) m.near = q; }
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = yaw; d[o + 4] = ph; d[o + 5] = wa; d[o + 6] = at; d[o + 7] = gd; d[o + 8] = death; d[o + 9] = flash; d[o + 10] = sc; d[o + 11] = team; d[o + 12] = aim; d[o + 13] = seed; d[o + 14] = pan; d[o + 15] = ch;
  }
  toonPass(cam, pass, skip) {
    const gl = this.gl, { p, u } = this.toon, e = this.env; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, cam.vp); gl.uniform1f(u.uT, e.t); gl.uniform1i(u.uPass, pass); gl.uniform3fv(u.uL, e.L); gl.uniform3fv(u.uPal, this.pal); gl.uniform3fv(u.uE, cam.eye); gl.uniform3fv(u.uShade, e.shade); gl.uniform3fv(u.uFog, e.fog); gl.uniform3fv(u.uSun, e.sun); gl.uniform1f(u.uFogD, e.fogD); gl.uniform1f(u.uInk, cam.ink); gl.uniform1f(u.uSnowT, e.fogD > 400 ? 0 : e.snow || 0);
    const thumb = e.fogD > 400;
    if (thumb || !e.sky) { this._skyA[0] = .28; this._skyA[1] = .62; this._skyA[2] = .98; this._skyB[0] = .84; this._skyB[1] = .93; this._skyB[2] = 1; }
    else { this._skyA[0] = e.sky[0][0]; this._skyA[1] = e.sky[0][1]; this._skyA[2] = e.sky[0][2]; this._skyB[0] = e.sky[1][0]; this._skyB[1] = e.sky[1][1]; this._skyB[2] = e.sky[1][2]; }
    if (thumb || !e.g) { this._g0[0] = .52; this._g0[1] = .74; this._g0[2] = .40; }
    else { this._g0[0] = e.g[0]; this._g0[1] = e.g[1]; this._g0[2] = e.g[2]; }
    gl.uniform3fv(u.uSkyA, this._skyA); gl.uniform3fv(u.uSkyB, this._skyB); gl.uniform3fv(u.uG0, this._g0);
    for (const id in this.models) { const m = this.models[id]; if (!m.c || skip && skip(id)) continue; gl.uniform1i(u.uAct, m.act); const q = m.lo && (!pass || m.near > 1500) ? m.lo : m; gl.bindVertexArray(q.vao); if (m.dirty !== false) { gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.bufferData(gl.ARRAY_BUFFER, m.data.subarray(0, m.c * 16), gl.DYNAMIC_DRAW); m.dirty = false; } gl.drawElementsInstanced(gl.TRIANGLES, q.n, gl.UNSIGNED_SHORT, 0, m.c); }
  }
  toonAll(cam, noShadow) {
    const gl = this.gl; for (const k in this.models) this.models[k].dirty = true; gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    if (!noShadow) { gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE); this.toonPass(cam, 0, id => id === 'tuft' || id === 'flower' || id === 'hillfar' || id === 'blade'); gl.enable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST); }
    gl.cullFace(gl.BACK); this.toonPass(cam, 2); gl.cullFace(gl.FRONT); this.toonPass(cam, 1, id => id === 'tuft' || id === 'flower' || id === 'hillfar' || id === 'blade'); gl.cullFace(gl.BACK);
  }
  /* list of 12 numbers per item, see FX_VS */
  fxPass(cam, arr, n, flat) {
    if (!n) return; const gl = this.gl, { p, u } = this.fx; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, cam.vp); gl.uniform3fv(u.uR, cam.right); gl.uniform3fv(u.uU, cam.up); this.noise(u); gl.uniform1i(u.uFlat, flat ? 1 : 0); gl.uniform1f(u.uT, this.env.t);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE); if (flat) { gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -2); }
    gl.bindVertexArray(this.fxVao); gl.bindBuffer(gl.ARRAY_BUFFER, this.fxBuf); gl.bufferData(gl.ARRAY_BUFFER, arr.subarray(0, n * 12), gl.DYNAMIC_DRAW); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  land(land) {
    const gl = this.gl, v = [], ix = [], xs = [], zs = []; for (let x = -190; x < -36; x += 14) xs.push(x); for (let x = -36; x <= 36; x += 1.2) xs.push(x); for (let x = 40; x <= 196; x += 14) xs.push(x); for (let z = -200; z < -48; z += 14) zs.push(z); for (let z = -48; z <= 48; z += 1.2) zs.push(z); for (let z = 54; z <= 210; z += 14) zs.push(z);
    for (const z of zs) for (const x of xs) { const h = landH(land, x, z), e = .25, nx = landH(land, x - e, z) - landH(land, x + e, z), nz = landH(land, x, z - e) - landH(land, x, z + e), n = V3.norm([nx, 2 * e, nz]); v.push(x, h, z, ...n); }
    const W = xs.length; for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < W - 1; i++) { const a = i + j * W; ix.push(a, a + W, a + 1, a + 1, a + W, a + W + 1); }
    if (!this.lv) { this.lv = gl.createVertexArray(); this.lb = gl.createBuffer(); this.li = gl.createBuffer(); } gl.bindVertexArray(this.lv); gl.bindBuffer(gl.ARRAY_BUFFER, this.lb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.li); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); gl.bindVertexArray(null); this.ln = ix.length; this.landO = land;
  }
  ground(cam, line) {
    const gl = this.gl, e = this.env, { p, u } = this.landP, L = this.landO; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, cam.vp); gl.uniform3fv(u.uL, e.L); gl.uniform3fv(u.uE, cam.eye); gl.uniform3fv(u.uFog, e.fog); gl.uniform3fv(u.uShade, e.shade); gl.uniform3fv(u.uSun, e.sun); gl.uniform3fv(u.uG, e.g);
    if (e.sky) { this._skyA[0] = e.sky[0][0]; this._skyA[1] = e.sky[0][1]; this._skyA[2] = e.sky[0][2]; this._skyB[0] = e.sky[1][0]; this._skyB[1] = e.sky[1][1]; this._skyB[2] = e.sky[1][2]; }
    else { this._skyA[0] = .28; this._skyA[1] = .62; this._skyA[2] = .98; this._skyB[0] = .84; this._skyB[1] = .93; this._skyB[2] = 1; }
    gl.uniform3fv(u.uSkyA, this._skyA); gl.uniform3fv(u.uSkyB, this._skyB); gl.uniform1f(u.uFogD, e.fogD); gl.uniform1f(u.uT, e.t); gl.uniform1f(u.uLine, line); this.noise(u);
    const a = this._mar, b = this._wod, fd = this._frd; a.fill(0); b.fill(0); fd.fill(0);
    (L.marsh || []).slice(0, 3).forEach((m, i) => a.set([m.x, m.z, m.r, m.rz || m.r], i * 4)); (L.wood || []).slice(0, 4).forEach((m, i) => b.set([m.x, m.z, m.r, 0], i * 4)); gl.uniform4fv(u.uMar, a); gl.uniform4fv(u.uWod, b); const rv = (L.river || [])[0]; (L.ford || []).slice(0, 2).forEach((m, i) => fd.set([m.x, m.z, m.r, m.rz || m.r], i * 4)); gl.uniform4f(u.uRiv, 0, rv ? rv.z : 0, rv ? 1 : 0, rv ? rv.rz : 1); gl.uniform4fv(u.uFrd, fd); gl.uniform1f(u.uWet, e.wet || 0); gl.uniform1f(u.uSnow, e.snow || 0); const gp = e.pic && e.pic[1]; this.pic(0, gp, u.uPic, u.uPicOn); gl.uniform3fv(u.uAvg, AVG[gp] || AVG.grass);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.bindVertexArray(this.lv); gl.drawElements(gl.TRIANGLES, this.ln, gl.UNSIGNED_SHORT, 0);
  }
  skyPass(cam) { const gl = this.gl, e = this.env, { p, u } = this.sky; gl.useProgram(p); gl.uniformMatrix4fv(u.uIV, false, M4.inv(cam.vp)); gl.uniform3fv(u.uE, cam.eye); gl.uniform3fv(u.uA, e.sky[0]); gl.uniform3fv(u.uB, e.sky[1]); gl.uniform3fv(u.uC1, e.sky[2]); gl.uniform3fv(u.uC2, e.sky[3]); gl.uniform3fv(u.uL, e.L); gl.uniform3fv(u.uFog, e.fog); gl.uniform1f(u.uT, e.t); this.noise(u); this.pic(0, e.pic && e.pic[0], u.uPic, u.uPicOn, 1); this.pic(1, 'hills', u.uHill, u.uHillOn, 1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.bindVertexArray(this.none); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true); gl.depthFunc(gl.LESS); }
}
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
