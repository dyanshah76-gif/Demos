/* ================= 3D ENGINE =================
   Small WebGL2 toon renderer: three passes per model (flat shadow, ink outline, two-tone colour).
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
  constructor() { this.v = []; this.ix = []; this.n = 0; this.b = 0; this.p = [0, 0, 0]; this.ink = 1; this.T = null; }
  /* following shapes belong to this bone, turning around this pivot */
  on(b, p) { p = p || [0, 0, 0]; this.b = b; this.p = this.T ? this.T.p(p) : p; return this; }
  /* move / turn / scale the shapes added inside fn */
  put(pos, rot, fn, sc = 1) { const old = this.T, [a, b, c] = rot || [0, 0, 0]; const rotv = v => { let [x, y, z] = v, s, k, t; s = Math.sin(a); k = Math.cos(a); t = k * y - s * z; z = s * y + k * z; y = t; s = Math.sin(c); k = Math.cos(c); t = k * x - s * y; y = s * x + k * y; x = t; s = Math.sin(b); k = Math.cos(b); t = k * x + s * z; z = -s * x + k * z; x = t; return [x, y, z]; }; this.T = { p: v => { const r = V3.add(rotv(V3.mul(v, sc)), pos); return old ? old.p(r) : r; }, d: v => { const r = rotv(v); return old ? old.d(r) : r; } }; fn(this); this.T = old; return this; }
  vert(p, n, o, c) { if (this.T) { p = this.T.p(p); n = this.T.d(n); o = this.T.d(o); } const k = this.ink; this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], o[0] * k, o[1] * k, o[2] * k, c, this.b, this.p[0], this.p[1], this.p[2]); return this.n++; }
  tri(a, b, c) { // always wound outwards
    const g = i => this.v.slice(i * 14, i * 14 + 6), A = g(a), B = g(b), C = g(c), f = V3.cross(V3.sub(B, A), V3.sub(C, A)), s = f[0] * (A[3] + B[3] + C[3]) + f[1] * (A[4] + B[4] + C[4]) + f[2] * (A[5] + B[5] + C[5]);
    if (Math.abs(f[0]) + Math.abs(f[1]) + Math.abs(f[2]) < 1e-9) return; if (s < 0) this.ix.push(a, c, b); else this.ix.push(a, b, c);
  }
  quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  ball(x, y, z, rx, ry, rz, col, o = {}) {
    const sg = o.seg || 10, rg = o.ring || 6, a0 = (o.a0 || 0) * Math.PI, a1 = (o.a1 === undefined ? 1 : o.a1) * Math.PI, id = [];
    const add = () => { for (let j = 0; j <= rg; j++) { const th = a0 + (a1 - a0) * j / rg, sy = Math.cos(th), sr = Math.sin(th); id.push([]); for (let i = 0; i <= sg; i++) { const f = i / sg * 6.28318, cx = Math.sin(f) * sr, cz = Math.cos(f) * sr, n = V3.norm([cx / rx, sy / ry, cz / rz]); id[j].push(this.vert([x + cx * rx, y + sy * ry, z + cz * rz], n, n, col)); } } for (let j = 0; j < rg; j++) for (let i = 0; i < sg; i++) this.quad(id[j][i], id[j + 1][i], id[j + 1][i + 1], id[j][i + 1]); };
    if (o.rot) { const c = [x, y, z]; x = y = z = 0; this.put(c, o.rot, add); } else add(); return this;
  }
  /* cylinder or cone from a to b. fl flattens it along its side axis */
  tube(a, b, r0, r1, col, o = {}) {
    const sg = o.seg || 8, d = V3.norm(V3.sub(b, a)), len = Math.hypot(...V3.sub(b, a)); let s = Math.abs(d[1]) > .9 ? [1, 0, 0] : V3.norm(V3.cross([0, 1, 0], d)); const t = V3.norm(V3.cross(d, s)); s = V3.cross(t, d);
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
    const P = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(f(i / nu, j / nv)); const at = (i, j) => P[clamp(i, 0, nu) + clamp(j, 0, nv) * (nu + 1)];
    for (const sd of [1, -1]) { const id = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const du = V3.sub(at(i + 1, j), at(i - 1, j)), dv = V3.sub(at(i, j + 1), at(i, j - 1)), n = V3.mul(V3.norm(V3.cross(du, dv)), sd), e = V3.add(V3.mul(V3.norm(du), i === 0 ? -1 : i === nu ? 1 : 0), V3.mul(V3.norm(dv), j === 0 ? -1 : j === nv ? 1 : 0)); id.push(this.vert(V3.add(at(i, j), V3.mul(n, th / 2)), n, V3.norm(V3.add(n, V3.mul(e, 1.2))), typeof col === 'function' ? col(i / nu, j / nv, sd) : sd > 0 || col2 === undefined ? col : col2)); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = i + j * (nu + 1); this.quad(id[a], id[a + 1], id[a + nu + 2], id[a + nu + 1]); } }
    return this;
  }
}

/* ---------- shaders ---------- */
const NC = 30; // colours per side
const TOON_VS = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aO; layout(location=3) in vec2 aC; layout(location=4) in vec3 aV;
layout(location=5) in vec4 iA; layout(location=6) in vec4 iB; layout(location=7) in vec4 iC; layout(location=8) in vec4 iD;
uniform mat4 uVP; uniform float uT,uInk; uniform int uPass,uAct; uniform vec3 uL; uniform vec3 uPal[${NC * 2}];
out vec3 vN; out vec3 vW; flat out vec3 vC; flat out float vM; out float vF;
void rx(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
void ry(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
void rz(inout vec3 p,float a){float s=sin(a),c=cos(a);p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
vec3 pick4(float s,vec3 a,vec3 b,vec3 c,vec3 d){return s<.3?a:s<.6?b:s<.85?c:d;}
void main(){
  vec3 p=aP,n=aN,o=aO; int b=int(aC.y+.5),k=int(aC.x+.5);
  float ph=iB.x,wa=iB.y,at=iB.z,gd=iB.w,aim=iD.x,sd=iD.y,pan=iD.z,ch=iD.w;
  if(uAct==100){ rx(p,iB.x);rx(n,iB.x);rx(o,iB.x); } // arrows and stones: pitch only
  else if(uAct==10){ // the dragon. ph flap, wa how strong, at pitch, gd folded, iC.x height, aim neck (1 down, -1 up), pan roll, ch legs out
    if(b==41){ float s=p.x<0.?-1.:1.,r=max(abs(p.x)-1.,0.),e=1.-gd; float an=e*(wa*(.72*sin(ph)+.1)+wa*.075*r*sin(ph-1.15)+.1-.012*r)+gd*.34,fo=gd*1.24,rr=r*(1.-.44*gd); // skin and bones bend more the further out they are
      float zz=p.z*(1.-.5*gd),q=rr*cos(fo); p=vec3(s*(min(abs(p.x),1.)+q*cos(an)),p.y+q*sin(an)+rr*.12*gd,zz-rr*sin(fo)); float nx=n.x*s,ox=o.x*s; n=vec3(s*(nx*cos(an)-n.y*sin(an)),nx*sin(an)+n.y*cos(an),n.z); o=vec3(s*(ox*cos(an)-o.y*sin(an)),ox*sin(an)+o.y*cos(an),o.z); }
    else if(b==42){ float l=clamp((p.z-2.6)/4.2,0.,1.); vec3 c=vec3(0.,3.2,2.5); p-=c; float a=(aim>0.?aim*.62:aim*.58)*l+.04*sin(uT*1.7),y=.16*sin(uT*1.1+1.)*l*(1.-abs(aim)*.7); rx(p,a);rx(n,a);rx(o,a); ry(p,y);ry(n,y);ry(o,y); p+=c; p.z+=max(aim,0.)*.5*l; }
    else if(b==43){ float l=max(-p.z-3.,0.); p.x+=sin(uT*2.1-l*.5)*l*(.07+.05*ch); p.y+=l*(.05*sin(uT*1.6-l*.4)+.05*wa*sin(ph-1.6-l*.3)+.02-.17*gd*ch)+ch*gd*.12*l*l*.09; }
    else if(b==44||b==45){ p-=aV; float a=(1.-ch)*(b==44?1.25:1.05); rx(p,a);rx(n,a);rx(o,a); p+=aV; }
    vec3 c=vec3(0.,2.7,0.); p-=c; rx(p,at);rx(n,at);rx(o,at); rz(p,pan);rz(n,pan);rz(o,pan); p+=c; p.y+=iC.x-.34*sin(ph)*wa+.03*sin(uT*1.9)*(1.-wa);
  }
  else if(uAct==11){ // one man, two swords. ph,wa run, at arms forward (-) or back (+), gd arms out, sd wrists, aim lean, ch crouch, pan twist, iC.x height
    if(b==1||b==2){ p-=aV; float a=(b==1?1.:-1.)*(sin(ph)*1.1*wa)+ch*(b==1?-1.05:.95); rx(p,a);rx(n,a);rx(o,a); p+=aV; }
    else{
      if(b==3||b==4||b==20||b==21){
        float s=(b==3||b==20)?-1.:1.;
        if(b>=20){ vec3 h=vec3(.57*s,.76,.05); p-=h; rx(p,sd);rx(n,sd);rx(o,sd); p+=h; }
        vec3 c=vec3(.4*s,1.4,0.); p-=c; float z=gd*s; rz(p,z);rz(n,z);rz(o,z); rx(p,at);rx(n,at);rx(o,at); p+=c;
      }
      else if(b==5){ p-=aV; float a=-aim*.55+.04*sin(uT*1.7); rx(p,a);rx(n,a);rx(o,a); p+=aV; }
      else if(b==6){ // the ends of his scarf: they hang and wave, and fly behind him when he runs
        float l=max(-p.z-.3,0.),sg=p.x<0.?-1.:1.; p.x+=sg*l*.1+sin(uT*4.6-l*2.1+sg)*l*.13; p.y+=sin(uT*5.3-l*2.6+sg*.8)*l*(.09+.05*wa);
        p-=aV; float a=-(1.-wa)*(.78+.1*sin(uT*1.9))-aim*.7*wa; rx(p,a);rx(n,a);rx(o,a); p+=aV; }
      vec3 c=vec3(0.,.84,0.); p-=c; ry(p,pan);ry(n,pan);ry(o,pan); rx(p,aim);rx(n,aim);rx(o,aim); p+=c;
    }
    p.y+=iC.x-ch*.3+.025*sin(uT*2.3)*(1.-wa);
  }
  else{
    float wu=smoothstep(0.,.26,at),st=smoothstep(.26,.4,at),rc=1.-smoothstep(.58,1.,at); if(at<=0.){wu=0.;st=0.;rc=0.;}
    bool rider=b>=14&&b<=18; int q=rider?(b==14?0:b==15?3:b==16?4:b==17?5:6):b; float bob=0.;
    vec3 pv=aV; p-=pv; float a=0.,ay=0.,az=0.; vec3 mv=vec3(0.);
    if(q==1)a=sin(ph)*.8*wa; else if(q==2)a=-sin(ph)*.8*wa;
    else if(q==3){
      if(uAct==0){a=(-1.1*wu+2.5*st)*rc;ay=(-.7*wu+1.3*st)*rc;}
      else if(uAct==1||uAct==5){a=1.42*aim+(uAct==5?.16*(1.-aim):.08*(1.-aim));mv.z=(-.45*wu+1.5*st)*rc;mv.y=.12*aim;}
      else if(uAct==2)a=(-1.7*wu+3.2*st)*rc;
      else if(uAct==3){a=-1.45*aim;mv.z=-.26*aim*(1.-st*rc);ay=.5*aim;}
      else if(uAct==4)a=-1.5*aim+(-.25*st*rc);
      else if(uAct==9){a=1.5*aim+.06*(1.-aim)-.3*st*rc;mv.y=.2*aim;mv.z=(-.12-.22*st*rc)*aim;}
      else if(uAct==8)a=(-.4*wu+.9*st)*rc;
      a+=sin(ph)*.3*wa*(uAct==1||uAct==5||uAct==9?.15:1.)*(1.-aim);
    }
    else if(q==4){
      if(uAct==3){a=-1.5*aim;} else if(uAct==4){a=-1.35*aim;} else if(uAct==9){a=-1.15*aim;ay=-.3*aim;} else {a=-sin(ph)*.22*wa;mv.z=.22*gd;mv.y=.16*gd;}
    }
    else if(q==5){az=sin(ph)*.05*wa;a=.05*sin(uT*1.7+sd*20.)+(-.16*gd);ay=.18*sin(uT*.6+sd*40.)*(1.-wa);}
    else if(q==6){a=.12+wa*.55+sin(uT*5.+sd*9.)*.07*(1.+wa);}
    else if(b==8)a=sin(ph)*.85*wa; else if(b==9)a=sin(ph+.7)*.85*wa; else if(b==10)a=sin(ph+2.7)*.85*wa; else if(b==11)a=sin(ph+3.3)*.85*wa;
    else if(b==12){a=sin(ph+1.2)*.12*wa+.05*sin(uT*1.3+sd*30.)+(uAct==6?(-.55*wu+.75*st)*rc:0.);}
    else if(b==13)a=.35*wa+.12*sin(uT*3.+sd*12.);
    else if(b==20)a=(uAct==7)?(1.85*st*rc):0.;
    else if(b==21)a=ph;
    else if(b==22)a=.18*sin(uT*1.6+sd*9.)+(uAct==6?(1.1*wu-1.5*st)*rc:0.);
    else if(b==23)ay=.22*sin(uT*2.2+sd*9.); else if(b==24)ay=-.22*sin(uT*2.2+sd*9.);
    else if(b==26){az=.035*sin(uT*1.1+sd*20.);a=.03*sin(uT*.9+sd*11.);}
    if(q==3||q==4){float up=max(pan*(1.+.12*sin(uT*22.+sd*9.)),0.);a=mix(a,(uAct==1||uAct==5||uAct==9)&&q==3?.5*sin(uT*14.+sd*9.):-2.7,up);if(q==3&&uAct!=1&&uAct!=5&&uAct!=9)a-=2.3*ch;if((uAct==1||uAct==5||uAct==9)&&q==3)mv.y+=.5*ch;}
    if(b==19){float w=p.x;p.z+=sin(w*2.6-uT*7.+sd*9.)*.16*min(w,1.4);p.y+=sin(w*1.9-uT*6.+sd*9.)*.07*w;n=normalize(n+vec3(-.45*cos(w*2.6-uT*7.+sd*9.),0.,0.));}
    if(a!=0.){rx(p,a);rx(n,a);rx(o,a);} if(ay!=0.){ry(p,ay);ry(n,ay);ry(o,ay);} if(az!=0.){rz(p,az);rz(n,az);rz(o,az);}
    p+=pv+mv;
    bool horse=b>=7&&b<=18;
    if(uAct!=7&&b!=25&&b!=26){
      bool leg=b==1||b==2||(b>=8&&b<=11);
      if(!leg)p.y+=horse?(.5+.5*sin(ph+.5))*.2*wa:abs(sin(ph))*.1*wa;
      if(horse&&!leg){float g=sin(ph)*.05*wa+(uAct==6?(-.2*wu+.22*st)*rc:0.);rx(p,g);}
      if(!horse){p.y*=1.+.014*sin(uT*2.3+sd*20.)*(1.-wa);float ln=.13*wa+(.2*st-.1*wu)*rc-.12*gd;rx(p,ln);p.z+=.28*st*rc;}
      else if(rider){p.y+=.012*sin(uT*2.3+sd*20.);}
      p.y+=abs(sin(uT*7.+sd*6.))*.42*ch;
    }
    float d=iC.x; if(d>0.){float f=min(d*2.6,1.);f=f*f*(3.-2.*f);if(horse){rz(p,1.45*f);rz(n,1.45*f);rz(o,1.45*f);p.y+=.55*f;}else{rx(p,-1.5*f);rx(n,-1.5*f);rx(o,-1.5*f);p.y+=sin(f*3.14)*.5+.28*f;}p*=1.-smoothstep(.72,1.,d);}
  }
  p*=iC.z; ry(p,iA.w);ry(n,iA.w);ry(o,iA.w); vec3 w=p+iA.xyz;
  if(uPass==0){float h=max(w.y-iA.y,0.);w.xz-=uL.xz/uL.y*h;w.y=iA.y+.05;}
  vec4 c=uVP*vec4(w,1.);
  if(uPass==1){w+=o*uInk*c.w;c=uVP*vec4(w,1.);}
  gl_Position=c; vN=n; vW=w; vF=iC.y;
  int tm=int(iC.w+.5); vec3 col=uPal[k+tm*${NC}]; float hs=fract(sd*7.31),kk=float(k);
  if(k==5)col=pick4(hs,vec3(1.,.86,.73),vec3(.94,.74,.58),vec3(.76,.53,.37),vec3(.55,.36,.25));
  else if(k==6)col=pick4(fract(sd*3.7),vec3(.16,.13,.22),vec3(.37,.22,.14),vec3(.72,.46,.2),vec3(.13,.2,.36));
  else if(k==12)col=pick4(fract(sd*5.1),vec3(.58,.36,.22),vec3(.36,.22,.17),vec3(.82,.72,.6),vec3(.25,.21,.26));
  vC=uPass==1?mix(col*.16,tm==0?vec3(.05,.07,.2):vec3(.2,.04,.07),.65):col;
  vM=(k==3||k==4||k==10||k==28)?1.:(k==11||k==26)?2.:0.;
}`;
const TOON_FS = `#version 300 es
precision highp float; precision highp int;
in vec3 vN; in vec3 vW; flat in vec3 vC; flat in float vM; in float vF; uniform int uPass; uniform vec3 uL,uE,uShade,uFog,uSun; uniform float uFogD; out vec4 O;
void main(){
  if(uPass==0){O=vec4(.07,.08,.22,.3);return;}
  if(uPass==1){float f=clamp((length(vW-uE)-uFogD)/uFogD,0.,.85);O=vec4(mix(vC,uFog,f),1.);return;}
  vec3 n=normalize(vN),v=normalize(uE-vW); float d=dot(n,uL),t=smoothstep(-.02,.03,d);
  vec3 c=mix(vC*uShade,vC*uSun,t); c=mix(c,min(vC*uSun*1.08+.07,1.),smoothstep(.74,.78,d)*.75);
  if(vM==1.){float s=dot(n,normalize(uL+v));c=mix(c,vec3(1.),smoothstep(.9,.93,s)*.9);c*=.94+.12*smoothstep(-.2,.6,n.y);}
  if(vM<1.5)c+=smoothstep(.7,.76,1.-max(dot(n,v),0.))*t*.13; else c=vC;
  c=mix(c,vec3(1.),clamp(vF,0.,1.)*.85);
  float f=clamp((length(vW-uE)-uFogD)/uFogD,0.,.85); O=vec4(mix(c,uFog,f*f),1.);
}`;
const NOISE = `
float hsh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}`;
const LAND_VS = `#version 300 es
precision highp float; precision highp int; layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform mat4 uVP; out vec3 vW,vN; void main(){vW=aP;vN=aN;gl_Position=uVP*vec4(aP,1.);}`;
const LAND_FS = `#version 300 es
precision highp float; precision highp int; in vec3 vW,vN; uniform vec3 uL,uE,uFog,uShade,uSun,uG[4]; uniform float uFogD,uT,uLine; uniform vec4 uMar[3],uWod[4],uRiv,uFrd[2]; uniform float uWet; out vec4 O; ${NOISE}
void main(){
  vec2 p=vW.xz; float a=ns(p*.09)+.5*ns(p*.23+7.),b=ns(p*vec2(.9,.35)+3.),px=length(fwidth(p));
  vec3 c=mix(uG[0],uG[1],smoothstep(.72,.75,a)); c=mix(c,uG[2],smoothstep(.98,1.01,a+.12*b));
  c=mix(c,c*.965,step(.62,b)*smoothstep(.5,.1,px)*.8);
  float lane=smoothstep(22.,4.,abs(p.y)+ns(p*.3)*7.)*smoothstep(30.,20.,abs(p.x)+ns(p*.4)*5.); c=mix(c,uG[3],lane*.34);
  for(int i=0;i<4;i++){if(uWod[i].z>0.){float d=length((p-uWod[i].xy)/uWod[i].z)+(ns(p*.5)-.5)*.3;c=mix(c,uG[0]*vec3(.62,.72,.62),smoothstep(1.06,1.,d)*.75);}}
  for(int i=0;i<3;i++){if(uMar[i].z>0.){float d=length((p-uMar[i].xy)/uMar[i].zw)+(ns(p*.45)-.5)*.35;float m=smoothstep(1.04,1.,d);vec3 mud=mix(vec3(.47,.36,.28),vec3(.39,.3,.26),smoothstep(.5,.54,ns(p*.5)));float wt=smoothstep(.56,.59,ns(p*vec2(.33,.6)+9.));mud=mix(mud,vec3(.45,.6,.66),wt);mud=mix(mud,vec3(.85,.93,.95),wt*step(.8,ns(p*vec2(.5,2.2)+vec2(uT*.25,0.))));c=mix(c,mix(c*.7,mud,smoothstep(1.,.93,d)),m);}}
  if(uWet>0.){float q=smoothstep(.6,.64,ns(p*vec2(.16,.24)+4.));c*=.86;c=mix(c,vec3(.55,.66,.74)*(.82+.3*step(.78,ns(p*vec2(1.6,2.1)+vec2(0.,uT*1.6)))),q*.62);} // rain: the ground is dark and full of puddles
  if(uRiv.z>0.){ // a river from edge to edge, with shallow places
    float e=abs(p.y-uRiv.y)+(ns(p*vec2(.3,.1))-.5)*.9,R=uRiv.w,fl=ns(p*vec2(.34,.9)+vec2(-uT*.55,0.)),fo=0.; vec3 w=mix(vec3(.2,.47,.76),vec3(.14,.36,.64),smoothstep(.5,.54,fl)); w=mix(w,vec3(.82,.94,1.),step(.83,ns(p*vec2(.5,2.6)+vec2(-uT*1.1,3.)))*.85);
    for(int i=0;i<2;i++)if(uFrd[i].z>0.)fo=max(fo,smoothstep(1.02,.86,length((p-uFrd[i].xy)/vec2(uFrd[i].z,uFrd[i].w))+(ns(p*.8)-.5)*.16));
    vec3 sh=mix(vec3(.62,.76,.74),vec3(.8,.72,.52),smoothstep(.45,.6,ns(p*vec2(.9,1.2)+2.))); sh=mix(sh,vec3(.9,.97,1.),step(.8,ns(p*vec2(.8,2.6)+vec2(-uT*1.3,0.)))*.8); sh=mix(sh,vec3(.5,.49,.5),smoothstep(.78,.8,ns(p*1.7+9.))*.8); w=mix(w,sh,fo);
    c=mix(c,vec3(.72,.62,.42)*.92,smoothstep(R+1.3,R+.5,e)*.75); c=mix(c,w,smoothstep(R+.12,R-.12,e)); c=mix(c,vec3(1.),smoothstep(.2,.05,abs(e-R+.1))*.5);}
  float d=dot(normalize(vN),uL),flatd=uL.y; float hy=vW.y; // hills: contour bands like on a map, lighter towards the top
  if(hy>.02){float b1=smoothstep(.1,.16,hy),b2=smoothstep(1.3,1.36,hy),b3=smoothstep(2.6,2.66,hy);c=mix(c,mix(uG[2],vec3(1.),.06),b1*.45+b2*.25+b3*.25);float ln=smoothstep(.16,.1,abs(hy-.16))+smoothstep(.07,.03,abs(hy-1.33))+smoothstep(.06,.02,abs(hy-2.63));c*=1.-.2*clamp(ln,0.,1.);}
  c*=mix(vec3(1.),uShade,smoothstep(flatd-.06,flatd-.22,d)*.42);c=mix(c,min(c*1.08+.03,1.),smoothstep(flatd+.05,flatd+.08,d)*.6);
  c*=uSun;
  float cs=smoothstep(.6,.66,ns(p*.022+vec2(uT*.02,uT*.012))); c*=mix(vec3(1.),vec3(.88,.9,.97),cs);
  vec2 q=abs(p)-vec2(30.4,44.4); float e=abs(max(q.x,q.y)); float ds=step(.5,fract((q.x>q.y?p.y:p.x)*.22)); c=mix(c,vec3(1.),smoothstep(.16+px,.1,e)*ds*.55*uLine);
  if(max(q.x,q.y)>0.)c*=.93;
  float f=clamp((length(vW-uE)-uFogD*1.1)/(uFogD*1.3),0.,1.); O=vec4(mix(c,uFog,f),1.);
}`;
const SKY_VS = `#version 300 es
precision highp float; precision highp int; out vec2 vU; void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vU=p*2.-1.;gl_Position=vec4(vU,.9999,1.);}`;
const SKY_FS = `#version 300 es
precision highp float; precision highp int; in vec2 vU; uniform mat4 uIV; uniform vec3 uE,uA,uB,uC1,uC2,uL; uniform float uT; out vec4 O; ${NOISE}
float cloud(vec2 p){float n=0.,a=.5;for(int i=0;i<5;i++){n+=a*ns(p);p=p*2.07+11.;a*=.5;}return n;}
void main(){
  vec4 w=uIV*vec4(vU,1.,1.); vec3 r=normalize(w.xyz/w.w-uE); float h=r.y; vec3 c=mix(uB,uA,smoothstep(0.,.5,h));
  float az=atan(r.x,-r.z); vec2 q=vec2(az*2.3+uT*.006,h*5.2); float base=smoothstep(.03,.1,h)*smoothstep(.95,.3,h);
  // the clouds go round the whole sky: where the circle closes, the two ends melt into each other
  float ed=smoothstep(2.45,3.14159,abs(az))*.5,n=cloud(q*vec2(1.1,1.3)+3.),n2=cloud(q*vec2(1.1,1.3)+vec2(3.05,3.22)); if(ed>0.){vec2 g=q-vec2(14.4513*sign(az),0.);n=mix(n,cloud(g*vec2(1.1,1.3)+3.),ed);n2=mix(n2,cloud(g*vec2(1.1,1.3)+vec2(3.05,3.22)),ed);} float m=smoothstep(.515,.53,n*base+.02);
  vec3 cl=mix(uC2,uC1,smoothstep(-.012,.02,n-n2+.01)); cl=mix(cl,uC1,smoothstep(.6,.63,n)); c=mix(c,cl,m*.96);
  float s=dot(r,normalize(uL)); c=mix(c,vec3(1.,.98,.86),smoothstep(.9965,.9975,s)); c+=vec3(1.,.9,.6)*.2*smoothstep(.93,1.,s);
  O=vec4(c,1.);
}`;
const FX_VS = `#version 300 es
precision highp float; precision highp int; layout(location=0) in vec2 aQ; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; layout(location=3) in vec4 iC;
uniform mat4 uVP; uniform vec3 uR,uU; uniform int uFlat; out vec2 vU; flat out vec4 vB; flat out vec4 vC; flat out vec2 vS;
void main(){ // iA xyz size | iB rotation, kind, life, aspect | iC colour
  float s=sin(iB.x),c=cos(iB.x); vec2 q=aQ*vec2(1.,iB.w)*iA.w; vec3 w;
  if(uFlat==1){q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);w=iA.xyz+vec3(q.x,0.,q.y);} else {q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);w=iA.xyz+uR*q.x+uU*q.y;}
  gl_Position=uVP*vec4(w,1.); vU=aQ; vB=iB; vC=iC; vS=vec2(iA.w,iA.w*iB.w);
}`;
const FX_FS = `#version 300 es
precision highp float; precision highp int; in vec2 vU; flat in vec4 vB; flat in vec4 vC; flat in vec2 vS; uniform int uFlat; uniform float uT; out vec4 O; ${NOISE}
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  vec2 u=vU; int k=int(vB.y+.5); float t=vB.z,r=length(u),a=0.; vec3 c=vC.rgb; float w=fwidth(r)+.002;
  if(uFlat==1){
    vec2 m=u*vS;
    if(k==0){float d=rr(m,vS-.12,.75),pw=length(fwidth(m))*.7;float f=smoothstep(pw,-pw,d),e=smoothstep(.17+pw,.17-pw,abs(d+.17));a=max(f*vC.a,e*min(vC.a*2.6+t,1.));}       // square
    else if(k==1){float pw=fwidth(r),th=t/vS.x;float e=smoothstep(th+pw,th-pw,abs(r-1.+th*1.5));float an=atan(u.y,u.x);e*=step(.32,fract(an*vS.x*.16-uT*.12));a=e*vC.a+smoothstep(1.,.98,r)*.07;}      // range ring
    else if(k==2){a=smoothstep(1.,.97,r)*vC.a;}
    else if(k==3){float e=smoothstep(t,t-.08,r)*smoothstep(t-.34*(1.-t)-.02,t-.02,r);a=e*vC.a*(1.-t*t);}                           // shock wave
    else if(k==4){float n=ns(u*6.+vB.x*9.);a=smoothstep(.85,.75,r+n*.4)*vC.a;}                                                     // scorch
    else if(k==5){float e=smoothstep(.06+w,.06,abs(r-.92)),x=min(abs(u.x),abs(u.y));e=max(e,step(x,.035)*step(.55,r)*step(r,1.));float p=fract(uT*1.4);e=max(e,smoothstep(.05,.0,abs(r-.9*(1.-p)))*p);a=e*vC.a+smoothstep(.92,.9,r)*.16;} // aim mark
    else if(k==7){float n=ns(u*2.3+vec2(vB.x*9.,-uT*1.9)),m=ns(u*5.+vec2(uT*1.3,vB.x*5.-uT*2.6)),R=.78-.34*n;float f=smoothstep(R,R-.03,r);vec3 fc=mix(vec3(.86,.2,.05),vec3(1.,.52,.1),step(R-.2,r+.16-m*.34)<.5?1.:0.);fc=mix(fc,vec3(1.,.86,.36),step(r+m*.42,R-.34));float gl=smoothstep(1.,.35,r)*.42;a=max(f*vC.a,gl*vC.a);c=mix(vec3(1.,.42,.08),mix(vec3(.12,.07,.09),fc,smoothstep(R,R-.1,r)),f);} // burning ground, with its light around it
    else if(k==6){float n=ns(u*2.6+vec2(vB.x*7.+uT*.25,uT*.18)),R=1.-.3*n;a=smoothstep(R,R-.4,r)*vC.a*.72;c=mix(vec3(.52,.52,.58),vec3(.8,.8,.85),step(.5,ns(u*3.+vec2(uT*.3,vB.x*3.))));} // smoke on the ground
  }else{
    if(k==0){float n=.12*ns(u*3.+vB.x*5.);float R=.95*(1.-t*t);a=smoothstep(R,R-.05,r+n);c=mix(c*.8,c,step(-.15,u.y-u.x*.4));a*=vC.a;}        // dust puff
    else if(k==1){float an=atan(u.y,u.x);float s=r/(.3+.7*pow(abs(cos(an*2.5)),3.));float R=1.-t*.6;a=smoothstep(R,R-.12,s);c=mix(c,vec3(1.),smoothstep(R*.55,R*.45,s));a*=1.-t*t*t;} // spark with five points
    else if(k==2){vec2 q=u+vec2(0.,.35);float l=length(q),an=atan(q.x,q.y);float sw=smoothstep(-1.25+t*2.6,-1.6+t*2.6,-an)*0.+1.;float th=.2*(1.-abs(an)/1.15)*(1.-t);a=smoothstep(th,th-.04,abs(l-.95))*step(abs(an),1.15)*sw*step(an,-1.2+t*5.);c=mix(c,vec3(1.),smoothstep(th*.6,0.,abs(l-.95)));} // sword arc
    else if(k==3){a=smoothstep(1.,.6,abs(u.y))*smoothstep(1.,.2,abs(u.x))*vC.a*(1.-t);}                                         // streak
    else if(k==4){a=smoothstep(1.,.9,r)*vC.a*(1.-t);}                                                                          // dot
    else if(k==5){float e=smoothstep(.1,.0,abs(r-t))*(1.-t);a=e*vC.a;}                                                          // ring in the air
    else if(k==6){vec2 q=abs(u);a=step(q.x+q.y*.5,.8)*vC.a*(1.-smoothstep(.85,1.,t));}                                         // leaf, petal, snow
    else if(k==7){vec2 q=u;q.y+=.25;q.x*=1.25+.55*q.y;float n=ns(q*vec2(2.2,1.6)+vec2(vB.x*9.,-t*3.2)),l=length(q*vec2(1.,.82))+n*.42;float R=.98*(1.-t*t*.75);a=smoothstep(R,R-.06,l);c=mix(vec3(1.,.93,.56),vec3(1.,.62,.14),smoothstep(R*.42,R*.46,l+t*.34));c=mix(c,vec3(.9,.25,.06),smoothstep(R*.7,R*.74,l+t*.3));c=mix(c,vec3(.2,.13,.16),smoothstep(.55,.95,t)*.9);a*=vC.a*(1.-smoothstep(.72,1.,t));} // a flame
    else if(k==9){float g=smoothstep(1.,0.,r);a=g*g*vC.a*(1.-t*t);} // soft light
    else if(k==8){float d=max(abs(u.y+abs(u.x)*.9-.35)-.3,abs(u.x)-.8);a=smoothstep(.03,-.03,d)*(1.-t*t*t);c=mix(vec3(1.),c,smoothstep(-.1,-.15,d));} // a small arrow pointing up
  }
  if(a<.01)discard; O=vec4(c,a);
}`;

/* ---------- renderer ---------- */
class GLR {
  constructor(cv) {
    const gl = this.gl = cv.getContext('webgl2', { antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' }) || (/[?&]flat\b/.test(location.search) ? new Proxy({}, { get: (t, k) => /^[A-Z_\d]+$/.test(k) ? 1 : () => ({ name: '' }), set: () => true }) : null); /* ?flat: without the picture, to test online play on a machine that has no graphics card */ if (!gl) throw new Error('no webgl2'); this.cv = cv;
    this.toon = this.prog(TOON_VS, TOON_FS); this.landP = this.prog(LAND_VS, LAND_FS); this.sky = this.prog(SKY_VS, SKY_FS); this.fx = this.prog(FX_VS, FX_FS); this.models = {}; this.none = gl.createVertexArray();
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.fxVao = gl.createVertexArray(); gl.bindVertexArray(this.fxVao); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); this.fxBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.fxBuf); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(1 + i); gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(1 + i, 1); } gl.bindVertexArray(null);
    this.env = {};
  }
  prog(vs, fs) {
    const gl = this.gl, p = gl.createProgram();
    // own smoothstep: the built-in one may not run backwards on every phone
    const fix = s => s.replace(/smoothstep\(/g, 'ss(').replace('precision highp int;', 'precision highp int; float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}');
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, fix(s)); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, nm); } return { p, u };
  }
  model(id, mesh, act) {
    const gl = this.gl, vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(), nb = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.v), gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 2, 36], [4, 3, 44]].forEach(([l, s, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 56, o); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.ix), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, nb); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(5 + i); gl.vertexAttribPointer(5 + i, 4, gl.FLOAT, false, 64, i * 16); gl.vertexAttribDivisor(5 + i, 1); }
    gl.bindVertexArray(null); this.models[id] = { vao, nb, n: mesh.ix.length, act, data: new Float32Array(16 * 16), c: 0, tris: mesh.ix.length / 3, verts: mesh.n };
  }
  begin() { for (const k in this.models) this.models[k].c = 0; }
  inst(id, x, y, z, yaw, ph, wa, at, gd, death, flash, sc, team, aim, seed, pan, ch) {
    const m = team && this.models[id + '_r'] || this.models[id]; if (!m) return; if ((m.c + 1) * 16 > m.data.length) { const d = new Float32Array(m.data.length * 2); d.set(m.data); m.data = d; } const d = m.data, o = m.c++ * 16;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = yaw; d[o + 4] = ph; d[o + 5] = wa; d[o + 6] = at; d[o + 7] = gd; d[o + 8] = death; d[o + 9] = flash; d[o + 10] = sc; d[o + 11] = team; d[o + 12] = aim; d[o + 13] = seed; d[o + 14] = pan; d[o + 15] = ch;
  }
  toonPass(cam, pass, skip) {
    const gl = this.gl, { p, u } = this.toon, e = this.env; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, cam.vp); gl.uniform1f(u.uT, e.t); gl.uniform1i(u.uPass, pass); gl.uniform3fv(u.uL, e.L); gl.uniform3fv(u.uPal, this.pal); gl.uniform3fv(u.uE, cam.eye); gl.uniform3fv(u.uShade, e.shade); gl.uniform3fv(u.uFog, e.fog); gl.uniform3fv(u.uSun, e.sun); gl.uniform1f(u.uFogD, e.fogD); gl.uniform1f(u.uInk, cam.ink);
    for (const id in this.models) { const m = this.models[id]; if (!m.c || skip && skip(id)) continue; gl.uniform1i(u.uAct, m.act); gl.bindVertexArray(m.vao); if (m.dirty !== false) { gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.bufferData(gl.ARRAY_BUFFER, m.data.subarray(0, m.c * 16), gl.DYNAMIC_DRAW); m.dirty = false; } gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0, m.c); }
  }
  toonAll(cam, noShadow) {
    const gl = this.gl; for (const k in this.models) this.models[k].dirty = true; gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    if (!noShadow) { gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE); this.toonPass(cam, 0, id => id === 'tuft' || id === 'flower' || id === 'hillfar'); gl.enable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST); }
    gl.cullFace(gl.BACK); this.toonPass(cam, 2); gl.cullFace(gl.FRONT); this.toonPass(cam, 1, id => id === 'tuft' || id === 'flower' || id === 'hillfar'); gl.cullFace(gl.BACK);
  }
  /* list of 12 numbers per item, see FX_VS */
  fxPass(cam, arr, n, flat) {
    if (!n) return; const gl = this.gl, { p, u } = this.fx; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, cam.vp); gl.uniform3fv(u.uR, cam.right); gl.uniform3fv(u.uU, cam.up); gl.uniform1i(u.uFlat, flat ? 1 : 0); gl.uniform1f(u.uT, this.env.t);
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
    const gl = this.gl, e = this.env, { p, u } = this.landP, L = this.landO; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, cam.vp); gl.uniform3fv(u.uL, e.L); gl.uniform3fv(u.uE, cam.eye); gl.uniform3fv(u.uFog, e.fog); gl.uniform3fv(u.uShade, e.shade); gl.uniform3fv(u.uSun, e.sun); gl.uniform3fv(u.uG, e.g); gl.uniform1f(u.uFogD, e.fogD); gl.uniform1f(u.uT, e.t); gl.uniform1f(u.uLine, line);
    const a = new Float32Array(12), b = new Float32Array(16); (L.marsh || []).slice(0, 3).forEach((m, i) => a.set([m.x, m.z, m.r, m.rz || m.r], i * 4)); (L.wood || []).slice(0, 4).forEach((m, i) => b.set([m.x, m.z, m.r, 0], i * 4)); gl.uniform4fv(u.uMar, a); gl.uniform4fv(u.uWod, b); const rv = (L.river || [])[0], fd = new Float32Array(8); (L.ford || []).slice(0, 2).forEach((m, i) => fd.set([m.x, m.z, m.r, m.rz || m.r], i * 4)); gl.uniform4f(u.uRiv, 0, rv ? rv.z : 0, rv ? 1 : 0, rv ? rv.rz : 1); gl.uniform4fv(u.uFrd, fd); gl.uniform1f(u.uWet, e.wet || 0);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.bindVertexArray(this.lv); gl.drawElements(gl.TRIANGLES, this.ln, gl.UNSIGNED_SHORT, 0);
  }
  skyPass(cam) { const gl = this.gl, e = this.env, { p, u } = this.sky; gl.useProgram(p); gl.uniformMatrix4fv(u.uIV, false, M4.inv(cam.vp)); gl.uniform3fv(u.uE, cam.eye); gl.uniform3fv(u.uA, e.sky[0]); gl.uniform3fv(u.uB, e.sky[1]); gl.uniform3fv(u.uC1, e.sky[2]); gl.uniform3fv(u.uC2, e.sky[3]); gl.uniform3fv(u.uL, e.L); gl.uniform1f(u.uT, e.t); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindVertexArray(this.none); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); }
}
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
