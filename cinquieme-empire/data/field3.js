var THREE3=(()=>{var Oa=Object.defineProperty;var Sh=Object.getOwnPropertyDescriptor;var bh=Object.getOwnPropertyNames;var Th=Object.prototype.hasOwnProperty;var Ah=(i,t)=>{for(var e in t)Oa(i,e,{get:t[e],enumerable:!0})},Eh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of bh(t))!Th.call(i,s)&&s!==e&&Oa(i,s,{get:()=>t[s],enumerable:!(n=Sh(t,s))||n.enumerable});return i};var wh=i=>Eh(Oa({},"__esModule",{value:!0}),i);var sg={};Ah(sg,{ACESFilmicToneMapping:()=>ws,BackSide:()=>Se,BufferAttribute:()=>Ne,BufferGeometry:()=>ze,CanvasTexture:()=>ds,Color:()=>zt,CylinderGeometry:()=>ms,DataArrayTexture:()=>ni,DataTexture:()=>Ui,DataUtils:()=>Es,DirectionalLight:()=>bs,DoubleSide:()=>Ke,DynamicDrawUsage:()=>Xo,Euler:()=>ln,Float32BufferAttribute:()=>de,HalfFloatType:()=>Ge,HemisphereLight:()=>vs,InstancedBufferAttribute:()=>hs,InstancedBufferGeometry:()=>Ts,InstancedInterleavedBuffer:()=>As,InterleavedBuffer:()=>Di,InterleavedBufferAttribute:()=>cs,LinearFilter:()=>Me,LinearMipmapLinearFilter:()=>Pn,Mesh:()=>Je,MeshBasicMaterial:()=>Ni,MeshDepthMaterial:()=>Oi,MeshStandardMaterial:()=>_s,OrthographicCamera:()=>ri,PCFShadowMap:()=>ai,PMREMGenerator:()=>Wi,PerspectiveCamera:()=>ye,PlaneGeometry:()=>ii,PointLight:()=>Ss,RGBADepthPacking:()=>ko,RGBAFormat:()=>Ve,RepeatWrapping:()=>wi,SRGBColorSpace:()=>Pe,Scene:()=>rs,ShaderMaterial:()=>$e,SphereGeometry:()=>gs,SpotLight:()=>Ms,Vector2:()=>Ft,Vector3:()=>k,Vector4:()=>$t,WebGLRenderTarget:()=>De,WebGLRenderer:()=>La});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kl=0,xo=1,Ql=2;var ai=1,jl=2,ki=3,Wn=0,Se=1,Ke=2,oi=0,Gi=1,vo=2,yo=3,Mo=4,tc=5;var li=100,ec=101,nc=102,ic=103,sc=104,rc=200,ac=201,oc=202,lc=203,So=204,bo=205,cc=206,hc=207,uc=208,dc=209,fc=210,pc=211,mc=212,gc=213,_c=214,pr=0,mr=1,gr=2,Ei=3,_r=4,xr=5,vr=6,yr=7,To=0,xc=1,vc=2,xn=0,Ao=1,Eo=2,wo=3,ws=4,Ro=5,Co=6,Io=7;var Po=300,In=301,Xn=302,Rs=303,Cs=304,wi=1e3,fn=1001,Mr=1002,ae=1003,Vr=1004;var Lo=1005;var Me=1006,yc=1007;var Pn=1008;var Ue=1009,Do=1010,No=1011,Vi=1012,Hr=1013,cn=1014,Qe=1015,Ge=1016,Wr=1017,Xr=1018,ci=1020,Uo=35902,Fo=35899,Oo=1021,Bo=1022,Ve=1023,mn=1026,vn=1027,zo=1028,qr=1029,qn=1030,Yr=1031;var Zr=1033,Is=33776,Ps=33777,Ls=33778,Ds=33779,Jr=35840,$r=35841,Kr=35842,Qr=35843,jr=36196,ta=37492,ea=37496,na=37488,ia=37489,Ns=37490,sa=37491,ra=37808,aa=37809,oa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,_a=37820,xa=37821,va=36492,ya=36494,Ma=36495,Sa=36283,ba=36284,Us=36285,Ta=36286;var Qi=2300,Sr=2301,dr=2302,lo=2303,co=2400,ho=2401,uo=2402;var Mc=3200,ko=3201;var Aa=0,Sc=1,Ln="",Pe="srgb",ji="srgb-linear",ts="linear",Zt="srgb";var fr=7680;var bc=519,Tc=512,Ac=513,Ec=514,Go=515,wc=516,Rc=517,Vo=518,Ho=519,Wo=35044,Xo=35048;var qo="300 es",Ze=2e3,Ri=2001;function Rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ch={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ch.Float16Array=Float16Array);function Ih(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cc(){let i=es("canvas");return i.style.display="block",i}var Tl={},Ci=null;function ns(...i){let t="THREE."+i.shift();Ci?Ci("log",t,...i):console.log(t,...i)}function Ic(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=Ic(i);let t="THREE."+i.shift();if(Ci)Ci("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=Ic(i);let t="THREE."+i.shift();if(Ci)Ci("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pn(...i){let t=i.join(" ");t in Tl||(Tl[t]=!0,It(...i))}function Pc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lc={[pr]:pr,[gr]:vr,[_r]:_r,[Ei]:xr,[mr]:mr,[vr]:gr,[yr]:yr,[xr]:Ei},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,is=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function Ph(i,t){return(i%t+t)%t}function za(i,t,e){return(1-e)*i+e*t}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ko=class Ko{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ko.prototype.isVector2=!0;var Ft=Ko,_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],d=r[a+0],g=r[a+1],_=r[a+2],b=r[a+3];if(m!==b||o!==d||c!==g||h!==_){let p=o*d+c*g+h*_+m*b;p<0&&(d=-d,g=-g,_=-_,b=-b,p=-p);let f=1-l;if(p<.9995){let T=Math.acos(p),C=Math.sin(T);f=Math.sin(f*T)/C,l=Math.sin(l*T)/C,o=o*f+d*l,c=c*f+g*l,h=h*f+_*l,m=m*f+b*l}else{o=o*f+d*l,c=c*f+g*l,h=h*f+_*l,m=m*f+b*l;let T=1/Math.sqrt(o*o+c*c+h*h+m*m);o*=T,c*=T,h*=T,m*=T}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],m=r[a],d=r[a+1],g=r[a+2],_=r[a+3];return t[e]=l*_+h*m+o*g-c*d,t[e+1]=o*_+h*d+c*m-l*g,t[e+2]=c*_+h*g+l*d-o*m,t[e+3]=h*_-l*m-o*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),m=l(r/2),d=o(n/2),g=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=d*h*m+c*g*_,this._y=c*g*m-d*h*_,this._z=c*h*_+d*g*m,this._w=c*h*m-d*g*_;break;case"YXZ":this._x=d*h*m+c*g*_,this._y=c*g*m-d*h*_,this._z=c*h*_-d*g*m,this._w=c*h*m+d*g*_;break;case"ZXY":this._x=d*h*m-c*g*_,this._y=c*g*m+d*h*_,this._z=c*h*_+d*g*m,this._w=c*h*m-d*g*_;break;case"ZYX":this._x=d*h*m-c*g*_,this._y=c*g*m+d*h*_,this._z=c*h*_-d*g*m,this._w=c*h*m+d*g*_;break;case"YZX":this._x=d*h*m+c*g*_,this._y=c*g*m+d*h*_,this._z=c*h*_-d*g*m,this._w=c*h*m-d*g*_;break;case"XZY":this._x=d*h*m-c*g*_,this._y=c*g*m-d*h*_,this._z=c*h*_+d*g*m,this._w=c*h*m+d*g*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],m=e[10],d=n+l+m;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>l&&n>m){let g=2*Math.sqrt(1+n-l-m);this._w=(h-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>m){let g=2*Math.sqrt(1+l-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+h)/g}else{let g=2*Math.sqrt(1+m-n-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qo=class Qo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Al.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),m=2*(r*n-a*e);return this.x=e+o*c+a*m-l*h,this.y=n+o*h+l*c-r*m,this.z=s+o*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qo.prototype.isVector3=!0;var k=Qo,ka=new k,Al=new _n,jo=class jo{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],m=n[7],d=n[2],g=n[5],_=n[8],b=s[0],p=s[3],f=s[6],T=s[1],C=s[4],A=s[7],E=s[2],M=s[5],u=s[8];return r[0]=a*b+l*T+o*E,r[3]=a*p+l*C+o*M,r[6]=a*f+l*A+o*u,r[1]=c*b+h*T+m*E,r[4]=c*p+h*C+m*M,r[7]=c*f+h*A+m*u,r[2]=d*b+g*T+_*E,r[5]=d*p+g*C+_*M,r[8]=d*f+g*A+_*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],m=h*a-l*c,d=l*o-h*r,g=c*r-a*o,_=e*m+n*d+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=m*b,t[1]=(s*c-h*n)*b,t[2]=(l*n-s*a)*b,t[3]=d*b,t[4]=(h*e-s*o)*b,t[5]=(s*r-l*e)*b,t[6]=g*b,t[7]=(n*o-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jo.prototype.isMatrix3=!0;var Lt=jo,Ga=new Lt,El=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:ts,toXYZ:El,fromXYZ:wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:El,fromXYZ:wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var Xt=Lh();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var di,br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{di===void 0&&(di=es("canvas")),di.width=t.width,di.height=t.height;let s=di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dh=0,Ii=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Nh=0,Ha=new k,Le=class i extends gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=Me,a=Pn,l=Ve,o=Ue,c=i.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=hi(),this.name="",this.source=new Ii(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Po)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case Mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case Mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Po;Le.DEFAULT_ANISOTROPY=1;var tl=class tl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Vt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],m=o[8],d=o[1],g=o[5],_=o[9],b=o[2],p=o[6],f=o[10];if(Math.abs(h-d)<.01&&Math.abs(m-b)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+b)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,A=(g+1)/2,E=(f+1)/2,M=(h+d)/4,u=(m+b)/4,y=(_+p)/4;return C>A&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=M/n,r=u/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=M/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=u/r,s=y/r),this.set(n,s,r,e),this}let T=Math.sqrt((p-_)*(p-_)+(m-b)*(m-b)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(p-_)/T,this.y=(m-b)/T,this.z=(d-h)/T,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tl.prototype.isVector4=!0;var $t=tl,Tr=class extends gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Le({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ii(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends Tr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ni=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ar=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gr=class Gr{constructor(t,e,n,s,r,a,l,o,c,h,m,d,g,_,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,m,d,g,_,b,p)}set(t,e,n,s,r,a,l,o,c,h,m,d,g,_,b,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=m,f[14]=d,f[3]=g,f[7]=_,f[11]=b,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),a=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=a*h,g=a*m,_=l*h,b=l*m;e[0]=o*h,e[4]=-o*m,e[8]=c,e[1]=g+_*c,e[5]=d-b*c,e[9]=-l*o,e[2]=b-d*c,e[6]=_+g*c,e[10]=a*o}else if(t.order==="YXZ"){let d=o*h,g=o*m,_=c*h,b=c*m;e[0]=d+b*l,e[4]=_*l-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-l,e[2]=g*l-_,e[6]=b+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*h,g=o*m,_=c*h,b=c*m;e[0]=d-b*l,e[4]=-a*m,e[8]=_+g*l,e[1]=g+_*l,e[5]=a*h,e[9]=b-d*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*h,g=a*m,_=l*h,b=l*m;e[0]=o*h,e[4]=_*c-g,e[8]=d*c+b,e[1]=o*m,e[5]=b*c+d,e[9]=g*c-_,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,g=a*c,_=l*o,b=l*c;e[0]=o*h,e[4]=b-d*m,e[8]=_*m+g,e[1]=m,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=g*m+_,e[10]=d-b*m}else if(t.order==="XZY"){let d=a*o,g=a*c,_=l*o,b=l*c;e[0]=o*h,e[4]=-m,e[8]=c*h,e[1]=d*m+b,e[5]=a*h,e[9]=g*m-_,e[2]=_*m-g,e[6]=l*h,e[10]=b*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uh,t,Fh)}lookAt(t,e,n){let s=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Nn.crossVectors(n,Oe),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Nn.crossVectors(n,Oe)),Nn.normalize(),Gs.crossVectors(Oe,Nn),s[0]=Nn.x,s[4]=Gs.x,s[8]=Oe.x,s[1]=Nn.y,s[5]=Gs.y,s[9]=Oe.y,s[2]=Nn.z,s[6]=Gs.z,s[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],m=n[5],d=n[9],g=n[13],_=n[2],b=n[6],p=n[10],f=n[14],T=n[3],C=n[7],A=n[11],E=n[15],M=s[0],u=s[4],y=s[8],D=s[12],R=s[1],N=s[5],O=s[9],P=s[13],B=s[2],H=s[6],J=s[10],V=s[14],K=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*M+l*R+o*B+c*K,r[4]=a*u+l*N+o*H+c*W,r[8]=a*y+l*O+o*J+c*Q,r[12]=a*D+l*P+o*V+c*gt,r[1]=h*M+m*R+d*B+g*K,r[5]=h*u+m*N+d*H+g*W,r[9]=h*y+m*O+d*J+g*Q,r[13]=h*D+m*P+d*V+g*gt,r[2]=_*M+b*R+p*B+f*K,r[6]=_*u+b*N+p*H+f*W,r[10]=_*y+b*O+p*J+f*Q,r[14]=_*D+b*P+p*V+f*gt,r[3]=T*M+C*R+A*B+E*K,r[7]=T*u+C*N+A*H+E*W,r[11]=T*y+C*O+A*J+E*Q,r[15]=T*D+C*P+A*V+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],m=t[6],d=t[10],g=t[14],_=t[3],b=t[7],p=t[11],f=t[15],T=o*g-c*d,C=l*g-c*m,A=l*d-o*m,E=a*g-c*h,M=a*d-o*h,u=a*m-l*h;return e*(b*T-p*C+f*A)-n*(_*T-p*E+f*M)+s*(_*C-b*E+f*u)-r*(_*A-b*M+p*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],m=t[9],d=t[10],g=t[11],_=t[12],b=t[13],p=t[14],f=t[15],T=e*l-n*a,C=e*o-s*a,A=e*c-r*a,E=n*o-s*l,M=n*c-r*l,u=s*c-r*o,y=h*b-m*_,D=h*p-d*_,R=h*f-g*_,N=m*p-d*b,O=m*f-g*b,P=d*f-g*p,B=T*P-C*O+A*N+E*R-M*D+u*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(l*P-o*O+c*N)*H,t[1]=(s*O-n*P-r*N)*H,t[2]=(b*u-p*M+f*E)*H,t[3]=(d*M-m*u-g*E)*H,t[4]=(o*R-a*P-c*D)*H,t[5]=(e*P-s*R+r*D)*H,t[6]=(p*A-_*u-f*C)*H,t[7]=(h*u-d*A+g*C)*H,t[8]=(a*O-l*R+c*y)*H,t[9]=(n*R-e*O-r*y)*H,t[10]=(_*M-b*A+f*T)*H,t[11]=(m*A-h*M-g*T)*H,t[12]=(l*D-a*N-o*y)*H,t[13]=(e*N-n*D+s*y)*H,t[14]=(b*C-_*E-p*T)*H,t[15]=(h*E-m*C+d*T)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,m=l+l,d=r*c,g=r*h,_=r*m,b=a*h,p=a*m,f=l*m,T=o*c,C=o*h,A=o*m,E=n.x,M=n.y,u=n.z;return s[0]=(1-(b+f))*E,s[1]=(g+A)*E,s[2]=(_-C)*E,s[3]=0,s[4]=(g-A)*M,s[5]=(1-(d+f))*M,s[6]=(p+T)*M,s[7]=0,s[8]=(_+C)*u,s[9]=(p-T)*u,s[10]=(1-(d+b))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fi.set(s[0],s[1],s[2]).length(),l=fi.set(s[4],s[5],s[6]).length(),o=fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),nn.copy(this);let c=1/a,h=1/l,m=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=m,nn.elements[9]*=m,nn.elements[10]*=m,e.setFromRotationMatrix(nn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Ze,o=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),_,b;if(o)_=r/(a-r),b=a*r/(a-r);else if(l===Ze)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===Ri)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Ze,o=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),_,b;if(o)_=1/(a-r),b=a/(a-r);else if(l===Ze)_=-2/(a-r),b=-(a+r)/(a-r);else if(l===Ri)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gr.prototype.isMatrix4=!0;var re=Gr,fi=new k,nn=new re,Uh=new k(0,0,0),Fh=new k(1,1,1),Nn=new k,Gs=new k,Oe=new k,Rl=new re,Cl=new _n,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],m=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Vt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Oh=0,Il=new k,pi=new _n,Sn=new re,Vs=new k,Zi=new k,Bh=new k,zh=new _n,Pl=new k(1,0,0),Ll=new k(0,1,0),Dl=new k(0,0,1),Nl={type:"added"},kh={type:"removed"},mi={type:"childadded",child:null},Wa={type:"childremoved",child:null},Xa=!0,qa=!0,we=class i extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new ln,n=new _n,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Lt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Xa,this.matrixWorldAutoUpdate=qa,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Ll,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Il.copy(t).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Ll,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Zi,Vs,this.up):Sn.lookAt(Vs,Zi,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(Sn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),mi.child=t,this.dispatchEvent(mi),mi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kh),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,t,Bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let m=o[c];r(t.shapes,m)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),d=a(t.skeletons),g=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qa=t}};we.DEFAULT_UP=new k(0,1,0);var ei=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gh={type:"move"},Pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,n),f=this._getHandJoint(c,b);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=h.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&d>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Gh)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},$n={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=Ph(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ya(a,r,t+1/3),this.g=Ya(a,r,t),this.b=Ya(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Uc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Xt.workingToColorSpace(Ee.copy(this),t),Math.round(Vt(Ee.r*255,0,255))*65536+Math.round(Vt(Ee.g*255,0,255))*256+Math.round(Vt(Ee.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let m=a-l;switch(c=h<=.5?m/(a+l):m/(2-a-l),a){case n:o=(s-r)/m+(s<r?6:0);break;case s:o=(r-n)/m+2;break;case r:o=(n-s)/m+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Pe){Xt.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(sn),this.setHSL(sn.h+t,sn.s+e,sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sn),t.getHSL($n),sn.s===0&&(sn.h=$n.h),$n.s===0&&($n.h=sn.h);let n=za(sn.h,$n.h,e),s=za(sn.s,$n.s,e),r=za(sn.l,$n.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new zt;zt.NAMES=Uc;var rs=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rn=new k,bn=new k,Za=new k,Tn=new k,gi=new k,_i=new k,Ul=new k,Ja=new k,$a=new k,Ka=new k,Qa=new $t,ja=new $t,to=new $t,as=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),bn.subVectors(n,e),Za.subVectors(t,e);let a=rn.dot(rn),l=rn.dot(bn),o=rn.dot(Za),c=bn.dot(bn),h=bn.dot(Za),m=a*c-l*l;if(m===0)return r.set(0,0,0),null;let d=1/m,g=(c*o-l*h)*d,_=(a*h-l*o)*d;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Tn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Tn.x),o.addScaledVector(a,Tn.y),o.addScaledVector(l,Tn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qa.setScalar(0),ja.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(ja,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),bn.subVectors(t,e),rn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),rn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;gi.subVectors(s,n),_i.subVectors(r,n),Ja.subVectors(t,n);let o=gi.dot(Ja),c=_i.dot(Ja);if(o<=0&&c<=0)return e.copy(n);$a.subVectors(t,s);let h=gi.dot($a),m=_i.dot($a);if(h>=0&&m<=h)return e.copy(s);let d=o*m-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(gi,a);Ka.subVectors(t,r);let g=gi.dot(Ka),_=_i.dot(Ka);if(_>=0&&g<=_)return e.copy(r);let b=g*c-o*_;if(b<=0&&c>=0&&_<=0)return l=c/(c-_),e.copy(n).addScaledVector(_i,l);let p=h*_-g*m;if(p<=0&&m-h>=0&&g-_>=0)return Ul.subVectors(r,s),l=(m-h)/(m-h+(g-_)),e.copy(s).addScaledVector(Ul,l);let f=1/(p+b+d);return a=b*f,l=d*f,e.copy(n).addScaledVector(gi,a).addScaledVector(_i,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ji),Ws.subVectors(this.max,Ji),xi.subVectors(t.a,Ji),vi.subVectors(t.b,Ji),yi.subVectors(t.c,Ji),!eo(Vh,xi,vi,yi,Ws)))return!1;Un.subVectors(vi,xi),Fn.subVectors(yi,vi),Kn.subVectors(xi,yi);let e=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-Kn.z,Kn.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,Kn.z,0,-Kn.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-Kn.y,Kn.x,0];return eo(e,xi,vi,yi,Ws)?(Xs.crossVectors(Un,Fn),e=[Xs.x,Xs.y,Xs.z],eo(e,xi,vi,yi,Ws)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},An=[new k,new k,new k,new k,new k,new k,new k,new k],an=new k,Hs=new Bn,xi=new k,vi=new k,yi=new k,Un=new k,Fn=new k,Kn=new k,Ji=new k,Ws=new k,Xs=new k,Qn=new k,Vh=[1,0,0,0,1,0,0,0,1];function eo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qn.fromArray(i,r);let l=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),o=t.dot(Qn),c=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var ue=new k,qs=new Ft,Hh=0,Ne=class extends gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?wa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nc(t,this.array)}};var os=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ls=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wh=new Bn,$i=new k,no=new k,Li=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$i.subVectors(t,this.center);let e=$i.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($i,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($i.copy(t.center).add(no)),this.expandByPoint($i.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xh=0,Ye=new re,io=new we,Mi=new k,Be=new Bn,Ki=new Bn,un=new k,Ys=new k,Zs=new k,ze=class i extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?ls:os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(Ys.addVectors(this.boundingBox.min,Be.min),Zs.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(Ys),this.boundingBox.expandByPoint(Zs)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ki.setFromBufferAttribute(l),this.morphTargetsRelative?(Ys.addVectors(Be.min,Ki.min),Zs.addVectors(Be.max,Ki.max),Be.expandByPoint(Ys),Be.expandByPoint(Zs)):(Be.expandByPoint(Ki.min),Be.expandByPoint(Ki.max))}Be.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)un.fromBufferAttribute(l,c),o&&(Mi.fromBufferAttribute(t,c),un.add(Mi)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new k,o[D]=new k;let h=new k,m=new k,d=new k,g=new Ft,_=new Ft,b=new Ft,p=new k,f=new k;function T(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(n,D),m.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),g.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),b.fromBufferAttribute(r,N),m.sub(h),d.sub(h),_.sub(g),b.sub(g);let O=1/(_.x*b.y-b.x*_.y);isFinite(O)&&(p.copy(m).multiplyScalar(b.y).addScaledVector(d,-_.y).multiplyScalar(O),f.copy(d).multiplyScalar(_.x).addScaledVector(m,-b.x).multiplyScalar(O),l[D].add(p),l[R].add(p),l[N].add(p),o[D].add(f),o[R].add(f),o[N].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,R=C.length;D<R;++D){let N=C[D],O=N.start,P=N.count;for(let B=O,H=Math.min(t.count,O+P);B<H;B+=3)T(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let A=new k,E=new k,M=new k,u=new k;function y(D){M.fromBufferAttribute(s,D),u.copy(M);let R=l[D];A.copy(R),A.sub(M.multiplyScalar(M.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(u.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(u,A).normalize()),E.crossVectors(u,R);let O=E.dot(o[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,O)}for(let D=0,R=n.count;D<R;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,l=new k,o=new k,c=new k,h=new k,m=new k;if(t)for(let d=0,g=t.count;d<g;d+=3){let _=t.getX(d+0),b=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),l.add(h),o.add(h),c.add(h),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,m=l.normalized,d=new c.constructor(o.length*h),g=0,_=0;for(let b=0,p=o.length;b<p;b++){l.isInterleavedBufferAttribute?g=o[b]*l.data.stride+l.offset:g=o[b]*h;for(let f=0;f<h;f++)d[_++]=c[g++]}return new Ne(d,h,m)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,m=c.length;h<m;h++){let d=c[h],g=t(d,n);o.push(g)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let m=0,d=c.length;m<d;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let d=0,g=m.length;d<g;d++)h.push(m[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ie=new k,cs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ns("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ns("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nc(t,this.data.array)}},so=new k,qh=new k,Yh=new Lt,on=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=so.subVectors(n,e).cross(qh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(so),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yh.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zh=0,zn=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Gi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=bo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new on().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var En=new k,ro=new k,Js=new k,$s=new k,Er=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ro.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),$s.copy(this.origin).sub(ro);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Js),l=$s.dot(this.direction),o=-$s.dot(Js),c=$s.lengthSq(),h=Math.abs(1-a*a),m,d,g,_;if(h>0)if(m=a*o-l,d=a*l-o,_=r*h,m>=0)if(d>=-_)if(d<=_){let b=1/h;m*=b,d*=b,g=m*(m+a*d+2*l)+d*(a*m+d+2*o)+c}else d=r,m=Math.max(0,-(a*d+l)),g=-m*m+d*(d+2*o)+c;else d=-r,m=Math.max(0,-(a*d+l)),g=-m*m+d*(d+2*o)+c;else d<=-_?(m=Math.max(0,-(-a*r+l)),d=m>0?-r:Math.min(Math.max(-r,-o),r),g=-m*m+d*(d+2*o)+c):d<=_?(m=0,d=Math.min(Math.max(-r,-o),r),g=d*(d+2*o)+c):(m=Math.max(0,-(a*r+l)),d=m>0?r:Math.min(Math.max(-r,-o),r),g=-m*m+d*(d+2*o)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+l)),g=-m*m+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ro).addScaledVector(Js,d),g}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(l=(t.min.z-d.z)*m,o=(t.max.z-d.z)*m):(l=(t.max.z-d.z)*m,o=(t.min.z-d.z)*m),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,m=t.x-a.x,d=t.y-a.y,g=t.z-a.z,_=e.x-a.x,b=e.y-a.y,p=e.z-a.z,f=n.x-a.x,T=n.y-a.y,C=n.z-a.z,A=Math.abs(o),E=Math.abs(c),M=Math.abs(h),u,y,D,R,N,O,P,B,H,J,V,K;if(A>=E&&A>=M?(D=o,O=m,H=_,K=f,o>=0?(u=c,y=h,R=d,N=g,P=b,B=p,J=T,V=C):(u=h,y=c,R=g,N=d,P=p,B=b,J=C,V=T)):E>=M?(D=c,O=d,H=b,K=T,c>=0?(u=h,y=o,R=g,N=m,P=p,B=_,J=C,V=f):(u=o,y=h,R=m,N=g,P=_,B=p,J=f,V=C)):(D=h,O=g,H=p,K=C,h>=0?(u=o,y=c,R=m,N=d,P=_,B=b,J=f,V=T):(u=c,y=o,R=d,N=m,P=b,B=_,J=T,V=f)),D===0)return null;let W=u/D,Q=y/D,gt=1/D,_t=R-W*O,Gt=N-Q*O,Z=P-W*H,ft=B-Q*H,vt=J-W*K,At=V-Q*K,pt=vt*ft-At*Z,Nt=_t*At-Gt*vt,ce=Z*Gt-ft*_t;if(s){if(pt<0||Nt<0||ce<0)return null}else if((pt<0||Nt<0||ce<0)&&(pt>0||Nt>0||ce>0))return null;let Et=pt+Nt+ce;if(Et===0)return null;let Jt=gt*(pt*O+Nt*H+ce*K);return(Et>0?Jt<0:Jt>0)?null:this.at(Jt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ol=new re,jn=new Er,Ks=new Li,Bl=new k,Qs=new k,js=new k,tr=new k,zl=new k,kl=new k,Gl=new k,er=new Ft,nr=new Ft,ir=new Ft,ao=new $t,sr=new $t,Vl=new k,rr=new k,Je=class extends we{constructor(t=new ze,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){sr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=o[c];m!==0&&(ao.fromBufferAttribute(a[c],e),l?sr.addScaledVector(ao,m):sr.addScaledVector(ao.sub(n),m))}n.add(sr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Ks.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Ks,Bl)===null||jn.origin.distanceToSquared(Bl)>(t.far-t.near)**2))&&(Ol.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,b=d.length;_<b;_++){let p=d[_],f=a[p.materialIndex],T=Math.max(p.start,g.start),C=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let A=T,E=C;A<E;A+=3){let M=l.getX(A),u=l.getX(A+1),y=l.getX(A+2);s=ar(this,f,t,n,c,h,m,M,u,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let p=_,f=b;p<f;p+=3){let T=l.getX(p),C=l.getX(p+1),A=l.getX(p+2);s=ar(this,a,t,n,c,h,m,T,C,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,b=d.length;_<b;_++){let p=d[_],f=a[p.materialIndex],T=Math.max(p.start,g.start),C=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let A=T,E=C;A<E;A+=3){let M=A,u=A+1,y=A+2;s=ar(this,f,t,n,c,h,m,M,u,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let p=_,f=b;p<f;p+=3){let T=p,C=p+1,A=p+2;s=ar(this,a,t,n,c,h,m,T,C,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Jh(i,t,e,n,s,r,a,l){let o;if(t.side===Se?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Wn,l),o===null)return null;rr.copy(l),rr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rr);return c<e.near||c>e.far?null:{distance:c,point:rr.clone(),object:i}}function ar(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Qs),i.getVertexAttribute("position",o,js),i.getVertexAttribute("position",c,tr);let h=Jh(i,t,e,n,Qs,js,tr,Vl);if(h){let m=new k;as.getBarycoord(Vl,Qs,js,tr,m),s&&(i.getVertexAttribute("uv",l,er),i.getVertexAttribute("uv",o,nr),i.getVertexAttribute("uv",c,ir),h.uv=new Ft().addScaledVector(er,m.x).addScaledVector(nr,m.y).addScaledVector(ir,m.z)),r&&(i.getVertexAttribute("uv1",l,er),i.getVertexAttribute("uv1",o,nr),i.getVertexAttribute("uv1",c,ir),h.uv1=new Ft().addScaledVector(er,m.x).addScaledVector(nr,m.y).addScaledVector(ir,m.z)),a&&(i.getVertexAttribute("normal",l,zl),i.getVertexAttribute("normal",o,kl),i.getVertexAttribute("normal",c,Gl),h.normal=new k().addScaledVector(zl,m.x).addScaledVector(kl,m.y).addScaledVector(Gl,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new k,materialIndex:0};as.getNormal(Qs,js,tr,d.normal),h.face=d,h.barycoord=m}return h}var Ui=class extends Le{constructor(t=null,e=1,n=1,s,r,a,l,o,c=ae,h=ae,m,d){super(null,a,l,o,c,h,s,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ti=new Li,$h=new Ft(.5,.5),or=new k,kn=class{constructor(t=new on,e=new on,n=new on,s=new on,r=new on,a=new on){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ze,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],m=r[5],d=r[6],g=r[7],_=r[8],b=r[9],p=r[10],f=r[11],T=r[12],C=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-a,g-h,f-_,E-T).normalize(),s[1].setComponents(c+a,g+h,f+_,E+T).normalize(),s[2].setComponents(c+l,g+m,f+b,E+C).normalize(),s[3].setComponents(c-l,g-m,f-b,E-C).normalize(),n)s[4].setComponents(o,d,p,A).normalize(),s[5].setComponents(c-o,g-d,f-p,E-A).normalize();else if(s[4].setComponents(c-o,g-d,f-p,E-A).normalize(),e===Ze)s[5].setComponents(c+o,g+d,f+p,E+A).normalize();else if(e===Ri)s[5].setComponents(o,d,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){ti.center.set(0,0,0);let e=$h.distanceTo(t.center);return ti.radius=.7071067811865476+e,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(or.x=s.normal.x>0?t.max.x:t.min.x,or.y=s.normal.y>0?t.max.y:t.min.y,or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hl=new re,wr=class i{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new kn),n[s].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var us=class extends Le{constructor(t=[],e=In,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ds=class extends Le{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cn=class extends Le{constructor(t,e,n=cn,s,r,a,l=ae,o=ae,c,h=mn,m=1){if(h!==mn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ii(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fs=class extends Cn{constructor(t,e=cn,n=In,s,r,a=ae,l=ae,o,c=mn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ps=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],m=[],d=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(m,2));function _(b,p,f,T,C,A,E,M,u,y,D){let R=A/u,N=E/y,O=A/2,P=E/2,B=M/2,H=u+1,J=y+1,V=0,K=0,W=new k;for(let Q=0;Q<J;Q++){let gt=Q*N-P;for(let _t=0;_t<H;_t++){let Gt=_t*R-O;W[b]=Gt*T,W[p]=gt*C,W[f]=B,c.push(W.x,W.y,W.z),W[b]=0,W[p]=0,W[f]=M>0?1:-1,h.push(W.x,W.y,W.z),m.push(_t/u),m.push(1-Q/y),V+=1}}for(let Q=0;Q<y;Q++)for(let gt=0;gt<u;gt++){let _t=d+gt+H*Q,Gt=d+gt+H*(Q+1),Z=d+(gt+1)+H*(Q+1),ft=d+(gt+1)+H*Q;o.push(_t,Gt,ft),o.push(Gt,Z,ft),K+=6}l.addGroup(g,K,D),g+=K,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ms=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],g=[],_=0,b=[],p=n/2,f=0;T(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(g,2));function T(){let A=new k,E=new k,M=0,u=(e-t)/n;for(let y=0;y<=r;y++){let D=[],R=y/r,N=R*(e-t)+t;for(let O=0;O<=s;O++){let P=O/s,B=P*o+l,H=Math.sin(B),J=Math.cos(B);E.x=N*H,E.y=-R*n+p,E.z=N*J,m.push(E.x,E.y,E.z),A.set(H,u,J).normalize(),d.push(A.x,A.y,A.z),g.push(P,1-R),D.push(_++)}b.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let R=b[D][y],N=b[D+1][y],O=b[D+1][y+1],P=b[D][y+1];(t>0||D!==0)&&(h.push(R,N,P),M+=3),(e>0||D!==r-1)&&(h.push(N,O,P),M+=3)}c.addGroup(f,M,0),f+=M}function C(A){let E=_,M=new Ft,u=new k,y=0,D=A===!0?t:e,R=A===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,p*R,0),d.push(0,R,0),g.push(.5,.5),_++;let N=_;for(let O=0;O<=s;O++){let B=O/s*o+l,H=Math.cos(B),J=Math.sin(B);u.x=D*J,u.y=p*R,u.z=D*H,m.push(u.x,u.y,u.z),d.push(0,R,0),M.x=H*.5+.5,M.y=J*.5*R+.5,g.push(M.x,M.y),_++}for(let O=0;O<s;O++){let P=E+O,B=N+O;A===!0?h.push(B,B+1,P):h.push(B+1,B,P),y+=3}c.addGroup(f,y,A===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ii=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,m=t/l,d=e/o,g=[],_=[],b=[],p=[];for(let f=0;f<h;f++){let T=f*d-a;for(let C=0;C<c;C++){let A=C*m-r;_.push(A,-T,0),b.push(0,0,1),p.push(C/l),p.push(1-f/o)}}for(let f=0;f<o;f++)for(let T=0;T<l;T++){let C=T+c*f,A=T+c*(f+1),E=T+1+c*(f+1),M=T+1+c*f;g.push(C,A,M),g.push(A,E,M)}this.setIndex(g),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var gs=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],m=new k,d=new k,g=[],_=[],b=[],p=[];for(let f=0;f<=n;f++){let T=[],C=f/n,A=a+C*l,E=t*Math.cos(A),M=Math.sqrt(t*t-E*E),u=0;f===0&&a===0?u=.5/e:f===n&&o===Math.PI&&(u=-.5/e);for(let y=0;y<=e;y++){let D=y/e,R=s+D*r;m.x=-M*Math.cos(R),m.y=E,m.z=M*Math.sin(R),_.push(m.x,m.y,m.z),d.copy(m).normalize(),b.push(d.x,d.y,d.z),p.push(D+u,1-C),T.push(c++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<e;T++){let C=h[f][T+1],A=h[f][T],E=h[f+1][T],M=h[f+1][T+1];(f!==0||a>0)&&g.push(C,A,M),(f!==n-1||o<Math.PI)&&g.push(A,E,M)}this.setIndex(g),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(b,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wl(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wl(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Re(i){let t={};for(let e=0;e<i.length;e++){let n=ui(i[e]);for(let s in n)t[s]=n[s]}return t}function Wl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Fc={clone:ui,merge:Re},Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ui(t.uniforms),this.uniformsGroups=Kh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rr=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_s=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oi=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cr=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Si(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ir=class extends Gn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:co,endingEnd:co}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ho:r=t,l=2*e-n;break;case uo:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case ho:a=t,o=2*n-e;break;case uo:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),b=_*_,p=b*_,f=-d*p+2*d*b-d*_,T=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*_+1,C=(-1-g)*p+(1.5+g)*b+.5*_,A=g*p-g*b;for(let E=0;E!==l;++E)r[E]=f*a[h+E]+T*a[c+E]+C*a[o+E]+A*a[m+E];return r}},Pr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),m=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*m+a[o+d]*h;return r}},Lr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dr=class extends Gn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),b=1-_;for(let p=0;p!==l;++p)r[p]=a[c+p]*b+a[o+p]*_;return r}let d=l*2,g=t-1;for(let _=0;_!==l;++_){let b=a[c+_],p=a[o+_],f=g*d+_*2,T=m[f],C=m[f+1],A=t*d+_*2,E=h[A],M=h[A+1],u=eu(n,e,T,E,s);r[_]=Oc(u,b,C,M,p)}return r}};function Oc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function eu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Oc(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=tu(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Si(e,this.TimeBufferType),this.values=Si(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Si(t.times,Array),values:Si(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),lr(t.settings)&&(n.settings={inTangents:Si(t.settings.inTangents,Array),outTangents:Si(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qi:e=this.InterpolantFactoryMethodDiscrete;break;case Sr:e=this.InterpolantFactoryMethodLinear;break;case dr:e=this.InterpolantFactoryMethodSmooth;break;case lo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;lr(this.settings)&&(Xl(this.settings.inTangents,t),Xl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;lr(this.settings)&&(ql(this.settings.inTangents,t),ql(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ct("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Ct("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Ih(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dr,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let m=l*n,d=m-n,g=m+n;for(let _=0;_!==n;++_){let b=e[m+_];if(b!==e[d+_]||b!==e[g+_]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let m=l*n,d=a*n;for(let g=0;g!==n;++g)e[d+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ql(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ke.prototype.ValueTypeName="";ke.prototype.TimeBufferType=Float32Array;ke.prototype.ValueBufferType=Float32Array;ke.prototype.DefaultInterpolation=Sr;var Vn=class extends ke{constructor(t,e,n){super(t,e,n)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Qi;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="color";var Ur=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};Ur.prototype.ValueTypeName="number";var Fr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)_n.slerpFlat(r,0,a,c-l,a,c,o);return r}},xs=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends ke{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Qi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends ke{constructor(t,e,n,s){super(t,e,n,s)}};Or.prototype.ValueTypeName="vector";var Br=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=c.length;m<d;m+=2){let g=c[m],_=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bc=new Br,zr=class{constructor(t){this.manager=t!==void 0?t:Bc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var si=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vs=class extends si{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},oo=new re,Yl=new k,Zl=new k,Bi=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Ue,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yl),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(oo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ri||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cr=new k,hr=new _n,dn=new k,ys=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cr,hr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cr,hr,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(cr,hr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cr,hr,dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},On=new k,Jl=new Ft,$l=new Ft,ye=class extends ys{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,$l),e.subVectors($l,Jl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fo=class extends Bi{constructor(){super(new ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=is*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ms=class extends si{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fo}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},po=class extends Bi{constructor(){super(new ye(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends si{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new po}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ri=class extends ys{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mo=class extends Bi{constructor(){super(new ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends si{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new mo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},As=class extends Di{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var bi=-90,Ti=1,zi=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(bi,Ti,t,e);s.layers=this.layers,this.add(s);let r=new ye(bi,Ti,t,e);r.layers=this.layers,this.add(r);let a=new ye(bi,Ti,t,e);a.layers=this.layers,this.add(a);let l=new ye(bi,Ti,t,e);l.layers=this.layers,this.add(l);let o=new ye(bi,Ti,t,e);o.layers=this.layers,this.add(o);let c=new ye(bi,Ti,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Ze)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Ri)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},kr=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zo="\\[\\]\\.:\\/",nu=new RegExp("["+Zo+"]","g"),Jo="[^"+Zo+"]",iu="[^"+Zo.replace("\\.","")+"]",su=/((?:WC+[\/:])*)/.source.replace("WC",Jo),ru=/(WCOD+)?/.source.replace("WCOD",iu),au=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jo),ou=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jo),lu=new RegExp("^"+su+ru+au+ou+"$"),cu=["material","materials","bones","map"],ur=["__proto__","constructor","prototype"],go=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nu,"")}static parseTrackName(t){let e=lu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(ur.includes(n)||ur.includes(e.objectIndex)||ur.includes(s)||ur.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=go;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new Float32Array(1);var el=class el{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};el.prototype.isMatrix2=!0;var _o=el;var wn=hu();function hu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function uu(i){Math.abs(i)>65504&&It("DataUtils.toHalfFloat(): Value out of range."),i=Vt(i,-65504,65504),wn.floatView[0]=i;let t=wn.uint32View[0],e=t>>23&511;return wn.baseTable[e]+((t&8388607)>>wn.shiftTable[e])}function du(i){let t=i>>10;return wn.uint32View[0]=wn.mantissaTable[wn.offsetTable[t]+(i&1023)]+wn.exponentTable[t],wn.floatView[0]}var Es=class{static toHalfFloat(t){return uu(t)}static fromHalfFloat(t){return du(t)}};function $o(i,t,e,n){let s=fu(n);switch(e){case Oo:return i*t;case zo:return i*t/s.components*s.byteLength;case qr:return i*t/s.components*s.byteLength;case qn:return i*t*2/s.components*s.byteLength;case Yr:return i*t*2/s.components*s.byteLength;case Bo:return i*t*3/s.components*s.byteLength;case Ve:return i*t*4/s.components*s.byteLength;case Zr:return i*t*4/s.components*s.byteLength;case Is:case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Ds:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $r:case Qr:return Math.max(i,16)*Math.max(t,8)/4;case Jr:case Kr:return Math.max(i,8)*Math.max(t,8)/2;case jr:case ta:case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case Ns:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case va:case ya:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Us:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fu(i){switch(i){case Ue:case Do:return{byteLength:1,components:1};case Vi:case No:case Ge:return{byteLength:2,components:1};case Wr:case Xr:return{byteLength:2,components:4};case cn:case Hr:case Qe:return{byteLength:4,components:1};case Uo:case Fo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ah(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mu(i){let t=new WeakMap;function e(o,c){let h=o.array,m=o.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),o.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let m=c.array,d=c.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,m);else{d.sort(s);let g=0;for(let _=1;_<d.length;_++){let b=d[g],p=d[_];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++g,d[g]=p)}d.length=g+1;for(let _=0,b=d.length;_<b;_++){let p=d[_];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=t.get(o);(!m||m.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Iu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ku=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,od=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,pd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,md=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ad=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Tf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Af=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,If=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Df=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Uf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ff=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Of=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bt={alphahash_fragment:gu,alphahash_pars_fragment:_u,alphamap_fragment:xu,alphamap_pars_fragment:vu,alphatest_fragment:yu,alphatest_pars_fragment:Mu,aomap_fragment:Su,aomap_pars_fragment:bu,batching_pars_vertex:Tu,batching_vertex:Au,begin_vertex:Eu,beginnormal_vertex:wu,bsdfs:Ru,iridescence_fragment:Cu,bumpmap_pars_fragment:Iu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Nu,color_fragment:Uu,color_pars_fragment:Fu,color_pars_vertex:Ou,color_vertex:Bu,common:zu,defaultnormal_vertex:ku,displacementmap_pars_vertex:Gu,displacementmap_vertex:Vu,emissivemap_fragment:Hu,emissivemap_pars_fragment:Wu,colorspace_fragment:Xu,colorspace_pars_fragment:qu,envmap_fragment:Yu,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Ju,envmap_pars_vertex:$u,envmap_physical_pars_fragment:od,envmap_vertex:Ku,fog_vertex:Qu,fog_pars_vertex:ju,fog_fragment:td,fog_pars_fragment:ed,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:sd,lights_lambert_pars_fragment:rd,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:hd,lights_phong_pars_fragment:ud,lights_physical_fragment:dd,lights_physical_pars_fragment:fd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,lightprobes_pars_fragment:_d,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Md,map_fragment:Sd,map_pars_fragment:bd,map_particle_fragment:Td,map_particle_pars_fragment:Ad,metalnessmap_fragment:Ed,metalnessmap_pars_fragment:wd,morphinstance_vertex:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Id,morphtarget_pars_vertex:Pd,morphtarget_vertex:Ld,normal_fragment_begin:Dd,normal_fragment_maps:Nd,normal_pars_fragment:Ud,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Vd,opaque_fragment:Hd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:Zd,roughnessmap_fragment:Jd,roughnessmap_pars_fragment:$d,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Qd,shadowmap_vertex:jd,shadowmask_pars_fragment:tf,skinbase_vertex:ef,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:af,specularmap_pars_fragment:of,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:_f,backgroundCube_vert:xf,backgroundCube_frag:vf,cube_vert:yf,cube_frag:Mf,depth_vert:Sf,depth_frag:bf,distance_vert:Tf,distance_frag:Af,equirect_vert:Ef,equirect_frag:wf,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:If,meshbasic_frag:Pf,meshlambert_vert:Lf,meshlambert_frag:Df,meshmatcap_vert:Nf,meshmatcap_frag:Uf,meshnormal_vert:Ff,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:zf,meshphysical_vert:kf,meshphysical_frag:Gf,meshtoon_vert:Vf,meshtoon_frag:Hf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:Yf,sprite_vert:Zf,sprite_frag:Jf},Bs=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Fi(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:oi});r.uniforms.tEquirect.value=e;let a=new Je(s,r),l=e.minFilter;return e.minFilter===Pn&&(e.minFilter=Me),new zi(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ia=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zi(1,10,null),this._boxMesh=new Je(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===In||t.mapping===Xn?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pa(i,t,e){return new Bs(i,{minFilter:Pn,generateMipmaps:t,type:Ge,colorSpace:ji,depthBuffer:e})}function Xi(i,t,e){return new $e({name:i,uniforms:t,vertexShader:Bt.cube_vert,fragmentShader:e,side:Se,blending:oi,depthTest:!1,depthWrite:!1})}function zc(i){return Xi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kc(i){return Xi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $f=256,Gc=256,Kf=512,sl=class{constructor(t){this._cubeMapGenerator=new Ia(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),$f),l=Math.min(2*a,Gc),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pa(a,!1,!1),n.texture.minFilter=Me);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qf());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(m.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===In||t.mapping===Xn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),Gc),Kf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qf(){return Xi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var dt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Mn={basic:{uniforms:Re([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Re([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Re([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Re([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Re([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Re([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Re([dt.points,dt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Re([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Re([dt.common,dt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Re([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Re([dt.sprite,dt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Re([dt.common,dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Re([dt.lights,dt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Mn.physical={uniforms:Re([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Ra={r:0,b:0,g:0},jf=new re,oh=new Lt;oh.set(-1,0,0,0,1,0,0,0,1);function tp(i,t,e,n,s,r){let a=new zt(0),l=s===!0?0:1,o,c,h=null,m=0,d=null,g=new WeakMap,_=null;function b(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let u=M.mapping;(u===In||u===Xn||u===Rs||u===Cs)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(E):M=t.get(M)}return M}function p(E){let M=E.background,u=g.get(E);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},g.set(E,u));let y=E.backgroundBlurriness;if(u.texture!==M||u.version!==M.pmremVersion||u.blurriness!==y){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new sl(i)),u.renderTarget=_.fromTexture(M,y,u.renderTarget),u.texture!==M&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),M.addEventListener("dispose",u.onTextureDispose),u.texture=M),u.version=M.pmremVersion,u.blurriness=y}return u.renderTarget.texture}function f(E){let M=!1,u=b(E);u===null?C(a,l):u&&u.isColor&&(C(u,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(E,M){let u=b(M);u&&u.isCubeTexture?(c===void 0&&(c=new Je(new Fi(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ui(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(M.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(oh),c.material.toneMapped=Xt.getTransfer(u.colorSpace)!==Zt,(h!==u||m!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,m=u.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(o===void 0&&(o=new Je(new ii(2,2),new $e({name:"BackgroundMaterial",uniforms:ui(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=u,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=Xt.getTransfer(u.colorSpace)!==Zt,u.matrixAutoUpdate===!0&&u.updateMatrix(),o.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||m!==u.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=u,m=u.version,d=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function C(E,M){E.getRGB(Ra,Yo(i)),e.buffers.color.setClear(Ra.r,Ra.g,Ra.b,M,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),l=M,C(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,C(a,l)},render:f,addToRenderList:T,dispose:A}}function ep(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(N,O,P,B,H){let J=!1,V=m(N,B,P,O);r!==V&&(r=V,c(r.object)),J=g(N,B,P,H),J&&_(N,B,P,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,A(N,O,P,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function o(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function m(N,O,P,B){let H=B.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let V=N.isInstancedMesh===!0?N.id:0,K=J[V];K===void 0&&(K={},J[V]=K);let W=K[P.id];W===void 0&&(W={},K[P.id]=W);let Q=W[H];return Q===void 0&&(Q=d(o()),W[H]=Q),Q}function d(N){let O=[],P=[],B=[];for(let H=0;H<e;H++)O[H]=0,P[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:N,attributes:{},index:null}}function g(N,O,P,B){let H=r.attributes,J=O.attributes,V=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],_t=J[W];if(_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function _(N,O,P,B){let H={},J=O.attributes,V=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let gt=J[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,V++}r.attributes=H,r.attributesNum=V,r.index=B}function b(){let N=r.newAttributes;for(let O=0,P=N.length;O<P;O++)N[O]=0}function p(N){f(N,0)}function f(N,O){let P=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;P[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),H[N]!==O&&(i.vertexAttribDivisor(N,O),H[N]=O)}function T(){let N=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==N[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function C(N,O,P,B,H,J,V){V===!0?i.vertexAttribIPointer(N,O,P,H,J):i.vertexAttribPointer(N,O,P,B,H,J)}function A(N,O,P,B){b();let H=B.attributes,J=P.getAttributes(),V=O.defaultAttributeValues;for(let K in J){let W=J[K];if(W.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;let Z=Gt.buffer,ft=Gt.type,vt=Gt.bytesPerElement,At=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===Hr;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)f(W.location+Et,pt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Et=0;Et<W.locationSize;Et++)C(W.location+Et,_t/W.locationSize,ft,gt,Nt*vt,(ce+_t/W.locationSize*Et)*vt,At)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)C(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,At)}}else if(V!==void 0){let gt=V[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}T()}function E(){D();for(let N in n){let O=n[N];for(let P in O){let B=O[P];for(let H in B){let J=B[H];for(let V in J)h(J[V].object),delete J[V];delete B[H]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let P in O){let B=O[P];for(let H in B){let J=B[H];for(let V in J)h(J[V].object),delete J[V];delete B[H]}}delete n[N.id]}function u(N){for(let O in n){let P=n[O];for(let B in P){let H=P[B];if(H[N.id]===void 0)continue;let J=H[N.id];for(let V in J)h(J[V].object),delete J[V];delete H[N.id]}}}function y(N){for(let O in n){let P=n[O],B=N.isInstancedMesh===!0?N.id:0,H=P[B];if(H!==void 0){for(let J in H){let V=H[J];for(let K in V)h(V[K].object),delete V[K];delete H[J]}delete P[B],Object.keys(P).length===0&&delete n[O]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:u,initAttributes:b,enableAttribute:p,disableUnusedAttributes:T}}function np(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ip(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Ve&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(u){let y=u===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==Ue&&u!==Qe&&!y&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:A,maxSamples:E,samples:M}}function sp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new on,l=new Lt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let g=m.length!==0||d||n!==0||s;return s=d,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,g){let _=m.clippingPlanes,b=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let T=r?0:n,C=T*4,A=f.clippingState||null;o.value=A,A=h(_,d,C,g);for(let E=0;E!==C;++E)A[E]=e[E];f.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,g,_){let b=m!==null?m.length:0,p=null;if(b!==0){if(p=o.value,_!==!0||p===null){let f=g+b*4,T=d.matrixWorldInverse;l.getNormalMatrix(T),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,A=g;C!==b;++C,A+=4)a.copy(m[C]).applyMatrix4(T,l),a.normal.toArray(p,A),p[A+3]=a.constant}o.value=p,o.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}var Vc=256,rp=3,ap=20,lh=256,ch=16,op=3,lp=new k,cp=new zt,Wi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ia(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=lp}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=o.autoClear,d=o.autoClearColor,g=o.autoClearDepth,_=o.autoClearStencil,b=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(t.background=o.getClearColor(cp));let p=new zi(n,s,h);return p.position.copy(l),p.update(o,t),o.autoClear=m,o.autoClearColor=d,o.autoClearDepth=g,o.autoClearStencil=_,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vc,Ea(t))}_fromTexture(t,e){t.mapping===In||t.mapping===Xn?this._setSize(t.image.length===0?Vc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pa(t,!1,!1),n=Math.log2(t)-rp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hp(),this._integrationMaterial=up());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ch);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-op)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(lh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hp(){return Xi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function up(){return Xi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ch}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dp(){return Xi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ap}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Rs||g===Cs)if(t.has(d)){let _=t.get(d).texture;return l(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let b=new Bs(_.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",c),l(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,_=g===Rs||g===Cs,b=g===In||g===Xn;if(_||b){let p=e.get(d),f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new Wi(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let T=d.image;return _&&T&&T.height>0||b&&T&&o(T)?(n===null&&(n=new Wi(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function l(d,g){return g===Rs?d.mapping=In:g===Cs&&(d.mapping=Xn),d}function o(d){let g=0,_=6;for(let b=0;b<_;b++)d[b]!==void 0&&g++;return g===_}function c(d){let g=d.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function pp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pn("WebGLRenderer: "+n+" extension not supported."),s}}}function mp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(_){let b=_.attributes;for(let p in b)t.update(b[p],i.ARRAY_BUFFER)}function m(_){let b=_.index,p=_.attributes.position,f=0;if(p===void 0)return;let T=b!==null?b.count:p.count-1,C=p.count>=65535?ls:os,A=new C(Math.ceil(T/3)*6,1),E=A.array;if(b!==null){let u=b.array;f=b.version;for(let y=0,D=0;y<T;y+=3){let R=u[y+0],N=u[y+1],O=u[y+2];E[D++]=R,E[D++]=N,E[D++]=N,E[D++]=O,E[D++]=O,E[D++]=R}}else{f=p.version;for(let u=0,y=0;u<T;u+=3){let D=u+0,R=u+1,N=u+2;E[y++]=D,E[y++]=R,E[y++]=R,E[y++]=N,E[y++]=N,E[y++]=D}}A.version=f;let M=r.get(_);M&&t.remove(M),r.set(_,A)}function d(_){let b=r.get(_);if(b){let p=_.index;p!==null&&b.version<p.version&&m(_)}else m(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();b!==void 0&&o(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function gp(i,t,e){let n;function s(m){n=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function o(m,d){i.drawElements(n,d,r,m*a),e.update(d,n,1)}function c(m,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,m*a,g),e.update(d,n,g))}function h(m,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,g);let b=0;for(let p=0;p<g;p++)b+=d[p];e.update(b,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function _p(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xp(i,t,e){let n=new WeakMap,s=new $t;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==m){let D=function(){u.dispose(),n.delete(l),l.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],C=0;g===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let A=l.attributes.position.count*C,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let M=new Float32Array(A*E*4*m),u=new ni(M,A,E,m);u.type=Qe,u.needsUpdate=!0;let y=C*4;for(let R=0;R<m;R++){let N=p[R],O=f[R],P=T[R],B=A*E*4*R;for(let H=0;H<N.count;H++){let J=H*y;g===!0&&(s.fromBufferAttribute(N,H),M[B+J+0]=s.x,M[B+J+1]=s.y,M[B+J+2]=s.z,M[B+J+3]=0),_===!0&&(s.fromBufferAttribute(O,H),M[B+J+4]=s.x,M[B+J+5]=s.y,M[B+J+6]=s.z,M[B+J+7]=0),b===!0&&(s.fromBufferAttribute(P,H),M[B+J+8]=s.x,M[B+J+9]=s.y,M[B+J+10]=s.z,M[B+J+11]=P.itemSize===4?s.w:1)}}d={count:m,texture:u,size:new Ft(A,E)},n.set(l,d),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(i,"morphTargetBaseInfluence",_),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,d=t.get(c,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var yp={[Ao]:"LINEAR_TONE_MAPPING",[Eo]:"REINHARD_TONE_MAPPING",[wo]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[Co]:"AGX_TONE_MAPPING",[Io]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function Mp(i,t,e,n,s,r){let a=new De(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new ze;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let m=new Rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Je(h,m),g=new ri(-1,1,1,-1,0,1),_=null,b=null,p=!1,f,T=null,C=[],A=!1,E=performance.now();this.setSize=function(M,u){a.setSize(M,u),l!==null&&l.setSize(M,u),o!==null&&o.setSize(M,u);for(let y=0;y<C.length;y++){let D=C[y];D.setSize&&D.setSize(M,u)}},this.setEffects=function(M){C=M,A=C.length>0&&C[0].isRenderPass===!0;let u=a.width,y=a.height;C.length>0&&l===null&&(l=new De(u,y,{type:Ge,depthBuffer:!1,stencilBuffer:!1}),o=new De(u,y,{type:Ge,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Cn(u,y),r===!0&&(c.format=vn,c.type=ci)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<C.length;R++){let N=C[R];N.setSize&&N.setSize(u,y),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,u){if(p||M.toneMapping===xn&&C.length===0)return!1;if(T=u,u!==null){let y=u.width,D=u.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return A===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=xn,!0},this.hasRenderPass=function(){return A},this.end=function(M){M.toneMapping=f,p=!0;let u=performance.now(),y=(u-E)/1e3;E=u;let D=a,R=l;for(let N=0;N<C.length;N++){let O=C[N];O.enabled!==!1&&(O.render(M,R,D,y),O.needsSwap!==!1&&(D=R,R=R===l?o:l))}if(_!==M.outputColorSpace||b!==M.toneMapping){_=M.outputColorSpace,b=M.toneMapping,m.defines={},Xt.getTransfer(_)===Zt&&(m.defines.SRGB_TRANSFER="");let N=yp[b];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(T),M.render(d,g),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var hh=new Le,uh=new Cn(1,1),dh=new fs(1),fh=new ni,ph=new Ar,mh=new us,Hc=[],Wc=[],Xc=new Float32Array(16),qc=new Float32Array(9),Yc=new Float32Array(4);function qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hc[s];if(r===void 0&&(r=new Float32Array(s),Hc[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Da(i,t){let e=Wc[t];e===void 0&&(e=new Int32Array(t),Wc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function Ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),ge(e,n)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;qc.set(n),i.uniformMatrix3fv(this.addr,!1,qc),ge(e,n)}}function Rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Xc.set(n),i.uniformMatrix4fv(this.addr,!1,Xc),ge(e,n)}}function Cp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function Dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function Na(i){return i.version===0&&(i.compareFunction=Ho,i.needsUpdate=!0),i}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Na(uh):r=hh,e.setTexture2D(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ph,s)}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Na(dh):r=mh,e.setTextureCube(t||r,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fh,s)}function Gp(i){switch(i){case 5126:return Sp;case 35664:return bp;case 35665:return Tp;case 35666:return Ap;case 35674:return Ep;case 35675:return wp;case 35676:return Rp;case 5124:case 35670:return Cp;case 35667:case 35671:return Ip;case 35668:case 35672:return Pp;case 35669:case 35673:return Lp;case 5125:return Dp;case 36294:return Np;case 36295:return Up;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}function Vp(i,t){i.uniform1fv(this.addr,t)}function Hp(i,t){let e=qi(t,this.size,2);i.uniform2fv(this.addr,e)}function Wp(i,t){let e=qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Xp(i,t){let e=qi(t,this.size,4);i.uniform4fv(this.addr,e)}function qp(i,t){let e=qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yp(i,t){let e=qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zp(i,t){let e=qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jp(i,t){i.uniform1iv(this.addr,t)}function $p(i,t){i.uniform2iv(this.addr,t)}function Kp(i,t){i.uniform3iv(this.addr,t)}function Qp(i,t){i.uniform4iv(this.addr,t)}function jp(i,t){i.uniform1uiv(this.addr,t)}function tm(i,t){i.uniform2uiv(this.addr,t)}function em(i,t){i.uniform3uiv(this.addr,t)}function nm(i,t){i.uniform4uiv(this.addr,t)}function im(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Na(uh):a=hh;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function sm(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ph,r[a])}function rm(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Na(dh):a=mh;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function am(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fh,r[a])}function om(i){switch(i){case 5126:return Vp;case 35664:return Hp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return Jp;case 35667:case 35671:return $p;case 35668:case 35672:return Kp;case 35669:case 35673:return Qp;case 5125:return jp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}var rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gp(e.type)}},al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=om(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function Zc(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){let n=i.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),a=nl.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Zc(e,c===void 0?new rl(l,i,t):new al(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new ol(l),Zc(e,m)),e=m}}}var Hi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);lm(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Jc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cm=37297,hm=0;function um(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var $c=new Lt;function dm(i){Xt._getMatrix($c,Xt.workingColorSpace,i);let t=`mat3( ${$c.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case ts:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+um(i.getShaderSource(t),l)}else return r}function fm(i,t){let e=dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pm={[Ao]:"Linear",[Eo]:"Reinhard",[wo]:"Cineon",[ws]:"ACESFilmic",[Co]:"AgX",[Io]:"Neutral",[Ro]:"Custom"};function mm(i,t){let e=pm[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ca=new k;function gm(){Xt.getLuminanceCoefficients(Ca);let i=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function xm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Os(i){return i!==""}function Qc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(ym,Mm)}function Mm(i,t){let e=Bt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ll(e)}var Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(i){return i.replace(Sm,bm)}function bm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Tm={[ai]:"SHADOWMAP_TYPE_PCF",[ki]:"SHADOWMAP_TYPE_VSM"};function Am(i){return Tm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Em={[Xn]:"ENVMAP_MODE_REFRACTION"};function wm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Em[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rm={[To]:"ENVMAP_BLENDING_MULTIPLY",[xc]:"ENVMAP_BLENDING_MIX",[vc]:"ENVMAP_BLENDING_ADD"};function Cm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rm[i.combine]||"ENVMAP_BLENDING_NONE"}function Im(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Am(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wm(e),m=Cm(e),d=_m(e),g=xm(r),_=s.createProgram(),b,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(b=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==xn?mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,fm("linearToOutputTexel",e.outputColorSpace),gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),a=ll(a),a=Qc(a,e),a=jc(a,e),l=ll(l),l=Qc(l,e),l=jc(l,e),a=th(a),l=th(l),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",e.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=f+b+a,C=f+p+l,A=Jc(s,s.VERTEX_SHADER,T),E=Jc(s,s.FRAGMENT_SHADER,C);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(A)||"",P=s.getShaderInfoLog(E)||"",B=N.trim(),H=O.trim(),J=P.trim(),V=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let W=Kc(s,A,"vertex"),Q=Kc(s,E,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+Q)}else B!==""?It("WebGLProgram: Program Info Log:",B):(H===""||J==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:b},fragmentShader:{log:J,prefix:p}})}s.deleteShader(A),s.deleteShader(E),u=new Hi(s,_),y=vm(s,_)}let u;this.getUniforms=function(){return u===void 0&&M(this),u};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,cm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var Pm=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hl(t),e.set(t,n)),n}},hl=class{constructor(t){this.id=Pm++,this.code=t,this.usedTimes=0}};function Lm(i){return i===qn||i===Ns||i===Us}function Dm(i,t,e,n,s,r){let a=new ss,l=new cl,o=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return o.add(u),u===0?"uv":`uv${u}`}function _(u,y,D,R,N,O){let P=R.fog,B=N.geometry,H=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?R.environment:null,J=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,V=t.get(u.envMap||H,J),K=d[u.type],W=n.precision;u.precision!==null&&(W=n.getMaxPrecision(u.precision),W!==u.precision&&It("WebGLProgram.getParameters:",u.precision,"not supported, using",W,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;B.morphAttributes.position!==void 0&&(_t=1),B.morphAttributes.normal!==void 0&&(_t=2),B.morphAttributes.color!==void 0&&(_t=3);let Gt,Z,ft,vt;if(K){let ut=Mn[K];Gt=ut.vertexShader,Z=ut.fragmentShader}else{Gt=u.vertexShader,Z=u.fragmentShader;let ut=l.getVertexShaderStage(u),Ot=l.getFragmentShaderStage(u);l.update(u,ut,Ot),ft=ut.id,vt=Ot.id}let At=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ce=N.isBatchedMesh===!0,Et=!!u.map,Jt=!!u.matcap,ee=!!V,Ht=ee&&V.isPMREMTexture===!0,xe=!!u.aoMap,oe=!!u.lightMap,He=!!u.bumpMap&&u.wireframe===!1,ne=!!u.normalMap,je=!!u.displacementMap,ve=!!u.emissiveMap,Fe=!!u.metalnessMap,We=!!u.roughnessMap,Xe=u.anisotropy>0,L=u.clearcoat>0,qe=u.diffuseRoughness>0,ie=u.dispersion>0,se=u.retroreflectivity>0,rt=u.iridescence>0,fe=u.sheen>0,wt=u.transmission>0,Dt=Xe&&!!u.anisotropyMap,S=L&&!!u.clearcoatMap,x=L&&!!u.clearcoatNormalMap,U=L&&!!u.clearcoatRoughnessMap,j=qe&&!!u.diffuseRoughnessMap,$=rt&&!!u.iridescenceMap,it=rt&&!!u.iridescenceThicknessMap,at=fe&&!!u.sheenColorMap,q=fe&&!!u.sheenRoughnessMap,Y=!!u.specularMap,st=!!u.specularColorMap,xt=!!u.specularIntensityMap,w=wt&&!!u.transmissionMap,X=wt&&!!u.thicknessMap,tt=!!u.gradientMap,nt=!!u.alphaMap,ct=u.alphaTest>0,ht=!!u.alphaHash,Rt=!!u.extensions,et=xn;u.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=Ht?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,bt={shaderID:K,shaderType:u.type,shaderName:u.name,vertexShader:Gt,fragmentShader:Z,defines:u.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:W,batching:ce,batchingColor:ce&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Et,matcap:Jt,envMap:ee,envMapMode:ee&&V.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Ut.length-1:null,envMapSize:Ht?Ut[0].width:null,aoMap:xe,lightMap:oe,bumpMap:He,normalMap:ne,displacementMap:je,emissiveMap:ve,normalMapObjectSpace:ne&&u.normalMapType===Sc,normalMapTangentSpace:ne&&u.normalMapType===Aa,packedNormalMap:ne&&u.normalMapType===Aa&&Lm(u.normalMap.format),metalnessMap:Fe,roughnessMap:We,anisotropy:Xe,anisotropyMap:Dt,clearcoat:L,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:qe,diffuseRoughnessMap:j,dispersion:ie,retroreflection:se,iridescence:rt,iridescenceMap:$,iridescenceThicknessMap:it,sheen:fe,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:wt,transmissionMap:w,thicknessMap:X,gradientMap:tt,opaque:u.transparent===!1&&u.blending===Gi&&u.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:u.combine,mapUv:Et&&g(u.map.channel),aoMapUv:xe&&g(u.aoMap.channel),lightMapUv:oe&&g(u.lightMap.channel),bumpMapUv:He&&g(u.bumpMap.channel),normalMapUv:ne&&g(u.normalMap.channel),displacementMapUv:je&&g(u.displacementMap.channel),emissiveMapUv:ve&&g(u.emissiveMap.channel),metalnessMapUv:Fe&&g(u.metalnessMap.channel),roughnessMapUv:We&&g(u.roughnessMap.channel),anisotropyMapUv:Dt&&g(u.anisotropyMap.channel),clearcoatMapUv:S&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(u.sheenRoughnessMap.channel),specularMapUv:Y&&g(u.specularMap.channel),specularColorMapUv:st&&g(u.specularColorMap.channel),specularIntensityMapUv:xt&&g(u.specularIntensityMap.channel),transmissionMapUv:w&&g(u.transmissionMap.channel),thicknessMapUv:X&&g(u.thicknessMap.channel),alphaMapUv:nt&&g(u.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||Xe),vertexNormals:!!B.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Et||nt),fog:!!P,useFog:u.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||B.attributes.normal===void 0&&ne===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Et&&u.map.isVideoTexture===!0&&Xt.getTransfer(u.map.colorSpace)===Zt,decodeVideoTextureEmissive:ve&&u.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(u.emissiveMap.colorSpace)===Zt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Ke,flipSided:u.side===Se,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Rt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&u.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return bt.vertexUv1s=o.has(1),bt.vertexUv2s=o.has(2),bt.vertexUv3s=o.has(3),o.clear(),bt}function b(u){let y=[];if(u.shaderID?y.push(u.shaderID):(y.push(u.customVertexShaderID),y.push(u.customFragmentShaderID)),u.defines!==void 0)for(let D in u.defines)y.push(D),y.push(u.defines[D]);return u.isRawShaderMaterial===!1&&(p(y,u),f(y,u)),y.push(u.customProgramCacheKey),y.join()}function p(u,y){u.push(y.precision),u.push(y.outputColorSpace),u.push(y.envMapMode),u.push(y.envMapPMREM),u.push(y.envMapMaxLod),u.push(y.envMapSize),u.push(y.mapUv),u.push(y.alphaMapUv),u.push(y.lightMapUv),u.push(y.aoMapUv),u.push(y.bumpMapUv),u.push(y.normalMapUv),u.push(y.displacementMapUv),u.push(y.emissiveMapUv),u.push(y.metalnessMapUv),u.push(y.roughnessMapUv),u.push(y.anisotropyMapUv),u.push(y.clearcoatMapUv),u.push(y.clearcoatNormalMapUv),u.push(y.clearcoatRoughnessMapUv),u.push(y.diffuseRoughnessMapUv),u.push(y.iridescenceMapUv),u.push(y.iridescenceThicknessMapUv),u.push(y.sheenColorMapUv),u.push(y.sheenRoughnessMapUv),u.push(y.specularMapUv),u.push(y.specularColorMapUv),u.push(y.specularIntensityMapUv),u.push(y.transmissionMapUv),u.push(y.thicknessMapUv),u.push(y.combine),u.push(y.fogExp2),u.push(y.sizeAttenuation),u.push(y.morphTargetsCount),u.push(y.numSunLights),u.push(y.numDirLights),u.push(y.numPointLights),u.push(y.numSpotLights),u.push(y.numSpotLightMaps),u.push(y.numHemiLights),u.push(y.numRectAreaLights),u.push(y.numSunLightShadows),u.push(y.numDirLightShadows),u.push(y.numPointLightShadows),u.push(y.numSpotLightShadows),u.push(y.numSpotLightShadowsWithMaps),u.push(y.numLightProbeGrids),u.push(y.shadowMapType),u.push(y.toneMapping),u.push(y.numClippingPlanes),u.push(y.numClipIntersection),u.push(y.depthPacking)}function f(u,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function T(u){let y=d[u.type],D;if(y){let R=Mn[y];D=Fc.clone(R.uniforms)}else D=u.uniforms;return D}function C(u,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new Im(i,y,u,s),c.push(D),h.set(y,D)),D}function A(u){if(--u.usedTimes===0){let y=c.indexOf(u);c[y]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function E(u){l.remove(u)}function M(){l.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:T,acquireProgram:C,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:M}}function Nm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ih(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function l(d,g,_,b,p,f){let T=i[t];return T===void 0?(T={id:d.id,object:d,geometry:g,material:_,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:f},i[t]=T):(T.id=d.id,T.object=d,T.geometry=g,T.material=_,T.materialVariant=a(d),T.groupOrder=b,T.renderOrder=d.renderOrder,T.z=p,T.group=f),t++,T}function o(d,g,_,b,p,f,T){T.reversedDepth===!0&&(p=-p);let C=l(d,g,_,b,p,f);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(d,g,_,b,p,f){let T=l(d,g,_,b,p,f);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function h(d,g){e.length>1&&e.sort(d||Um),n.length>1&&n.sort(g||nh),s.length>1&&s.sort(g||nh)}function m(){for(let d=t,g=i.length;d<g;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:m,sort:h}}function Fm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ih,i.set(n,[a])):s>=r.length?(a=new ih,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new zt};break;case"SpotLight":e={position:new k,direction:new k,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Bm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zm=0;function km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gm(i){let t=new Om,e=Bm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new re,a=new re;function l(c){let h=0,m=0,d=0,g=0,_=0,b=0,p=0,f=0,T=0,C=0,A=0,E=0,M=0,u=0,y=0,D=0;c.sort(km);for(let N=0,O=c.length;N<O;N++){let P=c[N],B=P.color,H=P.intensity,J=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===qn?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*H,m+=B.g*H,d+=B.b*H;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=V;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[b+_t]=W.getMatrix(_t),n.sunShadowCascade[b+_t]=W._cascadeData[_t];b+=gt,_++}n.sun[g]=K,g++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=K,p++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[T]=K;let W=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,W.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[T]=W.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[T]=Q,n.spotShadowMap[T]=V,u++}T++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[C]=K,C++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=P.shadow.matrix,M++}n.point[f]=K,f++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(H),K.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[A]=K,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==T||R.rectAreaLength!==C||R.hemiLength!==A||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==u||R.numSpotMaps!==y)&&(n.sun.length=g,n.directional.length=p,n.spot.length=T,n.rectArea.length=C,n.point.length=f,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,R.sunLength=g,R.directionalLength=p,R.pointLength=f,R.spotLength=T,R.rectAreaLength=C,R.hemiLength=A,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=u,R.numSpotMaps=y,n.version=zm++)}function o(c,h){let m=0,d=0,g=0,_=0,b=0,p=0,f=h.matrixWorldInverse;for(let T=0,C=c.length;T<C;T++){let A=c[T];if(A.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(f),m++}else if(A.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(A.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),_++}else if(A.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(A.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(f),g++}else if(A.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(f),p++}}}return{setup:l,setupView:o,state:n}}function sh(i){let t=new Gm(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function l(m){n.push(m)}function o(){t.setup(e),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Vm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new sh(i),t.set(s,[l])):r>=a.length?(l=new sh(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xm=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],qm=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],rh=new re,Fs=new k,il=new k;function Ym(i,t,e){let n=new kn,s=new Ft,r=new Ft,a=new $t,l=new Oi,o=new Cr,c={},h=e.maxTextureSize,m={[Wn]:Se,[Se]:Wn,[Ke]:Ke},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Hm,fragmentShader:Wm}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new ze;_.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Je(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ai;let f=this.type;this.render=function(M,u,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===jl&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ai);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(oi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=f!==this.type;P&&u.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=M.length;B<H;B++){let J=M[B],V=J.shadow;if(V===void 0){It("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ki){if(J.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new De(s.x,s.y,{format:qn,type:Ge,minFilter:Me,magFilter:Me,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Cn(s.x,s.y,Qe),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=mn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae}else J.isPointLight?(V.map=new Bs(s.x),V.map.depthTexture=new fs(s.x,cn)):(V.map=new De(s.x,s.y),V.map.depthTexture=new Cn(s.x,s.y,cn)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=mn,this.type===ai?(V.map.depthTexture.compareFunction=W?Vo:Go,V.map.depthTexture.minFilter=Me,V.map.depthTexture.magFilter=Me):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,y);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let _t=0;_t<Q;_t++){let Gt=V.getCamera(_t);if(J.isPointLight){let Z=V.camera,ft=V.matrix,vt=J.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Fs.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Fs),il.copy(Z.position),il.add(Xm[_t]),Z.up.copy(qm[_t]),Z.lookAt(il),Z.updateMatrixWorld(),ft.makeTranslation(-Fs.x,-Fs.y,-Fs.z),rh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(rh,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}n=V.getFrustum(_t),A(u,y,Gt,J,gt,this.type)}V.isPointLightShadow!==!0&&this.type===ki&&T(V,y),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(D,R,N)};function T(M,u){let y=t.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new De(s.x,s.y,{format:qn,type:Ge}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(u,null,y,d,b,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(u,null,y,g,b,null)}function C(M,u,y,D){let R=null,N=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?o:l,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let O=R.uuid,P=u.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[P];H===void 0&&(H=R.clone(),B[P]=H,u.addEventListener("dispose",E)),R=H}if(R.visible=u.visible,R.wireframe=u.wireframe,D===ki?R.side=u.shadowSide!==null?u.shadowSide:u.side:R.side=u.shadowSide!==null?u.shadowSide:m[u.side],R.alphaMap=u.alphaMap,R.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,R.map=u.map,R.clipShadows=u.clipShadows,R.clippingPlanes=u.clippingPlanes,R.clipIntersection=u.clipIntersection,R.displacementMap=u.displacementMap,R.displacementScale=u.displacementScale,R.displacementBias=u.displacementBias,R.wireframeLinewidth=u.wireframeLinewidth,R.linewidth=u.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=y}return R}function A(M,u,y,D,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===ki)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let B=t.update(M),H=M.material;if(Array.isArray(H)){let J=B.groups;for(let V=0,K=J.length;V<K;V++){let W=J[V],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=C(M,Q,D,N);M.onBeforeShadow(i,M,u,y,B,gt,W),i.renderBufferDirect(y,null,B,gt,M,W),M.onAfterShadow(i,M,u,y,B,gt,W)}}}else if(H.visible){let J=C(M,H,D,N);M.onBeforeShadow(i,M,u,y,B,J,null),i.renderBufferDirect(y,null,B,J,M,null),M.onAfterShadow(i,M,u,y,B,J,null)}}let P=M.children;for(let B=0,H=P.length;B<H;B++)A(P[B],u,y,D,R,N)}function E(M){M.target.removeEventListener("dispose",E);for(let y in c){let D=c[y],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Zm(i,t){function e(){let w=!1,X=new $t,tt=null,nt=new $t(0,0,0,0);return{setMask:function(ct){tt!==ct&&!w&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){w=ct},setClear:function(ct,ht,Rt,et,Ut){Ut===!0&&(ct*=et,ht*=et,Rt*=et),X.set(ct,ht,Rt,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Rt,et),nt.copy(X))},reset:function(){w=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let w=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!w&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=Lc[ht]),nt!==ht){switch(ht){case pr:i.depthFunc(i.NEVER);break;case mr:i.depthFunc(i.ALWAYS);break;case gr:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case _r:i.depthFunc(i.EQUAL);break;case xr:i.depthFunc(i.GEQUAL);break;case vr:i.depthFunc(i.GREATER);break;case yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){w=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){w=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null;return{setTest:function(bt){w||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!w&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Ot){(tt!==bt||nt!==ut||ct!==Ot)&&(i.stencilFunc(bt,ut,Ot),tt=bt,nt=ut,ct=Ot)},setOp:function(bt,ut,Ot){(ht!==bt||Rt!==ut||et!==Ot)&&(i.stencilOp(bt,ut,Ot),ht=bt,Rt=ut,et=Ot)},setLocked:function(bt){w=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},m={},d={},g=new WeakMap,_=[],b=null,p=!1,f=null,T=null,C=null,A=null,E=null,M=null,u=null,y=new zt(0,0,0),D=0,R=!1,N=null,O=null,P=null,B=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Z=new $t().fromArray(_t),ft=new $t().fromArray(Gt);function vt(w,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(w,ht),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Ei),ne(!1),je(xo),pt(i.CULL_FACE),oe(oi);function pt(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Nt(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function ce(w,X){return w===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===X&&d[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),d[i.DRAW_FRAMEBUFFER]=X,d[i.READ_FRAMEBUFFER]=X,!0):d[w]===X?!1:(i.bindFramebuffer(w,X),d[w]=X,!0)}function Et(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),d[w]||null}function Jt(w,X){let tt=_,nt=!1;if(w){tt=g.get(X),tt===void 0&&(tt=[],g.set(X,tt));let ct=w.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=ct.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ee(w){return b!==w?(i.useProgram(w),b=w,!0):!1}let Ht={[li]:i.FUNC_ADD,[ec]:i.FUNC_SUBTRACT,[nc]:i.FUNC_REVERSE_SUBTRACT};Ht[ic]=i.MIN,Ht[sc]=i.MAX;let xe={[rc]:i.ZERO,[ac]:i.ONE,[oc]:i.SRC_COLOR,[So]:i.SRC_ALPHA,[fc]:i.SRC_ALPHA_SATURATE,[uc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[lc]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[hc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[mc]:i.ONE_MINUS_CONSTANT_COLOR,[gc]:i.CONSTANT_ALPHA,[_c]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(w,X,tt,nt,ct,ht,Rt,et,Ut,bt){if(w===oi){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),w!==tc){if(w!==f||bt!==R){if((T!==li||E!==li)&&(i.blendEquation(i.FUNC_ADD),T=li,E=li),bt)switch(w){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.ONE,i.ONE);break;case yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",w);break}else switch(w){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mo:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",w);break}C=null,A=null,M=null,u=null,y.set(0,0,0),D=0,f=w,R=bt}return}ct=ct||X,ht=ht||tt,Rt=Rt||nt,(X!==T||ct!==E)&&(i.blendEquationSeparate(Ht[X],Ht[ct]),T=X,E=ct),(tt!==C||nt!==A||ht!==M||Rt!==u)&&(i.blendFuncSeparate(xe[tt],xe[nt],xe[ht],xe[Rt]),C=tt,A=nt,M=ht,u=Rt),(et.equals(y)===!1||Ut!==D)&&(i.blendColor(et.r,et.g,et.b,Ut),y.copy(et),D=Ut),f=w,R=!1}function He(w,X){w.side===Ke?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=w.side===Se;X&&(tt=!tt),ne(tt),w.blending===Gi&&w.transparent===!1?oe(oi):oe(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let nt=w.stencilWrite;l.setTest(nt),nt&&(l.setMask(w.stencilWriteMask),l.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),l.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Fe(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(w){N!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),N=w)}function je(w){w!==Kl?(pt(i.CULL_FACE),w!==O&&(w===xo?i.cullFace(i.BACK):w===Ql?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),O=w}function ve(w){w!==P&&(V&&i.lineWidth(w),P=w)}function Fe(w,X,tt){w?(pt(i.POLYGON_OFFSET_FILL),(B!==X||H!==tt)&&(B=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Nt(i.POLYGON_OFFSET_FILL)}function We(w){w?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Xe(w){w===void 0&&(w=i.TEXTURE0+J-1),Q!==w&&(i.activeTexture(w),Q=w)}function L(w,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+J-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==w||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(w,X||At[w]),nt.type=w,nt.texture=X)}function qe(){let w=gt[Q];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function rt(){try{i.texSubImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function fe(){try{i.texSubImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function S(){try{i.texStorage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function U(){try{i.texImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function j(){try{i.texImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function $(w){return m[w]!==void 0?m[w]:i.getParameter(w)}function it(w,X){m[w]!==X&&(i.pixelStorei(w,X),m[w]=X)}function at(w){Z.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Z.copy(w))}function q(w){ft.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),ft.copy(w))}function Y(w,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(w);nt===void 0&&(nt=i.getUniformBlockIndex(X,w.name),i.uniformBlockBinding(X,nt,nt),tt.set(w,nt))}function st(w,X,tt){let ct=c.get(X).get(w);o[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),o[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},Q=null,gt={},d={},o={},g=new WeakMap,_=[],b=null,p=!1,f=null,T=null,C=null,A=null,E=null,M=null,u=null,y=new zt(0,0,0),D=0,R=!1,N=null,O=null,P=null,B=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:pt,disable:Nt,bindFramebuffer:ce,getBoundFramebuffer:Et,drawBuffers:Jt,useProgram:ee,setBlending:oe,setMaterial:He,setFlipSided:ne,setCullFace:je,setLineWidth:ve,setPolygonOffset:Fe,setScissorTest:We,activeTexture:Xe,bindTexture:L,unbindTexture:qe,compressedTexImage2D:ie,compressedTexImage3D:se,texImage2D:U,texImage3D:j,pixelStorei:it,getParameter:$,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:S,texStorage3D:x,texSubImage2D:rt,texSubImage3D:fe,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:xt}}function Jm(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,m=new Set,d,g=new WeakMap,_=new Set,b=new FinalizationRegistry(S=>_.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,x){return p?new OffscreenCanvas(S,x):es("canvas")}function T(S,x,U){let j=1,$=Dt(S);if(($.width>U||$.height>U)&&(j=U/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let it=Math.floor(j*$.width),at=Math.floor(j*$.height);d===void 0&&(d=f(it,at));let q=x?f(it,at):d;return q.width=it,q.height=at,q.getContext("2d").drawImage(S,0,0,it,at),It("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+it+"x"+at+")."),q}else return"data"in S&&It("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),S;return S}function C(S){return S.type===Qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function A(S){i.generateMipmap(S)}function E(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(S,x,U,j,$,it=!1){if(S!==null){if(i[S]!==void 0)return i[S];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8),U===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),U===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),x===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8),U===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),U===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),U===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?ts:Xt.getTransfer($);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=Y===Zt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),U===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function u(S,x){let U;return S?x===null||x===cn||x===ci?U=i.DEPTH24_STENCIL8:x===Qe?U=i.DEPTH32F_STENCIL8:x===Vi&&(U=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===cn||x===ci?U=i.DEPTH_COMPONENT24:x===Qe?U=i.DEPTH_COMPONENT32F:x===Vi&&(U=i.DEPTH_COMPONENT16),U}function y(S,x){return C(S)===!0||S.isFramebufferTexture&&S.minFilter!==ae&&S.minFilter!==Me?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function D(S){let x=new WeakRef(S);n.get(S).__ref=x,_.add(x),b.register(S,x,x)}function R(S){let x=n.get(S).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function N(S){P(S.target)}function O(S){B(S.target)}function P(S){S.removeEventListener("dispose",N),R(S),J(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&m.delete(S)}function B(S){S.removeEventListener("dispose",O),R(S),K(S)}function H(){for(let S of _){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):P(x))}_.clear(),m.clear()}function J(S){let x=n.get(S);if(x.__webglInit===void 0)return;let U=S.source,j=g.get(U);if(j){let $=j[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(S),Object.keys(j).length===0&&g.delete(U)}n.remove(S)}function V(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let U=S.source,j=g.get(U);delete j[x.__cacheKey],a.memory.textures--}function K(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=S.depthTexture;if(U&&U.renderTarget===S&&P(U),S.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let it=0;it<x.__webglFramebuffer[$].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[$][it]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=S.textures;for(let $=0,it=j.length;$<it;$++){let at=n.get(j[$]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[$])}n.remove(S)}let W=0;function Q(){W=0}function gt(){return W}function _t(S){W=S}function Gt(){let S=W;return S>=s.maxTextures&&It("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,S}function Z(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function ft(S,x){let U=n.get(S);if(S.isVideoTexture&&fe(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){let j=S.image;if(j===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(U,S,x);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function vt(S,x){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){oe(U,S,x);return}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function At(S,x){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){oe(U,S,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function pt(S,x){let U=n.get(S);if(S.version>0&&U.__version!==S.version){He(U,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let Nt={[wi]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},ce={[ae]:i.NEAREST,[Vr]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[yc]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},Et={[Tc]:i.NEVER,[Ho]:i.ALWAYS,[Ac]:i.LESS,[Go]:i.LEQUAL,[Ec]:i.EQUAL,[Vo]:i.GEQUAL,[wc]:i.GREATER,[Rc]:i.NOTEQUAL};function Jt(S,x){let U=x.magFilter,j=x.minFilter;if(x.type===Qe&&x.format!==mn&&x.format!==vn&&t.has("OES_texture_float_linear")===!1&&((U!==ae||j!==ae&&j!==Vr)&&pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=ae,j=j!==ae&&j!==Me&&x.mipmaps.length>0?Vr:ae),i.texParameteri(S,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ce[U]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ce[j]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ae||x.minFilter!==Lo&&x.minFilter!==Pn||x.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(S,x){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",N),D(x));let j=x.source,$=g.get(j);$===void 0&&($={},g.set(j,$));let it=Z(x);if(it!==S.__cacheKey){$[it]===void 0&&($[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),$[it].usedTimes++;let at=$[S.__cacheKey];at!==void 0&&($[S.__cacheKey].usedTimes--,at.usedTimes===0&&V(x)),S.__cacheKey=it,S.__webglTexture=$[it].texture}return U}function Ht(S,x,U){return Math.floor(Math.floor(S/U)/x)}function xe(S,x,U,j){let it=S.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,j,x.data);else{it.sort((xt,w)=>xt.start-w.start);let at=0;for(let xt=1;xt<it.length;xt++){let w=it[at],X=it[xt],tt=w.start+w.count,nt=Ht(X.start,x.width,4),ct=Ht(w.start,x.width,4);X.start<=tt+1&&nt===ct&&Ht(X.start+X.count-1,x.width,4)===nt?w.count=Math.max(w.count,X.start+X.count-w.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,w=it.length;xt<w;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Rt,et,U,j,x.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(S,x,U){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let $=ee(S,x),it=x.source;e.bindTexture(j,S.__webglTexture,i.TEXTURE0+U);let at=n.get(it);if(it.version!==at.__version||$===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Xt.getPrimaries(Xt.workingColorSpace),Ut=x.colorSpace===Ln?null:Xt.getPrimaries(x.colorSpace),bt=x.colorSpace===Ln||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=T(x.image,!1,s.maxTextureSize);Y=wt(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),w=M(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Jt(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||$===!0,ht=it.dataReady,Rt=y(x,Y);if(x.isDepthTexture)w=u(x.format===vn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,w,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,Y.width,Y.height),ht&&xe(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,w,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],x.format!==Ve)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=$o(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Ot=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Y.depth,0,X.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],x.format!==Ve?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,X.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,w,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=$o(Y.width,Y.height,x.format,x.type);for(let Ut of x.layerUpdates){let bt=Y.data.subarray(Ut*et/Y.data.BYTES_PER_ELEMENT,(Ut+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Rt,w,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,w,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,w,Y.width,Y.height);else{let et=Y.width,Ut=Y.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,w,et,Ut,0,st,xt,null),et>>=1,Ut>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),m.add(x),et.onpaint=Ot=>{let he=Ot.changedElements;for(let tn of m)he.includes(tn.image)&&(tn.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Y)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;et.requestPaint();return}let bt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(bt===0||ut===0)return;(ct||S.__width!==bt||S.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=bt,S.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,w,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,w,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Y);e.texStorage2D(i.TEXTURE_2D,Rt,w,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,w,st,xt,Y);C(x)&&x.mipmapsAutoUpdate===!0&&A(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function He(S,x,U){if(x.image.length!==6)return;let j=ee(S,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+U);let it=n.get($);if($.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+U);let at=Xt.getPrimaries(Xt.workingColorSpace),q=x.colorSpace===Ln?null:Xt.getPrimaries(x.colorSpace),Y=x.colorSpace===Ln||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,w=[];for(let ut=0;ut<6;ut++)!st&&!xt?w[ut]=T(x.image[ut],!0,s.maxCubemapSize):w[ut]=xt?x.image[ut].image:x.image[ut],w[ut]=wt(x,w[ut]);let X=w[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=M(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Rt=it.__version===void 0||j===!0,et=$.dataReady,Ut=y(x,X);Jt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=u(x.format===vn,x.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=w[ut].mipmaps;for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];x.format!==Ve?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,he.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(bt=x.mipmaps,ht&&Rt){bt.length>0&&Ut++;let ut=Dt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,w[ut].width,w[ut].height,tt,nt,w[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,w[ut].width,w[ut].height,0,tt,nt,w[ut].data);for(let Ot=0;Ot<bt.length;Ot++){let tn=bt[Ot].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,tn.width,tn.height,tt,nt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,tn.width,tn.height,0,tt,nt,tn.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,w[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,w[ut]);for(let Ot=0;Ot<bt.length;Ot++){let he=bt[Ot];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,tt,nt,he.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,tt,nt,he.image[ut])}}}C(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),it.__version=$.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ne(S,x,U,j,$,it){let at=r.convert(U.format,U.colorSpace),q=r.convert(U.type),Y=M(U.internalFormat,at,q,U.normalized,U.colorSpace),st=n.get(x),xt=n.get(U);if(xt.__renderTarget=x,!st.__hasExternalTextures){let w=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,it,Y,w,X,x.depth,0,at,q,null):e.texImage2D($,it,Y,w,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,xt.__webglTexture,0,se(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,$,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(S,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let j=x.depthTexture,$=j&&j.isDepthTexture?j.type:null,it=u(x.stencilBuffer,$),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),it,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,S)}else{let j=x.textures;for(let $=0;$<j.length;$++){let it=j[$],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=M(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),Y,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(S,x,U){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=$.__webglTexture,q=se(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,st=x.depthTexture.format===vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===mn)rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===vn)rt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(S){let x=n.get(S),U=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let j=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=j}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let j=0;j<6;j++)ve(x.__webglFramebuffer[j],S,j);else S.texture.mipmaps.length>0?ve(x.__webglFramebuffer[0],S,0):ve(x.__webglFramebuffer,S,0);else if(U){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),je(x.__webglDepthbuffer[j],S,!1);else{let $=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),je(x.__webglDepthbuffer,S,!1);else{let $=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(S,x,U){let j=n.get(S);x!==void 0&&ne(j.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Fe(S)}function Xe(S){let x=S.texture,U=n.get(S),j=n.get(x);S.addEventListener("dispose",O),D(S);let $=S.textures,it=S.isWebGLCubeRenderTarget===!0,at=$.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)U.__webglFramebuffer[q][Y]=i.createFramebuffer()}else U.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)U.__webglFramebuffer[q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=$.length;q<Y;q++){let st=n.get($[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&rt(S)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let Y=$[q];U.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),w=M(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,S.isXRRenderTarget===!0),X=se(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,w,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,U.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),je(U.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ne(U.__webglFramebuffer[q][Y],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else ne(U.__webglFramebuffer[q],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);C(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=$.length;q<Y;q++){let st=$[q],xt=n.get(st),w=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(w=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,xt.__webglTexture),Jt(w,st),ne(U.__webglFramebuffer,S,st,i.COLOR_ATTACHMENT0+q,w,0),C(st)&&A(w)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(q=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Jt(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ne(U.__webglFramebuffer[Y],S,x,i.COLOR_ATTACHMENT0,q,Y);else ne(U.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,q,0);C(x)?A(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Fe(S)}function L(S){let x=S.textures;for(let U=0,j=x.length;U<j;U++){let $=x[U];if(C($)&&$.mipmapsAutoUpdate===!0){let it=E(S),at=n.get($).__webglTexture;e.bindTexture(it,at),A(it),e.unbindTexture()}}}let qe=[];function ie(S){if(S.samples>0){if(rt(S)===!1){let x=S.textures,U=S.width,j=S.height,$=i.COLOR_BUFFER_BIT,it=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(S),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(S.resolveDepthBuffer&&(S.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,U,j,0,0,U,j,$,i.NEAREST),o===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+st),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&qe.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&o){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function se(S){return Math.min(s.maxSamples,S.samples)}function rt(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function wt(S,x){let U=S.colorSpace,j=S.format,$=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==ji&&U!==Ln&&(Xt.getTransfer(U)===Zt?(j!==Ve||$!==Ue)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",U)),x}function Dt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=We,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=rt,this.dispose=H}function $m(i,t){function e(n,s=Ln){let r,a=Xt.getTransfer(s);if(n===Ue)return i.UNSIGNED_BYTE;if(n===Wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Do)return i.BYTE;if(n===No)return i.SHORT;if(n===Vi)return i.UNSIGNED_SHORT;if(n===Hr)return i.INT;if(n===cn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===Ge)return i.HALF_FLOAT;if(n===Oo)return i.ALPHA;if(n===Bo)return i.RGB;if(n===Ve)return i.RGBA;if(n===mn)return i.DEPTH_COMPONENT;if(n===vn)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===qr)return i.RED_INTEGER;if(n===qn)return i.RG;if(n===Yr)return i.RG_INTEGER;if(n===Zr)return i.RGBA_INTEGER;if(n===Is||n===Ps||n===Ls||n===Ds)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jr||n===$r||n===Kr||n===Qr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jr||n===ta||n===ea||n===na||n===ia||n===Ns||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jr||n===ta)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===na)return r.COMPRESSED_R11_EAC;if(n===ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ns)return r.COMPRESSED_RG11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===ya||n===Ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===ba||n===Us||n===Ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Us)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ps(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Km,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,m=null,d=null,g=null,_=null,b=typeof XRWebGLBinding<"u",p=new ul,f={},T=e.getContextAttributes(),C=null,A=null,E=[],M=[],u=new Ft,y=null,D=null,R=new ye;R.viewport=new $t;let N=new ye;N.viewport=new $t;let O=[R,N],P=new kr,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Pi,E[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Pi,E[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=E[Z];return ft===void 0&&(ft=new Pi,E[Z]=ft),ft.getHandSpace()};function J(Z){let ft=M.indexOf(Z.inputSource);if(ft===-1)return;let vt=E[ft];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let ft=M[Z];ft!==null&&(M[Z]=null,E[Z].disconnect(ft))}B=null,H=null,p.reset();for(let Z in f)delete f[Z];if(t.setRenderTarget(C),g=null,d=null,m=null,s=null,A=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(u.width,u.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(u),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;T.depth&&(pt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=T.stencil?vn:mn,At=T.stencil?ci:cn);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new De(d.textureWidth,d.textureHeight,{format:Ve,type:Ue,depthTexture:new Cn(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new De(g.framebufferWidth,g.framebufferHeight,{format:Ve,type:Ue,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let ft=0;ft<Z.removed.length;ft++){let vt=Z.removed[ft],At=M.indexOf(vt);At>=0&&(M[At]=null,E[At].disconnect(vt))}for(let ft=0;ft<Z.added.length;ft++){let vt=Z.added[ft],At=M.indexOf(vt);if(At===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=M.length){M.push(vt),At=Nt;break}else if(M[Nt]===null){M[Nt]=vt,At=Nt;break}if(At===-1)break}let pt=E[At];pt&&pt.connect(vt)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,vt=Z.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),P.near=N.near=R.near=ft,P.far=N.far=R.far=vt,(B!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,H=P.far),P.layers.mask=Z.layers.mask|6,R.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let At=Z.parent,pt=P.cameras;W(P,At);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],At);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,P,At)};function Q(Z,ft,vt){vt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=is*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&g===null))return o},this.setFoveation=function(Z){o=Z,d!==null&&(d.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Z){return f[Z]};let gt=null;function _t(Z,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let At=!1;vt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et],ee=null;if(g!==null)ee=g.getViewport(Jt);else{let xe=m.getViewSubImage(d,Jt);ee=xe.viewport,Et===0&&(t.setRenderTargetTextures(A,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(A))}let Ht=O[Et];Ht===void 0&&(Ht=new ye,Ht.layers.enable(Et),Ht.viewport=new $t,O[Et]=Ht),Ht.matrix.fromArray(Jt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Jt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ee.x,ee.y,ee.width,ee.height),Et===0&&(P.matrix.copy(Ht.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(Ht)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){m=n.getBinding();let Et=m.getDepthInformation(vt[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,s.renderState)}if(pt&&pt.includes("camera-access")&&b){t.state.unbindTexture(),m=n.getBinding();for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et].camera;if(Jt){let ee=f[Jt];ee||(ee=new ps,f[Jt]=ee);let Ht=m.getCameraImage(Jt);ee.sourceTexture=Ht}}}}for(let vt=0;vt<E.length;vt++){let At=M[vt],pt=E[vt];At!==null&&pt!==void 0&&pt.update(At,ft,c||a)}gt&&gt(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let Gt=new ah;Gt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},jm=new re,gh=new Lt;gh.set(-1,0,0,0,1,0,0,0,1);function tg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Yo(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,T,C,A){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),m(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&g(p,f,A)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),b(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&l(p,f)):f.isPointsMaterial?o(p,f,T,C):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Se&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Se&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let T=t.get(f),C=T.envMap,A=T.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gh),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function l(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function o(p,f,T,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*T,p.scale.value=C*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,T){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Se&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function b(p,f){let T=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eg(i,t,e,n){let s={},r={};function a(T,C){let A=C.program;n.uniformBlockBinding(T,A,s[T.id])}function l(T,C){let A=s[T.id];A===void 0&&(_(T),A=o(T),s[T.id]=A,T.addEventListener("dispose",p));let E=C.program;n.updateUBOMapping(T,E);let M=t.render.frame;r[T.id]!==M&&(c(T),r[T.id]=M)}function o(T){let C=i.createBuffer(),A=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(T){let C=s[T.id],A=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let M=0,u=A.length;M<u;M++){let y=A[M];if(Array.isArray(y))for(let D=0,R=y.length;D<R;D++)h(y[D],M,D,E);else h(y,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,C,A,E){if(d(T,C,A,E)===!0){let M=T.__offset,u=T.value;if(Array.isArray(u)){let y=0;for(let D=0;D<u.length;D++){let R=u[D],N=b(R,!0);m(R,T.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(u,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,T.__data)}}function m(T,C,A){typeof T=="number"||typeof T=="boolean"?C[A]=T:T.isMatrix3?(C[A]=T.elements[0],C[A+1]=T.elements[1],C[A+2]=T.elements[2],C[A+3]=0,C[A+4]=T.elements[3],C[A+5]=T.elements[4],C[A+6]=T.elements[5],C[A+7]=0,C[A+8]=T.elements[6],C[A+9]=T.elements[7],C[A+10]=T.elements[8],C[A+11]=0):ArrayBuffer.isView(T)?C.set(T.subarray(0,C.length-A),A):T.toArray(C,A)}function d(T,C,A,E){let M=T.value,u=C+"_"+A;if(Array.isArray(M)){E[u]===void 0&&(E[u]=[]);let y=E[u],D=!1;for(let R=0;R<M.length;R++)g(M[R],y,R)===!0&&(D=!0);return D}return g(M,E,u)}function g(T,C,A){if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:ArrayBuffer.isView(T)?C[A]=T.slice():C[A]=T.clone(),!0;{let E=C[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return C[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(E.equals(T)===!1)return E.copy(T),!0}}return!1}function _(T){let C=T.uniforms,A=0,E=16;for(let u=0,y=C.length;u<y;u++){let D=Array.isArray(C[u])?C[u]:[C[u]];for(let R=0,N=D.length;R<N;R++){let O=D[R],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(C[u])||Array.isArray(O.value),H=A;for(let V=0,K=P.length;V<K;V++){let W=P[V],Q=b(W,B),gt=A%E,_t=gt%Q.boundary,Gt=gt+_t;A+=_t,Gt!==0&&E-Gt<Q.storage&&(A+=E-Gt),V===0&&(H=A),A+=Q.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((A-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let M=A%E;return M>0&&(A+=E-M),T.__size=A,T.__cache={},this}function b(T,C){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):It("WebGLRenderer: Unsupported uniform value type.",T),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(T){let C=T.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:l,dispose:f}}var ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function ig(){return yn===null&&(yn=new Ui(ng,16,16,qn,Ge),yn.name="DFG_LUT",yn.minFilter=Me,yn.magFilter=Me,yn.wrapS=fn,yn.wrapT=fn,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var La=class{constructor(t={}){let{canvas:e=Cc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Ue}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=g,p=new Set([Zr,Yr,qr]),f=new Set([Ue,cn,Vi,ci,Wr,Xr]),T=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,u=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,P=null,B=null,H=null;this._outputColorSpace=Pe;let J=0,V=0,K=null,W=-1,Q=null,gt=new $t,_t=new $t,Gt=null,Z=new zt(0),ft=0,vt=e.width,At=e.height,pt=1,Nt=null,ce=null,Et=new $t(0,0,vt,At),Jt=new $t(0,0,vt,At),ee=!1,Ht=new kn,xe=new wr,oe=!1,He=!1,ne=new re,je=new k,ve=new $t,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Xe(){return K===null?pt:1}let L=n;function qe(v,I){return e.getContext(v,I)}let ie,se,rt,fe,wt,Dt,S,x,U,j,$,it,at,q,Y,st,xt,w,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){let I="webgl2";if(L=qe(I,v),L===null)throw qe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(v){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ct("WebGLRenderer: "+v.message),v}function Rt(){ie=new pp(L),ie.init(),nt=new $m(L,ie),se=new ip(L,ie,t,nt),rt=new Zm(L,ie),se.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),P=L.createFramebuffer(),B=L.createFramebuffer(),H=L.createFramebuffer(),fe=new _p(L),wt=new Nm,Dt=new Jm(L,ie,rt,wt,se,nt,fe),S=new fp(R),x=new mu(L),ct=new ep(L,x),U=new mp(L,x,fe,ct),j=new vp(L,U,x,ct,fe),w=new xp(L,se,Dt),Y=new sp(wt),$=new Dm(R,S,ie,se,ct,Y),it=new tg(R,wt),at=new Fm,q=new Vm(ie),xt=new tp(R,S,rt,j,_,o),st=new Ym(R,j,se),ht=new eg(L,fe,se,rt),X=new np(L,ie,fe),tt=new gp(L,ie,fe),fe.programs=$.programs,R.capabilities=se,R.extensions=ie,R.properties=wt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=fe}b!==Ue&&(D=new Mp(b,e.width,e.height,l,s,r));let et=new dl(R,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=ie.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ie.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,At,!1))},this.getSize=function(v){return v.set(vt,At)},this.setSize=function(v,I,G=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,At=I,e.width=Math.floor(v*pt),e.height=Math.floor(I*pt),G===!0&&(e.style.width=v+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(v,I,G){vt=v,At=I,pt=G,e.width=Math.floor(v*G),e.height=Math.floor(I*G),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(b===Ue){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(Et)},this.setViewport=function(v,I,G,F){v.isVector4?Et.set(v.x,v.y,v.z,v.w):Et.set(v,I,G,F),rt.viewport(gt.copy(Et).multiplyScalar(Xe()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,I,G,F){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,I,G,F),rt.scissor(_t.copy(Jt).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(v){rt.setScissorTest(ee=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,G=!0){let F=0;if(v){let z=!1;if(K!==null){let ot=K.texture.format;z=p.has(ot)}if(z){let ot=K.texture.type,yt=f.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Tt=lt.r,Pt=lt.g,Wt=lt.b;yt?(T[0]=Tt,T[1]=Pt,T[2]=Wt,T[3]=mt,L.clearBufferuiv(L.COLOR,0,T)):(C[0]=Tt,C[1]=Pt,C[2]=Wt,C[3]=mt,L.clearBufferiv(L.COLOR,0,C))}else F|=L.COLOR_BUFFER_BIT}I&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),D!==null&&D.dispose(),xt.dispose(),at.dispose(),q.dispose(),Dt.dispose(),wt.dispose(),S.dispose(),j.dispose(),U.dispose(),ct.dispose(),ht.dispose(),$.dispose(),et.dispose(),et.removeEventListener("sessionstart",pl),et.removeEventListener("sessionend",ml),Yn.stop()};function Ut(v){v.preventDefault(),ns("WebGLRenderer: Context Lost."),N=!0}function bt(){ns("WebGLRenderer: Context Restored."),N=!1;let v=fe.autoReset,I=st.enabled,G=st.autoUpdate,F=st.needsUpdate,z=st.type;Rt(),fe.autoReset=v,st.enabled=I,st.autoUpdate=G,st.needsUpdate=F,st.type=z}function ut(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ot(v){let I=v.target;I.removeEventListener("dispose",Ot),he(I)}function he(v){tn(v),wt.remove(v)}function tn(v){let I=wt.get(v).programs;I!==void 0&&(I.forEach(function(G){$.releaseProgram(G)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,G,F,z,ot){I===null&&(I=Fe);let yt=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=vh(v,I,G,F,z);rt.setMaterial(F,yt);let mt=G.index,Tt=1;if(F.wireframe===!0){if(mt=U.getWireframeAttribute(G),mt===void 0)return;Tt=2}let Pt=G.drawRange,Wt=G.attributes.position,St=Pt.start*Tt,kt=(Pt.start+Pt.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),kt=Math.min(kt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),kt=Math.min(kt,mt.count)):Wt!=null&&(St=Math.max(St,0),kt=Math.min(kt,Wt.count));let le=kt-St;if(le<0||le===1/0)return;ct.setup(z,F,lt,G,mt);let Qt,Kt=X;if(mt!==null&&(Qt=x.get(mt),Kt=tt,Kt.setIndex(Qt)),z.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*Xe()),Kt.setMode(L.LINES)):Kt.setMode(L.TRIANGLES);else if(z.isLine){let be=F.linewidth;be===void 0&&(be=1),rt.setLineWidth(be*Xe()),z.isLineSegments?Kt.setMode(L.LINES):z.isLineLoop?Kt.setMode(L.LINE_LOOP):Kt.setMode(L.LINE_STRIP)}else z.isPoints?Kt.setMode(L.POINTS):z.isSprite&&Kt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Kt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let be=z._multiDrawStarts,Mt=z._multiDrawCounts,Ce=z._multiDrawCount,Yt=mt?x.get(mt).bytesPerElement:1,Zn=wt.get(F).currentProgram.getUniforms();for(let Te=0;Te<Ce;Te++)Zn.setValue(L,"_gl_DrawID",Te),Kt.render(be[Te]/Yt,Mt[Te])}else if(z.isInstancedMesh)Kt.renderInstances(St,le,z.count);else if(G.isInstancedBufferGeometry){let be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,be);Kt.renderInstances(St,le,Mt)}else Kt.render(St,le)};function fl(v,I,G,F){O!==null&&v.isNodeMaterial&&O.setObject(F,v),oe===!0&&Y.setState(v,G,!1),v.transparent===!0&&v.side===Ke&&v.forceSinglePass===!1?(v.side=Se,v.needsUpdate=!0,Yi(v,I,F),v.side=Wn,v.needsUpdate=!0,Yi(v,I,F),v.side=Ke):Yi(v,I,F)}this.compile=function(v,I,G=null){G===null&&(G=v),O!==null&&O.renderStart(v,I,G),M=q.get(G),M.init(I),y.push(M),G.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),v!==G&&v.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),He=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,He),oe===!0&&Y.setGlobalState(this.clippingPlanes,I),O!==null&&st.render(M.state.shadowsArray,G,I);let F=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];fl(lt,G,I,z),F.add(lt)}else fl(ot,G,I,z),F.add(ot)}),M=y.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(v,I,G=null){let F=this.compile(v,I,G);return new Promise(z=>{function ot(){if(F.forEach(function(yt){let mt=wt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&F.delete(yt)}),F.size===0){z(v);return}setTimeout(ot,10)}ie.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ua=null;function _h(v){Ua&&Ua(v)}function pl(){Yn.stop()}function ml(){Yn.start()}let Yn=new ah;Yn.setAnimationLoop(_h),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(v){Ua=v,et.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},et.addEventListener("sessionstart",pl),et.addEventListener("sessionend",ml),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(v,I);let G=et.enabled===!0&&et.isPresenting===!0,F=D!==null&&(K===null||G)&&D.begin(R,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,K),M=q.get(v,y.length),M.init(I),M.state.textureUnits=Dt.getTextureUnits(),y.push(M),ne.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?xe.setFromArrayCamera(I):Ht.setFromProjectionMatrix(ne,Ze,I.reversedDepth),He=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,He),E=at.get(v,u.length),E.init(),u.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&Fa(yt,I,-1/0,R.sortObjects)}Fa(v,I,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Nt,ce),We=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,We&&xt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Y.beginShadows();let z=M.state.shadowsArray;if(st.render(z,v,I),oe===!0&&Y.endShadows(),(F&&D.hasRenderPass())===!1){let yt=E.opaque,lt=E.transmissive;if(M.setupLights(),I.isArrayCamera){let mt=I.cameras;if(lt.length>0)for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Wt=mt[Tt];_l(yt,lt,v,Wt)}We&&xt.render(v);for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Wt=mt[Tt];gl(E,v,Wt,Wt.viewport)}}else lt.length>0&&_l(yt,lt,v,I),We&&xt.render(v),gl(E,v,I)}K!==null&&V===0&&(Dt.updateMultisampleRenderTarget(K),Dt.updateRenderTargetMipmap(K)),F&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),ct.resetDefaultState(),W=-1,Q=null,y.pop(),y.length>0?(M=y[y.length-1],Dt.setTextureUnits(M.state.textureUnits),oe===!0&&Y.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,u.pop(),u.length>0?E=u[u.length-1]:E=null,O!==null&&O.renderEnd()};function Fa(v,I,G,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let yt=I.isArrayCamera?xe:Ht;if(!v.frustumCulled||v.intersectsFrustum(yt)){F&&ve.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ne);let lt=j.update(v),mt=v.material;mt.visible&&E.push(v,lt,mt,G,ve.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=I.isArrayCamera?xe:Ht;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ve.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ve.copy(lt.boundingSphere.center)),ve.applyMatrix4(v.matrixWorld).applyMatrix4(ne)),Array.isArray(mt)){let Tt=lt.groups;for(let Pt=0,Wt=Tt.length;Pt<Wt;Pt++){let St=Tt[Pt],kt=mt[St.materialIndex];kt&&kt.visible&&E.push(v,lt,kt,G,ve.z,St,I)}}else mt.visible&&E.push(v,lt,mt,G,ve.z,null,I)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)Fa(ot[yt],I,G,F)}function gl(v,I,G,F){let{opaque:z,transmissive:ot,transparent:yt}=v;M.setupLightsView(G),oe===!0&&Y.setGlobalState(R.clippingPlanes,G),F&&rt.viewport(gt.copy(F)),z.length>0&&zs(z,I,G),ot.length>0&&zs(ot,I,G),yt.length>0&&zs(yt,I,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function _l(v,I,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[F.id]===void 0){let St=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[F.id]=new De(1,1,{generateMipmaps:!0,type:St?Ge:Ue,minFilter:Pn,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let ot=M.state.transmissionRenderTarget[F.id],yt=F.viewport||gt;ot.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(Z),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),We&&xt.render(G);let Pt=R.toneMapping;R.toneMapping=xn;let Wt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),M.setupLightsView(F),oe===!0&&Y.setGlobalState(R.clippingPlanes,F),zs(v,G,F),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),ie.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let kt=0,le=I.length;kt<le;kt++){let Qt=I[kt],{object:Kt,geometry:be,material:Mt,group:Ce}=Qt;if(Mt.side===Ke&&Kt.layers.test(F.layers)){let Yt=Mt.side;Mt.side=Se,Mt.needsUpdate=!0,xl(Kt,G,F,be,Mt,Ce),Mt.side=Yt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,Tt),R.setClearColor(Z,ft),Wt!==void 0&&(F.viewport=Wt),R.toneMapping=Pt}function zs(v,I,G){let F=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ot=v.length;z<ot;z++){let yt=v[z],{object:lt,geometry:mt,group:Tt}=yt,Pt=yt.material;Pt.allowOverride===!0&&F!==null&&(Pt=F),lt.layers.test(G.layers)&&xl(lt,I,G,mt,Pt,Tt)}}function xl(v,I,G,F,z,ot){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(R,I,G,F,z,ot),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(R,I,G,F,v,ot),z.transparent===!0&&z.side===Ke&&z.forceSinglePass===!1?(z.side=Se,z.needsUpdate=!0,R.renderBufferDirect(G,I,F,z,v,ot),z.side=Wn,z.needsUpdate=!0,R.renderBufferDirect(G,I,F,z,v,ot),z.side=Ke):R.renderBufferDirect(G,I,F,z,v,ot),v.onAfterRender(R,I,G,F,z,ot)}function vl(v){let I=0;for(let G of v)G.texture!==null&&I++;return I}function Yi(v,I,G){I.isScene!==!0&&(I=Fe);let F=wt.get(v),z=M.state.lights,ot=M.state.shadowsArray,yt=z.state.version,lt=$.getParameters(v,z.state,ot,I,G,M.state.lightProbeGridArray),mt=$.getProgramCacheKey(lt),Tt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=S.get(v.envMap||F.environment,Pt),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Ot),Tt=new Map,F.programs=Tt,F.programVariants=new Map);let Wt=Tt.get(mt);if(Wt!==void 0){if(F.currentProgram===Wt&&F.lightsStateVersion===yt)return Ml(v,lt),Wt}else lt.uniforms=$.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,G,lt),v.onBeforeCompile(lt,R),Wt=$.acquireProgram(lt,mt),Tt.set(mt,Wt),F.uniforms=lt.uniforms;let St=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),Ml(v,lt),F.needsLights=Mh(v),F.lightsStateVersion=yt,F.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.sunLights.value=z.state.sun,St.sunLightShadows.value=z.state.sunShadow,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.sunShadowMatrix.value=z.state.sunShadowMatrix,St.sunShadowCascade.value=z.state.sunShadowCascade,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=vl(M.state.lightProbeGridArray),F.currentProgram=Wt,F.uniformsList=null,Wt}function xh(v,I,G,F,z){let ot=wt.get(v),yt=ot.currentProgram.id+","+F+","+z,lt=ot.programVariants.get(yt);return lt===void 0?(lt=Yi(v,I,G),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=F,ot.toneMapping=z),lt}function yl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Hi.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Ml(v,I){let G=wt.get(v);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function vh(v,I,G,F,z){I.isScene!==!0&&(I=Fe),Dt.resetTextureUnits();let ot=I.fog,yt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,lt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Xt.workingColorSpace,mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Tt=S.get(F.envMap||yt,mt),Pt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Wt=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),St=!!G.morphAttributes.position,kt=!!G.morphAttributes.normal,le=!!G.morphAttributes.color,Qt=xn;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qt=R.toneMapping);let Kt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=Kt!==void 0?Kt.length:0,Mt=wt.get(F),Ce=M.state.lights;if(oe===!0&&(He===!0||v!==Q)){let jt=v===Q&&F.id===W;Y.setState(F,v,jt)}let Yt=!1,Zn=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Ce.state.version||z.isBatchedMesh&&Mt.batching===!1||!z.isBatchedMesh&&Mt.batching===!0||z.isBatchedMesh&&Mt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Mt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Mt.instancing===!1||!z.isInstancedMesh&&Mt.instancing===!0||z.isSkinnedMesh&&Mt.skinning===!1||!z.isSkinnedMesh&&Mt.skinning===!0||z.isInstancedMesh&&Mt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Mt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Mt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Mt.instancingMorph===!1&&z.morphTexture!==null||Mt.envMap!==Tt||F.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Wt||Mt.morphTargets!==St||Mt.morphNormals!==kt||Mt.morphColors!==le||Mt.morphTargetsCount!==be||Mt.numLightProbeGrids!==vl(M.state.lightProbeGridArray)?Yt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==Qt)&&(Zn=!0):(Yt=!0,Mt.__version=F.version);let Te=Mt.currentProgram;(Yt===!0||Zn===!0)&&(Te=Zn===!0?xh(F,I,z,lt,Qt):Yi(F,I,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,Te,Mt));let ks=!1,Dn=!1,Jn=!1,qt=Te.getUniforms(),_e=Mt.uniforms;if(rt.useProgram(Te.program)&&(ks=!0,Dn=!0,Jn=!0),F.id!==W&&(W=F.id,Dn=!0),ks||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(L,"projectionMatrix",v.projectionMatrix),qt.setValue(L,"viewMatrix",v.matrixWorldInverse);let pe=qt.map.cameraPosition;pe!==void 0&&pe.setValue(L,je.setFromMatrixPosition(v.matrixWorld)),se.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&qt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Dn=!0,Jn=!0)}if(Mt.needsLights&&(Ce.state.sunShadowMap.length>0&&qt.setValue(L,"sunShadowMap",Ce.state.sunShadowMap,Dt),Ce.state.directionalShadowMap.length>0&&qt.setValue(L,"directionalShadowMap",Ce.state.directionalShadowMap,Dt),Ce.state.spotShadowMap.length>0&&qt.setValue(L,"spotShadowMap",Ce.state.spotShadowMap,Dt),Ce.state.pointShadowMap.length>0&&qt.setValue(L,"pointShadowMap",Ce.state.pointShadowMap,Dt)),z.isSkinnedMesh){qt.setOptional(L,z,"bindMatrix"),qt.setOptional(L,z,"bindMatrixInverse");let jt=z.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),qt.setValue(L,"boneTexture",jt.boneTexture,Dt))}z.isBatchedMesh&&(qt.setOptional(L,z,"batchingTexture"),qt.setValue(L,"batchingTexture",z._matricesTexture,Dt),qt.setOptional(L,z,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",z._indirectTexture,Dt),qt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",z._colorsTexture,Dt));let en=G.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&w.update(z,G,Te),(Dn||Mt.receiveShadow!==z.receiveShadow)&&(Mt.receiveShadow=z.receiveShadow,qt.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(_e.envMapIntensity.value=I.environmentIntensity),_e.dfgLUT!==void 0&&(_e.dfgLUT.value=ig()),Dn){if(qt.setValue(L,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&yh(_e,Jn),ot&&F.fog===!0&&it.refreshFogUniforms(_e,ot),it.refreshMaterialUniforms(_e,F,pt,At,M.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let jt=A,pe=0;for(let hn of M.state.lightProbeGridArray)hn.texture!==null&&(jt.textures[pe]=hn.texture,jt.min[pe]=hn.boundingBox.min,jt.max[pe]=hn.boundingBox.max,jt.resolution[pe]=hn.resolution,jt.intensity[pe]=hn.intensity,pe++);for(let hn in jt)jt[hn].length=pe;_e.probesSH.value=jt.textures,_e.probesMin.value=jt.min,_e.probesMax.value=jt.max,_e.probesResolution.value=jt.resolution,_e.probesIntensity.value=jt.intensity}Hi.upload(L,yl(Mt),_e,Dt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Hi.upload(L,yl(Mt),_e,Dt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&qt.setValue(L,"center",z.center),qt.setValue(L,"modelViewMatrix",z.modelViewMatrix),qt.setValue(L,"normalMatrix",z.normalMatrix),qt.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let jt=F.uniformsGroups;for(let pe=0,hn=jt.length;pe<hn;pe++){let bl=jt[pe];ht.update(bl,Te),ht.bind(bl,Te)}}return Te}function yh(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Mh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,I,G){let F=wt.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),wt.get(v.texture).__webglTexture=I,wt.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let G=wt.get(v);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,G=0){K=v,J=I,V=G;let F=null,z=!1,ot=!1;if(v){let lt=wt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(L.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Dt.rebindTextures(v,wt.get(v.texture).__webglTexture,wt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&wt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Tt=wt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?F=Tt[I][G]:F=Tt[I],z=!0):v.samples>0&&Dt.useMultisampledRTT(v)===!1?F=wt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?F=Tt[G]:F=Tt,gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest}else gt.copy(Et).multiplyScalar(pt).round(),_t.copy(Jt).multiplyScalar(pt).round(),Gt=ee;if(G!==0&&(F=P),rt.bindFramebuffer(L.FRAMEBUFFER,F)&&rt.drawBuffers(v,F),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),z){let lt=wt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,G)}else if(ot){let lt=I;for(let mt=0;mt<v.textures.length;mt++){let Tt=wt.get(v.textures[mt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,G,lt)}}else if(v!==null&&G!==0){let lt=wt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,G)}W=-1};function Sl(v){let I=wt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=se.textureFormatReadable(v.format),I.__typeReadable=se.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,G,F,z,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Tt=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);try{let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let kt=Sl(Pt);if(kt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&G>=0&&G<=v.height-z&&L.readPixels(I,G,F,z,nt.convert(Wt),nt.convert(St),ot)}finally{rt.bindFramebuffer(L.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,I,G,F,z,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(I>=0&&I<=v.width-F&&G>=0&&G<=v.height-z){let Tt=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let kt=Sl(Pt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,le),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(I,G,F,z,nt.convert(Wt),nt.convert(St),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(L.READ_FRAMEBUFFER,Tt);let Qt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Pc(L,Qt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,le),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(le),L.deleteSync(Qt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,G=0){let F=Math.pow(2,-G),z=Math.floor(v.image.width*F),ot=Math.floor(v.image.height*F),yt=I!==null?I.x:0,lt=I!==null?I.y:0;Dt.setTexture2D(v,0),rt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,yt,lt,z,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,I,G=null,F=null,z=0,ot=0){let yt,lt,mt,Tt,Pt,Wt,St,kt,le,Qt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(G!==null)yt=G.max.x-G.min.x,lt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Tt=G.min.x,Pt=G.min.y,Wt=G.isBox3?G.min.z:0;else{let qt=Math.pow(2,-z);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=Qt.depth:v.isData3DTexture?mt=Math.floor(Qt.depth*qt):mt=1,Tt=0,Pt=0,Wt=0}F!==null?(St=F.x,kt=F.y,le=F.z):(St=0,kt=0,le=0);let Kt=nt.convert(I.format),be=nt.convert(I.type),Mt;I.isData3DTexture?(Dt.setTexture3D(I,0),Mt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Dt.setTexture2DArray(I,0),Mt=L.TEXTURE_2D_ARRAY):(Dt.setTexture2D(I,0),Mt=L.TEXTURE_2D),rt.activeTexture(L.TEXTURE0),rt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Ce=rt.getParameter(L.UNPACK_ROW_LENGTH),Yt=rt.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=rt.getParameter(L.UNPACK_SKIP_PIXELS),Te=rt.getParameter(L.UNPACK_SKIP_ROWS),ks=rt.getParameter(L.UNPACK_SKIP_IMAGES);rt.pixelStorei(L.UNPACK_ROW_LENGTH,Qt.width),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt.height),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(L.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let Dn=v.isDataArrayTexture||v.isData3DTexture,Jn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let qt=wt.get(v),_e=wt.get(I),en=wt.get(qt.__renderTarget),jt=wt.get(_e.__renderTarget);rt.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let pe=0;pe<mt;pe++)Dn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(v).__webglTexture,z,Wt+pe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(I).__webglTexture,ot,le+pe)),L.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,kt,St+yt,kt+lt,L.DEPTH_BUFFER_BIT,L.NEAREST);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||wt.has(v)){let qt=wt.get(v),_e=wt.get(I);rt.bindFramebuffer(L.READ_FRAMEBUFFER,B),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let en=0;en<mt;en++)Dn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,z,Wt+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,z),Jn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.__webglTexture,ot,le+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,ot),z!==0?L.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,kt,St+yt,kt+lt,L.COLOR_BUFFER_BIT,L.NEAREST):Jn?L.copyTexSubImage3D(Mt,ot,St,kt,le+en,Tt,Pt,yt,lt):L.copyTexSubImage2D(Mt,ot,St,kt,Tt,Pt,yt,lt);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Mt,ot,St,kt,le,yt,lt,mt,Kt,be,Qt.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,ot,St,kt,le,Qt.width,Qt.height,mt,Kt,Qt.data):L.texSubImage3D(Mt,ot,St,kt,le,yt,lt,mt,Kt,be,Qt):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,St,kt,yt,lt,Kt,be,Qt.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,St,kt,Qt.width,Qt.height,Kt,Qt.data):L.texSubImage2D(L.TEXTURE_2D,ot,St,kt,yt,lt,Kt,be,Qt);rt.pixelStorei(L.UNPACK_ROW_LENGTH,Ce),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Yt),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),rt.pixelStorei(L.UNPACK_SKIP_ROWS,Te),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,ks),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){wt.get(v).__webglFramebuffer===void 0&&Dt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Dt.setTextureCube(v,0):v.isData3DTexture?Dt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Dt.setTexture2DArray(v,0):Dt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){J=0,V=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};return wh(sg);})();

/* The new picture of a battle (since 23 Dec 2026). Same rules, same camera, same orders, same small effects as engine/scene.js: Scene3 only shows the men differently and GLR3 draws with three.js instead of engine/gl.js.
   People on foot come from parts.bin (Blender, kit3d/soldiers.py), put together by WEAR. Horses, animals, machines, trees, tents and walls are still the figures of engine/models.js, in the new light.
   Loaded after the page (data/field3.js, parts.bin, weaves.webp); until it is there, or where it cannot run, the old picture stays. */
(() => {
const T3 = THREE3, K = Field.kit, { Scene, GLR, V3, landH, inSpot, clamp, wrapA, hex, LOOKS, LOOK, NC, PXF, TOON_VS } = K, TAU = Math.PI * 2, BIG = 1.34; // the old figures are 2.5 high, his height here is 1.87
const lin = c => c.map(v => Math.pow(v, 2.2)), col = h => lin(hex(h)), sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
/* ---------- the light of every weather. sun: colour, strength. hor, mid, top: the sky at the horizon, over it, above (horS: towards the sun). cl: clouds in shadow, half, lit. cold, warm: the haze away from and towards the sun ---------- */
const DAY = {
  dusk:   { sun: [1, .60, .32, 6.4], sky: [.36, .42, .56], gnd: [.24, .16, .10], amb: 1.6, env: 1.7, exp: 1.18, thick: .0062, hor: [.165, .120, .110], horS: [.82, .36, .145], mid: [.070, .074, .095], top: [.016, .023, .042], glow: [1.4, .66, .25], cl: [[.026, .029, .042], [.165, .110, .098], [1.25, .52, .21]], cold: [.118, .114, .128], warm: [.78, .37, .155], cloth: 5 },
  plain:  { sun: [1, .80, .58, 5.6], sky: [.50, .58, .74], gnd: [.30, .24, .17], amb: 1.7, env: 1.2, exp: 1.04, thick: .0040, hor: [.36, .33, .29], horS: [.95, .66, .40], mid: [.20, .235, .29], top: [.060, .090, .150], glow: [1, .66, .36], cl: [[.13, .135, .155], [.40, .36, .33], [1.25, .88, .56]], cold: [.265, .26, .268], warm: [.80, .56, .34] },
  steppe: { sun: [1, .83, .60, 5.9], sky: [.52, .58, .70], gnd: [.34, .27, .18], amb: 1.7, env: 1.15, exp: .94, thick: .0044, hor: [.42, .36, .29], horS: [1, .70, .42], mid: [.235, .26, .30], top: [.075, .105, .16], glow: [1, .68, .38], cl: [[.15, .15, .165], [.46, .40, .34], [1.3, .93, .58]], cold: [.305, .28, .255], warm: [.86, .60, .35] },
  dunes:  { sun: [1, .77, .48, 6.4], sky: [.50, .52, .58], gnd: [.44, .33, .20], amb: 1.6, env: 1.1, exp: .90, thick: .0050, hor: [.50, .38, .26], horS: [1.1, .70, .36], mid: [.27, .26, .26], top: [.09, .11, .15], glow: [1.1, .68, .32], cl: [[.19, .17, .16], [.52, .42, .31], [1.3, .90, .50]], cold: [.36, .29, .21], warm: [.95, .62, .32], clouds: .45 },
  dawn:   { sun: [1, .70, .50, 4.8], sky: [.42, .48, .64], gnd: [.26, .20, .16], amb: 1.6, env: 1.4, exp: 1.04, thick: .0078, hor: [.36, .27, .26], horS: [1, .55, .36], mid: [.17, .18, .235], top: [.045, .065, .115], glow: [1.2, .62, .36], cl: [[.085, .09, .12], [.32, .24, .23], [1.3, .72, .50]], cold: [.215, .20, .225], warm: [.86, .50, .34] },
  dust:   { sun: [1, .72, .44, 2.8], sky: [.56, .48, .38], gnd: [.36, .27, .17], amb: 2.1, env: 1.3, exp: .98, thick: .0165, hor: [.38, .28, .17], horS: [.62, .42, .23], mid: [.30, .225, .145], top: [.16, .125, .085], glow: [.5, .32, .16], cl: [[.19, .145, .095], [.30, .22, .14], [.48, .34, .20]], cold: [.33, .245, .15], warm: [.60, .41, .22] },
  rain:   { sun: [.75, .85, 1, 1.1], sky: [.46, .53, .62], gnd: [.17, .16, .14], amb: 1.7, env: 1.25, exp: 1.0, thick: .0088, hor: [.20, .225, .25], horS: [.26, .28, .30], mid: [.125, .145, .17], top: [.06, .075, .095], glow: [0, 0, 0], cl: [[.05, .06, .075], [.17, .19, .215], [.28, .30, .33]], cold: [.165, .185, .205], warm: [.21, .225, .24], clouds: 1.5, cloth: 4 },
  snow:   { sun: [1, .73, .48, 5.0], sky: [.46, .56, .76], gnd: [.46, .48, .54], amb: 1.5, env: 1.1, exp: .90, thick: .0064, hor: [.42, .40, .42], horS: [1.05, .68, .42], mid: [.20, .235, .30], top: [.055, .08, .13], glow: [1, .62, .34], cl: [[.14, .155, .19], [.42, .40, .41], [1.3, .86, .56]], cold: [.32, .335, .38], warm: [.88, .60, .42] },
  night:  { sun: [.50, .66, 1, 3.0], sky: [.24, .34, .60], gnd: [.08, .09, .12], amb: 1.25, env: 2.2, exp: 1.75, thick: .0080, hor: [.030, .040, .060], horS: [.06, .08, .12], mid: [.012, .018, .032], top: [.0035, .006, .013], glow: [.05, .07, .11], cl: [[.004, .006, .010], [.018, .024, .038], [.07, .09, .13]], cold: [.020, .027, .043], warm: [.034, .046, .070], stars: 1, cloth: 5 }
};
/* the days of this war are not sunny ones: heavy sky, dark horizon, the light comes through in one place */
for (const [n, q, c, w] of [['plain', .60, 1.35, .90], ['steppe', .58, 1.30, .88], ['dunes', .60, .95, .92], ['dawn', .70, 1.30, .95], ['snow', .62, 1.35, .82], ['dusk', .92, 1.15, 1], ['rain', .72, 1.5, 1], ['dust', .72, 1, 1]]) { const k = DAY[n], f = (v, m, g = .18) => { const l = v[0] * .3 + v[1] * .55 + v[2] * .15; return v.map((x, i) => (x * (1 - g) + l * [.96, 1, 1.08][i] * g) * m); }; for (const i of ['hor', 'mid', 'cold']) k[i] = f(k[i], q, .30); k.horS = f(k.horS, q * 1.05); k.warm = f(k.warm, q * 1.02); k.top = f(k.top, q * .9); k.cl = [f(k.cl[0], q * .8, .3), f(k.cl[1], q * .9, .3), k.cl[2]]; k.clouds = c; k.sun = [...k.sun.slice(0, 3), k.sun[3] * w]; k.amb *= .86; }
/* ---------- what every surface shares ---------- */
const v3 = () => ({ value: new T3.Vector3() }), U = { tCo: { value: null }, tRe: { value: null }, tLc: { value: null }, tLr: { value: null }, tLe: { value: null }, uFiY: { value: new T3.Vector4() }, tAir: { value: null }, tWv: { value: null }, tAn: { value: null }, uAn: { value: new T3.Vector2() }, uT: { value: 0 }, uWi: { value: new T3.Vector2() }, uThick: { value: .006 }, uSun: v3(), uCold: v3(), uWarm: v3(), uHor: v3(), uHorS: v3(), uMid: v3(), uTop: v3(), uGlow: v3(), uClS: v3(), uClM: v3(), uClL: v3(), uSkyK: { value: new T3.Vector4(1, 1, 0, 0) }, uFir: { value: [0, 1, 2, 3].map(() => new T3.Vector4()) }, uWet: { value: 0 }, uSnow: { value: 0 } };
const AIR = `uniform sampler2D tAir;uniform float uT,uThick,uWet,uSnow;uniform vec2 uWi;uniform vec3 uSun,uCold,uWarm;uniform vec4 uFir[4];
vec3 haze(float s){return mix(uCold,uWarm,pow(s,9.)*.72+.12*s);}
vec3 air(vec3 c,vec3 w){vec3 e=w-cameraPosition;float d=length(e);vec3 v=e/max(d,.001);float s=max(dot(v,uSun),0.);float n=textureLod(tAir,w.xz*.0085+vec2(-uWi.x*.0052,uWi.x*.0021),0.).r,m=textureLod(tAir,w.xz*.027-vec2(uWi.x*.013,0.),0.).g;
 float low=exp(-max(w.y+.2,0.)*.60)*smoothstep(.34,.74,n*.66+m*.34);float f=1.-exp(-d*uThick*(.62+1.7*low));return mix(c,haze(s),max(clamp(f,0.,.965),smoothstep(120.,185.,d)));}
uniform vec4 uFiY;
vec3 fire(vec3 w,vec3 n){vec3 c=vec3(0.);for(int i=0;i<4;i++){float r=uFir[i].z;if(r>0.){vec3 l=vec3(uFir[i].x,uFiY[i]+.95,uFir[i].y)-w;float d=length(l);if(d<r*3.4){vec3 q=normalize((viewMatrix*vec4(l,0.)).xyz);float nl=max(0.,dot(n,q)*.80+.20),k=1./(1.+pow(d/(r*.33),2.));k*=smoothstep(r*3.4,r*1.1,d);c+=mix(vec3(1.,.27,.06),vec3(1.,.50,.19),min(1.,k*1.4))*k*nl*uFir[i].w*1.7;}}}return c;}`;
/* real surfaces out of photographs: 16 of houses and stone (tCo, tRe: kit3d/stone.py), 8 of open ground (tLc, tLr: kit3d/soil.py). Colour: light = square x 4, mean 1. Relief: how it leans */
const SURF = `uniform sampler2DArray tCo,tRe;vec3 pick(vec2 u,float l){vec3 c=texture(tCo,vec3(u,l)).rgb;return c*c*4.;}vec2 lean(vec2 u,float l){return texture(tRe,vec3(u,l)).rg*2.-1.;}
float hol(vec2 u){return texture(tAir,u*.115+.37).r*.68+texture(tAir,u*.47).g*.32;}
void shed(vec2 uw,inout vec3 co,inout vec2 d,float k){float m=hol(uw),h=smoothstep(k+.018,k,m);if(m<k+.06){float e=smoothstep(k+.05,k,m)*(1.-h);vec2 u=uw*.40;vec3 b=pick(u,1.)*vec3(.80,.74,.68);vec2 g=vec2(hol(uw+vec2(.02,0.))-m,hol(uw+vec2(0.,.02))-m)*46.;float rim=h*(1.-h)*4.;d=mix(d,lean(u,1.),h)-g*rim*.9;co=mix(co*(1.-.22*e),b*(.55+.45*h*smoothstep(k+.005,k-.04,m)),h);co*=1.-.55*rim;}}`;
const SKY = `uniform vec3 uHor,uHorS,uMid,uTop,uGlow,uClS,uClM,uClL;uniform vec4 uSkyK;
vec3 dome(vec3 v){float h=v.y,s=max(dot(v,uSun),0.);vec3 c=mix(mix(uHor,uHorS,pow(s,3.)),uMid,smoothstep(-.02,.20,h));return mix(c,uTop,smoothstep(.12,.62,h))+uGlow*pow(s,26.)*.75;}`;
const BUMP = `vec3 bump(vec3 N,vec3 P,vec2 uv,vec3 t,float k){vec3 a=dFdx(P),b=dFdy(P);vec2 c=dFdx(uv),d=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a),T=p*c.x+q*d.x,B=p*c.y+q*d.y;float e=max(dot(T,T),dot(B,B));e=e==0.?0.:inversesqrt(e);vec2 m=(t.xy*2.-1.)*k;return normalize(T*(m.x*e)+B*(m.y*e)+N);}`;
/* one way to give a ready-made material our own shape and our own colours */
const wire = (m, vs, body, frag = '', after = null, defs = {}) => { m.onBeforeCompile = s => { Object.assign(s.uniforms, U, m.userData.u || {}); s.defines = Object.assign(s.defines || {}, defs);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;uniform vec2 uWi;varying vec3 vW;' + vs).replace('#include <beginnormal_vertex>', body).replace('#include <begin_vertex>', 'vec3 transformed=gP;vW=(modelMatrix*vec4(gP,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;precision highp sampler2DArray;\n#ifndef FK\n#define FK 1.\n#endif\n' + AIR + frag).replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb=air(gl_FragColor.rgb+diffuseColor.rgb*fire(vW,normal)*FK,vW);'); if (after) s.fragmentShader = after(s.fragmentShader); }; m.customProgramCacheKey = () => m.name; return m; };
const shade = (name, vs, body, defs = {}) => { const d = new T3.MeshDepthMaterial({ depthPacking: T3.RGBADepthPacking, side: T3.DoubleSide }); d.name = name; d.onBeforeCompile = s => { Object.assign(s.uniforms, U, d.userData.u || {}); s.defines = Object.assign(s.defines || {}, defs); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;uniform vec2 uWi;' + vs).replace('#include <begin_vertex>', body + 'vec3 transformed=gP;'); }; d.customProgramCacheKey = () => name; return d; };
/* ---------- people on foot: bones out of a picture (one row a frame), two movements at once while one turns into the other ---------- */
const SLIM = .93, TALL = 1.07;
const VSK = beast => `
#define SLIM ${beast ? '1.' : SLIM}
#define TALL ${beast ? '1.' : TALL}
${[0, 1, 2].map(i => '#define LEG' + i + ' vec3(' + P.H.leg.slice(i * 3, i * 3 + 3).map(v => v.toFixed(4)) + ')').join('\n')}
attribute vec4 aCol,aMat,aJoi,aWei,iPos,iAn,iTw,iC1,iC2;uniform highp sampler2D tAn;uniform vec2 uAn;
vec4 bn(float j,float i,float f){return textureLod(tAn,vec2((j*3.+i+.5)*uAn.x,(f+.5)*uAn.y),0.);}
void bones(float f,out vec4 a,out vec4 b,out vec4 c){a=b=c=vec4(0.);for(int k=0;k<BN;k++){float w=aWei[k];if(w<.004)continue;float j=floor(aJoi[k]*255.+.5);a+=bn(j,0.,f)*w;b+=bn(j,1.,f)*w;c+=bn(j,2.,f)*w;}}
vec3 at_(float j,vec3 p){vec4 q=vec4(p,1.);vec3 o=vec3(dot(bn(j,0.,iAn.x),q),dot(bn(j,1.,iAn.x),q),dot(bn(j,2.,iAn.x),q));if(iAn.z<.999)o=mix(vec3(dot(bn(j,0.,iAn.y),q),dot(bn(j,1.,iAn.y),q),dot(bn(j,2.,iAn.y),q)),o,iAn.z);return o;}
/* the skirt never lets a leg through: it is laid over the leg, outwards */
void lay_(inout vec3 P,vec3 o,vec3 a,vec3 b,float ra,float rb){vec3 d=b-a;float t=clamp(dot(P-a,d)/dot(d,d),0.,1.);vec3 x=normalize(d),u=o-x*dot(o,x);float m=length(u);if(m<.05)return;u/=m;vec3 q=P-a-d*t;float r=mix(ra,rb,t),c=dot(q,u),e=sqrt(max(0.,dot(q,q)-c*c)),s=sqrt(max(0.,r*r*1.3-e*e));P+=u*max(0.,s-c)*(1.-smoothstep(r*.6,r*1.14,e))*smoothstep(-1.7*r,-.6*r,c);}
void body(vec3 p,vec3 n,out vec3 P,out vec3 N){vec4 a,b,c;bones(iAn.x,a,b,c);if(iAn.z<.999){vec4 d,e,f;bones(iAn.y,d,e,f);a=mix(d,a,iAn.z);b=mix(e,b,iAn.z);c=mix(f,c,iAn.z);}
 vec4 q=vec4(p,1.);P=vec3(dot(a,q),dot(b,q),dot(c,q));N=normalize(vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n)));float tm=floor(aMat.z*255.+.5);if(tm>15.5){float dn=step(47.5,tm)*.016;tm=mod(tm,16.);vec3 o=normalize(vec3(p.x*1.1,.30,p.z+.012));o=normalize(vec3(dot(bn(0.,0.,iAn.x).xyz,o),dot(bn(0.,1.,iAn.x).xyz,o),dot(bn(0.,2.,iAn.x).xyz,o)));for(int i=0;i<2;i++){vec3 g=vec3(i>0?-1.:1.,1.,1.);float j=i>0?18.:14.;vec3 h=at_(j,LEG0*g),k=at_(j,LEG1*g),f=at_(j+1.,LEG2*g);lay_(P,o,h,k,.074-dn,.096-dn);lay_(P,o,k,f,.096-dn,.074-dn);}}
 if(tm==3.){float k=clamp((1.46-p.y)/1.1,0.,1.),s=iTw.y;P.z-=k*k*(.05+.055*min(s,6.)+.10*uWi.y);P.x+=k*k*.10*uWi.y;P+=N*(sin(uT*(3.1+s*.7)+p.y*5.5+iAn.w*40.)*.028+sin(uT*5.3+p.x*13.+iAn.w*9.)*.016)*k*(1.+.5*uWi.y+.2*s);}
 if(tm==4.&&mod(iTw.x,2.)>.5||tm==5.&&iTw.x<1.5)P=vec3(0.,1.,0.);
 P*=vec3(SLIM,TALL,SLIM);N=normalize(N/vec3(SLIM,TALL,SLIM));if(iTw.w!=0.){float s=sin(iTw.w),c=cos(iTw.w);P.yz=vec2(P.y*c+P.z*s,P.z*c-P.y*s);N.yz=vec2(N.y*c+N.z*s,N.z*c-N.y*s);}float S=sin(iPos.w),C=cos(iPos.w);P=vec3(P.x*C+P.z*S,P.y,P.z*C-P.x*S)*iTw.z+iPos.xyz;N=vec3(N.x*C+N.z*S,N.y,N.z*C-N.x*S);}`;
const manMat = (lod, B) => { const m = new T3.MeshStandardMaterial({ side: T3.DoubleSide }); m.name = (B ? 'beast' : 'men') + lod; if (B) m.userData.u = B.u;
  return wire(m, 'varying vec4 vC,vM,vC1,vC2;varying vec3 vR;varying vec2 vU;varying float vS;' + VSK(B), 'vec3 gP,gN;body(position,normal,gP,gN);vec3 objectNormal=gN;vC=aCol;vM=aMat;vU=uv;vR=position;vS=iAn.w;vC1=iC1;vC2=iC2;',
    `uniform sampler2DArray tWv;varying vec4 vC,vM,vC1,vC2;varying vec3 vR;varying vec2 vU;varying float vS;uniform vec4 uSkyK;vec3 gT;float gA;` + BUMP + `const float FAR=${lod > 1 ? '1.' : '0.'};
 const vec3 COAT[6]=vec3[6](vec3(.105,.046,.021),vec3(.021,.019,.018),vec3(.052,.030,.019),vec3(.150,.062,.025),vec3(.225,.215,.205),vec3(.175,.118,.062));
 const vec3 TINT[7]=vec3[7](vec3(1.),vec3(.60,.58,.58),vec3(1.02,.66,.34),vec3(1.55,1.06,.42),vec3(.27,.27,.31),vec3(1.40,1.40,1.45),vec3(.78,.15,.09));
 float sign_(vec2 u,int k){float r=length(u),a=atan(u.y,u.x);if(k==1){float n=8.+4.*floor(fract(vS*5.7)*2.);return step(.30,r)*step(r,.80)*smoothstep(0.,.03,.5+.5*cos(a*n)-(r-.30)*1.9);}
  if(k==2)return smoothstep(.10,.07,abs(abs(u.x-u.y*.45)-.30))*step(r,.84);if(k==3){vec2 q=abs(vec2(u.x,abs(u.y)-.50));return smoothstep(.27,.24,q.x+q.y);}
  if(k==4){float d=9.;for(int i=0;i<5;i++){float b=float(i)*1.2566+.31;d=min(d,length(u-vec2(sin(b),cos(b))*.60));}return smoothstep(.135,.11,d);}
  if(k==5)return smoothstep(.085,.06,abs(abs(u.y+.10*sin(u.x*7.))-.36))*step(r,.86);if(k==6)return smoothstep(.095,.065,abs(u.y+.18-.55*(.5-abs(fract(u.x*1.1+.5)-.5))))*step(r,.84);return 0.;}`,
    f => f.replace('#include <color_fragment>', `float ly=floor(vM.x*255.+.5),tm=mod(floor(vM.z*255.+.5),16.);vec2 du=tm==2.?vU*1.6:ly==0.?vU*2.7:vU;gT=texture(tWv,vec3(du,ly)).rgb;gA=vC.a;vec3 b=pow(vC.rgb,vec3(2.2));
 if(tm==1.||tm==3.)b*=mix(vec3(1.),vC1.rgb*uSkyK.w*(1.+.2*FAR),.88+.10*fract(vS*31.))*(.62+.7*texture(tAir,vR.xy*.8+vS*5.).r);else if(tm==8.||tm==9.){vec3 co=COAT[int(floor(fract(vS*7.31)*5.99))];float q=vC.r*2.;b=co*(tm==9.?(co.r>.2?.55:.22):.30+.70*q)*(.72+.5*texture(tAir,vR.zy*.55+vS*3.).r);}else if(tm==7.)b*=vC2.rgb*uSkyK.w*(.7+.5*texture(tAir,vR.xy*.8+vS*5.).r);
 else if(tm==2.){float r=length(vU),k=max(sign_(vU,int(vC2.w+.5)),smoothstep(.925,.94,max(abs(vU.x),min(r,1.))));b=mix(vC1.rgb*1.7,b*.72,k*.92)*(.55+.62*texture(tAir,vU*.35+vS).r);float ch=texture(tAir,vec2(vU.x*.5+vU.y*.12,vU.y*1.9)+vS*3.).r*.5+texture(tAir,vU*5.3+vS*7.).r*.5;b=mix(vec3(.080,.054,.032),b,.25+.75*smoothstep(.27,.40,ch-.13*smoothstep(.55,1.,r)));}else if(vM.y>.5&&tm!=4.)b*=TINT[int(vC1.w+.5)];
 float dirt=smoothstep(.75,.05,vR.y+.35*(texture(tAir,vR.xy*.9+vS*3.).r-.5));b=mix(b,mix(vec3(.085,.060,.040),vec3(.55,.58,.64),uSnow),dirt*(ly==4.||ly==1.?.35:.62));diffuseColor.rgb=b*mix(mix(ly==0.?.70:.34,1.18,gT.b),1.12,FAR*.6)*(1.-.35*uWet*(1.-vM.y));if(ly==10.||ly==11.||ly==4.&&tm==0.){float w1=texture(tAir,vU*.31+vS*3.).r,w2=texture(tAir,vU*1.7+vS*7.).g;if(ly==10.){float gl=smoothstep(.46,.62,gT.b)*smoothstep(.22,.50,w1*.7+w2*.4);diffuseColor.rgb=mix(diffuseColor.rgb*.62,vec3(.46,.27,.075)*(.35+.8*gT.b),gl);}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.034,.016),smoothstep(.52,.80,w1*.62+w2*.38)*(ly==4.?.45:.62));diffuseColor.rgb*=.80+.35*w2;}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vM.w+(1.-gT.b)*.22+.10*dirt-.30*uWet,.12+.42*FAR,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y*(1.-.6*dirt);')
      .replace('#include <normal_fragment_maps>', `normal=bump(normal,-vViewPosition,vU,gT,${lod < 2 ? '1.' : '.5'}*(tm==8.?.16:ly==0.?.20:ly==7.?.45:ly==6.?.6:.9));`).replace('#include <aomap_fragment>', 'float ao=mix(.12,1.,gA*gA)*mix(.55,1.,gT.b);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.45,1.,gA);reflectedLight.directSpecular*=mix(.35,1.,gA);'), { BN: lod > 2 ? 2 : lod ? 3 : 4, FK: '.62' }); };
/* a list of instances that grows when it must */
const list = (n, stride, names) => { const L = { n: 0, max: n, geo: [], a: new Float32Array(n * stride), stride, hang(g) { L.geo.push(g); names.forEach((k, i) => g.setAttribute(k, new T3.InterleavedBufferAttribute(L.b, 4, i * 4))); }, room() { if (L.n < L.max) return L.n++ * stride; const o = L.a; L.max *= 2; L.a = new Float32Array(L.max * stride); L.a.set(o); L.make(); return L.n++ * stride; }, make() { L.b = new T3.InstancedInterleavedBuffer(L.a, stride, 1); L.b.setUsage(T3.DynamicDrawUsage); for (const g of L.geo) { names.forEach((k, i) => g.setAttribute(k, new T3.InterleavedBufferAttribute(L.b, 4, i * 4))); g._maxInstanceCount = undefined; } }, send() { L.b.clearUpdateRanges(); L.b.addUpdateRange(0, L.n * stride); L.b.needsUpdate = true; } }; L.make(); return L; };
const ONE = ['iPos', 'iAn', 'iTw', 'iC1', 'iC2'];
/* ---------- the figures of engine/models.js (horses, animals, machines, trees, walls): their own movement, the new light ---------- */
const TOON = (() => { let s = TOON_VS.slice(TOON_VS.indexOf('void rx('), TOON_VS.lastIndexOf('}`') > 0 ? undefined : TOON_VS.length).replace(/smoothstep\(/g, 'ss('); const a = s.indexOf('void main(){'), b = s.indexOf('if(uPass==0){'), c = s.indexOf('vN=n; vW=w; vF=iC.y; vK=k; vB=b;'); let d = s.slice(c + 'vN=n; vW=w; vF=iC.y; vK=k; vB=b;'.length, s.lastIndexOf('vC=col;'));
  return `attribute vec3 aP,aN,aV;attribute vec2 aC;attribute vec4 iA,iB,iC,iD,iE;uniform int uAct;uniform vec3 uPal[${NC * 4}],uPx[20],uG0;\n#define aO aN\nfloat ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}\n` + s.slice(0, a) + 'void toon(out vec3 oP,out vec3 oN,out vec3 oC,out int oK,out float vAO){vec3 vLP;' + s.slice(a + 'void main(){'.length, b) + 'oP=w;oN=n;oK=k;' + d + 'oC=col;}'; })();
const oldMat = () => { const m = new T3.MeshStandardMaterial({ side: T3.DoubleSide }); m.name = 'old'; return wire(m, 'flat varying vec4 vC;varying float vA;varying vec3 vR,vNl;flat varying float vHo;' + TOON, 'vec3 gP,gN,gC;int gK;toon(gP,gN,gC,gK,vA);vec3 objectNormal=normalize(gN+vec3(1e-5));vC=vec4(gC,float(gK));vR=aP;vNl=aN;vHo=iE.w;', 'flat varying vec4 vC;varying float vA;varying vec3 vR,vNl;flat varying float vHo;' + SURF + BUMP + 'vec2 gUv,gDn;float gK2;',
  f => f.replace('#include <color_fragment>', `int k=int(vC.w+.5);bool st=k==3||k==4||k==25||k==30||k==34||k>=48&&k<=52,go=k==10||k==56||k==50;vec3 b=pow(max(vC.rgb,vec3(0.)),vec3(2.2));float n=texture(tAir,vR.xy*.55+vR.z*.37).r*.6+texture(tAir,vR.zy*1.7).g*.4;b*=.70+.60*n;gK2=0.;{vec3 a=abs(vNl);bool X=a.x>a.y&&a.x>a.z,Y=!X&&a.y>a.z;vec2 u=X?vR.zy:Y?vR.xz:vR.xy;bool ho=vHo>76.5&&vHo<77.5;float ly=-1.,sc=.5;if(k==8||k==20){ly=4.;sc=.55;}else if(k==21){ly=11.;sc=.8;}else if(k==19){ly=ho?2.:3.;sc=ho?.36:.6;}else if(ho&&(k==27||k==31)){ly=0.;sc=.40;}else if(k==27||k==31||k==9||k==33||k<=2){ly=14.;sc=2.6;}else if(k==7||k==32||k==22){ly=15.;sc=2.4;}if(ly>-.5){gUv=u;vec3 co=pick(u*sc,ly);gDn=lean(u*sc,ly);if(ly<.5&&!Y)shed(u+vec2(vHo+vC.r*9.),co,gDn,.425);gK2=ly>13.5?.45:1.;b*=ly>13.5?mix(vec3(1.),co,.55):mix(co,vec3(dot(co,vec3(.33))),.2);}}diffuseColor.rgb=b*(1.-.35*uWet);`).replace('#include <normal_fragment_maps>', 'if(gK2>0.)normal=bump(normal,-vViewPosition,gUv,vec3(gDn*.5+.5,1.),gK2);')
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=st?.36+.2*n:go?.38+.2*n:.86-.35*uWet;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=st?.85:go?.8:0.;').replace('#include <aomap_fragment>', 'float ao=clamp(vA,.25,1.);reflectedLight.indirectDiffuse*=ao*ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.6,1.,ao);').replace('#include <emissivemap_fragment>', 'if(k==26)totalEmissiveRadiance+=vec3(3.2,1.1,.22);'), { FK: '.62' }); };

/* ---------- horses, camels, elephants (data/beasts.bin, kit3d/beasts.py): each kind has its own bones and its own picture of movements; the place of the rider in every picture is read here ---------- */
const beasts3 = bin => {
  const n = new DataView(bin).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, n))), o = 4 + n, at = (T, [a, k]) => new T(bin, o + a, k), R = {}, h = T3.DataUtils.fromHalfFloat;
  for (const k in H) {
    const q = H[k], A = at(Uint16Array, q.anim), px = new Uint16Array(q.rows * q.bones * 12); px.set(A); const t = new T3.DataTexture(px, q.bones * 3, q.rows, T3.RGBAFormat, T3.HalfFloatType); t.minFilter = t.magFilter = T3.NearestFilter; t.minFilter = U.tAn.value.minFilter; t.magFilter = U.tAn.value.magFilter; t.generateMipmaps = false; t.needsUpdate = true;
    const B = R[k] = { H: q, A, clips: q.clips, u: { tAn: { value: t }, uAn: { value: new T3.Vector2(1 / (q.bones * 3), 1 / q.rows) } }, seat: {} };
    for (const s in q.seats) { const S = B.seat[s] = new Float32Array(q.rows * 4); for (let i = 0; i < q.rows; i++) { const b = (i * q.bones + q.seats[s]) * 12; S[i * 4] = h(A[b + 3]); S[i * 4 + 1] = h(A[b + 7]); S[i * 4 + 2] = h(A[b + 11]); S[i * 4 + 3] = Math.atan2(h(A[b + 6]), h(A[b + 10])); } }
    for (const m in q.models) P.geo[k + '/' + m] = q.models[m].map(g => partGeo(g, at));
  } return R; };
const STILL = !!K.STILL, RIDE = { rider: ['horse', ['tack']], general: ['horse', ['tack', 'bard']], lancer: ['horse', ['tack', 'bard']], harcher: ['horse', ['tack']], camel: ['camel', ['ctack']], elephant: ['elephant', ['ecloth', 'tower']] };
/* ---------- the parts, and who wears what ---------- */
let P = null; // { H, at, geo: { name: [near, middle, far] } }
const HATS = { cone: 'cone', dome: 'cone', crest: 'tall', cap: 'cone', kettle: 'kettle', galea: 'galea', plate: 'kettle' }, SOFT = { hood: 'hood', fur: 'fur', peak: 'fur', wrap: 'wrap', brim: 'wrap', cap0: 'wrap', cap: 'cone', crest: 'tall' }, SIGN = { ring: 1, bars: 2, lozenge: 3, dots: 4, wave: 5, peak: 6 }, METAL = { SD: 0, ST: 0, GL: 2, LE: 1 };
const ELITE = {
  legion:     { p: ['mail', 'galea', 'tower', 'sword'], c: ['#7d1914', '#360c0a'], t: 5, s: 2 }, goldbow: { p: ['scale', 'cone', 'quiver', 'bow'], h: 'bo_', c: ['#1f3a5c', '#c4bfb2'], t: 3 }, blackcoat: { p: ['tunic', 'hood', 'cloak', 'sword'], c: ['#1b1a20', '#2d2c33'], t: 4 },
  whitecoat:  { p: ['quilt', 'hood', 'furcol', 'cloak', 'spear'], h: 'pi_', c: ['#b9b3a6', '#c4bfb2'], t: 5 }, hammer: { p: ['knight', 'cloak', 'great'], h: 'tw_', c: ['#30100e', '#17161b'], t: 1 }, greyfur: { p: ['quilt', 'fur', 'furcol', 'cloak', 'great'], h: 'tw_', c: ['#6b665f', '#6a5236'], t: 1 },
  dawnguard:  { p: ['scale', 'tall', 'cloak', 'great'], h: 'tw_', c: ['#4d3260', '#b3ad9f'], t: 3 }
};
const wear = (id, lk) => { // id: his craft, lk: his people
  const e = ELITE[id], L = LOOKS[lk] || LOOKS.town, two = /3$/.test(lk) ? 3 : /2$/.test(lk) ? 2 : 1, dye = (c, k, top) => { const m = Math.min(k, top / Math.max(...c)), g = (c[0] * .3 + c[1] * .55 + c[2] * .15) * m; return c.map(v => (v * m * .68 + g * .32) * .92); }, c1 = dye(col(L.c.P), 1.65, .135), c2 = dye(col(L.c.PL || '#94866a'), .62, .12), hat = HATS[L.hat] || 'kettle', soft = SOFT[L.soft] || 'wrap', sh = L.sh || 'round', sg = SIGN[L.sign] || 0, mt = two === 3 ? 3 : METAL[L.body] === undefined ? 1 : METAL[L.body], armour = L.body === 'GL' || two === 3 || lk === 'parthia' || lk === 'han' ? 'scale' : L.body === 'LE' && lk !== 'friend' ? 'quilt' : 'mail', mk = (p, h = '', o = {}) => Object.assign({ p, h, c1, c2, t: mt, s: sg }, o);
  if (e) return { p: e.p, h: e.h || '', c1: col(e.c[0]).map(v => v * 1.6), c2: col(e.c[1]).map(v => v * .8), t: e.t, s: e.s || 0 };
  const noble = /^(you|friend|parthia)/.test(lk) ? ['cloak'] : [];
  switch (id) {
    case 'levy': return mk(['tunic', soft, 'fork'], 'pi_'); case 'sword': return mk([armour, hat, sh === 'tower' ? 'round' : sh, 'sword', ...noble]); case 'guard': return mk(['scale', hat, sh === 'tower' ? 'round' : sh, 'sword', 'cloak']); case 'shield': return mk([armour, hat, 'tower', lk === 'rome' || lk === 'han' ? 'sword' : 'axe']);
    case 'spear': return mk([armour === 'scale' ? 'scale' : 'quilt', hat, sh === 'tower' ? 'oval' : sh, 'spear'], 'sp_'); case 'pike': return mk(['quilt', hat, 'pike'], 'pi_'); case 'axe': return mk([armour === 'quilt' ? 'mail' : armour, hat, 'great'], 'tw_'); case 'javelin': return mk(['tunic', soft, 'round', 'jav'], 'sp_', { thr: 1 });
    case 'rider': return mk([armour, hat, sh === 'tower' ? 'oval' : sh, 'sword', ...noble], 'ri_'); case 'general': return mk(['scale', hat, sh === 'tower' ? 'oval' : sh, 'sword', 'cloak'], 'ri_'); case 'lancer': return mk(['scale', hat, 'lance'], 'la_'); case 'harcher': return mk([two > 1 ? 'quilt' : 'tunic', two > 1 ? hat : soft, 'quiver', 'bow'], 'ha_'); case 'camel': return mk(['tunic', 'wrap', 'round', 'sword'], 'ca_'); case 'elephant': return mk(['tunic', soft], 'dr_');
    case 'archer': return mk([two > 1 ? 'quilt' : 'tunic', two > 1 ? hat : soft, 'quiver', 'bow'], 'bo_'); case 'crossbow': return mk(['quilt', hat, 'xbow'], 'xb_'); case 'sling': return mk(['tunic', soft], '', { thr: 1, bare: 1 }); case 'banner': return mk([armour, hat, 'sword', ...noble], '', { flag: 1 });
  } return null; };
const FOOT = new Set(['levy', 'sword', 'guard', 'shield', 'spear', 'pike', 'axe', 'javelin', 'archer', 'crossbow', 'sling', 'banner', ...Object.keys(ELITE)]);
const partGeo = (q, at = P.at) => { const g = new T3.BufferGeometry(), A = (n, T, k, i, norm) => g.setAttribute(n, new T3.BufferAttribute(at(T, q[k]), i, norm)), pos = at(Int16Array, q.pos), f = new Float32Array(pos.length); for (let i = 0; i < f.length; i++) f[i] = pos[i] / q.sc; g.setAttribute('position', new T3.BufferAttribute(f, 3)); A('normal', Int8Array, 'nor', 3, true); const uv = at(Uint16Array, q.uv), fu = new Float32Array(uv.length); for (let i = 0; i < fu.length; i++) fu[i] = T3.DataUtils.fromHalfFloat(uv[i]); g.setAttribute('uv', new T3.BufferAttribute(fu, 2)); A('aCol', Uint8Array, 'col', 4, true); A('aMat', Uint8Array, 'mat', 4, true); A('aJoi', Uint8Array, 'joi', 4, true); A('aWei', Uint8Array, 'wei', 4, true); g.setIndex(new T3.BufferAttribute(at(Uint16Array, q.idx), 1)); return g; };

/* ---------- rocks, cliffs, trees and bushes (data/things.bin, kit3d/things.py) ---------- */
const TH = { rock: { m: ['rock0', 'rock1', 'rock2', 'rock3'], k: .46 }, crag: { m: ['crag0', 'crag1', 'crag2'], k: .155 }, tree: { m: ['poplar0', 'poplar1', 'poplar2', 'poplar0', 'elm0', 'elm1'] }, pine: { m: ['juniper0', 'juniper1', 'juniper2'] }, bare: { m: ['dead0', 'dead1', 'elm2', 'poplar1'], dead: 1 }, bush: { m: ['shrub0', 'shrub1', 'shrub2', 'shrub3'] }, thorn: { m: ['thorn0', 'thorn1'] } };
const PLACE = `attribute float aO;attribute vec4 iA,iB;`, SET = `float yS=sin(iA.w),yC=cos(iA.w);vec3 p0=position*iB.x;vec3 gP=vec3(p0.x*yC+p0.z*yS,p0.y,p0.z*yC-p0.x*yS)+iA.xyz;`;
const stoneMat = () => { const m = new T3.MeshStandardMaterial(); m.name = 'stone3'; m.userData.u = { uG3: v3(), uG2: v3() }; return wire(m, PLACE + 'varying vec3 vP,vN0;varying vec4 vS3;varying vec2 vY;', SET + 'vec3 objectNormal=vec3(normal.x*yC+normal.z*yS,normal.y,normal.z*yC-normal.x*yS);vP=p0+iB.y*vec3(17.,0.,31.);vN0=normal;vS3=vec4(aO,p0.y,iB.y,iB.z);vY=vec2(yC,yS);', SURF + 'uniform vec3 uG3,uG2;varying vec3 vP,vN0;varying vec4 vS3;varying vec2 vY;vec3 gD,gB;', f => f.replace('#include <color_fragment>', `gB=normalize(vN0);vec3 gn=cross(dFdx(vP),dFdy(vP));gn/=max(length(gn),1e-9);vec3 bw=pow(abs(normalize(gB*.5+gn*sign(dot(gn,gB)+1e-5)*.8)),vec3(5.));bw/=bw.x+bw.y+bw.z;float sc=vS3.w;vec3 co=vec3(0.);gD=vec3(0.);
 if(bw.x>.04){vec2 u=vP.zy*sc,d=lean(u,3.);co+=pick(u,3.)*bw.x;gD+=vec3(0.,d.y,d.x)*bw.x;}if(bw.y>.04){vec2 u=vP.xz*sc,d=lean(u,3.);co+=pick(u,3.)*bw.y;gD+=vec3(d.x,0.,d.y)*bw.y;}if(bw.z>.04){vec2 u=vP.xy*sc,d=lean(u,3.);co+=pick(u,3.)*bw.z;gD+=vec3(d.x,d.y,0.)*bw.z;}
 {vec2 u=(bw.x>bw.y&&bw.x>bw.z?vP.zy:bw.y>bw.z?vP.xz:vP.xy)*sc*3.3,d=lean(u,3.)*.6;float nr=smoothstep(60.,14.,length(vW-cameraPosition));co*=mix(1.,dot(pick(u,3.),vec3(.33)),.5*nr);gD+=(bw.x>bw.y&&bw.x>bw.z?vec3(0.,d.y,d.x):bw.y>bw.z?vec3(d.x,0.,d.y):vec3(d.x,d.y,0.))*nr;}
 float l=dot(co,vec3(.30,.55,.15)),n0=texture(tAir,vP.xz*.13+vP.y*.09).r,h=vS3.y,up=gB.y;vec3 b=mix(vec3(.215,.19,.16),uG3*.80,.38)*mix(.82,1.16,fract(vS3.z*7.31))*(.72+.56*n0)*mix(co,vec3(l),.25);
 vec3 so=uG3*(.72+.36*l);b=mix(b,so,smoothstep(.62,.90,up+(1.-l)*.10+(n0-.5)*.5)*.62*(1.-uSnow));b=mix(b,so*.92,smoothstep(.34,-.04,h+(l-1.)*.10-(n0-.5)*.34));b=mix(b,vec3(.60,.65,.74)*(.85+.2*l),uSnow*smoothstep(.34,.62,up+(l-1.)*.12+(n0-.5)*.4));diffuseColor.rgb=b*(1.-.42*uWet);`)
  .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(.90-.38*uWet,.3,1.);').replace('#include <normal_fragment_maps>', '{vec3 q=normalize(gB+gD);normal=normalize(mat3(viewMatrix)*vec3(q.x*vY.x+q.z*vY.y,q.y,q.z*vY.x-q.x*vY.y));}').replace('#include <aomap_fragment>', 'float ao=vS3.x*(.55+.45*min(1.,l));reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.35,1.,vS3.x);')); };
const WAVE = `float hh=p0.y,wv=sin(uT*1.15+iA.x*.21+iA.z*.17)*.6+sin(uT*2.9+iA.x+hh*.7)*.25;gP.xz+=vec2(.92,-.38)*hh*hh*.0042*(.35+2.1*uWi.y)*(1.+wv);gP+=normal*sin(uT*5.7+position.x*9.+position.y*7.)*.012*iB.x*(.3+uWi.y);`;
const leafMat = () => { const m = new T3.MeshStandardMaterial({ side: T3.DoubleSide, roughness: .92 }); m.name = 'leaf3'; m.userData.u = { uG3: v3(), uG2: v3() }; return wire(m, PLACE + 'attribute vec2 aU;varying vec2 vU;varying vec4 vS3;varying vec3 vNw;', SET + WAVE + 'vec3 nb=normalize(mix(normal,normalize(position-vec3(0.,iB.w*.42,0.)),.62));vec3 objectNormal=vec3(nb.x*yC+nb.z*yS,nb.y,nb.z*yC-nb.x*yS);vNw=objectNormal;vU=aU;vS3=vec4(aO,p0.y,iB.y,iB.z);', 'uniform sampler2DArray tLe;uniform vec3 uG3,uG2;varying vec2 vU;varying vec4 vS3;varying vec3 vNw;', f => f.replace('#include <color_fragment>', `vec4 t=texture(tLe,vec3(vU,floor(vS3.w+.5)));{float md=max(0.,log2(max(length(dFdx(vU)),length(dFdy(vU)))*512.));if(t.a*(1.+md*.26)<.48)discard;}
 vec3 b=pow(t.rgb,vec3(2.2));float g=smoothstep(.0,.06,b.g-max(b.r,b.b)*.92);if(vS3.w>6.5)b=b*2.4+vec3(.030,.024,.015);b=mix(b,vec3(dot(b,vec3(.3,.6,.1))),.42*g);b*=mix(vec3(.90,.82,.74),mix(vec3(.60,.60,.50),uG2/max(.02,dot(uG2,vec3(.33)))*.52,.55),g)*mix(.70,1.12,fract(vS3.z*5.7));b=mix(b,vec3(.60,.65,.74),uSnow*smoothstep(.45,.9,vNw.y)*.5);diffuseColor.rgb=b*(1.-.3*uWet);`)
  .replace('#include <normal_fragment_maps>', 'normal=normalize(mat3(viewMatrix)*vNw);').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=vS3.x*.9;reflectedLight.indirectSpecular*=vS3.x*.4;reflectedLight.directDiffuse*=mix(.45,1.,vS3.x);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.5,1.25,.7)*pow(max(0.,dot(normalize(vW-cameraPosition),uSun)),3.)*.22*vS3.x;')); };
const leafS = () => { const d = new T3.MeshDepthMaterial({ depthPacking: T3.RGBADepthPacking, side: T3.DoubleSide }); d.name = 'leafS'; d.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;uniform vec2 uWi;varying vec2 vU;varying float vPg;attribute vec2 aU;' + PLACE).replace('#include <begin_vertex>', SET + WAVE + 'vU=aU;vPg=iB.z;vec3 transformed=gP;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray tLe;varying vec2 vU;varying float vPg;').replace('void main() {', 'void main() { if(texture(tLe,vec3(vU,floor(vPg+.5))).a<.42)discard;'); }; d.customProgramCacheKey = () => 'leafS'; return d; };

/* ================= the renderer ================= */
class GLR3 extends GLR {
  constructor(cv) {
    const T = new T3.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' }); super(cv, T.getContext()); this.T = T; this.three = 1; T.autoClear = false; T.setPixelRatio(1); T.toneMapping = T3.ACESFilmicToneMapping; T.shadowMap.enabled = true; T.shadowMap.type = T3.PCFShadowMap; T.shadowMap.autoUpdate = false; T.info.autoReset = true;
    const S = this.scene = new T3.Scene(); this.cam = new T3.PerspectiveCamera(); this.cam.matrixAutoUpdate = false; this.cam.matrixWorldAutoUpdate = false; this.sun = new T3.DirectionalLight(0xffffff, 1); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.hemi = new T3.HemisphereLight(); this.fill = new T3.DirectionalLight(new T3.Color(.62, .66, .78), 1); S.add(this.sun, this.sun.target, this.hemi, this.fill, this.fill.target);
    this.tl = {}; this.fl = new Flames(S); this.men = [0, 1, 2, 3].map(manMat); this.menS = shade('menS', VSK(), 'vec3 gP,gN;body(position,vec3(0.,1.,0.),gP,gN);', { BN: 2 }); this.crowd = {}; this.flags = []; this.marks = null; this.odd = 0; this.res = 0; this.acts = {}; this.sky3(); this.models = {};
  }
  /* the sky: one big ball, drawn last where nothing stands before it */
  sky3() {
    const m = new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: `varying vec3 vD;${AIR}${SKY}
 void main(){vec3 v=normalize(vD);float h=v.y,s=max(dot(v,uSun),0.),az=atan(v.x,v.z)/6.2831853;vec3 c=dome(v);
 if(uSkyK.z>0.){vec3 q=v*90.;vec3 i=floor(q);float r=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);vec3 f=fract(q)-.5;c+=vec3(.55,.65,.85)*smoothstep(.985,1.,r)*smoothstep(.32,.0,length(f))*smoothstep(.03,.3,h)*uSkyK.z*.5;}
 c+=uGlow*(vec3(5.)*smoothstep(.99982,.99990,s)+1.2*pow(s,900.));
 vec2 q=v.xz/(max(h,0.)+.11);vec2 dr=vec2(uWi.x*.0035,-uWi.x*.0012);float fi=texture(tAir,q*.47-dr*3.).r,n=texture(tAir,q*.050-dr).r*.55+texture(tAir,q*.16-dr*2.1).g*.31+fi*.14,e=texture(tAir,q*.050-dr+uSun.xz*.016).r*.55+texture(tAir,q*.16-dr*2.1+uSun.xz*.03).g*.31+texture(tAir,q*.47-dr*3.+uSun.xz*.022).r*.14;float k=smoothstep(.43,.70,n*mix(.86,1.,uSkyK.x)+(uSkyK.x-1.)*.16)*smoothstep(.015,.13,h);vec3 cc=mix(uClS,mix(uClM,uClL,pow(s,2.5)),clamp((n-e)*3.2+.30,0.,1.));c=mix(c,cc,k*.90*min(1.,uSkyK.x*1.3));
 if(uSkyK.y>0.)for(int i=0;i<3;i++){float f=float(i),r=(.085-.022*f+(.060-.012*f)*(textureLod(tAir,vec2(az*(2.+f*2.)+f*.31,.13+f*.27),0.).r-.42)+.012*(textureLod(tAir,vec2(az*(12.+f*5.),.7),0.).g-.5))*uSkyK.y;float o=smoothstep(r+.0016,r-.0016,h);vec3 mc=mix(haze(s)*.92,uTop*1.1,.30+.20*f);if(uSnow>.5)mc=mix(mc,vec3(.34,.37,.44)*(.5+s),smoothstep(r-.05,r,h)*.45);c=mix(c,mc,o);}
 c=mix(c,haze(s),smoothstep(.095,.004,h));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }); m.toneMapped = true; const o = this.dome = new T3.Mesh(new T3.SphereGeometry(50, 24, 16), m); o.frustumCulled = false; o.renderOrder = 9; this.scene.add(o); const s = this.skyS = new T3.Scene(); this.pm = new T3.PMREMGenerator(this.T);
  }
  /* a new weather */
  weather() {
    const e = this.env, k = DAY[e.name] || DAY.plain, set = (u, c) => U[u].value.set(...c); this.day = k; const L = V3.norm([e.L[0], Math.max(.30, e.L[1] * .86), e.L[2]]); this.L3 = L; U.uSun.value.set(...L); set('uCold', k.cold); set('uWarm', k.warm); set('uHor', k.hor); set('uHorS', k.horS); set('uMid', k.mid); set('uTop', k.top); set('uGlow', k.glow); set('uClS', k.cl[0]); set('uClM', k.cl[1]); set('uClL', k.cl[2]); U.uSkyK.value.set(k.clouds === undefined ? 1 : k.clouds, e.ridge === undefined ? 1 : e.ridge, k.stars || 0, k.cloth || 3.3); U.uWet.value = e.wet || 0; U.uSnow.value = e.snow || 0;
    this.base = [e.sun.slice(), e.shade.slice()]; this.skyS.add(this.dome); const E = this.envs || (this.envs = {}), id = e.name + L.map(v => v.toFixed(2)); if (!E[id]) E[id] = this.pm.fromScene(this.skyS, 0, .1, 100); this.scene.add(this.dome); this.scene.environment = E[id].texture; this.sun.color.setRGB(...k.sun.slice(0, 3)); this.hemi.color.setRGB(...k.sky); this.hemi.groundColor.setRGB(...k.gnd);
  }
  land(land) {
    if (land.bridge) land = Object.assign({}, land, { bridge: null }); this.landO = land; const e = this.env; this.weather(); if (this.gnd) { this.scene.remove(this.gnd, this.tuft); this.gnd.geometry.dispose(); }
    const xs = [], zs = [], v = [], nn = [], ix = []; for (let x = -200; x < -44; x += 12) xs.push(x); for (let x = -44; x <= 44; x += 1.1) xs.push(x); for (let x = 48; x <= 210; x += 12) xs.push(x); for (let z = -210; z < -52; z += 12) zs.push(z); for (let z = -52; z <= 52; z += 1.1) zs.push(z); for (let z = 58; z <= 220; z += 12) zs.push(z);
    const far = (x, z) => { const k = sm(92, 150, Math.hypot(x, z)); return k ? k * (Air.n2(x * .012, z * .012) * 5 + 2.4 + Air.n2(x * .04 + 9, z * .04) * 1.2) : 0; }, h = this.h3 = (x, z) => landH(land, x, z) + far(x, z);
    for (const z of zs) for (const x of xs) { const q = .3, a = h(x - q, z) - h(x + q, z), b = h(x, z - q) - h(x, z + q), l = Math.hypot(a, 2 * q, b); v.push(x, h(x, z), z); nn.push(a / l, 2 * q / l, b / l); }
    const W = xs.length; for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < W - 1; i++) { const a = i + j * W; ix.push(a, a + W, a + 1, a + 1, a + W, a + W + 1); }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(nn, 3)); g.setIndex(ix); const G = [0, 1, 2, 3].map(i => lin(e.g.slice(i * 3, i * 3 + 3))), rv = (land.river || [])[0], pad = (L, n, f) => { const o = (L || []).slice(0, n).map(m => new T3.Vector4(...f(m))); while (o.length < n) o.push(new T3.Vector4(0, 0, 0, 0)); return o; };
    if (!this.gm) { this.gm = this.groundMat(); this.gm.userData.u = { uG: { value: [0, 1, 2, 3].map(() => new T3.Vector3()) }, uMar: { value: [] }, uWod: { value: [] }, uRiv: { value: new T3.Vector4() }, uFrd: { value: [] }, uLine: { value: 0 }, uDry: { value: 0 } }; } const u = this.gm.userData.u; G.forEach((c, i) => u.uG.value[i].set(...c)); u.uMar.value = pad(land.marsh, 3, m => [m.x, m.z, m.r, m.rz || m.r]); u.uWod.value = pad(land.wood, 4, m => [m.x, m.z, m.r, 0]); u.uRiv.value.set(0, rv ? rv.z : 0, rv ? 1 : 0, rv ? rv.rz : 1); u.uFrd.value = pad(land.ford, 2, m => [m.x, m.z, m.r, m.rz || m.r]); u.uDry.value = LOOK[e.name] && LOOK[e.name].dry ? 1 : 0;
    this.gnd = new T3.Mesh(g, this.gm); this.gnd.receiveShadow = true; this.gnd.frustumCulled = false; this.scene.add(this.gnd); this.grass3();
  }
  groundMat() { const m = new T3.MeshStandardMaterial({ roughness: 1 }); m.name = 'ground'; return wire(m, '', 'vec3 gP=position;vec3 objectNormal=normal;', `uniform sampler2DArray tLc,tLr;uniform vec3 uG[4];uniform vec4 uMar[3],uWod[4],uRiv,uFrd[2];uniform float uLine,uDry;vec2 gD;float gW,gRo,gA;vec3 gL(vec2 u,float l){vec3 c=texture(tLc,vec3(u,l)).rgb;return c*c*4.;}vec2 gN(vec2 u,float l){return texture(tLr,vec3(u,l)).rg*2.-1.;}float lu(vec3 c){return dot(c,vec3(.30,.55,.15));}` + SKY, f => f.replace('#include <color_fragment>', `vec2 w=vW.xz;float n=texture(tAir,w*.021).r,q=texture(tAir,w*.094+.3).g,e=texture(tAir,w*.007+.6).r,fn=texture(tAir,w*.33).g;float tr=exp(-pow((w.y+1.5*sin(w.x*.12))/9.,2.))*.42*(1.-uDry),fd=smoothstep(14.,70.,length(vW-cameraPosition));
 /* four photographs, two of them turned, so that nobody sees them repeat. Where one ends the other begins grain by grain */
 mat2 M=mat2(.8,.6,-.6,.8);vec2 v=M*w;vec3 A=gL(w*.205,2.),B=gL(v*.150+.3,3.),G=gL(v*.235+.1,0.),L=gL(w*.098+.7,1.);vec2 dA=gN(w*.205,2.),dB=gN(v*.150+.3,3.)*M,dG=gN(v*.235+.1,0.)*M,dL=gN(w*.098+.7,1.);float lA=lu(A),lB=lu(B),lG=lu(G),lL=lu(L);
 float s1=smoothstep(.44,.60,q*.52+fn*.22+e*.26+(lB-lA)*.10);vec3 er=mix(A,B,s1);gD=mix(dA,dB,s1);
 if(uDry>0.){float s2=smoothstep(.40,.56,e*.45+q*.35+n*.20);vec3 S2=gL(w*.11,5.);er=mix(er,S2,s2*.85);gD=mix(gD,gN(w*.11,5.),s2*.85);float cr=smoothstep(.60,.70,n*.6+q*.4);er=mix(er,gL(w*.16,6.),cr);gD=mix(gD,gN(w*.16,6.),cr);}
 float k0=n*.80+q*.20-tr*.55-.34*uDry,pk=smoothstep(.36,.50,k0+(1.-lL)*.10),gk=smoothstep(.47,.63,k0+(lG-1.)*.10+(fn-.5)*.10);
 vec3 c=uG[3]*mix(.80,1.16,e)*er;c=mix(c,mix(uG[3],mix(uG[1],uG[2],.4),.42)*L*1.02,pk);gD=mix(gD,dL,pk);c=mix(c,mix(uG[1]*.86,uG[2]*1.10,clamp(q*.8+(lG-1.)*.3,0.,1.))*mix(G,vec3(lG),.35),gk);gD=mix(gD,dG,gk);
 c*=1.+(fn-.5)*.26+(q-.5)*.34+(texture(tAir,vec2(w.x*.23+w.y*.19,w.y*.23-w.x*.19)).g-.5)*.30*fd;gA=min(1.,.62+.38*lu(mix(er,G,gk)));gRo=1.;gW=0.;float wt=0.;
 for(int i=0;i<4;i++)if(uWod[i].z>0.){float d=length(w-uWod[i].xy)/uWod[i].z;c=mix(c,uG[1]*vec3(.42,.40,.34)*(.55+.45*lL),smoothstep(1.15,.75,d+(n-.5)*.4)*.72);}
 for(int i=0;i<3;i++)if(uMar[i].z>0.){float d=length((w-uMar[i].xy)/uMar[i].zw);float mk=smoothstep(1.12,.80,d+(q-.5)*.5);c=mix(c,vec3(.034,.036,.020)*(.5+.6*lG),mk*.85);gRo=mix(gRo,.45,mk);wt=max(wt,smoothstep(.98,.70,d+(n-.5)*.9+(fn-.5)*.5)*.92*mk);}
 if(uRiv.z>0.){float d=(abs(w.y-uRiv.y)+(q-.5)*.9+(fn-.5)*.3)/uRiv.w,bk=smoothstep(1.55,1.0,d);vec3 gv=gL(w*.31,4.);c=mix(c,uG[3]*vec3(.44,.42,.40)*gv,bk*.85);gD=mix(gD,gN(w*.31,4.),bk);gRo=mix(gRo,.55,bk);float f2=0.;for(int i=0;i<2;i++)if(uFrd[i].z>0.)f2=max(f2,smoothstep(1.2,.7,length((w-uFrd[i].xy)/uFrd[i].zw)));wt=max(wt,smoothstep(1.02,.93,d)*(1.-.45*f2*(.4+.6*smoothstep(.42,.6,fn))));}
 if(uWet>0.){c*=.50;gRo=.62;wt=max(wt,smoothstep(.63,.69,n*.45+q*.35+fn*.2+tr*.25-.05*lA)*.9);}
 if(uSnow>0.){float sn=smoothstep(.16,.40,.62-tr*.75+(n-.5)*.7+(q-.5)*.4-.12*lL*pk+(1.-lA)*.08);sn*=1.-wt*.6;c=mix(c,vec3(.60,.65,.74)*gL(w*.13,7.)*(.80+.25*fn),sn);gD=mix(gD,gN(w*.13,7.),sn*.9);gA=mix(gA,1.,sn);gRo=mix(gRo,.80,sn);wt*=1.-.8*sn;}
 vec2 bq=abs(w)-vec2(30.4,44.4);if(uLine>0.)c=mix(c,vec3(.55,.50,.40),smoothstep(.16,.08,abs(max(bq.x,bq.y)))*step(.5,fract((bq.x>bq.y?w.y:w.x)*.22))*.55*uLine);gW=wt;diffuseColor.rgb=mix(c,vec3(.018,.022,.020),wt*.92);`)
   .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(gRo,.30,gW);').replace('#include <normal_fragment_maps>', 'normal=normalize(normal+mat3(viewMatrix)*vec3(gD.x,0.,gD.y)*1.05*(1.-gW));').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=gA;')
   .replace('#include <opaque_fragment>', `if(gW>.01){vec2 rp=(texture(tAir,vW.xz*.11+vec2(uT*.018,uT*.007)).rg+texture(tAir,vW.zx*.27-vec2(uT*.026,0.)).gr-1.)*(.10+.10*uWi.y);vec3 wn=normalize(vec3(rp.x,1.,rp.y)),vv=normalize(vW-cameraPosition),rr=reflect(vv,wn);rr.y=abs(rr.y);float fr=.05+.95*pow(1.-max(dot(-vv,wn),0.),4.);outgoingLight=mix(outgoingLight,outgoingLight*.55+dome(rr)*fr+uGlow*pow(max(dot(rr,uSun),0.),240.)*3.,gW);}\n#include <opaque_fragment>`)); }
  /* tufts of dry grass around the place the camera looks at; every square metre always gets the same ones */
  grass3() {
    if (!this.tg) { const Q = [], N = []; for (let b = 0; b < 8; b++) { const a = b / 8 * TAU + rnd(), r = rnd() * .12, x = Math.cos(a) * r, z = Math.sin(a) * r, l = .20 + rnd() * .32, t = .06 + rnd() * .2, dx = Math.cos(a) * t, dz = Math.sin(a) * t, w = .0085, ux = -Math.sin(a) * w, uz = Math.cos(a) * w, V = [[x - ux, 0, z - uz], [x + ux, 0, z + uz], [x + dx * .35 - ux * .8, l * .6, z + dz * .35 - uz * .8], [x + dx * .35 + ux * .8, l * .6, z + dz * .35 + uz * .8], [x + dx, l, z + dz]]; for (const j of [0, 1, 2, 2, 1, 3, 2, 3, 4]) { Q.push(...V[j]); N.push(Math.cos(a) * .35, .9, Math.sin(a) * .35); } }
      const g = this.tg = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(Q, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); const A = this.ta = new T3.InstancedBufferAttribute(new Float32Array(66 * 66 * 4), 4); A.setUsage(T3.DynamicDrawUsage); g.setAttribute('iG', A); g.instanceCount = 0;
      const m = new T3.MeshStandardMaterial({ side: T3.DoubleSide, roughness: .95 }); m.name = 'grass'; m.userData.u = this.tu = { uGa: v3(), uGb: v3() }; wire(m, 'attribute vec4 iG;varying float vH,vG;', 'float gs=.55+1.1*iG.w,ga=iG.w*40.;vec3 q=position*gs;q=vec3(q.x*cos(ga)+q.z*sin(ga),q.y,q.z*cos(ga)-q.x*sin(ga));float gw=sin(uT*2.1+iG.x*.7+iG.z*.5)*.5+sin(uT*4.7+iG.x*2.3)*.25;q.xz+=vec2(.92,-.38)*q.y*q.y*(.5+2.4*uWi.y)*(1.+gw);vec3 gP=q+iG.xyz;vec3 objectNormal=normal;vH=position.y*2.6;vG=iG.w;', 'varying float vH,vG;uniform vec3 uGa,uGb;', f => f.replace('#include <color_fragment>', 'diffuseColor.rgb=mix(uGa*.35,mix(uGb*1.35,uGa*1.5,fract(vG*17.)),clamp(vH,0.,1.));')); this.tuft = new T3.Mesh(g, m); this.tuft.frustumCulled = false; this.tuft.receiveShadow = true; }
    const e = this.env; this.tu.uGa.value.set(...lin(e.g.slice(3, 6))); this.tu.uGb.value.set(...lin(e.g.slice(6, 9))); if (e.snow) { this.tu.uGa.value.set(.10, .085, .06); this.tu.uGb.value.set(.26, .21, .14); } this.tx = 1e9; this.scene.add(this.tuft);
  }
  sow(x, z) {
    const S = .66, R = 66, X = Math.round(x / S), Z = Math.round(z / S); if (Math.abs(X - this.tx) + Math.abs(Z - this.tz) < 3) return; this.tx = X; this.tz = Z; const e = this.env, L = this.landO, A = this.ta, wet = [].concat(L.river || [], L.marsh || []), dry = this.gm.userData.u.uDry.value, few = e.snow ? .22 : dry ? .20 : e.name === 'dust' ? .1 : 0; let k = 0;
    const J = P.th ? this.lie || (this.lie = [['rock1', 2, true], ['rock2', 2, true], ['thorn0', 0, false], ['thorn1', 0, false]].map(q => { const o = this.thingMesh(...q); delete this.tl[q[0] + q[1]]; return o; })) : []; for (const q of J) q.L.n = 0; const lay = (q, x, z, s, t, pg, top) => { const L2 = q.L, i = L2.room(), d = L2.a; d[i] = x; d[i + 1] = this.h3(x, z) - .02 * s; d[i + 2] = z; d[i + 3] = t * 6.283; d[i + 4] = s; d[i + 5] = t; d[i + 6] = pg; d[i + 7] = top; };
    for (let a = -R / 2; a < R / 2; a++) for (let b = -R / 2; b < R / 2; b++) { const gx = X + a, gz = Z + b, r = Math.abs(Math.sin(gx * 127.1 + gz * 311.7) * 43758.5453) % 1, r2 = Math.abs(Math.sin(gx * 269.5 + gz * 183.3) * 43758.5453) % 1, px = (gx + r - .5) * S, pz = (gz + r2 - .5) * S, r3 = J.length ? Math.abs(Math.sin(gx * 53.7 + gz * 91.3) * 43758.5453) % 1 : 1; if (r3 < .045 && !(wet.length && inSpot(wet, px, pz))) { if (r3 < .030) lay(J[r3 < .015 ? 0 : 1], px, pz, .05 + r * r * .20 + (r2 > .94 ? .16 : 0), r2, .9, 1); else if (!e.snow && r3 < .038) lay(J[r3 < .034 ? 2 : 3], px, pz, .35 + r * .6, r2, 7, .6); } const d = Air.n2(px * .055, pz * .055) * .5 + .5 - .55 * Math.exp(-((pz / 8) ** 2)) + r * .3 - few; if (d < .50 || wet.length && inSpot(wet, px, pz)) continue; A.setXYZW(k++, px, this.h3(px, pz) - .01, pz, r2 * .9 + .05); } this.tg.instanceCount = k; A.needsUpdate = true; for (const q of J) { q.g.instanceCount = q.L.n; q.o.visible = q.L.n > 0; if (q.L.n) q.L.send(); }
  }
  /* ---------- the old figures ---------- */
  clear() { for (const k in this.models) { const m = this.models[k]; for (const q of m.lod || []) { this.scene.remove(q.o); q.o.geometry.dispose(); } } this.models = {}; }
  model(id, mesh, act, low) {
    const mk = M => { const g = new T3.InstancedBufferGeometry(), b = new T3.InterleavedBuffer(new Float32Array(M.v), 14); g.setAttribute('position', new T3.InterleavedBufferAttribute(b, 3, 0)); [['aP', 3, 0], ['aN', 3, 3], ['normal', 3, 3], ['aC', 2, 9], ['aV', 3, 11]].forEach(([n, s, o]) => g.setAttribute(n, new T3.InterleavedBufferAttribute(b, s, o))); g.setIndex(new T3.BufferAttribute(new Uint16Array(M.ix), 1)); const L = list(8, 20, ['iA', 'iB', 'iC', 'iD', 'iE']); L.hang(g); g.instanceCount = 0; return { g, L, o: null }; };
    this.models[id] = { act, tris: mesh.ix.length / 3, verts: mesh.n, c: 0, mesh, low, make: mk, lod: null, skip: /^(tuft|flower|blade)$/.test(id) };
  }
  actMat(act) { return this.acts[act] || (this.acts[act] = (() => { const u = { uAct: { value: act }, uPal: this.upal || (this.upal = { value: new Float32Array(NC * 12) }), uPx: { value: PXF }, uG0: this.ug0 || (this.ug0 = v3()) }, m = oldMat(), d = shade('oldS', TOON, 'vec3 gP,gN,gC;int gK;float gA;toon(gP,gN,gC,gK,gA);'); m.userData.u = d.userData.u = u; return { m, d }; })()); }
  begin(eye, f) { this.eye = eye; this.fw = f; for (const k in this.tl) this.tl[k].L.n = 0; for (const k in this.models) { const m = this.models[k]; m.c = 0; if (m.lod) for (const q of m.lod) q.L.n = 0; } for (const k in this.crowd) for (const q of this.crowd[k]) { q.L.n = 0; if (q.S) q.S.L.n = 0; } this.nf = 0; }
  /* a rock or a tree: which of its kind stands here depends only on the place */
  thing(T1, x, y, z, yaw, sc) {
    const h = v => { const q = Math.sin(v) * 43758.5453; return q - Math.floor(q); }, s1 = h(x * 12.9898 + z * 78.233), s2 = h(x * 39.3 + z * 11.1), e = this.env, dry = this.gm.userData.u.uDry.value, bare = T1.dead ? 1 : e.snow ? .95 : dry ? .6 : e.name === 'night' ? .3 : .12, name = T1.m[s1 * T1.m.length | 0], M = P.th[name], D = Math.hypot(x - this.eye[0], y + 2 - this.eye[1], z - this.eye[2]) / Math.max(.5, sc) / (M[0].rad > 3.5 ? 2.6 : 1), l = Math.min(M.length - 1, D < 24 ? 0 : D < 62 ? 1 : 2), Q = this.tl[name + l] || this.thingMesh(name, l, !!T1.k), L = Q.L, o = L.room(), d = L.a, pg = M[l].page;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = T1.k ? s2 * 6.283 : (yaw || 0) + s2 * 6.283; d[o + 4] = sc; d[o + 5] = s2 * .97 + .01; d[o + 6] = T1.k || (pg === 0 || pg === 2 ? pg + (s2 < bare ? 1 : 0) : pg); d[o + 7] = M[l].top;
  }
  thingMesh(name, l, stone) { if (!this.tm) { const u = {}; this.tm = [leafMat(), stoneMat(), leafS(), shade('stoneS', PLACE, SET)]; } const q = P.th[name][l], g = new T3.InstancedBufferGeometry(); g.setAttribute('position', q.p); g.setAttribute('normal', q.n); g.setAttribute('aO', q.o); if (q.u) g.setAttribute('aU', q.u); g.setIndex(q.i); const L = list(16, 8, ['iA', 'iB']); L.hang(g); g.instanceCount = 0; const o = new T3.Mesh(g, this.tm[stone ? 1 : 0]); o.customDepthMaterial = this.tm[stone ? 3 : 2]; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; this.scene.add(o); const G = this.gm.userData.u.uG.value; for (const m of this.tm.slice(0, 2)) { m.userData.u.uG3.value = G[3]; m.userData.u.uG2.value = G[2]; } return this.tl[name + l] = { L, o, g }; }
  inst(id, x, y, z, yaw, ph, wa, at, gd, death, flash, sc, team, aim, seed, pan, ch, e0 = 0, e1 = 0, e2 = 0, e3 = 0) {
    const T1 = P.th && this.gm && TH[id]; if (T1) return this.thing(T1, x, y, z, yaw, sc); if (this.gm && U.tCo.value && this.stand3(id, x, y, z, yaw, sc, team, ph, flash)) return; if (this.gm && U.tCo.value && id === 'stone') return this.put3('stone3', x, y, z, yaw, { s: sc * 1.9, pitch: ph }); if (this.gm && U.tCo.value && /catapult$/.test(id)) return this.onager(x, y, z, yaw, { s: sc, c: dye3(id.includes('_') ? id.slice(0, id.lastIndexOf('_')) : 'you'), fl: flash, load: 1, tied: 1 }); if (e3 === 0 && /^(hut|ruin|wall|gate|tower|keep|ram)/.test(id)) e3 = 77;
    const m = team && this.models[id + '_r'] || this.models[id]; if (!m || m.skip) return; if (this.eye && (id === 'arrow' || id === 'bolt' || id === 'jav')) { const X = x - this.eye[0], Y = y - this.eye[1], Z = z - this.eye[2]; if (X * X + Y * Y + Z * Z < 40) return; sc *= .85; } /* nothing flies through the glass of the camera */ if (!m.lod) { m.lod = [m.make(m.mesh), m.low ? m.make(m.low) : null].filter(q => q); const M = this.actMat(m.act); for (const q of m.lod) { q.o = new T3.Mesh(q.g, M.m); q.o.customDepthMaterial = M.d; q.o.castShadow = !/^(crag)$/.test(id); q.o.receiveShadow = true; q.o.frustumCulled = false; this.scene.add(q.o); } }
    let l = 0; if (this.eye && m.lod[1]) { const X = x - this.eye[0], Y = y - this.eye[1], Z = z - this.eye[2]; if (X * X + Y * Y + Z * Z > 1000) l = 1; } const L = m.lod[l].L, o = L.room(), d = L.a; m.c++;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = yaw; d[o + 4] = ph; d[o + 5] = wa; d[o + 6] = at; d[o + 7] = gd; d[o + 8] = death; d[o + 9] = flash; d[o + 10] = sc; d[o + 11] = team; d[o + 12] = aim; d[o + 13] = seed; d[o + 14] = pan; d[o + 15] = ch; d[o + 16] = e0; d[o + 17] = e1; d[o + 18] = e2; d[o + 19] = e3;
  }
  /* ---------- people on foot ---------- */
  part(name) {
    const B = P.BE && P.BE[name.split('/')[0]], K3 = B && ((this.zoo = this.zoo || {})[name.split('/')[0]] || (this.zoo[name.split('/')[0]] = { m: [0, 1, 2, 3].map(l => manMat(l, B)), s: (() => { const d = shade('beastS', VSK(1), 'vec3 gP,gN;body(position,vec3(0.,1.,0.),gP,gN);', { BN: 2 }); d.userData.u = B.u; return d; })() }));
    return this.crowd[name] || (this.crowd[name] = P.geo[name].map((base, lod) => { const share = () => { const g = new T3.InstancedBufferGeometry(); for (const k in base.attributes) g.setAttribute(k, base.attributes[k]); g.setIndex(base.index); return g; }, mk = (mat, cast) => { const g = share(), L = list(64, 20, ONE); L.hang(g); const o = new T3.Mesh(g, mat); o.frustumCulled = false; g.instanceCount = 0; if (cast) { o.customDepthMaterial = K3 ? K3.s : this.menS; o.castShadow = true; o.onBeforeShadow = () => { g.instanceCount = L.n; }; o.onAfterShadow = () => { g.instanceCount = 0; }; } else o.receiveShadow = true; this.scene.add(o); return { g, L, o }; }, M = K3 ? K3.m[lod] : this.men[lod], q = mk(M, 0); if (lod) q.S = mk(M, 1); return q; }));
  }
  /* one man, all his pieces. W: what he wears; a: x y z yaw, row now, row before, how far between them, his number, hidden pieces, speed, size */
  man(W, a, lod, sh) { for (const p of W.p) { const C = this.part(p); if (lod >= 0) this.push(C[lod].L, W, a); if (sh) this.push(C[sh].S.L, W, a); } }
  push(L, W, a) { const o = L.room(), d = L.a; for (let i = 0; i < 11; i++) d[o + i] = a[i]; d[o + 11] = a[11] || 0; d[o + 12] = W.c1[0]; d[o + 13] = W.c1[1]; d[o + 14] = W.c1[2]; d[o + 15] = W.t; d[o + 16] = W.c2[0]; d[o + 17] = W.c2[1]; d[o + 18] = W.c2[2]; d[o + 19] = W.s; }
  /* the standard in his hand */
  flag(W, x, y, z) {
    let F = this.flags[this.nf]; if (!F) { const u = { uB: { value: new T3.Vector4() } }, m = new T3.MeshStandardMaterial({ side: T3.DoubleSide, roughness: .9 }); m.name = 'flag'; m.userData.u = u; wire(m, 'uniform vec4 uB;', 'vec3 q=position;float k=q.x;float fa=uB.w,wv=sin(uT*4.6-k*4.2+uB.x)*.16+sin(uT*7.9-k*8.+q.y*3.)*.05;vec3 gP=vec3(uB.x+cos(fa)*k*.92-sin(fa)*wv*k,uB.y+q.y-k*k*.16*(1.-uWi.y),uB.z-sin(fa)*k*.92-cos(fa)*wv*k);vec3 objectNormal=normalize(vec3(sin(fa),.1,cos(fa))+vec3(cos(fa),0.,-sin(fa))*cos(uT*4.6-k*4.2+uB.x)*.5);', '', f => f.replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*vec3(2.6,1.5,.75)*(.06+pow(max(dot(normalize(vW-cameraPosition),uSun),0.),2.))*.5;\n#include <opaque_fragment>')); const g = new T3.PlaneGeometry(1.35, 1.8, 12, 8); g.translate(.675, -.9, 0); const o = new T3.Mesh(g, m), pm = new T3.MeshStandardMaterial({ color: 0x2a1b10, roughness: .8 }); pm.name = 'pole'; pm.userData.u = u; wire(pm, 'uniform vec4 uB;', 'vec3 gP=position+uB.xyz;vec3 objectNormal=normal;'); const p = new T3.Mesh(new T3.CylinderGeometry(.024, .032, 4.6, 7), pm); p.geometry.translate(0, -2.1, 0); o.frustumCulled = p.frustumCulled = false; this.scene.add(o, p); F = this.flags[this.nf] = { u: u.uB.value, o, p, m, k: null }; }
    this.nf++; const k = W.c1.join() + W.s; if (F.k !== k) { F.k = k; F.m.map = this.cloth(W, k); F.m.needsUpdate = true; } F.u.set(x, y, z, .38); F.o.visible = F.p.visible = true;
  }
  cloth(W, k) {
    const M = this.cloths || (this.cloths = {}); if (M[k]) return M[k]; const c = document.createElement('canvas'); c.width = 192; c.height = 256; const g = c.getContext('2d'), rgb = (q, f) => 'rgb(' + q.map(v => Math.round(255 * Math.pow(clamp(v * f, 0, 1), 1 / 2.2))).join() + ')', li = '#a89c80'; g.fillStyle = rgb(W.c1, .62); g.fillRect(0, 0, 192, 256); g.strokeStyle = g.fillStyle === li ? '#222' : li; g.lineWidth = 9; g.strokeRect(13, 13, 166, 230); g.lineWidth = 13; g.beginPath(); const s = W.s;
    if (s === 2 || s === 3) for (const x of [66, 98, 130]) { g.moveTo(x - 14, 176); g.lineTo(x + 14, 82); } else if (s === 4) for (const [x, y] of [[96, 84], [62, 150], [130, 150]]) { g.moveTo(x + 14, y); g.arc(x, y, 14, 0, TAU); } else if (s === 5) for (const y of [100, 134, 168]) { g.moveTo(44, y); g.bezierCurveTo(78, y - 34, 114, y + 34, 148, y); } else { g.moveTo(34, 170); g.lineTo(80, 92); g.lineTo(104, 132); g.lineTo(122, 106); g.lineTo(158, 170); } g.stroke(); let q = 5; const r = () => (q = q * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,235,200'},${r() * .07})`; g.fillRect(r() * 192, r() * 256, 2 + r() * 16, 1 + r() * 3); } const t = M[k] = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  /* everybody who was pushed goes to the graphics card */
  flush() { for (const k in this.tl) { const q = this.tl[k]; q.o.visible = q.L.n > 0; q.g.instanceCount = q.L.n; if (q.L.n) q.L.send(); } for (const id in this.models) { const m = this.models[id]; if (m.lod) for (const q of m.lod) { q.o.visible = q.L.n > 0; q.g.instanceCount = q.L.n; if (q.L.n) q.L.send(); } } for (const id in this.crowd) for (const q of this.crowd[id]) { q.o.visible = q.L.n > 0; q.g.instanceCount = q.L.n; if (q.L.n) q.L.send(); if (q.S) { q.S.o.visible = q.S.L.n > 0; if (q.S.L.n) q.S.L.send(); } } for (let i = this.nf; i < this.flags.length; i++) this.flags[i].o.visible = this.flags[i].p.visible = false; }
  /* ---------- one picture ---------- */
  beginPost() { const T = this.T, w = this.cv.width, h = this.cv.height; T.resetState(); if (this.W !== w || this.Hh !== h) { this.W = w; this.Hh = h; T.setSize(w, h, false); } T.setRenderTarget(null); T.setViewport(0, 0, w, h); T.state.buffers.depth.setMask(true); this.marks = null; return true; }
  endPost() { }
  skyPass() { }
  ground(cam, line) { this.gm.userData.u.uLine.value = line; }
  fxPass(cam, arr, n, flat) { if (flat && !this.done) { this.marks = [arr, n]; return; } if (!n) return; const gl = this.gl; this.T.resetState(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.cv.width, this.cv.height); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); super.fxPass(cam, arr, n, flat); gl.bindVertexArray(null); }
  toonAll(cam) {
    const T = this.T, C = this.cam, e = this.env, k = this.day, D = cam.d || 26, o = cam.T || cam.eye; const r = cam.right, u = cam.up, f = cam.f, E = cam.eye; C.matrixWorld.set(r[0], u[0], -f[0], E[0], r[1], u[1], -f[1], E[1], r[2], u[2], -f[2], E[2], 0, 0, 0, 1); C.matrixWorldInverse.copy(C.matrixWorld).invert(); C.projectionMatrix.fromArray(cam.vp).multiply(C.matrixWorld); C.projectionMatrixInverse.copy(C.projectionMatrix).invert(); C.position.set(...E);
    U.uT.value = e.t; U.uWi.value.set(Air.way(e.t), Air.gust(e.t)); U.uThick.value = k.thick * (k.stars ? .8 : .62) * Math.pow(Math.min(1, 24 / D), .7); const lum = c => c[0] + c[1] + c[2], a = clamp(lum(e.sun) / lum(this.base[0]), 0, 1), b = clamp(lum(e.shade) / lum(this.base[1]), 0, 1); T.toneMappingExposure = k.exp * (k.stars ? 1.04 : .90); this.sun.intensity = k.sun[3] * a; this.hemi.intensity = k.amb * b; this.scene.environmentIntensity = k.env * b; this.fill.intensity = (k.stars ? .35 : 1.5 + clamp((D - 24) / 26, 0, 1) * 1.3) * b * Math.min(1, k.amb / 1.6);
    const L = this.L3, H = clamp(D * .95 + 6, 22, 64), t = H * 2 / 2048, X = V3.norm(V3.cross([0, 1, 0], L)), Y = V3.cross(L, X), px = Math.round(V3.dot(o, X) / t) * t - V3.dot(o, X), py = Math.round(V3.dot(o, Y) / t) * t - V3.dot(o, Y), c = [0, 1, 2].map(i => o[i] + X[i] * px + Y[i] * py), s = this.sun; s.target.position.set(...c); s.position.set(c[0] + L[0] * 110, c[1] + L[1] * 110, c[2] + L[2] * 110); const sc = s.shadow.camera; if (this.sH !== H) { this.sH = H; Object.assign(sc, { left: -H, right: H, top: H, bottom: -H, near: 5, far: 260 }); sc.updateProjectionMatrix(); s.shadow.normalBias = .02 + t * 1.1; s.shadow.bias = -.0005; } this.fill.target.position.set(...o); this.fill.position.set(E[0], E[1] + D * .45, E[2]);
    const fr = U.uFir.value, LO = this.landO; (LO.fire || []).concat(LO.glow || []).slice(0, 4).concat([0, 0, 0, 0]).slice(0, 4).forEach((m, i) => m ? fr[i].set(m.x, m.z, m.r || K.F.dark[1], (m.w || 1) * (e.glow || .35) * (k.stars ? 8 : k === DAY.dusk ? 3.2 : 1.1) * (1.45 * Air.flame(e.t, i + 1) - .40)) : fr[i].set(0, 0, 0, 0)); U.uFiY.value.set(...[0, 1, 2, 3].map(i => { const m = (LO.fire || []).concat(LO.glow || [])[i]; return m ? landH(LO, m.x, m.z) : 0; })); if (this.upal && this.pal && this.palO !== this.pal) { this.palO = this.pal; this.upal.value.set(this.pal); } if (this.ug0) this.ug0.value.set(e.g[0], e.g[1], e.g[2]);
    this.flush();
    this.sow(o[0] + (E[0] - o[0]) * .4, o[2] + (E[2] - o[2]) * .4); this.tuft.visible = D < 48; if ((this.odd ^= 1) || this.every || this.again) T.shadowMap.needsUpdate = true; this.again = 0; { const F = this.fl; F.begin(r, u); for (const q of this.fires3 || []) F.put(...q); F.end(); } T.render(this.scene, C); if (this.marks) { this.done = 1; const [arr, n] = this.marks; this.fxPass(cam, arr, n, true); this.done = 0; this.marks = null; }
  }
}

/* ---------- what men have built (since 24 Dec 2026): stone thrower, tents, huts, walls, gates. Made here out of single beams, ropes, stones and cloths, with the photographed surfaces of tCo.
   Measures as in engine/fields.js: 1 = 75 cm, a man is 2.5 high. Every thing is a recipe (Kit => ...), made once in a fine (q = 1) and once in a coarse way (q = 0) the first time somebody sees it ---------- */
const S3 = { // surface: layer of tCo, how many times a metre, colour (light), how rough, metal (-1: the colour of the side)
  oak: [11, .9, [.165, .108, .064], .84, 0], pale: [11, .9, [.30, .215, .130], .86, 0], old: [11, .9, [.150, .132, .108], .92, 0], plank: [4, .5, [.200, .128, .073], .80, 0], grey: [4, .5, [.185, .165, .140], .92, 0], rope: [14, 2.0, [.300, .222, .122], .95, 0], iron: [15, 1.6, [.090, .088, .086], .44, .85], hide: [15, .9, [.150, .086, .046], .66, 0],
  linen: [14, 1.7, [.46, .39, .285], .98, 0], felt: [14, .9, [.37, .325, .255], .98, 0], dark: [14, 1.2, [.050, .042, .036], .98, 0], team: [14, 1.8, [1, 1, 1], .98, -1], rock: [3, .50, [.255, .232, .205], .92, 0], mud: [0, .42, [.315, .228, .146], .95, 0], brick: [1, .40, [.300, .208, .132], .95, 0], cut: [2, .36, [.265, .236, .196], .84, 0], earth: [10, .55, [.185, .132, .086], .98, 0], reed: [5, .95, [.330, .245, .132], .95, 0], straw: [5, 1.6, [.42, .32, .16], .95, 0], black: [15, 1, [.010, .009, .008], .96, 0], clay: [15, 1.3, [.36, .19, .10], .7, 0], coal: [9, 1.4, [.030, .027, .026], .95, 0]
};
class Kit {
  constructor(q, g = .15) { this.t0 = Date.now(); this.q = q; this.g = g; this.p = []; this.n = []; this.u = []; this.c = []; this.m = []; this.i = []; this.sd = 77; this.T = null; }
  r() { return (this.sd = this.sd * 16807 % 2147483647) / 2147483647; }
  j(a) { return (this.r() - .5) * 2 * a; }
  /* what is made inside fn stands at `at`, turned by [rx, ry, rz] */
  put(at, [x, y, z], fn) { const o = this.T, [a, b, c, d, e, f] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)], r2 = [b * f, b * e, a], r0 = [e, -f, 0], m = [r0.map((q, i) => c * q + d * r2[i]), [a * f, a * e, -b], r0.map((q, i) => c * r2[i] - d * q)], mul = (A, p) => A.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]); this.T = { m: o ? o.m.map(r => [0, 1, 2].map(i => r[0] * m[0][i] + r[1] * m[1][i] + r[2] * m[2][i])) : m, t: o ? V3.add(mul(o.m, at), o.t) : at }; fn(this); this.T = o; return this; }
  turned(p) { return this.T.m.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]); }
  v(p, n, u, v, M, ao = 1, sw = 0) { if (this.T) { p = V3.add(this.turned(p), this.T.t); n = this.turned(n); } const s = .75 * M[1], c = M[2]; this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.u.push(u * s, v * s); this.c.push(c[0], c[1], c[2], ao); this.m.push(M[0], M[3], M[4], sw); return this.p.length / 3 - 1; }
  /* a beam from a to b, w wide and h high, hewn by hand: soft edges, never quite straight. o.up: which way is high, o.w: how uneven, o.end: what one sees where it is cut */
  beam(a, b, w, h, M, o = {}) {
    M = S3[M] || M; const E = S3[o.end] || (M === S3.oak ? S3.pale : M), q = this.q, d0 = V3.sub(b, a), len = Math.hypot(...d0), d = V3.mul(d0, 1 / len), up = o.up || (Math.abs(d[1]) > .9 ? [0, 0, 1] : [0, 1, 0]), s = V3.norm(V3.cross(up, d)), t = V3.cross(d, s), n = q ? clamp(Math.round(len / 1.1), 1, 6) : 1, wb = q ? (o.w === undefined ? .035 : o.w) * Math.min(w, h) : 0, bv = q ? Math.min(w, h) * (o.bv === undefined ? .13 : o.bv) : 0, k1 = o.k1 || 1, off = this.r() * 9;
    const R = []; for (let k = 0; k <= n; k++) { const f = k / n, g = 1 + (k1 - 1) * f; R.push({ c: V3.add(V3.add(V3.add(a, V3.mul(d0, f)), V3.mul(s, this.j(wb))), V3.mul(t, this.j(wb))), w: w / 2 * g * (1 + this.j(wb)), h: h / 2 * g * (1 + this.j(wb)), v: f * len + off }); }
    const F = [[s, t, 'w', 'h'], [t, V3.mul(s, -1), 'h', 'w'], [V3.mul(s, -1), V3.mul(t, -1), 'w', 'h'], [V3.mul(t, -1), s, 'h', 'w']], id = F.map(([N, D, x, y], f) => R.map(r => [-1, 1].map(e => this.v(V3.add(V3.add(r.c, V3.mul(N, r[x])), V3.mul(D, (r[y] - bv) * e)), N, (f & 1 ? w : 0) + (f > 1 ? w + h : 0) + r[y] * e + off, r.v, M))));
    for (let f = 0; f < 4; f++) for (let k = 0; k < n; k++) { const A = id[f], B = id[(f + 1) % 4]; this.i.push(A[k][0], A[k][1], A[k + 1][1], A[k][0], A[k + 1][1], A[k + 1][0]); if (bv) this.i.push(A[k][1], B[k][0], B[k + 1][0], A[k][1], B[k + 1][0], A[k + 1][1]); }
    if (!o.open) for (const [r, sg] of [[R[0], -1], [R[n], 1]]) { const c = []; for (let f = 0; f < 4; f++) { const [N, D, x, y] = F[f]; for (const e of bv ? [-1, 1] : [-1]) { const w0 = N === s || f === 2 ? 0 : 0, p = V3.add(V3.add(r.c, V3.mul(N, r[x] - w0)), V3.mul(D, (r[y] - bv) * e)); c.push(this.v(p, V3.mul(d, sg), V3.dot(V3.sub(p, r.c), s) + 3, V3.dot(V3.sub(p, r.c), t), E, .9)); } } for (let k = 1; k < c.length - 1; k++) sg > 0 ? this.i.push(c[0], c[k], c[k + 1]) : this.i.push(c[0], c[k + 1], c[k]); }
    return this;
  }
  /* a block: x y z = its middle */
  box(x, y, z, sx, sy, sz, M, o = {}) { const m = Math.max(sx, sy, sz); return sx === m ? this.beam([x - sx / 2, y, z], [x + sx / 2, y, z], sz, sy, M, o) : sz === m ? this.beam([x, y, z - sz / 2], [x, y, z + sz / 2], sx, sy, M, o) : this.beam([x, y - sy / 2, z], [x, y + sy / 2, z], sx, sz, M, Object.assign({ up: [0, 0, 1] }, o)); }
  /* round along a line of points: trunks, poles, ropes. o.f(angle, metres along) = how the outline swells, o.tip: sharpened end of this length */
  tube(P0, r, M, o = {}) {
    M = S3[M] || M; const seg = this.q ? o.seg || 9 : o.seg0 || 5, rr = i => typeof r === 'function' ? r(i / (P0.length - 1)) : r, W = seg + 1, id = []; let l = o.off === undefined ? this.r() * 9 : o.off, u = null; const f = o.f;
    P0.forEach((p, i) => { const a = P0[Math.max(0, i - 1)], b = P0[Math.min(P0.length - 1, i + 1)], d = V3.norm(V3.sub(b, a)); if (!u) u = V3.norm(Math.abs(d[1]) > .9 ? V3.cross(d, [0, 0, 1]) : V3.cross([0, 1, 0], d)); u = V3.norm(V3.sub(u, V3.mul(d, V3.dot(u, d)))); const v = V3.cross(d, u), R = rr(i); if (i) l += Math.hypot(...V3.sub(p, P0[i - 1])); const row = []; for (let k = 0; k <= seg; k++) { const t = k / seg * TAU, N = V3.add(V3.mul(u, Math.cos(t)), V3.mul(v, Math.sin(t))), g = f ? f(t, l) : 1; row.push(this.v(V3.add(p, V3.mul(N, R * g)), N, t * Math.max(.06, rr(0)) + l * 0, l, M, f ? clamp(.35 + .75 * (g - .8) / .2, .35, 1) : 1, o.sw || 0)); } id.push(row); });
    for (let i = 0; i < id.length - 1; i++) for (let k = 0; k < seg; k++) this.i.push(id[i][k], id[i][k + 1], id[i + 1][k + 1], id[i][k], id[i + 1][k + 1], id[i + 1][k]);
    if (o.cap !== 0) for (const [i, sg] of [[0, -1], [P0.length - 1, 1]]) { const R = rr(i); if (R < .012) continue; const a = P0[Math.max(0, i - 1)], b = P0[Math.min(P0.length - 1, i + 1)], d = V3.mul(V3.norm(V3.sub(b, a)), sg), E = S3[o.end] || M, c = [], b0 = id[i][0] * 3; for (let k = 0; k < seg; k++) { const j = id[i][k] * 3, T = this.T; this.T = null; c.push(this.v([this.p[j], this.p[j + 1], this.p[j + 2]], [0, 1, 0], Math.cos(k / seg * TAU) * R, Math.sin(k / seg * TAU) * R, E, .92)); this.T = T; const n3 = T ? this.turned(d) : d; const z = c[k] * 3; for (let e = 0; e < 3; e++) this.n[z + e] = n3[e]; } for (let k = 1; k < seg - 1; k++) sg > 0 ? this.i.push(c[0], c[k], c[k + 1]) : this.i.push(c[0], c[k + 1], c[k]); }
    return this;
  }
  /* a trunk: a little crooked, with the marks of the axe; o.tip = sharpened */
  log(a, b, r0, r1, M = 'oak', o = {}) { const n = this.q ? o.n || 4 : 1, P = [], d = V3.sub(b, a), L = Math.hypot(...d), w = this.q ? r0 * .16 : 0, ph = this.r() * 6; for (let i = 0; i <= n; i++) P.push(V3.add(V3.add(a, V3.mul(d, i / n)), i && i < n ? [this.j(w), this.j(w), this.j(w)] : [0, 0, 0])); const f = this.q ? (t, l) => 1 + .05 * Math.sin(t * 3 + ph + l * .7) + .035 * Math.sin(t * 5 - ph + l * 1.9) : null; this.tube(P, k => r0 + (r1 - r0) * k, M, { seg: o.seg || 9, seg0: o.seg0 || 5, f, end: o.end || 'pale', cap: o.tip ? 0 : 1 }); if (o.tip) { const e = V3.add(b, V3.mul(d, o.tip / L)); this.tube([b, V3.add(b, V3.mul(d, o.tip * .55 / L)), e], k => r1 * [1, .55, .03][Math.round(k * 2)], 'pale', { seg: this.q ? 7 : 5, cap: 0 }); } return this; }
  /* a rope: strands that wind around each other */
  rope(P, r, M = 'rope', o = {}) { if (!this.q) return this.tube(P, r, M, { seg0: 3, cap: 0 }); const Q = [], st = Math.max(r * .9, o.st || .05); for (let i = 0; i < P.length - 1; i++) { const L = Math.hypot(...V3.sub(P[i + 1], P[i])), n = Math.max(1, Math.round(L / st)); for (let k = 0; k < n; k++) Q.push(V3.add(P[i], V3.mul(V3.sub(P[i + 1], P[i]), k / n))); } Q.push(P[P.length - 1]); const z = o.z || 3, tw = (o.tw || .55) / r; return this.tube(Q, r, M, { seg: o.seg || z * 2 + 1, f: (t, l) => 1 - .20 * (.5 + .5 * Math.cos(t * z - l * tw)), cap: o.cap ? 1 : 0, sw: o.sw }); }
  /* rope wound around something straight from a to b (its radius R) */
  coil(a, b, R, r, M = 'rope') { const d = V3.sub(b, a), L = Math.hypot(...d), x = V3.mul(d, 1 / L); if (!this.q) return this.tube([a, b], R + r, M, { cap: 0, seg0: 6 }); const u = V3.norm(Math.abs(x[1]) > .9 ? V3.cross(x, [0, 0, 1]) : V3.cross([0, 1, 0], x)), v = V3.cross(x, u), N = Math.max(1, Math.round(L / (r * 1.85))), P = []; for (let i = 0; i <= N * 9; i++) { const t = i / 9 * TAU; P.push(V3.add(V3.add(a, V3.mul(d, i / (N * 9))), V3.add(V3.mul(u, Math.cos(t) * (R + r * .6)), V3.mul(v, Math.sin(t) * (R + r * .6))))); } return this.tube(P, r, M, { seg: 5, cap: 0 }); }
  /* turned around the upright line of this place: P = [radius, height] from below to above. o.f(angle, i): radius times this */
  turn(P, M, o = {}) {
    const n = this.q ? o.n || 18 : o.n0 || 8, Mt = i => S3[(o.m || {})[i]] || S3[M] || M; let l = 0; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, N = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], nb = (j, k) => { const c = P[j], e = P[k]; if (!c || !e) return N; const l2 = Math.hypot(e[0] - c[0], e[1] - c[1]) || 1e-6, M2 = [(e[1] - c[1]) / l2, -(e[0] - c[0]) / l2]; if (M2[0] * N[0] + M2[1] * N[1] < .62) return N; const s = [M2[0] + N[0], M2[1] + N[1]], h = Math.hypot(...s); return [s[0] / h, s[1] / h]; }, n0 = nb(i - 1, i), n1 = nb(i + 1, i + 2), Rm = Math.max(a[0], b[0], .05), row = [[a, n0, l], [b, n1, l + L]].map(([p, q, v], e) => { const o2 = []; for (let k = 0; k <= n; k++) { const t = k / n * TAU, s = Math.sin(t), c = Math.cos(t), g = o.f && this.q ? o.f(t, i + e) : 1; o2.push(this.v([s * p[0] * g, p[1], c * p[0] * g], [s * q[0], q[1], c * q[0]], o.flat ? s * p[0] : t * Rm, o.flat ? c * p[0] : v, Mt(i), 1, o.sw ? o.sw(i + e) : 0)); } return o2; }); for (let k = 0; k < n; k++) this.i.push(row[0][k], row[0][k + 1], row[1][k + 1], row[0][k], row[1][k + 1], row[1][k]); l += L; } return this;
  }
  /* a stone: nothing on it is round */
  ball(x, y, z, a, b, c, M = 'rock', o = {}) { M = S3[M] || M; const n = this.q ? o.n || 10 : 6, m = this.q ? o.n2 || 7 : 4, id = [], k0 = o.k === undefined ? .16 : o.k, s = this.r() * 50, W = n + 1; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const t = (i % n) / n * TAU, f = j / m * Math.PI, N = [Math.sin(f) * Math.sin(t), -Math.cos(f), Math.sin(f) * Math.cos(t)], g = 1 + k0 * Air.n2(N[0] * 1.7 + s, N[1] * 1.7 + N[2] * 1.3 + s) + k0 * .4 * Air.n2(N[0] * 4 + s, N[2] * 4 - N[1] * 3); id.push(this.v([x + N[0] * a * g, y + N[1] * b * g, z + N[2] * c * g], N, i / n * TAU * a, f * b, M)); } this.weld(id[0], id.length, () => { for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const q = id[0] + j * W + i; this.i.push(q, q + 1, q + W + 1, q, q + W + 1, q + W); } }); return this; }
  /* the light follows the real shape: normals out of the triangles that fn makes, points at the same place share theirs */
  weld(b, n, fn) { const i0 = this.i.length; fn(); const K0 = new Map(), key = q => Math.round(this.p[q * 3] * 400) + ',' + Math.round(this.p[q * 3 + 1] * 400) + ',' + Math.round(this.p[q * 3 + 2] * 400), at = q => { const k = key(q); let a = K0.get(k); if (!a) K0.set(k, a = [0, 0, 0]); return a; }; for (let t = i0; t < this.i.length; t += 3) { const Q = [this.i[t], this.i[t + 1], this.i[t + 2]], P = Q.map(q => [this.p[q * 3], this.p[q * 3 + 1], this.p[q * 3 + 2]]), c = V3.cross(V3.sub(P[1], P[0]), V3.sub(P[2], P[0])); for (const q of Q) { const a = at(q); a[0] += c[0]; a[1] += c[1]; a[2] += c[2]; } } for (let q = b; q < b + n; q++) { const a = at(q), l = Math.hypot(...a) || 1; for (let e = 0; e < 3; e++) this.n[q * 3 + e] = a[e] / l; } }
  /* cloth, hide, felt: f(u, v) = where this piece of it lies. sw(u, v): how much the wind moves it */
  cloth(f, nu, nv, M, o = {}) { M = S3[M] || M; if (!this.q) { nu = Math.max(1, Math.round(nu / 2.5)); nv = Math.max(1, Math.round(nv / 2.5)); } const id = [], W = nu + 1, G = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) G.push(f(i / nu, j / nv)); const len = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = j * W + i, u = i ? len[q - 1][0] + Math.hypot(...V3.sub(G[q], G[q - 1])) : 0, v = j ? len[q - W][1] + Math.hypot(...V3.sub(G[q], G[q - W])) : 0; len.push([u, v]); id.push(this.v(G[q], [0, 1, 0], u, v, typeof o.m === 'function' ? S3[o.m(i / nu, j / nv)] : M, o.ao ? o.ao(i / nu, j / nv) : 1, o.sw ? o.sw(i / nu, j / nv) : 0)); } this.weld(id[0], id.length, () => { for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = id[0] + j * W + i; this.i.push(q, q + 1, q + W + 1, q, q + W + 1, q + W); } }); return this; }
  /* mud: a block that stands on the ground, worn round by rain and hands. y: its foot; o.top(x, z): how much of the height is left there */
  adobe(x, y, z, sx, sy, sz, M = 'mud', o = {}) {
    M = S3[M] || M; const h = [sx / 2, sy / 2, sz / 2], r = Math.min(o.r === undefined ? .20 : o.r, h[0] * .9, h[2] * .9, sy * .6), am = o.am === undefined ? .075 : o.am, tp = o.taper || 0, cell = this.q ? o.cell || .62 : 1.9, sd = this.r() * 40, b0 = this.p.length / 3, G = [], n2 = (a, b) => Air.n2(a, b);
    for (const [a, b, c, sg] of [[0, 1, 2, 1], [0, 1, 2, -1], [2, 1, 0, 1], [2, 1, 0, -1], [0, 2, 1, 1]]) { const na = Math.max(1, Math.round(2 * h[a] / cell)), nb = Math.max(1, Math.round(2 * h[b] / cell)), id = []; for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) { const p = [0, 0, 0]; p[a] = (i / na * 2 - 1) * h[a]; p[b] = (j / nb * 2 - 1) * h[b]; p[c] = sg * h[c]; const q = p.map((v, k) => clamp(v, r - h[k], h[k] - r)); if (p[1] < h[1] - r) q[1] = p[1]; const e = V3.sub(p, q), l = Math.hypot(...e); let w = l > 1e-5 && this.q ? V3.add(q, V3.mul(e, r / l)) : p.slice(); const f = (w[1] + h[1]) / sy; w[0] *= 1 - tp * f; w[2] *= 1 - tp * f; if (o.top) w[1] = (w[1] + h[1]) * o.top(w[0], w[2]) - h[1]; const X = x + w[0], Y = w[1] + h[1], Z = z + w[2], A = am * Math.min(1, .35 + Y); w = [X + n2(Y * .8 + sd, Z * .7) * A + n2(Y * 2.1, Z * 2.3 + sd) * A * .4, y + Y + (Y > .05 ? n2(X * .7 + sd, Z * .8) * A * .9 : -.05), Z + n2(X * .7 + sd, Y * .8 + 9) * A + n2(X * 2.2, Y * 2.1 + sd) * A * .4]; id.push(this.v(w, [0, 1, 0], p[a] + sd, p[b] + (c === 1 ? sd : 0), c === 1 && o.roof ? S3[o.roof] : M)); } const flip = (c === 2 ? 1 : -1) * sg < 0; G.push([id, na, nb, flip]); }
    this.weld(b0, this.p.length / 3 - b0, () => { for (const [id, na, nb, flip] of G) for (let j = 0; j < nb; j++) for (let i = 0; i < na; i++) { const q = j * (na + 1) + i, [A, B, C, D] = [id[q], id[q + 1], id[q + na + 2], id[q + na + 1]]; flip ? this.i.push(A, C, B, A, D, C) : this.i.push(A, B, C, A, C, D); } }); return this;
  }
  /* small things that lie about where people live */
  jar(x, y, z, s = 1, M = 'clay') { return this.put([x, y, z], [this.j(.05), this.r() * 6, this.j(.05)], () => this.turn([[.02, 0], [.20, .02], [.37, .28], [.35, .54], [.17, .80], [.15, .92], [.20, .98], [.15, .97], [.02, .7]].map(q => q.map(v => v * s)), M, { n: 14, n0: 6 })); }
  sack(x, y, z, s = 1, M = 'linen') { return this.ball(x, y + .28 * s, z, .42 * s, .33 * s, .36 * s, M, { k: .12, n: 12, n2: 8 }); }
  wood(x, y, z, L, yaw, n = 9) { return this.put([x, y, z], [0, yaw, 0], () => { let i = 0; for (let j = 0; i < n; j++) for (let k = 0; k < 4 - j && i < n; k++, i++) { const r = .10 + this.r() * .03; this.log([-L / 2 + this.j(.08), .11 + j * .19, (k + j / 2) * .23 - .35], [L / 2 + this.j(.08), .11 + j * .19, (k + j / 2) * .23 - .35], r, r, 'old', { n: 1, seg: 7 }); } }); }
  peg(a, b, r = .022) { const d = V3.norm(V3.sub(b, a)); this.rope([a, V3.add(V3.mul(V3.add(a, b), .5), [0, -.10, 0]), b], r); return this.beam(V3.add(b, [-d[0] * .06, -.12, -d[2] * .06]), V3.add(b, [d[0] * .10, .22, d[2] * .10]), .07, .06, 'old'); }
  door(x, y, z, w, h, open = .5) { const d = .10; this.box(x, y + h / 2, z - .02, w, h, .05, 'black', { w: 0, bv: 0 }); for (const s of [-1, 1]) this.beam([x + s * (w / 2 + .08), y, z + .04], [x + s * (w / 2 + .08), y + h + .1, z + .04], .19, .24, 'oak'); this.beam([x - w / 2 - .34, y + h + .16, z + .05], [x + w / 2 + .34, y + h + .16, z + .05], .30, .22, 'oak'); return this.put([x - w / 2, y + .05, z + .06], [0, -open, 0], () => { for (let i = 0; i < 4; i++) this.beam([w * (i + .5) / 4, 0, 0], [w * (i + .5) / 4, h - .08, 0], w / 4 * .95, .07, i & 1 ? 'plank' : 'grey', { up: [0, 0, 1] }); for (const q of [.22, .78]) this.beam([.03, h * q, .055], [w - .03, h * q, .055], .05, .15, 'oak'); }); }
  /* where little light gets in: short looks from every point into the room around it, through a coarse grid of what is there */
  shadeIn(far = 1.5) {
    const g = this.g, p = this.p, N = p.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < p.length; i++) { const k = i % 3; if (p[i] < lo[k]) lo[k] = p[i]; if (p[i] > hi[k]) hi[k] = p[i]; } for (let k = 0; k < 3; k++) { lo[k] -= g; hi[k] += g; } const D = [0, 1, 2].map(k => Math.ceil((hi[k] - lo[k]) / g) + 1); if (D[0] * D[1] * D[2] > 4e6) return; const V = new Uint8Array(D[0] * D[1] * D[2]), at = (x, y, z) => { const a = (x - lo[0]) / g | 0, b = (y - lo[1]) / g | 0, c = (z - lo[2]) / g | 0; return a < 0 || b < 0 || c < 0 || a >= D[0] || b >= D[1] || c >= D[2] ? -1 : a + D[0] * (b + D[1] * c); };
    for (let t = 0; t < this.i.length; t += 3) { const [a, b, c] = [this.i[t] * 3, this.i[t + 1] * 3, this.i[t + 2] * 3], L = Math.max(Math.hypot(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]), Math.hypot(p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]), Math.hypot(p[c] - p[b], p[c + 1] - p[b + 1], p[c + 2] - p[b + 2])), n = Math.min(60, Math.ceil(L / g * 1.2)); for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v, q = at(p[a] * w + p[b] * u + p[c] * v, p[a + 1] * w + p[b + 1] * u + p[c + 1] * v, p[a + 2] * w + p[b + 2] * u + p[c + 2] * v); if (q >= 0) V[q] = 1; } }
    const R = []; for (let i = 0; i < 14; i++) { const y = 1 - (i + .5) / 14 * .86, r = Math.sqrt(1 - y * y), t = i * 2.39996; R.push([Math.cos(t) * r, y, Math.sin(t) * r]); } const ns = Math.ceil(far / g);
    for (let i = 0; i < N; i++) { const n = [this.n[i * 3], this.n[i * 3 + 1], this.n[i * 3 + 2]], u = V3.norm(Math.abs(n[1]) > .9 ? [1, 0, 0] : V3.cross([0, 1, 0], n)), v = V3.cross(n, u); let o = 0, w = 0; for (const d of R) { const x = u[0] * d[0] + n[0] * d[1] + v[0] * d[2], y = u[1] * d[0] + n[1] * d[1] + v[1] * d[2], z = u[2] * d[0] + n[2] * d[1] + v[2] * d[2]; w += d[1]; for (let k = 1.9; k < ns; k += 1) { const l = k * g, q = at(p[i * 3] + x * l, p[i * 3 + 1] + y * l, p[i * 3 + 2] + z * l), low = this.air ? false : p[i * 3 + 1] + y * l < 0; if (low || q >= 0 && V[q]) { o += d[1] * (1 - l / far) * (low ? .55 : 1); break; } } } this.c[i * 4 + 3] *= clamp(1.06 - o / w * 1.25, .16, 1); }
  }
  geo() { this.shadeIn(this.far); const g = new T3.InstancedBufferGeometry(), A = (n, a, k) => g.setAttribute(n, new T3.BufferAttribute(new Float32Array(a), k)); A('position', this.p, 3); A('normal', this.n, 3); A('aU', this.u, 2); A('aC', this.c, 4); A('aM', this.m, 4); g.setIndex(new T3.BufferAttribute(new (this.p.length / 3 > 65535 ? Uint32Array : Uint16Array)(this.i), 1)); return g; }
}

/* the recipes. f: from how far away the coarse one is enough, air: it does not stand on the ground */
const BU = {
  /* ---- the stone thrower ("wild ass": one arm in a rope of sinew). It shoots to +z ---- */
  onager: { f: 34, g: .13, mk: k => {
    for (const s of [-1, 1]) {
      k.beam([.80 * s, .80, -2.45], [.80 * s, .80, 1.95], .30, .42, 'oak'); for (const z of [-2.05, -.72, -.05, .74, 1.62]) k.beam([.80 * s, .80, z - .055], [.80 * s, .80, z + .055], .345, .465, 'iron', { w: 0, bv: .06 });
      if (k.q) for (const z of [-2.05, -.72, -.05, .74, 1.62]) for (const y of [.68, .92]) k.ball(.977 * s, y, z, .028, .028, .028, 'iron', { n: 5, n2: 3, k: 0 });
      k.beam([.60 * s, .92, .98], [.56 * s, 2.72, .80], .25, .30, 'oak'); k.beam([.62 * s, .98, 1.80], [.58 * s, 2.22, 1.00], .17, .20, 'oak'); k.beam([.62 * s, .98, -.62], [.58 * s, 2.02, .66], .17, .20, 'oak');
      k.coil([.585 * s, 2.06, .862], [.575 * s, 2.34, .835], .20, .034); k.beam([.60 * s, 1.0, -1.75], [.60 * s, 1.52, -1.75], .15, .34, 'oak');
      /* the irons that hold the sinew, and the bars it is wound up with */
      k.put([.965 * s, .86, .35], [0, 0, -s * Math.PI / 2], () => k.turn([[.34, -.02], [.36, .06], [.33, .13], [.22, .15], [.20, .10], [.02, .10]], 'iron', { n: 16, f: t => 1 + .03 * (Math.sin(t * 12) > 0 ? 1 : 0) })); k.beam([1.13 * s, .62, .22], [1.13 * s, 1.10, .48], .07, .06, 'iron', { w: 0 }); k.beam([1.13 * s, 1.06, .20], [1.13 * s, .66, .50], .07, .06, 'iron', { w: 0 });
      for (const z of [1.20, -1.35]) k.beam([.80 * s, .60, z - .16], [.80 * s, .60, z + .16], .22, .20, 'oak');
    }
    for (const z of [-2.25, -.95, 1.72]) k.beam([-1.06, .80, z], [1.06, .80, z], .22, .24, 'oak', { end: 'pale' }); for (const z of [1.20, -1.35]) k.log([-1.12, .56, z], [1.12, .56, z], .085, .085, 'oak', { n: 1 });
    /* the thick rope of sinew the arm sits in */
    k.rope([[-.66, .86, .35], [-.12, .86, .35]], .235, 'rope', { z: 7, seg: 21, tw: .8, st: .06 }); k.rope([[.12, .86, .35], [.66, .86, .35]], .235, 'rope', { z: 7, seg: 21, tw: .8, st: .06 });
    /* what the arm beats against: a beam, and on it a sack of hide filled with chaff */
    k.beam([-.90, 2.64, .84], [.90, 2.64, .84], .28, .30, 'oak'); k.ball(0, 2.52, .60, .60, .30, .17, 'hide', { k: .07, n: 16, n2: 9 }); for (const x of [-.42, 0, .42]) k.rope([[x, 2.86, .78], [x, 2.80, .47], [x, 2.52, .405], [x, 2.24, .47], [x, 2.42, .72]], .026);
    /* the stones for the next shots lie on boards between the beams */
    for (let i = 0; i < 4; i++) k.beam([-.62, 1.0, -.30 + i * -.17], [.62, 1.0, -.30 + i * -.17], .155, .05, 'plank'); k.ball(-.34, 1.19, -.44, .19, .17, .18); k.ball(.08, 1.20, -.62, .18, .17, .19); k.ball(.42, 1.18, -.42, .17, .16, .17);
    /* a cloth of the side over the beam */
    k.cloth((u, v) => { const x = (u - .5) * .92, d = .012 + .02 * Math.sin(u * 13); return v < .18 ? [x, 2.835 + d, .70 + v / .18 * .34] : [x * (1 - .05 * v), 2.835 - (v - .18) * 1.10, 1.045 + d + .05 * v * Math.sin(u * 9 + v * 2)]; }, 14, 12, 'team', { sw: (u, v) => v < .2 ? 0 : v * v * 1.1 });
  } },
  /* the arm: lies along -z, turns about x */
  onager_arm: { f: 30, g: .10, air: 1, mk: k => {
    k.beam([0, 0, .34], [0, 0, -2.52], .235, .27, 'pale', { k1: .62, end: 'pale' }); for (const [a, b] of [[-.42, -.72], [-1.22, -1.42], [-1.92, -2.10]]) { const g = 1 - .38 * (-(a + b) / 2 + .34) / 2.86; k.coil([0, 0, a], [0, 0, b], .148 * g, .022); }
    k.beam([0, .085, -1.70], [0, .085, -1.62], .20, .05, 'iron', { w: 0 }); k.tube([[0, .08, -1.66], [0, .20, -1.66], [0, .24, -1.74], [0, .17, -1.80]], .024, 'iron', { seg: 5 });
    k.put([0, .02, -2.70], [0, 0, 0], () => k.turn([[.02, -.17], [.19, -.14], [.31, -.02], [.355, .15], [.375, .15], [.375, .19], [.335, .19], [.27, .03], [.15, -.07], [.01, -.09]], 'hide', { n: 16, m: { 3: 'iron', 4: 'iron', 5: 'iron' } })); for (const s of [-1, 1]) k.rope([[.10 * s, .02, -2.30], [.24 * s, .02, -2.52], [.33 * s, .10, -2.66]], .022);
  } },
  /* the roller with its bars; it is wound by hand */
  onager_drum: { f: 26, g: .10, air: 1, mk: k => {
    k.log([-.78, 0, 0], [.78, 0, 0], .125, .125, 'oak', { n: 1, seg: 12 }); k.coil([-.30, 0, 0], [.26, 0, 0], .125, .026); for (const s of [-1, 1]) { k.coil([.86 * s, 0, 0], [.80 * s, 0, 0], .15, .02, 'iron'); for (let i = 0; i < 2; i++) { const a = i * Math.PI / 2 + (s > 0 ? .4 : 0), y = Math.sin(a) * .68, z = Math.cos(a) * .68; k.log([.95 * s, -y, -z], [.95 * s, y, z], .042, .036, 'pale', { n: 2, seg: 7 }); } k.log([.78 * s, 0, 0], [1.02 * s, 0, 0], .10, .09, 'oak', { n: 1 }); }
  } },
  /* a wheel of thick boards; turns about x, its outer side looks to +x */
  onager_wheel: { f: 28, g: .10, air: 1, mk: k => {
    k.put([0, 0, 0], [0, 0, -Math.PI / 2], () => { k.turn([[.0, -.085], [.53, -.085], [.53, .085], [.0, .085]], 'plank', { n: 22, n0: 10, flat: 1 }); k.turn([[.53, -.10], [.575, -.10], [.575, .10], [.53, .10]], 'iron', { n: 22, n0: 10 }); k.turn([[.165, .08], [.15, .24], [.115, .26], [0, .26]], 'oak', { n: 12, n0: 6 }); k.turn([[.175, .13], [.175, .18]], 'iron', { n: 12, n0: 6 }); });
    for (const y of [-.27, .27]) k.beam([.11, y, -.43], [.11, y, .43], .06, .11, 'oak'); if (k.q) for (const y of [-.27, .27]) for (const z of [-.32, -.12, .12, .32]) k.ball(.145, y, z, .02, .02, .02, 'iron', { n: 5, n2: 3, k: 0 });
  } },
  stone3: { f: 22, g: .08, air: 1, mk: k => { k.ball(0, 0, 0, .215, .20, .21, 'rock', { n: 12, n2: 8, k: .12 }); } },
  /* ---- tents. The door looks to +z ---- */
  yurt: { f: 48, g: .22, far: 2.2, mk: k => {
    const R = 3.25, H = 2.25, T = 3.95, a0 = .205, n = k.q ? 80 : 45, ring = (r, y, r0, z = 0) => { const P = [], N = k.q ? 40 : 14; for (let i = 0; i <= N; i++) { const a = a0 + i / N * (TAU - 2 * a0); P.push([Math.sin(a) * r, y + Math.sin(i * 1.7) * z, Math.cos(a) * r]); } k.rope(P, r0, 'rope', { st: .16, z: 2, seg: 4 }); };
    k.cloth((u, v) => { const a = a0 + u * (TAU - 2 * a0), y = v * (H + .12), tie = Math.exp(-(((y - .62) / .10) ** 2)) + Math.exp(-(((y - 1.42) / .10) ** 2)), r = R + .045 * Math.sin(a * 19) * (1 - tie * .7) + .03 * Math.sin(a * 43 + y * 2) + .08 * (1 - v) - tie * .05 + (v < .05 ? .06 : 0) + (Math.sin(a * 2.5 + 1) > .97 ? .05 : 0); return [Math.sin(a) * r, y, Math.cos(a) * r]; }, n, 13, 'felt');
    k.cloth((u, v) => { const a = u * TAU, r = (R + .20) * (1 - v) + .60 * v, y = H - .16 + (T - H + .16) * Math.pow(Math.sin(v * Math.PI / 2), .92) + .045 * Math.abs(Math.cos(a * 13)) * (1 - v) + .03 * Math.sin(a * 5 + v * 4), q = v < .02 ? .03 * Math.sin(a * 31) : 0; return [Math.sin(a) * (r + q), y, Math.cos(a) * (r + q)]; }, n, 11, 'felt');
    k.cloth((u, v) => { const a = a0 + u * (TAU - 2 * a0), r = R + .10 + .03 * Math.sin(a * 19); return [Math.sin(a) * r, H - .56 + v * .30, Math.cos(a) * r]; }, n, 1, 'team'); ring(R + .035, .62, .034, .012); ring(R + .035, 1.42, .034, .012);
    for (let i = 0; i < 10; i++) for (const s of [-1, 1]) { const P = []; for (let j = 0; j <= 6; j++) { const v = 1 - j / 6, a = i / 10 * TAU + s * j * .055, r = (R + .23) * (1 - v) + .62 * v; P.push([Math.sin(a) * r, H - .12 + (T - H + .16) * Math.pow(Math.sin(v * Math.PI / 2), .92) + .05, Math.cos(a) * r]); } k.rope(P, .024, 'rope', { st: .22, z: 2, seg: 4 }); }
    k.put([0, T - .04, 0], [0, 0, 0], () => { k.turn([[.70, -.08], [.77, 0], [.75, .11], [.61, .13], [.57, .02]], 'oak', { n: 22 }); k.turn([[.60, .0], [.02, .0]], 'black', { n: 14 }); }); for (const s of [0, 1]) { const P = []; for (let i = 0; i <= 8; i++) { const t = i / 8 * 2 - 1; P.push(s ? [t * .66, T + .07 + .24 * (1 - t * t), 0] : [0, T + .09 + .24 * (1 - t * t), t * .66]); } k.tube(P, .045, 'oak', { seg: 6 }); }
    k.cloth((u, v) => { const x = (u - .5) * 1.75, z = -.95 + v * 1.25; return [x, T + .14 + .27 * Math.max(0, 1 - (x * x + z * z) / .8) + .03 * Math.sin(u * 11), z]; }, 10, 8, 'felt', { sw: (u, v) => v * .25 });
    for (const s of [-1, 1]) k.beam([.72 * s, 0, R - .03], [.72 * s, 2.18, R - .03], .18, .24, 'oak'); k.beam([-.92, 2.24, R], [.92, 2.24, R], .28, .20, 'oak'); k.beam([-.70, .08, R], [.70, .08, R], .24, .16, 'oak'); k.box(0, 1.10, R - .20, 1.35, 2.1, .06, 'black', { w: 0, bv: 0 });
    k.cloth((u, v) => [-.66 + u * (.72 - .22 * v), 2.14 - v * 1.98, R + .10 + .055 * Math.sin(u * 15) * (.4 + v) + .05 * v], 14, 10, 'team', { sw: (u, v) => v * v * .5, m: (u, v) => v > .86 || v < .06 || u > .86 ? 'felt' : 'team' });
    k.jar(1.55, 0, R + .55, 1.05); k.jar(2.15, 0, R + .15, .8, 'hide'); k.wood(-2.35, 0, R + .05, 1.25, .25); if (k.q) k.sack(2.75, 0, R - .55, .9);
    for (const a of [.9, 1.9, 2.8, 3.6, 4.5, 5.4]) k.peg([Math.sin(a) * (R + .18), H - .12, Math.cos(a) * (R + .18)], [Math.sin(a) * (R + 1.45), 0, Math.cos(a) * (R + 1.45)]);
  } },
  pavil: { f: 48, g: .22, far: 2.2, mk: k => {
    const R = 2.85, H = 2.05, T = 5.0, a0 = .24, n = k.q ? 80 : 40, sag = a => .13 * Math.pow(Math.abs(Math.sin(a * 5)), 1.5);
    k.cloth((u, v) => { const a = a0 + u * (TAU - 2 * a0), r = R + .09 * Math.sin(a * 23 + Math.sin(v * 3) * .6) * (1.1 - v * .8) + .03 * Math.sin(a * 51) + .10 * (1 - v); return [Math.sin(a) * r, v * (H + .1), Math.cos(a) * r]; }, n, 9, 'linen', { sw: (u, v) => (1 - v) * .10 });
    k.cloth((u, v) => { const a = u * TAU, r = (R + .26) * (1 - v) + .09 * v; return [Math.sin(a) * r, H + (T - H) * Math.pow(v, 1.32) - sag(a) * (1 - v) * (1 - v) + .02 * Math.sin(a * 17) * (1 - v), Math.cos(a) * r]; }, n, 13, 'linen', { m: (u, v) => v > .80 || Math.floor(u * 10 + .5) % 2 && v < .0 ? 'team' : 'linen' });
    k.cloth((u, v) => { const a = u * TAU, r = R + .275 + v * .03, d = .30 + .17 * Math.abs(Math.sin(a * 15)); return [Math.sin(a) * r, H - sag(a) + .02 - v * d, Math.cos(a) * r]; }, k.q ? 120 : 40, 4, 'team', { sw: (u, v) => v * .28 });
    k.log([0, 4.7, 0], [0, 5.85, 0], .055, .045, 'oak', { n: 1, seg: 7 }); k.ball(0, 5.9, 0, .10, .13, .10, 'iron', { k: 0 }); k.cloth((u, v) => [.04 + u * 1.5, 5.66 - v * .52 * (1 - u * .72) - u * .16, .05 * Math.sin(u * 7) * u], 12, 5, 'team', { sw: u => u * 1.0 });
    for (let i = 0; i < 10; i++) { const a = (i + .0) / 10 * TAU + .314, e = [Math.sin(a) * (R + .26), H, Math.cos(a) * (R + .26)]; k.log([e[0] * .97, 0, e[2] * .97], [e[0] * .97, H, e[2] * .97], .05, .045, 'old', { n: 1, seg: 6 }); k.peg(e, [Math.sin(a) * (R + 2.0), 0, Math.cos(a) * (R + 2.0)]); }
    k.box(0, .98, R - .28, 1.6, 1.95, .05, 'black', { w: 0, bv: 0 }); k.cloth((u, v) => [.72 - u * .34 - .16 * Math.sin(v * 3.1), 2.0 - v * 1.96, R - .02 + .12 * Math.sin(u * 8) + .05], 8, 8, 'linen', { sw: (u, v) => v * v * .3 }); k.jar(-1.5, 0, R + .45, .95); k.sack(1.6, 0, R + .5, 1); k.sack(2.2, 0, R + .1, .85, 'hide');
  } },
  longt: { f: 48, g: .22, far: 2.4, mk: k => {
    const L = 8.2, pt = [-.47, 0, .47], sg = u => .30 * Math.pow(Math.sin(Math.abs(u - .5) / .47 * Math.PI), 2), Y = (u, v) => (v < .42 ? 1.95 + (3.0 - 1.95) * Math.pow(v / .42, .8) : 3.0 - (3.0 - .55) * Math.pow((v - .42) / .58, 1.15)) - sg(u) * (1 - .6 * Math.abs(v - .42)) - (v < .06 ? .05 : 0), Z = v => 2.5 - v * 5.3;
    k.cloth((u, v) => [(u - .5) * L * (1 + .03 * Math.sin(v * 5)), Y(u, v) + .02 * Math.sin(u * 40 + v * 9), Z(v)], 34, 20, 'dark', { m: (u, v) => Math.abs((v * 6) % 1 - .5) < .10 ? 'team' : 'dark', sw: (u, v) => (v < .1 ? .30 : v > .93 ? .15 : .03) }); k.cloth((u, v) => [(u - .5) * L * .98, .55 * (1 - v) - .02, -2.76 - v * .12 + .06 * Math.sin(u * 30)], 26, 3, 'dark', { sw: (u, v) => v * .1 });
    for (const s of [-1, 1]) k.cloth((u, v) => { const w = .30 + u * .70, y = Y(s < 0 ? 0 : 1, w); return [s * L * .497 + s * .14 * Math.sin(v * 2), y * (1 - v), Z(w) + .05 * Math.sin(v * 7 + u * 5)]; }, 10, 7, 'dark', { sw: (u, v) => v * .12 });
    for (const p of pt) { const x = p * L; k.log([x, 0, 2.42], [x, 2.02, 2.46], .06, .05, 'old', { seg: 7 }); k.log([x, 0, .27], [x, 3.12, .27], .075, .06, 'old', { seg: 7 }); k.peg([x, 1.93, 2.5], [x * 1.04, 0, 4.9], .028); k.peg([x, .58, -2.76], [x * 1.03, 0, -4.2], .028); } for (const s of [-1, 1]) k.peg([s * L * .5, 2.9, .27], [s * (L * .5 + 2.2), 0, .4], .028);
    k.cloth((u, v) => [-2.6 + u * 4.6, .045 + .02 * Math.sin(u * 9), 1.7 - v * 2.6], 6, 4, 'team', { m: (u, v) => u < .1 || u > .9 || v < .12 || v > .88 ? 'dark' : 'team' }); k.sack(2.9, 0, .6, 1.1); k.sack(3.3, 0, -.3, 1); k.sack(2.7, 0, -.5, .9, 'hide'); k.jar(-3.3, 0, 1.0, 1.1); k.jar(-3.0, 0, .2, .85); k.wood(3.1, 0, 3.4, 1.3, 1.2);
  } },
  /* ---- houses of mud ---- */
  house: { f: 48, g: .24, far: 2.6, mk: k => {
    k.adobe(0, 0, 0, 5.8, 3.45, 4.6, 'mud', { taper: .04, roof: 'earth' }); for (const s of [-1, 1]) { k.adobe(2.62 * s, 3.2, 0, .42, .82, 4.35, 'mud', { r: .14, am: .05 }); k.adobe(0, 3.2, 2.0 * s, 5.3, .82, .42, 'mud', { r: .14, am: .05 }); } k.adobe(4.15, 0, -.45, 3.0, 2.35, 3.3, 'mud', { taper: .05, roof: 'reed' }); k.adobe(0, 0, 0, 6.15, .42, 4.95, 'earth', { r: .16 });
    for (let i = 0; i < 7; i++) k.log([-2.35 + i * .78 + k.j(.05), 2.98 + k.j(.03), 1.9], [-2.35 + i * .78, 2.98 + k.j(.03), 2.72 + k.j(.10)], .09, .085, 'old', { n: 1, seg: 7 }); k.door(-1.25, .05, 2.33, 1.15, 2.35, 1.0); k.box(1.35, 1.95, 2.26, .74, .66, .06, 'black', { w: 0, bv: 0 }); k.beam([.82, 2.36, 2.28], [1.88, 2.36, 2.28], .20, .15, 'old'); for (const x of [1.13, 1.35, 1.57]) k.log([x, 1.62, 2.33], [x, 2.30, 2.33], .035, .035, 'old', { n: 1, seg: 5 });
    for (const x of [.35, 2.75]) k.log([x, 0, 4.35], [x + .05, 2.52, 4.30], .075, .065, 'old', { seg: 7 }); k.log([.10, 2.56, 4.30], [3.05, 2.58, 4.30], .065, .06, 'old', { n: 2, seg: 7 }); k.cloth((u, v) => [.02 + u * 3.1, 2.95 - v * .36 - .10 * Math.sin(u * 6.3) * v + .02 * Math.sin(v * 40), 2.25 + v * 2.35], 14, 10, 'reed', { sw: (u, v) => v > .9 ? .08 : 0 });
    k.beam([-3.35, 0, .55], [-2.98, 3.95, .55], .08, .10, 'old'); k.beam([-3.35, 0, 1.15], [-2.98, 3.95, 1.15], .08, .10, 'old'); for (let i = 1; i < 9; i++) k.log([-3.35 + .37 * i / 9, 3.95 * i / 9, .50], [-3.35 + .37 * i / 9, 3.95 * i / 9, 1.20], .035, .035, 'old', { n: 1, seg: 5 }); k.jar(-2.35, 0, 2.95, 1.1); k.jar(-2.75, 0, 3.4, .85); k.wood(1.4, 0, 3.0, 1.3, 0, 7); k.sack(-1.2, 3.42, -.7, 1.1, 'straw'); k.sack(-.4, 3.42, -1.1, 1.3, 'straw'); k.jar(1.8, 3.42, -1.2, .9);
  } },
  dome: { f: 48, g: .24, far: 2.6, mk: k => {
    k.adobe(0, 0, 0, 5.0, 2.75, 5.0, 'mud', { taper: .06, r: .3 }); k.put([0, 2.55, 0], [0, 0, 0], () => k.turn([[2.30, -.1], [2.22, .35], [1.98, .95], [1.55, 1.48], [.95, 1.86], [.40, 2.02], [.34, 2.02], [.32, 2.22], [.20, 2.22], [.18, 2.0]], 'mud', { n: 26, n0: 10, f: (t, i) => 1 + .022 * Math.sin(t * 3 + i) + .014 * Math.sin(t * 7 - i * 2) })); k.adobe(0, 0, 0, 5.35, .40, 5.35, 'earth', { r: .16 }); k.adobe(-3.9, 0, 1.4, 3.0, 1.35, .42, 'mud', { r: .14, top: x => 1 - .10 * Math.sin(x * 2.1) }); k.adobe(-5.2, 0, -.4, .42, 1.4, 3.9, 'mud', { r: .14, top: (x, z) => 1 - .22 * Math.max(0, Math.sin(z * 1.3)) });
    k.door(.1, .05, 2.52, 1.15, 2.2, .75); k.box(-1.55, 1.75, 2.43, .36, .52, .06, 'black', { w: 0, bv: 0 }); k.beam([-1.88, 2.08, 2.45], [-1.22, 2.08, 2.45], .16, .12, 'old'); k.jar(1.45, 0, 3.0, 1.15); k.jar(1.95, 0, 2.75, .8); k.sack(-1.4, 0, 3.0, .95); k.wood(-3.8, 0, .6, 1.5, 0, 9); k.sack(-4.2, 0, -.9, 1.5, 'straw'); k.sack(-3.5, 0, -1.4, 1.7, 'straw');
  } },
  tower3: { f: 52, g: .26, far: 2.6, mk: k => {
    k.adobe(0, 0, 0, 4.3, 5.9, 4.3, 'mud', { taper: .10, roof: 'earth' }); for (const s of [-1, 1]) { k.adobe(1.76 * s, 5.55, 0, .36, .85, 3.9, 'mud', { r: .12, am: .04, top: (x, z) => 1 - .45 * (Math.sin(z * 3.4) > .1 ? 1 : 0) }); k.adobe(0, 5.55, 1.76 * s, 3.3, .85, .36, 'mud', { r: .12, am: .04, top: x => 1 - .45 * (Math.sin(x * 3.4 + 1) > .1 ? 1 : 0) }); } k.adobe(3.3, 0, .3, 2.7, 2.5, 3.0, 'mud', { taper: .05, roof: 'reed' }); k.adobe(0, 0, 0, 4.7, .5, 4.7, 'earth', { r: .18 });
    k.door(-.4, .05, 2.17, 1.1, 2.3, .5); for (const [x, y] of [[.95, 3.3], [-.95, 3.5], [0, 4.6]]) { k.box(x, y, 2.10 - y * .035, .20, .66, .10, 'black', { w: 0, bv: 0 }); k.beam([x - .28, y + .42, 2.12 - y * .035], [x + .28, y + .42, 2.12 - y * .035], .15, .11, 'old'); } for (let i = 0; i < 5; i++) k.log([-1.4 + i * .7, 5.2, 1.6], [-1.4 + i * .7, 5.2, 2.30 + k.j(.08)], .08, .075, 'old', { n: 1, seg: 7 });
    k.jar(1.2, 0, 2.7, 1.1); k.wood(3.2, 0, 2.3, 1.5, 0, 8); k.sack(-1.6, 0, 2.6, .9);
  } },
  ruinA: { f: 46, g: .22, mk: k => {
    const w = (a, b) => x => { const v = clamp(a + b * .75 * Air.n2(x * .30 + 3, 1.7), .22, 1), t = Math.round(v * 6) / 6; return v * .45 + t * .55 + .03 * Air.n2(x * 1.6, 4); }; k.adobe(-.4, 0, -1.4, 6.2, 3.6, .72, 'mud', { r: .16, am: .13, cell: .45, top: w(.62, .42) }); k.adobe(-3.2, 0, .7, .72, 3.4, 4.2, 'mud', { r: .16, am: .13, cell: .45, top: (x, z) => w(.42, .40)(z + 5) }); k.adobe(2.6, 0, .4, .7, 2.6, 2.2, 'brick', { r: .14, am: .13, cell: .45, top: (x, z) => w(.36, .30)(z + 9) });
    for (let i = 0; i < 15; i++) { const s = .16 + k.r() * .24; k.ball(-3.2 + k.r() * 6.6, s * .35, -1 + k.r() * 3.8, s, s * .7, s * .85, i % 3 ? 'brick' : 'earth', { n: 7, n2: 5, k: .3 }); } k.beam([-1.6, .15, .9], [1.0, .75, -1.0], .18, .20, 'old'); k.beam([.2, .10, 1.6], [2.3, .16, .2], .16, .18, 'old');
  } },
  cart3: { f: 40, g: .14, mk: k => {
    k.put([0, .92, .1], [.10, 0, 0], () => { for (const s of [-1, 1]) k.beam([.52 * s, 0, 1.9], [.46 * s, 0, -1.4], .15, .17, 'oak'); for (let i = 0; i < 7; i++) k.beam([-.86, .115, -1.25 + i * .40], [.86, .115, -1.25 + i * .40], .37, .06, i & 1 ? 'plank' : 'grey'); for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) k.beam([.82 * s, .12, -1.25 + i * .60], [.94 * s, .82, -1.25 + i * .60], .07, .07, 'old'); for (const y of [.38, .70]) k.beam([(.84 + y * .16) * s, y, -1.35], [(.84 + y * .16) * s, y, 1.30], .05, .13, 'grey'); k.beam([.46 * s, 0, 1.8], [.40 * s, -.42, 4.1], .10, .11, 'oak'); } k.sack(-.32, .14, -.75, 1.15); k.sack(.40, .14, -.62, 1.05, 'hide'); k.sack(.02, .14, .02, 1.2); k.sack(-.40, .14, .62, 1.05); k.jar(.42, .15, .62, .95); k.sack(.08, .66, -.58, .95); });
    k.log([-1.25, .74, -.05], [1.25, .74, -.05], .08, .08, 'oak', { n: 1, seg: 7 }); for (const s of [-1, 1]) k.put([1.12 * s, .74, -.05], [.4 + s, 0, -s * Math.PI / 2], () => { k.turn([[.60, -.07], [.74, -.07], [.74, .07], [.60, .07], [.60, -.07]], 'oak', { n: 24, n0: 10, m: { 1: 'iron' } }); k.turn([[.02, -.13], [.16, -.12], [.17, .12], [.02, .20]], 'oak', { n: 12, n0: 6 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; k.beam([Math.sin(a) * .12, 0, Math.cos(a) * .12], [Math.sin(a) * .63, 0, Math.cos(a) * .63], .07, .08, 'oak'); } });
  } },
  /* the mast of a standard: the cloth hangs on it as on the lance of the man who carries one (GLR3.flag) */
  mast: { f: 40, g: .14, mk: k => { k.log([0, 0, 0], [0, 6.35, 0], .085, .055, 'oak', { n: 5, seg: 8 }); k.ball(0, 6.45, 0, .09, .16, .09, 'iron', { k: 0 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, s = .20 + k.r() * .10; k.ball(Math.sin(a) * .30, s * .5, Math.cos(a) * .30, s, s * .8, s, 'rock', { n: 8, n2: 6 }); } for (const a of [.5, 2.6, 4.7]) k.peg([0, 4.0, 0], [Math.sin(a) * 1.7, 0, Math.cos(a) * 1.7], .02); } },
  hearth3: { f: 34, g: .12, mk: k => { for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + k.j(.1), s = .24 + k.r() * .10; k.ball(Math.sin(a) * 1.0, s * .42, Math.cos(a) * 1.0, s, s * .78, s * .9, 'rock', { n: 9, n2: 6 }); } k.ball(0, .02, 0, .85, .13, .85, 'coal', { k: .25, n: 14 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3; k.log([Math.sin(a) * .74, .08, Math.cos(a) * .74], [Math.sin(a) * .06, .80 + k.j(.1), Math.cos(a) * .06], .095, .075, i & 1 ? 'coal' : 'old', { n: 2, seg: 7 }); } } },
  torch3: { f: 34, g: .10, mk: k => { k.log([0, 0, 0], [.03, 2.28, 0], .07, .055, 'old', { n: 3, seg: 7 }); k.put([.03, 2.26, 0], [0, 0, 0], () => { k.turn([[.05, 0], [.13, .06], [.19, .24]], 'iron', { n: 9, n0: 5 }); k.turn([[.20, .22], [.20, .27]], 'iron', { n: 12, n0: 5 }); k.ball(0, .20, 0, .14, .10, .14, 'coal'); }); k.coil([.015, 1.2, 0], [.02, 1.36, 0], .062, .016); } },
  /* one step of rope along -z, drawn as long as it is needed */
  line3: { f: 30, g: .2, air: 1, mk: k => { k.rope([[0, 0, 0], [0, 0, -1]], .03, 'rope', { st: .07 }); } }
};
/* which of them stands for what the scene asks for; where there are several the place decides */
const BUILD = { tent: ['yurt', 'pavil', 'longt', 'yurt', 'pavil'], hut: ['house', 'dome', 'house', 'tower3', 'dome'], ruin: ['ruinA'], cart: ['cart3'], hearth: ['hearth3'], torch: ['torch3'] };
const PLACE3 = 'attribute vec2 aU;attribute vec4 aC,aM,iA,iB,iC;', SET3 = `vec3 p0=vec3(position.xy,position.z*iB.w);{float s=sin(iB.y),c=cos(iB.y);p0.yz=vec2(p0.y*c-p0.z*s,p0.y*s+p0.z*c);s=sin(iB.z);c=cos(iB.z);p0.xy=vec2(p0.x*c-p0.y*s,p0.x*s+p0.y*c);}p0*=iB.x;if(aM.w>0.){float w=uT*2.3+iA.x*.7+position.x*2.1-position.y*2.6;p0.z+=aM.w*(.05+.20*uWi.y)*(sin(w)+.45*sin(w*2.3+position.x*3.));p0.x+=aM.w*.05*sin(w*1.3)*uWi.y;}
 float yS=sin(iA.w),yC=cos(iA.w);vec3 gP=vec3(p0.x*yC+p0.z*yS,p0.y,p0.z*yC-p0.x*yS)+iA.xyz;`;
const builtMat = () => { const m = new T3.MeshStandardMaterial({ side: T3.DoubleSide }); m.name = 'built3'; m.userData.u = { uG3: v3() }; return wire(m, PLACE3 + 'varying vec2 vU;varying vec4 vC,vM,vH;varying vec3 vB,vT3,vNw;', SET3 + `vec3 n0=normal;{float s=sin(iB.y),c=cos(iB.y);n0.yz=vec2(n0.y*c-n0.z*s,n0.y*s+n0.z*c);s=sin(iB.z);c=cos(iB.z);n0.xy=vec2(n0.x*c-n0.y*s,n0.x*s+n0.y*c);}vec3 objectNormal=vec3(n0.x*yC+n0.z*yS,n0.y,n0.z*yC-n0.x*yS);vU=aU;vC=aC;vM=aM;vB=position;vT3=iC.rgb;vNw=objectNormal;vH=vec4(fract(sin(iA.x*12.9898+iA.z*78.233)*43758.5453),iC.w,p0.y,0.);`, SURF + BUMP + 'uniform vec3 uG3;varying vec2 vU;varying vec4 vC,vM,vH;varying vec3 vB,vT3,vNw;vec2 d3;float ft,l3;', f => f.replace('#include <color_fragment>', `float ly=floor(vM.x+.5);d3=lean(vU,ly);vec3 co=pick(vU,ly);float nB=texture(tAir,vB.xz*.17+vB.y*.11+vH.x*7.).r,nC=texture(tAir,vB.xy*.61+vB.z*.37).g,up=normalize(vNw).y*(gl_FrontFacing?1.:-1.);
 if(ly<.5&&abs(up)<.5)shed(vU*3.17+vH.x*9.,co,d3,.365);l3=dot(co,vec3(.30,.55,.15));vec3 b=(vM.z<-.5?vT3:vC.rgb)*mix(.86,1.14,fract(vH.x*7.31))*(.70+.60*nB)*(.86+.28*nC)*mix(co,vec3(l3),.12);
 ft=smoothstep(.60,-.05,vH.z+(l3-1.)*.12-(nB-.5)*.7);b=mix(b,uG3*(.46+.34*l3),ft*.72);b=mix(b,vec3(.60,.65,.74)*(.85+.2*l3),uSnow*smoothstep(.42,.72,up+(nB-.5)*.5+(l3-1.)*.1));diffuseColor.rgb=b*(1.-.42*uWet)+vH.y*vec3(.9,.8,.7);`)
  .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vM.y-(l3-1.)*.10+ft*.2-.36*uWet,.2,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=max(vM.z,0.)*(1.-.8*ft);').replace('#include <normal_fragment_maps>', 'normal=bump(normal,-vViewPosition,vU,vec3(d3*.5+.5,0.),vM.z>.1?.25:1.15);').replace('#include <aomap_fragment>', 'float ao=vC.a*(.55+.45*min(1.,l3));reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.45,1.,vC.a);')); };
const dye3 = lk => (dye3.m = dye3.m || {})[lk] || (dye3.m[lk] = (wear('sword', LOOKS[lk] ? lk : 'town') || { c1: [.2, .2, .2] }).c1.slice(0, 3));
/* one of them into the picture. o: s size, pitch, roll, long (along z), c colour of the side, fl how bright it flashes when it is hit */
GLR3.prototype.put3 = function (name, x, y, z, yaw, o = {}) {
  const M = BU[name], s = o.s || 1, D = this.eye ? Math.hypot(x - this.eye[0], y - this.eye[1], z - this.eye[2]) / s : 0, l = D < M.f ? 1 : 0, key = 'b:' + name + l; let Q = this.tl[key];
  if (!Q) { if (!this.bm3) { this.bm3 = [builtMat(), shade('built3S', PLACE3, SET3)]; this.bm3[0].userData.u.uG3.value = this.gm.userData.u.uG.value[3]; } const k = new Kit(l, M.g || .15); k.air = M.air; k.far = M.far; M.mk(k); const g = k.geo(), L = list(4, 12, ['iA', 'iB', 'iC']); L.hang(g); g.instanceCount = 0; const m = new T3.Mesh(g, this.bm3[0]); m.customDepthMaterial = this.bm3[1]; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.scene.add(m); Q = this.tl[key] = { L, o: m, g, tris: k.i.length / 3 }; if (window.TIME3) TIME3.push(name + l + ' ' + (k.i.length / 3) + ' tri ' + Math.round(performance.timeOrigin ? Date.now() - k.t0 : 0) + ' ms'); }
  const L = Q.L, i = L.room(), d = L.a, c = o.c || [.2, .2, .2]; d[i] = x; d[i + 1] = y; d[i + 2] = z; d[i + 3] = yaw; d[i + 4] = s; d[i + 5] = o.pitch || 0; d[i + 6] = o.roll || 0; d[i + 7] = o.long || 1; d[i + 8] = c[0]; d[i + 9] = c[1]; d[i + 10] = c[2]; d[i + 11] = o.fl || 0;
};
/* a thing that stands still, by the name the scene knows. false: there is none in the new look */
GLR3.prototype.stand3 = function (id, x, y, z, yaw, s, team, ph, fl) {
  const mast = /^pole[0-3]$/.test(id), L = mast ? ['mast'] : id[1] === ':' ? [id.slice(2)] : BUILD[id]; if (!L) return false; const h = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453, lk = (this.looks3 || [])[mast ? +id[4] : team] || 'you';
  this.put3(L[Math.floor((h - Math.floor(h)) * L.length)], x, y, z, yaw, { s, c: dye3(lk), pitch: ph, fl }); if (mast) this.flag(this.masts && this.masts[lk] || ((this.masts = this.masts || {})[lk] = wear('banner', LOOKS[lk] ? lk : 'town')), x, y + 6.2 * s, z); return true;
};
/* the whole machine. o: arm 0 = drawn back .. 1 = up at the sack, turn of the roller, roll of the wheels, load: the stone lies in the spoon, tied: the rope holds the arm, tip: it breaks down (0 .. 1) */
GLR3.prototype.onager = function (x, y, z, yaw, o = {}) {
  const s = o.s || 1, S = Math.sin(yaw), C = Math.cos(yaw), k = o.tip || 0, kick = o.kick || 0, at = (a, b, c) => { const r = k * .19, yy = b * Math.cos(kick) - c * Math.sin(kick), zz = c * Math.cos(kick) + b * Math.sin(kick), xx = a * Math.cos(r) - yy * Math.sin(r), y2 = a * Math.sin(r) + yy * Math.cos(r); return [x + (xx * C + zz * S) * s, y + (y2 - k * .12) * s, z + (zz * C - xx * S) * s]; }, th = (.20 + 1.44 * (o.arm || 0)) * (1 - k) + k * -.02, P = (n, a, q = {}) => this.put3(n, ...at(...a), yaw, Object.assign({ s, c: o.c, fl: o.fl }, q, { pitch: (q.pitch || 0) + kick, roll: (q.roll || 0) + k * .19 }));
  P('onager', [0, 0, 0]); P('onager_arm', [0, .86, .35], { pitch: th }); P('onager_drum', [0, 1.22, -1.75], { pitch: o.turn || 0 }); for (const a of [-1, 1]) for (const b of [1.20, -1.35]) { const br = a < 0 && b > 0 ? k : 0, q = at((1.10 + br * .5) * a, .56, b); this.put3('onager_wheel', q[0], q[1] - br * .16 * s, q[2], a > 0 ? yaw : yaw + Math.PI, { s, pitch: a * (o.wheel || 0), roll: (a > 0 ? .19 : -.19) * k + br * 1.5, fl: o.fl }); }
  if (o.load) P('stone3', [0, .86 + Math.sin(th) * 2.70 + Math.cos(th) * .12, .35 - Math.cos(th) * 2.70 + Math.sin(th) * .12]);
  if (o.tied) { /* from the roller up to the hook on the arm */ const ty = .86 + Math.sin(th) * 1.78 + Math.cos(th) * .2, tz = .35 - Math.cos(th) * 1.78 + Math.sin(th) * .2, dy = ty - 1.34, dz = tz + 1.75, L = Math.hypot(dy, dz); P('line3', [0, 1.34, -1.75], { long: L, pitch: Math.atan2(dy, -dz) }); }
};

/* ================= the scene ================= */
const CUT = { '': ['cutA', 'cutB', 'cutC', 'bash'], sp_: ['sp_cutA', 'sp_cutB', 'sp_cutA', 'sp_cutB'], pi_: ['pi_cutA', 'pi_cutB'], tw_: ['tw_cutA', 'tw_cutB', 'tw_cutA', 'tw_cutB'], bo_: ['bo_cutA'], xb_: ['cutB'], ri_: ['ri_cutA', 'ri_cutB', 'ri_cutC'], la_: ['la_cutA', 'la_cutB'], ha_: ['ha_cutA'], ca_: ['ca_cutA', 'ca_cutB'] }, RUN = { walk: 1.75 * BIG, jog: 2.9 * BIG, sprint: 4.1 * BIG }, AA = new Float32Array(12);
class Scene3 extends Scene {
  /* fires of a camp and torches: not single sparks any more but a film of real flames that stands there (Flames) */
  flame(x, y, z, s, o = {}) { const L = this.land || {}; if ((L.fire || []).concat(L.glow || []).some(f => Math.abs(f.x - x) < 1.4 && Math.abs(f.z - z) < 1.4)) return; if (o.vy > 1.9) return super.flame(x, y, z, s, o); const F = this.F3 || (this.F3 = new Map()), k = Math.round(x * 2) + ',' + Math.round(z * 2); let q = F.get(k); if (!q) F.set(k, q = { x, y, z, p: 0, s }); q.p = Math.min(1, q.p + .4); q.s += (s - q.s) * .2; }
  burn(dt) { const A3 = [], L = this.land || {}, w = (x, z) => Air.lean(this.t || 0, x * .3 + z) * .30; for (const f of (L.fire || []).concat(L.glow || [])) { const y = landH(L, f.x, f.z); f.k3 = (f.k3 === undefined ? 1 : f.k3) + ((f.near ? .22 : 1) - (f.k3 === undefined ? 1 : f.k3)) * Math.min(1, dt * 3); const h = 2.0 * f.k3 * (f.w || 1) ** .5, b = w(f.x, f.z), s = Math.abs(f.x * .37 + f.z * .11) % 1; A3.push([[f.x, y + .12, f.z], h, s * .8 + .05, .95, b, b * .4], [[f.x + .22, y + .10, f.z - .1], h * .72, s * .7 + .21, .9, b * 1.2, b * .3], [[f.x - .20, y + .10, f.z + .12], h * .62, s * .6 + .43, .85, b * .8, b * .5]); } if (this.F3) for (const [k, q] of this.F3) { q.p -= dt * 1.7; if (q.p <= 0) { this.F3.delete(k); continue; } const b = w(q.x, q.z); A3.push([[q.x, q.y - q.s * .6, q.z], q.s * 4.2, Math.abs(q.x * .31 + q.z * .17) % 1, Math.min(1, q.p * 1.6), b, b * .5]); } return A3; }
  boot() { const n = this.ln || 'plain', l = this.land || {}; this.R = new GLR3(this.cv); this.R.want = () => false; K.buildModels(this.R); this.R.looks3 = this.looks; this.R.pal = K.palOf(this.looks || ['you', 'friend', 'kushan', 'town']); this.fb = null; this.key = null; this.look(n, l); }
  view(dt) { this.R.looks3 = this.looks; this.R.fires3 = this.burn(dt); super.view(dt); this.C.T = this.cam.T; this.C.d = this.cam.d; const f = this.cam.fov || .7; this.lodK = Math.min(this.h, 900) * 2.5 / (2 * Math.tan(f / 2)); }
  clip(n) { return P.H.clips[n]; }
  /* which movement, and which of its pictures. The blows follow the rules exactly: the blade is where it should be when it hits */
  pose(m, W, run, at, w, dt) {
    const C3 = P.H.clips, H = W.h, u = m.u, s = m.s, g = m.g3 || (m.g3 = { c: C3[H + 'stand'] ? H + 'stand' : 'stand', f: m.seed * 30, pr: 0, b: 1, s: 0, at: 0 }), has = n => C3[H + n] ? H + n : n, to = (c, f) => { if (c !== g.c) { g.pr = C3[g.c][0] + g.f; g.b = 0; g.c = c; } g.f = f; }, sp = m.dead ? 0 : Math.min(12, m.mv || 0); g.s += (sp - g.s) * Math.min(1, dt * 8); g.b = Math.min(1, g.b + dt * (m.dead ? 9 : 7)); g.hide = W.flag ? 1 : 0;
    if (m.dead) { const c = /^die/.test(g.c) ? g.c : m.toss ? 'die2' : ['die', 'die2', 'die3', 'die4', 'die3'][m.seed * 35 % 5 | 0]; to(c, Math.min(C3[c][1] - 1, m.dt * 25)); return g; }
    if (s.hid) { to('low', (this.t * 12 + m.seed * 30) % C3.low[1]); return g; }
    const shoots = u.range && s.ammo > 0 && m.mel <= 0;
    if (shoots && m.aim > .2 && g.s < 1.4) {
      if (W.thr) { const q = C3.throw, hit = q[3]; if (at > 0) to('throw', hit * .75 + at * (q[1] - 1 - hit * .75)); else if (w.e > .02) to('throw', hit * .75 * w.e); else to(has('ready'), (this.t * 14 + m.seed * 30) % C3[has('ready')][1]); return g; }
      if (H === 'bo_') { const n = C3.bo_aim[1] - 1; let q = clamp(w.e, -1, 1); if (at > 0) q = Math.max(0, .15 - at * .2); g.q = g.q === undefined ? q : g.q + (q - g.q) * Math.min(1, dt * (at > 0 && at < .3 ? 60 : 16)); to('bo_aim', (g.q + 1) * .5 * n); if (g.q > -.2 && !(at > 0 && at < .5)) g.hide |= 2; return g; }
      if (H === 'xb_') { const n = C3.xb_aim[1] - 1, q = w.e < 0 ? 1 + clamp(w.e * 1.3, -1, 0) : 1; g.q = g.q === undefined ? q : g.q + (q - g.q) * Math.min(1, dt * 9); to('xb_aim', g.q * n); return g; } } g.q = undefined;
    if (at > 0 && (!shoots || !u.range)) { const L = CUT[H] || CUT[''], c = L[(m.kd || 0) % L.length], q = C3[c], hit = q[3], n = q[1] - 1; if (at < g.at - .2 && g.c === c) { g.pr = q[0] + g.f; g.b = 0; } g.at = at; to(c, at < .38 ? at / .38 * hit : hit + (at - .38) / .62 * (n - hit)); return g; } g.at = 0;
    if (m.stun > .12 && g.s < 3) { const c = m.stun > .5 || g.c === 'knock' ? 'knock' : 'hit', n = C3[c][1] - 1; to(c, g.c === c ? Math.min(n, g.f + dt * 24) : 0); return g; }
    if (w.g > .45 && g.s < 1.6 && H === '') { to('block', 12); return g; }
    if (m.ch > .25 && g.s < .5) { to('cheer', (this.t * 26 + m.seed * 60) % C3.cheer[1]); return g; }
    const two = n => m.seed * 5.3 % 1 > .5 && C3[H + n + '2'] ? n + '2' : n, c = has(g.s < .3 ? m.aim > .5 || m.mel > 0 ? two('ready') : two('stand') : g.s < 2.9 ? 'walk' : g.s < 5.3 ? 'jog' : 'sprint'), n = C3[c][1], st = C3[c][4] > .5 ? C3[c][4] * BIG * SLIM : 0; if (c !== g.c) { const r0 = C3[g.c][4] > .5; to(c, st && r0 ? g.f / C3[g.c][1] * n : m.seed * n); } g.f = (g.f + (st ? g.s * dt / st * n : dt * 24)) % n; return g;
  }
  /* the stone thrower and the three who work it (their movements: the men at the onager of 0 A.D.) */
  engine(m, al, dt) {
    const u = m.u, s = m.s, R = this.R, C3 = P.H.clips, lk = s.lk || (this.looks || [])[s.slot || 0] || 'town'; if (s.hid && !m.dead && this.sees && !this.sees(m.side) && !this.rich) return;
    const x = m.px + (m.x - m.px) * al, z = m.pz + (m.z - m.pz) * al, yaw = m.pyaw + wrapA(m.yaw - m.pyaw) * al, y = landH(this.land, x, z), run = clamp(m.mv / (u.speed * .9), 0, 1.25), at = m.atk > 0 ? Math.max(0, 1 - (m.atk + (1 - al) / 30) / (m.aT || .5)) : 0; m.wa = (m.wa || 0) + (run - (m.wa || 0)) * Math.min(1, dt * 8);
    if (m.atk > 0 && !m.shoots) { m.rel = this.t; this.dust(x + Math.sin(yaw) * 1.2, z + Math.cos(yaw) * 1.2, 6, 1.1); if (this.rich) this.shake = Math.max(this.shake || 0, .22); } m.shoots = m.atk > 0; m.lat = at;
    /* c: seconds since the stone left. For three quarters of the time to the next one they wind the arm down */
    const L = this.rich ? 6.6 : u.load || 7.2, c = m.rel === undefined || STILL ? 99 : this.t - m.rel, a0 = L * .335, a1 = L * .80, w = clamp((c - a0) / (a1 - a0), 0, 1), up = c < .11 ? sm(0, .11, c) : c < a0 ? 1 - .07 * Math.exp(-(c - .11) * 5) * Math.abs(Math.sin((c - .11) * 17)) : 1 - w, pull = Math.floor(w * 5) + sm(0, .75, w * 5 % 1), arm = c < a0 ? up : 1 - (w < 1 ? pull / 5 : 1), gone = m.dead ? clamp((m.dt || 0) / .8, 0, 1) : 0, pk = s.pop === undefined || s.pop >= 1 ? 1 : Math.max(.01, s.pop), S = u.size * pk;
    let sink = 0; if (m.dead && m.out) { m.dn = (m.dn || 0) + dt; const T = 9 + m.seed * 5; if (m.dn > T) { sink = (m.dn - T) * .3; if (sink > 1.6) { m.gone = true; return; } } }
    R.onager(x, y - sink, z, yaw, { s: S, c: dye3(lk), fl: clamp(m.fl || 0, 0, 1) * .4, arm: Math.max(0, arm), turn: -pull * 1.26, wheel: m.ph * 1.1, load: !m.dead && (c > L * .90) && (this.rich || s.ammo > 0), tied: !m.dead && c > a0, tip: gone * gone * (3 - 2 * gone), kick: c < 1.2 ? -.055 * Math.exp(-c * 5) * Math.cos(c * 19) : 0 });
    if (m.dead && !m.thud && m.dt > .5) { m.thud = true; this.dust(x, z, this.rich ? 16 : 9, 2); if (this.rich) this.clods(x, y, z, 10, 4); }
    /* the crew */
    if (!C3.op_a) return; const W = m.w3 && m.w3k === lk ? m.w3 : (m.w3k = lk, m.w3 = (W0 => Object.assign({}, W0, { p: W0.p.filter(p => !/fork|bow|quiver|spear|sword|axe/.test(p)), h: '' }))(wear('levy', lk))), e = this.C.eye, f = this.C.f, q = Math.sin(yaw), k = Math.cos(yaw), size = S * BIG, D = Math.hypot(x - e[0], y + 1 - e[1], z - e[2]), px = this.lodK / Math.max(.5, D), near = px > 430 ? 0 : px > 150 ? 1 : px > 52 ? 2 : 3, ahead = (x - e[0]) * f[0] + (y + 1 - e[1]) * f[1] + (z - e[2]) * f[2], T = this.cam.T, sh = Math.abs(x - T[0]) < R.sH && Math.abs(z - T[2]) < R.sH * 1.1 ? D < 5 ? 1 : D < 12 ? 2 : 3 : 0, g = m.crew || (m.crew = [0, 1, 2].map(i => ({ c: '', f: 0, pr: 0, b: 1 })));
    [['a', -1.62, -1.75, -.80, -3.05], ['b', .30, -3.55, .02, -3.35], ['c', 1.62, -1.75, .82, -3.02]].forEach(([n, X, Z, X1, Z1], i) => {
      const o = g[i], ph = c / L + .145; let id, fr; if (m.dead) { id = ['die', 'die3', 'die4'][i]; fr = Math.min(C3[id][1] - 1, (m.dt || 0) * 26); } else if (m.wa > .12) { id = 'pi_walk'; fr = (this.t * 22 * Math.min(1, m.wa) + i * 9) % (C3[id][1] - 1); } else if (ph < 1) { id = 'op_' + n; fr = ph * (C3[id][1] - 1); } else { id = 'op_i' + n; fr = (this.t * 12 + i * 11) % (C3[id][1] - 1); }
      if (o.c !== id) { o.pr = o.c ? C3[o.c][0] + o.f : 0; o.b = o.c ? 0 : 1; o.c = id; } o.f = fr; o.b = Math.min(1, o.b + dt * 4); const wk = sm(.05, .3, m.wa) * (m.dead ? 0 : 1), a = (X + (X1 - X) * wk) * S, b = (Z + (Z1 - Z) * wk) * S;
      AA[0] = x + a * k + b * q; AA[2] = z + b * k - a * q; AA[1] = landH(this.land, AA[0], AA[2]) - sink; AA[3] = yaw; AA[4] = C3[id][0] + fr; AA[5] = o.pr; AA[6] = o.b * o.b * (3 - 2 * o.b); AA[7] = (m.seed * 3.7 + i * .37) % 1; AA[8] = 0; AA[9] = wk; AA[10] = size; R.man(W, AA, ahead < -1.5 ? -1 : near, sh);
      if (n === 'b' && !m.dead && m.wa < .1 && c > L * .70 && c <= L * .90) { const [hx, hy, hz] = this.grip(AA[4]); R.put3('stone3', AA[0] + (hx * k + hz * q) * size, AA[1] + hy * size, AA[2] + (hz * k - hx * q) * size, yaw, { s: S }); }
    });
  }
  man(m, al, dt) {
    if (m.u.id === 'catapult' && U.tCo.value) return this.engine(m, al, dt);
    const u = m.u, s = m.s; if (!FOOT.has(u.id)) return RIDE[u.id] && P.BE ? this.rider(m, al, dt) : super.man(m, al, dt); const lk = s.lk || (this.looks || [])[s.slot || 0] || 'town', W = m.w3 && m.w3k === lk + u.id ? m.w3 : (m.w3k = lk + u.id, m.w3 = wear(u.id, lk)); if (!W) return super.man(m, al, dt);
    let x = m.px + (m.x - m.px) * al, z = m.pz + (m.z - m.pz) * al, yaw = m.pyaw + wrapA(m.yaw - m.pyaw) * al; let y = landH(this.land, x, z); const run = clamp(m.mv / (u.speed * .9), 0, 1.25), at = m.atk > 0 ? Math.max(0, 1 - (m.atk + (1 - al) / 30) / (m.aT || .5)) : 0, late = (1 - al) / 30; if (s.hid && !m.dead && this.sees && !this.sees(m.side) && !this.rich) return;
    m.wa = (m.wa || 0) + (run - (m.wa || 0)) * Math.min(1, dt * 10); const want = u.range && s.ammo > 0 ? (s.shoot && !s.fall ? 1 : 0) : (m.mel > 0 || s.o === 'hold' && s.nd < 15 || s.nd < 11 || m.run > 5) && s.state !== 'rout' ? 1 : 0; m.aim = (m.aim || 0) + (want - (m.aim || 0)) * Math.min(1, dt * 7); m.lph = m.ph;
    let d = 0, up = 0; if (m.dead) { d = Math.min(.73, Math.max(0, m.dt - late) / 1.4 + .001); if (m.out) { const T = (this.rich ? 7 : 9) + m.seed * 5; m.dn = (m.dn === undefined ? 0 : m.dn) + dt; if (m.dn > T) { up = -(m.dn - T) * .25; if (up < -.7) { m.gone = true; return; } } } const l = Math.hypot(m.fx || 0, m.fz || 0) || 1, k = Math.min(1, Math.max(0, m.dt - late) * 3) * .9; x += (m.fx || 0) / l * k; z += (m.fz || 0) / l * k; yaw = Math.atan2(-(m.fx || 0), -(m.fz || 1)); if (m.toss) { const q = clamp((m.dt - late) / m.toss.T, 0, 1); x = m.x + m.toss.x * q; z = m.z + m.toss.z * q; up = m.toss.y * 4 * q * (1 - q); yaw += q * 5; } y = landH(this.land, x, z); }
    if (at > 0 && !(m.lat > 0) || at < m.lat - .2) m.kd = (m.kd === undefined ? m.seed * 97 | 0 : m.kd + 1 + (m.seed * 13 & 1)) % 4; m.lat = at; const w = this.sway(m, dt, yaw, run, at, x, z), g = this.pose(m, W, run, at, w, dt), pk = s.pop === undefined || s.pop >= 1 ? 1 : Math.max(.01, s.pop), size = u.size * pk * BIG * (.97 + (m.seed * 13.7 % 1) * .07), R = this.R, e = this.C.eye, f = this.C.f, dx = x - e[0], dy = y + 1 - e[1], dz = z - e[2], D = Math.hypot(dx, dy, dz), ahead = dx * f[0] + dy * f[1] + dz * f[2], px = this.lodK / Math.max(.5, D), near = px > 430 ? 0 : px > 150 ? 1 : px > 52 ? 2 : 3;
    AA[0] = x; AA[1] = y + up + (s.hid ? -.25 : 0); AA[2] = z; AA[3] = yaw + (s.mess > 0 && !m.dead ? Math.sin(this.t * 9 + m.seed * 9) * .5 : 0); AA[4] = this.clip(g.c)[0] + g.f; AA[5] = g.pr; AA[6] = g.b * g.b * (3 - 2 * g.b); AA[7] = m.seed; AA[8] = g.hide; AA[9] = g.s; AA[10] = size; const T = this.cam.T, sh = Math.abs(x - T[0]) < R.sH && Math.abs(z - T[2]) < R.sH * 1.1 ? D < 5 ? 1 : D < 12 ? 2 : 3 : 0; R.man(W, AA, ahead < -1.5 || D < 1.6 && !this.keep ? -1 : near, sh);
    if (W.flag && !m.dead && (m === s.lead || (s.men || [])[0] === m)) { const c = Math.cos(yaw), q = Math.sin(yaw), [hx, hy, hz] = this.grip(AA[4]); R.flag(W, x + (hx * c + hz * q) * size, y + Math.max(4.1, hy * size + 2.6), z + (hz * c - hx * q) * size); }
    if (m.dead && !m.thud && d > .33 && !m.toss) { m.thud = true; this.dust(x, z, this.rich ? 5 : 3, .75); if (this.rich) this.clods(x, y, z, 5, 2.4); } if (this.rich && !m.dead) this.micro(m, x, y, z, yaw, at, dt); else if (!m.dead && g.s > 3.4 && D < 60 && Math.random() < dt * 1.3) this.part(0, x, y + .2, z, .4 + Math.random() * .4, this.dustC, .9 + Math.random() * .5, { vx: (Math.random() - .5) * .6, vz: (Math.random() - .5) * .6, vy: .35, a: .42, gr: 1.5, r: Math.random() * 6 });
  }
  /* a man and his animal. The animal's gait comes from its speed, its hooves stand still on the ground; the man sits where its back is and moves with it */
  rider(m, al, dt) {
    const u = m.u, s = m.s, [kind, gear] = RIDE[u.id], B = P.BE[kind], CB = B.clips, big = kind === 'elephant', lk = s.lk || (this.looks || [])[s.slot || 0] || 'town'; if (m.w3k !== lk + u.id) { m.w3k = lk + u.id; m.w3 = wear(u.id, lk); m.b3 = Object.assign({}, m.w3, { p: [kind + '/' + kind, ...gear.map(g => kind + '/' + g)] }); if (big) m.c3 = wear('archer', lk); }
    const W = m.w3; if (s.hid && !m.dead && this.sees && !this.sees(m.side) && !this.rich) return; let x = m.px + (m.x - m.px) * al, z = m.pz + (m.z - m.pz) * al, yaw = m.pyaw + wrapA(m.yaw - m.pyaw) * al; const run = clamp(m.mv / (u.speed * .9), 0, 1.25), at = m.atk > 0 ? Math.max(0, 1 - (m.atk + (1 - al) / 30) / (m.aT || .5)) : 0, late = (1 - al) / 30;
    m.wa = (m.wa || 0) + (run - (m.wa || 0)) * Math.min(1, dt * 10); const want = u.range && s.ammo > 0 ? (s.shoot && !s.fall ? 1 : 0) : (m.mel > 0 || s.o === 'hold' && s.nd < 15 || s.nd < 11) && s.state !== 'rout' ? 1 : 0; m.aim = (m.aim || 0) + (want - (m.aim || 0)) * Math.min(1, dt * 7); m.lph = m.ph;
    let up = 0; if (m.dead) { if (m.out) { const T = (this.rich ? 7 : 9) + m.seed * 5; m.dn = (m.dn === undefined ? 0 : m.dn) + dt; if (m.dn > T) { up = -(m.dn - T) * .4; if (up < (big ? -2.4 : -1.3)) { m.gone = true; return; } } } const l = Math.hypot(m.fx || 0, m.fz || 0) || 1, k = Math.min(1, Math.max(0, m.dt - late) * 3) * .4; x += (m.fx || 0) / l * k; z += (m.fz || 0) / l * k; }
    const y = landH(this.land, x, z); if (at > 0 && !(m.lat > 0) || at < m.lat - .2) m.kd = (m.kd === undefined ? m.seed * 97 | 0 : m.kd + 1 + (m.seed * 13 & 1)) % 4; m.lat = at; const w = this.sway(m, dt, yaw, run, at, x, z); if (s.mess > 0 && !m.dead) yaw += Math.sin(this.t * 7 + m.seed * 9) * .4;
    const pk = s.pop === undefined || s.pop >= 1 ? 1 : Math.max(.01, s.pop), size = u.size * pk * BIG * (.97 + (m.seed * 13.7 % 1) * .06), g = this.gait(m, W, B, at, w, dt, size), R = this.R, e = this.C.eye, f = this.C.f, dx = x - e[0], dy = y + 1.4 - e[1], dz = z - e[2], D = Math.hypot(dx, dy, dz), ahead = dx * f[0] + dy * f[1] + dz * f[2], px = this.lodK / Math.max(.5, D), lod = ahead < (big ? -4 : -2.2) || D < 1.8 && !this.keep ? -1 : px > 430 ? 0 : px > 170 ? 1 : px > 60 ? 2 : 3, T = this.cam.T, sh = Math.abs(x - T[0]) < R.sH && Math.abs(z - T[2]) < R.sH * 1.1 ? D < 6 ? 1 : D < 14 ? 2 : 3 : 0;
    this.mount(m.b3, W, B, g, x, y + up, z, yaw, size, m.seed, lod, sh, big && !m.dead ? m : null);
    if (m.dead && !m.thud && m.dt > .7) { m.thud = true; this.dust(x, z, (this.rich ? 7 : 5) * (big ? 3 : 1), big ? 2.4 : 1.1); if (this.rich) this.clods(x, y, z, big ? 16 : 8, 3); }
    if (big && !m.dead && m.wa > .2) { const n = Math.floor(g.h.f / CB[g.h.c][1] * 4); if (n !== g.st) { g.st = n; this.dust(x, z, 3, 1.2); if (!STILL && this.cam.d < 60) this.shake = Math.max(this.shake, .22 * (1 - this.cam.d / 70)); } }
    if (big && !m.dead && !STILL) this.breath(m, u, x, y, z, yaw, dt); if (this.rich && !m.dead) this.micro(m, x, y, z, yaw, at, dt); else if (!m.dead && g.s > 3.4 && D < 90 && Math.random() < dt * 5) this.part(0, x, y + .25, z, .42 + Math.random() * .35, this.dustC, .55, { vy: .85, a: .5, gr: 1.2, r: Math.random() * 6 });
  }
  gait(m, W, B, at, w, dt, size) {
    const C3 = P.H.clips, CB = B.clips, H = W.h, u = m.u, s = m.s, g = m.g4 || (m.g4 = { h: { c: 'idle', f: m.seed * 40, pr: 0, b: 1 }, r: { c: H + 'stand', f: 0, pr: 0, b: 1 }, s: 0, at: 0, hide: 0 }), h = g.h, r = g.r, go = (q, C, c, f) => { if (c !== q.c) { q.pr = C[q.c][0] + q.f; q.b = 0; q.c = c; } q.f = f; }, has = n => C3[H + n] ? H + n : C3[H + 'stand'] ? H + 'stand' : 'stand', sp = m.dead ? 0 : Math.min(12, m.mv || 0); g.s += (sp - g.s) * Math.min(1, dt * 6); h.b = Math.min(1, h.b + dt * (m.dead ? 6 : 5)); r.b = Math.min(1, r.b + dt * (m.dead ? 6 : 6)); g.hide = 0;
    if (m.dead) { const n = CB.die[1] - 1, f = Math.min(n, m.dt * 31); go(h, CB, 'die', f); const c = has('die'); go(r, C3, c, Math.min(C3[c][1] - 1, f / n * (C3[c][1] - 1))); return g; }
    const shoots = u.range && s.ammo > 0 && m.mel <= 0, strike = at > 0 && (!shoots || !u.range), k = u.beast ? .8 : 1, c0 = strike && g.s < 1.3 ? (CB.hit2 && (m.kd || 0) & 1 ? 'hit2' : 'hit') : g.s < .3 ? (CB.idle2 && m.seed > .5 ? 'idle2' : 'idle') : g.s < 2.5 * k || !CB.gallop ? 'walk' : g.s < 5 && CB.trot ? 'trot' : 'gallop', q = CB[c0], n = q[1];
    if (/^hit/.test(c0)) go(h, CB, c0, at * (n - 1)); else { const st = q[4] > .5 && !/idle/.test(c0) ? q[4] * size : 0; if (c0 !== h.c) go(h, CB, c0, /idle|hit/.test(h.c) ? m.seed * n : h.f / CB[h.c][1] * n); h.f = (h.f + (st ? g.s * dt / st * n : dt * 24)) % n; }
    if (shoots && m.aim > .2 && C3[H + 'aim']) { const N = C3[H + 'aim'][1] - 1; let e = clamp(w.e, -1, 1); if (at > 0) e = Math.max(0, .15 - at * .2); g.q = g.q === undefined ? e : g.q + (e - g.q) * Math.min(1, dt * (at > 0 && at < .3 ? 60 : 16)); go(r, C3, H + 'aim', (g.q + 1) * .5 * N); if (g.q > -.2 && !(at > 0 && at < .5)) g.hide |= 2; return g; } g.q = undefined;
    if (strike && CUT[H]) { const L = CUT[H], c = L[(m.kd || 0) % L.length], q = C3[c], hit = q[3], n = q[1] - 1; if (at < g.at - .2 && r.c === c) { r.pr = q[0] + r.f; r.b = 0; } g.at = at; go(r, C3, c, at < .38 ? at / .38 * hit : hit + (at - .38) / .62 * (n - hit)); return g; } g.at = 0;
    const c = has({ walk: 'walk', trot: 'jog', gallop: 'sprint' }[h.c] || (m.aim > .5 ? 'ready' : 'stand')); go(r, C3, c, h.f / CB[h.c][1] * C3[c][1]); return g;
  }
  /* the two (or five) of them onto the lists: the seat is where the back of the animal is in this very picture */
  mount(b3, W, B, g, x, y, z, yaw, size, seed, lod, sh, crew) {
    const R = this.R, C3 = P.H.clips, CB = B.clips, h = g.h, r = g.r, ease = v => v * v * (3 - 2 * v), row = CB[h.c][0] + h.f, hb = ease(h.b), S = Math.sin(yaw), C = Math.cos(yaw), seat = (n, o) => { const A = B.seat[n], at = v => { const i = Math.min(A.length / 4 - 2, Math.floor(v)), f = v - i; return [0, 1, 2, 3].map(j => A[i * 4 + j] * (1 - f) + A[i * 4 + 4 + j] * f); }, a = at(row); if (hb < .999) { const p = at(h.pr); for (let j = 0; j < 4; j++) a[j] = p[j] * (1 - hb) + a[j] * hb; } const X = a[0] + o[0], Y = a[1] + o[1] * Math.cos(a[3]) + o[2] * Math.sin(a[3]), Z = a[2] + o[2] * Math.cos(a[3]) - o[1] * Math.sin(a[3]); return [x + (X * C + Z * S) * size, y + Y * size, z + (Z * C - X * S) * size, a[3]]; };
    AA.set([x, y, z, yaw, row, h.pr, hb, seed, 0, 0, size, 0]); R.man(b3, AA, lod, sh);
    const first = Object.keys(B.seat)[0], own = C3[r.c][5], q = own ? [x, y, z, 0] : seat(first, [0, 0, 0]); AA.set([q[0], q[1], q[2], yaw, C3[r.c][0] + r.f, r.pr, ease(r.b), seed, g.hide, g.s, size, q[3]]); R.man(W, AA, lod, sh);
    if (crew && B.seat['prop-turret'] && crew.c3) { const t = this.t, c = C3.bo_aim, d = C3.bo_stand; for (let i = 0; i < 2; i++) { const p = seat('prop-turret', [(i ? .22 : -.2), .28, i ? .46 : -.42]), sh2 = crew.aim > .3 || crew.mel > 0, u_ = (t * .42 + i * .5 + seed) % 1, f = sh2 ? (u_ < .45 ? u_ / .45 * .5 : u_ < .8 ? .5 + (u_ - .45) / .35 * .5 : u_ < .84 ? 1 : .5) * (c[1] - 1) : (t * 24 + i * 30) % d[1]; AA.set([p[0], p[1], p[2], yaw + (i ? .5 : -.4), (sh2 ? c : d)[0] + f, 0, 1, (seed * 3.7 + i * .37) % 1, sh2 && u_ < .3 ? 2 : 0, 0, size, 0]); R.man(crew.c3, AA, lod < 0 ? lod : Math.max(lod, 1), 0); } }
    AA[11] = 0;
  }
  grip(row) { const [b, x, y, z] = P.H.grip, o = (Math.round(row) * P.H.bones + b) * 12, h = i => T3.DataUtils.fromHalfFloat(P.an[o + i]); return [0, 4, 8].map((k, i) => (h(k) * x + h(k + 1) * y + h(k + 2) * z + h(k + 3)) * (i === 1 ? TALL : SLIM)); }
  grass() { } // the new ground has its own
  /* one figure alone, without the field: for the cards and for the squad he touches */
  alone(R, f) { const vis = [R.gnd, R.tuft, R.dome, R.fl && R.fl.o, ...(R.lie || []).map(q => q.o)], ev = R.every, sow = R.sow, L = R.L3; R.every = 1; R.sow = () => { }; R.L3 = V3.norm([-.72, .55, .35]); for (const q of vis) if (q) R.scene.remove(q); try { f(); } finally { for (const q of vis) if (q) R.scene.add(q); R.sow = sow; R.every = ev; R.L3 = L; R.again = 1; } }
  /* the squad he touches: one of them, large, in front of the field, and he shows how he fights */
  bust(o) {
    const R = this.R, T = R.T, un = o.un, lk = o.id.includes('_') ? o.id.slice(0, o.id.lastIndexOf('_')) : 'you', W = FOOT.has(un) ? wear(un, lk) : null, yaw = .55 + Math.sin(o.t * .55) * .22, u = o.u; R.begin(o.e, null);
    if (W) { const M = this.bm && this.bm.id === o.id ? this.bm : (this.bm = { id: o.id, u: { range: u.range }, s: { ammo: 9 }, seed: .31, mel: u.range ? 0 : 1, aim: 1, mv: 0, stun: 0, ch: 0, kd: 0 }), n = Math.floor(o.t / 2.5), q = o.t % 2.5; M.kd = n; const g = this.pose(M, W, 0, u.range ? q < .5 && o.t > 2 ? .02 + q * 1.9 : 0 : o.at, { e: u.range ? clamp((q - .9) / 1.1, 0, 1) * (q > .9 ? 1 : 0) - (q > .5 && q < .9 ? Math.sin((q - .5) / .4 * Math.PI) : 0) : 0, g: 0 }, 1 / 60); AA.set([0, 0, 0, yaw, this.clip(g.c)[0] + g.f, g.pr, g.b * g.b * (3 - 2 * g.b), .31, g.hide, 0, BIG]); R.man(W, AA, 0, 1); if (W.flag) { const h = this.grip(AA[4]), a = Math.sin(yaw), c = Math.cos(yaw); R.flag(W, (h[0] * c + h[2] * a) * BIG, 4.1, (h[2] * c - h[0] * a) * BIG); } }
    else if (RIDE[un] && P.BE) this.posed(un, lk, yaw, o.ride ? 'trot' : o.big ? 'walk' : 'idle', o.t, o.at, u.range);
    else R.inst(o.id, 0, 0, 0, yaw, o.ride || o.big ? o.t * (o.big ? 2.4 : 8.6) : 0, o.ride ? .9 : o.big ? .5 : 0, o.at, 0, 0, 0, 1, o.team, u.range || o.at > 0 ? 1 : 0, .31, 0, 0, Math.sin(o.t * 1.3) * .03, Math.sin(o.t * .9) * .02, 0, 0);
    T.resetState(); T.setRenderTarget(null); T.setViewport(o.X, o.Y, o.W, o.H); T.setScissor(Math.max(0, o.X), Math.max(0, o.Y), o.W, o.H); T.setScissorTest(true); T.clear(false, true, false); this.alone(R, () => R.toonAll({ vp: o.vp, eye: o.e, right: [o.V[0], o.V[4], o.V[8]], up: [o.V[1], o.V[5], o.V[9]], f: V3.norm([0, o.y - o.e[1], -o.d]), T: [0, 1.2, 0], d: 8 })); T.setScissorTest(false); T.setViewport(0, 0, this.cv.width, this.cv.height);
  }
  /* a rider alone, for the cards */
  posed(un, lk, yaw, gait, t, at, aim) {
    const [kind, gear] = RIDE[un], B = P.BE[kind], W = wear(un, lk), C3 = P.H.clips, CB = B.clips, H = W.h, c = CB[gait] ? gait : 'walk', b3 = Object.assign({}, W, { p: [kind + '/' + kind, ...gear.map(g => kind + '/' + g)] }), f = t * 24 % CB[c][1], L = CUT[H], n = Math.floor(t / 2.5), k = at > 0 && L ? L[n % L.length] : aim && C3[H + 'aim'] ? H + 'aim' : C3[H + ({ walk: 'walk', trot: 'jog' }[c] || 'stand')] ? H + ({ walk: 'walk', trot: 'jog' }[c] || 'stand') : H + 'stand', q = C3[k], rf = at > 0 && L ? (at < .38 ? at / .38 * q[3] : q[3] + (at - .38) / .62 * (q[1] - 1 - q[3])) : k === H + 'aim' ? (gait === 'idle' ? .86 : .5 + .5 * Math.min(1, t % 2.5 / 1.6)) * (q[1] - 1) : f / CB[c][1] * q[1];
    this.mount(b3, W, B, { h: { c, f, pr: 0, b: 1 }, r: { c: k, f: rf, pr: 0, b: 1 }, s: 0, hide: H === 'ha_' ? 2 : 0 }, 0, 0, 0, yaw, (K.U[un] ? K.U[un].size || 1 : 1) * BIG, .31, 0, 1, kind === 'elephant' ? { c3: wear('archer', lk), aim: 1, mel: 0 } : null);
  }
  /* small pictures of every troop for the cards: one man on a dark ground */
  thumb(id, team, size = 200, o = {}) {
    const R = this.R, T = R.T, S = size * 2, un = id.split('_').pop(), lk = id.includes('_') ? id.slice(0, id.lastIndexOf('_')) : 'you', W = FOOT.has(un) ? wear(un, lk) : null, u = K.U[un], Kk = o.K || (RIDE[un] && P.BE ? un === 'elephant' ? [2.75, 7.4] : [1.62, un === 'lancer' ? 4.4 : 4.0] : u && u.beast ? [2.95, 9.4] : u && u.horse ? [un === 'lancer' ? 2.0 : 1.9, 5.2] : un === 'catapult' ? [1.62, 5.9] : un === 'banner' ? [2.2, 5.6] : un === 'spear' || un === 'whitecoat' ? [1.62, 3.9] : un === 'pike' ? [2.1, 5.2] : [1.36, 3.2]), yaw = o.yaw === undefined ? (team ? -.5 : .5) : o.yaw, y = Kk[0], h = Kk[1], d = h / 2 / Math.tan(.17), e = [0, y + d * .16, d], V = K.M4.look(e, [0, y, 0]), vp = K.M4.mul(K.M4.persp(.34, 1, 1, 100, 0, 0), V), old = R.env, name = R.env.name, L0 = R.landO;
    const rt = this.rt && this.rt.width === S ? this.rt : (this.rt && this.rt.dispose(), this.rt = new T3.WebGLRenderTarget(S, S, { samples: 4, type: T3.HalfFloatType })); R.env = Object.assign({}, old, { t: o.t || 1.3, name: 'plain', L: V3.norm(o.L || [-.72, .55, .35]), sun: LOOK.plain.sun.slice(), shade: LOOK.plain.shade.slice(), ridge: 0, snow: 0, wet: 0 }); R.weather(); R.begin(e, null); R.landO = {};
    if (W) { const C3 = P.H.clips, has = n => C3[W.h + n] ? W.h + n : n, c = o.wa ? has('walk') : W.h === 'bo_' ? 'bo_aim' : W.h === 'xb_' ? 'xb_aim' : has(o.at ? 'ready' : 'stand'), n = C3[c][1] - 1; AA.set([0, 0, 0, yaw, C3[c][0] + (c === 'bo_aim' || c === 'xb_aim' ? n * .86 : o.wa ? (o.ph || 0) % 1 * n : 4), 0, 1, o.seed || .31, (W.flag ? 1 : 0) | (W.h === 'bo_' ? 2 : 0), 0, BIG]); R.man(W, AA, 0, 1); if (W.flag) { const g = this.grip(AA[4]), q = Math.sin(yaw), k = Math.cos(yaw); R.flag(W, (g[0] * k + g[2] * q) * BIG, 4.1, (g[2] * k - g[0] * q) * BIG); } } else if (RIDE[un] && P.BE) this.posed(un, lk, yaw, o.wa ? 'trot' : 'idle', o.wa ? (o.ph || 0) * .8 : .4, o.at || 0, un === 'harcher'); else R.inst(id, 0, 0, 0, yaw, o.ph || 0, o.wa || 0, o.at || 0, o.gd || 0, 0, 0, 1, team, o.aim === undefined ? (un === 'harcher' ? 1 : 0) : o.aim, o.seed || .31, 0, o.ch || 0);
    T.resetState(); T.setRenderTarget(rt); T.setClearColor(0, 0); T.clear(true, true, true); this.alone(R, () => R.toonAll({ vp, eye: e, right: [V[0], V[4], V[8]], up: [V[1], V[5], V[9]], f: V3.norm([0, y - e[1], -d]), T: [0, 1.2, 0], d: 8 })); const Q = this.quad || (this.quad = (() => { const m = new T3.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, x: { value: 1 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D t;uniform float x;void main(){vec4 q=texture(t,v);vec3 c=max(q.rgb/max(q.a,.001),0.)*x;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c;gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),q.a);}' }), s = new T3.Scene(), o = new T3.Mesh(new T3.PlaneGeometry(2, 2), m); o.frustumCulled = false; s.add(o); return { s, m, c: new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1) }; })()), out = this.rt2 && this.rt2.width === S ? this.rt2 : (this.rt2 && this.rt2.dispose(), this.rt2 = new T3.WebGLRenderTarget(S, S)); Q.m.uniforms.t.value = rt.texture; Q.m.uniforms.x.value = DAY.plain.exp / .6; T.setRenderTarget(out); T.clear(true, true, true); T.render(Q.s, Q.c); const H = new Uint8Array(S * S * 4); T.readRenderTargetPixels(out, 0, 0, S, S, H); T.setRenderTarget(null); R.landO = L0; R.env = old; R.weather(); R.sH = 0;
    const c = document.createElement('canvas'); c.width = c.height = S; const cx = c.getContext('2d'), im = cx.createImageData(S, S), D = im.data; for (let j = 0; j < S; j++) D.set(H.subarray((S - 1 - j) * S * 4, (S - j) * S * 4), j * S * 4); cx.putImageData(im, 0, 0); const q = document.createElement('canvas'); q.width = q.height = size; const zc = q.getContext('2d'); zc.imageSmoothingQuality = 'high'; zc.drawImage(c, 0, 0, size, size); return q;
  }
}

/* ---------- fire: a film of real flames (data/fire.webp: 8 x 8 pictures of flame one, flame two, smoke), each fire is one or two upright sheets of it ---------- */
class Flames {
  constructor(scene, max = 64) {
    this.a = new Float32Array(max * 4); this.b = new Float32Array(max * 4); this.n = 0; this.max = max; const g = this.g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); for (const k of ['a', 'b']) { const q = new T3.InstancedBufferAttribute(this[k], 4); q.setUsage(T3.DynamicDrawUsage); g.setAttribute('i' + k, q); this['q' + k] = q; } g.instanceCount = 0;
    const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, side: T3.DoubleSide, uniforms: { tFi: { value: P.fi || null }, tAir: U.tAir, uT: U.uT, uR: { value: new T3.Vector3(1, 0, 0) }, uUp: { value: new T3.Vector3(0, 1, 0) } },
      vertexShader: `attribute vec4 ia,ib;uniform vec3 uR,uUp;varying vec2 vU;varying vec4 vI;void main(){vU=position.xy+vec2(.5,0.);vI=vec4(ib.xy,step(1.5,abs(ib.y)),ia.w);float h=ia.w,w=h*(vI.z>.5?.42:.667);vec3 up=normalize(mix(vec3(0.,1.,0.),uUp,.30)),b=vec3(ib.z,0.,ib.w);vec3 p=ia.xyz+uR*position.x*w+up*(position.y-.03)*h+b*h*position.y*position.y*.62;p.y-=dot(b,b)*h*position.y*.18;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `precision highp float;uniform sampler2D tFi,tAir;uniform float uT;varying vec2 vU;varying vec4 vI;
float fr(vec2 u,float f,float s){f=mod(floor(f),64.);return texture2D(tFi,vec2((mod(f,8.)+clamp(u.x,.01,.99))/8.,(floor(f/8.)+clamp(u.y,.01,.99)+8.*s)/24.)).r;}
void main(){float sd=vI.x,pw=abs(vI.y),k;vec2 u=vU;vec3 c;
 if(vI.z>.5){ pw-=2.; /* the small quiet flame of a lamp */ float s=(texture2D(tAir,vec2(sd,uT*.55)).g-.5)*.22*u.y*u.y+(texture2D(tAir,vec2(sd+.4,uT*1.7)).g-.5)*.10*u.y; float x=(u.x-.5-s)*2.,y=(u.y-.05)/(.72+.22*texture2D(tAir,vec2(sd+.7,uT*.8)).r); float w=y<0.||y>1.?0.:.52*pow(y,.42)*pow(1.-y,.80)*1.75; k=smoothstep(w,w*.35,abs(x))*step(.001,w); float in_=smoothstep(w*.75,0.,abs(x))*smoothstep(1.,.35,y); c=mix(vec3(1.,.40,.07),vec3(1.,.80,.38),smoothstep(.15,.75,in_)); c=mix(c,vec3(1.,.95,.78),smoothstep(.6,1.,in_)); c=mix(c,vec3(.16,.24,.62),smoothstep(.22,.02,y)*.7); k*=mix(.55,1.,smoothstep(.0,.25,y))*pw; gl_FragColor=vec4(c*k,k*.55); return; }
 vec2 q=vec2(.5+(u.x-.5)*.62,.95-u.y*.93); q.x+=(texture2D(tAir,vec2(u.x*.35+sd,u.y*.35-uT*.75)).g-.5)*.13*u.y; float t=uT*25.+sd*640.,s=step(.5,fract(sd*7.3)); if(fract(sd*3.1)>.5)q.x=1.-q.x; float a=mix(fr(q,t,s),fr(q,t+1.,s),fract(t)); float n=texture2D(tAir,vec2(u.x*.8+sd*3.,u.y*.75-uT*1.25)).g,n2=texture2D(tAir,vec2(u.x*2.1+sd*5.,u.y*1.6-uT*2.3)).g;
 a*=.70+.85*(n-.5)*1.4+.45*(n2-.5)+.22; a*=smoothstep(1.,.72,u.y)*pw; k=smoothstep(.10,.55,a); c=mix(vec3(.42,.035,.0),vec3(.98,.27,.025),smoothstep(.08,.36,a)); c=mix(c,vec3(1.,.63,.16),smoothstep(.34,.60,a)); c=mix(c,vec3(1.,.90,.58),smoothstep(.58,.92,a)); gl_FragColor=vec4(c*k,k*.42*smoothstep(.0,.3,a)); }` }); m.blending = 5; m.blendSrc = 201; m.blendDst = 205; m.blendEquation = 100; m.premultipliedAlpha = true; this.m = m; this.o = new T3.Mesh(g, m); this.o.frustumCulled = false; this.o.renderOrder = 20; scene.add(this.o);
  }
  begin(r, u) { this.n = 0; this.m.uniforms.uR.value.set(...r); this.m.uniforms.uUp.value.set(...u); if (!this.m.uniforms.tFi.value && P.fi) this.m.uniforms.tFi.value = P.fi; }
  /* p: foot of the flame, h: its height in metres, bx bz: how the air pushes it */
  put(p, h, seed, power = 1, bx = 0, bz = 0, lamp = 0) { if (this.n >= this.max || power < .02) return; const i = this.n++ * 4; this.a[i] = p[0]; this.a[i + 1] = p[1]; this.a[i + 2] = p[2]; this.a[i + 3] = h; this.b[i] = seed; this.b[i + 1] = power + (lamp ? 2 : 0); this.b[i + 2] = bx; this.b[i + 3] = bz; }
  end() { this.g.instanceCount = this.n; this.o.visible = this.n > 0 && !!this.m.uniforms.tFi.value; this.qa.needsUpdate = this.qb.needsUpdate = true; }
}
/* made by tools/walk_sounds.py */
const WALK_SND = {"one":{"sand":[[0.4,0.451],[1.534,0.497],[2.711,0.497],[3.89,0.497]],"grav":[[0.941,0.504],[2.121,0.5],[3.298,0.501],[4.477,0.483]],"plank":[[5.05,0.553],[5.693,0.427],[6.211,0.615],[6.916,0.465]],"snow":[[7.471,0.667],[8.228,0.375],[8.693,0.291],[9.074,0.291]],"wade":[[9.455,0.791],[10.336,0.805],[11.231,0.794],[12.115,0.806]],"creak":[[13.01,1.94],[15.041,1.436],[16.567,2.543]],"latch":[[19.199,0.6]],"bang":[[19.89,1.395]],"knock":[[21.374,0.699],[22.164,0.972],[23.226,0.734]],"rope":[[24.05,1.3],[25.44,0.89]],"chain":[[26.421,1.233]],"stone":[[27.744,3.745]],"gate":[[31.579,3.541]],"crumb":[[35.21,1.686]],"fall":[[36.986,5.4]],"jar":[[42.476,3.265],[45.83,3.463],[49.383,3.362]],"plunge":[[73.795,1.784]],"gust":[[75.669,3.6]],"thunder":[[79.359,6.2]],"grain":[[85.649,2.184]],"horse":[[87.923,1.371],[89.384,1.592]],"neigh":[[91.066,1.187]],"hoof":[[92.343,0.714],[93.147,0.759]],"sheep":[[93.996,1.11]],"goat":[[95.196,0.888]],"hen":[[96.174,1.793]],"owl":[[98.057,2.215]],"wings":[[100.362,1.252]],"bats":[[101.703,2.013]],"rat":[[108.027,0.386],[108.503,0.536],[109.129,0.673]],"pers":[[109.892,0.674],[110.656,0.668],[111.414,0.52],[112.025,0.758],[112.873,0.896],[113.859,1.053],[115.002,0.892]],"lat":[[115.984,0.43],[116.504,0.743],[117.337,0.848]],"cough":[[118.274,0.758],[119.123,1.069]],"shiver":[[126.022,1.1],[127.212,1.1]],"coin":[[128.402,0.305],[128.797,0.349]],"cloth":[[129.236,0.7],[130.026,0.7]],"wood":[[130.816,0.609],[131.516,0.507]],"break":[[132.113,0.616]]},"loop":{"wind":[52.955,8.0],"storm":[61.275,7.0],"water":[68.595,5.0],"bees":[103.927,3.9],"snore":[120.402,4.1],"heart":[124.822,1.0],"mill":[132.939,3.6]}};
/* made by tools/deep_sounds.py */
const DEEP_SND = {"one":{"giant":[[0.4,2.316],[2.806,2.422],[5.318,2.333],[7.741,2.391]],"huff":[[10.222,2.682],[12.994,3.096],[16.18,3.239]],"sniff":[[19.509,0.42],[20.019,0.52],[20.629,0.62],[21.339,0.72]],"moan":[[22.149,10.034],[32.273,6.7],[39.063,15.85]],"blast":[[55.003,10.699],[65.792,9.993]],"feel":[[75.875,1.1],[77.065,1.35],[78.505,1.518],[80.113,1.85]],"rip":[[82.053,1.54]],"taut":[[83.682,2.555]],"coal":[[86.327,0.934],[87.352,1.089],[88.531,1.278],[89.899,1.564]]},"loop":{"draw":[91.673,9.362],"hush":[101.355,6.5]}};
const PLACES = {}, PI = Math.PI, PI2 = Math.PI / 2, R_ = Math.random, rr = (a, b) => a + R_() * (b - a), lerp_ = (a, b, k) => a + (b - a) * k;
/* ================= PLACES THAT HE WALKS THROUGH HIMSELF (SPOILERS: never tell him what is in them) =================
   One engine for all of them (since 23 Dec 2026). A place is a plan drawn with letters, one letter a square metre, some things in it, and a course: small programs that wait and act (function*).
   Everything has a human or natural reason, HALAL.md holds: no faces, no spirits, no omens. The people come from parts.bin, surfaces from stone-*.avif (kit3d/stone.py, free photographs), the fire from fire.webp, the hand from hand.bin (kit3d/hand.py), sounds from walk.mp3 (tools/walk_sounds.py) and dark.mp3.
   Walk.play({ id, seed, name, look }) -> { n: which end, dead }. What an end means for the war: src/finds.js. Places: kit3d/places*.js, PLACES.id = { ... } */
const Walk = (() => {
  const PI = Math.PI, lerp = (a, b, k) => a + (b - a) * k, cl = clamp, R_ = Math.random, rr = (a, b) => a + R_() * (b - a), fr = () => typeof LNG === 'undefined' || LNG === 'fr', tx = a => Array.isArray(a) ? a[fr() ? 1 : 0] : a, hyp = Math.hypot, near = a => { while (a > PI) a -= TAU; while (a < -PI) a += TAU; return a; };
  /* what things are made of: surface, how many times a metre, colour, how rough, how uneven, 1 = round at the corners */
  const M = { plaster: [0, .42, [.33, .235, .15], .95, .025], lime: [0, .42, [.55, .515, .44], .95, .018], brick: [1, .40, [.30, .205, .13], .95, .02], stone: [2, .36, [.26, .232, .195], .82, .008], dark: [2, .36, [.13, .12, .115], .78, .008], rock: [3, .34, [.20, .175, .15], .88, .26, 1], red: [3, .34, [.31, .155, .09], .9, .26, 1], plank: [4, .5, [.215, .135, .075], .70, 0], log: [11, .9, [.155, .10, .06], .8, 0], grey: [4.1, .5, [.21, .19, .165], .9, 0], reed: [5, .95, [.36, .265, .14], .92, 0], slab: [6, .42, [.27, .24, .20], .68, .006], sand: [7, .45, [.46, .33, .185], 1, .035], earth: [10, .55, [.185, .13, .085], 1, .03], snow: [12, .4, [.62, .68, .78], .85, .05], salt: [8, .38, [.70, .67, .64], .32, .16, 1], saltf: [8.1, .38, [.56, .52, .48], .5, .02], ice: [13, .22, [.22, .31, .39], .14, .12, 1], icef: [13, .19, [.13, .19, .24], .13, .012], drift: [12, .5, [.44, .53, .66], .95, 0], rubble: [9, .55, [.27, .225, .17], .92, .05], clay: [15.1, 1.3, [.40, .20, .105], .62, 0], pot: [15.1, 1.3, [.24, .13, .08], .55, 0], black: [15.2, 1.3, [.020, .017, .015], .9, 0], ash: [10.2, 1.4, [.16, .15, .14], 1, 0], grain: [9.2, 9, [.52, .35, .13], .95, 0], cloth: [14, 3.2, [.36, .10, .07], 1, 0], linen: [14, 3.2, [.50, .44, .345], 1, 0], blue: [14, 3.2, [.07, .15, .22], 1, 0], paper: [15.3, 2, [.60, .52, .36], .9, 0], iron: [15.05, 1.6, [.24, .235, .23], .42, 0, 0, .85], bronze: [15.2, 1.6, [.55, .33, .13], .30, 0, 0, .9], gold: [15.25, 1.6, [.92, .62, .22], .24, 0, 0, 1], bone: [15.2, 1.6, [.62, .56, .44], .7, 0], green: [9.2, 5, [.10, .17, .06], 1, 0], wax: [15.35, 1.5, [.62, .40, .12], .4, 0] };
  const STEP = { sand: 'sand', earth: 'sand', plank: 'plank', log: 'plank', grey: 'plank', slab: 'step', stone: 'step', dark: 'step', rock: 'grav', red: 'grav', salt: 'grav', saltf: 'grav', rubble: 'grav', snow: 'snow', ice: 'step', icef: 'step', drift: 'snow', reed: 'cloth', lime: 'step', plaster: 'sand', brick: 'step', grain: 'sand' };

  /* ---------- shapes ---------- */
  class Geo {
    constructor(L) { this.L = L; this.p = []; this.n = []; this.c = []; this.m = []; this.i = []; this.key = {}; }
    v(p, n, m, ao) { const c = m[2]; this.p.push(...p); this.n.push(...n); this.c.push(c[0], c[1], c[2], ao); this.m.push(m[0], m[1], m[3], m[6] || 0); return this.p.length / 3 - 1; }
    /* a sheet from o along u and v. The unevenness depends only on the place, so neighbours meet without a gap */
    sheet(o, u, v, nu, nv, m, ao = 1, cave = null) {
      const N = V3.norm(V3.cross(u, v)), A = cave ? cave[4] : m[4], f = m[5] || cave ? .62 : .9, id = [], b = this.p.length / 3; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu, c = j / nv, p = [0, 1, 2].map(k => o[k] + u[k] * a + v[k] * c), q = A ? this.L.dis(p, A, f) : null; if (cave) { const e = typeof ao === 'function' ? sm(.75, .45, ao(p, N)) : 1; q[1] = q[1] * e * .6 + this.L.dis(p, m[4], .9)[1] * (1 - e); } id.push(this.v(q ? p.map((x, k) => x + q[k]) : p, N, m, typeof ao === 'function' ? ao(p, N) : ao)); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = id[i + j * (nu + 1)], q = a + 1, r = a + nu + 2, s = a + nu + 1; this.i.push(a, q, r, a, r, s); }
      if (A) { const W = nu + 1, P_ = this.p, nn = new Float32Array(id.length * 3); for (let t = this.i.length - nu * nv * 6; t < this.i.length; t += 3) { const [a, q, r] = [this.i[t], this.i[t + 1], this.i[t + 2]], e = [0, 1, 2].map(k => P_[q * 3 + k] - P_[a * 3 + k]), g = [0, 1, 2].map(k => P_[r * 3 + k] - P_[a * 3 + k]), c = V3.cross(e, g); for (const x of [a, q, r]) for (let k = 0; k < 3; k++) nn[(x - b) * 3 + k] += c[k]; } for (let x = 0; x < id.length; x++) { const c = V3.norm([nn[x * 3], nn[x * 3 + 1], nn[x * 3 + 2]]); for (let k = 0; k < 3; k++) this.n[(b + x) * 3 + k] = c[k]; if (m[5]) { const a = (x % W) / nu, c2 = Math.floor(x / W) / nv, h = [0, 1, 2].map(k => Math.round((o[k] + u[k] * a + v[k] * c2) * 50)).join(); (this.key[h] || (this.key[h] = [])).push(b + x); } } }
    }
    round() { for (const k in this.key) { const L = this.key[k]; if (L.length < 2) continue; const s = [0, 0, 0]; for (const x of L) for (let i = 0; i < 3; i++) s[i] += this.n[x * 3 + i]; const c = V3.norm(s); for (const x of L) for (let i = 0; i < 3; i++) this.n[x * 3 + i] = c[i]; } this.key = {}; }
    box(x, y, z, sx, sy, sz, m, ry = 0, rx = 0, rz = 0, ao = .9) { // x y z: the middle
      m = typeof m === 'string' ? M[m] : m; const wood = m[0] >= 4 && m[0] < 5 || m[0] >= 11 && m[0] < 12; if (wood && Math.max(sx, sz) > sy * 1.15) { const x1 = Math.abs(sx >= sz ? Math.cos(ry) : Math.sin(ry)) > .7071; m = m.slice(); m[1] += x1 ? 10 : 20; } const E = new T3.Euler(rx, ry, rz, 'YXZ'), q = v => { const a = new T3.Vector3(...v).applyEuler(E); return [a.x, a.y, a.z]; }, C = [x, y, z], h = [sx / 2, sy / 2, sz / 2], F = [[[-1, -1, 1], [2, 0, 0], [0, 2, 0]], [[1, -1, -1], [-2, 0, 0], [0, 2, 0]], [[1, -1, 1], [0, 0, -2], [0, 2, 0]], [[-1, -1, -1], [0, 0, 2], [0, 2, 0]], [[-1, 1, 1], [2, 0, 0], [0, 0, -2]], [[-1, -1, -1], [2, 0, 0], [0, 0, 2]]], flat = m.slice(); flat[4] = 0; flat[5] = 0; for (const [o, u, v] of F) this.sheet(V3.add(C, q(o.map((a, i) => a * h[i]))), q(u.map((a, i) => a * h[i])), q(v.map((a, i) => a * h[i])), 1, 1, flat, ao); return this; }
    /* turned on a wheel: [radius, height] from below to above */
    turn(x, y, z, prof, m, n = 14, ao = .92, tilt = 0) { m = typeof m === 'string' ? M[m] : m; const b = this.p.length / 3, W = n + 1, c0 = Math.cos(tilt), s0 = Math.sin(tilt); prof.forEach(([r, h], j) => { const a = prof[Math.max(0, j - 1)], c = prof[Math.min(prof.length - 1, j + 1)], l = hyp(c[1] - a[1], c[0] - a[0]) || 1, nr = (c[1] - a[1]) / l, ny = -(c[0] - a[0]) / l; for (let i = 0; i <= n; i++) { const t = i / n * TAU, s = Math.sin(t), k = Math.cos(t), px = s * r, pz = k * r, nx = s * nr; this.v([x + px * c0 - h * s0, y + h * c0 + px * s0, z + pz], [nx * c0 - ny * s0, ny * c0 + nx * s0, k * nr], m, ao); } }); for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n; i++) { const a = b + j * W + i, q = a + 1, r = a + W + 1, s = a + W; this.i.push(a, q, r, a, r, s); } return this; }
    /* a round beam from a to b */
    beam(a, b, r, m, r2 = r, n = 9) { m = typeof m === 'string' ? M[m] : m; const d = V3.norm(V3.sub(b, a)); if (Math.abs(d[1]) < .6) { m = m.slice(); m[1] += Math.abs(d[0]) > Math.abs(d[2]) ? 10 : 20; } const u = V3.norm(Math.abs(d[1]) > .9 ? [d[1], -d[0], 0] : V3.cross([0, 1, 0], d)), v = V3.cross(d, u), k = this.p.length / 3, W = n + 1; for (const [c, q] of [[a, r], [b, r2]]) for (let i = 0; i <= n; i++) { const t = i / n * TAU, N = V3.add(V3.mul(u, Math.cos(t)), V3.mul(v, Math.sin(t))); this.v(V3.add(c, V3.mul(N, q)), N, m, .9); } for (let i = 0; i < n; i++) { const a = k + i; this.i.push(a, a + 1, a + W + 1, a, a + W + 1, a + W); } for (const [c, q, s] of [[a, r, -1], [b, r2, 1]]) { const o = this.v(c, V3.mul(d, s), m, .8), e = []; for (let i = 0; i <= n; i++) { const t = i / n * TAU; e.push(this.v(V3.add(c, V3.add(V3.mul(u, Math.cos(t) * q), V3.mul(v, Math.sin(t) * q))), V3.mul(d, s), m, .8)); } for (let i = 0; i < n; i++) s > 0 ? this.i.push(o, e[i], e[i + 1]) : this.i.push(o, e[i + 1], e[i]); } return this; }
    ball(x, y, z, a, b, c, m, n = 10) { const pr = []; for (let i = 0; i <= 7; i++) { const t = i / 7 * PI; pr.push([Math.sin(t), -Math.cos(t)]); } const k = this.p.length / 3; this.turn(0, 0, 0, pr, m, n); for (let i = k; i < this.p.length / 3; i++) { const q = this.L.dis([x + this.p[i * 3] * a, y + this.p[i * 3 + 1] * b, z + this.p[i * 3 + 2] * c], .10 * Math.min(a, b, c), 3); this.p[i * 3] = x + this.p[i * 3] * a + q[0]; this.p[i * 3 + 1] = y + this.p[i * 3 + 1] * b + q[1]; this.p[i * 3 + 2] = z + this.p[i * 3 + 2] * c + q[2]; } return this; }
    mesh(mat, dep) { this.round(); const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(this.n, 3)); g.setAttribute('aC', new T3.Float32BufferAttribute(this.c, 4)); g.setAttribute('aM', new T3.Float32BufferAttribute(this.m, 4)); g.setIndex(this.i); const o = new T3.Mesh(g, mat); o.castShadow = o.receiveShadow = true; return o; }
  }
  /* the surface of everything that is built. The pattern lies in the thing itself, so a door keeps its grain when it turns */
  /* a real surface: colour (tCo, light = square x 4, mean 1) and how it leans (tRe). g: colour of three sides, gD: the lean in the room of the thing itself */
  const LOOK3 = SURF + `varying vec4 vC,vM;varying vec3 vP,vN0;vec3 gD;float gH;
vec3 surface(vec3 bn,vec3 bw,float ly,float sc,float ax,vec2 ux,vec2 uy,vec2 uz){vec3 co=vec3(0.);gD=vec3(0.);if(ax>.5){uz=uz.yx;if(ax<1.5)uy=uy.yx;else{uz=uz.yx;ux=ux.yx;}}
 if(bw.x>.04){vec2 u=ux*sc,d=lean(u,ly);co+=pick(u,ly)*bw.x;if(ax>1.5)d=d.yx;gD+=vec3(0.,d.y,d.x)*bw.x;}if(bw.y>.04){vec2 u=uy*sc,d=lean(u,ly);co+=pick(u,ly)*bw.y;if(ax>.5&&ax<1.5)d=d.yx;gD+=vec3(d.x,0.,d.y)*bw.y;}if(bw.z>.04){vec2 u=uz*sc,d=lean(u,ly);co+=pick(u,ly)*bw.z;if(ax>.5&&ax<1.5)d=d.yx;gD+=vec3(d.x,d.y,0.)*bw.z;}return co;}`;
  const levelMat = () => { const m = new T3.MeshStandardMaterial({ side: T3.DoubleSide }); m.name = 'level'; m.userData.u = { tCo: { value: P.co }, tRe: { value: P.re }, uBm: { value: [0, 1, 2].map(() => new T3.Vector4()) }, uBd: { value: [0, 1, 2].map(() => new T3.Vector4()) }, uBc: { value: [0, 1, 2].map(() => new T3.Vector3()) }, uDamp: { value: 0 } };
    return wire(m, 'attribute vec4 aC,aM;varying vec4 vC,vM;varying vec3 vP,vN0,vWN,vT0,vT1,vT2;', 'vec3 objectNormal=normal;vec3 gP=position;vC=aC;vM=aM;vP=position;vN0=normal;vWN=mat3(modelMatrix)*normal;vT0=normalMatrix[0];vT1=normalMatrix[1];vT2=normalMatrix[2];', `uniform vec4 uBm[3],uBd[3];uniform vec3 uBc[3];uniform float uDamp;varying vec3 vWN,vT0,vT1,vT2;float gR;` + LOOK3,
      f => f.replace('#include <color_fragment>', `vec3 bn=normalize(vN0),gn=cross(dFdx(vP),dFdy(vP));gn/=max(length(gn),1e-9);vec3 bw=pow(abs(normalize(bn*.45+gn*sign(dot(gn,bn)+1e-5)*.9)),vec3(6.));bw/=bw.x+bw.y+bw.z;float ly=floor(vM.x+.5),ax=floor(vM.y*.1+.001),sc=vM.y-ax*10.,k0=1.-2.*max(0.,fract(vM.x+.02)-.02),vd=length(vW-cameraPosition);gR=0.;vec3 co=surface(bn,bw,ly,sc,ax,vP.zy,vP.xz,vP.xy);gD*=k0;
 float n0=texture(tAir,vP.xz*.21+vP.y*.13).r,n1=texture(tAir,vP.xy*.53+vP.z*.31).g;vec2 uw=bw.x>bw.z?vP.zy:vP.xy;
 if(ly<.5&&abs(bn.y)<.55){ /* here the plaster has fallen off, and one sees the bricks */ float m=hol(uw),h=smoothstep(.418,.400,m);if(m<.46){float e=smoothstep(.45,.40,m)*(1.-h);vec2 u=uw*.40;vec3 b=pick(u,1.)*vec3(.80,.74,.68);vec2 d=lean(u,1.),g=vec2(hol(uw+vec2(.02,0.))-m,hol(uw+vec2(0.,.02))-m)*46.;float rim=h*(1.-h)*4.;d=mix(vec2(0.),d,h)-g*rim*.9;co=mix(co*(1.-.22*e),b*(.55+.45*smoothstep(.0,1.,h)*smoothstep(.405,.36,m)),h);co*=1.-.55*rim;gD=mix(gD,vec3(0.),h)+(bw.x>bw.z?vec3(0.,d.y,d.x):vec3(d.x,d.y,0.));}}
 float nr=smoothstep(2.4,.6,vd);if(nr>.01){ /* from close up: the finest grain */ vec2 u=(bw.x>bw.y&&bw.x>bw.z?vP.zy:bw.y>bw.z?vP.xz:vP.xy)*3.7,d=lean(u,15.)*nr*.55*k0;co*=mix(1.,dot(pick(u,15.),vec3(.33)),nr*.6);gD+=bw.x>bw.y&&bw.x>bw.z?vec3(0.,d.y,d.x):bw.y>bw.z?vec3(d.x,0.,d.y):vec3(d.x,d.y,0.);}
 gH=dot(co,vec3(.30,.55,.15));co*=(.66+.68*n0)*(.84+.32*n1);if(abs(bn.y)<.5&&ly<3.5){float s=texture(tAir,vec2((uw.x+uw.y*.03)*.62,uw.y*.045)).g;co*=1.-.36*smoothstep(.52,.80,s);}
 co*=mix(vec3(.62,.54,.46),vec3(1.),smoothstep(.40,.95,vC.a));diffuseColor.rgb=vC.rgb*co*(1.-.4*uDamp);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vM.z+(1.-min(gH,2.))*.10-.45*uDamp*smoothstep(.35,.7,n0),.06,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.w;')
        .replace('#include <normal_fragment_maps>', '{vec3 q=normalize(bn+gD*1.10);if(!gl_FrontFacing)q=-q;normal=normalize(mat3(vT0,vT1,vT2)*q);}').replace('#include <aomap_fragment>', `float ao=vC.a*(.55+.45*min(1.,gH));reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.55,1.,vC.a);
 for(int i=0;i<3;i++)if(uBm[i].w>0.){vec3 d=vW-uBm[i].xyz;float t=dot(d,uBd[i].xyz);if(t>0.){vec3 ax=normalize(vec3(uBd[i].z,1e-4,-uBd[i].x)),q=d-uBd[i].xyz*t;float r=length(q),e=.02+.025*t,k=uBm[i].w>.35?smoothstep(uBm[i].w*1.25,uBm[i].w*.70,r+.10*(n1-.5)):smoothstep(.21+e,.21-e,abs(dot(q,ax)))*smoothstep(.27+e,.27-e,abs(dot(q,cross(uBd[i].xyz,ax))))*smoothstep(.0,.03+e,abs(abs(dot(q,ax))-.10));k*=exp(-t*uBd[i].w);reflectedLight.directDiffuse+=diffuseColor.rgb*uBc[i]*k*max(0.,.25+.75*dot(-uBd[i].xyz,normalize(vWN)));}}`)); };
  /* the torch and the hand that holds it: only the fire above it gives them light. aM.w = 2: this part glows */
  const handMat = () => new T3.ShaderMaterial({ side: T3.DoubleSide, uniforms: { tCo: { value: P.co }, tRe: { value: P.re }, tAir: U.tAir, uT: U.uT, uPow: { value: 1 }, uAmb: { value: new T3.Vector3(.02, .025, .035) }, uFl: { value: new T3.Vector3(0, .42, 0) }, uEye: { value: new T3.Vector3() } }, vertexShader: 'attribute vec4 aC,aM;varying vec4 vC,vM;varying vec3 vP,vN0;void main(){vC=aC;vM=aM;vP=position;vN0=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;precision highp sampler2DArray;uniform sampler2D tAir;uniform float uT,uPow;uniform vec3 uAmb,uFl,uEye;` + LOOK3 + `
void main(){vec3 bn=normalize(vN0),bw=pow(abs(bn),vec3(7.));bw/=bw.x+bw.y+bw.z;float ly=floor(vM.x+.5),ax=floor(vM.y*.1+.001),sc=vM.y-ax*10.;vec3 co=surface(bn,bw,ly,sc,ax,vP.zy,vP.xz,vP.xy);gD*=1.-2.*max(0.,fract(vM.x+.02)-.02);{vec2 u=(bw.x>bw.y&&bw.x>bw.z?vP.zy:bw.y>bw.z?vP.xz:vP.xy)*9.,d=lean(u,15.)*.28;co*=mix(1.,dot(pick(u,15.),vec3(.33)),.5);gD+=bw.x>bw.y&&bw.x>bw.z?vec3(0.,d.y,d.x):bw.y>bw.z?vec3(d.x,0.,d.y):vec3(d.x,d.y,0.);}
 vec3 n=normalize(bn+gD),v=normalize(uEye-vP),l=uFl-vP;if(dot(n,v)<0.&&!gl_FrontFacing)n=-n;float d=length(l);l/=d;float nl=max(0.,dot(n,l)*.86+.14),att=uPow*.115/(.012+d*d),gl=vM.w>1.5?0.:1.;vec3 warm=vec3(1.,.60,.30),dif=vC.rgb*co*(.35+.65*vC.a);vec3 h=normalize(l+v);float sp=pow(max(0.,dot(n,h)),mix(70.,7.,vM.z))*mix(.5,.02,vM.z);
 vec3 c=dif*(warm*nl*att+uAmb*(.6+.4*n.y))+warm*sp*att*nl*mix(vec3(1.),vC.rgb*3.,min(1.,vM.w))*vC.a;
 if(vM.w>1.5){float e=texture(tAir,vP.xz*3.1+vec2(vP.y*2.2,uT*.02)).g*.6+texture(tAir,vP.xy*7.+vec2(uT*.05,vP.z*5.)).g*.5,t=smoothstep(.225,.300,vP.y);e=smoothstep(.56,.80,e+t*.14-.05*sin(uT*3.+vP.x*60.))*t;c=c*(1.-.6*e)*(1.-.55*t)+vec3(1.5,.20,.015)*e*uPow;}
 gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  const handMesh = L => { const g = new Geo(L), T = (p, k) => p; /* the stick, crooked and worn; the head: cloth soaked in pitch, tied with cord */
    const st = [[0, -.30, .010], [.003, -.12, -.002], [-.002, .06, .002], [.002, .235, 0]]; for (let i = 0; i < 3; i++) g.beam([st[i][0], st[i][1], st[i][2]], [st[i + 1][0], st[i + 1][1], st[i + 1][2]], .0125 + i * .0012, [11.22, 2.2, [.21, .14, .085], .85, 0], .0137 + i * .0012, 12);
    const k0 = g.p.length / 3, pr = []; for (let i = 0; i <= 22; i++) { const t = i / 22, r = .0185 + .0165 * Math.sin(Math.min(1, t * 1.25) * PI * .62) + .0030 * Math.sin(t * 34) - .010 * sm(.86, 1, t); pr.push([i === 22 ? 0 : r, .185 + t * .118]); } g.turn(0, 0, 0, pr, [14.05, 6.5, [.075, .055, .042], .85, 0, 0, 2], 20); for (let i = k0; i < g.p.length / 3; i++) { const x = g.p[i * 3], y = g.p[i * 3 + 1], z = g.p[i * 3 + 2], a = Math.atan2(z, x), w = 1 + .10 * Math.sin(a * 2 + y * 60) + .07 * Math.sin(a * 5 - y * 95) + .05 * Math.sin(a * 3 + 1.7); g.p[i * 3] = x * w; g.p[i * 3 + 2] = z * w; g.p[i * 3 + 1] = y + .004 * Math.sin(a * 3 + 1); } g.n.length = 0; { const N_ = new Float32Array(g.p.length); for (let t = 0; t < g.i.length; t += 3) { const [a, b, c] = [g.i[t], g.i[t + 1], g.i[t + 2]], A = g.p.slice(a * 3, a * 3 + 3), e = V3.sub(g.p.slice(b * 3, b * 3 + 3), A), f = V3.sub(g.p.slice(c * 3, c * 3 + 3), A), n = V3.cross(e, f); for (const q of [a, b, c]) for (let j = 0; j < 3; j++) N_[q * 3 + j] += n[j]; } for (let i = 0; i < N_.length; i += 3) { const l = hyp(N_[i], N_[i + 1], N_[i + 2]) || 1; g.n.push(N_[i] / l, N_[i + 1] / l, N_[i + 2] / l); } for (let q = 0; q <= 22; q++) { const a = k0 + q * 21, b = a + 20; for (let j = 0; j < 3; j++) g.n[a * 3 + j] = g.n[b * 3 + j] = (g.n[a * 3 + j] + g.n[b * 3 + j]) / 2; } }
    for (const [y, r, q] of [[.196, .0225, .1], [.202, .0235, .9], [.224, .0295, 2.1], [.231, .0305, 3.3]]) { const n = 16; let p = null; for (let i = 0; i <= n; i++) { const a = i / n * TAU + q, c = [Math.cos(a) * r, y + .0035 * Math.sin(a + q), Math.sin(a) * r]; if (p) g.beam(p, c, .0021, [14, 9, [.20, .15, .10], .95, 0], .0021, 5); p = c; } }
    if (P.hand) { const b = P.hand, d = new DataView(b), n = d.getUint32(0, true), m = d.getUint32(4, true), p = new Int16Array(b, 8, n * 3), N1 = new Int8Array(b, 8 + n * 6, n * 3), K1 = new Uint8Array(b, 8 + n * 9, n), S1 = new Uint8Array(b, 8 + n * 10, n), o = 8 + n * 11 + ((-(n * 11) % 4) + 4) % 4, I1 = new Uint16Array(b, o, m * 3), k = g.p.length / 3, sl = (S && S.p.sleeve) || [.115, .10, .105], KM = [[15.3, 6, [.150, .098, .062], .82, 0], [15.25, 5, [.125, .070, .042], .72, 0], [15.3, 9, [.055, .037, .027], .6, 0], [14, 5.5, sl, 1, 0], [14, 5, [.01, .01, .01], 1, 0]]; for (let i = 0; i < n; i++) g.v([p[i * 3] / 8000, p[i * 3 + 1] / 8000, p[i * 3 + 2] / 8000], [N1[i * 3] / 127, N1[i * 3 + 1] / 127, N1[i * 3 + 2] / 127], KM[K1[i]], S1[i] / 255); for (let i = 0; i < m * 3; i++) g.i.push(k + I1[i]); }
    g.key = {}; const o = g.mesh(handMat()); o.castShadow = o.receiveShadow = false; o.frustumCulled = false; return o; };

  /* ---------- the building out of its plan ---------- */
  class Level {
    constructor(p, scene) {
      this.p = p; this.scene = scene; this.mat = levelMat(); this.seed = p.seed || 1; this.walls = []; this.pts = {}; this.doors = []; this.stairs = (p.stairs || []).map(s => ({ ...s })); this.floors = (p.floors || [{ y: 0, map: p.map }]).map(f => ({ h: p.h || 2.5, y: 0, ...f, wall: f.wall || p.wall || 'plaster', floor: f.floor || p.floor || 'earth', top: f.top || p.top || 'beam' })); this.g = new Geo(this); this.lamps = []; this.w = Math.max(...this.floors[0].map.map(r => r.length)); this.d = this.floors[0].map.length;
      this.floors.forEach((f, k) => this.raise(f, k)); for (const s of this.stairs) this.steps(s); if (p.sky && p.ground !== 0) this.g.sheet([-50, -.07, 50 + this.d], [100 + this.w, 0, 0], [0, 0, -100 - this.d], 20, 20, [...M[this.floors[0].out || 'sand'].slice(0, 4), 0], .8);
    }
    dis(p, A, f) { const s = this.seed * 3.7; return [Air.n2(p[1] * f + s, p[2] * f + 11) * A, Air.n2(p[0] * f + 5, p[2] * f + s) * A * (A > .1 ? .6 : .5), Air.n2(p[0] * f + s + 31, p[1] * f + 7) * A]; }
    ch(k, i, j) { const r = this.floors[k] && this.floors[k].map[j]; return r && r[i] || ' '; }
    solid(k, i, j) { const c = this.ch(k, i, j); return c === '#' || c === ' ' || c === 'w' || c === 'o' || c === 'X'; }
    raise(f, k) {
      const g = this.g, W = M[f.wall], F = M[f.floor], O = M[f.out || 'sand'], T_ = f.top === 'none' ? null : f.top === 'beam' ? M.reed : f.top === 'plank' ? M.plank : M[f.top] || W, up = this.floors[k + 1], cave = !!W[5], n = cave ? 4 : 3, nh = Math.max(3, Math.round(f.h * (cave ? 2.6 : 2.2))), wall = (i, j) => { const c = this.ch(k, i, j); return c === '#' || c === 'w' || c === 'X'; };
      const edge = (x, z) => { const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j; let d = 1; if (wall(i - 1, j)) d = Math.min(d, a); if (wall(i + 1, j)) d = Math.min(d, 1 - a); if (wall(i, j - 1)) d = Math.min(d, b); if (wall(i, j + 1)) d = Math.min(d, 1 - b); return d; }, ff = p => .42 + .58 * sm(0, .55, edge(cl(p[0], .001, 1e3), cl(p[2], .001, 1e3))), fw = p => { const h = p[1] - f.y; return (.46 + .54 * sm(0, .5, h)) * (.60 + .40 * sm(0, .5, f.y + f.h - p[1])); };
      for (let j = 0; j < f.map.length; j++) for (let i = 0; i < f.map[j].length; i++) {
        const c = f.map[j][i]; if (c === '#' || c === ' ' || c === 'X' || c === 'w') continue; const out = c === ',' || c === ';' || c === '_' || f.sky && f.sky.includes(c), hole = c === 'o'; if (!/[.,;+\-Ddwo_]/.test(c)) (this.pts[c] || (this.pts[c] = [])).push({ x: i + .5, z: j + .5, y: f.y, k }); if (cave) { if (/[Dd]/.test(c)) this.gate(c, i, j, k, f, wall); if (c === 'u') this.lamps.push({ beam: 1, x: i + .5, y: f.y + f.h + 4.2, z: j + .5, r: .42, d: V3.norm([.12, -1, .08]), c: f.day || [.9, 1.0, 1.2], f: .02 }); continue; } if (!hole && c !== '_') g.sheet([i, f.y, j + 1], [1, 0, 0], [0, 0, -1], n, n, out ? O : f.mats && M[f.mats[c]] || F, ff, cave && !out ? W : null);
        if (hole) { for (const [a, b, o, u] of [[i - 1, j, [i, f.y - .3, j], [0, 0, 1]], [i + 1, j, [i + 1, f.y - .3, j + 1], [0, 0, -1]], [i, j - 1, [i + 1, f.y - .3, j], [-1, 0, 0]], [i, j + 1, [i, f.y - .3, j + 1], [1, 0, 0]]]) if (this.ch(k, a, b) !== 'o' && this.ch(k, a, b) !== ' ' && !wall(a, b)) g.sheet(o, V3.mul(u, 1), [0, .3, 0], 1, 1, M.log, .6); }
        const open = out || c === 'u' || up && this.ch(k + 1, i, j) === 'o', lid = up && Math.abs(up.y - f.y - f.h) < .05 && !/[# Xw]/.test(this.ch(k + 1, i, j)); if (T_ && !open && !lid) g.sheet([i, f.y + f.h, j], [1, 0, 0], [0, 0, 1], n, n, T_, p => .45 + .55 * sm(0, .5, edge(p[0], p[2])), cave && T_ !== W ? W : null);
        for (const [a, b, o, u] of [[i - 1, j, [i, f.y, j + 1], [0, 0, -1]], [i + 1, j, [i + 1, f.y, j], [0, 0, 1]], [i, j - 1, [i, f.y, j], [1, 0, 0]], [i, j + 1, [i + 1, f.y, j + 1], [-1, 0, 0]]]) { const w = this.ch(k, a, b); if (!wall(a, b)) continue; const low = cave && T_ !== W ? .3 : 0, H = (out ? f.h + (f.parapet || .35) : c === 'u' ? f.h + 5 : f.h) + low * 2; if (low) o[1] -= low; g.sheet(o, u, [0, H, 0], n, c === 'u' ? 14 : nh, W, out ? p => .55 + .45 * sm(0, .5, p[1] - f.y) : fw); if (low) o[1] += low; if (w === 'w') this.window(o, u, f, out); }
        if (/[+Dd]/.test(c)) this.gate(c, i, j, k, f, wall); if (c === 'u') this.lamps.push({ beam: 1, x: i + .5, y: f.y + f.h + 4.5, z: j + .5, r: .42, d: [.12, -1, .08], c: f.day || [.9, 1.0, 1.2], f: .02 });
      }
      if (cave) this.cave(f, k); if (f.top === 'beam' && !cave) for (let j = 0; j < f.map.length; j += 1) { let a = -1; for (let i = 0; i <= f.map[j].length; i++) { const c = f.map[j][i], ok = c && !/[# Xw,;ou]/.test(c) && !(up && this.ch(k + 1, i, j) === 'o'); if (ok && a < 0) a = i; if (!ok && a >= 0) { if (j % 2 === 0 && i - a > 0) g.beam([a - .1, f.y + f.h - .07, j + .5 + (i * 7 % 3 - 1) * .06], [i + .1, f.y + f.h - .10, j + .5 + (a * 5 % 3 - 1) * .06], .085, 'log', .07); a = -1; } } }
    }
    /* a cave: a field that is below 0 where there is air, and one soft skin around it */
    cave(f, k) {
      const g = this.g, W = M[f.wall], F = M[f.floor], h = .33, s0 = this.seed * 3.7, y0 = f.y, nx = Math.max(...f.map.map(r => r.length)), nz = f.map.length, flat = f.top !== 'beam' && f.top !== f.wall && f.top !== 'none' && M[f.top], c_ = (i, j) => this.ch(k, i, j), air = (i, j) => !/[# Xw]/.test(c_(i, j)), tall = f.map.some(r => /[u,;]/.test(r)) || f.top === 'none', H = f.h, NX = Math.ceil((nx + 1.4) / h), NZ = Math.ceil((nz + 1.4) / h), NY = Math.ceil((H + (tall ? 4.6 : flat ? .5 : 1.5) + 2 * h) / h), D = new Float32Array(NX * NY * NZ).fill(1), at = (i, j, l) => i + NX * (l + NZ * j), X = i => i * h - .7, Y = j => y0 - 2 * h + j * h;
      const smax = (a, b, q) => { const e = Math.max(q - Math.abs(a - b), 0) / q; return Math.max(a, b) + e * e * q * .25; }, rough = W[4] / .26;
      for (let l = 0; l < NZ; l++) for (let i = 0; i < NX; i++) { const x = X(i), z = X(l), I = Math.floor(x), J = Math.floor(z), inn = air(I, J); let d = 1.5, up = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const o = air(I + a, J + b); if (o === inn) continue; const e = hyp(Math.max(I + a - x, 0, x - I - a - 1), Math.max(J + b - z, 0, z - J - b - 1)); if (e < d) d = e; } if (inn) d = -d; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (/[u,;]/.test(c_(I + a, J + b)) || f.top === 'none') { const e = hyp(Math.max(I + a - x, 0, x - I - a - 1), Math.max(J + b - z, 0, z - J - b - 1)); up = Math.max(up, 1 - e / .5); } if (d > 1) continue; const c = c_(I, J), low = c === 'D' || c === 'd' || c === '+' ? (c === 'd' ? 1.5 : 2.1) - H : 0, top = y0 + H * (1 + .14 * Air.n2(x * .31 + s0, z * .31)) + Math.max(0, -d - .55) * .7 + low + up * 9;
        for (let j = 0; j < NY; j++) { const y = Y(j), v = flat ? y0 - y : Math.max(y0 - y, y - top), w = .12 + .88 * sm(.1, 1, y - y0), n = (Air.n2(x * .55 + s0, z * .55 + y * .42) * .20 + Air.n2(y * 1.25 + x * .95 + 7, z * 1.35 + s0) * .10) * rough; D[at(i, j, l)] = smax(d - .13, v, .6) + n * w; } }
      const V = new Map(), id = (i, j, l, m) => { const q = at(i, j, l) * 2 + m; let r = V.get(q); if (r !== undefined) return r; let sx = 0, sy = 0, sz = 0, n = 0; const e = (a, b, x0, yy, z0, dx, dy, dz) => { if (a < 0 !== b < 0) { const t = a / (a - b); sx += x0 + dx * t; sy += yy + dy * t; sz += z0 + dz * t; n++; } }, v = []; for (let c = 0; c < 8; c++) v.push(D[at(i + (c & 1), j + (c >> 1 & 1), l + (c >> 2))]); for (let c = 0; c < 8; c++) { const a = c & 1, b = c >> 1 & 1, q2 = c >> 2; if (!a) e(v[c], v[c | 1], 0, b, q2, 1, 0, 0); if (!b) e(v[c], v[c | 2], a, 0, q2, 0, 1, 0); if (!q2) e(v[c], v[c | 4], a, b, 0, 0, 0, 1); } if (!n) return -1; const p = [X(i) + sx / n * h, Y(j) + sy / n * h, X(l) + sz / n * h], N = V3.norm([(v[0] - v[1] + v[2] - v[3] + v[4] - v[5] + v[6] - v[7]), (v[0] - v[2] + v[1] - v[3] + v[4] - v[6] + v[5] - v[7]), (v[0] - v[4] + v[1] - v[5] + v[2] - v[6] + v[3] - v[7])]), fr_ = [0, 1, 2].map(b => p[b] + N[b] * .5), a = Math.round((fr_[0] + .7) / h), b = Math.round((fr_[1] - y0 + 2 * h) / h), c = Math.round((fr_[2] + .7) / h), dd = a > 0 && a < NX && b > 0 && b < NY && c > 0 && c < NZ ? D[at(a, b, c)] : -.5; r = g.v(p, N, m ? F : W, cl(.40 + .60 * -dd / .42, .34, 1)); V.set(at(i, j, l) * 2 + m, r); return r; };
      const quad = (a, b, c, d, turn) => { const y = Y(a[1]), ny = [a, b, c, d].map(q => id(...q, 0)); if (ny.includes(-1) || flat && y > y0 + H + .1) return; const fl = ny.every(q => g.n[q * 3 + 1] > .62) && y < y0 + .6 ? 1 : 0, L = fl ? [a, b, c, d].map(q => id(...q, 1)) : ny; turn ? g.i.push(L[0], L[2], L[1], L[0], L[3], L[2]) : g.i.push(L[0], L[1], L[2], L[0], L[2], L[3]); };
      for (let l = 1; l < NZ - 1; l++) for (let j = 1; j < NY - 1; j++) for (let i = 1; i < NX - 1; i++) { const a = D[at(i, j, l)] < 0; if (a !== D[at(i + 1, j, l)] < 0) quad([i, j - 1, l - 1], [i, j, l - 1], [i, j, l], [i, j - 1, l], a); if (a !== D[at(i, j + 1, l)] < 0) quad([i - 1, j, l - 1], [i - 1, j, l], [i, j, l], [i, j, l - 1], a); if (a !== D[at(i, j, l + 1)] < 0) quad([i - 1, j - 1, l], [i, j - 1, l], [i, j, l], [i - 1, j, l], a); }
      if (flat) for (let j = -1; j <= nz; j++) for (let i = -1; i <= nx; i++) { let n = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) n |= air(i + a, j + b); if (n) g.sheet([i, y0 + H, j], [1, 0, 0], [0, 0, 1], 2, 2, M[f.top], air(i, j) ? .85 : .5); }
    }
    window(o, u, f, out) { const g = this.g, N = V3.cross(u, [0, 1, 0]), c = V3.add(V3.add(o, V3.mul(u, .5)), [0, f.win || 1.65, 0]), s = V3.mul(N, .035), a = V3.add(V3.add(c, V3.mul(u, -.21)), V3.add([0, -.26, 0], s)), lit = f.glow || [.022, .032, .055]; const w = new T3.Mesh(new T3.PlaneGeometry(.42, .52), new T3.MeshBasicMaterial({ color: new T3.Color(...lit) })); w.position.set(c[0] + s[0], c[1], c[2] + s[2]); w.lookAt(c[0] + s[0] + N[0], c[1], c[2] + s[2] + N[2]); if (!out) this.scene.add(w); const ang = Math.atan2(N[0], N[2]); for (const q of [-.10, .10]) g.box(c[0] + s[0] * 1.6 + u[0] * q, c[1], c[2] + s[2] * 1.6 + u[2] * q, .03, .52, .03, 'log', ang); for (const h of [-.29, .29]) g.box(c[0] + s[0] * 1.5, c[1] + h, c[2] + s[2] * 1.5, .56, .06, .09, 'log', ang); if (!out && !f.nobeam) this.lamps.push({ beam: 1, x: c[0], y: c[1] + .1, z: c[2], r: .26, d: V3.norm([N[0], -.75, N[2]]), c: f.day || [.30, .42, .66], f: .06 }); }
    /* a way through a wall, with or without a door in it */
    gate(c, i, j, k, f, wall) {
      const g = this.g, W = M[f.wall], cave_ = W[5], alongZ = wall(i - 1, j) || wall(i + 1, j), H = c === 'd' ? 1.5 : 2.05, og = [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]].some(([a, b]) => /[,;]/.test(this.ch(k, a, b))), h = f.h - H + (og ? f.parapet || .35 : 0), y = f.y + H; if (h > .05 && !cave_) for (const e of [0, 1]) alongZ ? g.sheet(e ? [i, y, j + 1] : [i + 1, y, j], e ? [1, 0, 0] : [-1, 0, 0], [0, h, 0], 3, 2, W, .8) : g.sheet(e ? [i + 1, y, j + 1] : [i, y, j], e ? [0, 0, -1] : [0, 0, 1], [0, h, 0], 3, 2, W, .8); if (!cave_) g.sheet([i, y, j], [1, 0, 0], [0, 0, 1], 2, 2, W, .5); const X = i + .5, Z = j + .5, wd = 1;
      if (wd) for (const e of [-1, 1]) alongZ ? g.box(X + e * .447, f.y + H / 2, Z, .09, H, .16, 'log') : g.box(X, f.y + H / 2, Z + e * .447, .16, H, .09, 'log'); if (wd) alongZ ? g.box(X, y - .04, Z, 1, .10, .18, 'log') : g.box(X, y - .04, Z, .18, .10, 1, 'log'); if (c === '+') return;
      const q = new Geo(this), m = f.door || 'plank'; q.box(.43, H / 2 - .03, 0, .86, H - .07, .055, m); for (const t of [.28, H - .38]) q.box(.43, t, .04, .80, .13, .035, 'log'); q.box(.78, H * .48, .06, .05, .12, .05, 'iron'); const o = q.mesh(this.mat); alongZ ? o.position.set(X - .43, f.y + .01, Z) : o.position.set(X, f.y + .01, Z + .43); const r0 = alongZ ? 0 : PI / 2; o.rotation.y = r0; this.scene.add(o); this.doors.push({ i, j, k, o, r0, a: 0, to: 0, v: 0, lock: 0, x: X, y: f.y, z: Z, alongZ, dir: 1, speed: 1.6 });
    }
    steps(s) { const g = this.g, dx = s.x1 - s.x0, dz = s.z1 - s.z0, L = hyp(dx, dz), n = Math.max(2, Math.round((s.y1 - s.y0) / .19)), h = (s.y1 - s.y0) / n, a = Math.atan2(dx, dz), m = s.m || 'plank'; s.L = L; s.w = s.w || 1; for (let i = 0; i < n; i++) { const t = (i + .5) / n, y = s.y0 + h * (i + 1); s.open ? g.box(s.x0 + dx * t, y - .03, s.z0 + dz * t, s.w, .06, L / n + .04, m, a) : g.box(s.x0 + dx * t, (s.y0 + y) / 2, s.z0 + dz * t, s.w, y - s.y0, L / n + .005, m, a); } if (s.open) for (const e of [-1, 1]) { const px = Math.cos(a) * e * s.w / 2, pz = -Math.sin(a) * e * s.w / 2; g.beam([s.x0 + px, s.y0, s.z0 + pz], [s.x1 + px, s.y1, s.z1 + pz], .05, 'log'); } }
    block(x, z, rx, rz, k = 0) { const w = { x, z, rx, rz: rz === undefined ? rx : rz, k, on: 1 }; this.walls.push(w); return w; }
    free(x, z, k, r = .26) { for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r], [r * .7, r * .7], [-r * .7, r * .7], [r * .7, -r * .7], [-r * .7, -r * .7]]) { const i = Math.floor(x + a), j = Math.floor(z + b); if (this.solid(k, i, j)) return false; for (const d of this.doors) if (d.k === k && Math.abs(d.a) < 1.05 && (d.alongZ ? i === d.i && Math.abs(z + b - d.z) < .08 : j === d.j && Math.abs(x + a - d.x) < .08)) return false; } for (const w of this.walls) if (w.on && w.k === k && Math.abs(x - w.x) < w.rx + r && Math.abs(z - w.z) < w.rz + r) return false; return true; }
    stair(x, z, k, y) { for (const s of this.stairs) { const dx = s.x1 - s.x0, dz = s.z1 - s.z0, t = ((x - s.x0) * dx + (z - s.z0) * dz) / (s.L * s.L), q = ((x - s.x0) * -dz + (z - s.z0) * dx) / s.L; const e = .46 / s.L; if (t > -e && t < 1 + e && Math.abs(q) < s.w / 2 - .12 + (t < .06 || t > .94 ? .1 : 0) && Math.abs(lerp(s.y0, s.y1, cl(t, 0, 1)) - y) < .55) return [s, cl(t, 0, 1), q]; } return null; }
  }

  /* ---------- sound: every noise has its place around him ---------- */
  const files = {}, sheets = deep => Promise.all(['walk.mp3', 'dark.mp3', ...(deep ? ['deep.mp3'] : [])].map(f => files[f] || (files[f] = fetch(DIR + f + VER).then(r => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).catch(e => { files[f] = null; throw e; })))); /* the very big sounds only where they are needed */
  const Ear = {
    async open(echo, deep) {
      let x = null; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { } try { Snd.wake(); } catch { } try { x = Field.snd && Field.snd.x; } catch { } if (!x) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; x = Ear.x || (Ear.x = new C()); } if (x.state !== 'running') x.resume().catch(() => { }); const F = await sheets(deep); if (!Ear.buf || Ear.bx !== x) { Ear.bx = x; Ear.buf = []; } if (F.length > Ear.buf.length) { for (const f of F.slice(Ear.buf.length)) { const b = await new Promise((ok, no) => { const p = x.decodeAudioData(f.slice(0), ok, no); if (p && p.catch) p.catch(no); }), d = b.getChannelData(0); let i = 0; while (i < x.sampleRate * .3 && Math.abs(d[i]) < .3) i++; let off = i / x.sampleRate - .1; if (off > .19 || off < -.05) off = .03; Ear.buf.push([b, off]); } }
      const v = typeof Mem !== 'undefined' && Mem.vol !== undefined ? Mem.vol / 10 : .8, a = { x, on: 1, L: {}, e: [0, 0, 0] }; a.out = x.createGain(); a.out.gain.value = v ? .45 + .75 * v : 0; const l = x.createDynamicsCompressor(); l.threshold.value = -9; l.knee.value = 4; l.ratio.value = 16; l.attack.value = .002; l.release.value = .16; const g = x.createGain(), s = x.createWaveShaper(), c = new Float32Array(2049); for (let i = 0; i < 2049; i++) c[i] = Math.tanh((i / 1024 - 1) * 1.94); g.gain.value = 1 / 1.9; s.curve = c; a.out.connect(l); l.connect(g); g.connect(s); s.connect(x.destination); a.end = s;
      const T = echo[0], f = echo[1], n = x.sampleRate * T | 0, b = x.createBuffer(2, n, x.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0, q = 0; for (let i = 0; i < n; i++) { const k = i / n; y += (R_() * 2 - 1 - y) * (f - f * .8 * k); d[i] = y * Math.exp(-6.2 * k) * (i < 200 ? i / 200 : 1); q += d[i] * d[i]; } q = .9 / Math.sqrt(q); for (let i = 0; i < n; i++) d[i] *= q; } a.rev = x.createConvolver(); a.rev.buffer = b; a.rg = x.createGain(); a.rg.gain.value = echo[2]; a.rev.connect(a.rg); a.rg.connect(a.out); return a; },
    pan(a, p) { const q = a.x.createPanner(); q.panningModel = 'HRTF'; q.distanceModel = 'linear'; q.rolloffFactor = 0; Ear.put(a, q, p); return q; }, put(a, q, p, soft) { const t = a.x.currentTime; if (q.positionX) soft ? [q.positionX, q.positionY, q.positionZ].forEach((v, i) => v.setTargetAtTime(p[i], t, .05)) : (q.positionX.value = p[0], q.positionY.value = p[1], q.positionZ.value = p[2]); else q.setPosition(...p); },
    look(a, e, f, u) { a.e = e; const l = a.x.listener; if (l.positionX) { l.positionX.value = e[0]; l.positionY.value = e[1]; l.positionZ.value = e[2]; l.forwardX.value = f[0]; l.forwardY.value = f[1]; l.forwardZ.value = f[2]; l.upX.value = u[0]; l.upY.value = u[1]; l.upZ.value = u[2]; } else { l.setPosition(...e); l.setOrientation(...f, ...u); } },
    find(k, loop) { const w = WALK_SND[loop ? 'loop' : 'one'][k]; if (w) return [Ear.buf[0], w]; const d = typeof DARK_SND !== 'undefined' && DARK_SND[loop ? 'loop' : 'one'][k]; if (d) return [Ear.buf[1], d]; const z = DEEP_SND[loop ? 'loop' : 'one'][k]; return z && Ear.buf[2] ? [Ear.buf[2], z] : null; },
    /* g loudness, r speed, i which one, lp dull (Hz), d later (s), wet, near: no distance */
    hit(a, k, p, o = {}) { if (!a || !a.on) return; const Q = Ear.find(k); if (!Q) return; const [[buf, off], L] = Q, x = a.x, e = L[(o.i === undefined ? R_() * L.length | 0 : o.i) % L.length], n = x.createBufferSource(), g = x.createGain(), D = p ? hyp(p[0] - a.e[0], p[1] - a.e[1], p[2] - a.e[2]) : 0; n.buffer = buf; n.playbackRate.value = (o.r || 1) * rr(.97, 1.03); let c = n; const f = o.lp || (p && D > 6 ? cl(9000 * Math.exp(-(D - 6) / 10), 420, 9000) : 0); if (f) { const q = x.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = f; c.connect(q); c = q; } const v = (o.g === undefined ? 1 : o.g) * (o.near ? 1 : 1 / (1 + Math.max(0, D - 1.5) * .11)); g.gain.value = v; c.connect(g); if (p) { const q = Ear.pan(a, p); g.connect(q); q.connect(a.out); } else g.connect(a.out); const s = x.createGain(); s.gain.value = v * (o.wet === undefined ? cl(.12 + D * .05, 0, .8) : o.wet); c.connect(s); s.connect(a.rev); n.start(x.currentTime + (o.d || 0) + .004, Math.max(0, e[0] + off), e[1] + .02); n.onended = () => { try { g.disconnect(); s.disconnect(); } catch { } }; },
    bed(a, k, v, p, hz, id = k) { if (!a || !a.on) return; let b = a.L[id]; if (!b) { if (!v) return; let buf, s, l; const Q = Ear.find(k, 1); if (Q) { buf = Q[0][0]; s = Q[1][0] + Q[0][1]; l = Q[1][1]; } else { let q = null; try { q = Snd.air && Snd.air(); } catch { } if (!q || !q.buf || !q.map.loop[k]) return; buf = q.buf; s = q.map.loop[k][0] + q.off; l = q.map.loop[k][1]; } const x = a.x, n = x.createBufferSource(), g = x.createGain(), f = x.createBiquadFilter(), q = Ear.pan(a, p || a.e), w = x.createGain(); n.buffer = buf; n.loop = true; n.loopStart = s; n.loopEnd = s + l; f.type = 'lowpass'; f.frequency.value = hz || 7000; g.gain.value = 0; w.gain.value = .25; n.connect(f); f.connect(g); g.connect(q); q.connect(a.out); g.connect(w); w.connect(a.rev); n.start(0, s + R_() * l * .8); b = a.L[id] = { n, g, f, q, v: 0 }; } const t = a.x.currentTime; b.g.gain.setTargetAtTime(v, t, v < b.v ? .12 : .3); b.v = v; if (p) Ear.put(a, b.q, p, 1); if (hz) b.f.frequency.setTargetAtTime(hz, t, .1); },
    shut(a) { if (!a) return; a.on = 0; try { a.out.gain.setTargetAtTime(0, a.x.currentTime, .12); } catch { } setTimeout(() => { for (const k in a.L) try { a.L[k].n.stop(); } catch { } try { a.end.disconnect(); } catch { } }, 900); }
  };

  /* ---------- the walk itself ---------- */
  let S = null, E = null, A = null, raf = 0, last = 0, res = null, W0 = null, lock = null;
  const el = (t, c, p, s) => { const e = document.createElement(t); if (c) e.className = c; if (s !== undefined) e.textContent = s; if (p) p.append(e); return e; };
  const card = (L, B) => { const c = E.card; c.textContent = ''; c.className = 'card on'; for (const [k, s] of L) el(k === 'h' ? 'h2' : 'p', '', c, s); for (const [s, f, k] of B) { const b = el('button', k || 'go', c, s); b.onclick = e => { e.stopPropagation(); f(b); }; } }, uncard = () => { E.card.className = 'card'; };
  const T_ = { walk: ['WALK', 'MARCHER'], on: ['Go on', 'Continuer'], out: ['Go back out', 'Ressortir'], pause: ['He stands still.', 'Il s’arrête.'], in: ['Go in', 'Entrer'], low: ['Crouch', 'Se baisser'], high: ['Stand up', 'Se lever'], wait: ['One moment …', 'Un instant …'] };
  const build = () => { const r = el('div', '', document.body); r.id = 'dark'; r.className = 'place'; const cv = el('canvas', '', r), glow = el('i', 'glow', r), say = el('p', 'say', r), use = el('button', 'him', r), walk = el('button', 'walk', r), out = el('button', 'out', r, '×'), cd = el('div', 'card', r), dread = el('i', 'dread', null), low = el('button', 'low', null, ''), lid = el('i', '', null); lid.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;pointer-events:none'; glow.after(dread); dread.after(lid); walk.after(low); walk.append(el('b', '', null, tx(T_.walk))); E = { root: r, cv, say, use, walk, out, card: cd, glow, dread, low, lid }; low.onclick = e => { e.stopPropagation(); if (S) S.lowTo = S.lowTo ? 0 : 1; }; use.onclick = e => { e.stopPropagation(); if (S && S.aim) { const u = S.aim; S.aim = null; u.fn(u); } }; out.onclick = pause; touch(); };
  /* the button walks: straight on, or where the thumb pulls it. Any other finger looks around */
  const touch = () => { const F = {}, r = E.root, turn = (dx, dy) => { const k = 2.6 / Math.min(700, r.clientWidth || 390); S.yaw -= dx * k * 1.05; S.pitch = cl(S.pitch - dy * k * .8, -1.25, 1.25); S.tt = S.t; };
    r.addEventListener('pointerdown', e => { if (!S || !S.go || e.target.closest('.card,.out,.him,.low')) return; e.preventDefault(); const wk = !!e.target.closest('.walk'); F[e.pointerId] = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, wk }; try { r.setPointerCapture(e.pointerId); } catch { } if (wk) { S.stick = [0, 1]; E.walk.classList.add('on'); S.hint = 0; } });
    r.addEventListener('pointermove', e => { const p = F[e.pointerId]; if (!p || !S) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (p.wk) { const x = e.clientX - p.x0, y = e.clientY - p.y0, l = hyp(x, y); if (l > 34) S.stick = [x / l, -y / l]; else if (Math.abs(dx) < 30) turn(dx * .7, 0); E.walk.style.transform = `translate(${cl(x, -40, 40)}px,${cl(y, -40, 40)}px)`; return; } turn(dx, dy); });
    const up = e => { const p = F[e.pointerId]; delete F[e.pointerId]; if (p && p.wk && S) { S.stick = null; E.walk.classList.remove('on'); E.walk.style.transform = ''; } }; r.addEventListener('pointerup', up); r.addEventListener('pointercancel', up); r.addEventListener('contextmenu', e => e.preventDefault()); };
  const DOWN = {}; const keys = e => { if (!S || !S.go || E.card.classList.contains('on')) return; const k = e.key.toLowerCase(), d = e.type === 'keydown'; if (['w', 'z', 'arrowup', 's', 'arrowdown', 'a', 'q', 'd', 'arrowleft', 'arrowright'].includes(k)) { DOWN[k] = d; S.hint = 0; e.preventDefault(); } else if (d && !e.repeat && (k === 'e' || k === 'enter' || k === ' ')) { if (S.aim) { const u = S.aim; S.aim = null; u.fn(u); } e.preventDefault(); } else if (d && k === 'escape') pause(); else if (d && k === 'c' && S.p.sneak) S.lowTo = S.lowTo ? 0 : 1; };
  const stick = () => { if (S.stick) return S.stick; const y = (DOWN.w || DOWN.z || DOWN.arrowup ? 1 : 0) - (DOWN.s || DOWN.arrowdown ? 1 : 0), x = (DOWN.d ? 1 : 0) - (DOWN.a || DOWN.q ? 1 : 0); if (DOWN.arrowleft) S.yaw += .035; if (DOWN.arrowright) S.yaw -= .035; const l = hyp(x, y); return l ? [x / l, y / l] : null; };
  const size = () => { const r = E.root, w = r.clientWidth || 390, h = r.clientHeight || 844, k = S.scale; E.cv.width = Math.max(160, Math.round(w * k)); E.cv.height = Math.max(160, Math.round(h * k)); };
  const pace = d => { const w = W0; w.s += d; if (++w.n < 30) return; const a = w.s / w.n; w.n = w.s = 0; if (w.was) { if (a > w.was * .9 && a < 44) { S.scale = w.old; w.no = 9; size(); } w.was = 0; return; } if (a > 21.5 && w.no < 5 && S.scale > .7) { w.no++; w.was = a; w.old = S.scale; S.scale *= .84; size(); } };
  const pause = () => { if (!S || !S.go || S.over) return; S.go = 0; S.stick = null; E.walk.classList.remove('on'); E.walk.style.transform = ''; cancelAnimationFrame(raf); if (A) A.x.suspend().catch(() => { }); card([['p', tx(T_.pause)]], [[tx(T_.on), () => { uncard(); if (A) A.x.resume().catch(() => { }); S.go = 1; last = performance.now(); raf = requestAnimationFrame(run); }, 'go ok'], [tx(T_.out), () => { if (A) A.x.resume().catch(() => { }); done({ n: S.p.left === undefined ? 2 : S.p.left, left: 1 }); }, 'soft']]); };
  const hidden = () => { if (document.hidden) pause(); }, turned = () => { if (S && E) size(); };
  const done = r => { cancelAnimationFrame(raf); Ear.shut(A); removeEventListener('keydown', keys); removeEventListener('keyup', keys); removeEventListener('resize', turned); document.removeEventListener('visibilitychange', hidden); if (lock) { try { lock.release(); } catch { } lock = null; } const s = S, e = E; S = E = A = null; Walk.on = false; try { Snd.dark(0); } catch { } if (s) back(s.u0); if (e) { e.root.classList.add('gone'); setTimeout(() => { e.root.remove(); try { s.R.T.dispose(); s.R.gl.getExtension('WEBGL_lose_context').loseContext(); } catch { } }, 500); } const f = res; res = null; f && f(r); };

  /* what a place can do: G. Places are at once { x, z, y, k } (a letter of the plan) */
  const kit = () => {
    const G = { get S() { return S; }, get L() { return S.L; }, tx, rr, R: R_, me: S.o.name || 'Arash',
      pt: (c, i = 0) => (S.L.pts[c] || [])[i], all: c => S.L.pts[c] || [], P: (c, h = 1, i = 0) => { const q = typeof c === 'string' ? G.pt(c, i) : c; return [q.x, q.y + h, q.z]; },
      go: f => { const g = f(); if (g && g.next) S.co.push({ g, w: 0 }); return g; }, near: (c, r = 1.2, i = 0) => () => { const q = typeof c === 'string' ? G.pt(c, i) : c; return q && (q.k === undefined || q.k === S.k) && hyp(q.x - S.x, q.z - S.z) < r; }, seen: (c, a = .5, r = 12) => () => { const q = typeof c === 'string' ? G.pt(c) : c; if (q.k !== undefined && q.k !== S.k) return false; const d = hyp(q.x - S.x, q.z - S.z); return d < r && Math.abs(near(Math.atan2(-(q.x - S.x), -(q.z - S.z)) - S.yaw)) < a; }, away: (c, a = 1.5) => () => !G.seen(c, a, 99)(), indoors: () => !/[,;_]/.test(S.L.ch(S.k, Math.floor(S.x), Math.floor(S.z))), any: (...f) => () => f.some(q => q()), both: (...f) => () => f.every(q => q()), still: s => { let t = -1; return () => { if (S.v > .1) t = -1; else if (t < 0) t = S.t; return t >= 0 && S.t - t > s; }; }, after: s => { const t = S.t + s; return () => S.t >= t; },
      say: (a, d) => { const s = tx(a).replace(/\{me\}/g, G.me); E.say.textContent = s; E.say.classList.remove('on'); void E.say.offsetWidth; E.say.classList.add('on'); S.say = S.t + (d || 1.8 + s.length * .058); }, hush: () => { S.say = 0; E.say.classList.remove('on'); },
      snd: (k, p, o) => Ear.hit(A, k, typeof p === 'string' ? G.P(p) : p && p.x !== undefined ? [p.x, (p.y || 0) + 1, p.z] : p, o), behind: (d = 1.2, h = 0, x = 0) => [S.x + Math.sin(S.yaw) * d + Math.cos(S.yaw) * x, S.eye[1] + h, S.z + Math.cos(S.yaw) * d - Math.sin(S.yaw) * x], ahead: (d = 2, h = 0, x = 0) => [S.x - Math.sin(S.yaw) * d + Math.cos(S.yaw) * x, S.eye[1] + h, S.z - Math.cos(S.yaw) * d - Math.sin(S.yaw) * x], hum: (k, v, p, hz, id) => Ear.bed(A, k, v, typeof p === 'string' ? G.P(p) : p, hz, id),
      /* a drawing in charcoal of this very house: e where the one who draws stands, to what he looks at, figs = who is in the picture [{ x, z, yaw, W, size, clip, torch }]. Gives back a picture for a sheet of paper */
      sketch: (e, to, figs = [], o = {}) => {
        const R = S.R, T = R.T, C = R.cam, w = o.w || 420, h = o.h || 560, lt = S.lt, f = V3.norm(V3.sub(to, e)), r = V3.norm(V3.cross(f, [0, 1, 0])), u = V3.cross(r, f); C.matrixWorld.set(r[0], u[0], -f[0], e[0], r[1], u[1], -f[1], e[1], r[2], u[2], -f[2], e[2], 0, 0, 0, 1); C.matrixWorldInverse.copy(C.matrixWorld).invert(); C.projectionMatrix.fromArray(K.M4.persp(o.fov || 1.05, w / h, .06, 60, 0, 0)); C.projectionMatrixInverse.copy(C.projectionMatrix).invert(); C.position.set(...e);
        const q = figs.find(v => v.torch); if (q) { const F = [-Math.sin(q.yaw), 0, -Math.cos(q.yaw)], P = [Math.cos(q.yaw), 0, -Math.sin(q.yaw)], a = [q.x + P[0] * .34 + F[0] * .42, S.fy + 1.62, q.z + P[2] * .34 + F[2] * .42]; lt.t.position.set(...a); lt.t.target.position.set(a[0] + F[0], a[1] - .1, a[2] + F[2]); lt.t.target.updateMatrixWorld(); lt.t.intensity = 13; lt.b.position.set(a[0], a[1] + .12, a[2]); lt.b.intensity = 2.2; } lt.p.forEach((l, i) => { l.intensity = 0; if (!i) { l.position.set(e[0] + u[0] * .5, e[1] + .35, e[2] + u[2] * .5); l.color.setRGB(.8, .8, .85); l.intensity = o.fill === undefined ? 3.2 : o.fill; } }); S.hand.visible = false; const ey = S.eye; S.eye = e;
        U.uThick.value = .004; R.begin(e, f); const A_ = new Float32Array(12); for (const v of [...S.men.filter(m => m.on), ...figs]) { const c = P.H.clips[v.clip || 'calm']; A_.set([v.x, v.y === undefined ? S.fy : v.y, v.z, v.W && v.torch !== undefined ? v.yaw + PI : v.yaw, c[0] + (v.f || 6), 0, 1, v.seed || .4, v.hide || 0, 0, v.size || .96, 0]); R.man(v.W, A_, 0, 1); } T.resetState(); R.flush();
        const rt = new T3.WebGLRenderTarget(w, h, { type: T3.HalfFloatType }), out = new T3.WebGLRenderTarget(w, h, { generateMipmaps: true, minFilter: T3.LinearMipmapLinearFilter }); T.setRenderTarget(rt); T.setClearColor(new T3.Color(0, 0, 0), 1); T.clear(true, true, false); T.shadowMap.needsUpdate = true; T.toneMappingExposure = 1; T.render(R.scene, C);
        const m = new T3.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: rt.texture }, tAir: U.tAir, s: { value: new T3.Vector2(1 / w, 1 / h) }, k: { value: o.k || 9 }, sd: { value: R_() * 9 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;uniform sampler2D t,tAir;uniform vec2 s;uniform float k,sd;float n(vec2 u){return texture2D(tAir,u+sd).r;}
float L(vec2 u){vec3 c=texture2D(t,u).rgb;return 1.-exp(-dot(c,vec3(.34,.5,.16))*k);}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y);}
float B(vec2 u){float a=0.;for(int i=-2;i<3;i++)for(int j=-2;j<3;j++)a+=L(u+vec2(i,j)*s*3.1);return a/25.;}
void main(){vec2 w=vec2(n(v*1.7)-.5,n(v.yx*1.9+.4)-.5)*.010+vec2(vn(v*23.)-.5,vn(v.yx*21.)-.5)*.0030,u=v+w;float a=B(u);
 float gx=B(u+vec2(3.,0.)*s)-B(u-vec2(3.,0.)*s),gy=B(u+vec2(0.,3.)*s)-B(u-vec2(0.,3.)*s),e=smoothstep(.060,.22,length(vec2(gx,gy)));
 float d=pow(clamp(1.-a,0.,1.),1.15),gr=vn(v/s*.52)*.55+vn(v/s*.21+7.)*.45;gr=clamp((gr-.5)*1.7+.5,0.,1.);float an=n(v*1.1+2.)>.5?.74:.52;vec2 q=vec2(cos(an)*v.x*.75+sin(an)*v.y,cos(an)*v.y-sin(an)*v.x*.75);float st=vn(vec2(q.x*7.,q.y*120.+vn(v*5.)*2.))*.62+vn(vec2(q.x*15.+3.,q.y*250.))*.38;st=clamp((st-.5)*1.9+.5,0.,1.);
 float th=mix(st,gr,.45),ink=smoothstep(th-.16,th+.16,d*1.06-.06)*(.66+.40*gr);ink=max(ink,smoothstep(.78,.97,d)*(.84+.16*gr));ink=max(ink,e*(.34+.62*gr));ink+=d*.10+.07*smoothstep(.55,.8,n(v*2.6+3.))*(.4+gr);
 float ed=min(min(v.x,1.-v.x),min(v.y,1.-v.y));ink*=smoothstep(.012,.05+.13*n(v*3.),ed);float fo=1.-.22*exp(-pow((v.y-.5)/.005,2.))-.16*exp(-pow((v.x-.5)/.005,2.));vec3 paper=vec3(.40,.315,.195)*(.70+.48*n(v*2.1))*(.93+.10*gr)*fo;paper*=1.-.45*smoothstep(.05,.0,ed);gl_FragColor=vec4(mix(paper,vec3(.015,.0135,.012),clamp(ink,0.,.97)),1.);}` }), sc = new T3.Scene(), pl = new T3.Mesh(new T3.PlaneGeometry(2, 2), m); pl.frustumCulled = false; sc.add(pl); T.setRenderTarget(out); T.render(sc, new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1)); T.setRenderTarget(null); rt.dispose(); S.eye = ey; U.uThick.value = S.fog; return out.texture; },
      /* a sheet on the wall. nx, nz: where it looks. .show(picture) */
      sheet: (x, y, z, nx, nz, w = .62, h = .83, tilt = 0) => { const m = new T3.MeshStandardMaterial({ color: 0x9a8762, roughness: .96, side: T3.DoubleSide }), g = new T3.PlaneGeometry(w, h, 8, 10), a = g.attributes.position; m.name = 'sheet5'; for (let i = 0; i < a.count; i++) { const X = a.getX(i) / w, Y = a.getY(i) / h; a.setZ(i, .012 + .035 * Math.max(0, -Y - .1) ** 2 * 4 + .02 * X * X); } g.computeVertexNormals(); const q = new T3.Mesh(g, m); q.position.set(x + nx * .012, y, z + nz * .012); q.rotation.set(0, Math.atan2(nx, nz), tilt); S.R.scene.add(q); S.L.g.ball(x + nx * .02, y + h * .46, z + nz * .02, .008, .008, .012, 'iron', 6); q.show = t => { m.map = t; m.color.setRGB(.62, .62, .62); m.needsUpdate = true; return q; }; return q; },
      /* his eyes close (1) and open again (0) */
      lid: (v, s = 1) => { E.lid.style.transition = 'opacity ' + s + 's linear'; E.lid.style.opacity = v; }, shake: v => { S.shake = Math.max(S.shake, v); }, torch: (v, s = 1.2) => { S.torchTo = v; S.torchV = s; }, gust: v => { S.gust = v; }, hold: s => { S.hold = S.t + s; }, free: () => { S.hold = 0; }, speed: v => { S.fast = v; }, face: (q, s = 2.2, t = 2) => { const p = Array.isArray(q) ? q : G.P(q, 1.4); S.turn = { p, s, till: S.t + t }; }, warp: (a, b) => { const c = Math.cos(b.yaw - a.yaw), s = Math.sin(b.yaw - a.yaw), t = (x, z) => [x * c + z * s, -x * s + z * c], p = t(S.x - a.x, S.z - a.z), v = t(S.vx, S.vz); S.x = b.x + p[0]; S.z = b.z + p[1]; S.vx = v[0]; S.vz = v[1]; S.yaw += b.yaw - a.yaw; }, fog: v => { S.fogTo = v; }, crouch: v => { S.lowTo = v; },
      door: (n = 0) => { const d = S.L.doors[n]; return { d, open: (a = 1.75, v = 1.4) => { d.to = a * d.dir; d.speed = v; d.lock = 0; }, close: (v = 2) => { d.to = 0; d.speed = v; }, slam: (g = 1.6) => { d.to = 0; d.speed = 9; d.slam = g; }, lock: (v = 1) => { d.lock = v; }, get shut() { return Math.abs(d.a) < .05; }, get p() { return [d.x, d.y + 1, d.z]; } }; }, doorAt: c => { const q = G.pt(c); let b = 0, m = 1e9; S.L.doors.forEach((d, i) => { const e = hyp(d.x - q.x, d.z - q.z) + (d.k === q.k ? 0 : 50); if (e < m) { m = e; b = i; } }); return G.door(b); },
      /* a thing one can touch when one stands before it */
      use: (c, label, fn, o = {}) => { const p = Array.isArray(c) ? c : G.P(c, o.h === undefined ? 1 : o.h), u = { p, k: o.k === undefined ? S.k0 !== undefined ? S.k0 : Array.isArray(c) ? 0 : (typeof c === 'string' ? G.pt(c) : c).k || 0 : o.k, r: o.r || 1.7, label: tx(label), on: 1, a: o.a || .75 }; u.fn = () => { if (!o.keep) u.on = 0; fn(u); }; S.uses.push(u); return u; },
      ask: (a, B) => new Promise(ok => { S.stick = null; S.asked = 1; const f = i => { uncard(); S.asked = 0; ok(i); }; card([['p', tx(a).replace(/\{me\}/g, G.me)]], B.map((b, i) => [tx(b), () => f(i), i ? 'go opt2 ok' : 'go ok'])); }),
      end: (n, a, o = {}) => { if (S.over) return; S.over = 1; S.co = []; S.stick = null; S.hold = 1e9; G.hush(); if (!o.quiet) for (const k in A ? A.L : {}) Ear.bed(A, k, 0); E.root.classList.add('end'); E.root.classList.toggle('black', !o.warm); setTimeout(() => { if (S) { S.dead_ = 1; const s = tx(a).replace(/\{me\}/g, G.me); E.say.textContent = s; E.say.classList.remove('on'); void E.say.offsetWidth; E.say.classList.add('on'); setTimeout(() => S && done({ n, dead: o.dead ? 1 : 0 }), 2600 + s.length * 52); } }, 900); },
      /* one more thing in the room that can move: f(geo) builds it around 0 */
      obj: (f, x, y, z, ry = 0) => { const g = new Geo(S.L); f(g); const o = g.mesh(S.L.mat); o.position.set(x, y, z); o.rotation.y = ry; S.R.scene.add(o); return o; }, fix: f => f(S.L.g), five: (x, y, z, nx, nz) => { for (let i = 0; i < 5; i++) { const q = (i - 2) * .0155, h = .058 + (i * 7 % 3) * .008; S.L.g.box(x + nx * .003 + (nz ? q : 0), y + (i * 5 % 3) * .004, z + nz * .003 + (nx ? q : 0), nx ? .004 : .0055, h, nz ? .004 : .0055, i < 4 ? 'black' : 'drift', 0, 0, nz ? (i === 4 ? .16 : (i % 2 - .5) * .10) : 0); } }, block: (...a) => S.L.block(...a), lamp: (p, o = {}) => { const l = { p: Array.isArray(p) ? p : G.P(p, o.h || 1), c: o.c || [1, .55, .22], v: o.v === undefined ? 1 : o.v, r: o.r || 1, s: o.s === undefined ? .16 : o.s, on: 1, i: S.fires.length, f: o.f === undefined ? 1 : o.f }; S.fires.push(l); return l; }, beam: o => { const l = { beam: 1, r: .4, d: [0, -1, 0], c: [.5, .6, .8], f: .05, ...o }; l.d = V3.norm(l.d); S.L.lamps.push(l); return l; },
      man: (W, c, yaw = 0, clip = 'stand', o = {}) => { const q = Array.isArray(c) ? { x: c[0], y: c[1], z: c[2], k: o.k || 0 } : typeof c === 'string' ? G.pt(c, o.i) : c, m = { W: Array.isArray(W) ? wear(W[0], W[1]) : W, x: q.x, y: q.y + (o.up || 0), z: q.z, k: q.k || 0, yaw, clip, f: o.f === undefined ? R_() * 20 : o.f, pr: 0, b: 1, sp: o.sp === undefined ? 1 : o.sp, seed: o.seed || R_(), size: o.size || .96, on: 1, hide: o.hide || 0, path: null, v: 0, block: o.block === 0 ? null : S.L.block(q.x, q.z, .3, .3, q.k || 0) }; const bare = !m.W.p.some(p => /^(sword|axe|spear|pike|jav|fork|great|bow|xbow|round|oval|tower)$/.test(p)), own = n => bare ? { stand: 'calm', walk: 'stroll' }[n] || n : n; m.clip = own(m.clip); m.play = (n, f = 0, s = 1) => { n = own(n); if (m.clip !== n) { m.pr = P.H.clips[m.clip][0] + m.f; m.b = 0; m.clip = n; m.f = f; } m.sp = s; return m; }; m.walk = (L, v = 1.2, then) => { m.path = (Array.isArray(L) ? L : [L]).map(q => typeof q === 'string' ? G.pt(q) : q); m.v = v; m.then = then; return m; }; m.gone = () => { m.on = 0; if (m.block) m.block.on = 0; }; Object.defineProperty(m, 'P', { get: () => [m.x, m.y + 1.5, m.z] }); S.men.push(m); return m; }, wear: (p, c, t = 1, h = '') => ({ p, h, c1: lin(hex(c[0])).map(v => v * 1.6), c2: lin(hex(c[1] || c[0])).map(v => v), t, s: 0 }), dist: q => hyp((q.x === undefined ? q[0] : q.x) - S.x, (q.z === undefined ? q[2] : q.z) - S.z),
      /* L: his round (points or letters). o: v speed, see how far, wait at each point, lamp */
      guard: (m, L, o = {}) => { const g = { m, L: L.map(q => typeof q === 'string' ? G.pt(q) : Array.isArray(q) ? { x: q[0], z: q[1], w: q[2] } : q), i: 0, see: o.see || 7, v: o.v || 1.05, wait: o.wait === undefined ? 1.6 : o.wait, on: 1, calm: 1 }; if (o.lamp !== 0) g.lamp = m.lamp = G.lamp([m.x, m.y + 1, m.z], { v: o.lamp || .8, s: .05, r: 1 }); m.rest = (m.W.h || '') + 'stand'; g.go = () => { if (!g.on || !g.calm) return; const q = g.L[g.i++ % g.L.length]; m.walk(q, g.v, () => G.go(function* () { const w = q.w === undefined ? g.wait : q.w; if (w > 1.2) { m.to = m.yaw + rr(-.9, .9); yield w * .5; m.to = m.yaw + rr(-.9, .9); yield w * .5; m.to = undefined; } else if (w) yield w; g.go(); })); }; S.guards.push(g); g.go(); return g; },
      dust: (p, n = 12, s = 1, c = [.55, .45, .34]) => { for (let i = 0; i < n; i++) S.fx.push({ k: 0, x: p[0] + rr(-.3, .3) * s, y: p[1] + rr(-.2, .2) * s, z: p[2] + rr(-.3, .3) * s, s: rr(.12, .4) * s, r: R_() * 6, t: 0, L: rr(1.2, 3), vx: rr(-.5, .5) * s, vy: rr(-.1, .5), vz: rr(-.5, .5) * s, g: .06, gr: 2, c, a: .8 }); }, spark: (p, n = 10) => { for (let i = 0; i < n; i++) S.fx.push({ k: 5, x: p[0], y: p[1], z: p[2], s: rr(.02, .05), r: 0, t: 0, L: rr(.2, .6), vx: rr(-1.6, 1.6), vy: rr(.3, 2.2), vz: rr(-1.6, 1.6), g: 6, gr: 0, c: [1, .6, .2], a: 3 }); }, fly: (n, from, to, o = {}) => { for (let i = 0; i < n; i++) S.birds.push({ p: from.map(v => v + rr(-.5, .5)), q: to.map(v => v + rr(-1.6, 1.6)), t: -R_() * (o.spread || .5), T: rr(.7, 1.3) * (o.T || 1), s: rr(.8, 1.2) * (o.s || .16), w: R_() * 6, c: o.c || [.03, .027, .025] }); }, water: (x0, z0, x1, z1, y, o = {}) => { const m = new T3.MeshStandardMaterial({ color: new T3.Color(...(o.c || [.012, .02, .02])), roughness: .06, metalness: 0, transparent: true, opacity: o.a || .86 }); m.name = 'water'; m.userData.u = {}; wire(m, '', 'vec3 objectNormal=normal;vec3 gP=position;', '', f => f.replace('#include <normal_fragment_maps>', 'vec2 rp=texture(tAir,vW.xz*.35+vec2(uT*.021,uT*.013)).rg+texture(tAir,vW.zx*.9-vec2(uT*.034,0.)).gr-1.;normal=normalize(normal+mat3(viewMatrix)*vec3(rp.x,0.,rp.y)*.22);')); const g = new T3.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2); const n = g.attributes.position; const h = new T3.Mesh(g, m); h.position.y = y; for (let i = 0; i < n.count; i++) n.setY(i, 0); h.receiveShadow = true; S.R.scene.add(h); return h; } };
    return Object.assign(G, props(G)); };
  /* furniture. Each one stands where the letter is and is in the way when one walks */
  const props = G => ({
    jar: (q, s = 1, m = 'clay', ry = 0) => { S.L.g.turn(q.x, q.y, q.z, [[.0, .01], [.15, .0], [.17, .03], [.27, .28], [.31, .48], [.27, .68], [.17, .80], [.13, .84], [.165, .88], [.17, .90], [.12, .89], [.11, .80]].map(([r, h]) => [r * s, h * s]), m, 16, .95); G.block(q.x, q.z, .26 * s, .26 * s, q.k); }, pot: (x, y, z, s = 1, m = 'pot') => S.L.g.turn(x, y, z, [[0, .005], [.05, 0], [.085, .05], [.09, .10], [.07, .14], [.085, .16], [.075, .16], [.06, .12]].map(([r, h]) => [r * s, h * s]), m, 12), bowl: (x, y, z, s = 1, m = 'clay') => S.L.g.turn(x, y, z, [[0, .01], [.045, 0], [.05, .012], [.10, .05], [.105, .055], [.095, .05], [.04, .018], [0, .016]].map(([r, h]) => [r * s, h * s]), m, 14),
    table: (q, w = 1.3, d = .8, h = .72, ry = 0, m = 'plank') => { const g = S.L.g, c = Math.cos(ry), s = Math.sin(ry); g.box(q.x, q.y + h - .03, q.z, w, .06, d, m, ry); for (const a of [-1, 1]) for (const b of [-1, 1]) { const x = a * (w / 2 - .08), z = b * (d / 2 - .08); g.box(q.x + x * c + z * s, q.y + h / 2 - .03, q.z - x * s + z * c, .07, h - .06, .07, 'log', ry); } G.block(q.x, q.z, Math.abs(c) > .7 ? w / 2 : d / 2, Math.abs(c) > .7 ? d / 2 : w / 2, q.k); return q.y + h; }, stool: (x, y, z, k = 0, ry = 0, fallen) => { const g = S.L.g; if (fallen) { g.box(x, y + .17, z, .05, .34, .34, 'plank', ry); for (const a of [-1, 1]) g.beam([x + Math.cos(ry) * .02, y + .17 + a * .12, z - Math.sin(ry) * .02], [x + Math.cos(ry) * .42, y + .17 + a * .15, z - Math.sin(ry) * .42], .018, 'log'); } else { g.box(x, y + .42, z, .34, .045, .34, 'plank', ry); for (const a of [-1, 1]) for (const b of [-1, 1]) g.beam([x + a * .12, y + .41, z + b * .12], [x + a * .16, y, z + b * .16], .018, 'log'); } G.block(x, z, .18, .18, k); },
    cot: (q, ry = 0, m = 'linen') => { const g = S.L.g, c = Math.cos(ry), s = Math.sin(ry), at = (x, z) => [q.x + x * c + z * s, q.z - x * s + z * c]; g.box(q.x, q.y + .26, q.z, .92, .10, 1.9, 'log', ry); for (const a of [-1, 1]) for (const b of [-1, 1]) { const [x, z] = at(a * .42, b * .9); g.box(x, q.y + .2, z, .07, .4, .07, 'log', ry); } g.box(q.x, q.y + .36, q.z, .86, .12, 1.8, m, ry); const [x, z] = at(0, -.72); g.box(x, q.y + .46, z, .6, .12, .32, 'linen', ry); G.block(q.x, q.z, Math.abs(c) > .7 ? .48 : .95, Math.abs(c) > .7 ? .95 : .48, q.k); }, chest: (q, ry = 0, s = 1) => { const g = S.L.g; g.box(q.x, q.y + .22 * s, q.z, .86 * s, .44 * s, .48 * s, 'plank', ry); for (const a of [-.3, .3]) g.box(q.x + a * s * Math.cos(ry), q.y + .23 * s, q.z - a * s * Math.sin(ry), .07 * s, .47 * s, .50 * s, 'iron', ry); G.block(q.x, q.z, .42 * s, .42 * s, q.k); return G.obj(o => { o.box(0, .07 * s, .24 * s, .88 * s, .12 * s, .50 * s, 'plank'); for (const a of [-.3, .3]) o.box(a * s, .075 * s, .24 * s, .075 * s, .135 * s, .52 * s, 'iron'); }, q.x - Math.sin(ry) * .24 * s, q.y + .44 * s, q.z - Math.cos(ry) * .24 * s, ry); },
    hearth: (q, lit = 1) => { const g = S.L.g; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; g.ball(q.x + Math.cos(a) * .42, q.y + .07, q.z + Math.sin(a) * .42, .15, .11, .13, 'dark', 7); } g.turn(q.x, q.y, q.z, [[.40, .02], [.22, .05], [0, .06]], 'ash', 10); for (let i = 0; i < 4; i++) { const a = i * 1.5 + .4; g.beam([q.x + Math.cos(a) * .32, q.y + .05, q.z + Math.sin(a) * .32], [q.x - Math.cos(a) * .10, q.y + .16, q.z - Math.sin(a) * .10], .035, 'black'); } G.block(q.x, q.z, .45, .45, q.k); return G.lamp([q.x, q.y + .28, q.z], { v: lit * 1.6, s: .34, r: 1.4 }); }, sacks: (q, n = 3, m = 'linen') => { for (let i = 0; i < n; i++) { const a = i * 2.2 + q.x, r = i ? .30 : 0; S.L.g.ball(q.x + Math.cos(a) * r, q.y + .26 + (i > 2 ? .4 : 0), q.z + Math.sin(a) * r, .26, .30, .24, m, 9); } G.block(q.x, q.z, .42, .42, q.k); }, shelf: (q, ry = 0, n = 4, w = 1, fill) => { const g = S.L.g, c = Math.cos(ry), s = Math.sin(ry), at = (x, z) => [q.x + x * c + z * s, q.z - x * s + z * c]; for (const e of [-1, 1]) { const [x, z] = at(e * w / 2, -.30); g.box(x, q.y + .95, z, .06, 1.9, .34, 'log', ry); } for (let i = 0; i < n; i++) { const h = .25 + i * 1.55 / (n - 1), [x, z] = at(0, -.30); g.box(x, q.y + h, z, w, .045, .34, 'plank', ry); if (fill) for (let j = 0; j < 5; j++) { const [a, b] = at((j - 2) * w / 5.5, -.30 + rr(-.05, .05)); fill(a, q.y + h + .025, b, i * 5 + j); } } const [x, z] = at(0, -.30); G.block(x, z, Math.abs(c) > .7 ? w / 2 : .2, Math.abs(c) > .7 ? .2 : w / 2, q.k); },
    pillar: (q, h, r = .28, m = 'stone') => { S.L.g.turn(q.x, q.y, q.z, [[r * 1.35, 0], [r * 1.35, .16], [r * 1.05, .24], [r, .3], [r * .94, h - .4], [r * 1.05, h - .32], [r * 1.4, h - .12], [r * 1.4, h]], m, 14, .85); G.block(q.x, q.z, r * 1.15, r * 1.15, q.k).tall = 2; }, heap: (q, r = .7, h = .45, m = 'rubble', n = 9) => { const g = S.L.g; for (let i = 0; i < n; i++) { const a = i * 2.4 + q.z, d = r * Math.sqrt(i / n), s = rr(.12, .30) * (1.2 - d / r * .5); g.ball(q.x + Math.cos(a) * d, q.y + h * (1 - d / r) * .7 + s * .3, q.z + Math.sin(a) * d, s, s * .75, s * .9, m, 7); } G.block(q.x, q.z, r * .8, r * .8, q.k); }, oil: (x, y, z, v = .55) => { S.L.g.turn(x, y, z, [[0, .0], [.05, 0], [.065, .02], [.05, .035], [0, .03]], 'clay', 10); return G.lamp([x + .03, y + .07, z], { v, s: .055, r: .8 }); }, scroll: (x, y, z, i) => { const m = i % 4 ? 'paper' : 'cloth'; for (let k = 0; k < 2 + i % 3; k++) S.L.g.beam([x - .05 + k * .055, y + .03 + (k > 2 ? .05 : 0), z - .13], [x - .05 + k * .055, y + .03 + (k > 2 ? .05 : 0), z + .12], .026, m, .026, 7); },
    tent: (x, z, r = 1.7, h = 2.3, m = 'linen', ry = 0, k = 0) => { const g = S.L.g, n = 9, y = S.L.floors[k].y; for (let i = 0; i < n; i++) { const a = ry + (i + .5) / n * TAU, b = ry + (i + 1.5) / n * TAU; if (i === n - 1) continue; const A = [x + Math.sin(a) * r, y, z + Math.cos(a) * r], B = [x + Math.sin(b) * r, y, z + Math.cos(b) * r], q = .10, C = [x + Math.sin(b) * q, y + h, z + Math.cos(b) * q], D = [x + Math.sin(a) * q, y + h, z + Math.cos(a) * q], N = V3.norm(V3.cross(V3.sub(B, A), V3.sub(D, A))), mt = typeof m === 'string' ? M[m] : m, id = [A, B, C, D].map((p, j) => g.v(p, N, mt, j < 2 ? .55 : .95)); g.i.push(id[0], id[1], id[2], id[0], id[2], id[3]); g.beam([x + Math.sin(a) * r * 1.02, y, z + Math.cos(a) * r * 1.02], [x + Math.sin(a) * .06, y + h + .25, z + Math.cos(a) * .06], .022, 'log', .015, 5); } S.L.block(x, z, r * .72, r * .72, k).tall = 2; },
    /* a cloth that hangs and moves a little; open(1) = pushed aside */
    curtain: (x, y, z, w = 1, h = 2, ry = 0, m = 'cloth') => { const g = new Geo(S.L), n = 14, mt = M[m].slice(); mt[4] = 0; g.sheet([-w / 2, 0, 0], [w, 0, 0], [0, h, 0], n, 10, mt, .9); const o = g.mesh(S.L.mat), P0 = g.p.slice(), at = o.geometry.attributes.position; o.position.set(x, y, z); o.rotation.y = ry; S.R.scene.add(o); const c = { o, k: 0, to: 0, w: .03, t: R_() * 9 }; S.cloth.push(() => { c.k += (c.to - c.k) * .06; for (let i = 0; i < P0.length; i += 3) { const u = P0[i] / w + .5, v = 1 - P0[i + 1] / h, a = P0[i] * (1 - .75 * c.k) - c.k * w * .36; at.array[i] = a; at.array[i + 2] = Math.sin(u * 17 + (1 - c.k) * 0) * (.035 + .05 * c.k) + Math.sin(S.t * 1.6 + u * 5 + v * 3 + c.t) * c.w * v; } at.needsUpdate = true; o.geometry.computeVertexNormals(); }); return c; }
  });

  /* ---------- time passes ---------- */
  const tick = dt => {
    S.t += dt; const L = S.L; if (S.say && S.t > S.say) { S.say = 0; E && !S.over && E.say.classList.remove('on'); }
    for (const c of S.co.slice()) { if (S.over) break; const w = c.w, ok = typeof w === 'function' ? w() : w && w.then ? 0 : S.t >= w; if (!ok) continue; const r = c.g.next(c.r); c.r = undefined; if (r.done) { const i = S.co.indexOf(c); if (i >= 0) S.co.splice(i, 1); continue; } const v = r.value; if (typeof v === 'number') c.w = S.t + v; else if (v && v.then) { c.w = v; v.then(q => { c.r = q; c.w = 0; }); } else c.w = v || 0; }
    /* he walks */
    const st = S.asked || S.t < S.hold ? null : stick(), sp = (S.fast || 1.55) * (1 - .35 * S.low), tx_ = st ? (Math.cos(S.yaw) * st[0] - Math.sin(S.yaw) * st[1]) * sp : 0, tz = st ? (-Math.sin(S.yaw) * st[0] - Math.cos(S.yaw) * st[1]) * sp : 0, k = 1 - Math.exp(-dt * 8); S.vx += (tx_ - S.vx) * k; S.vz += (tz - S.vz) * k; const x0 = S.x, z0 = S.z;
    { let nx = S.x + S.vx * dt, nz = S.z + S.vz * dt; const q = L.stair(S.x, S.z, S.k, S.y); if (q || S.st) { const s = q ? q[0] : S.st, dx = (s.x1 - s.x0) / s.L, dz = (s.z1 - s.z0) / s.L; let t = ((nx - s.x0) * dx + (nz - s.z0) * dz) / s.L, c = (nx - s.x0) * -dz + (nz - s.z0) * dx; if (t > -.46 / s.L && t < 1 + .46 / s.L) { const lo = s.k0 === undefined ? 0 : s.k0, hi = s.k1 === undefined ? lo + 1 : s.k1, m = s.w / 2 - .2; if (Math.abs(c) > m && (t < .13 || t > .87) && L.free(nx, nz, t > .5 ? hi : lo, .2)) { /* at the foot and at the head one may step off sideways */ S.st = null; S.k = t > .5 ? hi : lo; S.x = nx; S.z = nz; S.fy = L.floors[S.k].y; } else { c = cl(c, -m, m); S.x = s.x0 + dx * t * s.L - dz * c; S.z = s.z0 + dz * t * s.L + dx * c; S.st = s; S.k = t > .5 ? hi : lo; S.fy = lerp(s.y0, s.y1, cl(t, 0, 1)); } } else { S.st = null; S.x = nx; S.z = nz; S.fy = L.floors[S.k].y + (S.p.rise ? S.p.rise(S.x, S.z, S.k) : 0); } } else { if (!L.free(S.x, S.z, S.k, .2)) { S.x = nx; S.z = nz; } else { if (L.free(nx, S.z, S.k)) S.x = nx; else S.vx *= .2; if (L.free(S.x, nz, S.k)) S.z = nz; else S.vz *= .2; } S.fy = L.floors[S.k].y + (S.p.rise ? S.p.rise(S.x, S.z, S.k) : 0); } }
    S.y += (S.fy - S.y) * (1 - Math.exp(-dt * 12)); const d = hyp(S.x - x0, S.z - z0); S.v += (d / Math.max(dt, .001) - S.v) * .2; S.dist += d; if (S.dist > .68) { S.dist -= .68; S.foot ^= 1; const c = L.ch(S.k, Math.floor(S.x), Math.floor(S.z)), f = L.floors[S.k], m = S.st ? S.st.m || 'plank' : c === ',' || c === ';' ? f.out || 'sand' : f.mats && f.mats[c] || f.floor, s = S.foot ? .15 : -.15; Ear.hit(A, S.wade ? 'wade' : STEP[m] || 'step', [S.x + Math.cos(S.yaw) * s, S.y + .1, S.z - Math.sin(S.yaw) * s], { g: (S.wade ? .5 : m === 'reed' ? .3 : .5) * (S.soft || 1), wet: .2 }); if (S.guards.length && S.low < .5 && (m === 'plank' || m === 'rubble')) for (const g of S.guards) if (g.on && g.m.k === S.k && hyp(g.m.x - S.x, g.m.z - S.z) < 4.5) S.seen = Math.min(.95, S.seen + .10); if (S.p.step) S.p.step(S.G); }
    if (S.turn) { if (S.t > S.turn.till || S.t - S.tt < .4 && !S.turn.hard) S.turn = null; else { const p = S.turn.p, a = Math.atan2(-(p[0] - S.x), -(p[2] - S.z)), b = Math.atan2(p[1] - S.eye[1], hyp(p[0] - S.x, p[2] - S.z)), q = 1 - Math.exp(-dt * S.turn.s); S.yaw += near(a - S.yaw) * q; S.pitch += (b - S.pitch) * q; } }
    S.low += ((S.lowTo || 0) - S.low) * (1 - Math.exp(-dt * 4)); S.shake *= Math.exp(-dt * 3.6); S.torch += cl(S.torchTo - S.torch, -dt * S.torchV * 2, dt * S.torchV); S.gust *= Math.exp(-dt * .9); S.drop = (S.drop || 0) + ((S.dropTo || 0) - (S.drop || 0)) * (1 - Math.exp(-dt * 3)); S.fog += (S.fogTo - S.fog) * (1 - Math.exp(-dt * .8));
    for (const q of L.doors) if (q.a !== q.to) { const s = q.speed * dt; const b = q.a; q.a += cl(q.to - q.a, -s, s); q.o.rotation.y = q.r0 + q.a; if (q.a === 0 && b !== 0) { Ear.hit(A, q.slam ? 'bang' : 'latch', [q.x, q.y + 1, q.z], { g: q.slam || .8 }); if (q.slam) { S.shake = Math.max(S.shake, .5 * q.slam / 1.6); S.gust = .8; } q.slam = 0; } }
    for (const m of S.men) if (m.on) { const c = P.H.clips[m.clip]; m.b = Math.min(1, m.b + dt * 5); if (m.path && m.path.length) { const q = m.path[0], dx = q.x - m.x, dz = q.z - m.z, l = hyp(dx, dz), s = m.v * dt; if (l < s + .02) { m.x = q.x; m.z = q.z; if (q.y !== undefined) m.y = q.y; if (q.k !== undefined) m.k = q.k; m.path.shift(); if (!m.path.length) { m.path = null; m.last = ''; m.play(m.rest || 'stand', 0, 1); if (m.then) { const t = m.then; m.then = null; t(m); } } } else { m.x += dx / l * s; m.z += dz / l * s; if (q.y !== undefined) m.y += cl(q.y - m.y, -s, s); m.yaw += near(Math.atan2(dx, dz) - m.yaw) * Math.min(1, dt * 6); const n = (m.W.h || '') + (m.v > 2.6 ? 'jog' : 'walk'); if (m.last !== n && P.H.clips[n]) m.play(n, 0, 1); m.last = n; { const q = P.H.clips[m.clip]; m.sp = q[4] > .5 ? m.v * q[1] / 24 / (q[4] * SLIM * m.size) : m.v / 1.75; } m.ft = (m.ft || 0) + s; if (m.ft > .7) { m.ft = 0; if (!m.quiet) Ear.hit(A, m.snd || 'step', [m.x, m.y, m.z], { g: .55 }); } } if (m.block) { m.block.x = m.x; m.block.z = m.z; } } const n = c[1]; m.f += dt * 24 * m.sp; if (m.f >= n - (c[2] ? 0 : 1)) m.f = c[2] ? m.f % n : n - 1; if (m.f < 0) m.f = 0; if (m.to !== undefined) m.yaw += near(m.to - m.yaw) * Math.min(1, dt * 3); }
    if (S.guards.length && !S.over) { let q = 0, who = null; for (const g of S.guards) if (g.on && g.m.on) { const m = g.m, dx = S.x - m.x, dz = S.z - m.z, l = hyp(dx, dz); if (m.k !== S.k || l > g.see) continue; const a = Math.abs(near(Math.atan2(dx, dz) - m.yaw)); if (a > .82 && l > 1.0) continue; let ok = 1; for (let i = 1; ok && i < l / .22; i++) { const x = m.x + dx * i * .22 / l, z = m.z + dz * i * .22 / l; if (L.solid(m.k, Math.floor(x), Math.floor(z))) ok = 0; for (const w of L.walls) if (ok && w.on && w.tall && Math.abs(x - w.x) < w.rx && Math.abs(z - w.z) < w.rz && (w.tall > 1 || S.low > .5)) ok = 0; for (const e of L.doors) if (ok && e.k === m.k && Math.abs(e.a) < .8 && hyp(x - e.x, z - e.z) < .4) ok = 0; } if (!ok) continue; const v = (.22 + 1.5 * (1 - l / g.see)) * (S.low > .5 ? .45 : 1) * (S.torch > .15 ? 2.2 : 1); if (v > q) { q = v; who = g; } } if (q) { S.seen += q * dt * (S.p.sharp === undefined ? 1 : S.p.sharp); if (S.seen > .45 && !who.look) { who.look = 1; who.m.to = Math.atan2(S.x - who.m.x, S.z - who.m.z); who.m.path = null; who.m.play(who.m.rest); Ear.hit(A, 'pers', who.m.P, { i: 1, g: .8 }); who.calm = 0; S.co.push({ w: S.t + 2.6, g: (function* () { who.look = 0; who.m.to = undefined; if (S.seen < 1) { who.calm = 1; who.go(); } })() }); } if (S.seen >= 1 && S.p.seen) { const f = S.p.seen; S.seen = 1; f.call(S.p, S.G, who); } } else S.seen = Math.max(0, S.seen - dt * .3); Ear.bed(A, 'heart', S.seen > .12 ? Math.min(1, S.seen * 1.1) : 0, S.eye, 260); }
    for (const m of S.men) if (m.lamp && m.on) m.lamp.p = [m.x + Math.sin(m.yaw) * .38 - Math.cos(m.yaw) * .26, m.y + .98, m.z + Math.cos(m.yaw) * .38 + Math.sin(m.yaw) * .26]; else if (m.lamp) m.lamp.on = 0;
    /* what is before him */
    if (!S.over && !S.asked) { let b = null, q = 9; for (const u of S.uses) if (u.on && u.k === S.k) { const dx = u.p[0] - S.x, dz = u.p[2] - S.z, l = hyp(dx, dz); if (l > u.r) continue; const a = Math.abs(near(Math.atan2(-dx, -dz) - S.yaw)); if (l > .5 && a > u.a) continue; if (a + l * .2 < q) { q = a + l * .2; b = u; } } for (const e of L.doors) if (e.k === S.k && !e.busy && e.hand !== 0) { const dx = e.x - S.x, dz = e.z - S.z, l = hyp(dx, dz); if (l < 1.7 && Math.abs(near(Math.atan2(-dx, -dz) - S.yaw)) < .7 && l * .2 < q) { b = { door: e, label: fr() ? e.to ? 'Fermer' : 'Ouvrir' : e.to ? 'Close' : 'Open', fn: () => { if (e.lock) { Ear.hit(A, 'latch', [e.x, e.y + 1, e.z], { g: .9, r: .8 }); S.shake = Math.max(S.shake, .12); if (e.onlock) e.onlock(); return; } if (!e.to) { const s = e.alongZ ? S.z > e.z ? 1 : -1 : S.x > e.x ? -1 : 1; e.dir = e.alongZ ? s : -s; e.dir = (e.alongZ ? (S.z > e.z ? 1 : -1) : (S.x > e.x ? 1 : -1)); e.to = 1.75 * e.dir; } else e.to = 0; e.speed = 1.5; Ear.hit(A, 'creak', [e.x, e.y + 1, e.z], { g: .8 }); if (e.onopen && e.to) { const f = e.onopen; e.onopen = null; f(); } } }; q = l * .2; } } S.aim = b; }
    for (const f of S.fx.slice()) { f.t += dt; if (f.t > f.L) { S.fx.splice(S.fx.indexOf(f), 1); continue; } f.vy -= f.g * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; if (f.k === 0) { f.vx *= .97; f.vz *= .97; } } for (const b of S.birds.slice()) { b.t += dt; if (b.t > b.T) S.birds.splice(S.birds.indexOf(b), 1); } for (const f of S.cloth) f();
    if (S.p.tick) S.p.tick(S.G, dt);
  };

  /* ---------- the picture ---------- */
  const cam = { vp: null }; const draw = () => {
    const R = S.R, T = R.T, C = R.cam, t = S.t, w = E.cv.width, h = E.cv.height, asp = w / h, fov = asp < 1 ? 1.26 : .98, bob = S.v > .2 ? Math.sin(S.dist / .68 * PI) * .02 * Math.min(1, S.v) : 0, sk = S.shake, ey = S.y + 1.62 - .62 * S.low + bob + .006 * Math.sin(t * 1.7); S.eye = S.at ? [S.at[0], S.at[1] + .004 * Math.sin(t * 1.7), S.at[2]] : [S.x + sk * .02 * Math.sin(t * 47), ey, S.z]; const yaw = S.yaw + sk * .02 * Math.sin(t * 53), pit = cl(S.pitch + sk * .035 * Math.sin(t * 61), -1.4, 1.4), f = [-Math.sin(yaw) * Math.cos(pit), Math.sin(pit), -Math.cos(yaw) * Math.cos(pit)], r0 = [Math.cos(yaw), 0, -Math.sin(yaw)], u0 = V3.cross(r0, f), ro = S.roll || 0, r = ro ? V3.add(V3.mul(r0, Math.cos(ro)), V3.mul(u0, Math.sin(ro))) : r0, u = ro ? V3.cross(r, f) : u0; S.f = f;
    if (A && A.on) Ear.look(A, S.eye, f, u); const P0 = K.M4.persp(fov, asp, .06, 120, 0, 0); C.matrixWorld.set(r[0], u[0], -f[0], S.eye[0], r[1], u[1], -f[1], S.eye[1], r[2], u[2], -f[2], S.eye[2], 0, 0, 0, 1); C.matrixWorldInverse.copy(C.matrixWorld).invert(); C.projectionMatrix.fromArray(P0); C.projectionMatrixInverse.copy(C.projectionMatrix).invert(); C.position.set(...S.eye); const V = K.M4.look(S.eye, V3.add(S.eye, f)); cam.vp = K.M4.mul(P0, V); cam.right = r; cam.up = u; cam.eye = S.eye;
    /* the light in his hand */
    let nw = 2.6; for (let i = 1; i < 13; i++) if (S.L.solid(S.k, Math.floor(S.x + f[0] * i * .2), Math.floor(S.z + f[2] * i * .2)) || S.fy + 1.62 + f[1] * i * .2 < S.fy + .1) { nw = i * .2; break; } for (const m of S.men) if (m.on && m.k === S.k) { const dx = m.x - S.x, dz = m.z - S.z, l = hyp(dx, dz); if (l < 2.6 && -(dx * Math.sin(yaw) + dz * Math.cos(yaw)) > l * .8) nw = Math.min(nw, l * .72); } S.wide += (cl((nw - .1) / 2.1, .26, 1) - S.wide) * .08; const fl = Air.flame(t, 0) * (1 - .55 * Math.min(1, Math.abs(S.gust))) * S.wide, tl = S.torch * fl, ax = asp < 1 ? .118 : .36, sw = S.sw; { const dy = near(yaw - sw[2]); sw[2] = yaw; const w1 = Math.min(1, S.v), ph = S.dist / .68 * PI + (S.foot ? PI : 0); sw[0] += (cl(dy * .9, -.05, .05) + Math.sin(ph) * .010 * w1 - sw[0]) * .16; sw[1] += (-Math.abs(Math.cos(ph)) * .011 * w1 + .004 * Math.sin(t * 1.25) - .03 * S.low - sw[1]) * .16; }
    const F0 = [0, 1, 2].map(i => S.eye[i] + r[i] * (ax + sw[0]) + f[i] * .545 - u[i] * (.375 - sw[1] - .03 * (asp < 1 ? 1 : 0) + .19 * (S.drop || 0))), hd = S.hand; hd.position.set(...F0); hd.rotation.set(0, 0, 0); hd.lookAt(F0[0] + f[0], F0[1] + f[1] * .45, F0[2] + f[2]); hd.rotateX(.13 + sw[1] * 1.5); hd.rotateZ(.05 - sw[0] * 2.2); hd.updateMatrix(); const e_ = hd.matrix.elements, up_ = [e_[4], e_[5], e_[6]], H = [0, 1, 2].map(i => F0[i] + up_[i] * .272), Hl = [0, 1, 2].map(i => S.eye[i] + r[i] * .28 + f[i] * .30 - u[i] * .04), lt = S.lt; lt.t.position.set(...Hl); lt.t.target.position.set(...V3.add(Hl, V3.add(f, [0, -.06, 0]))); lt.t.intensity = (S.p.torchV || 15) * .74 * tl; lt.b.position.set(H[0], H[1] + .16, H[2]); lt.b.intensity = 1.0 * tl; { const q = hd.material.uniforms, a_ = S.p.amb || [.10, .13, .20], v_ = S.p.ambV === undefined ? .5 : S.p.ambV; q.uPow.value = S.torch * fl; q.uAmb.value.set(a_[0] * v_ * .8, a_[1] * v_ * .8, a_[2] * v_ * .8); const d_ = V3.sub(S.eye, F0); q.uEye.value.set(d_[0] * e_[0] + d_[1] * e_[1] + d_[2] * e_[2], d_[0] * e_[4] + d_[1] * e_[5] + d_[2] * e_[6], d_[0] * e_[8] + d_[1] * e_[9] + d_[2] * e_[10]); q.uFl.value.set(.012 * Math.sin(t * 5.1), .40 + .02 * Math.sin(t * 7.7), -.02); } hd.visible = S.torchTo > .02 || S.torch > .02 || S.p.stick !== 0;
    const near_ = S.fires.filter(q => q.on && q.v > .01).map(q => [hyp(q.p[0] - S.x, q.p[1] - ey, q.p[2] - S.z) / (q.v + .2), q]).sort((a, b) => a[0] - b[0]); lt.p.forEach((l, i) => { const q = near_[i] && near_[i][1]; if (!q) { l.intensity = 0; return; } l.position.set(...q.p); l.position.y += q.s < .1 ? .24 : .10 + q.s * .5; l.color.setRGB(...q.c); l.intensity = 4.3 * q.v * (q.s ? .72 + .28 * Air.flame(t * .9, q.i + 2) : 1); });
    const B = S.L.lamps.filter(q => q.beam && q.off !== 1).map(q => [hyp(q.x - S.x, q.z - S.z) + (q.y - ey > 9 ? 9 : 0), q]).sort((a, b) => a[0] - b[0]), lu = S.L.mat.userData.u; for (let i = 0; i < 3; i++) { const q = B[i] && B[i][1]; if (!q) { lu.uBm.value[i].w = 0; continue; } lu.uBm.value[i].set(q.x, q.y, q.z, q.r); lu.uBd.value[i].set(...q.d, q.f); lu.uBc.value[i].set(...q.c); }
    const glow = [], FL = S.flames; FL.begin(r, u); const flame = (p, s, v, id, bend = 0) => { const w = Air.lean(t, id) * .16; if (s < .1) FL.put([p[0], p[1] - s * .55, p[2]], s * 1.75, id * .137 + .05, v, w * .8 + S.gust * r[0] * .8, w * .5 + S.gust * r[2] * .8, 1); else { FL.put([p[0], p[1] - s * .35, p[2]], s * 2.9, id * .137 + .05, v, w + bend * r[0], w * .6 + bend * r[2]); FL.put([p[0] + r[0] * s * .16, p[1] - s * .30, p[2] + r[2] * s * .16], s * 2.2, id * .211 + .62, v * .9, w * 1.3 + bend * r[0], w * .7 + bend * r[2]); } glow.push([p[0], p[1] + s * .5, p[2], s * (s < .1 ? 4.2 : 3.1), 0, 1, .2, 1, [1, .50, .18], (s < .1 ? .17 : .13) * v]); };
    for (const [, q] of near_.slice(0, 26)) if (q.s) flame(q.p, q.s, Math.min(1, q.v), q.i + 1); if (S.torch > .02) { const b1 = -S.gust * 1.5, bx = r[0] * (b1 - sw[0] * 5) - f[0] * Math.min(1, S.v) * .30, bz = r[2] * (b1 - sw[0] * 5) - f[2] * Math.min(1, S.v) * .30, k = .62 + .38 * S.torch, T1 = Math.min(1, S.torch * 1.15); const at = (y, x, z) => [0, 1, 2].map(i => H[i] + up_[i] * y + r[i] * x - f[i] * z); FL.put(at(-.058, 0, .036), .262 * k, .13, T1 * .94, bx, bz); FL.put(at(-.074, -.007, .040), .180 * k, .67, T1 * .86, bx * 1.2, bz * 1.2); FL.put(at(-.070, .009, .044), .125 * k, .31, T1 * .8, bx * .8, bz * .8); glow.push([H[0] + up_[0] * .08, H[1] + .08, H[2] + up_[2] * .08, .34, 0, 1, .15, 1, [1, .46, .15], .20 * S.torch]); } FL.end();
    U.uT.value = t; U.uWi.value.set(Air.way(t) * .4, .12); U.uThick.value = S.fog; const hz = S.p.haze || [.012, .013, .016]; U.uCold.value.set(...hz); U.uWarm.value.set(...(S.p.haze2 || hz)); for (let i = 0; i < 4; i++) U.uFir.value[i].set(0, 0, 0, 0); U.uWet.value = 0; U.uSnow.value = 0;
    R.begin(S.eye, f); for (const m of S.men) if (m.on) { const c = P.H.clips[m.clip], D = hyp(m.x - S.x, m.z - S.z); if (D > 34) continue; const a = m.b * m.b * (3 - 2 * m.b); AA.set([m.x, m.y, m.z, m.yaw, c[0] + m.f, m.pr, a, m.seed, m.hide, m.path ? m.v : 0, m.size]); R.man(m.W, AA, D < 5 ? 0 : D < 12 ? 1 : 2, D < 14 ? 1 : 0); }
    if (S.p.draw) S.p.draw(S.G, R, AA);
    T.resetState(); if (R.W !== w || R.Hh !== h) { R.W = w; R.Hh = h; T.setSize(w, h, false); } T.setRenderTarget(null); T.setViewport(0, 0, w, h); T.setClearColor(new T3.Color(...hz), 1); T.clear(true, true, false); R.flush(); T.shadowMap.needsUpdate = true; S.eyes += ((S.torch > .15 ? 1 : S.p.eyes || 1.25) - S.eyes) * .012; T.toneMappingExposure = (S.p.exp || 1.06) * S.eyes; T.render(R.scene, C);
    /* flames, sparks, dust in the light, birds and bats */
    let n = 0; const F2 = S.arr, put = (x, y, z, s, ro, k, l, asp, c, a) => { if (n >= 900) return; const i = n++ * 12; F2[i] = x; F2[i + 1] = y; F2[i + 2] = z; F2[i + 3] = s; F2[i + 4] = ro; F2[i + 5] = k; F2[i + 6] = l; F2[i + 7] = asp; F2[i + 8] = c[0]; F2[i + 9] = c[1]; F2[i + 10] = c[2]; F2[i + 11] = a; };
    for (const q of glow) put(...q);
    if (S.p.motes !== 0) for (let i = 0; i < 46; i++) { const s = i * 12.9898, q = v => { const e = Math.sin(v) * 43758.5; return e - Math.floor(e); }, m = (v, a) => ((v % a) + a) % a, x = m(q(s) * 5 + t * .05 - S.x, 5) - 2.5 + S.x, y = m(q(s + 1) * 3 - t * .02, 2.6) + S.y, z = m(q(s + 2) * 5 + t * .03 - S.z, 5) - 2.5 + S.z, D = hyp(x - H[0], y - H[1], z - H[2]), de = hyp(x - S.eye[0], y - S.eye[1], z - S.eye[2]), b = tl * .5 / (1 + D * D * 1.4) * sm(.35, .9, de); if (b > .02) put(x, y, z, .0045 + .004 * q(s + 3), 0, 5, 0, 1, S.p.motes || [1, .72, .42], b * 2.6); }
    for (const [d, q] of B.slice(0, 3)) if (d < 16 && q.r > .35) for (let i = 0; i < 16; i++) { const o = i * .3 + .1; put(q.x + q.d[0] * o, q.y + q.d[1] * o, q.z + q.d[2] * o, q.r * 1.15, i * .7 + t * .02, 10, .5, 1.6, q.c.map(v => Math.min(1, v * 1.2)), .032 * Math.min(1, (q.c[0] + q.c[1] + q.c[2]) * .7) * Math.exp(-o * q.f)); }
    for (const f of S.fx) put(f.x, f.y, f.z, f.s * (1 + f.gr * f.t / f.L), f.r, f.k, f.t / f.L, 1, f.k ? f.c : f.c.map(v => v * ((S.p.smoke || .05) + .9 * tl / (1 + .4 * ((f.x - H[0]) ** 2 + (f.z - H[2]) ** 2)))), f.a); for (const b of S.birds) if (b.t > 0) { const k = b.t / b.T, p = b.p.map((v, i) => lerp(v, b.q[i], k) + (i === 1 ? Math.sin(k * 9 + b.w) * .2 : 0)), q = Math.sin(t * 34 + b.w); for (const e of [-1, 1]) put(p[0] + r[0] * e * b.s * .7, p[1] + q * b.s * .35, p[2] + r[2] * e * b.s * .7, b.s, e * q * .8, 4, 0, .42, b.c, .97); }
    if (S.flash) { put(...V3.add(S.eye, V3.mul(f, .22)), 2, 0, 1, 0, 1, [1, .86, .6], S.flash * 1.6); S.flash = Math.max(0, S.flash - .03); }
    if (n) R.fxPass(cam, F2, n, false);
    if (A && A.on && !S.over) { Ear.bed(A, 'fire', S.torch * (S.p.quiet ? .04 : .07), H, 0, 'torch'); near_.slice(0, 2).forEach(([, q], i) => Ear.bed(A, 'fire', q.s > .2 ? .16 * q.v / (1 + hyp(q.p[0] - S.x, q.p[2] - S.z) * .4) : 0, q.p, 0, 'fire' + i)); }
  };
  const show = () => { const c = E.root.classList; c.toggle('hint', !!S.hint); c.toggle('nowalk', !!S.asked || S.over || S.t < S.hold && S.hold > S.t + 2); c.toggle('pick', !!S.aim); if (S.aim && E.use.textContent !== S.aim.label) E.use.textContent = S.aim.label; if (S.hint && S.t > 30) S.hint = 0; c.toggle('sneak', !!S.p.sneak && !S.over && !S.asked); const l = tx(S.lowTo ? T_.high : T_.low); if (S.p.sneak && E.low.textContent !== l) E.low.textContent = l; const q = (Math.min(1, S.seen) * .9).toFixed(2); if (E.dq !== q) E.dread.style.opacity = E.dq = q; };
  /* the light and the air of the battles come back afterwards */
  const UK = ['uThick', 'uCold', 'uWarm', 'uWet', 'uSnow', 'uWi'], copy = v => v && v.clone ? v.clone() : v, back = u => { if (!u) return; for (const k of UK) if (U[k]) U[k].value = u[k]; };
  const run = n => { if (!S || !S.go) return; raf = requestAnimationFrame(run); const d = Math.min(120, n - last); last = n; if (d <= 0) return; pace(d); let k = d / 1000; while (k > 0) { tick(Math.min(k, .034)); k -= .034; if (!S) return; } if (!S.dead_) draw(); show(); };

  /* o: { id, name, look, seed, test } */
  const start = o => {
    const p0 = PLACES[o.id], p = typeof p0 === 'function' ? p0(o) : Object.create(p0); /* a fresh one each time */ S = { o, p, t: 0, x: 0, z: 0, y: 0, fy: 0, k: 0, yaw: 0, pitch: -.03, vx: 0, vz: 0, v: 0, dist: 0, foot: 0, low: 0, shake: 0, torch: p.torch === undefined ? 1 : p.torch, torchTo: p.torch === undefined ? 1 : p.torch, torchV: 1, gust: 0, fog: p.fog || .03, fogTo: p.fog || .03, wide: .6, eyes: p.torch === 0 ? p.eyes || 1 : 1, seen: 0, guards: [], hold: 0, hint: 1, tt: -9, co: [], uses: [], men: [], fires: [], fx: [], birds: [], cloth: [], arr: new Float32Array(12 * 900), eye: [0, 1.6, 0], max: Math.min(1.9, (window.devicePixelRatio || 1) * .66), scale: 1 }; S.scale = Math.min(1.5, S.max); W0 = { n: 0, s: 0, was: 0, no: 0 };
    S.u0 = Object.fromEntries(UK.filter(k => U[k]).map(k => [k, copy(U[k].value)])); build(); size(); const R = S.R = new GLR3(E.cv), sky = p.sky || 'night', k = LOOK[sky] || LOOK.night; R.env = { t: 0, name: sky, L: p.L || k.L, sun: k.sun.slice(), shade: k.shade.slice(), g: k.g.flatMap(hex), ridge: 1, snow: 0, wet: 0 }; R.weather(); R.scene.remove(R.sun, R.sun.target, R.hemi, R.fill, R.fill.target); if (!p.sky) R.scene.remove(R.dome); R.scene.environmentIntensity = p.env === undefined ? .16 : p.env; S.L = new Level(p, R.scene);
    const lt = S.lt = { t: new T3.SpotLight(new T3.Color(1, .66, .39), 15, 0, 1.12, .42, 1.85), b: new T3.PointLight(new T3.Color(1, .64, .38), 1.5, 0, 1.7), p: [0, 1, 2].map(() => new T3.PointLight(0xffffff, 0, 0, 1.8)), h: new T3.HemisphereLight(new T3.Color(...(p.amb || [.10, .13, .20])), new T3.Color(...(p.amb2 || [.05, .04, .035])), p.ambV === undefined ? .5 : p.ambV) }; lt.t.castShadow = true; lt.t.shadow.mapSize.set(1024, 1024); lt.t.shadow.camera.near = .12; lt.t.shadow.camera.far = 24; lt.t.shadow.bias = -.0008; lt.t.shadow.normalBias = .02; R.scene.add(lt.t, lt.t.target, lt.b, ...lt.p, lt.h);
    if (p.sky && p.sun) { const s = new T3.DirectionalLight(new T3.Color(...p.sun.c), p.sun.v); s.position.set(...V3.mul(R.L3, 30)); R.scene.add(s, s.target); S.sunL = s; }
    S.hand = handMesh(S.L); R.scene.add(S.hand); S.flames = new Flames(R.scene); S.sw = [0, 0, S.yaw];
    S.G = kit(); const a = S.G.pt('@') || { x: 1.5, z: 1.5, y: 0, k: 0 }; S.x = a.x; S.z = a.z; S.y = S.fy = a.y; S.k = a.k; S.yaw = p.yaw || 0; { const d = S.L.doors.filter(d => d.k === S.k).sort((q, r) => hyp(q.x - S.x, q.z - S.z) - hyp(r.x - S.x, r.z - S.z))[0]; if (d) { const n = d.alongZ ? Math.sign(S.z - d.z) || 1 : Math.sign(S.x - d.x) || 1; d.alongZ ? S.G.five(d.x - .447, d.y + 1.42, d.z + n * .08, 0, n) : S.G.five(d.x + n * .08, d.y + 1.42, d.z - .447, n, 0); } } if (p.build) p.build(S.G); S.mesh = S.L.g.mesh(S.L.mat); S.mesh.frustumCulled = false; R.scene.add(S.mesh); if (p.run) S.G.go(function* () { yield* p.run(S.G) || []; }); return S; };
  const play = (o = {}) => new Promise(ok => {
    if (Walk.on || !PLACES[o.id] || !P) return ok(null); Walk.on = true; res = ok; try { Snd.dark(1); } catch { } let ready = 0;
    const fail = e => { console.error('walk', e); const f = res; res = null; if (E) E.root.remove(); S = E = null; Walk.on = false; try { Snd.dark(0); } catch { } f && f(null); };
    const go = async b => { if (!ready || S.go || b.dataset.x) return; b.dataset.x = 1; b.textContent = tx(T_.wait); try { A = await Ear.open(S.p.echo || [.8, .5, .5], S.p.deep); for (let i = 0; i < 10 && typeof Snd !== 'undefined' && Snd.air && !Snd.air(); i++) { Snd.wake(); await new Promise(r => setTimeout(r, 100)); } } catch (e) { A = null; console.log('walk sound', e && e.message); } if (!S) return; uncard(); E.root.classList.add('run'); S.go = 1; last = performance.now(); raf = requestAnimationFrame(run); addEventListener('keydown', keys); addEventListener('keyup', keys); addEventListener('resize', turned); document.addEventListener('visibilitychange', hidden); try { lock = await navigator.wakeLock.request('screen'); } catch { } };
    setTimeout(async () => { try { if (!P.co) { /* the surfaces are still on their way */ build(); card([['p', tx(T_.wait)]], []); await Promise.race([P.ready, new Promise(r => setTimeout(r, 40000))]); E.root.remove(); E = null; if (!P.co) throw new Error('no surfaces'); } start(o); const p = S.p; card([['h', tx(p.title)], ...(p.intro ? [['p', tx(p.intro).replace(/\{me\}/g, S.G.me)]] : [])], [[tx(T_.wait), go, 'go'], [tx(['Not now', 'Pas maintenant']), () => done({ n: S.p.left === undefined ? 2 : S.p.left, left: 1 }), 'soft']]); draw(); ready = 1; const b = E.card.querySelector('.go'); b.textContent = tx(T_.in); b.classList.add('ok'); sheets(p.deep).catch(() => { }); } catch (e) { fail(e); } }, 30);
  });
  return { play, on: false, get ready() { return P && P.ready; }, get ids() { return Object.keys(PLACES); }, test: { start, tick, draw, get S() { return S; }, get E() { return E; }, stop() { const e = E; S = E = null; if (e) e.root.remove(); }, M } };
})();
/* ---------- first group (SPOILERS). Ends: 0 he did what the place asks for, 2 he came back out, 3 4 5 other ways. What they mean for the war: src/finds.js ---------- */
/* a house on the steppe. Five bowls, still warm, and nobody */
PLACES.table = { title: ['The house with a light', 'La maison éclairée'], intro: ['{me} goes in. The others wait outside.', '{me} entre. Les autres attendent dehors.'], sky: 'night', fog: .035, echo: [.7, .5, .4], yaw: 0, amb: [.12, .15, .24], ambV: .7,
  floors: [{ y: 0, h: 2.45, wall: 'plaster', floor: 'earth', out: 'earth', mats: { h: 'slab', r: 'reed', R: 'reed' }, map: [
    '##w#########', '#s.sR#b.b..#', '#.t.r#.....#', '#s.s.D...b.#', '#h...#b....#', '#k..j#..j..#', '##+#########', ',,,,,,,,,   ', ',,,,,,,,,   ', ',,,,,,,,,   ', ',,@,,,,,,   '] },
    { y: -2.3, h: 2.1, wall: 'rock', floor: 'earth', top: 'plank', map: ['            ', '  ####      ', '###..#      ', '#.F..#      ', '#....#      ', '#jj.k#      ', '######      '] }],
  build(G) {
    const q = G.pt('t'), h = G.table(q, 1.5, .95, .7); for (const [x, z] of [[-.5, -.28], [.05, -.3], [.52, -.2], [-.45, .28], [.4, .3]]) { G.bowl(q.x + x, h, q.z + z, 1.1); } G.pot(q.x + .02, h, q.z + .02, 1.9); this.lampe = G.oil(q.x - .15, h, q.z + .1, .7); [0, 1, 2, 3].forEach(i => { const s = G.pt('s', i); G.stool(s.x, 0, s.z, 0, i * .3, i === 3); }); for (let i = 0; i < 4; i++) G.cot(G.pt('b', i), i === 2 ? PI2 : 0, i % 2 ? 'linen' : 'cloth'); this.fire = G.hearth(G.pt('h'), .5); G.sacks(G.pt('k')); G.jar(G.pt('j')); G.jar(G.pt('j', 1), .85, 'pot'); G.jar({ x: 1.5, z: 5.5, y: -2.3, k: 1 }, .8); G.jar({ x: 2.5, z: 5.5, y: -2.3, k: 1 }, .9, 'pot');
    /* the mat, and what is under it */ this.mat = G.obj(g => g.box(0, .02, 0, 1.5, .03, 1.1, 'reed'), 4.2, 0, 1.9); this.lid = G.obj(g => { g.box(.42, .03, 0, .84, .05, .84, 'plank'); g.box(.74, .06, 0, .05, .05, .22, 'iron'); }, 4.05, .005, 1.5); G.L.g.box(1.28, -1.05, 3.6, .05, .72, 1.5, 'clay'); for (let q = 0; q < 6; q++) for (let k = 0; k < (q < 5 ? 5 : 4); k++) G.L.g.box(1.312, -.86 - (q / 3 | 0) * .30 + (k * 7 % 3) * .008, 4.16 - (q % 3) * .46 - k * .052, .008, .17, .012, 'black'); this.sack = G.obj(o => { o.ball(0, .3, 0, .27, .31, .24, 'linen', 10); o.beam([0, .55, 0], [0, .68, 0], .05, 'linen'); }, 3.3, 0, 5.4); this.sack.visible = false; },
  *run(G) {
    const me = this, S = G.S, B = [4.4, 0, 1.6]; G.hum('wind', .07); G.hold(.4); yield 1.4; G.say(['Smoke comes from the roof. The dog’s rope is cut.', 'De la fumée sort du toit. La corde du chien est coupée.']); yield () => S.z < 6.4; G.snd('wood', [2.5, 1.4, 1.2], { g: .5 }); yield .8; G.say(['“Is anybody there?”', '« Il y a quelqu’un ? »']);
    yield G.near('t', 1.7); G.say(['Five bowls. Four are empty. The fifth is full, and still steaming.', 'Cinq bols. Quatre sont vides. Le cinquième est plein, et il fume encore.']); G.dust([2.5, .95, 2.4], 9, .5, [.8, .8, .85]); yield 5;
    /* one of his own goes past the window */
    G.snd('step', [2.5, 0, -1], { g: .5 }); G.snd('step', [3.4, 0, -1], { g: .5, d: .6 }); yield 1.5; G.snd('knock', [2.5, 1.6, .3], { g: 1.1 }); G.shake(.35); yield .8; G.say(['Tirdad, at the window: “Who is that behind you?”', 'Tirdad, à la fenêtre : « C’est qui, derrière toi ? »']); yield 5;
    G.go(function* () { yield () => S.x > 6.4; G.say(['Four beds. He puts his hand on one. Warm. Beside the last one the floor has been swept, for a fifth.', 'Quatre lits. Il pose la main sur l’un d’eux. Chaud. À côté du dernier, on a balayé le sol, pour un cinquième.']); yield 2.5; G.snd('rat', [8.5, .2, 4.5]); });
    yield G.any(G.after(22), G.both(() => S.x > 6.4, G.still(2.5)), G.near('R', 1.1)); let n = 0; G.go(function* () { while (!me.open) { G.snd('cloth', [4.4, .1, 1.5], { g: .25, lp: 900 }); G.gust(.5); if (n++ < 3) G.say(n === 1 ? ['A small sound. It comes from below.', 'Un petit bruit. Il vient d’en dessous.'] : n === 2 ? ['His flame leans over. There is air in the floor.', 'Sa flamme se penche. Il y a de l’air dans le sol.'] : ['The mat by the wall lies crooked.', 'La natte près du mur est de travers.']); yield 9; } });
    G.use([4.4, .1, 1.7], ['Pull the mat away', 'Tirer la natte'], () => { G.snd('cloth', [4.4, .1, 1.7], { g: 1 }); me.mat.position.x -= 1.5; me.mat.rotation.y = .5; G.use([4.4, .1, 1.7], ['Lift the board', 'Soulever la planche'], () => { me.open = 1; me.lift = 1; G.snd('creak', B, { g: 1 }); }, { k: 0 }); }, { k: 0 });
    yield () => me.open; yield 1; G.say(['Earth. A ladder. Down there it smells of people.', 'De la terre. Une échelle. En bas, ça sent les gens.']); yield 2; const climb = (z, k, y, yaw) => { G.hold(2.2); G.snd('rope', B); for (let i = 0; i < 3; i++) G.snd('wood', [4.4, -.4 - i * .5, 1.6], { d: .4 + i * .5 }); G.crouch(1); G.go(function* () { yield .7; S.x = 4.4; S.z = z; S.k = k; S.y = S.fy = y; S.yaw = yaw; S.pitch = 0; G.shake(.3); yield .3; G.crouch(0); me.at = k; }); };
    G.use([4.4, .1, 1.7], ['Climb down', 'Descendre'], () => climb(2.6, 1, -2.3, PI2 + .35), { k: 0 }); yield () => me.at === 1; yield 1; G.say(['A low room. Nobody. In the clay on the floor there are four hollows, side by side, as if somebody had been sitting there every night.', 'Une pièce basse. Personne. Dans la terre du sol, quatre creux côte à côte, comme si quelqu’un s’asseyait là toutes les nuits.']);
    G.use('F', ['Look at the wall', 'Regarder le mur'], () => G.say(['Strokes in the clay, always five together. In the last group one is missing.', 'Des traits dans l’argile, toujours cinq par cinq. Dans le dernier groupe, il en manque un.']), { r: 1.9, h: 1.2 }); const lad = G.use([4.4, -1.2, 1.7], ['Climb up', 'Remonter'], () => { G.snd('bang', B, { g: .7, lp: 1500 }); G.shake(.3); G.say(['The board does not move. Something is standing on it.', 'La planche ne bouge pas. Quelque chose est debout dessus.']); }, { k: 1, r: 1.7, keep: 1 }); yield 7;
    /* they come home, sit down and eat. He hears it from below */
    me.lift = 0; me.shut_ = 1; G.snd('bang', B, { g: .8 }); G.shake(.4); yield 1.2; const st = (x, z, d = 0, g = .9) => { G.snd('plank', [x, .1, z], { g, d, r: .85 }); }; for (let i = 0; i < 7; i++) { st(2.5 + rr(-.3, .3), 5.6 - i * .45); G.dust([2.5 + rr(-.6, .6), -.3, 5 - i * .4], 2, .5); yield .42; } G.say(['Somebody comes in above him. Stools are moved. Four.', 'Au-dessus de lui, on entre. On tire des tabourets. Quatre.']); for (let i = 0; i < 4; i++) { const q = G.pt('s', i); G.snd('wood', [q.x, .1, q.z], { g: .9, r: .8 }); yield .8; } yield 2.6; for (let i = 0; i < 6; i++) { G.snd('jar', [2.5 + rr(-.5, .5), .7, 2.4], { g: .28, r: 1.5 }); yield rr(.7, 1.3); } G.say(['They are eating. Nobody says a word.', 'Ils mangent. Personne ne dit un mot.']); yield 5; G.hum('heart', .35, null, 260); yield 2; G.say(['Then it stops. All of it, at once.', 'Puis tout s’arrête. D’un seul coup.']); yield 4.4; for (let i = 0; i < 4; i++) { st(lerp_(2.5, S.x, i / 3), lerp_(2.6, S.z, i / 3), 0, 1.1); yield .9; } G.dust([S.x, -.25, S.z], 8, .4); G.say(['One of them is standing right above him.', 'L’un d’eux est debout juste au-dessus de lui.']); yield 6; for (let i = 0; i < 6; i++) { st(3 - i * .1, 3 + i * .5); yield .4; } G.hum('heart', 0); yield 3.5; me.lift = 1; me.shut_ = 0; G.snd('creak', B, { g: .7 }); lad.on = 0; yield 1.4; G.say(['The board stands open again.', 'La planche est de nouveau ouverte.']);
    G.use([4.4, -1.2, 1.7], ['Climb up', 'Remonter'], () => climb(2.6, 0, 0, PI2 + .5), { k: 1, r: 1.7 }); me.sack.visible = true; yield () => me.at === 0; yield 1.2; G.say(['Nobody. The bowls have been washed and stand upside down. All five.', 'Personne. Les bols sont lavés et retournés. Les cinq.']); yield 5; const a = yield G.ask(['By the door stands a full sack. It was not there before.', 'Près de la porte, il y a un sac plein. Il n’y était pas avant.'], [['Take it', 'Le prendre'], ['Touch nothing', 'Ne toucher à rien']]);
    G.end(a ? 2 : 0, a ? ['From the hill they looked back once more. There was light in the window, and five sat at the table.', 'De la colline, ils se sont retournés une dernière fois. Il y avait de la lumière à la fenêtre, et ils étaient cinq à table.'] : ['Tirdad had not left the window. He swears that nobody went in. He only saw {me}, sitting at the table, eating.', 'Tirdad n’a pas quitté la fenêtre. Il jure que personne n’est entré. Il a seulement vu {me}, assis à table, en train de manger.']);
  }, tick(G, dt) { const t = this.lift ? 1.7 : 0; this.lid.rotation.z += Math.max(-dt * 7, Math.min(dt * 1.6, t - this.lid.rotation.z)); } };

/* a mine of white salt. Somebody knocks */
PLACES.salt = { title: ['The white tunnel', 'Le tunnel blanc'], intro: ['Something knocks in there. Three times, then a pause. {me} goes.', 'Quelque chose frappe là-dedans. Trois coups, puis une pause. {me} y va.'], fog: .045, haze: [.030, .030, .034], echo: [2.4, .55, .7], yaw: -PI2, torchV: 11, motes: [1, .9, .8], amb: [.16, .18, .24], ambV: .35,
  floors: [{ y: 0, h: 2.5, wall: 'salt', floor: 'saltf', top: 'salt', map: [
    '############################', '#@...###########.....#######', '##....####.....#..1...######', '####...##...#......#..######', '#####......#######.######..#', '#######..#########..####.S.#', '########.##########..###...#', '#######..###....####..##.###', '######..###..2...###.......#', '######.####.......####.##..#', '######..##...###...###..####', '#######.....#####..####..###', '#########.######...#####.###', '################..######.K##', '###############..#######.X##', '##############..####.....###', '#############..W.###..V.####', '#############....####...####', '###############.########.###', '############################'] }],
  build(G) { const g = G.L.g; for (const [x, z] of [[4.5, 2.5], [9.5, 4.5], [18.5, 5.5], [12.5, 11.5]]) for (const s of [-.62, .62]) g.beam([x + s * .8, 0, z - s * .4], [x + s * .7, 2.35, z - s * .4], .07, 'log'); G.heap(G.pt('2'), .8, .5, 'saltf'); this.pile = []; for (let i = 0; i < 9; i++) this.pile.push(G.obj(o => o.ball(0, 0, 0, .34, .30, .32, 'salt', 8), 24.5 + (i % 3 - 1) * .33, .25 + (i / 3 | 0) * .5, 14.4 + (i % 2) * .15)); this.wall = G.block(24.5, 14.5, .5, .4);
    const w = G.pt('W'); G.man(G.wear(['tunic', 'hood'], ['#d8d2c6', '#cfc8ba']), [w.x + .1, .15, w.z - .35], PI2 * 1.6, 'stand', { sp: 0, f: 3 }); for (const [a, b, r] of [[-.35, .5, .42], [.42, .35, .36], [-.1, -.35, .5], [.35, -.1, .3]]) g.ball(w.x + a + .1, .35 + b * .8, w.z - .45 + b * .2, r, .5, .3, 'salt', 9); g.ball(w.x + .1, .3, w.z - .1, .5, .36, .25, 'salt', 9); G.oil(1.6, .6, 2.2, .3); },
  *run(G) {
    const me = this, S = G.S, KN = [24.5, 1, 14.6], knock = (p, n = 3, g = 1.5) => { for (let i = 0; i < n; i++) G.snd('rock', p, { d: i * .55, g, i }); }; G.hum('wind', .10, [25, 1, 14], 420); yield 1.2; G.say(['Salt. The walls eat the sound of his steps.', 'Du sel. Les murs mangent le bruit de ses pas.']); G.go(function* () { yield 4; while (!me.quiet_) { knock(KN); yield 11; } });
    G.go(function* () { yield G.near('1', 1.8); G.say(['Tools, a meal, a cloak. All white. Nobody has touched them for a very long time.', 'Des outils, un repas, un manteau. Tout est blanc. Personne n’y a touché depuis très longtemps.']); }); G.go(function* () { yield G.near('W', 3.4); S.hold = S.t + 1.2; G.snd('in', null, { g: .9 }); G.shake(.5); yield 1.3; G.say(['A man stands in the wall.', 'Un homme se tient dans le mur.']); yield 3.4; G.use('W', ['Look closer', 'Regarder de près'], () => G.go(function* () { G.say(['The salt has kept him. Only one hand sticks out. It is quite smooth, like an old doorstep. Very many must have touched it.', 'Le sel l’a gardé. Une seule main dépasse. Elle est toute lisse, comme un vieux seuil. Beaucoup de gens ont dû la toucher.']); yield 7.5; G.say(['{me} wishes him peace and goes on. He does not touch it.', '{me} lui souhaite la paix et continue. Il ne la touche pas.']); }), { r: 2 }); });
    yield G.any(G.near('K', 2.6), G.near({ x: 24.5, z: 13.3, k: 0 }, 1.6)); G.say(['The knocking is behind these stones.', 'Les coups viennent de derrière ces pierres.']); yield 1.5; knock(KN); let n = 0; const ask = () => G.use([24.5, .7, 14.2], n ? ['Pull out a stone', 'Retirer une pierre'] : ['Knock back', 'Frapper aussi'], () => { if (!n) { n = 1; knock([24.5, .8, 14.1], 3, 1); G.go(function* () { yield 3; knock(KN, 4); yield 2.6; G.say(['It answers. Three times. And once more.', 'Ça répond. Trois coups. Et encore un.']); yield 1.6; ask(); }); return; } if (n === 1) { me.quiet_ = 1; G.go(function* () { yield 2; G.say(['It has stopped.', 'Ça s’est arrêté.']); }); } const L = me.pile.splice(-3); L.forEach((o, i) => G.go(function* () { yield i * .16; for (let k = 0; k < 10; k++) { o.position.z -= .09 + i * .03; o.position.x += (i - 1) * .06; o.position.y += (.2 - o.position.y) * .3; yield .03; } })); G.snd('crumb', KN, { g: 1 }); G.dust(KN, 14, 1, [.8, .78, .74]); G.shake(.4); n++; if (me.pile.length) G.go(function* () { yield .9; ask(); }); else { me.wall.on = 0; me.free = 1; } }, { r: 2.1 }); ask();
    G.L.free0 = G.L.solid; G.L.solid = (k, i, j) => i === 24 && j === 14 ? !me.free : G.L.free0(k, i, j); yield () => me.free; yield 1.4; G.say(['Nobody. A small white room. On the stones there are scratches. On the inside.', 'Personne. Une petite chambre blanche. Sur les pierres, il y a des griffures. À l’intérieur.']); yield G.near({ x: 23.4, z: 15.9, k: 0 }, 1.5); yield 1; G.say(['On the floor the prints of bare feet. They lead to the back wall. None lead away.', 'Par terre, des traces de pieds nus. Elles vont vers le mur du fond. Aucune n’en revient.']); yield 6.5; G.snd('rock', [9, 1, 4], { g: 1.1, i: 0 }); G.snd('rock', [9, 1, 4], { g: 1.1, i: 1, d: .55 }); G.snd('rock', [9, 1, 4], { g: 1.1, i: 2, d: 1.1 }); yield 2.2; G.say(['Now it knocks where he came in.', 'Maintenant, ça frappe là où il est entré.']); yield 4.6;
    me.out = 1; G.snd('fall', [24, 2, 17], { g: .8, lp: 900 }); G.shake(.9); G.dust(G.ahead(1.5, .5), 20, 1.4, [.8, .78, .74]); yield 1.2; G.say(['The roof! Out!', 'Le plafond ! Dehors !']); G.speed(2.7); let t = 0;
    G.go(function* () { while (!S.over) { yield 2.2; G.snd('crumb', G.behind(3.5, .5), { g: 1.1 }); G.dust(G.behind(2, .6), 10, 1.2, [.8, .78, .74]); G.shake(.55); t += 2.2; if (t > 52) { G.snd('fall', null, { g: 1 }); G.shake(2); G.end(4, ['They dug him out with their hands. He had been knocking, they say. Three times, then a pause. He does not remember it.', 'On l’a dégagé à mains nues. Il frappait, disent-ils. Trois coups, puis une pause. Lui ne s’en souvient pas.']); } } }); yield G.near('@', 2.2); G.snd('fall', G.behind(8), { g: 1, lp: 1500 }); G.shake(1.4); yield .5; G.end(0, ['The others had heard the knocking all the time. “We thought it was you,” they say.', 'Les autres ont entendu les coups tout le temps. « On croyait que c’était toi », disent-ils.']);
  } };

/* a tower that gives its light sign every evening. Nobody lives there */
PLACES.tower = { title: ['The tower that answers', 'La tour qui répond'], intro: ['Every evening it lights its fire. No one has ever seen who does it. {me} wants to know.', 'Chaque soir, elle allume son feu. Personne n’a jamais vu qui le fait. {me} veut savoir.'], sky: 'dusk', fog: .02, haze: [.03, .025, .03], echo: [1.2, .5, .5], yaw: 0, amb: [.30, .26, .30], ambV: .8, env: .3, sun: { c: [1, .55, .3], v: 1.2 },
  floors: [{ y: 0, h: 3, wall: 'stone', floor: 'slab', out: 'sand', parapet: 3.25, map: ['#######   ', '#.....#   ', '#.c.j.#   ', '#.....#   ', '#..h..#   ', '#.....#   ', '###D###   ', ',,,,,,,   ', ',,,,,,,   ', ',,,,,,,   ', ',,,,,,,   ', ',,,@,,,   '] },
    { y: 3, h: 3, wall: 'stone', floor: 'plank', map: ['#######', 'w.ooo.#', '#.J...#', '#..C..#', '#.....w', '#.....#', '###w###'] }, { y: 6, h: 3, wall: 'stone', floor: 'plank', top: 'none', out: 'plank', sky: '.LMo@', parapet: 1, map: ['       ', ' ,,,,, ', ' ,,,,, ', ' ,,L,, ', ' ,,,,, ', ' ,ooo, ', '       '] }],
  stairs: [{ x0: 2.05, z0: 1.5, x1: 4.9, z1: 1.5, y0: 0, y1: 3, w: .95, k0: 0, k1: 1, open: 1 }, { x0: 1.75, z0: 5.5, x1: 4.75, z1: 5.5, y0: 3, y1: 6, w: .9, k0: 1, k1: 2, open: 1 }],
  build(G) { const g = G.L.g; G.hearth(G.pt('h'), 0); G.chest(G.pt('c')); G.jar(G.pt('j'), 1); const J = G.pt('J'), C = G.pt('C'); /* the water clock: a big jar drips into a small one; when that is full it tips, pulls a rope, and the shutter on the roof falls open */ G.jar(J, 1.2, 'clay'); g.beam([J.x + .3, 3.45, J.z], [C.x, 3.62, C.z - .2], .03, 'bronze'); for (const s of [-.45, .45]) g.beam([C.x + s, 3, C.z], [C.x + s, 4.1, C.z], .05, 'log'); g.beam([C.x - .5, 4.05, C.z], [C.x + .5, 4.05, C.z], .04, 'log'); G.block(C.x, C.z, .4, .3, 1); G.block(3.9, 5.5, 1.0, .45, 1); this.cup = G.obj(o => { o.turn(0, -.42, 0, [[0, .01], [.10, 0], [.17, .16], [.18, .34], [.165, .34], [.15, .18]], 'bronze', 14); o.beam([-.02, -.08, -.2], [-.02, -.08, .2], .012, 'iron'); }, C.x, 3.98, C.z); g.beam([C.x + .3, 4.05, C.z], [C.x + .35, 6.0, C.z], .012, 'linen');
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (i === 0 || j === 0 || i === 6 || j === 6) { const x = i + .5, z = j + .5; g.box(x < 1 ? .85 : x > 6 ? 6.15 : x, 6.45, z < 1 ? .85 : z > 6 ? 6.15 : z, i === 0 || i === 6 ? .3 : 1.02, i % 2 === j % 2 ? 1.1 : .7, j === 0 || j === 6 ? .3 : 1.02, 'stone'); } for (const [x, z, a, b] of [[.85, 3.5, .15, 3.5], [6.15, 3.5, .15, 3.5], [3.5, .85, 3.5, .15], [3.5, 6.15, 3.5, .15]]) G.block(x, z, a, b, 2);
    const L = G.pt('L'); g.box(L.x, 6.35, L.z, .9, .7, .9, 'stone'); G.block(L.x, L.z, .45, .45, 2); for (const [a, b] of [[-.4, -.4], [.4, -.4], [-.4, .4], [.4, .4]]) g.box(L.x + a, 7.05, L.z + b, .08, .75, .08, 'iron'); g.box(L.x, 7.45, L.z, 1, .07, 1, 'iron'); this.shut = G.obj(o => o.box(0, -.34, 0, .8, .68, .04, 'bronze'), L.x, 7.41, L.z + .42); this.fire = G.lamp([L.x, 6.85, L.z], { v: .5, s: .28 }); },
  *run(G) {
    const me = this, L = [2.5, 7, 3.5]; G.hum('wind', .13, null, 900); yield 1.6; G.say(['No smoke, no voices. The door is not even barred.', 'Pas de fumée, pas de voix. La porte n’est même pas barrée.']); G.go(function* () { while (!G.S.over) { G.snd('drip', [2.5, 3.6, 2.5], { g: .7, wet: .6 }); yield 1.25; } }); yield () => G.S.z < 5.5; G.hum('wind', .06, null, 500); G.say(['Dust on the hearth. Dust on the stairs. Only one row of footprints, going up.', 'De la poussière sur le foyer. Sur les marches aussi. Une seule trace de pas, qui monte.']); yield G.any(G.after(9), () => G.S.k > 0); G.door(0).slam(1.3); G.S.p.quiet = 0; yield .4; G.say(['The wind has closed the door.', 'Le vent a refermé la porte.']);
    yield () => G.S.k > 0; yield 1; G.say(['Something drips. Always at the same pace.', 'Quelque chose goutte. Toujours au même rythme.']); G.use('J', ['Look at the jar', 'Regarder la jarre'], () => G.go(function* () { me.look = 1; G.say(['A big jar, a thin pipe, a cup that hangs from a bar. The cup is nearly full.', 'Une grande jarre, un tuyau fin, une coupe pendue à une barre. La coupe est presque pleine.']); yield 5.5; me.tip = 1; G.snd('chain', [3.5, 4, 3.5], { g: 1 }); G.snd('plunge', [3.5, 3.5, 3.5], { g: .4, r: 1.6 }); G.shake(.4); yield .8; G.snd('gate', [3.5, 7, 3.5], { g: .7, r: 1.3 }); me.lit = 1; me.fire.v = 2.4; yield 1.4; G.say(['The cup tips over and pulls a rope. High above something falls open.', 'La coupe bascule et tire une corde. Tout en haut, quelque chose s’ouvre.']); }), { h: .8, r: 1.9 });
    G.go(function* () { yield () => me.look; yield 11; G.say(['Nobody lights this fire. Water does.', 'Personne n’allume ce feu. C’est l’eau.']); }); yield () => G.S.k > 1; if (!me.lit) { me.tip = me.lit = 1; me.fire.v = 2.4; G.snd('gate', L, { g: .7, r: 1.3 }); } G.snd('wings', G.ahead(1.6, .5), { g: 1.4 }); G.fly(1, G.ahead(1.8, .1), G.behind(5, 3), { s: .34, T: 1.1, c: [.35, .30, .24] }); G.shake(.9); G.S.shake = 1; yield 1; G.snd('owl', G.behind(7, 3), { g: .8 }); G.say(['An owl. Only an owl.', 'Une chouette. Rien qu’une chouette.']);
    const man = G.man(G.wear(['quilt', 'hood', 'cloak'], ['#4c4a44', '#3c3a35']), [5.35, 6, 2.9], PI2, 'low', { k: 2, sp: 0 }); yield 3; yield G.any(G.after(6), G.near(man, 2.2)); G.say(['Behind the fire somebody sits, wrapped in his cloak. He looks to the east.', 'Derrière le feu, quelqu’un est assis, enveloppé dans son manteau. Il regarde vers l’est.']); G.use([man.x, 6.8, man.z], ['Speak to him', 'Lui parler'], () => { me.say = 1; }, { k: 2, r: 2.1 }); yield () => me.say; G.say(['No answer. The hand on the cloak is cold, and has been for a long winter.', 'Pas de réponse. La main sur le manteau est froide, et depuis tout un hiver.']); yield 6; G.say(['But the cloak has been brushed. And in front of him stands a bowl, still warm.', 'Pourtant, le manteau a été brossé. Et devant lui, il y a un bol encore chaud.']); yield 6.5; G.say(['A board lies in his lap: “They only come when the tower is dark.”', 'Une planche est posée sur ses genoux : « Ils ne viennent que si la tour est éteinte. »']); yield 5.5; me.far = G.lamp([58, 6.5, -6], { v: 1.4, s: 1.5 }); G.snd('gust', G.ahead(3, 1), { g: .6 }); G.face([58, 7.2, -6], 2.2, 5); yield 2.6; G.say(['Far out in the desert, where there is no tower, something answers.', 'Loin dans le désert, là où il n’y a pas de tour, quelque chose répond.']); yield 7;
    const a = yield G.ask(['The jar will be empty in a few days.', 'Dans quelques jours, la jarre sera vide.'], [['Bury him, and fill the jar', 'L’enterrer, et remplir la jarre'], ['Bury him, and leave two men here', 'L’enterrer, et laisser deux hommes ici'], ['Put out the fire', 'Éteindre le feu']]); if (a === 2) { G.snd('puff', L, { g: 1 }); me.fire.v = 0; G.torch(.4); yield 1.5; }
    G.end([0, 3, 4][a], [['They buried him where the first sun falls. That evening the fire was lit an hour before the cup was full.', 'Ils l’ont enterré là où tombe le premier soleil. Ce soir-là, le feu s’est allumé une heure avant que la coupe soit pleine.'], ['They buried him where the first sun falls. The two who stayed send word every evening: all quiet. Since the third evening it has been another hand.', 'Ils l’ont enterré là où tombe le premier soleil. Les deux qui sont restés écrivent chaque soir : tout est calme. Depuis le troisième soir, ce n’est plus la même écriture.'], ['The tower stayed dark. The other light went on burning, and every night it was a little nearer.', 'La tour est restée noire. L’autre lumière a continué de brûler, et chaque nuit, elle était un peu plus près.']][a]);
  }, tick(G, dt) { if (this.tip) this.cup.rotation.x = Math.min(2.2, this.cup.rotation.x + dt * 5); if (this.lit) this.shut.rotation.x = Math.max(-1.9, this.shut.rotation.x - dt * 4); } };

/* a store of grain under the ground. Two went in, nobody answers */
PLACES.grain = { title: ['The silent store', 'Le grenier muet'], intro: ['Two men went down there this morning. {me} is the third.', 'Deux hommes y sont descendus ce matin. {me} est le troisième.'], fog: .05, haze: [.018, .014, .009], echo: [1.1, .4, .5], yaw: PI2 * 2, torchV: 12, motes: [1, .75, .35],
  floors: [{ y: 0, h: 2.6, wall: 'brick', floor: 'plank', top: 'beam', map: ['#############', '#....#......#', '#.@..D..V...#', '#....#......#', '###w##.oooo.#', '#....#.oooo.#', '#.U..+.oooo.w', '#....#.oooo.#', '##w###.oooo.#', '    #...W...#', '    #########'] }, { y: -3.2, h: 3, wall: 'brick', floor: 'grain', top: 'none', map: ['             ', '             ', '             ', '      ######', '      #....#', '      #.A..#', '      #....#', '      #..B.#', '      #....#', '      ######', '             '] }],
  stairs: [{ x0: 10.45, z0: 8.7, x1: 10.45, z1: 4.0, y0: -3.2, y1: 0, w: .9, k0: 1, k1: 0, open: 1 }],
  build(G) { const g = G.L.g; G.L.floors[1].map; for (let i = 0; i < 6; i++) g.ball(6.6 + i * .7, -3.15, 4.7 + (i * 1.7 % 3.6), 1.1, .5, .9, 'grain', 10); for (const c of 'VUW') { const q = G.pt(c); } this.sh = {}; for (const [c, x, z, r] of [['V', 8.5, .12, 0], ['U', .12, 6.5, PI2], ['W', 8.5, 9.9, 0]]) { this.sh[c] = G.obj(o => { o.box(.35, 0, 0, .70, .72, .05, 'plank'); o.box(.62, 0, .04, .05, .2, .05, 'iron'); }, x - (r ? 0 : .35), 1.55, z + (r ? .35 : 0), r); } G.sacks({ x: 1.6, y: 0, z: 1.6, k: 0 }, 4); G.sacks({ x: 1.5, y: 0, z: 7.4, k: 0 }, 3); G.jar({ x: 4.4, y: 0, z: 1.5, k: 0 }); g.box(6.5, .5, 6.5, .06, 1, 5, 'log'); g.box(9, .5, 3.95, 4.2, 1, .06, 'log'); G.block(6.98, 6.5, .06, 2.4, 0); },
  *run(G) {
    const me = this, S = G.S; me.air = 0; me.bad = 0; G.L.floors[1].floor = 'grain'; G.hum('wind', .03, null, 300); yield 1; G.say(['Warm. The air smells sour, like dough that has stood too long.', 'Il fait chaud. L’air sent aigre, comme une pâte qui a trop attendu.']); const a = G.man(['levy', 'you'], 'A', .8, 'die', { f: 57, sp: 0, block: 0 }), b = G.man(['archer', 'you'], 'B', 2.4, 'die2', { f: 20, sp: 0, block: 0 }); a.W = G.wear(['tunic', 'hood'], ['#6f6147', '#8f8062']); b.W = G.wear(['tunic', 'wrap'], ['#5a4a38', '#8f8062']); a.y = b.y = -3.05;
    yield () => S.x > 6.2; G.say(['A pit full of grain. Two men lie on it, as if they slept.', 'Une fosse pleine de grain. Deux hommes sont couchés dessus, comme s’ils dormaient.']); yield 4.6; G.snd('pers', [3, 0, 4], { i: 0, g: .3, lp: 500 }); G.say(['“Hey! Wake up!” Nothing.', '« Hé ! Debout ! » Rien.']);
    for (const [c, n, w] of [['V', 0, 1], ['U', 1, 2], ['W', 2, 1]]) G.use(c, ['Open the shutter', 'Ouvrir le volet'], () => { me.air++; me['o' + c] = 1; G.snd('creak', c, { g: 1 }); G.snd('gust', c, { g: .7 }); G.gust(1); G.hum('wind', .05 * me.air + .03, null, 900); if (me.air === 3) G.go(function* () { yield 1.5; G.say(['Now the store breathes out. The flame stands up straight.', 'Maintenant, le grenier souffle. La flamme se redresse.']); }); else G.say(me.air === 1 ? ['Cold air pours in.', 'L’air froid entre d’un coup.'] : ['One more.', 'Encore un.']); }, { r: 2, h: 1.5 });
    G.go(function* () { let said = 0; while (!S.over) { const deep = Math.max(0, -S.y) / 3.2, bad = me.air > 2 ? 0 : deep; G.torch(Math.max(.03, 1 - bad * 1.02), .6); me.bad = Math.max(0, Math.min(1.2, me.bad + (bad > .35 ? .1 / (me.air ? 11 : 7) * (bad + .2) : -.05))); if (bad > .25 && !said) { said = 1; G.say(['His flame shrinks. The deeper he goes, the smaller it gets.', 'Sa flamme rétrécit. Plus il descend, plus elle est petite.']); } if (me.bad > .3) { G.hum('heart', Math.min(1, me.bad * 1.2), S.eye, 300); if (said === 1) { said = 2; G.say(['There is no air down there. Up!', 'Il n’y a pas d’air là-dessous. Remonte !'], 3); } } else G.hum('heart', 0); if (me.bad >= 1) { G.snd('out', null, { g: 1 }); G.crouch(1.5); G.shake(1); yield .8; G.end(5, ['They pulled him up on a rope. He breathes. The two others have stayed down there.', 'On l’a remonté avec une corde. Il respire. Les deux autres sont restés en bas.']); return; } yield .1; } });
    yield G.near(b, 1.5); if (me.air > 2) { G.snd('low', b.P, { g: .4 }); G.use([b.x, -2.6, b.z], ['Lift him up', 'Le relever'], () => { me.up = 1; }, { k: 1, r: 2 }); yield () => me.up; b.play('stand', 0, .6); a.play('stand', 0, .6); G.snd('cough', b.P, { g: 1 }); G.snd('cough', a.P, { g: .9, d: .9 }); yield 2.4; G.say(['They breathe. “Why did you wake us?” says one. “He had not finished counting.”', 'Ils respirent. « Pourquoi tu nous as réveillés ? dit l’un. Il n’avait pas fini de compter. »']); yield 5.5; G.end(0, ['Grain that lies warm eats the air. That explains the sleep. It does not explain why both of them had the same dream.', 'Le grain qui chauffe mange l’air. Cela explique le sommeil. Cela n’explique pas pourquoi les deux ont fait le même rêve.']); }
  }, tick(G, dt) { for (const c of 'VUW') if (this['o' + c]) { const o = this.sh[c]; o.rotation.y += ((c === 'U' ? PI2 : 0) + (c === 'W' ? 1.9 : -1.9) - o.rotation.y) * Math.min(1, dt * 4); } } };

/* ---------- second half of the first group (SPOILERS) ---------- */
/* a small castle of the other side, at night, without a light. Guards go their rounds */
PLACES.castle = { title: ['The castle that does not sleep', 'Le château qui ne dort pas'], intro: ['{me} crawls in through the drain. No torch. Whoever stands up is seen from far away; whoever stoops is not.', '{me} entre en rampant par l’égout. Sans torche. Debout, on se voit de loin ; baissé, presque pas.'], sky: 'night', torch: 0, stick: 0, sneak: 1, fog: .012, haze: [.012, .017, .030], echo: [1.3, .5, .5], yaw: 0, amb: [.30, .40, .66], amb2: [.10, .12, .18], ambV: 1.4, env: .12, exp: 1.25, eyes: 1, sun: { c: [.42, .54, .84], v: .55 }, motes: 0,
  floors: [{ y: 0, h: 3, wall: 'stone', floor: 'slab', out: 'sand', sky: 'P', parapet: 1.6, day: [.30, .40, .62], mats: { b: 'plank', k: 'plank', '-': 'plank' }, map: [
    '########################', '#.....#--------k#..#...#', '#.B...#-b-b-b---#.K#.C.#', '#.....#---------#..#...#', '##D######D#######d###D##', '#,,,,,,,,,,,,,,,,,,,,,,#', '#,,,,,,,,,,,,,,,,,,,,,,#', '#,,P,,,P,,,P,,,P,,,P,,,#', '#,,,,,,,,,,,,,,,,,,,,,,#', '#,,,,,,,,,,,,,,,,,,,,,,#', '#,,,,,,,,,,,,,,,,,,,,,,#', '#,,,,,,,,,,,,,,,,,,,,,,#', '#,,P,,,P,,,P,,,P,,,P,,,#', '#,,,,,,,,,,,,,,,,,,,,,,#', '#,,,,,,,,,,,,,,,,,,,,,,#', '##D########GG#####+#####', '#....#####,,,,####....##', '#.@..#    ,,,,   #..L.##', '######    ,,,,   #######'] }],
  build(G) {
    const g = G.L.g, E_ = ['#5b1d1a', '#8b7a55']; for (const q of G.all('P')) { q.y = 0; G.pillar(q, 3.1, .30, 'stone'); } for (const z of [7.5, 12.5]) for (let i = 0; i < 4; i++) g.beam([3.5 + i * 4, 3.0, z], [7.5 + i * 4, 3.0, z], .11, 'log'); g.turn(13, 0, 9.5, [[1.05, 0], [1.05, .72], [.80, .72], [.80, -.6]], 'stone', 18); G.block(13, 9.5, .95, .95).tall = 1; for (const s of [-.95, .95]) g.beam([13 + s, 0, 9.5], [13 + s, 2.1, 9.5], .06, 'log'); g.beam([11.95, 2.1, 9.5], [14.05, 2.1, 9.5], .07, 'log'); g.beam([13, 2.1, 9.5], [13, -.5, 9.5], .02, 'linen');
    g.box(12, 2.95, 15.5, 2.1, .75, 1.02, 'stone'); const leaf = s => G.obj(o => { o.box(s * .49, 1.28, 0, .97, 2.52, .09, 'plank'); for (const y of [.4, 1.3, 2.2]) o.box(s * .49, y, -.055, .95, .12, .03, 'iron'); }, s > 0 ? 11 : 13, 0, 15.25); this.gate = [leaf(1), leaf(-1)]; this.bar = G.obj(o => o.box(0, 0, 0, 2.1, .16, .14, 'log'), 12, 1.35, 15.08); this.gw = G.block(12, 15.3, 1, .15);
    for (let i = 0; i < 3; i++) { const q = { ...G.pt('b', i), z: 2.03 }; G.cot(q, 0, 'linen'); G.man(['spear', 'enemy'], [q.x, .44, q.z + .80], 0, 'die', { f: 57, sp: 0, block: 0 }).W = G.wear(['tunic', 'hood'], ['#6d6250', '#54483a']); } const B = G.pt('B'), h = G.table(B, 1.4, .8); G.oil(B.x + .3, h, B.z, .5); G.scroll(B.x - .2, h, B.z, 1); G.jar({ x: 1.5, z: 1.5, y: 0, k: 0 }); G.jar({ x: 5.4, z: 1.5, y: 0, k: 0 }, .8, 'pot'); G.sacks({ x: 21.5, z: 1.6, y: 0, k: 0 }, 4); G.sacks({ x: 20.6, z: 2.7, y: 0, k: 0 }, 3); G.cot({ x: 18.4, z: 1.6, y: 0, k: 0 }, PI2, 'reed');
    const L = G.pt('L'); g.turn(L.x, .0, L.z + .1, [[.12, 0], [.12, 1.2]], 'log', 10); this.wheel = G.obj(o => { o.beam([-.55, 0, 0], [.55, 0, 0], .035, 'log'); o.beam([0, 0, -.55], [0, 0, .55], .035, 'log'); o.turn(0, -.25, 0, [[.17, 0], [.17, .3]], 'log', 10); }, L.x, 1.05, L.z + .1); G.block(L.x, L.z + .1, .3, .3); g.beam([L.x, .9, L.z], [18.6, 2.7, 16.1], .025, 'iron'); this.key = G.obj(o => { o.beam([0, 0, 0], [0, -.16, 0], .012, 'bronze'); o.box(0, -.17, .0, .06, .03, .015, 'bronze'); }, 15.5, 1.5, 1.05); g.box(15.5, 1.52, 1.03, .3, .06, .05, 'log'); },
  seen(G, who) { const me = this; if (me.got) return; me.got = 1; G.snd('pers', who.m.P, { i: 5, g: 1.2 }); G.shake(.6); G.S.hold = 1e9; who.m.walk({ x: G.S.x, z: G.S.z }, 3.2); for (const g of G.S.guards) if (g !== who) { g.calm = 0; g.m.walk({ x: G.S.x, z: G.S.z }, 3); } G.face(who.m.P, 4, 3); G.go(function* () { yield 1.7; G.snd('bang', null, { g: 1 }); G.end(5, ['They did not shout. They closed the circle, quite calmly, as if they had known the hour.', 'Ils n’ont pas crié. Ils ont refermé le cercle, calmement, comme s’ils connaissaient l’heure.']); }); },
  step(G) { const S = G.S, r = S.z < 4 && S.x > 7 && S.x < 16; if (!r) return; if (S.low < .5) { this.noise = (this.noise || 0) + 1; if (this.noise === 4) { G.hum('snore', 0); G.say(['The snoring stops.', 'Le ronflement s’arrête.']); G.go(function* () { yield 5; G.hum('snore', .28, [9, .6, 2.4]); }); } if (this.noise > 8 && !this.got) this.seen(G, { m: G.S.men[1] }); } else this.noise = Math.max(0, (this.noise || 0) - .5); },
  *run(G) {
    const me = this, S = G.S, C = ['#5b1d1a', '#2d2a26'], W = G.wear(['mail', 'cone', 'round', 'spear'], ['#6d6a62', '#7a2a20'], 1, 'sp_'), men = [[3, 6], [15.5, 8.2], [20, 13.6]].map(([x, z]) => G.man(W, [x, 0, z], 0, 'sp_stand', { block: 0 })); men.forEach(m => m.snd = 'sand'); G.guard(men[0], [[2.2, 6], [21.6, 6]], { see: 6.5, wait: 2.6 }); G.guard(men[1], [[15.4, 8], [15.4, 11.3], [10.4, 11.3], [10.4, 8]], { see: 6, wait: 1.2 }); G.guard(men[2], [[20.8, 13.4], [15.6, 13.4]], { see: 6, wait: 2.4, lamp: .7 }); S.lowTo = 1;
    G.hum('snore', .28, [9, .6, 2.4]); yield 1.2; G.snd('owl', [20, 6, 2], { g: .5 }); G.say(['The others lie outside in the sand and wait for the gate.', 'Les autres attendent la porte, couchés dehors dans le sable.']); yield () => S.z < 14.6; G.say(['Three lamps go round. The house by the gate holds the chain.', 'Trois lampes tournent. La chaîne est dans la maison près de la porte.']);
    G.go(function* () { yield () => S.z < 3.8 && S.x > 7 && S.x < 16; yield 2.2; G.say(['Three beds. He hears four of them breathe.', 'Trois lits. Il en entend quatre respirer.']); }); const D17 = S.L.doors.find(d => d.i === 17); D17.lock = 1; D17.onlock = () => { if (!me.lk) { me.lk = 1; G.snd('cough', 'K', { g: .7, lp: 1400 }); G.go(function* () { yield 1.4; G.say(['Behind the low door somebody whispers: “The key hangs where they sleep. Do not count them.”', 'Derrière la porte basse, quelqu’un murmure : « La clé est accrochée là où ils dorment. Ne les compte pas. »']); }); } }; G.use([15.5, 1.4, 1.2], ['Take the key', 'Prendre la clé'], () => { me.k = 1; me.key.visible = false; G.snd('coin', [15.5, 1.4, 1.2], { g: .35, r: 1.4 }); D17.lock = 0; }, { k: 0 });
    const cap = G.man(G.wear(['tunic', 'wrap'], ['#6b5a40', '#8a7a5c']), 'K', 0, 'low'); G.use('K', ['Take him along', 'L’emmener'], () => { me.friend = 1; cap.block.on = 0; cap.block = null; cap.play('stand'); G.say(['“You are the second one this week who comes to fetch me,” he whispers.', '« Tu es le deuxième, cette semaine, qui vient me chercher », murmure-t-il.']); G.go(function* () { while (!S.over) { yield .45; if (G.dist(cap) > 1.7 && !cap.path) cap.walk({ x: S.x + Math.sin(S.yaw) * .9, z: S.z + Math.cos(S.yaw) * .9 }, S.low > .5 ? 1.25 : 1.75); } }); cap.quiet = 1; }, { r: 1.8 });
    G.use('L', ['Turn the wheel', 'Tourner la roue'], () => { me.turn = 1; me.run_ = 1; }); yield () => me.run_; G.snd('chain', 'L', { g: 1.2 }); G.shake(.4); yield 1.1; G.snd('chain', [16, 2, 12], { g: 1 }); yield .9; G.snd('plunge', [13, -2, 9.5], { g: 1.5 }); G.shake(.5); G.say(['The weight tears off and falls into the well. Now everybody is awake.', 'Le contrepoids se détache et tombe dans le puits. Maintenant, tout le monde est réveillé.']); G.hum('snore', 0); G.snd('pers', [13, 1, 6], { i: 1, g: 1, d: .8 });
    S.guards.forEach((g, i) => { g.calm = 0; g.see = 4.5; g.m.to = undefined; G.go(function* () { yield .5 + i * .3; g.m.walk({ x: [11.9, 13, 14.1][i], z: [11.1, 11.25, 11.0][i] }, 2.8, m => { m.to = PI; }); }); }); yield 3.2; G.say(['They lean over the well. The gate is behind their backs.', 'Ils se penchent sur le puits. La porte est dans leur dos.']); G.go(function* () { yield 26; if (!me.open) { G.snd('pers', [13, 1, 10], { i: 1 }); S.guards.forEach(g => { g.see = 6.5; g.calm = 1; g.m.to = undefined; g.go(); }); } });
    G.use([12, 1.3, 14.9], ['Lift the bar', 'Lever la barre'], () => { me.open = 1; }, { k: 0, r: 1.9 }); yield () => me.open; me.bar.visible = false; G.snd('wood', [12, 1.3, 15], { g: 1.1 }); G.snd('creak', [12, 1.3, 15], { g: 1.2, d: .4, r: .8 }); me.sw = 1; me.gw.on = 0; S.guards.forEach(g => { g.on = 0; }); G.hold(9); G.face([12, 1.5, 18], 3, 4); yield 1.3; for (let i = 0; i < 5; i++) { const m = G.man(['sword', S.o.look || 'you'], [10.7 + i % 3 * 1.2, 0, 20.5 + i * .7], PI, 'jog', { block: 0 }); if (i < 2) m.lamp = G.lamp([m.x, 1, m.z], { v: 1.3, s: .1 }); m.walk([{ x: 11.4 + i % 2 * 1.1, z: 15.4 }, { x: 10 + i * 1.6, z: 11.5 }], 3.4); m.snd = 'sand'; } G.snd('out', null, { g: .6 }); yield 1.4; G.S.men.slice(3, 6).forEach(m => m.play && m.play('low')); S.guards.forEach(g => { g.m.play('low'); g.m.to = 0; G.snd('knock', g.m.P, { g: .7, d: R_() * .6 }); }); yield 2.2;
    G.end(me.friend ? 3 : 0, me.friend ? ['He is home again. He sleeps with his back to the wall. When you ask him who came for him before {me}, he counts on his fingers and stops at five.', 'Il est rentré. Il dort le dos au mur. Quand on lui demande qui était venu avant {me}, il compte sur ses doigts et s’arrête à cinq.'] : ['The three at the well did not resist. They did not even turn round. They went on looking into the water.', 'Les trois du puits n’ont pas résisté. Ils ne se sont même pas retournés. Ils ont continué à regarder dans l’eau.']);
  }, tick(G, dt) { if (this.sw) { const k = Math.min(1, dt * 1.6); this.gate[0].rotation.y += (-1.75 - this.gate[0].rotation.y) * k; this.gate[1].rotation.y += (1.75 - this.gate[1].rotation.y) * k; } if (this.turn && this.tt === undefined) this.tt = 1.8; if (this.tt > 0) { this.tt -= dt; this.wheel.rotation.y += dt * 5; } } };

/* a house of rooms that are all the same. Whoever can count finds the middle */
PLACES.count = o => { const N = 21, H = 23, g = [...Array(H)].map(() => Array(N).fill('#')), dig = (x0, z0, x1, z1, c = '.') => { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) g[z][x] = c; }; dig(8, 8, 14, 14); dig(11, 4, 11, 7); dig(12, 4, 13, 4); dig(4, 11, 7, 11); dig(4, 9, 4, 10); dig(15, 11, 18, 11); dig(18, 12, 18, 13); dig(11, 15, 11, 20); dig(12, 20, 14, 20); g[20][13] = '@'; const rnd = K.rng ? K.rng((o.seed || 1) * 77 + 5) : Math.random;
  const DOORS = [{ x: 11.5, z: 7.5, yaw: 0, bx: 11.5, bz: 4.5 }, { x: 7.5, z: 11.5, yaw: PI2, bx: 4.5, bz: 11.5 }, { x: 15.5, z: 11.5, yaw: -PI2, bx: 18.5, bz: 11.5 }], HOME = { x: 11.5, z: 20.5, yaw: PI2 };
  return { title: ['The house of many rooms', 'La maison aux mille chambres'], intro: ['The door fell shut behind {me}. There is only one way: in.', 'La porte est retombée derrière {me}. Il n’y a qu’un chemin : plus loin.'], fog: .05, haze: [.013, .012, .011], echo: [1.6, .5, .6], yaw: PI2, amb: [.10, .11, .14], ambV: .35, left: 2,
    floors: [{ y: 0, h: 2.7, wall: 'stone', floor: 'slab', top: 'dark', map: g.map(r => r.join('')) }],
    build(G) { const L = G.L.g, me = this; L.turn(11.5, 0, 11.5, [[.55, 0], [.55, .08], [.30, .16], [.26, .72], [.78, .80], [.80, .90], [0, .90]], 'stone', 20); G.block(11.5, 11.5, .7, .7); me.mid = [...Array(7)].map((_, i) => { const a = i ? (i - 1) / 6 * TAU + .3 : 0, r = i ? .5 : 0; const l = G.oil(11.5 + Math.cos(a) * r, .90, 11.5 + Math.sin(a) * r, .5); l.s = .085; return l; });
      me.side = DOORS.map((d, k) => { const c = Math.cos(d.yaw), s = Math.sin(d.yaw), at = (a, b) => [d.x + s * a + c * b, d.z + c * a - s * b], [x, z] = at(.72, 1.35); L.box(x, 1.18, z, k ? .3 : 1.5, .07, k ? 1.5 : .3, 'stone'); return [...Array(7)].map((_, i) => { const [a, b] = at(.72, .75 + i * .2); const l = G.oil(a, 1.215, b, .5); l.s = .085; return l; }); });
      const slab = (x, z, yaw) => { const q = { o: G.obj(m => { m.box(0, 1.35, 0, 1.02, 2.72, .24, 'dark'); m.box(0, 1.35, .125, .5, .06, .02, 'stone'); m.box(0, 1.35, -.125, .5, .06, .02, 'stone'); }, x, 0, z, yaw), b: G.block(x, z, yaw ? .16 : .5, yaw ? .5 : .16), y: 0, to: 0, v: 0 }; q.o.position.y = 0; return q; }; me.slab = DOORS.map(d => slab(d.x, d.z, d.yaw)); me.south = slab(11.5, 15.5, 0); slab(14.6, 20.5, PI2); me.all = [...me.slab, me.south]; me.all.forEach(q => { q.y = q.to = 2.75; q.b.on = 0; }); },
    dress(n) { this.n = n; this.mid.forEach((l, i) => l.on = i < n ? 1 : 0); const right = R_() * 3 | 0, pool = [n, n + 2, n - 1, n + 3, 1].filter((v, i, a) => v > 0 && v < 8 && v !== n + 1 && a.indexOf(v) === i).sort(() => R_() - .5); this.c = [0, 1, 2].map(i => i === right ? n + 1 : pool.pop()); this.side.forEach((L, k) => L.forEach((l, i) => l.on = i < this.c[k] ? 1 : 0)); },
    fall(q, G) { if (q.to) { q.to = 0; q.v = 0; q.b.on = 1; } }, lift(q) { q.to = q.y = 2.75; q.b.on = 0; },
    *run(G) { const me = this, S = G.S, tell = [['The same room.', 'La même chambre.'], ['He scratches a cross into the doorpost. In the next room there is no cross. So it is another room, only just the same.', 'Il grave une croix dans le montant. Dans la chambre suivante, pas de croix. C’est donc une autre chambre, exactement pareille.'], ['Each time he goes wrong, one single lamp burns again.', 'Chaque fois qu’il se trompe, une seule lampe brûle à nouveau.'], ['The lamps on the table, the lamps beside the doors. Somebody has counted them.', 'Les lampes sur la table, les lampes près des portes. Quelqu’un les a comptées.'], ['One more. Always one more.', 'Une de plus. Toujours une de plus.']]; let bad = 0; me.dress(1); G.hum('wind', .03, null, 260); yield 1.5; G.say(['Behind him stone lies on stone.', 'Derrière lui, pierre contre pierre.']);
      while (1) { yield () => S.z < 14.3 && S.z > 8; me.fall(me.south, G); G.snd('grain', [11.5, 2.5, 15.5], { g: .5 }); yield .5; if (me.n === 6) break; if (me.first === undefined) { me.first = 1; yield 1; G.say(['Three ways out. A table with a lamp.', 'Trois sorties. Une table avec une lampe.']); }
        let k = -1; yield () => { k = DOORS.findIndex((d, i) => { const a = (S.x - d.x) * -Math.sin(d.yaw) + (S.z - d.z) * -Math.cos(d.yaw); return a > .75; }); return k >= 0 && (S.z < 7 || S.x < 7 || S.x > 16); }; me.fall(me.slab[k], G); const d = DOORS[k]; yield () => { const a = (d.bx - S.x) * -Math.sin(d.yaw) + (d.bz - S.z) * -Math.cos(d.yaw); return a < 1.0; }; const ok = me.c[k] === me.n + 1; me.all.forEach(q => me.lift(q)); G.warp({ x: d.bx, z: d.bz, yaw: d.yaw }, HOME); me.dress(ok ? me.n + 1 : 1); if (!ok) { G.go(function* () { yield () => S.z < 14; yield 1.2; G.say(tell[Math.min(bad++, 4)]); }); } else if (me.n === 3) G.go(function* () { yield () => S.z < 14; yield 1; G.say(['Three lamps on the table.', 'Trois lampes sur la table.']); }); if (me.n === 6) { me.slab.forEach(q => { q.y = q.to = 0; q.o.position.y = 0; q.b.on = 1; }); me.side.forEach(L => L.forEach(l => l.on = 1)); me.mid.forEach(l => l.on = 1); } }
      yield 1.4; G.say(['All the lamps are burning. All the doors are shut.', 'Toutes les lampes brûlent. Toutes les portes sont fermées.']); yield 5; const L = [...me.side[2], ...me.side[0], ...me.side[1], ...me.mid]; for (const l of L) { l.on = 0; G.snd('puff', l.p, { g: .5 }); yield .17; } G.torch(0, 9); G.snd('puff', null, { g: 1 }); S.p.stick = 0; S.lt.h.intensity = .02; S.p.eyes = 1; yield 1.6; G.hum('heart', .55, null, 260); yield 1.8; let a0 = R_() * 6; for (let i = 0; i < 9; i++) { a0 += .62; G.snd('step', [S.x + Math.sin(a0) * 1.6, 0, S.z + Math.cos(a0) * 1.6], { g: .8 }); yield .68; } yield .8; G.snd('in', G.behind(.35, 0, .2), { g: 1.2 }); yield 2.4;
      const a = yield G.ask(['Something has gone round him in the dark, slowly. Now it stands still.', 'Quelque chose a tourné autour de lui dans le noir, lentement. Maintenant, ça ne bouge plus.'], [['Do not move', 'Ne pas bouger'], ['Reach out his hand', 'Tendre la main'], ['Shout', 'Crier']]); if (a === 2) { G.snd('pers', S.eye, { i: 5, g: 1 }); yield 1; G.snd('pers', [S.x, 1, S.z - 12], { i: 5, g: .8, lp: 900, wet: 1 }); yield 1.6; } else { G.snd(a ? 'cloth' : 'out', G.behind(.4, 0, .1), { g: 1 }); yield 1.6; }
      G.end([0, 3, 4][a], [['When the first lamp burned again, a door stood open. On the table lay a plan of the whole house. One room on it was crossed out. It was this one.', 'Quand la première lampe s’est rallumée, une porte était ouverte. Sur la table, il y avait un plan de toute la maison. Une chambre y était barrée. C’était celle-ci.'], ['For a moment he held a sleeve. It was wet with oil. Then he held only the purse that had hung on it.', 'Un instant, il a tenu une manche. Elle était mouillée d’huile. Puis il n’a plus tenu que la bourse qui y pendait.'], ['Forty-eight rooms repeated his shout. The forty-ninth answered it.', 'Quarante-huit chambres ont répété son cri. La quarante-neuvième y a répondu.']][a]); },
    tick(G, dt) { for (const q of this.all) if (q.y > q.to) { q.v += 12 * dt; q.y = Math.max(q.to, q.y - q.v * dt); q.o.position.y = q.y; if (q.y === q.to) { q.v = 0; G.snd('gate', [q.o.position.x, 1, q.o.position.z], { g: 1.2 }); G.snd('bang', [q.o.position.x, .3, q.o.position.z], { g: 1.1 }); G.shake(.9); G.gust(.7); G.dust([q.o.position.x, .2, q.o.position.z], 14, 1); } } else q.o.position.y = q.y; } }; };

/* a flooded hall under a well. The light goes out in the middle */
PLACES.well = { title: ['The knot in the rope', 'Le nœud dans la corde'], intro: ['The bucket came up empty. In the rope there was a knot that none of you has tied.', 'Le seau est remonté vide. Dans la corde, il y avait un nœud qu’aucun de vous n’a fait.'], fog: .045, haze: [.006, .010, .012], echo: [4.2, .42, 1.0], yaw: -PI2 * .5, motes: 0, amb: [.10, .15, .20], ambV: .28, torchV: 17, eyes: 1.1,
  floors: [{ y: 0, h: 4.4, wall: 'brick', floor: 'slab', top: 'dark', day: [.34, .46, .66], map: ['####################', '#................u.#', '#..................#', '#..................#', '#...P...P...P...P..#', '#..................#', '#..................#', '#..................#', '#...P...P...P...P..#', '#..................#', '#..................#', '#..................#', '#...P...P...P...P..#', '#..................#', '#..................#', '#..................#', '#.u.P...P...P...P..#', '#..................#', '#..................#', '####################'] }],
  build(G) { const g = G.L.g; for (const q of G.all('P')) G.pillar(q, 4.4, .42, 'stone'); for (const z of [4.5, 8.5, 12.5, 16.5]) for (let i = 0; i < 3; i++) g.box(6.5 + i * 4, 4.25, z, 3.4, .3, .6, 'dark'); g.beam([2.5, .2, 16.4], [2.5, 9, 16.4], .022, 'linen'); g.box(17.4, .28, 1.75, 1.9, .56, 1.3, 'stone'); g.box(16.3, .14, 2.6, 1.0, .28, .8, 'stone'); G.block(17.5, 1.7, .75, .55); this.water = G.water(1, 1, 19, 19, .40); this.things = G.obj(o => { o.box(17.3, .60, 1.7, .5, .09, .36, 'cloth', .2); o.box(17.32, .68, 1.7, .44, .07, .32, 'linen', .2); for (const s of [0, .15]) o.box(16.7 + s, .585, 1.95, .10, .03, .27, 'pot', .1); o.beam([16.2, 9.2, 2.6], [16.2, .1, 3.0], .024, 'linen', .024, 6); }, 0, 0, 0); },
  step(G) { const S = G.S, me = this; if (!me.echo) return; G.snd('wade', [S.x + Math.sin(S.yaw) * 6, .4, S.z + Math.cos(S.yaw) * 6], { g: me.echo * .42, d: .46, lp: 1500, wet: .8 }); me.last = S.t; },
  *run(G) {
    const me = this, S = G.S, W0 = { x: 2.5, z: 15.4 }; S.wade = 1; S.x = 2.5; S.z = 15.4; S.y = S.fy = 0; const far = S.L.lamps.filter(l => l.beam).find(l => l.x > 10), c0 = far.c; far.c = [0, 0, 0]; me.things.visible = false;
    G.go(function* () { while (!S.over) { G.snd('drip', [rr(2, 18), 1, rr(2, 18)], { g: .6, wet: 1 }); yield rr(1.2, 4); } }); yield 1; G.say(['The water reaches his knees. It has not seen the sun for a hundred years.', 'L’eau lui arrive aux genoux. Elle n’a pas vu le soleil depuis cent ans.']); yield () => G.dist(W0) > 3.2; me.echo = .7; yield () => G.dist(W0) > 5.5; G.say(['Splash. Splash. Somebody walks behind him.', 'Plouf. Plouf. Quelqu’un marche derrière lui.']); G.go(function* () { yield G.still(.7); me.echo = 1; G.snd('wade', G.behind(5), { g: .55, wet: .8, d: .2 }); yield 1.4; G.say(['He stops. The other one stops too. One step later.', 'Il s’arrête. L’autre s’arrête aussi. Un pas plus tard.']); });
    yield () => G.dist(W0) > 8.5; yield () => S.v > .4; G.snd('crumb', G.ahead(1.6, 2.2), { g: 1 }); yield .45; G.snd('plunge', G.ahead(1.1, -.9), { g: 1.6 }); G.shake(1.2); G.snd('puff', null, { g: 1.2 }); G.torch(0, 9); S.p.stick = 0; S.lt.h.intensity = .05; G.hum('heart', .8, null, 260); yield 2.4; G.say(['A stone from the ceiling. The torch is gone.', 'Une pierre du plafond. La torche est perdue.']); me.things.visible = true; yield 4.4; G.hum('heart', .4, null, 260);
    G.go(function* () { yield 4; for (let k = 0; k <= 1; k += .02) { far.c = c0.map(v => v * k * 1.3); S.lt.h.intensity = .05 + .14 * k; yield .14; } }); /* it comes past him twice; he never sees it */ const past = function* (a, b, g) { for (let i = 0; i <= 8; i++) { const k = i / 8, q = [lerp_(a[0], b[0], k), .3, lerp_(a[2], b[2], k)]; G.snd('wade', q, { r: .5, g: g * (1.2 - Math.abs(k - .5)), lp: 1600, wet: .5 }); yield .24; } };
    yield 1.5; G.snd('plunge', G.ahead(7, -1, 3), { g: .7, r: .5, lp: 800 }); yield 2.2; G.say(['He is not the only one in the water.', 'Il n’est pas seul dans l’eau.']); yield 3.8; yield* past(G.ahead(4, 0, 2.5), G.behind(4, 0, .5), 1.1); G.shake(.5); for (let i = 0; i < 12; i++) { S.vx += Math.cos(S.yaw) * .10; S.vz -= Math.sin(S.yaw) * .10; yield .03; } G.say(['Something brushes past his knee. It takes a long time until it has gone by.', 'Quelque chose frôle son genou. Il faut longtemps avant que ce soit passé.']); G.hum('heart', .9, null, 260); yield 6.5; G.say(['A light. At the far end.', 'Une lumière. Tout au fond.']); const T = { x: 16.4, z: 3, k: 0 };
    yield () => G.dist(T) < 9; G.snd('plunge', G.behind(5, -1), { g: 1, r: .5, lp: 1200 }); yield 1.2; G.say(['Behind him it turns round. He can feel it in the water.', 'Derrière lui, ça fait demi-tour. Il le sent dans l’eau.']); G.speed(2); G.go(function* () { while (!me.met) { yield* past(G.behind(6, 0, rr(-1, 1)), G.behind(2.2, 0, rr(-1, 1)), .8); yield 1.4; } });
    yield G.near(T, 2.9); me.met = 1; me.echo = 0; G.hum('heart', .35, null, 260); yield .5; G.say(['A step of stone, out of the water. Clothes on it, folded, and a pair of sandals. A rope hangs down into the lake. It is tight.', 'Une marche de pierre, hors de l’eau. Dessus, des habits pliés et une paire de sandales. Une corde descend dans l’eau. Elle est tendue.']); yield 8;
    const a = yield G.ask(['Something heavy hangs on it. It moves.', 'Quelque chose de lourd y est accroché. Ça bouge.'], [['Pull', 'Tirer'], ['Cut the rope', 'Couper la corde']]); G.snd(a ? 'break' : 'rope', [16.2, 1, 3], { g: 1.2 }); yield 1.4; G.snd('plunge', [16.2, 0, 3], { g: 1.2, r: a ? .6 : 1 }); yield 1; G.end(a ? 3 : 0, a ? ['The rope sank without a sound. Then it was pulled down, very fast.', 'La corde a coulé sans un bruit. Puis elle a été tirée vers le fond, très vite.'] : ['It was a man, and he was alive. He had been holding on for four days. He asked only one thing: whether it was gone.', 'C’était un homme, et il vivait. Il tenait depuis quatre jours. Il n’a demandé qu’une chose : si c’était parti.']);
  } };

/* a water mill that grinds at night. The air is full of flour */
PLACES.mill = { title: ['The mill at night', 'Le moulin de nuit'], intro: ['The village says nobody lives there. All the same, it grinds every night.', 'Au village, on dit que personne n’y habite. Pourtant, il moud chaque nuit.'], sky: 'night', fog: .05, haze: [.030, .034, .042], echo: [.9, .45, .45], yaw: 0, amb: [.22, .28, .42], ambV: .75, motes: [.8, .82, .9], eyes: 2.5,
  floors: [{ y: 0, h: 2.9, wall: 'lime', floor: 'plank', out: 'earth', day: [.62, .78, 1.15], map: ['##w###w##', '#.......#', 'w.......#', '#.......#', '#.......w', '#.......#', '#s.....s#', '###D#####', ',,,,,,,,,', ',Q,,,,,,,', ',,,,,,,,,', ',,,@,,,,,', ',,,,,,,,,'] }, { y: 2.9, h: 2.6, wall: 'plank', floor: 'grey', top: 'beam', day: [.62, .78, 1.15], map: ['####w####', '#.ooo...#', '#.......#', '#......s#', 'w.......w', '#.....M.#', '#s....s.#', '#########'] }],
  stairs: [{ x0: 2.25, z0: 1.5, x1: 4.95, z1: 1.5, y0: 0, y1: 2.9, w: .9, k0: 0, k1: 1, open: 1 }],
  build(G) { const g = G.L.g, X = 5, Z = 4; g.turn(X, 0, Z, [[1.05, 0], [1.05, .62], [.95, .66], [0, .66]], 'stone', 22); G.block(X, Z, 1.0, 1.0); this.stone = G.obj(o => { o.turn(0, 0, 0, [[.92, 0], [.92, .24], [.18, .30], [.14, .16], [0, .16]], 'stone', 22); o.box(.45, .30, 0, .9, .07, .12, 'log'); o.box(-.45, .30, 0, .9, .07, .12, 'log'); o.beam([0, .2, 0], [0, 4.6, 0], .10, 'log'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; o.beam([Math.cos(a) * .1, 2.32, Math.sin(a) * .1], [Math.cos(a) * .95, 2.32, Math.sin(a) * .95], .035, 'log'); } o.turn(0, 2.24, 0, [[.95, 0], [1.05, 0], [1.05, .16], [.95, .16], [.95, 0]], 'plank', 24); }, X, .67, Z); g.box(X, 1.32, Z - 1.0, .5, .06, .5, 'plank'); g.turn(X + .0, 1.35, Z - .75, [[.10, 0], [.36, .5], [.38, .5], [.12, 0]], 'plank', 4); for (const k of [0, 1]) for (const q of G.all('s').filter(q => q.k === k)) G.sacks(q, 4); for (let i = 0; i < 5; i++) g.ball(4 + i * .5, .02, 5.4 + (i % 2) * .3, .4, .09, .3, 'saltf', 8); const q = G.pt('Q') || { x: 1.5, z: 9.5 }; g.turn(q.x, 0, q.z, [[.20, 0], [.27, .5], [.25, .5], [.18, .06]], 'plank', 12); for (let i = 0; i < 4; i++) { const a = i * 1.6; g.beam([q.x + Math.cos(a) * .05, .1, q.z + Math.sin(a) * .05], [q.x + Math.cos(a) * .2, .85 + i * .04, q.z + Math.sin(a) * .2], .02, 'log'); g.beam([q.x + Math.cos(a) * .19, .78 + i * .04, q.z + Math.sin(a) * .19], [q.x + Math.cos(a) * .22, .95 + i * .04, q.z + Math.sin(a) * .22], .032, 'black'); } G.block(q.x, q.z, .27, .27); G.block(5, 4, .92, .92, 1); this.wx = X; },
  *run(G) {
    const me = this, S = G.S, inn = () => S.z < 7 && !S.over; G.hum('water', .12, [10.5, .3, 4], 1400); G.hum('mill', .10, [5, .8, 4], 900); yield 1.4; G.say(['Water, wood, stone. And no light in any window.', 'De l’eau, du bois, de la pierre. Et aucune lumière aux fenêtres.']); const out = () => { G.snd('puff', G.S.eye, { g: 1.1 }); G.torch(0, 7); me.dark = 1; me.warn && (me.warn.on = 0); me.b.on = 0; };
    me.b = G.use([1.5, .8, 9.5], ['Look into the bucket', 'Regarder dans le seau'], () => { G.go(function* () { G.say(['A bucket full of wet torches. They were all put out here.', 'Un seau plein de torches mouillées. On les a toutes éteintes ici.']); yield .8; if (!me.dark) { me.b = G.use([1.5, .8, 9.5], ['Put yours in too', 'Y mettre la tienne'], () => { G.snd('plunge', [1.5, .5, 9.5], { g: .5, r: 1.7 }); out(); G.say(['Now he sees the moon.', 'Maintenant, il voit la lune.']); }, { k: 0 }); } }); }, { k: 0, r: 2 });
    yield () => S.z < 6.8; G.hum('mill', .30, [5, .8, 4], 5000); if (S.torchTo > .1) { yield 1.2; G.say(['White dust hangs everywhere. Tiny sparks dance around his flame.', 'Une poussière blanche flotte partout. De petites étincelles dansent autour de sa flamme.']); let t = 0; me.warn = G.use([0, 0, 0], ['Put out the flame!', 'Éteindre la flamme !'], out, { r: 99, a: 9, k: 0 }); while (!me.dark && inn()) { G.spark(G.ahead(.6, -.1, .2), 5); G.snd('fire', G.ahead(.6), { g: .5, i: t }); G.shake(.12 + t * .05); yield .55; if (++t > 11) break; } if (!me.dark && inn()) { G.S.hold = 1e9; let nm = 0; for (const a of [-.24, .20, -.02, .62, -.66, 2.4, 3.6]) for (const d of [2.1, 1.6, 2.9, 3.6]) { const X = S.x - Math.sin(S.yaw + a) * d, Z = S.z - Math.cos(S.yaw + a) * d; if (nm < 7 && G.L.free(X, Z, 0, .3)) { nm++; G.man(G.wear(['tunic', 'wrap'], ['#d9d4c8', '#c9c2b2']), [X, 0, Z], Math.atan2(S.x - X, S.z - Z), 'stand', { sp: 0 }); break; } } const fl = G.lamp([S.x, 2.4, S.z], { v: 6, s: 0, c: [1, .9, .75] }); S.torch = S.torchTo = .4; yield .30; for (let i = 0; i < 26; i++) S.fx.push({ k: 7, x: S.x + rr(-2.5, 2.5), y: rr(.3, 2.6), z: S.z + rr(-2.5, 2.5), s: rr(.7, 1.6), r: R_(), t: 0, L: rr(.3, .8), vx: 0, vy: .6, vz: 0, g: 0, gr: .6, c: [1, 1, 1], a: 1 }); S.flash = 1; G.snd('bang', null, { g: 1.6 }); G.snd('fall', null, { g: 1.2, d: .15 }); G.shake(3); yield .5; G.end(5, ['They pulled him out of the river. For two days he heard nothing. He says that in the flash he saw the whole room. It was full of people.', 'On l’a sorti de la rivière. Pendant deux jours, il n’a rien entendu. Il dit que dans l’éclair, il a vu toute la pièce. Elle était pleine de monde.']); return; } if (!me.dark) { yield () => S.z < 6.8 && S.torchTo > .1 || me.dark; if (!me.dark) { out(); } } G.say(['Better no light than that light.', 'Plutôt pas de lumière que celle-là.']); }
    yield 2.5; let lx = 6.5; G.say(['The stone turns. Nobody stands beside it.', 'La meule tourne. Personne à côté.']); G.go(function* () { yield 4; while (S.k === 0 && !S.over) { const q = [G.S.x + rr(-.8, .8), 2.85, G.S.z + rr(-.8, .8)]; for (let i = 0; i < 4; i++) { G.snd('plank', [q[0], 3, q[2] + i * .5], { g: 1, r: .8 }); S.fx.push(...[0, 1, 2].map(() => ({ k: 0, x: q[0] + rr(-.1, .1), y: 2.8, z: q[2] + i * .5, s: .12, r: 0, t: 0, L: 1.6, vx: 0, vy: -.6, vz: 0, g: .4, gr: 1.6, c: [.8, .8, .85], a: .7 }))); yield .62; } if (!me.up) { me.up = 1; G.say(['Steps above him. They go where he goes.', 'Des pas au-dessus de lui. Ils vont là où il va.']); } yield 5; } });
    yield () => S.k > 0; G.hum('mill', .16, [5, .8, 4], 1200); yield 1.4; G.say(['Nobody. The flour on the boards lies smooth like snow. Only his own footprints are in it.', 'Personne. La farine sur les planches est lisse comme de la neige. Il n’y a que ses propres traces.']); yield 6; for (let i = 0; i < 5; i++) { G.snd('plank', [S.x + rr(-.4, .4), .1, 6 - i * .7], { g: .9, r: .8 }); yield .66; } G.say(['Now the steps are below him.', 'Maintenant, les pas sont en dessous de lui.']); yield 5.5; me.slow = 1; for (let i = 0; i < 12; i++) { G.hum('mill', .16 * (1 - i / 11), [5, .8, 4], 1200); yield .25; } G.hum('water', .04, [10.5, .3, 4], 700); yield 1.6; G.say(['The stone stops.', 'La meule s’arrête.']); G.hum('heart', .35, null, 260); yield 5; for (let i = 0; i < 4; i++) { G.snd('plank', [2.4 + i * .3, .2 + i * .2, 1.5], { g: 1, r: .75 }); yield 1.15; } G.face([2.6, 2.2, 1.5], 1.6, 2); yield 1.8;
    const a = yield G.ask(['Someone is standing on the stairs, in the dark. “Did you bring a light?”', 'Quelqu’un est dans l’escalier, dans le noir. « As-tu apporté une lumière ? »'], [['“No.”', '« Non. »'], ['“Who is there?”', '« Qui est là ? »'], ['Say nothing. Take a sack and go', 'Se taire. Prendre un sac et partir']]); G.hum('heart', .7, null, 260); if (a === 1) { yield 2.4; G.snd('out', [2.6, 2, 1.5], { g: 1 }); } yield 1.8; G.end([0, 3, 4][a], [['“Good.” When the moon came out, the mill was empty. In front of the door stood forty sacks. No wheel had left a mark.', '« Bien. » Quand la lune est sortie, le moulin était vide. Devant la porte, il y avait quarante sacs. Aucune trace de roue.'], ['For a while there was only the water. Then the stone began to turn again, and it did not stop all night. The flour was good.', 'Un moment, on n’a entendu que l’eau. Puis la meule s’est remise à tourner, et elle n’a plus arrêté de la nuit. La farine était bonne.'], ['He ran with it as far as the camp. When they opened the sack there was flour in it, and a burnt torch. It was his.', 'Il a couru avec jusqu’au camp. Quand on a ouvert le sac, il y avait de la farine, et une torche éteinte. C’était la sienne.']][a]);
  }, tick(G, dt) { this.w_ = (this.w_ === undefined ? 1.15 : this.w_) + ((this.slow ? 0 : 1.15) - (this.w_ === undefined ? 1.15 : this.w_)) * Math.min(1, dt * .9); this.stone.rotation.y += dt * this.w_; } };

/* ---------- the small houses (SPOILERS): one plan out of six, turned round or not, other walls, another night, other things in it each time (o.seed). What happens in it: HUT.name(G, me, A) with the spots A
   Letters of the plans: @ start, t a table, h the hearth, b beds, k j s things in the corner, x y z spots for people and secrets, D doors. The first door is the way in, x lies in the back room ---------- */
const HUT = {}, HUTS = {
  plans: [
    ['##w######w##', '#..k#......#', '#.x.D...t..#', '#b..#......#', '#####.h....#', '    #......#', '    #j...y.#', '    ###D####', '    ,,,,,,, ', '    ,,,,,,, ', '    ,,,@,,, '],
    ['###w########', '#....#.b..x#', '#.h..#.....#', '#....D.....w', '#y.t.#k...j#', '#....#######', '##D###      ', ',,,,,,,     ', ',,,,,,,     ', ',,@,,,,     '],
    ['####w####', '#.b...k.#', '#...x...#', '#.......#', '####D####', '#.h.....#', 'w.......w', '#..t..y.#', '#j......#', '####D####', ' ,,,,,,, ', ' ,,,,,,, ', ' ,,,@,,, '],
    ['#########w###', '#k.h..#....b#', '#.....#..x..#', 'w..t..D.....w', '#.....#....j#', '#..y..#######', '#.....#', '###D###', ',,,,,,,', ',,,,,,,', ',,,@,,,'],
    ['##########', '#x..#...k#', '#...D....w', '#b..#.t..#', '#####....#', '#j.......#', 'w...h..y.#', '#........#', '####D#####', ' ,,,,,,,  ', ' ,,,,,,,  ', ' ,,,@,,,  '],
    ['####w######', '#h....#..x#', '#.....#b..#', '#..t..#...#', '#.....###D#', 'w.y.......#', '#k.....j..#', '#####D#####', ' ,,,,,,,,, ', ' ,,,,,,,,, ', ' ,,,,@,,,, ']],
  looks: [['plaster', 'earth', 'beam', 'earth'], ['brick', 'slab', 'beam', 'sand'], ['stone', 'slab', 'plank', 'earth'], ['grey', 'plank', 'plank', 'snow'], ['lime', 'plank', 'beam', 'sand'], ['plaster', 'reed', 'beam', 'sand'], ['stone', 'earth', 'beam', 'snow']]
};
const hutRnd = seed => { let r = (seed * 2654435761 + 12345) >>> 0; return n => { r = (Math.imul(r ^ r >>> 15, 2246822519) + 0x6D2B79F5) >>> 0; return (r >>> 8) % n; }; };
/* o.id = 'hut_name' */
const mkHut = name => o => {
  const E = HUT[name], R = hutRnd(o.seed || 1), P = HUTS.plans[(E.plan || [0, 1, 2, 3, 4, 5])[R((E.plan || [0, 1, 2, 3, 4, 5]).length)]], W = Math.max(...P.map(r => r.length)), flip = R(2), map = P.map(r => { r = r.padEnd(W, ' '); return flip ? [...r].reverse().join('') : r; }), L = HUTS.looks[(E.looks || [0, 1, 2, 3, 4, 5, 6])[R((E.looks || [0, 1, 2, 3, 4, 5, 6]).length)]], snow = L[3] === 'snow', sky = E.sky || (snow ? 'snow' : ['night', 'night', 'dusk', 'rain'][R(4)]);
  const p = { title: E.t, intro: E.i, sky, fog: snow ? .05 : .035, haze: sky === 'dusk' ? [.030, .026, .032] : [.014, .018, .028], echo: L[0] === 'stone' ? [1.1, .5, .5] : [.7, .5, .4], yaw: 0, amb: sky === 'dusk' ? [.26, .23, .28] : [.13, .17, .27], ambV: .75, floors: [{ y: 0, h: 2.45 + R(3) * .12, wall: L[0], floor: L[1], top: L[2], out: L[3], mats: { h: 'slab' }, map }], ...(E.set || {}),
    build(G) { const me = this, g = G.L.g, A = me.A = {}; for (const c of 'tkjxy') A[c] = G.pt(c); A.b = G.all('b')[0]; A.h = G.pt('h'); A.R = R; A.flip = flip; if (!E.nofire) me.fire = G.hearth(A.h, E.fire === undefined ? .35 + R(3) * .3 : E.fire); if (A.b && !E.nobed) G.cot(A.b, map[Math.floor(A.b.z)][Math.floor(A.b.x) - 1] === '#' && map[Math.floor(A.b.z)][Math.floor(A.b.x) + 1] !== '#' || 1 ? 0 : PI2, ['linen', 'cloth', 'reed'][R(3)]); if (A.t && !E.notable) me.top = G.table(A.t, .95 + R(3) * .15, .7, .7, 0); if (!E.nothings) { for (const c of 'kj') { const q = A[c], n = R(4); if (n === 0) G.jar(q, .85 + R(3) * .1, R(2) ? 'clay' : 'pot'); else if (n === 1) G.sacks(q, 2 + R(3)); else if (n === 2) { G.jar({ ...q, x: q.x - .2 }, .7, 'pot'); G.pot(q.x + .28, 0, q.z + .1, 1.6); } else G.chest(q, 0, .8); } } if (E.build) E.build(G, me, A, R); },
    *run(G) { const me = this, S = G.S; if (sky === 'rain') G.hum('rain', .16, null, 2400); else G.hum(snow ? 'storm' : 'wind', snow ? .14 : .07); G.go(function* () { yield () => !/[,;]/.test(G.L.ch(0, Math.floor(S.x), Math.floor(S.z))); if (sky === 'rain') G.hum('rain', .07, null, 700); else G.hum(snow ? 'storm' : 'wind', .04, null, 500); me.inside = 1; }); yield* E.run(G, me, me.A); }, tick(G, dt) { if (E.tick) E.tick(G, this, this.A, dt); }, step(G) { if (E.step) E.step(G, this, this.A); }, seen(G, w) { if (E.seen) E.seen(G, this, w); } };
  return p;
};
const hut = (name, E) => { HUT[name] = E; PLACES['hut_' + name] = mkHut(name); };

/* 1. they sleep: three of the other side around the fire, their weapons against the wall */
hut('sleep', { t: ['Three coats by the fire', 'Trois manteaux près du feu'], i: ['There are three spears in front of the door. Nobody stands beside them.', 'Il y a trois lances devant la porte. Personne à côté.'], fire: .5, set: { torch: .35, sneak: 1 },
  build(G, me, A) { const h = A.h, C = [['#6d6250', '#54483a'], ['#5c4a3c', '#3f3a34'], ['#75654e', '#4b4236']]; me.men = [0, 1, 2].map(i => { const a = [.4, 2.5, 4.6][i], x = h.x + Math.sin(a) * 1.05, z = h.z + Math.cos(a) * 1.05, f = G.L.free(x, z, 0, .1); return f ? G.man(G.wear(['tunic', 'hood', 'cloak'], C[i]), [x, .02, z], a + PI, 'die', { f: 57, sp: 0, block: 0 }) : null; }).filter(Boolean); /* the fourth place is empty at first */ me.four = null; for (const a of [1.45, 3.55, 5.5, .95, 3.1]) { const x = h.x + Math.sin(a) * 1.15, z = h.z + Math.cos(a) * 1.15; if (!me.four && G.L.free(x, z, 0, .1) && me.men.every(m => Math.hypot(m.x - x, m.z - z) > .7)) { me.four = G.man(G.wear(['tunic', 'wrap', 'cloak'], ['#4a463e', '#33302b']), [x, .02, z], a + PI, 'die', { f: 57, sp: 0, block: 0 }); me.four.on = 0; G.L.g.box(x, .02, z, .7, .03, .9, 'cloth', a); } } const q = A.y; for (let i = 0; i < 3; i++) G.L.g.beam([q.x - .25 + i * .2, 0, q.z], [q.x - .35 + i * .24, 2.1, q.z - .38], .02, 'log'); me.bag = G.obj(o => { o.ball(0, .16, 0, .2, .17, .14, 'cloth', 9); o.box(.02, .30, .02, .16, .03, .10, 'paper'); }, A.t.x + .1, me.top, A.t.z); },
  step(G, me) { if (!me.inside || me.up) return; const S = G.S; me.noise = Math.max(0, (me.noise || 0) + (S.low < .5 ? 1 : -.5)); if (me.noise === 7) { G.hum('snore', 0); G.say(['One of them turns over. The breathing stops.', 'L’un d’eux se retourne. La respiration s’arrête.']); G.go(function* () { yield 4; G.hum('snore', .3, [me.A.h.x, .4, me.A.h.z]); }); } if (me.noise > 13) { me.up = 1; G.go(function* () { G.snd('pers', me.men[0].P, { i: 1, g: 1 }); for (const m of me.men) m.play('stand', 0, 1.4); G.shake(.7); G.S.hold = 1e9; yield 1.6; G.end(4, ['They woke all at once, as if somebody had called them. He ran. Nobody followed him. They only stood in the door and looked after him.', 'Ils se sont réveillés tous en même temps, comme si on les avait appelés. Il a couru. Personne ne l’a suivi. Ils sont restés debout à la porte, à le regarder partir.']); }); } },
  *run(G, me, A) { G.hum('snore', .3, [A.h.x, .4, A.h.z]); yield 1.5; G.say(['He covers the torch with his hand. Better to stoop now.', 'Il cache la torche avec sa main. Mieux vaut se baisser maintenant.']); G.go(function* () { yield G.near({ x: A.h.x, z: A.h.z, k: 0 }, 2.9); yield 1; G.say(['Three men around the fire. The fourth place is empty, and the blanket is turned back.', 'Trois hommes autour du feu. La quatrième place est vide, la couverture rabattue.']); }); G.use([A.y.x, 1, A.y.z - .2], ['Take the spears', 'Prendre les lances'], () => { me.sp = 1; G.snd('wood', 'y', { g: .4, lp: 1600 }); G.say(['Cold wood. One of the three is wet, up to the hand.', 'Du bois froid. L’une des trois est mouillée, jusqu’à la main.']); }, { k: 0, r: 1.9 }); G.use([A.t.x, 1, A.t.z], ['Take the letter', 'Prendre la lettre'], () => { me.le = 1; G.snd('cloth', 't', { g: .3 }); me.bag.visible = false; G.say(['A letter with a seal. He does not break it.', 'Une lettre scellée. Il n’y touche pas.']); if (me.four && !me.four.on) G.go(function* () { yield 2.6; yield G.any(G.away([A.h.x, 0, A.h.z].reduce((o, v, i) => (o['xyz'[i]] = v, o), {}), .8), G.after(5)); G.snd('cloth', me.four.P, { g: .9 }); me.four.on = 1; yield 1.4; G.say(['By the fire somebody lies down again.', 'Près du feu, quelqu’un se recouche.']); G.shake(.4); G.hum('heart', .4, null, 260); yield 7; G.hum('heart', 0); }); }, { k: 0, r: 1.8 });
    yield () => me.sp || me.le; while (G.indoors() || !(me.sp || me.le)) yield .3; if (me.up) return; G.end(me.sp && me.le ? 0 : 3, me.sp && me.le ? ['In the morning the house was empty. The fire was still burning, and beside it lay four blankets, folded. Nobody has asked for the letter.', 'Au matin, la maison était vide. Le feu brûlait encore, et à côté, il y avait quatre couvertures pliées. Personne n’a réclamé la lettre.'] : me.sp ? ['He leaned the three spears against the wall of the camp. In the morning there were four.', 'Il a posé les trois lances contre le mur du camp. Au matin, il y en avait quatre.'] : ['The letter is addressed to a man in your own camp. He says that he has been waiting for it for eleven years.', 'La lettre est adressée à un homme de ton propre camp. Il dit qu’il l’attend depuis onze ans.']); } });

/* 2. they come back while he is in there: hide, and do not move */
hut('hide', { t: ['The bread is still warm', 'Le pain est encore chaud'], i: ['Bread on the table, a fire, four blankets. Only the people are missing.', 'Du pain sur la table, un feu, quatre couvertures. Il ne manque que les gens.'], fire: 1,
  build(G, me, A) { const g = G.L.g; for (let i = 0; i < 3; i++) { g.ball(A.t.x - .3 + i * .3, me.top + .05, A.t.z + (i % 2) * .15, .12, .06, .10, 'grain', 8); } me.sack = G.obj(o => { o.ball(0, .15, 0, .17, .16, .15, 'cloth', 9); o.beam([0, .28, 0], [0, .36, 0], .03, 'linen'); }, A.x.x, 0, A.x.z); },
  *run(G, me, A) { const S = G.S, d0 = S.L.doors.reduce((a, b) => b.z > a.z ? b : a), out = [d0.x, 1, d0.z + 5], steps = (k, z) => { for (let i = 0; i < 9; i++) G.snd('grav', [d0.x + rr(-.6, .6), 0, d0.z + z - i * .5], { d: i * .33, g: .8 }); }; let got = 0; yield () => me.inside; yield .8; G.say(['“Hello?”', '« Il y a quelqu’un ? »']); G.use([A.x.x, .4, A.x.z], ['Open the bag', 'Ouvrir le sac'], () => { got = 1; G.snd('coin', 'x', { g: .9 }); G.say(['Silver. Rings. A child’s shoe. This is not a farmer’s house.', 'De l’argent. Des bagues. Une chaussure d’enfant. Ce n’est pas une maison de paysans.']); }, { k: 0, r: 1.9 });
    yield G.any(() => got, G.after(26)); yield 3.4; steps(0, 6); G.snd('pers', out, { i: 0, g: .8, d: .8, lp: 1500 }); S.shake = .3; yield 1; G.say(['Voices. They are coming back.', 'Des voix. Ils reviennent.']); let hid = 0; const bed = A.b; G.use([bed.x, .5, bed.z], ['Crawl under the bed', 'Se glisser sous le lit'], () => { hid = 1; }, { k: 0, r: 2.1 }); const t1 = S.t + 14; G.go(function* () { yield 2.6; if (!hid && G.indoors()) G.say(['Under the bed. Quick.', 'Sous le lit. Vite.']); }); yield () => hid || S.t > t1 || !G.indoors(); if (!hid) { if (!G.indoors()) { yield 1; G.end(got ? 3 : 2, got ? ['He ran with the bag under his arm. Nobody followed him. Under the silver lay a list with the names of your men.', 'Il a couru, le sac sous le bras. Personne ne l’a suivi. Sous l’argent, il y avait une liste avec les noms de tes hommes.'] : ['They passed him in the dark, so close that he could have touched them. He had heard three voices. Four men went by.', 'Ils l’ont croisé dans le noir, si près qu’il aurait pu les toucher. Il avait entendu trois voix. Quatre hommes sont passés.']); return; } G.snd('bang', d0.o ? [d0.x, 1, d0.z] : null, { g: 1.3 }); d0.lock = 0; d0.to = -1.75; d0.speed = 7; G.shake(1); yield .8; G.end(4, ['He got out through the smoke hole. Behind him nobody shouted. One of them called him by his name.', 'Il est sorti par le trou à fumée. Derrière lui, personne n’a crié. L’un d’eux l’a appelé par son nom.']); return; }
    G.torch(0, 9); G.S.p.stick = 0; S.hold = 1e9; G.snd('cloth', null, { g: .7 }); S.at = [bed.x, .17, bed.z]; S.pitch = .02; S.yaw = Math.atan2(-(d0.x - bed.x), -(d0.z - bed.z)); S.lt.h.intensity = .5; yield 1.2; G.say(['Do not move now.', 'Ne bouge plus.']); let still_ = S.yaw, nerve = 0, on = 1; G.go(function* () { yield 1.5; still_ = S.yaw; while (on) { const m = Math.abs(S.yaw - still_); still_ = S.yaw; nerve = Math.max(0, nerve + (m > .02 ? .16 : -.02)); S.seen = nerve; G.hum('heart', .35 + nerve * .6, S.eye, 260); if (nerve > 1) { me.caught = 1; return; } yield .12; } });
    d0.busy = 1; G.snd('creak', [d0.x, 1, d0.z], { g: 1 }); d0.to = -1.75; d0.speed = 1.6; const room = A.t, L = []; for (let i = 0; i < 3; i++) { const m = G.man(G.wear(['tunic', ['wrap', 'hood', 'fur'][i], 'cloak'], [['#4a3a2a', '#2c2723'], ['#5a4632', '#3b2f26'], ['#3f3a33', '#5b4630']][i]), [d0.x + (i - 1) * .2, 0, d0.z + 2 + i * 1.1], PI, 'stand', { block: 0 }); if (!i) m.lamp = G.lamp([m.x, 1, m.z], { v: 1, s: .06 }); m.snd = 'plank'; const to = [[bed.x + .9, bed.z + .35], [room.x + .8, room.z + .5], [A.y.x, A.y.z]][i]; m.walk([{ x: d0.x, z: d0.z - .7 }, { x: (d0.x + to[0]) / 2, z: Math.min(d0.z - 1, to[1] + 1) }, { x: to[0], z: to[1] }], 1.25); L.push(m); }
    const T = [[2.2, ['“The door was shut. I told you.”', '« La porte était fermée. Je te l’avais dit. »']], [4.6, ['“Then who is breathing here?”', '« Alors qui est-ce qui respire, ici ? »']], [4.2, ['“You are.”', '« Toi. »']], [4.4, ['“Eat. At moonrise we fetch the rest. Under the third poplar.”', '« Mange. Au lever de la lune, on va chercher le reste. Sous le troisième peuplier. »']], [5.2, ['One of them stops in front of the bed.', 'L’un d’eux s’arrête devant le lit.']]]; for (const [w, x] of T) { let t = w; while (t > 0 && !me.caught) { yield .2; t -= .2; } if (me.caught) break; G.say(x); if (x === T[4][1]) { L[1].walk([{ x: bed.x + .85, z: bed.z - .2 }], 1); G.snd('grain', [bed.x + .8, .1, bed.z], { g: .4 }); } } let t = 5.5; while (t > 0 && !me.caught) { yield .2; t -= .2; }
    if (me.caught) { on = 0; G.snd('pers', [bed.x + 1, 1, bed.z], { i: 1, g: 1.2 }); G.shake(1.5); yield .8; G.end(4, ['A hand closed round his ankle. He left them the boot. Since that night he sleeps with his back to the wall.', 'Une main s’est refermée sur sa cheville. Il leur a laissé la botte. Depuis cette nuit-là, il dort le dos au mur.']); return; } G.say(['He picks up a crust of bread and goes.', 'Il ramasse une croûte de pain et s’en va.']); L.forEach((m, i) => m.walk([{ x: d0.x, z: d0.z - .8 }, { x: d0.x, z: d0.z + 6 }], 1.3)); yield 5.2; d0.to = 0; d0.slam = .8; yield 2.4; on = 0; G.hum('heart', 0); G.end(0, ['Under the third poplar there was silver. Beside it was a second pit, freshly dug and empty. It was exactly as long as {me}.', 'Sous le troisième peuplier, il y avait de l’argent. À côté, une deuxième fosse, fraîche et vide. Elle avait exactement la taille de {me}.']); } });

/* 3. a man with fever who takes him for his brother */
hut('hurt', { t: ['The cold hearth', 'Le foyer froid'], i: ['The door is open. It has rained in for days.', 'La porte est ouverte. Il pleut dedans depuis des jours.'], fire: 0,
  build(G, me, A) { me.man = G.man(G.wear(['quilt', 'wrap'], [['#5b5a52', '#7a6a50'], ['#4f3b30', '#8a7a60']][A.R(2)]), [A.b.x, .42, A.b.z + .8], 0, 'die', { f: 57, sp: 0, block: 0 }); },
  *run(G, me, A) { const S = G.S, d = S.L.doors[0], q = { x: A.b.x, z: A.b.z, k: 0 }; S.L.doors.forEach(d => { if (d.z > 5) { d.a = d.to = 1.2; } }); yield () => me.inside; yield 1.5; G.snd('cough', [A.b.x, .6, A.b.z], { g: .8 }); G.say(['Somebody is coughing in the back.', 'Quelqu’un tousse au fond.']); G.go(function* () { while (!me.at && !S.over) { yield 6; G.snd('cough', [A.b.x, .6, A.b.z], { g: .8 }); } }); yield G.near(q, 1.7); me.at = 1; yield .6; G.say(['A man lies there, burning with fever. He sees the torch. “Brother? Is he still standing behind you?”', 'Un homme est couché là, brûlant de fièvre. Il voit la torche. « Mon frère ? Est-ce qu’il est toujours derrière toi ? »']); yield 6.5;
    const a = yield G.ask(['He reaches for {me}’s hand.', 'Il cherche la main de {me}.'], [['“There is nobody. I am here.”', '« Il n’y a personne. Je suis là. »'], ['“Who?”', '« Qui ? »'], ['Put water beside him and go', 'Poser de l’eau à côté de lui et partir']]); if (a === 2) { G.snd('jar', [A.b.x, .3, A.b.z], { g: .5 }); yield 1.5; G.end(2, ['When you passed there again the bed was made. The water had been drunk. Two cups stood there.', 'Quand vous êtes repassés, le lit était fait. L’eau avait été bue. Il y avait deux gobelets.']); return; }
    const F = me.fire; G.say(a ? ['The man does not answer. He pulls the blanket up to his chin and looks past him, at the door.', 'L’homme ne répond pas. Il tire la couverture jusqu’au menton et regarde derrière lui, vers la porte.'] : ['He lights the hearth and holds the hand until morning. The man does not sleep. He does not take his eyes off the corner.', 'Il allume le foyer et garde la main jusqu’au matin. L’homme ne dort pas. Il ne quitte pas des yeux le coin de la pièce.']); G.snd('fire', [A.h.x, .3, A.h.z], { g: 1, i: 1 }); for (let i = 0; i < 20; i++) { F.v = i * .08; yield .1; } yield 4.5; G.snd('plank', G.behind(2.2, -1.4), { g: .8, r: .8 }); G.shake(.3); yield 4; G.end(a ? 3 : 0, a ? ['He can walk again. He works for you as a smith. Every evening he asks who is standing guard, and how many.', 'Il remarche. Il travaille pour toi comme forgeron. Chaque soir, il demande qui monte la garde, et combien ils sont.'] : ['In the morning the bed was cold, and three coins lay on it. On the road there were the tracks of two men, although he had not been able to stand.', 'Au matin, le lit était froid, et il y avait trois pièces dessus. Sur le chemin, on voyait les traces de deux hommes, alors qu’il ne tenait pas debout.']); } });

/* 4. an old guard who has never been relieved. The word is written on the board */
hut('word', { t: ['The last guard', 'La dernière garde'], i: ['In the window burns a lamp. Someone behind it is counting.', 'Une lampe brûle à la fenêtre. Quelqu’un compte, derrière.'], fire: .8,
  words: [['salt', 'sel'], ['swallow', 'hirondelle'], ['iron', 'fer'], ['river', 'rivière'], ['threshold', 'seuil'], ['almond', 'amande'], ['bridge', 'pont'], ['ember', 'braise']],
  build(G, me, A) { const w = HUT.word.words, n = [...w.keys()].sort((a, b) => (a * 7 + A.R(97)) % 11 - (b * 7 + 3) % 11); me.w = [w[n[0]], w[n[1]], w[n[2]]]; me.right = A.R(3); G.L.g.box(A.t.x, me.top + .02, A.t.z, .5, .03, .34, 'dark'); G.L.g.beam([A.t.x + .3, me.top + .02, A.t.z], [A.t.x + .38, me.top + .02, A.t.z + .04], .012, 'saltf'); const d = G.L.doors.reduce((a, b) => b.z < a.z ? b : a); me.d = d; me.man = G.man(G.wear(['scale', 'cone', 'round', 'spear'], ['#6b6558', '#8a7a4a'], 1, 'sp_'), [A.x.x, 0, A.x.z], 0, 'sp_stand'); },
  *run(G, me, A) { const S = G.S, m = me.man, d = me.d; d.lock = 1; let ask = 0; d.onlock = () => { ask = 1; }; yield () => me.inside; yield 1.2; G.say(['Behind the inner door somebody counts, quietly: “… eighteen thousand and six.”', 'Derrière la porte du fond, quelqu’un compte tout bas : « … dix-huit mille six. »']); G.use([A.t.x, 1, A.t.z], ['Look at the board', 'Regarder l’ardoise'], () => { G.say([`On the board, in chalk, wiped and written again a thousand times: “Word of the night: ${me.w[me.right][0]}.”`, `Sur l’ardoise, à la craie, effacé et réécrit mille fois : « Mot de la nuit : ${me.w[me.right][1]}. »`]); me.read = 1; }, { k: 0, keep: 1 }); yield () => ask; G.snd('knock', [d.x, 1, d.z], { g: 1.2 }); G.shake(.5); yield .7; G.say(['“Halt! The word!”', '« Halte ! Le mot ! »']); yield 2.2; const a = yield G.ask(['A spear point comes through the gap in the door.', 'Une pointe de lance sort par la fente de la porte.'], me.w.map(w => [`“${w[0][0].toUpperCase() + w[0].slice(1)}.”`, `« ${w[1][0].toUpperCase() + w[1].slice(1)}. »`]));
    m.on = 0; if (m.block) m.block.on = 0; if (a !== me.right) { yield 1.6; G.say(['Silence. Then the light goes out.', 'Un silence. Puis la lumière s’éteint.']); G.snd('puff', me.fire.p, { g: 1.1 }); me.fire.v = 0; G.torch(.12, 2); G.hum('heart', .6, null, 260); yield 2.6; for (let i = 0; i < 4; i++) { const q = i * 1.57 + S.yaw; for (let k = 0; k < 3; k++) G.snd('knock', [S.x + Math.sin(q) * 3, 1, S.z + Math.cos(q) * 3], { g: 1.1, d: k * .2 }); yield 1.1; } G.say(['“The word!” It comes from all the walls.', '« Le mot ! » Ça vient de tous les murs.']); yield 3; G.end(4, ['It asked three more times. He had reached the road by then, and it was still just as near.', 'Ça a demandé trois fois encore. Il était déjà sur le chemin, et c’était toujours aussi près.']); return; }
    G.say(['Silence. Then the bolt.', 'Un silence. Puis le verrou.']); yield 1.6; G.snd('latch', [d.x, 1, d.z], { g: 1 }); d.lock = 0; d.busy = 1; d.to = 1.75; yield 3.4; G.say(['The room is empty.', 'La pièce est vide.']); yield 4; G.say(['Strokes on the walls, one beside the other, up to the ceiling. The chalk of the last one is still damp.', 'Des traits sur les murs, l’un à côté de l’autre, jusqu’au plafond. La craie du dernier est encore humide.']); yield 6.5; const b = yield G.ask(['On the floor lies a key. Beside it a piece of chalk.', 'Par terre, il y a une clé. À côté, un morceau de craie.'], [['Take the key', 'Prendre la clé'], ['Add a stroke', 'Ajouter un trait'], ['Close the door again', 'Refermer la porte']]);
    G.end([0, 3, 2][b], [['The key fits the store behind the house. Iron for two hundred spears, and not a grain of dust on it.', 'La clé ouvre la réserve derrière la maison. Du fer pour deux cents lances, et pas un grain de poussière dessus.'], ['Eighteen thousand and seven. When he had closed the door the counting went on behind it.', 'Dix-huit mille sept. Quand il a refermé la porte, ça s’est remis à compter derrière.'], ['At the gate he turned round. Somebody had moved the lamp in the window. It stood closer to the bars now.', 'À la barrière, il s’est retourné. Quelqu’un avait déplacé la lampe à la fenêtre. Elle était plus près des barreaux.']][b]); } });

/* 5. knock on the walls and listen */
hut('hollow', { t: ['A house too small', 'Une maison trop petite'], i: ['From outside it is ten steps long. Inside only eight.', 'De dehors, elle fait dix pas de long. Dedans, seulement huit.'], fire: 0, nofire: 0,
  build(G, me, A) { /* four places on the walls, one of them is hollow */ const L = G.L, S = []; for (let j = 1; j < L.d - 1 && S.length < 40; j++) for (let i = 1; i < L.w - 1; i++) if (/[.xy]/.test(L.ch(0, i, j)) && L.free(i + .5, j + .5, 0, .2)) for (const [a, b, yaw] of [[0, -1, 0], [-1, 0, PI2], [1, 0, -PI2]]) if (L.ch(0, i + a, j + b) === '#' && !/[Dd+w]/.test(L.ch(0, i + b, j + a) + L.ch(0, i - b, j - a))) S.push({ x: i + .5 + a * .5, z: j + .5 + b * .5, a, b, yaw }); me.spots = []; for (let n = 0; n < 200 && me.spots.length < 5 && S.length; n++) { const q = S.splice(A.R(S.length), 1)[0]; if (me.spots.every(p => Math.hypot(p.x - q.x, p.z - q.z) > 2)) me.spots.push(q); } me.right = A.R(me.spots.length); const q = me.spots[me.right]; for (const [i, p] of me.spots.entries()) { const px = Math.abs(p.a), w = .62; G.L.g.box(p.x - p.a * .02, 1.25, p.z - p.b * .02, px ? .03 : w, .05, px ? w : .03, 'log'); } me.lid = G.obj(o => o.box(0, 0, 0, q.a ? .05 : .62, .62, q.a ? .62 : .05, [1, .4, [.30, .20, .12], .95, 0]), q.x - q.a * .03, .92, q.z - q.b * .03); G.L.g.box(q.x + q.a * .0, .92, q.z + q.b * .0, q.a ? .02 : .5, .5, q.a ? .5 : .02, 'black'); me.q = q; },
  *run(G, me, A) { const S = G.S; let done = 0, n = 0; yield () => me.inside; yield 1.2; G.say(['He counts his steps. Eight. Outside it was ten.', 'Il compte ses pas. Huit. Dehors, c’était dix.']); yield 4; G.say(['Five wooden strips on the walls. All the same.', 'Cinq lattes de bois sur les murs. Toutes pareilles.']); me.spots.forEach((p, i) => G.use([p.x, 1, p.z], ['Knock', 'Frapper'], u => { const hol = i === me.right; [0, .32].forEach(d => G.snd('knock', [p.x, 1, p.z], { d, g: hol ? 1.3 : .8, r: hol ? .72 : 1.35, lp: hol ? 0 : 900, wet: hol ? .7 : .05 })); n++; if (hol) { me.found = (me.found || 0) + 1; u.on = 0; G.go(function* () { yield 1.1; G.say(['This one answers.', 'Celui-ci répond.']); G.use([p.x, 1, p.z], ['Push', 'Pousser'], () => { done = 1; }, { k: 0, r: 1.8 }); }); } else if (n === 3) G.say(['Dull. Like a sack of earth.', 'Sourd. Comme un sac de terre.']); }, { k: 0, r: 1.6, keep: 1 })); yield () => done; const q = me.q; G.snd('stone', [q.x, .9, q.z], { g: 1 }); G.dust([q.x - q.a * .2, .9, q.z - q.b * .2], 14, .8); for (let i = 0; i < 14; i++) { me.lid.position.y -= .045; yield .05; } G.shake(.4); yield .8;
    G.say(['Behind it there is a gap between the walls, just wide enough for a man. The floor is worn.', 'Derrière, il y a un passage entre les murs, juste assez large pour un homme. Le sol est usé.']); yield 6.5; G.say(['A stool. Holes at the height of the eyes, one for each room. The stool is warm.', 'Un tabouret. Des trous à hauteur des yeux, un pour chaque pièce. Le tabouret est chaud.']); G.hum('heart', .45, null, 260); yield 6.5; const v = A.R(3); G.say([['Under it lies a list: names, and beside each name a sum.', 'En dessous, une liste : des noms, et à côté de chaque nom une somme.'], ['Under it iron bars, one beside the other, as if they had been laid there yesterday.', 'En dessous, des barres de fer, l’une contre l’autre, comme posées hier.'], ['Under it a bag of coins. Somebody wanted to come back for it.', 'En dessous, un sac de pièces. Quelqu’un comptait revenir le chercher.']][v]); yield 5.5; G.end([4, 3, 0][v], [['Three of the names belong to your camp. Two of the men were gone the same night. The third swears that he cannot write.', 'Trois de ces noms sont dans ton camp. Deux des hommes ont disparu la nuit même. Le troisième jure qu’il ne sait pas écrire.'], ['It took six men to carry it out. Nobody wanted to be the last one in the house.', 'Il a fallu six hommes pour tout sortir. Personne ne voulait être le dernier dans la maison.'], ['{me} now knocks on every wall before he lies down. Twice something has knocked back.', '{me} frappe maintenant à tous les murs avant de se coucher. Deux fois, on lui a répondu.']][v]); } });

/* 6. the house burns, and somebody is still inside */
hut('fire', { t: ['Light in the wrong place', 'De la lumière au mauvais endroit'], i: ['The roof is burning. Behind the inner door somebody is beating against the wood.', 'Le toit brûle. Derrière la porte du fond, quelqu’un tape contre le bois.'], fire: 1.6, sky: 'night', looks: [0, 1, 4, 5], set: { sneak: 1, haze: [.10, .05, .025], haze2: [.14, .06, .02], torch: 0, stick: 0, eyes: 1, smoke: .30, ambV: 1.2, amb: [.34, .17, .08] },
  build(G, me, A) { me.F = []; const L = G.L; for (let j = 0; j < L.d; j++) for (let i = 0; i < L.w; i++) if (/[.kjtyh]/.test(L.ch(0, i, j)) && Math.hypot(i + .5 - A.x.x, j + .5 - A.x.z) > 1.3) { const wall = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([a, b]) => L.ch(0, i + a, j + b) === '#'), low = wall && A.R(100) < 48; if (low) { const s = .42 + A.R(4) * .11; me.F.push(G.lamp([i + .5 + wall[0] * .34, s * .75, j + .5 + wall[1] * .34], { v: 1.2, s, r: 1.4 })); } if (wall && A.R(100) < 16) me.F.push(G.lamp([i + .5 + wall[0] * .38, 1.75, j + .5 + wall[1] * .38], { v: 1, s: .6, r: 1.4 })); } me.d = L.doors.reduce((a, b) => b.z < a.z ? b : a); me.man = G.man(G.wear(['tunic', 'wrap'], ['#7a6a52', '#a4926f']), [A.x.x, 0, A.x.z], 0, 'low'); },
  *run(G, me, A) { const S = G.S, d = me.d, m = me.man; d.lock = 1; let air = 1, hit = 0; S.lt.h.intensity = 1.4; G.hum('fire', .5, [A.h.x, 1.5, A.h.z], 0, 'big'); G.hum('storm', .10, null, 700); G.go(function* () { while (!me.free && !S.over) { G.snd('knock', [d.x, 1, d.z], { g: 1.3 }); G.snd('knock', [d.x, 1, d.z], { g: 1.3, d: .3 }); yield 2.2; } }); G.go(function* () { while (!S.over) { yield rr(1.2, 3.4); const q = G.ahead(rr(1, 3), .8, rr(-1, 1)); G.snd('crumb', q, { g: .8 }); G.spark(q, 12); G.shake(.25); } }); G.go(function* () { while (!S.over) { yield .16; if (G.indoors()) { S.fx.push({ k: 0, x: S.x + rr(-2.6, 2.6), y: rr(1.75, 2.3), z: S.z + rr(-2.6, 2.6), s: rr(.5, .9), r: R_() * 6, t: 0, L: rr(1.8, 3), vx: rr(-.2, .2), vy: .05, vz: rr(-.2, .2), g: 0, gr: .7, c: [.9, .55, .32], a: .55 }); if (R_() < .5) S.fx.push({ k: 5, x: S.x + rr(-2, 2), y: 2.2, z: S.z + rr(-2, 2), s: rr(.02, .045), r: 0, t: 0, L: 1.6, vx: rr(-.3, .3), vy: -.4, vz: rr(-.3, .3), g: .8, gr: 0, c: [1, .6, .2], a: 3 }); } } });
    yield () => me.inside; G.fog(.10); G.say(['The smoke hangs under the roof. Lower down there is still air.', 'La fumée reste sous le toit. Plus bas, il y a encore de l’air.']); G.go(function* () { while (!S.over) { yield .2; if (G.indoors()) air -= S.low > .5 ? .0016 : .0085; else air = Math.min(1, air + .05); S.seen = Math.max(0, 1 - air * 1.35); if (air < .55 && !me.c) { me.c = 1; G.go(function* () { while (!S.over && air < .75) { G.snd('cough', null, { g: .7 }); yield 2.6; } me.c = 0; }); } if (air <= 0) { G.crouch(1.6); G.shake(1); yield .8; G.end(4, ['They pulled him out by the feet. The roof came down one breath later. Under it something went on beating for a while.', 'On l’a tiré dehors par les pieds. Le toit est tombé une respiration plus tard. En dessous, ça a encore tapé un moment.']); return; } } });
    G.use([d.x, 1, d.z], ['Break the door open', 'Enfoncer la porte'], u => { hit++; G.snd('bang', [d.x, 1, d.z], { g: 1.2 }); G.shake(1); G.dust([d.x, 1.2, d.z], 8, 1); if (hit >= 3) { u.on = 0; d.lock = 0; d.busy = 1; const s = d.alongZ ? S.z > d.z ? 1 : -1 : S.x > d.x ? 1 : -1; d.to = 1.75 * s; d.speed = 9; me.free = 1; G.snd('break', [d.x, 1, d.z], { g: 1.2 }); } }, { k: 0, keep: 1, r: 1.7 }); yield () => me.free; G.say(['An old man sits on the floor. Both his hands are lame. He cannot have knocked.', 'Un vieil homme est assis par terre. Ses deux mains sont paralysées. Ce n’est pas lui qui frappait.']); yield G.near({ x: A.x.x, z: A.x.z, k: 0 }, 2); G.use(m.P, ['Pull him along', 'L’entraîner'], () => { me.go = 1; }, { k: 0, r: 2.4 }); yield () => me.go; m.block.on = 0; m.block = null; G.go(function* () { while (!S.over) { if (G.dist(m) > 1.1) m.walk({ x: S.x, z: S.z }, 2); yield .5; } }); /* the beating does not stop */ G.go(function* () { yield 2.5; G.say(['Behind them it goes on beating.', 'Derrière eux, ça continue de taper.']); while (!me.fell) { for (const d1 of [0, .3]) G.snd('knock', [A.x.x, 1, A.x.z], { g: 1.4, d: d1 }); yield 1.9; } }); S.fast = 2.1; for (const f of me.F) f.v *= 1.4; G.snd('fall', [A.h.x, 2, A.h.z], { g: .7 }); G.shake(1); yield () => !G.indoors(); yield 2.4; me.fell = 1; G.snd('fall', null, { g: 1.1 }); G.shake(1.6); G.say(['Behind them the roof comes down.', 'Derrière eux, le toit s’effondre.']); yield 2.4; G.end(0, ['When the ashes were cold your men searched them. A door, beaten white from the inside. Nothing else. The old man lives alone, he says. He has always lived alone.', 'Quand les cendres ont été froides, tes hommes ont cherché. Une porte, usée par les coups, du côté intérieur. Rien d’autre. Le vieux vit seul, dit-il. Il a toujours vécu seul.']); } });

/* 7. two men, one house */
hut('two', { t: ['Two men, one house', 'Deux hommes, une maison'], i: ['Two voices. Both say the same thing: “This is my house!”', 'Deux voix. Elles disent la même chose : « C’est ma maison ! »'], fire: .9, nothings: 0,
  things: [[['lentils', 'des lentilles'], 'grain'], [['oil', 'de l’huile'], 'pot'], [['nothing. It leaks', 'rien. Elle fuit'], 'black'], [['salt', 'du sel'], 'saltf']],
  build(G, me, A) { const T = HUT.two.things, a = A.R(4), b = (a + 1 + A.R(3)) % 4; me.a = T[a]; me.b = T[b]; me.right = A.R(2); G.jar(A.y, 1.25, 'clay'); G.L.g.turn(A.y.x, .92, A.y.z, [[.13, 0], [0, .02]], me.a[1], 12); const c = [['#4b5a63', '#8a8172'], ['#6a4a35', '#8f8062']]; me.m = [0, 1].map(i => G.man(G.wear(['tunic', i ? 'hood' : 'wrap'], c[i]), [A.t.x + (i ? .95 : -.95), 0, A.t.z - .05], i ? -PI2 * .6 : PI2 * .6, 'stand')); },
  *run(G, me, A) { const S = G.S, say = i => i === me.right ? me.a[0] : me.b[0]; yield () => me.inside; yield .6; G.snd('pers', me.m[0].P, { i: 2, g: 1 }); G.snd('pers', me.m[1].P, { i: 4, g: 1, d: .5 }); me.m.forEach(m => m.to = 0); G.say(['Two men, one table. “He is not from here,” say both.', 'Deux hommes, une table. « Il n’est pas d’ici », disent-ils tous les deux.']); yield 4.5; let q = 0; const N = [['the one with the scarf', 'celui au turban'], ['the one with the hood', 'celui à la capuche']]; [0, 1].forEach(i => G.use(me.m[i].P, ['“What is in the big jar?”', '« Qu’y a-t-il dans la grande jarre ? »'], () => { q |= 1 << i; me.m[i].to = Math.atan2(S.x - me.m[i].x, S.z - me.m[i].z); G.say([`“${say(i)[0][0].toUpperCase() + say(i)[0].slice(1)}!” says ${N[i][0]}, without thinking.`, `« ${say(i)[1][0].toUpperCase() + say(i)[1].slice(1)} ! » dit ${N[i][1]} sans réfléchir.`]); }, { k: 0, keep: 1, r: 1.9, a: .5 })); let look = 0; G.use([A.y.x, 1, A.y.z], ['Look into the jar', 'Regarder dans la jarre'], () => { look = 1; G.snd('jar', 'y', { g: .5 }); G.say([`In the jar: ${me.a[0][0]}.`, `Dans la jarre : ${me.a[0][1]}.`]); }, { k: 0, keep: 1, r: 1.8 }); G.go(function* () { yield 14; if (!look) G.say(['Behind them stands a big jar. Whoever lives here knows what is in it.', 'Derrière eux, il y a une grande jarre. Celui qui habite ici sait ce qu’elle contient.']); }); yield () => q === 3 && look; yield 3.6;
    const a = yield G.ask(['“Well? Whose house is it?”', '« Alors ? À qui est la maison ? »'], [['The one with the scarf', 'À celui au turban'], ['The one with the hood', 'À celui à la capuche']]); const good = a === me.right, m = me.m[1 - a]; G.snd('stone', me.m[a].P, { g: .3 }); m.block.on = 0; m.walk([{ x: A.t.x + (a ? -1.2 : 1.2), z: A.t.z + 1.4 }], 1.6); yield 1.5; G.end(good ? 0 : 4, good ? ['The other one went without a word. Days later your men lifted the floor. Under it lay a third man, with the key of the house around his neck.', 'L’autre est parti sans un mot. Des jours plus tard, tes hommes ont soulevé le plancher. En dessous, il y avait un troisième homme, la clé de la maison autour du cou.'] : ['The other one said nothing more. He took a spoon from the wall, his spoon, and went out into the night. When you passed again the house stood open, and nobody had ever lived there.', 'L’autre n’a plus rien dit. Il a décroché une cuillère du mur, sa cuillère, et il est sorti dans la nuit. Quand vous êtes repassés, la maison était ouverte, et personne n’y avait jamais habité.']); } });

/* 8. something scratches in a jar */
hut('jar', { t: ['It scratches', 'Ça gratte'], i: ['An empty house. But something in there does not think so.', 'Une maison vide. Mais quelque chose, là-dedans, n’est pas de cet avis.'], fire: 0, nobed: 0,
  build(G, me, A) { const n = [A.x, A.y, { ...A.x, z: A.x.z }]; me.q = A.R(2) ? A.x : A.y; me.o = me.q === A.x ? A.y : A.x; G.jar(me.q, 1.35, 'clay'); G.jar(me.o, 1.2, 'pot'); me.lid = G.obj(o => { o.turn(0, 0, 0, [[0, .05], [.22, .02], [.23, 0], [0, -.01]], 'plank', 12); o.beam([-.06, .06, 0], [.06, .06, 0], .02, 'log'); }, me.q.x, 1.22, me.q.z); },
  *run(G, me, A) { const S = G.S, q = me.q, P = [q.x, 1, q.z]; let open = 0; yield () => me.inside; G.go(function* () { yield 2; let i = 0; while (!open && !S.over) { const near_ = G.dist(q) < 2.4; for (let k = 0; k < 3 + i % 3; k++) G.snd('grain', P, { g: near_ ? .9 : .6, r: 1.3, d: k * .16 }); me.shk = 1; i++; yield near_ ? 1.8 : 3.4; if (i === 5) yield 2.5; } }); yield 3; G.say(['There. In the corner. Or in the next room.', 'Là. Dans le coin. Ou dans la pièce d’à côté.']); G.use([me.o.x, 1, me.o.z], ['Look into the jar', 'Regarder dans la jarre'], () => { G.snd('jar', [me.o.x, 1, me.o.z], { g: .5 }); G.say(['Empty. It scratches again. Not here.', 'Vide. Ça gratte encore. Pas ici.']); }, { k: 0, r: 1.8 }); G.use(P, ['Lift the lid', 'Soulever le couvercle'], () => { open = 1; }, { k: 0, r: 1.8 }); yield () => open; me.shk = 0; G.hold(2.6); G.snd('stone', P, { g: .5 }); G.face(P, 4, 2); me.lid.visible = false; yield 2.4; G.say(['It has stopped. The jar is empty. On the inside there are scratches, up to the rim.', 'Ça s’est arrêté. La jarre est vide. À l’intérieur, il y a des griffures, jusqu’au bord.']); yield 6.5; G.snd('gust', P, { g: .5 }); G.gust(.6); G.say(['Cold air. The jar has no bottom. A shaft goes down there, with steps in it.', 'De l’air froid. La jarre n’a pas de fond. Un puits descend, avec des marches.']); yield 6.5; G.snd('in', [q.x, -.5, q.z], { g: 1.1, wet: .8 }); G.hum('heart', .4, null, 260); yield 1.6; G.say(['From below a voice, very low: “Is it still up there?”', 'D’en bas, une voix, très basse : « C’est encore là-haut ? »']); yield 5; const a = yield G.ask(['Down there many people are breathing.', 'En bas, beaucoup de gens respirent.'], [['“No. You can come up.”', '« Non. Vous pouvez remonter. »'], ['“What?”', '« Quoi ? »'], ['Put the lid back on', 'Remettre le couvercle']]); if (a === 1) { yield 1.5; G.snd('grain', [q.x, -1, q.z], { g: .6 }); yield 1.5; } G.end([0, 3, 4][a], [['Forty people came up, one after the other. None of them looked at him. They all looked at the roof. They gave everything they had for one night beside your fires.', 'Quarante personnes sont remontées, l’une après l’autre. Aucune ne l’a regardé. Elles regardaient toutes le toit. Elles ont donné tout ce qu’elles avaient pour une nuit près de tes feux.'], ['Nobody answered. Then somebody down there put a stone on the opening, from below. In the evening a sack of flour lay in front of your tent.', 'Personne n’a répondu. Puis, en bas, quelqu’un a refermé l’ouverture avec une pierre. Le soir, il y avait un sac de farine devant ta tente.'], ['He put a stone on the lid. When you passed again the stone lay beside it, and the village was as clean as before.', 'Il a posé une pierre sur le couvercle. Quand vous êtes repassés, la pierre était à côté, et le village était aussi propre qu’avant.']][a]); },
  tick(G, me) { me.lid.rotation.y = me.shk ? Math.sin(G.S.t * 31) * .12 : 0; me.lid.position.y = 1.22 + (me.shk ? Math.abs(Math.sin(G.S.t * 23)) * .02 : 0); if (me.shk && (me.shk -= .02) < .3) me.shk = 0; } });

/* 9. a wall that hums */
hut('hum', { t: ['The wall that hums', 'Le mur qui bourdonne'], i: ['The village has walled up the window of this house. They say it speaks.', 'Le village a muré la fenêtre de cette maison. On dit qu’elle parle.'], fire: 0, nobed: 0,
  build(G, me, A) { const L = G.L, S = []; for (let j = 1; j < L.d - 1; j++) for (let i = 1; i < L.w - 1; i++) if (/[.xyb]/.test(L.ch(0, i, j)) && Math.hypot(i + .5 - A.x.x, j + .5 - A.x.z) < 3) for (const [a, b] of [[0, -1], [-1, 0], [1, 0]]) if (L.ch(0, i + a, j + b) === '#') S.push({ x: i + .5 + a * .5, z: j + .5 + b * .5, a, b }); const q = me.q = S[A.R(S.length)]; me.P = [q.x, 1.3, q.z]; L.g.box(q.x - q.a * .012, 1.35, q.z - q.b * .012, q.a ? .02 : .86, .86, q.a ? .86 : .02, 'black'); for (let i = 0; i < 8; i++) { const u = -.36 + i * .102, h = rr(.24, .40); L.g.ball(q.x - q.a * .035 + (q.b ? u : 0), 1.74 - h, q.z - q.b * .035 + (q.a ? u : 0), q.a ? .035 : .058, h, q.b ? .035 : .058, 'wax', 10); } me.lid = G.obj(o => o.box(0, 0, 0, q.a ? .05 : .95, .95, q.a ? .95 : .05, 'plank'), q.x - q.a * .06, 1.35, q.z - q.b * .06); },
  *run(G, me, A) { const S = G.S; let open = 0, n = 0; yield () => me.inside; yield .8; G.say(['It is true. The house speaks. One tone, very deep, and it never breathes in.', 'C’est vrai. La maison parle. Un seul son, très grave, et elle ne reprend jamais son souffle.']); G.go(function* () { while (!S.over) { const d = G.dist({ x: me.q.x, z: me.q.z }); G.hum('bees', (open ? .5 : .30) / (1 + d * .25), me.P, open ? 0 : 600 + 900 / (1 + d)); if (!open && d < 1.6 && !me.w) { me.w = 1; G.shake(.2); G.say(['The wall is warm. It trembles a little under his hand.', 'Le mur est chaud. Il tremble un peu sous sa main.']); } yield .2; } });
    G.use(me.P, ['Lift the board off', 'Enlever la planche'], () => { open = 1; }, { k: 0, r: 1.8 }); yield () => open; G.snd('creak', me.P, { g: 1 }); me.lid.visible = false; G.shake(.6); for (let i = 0; i < 40; i++) S.fx.push({ k: 4, x: me.P[0] + rr(-.4, .4), y: me.P[1] + rr(-.4, .4), z: me.P[2] + rr(-.4, .4), s: .012, r: 0, t: 0, L: rr(6, 14), vx: rr(-.35, .35), vy: rr(-.2, .3), vz: rr(-.35, .35), g: 0, gr: 0, c: [.05, .035, .01], a: 1 }); yield .8; G.say(['Bees. Thousands. The whole wall is full of honey, from the floor to the roof.', 'Des abeilles. Des milliers. Tout le mur est plein de miel, du sol jusqu’au toit.']); yield 6; G.say(['Behind the combs stands something upright, as tall as a man. They have closed it in with wax.', 'Derrière les rayons, il y a quelque chose debout, de la taille d’un homme. Elles l’ont enfermé dans la cire.']); yield 6.5; const a = yield G.ask(['The tone does not change.', 'Le son ne change pas.'], [['Take honey from the front, and touch nothing behind it', 'Prendre du miel devant, sans rien toucher derrière'], ['Scrape the wax away', 'Gratter la cire'], ['Put the board back', 'Remettre la planche']]);
    if (a === 1) { G.hum('bees', 1, S.eye); G.shake(1.5); G.speed(2.6); yield 1.2; G.end(4, ['He got as far as a sleeve. Then the tone changed, and he ran. They followed him down to the river. In the evening the wax was closed again, without a gap.', 'Il est arrivé jusqu’à une manche. Puis le son a changé, et il a couru. Elles l’ont suivi jusqu’à la rivière. Le soir, la cire était refermée, sans une fente.']); return; } G.end(a ? 2 : 0, a ? ['He nailed the board down again. Nobody in the village asked him what he had seen. They only asked whether it was still standing.', 'Il a recloué la planche. Au village, personne ne lui a demandé ce qu’il avait vu. Ils ont seulement demandé si c’était toujours debout.'] : ['Eleven jars. Your wounded slept that night. {me} did not say what stands behind the honey, and nobody asked.', 'Onze jarres. Cette nuit-là, tes blessés ont dormi. {me} n’a pas dit ce qu’il y a derrière le miel, et personne ne l’a demandé.']); } });

/* 10. four guests in the snow. One of them lies */
hut('inn', { t: ['Four guests', 'Quatre voyageurs'], i: ['Your messenger lies in the stable, under a blanket. Four travellers sat with him last night. One of them is lying.', 'Ton messager est couché dans l’étable, sous une couverture. Quatre voyageurs étaient avec lui hier soir. L’un d’eux ment.'], fire: 1.4, sky: 'snow', looks: [3, 6], plan: [0, 2, 4],
  who: [['the merchant', 'le marchand', ['tunic', 'fur', 'furcol'], ['#6a4a2c', '#8a6a44']], ['the shepherd', 'le berger', ['quilt', 'hood'], ['#6f6a58', '#4c463a']], ['the scribe', 'le scribe', ['tunic', 'wrap'], ['#5a6470', '#a09a88']], ['the smith', 'le forgeron', ['tunic', 'hood'], ['#4a3830', '#2f2a28']]],
  /* what each one says and what one finds if one looks: only one pair does not go together */
  says: [[['“I have been sitting by the fire since noon.”', '« Je suis près du feu depuis midi. »'], ['His boots are dry, his cup is empty.', 'Ses bottes sont sèches, son bol est vide.'], ['There is snow in the folds of his boots.', 'Il y a de la neige dans les plis de ses bottes.']], [['“I cannot read. What would I do with letters?”', '« Je ne sais pas lire. Que ferais-je de lettres ? »'], ['He signs with a single stroke. His thumb shakes.', 'Il signe d’un trait. Son pouce tremble.'], ['He has corrected a spelling mistake on his travel pass.', 'Sur son laissez-passer, il a corrigé une faute d’orthographe.']], [['“My knife? I lost it at the last bridge.”', '« Mon couteau ? Je l’ai perdu au dernier pont. »'], ['His sheath is empty, and old dust lies in it.', 'Son étui est vide, plein de vieille poussière.'], ['His sheath is empty, but it is still wet inside.', 'Son étui est vide, mais encore humide à l’intérieur.']], [['“I come from the south. I know nobody here.”', '« Je viens du sud. Je ne connais personne ici. »'], ['On his cloak sticks red dust, as in the south.', 'Sur son manteau, de la poussière rouge, comme dans le sud.'], ['The innkeeper puts his bowl in front of him without having asked.', 'L’aubergiste pose son bol devant lui sans lui avoir rien demandé.']]],
  build(G, me, A) { const E = HUT.inn; me.bad = A.R(4); me.sh = [0, 1, 2, 3].sort((a, b) => (a * 5 + A.R(7)) % 7 - (b * 5 + 2) % 7); const c = [A.y, A.t, A.h], P = [[A.t.x - 1.05, A.t.z], [A.t.x + 1.05, A.t.z], [A.h.x + .95, A.h.z + .3], [A.y.x, A.y.z]]; me.m = P.map(([x, z], i) => { if (!G.L.free(x, z, 0, .25)) { for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1], [1, -1], [-1, 1]]) if (G.L.free(x + a, z + b, 0, .25)) { x += a; z += b; break; } } const w = E.who[i]; return G.man(G.wear(w[2], w[3]), [x, 0, z], Math.atan2(A.h.x - x, A.h.z - z), i % 3 === 2 ? 'low' : 'stand'); }); },
  *run(G, me, A) { const S = G.S, E = HUT.inn; let seen = 0; yield () => me.inside; yield .8; G.say(['Four faces turn round. One a little too slowly.', 'Quatre visages se tournent. Un, un peu trop lentement.']); me.m.forEach((m, i) => { m.to = Math.atan2(S.x - m.x, S.z - m.z); const q = E.says[me.sh[i]], w = E.who[i]; G.use(m.P, [`Question ${w[0]}`, `Interroger ${w[1]}`], u => G.go(function* () { u.on = 0; m.to = Math.atan2(S.x - m.x, S.z - m.z); G.snd('pers', m.P, { i: [0, 2, 3, 6][i], g: .5, r: [.95, 1.08, 1, .88][i] }); G.say(q[0]); yield 4.4; G.say(i === me.bad ? q[2] : q[1]); seen |= 1 << i; yield 4.2; u.on = 1; }), { k: 0, r: 1.7, a: .5, keep: 1 }); }); yield () => seen === 15; yield 5; const a = yield G.ask(['He has heard all four. One thing did not fit.', 'Il les a entendus tous les quatre. Une chose ne collait pas.'], E.who.map(w => [w[0][0].toUpperCase() + w[0].slice(1), w[1][0].toUpperCase() + w[1].slice(1)])); const good = a === me.bad, m = me.m[a]; G.face(m.P, 4, 2); G.snd('wood', m.P, { g: .8 }); yield 1.4; G.end(good ? 0 : 4, good ? ['He put your letters on the table without a word. Then he looked at the door, as if somebody should have come for him long ago.', 'Il a posé tes lettres sur la table sans un mot. Puis il a regardé la porte, comme si on aurait dû venir le chercher depuis longtemps.'] : ['In the morning one of the others was gone, and the letters with him. The snow around the house was untouched.', 'Le matin, l’un des autres avait disparu, et les lettres avec lui. Autour de la maison, la neige était intacte.']); } });

/* ---------- second group (SPOILERS) ---------- */
/* a rope bridge over a gorge. The wind comes in gusts, and somebody comes the other way */
PLACES.bridge = { title: ['The other end', 'L’autre bout'], intro: ['A rope bridge, thirty steps long. Nobody knows how old it is. {me} goes first.', 'Un pont de corde, trente pas de long. Personne ne connaît son âge. {me} passe le premier.'], sky: 'night', ground: 0, fog: .02, haze: [.020, .028, .046], echo: [2.6, .5, .6], yaw: 0, amb: [.30, .40, .62], ambV: 1.0, env: .2, sun: { c: [.45, .58, .9], v: .6 }, motes: 0, torchV: 13,
  floors: [{ y: 0, h: 3, wall: 'stone', floor: 'earth', out: 'earth', top: 'none', map: ['     ,,,,,', '     ,,N,,', '     ,,,,,', '     ,,,,,', ...Array(21).fill('       _'), '     ,,,,,', '     ,,,,,', '     ,,@,,', '     ,,,,,'] }],
  rise(x, z) { const t = Math.max(0, Math.min(1, (z - 4) / 21)); return -1.7 * 4 * t * (1 - t); },
  build(G) { const me = this, g = G.L.g, R = [3, .16, [.17, .15, .14], .95, 1.5, 1]; for (const [z, s] of [[4, 1], [25, -1]]) { s > 0 ? g.sheet([-26, -40, z], [67, 0, 0], [0, 40, 0], 26, 16, [3, .16, [.17, .15, .14], .95, 0, 1], p => .25 + .75 * Math.max(0, 1 + p[1] / 26)) : g.sheet([41, -40, z], [-67, 0, 0], [0, 40, 0], 26, 16, [3, .16, [.17, .15, .14], .95, 0, 1], p => .25 + .75 * Math.max(0, 1 + p[1] / 26)); } g.sheet([-26, -.03, 4], [67, 0, 0], [0, 0, -40], 22, 12, [10, .5, [.17, .14, .11], 1, 0], .8); g.sheet([-26, -.03, 65], [67, 0, 0], [0, 0, -40], 22, 12, [10, .5, [.17, .14, .11], 1, 0], .8);
    G.five(7.5 - .62, 1.2, 25.5, 0, 1); for (const z of [3.6, 25.4]) for (const s of [-.62, .62]) { g.beam([7.5 + s, -.3, z], [7.5 + s, 1.55, z], .10, 'log', .09); } /* planks and ropes hang on one thing that swings */ me.gone = {}; me.o = G.obj(o => { for (let i = 0; i < 62; i++) { const z = 4.15 + i * .34; if ([17, 18, 31, 44].includes(i)) continue; const y = me.rise(0, z); o.box((i * 7 % 5 - 2) * .012, y - .03, z, .88 + (i * 5 % 4) * .02, .045, .25, i % 3 ? 'grey' : 'plank', (i * 13 % 7 - 3) * .012); } for (const s of [-.52, .52]) { let p = null, q = null; for (let i = 0; i <= 28; i++) { const z = 4 + i * .75, a = [s, me.rise(0, z) + 1.0, z], b = [s * .86, me.rise(0, z) - .06, z]; if (p) { o.beam(p, a, .022, 'linen', .022, 6); o.beam(q, b, .026, 'linen', .026, 6); } if (i % 2 === 0) o.beam(a, b, .012, 'linen', .012, 5); p = a; q = b; } } }, 7.5, 0, 0); me.o.frustumCulled = false; for (let i = 0; i < 7; i++) G.heap({ x: 5.4 + (i * 37 % 40) / 10, y: 0, z: i < 4 ? .6 + i * .3 : 27.8 + i * .1, k: 0 }, .5, .3, 'rock', 4); },
  *run(G) {
    const me = this, S = G.S; let slip = 0; me.force = 0; G.hum('storm', .16, null, 1600); G.hum('water', .10, [7.5, -14, 14], 700); yield 1.4; G.say(['Far below there is water. One can hear it, but not see it.', 'Tout en bas, il y a de l’eau. On l’entend, mais on ne la voit pas.']); yield () => S.z < 24; let told = 0;
    G.go(function* () { yield 3; while (!S.over) { G.snd('gust', G.ahead(5, 1, 6), { g: 1.2 }); yield .5; if (!told) { told = 1; G.say(['When the wind comes: stand still and hold on.', 'Quand le vent arrive : s’arrêter et se tenir.']); } yield .9; me.force = 1; const t = S.t + 2.6; while (S.t < t && !S.over) { G.snd('rope', G.ahead(rr(-2, 4), .2), { g: .5 }); if (S.v > .35 && S.z > 4.6 && S.z < 24.4) { slip++; G.snd('break', G.ahead(.2, -1.4), { g: 1.2 }); G.shake(1.6); G.hold(1.1); S.y -= .35; for (let i = 0; i < 4; i++) S.fx.push({ k: 0, x: S.x + rr(-.3, .3), y: S.y, z: S.z, s: .1, r: 0, t: 0, L: 2, vx: rr(-.4, .4), vy: -.5, vz: rr(-.4, .4), g: 5, gr: .2, c: [.3, .22, .15], a: 1 }); if (slip >= 3) { yield .3; G.S.p.drop = 1; G.snd('out', null, { g: 1 }); yield .5; G.end(4, ['A rope caught his leg. He hung there until morning. He says that the planks creaked above him all night, from one end to the other and back.', 'Une corde lui a attrapé la jambe. Il est resté pendu jusqu’au matin. Il dit que les planches ont grincé au-dessus de lui toute la nuit, d’un bout à l’autre, puis dans l’autre sens.']); return; } yield 1; } yield .2; } me.force = 0; yield rr(5, 8); } });
    yield () => S.z < 20.5; const m = me.m = G.man(G.wear(['quilt', 'hood', 'cloak'], ['#4a4440', '#2f2b2a']), [7.5, 0, 1.6], 0, 'stand', { block: 0 }); m.lamp = G.lamp([7.5, 1, 1.6], { v: 1, s: .06 }); m.snd = 'plank'; yield 1.2; G.say(['A light. On the other side.', 'Une lumière. De l’autre côté.']); yield 2; m.walk([{ x: 7.5, z: 4 }, { x: 7.5, z: 10.2 }], 1.0); yield () => !m.path; yield () => S.z < m.z + 4.6; m.play('ready'); G.snd('pers', m.P, { i: 0, g: 1 }); yield 1; G.say(['Two men in the middle of one bridge. Neither can turn round.', 'Deux hommes au milieu d’un seul pont. Aucun des deux ne peut faire demi-tour.']); yield 4.6;
    const a = yield G.ask(['A messenger of the other side. His lamp is trembling. “Turn round,” he says. “It is behind me.”', 'Un messager de l’autre camp. Sa lampe tremble. « Fais demi-tour, dit-il. C’est derrière moi. »'], [['“What is?”', '« Quoi ? »'], ['“First the bag.”', '« D’abord le sac. »']]); G.say(a ? ['He does not even look at the bag. Then the wind comes.', 'Il ne regarde même pas le sac. Puis le vent arrive.'] : ['He opens his mouth. Then the wind comes.', 'Il ouvre la bouche. Puis le vent arrive.']); yield 1.6; me.force = 2.2; G.snd('gust', G.ahead(3, 1, 4), { g: 1.6 }); yield 1.2; G.snd('break', m.P, { g: 1.5 }); G.shake(1.4); m.play('low'); m.y = me.rise(7.5, m.z) - 1.15; m.fell = 1; G.snd('shiver', m.P, { g: 1 }); let ok = 0; G.use([m.x, m.y + 1.4, m.z], ['Grab his hand!', 'Attraper sa main !'], () => { ok = 1; }, { k: 0, r: 2.1 }); G.say(['He hangs on by one hand!', 'Il ne tient plus que d’une main !']); const t = S.t + 9; me.force = .6; yield () => ok || S.t > t; if (!ok) { m.v = 0; for (let i = 0; i < 14; i++) { m.y -= .1 + i * .08; yield .03; } m.gone(); yield 1.1; G.snd('plunge', [7.5, -10, m.z], { g: 1 }); yield 1.5; G.end(3, ['His bag had stayed in the ropes. In the evening the lamp on the far side was lit again.', 'Son sac était resté dans les cordes. Le soir, la lampe s’est rallumée de l’autre côté.']); return; }
    G.hold(4); G.snd('in', null, { g: 1 }); for (let i = 0; i < 16; i++) { m.y += (me.rise(7.5, m.z) - m.y) * .2; S.pitch = -.35 + i * .02; yield .06; } m.fell = 0; m.play('stand'); G.shake(.5); yield 1.2; me.force = 0; G.say(['The wind drops. It is quite still.', 'Le vent tombe. Plus un bruit.']); yield 5; G.hum('heart', .4, null, 260); for (let i = 0; i < 6; i++) { G.snd('plank', [7.5, me.rise(0, m.z) , m.z - 9 + i * 1.3], { g: .5 + i * .14, r: .72 }); if (i === 2) G.say(['Behind him the planks creak. There is nobody.', 'Derrière lui, les planches grincent. Il n’y a personne.']); if (i > 3) G.shake(.2); yield 1.05; } m.to = PI; yield 1.6; G.say(['“Run,” he says.', '« Cours », dit-il.']); yield 2.4; G.end(0, ['He never said what it was. But as soon as both were across he cut the ropes himself. He left the bag lying there.', 'Il n’a jamais dit ce que c’était. Mais une fois de l’autre côté, il a coupé les cordes lui-même. Il a laissé le sac par terre.']);
  }, tick(G, dt) { const S = G.S, on = S.z > 4 && S.z < 25; this.g = this.g || 0; const s = Math.sin(S.t * 1.9) * (.02 + .10 * this.g) + Math.sin(S.t * 3.1) * .03 * this.g; this.g += ((this.force || 0) - this.g) * Math.min(1, dt * 1.6); this.o.position.x = 7.5 + s * 1.6; this.o.rotation.z = -s * .5; if (on) { S.roll = -s * .9; if (!(S.v > .2)) S.x += (7.5 + s * 1.6 - S.x) * Math.min(1, dt * 4); } else S.roll = (S.roll || 0) * .9; if (this.m && this.m.on && !this.m.fell) { this.m.y = this.rise(0, this.m.z); if (this.m.z > 4) this.m.x = 7.5 + s * 1.6; } if (this.drop) S.y -= dt * 6; } };

/* a hall of empty armours. One of them is not empty */
PLACES.armour = { title: ['Forty suits of armour', 'Quarante armures'], intro: ['The door is not locked. Inside they stand in rows, each on its wooden stand, and wait.', 'La porte n’est pas fermée à clé. Dedans, elles sont alignées, chacune sur son support en bois, et elles attendent.'], fog: .055, haze: [.012, .012, .014], echo: [2.2, .5, .7], yaw: 0, amb: [.10, .12, .17], ambV: .4, torchV: 13,
  floors: [{ y: 0, h: 3.4, wall: 'stone', floor: 'slab', top: 'plank', map: ['###############', '#......L......#', '#.............#', '#..P.......P..#', '#.............#', '#.............#', '#.............#', '#..P.......P..#', '#.............#', '#.............#', '#.............#', '#..P.......P..#', '#.............#', '#.............#', '#......@......#', '#######D#######'] }],
  build(G) { const me = this, K1 = [['mail', 'cone'], ['scale', 'cone'], ['mail', 'kettle'], ['quilt', 'cone'], ['scale', 'wrap']], C = [['#5d5a54', '#3a3a3c'], ['#6b6047', '#40382c'], ['#54585a', '#4a2f28']]; for (const q of G.all('P')) G.pillar(q, 3.4, .32, 'stone'); me.rows = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const x = [2.2, 3.9, 5.2, 6.3, 8.7, 9.8, 11.1, 12.8][i], z = 2.9 + j * 2.35, [w, h] = K1[(i * 3 + j * 5) % 5]; me.rows.push({ x, z }); G.man(G.wear([w, h, ...(i % 3 ? [] : ['cloak'])], C[(i + j) % 3], 1), [x, 0, z], 0, 'stand', { sp: 0, f: 6, seed: .5, k: 0 }); G.L.g.beam([x, 0, z - .16], [x, 1.35, z - .16], .025, 'log'); G.L.g.box(x, .02, z - .1, .5, .04, .5, 'log'); }
    me.d = G.L.doors[0]; const L = G.pt('L'); G.table(L, 1.2, .6, .75); G.oil(L.x + .4, .75, L.z, .35); me.book = G.obj(o => o.box(0, .03, 0, .34, .05, .26, 'paper'), L.x - .1, .75, L.z); },
  *run(G) { const me = this, S = G.S, W = G.wear(['scale', 'kettle', 'cloak'], ['#5d5a54', '#5e1c18'], 1); me.d.a = me.d.to = 0; S.yaw = 0; yield 1.4; G.say(['Forty. Five rows of eight. No dust on them.', 'Quarante. Cinq rangées de huit. Pas un grain de poussière.']); yield () => S.z < 11.5; me.d.lock = 1; G.snd('latch', me.d ? [me.d.x, 1, me.d.z] : null, { g: 1.1 }); yield 1.2; G.say(['Behind him the latch falls.', 'Derrière lui, le loquet retombe.']); const m = G.man(W, [10.45, 0, 3.6], 0, 'stand', { sp: 0, f: 6, seed: .5 }); let near_ = 0, hops = 0, told = 0; const seen = () => { const d = Math.hypot(m.x - S.x, m.z - S.z), a = Math.atan2(-(m.x - S.x), -(m.z - S.z)) - S.yaw, b = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); return b < .62; };
    /* he only moves when nobody looks, and stands somewhere else in the rows each time, always nearer */
    G.go(function* () { yield 6; while (!me.done && !S.over) { yield () => !seen() && !me.done; yield rr(.6, 1.4); if (seen() || me.done) continue; const d0 = Math.hypot(m.x - S.x, m.z - S.z), want = Math.max(1.5, d0 * .62), L = []; for (let i = 0; i < 60; i++) { const a = S.yaw + PI + rr(-1.9, 1.9), x = S.x - Math.sin(a) * want, z = S.z - Math.cos(a) * want; if (x > 1.4 && x < 13.6 && z > 1.4 && z < 13.6 && me.rows.every(q => Math.hypot(q.x - x, q.z - z) > .62) && G.L.free(x, z, 0, .3)) L.push([x, z]); } const q = L[0]; if (!q) { yield 1; continue; } for (let i = 0; i < 3; i++) G.snd('chain', [m.x + (q[0] - m.x) * i / 2, .8, m.z + (q[1] - m.z) * i / 2], { g: .3, r: 1.6, d: i * .28 }), G.snd('step', [m.x + (q[0] - m.x) * i / 2, 0, m.z + (q[1] - m.z) * i / 2], { g: .7, d: i * .3 }); m.x = q[0]; m.z = q[1]; m.yaw = Math.atan2(S.x - m.x, S.z - m.z) + rr(-.2, .2); if (m.block) { m.block.x = m.x; m.block.z = m.z; } hops++; near_ = want; yield 1.4; if (hops === 1) G.say(['Iron. Behind him.', 'Du fer. Derrière lui.']); if (hops === 3 && !told) { told = 1; G.say(['He counts again. Forty-one.', 'Il recompte. Quarante et une.']); } if (hops > 4 && want < 1.8 && !me.nod) { me.nod = 1; G.snd('out', [m.x, 1.5, m.z], { g: .9 }); G.hum('heart', .4, null, 260); } yield rr(1.5, 3.5); } });
    G.use('L', ['Open the book', 'Ouvrir le livre'], () => { me.read = 1; G.say(['Forty names, forty measurements. Shoulder, arm, height.', 'Quarante noms, quarante mesures. Épaule, bras, taille.']); }, { h: .8, r: 1.8 }); yield () => me.read; yield 5.4; G.say(['There is a forty-first line. The ink is still wet: {me}. The measurements are right.', 'Il y a une quarante et unième ligne. L’encre est encore fraîche : {me}. Les mesures sont justes.']); yield 6.5; me.done = 1; G.hum('heart', .5, null, 260); m.x = S.x + Math.sin(S.yaw) * 1.3; m.z = S.z + Math.cos(S.yaw) * 1.3; if (!G.L.free(m.x, m.z, 0, .2)) { m.x = 7.5; m.z = S.z + 1.35; } if (m.block) { m.block.x = m.x; m.block.z = m.z; } m.yaw = Math.atan2(S.x - m.x, S.z - m.z); G.snd('chain', [m.x, .8, m.z], { g: 1, r: 1.3 }); G.snd('step', [m.x, 0, m.z], { g: 1, d: .3 }); G.snd('out', [m.x, 1.5, m.z], { g: 1.2, d: 1 }); const t = S.t + 10; yield () => seen() || S.t > t; if (!seen()) G.face([m.x, 1.5, m.z], 5, 1.4); G.shake(2); G.snd('in', null, { g: 1.3 }); yield 2.6; G.say(['One of them stands right behind him. It is empty. It is exactly his size.', 'L’une d’elles est juste derrière lui. Elle est vide. Elle est exactement à sa taille.']); yield 6;
    const a = yield G.ask(['It has a wooden stand, like all the others. The stand is new.', 'Elle a un support en bois, comme toutes les autres. Le support est neuf.'], [['Take it along', 'L’emporter'], ['Take the good iron, and not this one', 'Prendre le bon fer, mais pas celle-ci'], ['Leave everything and go', 'Tout laisser et partir']]); G.end([0, 3, 2][a], [['It fits him as if it had been made for him. In the morning a shield leaned against his tent. That fits as well.', 'Elle lui va comme si on l’avait faite pour lui. Au matin, un bouclier était posé contre sa tente. Il lui va aussi.'], ['Iron for two hundred blades. When your men carried out the stands they counted along. Forty-one.', 'Du fer pour deux cents lames. En sortant les supports, tes hommes ont compté. Quarante et un.'], ['At the door he looked back. The new stand was empty.', 'À la porte, il s’est retourné. Le support neuf était vide.']][a]); } };

/* a camp in the night that is his own. Only it is not */
PLACES.copy = { title: ['Your own camp', 'Ton propre camp'], intro: ['Fires in the valley. Your flag, your tents. But your camp lies behind {me}, two hours away.', 'Des feux dans la vallée. Ton drapeau, tes tentes. Mais ton camp est derrière {me}, à deux heures de marche.'], sky: 'night', fog: .022, haze: [.018, .024, .040], echo: [.5, .4, .25], yaw: 0, amb: [.26, .34, .56], ambV: .9, env: .15, sun: { c: [.42, .54, .85], v: .4 }, torchV: 9,
  floors: [{ y: 0, h: 2.6, wall: 'grey', floor: 'earth', out: 'earth', parapet: -.7, map: ['##############################', ...Array(26).fill('#,,,,,,,,,,,,,,,,,,,,,,,,,,,,#'), '#,,,,,,,,,,,,,,,,,,,,,,,,,,,,#', '#############,,,##############', '            ,,,,,             ', '            ,,,,,             ', '            ,,@,,             '] }],
  build(G) { const me = this, L = [[6, 7], [11, 5], [18.5, 5], [24, 8], [5, 13], [25, 14], [6, 20], [23.5, 20], [10.5, 23], [19.5, 23]]; for (const [i, [x, z]] of L.entries()) G.tent(x, z, 1.7 + (i % 3) * .15, 2.3, i % 4 ? 'linen' : 'cloth', i); /* the big tent, open to the south */ G.L.g.box(14.5, 1.25, 7.6, 4.4, .05, .05, 'log'); for (const [x, z] of [[12.4, 7.6], [16.6, 7.6], [12.4, 11], [16.6, 11]]) G.L.g.beam([x, 0, z], [x, 2.5, z], .05, 'log'); for (const [o, u, v] of [[[12.4, 0, 7.6], [4.2, 0, 0], [0, 2.4, 0]], [[12.4, 0, 11], [0, 0, -3.4], [0, 2.4, 0]], [[16.6, 0, 7.6], [0, 0, 3.4], [0, 2.4, 0]], [[12.3, 2.4, 11.1], [4.4, 0, 0], [0, .35, -3.6]]]) G.L.g.sheet(o, u, v, 8, 6, [14, 3.2, [.36, .10, .07], 1, .05], .85); G.block(14.5, 7.6, 2.2, .1); G.block(12.4, 9.3, .1, 1.8); G.block(16.6, 9.3, .1, 1.8); const T = { x: 14.5, y: 0, z: 8.9, k: 0 }; me.T = T; G.table(T, 1.8, .9, .74); G.L.g.box(14.5, .75, 8.9, 1.3, .02, .7, 'paper'); G.oil(15.2, .74, 8.7, .7); for (const [x, z] of [[14, 16], [8, 15], [21, 16.5]]) G.hearth({ x, y: 0, z, k: 0 }, 1.1); G.L.g.beam([14.5, 0, 19.2], [14.5, 5.2, 19.2], .06, 'log'); G.curtain(15.1, 3.6, 19.2, 1.2, 1.5, 0, 'blue').w = .22; G.block(14.5, 19.2, .1, .1); },
  *run(G) { const me = this, S = G.S, mk = (x, z, y, c, o) => G.man(['levy', S.o.look || 'you'], [x, 0, z], y, c || 'stand', o); const ring = [[14, 16, 5, 1.5], [8, 15, 4, 1.45], [21, 16.5, 4, 1.5]]; me.men = []; for (const [x, z, n, r] of ring) for (let i = 0; i < n; i++) { const a = i / n * TAU + x; me.men.push(mk(x + Math.sin(a) * r, z + Math.cos(a) * r, a + PI, i % 2 ? 'low' : 'stand')); } G.hum('wind', .05); const capt = G.man(G.wear(['mail', 'cone', 'cloak'], ['#6b6860', '#7a2a20']), [13.2, 0, 13], 0, 'stand'); yield 1.4; G.say(['The same rope is missing on the third tent. Somebody has looked very closely.', 'À la troisième tente, il manque la même corde. Quelqu’un a regardé de très près.']); yield () => S.z < 26; G.go(function* () { yield () => S.z > 29.2 && !me.plan; G.end(2, ['He did not dare to go further in. From the hill he saw somebody in his cloak come out of the camp and look for him.', 'Il n’a pas osé aller plus loin. De la colline, il a vu quelqu’un avec son manteau sortir du camp et le chercher.']); }); G.snd('pers', [14, 1.5, 16], { i: 0, g: .6 }); yield 1.2;
    yield G.near({ x: 14, z: 16, k: 0 }, 5.2); G.snd('pers', capt.P, { i: 6, g: 1.1 }); capt.to = Math.atan2(S.x - capt.x, S.z - capt.z); yield .5; G.say(['“{me}!” somebody calls.', '« {me} ! » appelle quelqu’un.']); yield 2.4; const dbl = G.man(['levy', S.o.look || 'you'], [20, 0, 13.4], -PI2, 'stand'); dbl.lamp = G.lamp([20, 1, 13.4], { v: 1, s: .06 }); G.snd('pers', dbl.P, { i: 3, g: 1 }); G.shake(.8); yield .4; G.say(['Before he can answer, somebody else does. “Here!” The man with the torch is wearing his cloak.', 'Avant qu’il ait pu répondre, un autre le fait. « Présent ! » L’homme à la torche porte son manteau.']); dbl.walk([{ x: 15.5, z: 13.4 }], 1.2); dbl.snd = 'sand'; yield 6.4; G.snd('pers', capt.P, { i: 2, g: .8 }); G.say(['“Again from the start,” says the captain. “The first watch sleeps, the second yawns, the third is ours.”', '« On recommence, dit le capitaine. La première garde dort, la deuxième bâille, la troisième est à nous. »']); yield 6;
    G.use([me.T.x, .9, me.T.z], ['Look at the plan', 'Regarder le plan'], () => { me.plan = 1; G.snd('cloth', [14.5, .8, 8.9], { g: .5 }); G.say(['Your camp, drawn with every rope. An arrow comes from the river, and beside it: “Tomorrow. Third watch.”', 'Ton camp, dessiné corde par corde. Une flèche vient de la rivière, et à côté : « Demain. Troisième garde. »']); }, { k: 0, r: 1.9 }); yield () => me.plan; yield 5.4; capt.walk([{ x: 14.5, z: 12.2 }], 1.6); G.snd('pers', capt.P, { i: 1, g: 1.1 }); G.face([14.5, 1.5, 12.2], 3, 2.5); yield 2.2; capt.to = Math.atan2(S.x - capt.x, S.z - capt.z); G.say(['The captain stands in the entrance. “And who are you?”', 'Le capitaine est à l’entrée. « Et toi, tu es qui ? »']); yield 3;
    const a = yield G.ask(['Everybody here is somebody from your camp.', 'Ici, chacun est quelqu’un de ton camp.'], [['“{me}.”', '« {me}. »'].map(s => s.replace('{me}', G.me)), ['Say nothing', 'Ne rien dire'], ['Run', 'Courir']]);
    if (a === 2) { G.snd('pers', capt.P, { i: 5, g: 1.3 }); for (const m of me.men) { m.block.on = 0; m.walk({ x: S.x, z: S.z }, 3.1); } G.shake(1); yield 1.6; G.end(5, ['Two men in the same cloak ran out of the camp that night. One of them came home and sat down at your fire. It took you two days to notice.', 'Cette nuit-là, deux hommes avec le même manteau ont couru hors du camp. L’un d’eux est rentré et s’est assis près de ton feu. Il t’a fallu deux jours pour t’en rendre compte.']); return; }
    G.say(a ? ['The captain nods slowly. “Right. He does not say much either.”', 'Le capitaine hoche lentement la tête. « Juste. Lui non plus ne parle pas beaucoup. »'] : ['“We already have one,” says the captain. He looks at him for a long time. “You are better.”', '« On en a déjà un », dit le capitaine. Il le regarde longtemps. « Tu es meilleur. »']); capt.block.on = 0; capt.walk([{ x: 18.4, z: 12.6 }], 1.1); yield 5; G.say(['Slowly now. Out by the same way. The man in his cloak is looking at him.', 'Doucement, maintenant. Ressortir par le même chemin. L’homme au même manteau le regarde.']); G.go(function* () { while (!S.over) { yield 3; dbl.block && (dbl.block.on = 0); if (G.dist(dbl) > 3 && !dbl.path) dbl.walk({ x: S.x, z: S.z - 2.2 }, 1.35); } }); yield () => S.z > 28.4; G.end(0, ['They came the next night, in the third watch, from the river. You were awake. The man in his cloak walked in front. Afterwards nobody found him, neither among the dead nor among the living.', 'Ils sont venus la nuit suivante, à la troisième garde, du côté de la rivière. Vous étiez réveillés. L’homme au même manteau marchait devant. Après, on ne l’a trouvé ni parmi les morts, ni parmi les vivants.']); } };

/* a river ship in the middle of the dunes. The river has gone away, the sand comes in */
PLACES.ship = { title: ['The ship in the sand', 'Le bateau dans le sable'], intro: ['The wind has laid bare a hatch. Below it is a ship. The nearest river is four days away.', 'Le vent a découvert une trappe. En dessous, il y a un bateau. La rivière la plus proche est à quatre jours.'], fog: .055, haze: [.022, .018, .012], echo: [.8, .4, .5], yaw: 0, amb: [.16, .15, .15], ambV: .5, motes: [1, .8, .5],
  floors: [{ y: 0, h: 2.5, wall: 'plank', floor: 'plank', top: 'plank', map: ['  #####  ', ' ##...## ', ' #..C..# ', ' #.....# ', '##.....##', '#.......#', '#k.....j#', '#.......#', '#.......#', '#s.....y#', '#.......#', '#.......#', '#.......#', '##.....##', ' #..x..# ', ' ##...## ', '  #####  '] }, { y: 2.5, h: 2.0, wall: 'plank', floor: 'grey', top: 'plank', map: ['  #####  ', ' ##...## ', ' #.....# ', ' #....o# ', '##....o##', '#.....o.#', '#.......#', '#.......#', '#.......#', '#.......#', '#..o....#', '#..o....#', '#..o....#', '##.o...##', ' #.@...# ', ' ##...## ', '  #####  '] }],
  stairs: [{ x0: 3.5, z0: 9.9, x1: 3.5, z1: 13.9, y0: 0, y1: 2.5, w: .9, k0: 0, k1: 1, open: 1 }, { x0: 6.5, z0: 6.2, x1: 6.5, z1: 2.9, y0: 0, y1: 2.5, w: .9, k0: 0, k1: 1, open: 1 }],
  build(G) { const g = G.L.g, me = this; for (let i = 0; i < 9; i++) { const z = 1.6 + i * 1.75, w = i === 0 || i === 8 ? 1.6 : i === 1 || i === 7 ? 2.4 : 3.4; for (const s of [-1, 1]) { let p = null; for (let k = 0; k <= 6; k++) { const a = k / 6, q = [4.5 + s * (w + .1 - .55 * (1 - Math.sin(a * PI2))), a * 4.4, z]; if (p) g.beam(p, q, .075, 'log', .07, 7); p = q; } } } for (const [x, z] of [[1.4, 7.5], [1.5, 8.5], [7.5, 7.4], [7.4, 10.4], [1.6, 11.6]]) G.jar({ x, y: 0, z, k: 0 }, .8 + (z % 1) * .2, 'pot'); G.sacks(G.pt('k'), 4); G.sacks(G.pt('s'), 3); G.sacks(G.pt('j'), 3, 'reed'); me.lid = G.chest(G.pt('C'), 0, 1); G.table({ x: 2.5, y: 0, z: 4.7, k: 0 }, .9, .6, .7); G.block(6.5, 3.8, .45, .9, 0); me.log = G.obj(o => { o.box(0, .02, 0, .34, .04, .24, 'paper'); }, 2.5, .7, 4.7); /* the sand that has come in already, and the sand that comes */ for (const [x, z, r] of [[4.5, 15.4, 1.5], [2.5, 14.6, 1], [6.6, 14.8, 1.1]]) g.ball(x, -.1, z, r, .75, r, 'sand', 14); me.sand = G.obj(o => { o.sheet([.2, 0, 16.4], [8.6, 0, 0], [0, 0, -16], 18, 30, [7, .45, [.46, .33, .185], 1, .10], 1); }, 0, -.4, 0); me.beam_ = G.beam({ x: 2.6, y: 5.2, z: 14.4, r: .42, d: [.08, -1, -.05], c: [.7, .85, 1.1], f: .02 }); me.b2 = G.beam({ x: 4.6, y: 5.2, z: 1.8, r: .42, d: [0, -1, .06], c: [0, 0, 0], f: .02 }); me.hatch = G.obj(o => o.box(0, 0, 0, 1, .06, 1, 'plank'), 4.5, 4.44, 1.7); },
  *run(G) { const me = this, S = G.S; S.k = 1; S.y = S.fy = 2.5; G.hum('wind', .06, null, 600); S.p.lean = .085; yield 1.4; G.say(['The deck slopes. Everything here has been leaning to one side for a very long time.', 'Le pont penche. Ici, tout penche du même côté depuis très longtemps.']); yield () => S.k === 0; yield 1; G.say(['In the dried mud on the floor there are footprints. Nineteen men went out. One came back in. His prints end in front of the chest.', 'Dans la boue séchée, il y a des traces de pas. Dix-neuf hommes sont sortis. Un est revenu. Ses traces s’arrêtent devant le coffre.']);
    let took = 0; G.use([2.5, .9, 4.7], ['Read the log', 'Lire le journal de bord'], () => { me.read = 1; G.go(function* () { G.say(['“Day nine. The river was knee-deep this morning. This evening one can walk across it.”', '« Neuvième jour. Ce matin, la rivière arrivait aux genoux. Ce soir, on la traverse à pied. »']); yield 6.5; G.say(['“Day ten. It has gone to the east. We are going after it.”', '« Dixième jour. Elle est partie vers l’est. Nous la suivons. »']); yield 6.5; G.say(['Below, in another hand: “Somebody has to stay with it.”', 'En dessous, d’une autre écriture : « Quelqu’un doit rester avec. »']); }); }, { k: 0, r: 1.7, h: .7 }); G.use('C', ['Open the chest', 'Ouvrir le coffre'], () => { me.op = 1; G.snd('creak', 'C', { g: 1 }); }, { k: 0, r: 1.9, h: .5 }); yield () => me.op || me.read && S.t > 40; yield 2; G.snd('gate', [3.5, 3, 14], { g: 1.3 }); G.snd('sand', [3.5, 3, 14], { g: 1.4, d: .4 }); G.shake(1.4); me.beam_.c = [0, 0, 0]; G.dust(G.ahead(1.6, .7), 16, 1.2); yield .9; G.say(['The hatch has gone. Sand is running down the stairs like water.', 'La trappe a cédé. Le sable descend l’escalier comme de l’eau.']); me.run_ = 1; for (const s of [S.L.stairs[0]]) s.off = 1; S.L.stairs.shift(); G.block(3.5, 11.8, .45, 2, 0); G.hum('drag', .22, [3.5, 1, 12], 2600);
    G.go(function* () { yield 3.6; for (let i = 0; i <= 15; i++) { me.b2.c = [.05 * i, .06 * i, .08 * i]; yield .06; } G.snd('crumb', [4.5, 4, 1.8], { g: .7 }); G.say(['At the bow a thin light falls through the deck.', 'À l’avant, un mince rayon tombe à travers le pont.']); yield 5.5; for (let i = 0; i < 8; i++) { G.snd('plank', [4.5 + rr(-.3, .3), 2.6, 13 - i * 1.4], { g: 1, r: .74 }); G.dust([4.5, 2.3, 13 - i * 1.4], 2, .6); if (i === 2) G.say(['Somebody walks across the deck above him. Towards the light.', 'Quelqu’un marche sur le pont, au-dessus de lui. Vers la lumière.']); yield .95; } }); if (me.op) { G.use('C', ['Take the bag of glass', 'Prendre le sac de verre'], () => { took = 1; G.snd('coin', 'C', { g: .7 }); }, { k: 0, r: 1.9, h: .5 }); } if (me.read || 1) G.use([2.5, .9, 4.7], ['Take the log with him', 'Emporter le journal'], () => { me.log.visible = false; took |= 2; G.snd('cloth', [2.5, .8, 4.7], { g: .5 }); }, { k: 0, r: 1.7, h: .7 });
    G.go(function* () { const t0 = S.t; while (!S.over) { me.h = Math.min(4.2, -.4 + (S.t - t0) * .031); me.sand.position.y = me.h; if (S.k === 0) { S.fast = me.h > .15 ? Math.max(.75, 1.55 - me.h * .7) : 1.55; S.y = Math.max(S.y, Math.max(0, me.h - .25)); } if (S.t - t0 > 14 && !me.w1) { me.w1 = 1; G.say(['The sand is over his ankles.', 'Le sable lui couvre les chevilles.']); } if (me.h > 1.35 && S.k === 0) { G.crouch(-.3); G.shake(1); yield .6; G.end(4, ['They dug for an hour before they found him. He was breathing. He had his ear against the planks and asked them to be quiet.', 'Ils ont creusé pendant une heure avant de le trouver. Il respirait. Il avait l’oreille contre les planches et leur a demandé de se taire.']); return; } yield .1; } });
    yield () => S.k === 1; yield G.near({ x: 4.5, z: 2.4, k: 1 }, 1.6); G.use([4.5, 4, 1.7], ['Push the hatch open', 'Pousser la trappe'], () => { me.out = 1; }, { k: 1, r: 1.8, a: 3 }); yield () => me.out; G.snd('wood', [4.5, 4.4, 1.7], { g: 1.2 }); G.snd('sand', [4.5, 4.4, 1.7], { g: 1.2, d: .2 }); me.hatch.visible = false; me.b2.c = [1.2, 1.3, 1.5]; G.dust([4.5, 4.2, 1.7], 18, 1); S.pitch = .9; yield 1.6; G.end(took & 2 ? 0 : took ? 3 : 2, took & 2 ? ['The log says where the river went: under the dry bed there is still water. The last page has yesterday’s date.', 'Le journal dit où la rivière est partie : sous le lit à sec, il y a encore de l’eau. La dernière page porte la date d’hier.'] : took ? ['Blue glass from the sea, packed in straw. The ship has been lying there for a hundred years. The straw was fresh.', 'Du verre bleu venu de la mer, emballé dans la paille. Le bateau est là depuis cent ans. La paille était fraîche.'] : ['By evening there was only a dune again. In the night they heard oars.', 'Le soir, il n’y avait plus qu’une dune. La nuit, ils ont entendu des rames.']); },
  tick(G, dt) { const S = G.S; S.roll = (this.lean || 0) * Math.cos(S.yaw) + .012 * Math.sin(S.t * .5); if (this.run_ && S.t % .5 < dt) for (let i = 0; i < 2; i++) S.fx.push({ k: 0, x: 3.5 + rr(-.3, .3), y: rr(1, 2.4), z: 12 + rr(-1, 1), s: .25, r: R_() * 6, t: 0, L: 1.4, vx: 0, vy: -1.2, vz: -.3, g: 1, gr: 1, c: [.7, .5, .3], a: .8 }); } };

/* a frozen lake at night. One hears where it carries */
PLACES.lake = { title: ['Across the ice', 'Sur la glace'], intro: ['Out on the lake a lamp has been burning since dusk. Nobody answers. Each step rings: dull ice carries, bright ice does not.', 'Au milieu du lac, une lampe brûle depuis le crépuscule. Personne ne répond. Chaque pas résonne : la glace sourde porte, la glace claire ne porte pas.'], sky: 'night', fog: .020, haze: [.030, .042, .064], echo: [3.0, .6, .5], yaw: 0, amb: [.36, .48, .74], ambV: 1.1, env: .3, sun: { c: [.5, .64, 1], v: .75 }, torchV: 9, motes: [.8, .9, 1],
  floors: [{ y: 0, h: 2.4, wall: 'grey', floor: 'icef', out: 'icef', top: 'none', map: [...Array(34).fill(',,,,,,,,,,,,,,,,,,,,,,,,'), ',,,,,,,,,,,,@,,,,,,,,,,,', ',,,,,,,,,,,,,,,,,,,,,,,,'] }],
  /* how thick it is there: 0 thin .. 1 thick. A winding way leads through */
  way(z) { return 12 + 5.2 * Math.sin(z * .235 + this.ph) + 1.6 * Math.sin(z * .61 + this.ph * 2); },
  thick(x, z) { if (Math.hypot(x - this.way(7.2), z - 7.2) < 2.6) return 1; const d = Math.abs(x - this.way(z)); return Math.max(z > 31.5 || z < 6 ? 1 : 0, Math.max(0, Math.min(1, 1.55 - d * .62))); },
  build(G) { const me = this, L = G.L, g = L.g; me.ph = R_() * .8 - 2.6; /* snow lies where it carries, so that one can see a little of it */ for (let j = 0; j < 34; j++) for (let i = 0; i < 24; i++) { const q = me.thick(i + .5, j + .5); if (q > .5 && (i * 7 + j * 13) % 5 < 3) g.ball(i + .5 + (j % 3) * .1, -.03, j + .5, .34 + .16 * ((i * 3 + j) % 3), .042, .28 + .05 * (j % 3), 'drift', 12); } g.sheet([-40, -.05, 0], [104, 0, 0], [0, 0, -40], 14, 6, [12, .4, [.62, .68, .78], .9, 0], 1); g.sheet([-40, -.03, 76], [104, 0, 0], [0, 0, -40], 14, 6, [12, .4, [.62, .68, .78], .9, 0], 1); for (let i = 0; i < 16; i++) { const x = -4 + i * 2.2 + (i * 7 % 3) * .4, z = i % 2 ? -1.5 - (i % 4) : 37.4 + (i % 3); g.beam([x, 0, z], [x + (i % 3 - 1) * .2, 3 + i % 4 * .6, z], .08, 'log', .03, 6); for (let k = 0; k < 4; k++) g.beam([x, 1.2 + k * .5, z], [x + (k % 2 ? 1 : -1) * .7, 1.8 + k * .5, z + (k % 3 - 1) * .5], .025, 'log', .008, 5); }
    const y = { x: me.way(7.2), z: 7.2 }; me.at = y; g.box(y.x + 1.5, .3, y.z - .5, 1.0, .1, 2.1, 'plank'); for (const s of [-.42, .42]) g.beam([y.x + 1.5 + s, .06, y.z - 1.8], [y.x + 1.5 + s, .06, y.z + .8], .04, 'log'); g.ball(y.x + 1.5, .62, y.z - .5, .46, .34, .8, 'cloth', 10); G.block(y.x + 1.5, y.z - .5, .6, 1.1);
    /* the hole beside it, cut from below */ g.turn(y.x - 1.5, .012, y.z - .3, [[.62, 0], [0, 0]], 'black', 20); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, d = .66 + (i * 7 % 5) * .06; g.box(y.x - 1.5 + Math.sin(a) * d, .04 + (i % 3) * .02, y.z - .3 + Math.cos(a) * d, .10 + (i % 4) * .04, .05, .07, 'ice', a, .3 * (i % 2), .2); } G.block(y.x - 1.5, y.z - .3, .5, .5);
    me.pole = G.obj(o => { o.beam([0, -.05, 0], [.03, 1.55, 0], .022, 'log'); o.beam([.03, 1.5, 0], [.03, 1.5, .24], .014, 'log'); o.box(.03, 1.24, .24, .13, .20, .13, 'iron'); }, y.x, 0, y.z); me.lamp = G.lamp([y.x + .03, 1.30, y.z + .24], { v: 1.3, s: .08 });
    /* what goes along under the ice: only ever a shadow */ me.sh = G.obj(o => { o.ball(0, 0, 0, .46, .002, 1.75, 'black', 18); o.ball(0, 0, 1.9, .16, .002, 1.1, 'black', 12); for (const q of [-1, 1]) o.ball(q * .45, 0, -.75, .34, .002, .13, 'black', 10); }, 0, .026, 0); me.sh.material = new T3.MeshBasicMaterial({ color: new T3.Color(.003, .008, .016), transparent: true, opacity: 0, depthWrite: false }); me.sh.castShadow = false; me.sh.frustumCulled = false; },
  step(G) { const S = G.S, me = this, q = me.thick(S.x, S.z); G.snd('knock', [S.x, 0, S.z], { g: .55, r: .62 + .95 * (1 - q), lp: q > .6 ? 700 : 5200, wet: .3 + .6 * (1 - q) }); if (q < .34 && !G.S.over) { me.c = (me.c || 0) + 1; G.snd('break', [S.x, -.2, S.z], { g: .6 + .25 * me.c, r: .8 }); G.shake(.4 + me.c * .3); const y = S.y, L = []; for (let i = 0; i < 7; i++) { const a = R_() * 6.3, l = rr(.5, 1.6); L.push([Math.sin(a) * l, Math.cos(a) * l]); } G.obj(o => { for (const [a, b] of L) o.beam([a * .08, .012, b * .08], [a, .012, b], .014, 'snow', .003, 4); }, S.x, 0, S.z); if (me.c === 1) G.say(['It cracks. A long white line runs away under his feet.', 'Ça craque. Une longue ligne blanche file sous ses pieds.']); if (me.c === 3) G.say(['Not one more step in this direction.', 'Plus un pas dans cette direction.']); if (me.c > 4) { G.go(function* () { G.S.hold = 1e9; G.snd('break', null, { g: 1.4 }); G.snd('plunge', null, { g: 1.5, d: .15 }); for (let i = 0; i < 12; i++) { S.y -= .13; yield .03; } G.torch(0, 9); yield .5; G.end(4, ['They pulled him out with the shaft of a spear. He says that something pushed him up from below.', 'On l’a tiré de là avec le manche d’une lance. Il dit que quelque chose l’a poussé vers le haut, par en dessous.']); }); } } else if (q > .6) me.c = Math.max(0, (me.c || 0) - .34); },
  *run(G) { const me = this, S = G.S, A = me.at; G.hum('wind', .10, null, 900); G.go(function* () { while (!S.over) { yield rr(5, 11); G.snd('stone', [rr(-20, 40), -2, rr(-10, 30)], { g: .7, r: rr(.5, .8), wet: 1 }); } }); yield 1.5; G.say(['The lake speaks in the night. It is only the cold, they say.', 'Le lac parle, la nuit. Ce n’est que le froid, dit-on.']); yield () => S.z < 28; G.use([0, 0, 0], ['Knock ahead', 'Sonder devant'], () => { const f = [S.x - Math.sin(S.yaw) * 1.7, S.z - Math.cos(S.yaw) * 1.7], q = me.thick(...f); G.snd('knock', [f[0], .1, f[1]], { g: 1.2, r: .6 + 1.05 * (1 - q), lp: q > .6 ? 600 : 6000, wet: .3 + .7 * (1 - q) }); G.spark([f[0], .05, f[1]], 2); if (!me.k1) { me.k1 = 1; G.say(q > .6 ? ['Dull. That carries.', 'Sourd. Ça porte.'] : ['Bright, like a glass. That does not carry.', 'Clair, comme un verre. Ça ne porte pas.']); } }, { k: 0, r: 999, a: 9, keep: 1 });
    G.go(function* () { yield () => S.z < 25; me.go_ = 1; yield 3.2; G.snd('wade', [S.x + 2, -1, S.z], { g: .5, r: .45, lp: 700, wet: .8 }); yield 1.6; if (!me.back) G.say(['Something is moving under the ice. It is long. It goes at his pace.', 'Quelque chose bouge sous la glace. C’est long. Ça avance à son pas.']); }); G.go(function* () { while (!S.over) { yield rr(5, 9); if (me.go_ && me.op > .2) { G.snd('knock', [me.sh.position.x, -.6, me.sh.position.z], { g: .7, r: .42, lp: 600, wet: 1 }); G.shake(.12); } } });
    yield G.near({ x: A.x, z: A.z, k: 0 }, 3.2); S.uses.forEach(u => u.on = 0); me.go_ = 0; yield .7; G.say(['Nobody. A lamp on a pole, a loaded sledge. The footprints end here.', 'Personne. Une lampe sur une perche, un traîneau chargé. Les traces de pas s’arrêtent ici.']); yield 6.5; G.say(['Beside it a hole in the ice, quite round. The splinters lie on top. It was cut from below.', 'À côté, un trou dans la glace, bien rond. Les éclats sont au-dessus. On l’a coupé par en dessous.']); yield 7.5; G.snd('plunge', [A.x - 1.5, -.4, A.z - .3], { g: .8, r: .7 }); G.shake(.4); yield 1.6; const a = yield G.ask(['The water in the hole is still moving.', 'Dans le trou, l’eau bouge encore.'], [['Pull the sledge back to the shore', 'Ramener le traîneau sur la rive'], ['Touch nothing and go back', 'Ne toucher à rien et rentrer']]); me.back = 1; me.go_ = 1; if (!a) G.hum('drag', .10, S.eye, 1800); G.say(['Back, the same way.', 'Retour, par le même chemin.']);
    /* the lamp comes after him, on his own track, whenever he does not look */ const T = []; G.go(function* () { while (!S.over) { T.push([S.x, S.z]); yield .5; } }); G.go(function* () { let n = 0; yield 9; while (!S.over && S.z < 31.5) { const q = me.pole.position; yield () => !G.seen({ x: q.x, z: q.z }, .7, 60)(); yield .5; let j = -1; for (let i = 0; i < T.length; i++) if (Math.hypot(T[i][0] - S.x, T[i][1] - S.z) > (n > 2 ? 4.5 : 7)) j = i; if (j >= 0 && Math.hypot(T[j][0] - q.x, T[j][1] - q.z) > 1.5) { me.lamp.on = 0; G.snd('puff', [q.x, 1.3, q.z], { g: .6 }); yield 1.2; q.x = T[j][0]; q.z = T[j][1]; me.lamp.p = [q.x + .03, 1.30, q.z + .24]; G.snd('knock', [q.x, .1, q.z], { g: .9, r: .8 }); me.lamp.on = 1; n++; if (n === 1) G.say(['Behind him the lamp has gone out. Now it is burning again. Nearer.', 'Derrière lui, la lampe s’est éteinte. Maintenant, elle brûle de nouveau. Plus près.']); if (n === 3) G.say(['It stands on his footprints.', 'Elle est plantée dans ses traces.']); } yield rr(4, 6.5); } });
    yield () => S.z > 31.8; G.end(a ? 3 : 0, a ? ['He had left everything where it was. In the morning the sledge stood in front of your camp. The furs were wet.', 'Il avait tout laissé sur place. Au matin, le traîneau était devant ton camp. Les fourrures étaient mouillées.'] : ['From the shore he looked back. The lamp stood at the last spot where the ice still carries. Then it went out.', 'De la rive, il s’est retourné. La lampe était au dernier endroit où la glace porte encore. Puis elle s’est éteinte.']); },
  tick(G, dt) { const S = G.S, o = this.sh, m = o.material; this.op = this.op || 0; const d = Math.hypot(o.position.x - S.x, o.position.z - S.z), look = G.seen({ x: o.position.x, z: o.position.z }, .45, 9)(); this.eye_ = look ? (this.eye_ || 0) + dt : Math.max(0, (this.eye_ || 0) - dt * .4); if (this.eye_ > 3.4) this.dive = S.t + 7; const want = this.go_ && !(this.dive > S.t) ? 1 : 0; if (!want && this.op < .02) { this.eye_ = 0; const a = S.yaw + (S.t % 2 > 1 ? 2.2 : -2.2); o.position.x = S.x - Math.sin(a) * 6; o.position.z = S.z - Math.cos(a) * 6; } this.op += (want * .62 - this.op) * Math.min(1, dt * .9); m.opacity = this.op; const side = this.side || (this.side = 1), t = S.t * .35, tx = S.x + Math.cos(S.yaw) * 2.5 * side - Math.sin(S.yaw) * (1.2 + Math.sin(t) * 1.4), tz = S.z - Math.sin(S.yaw) * 2.5 * side - Math.cos(S.yaw) * (1.2 + Math.sin(t) * 1.4), k = Math.min(1, dt * .55), x0 = o.position.x, z0 = o.position.z; o.position.x += (tx - x0) * k; o.position.z += (tz - z0) * k; const vx = o.position.x - x0, vz = o.position.z - z0; if (Math.hypot(vx, vz) > .002) { const y = Math.atan2(-vx, -vz) - o.rotation.y; o.rotation.y += Math.atan2(Math.sin(y), Math.cos(y)) * Math.min(1, dt * 1.6); } o.rotation.y += Math.sin(S.t * 2.1) * .0025; } };

/* under his own town: somebody digs. A shield on the ground hears better than an ear */
PLACES.mine = { title: ['Under your walls', 'Sous tes murs'], intro: ['In the lowest cellar of your town the water in a bowl is trembling. {me} goes down with a shield.', 'Dans la cave la plus basse de ta ville, l’eau d’un bol tremble. {me} descend avec un bouclier.'], fog: .055, haze: [.014, .011, .008], echo: [1.0, .35, .5], yaw: 0, amb: [.12, .12, .15], ambV: .4,
  floors: [{ y: 0, h: 2.3, wall: 'rock', floor: 'earth', top: 'rock', map: ['##################', '#######.B.########', '######.....#######', '######.....#######', '#######...########', '########.#########', '####....+....#####', '###......#....####', '#A.......##....C##', '###......#....####', '####....##....####', '######+######.####', '######.#######.###', '######..######..##', '#######..####...##', '########......####', '#########@.#######', '##################'] }],
  build(G) { const g = G.L.g, me = this; for (const [x, z, r] of [[8.5, 5.5, 0], [6.5, 11.5, 0], [13.6, 11.5, 0], [8.5, 14.6, 1]]) { for (const s of [-.6, .6]) g.beam([x + (r ? 0 : s), 0, z + (r ? s : 0)], [x + (r ? 0 : s) * .94, 2.1, z + (r ? s : 0) * .94], .085, 'log'); g.beam([x - (r ? 0 : .75), 2.12, z - (r ? .75 : 0)], [x + (r ? 0 : .75), 2.12, z + (r ? .75 : 0)], .09, 'log'); } for (const [x, z] of [[5.6, 7.4], [12.4, 8.6]]) { G.bowl(x, 0, z, 2.2, 'bronze'); } G.oil(7.6, .02, 8.6, .5); G.heap({ x: 4.6, y: 0, z: 9.6, k: 0 }, .6, .4, 'earth'); me.sh = G.obj(o => o.turn(0, 0, 0, [[.40, 0], [.36, .05], [.12, .10], [0, .13]], 'bronze', 18), 0, -5, 0); },
  *run(G) { const me = this, S = G.S, W = { A: [1.0, 1, 8.5], B: [8.5, 1, .9], C: [16.2, 1, 8.5] }, K1 = ['A', 'B', 'C'], right = K1[R_() * 3 | 0], P = W[right], spots = { A: [3.6, 8.5], B: [8.5, 3.0], C: [13.4, 8.4] }; me.right = right; G.hum('drip', 0); yield 1.4; G.say(['Three old passages. They end after a few steps. Nobody has worked here for a hundred years.', 'Trois vieux couloirs. Ils s’arrêtent au bout de quelques pas. Personne n’a travaillé ici depuis cent ans.']); G.go(function* () { while (!me.open && !S.over) { for (let i = 0; i < 4; i++) { G.snd('rock', P, { g: .30, r: rr(.8, .95), lp: 520, wet: .5 }); yield .85; } yield 1.6; } }); let heard = {}, n = 0;
    for (const c of K1) { const [x, z] = spots[c]; G.use([x, .4, z], ['Lay the shield down and listen', 'Poser le bouclier et écouter'], u => { G.go(function* () { u.on = 0; G.hold(4.6); me.sh.position.set(x - Math.sin(S.yaw) * .1, .02, z - Math.cos(S.yaw) * .1); G.snd('coin', [x, .1, z], { g: .7, r: .5 }); G.crouch(1); yield 1.2; const near_ = c === right; for (let i = 0; i < 4; i++) { G.snd('rock', near_ ? [x, .3, z] : [x + (P[0] - x) * .5, 0, z + (P[2] - z) * .5], { g: near_ ? 1.1 : .22, r: .8, lp: near_ ? 1700 : 380, wet: near_ ? .5 : .2 }); if (near_) { G.snd('knock', [x, .1, z], { g: .5, r: 1.7 }); G.shake(.10); } yield .75; } G.crouch(0); me.sh.position.y = -5; heard[c] = 1; n = Object.keys(heard).length; if (n === 1) G.say(['Bronze on the ground carries every blow. One only has to compare.', 'Le bronze posé par terre rapporte chaque coup. Il suffit de comparer.']); yield 1.5; u.on = 1; if (!me['d' + c] && n > 1) add(c); if (n === 2) for (const q of K1) if (heard[q]) add(q); }); }, { k: 0, r: 1.5, keep: 1 }); }
    let dig = null; const add = c => { if (me['d' + c]) return; me['d' + c] = 1; const w = W[c]; G.use([w[0], 1, w[2]], ['Dig here', 'Creuser ici'], () => { dig = c; }, { k: 0, r: 2.6 }); }; yield () => dig; G.hold(3); G.face(W[dig], 4, 3); for (let i = 0; i < 5; i++) { G.snd('rock', W[dig], { g: 1.2 }); G.shake(.5); G.dust(W[dig], 5, .8); yield .5; }
    if (dig !== right) { G.say(['Only earth. Behind him, far away, the blows stop. It has heard him.', 'Rien que de la terre. Derrière lui, au loin, les coups s’arrêtent. On l’a entendu.']); me.open = 1; yield 5; G.snd('fall', P, { g: 1.2 }); G.shake(2); G.dust(G.ahead(1.5), 20, 1.4); yield 1.4; G.end(4, ['They came up in the middle of the town, at night, without a sound. In the morning six houses stood open, and the bread was still warm.', 'Ils sont sortis au milieu de la ville, la nuit, sans un bruit. Au matin, six maisons étaient ouvertes, et le pain était encore chaud.']); return; }
    me.open = 1; G.snd('crumb', P, { g: 1.3 }); G.shake(1); G.dust(P, 16, 1.2); const dx = P[0] < 4 ? 1 : P[0] > 12 ? -1 : 0, dz = dx ? 0 : 1, O = K1.filter(c => c !== right); G.lamp([P[0] + dx * 1.0, .5, P[2] + dz * 1.0], { v: 1, s: .06 }); G.obj(o => { o.beam([0, .03, 0], [.7, .05, .2], .02, 'log'); o.box(.72, .06, .2, .30, .05, .05, 'iron', .4); o.beam([.1, .03, .35], [.75, .05, .5], .02, 'log'); }, P[0] + dx * 1.1 - .3, 0, P[2] + dz * 1.2); yield .7; G.snd('in', null, { g: 1.1 }); G.shake(.8); yield 1.6; G.say(['A hole. Behind it a passage, clean and higher than a man. A lamp is burning. Nobody.', 'Un trou. Derrière, une galerie, propre et plus haute qu’un homme. Une lampe brûle. Personne.']); yield 6.5; G.say(['The handles of the picks are warm.', 'Les manches des pioches sont chauds.']); yield 5; G.hum('heart', .4, null, 260); G.go(function* () { while (!S.over) { for (const c of O) { for (let i = 0; i < 4; i++) { G.snd('rock', W[c], { g: .5, r: .8, lp: 800, wet: .5 }); yield .8; } } yield 1; } }); yield 3; G.say(['Now it is digging on the other side as well.', 'Maintenant, ça creuse aussi de l’autre côté.']); yield 5.5;
    const a = yield G.ask(['The passage goes on into the dark.', 'La galerie continue dans le noir.'], [['Follow it', 'La suivre'], ['Break the prop and get out', 'Casser l’étai et sortir'], ['Put the stones back, without a sound', 'Remettre les pierres, sans un bruit']]); if (a === 1) { G.snd('break', P, { g: 1.4 }); G.snd('fall', P, { g: 1.4, d: .5 }); G.shake(2.2); G.dust(P, 24, 1.5); yield 1.6; } if (a === 2) { for (let i = 0; i < 4; i++) { G.snd('stone', P, { g: .4, r: 1.3 }); yield .7; } } G.end([0, 3, 2][a], [['After two hundred steps it ended, below your own bed. Five stools stood there. Four were worn. The fifth was new.', 'Au bout de deux cents pas, elle s’arrêtait, sous ton propre lit. Il y avait cinq tabourets. Quatre étaient usés. Le cinquième était neuf.'], ['The passage came down. Far behind it the blows went on for three days. Then they stopped, one after the other.', 'La galerie s’est effondrée. Loin derrière, les coups ont continué pendant trois jours. Puis ils se sont arrêtés, l’un après l’autre.'], ['He put the stones back, one by one. From the other side somebody helped him.', 'Il a remis les pierres, une par une. De l’autre côté, quelqu’un l’a aidé.']][a]); } };

/* a bath house full of steam. Somebody keeps it warm */
PLACES.bath = { step(G) { const S = G.S; (this.T || (this.T = [])).push([S.x, S.z, S.yaw, S.foot]); }, title: ['The warm house', 'La maison chaude'], intro: ['Snow lies on every roof here. Only on this one it has melted.', 'Il y a de la neige sur tous les toits. Sauf sur celui-ci : elle a fondu.'], fog: .20, smoke: .42, haze: [.080, .078, .076], echo: [2.8, .55, .9], yaw: 0, amb: [.34, .34, .36], ambV: .9, torchV: 14, motes: 0,
  floors: [{ y: 0, h: 3.3, wall: 'lime', floor: 'slab', top: 'lime', day: [.6, .62, .68], mats: { p: 'stone' }, map: ['#################', '#...#.......#...#', '#.z.#..ppp..#.y.#', '#...D..ppp..D...#', '#...#..ppp..#...#', '#####.......#####', '#...#.P...P.#...#', '#...+.......+...#', '#.x.#.P...P.#.k.#', '#...#.......#...#', '#####.......#####', '    #.P...P.#    ', '    #.......#    ', '    #...@...#    ', '    ####D####    '] }],
  build(G) { const g = G.L.g, me = this; for (const q of G.all('P')) G.pillar(q, 3.3, .27, 'lime'); for (const [x, z, a, b] of [[8.5, 1.9, 3.4, .22], [8.5, 5.1, 3.4, .22], [6.9, 3.5, .22, 3.4], [10.1, 3.5, .22, 3.4]]) { g.box(x, .22, z, a, .44, b, 'stone'); G.block(x, z, a / 2, b / 2).tall = 1; } me.w1 = G.water(7, 2, 10, 5, .34, { c: [.05, .09, .10], a: .8 }); g.box(1.35, .3, 7.5, .6, .6, 4.6, 'stone'); g.box(15.65, .3, 7.5, .6, .6, 4.6, 'stone'); G.block(1.35, 7.5, .3, 2.3); G.block(15.65, 7.5, .3, 2.3); for (let i = 0; i < 5; i++) g.box(1.35, .66 + i * .05, 6.2 + (i % 2) * .02, .42, .05, .36, 'linen'); me.fire = G.hearth(G.pt('y'), 1.5); G.heap({ x: 14.5, y: 0, z: 1.6, k: 0 }, .5, .5, 'log', 6); G.jar(G.pt('z'), 1.2); G.jar({ x: 1.6, y: 0, z: 1.6, k: 0 }, 1, 'pot'); },
  *run(G) { const me = this, S = G.S, puff = p => { for (let i = 0; i < 5; i++) S.fx.push({ k: 0, x: p[0] + rr(-.4, .4), y: p[1] + rr(0, .5), z: p[2] + rr(-.4, .4), s: rr(.4, .8), r: R_() * 6, t: 0, L: rr(2, 4), vx: rr(-.2, .2), vy: .25, vz: rr(-.2, .2), g: -.02, gr: 1.4, c: [.9, .9, .95], a: .6 }); }; G.hum('water', .05, [8.5, .4, 3.5], 1600); G.go(function* () { while (!S.over) { puff([rr(5.5, 11.5), .3, rr(2, 12)]); yield .5; } }); G.go(function* () { while (!S.over) { G.snd('drip', [rr(5, 12), 2, rr(2, 12)], { g: .6, wet: 1 }); yield rr(.8, 2.6); } }); yield 1.5; G.say(['White. He cannot see his own hand.', 'Tout est blanc. Il ne voit pas sa propre main.']); const m = G.man(G.wear(['tunic', 'wrap'], ['#cfcabd', '#d9d4c8']), [6.4, 0, 6.2], 0, 'stand', { block: 0 }); m.snd = 'step'; yield () => S.z < 11.2; m.walk([{ x: 10.6, z: 6.6 }, { x: 12.5, z: 7.5 }, { x: 14.4, z: 7.5 }], 1.5); yield 1.5; G.say(['Somebody walked past in front of him. Barefoot.', 'Quelqu’un est passé devant lui. Pieds nus.']); yield 3; G.snd('pers', S.eye, { i: 0, g: .5 }); G.say(['“Hey!” No answer. The steps do not even get faster.', '« Hé ! » Pas de réponse. Les pas n’accélèrent même pas.']); yield G.any(G.near({ x: 14.5, z: 7.5, k: 0 }, 2.6), G.near('k', 2), G.after(16)); m.x = 2.6; m.z = 7.5; m.path = null; yield 1.2; G.snd('wood', [2.5, .6, 7.5], { g: .8 }); G.snd('cloth', [2.5, .6, 7.5], { g: .8, d: .5 }); G.say(['Now on the other side.', 'Maintenant, de l’autre côté.']); yield G.any(G.near({ x: 2.5, z: 7.5, k: 0 }, 2.4), G.after(20)); if (G.dist({ x: 2.5, z: 7.5 }) < 3.4) G.say(['Nobody. On the bench five towels, folded. Four are wet.', 'Personne. Sur le banc, cinq serviettes pliées. Quatre sont mouillées.']); m.x = 13.4; m.z = 3.5; m.yaw = PI2; m.play('low'); const f = [14.5, 1, 2.5]; G.go(function* () { while (!me.met && !S.over) { G.snd('crumb', f, { g: .7, r: 1.3 }); G.snd('fire', f, { g: .8 }); yield 3.4; } }); yield 6; G.say(['Somebody puts wood on a fire. At the back, on the right.', 'Quelqu’un met du bois sur un feu. Au fond, à droite.']);
    m.gone(); yield G.near({ x: 13.4, z: 3.3, k: 0 }, 1.9); me.met = 1; yield .8; G.say(['The fire is high. The wood on top has not caught yet. Nobody.', 'Le feu est haut. Les bûches du dessus n’ont pas encore pris. Personne.']); yield 6; /* his own prints, and beside them the others */ const T = me.T.slice(-90), el = (o, x, z, a, u0, v0, w, l) => { const m = [15.35, .9, [.030, .030, .034], .22, 0, 0, 0], at = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, .007, z - Math.sin(a) * u - Math.cos(a) * v], c = o.v(at(u0, v0), [0, 1, 0], m, 1), Q = []; for (let i = 0; i <= 10; i++) { const t = i / 10 * TAU; Q.push(o.v(at(u0 + Math.sin(t) * w * (1 + .22 * Math.cos(t)), v0 + Math.cos(t) * l), [0, 1, 0], m, 1)); } for (let i = 0; i < 10; i++) o.i.push(c, Q[i], Q[i + 1]); }, pr = (o, x, z, a, bare) => { if (!bare) { el(o, x, z, a, 0, .05, .052, .10); el(o, x, z, a, 0, -.10, .04, .045); return; } el(o, x, z, a, 0, .035, .044, .075); el(o, x, z, a, 0, -.085, .032, .04); for (let k = 0; k < 5; k++) el(o, x, z, a, -.040 + k * .020, .128 - Math.abs(k - 1.2) * .010, .009, .012); }; G.obj(o => { T.forEach(([x, z, a, f], i) => { const c = Math.cos(a), s = Math.sin(a), q = f ? .11 : -.11; pr(o, x + c * q, z - s * q, a, 0); if (i > 5) pr(o, x + c * (q + .62), z - s * (q + .62), a, 1); }); }, 0, 0, 0); G.snd('step', G.behind(1.4, -1.5), { g: .7 }); yield .5; G.face([S.x + Math.sin(S.yaw) * 1.6, .2, S.z + Math.cos(S.yaw) * 1.6], 2.6, 1.6); yield 1.8; G.say(['On the wet floor are his footprints. Beside them there are others, bare ones. All the way.', 'Sur le sol mouillé, il y a ses traces. À côté, il y en a d’autres, pieds nus. Tout le long.']); G.hum('heart', .45, null, 260); yield 7.5; G.snd('out', G.behind(.4, 0, .15), { g: 1 }); G.shake(.5); yield 3; const a = yield G.ask(['On the bench lay five towels. Four were wet. The fifth, dry and warm, lies here now, in front of his feet.', 'Sur le banc, il y avait cinq serviettes. Quatre étaient mouillées. La cinquième, sèche et chaude, est maintenant ici, devant ses pieds.'], [['Take it', 'La prendre'], ['Go back the way he came', 'Repartir par où il est venu']]); G.end(a ? 3 : 0, a ? ['He went back in his own footprints. The bare ones went with him as far as the snow.', 'Il est reparti dans ses propres traces. Les pieds nus l’ont accompagné jusqu’à la neige.'] : ['Since then your men wash there, in groups, never alone. The fire always burns. There are always exactly as many towels as men.', 'Depuis, tes hommes vont s’y laver, en groupe, jamais seuls. Le feu brûle toujours. Il y a toujours exactement autant de serviettes que d’hommes.']); } };

/* ---------- the third group (24 Dec 2026). SPOILERS. Reasons: kit3d/REASONS.md. HALAL.md holds ---------- */
/* a tent wall that is lit from outside: whatever stands between the fire and the cloth is seen as a shadow, really worked out from its limbs (capsules a-b) */
const Cloth3 = {
  N: 14, mat() {
    const m = new T3.ShaderMaterial({ side: T3.DoubleSide, uniforms: { uF: { value: new T3.Vector3() }, uFc: { value: new T3.Vector3(1, .38, .11) }, uA: { value: Array.from({ length: 14 }, () => new T3.Vector4()) }, uB: { value: Array.from({ length: 14 }, () => new T3.Vector4()) }, uL: { value: new T3.Vector4(0, 0, 0, 0) }, uAmb: { value: new T3.Vector3(.010, .014, .024) }, uBlow: { value: 0 }, uUp: { value: new T3.Vector4(0, 0, 0, 1) }, uT: U.uT, tAir: U.tAir, tWv: U.tWv },
      vertexShader: `attribute float aW;uniform float uT,uBlow;uniform vec4 uUp;uniform sampler2D tAir;varying vec3 vW,vN;varying vec2 vU;varying float vH;void main(){vec3 p=position,n=normal;float a=texture2D(tAir,uv*.11+vec2(uT*.045,uT*.02)).r-.5,b=texture2D(tAir,uv*.31-vec2(uT*.11,0.)).g-.5;p+=n*aW*(a*.16+b*.05+uBlow*(.26+.5*b+.25*sin(uv.x*3.+uT*9.)));float e=exp(-pow((position.z-uUp.y)/uUp.w,2.))*uUp.z*step(abs(position.x-uUp.x),.7);p.y+=e*exp(-position.y*1.6)*.95;p+=n*e*exp(-position.y*1.2)*.22;vW=p;vN=n;vU=uv;vH=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `precision highp float;precision highp sampler2DArray;uniform sampler2DArray tWv;uniform vec3 uF,uFc,uAmb;uniform vec4 uA[14],uB[14],uL;uniform sampler2D tAir;uniform float uT;varying vec3 vW,vN;varying vec2 vU;varying float vH;
float seg(vec3 p,vec3 l,vec3 a,vec3 b,out float t){vec3 d=l-p,e=b-a,r=p-a;float A=dot(d,d),E=dot(e,e)+1e-5,f=dot(e,r),c=dot(d,r),B=dot(d,e),D=A*E-B*B;t=D>1e-5?clamp((B*f-c*E)/D,0.,1.):0.;float s=clamp((B*t+f)/E,0.,1.);t=clamp((B*s-c)/A,0.,1.);return length(p+d*t-a-e*s);}
void main(){vec3 L=uF-vW;float D=length(L),sh=1.;for(int i=0;i<14;i++){if(uA[i].w<=0.)continue;float t,d=seg(vW,uF,uA[i].xyz,uB[i].xyz,t);float q=.012+.26*t,r=mix(uA[i].w,uB[i].w,.5);sh*=smoothstep(r-q,r+q,d);}
 float w=texture(tWv,vec3(vU*3.1,6.)).b*.62+texture(tWv,vec3(vU*1.1,0.)).b*.5,st=texture2D(tAir,vU*.17+.3).r*.6+texture2D(tAir,vU*.61).g*.4,se=1.-.55*exp(-pow(abs(fract(vU.x/1.12)-.5)*1.12/.016,2.)),f=.80+.20*sin(uT*9.1)*sin(uT*5.3+1.)+.16*(texture2D(tAir,vec2(uT*.31,.5)).r-.5);
 vec3 col=vec3(.62,.50,.36)*(.42+.78*st)*(.50+.72*w)*se;float g=.35+.65*abs(dot(normalize(L),normalize(vN)));vec3 k=uFc*sh*f*g*52./(D*D+6.);k*=(1.-.62*smoothstep(.9,2.4,vH))*(.35+.65*exp(-pow((vW.z-11.6)/3.4,2.)));vec3 q=uL.xyz-vW;k+=vec3(1.,.55,.22)*uL.w*.32/(dot(q,q)+.12)*(.35+.65*abs(dot(normalize(q),normalize(vN))));gl_FragColor=vec4(col*(k+uAmb*2.6),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` }); m.name = 'tent3'; return m; },
  /* o corner, u along the ground, v up: a wall with free cloth between its edges */
  wall(o, u, v, nu, nv, m, inner) { const p = [], n = [], w = [], uv = [], ix = [], N = V3.mul(V3.norm(V3.cross(u, v)), inner), lu = Math.hypot(Math.hypot(u[0], u[2]), u[1]), lv = Math.hypot(Math.hypot(v[0], v[1]), v[2]); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu, b = j / nv, s = Math.sin(b * PI) * .05 * Math.sin(a * PI); p.push(o[0] + u[0] * a + v[0] * b + N[0] * s, o[1] + u[1] * a + v[1] * b + N[1] * s, o[2] + u[2] * a + v[2] * b + N[2] * s); n.push(...N); w.push(Math.sin(a * PI) * Math.sin(Math.min(1, b * 1.2 + .02) * PI)); uv.push(a * lu, b * lv); if (i < nu && j < nv) { const q = j * (nu + 1) + i; ix.push(q, q + 1, q + nu + 2, q, q + nu + 2, q + nu + 1); } }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); g.setAttribute('aW', new T3.Float32BufferAttribute(w, 1)); g.setIndex(ix); const q = new T3.Mesh(g, m); q.frustumCulled = false; return q; }
};
const near5 = a => { while (a > PI) a -= TAU; while (a < -PI) a += TAU; return a; }, sm5 = (a, b, x) => { x = cl5((x - a) / (b - a)); return x * x * (3 - 2 * x); }, cl5 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/* where a bone of an animal is, in this very picture of its movement */
const boneAt = (B, row, name, o = [0, 0, 0]) => { const b = Object.keys(B.H.rest).indexOf(name), r = B.H.rest[name], h = T3.DataUtils.fromHalfFloat, f = i => { const k = (i * B.H.bones + b) * 12, x = r[0] + o[0], y = r[1] + o[1], z = r[2] + o[2]; return [0, 4, 8].map(j => h(B.A[k + j]) * x + h(B.A[k + j + 1]) * y + h(B.A[k + j + 2]) * z + h(B.A[k + j + 3])); }, i = Math.floor(row), q = row - i, a = f(i), c = f(i + 1); return a.map((v, j) => v * (1 - q) + c[j] * q); };
/* five men in one tent, in a gorge */
PLACES.still = { deep: 1, title: ['The gorge without birds', 'La gorge sans oiseaux'], intro: ['Five men in one tent. {me} cannot sleep.', 'Cinq hommes sous une tente. {me} n’arrive pas à dormir.'], sky: 'night', torch: 0, stick: 0, motes: 0, fog: .030, haze: [.010, .013, .022], echo: [1.4, .35, .30], yaw: 1.12, pitch: .10, amb: [.20, .26, .42], ambV: .55, env: .10, sun: { c: [.42, .54, .85], v: .22 }, exp: 1.35, eyes: 1.2,
  floors: [{ y: 0, h: 7, wall: 'rock', floor: 'earth', out: 'earth', map: ['####################', ...Array(38).fill('#,,,,,,,,,,,,,,,,,,#').map((r, i) => i === 13 ? '#,,,,,,,,,@,,,,,,,,#' : r), '####################'] }],
  build(G) {
    const me = this, g = G.L.g, S = G.S, X0 = 8, X1 = 11.4, Z0 = 7, Z1 = 15, M_ = 9.7, H = 2.45, E = .32, m = me.mat = Cloth3.mat(); me.walls = [Cloth3.wall([X0, 0, Z1], [0, 0, Z0 - Z1], [0, E, 0], 40, 3, m, 1), Cloth3.wall([X0, E, Z1], [0, 0, Z0 - Z1], [M_ - X0, H - E, 0], 48, 22, m, 1), Cloth3.wall([X1, 0, Z0], [0, 0, Z1 - Z0], [0, E, 0], 40, 3, m, 1), Cloth3.wall([X1, E, Z0], [0, 0, Z1 - Z0], [M_ - X1, H - E, 0], 48, 22, m, 1)];
    const gable = (z, s, gap) => { const p = [], n = [], w = [], uv = [], ix = []; const tri = (a, b, c) => { const k = p.length / 3; for (const q of [a, b, c]) { p.push(q[0], q[1], z); n.push(0, 0, s); w.push(0); uv.push(q[0] - X0, q[1]); } ix.push(k, k + 1, k + 2); }; const N = 12; for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, h = q => { const x = lerp_(X0, X1, q); return x < M_ ? E + (H - E) * (x - X0) / (M_ - X0) : E + (H - E) * (X1 - x) / (X1 - M_); }, xa = lerp_(X0, X1, a), xb = lerp_(X0, X1, b); if (gap && xb > M_ - .02 && xa < M_ + gap) continue; tri([xa, 0], [xb, 0], [xb, h(b)]); tri([xa, 0], [xb, h(b)], [xa, h(a)]); } const q = new T3.BufferGeometry(); q.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); q.setAttribute('normal', new T3.Float32BufferAttribute(n, 3)); q.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); q.setAttribute('aW', new T3.Float32BufferAttribute(w, 1)); q.setIndex(ix); const o = new T3.Mesh(q, m); o.frustumCulled = false; return o; };
    me.walls.push(gable(Z0, 1, 0), me.front = gable(Z1, -1, .20)); for (const o of me.walls) S.R.scene.add(o); for (const [z, r] of [[Z0 + .12, .045], [11, .05], [Z1 - .12, .045]]) g.beam([M_, 0, z], [M_, H + .02, z], r, 'log'); g.beam([M_, H, Z0 - .1], [M_, H, Z1 + .1], .04, 'log'); for (const z of [8, 10, 12, 14]) for (const s of [-1, 1]) g.beam([s < 0 ? X0 : X1, E, z], [s < 0 ? X0 - 1 : X1 + 1, 0, z + .1], .010, 'linen');
    me.bk = [G.block(X0, 11, .08, 4), G.block(X1, 11, .08, 4), G.block(M_, Z0, 1.7, .08), G.block(8.75, Z1, .8, .08), G.block(10.85, Z1, .55, .08)]; me.beds = [[8.92, 8.7], [8.92, 10.95], [8.92, 13.2], [10.62, 8.7], [10.62, 13.25]]; me.beds.forEach(([x, z], i) => { g.box(x, .20, z, .86, .10, 1.92, 'log'); g.box(x, .30, z, .82, .12, 1.84, i % 2 ? 'linen' : 'cloth'); g.box(x, .39, z - .74, .56, .10, .30, 'linen'); });
    G.pot(9.42, 0, 11.95, 1.2); g.box(10.05, .20, 12.1, .34, .40, .34, 'plank'); G.L.g.beam([M_, H - .02, 10.4], [M_, 1.92, 10.4], .006, 'linen'); me.lamp = G.lamp([M_, 1.80, 10.4], { v: .62, s: .05, r: .8 }); me.bowl = G.obj(o => { o.turn(0, 0, 0, [[0, .01], [.045, 0], [.05, .012], [.10, .05], [.105, .055], [.095, .05], [.04, .018], [0, .016]], 'clay', 14); }, 10.05, .40, 12.1);
    me.hook = G.obj(o => { o.beam([-.20, 0, 0], [.16, 0, 0], .012, 'log'); o.beam([.16, 0, 0], [.27, 0, 0], .008, 'iron'); o.beam([.17, 0, 0], [.20, .065, 0], .007, 'iron'); o.beam([.20, .065, 0], [.17, .10, 0], .005, 'iron'); }, 10.50, .415, 12.42, .5); me.fire = G.lamp([2.0, .35, 11.4], { v: 2.2, s: .42, r: 1.4 }); me.mat.uniforms.uF.value.set(-4.2, 1.0, 11.3);
    /* the thing that comes in under the cloth: a grid that is laid around a line every moment */
    const L5 = 6.4; me.tr = G.obj(o => o.sheet([0, 0, 0], [L5, 0, 0], [0, 1.5, 0], 72, 22, [3, .9, [.060, .054, .050], .62, 0], .92), 0, 0, 0); me.tr.frustumCulled = false; me.tr.visible = false; me.tp = Float32Array.from(me.tr.geometry.attributes.position.array); me.tL = L5; me.tip = [7.3, .3, 11]; me.tipTo = me.tip.slice(); me.lift = 0; me.in_ = 0; me.door = 11; me.G5 = { x: 5.45, z: -13, yaw: 0, row: 0, clip: 'walk', v: 0, on: 0, size: 2.05, feet: {}, steps: 0 }; me.blow = 0; me.cap = [];
    /* the prints of the morning */
    me.pr = []; for (let i = 0; i < 12; i++) { const l = i % 2 ? 1 : -1, z = 2.4 + i * 2.35, x = (i > 4 && i < 7 ? 5.2 : 4.9 + i * .14) + l * .95, o = G.obj(q => { q.turn(0, 0, 0, [[.62, .001], [.66, .045], [.56, .052], [.47, .008], [.30, .004], [0, .003]], 'dark', 26); }, x > 7 && x < 12.2 ? 13.2 : x, .004, z); o.visible = false; me.pr.push([x, z, o]); }
  },
  /* a line through five points; where a tenth of it is, and how thick */
  spine(s) { const Q = this.Q, n = Q.length - 1, u = Math.min(n - 1e-4, s * n), i = Math.floor(u), t = u - i, p = k => Q[Math.max(0, Math.min(n, k))], a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2); return [0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)); },
  draw(G, R, A) {
    const me = this, S = G.S, B = P.BE && P.BE.elephant, g = me.G5; if (!B || !g.on) return; const row = B.clips[g.clip][0] + g.row % B.clips[g.clip][1]; if (!me.W5) me.W5 = { p: ['elephant/elephant', ...(me.late ? ['elephant/tower'] : [])], c1: [.05, .045, .04], c2: [.1, .1, .1], t: 0, s: 0 }; A.set([g.x, 0, g.z, g.yaw, row, 0, 1, .31, 0, 0, g.size, 0]); R.man(me.W5, A, 0, 0);
  },
  tick(G, dt) {
    const me = this, S = G.S, B = P.BE && P.BE.elephant, g = me.G5, u = me.mat.uniforms, cap = me.cap; cap.length = 0; if (me.eye) { const k = me.up === undefined ? 0 : me.up, e = me.eye; S.at = k >= 1 ? null : [lerp_(e[0], S.x, k), lerp_(e[1], S.y + 1.62, k), lerp_(e[2], S.z, k)]; S.roll = .17 * (1 - k); }
    if (me.guard && me.guard.on) { const m = me.guard, h = me.down || 0; cap.push([[m.x, .15, m.z], [m.x + h * .6, lerp_(1.35, .2, h), m.z + h * .3], .20], [[m.x + h * .8, lerp_(1.62, .18, h), m.z + h * .4], [m.x + h * .86, lerp_(1.76, .18, h), m.z + h * .45], .115], [[m.x, .9 * (1 - h) + .1, m.z + .3], [m.x, 2.2 * (1 - h) + .1, m.z + .34], .016]); }
    if (B && g.on) { const C = B.clips[g.clip], n = C[1], st = C[4] * g.size / .95 * .95; g.row = (g.row + (g.clip === 'walk' ? g.v * dt / st * n : dt * 9)) % n; if (g.clip === 'walk') { g.x += Math.sin(g.yaw) * g.v * dt; g.z += Math.cos(g.yaw) * g.v * dt; } const c = Math.cos(g.yaw), s = Math.sin(g.yaw), W = q => [g.x + (q[0] * c + q[2] * s) * g.size, q[1] * g.size, g.z + (q[2] * c - q[0] * s) * g.size], row = C[0] + g.row, E_ = 'Elephantidae_';
      for (const [k, a, b, d] of [['fl', 'Arm_L', 'Forearm_L', 'Hand_L'], ['fr', 'Arm_R', 'Forearm_R', 'Hand_R'], ['bl', 'Leg_L', 'Shin_L', 'Foot_L'], ['br', 'Leg_R', 'Shin_R', 'Foot_R']]) { const p0 = W(boneAt(B, row, E_ + a)), p1 = W(boneAt(B, row, E_ + b)), p2 = W(boneAt(B, row, E_ + d)), y = p2[1], q = g.feet[k] || (g.feet[k] = { y, up: 0 }); cap.push([p0, p1, .27 * g.size], [p1, [p2[0], Math.max(.1, p2[1] - .2), p2[2]], .205 * g.size]); if (y > .40 * g.size) q.up = 1; if (q.up && y < .325 * g.size && y < q.y && g.clip === 'walk') { q.up = 0; g.steps++; const D = Math.hypot(p2[0] - S.eye[0], p2[2] - S.eye[2]), v = cl5(1.35 - D / 21, .16, 1.25) * (g.loud || 1); G.snd('giant', [p2[0], .2, p2[2]], { g: v * 1.5, wet: .35 }); G.shake(v * v * .95); me.swing = (me.swing || 0) + v * .5; if (v > .5) { G.dust([9.7, 2.2, 10.8 + rr(-1.4, 1.4)], 3, .5, [.40, .34, .26]); if (v > .8) G.snd('taut', [9.7, 2, 10], { g: .35 }); } } q.y = y; } }
    /* the long thing */
    for (let j = 0; j < 3; j++) me.tip[j] += (me.tipTo[j] - me.tip[j]) * (1 - Math.exp(-dt * (me.quick || 1.15))); const t = S.t, sn = me.sniff || 0, T_ = [me.tip[0] + Math.sin(t * 1.7) * .035 + Math.sin(t * 7.1) * .010 * sn, me.tip[1] + Math.sin(t * 2.3 + 1) * .028 + Math.abs(Math.sin(t * 6.3)) * .020 * sn, me.tip[2] + Math.cos(t * 1.3) * .045 + Math.sin(t * 5.7) * .012 * sn]; me.lift += ((me.in_ ? 1 : 0) - me.lift) * (1 - Math.exp(-dt * 1.7)); me.tr.visible = me.lift > .03 || me.hang; me.door += ((me.doorTo === undefined ? me.door : me.doorTo) - me.door) * (1 - Math.exp(-dt * .8));
    if (me.tr.visible) { const z = me.door, bx = 5.9, reach = cl5((T_[0] - 7.6) / 1.4, 0, 1), mid = [lerp_(7.7, T_[0], .50), .30 + .22 * Math.sin(t * .9) * reach + .26 * reach, lerp_(z, T_[2], .46) + .12 * Math.sin(t * .8)]; me.Q = [[bx - .7, 4.6, z - .5], [bx + .5, 2.6, z - .3], [7.05, .62, z], [8.05, .24, z], mid, [lerp_(mid[0], T_[0], .66), T_[1] + .13 + .10 * reach, lerp_(mid[2], T_[2], .66)], T_]; const a = me.tr.geometry.attributes.position, P0 = me.tp; let last = -1, C0, X0, Y0; for (let i = 0; i < P0.length; i += 3) { const s = 1 - Math.max(0, 1 - P0[i] / me.tL) ** 1.8, v = P0[i + 1] / 1.5 * TAU; if (s !== last || !C0) { last = s; C0 = me.spine(s); const e = me.spine(Math.min(1, s + .012)), f = me.spine(Math.max(0, s - .012)), d = V3.norm(V3.sub(e, f)); X0 = V3.norm(V3.cross(d, [0, 1, .02])); Y0 = V3.cross(X0, d); } const r = (.40 * (1 - s) ** 1.2 + .118) * (1 + .030 * Math.sin(s * 210) + .022 * Math.sin(s * 87 + v * 2)) * (s > .93 ? Math.sqrt(Math.max(0, 1 - ((s - .93) / .07) ** 2)) * (1 + .22 * Math.cos(v * 2) * (s - .93) / .07) : 1), q = r * (1 - .16 * Math.max(0, -Math.sin(v))), cx = Math.cos(v) * q, cy = Math.sin(v) * q; a.array[i] = C0[0] + X0[0] * cx + Y0[0] * cy; a.array[i + 1] = Math.max(.015, C0[1] + X0[1] * cx + Y0[1] * cy); a.array[i + 2] = C0[2] + X0[2] * cx + Y0[2] * cy; } a.needsUpdate = true; me.tr.geometry.computeVertexNormals(); for (let i = 0; i < 3; i++) { const p = me.spine(i * .14), q = me.spine(i * .14 + .14); cap.push([p, q, .40 * (1 - i * .15) + .02]); } if (me.held) { me.hook.position.set(T_[0], T_[1] - .02, T_[2]); me.hook.rotation.set(.3, t * .2, .4); } }
    for (let i = 0; i < 14; i++) { const c = cap[i]; if (!c) { u.uA.value[i].w = 0; continue; } u.uA.value[i].set(...c[0], c[2]); u.uB.value[i].set(...c[1], c[2]); }
    me.swing = (me.swing || 0) * Math.exp(-dt * .28); const w = Math.sin(t * 2.7) * .09 * me.swing, l = me.lamp; l.p = [9.7 + w, 1.80 + .5 * w * w, 10.4 + Math.sin(t * 2.7 + .8) * .05 * me.swing]; u.uL.value.set(l.p[0], l.p[1] + .1, l.p[2], l.on ? l.v * (.9 + .1 * Math.sin(t * 8)) : 0); me.blow *= Math.exp(-dt * .75); u.uBlow.value = me.blow + .05 * me.swing * Math.sin(t * 5); u.uUp.value.set(8, me.door, me.lift, .62); S.fires.forEach(q => { if (q === me.fire) q.v = me.fv === undefined ? 2.2 : me.fv; }); { const k = (me.fv === undefined ? 2.2 : me.fv) / 2.2; u.uFc.value.set(1 * k + (me.dawn || 0) * 1.6, .38 * k + (me.dawn || 0) * 1.8, .11 * k + (me.dawn || 0) * 2.0); if (me.dawn) { u.uF.value.set(-6, 14, 11); u.uAmb.value.set(.022, .026, .030); } }
  },
  *run(G) {
    const me = this, S = G.S, g = me.G5, hold = () => G.hold(9999); me.eye = [10.72, .66, 13.02]; me.up = 0; S.at = me.eye; hold(); G.hum('wind', .045, null, 420); G.hum('hush', .55, [9.4, .5, 10.6]); const W = [['tunic', 'wrap'], ['quilt', 'wrap'], ['tunic', 'hood'], ['tunic', 'fur']]; me.sl = me.beds.slice(0, 4).map(([x, z], i) => { const m = G.man(G.wear(W[i], [['#4a4338', '#5a4a34'], ['#3c4038', '#4a3a2c'], ['#4d3a30', '#3a342c'], ['#39404a', '#4a4032']][i]), [x, .34, z + .86], PI, 'die', { f: 57, sp: 0, block: 0 }); return m; });
    const gd = me.guard = G.man(['spear', S.o.look || 'you'], [5.2, 0, 8], 0, 'stand', { block: 0 }); gd.quiet = 0; const beat = () => gd.on && gd.go5 && gd.walk({ x: 5.2, z: gd.z < 11 ? 15 : 7.4 }, 1.0, () => G.go(function* () { yield 1.1; beat(); })); gd.go5 = 1; beat(); yield 1.6;
    G.say(['The fire throws the shadow of the guard on the cloth. Up, and down. Everything is as it should be.', 'Le feu jette l’ombre du garde sur la toile. Il va, il vient. Tout est comme il faut.']); yield 8.4; yield () => Math.abs(gd.z - 11.2) < 1.2; gd.go5 = 0; gd.path = null; gd.play('sp_stand'); gd.to = PI; yield 2.6; G.snd('moan', [2, 6, -46], { i: 2, g: .55, wet: 1 }); yield 5.2; gd.to = PI; yield 1.2; G.go(function* () { for (let k = 0; k < 40; k++) { me.down = Math.min(1, k / 34); yield .04; } gd.gone(); me.guard = { x: gd.x, z: gd.z, on: 1 }; }); yield 2.2; G.say(['The guard has lain down. Flat on the ground, just where he stood.', 'Le garde s’est couché. À plat ventre, là où il était.']); yield 5; G.hum('hush', 0); G.hum('wind', .012, null, 300); yield 1.8; G.say(['Nobody in the tent is snoring any more.', 'Sous la tente, plus personne ne ronfle.']); yield 4.2;
    g.on = 1; g.v = 1.75; me.cnt = 0; yield () => g.steps > 5; G.say(['The water in the bowl is trembling.', 'L’eau tremble dans le bol.']); yield () => g.z > 3; me.fv = 1.75; yield () => g.z > 8.6; g.v = 1.1; yield () => g.z > 13.1; g.clip = 'idle'; g.row = 0; S.shake = Math.max(S.shake, .8); yield 3.4; me.blow = 1.5; G.snd('huff', [6.4, 1.2, 11.4], { i: 0, g: 1.5 }); G.dust([9.2, 1.4, 11], 6, .8, [.4, .34, .26]); yield 1.1; me.lamp.v = .2; yield 2.6; me.lamp.v = .5; G.say(['“Do not move,” whispers the man beside him. “It only wants to count us.”', '« Ne bouge pas, souffle son voisin. Ça veut seulement nous compter. »']); yield 4.4;
    /* it comes in */
    me.in_ = 1; me.doorTo = me.door = 10.9; me.tip = [7.2, .25, 10.9]; me.tipTo = [8.35, .20, 10.9]; G.snd('feel', [8, .3, 10.9], { i: 1, g: 1.1 }); yield 1.8; me.sniff = 1; G.snd('sniff', [8.5, .4, 10.9], { i: 0, g: 1 }); yield 1.4; const touch = function* (p, n) { me.tipTo = p; yield 1.5; for (let i = 0; i < n; i++) { G.snd('sniff', me.tip, { g: .95 }); if (i % 2 === 0) G.snd('feel', me.tip, { g: .55 }); me.tipTo = [p[0] + rr(-.12, .12), p[1] + rr(-.02, .05), p[2] + rr(-.26, .26)]; yield .75 + R_() * .3; } }; yield* touch([8.95, .72, 10.5], 4); G.snd('huff', me.tip, { i: 1, g: .55 }); yield .8; me.doorTo = 11.7; yield* touch([8.98, .74, 12.7], 4); me.tipTo = [9.75, .44, 12.1]; yield 1.2; G.snd('jar', [10.05, .4, 12.1], { g: .7 }); { const o = me.bowl; G.go(function* () { for (let k = 0; k < 14; k++) { o.position.y = Math.max(.03, .40 - .0042 * k * k); o.position.x = 10.05 + k * .012; o.rotation.z = -k * .16; yield .03; } G.snd('break', [10.2, .05, 12.1], { g: .8 }); }); } yield 1.6;
    /* and to him. Whoever keeps still is let alone */
    me.doorTo = 12.4; me.tipTo = [10.05, .62, 12.82]; G.hum('heart', .9, S.eye, 260); G.say(['Keep still.', 'Ne bouge plus.'], 3); yield 2.2; let y0 = S.yaw, p0 = S.pitch, sum = 0; me.watch = 1; const move = () => { const d = Math.abs(near5(S.yaw - y0)) + Math.abs(S.pitch - p0); y0 = S.yaw; p0 = S.pitch; sum = Math.max(0, sum + d - .0016); return sum > .34; };
    for (const [p, w, k, i, v] of [[[10.28, .64, 12.95], 2.2, 'sniff', 2, 1.2], [[10.36, .70, 13.16], 1.8, 'huff', 2, .9], [[10.30, .52, 12.70], 1.7, 'sniff', 3, 1.2], [[10.40, .74, 13.0], 2.4, 'feel', 2, .9]]) { me.tipTo = p; G.snd(k, me.tip, { i, g: v }); for (let j = 0; j < w * 10; j++) { yield .1; if (move()) { yield* me.fail(G); return; } } }
    me.watch = 0; me.tipTo = [10.50, .47, 12.46]; yield 1.7; G.snd('chain', [10.5, .4, 12.4], { g: .45 }); me.held = 1; yield .7; G.say(['It has found the iron hook. He picked it up yesterday, at the mouth of the gorge, and put it under his head.', 'Ça a trouvé le crochet de fer. Il l’avait ramassé hier à l’entrée de la gorge et l’avait mis sous sa tête.']); me.sniff = .4; me.tipTo = [9.9, .75, 12.5]; yield 5.2; G.hum('heart', 0); me.sniff = 0; me.quick = .8; me.doorTo = 11.4; me.tipTo = [8.4, .5, 11.5]; G.snd('feel', me.tip, { i: 3, g: .7 }); yield 2.4; me.tipTo = [6.6, .9, 11.2]; yield 1.6; me.in_ = 0; yield 2.2; G.snd('moan', [5, 4.5, 11.5], { i: 0, g: 1.7, wet: .6 }); G.shake(.9); me.blow = .5; yield 7.4; me.hook.visible = false; g.clip = 'walk'; g.row = 6; g.v = 1.35; yield () => g.z > 25; G.say(['It goes on, slowly. Nobody says a word until morning.', 'Ça s’en va, lentement. Jusqu’au matin, personne ne dit un mot.']); G.lid(1, 3.4); yield 4.6;
    /* the morning */
    g.on = 0; me.guard = null; me.dawn = 1; S.R.scene.remove(S.R.dome); { const m = new T3.ShaderMaterial({ side: T3.BackSide === undefined ? 1 : T3.BackSide, depthWrite: false, uniforms: { h: { value: me.hz = new T3.Vector3(.092, .106, .128) } }, vertexShader: 'varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 h;varying float y;void main(){gl_FragColor=vec4(h*(1.+.18*smoothstep(-2.,40.,y)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }); m.name = 'dawn5'; const o = new T3.Mesh(new T3.SphereGeometry(70, 24, 16), m); o.position.set(9.7, 0, 20); o.frustumCulled = false; o.renderOrder = -5; S.R.scene.add(o); } me.fv = .0; me.fire.on = 0; me.lamp.on = 0; me.amb = [.42, .48, .56]; me.ambV = 1.2; me.haze = [.092, .106, .128]; S.fog = S.fogTo = .105; me.exp = 1.0; for (const [, , o] of me.pr) o.visible = true; for (const m of me.sl) m.gone(); me.front.visible = false; for (const b of me.bk.slice(3)) b.on = 0; for (let i = 0; i < 3; i++) G.man(['levy', S.o.look || 'you'], [[13.6, 0, 16.6], [14.2, 0, 17.5], [6.6, 0, 19.2]][i], [2.6, 3.6, 1.2][i], i === 2 ? 'low' : 'stand'); S.x = 9.72; S.z = 13.6; S.yaw = PI; S.pitch = 0; me.eye = [10.72, .66, 13.02]; G.hum('wind', .07, null, 700); G.lid(0, 2.6); for (let k = 0; k <= 30; k++) { me.up = sm5(0, 1, k / 30); yield .05; } S.at = null; S.roll = 0; me.eye = null; G.free(); G.say(['Fog. The others are standing in front of the tent and looking at the ground.', 'Du brouillard. Les autres sont devant la tente et regardent le sol.']);
    const q = me.pr.map(p => [p, Math.hypot(p[0] - 9.7, p[1] - 17.5)]).sort((a, b) => a[1] - b[1])[0][0]; G.use([q[0], .1, q[1]], ['Kneel down', 'S’agenouiller'], () => { me.saw = 1; S.lowTo = 1; G.snd('sand', [q[0], .1, q[1]], { g: .5 }); G.say(['A round print, as wide as a cart wheel. Twelve of them between the tents. Not one rope is torn.', 'Une empreinte ronde, large comme une roue de charrette. Il y en a douze entre les tentes. Pas une corde n’est arrachée.']); }, { r: 2.4, a: .9 }); yield () => me.saw; yield 5.4; S.lowTo = 0; yield 1; me.late = 1; me.W5 = null; Object.assign(g, { on: 1, x: 7.2, z: 30.5, yaw: .22, clip: 'walk', row: 4, v: .55, loud: .5 }); G.snd('moan', [8, 6, 40], { i: 1, g: 1.1, wet: 1 }); G.face([7.6, 4.4, 32], 1.7, 6); yield 2.6; G.say(['At the end of the gorge something is walking away, taller than the rocks. On its back stands an old wooden tower. There is nobody in it.', 'Au bout de la gorge, quelque chose s’éloigne, plus haut que les rochers. Sur son dos, une vieille tour de bois. Il n’y a personne dedans.']); yield 8.6;
    G.end(0, ['“He has been looking for his driver since my grandfather was a boy,” says the shepherd. “He feels every man who sleeps here. Then he goes on.” The hook had borne the mark of an army that went into these mountains and never came out.', '« Il cherche son cornac depuis que mon grand-père était petit, dit le berger. Il touche chaque homme qui dort ici. Puis il repart. » Le crochet portait la marque d’une armée entrée dans ces montagnes et jamais ressortie.']);
  },
  /* he moved */
  *fail(G) { const me = this, S = G.S, g = me.G5; me.quick = 9; G.hum('heart', 0); me.tipTo = [9.5, 1.15, 12.6]; me.sniff = 0; yield .55; G.snd('blast', [8.6, 1.6, 12.4], { i: 0, g: 2.6, wet: .2 }); G.shake(2.2); me.blow = 3; me.tipTo = [10.5, .8, 13.1]; yield .35; G.snd('rip', [9.4, 2, 12.4], { g: 2.2 }); for (const o of me.walls) o.visible = false; me.lamp.on = 0; Object.assign(g, { x: 8.6, z: 14.6, yaw: 0, clip: 'walk', row: 12, v: 2.6, loud: 1.5 }); me.in_ = 0; me.tr.visible = false; me.fv = 3.2; G.shake(2.4); G.gust(1); yield 1.25; G.snd('giant', [10.4, .3, 13.4], { i: 0, g: 2.4 }); G.shake(3); yield .16; G.lid(1, .05); G.end(4, ['The tent was gone, and the fire, and the blankets. All five are alive. None of them can say how tall it was. They only say: “It was standing over us. Then it heard {me} breathing, and went away.”', 'La tente avait disparu, et le feu, et les couvertures. Les cinq sont vivants. Aucun ne sait dire quelle taille ça faisait. Ils disent seulement : « C’était au-dessus de nous. Puis ça a entendu {me} respirer, et c’est parti. »'], { dead: 1 }); }
};
/* a house in which every wall shows the one who has just come in */
PLACES.draw = { deep: 1, title: ['The house in the picture', 'La maison du dessin'], intro: ['{me} is holding the boy’s sheet in his hand. No doubt: this is the house.', '{me} tient la feuille du garçon à la main. Pas de doute : c’est cette maison.'], sky: 'night', fog: .035, haze: [.010, .012, .018], echo: [.7, .5, .3], yaw: 0, amb: [.16, .20, .32], ambV: .42, env: .06, sun: { c: [.42, .54, .85], v: .15 }, torchV: 13,
  floors: [{ y: 0, h: 2.5, wall: 'plaster', floor: 'plank', out: 'earth', map: ['#########', '#...4...#', '#.......#', '#.......#', '####D####', '#.......#', '#.......#', '#.......#', '####D####', '#.......#', '#.......#', '#.......#', '####D####', '#.......#', '#.......#', '#.......#', '####D####', ',,,,,,,,,', ',,,,,,,,,', ',,,,@,,,,', ',,,,,,,,,'] }],
  build(G) { const me = this, g = G.L.g, S = G.S; G.table({ x: 6.7, y: 0, z: 14.3, k: 0 }, 1.1, .7, .72); G.stool(5.7, 0, 14.6, 0, .4); G.pot(6.9, .72, 14.2, 1); G.bowl(6.5, .72, 14.4, 1); G.hearth({ x: 1.8, y: 0, z: 15, k: 0 }, 0).on = 0; g.box(7.94, 1.2, 14.4, .04, .5, .5, 'black'); G.cot({ x: 7.3, y: 0, z: 10.4, k: 0 }, 0, 'linen'); G.chest({ x: 1.7, y: 0, z: 11.4, k: 0 }, PI2); G.shelf({ x: 7.7, y: 0, z: 6.2, k: 0 }, -PI2, 4, 1.5, (x, y, z, i) => i % 3 ? G.scroll(x, y, z, i) : G.pot(x, y, z, .8)); G.stool(2, 0, 7.2, 0, 1); G.table({ x: 1.9, y: 0, z: 2.2, k: 0 }, .9, 1.3, .74);
    for (let i = 0; i < 9; i++) g.beam([1.62 + i * .06, .75, 1.9 + (i * 37 % 10) * .05], [1.67 + i * .06, .755, 1.98 + (i * 37 % 10) * .05], .008, 'black'); g.box(2.0, .745, 2.55, .42, .006, .56, 'paper', .2); me.s1 = G.sheet(2.5, 1.5, 13.02, 0, 1); me.s2 = G.sheet(1.02, 1.5, 9.9, 1, 0); me.s3 = G.sheet(6.2, 1.55, 5.02, 0, 1, .66, .88); me.s4 = G.sheet(4.5, 1.55, 1.02, 0, 1, .72, .96); me.more = []; for (const [x, y, z, a, b, t] of [[1.02, 1.62, 5.9, 1, 0, .03], [1.02, 1.40, 6.7, 1, 0, -.05], [7.98, 1.95, 7.5, -1, 0, .04], [2.5, 1.55, 1.02, 0, 1, -.04], [3.4, 1.44, 1.02, 0, 1, .05], [5.9, 1.60, 1.02, 0, 1, .02], [6.7, 1.42, 1.02, 0, 1, -.06], [7.98, 1.5, 1.8, -1, 0, .03], [7.98, 1.58, 2.7, -1, 0, -.03], [1.02, 1.75, 1.6, 1, 0, .05], [1.02, 1.62, 3.3, 1, 0, -.02], [2.2, 1.5, 3.98, 0, -1, .04], [6.4, 1.5, 3.98, 0, -1, -.05]]) me.more.push(G.sheet(x, y, z, a, b, .50, .67, t));
    for (const [x, y, z, nx, nz] of [[1.02, 1.66, 14.2, 1, 0], [7.98, 1.66, 9.4, -1, 0], [1.02, 1.66, 7.4, 1, 0], [6.9, 1.66, 3.98, 0, -1], [3.1, 1.66, 3.98, 0, -1]]) g.box(x, y, z, nx ? .02 : .07, .035, nz ? .02 : .07, 'black'); },
  /* before a sheet he lowers the torch */
  tick(G) { const S = G.S; S.dropTo = [[2.5, 13.02], [1.02, 9.9], [6.2, 5.02], [4.5, 1.02]].some(([x, z]) => G.seen({ x, z, k: 0 }, .7, 1.9)()) ? 1 : 0; },
  *run(G) {
    const me = this, S = G.S, D = [0, 1, 2, 3].map(i => G.door(i)).sort((a, b) => b.d.z - a.d.z), he = wearM(S.o.look || 'you'), him = G.wear(['tunic', 'hood', 'cloak'], ['#0c0b0a', '#0a0a0a']), fig = (x, z, yaw) => ({ x, z, yaw, W: he, torch: 1, f: 20 }), swing = (d, a, f) => { const o = d.d.o, r = o.rotation.y; o.rotation.y = d.d.r0 + a; o.updateMatrixWorld(); const q = f(); o.rotation.y = r; return q; }; G.hum('wind', .06, null, 500); yield () => S.z < 18.6; G.say(['No light, no smoke. The door is only pushed to.', 'Pas de lumière, pas de fumée. La porte est juste poussée.']);
    yield () => S.z < 15.9; me.s1.show(me.t1 = G.sketch([3.1, 2.05, 15.75], [2.5, 1.35, 13], [fig(2.55, 14.35, 0)], { fov: 1.12 })); yield G.both(G.near({ x: 2.5, z: 13.4, k: 0 }, 1.75), G.seen({ x: 2.5, z: 13.02, k: 0 }, .55, 3)); G.snd('coal', [4.5, 1.4, 8.5], { i: 0, g: .30 }); yield 1.2; G.say(['A drawing in charcoal. This room, this table. And a man with a torch, seen from behind.', 'Un dessin au charbon. Cette pièce, cette table. Et un homme avec une torche, vu de dos.']); yield 5.2; G.say(['He looks round. Nobody. The paper is yellow, the drawing was hanging there long before tonight.', 'Il se retourne. Personne. Le papier est jaune, le dessin est là depuis bien avant cette nuit.']); yield 1.5;
    yield () => S.z < 11.75; me.t2 = swing(D[1], 1.75, () => G.sketch([6.3, 2.30, 9.25], [2.75, .95, 11.0], [fig(2.35, 10.0, PI2)], { fov: 1.12 })); me.s2.show(me.t2); yield () => S.z < 11.2; D[1].close(1.1); G.snd('creak', D[1].p, { g: .6 }); yield G.both(G.near({ x: 1.4, z: 9.9, k: 0 }, 1.8), G.seen({ x: 1.02, z: 9.9, k: 0 }, .55, 3)); yield 1.2; G.say(['Him again. He is standing here, before this sheet. And behind him the door is open.', 'Encore lui. Il est là, devant cette feuille. Et derrière lui, la porte est ouverte.']); yield 4.6; if (!D[1].shut) D[1].close(3); yield 1.1; G.say(['But the door is shut. He can see it from here.', 'Pourtant, la porte est fermée. Il la voit d’ici.']); yield G.seen({ x: D[1].d.x, z: D[1].d.z, k: 0 }, .6, 9); yield 2.2; D[1].open(1.75, .55); G.snd('creak', D[1].p, { i: 2, g: 1.2 }); G.gust(.5); G.shake(.3); yield 2.6; G.snd('coal', [4.5, 1.4, 6], { i: 1, g: .5 });
    yield () => S.z < 7.7; for (const [i, q] of me.more.slice(0, 3).entries()) q.show([me.t1, me.t2, me.t1][i]); me.s3.show(swing(D[2], 1.75, () => G.sketch([6.2, 1.62, 5.12], [5.0, 1.22, 8.2], [fig(5.75, 6.85, .12), { x: 4.5, z: 8.62, yaw: PI, W: him, size: 1.16, f: 10, seed: .2 }], { fov: 1.15 }))); yield G.both(G.near({ x: 6.2, z: 5.4, k: 0 }, 1.8), G.seen({ x: 6.2, z: 5.02, k: 0 }, .55, 3)); yield 1.4; G.say(['This one looks back at him. In it he can see what is behind him.', 'Celui-ci le regarde. On y voit ce qu’il y a derrière lui.']); yield 3.4; G.snd('plank', [4.5, .1, 8.4], { g: 1.1, r: .8 }); G.hum('heart', .7, S.eye, 260); me.look = S.t; yield G.any(G.seen({ x: 4.5, z: 8.3, k: 0 }, .5, 9), G.after(7)); G.gust(.8); yield 1.0; G.say(['The doorway is empty. On the threshold lies a little black dust.', 'L’embrasure est vide. Sur le seuil, un peu de poussière noire.']); yield 2.6; G.hum('heart', 0); G.hum('draw', .75, [4.5, 1.4, .4]);
    const T_ = [me.t1, me.t2, me.t1]; me.more.slice(3).forEach((q, i) => q.show(i % 3 === 1 ? G.S.p.t2 : T_[i % 3])); me.s4.show(G.sketch([4.92, 1.98, 3.0], [4.42, 1.50, 1.0], [fig(4.5, 2.15, 0)], { fov: .80 })); yield () => S.z < 3.7; yield 1; G.say(['Sheets on every wall. The same man, a hundred times, in this house. Behind the plaster somebody is drawing, quick and light.', 'Des feuilles sur tous les murs. Le même homme, cent fois, dans cette maison. Derrière le plâtre, quelqu’un dessine, vite et léger.']); yield G.both(G.near({ x: 4.5, z: 1.3, k: 0 }, 1.75), G.seen({ x: 4.5, z: 1.02, k: 0 }, .55, 3)); G.hum('draw', 0); yield 2.4; G.say(['The last sheet. His shoulder, his collar, a strand of wool on it. Whoever drew this stood one step behind him.', 'La dernière feuille. Son épaule, son col, un brin de laine dessus. Celui qui a dessiné ça était à un pas derrière lui.']); yield 5.6; D[3].slam(1.7); yield 1.4; G.torch(.45, .4); yield .8; G.hum('heart', .9, S.eye, 260); G.snd('coal', G.behind(1.1, -.1), { i: 2, g: 1.1 }); yield 1.9; G.snd('coal', G.behind(.9, -.1, .3), { i: 3, g: 1.2 }); yield 2; G.say(['“Do not turn round,” says somebody quietly. “I am nearly finished.”', '« Ne te retourne pas, dit quelqu’un tout bas. J’ai presque fini. »']); yield 4.2;
    const a = yield G.ask(['It is a friendly voice.', 'C’est une voix aimable.'], [['Stand still', 'Rester immobile'], ['Turn round', 'Se retourner'], ['Put out the torch', 'Éteindre la torche']]);
    if (a === 0) { for (let i = 0; i < 4; i++) { G.snd('coal', G.behind(1 - i * .12, -.1, (i % 2 - .5) * .8), { i, g: 1.1 }); yield 1.5 + i * .2; } G.snd('sniff', G.behind(.35, 0, .2), { i: 1, g: .8 }); yield 1.6; G.say(['“Thank you. The others all ran away.”', '« Merci. Les autres se sont tous enfuis. »']); yield 4; G.snd('plank', G.behind(2), { g: .7 }); yield .8; G.snd('latch', [6.9, 1, 3.9], { g: .6 }); G.torch(1, 1); G.hum('heart', 0); yield 1.6; G.end(0, ['In every room there were holes in the wall, at the height of a man. For years somebody has been drawing whoever comes, for a king that nobody knows. We carried out four hundred sheets. On one of them it is you. You are asleep.', 'Dans chaque pièce, il y avait des trous dans le mur, à hauteur d’homme. Depuis des années, quelqu’un dessine tous ceux qui viennent, pour un roi que personne ne connaît. Nous avons sorti quatre cents feuilles. Sur l’une d’elles, c’est toi. Tu dors.']); return; }
    if (a === 1) { G.torch(1, 2); G.face([4.5, 1.6, 3.98], 5, 1.6); G.snd('cloth', G.behind(1), { g: 1 }); G.shake(.9); yield .9; me.him = G.man(him, [6.9, 0, 3.6], -1.2, 'stand', { block: 0, size: 1.16 }); yield .12; me.him.gone(); G.snd('bang', [6.9, 1, 3.9], { g: 2 }); G.gust(1); yield 1.6; G.say(['Nobody. Only behind the wall somebody is running, up, along the ceiling, away.', 'Personne. Seulement, derrière le mur, quelqu’un court, monte, passe au-dessus du plafond et s’éloigne.']); for (let i = 0; i < 9; i++) { G.snd('plank', [6.9 - i * .5, 2.4, 3.8 + i * 1.1], { g: 1.1 - i * .09, r: .9 }); yield .24; } G.hum('heart', 0); yield 3; G.end(3, ['We tore open the wall. A passage, two hands wide, round the whole house. In it a stool, a lamp, and one sheet that was not finished: your gate, seen from inside.', 'Nous avons ouvert le mur. Un couloir, large de deux mains, fait tout le tour de la maison. Dedans, un tabouret, une lampe et une feuille pas finie : la porte de ta ville, vue de l’intérieur.']); return; }
    G.torch(0, 3); yield 1.6; G.hum('heart', 1, S.eye, 260); yield 1.6; G.say(['Dark. For a moment it is quite still.', 'Le noir. Un instant, plus un bruit.']); yield 3.4; G.hum('draw', 1.2, G.behind(.7, 0)); yield 3.2; G.say(['The charcoal goes on. He needs no light.', 'Le charbon continue. Il n’a pas besoin de lumière.']); yield 4.6; G.snd('sniff', G.behind(.25, 0, .12), { i: 2, g: 1.3 }); G.shake(1); yield .6; G.end(4, ['{me} ran through four rooms in the dark without touching one wall. He will not say how he found the doors. In the morning a sheet hung on your gate. It shows him running. From behind.', '{me} a traversé quatre pièces en courant, dans le noir, sans toucher un seul mur. Il ne veut pas dire comment il a trouvé les portes. Le matin, une feuille pendait à la porte de ta ville. On l’y voit courir. De dos.']);
  } };
const wearM = lk => { const W = wear('spear', lk); return Object.assign({}, W, { p: [...W.p.filter(p => !/spear|round|oval|tower/.test(p)), 'cloak'] }); };

window.Walk = typeof Walk === 'undefined' ? null : Walk;
/* ---------- the files ---------- */
const VER = '?' + (((document.currentScript || {}).src || '').split('?')[1] || ''), DIR = ((document.currentScript || {}).src || '').replace(/[^/]*$/, '');
const load = async () => {
  const c = document.createElement('canvas').getContext('webgl2'); if (!c) return; const lost = c.getExtension('WEBGL_lose_context'); if (lost) lost.loseContext();
  /* the packed file is half as big; a browser that cannot unpack it takes the plain one */
  const raw = n => fetch(DIR + n + VER).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }), bin2 = async n => { if (typeof DecompressionStream === 'undefined') return raw(n); try { const r = await fetch(DIR + n + '.gz' + VER); if (!r.ok) throw 0; return await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); } catch (e) { return raw(n); } };
  const pic = n => new Promise((f, g) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => f(i); i.onerror = g; i.src = DIR + n + VER; }), [bin, img] = await Promise.all([bin2('parts.bin'), pic('weaves.webp')]);
  const n = new DataView(bin).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, n))), o = 4 + n; P = { H, at: (T, [a, k]) => new T(bin, o + a, k), geo: {} }; for (const k in H.models) P.geo[k] = H.models[k].map(q => partGeo(q));
  const layers = img => { const cv = document.createElement('canvas'), N = img.width, L = img.height / N; cv.width = N; cv.height = img.height; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0); const wv = new T3.DataArrayTexture(new Uint8Array(g.getImageData(0, 0, N, img.height).data.buffer), N, N, L); wv.wrapS = wv.wrapT = T3.RepeatWrapping; wv.minFilter = T3.LinearMipmapLinearFilter; wv.magFilter = T3.LinearFilter; wv.generateMipmaps = true; wv.anisotropy = 4; wv.needsUpdate = true; return wv; }; U.tWv.value = layers(img);
  P.an = P.at(Uint16Array, H.anim); const pxs = new Uint16Array(H.rows * H.bones * 12); pxs.set(P.an); const ta = new T3.DataTexture(pxs, H.bones * 3, H.rows, T3.RGBAFormat, T3.HalfFloatType); ta.minFilter = ta.magFilter = T3.LinearFilter; ta.needsUpdate = true; U.tAn.value = ta; U.uAn.value.set(1 / (H.bones * 3), 1 / H.rows);
  const A = Air.tile(), D = new Uint8Array(A.N * A.N * 4); for (let i = 0; i < A.N * A.N; i++) { D[i * 4] = A.r[i] * 255; D[i * 4 + 1] = A.g[i] * 255; D[i * 4 + 3] = 255; } const tx = new T3.DataTexture(D, A.N, A.N); tx.wrapS = tx.wrapT = T3.RepeatWrapping; tx.minFilter = T3.LinearMipmapLinearFilter; tx.magFilter = T3.LinearFilter; tx.generateMipmaps = true; tx.needsUpdate = true; U.tAir.value = tx;
  /* 4 x 4 pictures in one file, one after the other, so that the page never stops for long. rg: only two numbers for every point */
  const tiles = async (img, rg, cnt = 16) => { const N = img.width >> 2, c2 = document.createElement('canvas'), q = rg ? 2 : 4, D2 = new Uint8Array(N * N * q * cnt); c2.width = c2.height = N; const g = c2.getContext('2d', { willReadFrequently: true }); for (let k = 0; k < cnt; k++) { g.drawImage(img, (k & 3) * N, (k >> 2) * N, N, N, 0, 0, N, N); const d = g.getImageData(0, 0, N, N).data; if (!rg) D2.set(d, k * N * N * 4); else for (let i = 0, o = k * N * N * 2; i < N * N; i++) { D2[o + i * 2] = d[i * 4]; D2[o + i * 2 + 1] = d[i * 4 + 1]; } await new Promise(r => setTimeout(r, 0)); } const t = new T3.DataArrayTexture(D2, N, N, cnt); if (rg) { t.format = 1030; t.unpackAlignment = 1; } t.wrapS = t.wrapT = T3.RepeatWrapping; t.minFilter = T3.LinearMipmapLinearFilter; t.magFilter = T3.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const best = n => pic(n + '.avif').catch(() => pic(n + '.webp')), gray = img => { const c2 = document.createElement('canvas'), w = c2.width = img.width, h = c2.height = img.height, g = c2.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, w, h).data, o = new Uint8Array(w * h); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; const t = new T3.DataTexture(o, w, h, 1028); t.minFilter = T3.LinearMipmapLinearFilter; t.magFilter = T3.LinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
  /* leaves: the upper half of the picture is the colour, the lower half says where there is nothing */
  const leaves3 = async img => { const N = img.width >> 2, c2 = document.createElement('canvas'), D2 = new Uint8Array(N * N * 4 * 8); c2.width = c2.height = N; const g = c2.getContext('2d', { willReadFrequently: true }); for (let k = 0; k < 8; k++) { const x = (k & 3) * N, y = (k >> 2) * N, o = k * N * N * 4; g.drawImage(img, x, y, N, N, 0, 0, N, N); D2.set(g.getImageData(0, 0, N, N).data, o); g.drawImage(img, x, y + 2 * N, N, N, 0, 0, N, N); const a = g.getImageData(0, 0, N, N).data; for (let i = 0; i < N * N * 4; i += 4) D2[o + i + 3] = a[i]; await new Promise(r => setTimeout(r, 0)); } const t = new T3.DataArrayTexture(D2, N, N, 8); t.wrapS = t.wrapT = T3.RepeatWrapping; t.minFilter = T3.LinearMipmapLinearFilter; t.magFilter = T3.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
  const things3 = b => { const n = new DataView(b).getUint32(0, true), H3 = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = 4 + n, at = (T, [a, k]) => new T(b, o + a, k), R3 = {}; for (const k in H3.models) R3[k] = H3.models[k].map(q => { const ps = at(Int16Array, q.pos), f = new Float32Array(ps.length); for (let i = 0; i < f.length; i++) f[i] = ps[i] / q.sc; let u = null; if (q.uv) { const uv = at(Uint16Array, q.uv); u = new Float32Array(uv.length); for (let i = 0; i < u.length; i++) u[i] = uv[i] / 4096; u = new T3.BufferAttribute(u, 2); } return { p: new T3.BufferAttribute(f, 3), n: new T3.BufferAttribute(at(Int8Array, q.nor), 3, true), o: new T3.BufferAttribute(at(Uint8Array, q.ao), 1, true), u, i: new T3.BufferAttribute(at(Uint16Array, q.idx), 1), page: q.page, top: q.top, rad: q.rad }; }); return R3; };
    P.ready = Promise.all([best('stone-c'), best('stone-r'), bin2('hand.bin'), pic('fire.webp'), best('land-c'), best('land-r'), bin2('things.bin'), pic('leaves.webp'), bin2('beasts.bin')]).then(async ([c3, r3, h3, f3, lc, lr, th, le, be]) => { P.BE = beasts3(be); P.hand = h3; P.fi = gray(f3); P.co = U.tCo.value = await tiles(c3); P.re = U.tRe.value = await tiles(r3, 1); U.tLc.value = await tiles(lc, 0, 8); U.tLr.value = await tiles(lr, 1, 8); U.tLe.value = await leaves3(le); P.th = things3(th); return 1; }); await P.ready; Field.use(Scene3); };
Field.three = load().then(() => 1, e => { console.error('new picture:', e); return 0; });
})();
