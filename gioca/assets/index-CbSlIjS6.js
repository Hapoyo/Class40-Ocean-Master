(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const ae=.514444,ff=1852,j=(r,t,e)=>Math.max(t,Math.min(e,r)),Le=(r,t,e)=>r+(t-r)*e,qt=r=>r*Math.PI/180,zn=r=>r*180/Math.PI,Xt=r=>(r%360+360)%360,Wt=(r,t)=>{const e=Xt(r-t);return e>180?e-360:e},$i=(r,t,e)=>{const n=j((e-r)/(t-r),0,1);return n*n*(3-2*n)},ro=(r,t,e)=>Math.abs(t-r)<=e?t:r+Math.sign(t-r)*e;function pn(r,t){if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++){const[n,i]=r[e];if(t<=n){const[s,a]=r[e-1];return Le(a,i,(t-s)/(n-s))}}return r[r.length-1][1]}const li=(r,t,e,n)=>Xt(zn(Math.atan2(e-r,t-n))),en=(r,t,e,n)=>Math.hypot(e-r,n-t),Ot=r=>[Math.sin(qt(r)),-Math.cos(qt(r))];function Ri(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Rs=r=>{const t=r<0?"-":"",e=Math.floor(Math.abs(r)),n=Math.floor(e/3600),i=String(Math.floor(e%3600/60)).padStart(2,"0"),s=String(e%60).padStart(2,"0");return n?`${t}${n}:${i}:${s}`:`${t}${i}:${s}`},Cs=r=>String(Math.round(Xt(r))%360).padStart(3,"0");function ao(r,t){const e=r.length;if(t<=r[0][0])return r[0][1];if(t>=r[e-1][0])return r[e-1][1];let n=0;for(;t>r[n+1][0];)n++;const i=h=>(r[h+1][1]-r[h][1])/(r[h+1][0]-r[h][0]),s=h=>{if(h===0)return i(0);if(h===e-1)return i(e-2);const u=i(h-1),f=i(h);return u*f<=0?0:2*u*f/(u+f)},a=r[n+1][0]-r[n][0],o=(t-r[n][0])/a,l=o*o,c=l*o;return(2*c-3*l+1)*r[n][1]+(c-2*l+o)*a*s(n)+(3*l-2*c)*r[n+1][1]+(c-l)*a*s(n+1)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nh="180",dm=0,Vh=1,fm=2,pf=1,mf=2,ei=3,Hn=0,qe=1,He=2,ri=0,Ps=1,oo=2,Gh=3,Wh=4,gf=5,yi=100,pm=101,mm=102,gm=103,vm=104,xm=200,jl=201,_m=202,ym=203,Kl=204,Zl=205,Mm=206,wm=207,Sm=208,bm=209,Tm=210,Em=211,Am=212,Rm=213,Cm=214,Jl=0,Ql=1,tc=2,ks=3,ec=4,nc=5,ic=6,sc=7,vf=0,Pm=1,Lm=2,Ti=0,xf=1,_f=2,yf=3,ih=4,Mf=5,wf=6,Sf=7,Xh="attached",Dm="detached",bf=300,Bs=301,Hs=302,rc=303,ac=304,bo=306,ci=1e3,Si=1001,lo=1002,nn=1003,Tf=1004,yr=1005,De=1006,Ka=1007,wn=1008,In=1009,Ef=1010,Af=1011,Or=1012,sh=1013,ji=1014,Pn=1015,an=1016,rh=1017,ah=1018,kr=1020,Rf=35902,Cf=35899,Pf=1021,Lf=1022,Je=1023,Br=1026,Hr=1027,oh=1028,lh=1029,Df=1030,ch=1031,hh=1033,Za=33776,Ja=33777,Qa=33778,to=33779,oc=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37808,mc=37809,gc=37810,vc=37811,xc=37812,_c=37813,yc=37814,Mc=37815,wc=37816,Sc=37817,bc=37818,Tc=37819,Ec=37820,Ac=37821,Rc=36492,Cc=36494,Pc=36495,Lc=36283,Dc=36284,Ic=36285,Nc=36286,Vr=2300,Gr=2301,zo=2302,qh=2400,$h=2401,Yh=2402,Im=2500,Nm=0,If=1,Uc=2,Um=3200,Fm=3201,Nf=0,zm=1,Mi="",Re="srgb",sn="srgb-linear",co="linear",fe="srgb",ns=7680,jh=519,Om=512,km=513,Bm=514,Uf=515,Hm=516,Vm=517,Gm=518,Wm=519,Fc=35044,hi=35048,Kh="300 es",Bn=2e3,ho=2001;class Ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zh=1234567;const Cr=Math.PI/180,Vs=180/Math.PI;function Sn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[r&255]+Ve[r>>8&255]+Ve[r>>16&255]+Ve[r>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Qt(r,t,e){return Math.max(t,Math.min(e,r))}function uh(r,t){return(r%t+t)%t}function Xm(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function qm(r,t,e){return r!==t?(e-r)/(t-r):0}function Pr(r,t,e){return(1-e)*r+e*t}function $m(r,t,e,n){return Pr(r,t,1-Math.exp(-e*n))}function Ym(r,t=1){return t-Math.abs(uh(r,t*2)-t)}function jm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Km(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Zm(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Jm(r,t){return r+Math.random()*(t-r)}function Qm(r){return r*(.5-Math.random())}function t0(r){r!==void 0&&(Zh=r);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e0(r){return r*Cr}function n0(r){return r*Vs}function i0(r){return(r&r-1)===0&&r!==0}function s0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function r0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function a0(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function pe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const o0={DEG2RAD:Cr,RAD2DEG:Vs,generateUUID:Sn,clamp:Qt,euclideanModulo:uh,mapLinear:Xm,inverseLerp:qm,lerp:Pr,damp:$m,pingpong:Ym,smoothstep:jm,smootherstep:Km,randInt:Zm,randFloat:Jm,randFloatSpread:Qm,seededRandom:t0,degToRad:e0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:s0,floorPowerOfTwo:r0,setQuaternionFromProperEuler:a0,normalize:pe,denormalize:Cn};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let g=1-o;const m=l*f+c*d+h*p+u*v,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const S=Math.sqrt(y),_=Math.atan2(S,m*M);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S}const x=o*M;if(l=l*g+f*x,c=c*g+d*x,h=h*g+p*x,u=u*g+v*x,g===1-o){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new D,Jh=new Gn;class Kt{constructor(t,e,n,i,s,a,o,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],M=i[1],y=i[4],x=i[7],S=i[2],_=i[5],T=i[8];return s[0]=a*v+o*M+l*S,s[3]=a*g+o*y+l*_,s[6]=a*m+o*x+l*T,s[1]=c*v+h*M+u*S,s[4]=c*g+h*y+u*_,s[7]=c*m+h*x+u*T,s[2]=f*v+d*M+p*S,s[5]=f*g+d*y+p*_,s[8]=f*m+d*x+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ko.makeScale(t,e)),this}rotate(t){return this.premultiply(ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ko=new Kt;function Ff(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Wr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function l0(){const r=Wr("canvas");return r.style.display="block",r}const Qh={};function Xr(r){r in Qh||(Qh[r]=!0,console.warn(r))}function c0(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const tu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){const r={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===fe&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[sn]:{primaries:t,whitePoint:n,transfer:co,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),r}const oe=h0();function ai(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ls(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let is;class u0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=Wr("canvas")),is.width=t.width,is.height=t.height;const i=is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ai(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let d0=0;class dh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Sn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Bo(i[a].image)):s.push(Bo(i[a]))}else s=Bo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Bo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?u0.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let f0=0;const Ho=new D;class Fe extends Ks{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=Si,i=Si,s=De,a=wn,o=Je,l=In,c=Fe.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Sn(),this.name="",this.source=new dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ho).x}get height(){return this.source.getSize(Ho).y}get depth(){return this.source.getSize(Ho).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=bf;Fe.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(d+1)/2,S=(m+1)/2,_=(h+f)/4,T=(u+v)/4,R=(p+g)/4;return y>x&&y>S?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=_/n,s=T/n):x>S?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=_/i,s=R/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=T/s,i=R/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class p0 extends Ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Fe(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new dh(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $e extends p0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zf extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Of extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),la.subVectors(this.max,ir),ss.subVectors(t.a,ir),rs.subVectors(t.b,ir),as.subVectors(t.c,ir),ui.subVectors(rs,ss),di.subVectors(as,rs),Di.subVectors(ss,as);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Di.z,Di.y,ui.z,0,-ui.x,di.z,0,-di.x,Di.z,0,-Di.x,-ui.y,ui.x,0,-di.y,di.x,0,-Di.y,Di.x,0];return!Vo(e,ss,rs,as,la)||(e=[1,0,0,0,1,0,0,0,1],!Vo(e,ss,rs,as,la))?!1:(ca.crossVectors(ui,di),e=[ca.x,ca.y,ca.z],Vo(e,ss,rs,as,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new D,new D,new D,new D,new D,new D,new D,new D],bn=new D,oa=new Wn,ss=new D,rs=new D,as=new D,ui=new D,di=new D,Di=new D,ir=new D,la=new D,ca=new D,Ii=new D;function Vo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ii.fromArray(r,s);const o=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const m0=new Wn,sr=new D,Go=new D;class Xn{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):m0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Go)),this.expandByPoint(sr.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new D,Wo=new D,ha=new D,fi=new D,Xo=new D,ua=new D,qo=new D;class To{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wo.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Wo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=fi.dot(this.direction),l=-fi.dot(ha),c=fi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Wo).addScaledVector(ha,f),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,s){Xo.subVectors(e,t),ua.subVectors(n,t),qo.crossVectors(Xo,ua);let a=this.direction.dot(qo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,t);const l=o*this.direction.dot(ua.crossVectors(fi,ua));if(l<0)return null;const c=o*this.direction.dot(Xo.cross(fi));if(c<0||l+c>a)return null;const h=-o*fi.dot(qo);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(t,e,n,i,s,a,o,l,c,h,u,f,d,p,v,g){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,d,p,v,g)}set(t,e,n,i,s,a,o,l,c,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/os.setFromMatrixColumn(t,0).length(),s=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g0,t,v0)}lookAt(t,e,n){const i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),pi.crossVectors(n,cn),pi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),pi.crossVectors(n,cn)),pi.normalize(),da.crossVectors(cn,pi),i[0]=pi.x,i[4]=da.x,i[8]=cn.x,i[1]=pi.y,i[5]=da.y,i[9]=cn.y,i[2]=pi.z,i[6]=da.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],y=n[7],x=n[11],S=n[15],_=i[0],T=i[4],R=i[8],w=i[12],b=i[1],C=i[5],I=i[9],F=i[13],B=i[2],O=i[6],U=i[10],W=i[14],V=i[3],nt=i[7],ot=i[11],ft=i[15];return s[0]=a*_+o*b+l*B+c*V,s[4]=a*T+o*C+l*O+c*nt,s[8]=a*R+o*I+l*U+c*ot,s[12]=a*w+o*F+l*W+c*ft,s[1]=h*_+u*b+f*B+d*V,s[5]=h*T+u*C+f*O+d*nt,s[9]=h*R+u*I+f*U+d*ot,s[13]=h*w+u*F+f*W+d*ft,s[2]=p*_+v*b+g*B+m*V,s[6]=p*T+v*C+g*O+m*nt,s[10]=p*R+v*I+g*U+m*ot,s[14]=p*w+v*F+g*W+m*ft,s[3]=M*_+y*b+x*B+S*V,s[7]=M*T+y*C+x*O+S*nt,s[11]=M*R+y*I+x*U+S*ot,s[15]=M*w+y*F+x*W+S*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+v*(+e*l*d-e*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+g*(+e*c*u-e*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+m*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=u*g*c-v*f*c+v*l*d-o*g*d-u*l*m+o*f*m,y=p*f*c-h*g*c-p*l*d+a*g*d+h*l*m-a*f*m,x=h*v*c-p*u*c+p*o*d-a*v*d-h*o*m+a*u*m,S=p*u*l-h*v*l-p*o*f+a*v*f+h*o*g-a*u*g,_=e*M+n*y+i*x+s*S;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/_;return t[0]=M*T,t[1]=(v*f*s-u*g*s-v*i*d+n*g*d+u*i*m-n*f*m)*T,t[2]=(o*g*s-v*l*s+v*i*c-n*g*c-o*i*m+n*l*m)*T,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*T,t[4]=y*T,t[5]=(h*g*s-p*f*s+p*i*d-e*g*d-h*i*m+e*f*m)*T,t[6]=(p*l*s-a*g*s-p*i*c+e*g*c+a*i*m-e*l*m)*T,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*d+e*l*d)*T,t[8]=x*T,t[9]=(p*u*s-h*v*s-p*n*d+e*v*d+h*n*m-e*u*m)*T,t[10]=(a*v*s-p*o*s+p*n*c-e*v*c-a*n*m+e*o*m)*T,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=S*T,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*g+e*u*g)*T,t[14]=(p*o*i-a*v*i-p*n*l+e*v*l+a*n*g-e*o*g)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,v=a*h,g=a*u,m=o*u,M=l*c,y=l*h,x=l*u,S=n.x,_=n.y,T=n.z;return i[0]=(1-(v+m))*S,i[1]=(d+x)*S,i[2]=(p-y)*S,i[3]=0,i[4]=(d-x)*_,i[5]=(1-(f+m))*_,i[6]=(g+M)*_,i[7]=0,i[8]=(p+y)*T,i[9]=(g-M)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=os.set(i[0],i[1],i[2]).length();const a=os.set(i[4],i[5],i[6]).length(),o=os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);const c=1/s,h=1/a,u=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Bn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===Bn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ho)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Bn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===Bn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===ho)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new D,Tn=new Ht,g0=new D(0,0,0),v0=new D(1,1,1),pi=new D,da=new D,cn=new D,nu=new Ht,iu=new Gn;class Vn{constructor(t=0,e=0,n=0,i=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class kf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let x0=0;const su=new D,ls=new Gn,Zn=new Ht,fa=new D,rr=new D,_0=new D,y0=new Gn,ru=new D(1,0,0),au=new D(0,1,0),ou=new D(0,0,1),lu={type:"added"},M0={type:"removed"},cs={type:"childadded",child:null},$o={type:"childremoved",child:null};class Te extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new D,e=new Vn,n=new Gn,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Kt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fa.copy(t):fa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(rr,fa,this.up):Zn.lookAt(fa,rr,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(Zn),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,_0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new D(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new D,Jn=new D,Yo=new D,Qn=new D,hs=new D,us=new D,cu=new D,jo=new D,Ko=new D,Zo=new D,Jo=new ie,Qo=new ie,tl=new ie;class Mn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){En.subVectors(i,e),Jn.subVectors(n,e),Yo.subVectors(t,e);const a=En.dot(En),o=En.dot(Jn),l=En.dot(Yo),c=Jn.dot(Jn),h=Jn.dot(Yo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Jo.setScalar(0),Qo.setScalar(0),tl.setScalar(0),Jo.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),tl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Jo,s.x),a.addScaledVector(Qo,s.y),a.addScaledVector(tl,s.z),a}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),Jn.subVectors(t,e),En.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),En.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;hs.subVectors(i,n),us.subVectors(s,n),jo.subVectors(t,n);const l=hs.dot(jo),c=us.dot(jo);if(l<=0&&c<=0)return e.copy(n);Ko.subVectors(t,i);const h=hs.dot(Ko),u=us.dot(Ko);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(hs,a);Zo.subVectors(t,s);const d=hs.dot(Zo),p=us.dot(Zo);if(p>=0&&d<=p)return e.copy(s);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(us,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return cu.subVectors(s,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(cu,o);const m=1/(g+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function el(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=uh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=el(a,s,t+1/3),this.g=el(a,s,t),this.b=el(a,s,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=Re){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=Bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return oe.workingToColorSpace(Ge.copy(this),t),Math.round(Qt(Ge.r*255,0,255))*65536+Math.round(Qt(Ge.g*255,0,255))*256+Math.round(Qt(Ge.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ge.copy(this),e);const n=Ge.r,i=Ge.g,s=Ge.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Re){oe.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,i=Ge.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(pa);const n=Pr(mi.h,pa.h,e),i=Pr(mi.s,pa.s,e),s=Pr(mi.l,pa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Mt;Mt.NAMES=Bf;let w0=0;class Dn extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Ps,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Zl,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kl&&(n.blendSrc=this.blendSrc),this.blendDst!==Zl&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ii extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ni=S0();function S0(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function b0(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Qt(r,-65504,65504),ni.floatView[0]=r;const t=ni.uint32View[0],e=t>>23&511;return ni.baseTable[e]+((t&8388607)>>ni.shiftTable[e])}function T0(r){const t=r>>10;return ni.uint32View[0]=ni.mantissaTable[ni.offsetTable[t]+(r&1023)]+ni.exponentTable[t],ni.floatView[0]}class E0{static toHalfFloat(t){return b0(t)}static fromHalfFloat(t){return T0(t)}}const Ie=new D,ma=new it;let A0=0;class ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fc&&(t.usage=this.usage),t}}class Hf extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vf extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let R0=0;const vn=new Ht,nl=new Te,ds=new D,hn=new Wn,ar=new Wn,ke=new D;class ye extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ff(t)?Vf:Hf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(hn.min,ar.min),hn.expandByPoint(ke),ke.addVectors(hn.max,ar.max),hn.expandByPoint(ke)):(hn.expandByPoint(ar.min),hn.expandByPoint(ar.max))}hn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ke.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(t,c),ke.add(ds)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;const c=new D,h=new D,u=new D,f=new it,d=new it,p=new it,v=new D,g=new D;function m(R,w,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),o[R].add(v),o[w].add(v),o[b].add(v),l[R].add(g),l[w].add(g),l[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){const b=M[R],C=b.start,I=b.count;for(let F=C,B=C+I;F<B;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new D,x=new D,S=new D,_=new D;function T(R){S.fromBufferAttribute(i,R),_.copy(S);const w=o[R];y.copy(w),y.sub(S.multiplyScalar(S.dot(w))).normalize(),x.crossVectors(_,w);const C=x.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,w=M.length;R<w;++R){const b=M[R],C=b.start,I=b.count;for(let F=C,B=C+I;F<B;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hu=new Ht,Ni=new To,ga=new Xn,uu=new D,va=new D,xa=new D,_a=new D,il=new D,ya=new D,du=new D,Ma=new D;class se extends Te{constructor(t=new ye,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){ya.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(il.fromBufferAttribute(u,t),a?ya.addScaledVector(il,h):ya.addScaledVector(il.sub(e),h))}e.add(ya)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),Ni.copy(t.ray).recast(t.near),!(ga.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(ga,uu)===null||Ni.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(s).invert(),Ni.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,S=y;x<S;x+=3){const _=o.getX(x),T=o.getX(x+1),R=o.getX(x+2);i=wa(this,m,t,n,c,h,u,_,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const M=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);i=wa(this,a,t,n,c,h,u,M,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,S=y;x<S;x+=3){const _=x,T=x+1,R=x+2;i=wa(this,m,t,n,c,h,u,_,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const M=g,y=g+1,x=g+2;i=wa(this,a,t,n,c,h,u,M,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function C0(r,t,e,n,i,s,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Hn,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:r}}function wa(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,va),r.getVertexPosition(l,xa),r.getVertexPosition(c,_a);const h=C0(r,t,e,n,va,xa,_a,du);if(h){const u=new D;Mn.getBarycoord(du,va,xa,_a,u),i&&(h.uv=Mn.getInterpolatedAttribute(i,o,l,c,u,new it)),s&&(h.uv1=Mn.getInterpolatedAttribute(s,o,l,c,u,new it)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};Mn.getNormal(va,xa,_a,f.normal),h.face=f,h.barycoord=u}return h}class Ki extends ye{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function p(v,g,m,M,y,x,S,_,T,R,w){const b=x/T,C=S/R,I=x/2,F=S/2,B=_/2,O=T+1,U=R+1;let W=0,V=0;const nt=new D;for(let ot=0;ot<U;ot++){const ft=ot*C-F;for(let Ut=0;Ut<O;Ut++){const Zt=Ut*b-I;nt[v]=Zt*M,nt[g]=ft*y,nt[m]=B,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[m]=_>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ut/T),u.push(1-ot/R),W+=1}}for(let ot=0;ot<R;ot++)for(let ft=0;ft<T;ft++){const Ut=f+ft+O*ot,Zt=f+ft+O*(ot+1),le=f+(ft+1)+O*(ot+1),ee=f+(ft+1)+O*ot;l.push(Ut,Zt,ee),l.push(Zt,le,ee),V+=6}o.addGroup(d,V,w),d+=V,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(r){const t={};for(let e=0;e<r.length;e++){const n=Gs(r[e]);for(const i in n)t[i]=n[i]}return t}function P0(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Gf(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const qr={clone:Gs,merge:Ke};var L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Se extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=P0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Eo extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new D,fu=new it,pu=new it;class We extends Eo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,fu,pu),e.subVectors(pu,fu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fs=-90,ps=1;class I0 extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new We(fs,ps,t,e);i.layers=this.layers,this.add(i);const s=new We(fs,ps,t,e);s.layers=this.layers,this.add(s);const a=new We(fs,ps,t,e);a.layers=this.layers,this.add(a);const o=new We(fs,ps,t,e);o.layers=this.layers,this.add(o);const l=new We(fs,ps,t,e);l.layers=this.layers,this.add(l);const c=new We(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Wf extends Fe{constructor(t=[],e=Bs,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class N0 extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Wf(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ki(5,5,5),s=new Se({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ri});s.uniforms.tEquirect.value=e;const a=new se(i,s),o=e.minFilter;return e.minFilter===wn&&(e.minFilter=De),new I0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Qe extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const U0={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class uo extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new D;class $r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qf extends Dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ms;const or=new D,gs=new D,vs=new D,xs=new it,lr=new it,$f=new Ht,Sa=new D,cr=new D,ba=new D,mu=new it,rl=new it,gu=new it;class F0 extends Te{constructor(t=new qf){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xf(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new $r(n,3,0,!1)),ms.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=ms,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),$f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-vs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Ta(Sa.set(-.5,-.5,0),vs,a,gs,i,s),Ta(cr.set(.5,-.5,0),vs,a,gs,i,s),Ta(ba.set(.5,.5,0),vs,a,gs,i,s),mu.set(0,0),rl.set(1,0),gu.set(1,1);let o=t.ray.intersectTriangle(Sa,cr,ba,!1,or);if(o===null&&(Ta(cr.set(-.5,.5,0),vs,a,gs,i,s),rl.set(0,1),o=t.ray.intersectTriangle(Sa,ba,cr,!1,or),o===null))return;const l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:Mn.getInterpolation(or,Sa,cr,ba,mu,rl,gu,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ta(r,t,e,n,i,s){xs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(lr.x=s*xs.x-i*xs.y,lr.y=i*xs.x+s*xs.y):lr.copy(xs),r.copy(t),r.x+=lr.x,r.y+=lr.y,r.applyMatrix4($f)}const vu=new D,xu=new ie,_u=new ie,z0=new D,yu=new Ht,Ea=new D,al=new Xn,Mu=new Ht,ol=new To;class O0 extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(i),t.ray.intersectsSphere(al)!==!1&&(Mu.copy(i).invert(),ol.copy(t.ray).applyMatrix4(Mu),!(this.boundingBox!==null&&ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ol)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;xu.fromBufferAttribute(i.attributes.skinIndex,t),_u.fromBufferAttribute(i.attributes.skinWeight,t),vu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=_u.getComponent(s);if(a!==0){const o=xu.getComponent(s);yu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(z0.copy(vu).applyMatrix4(yu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Yf extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}}class na extends Fe{constructor(t=null,e=1,n=1,i,s,a,o,l,c=nn,h=nn,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wu=new Ht,k0=new Ht;class fh{constructor(t=[],e=[]){this.uuid=Sn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:k0;wu.multiplyMatrices(o,e[s]),wu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new fh(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new na(e,t,t,Je,Pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Yf),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class qi extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new Ht,Su=new Ht,Aa=[],bu=new Wn,B0=new Ht,hr=new se,ur=new Xn;class H0 extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),bu.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(bu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),ur.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,_s),Su.multiplyMatrices(n,_s),hr.matrixWorld=Su,hr.raycast(t,Aa);for(let a=0,o=Aa.length;a<o;a++){const l=Aa[a];l.instanceId=s,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(i*this.count),i,this.count,oh,Pn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ll=new D,V0=new D,G0=new Kt;class _i{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ll.subVectors(n,e).cross(V0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||G0.getNormalMatrix(t),i=this.coplanarPoint(ll).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Xn,W0=new it(.5,.5),Ra=new D;class ph{constructor(t=new _i,e=new _i,n=new _i,i=new _i,s=new _i,a=new _i){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],v=s[9],g=s[10],m=s[11],M=s[12],y=s[13],x=s[14],S=s[15];if(i[0].setComponents(c-a,d-h,m-p,S-M).normalize(),i[1].setComponents(c+a,d+h,m+p,S+M).normalize(),i[2].setComponents(c+o,d+u,m+v,S+y).normalize(),i[3].setComponents(c-o,d-u,m-v,S-y).normalize(),n)i[4].setComponents(l,f,g,x).normalize(),i[5].setComponents(c-l,d-f,m-g,S-x).normalize();else if(i[4].setComponents(c-l,d-f,m-g,S-x).normalize(),e===Bn)i[5].setComponents(c+l,d+f,m+g,S+x).normalize();else if(e===ho)i[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);const e=W0.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ra.x=i.normal.x>0?t.max.x:t.min.x,Ra.y=i.normal.y>0?t.max.y:t.min.y,Ra.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ia extends Dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const fo=new D,po=new D,Tu=new Ht,dr=new To,Ca=new Xn,cl=new D,Eu=new D;class Ao extends Te{constructor(t=new ye,e=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)fo.fromBufferAttribute(e,i-1),po.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=fo.distanceTo(po);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=s,t.ray.intersectsSphere(Ca)===!1)return;Tu.copy(i).invert(),dr.copy(t.ray).applyMatrix4(Tu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){const m=h.getX(v),M=h.getX(v+1),y=Pa(this,t,dr,l,m,M,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=Pa(this,t,dr,l,v,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){const m=Pa(this,t,dr,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Pa(this,t,dr,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Pa(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(fo.fromBufferAttribute(o,i),po.fromBufferAttribute(o,s),e.distanceSqToSegment(fo,po,cl,Eu)>n)return;cl.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(cl);if(!(c<t.near||c>t.far))return{distance:c,point:Eu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Au=new D,Ru=new D;class mh extends Ao{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Au.fromBufferAttribute(e,i),Ru.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Au.distanceTo(Ru);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class X0 extends Ao{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class jf extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Cu=new Ht,zc=new To,La=new Xn,Da=new D;class Kf extends Te{constructor(t=new ye,e=new jf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=s,t.ray.intersectsSphere(La)===!1)return;Cu.copy(i).invert(),zc.copy(t.ray).applyMatrix4(Cu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){const g=c.getX(p);Da.fromBufferAttribute(u,g),Pu(Da,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)Da.fromBufferAttribute(u,p),Pu(Da,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Pu(r,t,e,n,i,s,a){const o=zc.distanceSqToPoint(r);if(o<e){const l=new D;zc.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ts extends Fe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zf extends Fe{constructor(t,e,n=ji,i,s,a,o=nn,l=nn,c,h=Br,u=1){if(h!==Br&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Jf extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zi extends ye{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(d,2));function M(){const x=new D,S=new D;let _=0;const T=(e-t)/n;for(let R=0;R<=s;R++){const w=[],b=R/s,C=b*(e-t)+t;for(let I=0;I<=i;I++){const F=I/i,B=F*l+o,O=Math.sin(B),U=Math.cos(B);S.x=C*O,S.y=-b*n+g,S.z=C*U,u.push(S.x,S.y,S.z),x.set(O,T,U).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-b),w.push(p++)}v.push(w)}for(let R=0;R<i;R++)for(let w=0;w<s;w++){const b=v[w][R],C=v[w+1][R],I=v[w+1][R+1],F=v[w][R+1];(t>0||w!==0)&&(h.push(b,C,F),_+=3),(e>0||w!==s-1)&&(h.push(C,I,F),_+=3)}c.addGroup(m,_,0),m+=_}function y(x){const S=p,_=new it,T=new D;let R=0;const w=x===!0?t:e,b=x===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;const C=p;for(let I=0;I<=i;I++){const B=I/i*l+o,O=Math.cos(B),U=Math.sin(B);T.x=w*U,T.y=g*b,T.z=w*O,u.push(T.x,T.y,T.z),f.push(0,b,0),_.x=O*.5+.5,_.y=U*.5*b+.5,d.push(_.x,_.y),p++}for(let I=0;I<i;I++){const F=S+I,B=C+I;x===!0?h.push(B,B+1,F):h.push(B+1,B,F),R+=3}c.addGroup(m,R,x===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new it:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],s=[],a=[],o=new D,l=new Ht;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Qt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gh extends qn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class q0 extends gh{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function vh(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Ia=new D,hl=new vh,ul=new vh,dl=new vh;class $0 extends qn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Ia.subVectors(i[0],i[1]).add(i[0]),c=Ia);const u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Ia.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),hl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,g),ul.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,g),dl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ul.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(hl.calc(l),ul.calc(l),dl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lu(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function Y0(r,t){const e=1-r;return e*e*t}function j0(r,t){return 2*(1-r)*r*t}function K0(r,t){return r*r*t}function Lr(r,t,e,n){return Y0(r,t)+j0(r,e)+K0(r,n)}function Z0(r,t){const e=1-r;return e*e*e*t}function J0(r,t){const e=1-r;return 3*e*e*r*t}function Q0(r,t){return 3*(1-r)*r*r*t}function tg(r,t){return r*r*r*t}function Dr(r,t,e,n,i){return Z0(r,t)+J0(r,e)+Q0(r,n)+tg(r,i)}class Qf extends qn{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Dr(t,i.x,s.x,a.x,o.x),Dr(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eg extends qn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Dr(t,i.x,s.x,a.x,o.x),Dr(t,i.y,s.y,a.y,o.y),Dr(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tp extends qn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ng extends qn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ep extends qn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Lr(t,i.x,s.x,a.x),Lr(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ig extends qn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Lr(t,i.x,s.x,a.x),Lr(t,i.y,s.y,a.y),Lr(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class np extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Lu(o,l.x,c.x,h.x,u.x),Lu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var Oc=Object.freeze({__proto__:null,ArcCurve:q0,CatmullRomCurve3:$0,CubicBezierCurve:Qf,CubicBezierCurve3:eg,EllipseCurve:gh,LineCurve:tp,LineCurve3:ng,QuadraticBezierCurve:ep,QuadraticBezierCurve3:ig,SplineCurve:np});class sg extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Oc[i.type]().fromJSON(i))}return this}}class Du extends sg{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new tp(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new ep(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new Qf(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new np(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){const c=new gh(t,e,n,i,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ip extends Du{constructor(t){super(t),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Du().fromJSON(i))}return this}}function rg(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=sp(r,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=hg(r,t,s,e)),r.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=r[f],p=r[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Yr(s,a,e,o,l,c,0),a}function sp(r,t,e,n,i){let s;if(i===Mg(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Iu(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Iu(a/n|0,r[a],r[a+1],s);return s&&Ws(s,s.next)&&(Kr(s),s=s.next),s}function Ji(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Ws(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(r,t,e,n,i,s,a){if(!r)return;!a&&s&&mg(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?og(r,n,i,s):ag(r)){t.push(l.i,r.i,c.i),Kr(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=lg(Ji(r),t),Yr(r,t,e,n,i,s,2)):a===2&&cg(r,t,e,n,i,s):Yr(Ji(r),t,e,n,i,s,1);break}}}function ag(r){const t=r.prev,e=r,n=r.next;if(Ce(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Mr(i,o,s,l,a,c,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function og(r,t,e,n){const i=r.prev,s=r,a=r.next;if(Ce(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),g=Math.max(h,u,f),m=kc(d,p,t,e,n),M=kc(v,g,t,e,n);let y=r.prevZ,x=r.nextZ;for(;y&&y.z>=m&&x&&x.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Mr(o,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Mr(o,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Mr(o,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Mr(o,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function lg(r,t){let e=r;do{const n=e.prev,i=e.next.next;!Ws(n,i)&&ap(n,e,e.next,i)&&jr(n,i)&&jr(i,n)&&(t.push(n.i,e.i,i.i),Kr(e),Kr(e.next),e=r=i),e=e.next}while(e!==r);return Ji(e)}function cg(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xg(a,o)){let l=op(a,o);a=Ji(a,a.next),l=Ji(l,l.next),Yr(a,t,e,n,i,s,0),Yr(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function hg(r,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=sp(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(vg(c))}i.sort(ug);for(let s=0;s<i.length;s++)e=dg(i[s],e);return e}function ug(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function dg(r,t){const e=fg(r,t);if(!e)return t;const n=op(e,r);return Ji(n,n.next),Ji(e,e.next)}function fg(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,a;if(Ws(r,e))return e;do{if(Ws(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rp(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);jr(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&pg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function pg(r,t){return Ce(r.prev,r,t.prev)<0&&Ce(t.next,r,r.next)<0}function mg(r,t,e,n){let i=r;do i.z===0&&(i.z=kc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,gg(i)}function gg(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function kc(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function vg(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function rp(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function Mr(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&rp(r,t,e,n,i,s,a,o)}function xg(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!_g(r,t)&&(jr(r,t)&&jr(t,r)&&yg(r,t)&&(Ce(r.prev,r,t.prev)||Ce(r,t.prev,t))||Ws(r,t)&&Ce(r.prev,r,r.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ws(r,t){return r.x===t.x&&r.y===t.y}function ap(r,t,e,n){const i=Ua(Ce(r,t,e)),s=Ua(Ce(r,t,n)),a=Ua(Ce(e,n,r)),o=Ua(Ce(e,n,t));return!!(i!==s&&a!==o||i===0&&Na(r,e,t)||s===0&&Na(r,n,t)||a===0&&Na(e,r,n)||o===0&&Na(e,t,n))}function Na(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ua(r){return r>0?1:r<0?-1:0}function _g(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&ap(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function jr(r,t){return Ce(r.prev,r,r.next)<0?Ce(r,t,r.next)>=0&&Ce(r,r.prev,t)>=0:Ce(r,t,r.prev)<0||Ce(r,r.next,t)<0}function yg(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function op(r,t){const e=Bc(r.i,r.x,r.y),n=Bc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Iu(r,t,e,n){const i=Bc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Kr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Bc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mg(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class wg{static triangulate(t,e,n=2){return rg(t,e,n)}}class Es{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Es.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Nu(t),Uu(n,t);let a=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Uu(n,e[l]);const o=wg.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Nu(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Uu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class mo extends ye{constructor(t=new ip([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new be(i,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Sg;let y,x=!1,S,_,T,R;m&&(y=m.getSpacedPoints(h),x=!0,f=!1,S=m.computeFrenetFrames(h,!1),_=new D,T=new D,R=new D),f||(g=0,d=0,p=0,v=0);const w=o.extractPoints(c);let b=w.shape;const C=w.holes;if(!Es.isClockWise(b)){b=b.reverse();for(let rt=0,tt=C.length;rt<tt;rt++){const Q=C[rt];Es.isClockWise(Q)&&(C[rt]=Q.reverse())}}function F(rt){const Q=10000000000000001e-36;let Z=rt[0];for(let pt=1;pt<=rt.length;pt++){const at=pt%rt.length,mt=rt[at],$t=mt.x-Z.x,Gt=mt.y-Z.y,P=$t*$t+Gt*Gt,E=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(Z.x),Math.abs(Z.y)),G=Q*E*E;if(P<=G){rt.splice(at,1),pt--;continue}Z=mt}}F(b),C.forEach(F);const B=C.length,O=b;for(let rt=0;rt<B;rt++){const tt=C[rt];b=b.concat(tt)}function U(rt,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(tt,Q)}const W=b.length;function V(rt,tt,Q){let Z,pt,at;const mt=rt.x-tt.x,$t=rt.y-tt.y,Gt=Q.x-rt.x,P=Q.y-rt.y,E=mt*mt+$t*$t,G=mt*P-$t*Gt;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(E),st=Math.sqrt(Gt*Gt+P*P),Y=tt.x-$t/$,Dt=tt.y+mt/$,dt=Q.x-P/st,Rt=Q.y+Gt/st,Ct=((dt-Y)*P-(Rt-Dt)*Gt)/(mt*P-$t*Gt);Z=Y+mt*Ct-rt.x,pt=Dt+$t*Ct-rt.y;const lt=Z*Z+pt*pt;if(lt<=2)return new it(Z,pt);at=Math.sqrt(lt/2)}else{let $=!1;mt>Number.EPSILON?Gt>Number.EPSILON&&($=!0):mt<-Number.EPSILON?Gt<-Number.EPSILON&&($=!0):Math.sign($t)===Math.sign(P)&&($=!0),$?(Z=-$t,pt=mt,at=Math.sqrt(E)):(Z=mt,pt=$t,at=Math.sqrt(E/2))}return new it(Z/at,pt/at)}const nt=[];for(let rt=0,tt=O.length,Q=tt-1,Z=rt+1;rt<tt;rt++,Q++,Z++)Q===tt&&(Q=0),Z===tt&&(Z=0),nt[rt]=V(O[rt],O[Q],O[Z]);const ot=[];let ft,Ut=nt.concat();for(let rt=0,tt=B;rt<tt;rt++){const Q=C[rt];ft=[];for(let Z=0,pt=Q.length,at=pt-1,mt=Z+1;Z<pt;Z++,at++,mt++)at===pt&&(at=0),mt===pt&&(mt=0),ft[Z]=V(Q[Z],Q[at],Q[mt]);ot.push(ft),Ut=Ut.concat(ft)}let Zt;if(g===0)Zt=Es.triangulateShape(O,C);else{const rt=[],tt=[];for(let Q=0;Q<g;Q++){const Z=Q/g,pt=d*Math.cos(Z*Math.PI/2),at=p*Math.sin(Z*Math.PI/2)+v;for(let mt=0,$t=O.length;mt<$t;mt++){const Gt=U(O[mt],nt[mt],at);Lt(Gt.x,Gt.y,-pt),Z===0&&rt.push(Gt)}for(let mt=0,$t=B;mt<$t;mt++){const Gt=C[mt];ft=ot[mt];const P=[];for(let E=0,G=Gt.length;E<G;E++){const $=U(Gt[E],ft[E],at);Lt($.x,$.y,-pt),Z===0&&P.push($)}Z===0&&tt.push(P)}}Zt=Es.triangulateShape(rt,tt)}const le=Zt.length,ee=p+v;for(let rt=0;rt<W;rt++){const tt=f?U(b[rt],Ut[rt],ee):b[rt];x?(T.copy(S.normals[0]).multiplyScalar(tt.x),_.copy(S.binormals[0]).multiplyScalar(tt.y),R.copy(y[0]).add(T).add(_),Lt(R.x,R.y,R.z)):Lt(tt.x,tt.y,0)}for(let rt=1;rt<=h;rt++)for(let tt=0;tt<W;tt++){const Q=f?U(b[tt],Ut[tt],ee):b[tt];x?(T.copy(S.normals[rt]).multiplyScalar(Q.x),_.copy(S.binormals[rt]).multiplyScalar(Q.y),R.copy(y[rt]).add(T).add(_),Lt(R.x,R.y,R.z)):Lt(Q.x,Q.y,u/h*rt)}for(let rt=g-1;rt>=0;rt--){const tt=rt/g,Q=d*Math.cos(tt*Math.PI/2),Z=p*Math.sin(tt*Math.PI/2)+v;for(let pt=0,at=O.length;pt<at;pt++){const mt=U(O[pt],nt[pt],Z);Lt(mt.x,mt.y,u+Q)}for(let pt=0,at=C.length;pt<at;pt++){const mt=C[pt];ft=ot[pt];for(let $t=0,Gt=mt.length;$t<Gt;$t++){const P=U(mt[$t],ft[$t],Z);x?Lt(P.x,P.y+y[h-1].y,y[h-1].x+Q):Lt(P.x,P.y,u+Q)}}}K(),J();function K(){const rt=i.length/3;if(f){let tt=0,Q=W*tt;for(let Z=0;Z<le;Z++){const pt=Zt[Z];bt(pt[2]+Q,pt[1]+Q,pt[0]+Q)}tt=h+g*2,Q=W*tt;for(let Z=0;Z<le;Z++){const pt=Zt[Z];bt(pt[0]+Q,pt[1]+Q,pt[2]+Q)}}else{for(let tt=0;tt<le;tt++){const Q=Zt[tt];bt(Q[2],Q[1],Q[0])}for(let tt=0;tt<le;tt++){const Q=Zt[tt];bt(Q[0]+W*h,Q[1]+W*h,Q[2]+W*h)}}n.addGroup(rt,i.length/3-rt,0)}function J(){const rt=i.length/3;let tt=0;wt(O,tt),tt+=O.length;for(let Q=0,Z=C.length;Q<Z;Q++){const pt=C[Q];wt(pt,tt),tt+=pt.length}n.addGroup(rt,i.length/3-rt,1)}function wt(rt,tt){let Q=rt.length;for(;--Q>=0;){const Z=Q;let pt=Q-1;pt<0&&(pt=rt.length-1);for(let at=0,mt=h+g*2;at<mt;at++){const $t=W*at,Gt=W*(at+1),P=tt+Z+$t,E=tt+pt+$t,G=tt+pt+Gt,$=tt+Z+Gt;te(P,E,G,$)}}}function Lt(rt,tt,Q){l.push(rt),l.push(tt),l.push(Q)}function bt(rt,tt,Q){ue(rt),ue(tt),ue(Q);const Z=i.length/3,pt=M.generateTopUV(n,i,Z-3,Z-2,Z-1);N(pt[0]),N(pt[1]),N(pt[2])}function te(rt,tt,Q,Z){ue(rt),ue(tt),ue(Z),ue(tt),ue(Q),ue(Z);const pt=i.length/3,at=M.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);N(at[0]),N(at[1]),N(at[3]),N(at[1]),N(at[2]),N(at[3])}function ue(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function N(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bg(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Oc[i.type]().fromJSON(i)),new mo(n,t.options)}}const Sg={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new it(s,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(f,1-p),new it(v,1-m)]:[new it(o,1-l),new it(h,1-u),new it(d,1-p),new it(g,1-m)]}};function bg(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ci extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const M=m*f-a;for(let y=0;y<c;y++){const x=y*u-s;p.push(x,-M,0),v.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const y=M+c*m,x=M+c*(m+1),S=M+1+c*(m+1),_=M+1+c*m;d.push(y,x,_),d.push(x,S,_)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ro extends ye{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const M=[],y=m/n;let x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const _=S/e;u.x=-t*Math.cos(i+_*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+_*s)*Math.sin(a+y*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(_+x,1-y),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const y=h[m][M+1],x=h[m][M],S=h[m+1][M],_=h[m+1][M+1];(m!==0||a>0)&&d.push(y,x,_),(m!==n-1||l<Math.PI)&&d.push(x,S,_)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xh extends ye{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*s,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,M=(i+1)*d+p;a.push(v,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Tg extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tn extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nf,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $n extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Eg extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ag extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Fa(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Rg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Cg(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Fu(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function lp(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class sa{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Pg extends sa{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:s=t,o=2*e-n;break;case Yh:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,l=2*n-e;break;case Yh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,M=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let S=0;S!==o;++S)s[S]=m*a[h+S]+M*a[c+S]+y*a[l+S]+x*a[u+S];return s}}class Lg extends sa{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}}class Dg extends sa{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Nn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pg(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Gr:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Rg(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zo,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Gr;class Zs extends Nn{constructor(t,e,n){super(t,e,n)}}Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Vr;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class cp extends Nn{constructor(t,e,n,i){super(t,e,n,i)}}cp.prototype.ValueTypeName="color";class Xs extends Nn{constructor(t,e,n,i){super(t,e,n,i)}}Xs.prototype.ValueTypeName="number";class Ig extends sa{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class qs extends Nn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ig(this.times,this.values,this.getValueSize(),t)}}qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Js extends Nn{constructor(t,e,n){super(t,e,n)}}Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Vr;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class $s extends Nn{constructor(t,e,n,i){super(t,e,n,i)}}$s.prototype.ValueTypeName="vector";class Ng{constructor(t="",e=-1,n=[],i=Im){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Fg(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(Nn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=Cg(l);l=Fu(l,1,h),c=Fu(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Xs(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const g=[],m=[];lp(d,g,m,p),g.length!==0&&v.push(new u(f,g,m))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const g=[],m=[];for(let M=0;M!==f[p].morphTargets.length;++M){const y=f[p];g.push(y.time),m.push(y.morphTarget===v?1:0)}i.push(new Xs(".morphTargetInfluence["+v+"]",g,m))}l=d.length*a}else{const d=".bones["+e[u].name+"]";n($s,d+".position",f,"pos",i),n(qs,d+".quaternion",f,"rot",i),n($s,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Ug(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xs;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return cp;case"quaternion":return qs;case"bool":case"boolean":return Zs;case"string":return Js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Fg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Ug(r.type);if(r.times===void 0){const e=[],n=[];lp(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const si={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class zg{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Og=new zg;class Qs{constructor(t){this.manager=t!==void 0?t:Og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class kg extends Error{constructor(t,e){super(t),this.response=e}}class hp extends Qs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=si.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(ti[t]!==void 0){ti[t].push({onLoad:e,onProgress:n,onError:i});return}ti[t]=[],ti[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ti[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const g=new ReadableStream({start(m){M();function M(){u.read().then(({done:y,value:x})=>{if(y)m.close();else{v+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let _=0,T=h.length;_<T;_++){const R=h[_];R.onProgress&&R.onProgress(S)}m.enqueue(x),M()}},y=>{m.error(y)})}}});return new Response(g)}else throw new kg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{si.add(`file:${t}`,c);const h=ti[t];delete ti[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ti[t];if(h===void 0)throw this.manager.itemError(t),c;delete ti[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ys=new WeakMap;class Bg extends Qs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=si.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=ys.get(a);u===void 0&&(u=[],ys.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Wr("img");function l(){h(),e&&e(this);const u=ys.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ys.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),si.remove(`image:${t}`);const f=ys.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}ys.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),si.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Hg extends Qs{constructor(t){super(t)}load(t,e,n,i){const s=new Fe,a=new Bg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class _h extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const fl=new Ht,zu=new D,Ou=new D;class yh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ph,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vg extends yh{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Vs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Gg extends _h{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Vg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ku=new Ht,fr=new D,pl=new D;class Wg extends yh{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(fr),pl.copy(n.position),pl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pl),n.updateMatrixWorld(),i.makeTranslation(-fr.x,-fr.y,-fr.z),ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku,n.coordinateSystem,n.reversedDepth)}}class Hc extends _h{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Co extends Eo{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Xg extends yh{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class up extends _h{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Xg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ir{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Bu extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const ml=new WeakMap;class qg extends Qs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=si.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{if(ml.has(a)===!0)i&&i(ml.get(a)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return si.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),ml.set(l,c),si.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});si.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class $g extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Yg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Mh="\\[\\]\\.:\\/",jg=new RegExp("["+Mh+"]","g"),wh="[^"+Mh+"]",Kg="[^"+Mh.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",wh),Jg=/(WCOD+)?/.source.replace("WCOD",Kg),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),ev=new RegExp("^"+Zg+Jg+Qg+tv+"$"),nv=["material","materials","bones","map"];class iv{constructor(t,e,n){const i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new me.Composite(t,e,n):new me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(t){const e=ev.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);nv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=iv;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Hu(r,t,e,n){const i=sv(n);switch(e){case Pf:return r*t;case oh:return r*t/i.components*i.byteLength;case lh:return r*t/i.components*i.byteLength;case Df:return r*t*2/i.components*i.byteLength;case ch:return r*t*2/i.components*i.byteLength;case Lf:return r*t*3/i.components*i.byteLength;case Je:return r*t*4/i.components*i.byteLength;case hh:return r*t*4/i.components*i.byteLength;case Za:case Ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Qa:case to:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(r,16)*Math.max(t,8)/4;case oc:case cc:return Math.max(r,8)*Math.max(t,8)/2;case uc:case dc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Cc:case Pc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Lc:case Dc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ic:case Nc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sv(r){switch(r){case In:case Ef:return{byteLength:1,components:1};case Or:case Af:case an:return{byteLength:2,components:1};case rh:case ah:return{byteLength:2,components:4};case ji:case sh:case Pn:return{byteLength:4,components:1};case Rf:case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dp(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function rv(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var av=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_v=`#ifdef USE_IRIDESCENCE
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
#endif`,yv=`#ifdef USE_BUMPMAP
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Pv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lv=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",zv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$v=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Jv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,sx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Wx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,$x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S_=`#define MATCAP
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
}`,b_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,E_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,I_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:av,alphahash_pars_fragment:ov,alphamap_fragment:lv,alphamap_pars_fragment:cv,alphatest_fragment:hv,alphatest_pars_fragment:uv,aomap_fragment:dv,aomap_pars_fragment:fv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:vv,bsdfs:xv,iridescence_fragment:_v,bumpmap_pars_fragment:yv,clipping_planes_fragment:Mv,clipping_planes_pars_fragment:wv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:bv,color_fragment:Tv,color_pars_fragment:Ev,color_pars_vertex:Av,color_vertex:Rv,common:Cv,cube_uv_reflection_fragment:Pv,defaultnormal_vertex:Lv,displacementmap_pars_vertex:Dv,displacementmap_vertex:Iv,emissivemap_fragment:Nv,emissivemap_pars_fragment:Uv,colorspace_fragment:Fv,colorspace_pars_fragment:zv,envmap_fragment:Ov,envmap_common_pars_fragment:kv,envmap_pars_fragment:Bv,envmap_pars_vertex:Hv,envmap_physical_pars_fragment:Jv,envmap_vertex:Vv,fog_vertex:Gv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:$v,lightmap_pars_fragment:Yv,lights_lambert_fragment:jv,lights_lambert_pars_fragment:Kv,lights_pars_begin:Zv,lights_toon_fragment:Qv,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ax,lights_fragment_end:ox,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:dx,map_pars_fragment:fx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:vx,morphinstance_vertex:xx,morphcolor_vertex:_x,morphnormal_vertex:yx,morphtarget_pars_vertex:Mx,morphtarget_vertex:wx,normal_fragment_begin:Sx,normal_fragment_maps:bx,normal_pars_fragment:Tx,normal_pars_vertex:Ex,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Ix,packing:Nx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:zx,dithering_pars_fragment:Ox,roughnessmap_fragment:kx,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:$x,skinnormal_vertex:Yx,specularmap_fragment:jx,specularmap_pars_fragment:Kx,tonemapping_fragment:Zx,tonemapping_pars_fragment:Jx,transmission_fragment:Qx,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:d_,distanceRGBA_vert:f_,distanceRGBA_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:v_,linedashed_frag:x_,meshbasic_vert:__,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:w_,meshmatcap_vert:S_,meshmatcap_frag:b_,meshnormal_vert:T_,meshnormal_frag:E_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:I_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:z_,sprite_frag:O_},vt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},On={basic:{uniforms:Ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([vt.points,vt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([vt.common,vt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([vt.sprite,vt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ke([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ke([vt.lights,vt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};On.physical={uniforms:Ke([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const za={r:0,b:0,g:0},Fi=new Vn,k_=new Ht;function B_(r,t,e,n,i,s,a){const o=new Mt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const S=p(y);S===null?m(o,l):S&&S.isColor&&(m(S,1),x=!0);const _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,x){const S=p(x);S&&(S.isCubeTexture||S.mapping===bo)?(h===void 0&&(h=new se(new Ki(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:Gs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Fi.copy(x.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(Fi)),h.material.toneMapped=oe.getTransfer(S.colorSpace)!==fe,(u!==S||f!==S.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new se(new Ci(2,2),new Se({name:"BackgroundMaterial",uniforms:Gs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=oe.getTransfer(S.colorSpace)!==fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(za,Gf(r)),n.buffers.color.setClear(za.r,za.g,za.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:v,addToRenderList:g,dispose:M}}function H_(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(b,C,I,F,B){let O=!1;const U=u(F,I,C);s!==U&&(s=U,c(s.object)),O=d(b,F,I,B),O&&p(b,F,I,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(b,C,I,F),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,C,I){const F=I.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let O=B[C.id];O===void 0&&(O={},B[C.id]=O);let U=O[F];return U===void 0&&(U=f(l()),O[F]=U),U}function f(b){const C=[],I=[],F=[];for(let B=0;B<e;B++)C[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,C,I,F){const B=s.attributes,O=C.attributes;let U=0;const W=I.getAttributes();for(const V in W)if(W[V].location>=0){const ot=B[V];let ft=O[V];if(ft===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;U++}return s.attributesNum!==U||s.index!==F}function p(b,C,I,F){const B={},O=C.attributes;let U=0;const W=I.getAttributes();for(const V in W)if(W[V].location>=0){let ot=O[V];ot===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor));const ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),B[V]=ft,U++}s.attributes=B,s.attributesNum=U,s.index=F}function v(){const b=s.newAttributes;for(let C=0,I=b.length;C<I;C++)b[C]=0}function g(b){m(b,0)}function m(b,C){const I=s.newAttributes,F=s.enabledAttributes,B=s.attributeDivisors;I[b]=1,F[b]===0&&(r.enableVertexAttribArray(b),F[b]=1),B[b]!==C&&(r.vertexAttribDivisor(b,C),B[b]=C)}function M(){const b=s.newAttributes,C=s.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==b[I]&&(r.disableVertexAttribArray(I),C[I]=0)}function y(b,C,I,F,B,O,U){U===!0?r.vertexAttribIPointer(b,C,I,B,O):r.vertexAttribPointer(b,C,I,F,B,O)}function x(b,C,I,F){v();const B=F.attributes,O=I.getAttributes(),U=C.defaultAttributeValues;for(const W in O){const V=O[W];if(V.location>=0){let nt=B[W];if(nt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){const ot=nt.normalized,ft=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;const Zt=Ut.buffer,le=Ut.type,ee=Ut.bytesPerElement,K=le===r.INT||le===r.UNSIGNED_INT||nt.gpuType===sh;if(nt.isInterleavedBufferAttribute){const J=nt.data,wt=J.stride,Lt=nt.offset;if(J.isInstancedInterleavedBuffer){for(let bt=0;bt<V.locationSize;bt++)m(V.location+bt,J.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let bt=0;bt<V.locationSize;bt++)g(V.location+bt);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let bt=0;bt<V.locationSize;bt++)y(V.location+bt,ft/V.locationSize,le,ot,wt*ee,(Lt+ft/V.locationSize*bt)*ee,K)}else{if(nt.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)m(V.location+J,nt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let J=0;J<V.locationSize;J++)g(V.location+J);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let J=0;J<V.locationSize;J++)y(V.location+J,ft/V.locationSize,le,ot,ft*ee,ft/V.locationSize*J*ee,K)}}else if(U!==void 0){const ot=U[W];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(V.location,ot);break;case 3:r.vertexAttrib3fv(V.location,ot);break;case 4:r.vertexAttrib4fv(V.location,ot);break;default:r.vertexAttrib1fv(V.location,ot)}}}}M()}function S(){R();for(const b in n){const C=n[b];for(const I in C){const F=C[I];for(const B in F)h(F[B].object),delete F[B];delete C[I]}delete n[b]}}function _(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const I in C){const F=C[I];for(const B in F)h(F[B].object),delete F[B];delete C[I]}delete n[b.id]}function T(b){for(const C in n){const I=n[C];if(I[b.id]===void 0)continue;const F=I[b.id];for(const B in F)h(F[B].object),delete F[B];delete I[b.id]}}function R(){w(),a=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function V_(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function G_(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Je&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==In&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pn&&!R)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,_=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:S,maxSamples:_}}function W_(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new _i,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{const M=s?0:n,y=M*4;let x=m.clippingState||null;l.value=x,x=h(p,f,y,d);for(let S=0;S!==y;++S)x[S]=e[S];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function X_(r){let t=new WeakMap;function e(a,o){return o===rc?a.mapping=Bs:o===ac&&(a.mapping=Hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===rc||o===ac)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new N0(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const As=4,Vu=[.125,.215,.35,.446,.526,.582],Gi=20,gl=new Co,Gu=new Mt;let vl=null,xl=0,_l=0,yl=!1;const Hi=(1+Math.sqrt(5))/2,Ms=1/Hi,Wu=[new D(-Hi,Ms,0),new D(Hi,Ms,0),new D(-Ms,0,Hi),new D(Ms,0,Hi),new D(0,Hi,-Ms),new D(0,Hi,Ms),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],q_=new D;class Vc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=q_}=s;vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vl,xl,_l),this._renderer.xr.enabled=yl,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:De,minFilter:De,generateMipmaps:!1,type:an,format:Je,colorSpace:sn,depthBuffer:!1},i=Xu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$_(s)),this._blurMaterial=Y_(s,t,e)}return i}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,n,i,s){const l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Gu),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new ii({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new se(new Ki,v);let m=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,m=!0):(v.color.copy(Gu),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const S=this._cubeSize;Oa(i,x*S,y>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Bs||t.mapping===Hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,gl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wu[(i-s-1)%Wu.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):Gi;g>Gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gi}`);const m=[];let M=0;for(let T=0;T<Gi;++T){const R=T/v,w=Math.exp(-R*R/2);m.push(w),T===0?M+=w:T<g&&(M+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const x=this._sizeLods[i],S=3*x*(i>y-As?i-y+As:0),_=4*(this._cubeSize-x);Oa(e,S,_,3*x,2*x),l.setRenderTarget(e),l.render(u,gl)}}function $_(r){const t=[],e=[],n=[];let i=r;const s=r-As+1+Vu.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-As?l=Vu[a-r+As-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*d),y=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let _=0;_<d;_++){const T=_%3*2/3-1,R=_>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(w,v*p*_),y.set(f,g*p*_);const b=[_,_,_,_,_,_];x.set(b,m*p*_)}const S=new ye;S.setAttribute("position",new ve(M,v)),S.setAttribute("uv",new ve(y,g)),S.setAttribute("faceIndex",new ve(x,m)),t.push(S),i>As&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xu(r,t,e){const n=new $e(r,t,e);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Y_(r,t,e){const n=new Float32Array(Gi),i=new D(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function qu(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function $u(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Sh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function j_(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===rc||l===ac,h=l===Bs||l===Hs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Vc(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Vc(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function K_(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Z_(r,t,e,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let y=0,x=M.length;y<x;y+=3){const S=M[y+0],_=M[y+1],T=M[y+2];f.push(S,_,_,T,T,S)}}else if(p!==void 0){const M=p.array;v=p.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const S=y+0,_=y+1,T=y+2;f.push(S,_,_,T,T,S)}}else return;const g=new(Ff(f)?Vf:Hf)(f,1);g.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function J_(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*v[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Q_(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ty(r,t,e){const n=new WeakMap,i=new ie;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const _=new Float32Array(x*S*4*u),T=new zf(_,x,S,u);T.type=Pn,T.needsUpdate=!0;const R=y*4;for(let b=0;b<u;b++){const C=g[b],I=m[b],F=M[b],B=x*S*4*b;for(let O=0;O<C.count;O++){const U=O*R;d===!0&&(i.fromBufferAttribute(C,O),_[B+U+0]=i.x,_[B+U+1]=i.y,_[B+U+2]=i.z,_[B+U+3]=0),p===!0&&(i.fromBufferAttribute(I,O),_[B+U+4]=i.x,_[B+U+5]=i.y,_[B+U+6]=i.z,_[B+U+7]=0),v===!0&&(i.fromBufferAttribute(F,O),_[B+U+8]=i.x,_[B+U+9]=i.y,_[B+U+10]=i.z,_[B+U+11]=F.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new it(x,S)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function ey(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const fp=new Fe,Yu=new Zf(1,1),pp=new zf,mp=new Of,gp=new Wf,ju=[],Ku=[],Zu=new Float32Array(16),Ju=new Float32Array(9),Qu=new Float32Array(4);function tr(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=ju[i];if(s===void 0&&(s=new Float32Array(i),ju[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ze(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Oe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Po(r,t){let e=Ku[t];e===void 0&&(e=new Int32Array(t),Ku[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ny(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function iy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2fv(this.addr,t),Oe(e,t)}}function sy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;r.uniform3fv(this.addr,t),Oe(e,t)}}function ry(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4fv(this.addr,t),Oe(e,t)}}function ay(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Qu.set(n),r.uniformMatrix2fv(this.addr,!1,Qu),Oe(e,n)}}function oy(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Ju.set(n),r.uniformMatrix3fv(this.addr,!1,Ju),Oe(e,n)}}function ly(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Zu.set(n),r.uniformMatrix4fv(this.addr,!1,Zu),Oe(e,n)}}function cy(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function hy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2iv(this.addr,t),Oe(e,t)}}function uy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3iv(this.addr,t),Oe(e,t)}}function dy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4iv(this.addr,t),Oe(e,t)}}function fy(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function py(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2uiv(this.addr,t),Oe(e,t)}}function my(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3uiv(this.addr,t),Oe(e,t)}}function gy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4uiv(this.addr,t),Oe(e,t)}}function vy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Yu.compareFunction=Uf,s=Yu):s=fp,e.setTexture2D(t||s,i)}function xy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mp,i)}function _y(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gp,i)}function yy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pp,i)}function My(r){switch(r){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return yy}}function wy(r,t){r.uniform1fv(this.addr,t)}function Sy(r,t){const e=tr(t,this.size,2);r.uniform2fv(this.addr,e)}function by(r,t){const e=tr(t,this.size,3);r.uniform3fv(this.addr,e)}function Ty(r,t){const e=tr(t,this.size,4);r.uniform4fv(this.addr,e)}function Ey(r,t){const e=tr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Ay(r,t){const e=tr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ry(r,t){const e=tr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Cy(r,t){r.uniform1iv(this.addr,t)}function Py(r,t){r.uniform2iv(this.addr,t)}function Ly(r,t){r.uniform3iv(this.addr,t)}function Dy(r,t){r.uniform4iv(this.addr,t)}function Iy(r,t){r.uniform1uiv(this.addr,t)}function Ny(r,t){r.uniform2uiv(this.addr,t)}function Uy(r,t){r.uniform3uiv(this.addr,t)}function Fy(r,t){r.uniform4uiv(this.addr,t)}function zy(r,t,e){const n=this.cache,i=t.length,s=Po(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||fp,s[a])}function Oy(r,t,e){const n=this.cache,i=t.length,s=Po(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||mp,s[a])}function ky(r,t,e){const n=this.cache,i=t.length,s=Po(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||gp,s[a])}function By(r,t,e){const n=this.cache,i=t.length,s=Po(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||pp,s[a])}function Hy(r){switch(r){case 5126:return wy;case 35664:return Sy;case 35665:return by;case 35666:return Ty;case 35674:return Ey;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Iy;case 36294:return Ny;case 36295:return Uy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return By}}class Vy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=My(e.type)}}class Gy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hy(e.type)}}class Wy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Ml=/(\w+)(\])?(\[|\.)?/g;function td(r,t){r.seq.push(t),r.map[t.id]=t}function Xy(r,t,e){const n=r.name,i=n.length;for(Ml.lastIndex=0;;){const s=Ml.exec(n),a=Ml.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){td(e,c===void 0?new Vy(o,r,t):new Gy(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Wy(o),td(e,u)),e=u}}}class eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Xy(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ed(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const qy=37297;let $y=0;function Yy(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const nd=new Kt;function jy(r){oe._getMatrix(nd,oe.workingColorSpace,r);const t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(r)){case co:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function id(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Yy(r.getShaderSource(t),o)}else return s}function Ky(r,t){const e=jy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zy(r,t){let e;switch(t){case xf:e="Linear";break;case _f:e="Reinhard";break;case yf:e="Cineon";break;case ih:e="ACESFilmic";break;case wf:e="AgX";break;case Sf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ka=new D;function Jy(){oe.getLuminanceCoefficients(ka);const r=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function tM(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eM(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function wr(r){return r!==""}function sd(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(r){return r.replace(nM,sM)}const iM=new Map;function sM(r,t){let e=Jt[t];if(e===void 0){const n=iM.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}const rM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(r){return r.replace(rM,aM)}function aM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function od(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function oM(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function lM(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Bs:case Hs:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cM(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Hs:t="ENVMAP_MODE_REFRACTION";break}return t}function hM(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case vf:t="ENVMAP_BLENDING_MULTIPLY";break;case Pm:t="ENVMAP_BLENDING_MIX";break;case Lm:t="ENVMAP_BLENDING_ADD";break}return t}function uM(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dM(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=oM(e),c=lM(e),h=cM(e),u=hM(e),f=uM(e),d=Qy(e),p=tM(s),v=i.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wr).join(`
`),m.length>0&&(m+=`
`)):(g=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),Jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),a=Gc(a),a=sd(a,e),a=rd(a,e),o=Gc(o),o=sd(o,e),o=rd(o,e),a=ad(a),o=ad(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=M+g+a,x=M+m+o,S=ed(i,i.VERTEX_SHADER,y),_=ed(i,i.FRAGMENT_SHADER,x);i.attachShader(v,S),i.attachShader(v,_),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(C){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(v)||"",F=i.getShaderInfoLog(S)||"",B=i.getShaderInfoLog(_)||"",O=I.trim(),U=F.trim(),W=B.trim();let V=!0,nt=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,S,_);else{const ot=id(i,S,"vertex"),ft=id(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+ot+`
`+ft)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||W==="")&&(nt=!1);nt&&(C.diagnostics={runnable:V,programLog:O,vertexShader:{log:U,prefix:g},fragmentShader:{log:W,prefix:m}})}i.deleteShader(S),i.deleteShader(_),R=new eo(i,v),w=eM(i,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,qy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=_,this}let fM=0;class pM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mM(t),e.set(t,n)),n}}class mM{constructor(t){this.id=fM++,this.code=t,this.usedTimes=0}}function gM(r,t,e,n,i,s,a){const o=new kf,l=new pM,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,C,I,F){const B=I.fog,O=F.geometry,U=w.isMeshStandardMaterial?I.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),V=W&&W.mapping===bo?W.image.height:null,nt=p[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=ot!==void 0?ot.length:0;let Ut=0;O.morphAttributes.position!==void 0&&(Ut=1),O.morphAttributes.normal!==void 0&&(Ut=2),O.morphAttributes.color!==void 0&&(Ut=3);let Zt,le,ee,K;if(nt){const de=On[nt];Zt=de.vertexShader,le=de.fragmentShader}else Zt=w.vertexShader,le=w.fragmentShader,l.update(w),ee=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);const J=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),Lt=F.isInstancedMesh===!0,bt=F.isBatchedMesh===!0,te=!!w.map,ue=!!w.matcap,N=!!W,rt=!!w.aoMap,tt=!!w.lightMap,Q=!!w.bumpMap,Z=!!w.normalMap,pt=!!w.displacementMap,at=!!w.emissiveMap,mt=!!w.metalnessMap,$t=!!w.roughnessMap,Gt=w.anisotropy>0,P=w.clearcoat>0,E=w.dispersion>0,G=w.iridescence>0,$=w.sheen>0,st=w.transmission>0,Y=Gt&&!!w.anisotropyMap,Dt=P&&!!w.clearcoatMap,dt=P&&!!w.clearcoatNormalMap,Rt=P&&!!w.clearcoatRoughnessMap,Ct=G&&!!w.iridescenceMap,lt=G&&!!w.iridescenceThicknessMap,yt=$&&!!w.sheenColorMap,kt=$&&!!w.sheenRoughnessMap,It=!!w.specularMap,xt=!!w.specularColorMap,jt=!!w.specularIntensityMap,z=st&&!!w.transmissionMap,ut=st&&!!w.thicknessMap,gt=!!w.gradientMap,Tt=!!w.alphaMap,ct=w.alphaTest>0,et=!!w.alphaHash,Pt=!!w.extensions;let Yt=Ti;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Yt=r.toneMapping);const Me={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:Zt,fragmentShader:le,defines:w.defines,customVertexShaderID:ee,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:bt,batchingColor:bt&&F._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&F.instanceColor!==null,instancingMorph:Lt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:sn,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:ue,envMap:N,envMapMode:N&&W.mapping,envMapCubeUVHeight:V,aoMap:rt,lightMap:tt,bumpMap:Q,normalMap:Z,displacementMap:f&&pt,emissiveMap:at,normalMapObjectSpace:Z&&w.normalMapType===zm,normalMapTangentSpace:Z&&w.normalMapType===Nf,metalnessMap:mt,roughnessMap:$t,anisotropy:Gt,anisotropyMap:Y,clearcoat:P,clearcoatMap:Dt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Rt,dispersion:E,iridescence:G,iridescenceMap:Ct,iridescenceThicknessMap:lt,sheen:$,sheenColorMap:yt,sheenRoughnessMap:kt,specularMap:It,specularColorMap:xt,specularIntensityMap:jt,transmission:st,transmissionMap:z,thicknessMap:ut,gradientMap:gt,opaque:w.transparent===!1&&w.blending===Ps&&w.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ct,alphaHash:et,combine:w.combine,mapUv:te&&v(w.map.channel),aoMapUv:rt&&v(w.aoMap.channel),lightMapUv:tt&&v(w.lightMap.channel),bumpMapUv:Q&&v(w.bumpMap.channel),normalMapUv:Z&&v(w.normalMap.channel),displacementMapUv:pt&&v(w.displacementMap.channel),emissiveMapUv:at&&v(w.emissiveMap.channel),metalnessMapUv:mt&&v(w.metalnessMap.channel),roughnessMapUv:$t&&v(w.roughnessMap.channel),anisotropyMapUv:Y&&v(w.anisotropyMap.channel),clearcoatMapUv:Dt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(w.sheenRoughnessMap.channel),specularMapUv:It&&v(w.specularMap.channel),specularColorMapUv:xt&&v(w.specularColorMap.channel),specularIntensityMapUv:jt&&v(w.specularIntensityMap.channel),transmissionMapUv:z&&v(w.transmissionMap.channel),thicknessMapUv:ut&&v(w.thicknessMap.channel),alphaMapUv:Tt&&v(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Z||Gt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(te||Tt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Yt,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===He,flipSided:w.side===qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&w.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(M(b,w),y(b,w),b.push(r.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const b=p[w.type];let C;if(b){const I=On[b];C=qr.clone(I.uniforms)}else C=w.uniforms;return C}function S(w,b){let C;for(let I=0,F=h.length;I<F;I++){const B=h[I];if(B.cacheKey===b){C=B,++C.usedTimes;break}}return C===void 0&&(C=new dM(r,b,w,s),h.push(C)),C}function _(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:h,dispose:R}}function vM(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function xM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ld(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function cd(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,p,v,g){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},r[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function o(u,f,d,p,v,g){const m=a(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,p,v,g){const m=a(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||xM),n.length>1&&n.sort(f||ld),i.length>1&&i.sort(f||ld)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function _M(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new cd,r.set(n,[a])):i>=s.length?(a=new cd,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function yM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Mt};break;case"SpotLight":e={position:new D,direction:new D,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function MM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let wM=0;function SM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function bM(r){const t=new yM,e=MM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new Ht,a=new Ht;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,M=0,y=0,x=0,S=0,_=0,T=0;c.sort(SM);for(let w=0,b=c.length;w<b;w++){const C=c[w],I=C.color,F=C.intensity,B=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*F,u+=I.g*F,f+=I.b*F;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],F);T++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,V=e.get(C);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=U,d++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(I).multiplyScalar(F),U.distance=B,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[v]=U;const W=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&_++),n.spotLightMatrix[v]=W.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=O,x++}v++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(I).multiplyScalar(F),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=U,g++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const W=C.shadow,V=e.get(C);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,y++}n.point[p]=U,p++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(F),U.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[m]=U,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==S||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+S-_,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=T,R.directionalLength=d,R.pointLength=p,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=S,R.numLightProbes=T,n.version=wM++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const y=c[m];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function hd(r){const t=new bM(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function TM(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new hd(r),t.set(i,[o])):s>=a.length?(o=new hd(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function RM(r,t,e){let n=new ph;const i=new it,s=new it,a=new ie,o=new Eg({depthPacking:Fm}),l=new Ag,c={},h=e.maxTextureSize,u={[Hn]:qe,[qe]:Hn,[He]:He},f=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:EM,fragmentShader:AM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ye;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let m=this.type;this.render=function(_,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;const w=r.getRenderTarget(),b=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(ri),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==ei&&this.type===ei,B=m===ei&&this.type!==ei;for(let O=0,U=_.length;O<U;O++){const W=_[O],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const nt=V.getFrameExtents();if(i.multiply(nt),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/nt.x),i.x=s.x*nt.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/nt.y),i.y=s.y*nt.y,V.mapSize.y=s.y)),V.map===null||F===!0||B===!0){const ft=this.type!==ei?{minFilter:nn,magFilter:nn}:{};V.map!==null&&V.map.dispose(),V.map=new $e(i.x,i.y,ft),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const ot=V.getViewportCount();for(let ft=0;ft<ot;ft++){const Ut=V.getViewport(ft);a.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),I.viewport(a),V.updateMatrices(W,ft),n=V.getFrustum(),x(T,R,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===ei&&M(V,R),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(w,b,C)};function M(_,T){const R=t.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new $e(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,r.setRenderTarget(_.mapPass),r.clear(),r.renderBufferDirect(T,null,R,f,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,r.setRenderTarget(_.map),r.clear(),r.renderBufferDirect(T,null,R,d,v,null)}function y(_,T,R,w){let b=null;const C=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=b.uuid,F=T.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let O=B[F];O===void 0&&(O=b.clone(),B[F]=O,T.addEventListener("dispose",S)),b=O}if(b.visible=T.visible,b.wireframe=T.wireframe,w===ei?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=r.properties.get(b);I.light=R}return b}function x(_,T,R,w,b){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===ei)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);const F=t.update(_),B=_.material;if(Array.isArray(B)){const O=F.groups;for(let U=0,W=O.length;U<W;U++){const V=O[U],nt=B[V.materialIndex];if(nt&&nt.visible){const ot=y(_,nt,w,b);_.onBeforeShadow(r,_,T,R,F,ot,V),r.renderBufferDirect(R,null,F,ot,_,V),_.onAfterShadow(r,_,T,R,F,ot,V)}}}else if(B.visible){const O=y(_,B,w,b);_.onBeforeShadow(r,_,T,R,F,O,null),r.renderBufferDirect(R,null,F,O,_,null),_.onAfterShadow(r,_,T,R,F,O,null)}}const I=_.children;for(let F=0,B=I.length;F<B;F++)x(I[F],T,R,w,b)}function S(_){_.target.removeEventListener("dispose",S);for(const R in c){const w=c[R],b=_.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const CM={[Jl]:Ql,[tc]:ic,[ec]:sc,[ks]:nc,[Ql]:Jl,[ic]:tc,[sc]:ec,[nc]:ks};function PM(r,t){function e(){let z=!1;const ut=new ie;let gt=null;const Tt=new ie(0,0,0,0);return{setMask:function(ct){gt!==ct&&!z&&(r.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){z=ct},setClear:function(ct,et,Pt,Yt,Me){Me===!0&&(ct*=Yt,et*=Yt,Pt*=Yt),ut.set(ct,et,Pt,Yt),Tt.equals(ut)===!1&&(r.clearColor(ct,et,Pt,Yt),Tt.copy(ut))},reset:function(){z=!1,gt=null,Tt.set(-1,0,0,0)}}}function n(){let z=!1,ut=!1,gt=null,Tt=null,ct=null;return{setReversed:function(et){if(ut!==et){const Pt=t.get("EXT_clip_control");et?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ut=et;const Yt=ct;ct=null,this.setClear(Yt)}},getReversed:function(){return ut},setTest:function(et){et?J(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(et){gt!==et&&!z&&(r.depthMask(et),gt=et)},setFunc:function(et){if(ut&&(et=CM[et]),Tt!==et){switch(et){case Jl:r.depthFunc(r.NEVER);break;case Ql:r.depthFunc(r.ALWAYS);break;case tc:r.depthFunc(r.LESS);break;case ks:r.depthFunc(r.LEQUAL);break;case ec:r.depthFunc(r.EQUAL);break;case nc:r.depthFunc(r.GEQUAL);break;case ic:r.depthFunc(r.GREATER);break;case sc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Tt=et}},setLocked:function(et){z=et},setClear:function(et){ct!==et&&(ut&&(et=1-et),r.clearDepth(et),ct=et)},reset:function(){z=!1,gt=null,Tt=null,ct=null,ut=!1}}}function i(){let z=!1,ut=null,gt=null,Tt=null,ct=null,et=null,Pt=null,Yt=null,Me=null;return{setTest:function(de){z||(de?J(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(de){ut!==de&&!z&&(r.stencilMask(de),ut=de)},setFunc:function(de,Yn,Un){(gt!==de||Tt!==Yn||ct!==Un)&&(r.stencilFunc(de,Yn,Un),gt=de,Tt=Yn,ct=Un)},setOp:function(de,Yn,Un){(et!==de||Pt!==Yn||Yt!==Un)&&(r.stencilOp(de,Yn,Un),et=de,Pt=Yn,Yt=Un)},setLocked:function(de){z=de},setClear:function(de){Me!==de&&(r.clearStencil(de),Me=de)},reset:function(){z=!1,ut=null,gt=null,Tt=null,ct=null,et=null,Pt=null,Yt=null,Me=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,M=null,y=null,x=null,S=null,_=null,T=new Mt(0,0,0),R=0,w=!1,b=null,C=null,I=null,F=null,B=null;const O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=W>=2);let nt=null,ot={};const ft=r.getParameter(r.SCISSOR_BOX),Ut=r.getParameter(r.VIEWPORT),Zt=new ie().fromArray(ft),le=new ie().fromArray(Ut);function ee(z,ut,gt,Tt){const ct=new Uint8Array(4),et=r.createTexture();r.bindTexture(z,et),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pt=0;Pt<gt;Pt++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(ut,0,r.RGBA,1,1,Tt,0,r.RGBA,r.UNSIGNED_BYTE,ct):r.texImage2D(ut+Pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ct);return et}const K={};K[r.TEXTURE_2D]=ee(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=ee(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=ee(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=ee(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(r.DEPTH_TEST),a.setFunc(ks),Q(!1),Z(Vh),J(r.CULL_FACE),rt(ri);function J(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function wt(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function Lt(z,ut){return u[z]!==ut?(r.bindFramebuffer(z,ut),u[z]=ut,z===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ut),z===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ut),!0):!1}function bt(z,ut){let gt=d,Tt=!1;if(z){gt=f.get(ut),gt===void 0&&(gt=[],f.set(ut,gt));const ct=z.textures;if(gt.length!==ct.length||gt[0]!==r.COLOR_ATTACHMENT0){for(let et=0,Pt=ct.length;et<Pt;et++)gt[et]=r.COLOR_ATTACHMENT0+et;gt.length=ct.length,Tt=!0}}else gt[0]!==r.BACK&&(gt[0]=r.BACK,Tt=!0);Tt&&r.drawBuffers(gt)}function te(z){return p!==z?(r.useProgram(z),p=z,!0):!1}const ue={[yi]:r.FUNC_ADD,[pm]:r.FUNC_SUBTRACT,[mm]:r.FUNC_REVERSE_SUBTRACT};ue[gm]=r.MIN,ue[vm]=r.MAX;const N={[xm]:r.ZERO,[jl]:r.ONE,[_m]:r.SRC_COLOR,[Kl]:r.SRC_ALPHA,[Tm]:r.SRC_ALPHA_SATURATE,[Sm]:r.DST_COLOR,[Mm]:r.DST_ALPHA,[ym]:r.ONE_MINUS_SRC_COLOR,[Zl]:r.ONE_MINUS_SRC_ALPHA,[bm]:r.ONE_MINUS_DST_COLOR,[wm]:r.ONE_MINUS_DST_ALPHA,[Em]:r.CONSTANT_COLOR,[Am]:r.ONE_MINUS_CONSTANT_COLOR,[Rm]:r.CONSTANT_ALPHA,[Cm]:r.ONE_MINUS_CONSTANT_ALPHA};function rt(z,ut,gt,Tt,ct,et,Pt,Yt,Me,de){if(z===ri){v===!0&&(wt(r.BLEND),v=!1);return}if(v===!1&&(J(r.BLEND),v=!0),z!==gf){if(z!==g||de!==w){if((m!==yi||x!==yi)&&(r.blendEquation(r.FUNC_ADD),m=yi,x=yi),de)switch(z){case Ps:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFunc(r.ONE,r.ONE);break;case Gh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ps:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,y=null,S=null,_=null,T.set(0,0,0),R=0,g=z,w=de}return}ct=ct||ut,et=et||gt,Pt=Pt||Tt,(ut!==m||ct!==x)&&(r.blendEquationSeparate(ue[ut],ue[ct]),m=ut,x=ct),(gt!==M||Tt!==y||et!==S||Pt!==_)&&(r.blendFuncSeparate(N[gt],N[Tt],N[et],N[Pt]),M=gt,y=Tt,S=et,_=Pt),(Yt.equals(T)===!1||Me!==R)&&(r.blendColor(Yt.r,Yt.g,Yt.b,Me),T.copy(Yt),R=Me),g=z,w=!1}function tt(z,ut){z.side===He?wt(r.CULL_FACE):J(r.CULL_FACE);let gt=z.side===qe;ut&&(gt=!gt),Q(gt),z.blending===Ps&&z.transparent===!1?rt(ri):rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);const Tt=z.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),at(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Q(z){b!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),b=z)}function Z(z){z!==dm?(J(r.CULL_FACE),z!==C&&(z===Vh?r.cullFace(r.BACK):z===fm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),C=z}function pt(z){z!==I&&(U&&r.lineWidth(z),I=z)}function at(z,ut,gt){z?(J(r.POLYGON_OFFSET_FILL),(F!==ut||B!==gt)&&(r.polygonOffset(ut,gt),F=ut,B=gt)):wt(r.POLYGON_OFFSET_FILL)}function mt(z){z?J(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function $t(z){z===void 0&&(z=r.TEXTURE0+O-1),nt!==z&&(r.activeTexture(z),nt=z)}function Gt(z,ut,gt){gt===void 0&&(nt===null?gt=r.TEXTURE0+O-1:gt=nt);let Tt=ot[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},ot[gt]=Tt),(Tt.type!==z||Tt.texture!==ut)&&(nt!==gt&&(r.activeTexture(gt),nt=gt),r.bindTexture(z,ut||K[z]),Tt.type=z,Tt.texture=ut)}function P(){const z=ot[nt];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{r.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{r.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{r.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{r.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{r.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{r.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{r.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{r.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(z){Zt.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),Zt.copy(z))}function kt(z){le.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),le.copy(z))}function It(z,ut){let gt=c.get(ut);gt===void 0&&(gt=new WeakMap,c.set(ut,gt));let Tt=gt.get(z);Tt===void 0&&(Tt=r.getUniformBlockIndex(ut,z.name),gt.set(z,Tt))}function xt(z,ut){const Tt=c.get(ut).get(z);l.get(ut)!==Tt&&(r.uniformBlockBinding(ut,Tt,z.__bindingPointIndex),l.set(ut,Tt))}function jt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},nt=null,ot={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,M=null,y=null,x=null,S=null,_=null,T=new Mt(0,0,0),R=0,w=!1,b=null,C=null,I=null,F=null,B=null,Zt.set(0,0,r.canvas.width,r.canvas.height),le.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:wt,bindFramebuffer:Lt,drawBuffers:bt,useProgram:te,setBlending:rt,setMaterial:tt,setFlipSided:Q,setCullFace:Z,setLineWidth:pt,setPolygonOffset:at,setScissorTest:mt,activeTexture:$t,bindTexture:Gt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Ct,texImage3D:lt,updateUBOMapping:It,uniformBlockBinding:xt,texStorage2D:dt,texStorage3D:Rt,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:Y,compressedTexSubImage3D:Dt,scissor:yt,viewport:kt,reset:jt}}function LM(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return d?new OffscreenCanvas(P,E):Wr("canvas")}function v(P,E,G){let $=1;const st=Gt(P);if((st.width>G||st.height>G)&&($=G/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor($*st.width),Dt=Math.floor($*st.height);u===void 0&&(u=p(Y,Dt));const dt=E?p(Y,Dt):u;return dt.width=Y,dt.height=Dt,dt.getContext("2d").drawImage(P,0,0,Y,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Y+"x"+Dt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){r.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,E,G,$,st=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=E;if(E===r.RED&&(G===r.FLOAT&&(Y=r.R32F),G===r.HALF_FLOAT&&(Y=r.R16F),G===r.UNSIGNED_BYTE&&(Y=r.R8)),E===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.R8UI),G===r.UNSIGNED_SHORT&&(Y=r.R16UI),G===r.UNSIGNED_INT&&(Y=r.R32UI),G===r.BYTE&&(Y=r.R8I),G===r.SHORT&&(Y=r.R16I),G===r.INT&&(Y=r.R32I)),E===r.RG&&(G===r.FLOAT&&(Y=r.RG32F),G===r.HALF_FLOAT&&(Y=r.RG16F),G===r.UNSIGNED_BYTE&&(Y=r.RG8)),E===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RG8UI),G===r.UNSIGNED_SHORT&&(Y=r.RG16UI),G===r.UNSIGNED_INT&&(Y=r.RG32UI),G===r.BYTE&&(Y=r.RG8I),G===r.SHORT&&(Y=r.RG16I),G===r.INT&&(Y=r.RG32I)),E===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),G===r.UNSIGNED_INT&&(Y=r.RGB32UI),G===r.BYTE&&(Y=r.RGB8I),G===r.SHORT&&(Y=r.RGB16I),G===r.INT&&(Y=r.RGB32I)),E===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),G===r.UNSIGNED_INT&&(Y=r.RGBA32UI),G===r.BYTE&&(Y=r.RGBA8I),G===r.SHORT&&(Y=r.RGBA16I),G===r.INT&&(Y=r.RGBA32I)),E===r.RGB&&(G===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),E===r.RGBA){const Dt=st?co:oe.getTransfer($);G===r.FLOAT&&(Y=r.RGBA32F),G===r.HALF_FLOAT&&(Y=r.RGBA16F),G===r.UNSIGNED_BYTE&&(Y=Dt===fe?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(P,E){let G;return P?E===null||E===ji||E===kr?G=r.DEPTH24_STENCIL8:E===Pn?G=r.DEPTH32F_STENCIL8:E===Or&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===kr?G=r.DEPTH_COMPONENT24:E===Pn?G=r.DEPTH_COMPONENT32F:E===Or&&(G=r.DEPTH_COMPONENT16),G}function S(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==De?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function _(P){const E=P.target;E.removeEventListener("dispose",_),R(E),E.isVideoTexture&&h.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),b(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const G=P.source,$=f.get(G);if($){const st=$[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(P),Object.keys($).length===0&&f.delete(G)}n.remove(P)}function w(P){const E=n.get(P);r.deleteTexture(E.__webglTexture);const G=P.source,$=f.get(G);delete $[E.__cacheKey],a.memory.textures--}function b(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let st=0;st<E.__webglFramebuffer[$].length;st++)r.deleteFramebuffer(E.__webglFramebuffer[$][st]);else r.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)r.deleteFramebuffer(E.__webglFramebuffer[$]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=P.textures;for(let $=0,st=G.length;$<st;$++){const Y=n.get(G[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(P)}let C=0;function I(){C=0}function F(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function B(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function O(P,E){const G=n.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+E)}function U(P,E){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){K(G,P,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+E)}function W(P,E){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){K(G,P,E);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+E)}function V(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){J(G,P,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+E)}const nt={[ci]:r.REPEAT,[Si]:r.CLAMP_TO_EDGE,[lo]:r.MIRRORED_REPEAT},ot={[nn]:r.NEAREST,[Tf]:r.NEAREST_MIPMAP_NEAREST,[yr]:r.NEAREST_MIPMAP_LINEAR,[De]:r.LINEAR,[Ka]:r.LINEAR_MIPMAP_NEAREST,[wn]:r.LINEAR_MIPMAP_LINEAR},ft={[Om]:r.NEVER,[Wm]:r.ALWAYS,[km]:r.LESS,[Uf]:r.LEQUAL,[Bm]:r.EQUAL,[Gm]:r.GEQUAL,[Hm]:r.GREATER,[Vm]:r.NOTEQUAL};function Ut(P,E){if(E.type===Pn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===De||E.magFilter===Ka||E.magFilter===yr||E.magFilter===wn||E.minFilter===De||E.minFilter===Ka||E.minFilter===yr||E.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,nt[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,nt[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,nt[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ot[E.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ot[E.minFilter]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==yr&&E.minFilter!==wn||E.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Zt(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",_));const $=E.source;let st=f.get($);st===void 0&&(st={},f.set($,st));const Y=B(E);if(Y!==P.__cacheKey){st[Y]===void 0&&(st[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[Y].usedTimes++;const Dt=st[P.__cacheKey];Dt!==void 0&&(st[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(E)),P.__cacheKey=Y,P.__webglTexture=st[Y].texture}return G}function le(P,E,G){return Math.floor(Math.floor(P/G)/E)}function ee(P,E,G,$){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,G,$,E.data);else{Y.sort((lt,yt)=>lt.start-yt.start);let Dt=0;for(let lt=1;lt<Y.length;lt++){const yt=Y[Dt],kt=Y[lt],It=yt.start+yt.count,xt=le(kt.start,E.width,4),jt=le(yt.start,E.width,4);kt.start<=It+1&&xt===jt&&le(kt.start+kt.count-1,E.width,4)===xt?yt.count=Math.max(yt.count,kt.start+kt.count-yt.start):(++Dt,Y[Dt]=kt)}Y.length=Dt+1;const dt=r.getParameter(r.UNPACK_ROW_LENGTH),Rt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ct=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let lt=0,yt=Y.length;lt<yt;lt++){const kt=Y[lt],It=Math.floor(kt.start/4),xt=Math.ceil(kt.count/4),jt=It%E.width,z=Math.floor(It/E.width),ut=xt,gt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,jt),r.pixelStorei(r.UNPACK_SKIP_ROWS,z),e.texSubImage2D(r.TEXTURE_2D,0,jt,z,ut,gt,G,$,E.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,dt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Rt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ct)}}function K(P,E,G){let $=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=r.TEXTURE_3D);const st=Zt(P,E),Y=E.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+G);const Dt=n.get(Y);if(Y.version!==Dt.__version||st===!0){e.activeTexture(r.TEXTURE0+G);const dt=oe.getPrimaries(oe.workingColorSpace),Rt=E.colorSpace===Mi?null:oe.getPrimaries(E.colorSpace),Ct=E.colorSpace===Mi||dt===Rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let lt=v(E.image,!1,i.maxTextureSize);lt=$t(E,lt);const yt=s.convert(E.format,E.colorSpace),kt=s.convert(E.type);let It=y(E.internalFormat,yt,kt,E.colorSpace,E.isVideoTexture);Ut($,E);let xt;const jt=E.mipmaps,z=E.isVideoTexture!==!0,ut=Dt.__version===void 0||st===!0,gt=Y.dataReady,Tt=S(E,lt);if(E.isDepthTexture)It=x(E.format===Hr,E.type),ut&&(z?e.texStorage2D(r.TEXTURE_2D,1,It,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,It,lt.width,lt.height,0,yt,kt,null));else if(E.isDataTexture)if(jt.length>0){z&&ut&&e.texStorage2D(r.TEXTURE_2D,Tt,It,jt[0].width,jt[0].height);for(let ct=0,et=jt.length;ct<et;ct++)xt=jt[ct],z?gt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,kt,xt.data):e.texImage2D(r.TEXTURE_2D,ct,It,xt.width,xt.height,0,yt,kt,xt.data);E.generateMipmaps=!1}else z?(ut&&e.texStorage2D(r.TEXTURE_2D,Tt,It,lt.width,lt.height),gt&&ee(E,lt,yt,kt)):e.texImage2D(r.TEXTURE_2D,0,It,lt.width,lt.height,0,yt,kt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,It,jt[0].width,jt[0].height,lt.depth);for(let ct=0,et=jt.length;ct<et;ct++)if(xt=jt[ct],E.format!==Je)if(yt!==null)if(z){if(gt)if(E.layerUpdates.size>0){const Pt=Hu(xt.width,xt.height,E.format,E.type);for(const Yt of E.layerUpdates){const Me=xt.data.subarray(Yt*Pt/xt.data.BYTES_PER_ELEMENT,(Yt+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Yt,xt.width,xt.height,1,yt,Me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,lt.depth,yt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,It,xt.width,xt.height,lt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?gt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,lt.depth,yt,kt,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ct,It,xt.width,xt.height,lt.depth,0,yt,kt,xt.data)}else{z&&ut&&e.texStorage2D(r.TEXTURE_2D,Tt,It,jt[0].width,jt[0].height);for(let ct=0,et=jt.length;ct<et;ct++)xt=jt[ct],E.format!==Je?yt!==null?z?gt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,ct,It,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?gt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,xt.width,xt.height,yt,kt,xt.data):e.texImage2D(r.TEXTURE_2D,ct,It,xt.width,xt.height,0,yt,kt,xt.data)}else if(E.isDataArrayTexture)if(z){if(ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,It,lt.width,lt.height,lt.depth),gt)if(E.layerUpdates.size>0){const ct=Hu(lt.width,lt.height,E.format,E.type);for(const et of E.layerUpdates){const Pt=lt.data.subarray(et*ct/lt.data.BYTES_PER_ELEMENT,(et+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,yt,kt,Pt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,It,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(E.isData3DTexture)z?(ut&&e.texStorage3D(r.TEXTURE_3D,Tt,It,lt.width,lt.height,lt.depth),gt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,It,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(E.isFramebufferTexture){if(ut)if(z)e.texStorage2D(r.TEXTURE_2D,Tt,It,lt.width,lt.height);else{let ct=lt.width,et=lt.height;for(let Pt=0;Pt<Tt;Pt++)e.texImage2D(r.TEXTURE_2D,Pt,It,ct,et,0,yt,kt,null),ct>>=1,et>>=1}}else if(jt.length>0){if(z&&ut){const ct=Gt(jt[0]);e.texStorage2D(r.TEXTURE_2D,Tt,It,ct.width,ct.height)}for(let ct=0,et=jt.length;ct<et;ct++)xt=jt[ct],z?gt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,yt,kt,xt):e.texImage2D(r.TEXTURE_2D,ct,It,yt,kt,xt);E.generateMipmaps=!1}else if(z){if(ut){const ct=Gt(lt);e.texStorage2D(r.TEXTURE_2D,Tt,It,ct.width,ct.height)}gt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,kt,lt)}else e.texImage2D(r.TEXTURE_2D,0,It,yt,kt,lt);g(E)&&m($),Dt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function J(P,E,G){if(E.image.length!==6)return;const $=Zt(P,E),st=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const Y=n.get(st);if(st.version!==Y.__version||$===!0){e.activeTexture(r.TEXTURE0+G);const Dt=oe.getPrimaries(oe.workingColorSpace),dt=E.colorSpace===Mi?null:oe.getPrimaries(E.colorSpace),Rt=E.colorSpace===Mi||Dt===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!Ct&&!lt?yt[et]=v(E.image[et],!0,i.maxCubemapSize):yt[et]=lt?E.image[et].image:E.image[et],yt[et]=$t(E,yt[et]);const kt=yt[0],It=s.convert(E.format,E.colorSpace),xt=s.convert(E.type),jt=y(E.internalFormat,It,xt,E.colorSpace),z=E.isVideoTexture!==!0,ut=Y.__version===void 0||$===!0,gt=st.dataReady;let Tt=S(E,kt);Ut(r.TEXTURE_CUBE_MAP,E);let ct;if(Ct){z&&ut&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,jt,kt.width,kt.height);for(let et=0;et<6;et++){ct=yt[et].mipmaps;for(let Pt=0;Pt<ct.length;Pt++){const Yt=ct[Pt];E.format!==Je?It!==null?z?gt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,0,0,Yt.width,Yt.height,It,Yt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,0,0,Yt.width,Yt.height,It,xt,Yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt,jt,Yt.width,Yt.height,0,It,xt,Yt.data)}}}else{if(ct=E.mipmaps,z&&ut){ct.length>0&&Tt++;const et=Gt(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,jt,et.width,et.height)}for(let et=0;et<6;et++)if(lt){z?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,It,xt,yt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,yt[et].width,yt[et].height,0,It,xt,yt[et].data);for(let Pt=0;Pt<ct.length;Pt++){const Me=ct[Pt].image[et].image;z?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,0,0,Me.width,Me.height,It,xt,Me.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,jt,Me.width,Me.height,0,It,xt,Me.data)}}else{z?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,It,xt,yt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,It,xt,yt[et]);for(let Pt=0;Pt<ct.length;Pt++){const Yt=ct[Pt];z?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,0,0,It,xt,Yt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Pt+1,jt,It,xt,Yt.image[et])}}}g(E)&&m(r.TEXTURE_CUBE_MAP),Y.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function wt(P,E,G,$,st,Y){const Dt=s.convert(G.format,G.colorSpace),dt=s.convert(G.type),Rt=y(G.internalFormat,Dt,dt,G.colorSpace),Ct=n.get(E),lt=n.get(G);if(lt.__renderTarget=E,!Ct.__hasExternalTextures){const yt=Math.max(1,E.width>>Y),kt=Math.max(1,E.height>>Y);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,Y,Rt,yt,kt,E.depth,0,Dt,dt,null):e.texImage2D(st,Y,Rt,yt,kt,0,Dt,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),at(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,st,lt.__webglTexture,0,pt(E)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,st,lt.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(P,E,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){const $=E.depthTexture,st=$&&$.isDepthTexture?$.type:null,Y=x(E.stencilBuffer,st),Dt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=pt(E);at(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,dt,Y,E.width,E.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,Y,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Y,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Dt,r.RENDERBUFFER,P)}else{const $=E.textures;for(let st=0;st<$.length;st++){const Y=$[st],Dt=s.convert(Y.format,Y.colorSpace),dt=s.convert(Y.type),Rt=y(Y.internalFormat,Dt,dt,Y.colorSpace),Ct=pt(E);G&&at(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,Rt,E.width,E.height):at(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct,Rt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Rt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(E.depthTexture);$.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const st=$.__webglTexture,Y=pt(E);if(E.depthTexture.format===Br)at(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0);else if(E.depthTexture.format===Hr)at(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function te(P){const E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=$}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?bt(E.__webglFramebuffer[0],P):bt(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=r.createRenderbuffer(),Lt(E.__webglDepthbuffer[$],P,!1);else{const st=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,Y)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Lt(E.__webglDepthbuffer,P,!1);else{const st=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,Y)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ue(P,E,G){const $=n.get(P);E!==void 0&&wt($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&te(P)}function N(P){const E=P.texture,G=n.get(P),$=n.get(E);P.addEventListener("dispose",T);const st=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Dt=st.length>1;if(Dt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=E.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let Rt=0;Rt<E.mipmaps.length;Rt++)G.__webglFramebuffer[dt][Rt]=r.createFramebuffer()}else G.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)G.__webglFramebuffer[dt]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Dt)for(let dt=0,Rt=st.length;dt<Rt;dt++){const Ct=n.get(st[dt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&at(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<st.length;dt++){const Rt=st[dt];G.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);const Ct=s.convert(Rt.format,Rt.colorSpace),lt=s.convert(Rt.type),yt=y(Rt.internalFormat,Ct,lt,Rt.colorSpace,P.isXRRenderTarget===!0),kt=pt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,kt,yt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Ut(r.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)wt(G.__webglFramebuffer[dt][Rt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Rt);else wt(G.__webglFramebuffer[dt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(E)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let dt=0,Rt=st.length;dt<Rt;dt++){const Ct=st[dt],lt=n.get(Ct);let yt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),Ut(yt,Ct),wt(G.__webglFramebuffer,P,Ct,r.COLOR_ATTACHMENT0+dt,yt,0),g(Ct)&&m(yt)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,$.__webglTexture),Ut(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)wt(G.__webglFramebuffer[Rt],P,E,r.COLOR_ATTACHMENT0,dt,Rt);else wt(G.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,dt,0);g(E)&&m(dt),e.unbindTexture()}P.depthBuffer&&te(P)}function rt(P){const E=P.textures;for(let G=0,$=E.length;G<$;G++){const st=E[G];if(g(st)){const Y=M(P),Dt=n.get(st).__webglTexture;e.bindTexture(Y,Dt),m(Y),e.unbindTexture()}}}const tt=[],Q=[];function Z(P){if(P.samples>0){if(at(P)===!1){const E=P.textures,G=P.width,$=P.height;let st=r.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=n.get(P),dt=E.length>1;if(dt)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Rt=P.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const lt=n.get(E[Ct]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,lt,0)}r.blitFramebuffer(0,0,G,$,0,0,G,$,st,r.NEAREST),l===!0&&(tt.length=0,Q.length=0,tt.push(r.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(Y),Q.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const lt=n.get(E[Ct]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function pt(P){return Math.min(i.maxSamples,P.samples)}function at(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function $t(P,E){const G=P.colorSpace,$=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==sn&&G!==Mi&&(oe.getTransfer(G)===fe?($!==Je||st!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=ue,this.setupRenderTarget=N,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=at}function DM(r,t){function e(n,i=Mi){let s;const a=oe.getTransfer(i);if(n===In)return r.UNSIGNED_BYTE;if(n===rh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Cf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return r.BYTE;if(n===Af)return r.SHORT;if(n===Or)return r.UNSIGNED_SHORT;if(n===sh)return r.INT;if(n===ji)return r.UNSIGNED_INT;if(n===Pn)return r.FLOAT;if(n===an)return r.HALF_FLOAT;if(n===Pf)return r.ALPHA;if(n===Lf)return r.RGB;if(n===Je)return r.RGBA;if(n===Br)return r.DEPTH_COMPONENT;if(n===Hr)return r.DEPTH_STENCIL;if(n===oh)return r.RED;if(n===lh)return r.RED_INTEGER;if(n===Df)return r.RG;if(n===ch)return r.RG_INTEGER;if(n===hh)return r.RGBA_INTEGER;if(n===Za||n===Ja||n===Qa||n===to)if(a===fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===lc||n===cc||n===hc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===dc||n===fc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uc||n===dc)return a===fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pc||n===mc||n===gc||n===vc||n===xc||n===_c||n===yc||n===Mc||n===wc||n===Sc||n===bc||n===Tc||n===Ec||n===Ac)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Cc||n===Pc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Rc)return a===fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===Ic||n===Nc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Lc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const IM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NM=`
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

}`;class UM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Jf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Se({vertexShader:IM,fragmentShader:NM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FM extends Ks{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new UM,m={},M=e.getContextAttributes();let y=null,x=null;const S=[],_=[],T=new it;let R=null;const w=new We;w.viewport=new ie;const b=new We;b.viewport=new ie;const C=[w,b],I=new $g;let F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=S[K];return J===void 0&&(J=new sl,S[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=S[K];return J===void 0&&(J=new sl,S[K]=J),J.getGripSpace()},this.getHand=function(K){let J=S[K];return J===void 0&&(J=new sl,S[K]=J),J.getHandSpace()};function O(K){const J=_.indexOf(K.inputSource);if(J===-1)return;const wt=S[J];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",W);for(let K=0;K<S.length;K++){const J=_[K];J!==null&&(_[K]=null,S[K].disconnect(J))}F=null,B=null,g.reset();for(const K in m)delete m[K];t.setRenderTarget(y),d=null,f=null,u=null,i=null,x=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",U),i.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,bt=null;M.depth&&(bt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?Hr:Br,Lt=M.stencil?kr:ji);const te={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(te),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new $e(f.textureWidth,f.textureHeight,{format:Je,type:In,depthTexture:new Zf(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new $e(d.framebufferWidth,d.framebufferHeight,{format:Je,type:In,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(K){for(let J=0;J<K.removed.length;J++){const wt=K.removed[J],Lt=_.indexOf(wt);Lt>=0&&(_[Lt]=null,S[Lt].disconnect(wt))}for(let J=0;J<K.added.length;J++){const wt=K.added[J];let Lt=_.indexOf(wt);if(Lt===-1){for(let te=0;te<S.length;te++)if(te>=_.length){_.push(wt),Lt=te;break}else if(_[te]===null){_[te]=wt,Lt=te;break}if(Lt===-1)break}const bt=S[Lt];bt&&bt.connect(wt)}}const V=new D,nt=new D;function ot(K,J,wt){V.setFromMatrixPosition(J.matrixWorld),nt.setFromMatrixPosition(wt.matrixWorld);const Lt=V.distanceTo(nt),bt=J.projectionMatrix.elements,te=wt.projectionMatrix.elements,ue=bt[14]/(bt[10]-1),N=bt[14]/(bt[10]+1),rt=(bt[9]+1)/bt[5],tt=(bt[9]-1)/bt[5],Q=(bt[8]-1)/bt[0],Z=(te[8]+1)/te[0],pt=ue*Q,at=ue*Z,mt=Lt/(-Q+Z),$t=mt*-Q;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($t),K.translateZ(mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),bt[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Gt=ue+mt,P=N+mt,E=pt-$t,G=at+(Lt-$t),$=rt*N/P*Gt,st=tt*N/P*Gt;K.projectionMatrix.makePerspective(E,G,$,st,Gt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ft(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let J=K.near,wt=K.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),I.near=b.near=w.near=J,I.far=b.far=w.far=wt,(F!==I.near||B!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=K.layers.mask|6,w.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;const Lt=K.parent,bt=I.cameras;ft(I,Lt);for(let te=0;te<bt.length;te++)ft(bt[te],Lt);bt.length===2?ot(I,w,b):I.projectionMatrix.copy(w.projectionMatrix),Ut(K,I,Lt)};function Ut(K,J,wt){wt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Vs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(K){return m[K]};let Zt=null;function le(K,J){if(h=J.getViewerPose(c||a),p=J,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Lt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,Lt=!0);for(let N=0;N<wt.length;N++){const rt=wt[N];let tt=null;if(d!==null)tt=d.getViewport(rt);else{const Z=u.getViewSubImage(f,rt);tt=Z.viewport,N===0&&(t.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(x))}let Q=C[N];Q===void 0&&(Q=new We,Q.layers.enable(N),Q.viewport=new ie,C[N]=Q),Q.matrix.fromArray(rt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(rt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),N===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Lt===!0&&I.cameras.push(Q)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const N=u.getDepthInformation(wt[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let N=0;N<wt.length;N++){const rt=wt[N].camera;if(rt){let tt=m[rt];tt||(tt=new Jf,m[rt]=tt);const Q=u.getCameraImage(rt);tt.sourceTexture=Q}}}}for(let wt=0;wt<S.length;wt++){const Lt=_[wt],bt=S[wt];Lt!==null&&bt!==void 0&&bt.update(Lt,J,c||a)}Zt&&Zt(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}const ee=new dp;ee.setAnimationLoop(le),this.setAnimationLoop=function(K){Zt=K},this.dispose=function(){}}}const zi=new Vn,zM=new Ht;function OM(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Gf(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,zi.copy(x),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),g.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(zi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kM(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=i[M.id];x===void 0&&(p(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",g));const S=y.program;n.updateUBOMapping(M,S);const _=t.render.frame;s[M.id]!==_&&(f(M),s[M.id]=_)}function h(M){const y=u();M.__bindingPointIndex=y;const x=r.createBuffer(),S=M.__size,_=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,S,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=i[M.id],x=M.uniforms,S=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let _=0,T=x.length;_<T;_++){const R=Array.isArray(x[_])?x[_]:[x[_]];for(let w=0,b=R.length;w<b;w++){const C=R[w];if(d(C,_,w,S)===!0){const I=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let O=0;O<F.length;O++){const U=F[O],W=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,I+B,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,B),B+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(M,y,x,S){const _=M.value,T=y+"_"+x;if(S[T]===void 0)return typeof _=="number"||typeof _=="boolean"?S[T]=_:S[T]=_.clone(),!0;{const R=S[T];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return S[T]=_,!0}else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function p(M){const y=M.uniforms;let x=0;const S=16;for(let T=0,R=y.length;T<R;T++){const w=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,C=w.length;b<C;b++){const I=w[b],F=Array.isArray(I.value)?I.value:[I.value];for(let B=0,O=F.length;B<O;B++){const U=F[B],W=v(U),V=x%S,nt=V%W.boundary,ot=V+nt;x+=nt,ot!==0&&S-ot<W.storage&&(x+=S-ot),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=W.storage}}}const _=x%S;return _>0&&(x+=S-_),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const M in i)r.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:l,update:c,dispose:m}}class BM{constructor(t={}){const{canvas:e=l0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1;this._outputColorSpace=Re;let _=0,T=0,R=null,w=-1,b=null;const C=new ie,I=new ie;let F=null;const B=new Mt(0);let O=0,U=e.width,W=e.height,V=1,nt=null,ot=null;const ft=new ie(0,0,U,W),Ut=new ie(0,0,U,W);let Zt=!1;const le=new ph;let ee=!1,K=!1;const J=new Ht,wt=new D,Lt=new ie,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function ue(){return R===null?V:1}let N=n;function rt(A,k){return e.getContext(A,k)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nh}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){const k="webgl2";if(N=rt(k,A),N===null)throw rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let tt,Q,Z,pt,at,mt,$t,Gt,P,E,G,$,st,Y,Dt,dt,Rt,Ct,lt,yt,kt,It,xt,jt;function z(){tt=new K_(N),tt.init(),It=new DM(N,tt),Q=new G_(N,tt,t,It),Z=new PM(N,tt),Q.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),pt=new Q_(N),at=new vM,mt=new LM(N,tt,Z,at,Q,It,pt),$t=new X_(x),Gt=new j_(x),P=new rv(N),xt=new H_(N,P),E=new Z_(N,P,pt,xt),G=new ey(N,E,P,pt),lt=new ty(N,Q,mt),dt=new W_(at),$=new gM(x,$t,Gt,tt,Q,xt,dt),st=new OM(x,at),Y=new _M,Dt=new TM(tt),Ct=new B_(x,$t,Gt,Z,G,d,l),Rt=new RM(x,G,Q),jt=new kM(N,pt,Q,Z),yt=new V_(N,tt,pt),kt=new J_(N,tt,pt),pt.programs=$.programs,x.capabilities=Q,x.extensions=tt,x.properties=at,x.renderLists=Y,x.shadowMap=Rt,x.state=Z,x.info=pt}z();const ut=new FM(x,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(U,W,!1))},this.getSize=function(A){return A.set(U,W)},this.setSize=function(A,k,X=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,W=k,e.width=Math.floor(A*V),e.height=Math.floor(k*V),X===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(U*V,W*V).floor()},this.setDrawingBufferSize=function(A,k,X){U=A,W=k,V=X,e.width=Math.floor(A*X),e.height=Math.floor(k*X),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,k,X,q){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,k,X,q),Z.viewport(C.copy(ft).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(Ut)},this.setScissor=function(A,k,X,q){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,k,X,q),Z.scissor(I.copy(Ut).multiplyScalar(V).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){Z.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){nt=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,X=!0){let q=0;if(A){let H=!1;if(R!==null){const ht=R.texture.format;H=ht===hh||ht===ch||ht===lh}if(H){const ht=R.texture.type,_t=ht===In||ht===ji||ht===Or||ht===kr||ht===rh||ht===ah,At=Ct.getClearColor(),St=Ct.getClearAlpha(),zt=At.r,Bt=At.g,Nt=At.b;_t?(p[0]=zt,p[1]=Bt,p[2]=Nt,p[3]=St,N.clearBufferuiv(N.COLOR,0,p)):(v[0]=zt,v[1]=Bt,v[2]=Nt,v[3]=St,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}k&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ct.dispose(),Y.dispose(),Dt.dispose(),at.dispose(),$t.dispose(),Gt.dispose(),G.dispose(),xt.dispose(),jt.dispose(),$.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Un),ut.removeEventListener("sessionend",Fh),Pi.stop()};function gt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=pt.autoReset,k=Rt.enabled,X=Rt.autoUpdate,q=Rt.needsUpdate,H=Rt.type;z(),pt.autoReset=A,Rt.enabled=k,Rt.autoUpdate=X,Rt.needsUpdate=q,Rt.type=H}function ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const k=A.target;k.removeEventListener("dispose",et),Pt(k)}function Pt(A){Yt(A),at.remove(A)}function Yt(A){const k=at.get(A).programs;k!==void 0&&(k.forEach(function(X){$.releaseProgram(X)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,X,q,H,ht){k===null&&(k=bt);const _t=H.isMesh&&H.matrixWorld.determinant()<0,At=am(A,k,X,q,H);Z.setMaterial(q,_t);let St=X.index,zt=1;if(q.wireframe===!0){if(St=E.getWireframeAttribute(X),St===void 0)return;zt=2}const Bt=X.drawRange,Nt=X.attributes.position;let re=Bt.start*zt,xe=(Bt.start+Bt.count)*zt;ht!==null&&(re=Math.max(re,ht.start*zt),xe=Math.min(xe,(ht.start+ht.count)*zt)),St!==null?(re=Math.max(re,0),xe=Math.min(xe,St.count)):Nt!=null&&(re=Math.max(re,0),xe=Math.min(xe,Nt.count));const Pe=xe-re;if(Pe<0||Pe===1/0)return;xt.setup(H,q,At,X,St);let we,_e=yt;if(St!==null&&(we=P.get(St),_e=kt,_e.setIndex(we)),H.isMesh)q.wireframe===!0?(Z.setLineWidth(q.wireframeLinewidth*ue()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(H.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),Z.setLineWidth(Ft*ue()),H.isLineSegments?_e.setMode(N.LINES):H.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else H.isPoints?_e.setMode(N.POINTS):H.isSprite&&_e.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))_e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ft=H._multiDrawStarts,Ee=H._multiDrawCounts,ce=H._multiDrawCount,on=St?P.get(St).bytesPerElement:1,es=at.get(q).currentProgram.getUniforms();for(let ln=0;ln<ce;ln++)es.setValue(N,"_gl_DrawID",ln),_e.render(Ft[ln]/on,Ee[ln])}else if(H.isInstancedMesh)_e.renderInstances(re,Pe,H.count);else if(X.isInstancedBufferGeometry){const Ft=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Ft);_e.renderInstances(re,Pe,Ee)}else _e.render(re,Pe)};function Me(A,k,X){A.transparent===!0&&A.side===He&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,aa(A,k,X),A.side=Hn,A.needsUpdate=!0,aa(A,k,X),A.side=He):aa(A,k,X)}this.compile=function(A,k,X=null){X===null&&(X=A),m=Dt.get(X),m.init(k),y.push(m),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const q=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ht=H.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){const At=ht[_t];Me(At,X,H),q.add(At)}else Me(ht,X,H),q.add(ht)}),m=y.pop(),q},this.compileAsync=function(A,k,X=null){const q=this.compile(A,k,X);return new Promise(H=>{function ht(){if(q.forEach(function(_t){at.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){H(A);return}setTimeout(ht,10)}tt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let de=null;function Yn(A){de&&de(A)}function Un(){Pi.stop()}function Fh(){Pi.start()}const Pi=new dp;Pi.setAnimationLoop(Yn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(A){de=A,ut.setAnimationLoop(A),A===null?Pi.stop():Pi.start()},ut.addEventListener("sessionstart",Un),ut.addEventListener("sessionend",Fh),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,k,R),m=Dt.get(A,y.length),m.init(k),y.push(m),J.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),le.setFromProjectionMatrix(J,Bn,k.reversedDepth),K=this.localClippingEnabled,ee=dt.init(this.clippingPlanes,K),g=Y.get(A,M.length),g.init(),M.push(g),ut.enabled===!0&&ut.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&Uo(ht,k,-1/0,x.sortObjects)}Uo(A,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(nt,ot),te=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,te&&Ct.addToRenderList(g,A),this.info.render.frame++,ee===!0&&dt.beginShadows();const X=m.state.shadowsArray;Rt.render(X,A,k),ee===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,H=g.transmissive;if(m.setupLights(),k.isArrayCamera){const ht=k.cameras;if(H.length>0)for(let _t=0,At=ht.length;_t<At;_t++){const St=ht[_t];Oh(q,H,A,St)}te&&Ct.render(A);for(let _t=0,At=ht.length;_t<At;_t++){const St=ht[_t];zh(g,A,St,St.viewport)}}else H.length>0&&Oh(q,H,A,k),te&&Ct.render(A),zh(g,A,k);R!==null&&T===0&&(mt.updateMultisampleRenderTarget(R),mt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(x,A,k),xt.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],ee===!0&&dt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Uo(A,k,X,q){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||le.intersectsSprite(A)){q&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);const _t=G.update(A),At=A.material;At.visible&&g.push(A,_t,At,X,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||le.intersectsObject(A))){const _t=G.update(A),At=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Lt.copy(_t.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(At)){const St=_t.groups;for(let zt=0,Bt=St.length;zt<Bt;zt++){const Nt=St[zt],re=At[Nt.materialIndex];re&&re.visible&&g.push(A,_t,re,X,Lt.z,Nt)}}else At.visible&&g.push(A,_t,At,X,Lt.z,null)}}const ht=A.children;for(let _t=0,At=ht.length;_t<At;_t++)Uo(ht[_t],k,X,q)}function zh(A,k,X,q){const H=A.opaque,ht=A.transmissive,_t=A.transparent;m.setupLightsView(X),ee===!0&&dt.setGlobalState(x.clippingPlanes,X),q&&Z.viewport(C.copy(q)),H.length>0&&ra(H,k,X),ht.length>0&&ra(ht,k,X),_t.length>0&&ra(_t,k,X),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Oh(A,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new $e(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?an:In,minFilter:wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ht=m.state.transmissionRenderTarget[q.id],_t=q.viewport||C;ht.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);const At=x.getRenderTarget(),St=x.getActiveCubeFace(),zt=x.getActiveMipmapLevel();x.setRenderTarget(ht),x.getClearColor(B),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),te&&Ct.render(X);const Bt=x.toneMapping;x.toneMapping=Ti;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ee===!0&&dt.setGlobalState(x.clippingPlanes,q),ra(A,X,q),mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht),tt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let xe=0,Pe=k.length;xe<Pe;xe++){const we=k[xe],_e=we.object,Ft=we.geometry,Ee=we.material,ce=we.group;if(Ee.side===He&&_e.layers.test(q.layers)){const on=Ee.side;Ee.side=qe,Ee.needsUpdate=!0,kh(_e,X,q,Ft,Ee,ce),Ee.side=on,Ee.needsUpdate=!0,re=!0}}re===!0&&(mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht))}x.setRenderTarget(At,St,zt),x.setClearColor(B,O),Nt!==void 0&&(q.viewport=Nt),x.toneMapping=Bt}function ra(A,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ht=A.length;H<ht;H++){const _t=A[H],At=_t.object,St=_t.geometry,zt=_t.group;let Bt=_t.material;Bt.allowOverride===!0&&q!==null&&(Bt=q),At.layers.test(X.layers)&&kh(At,k,X,St,Bt,zt)}}function kh(A,k,X,q,H,ht){A.onBeforeRender(x,k,X,q,H,ht),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(x,k,X,q,A,ht),H.transparent===!0&&H.side===He&&H.forceSinglePass===!1?(H.side=qe,H.needsUpdate=!0,x.renderBufferDirect(X,k,q,H,A,ht),H.side=Hn,H.needsUpdate=!0,x.renderBufferDirect(X,k,q,H,A,ht),H.side=He):x.renderBufferDirect(X,k,q,H,A,ht),A.onAfterRender(x,k,X,q,H,ht)}function aa(A,k,X){k.isScene!==!0&&(k=bt);const q=at.get(A),H=m.state.lights,ht=m.state.shadowsArray,_t=H.state.version,At=$.getParameters(A,H.state,ht,k,X),St=$.getProgramCacheKey(At);let zt=q.programs;q.environment=A.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(A.isMeshStandardMaterial?Gt:$t).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",et),zt=new Map,q.programs=zt);let Bt=zt.get(St);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===_t)return Hh(A,At),Bt}else At.uniforms=$.getUniforms(A),A.onBeforeCompile(At,x),Bt=$.acquireProgram(At,St),zt.set(St,Bt),q.uniforms=At.uniforms;const Nt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=dt.uniform),Hh(A,At),q.needsLights=lm(A),q.lightsStateVersion=_t,q.needsLights&&(Nt.ambientLightColor.value=H.state.ambient,Nt.lightProbe.value=H.state.probe,Nt.directionalLights.value=H.state.directional,Nt.directionalLightShadows.value=H.state.directionalShadow,Nt.spotLights.value=H.state.spot,Nt.spotLightShadows.value=H.state.spotShadow,Nt.rectAreaLights.value=H.state.rectArea,Nt.ltc_1.value=H.state.rectAreaLTC1,Nt.ltc_2.value=H.state.rectAreaLTC2,Nt.pointLights.value=H.state.point,Nt.pointLightShadows.value=H.state.pointShadow,Nt.hemisphereLights.value=H.state.hemi,Nt.directionalShadowMap.value=H.state.directionalShadowMap,Nt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Nt.spotShadowMap.value=H.state.spotShadowMap,Nt.spotLightMatrix.value=H.state.spotLightMatrix,Nt.spotLightMap.value=H.state.spotLightMap,Nt.pointShadowMap.value=H.state.pointShadowMap,Nt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function Bh(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=eo.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Hh(A,k){const X=at.get(A);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function am(A,k,X,q,H){k.isScene!==!0&&(k=bt),mt.resetTextureUnits();const ht=k.fog,_t=q.isMeshStandardMaterial?k.environment:null,At=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:sn,St=(q.isMeshStandardMaterial?Gt:$t).get(q.envMap||_t),zt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Bt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!X.morphAttributes.position,re=!!X.morphAttributes.normal,xe=!!X.morphAttributes.color;let Pe=Ti;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pe=x.toneMapping);const we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=we!==void 0?we.length:0,Ft=at.get(q),Ee=m.state.lights;if(ee===!0&&(K===!0||A!==b)){const Ye=A===b&&q.id===w;dt.setState(q,A,Ye)}let ce=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ee.state.version||Ft.outputColorSpace!==At||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==St||q.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==dt.numPlanes||Ft.numIntersection!==dt.numIntersection)||Ft.vertexAlphas!==zt||Ft.vertexTangents!==Bt||Ft.morphTargets!==Nt||Ft.morphNormals!==re||Ft.morphColors!==xe||Ft.toneMapping!==Pe||Ft.morphTargetsCount!==_e)&&(ce=!0):(ce=!0,Ft.__version=q.version);let on=Ft.currentProgram;ce===!0&&(on=aa(q,k,H));let es=!1,ln=!1,nr=!1;const Ae=on.getUniforms(),mn=Ft.uniforms;if(Z.useProgram(on.program)&&(es=!0,ln=!0,nr=!0),q.id!==w&&(w=q.id,ln=!0),es||b!==A){Z.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ae.setValue(N,"projectionMatrix",A.projectionMatrix),Ae.setValue(N,"viewMatrix",A.matrixWorldInverse);const rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(N,wt.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Ae.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ae.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,ln=!0,nr=!0)}if(H.isSkinnedMesh){Ae.setOptional(N,H,"bindMatrix"),Ae.setOptional(N,H,"bindMatrixInverse");const Ye=H.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ae.setValue(N,"boneTexture",Ye.boneTexture,mt))}H.isBatchedMesh&&(Ae.setOptional(N,H,"batchingTexture"),Ae.setValue(N,"batchingTexture",H._matricesTexture,mt),Ae.setOptional(N,H,"batchingIdTexture"),Ae.setValue(N,"batchingIdTexture",H._indirectTexture,mt),Ae.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Ae.setValue(N,"batchingColorTexture",H._colorsTexture,mt));const gn=X.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&lt.update(H,X,on),(ln||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,Ae.setValue(N,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(mn.envMap.value=St,mn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),ln&&(Ae.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&om(mn,nr),ht&&q.fog===!0&&st.refreshFogUniforms(mn,ht),st.refreshMaterialUniforms(mn,q,V,W,m.state.transmissionRenderTarget[A.id]),eo.upload(N,Bh(Ft),mn,mt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(eo.upload(N,Bh(Ft),mn,mt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ae.setValue(N,"center",H.center),Ae.setValue(N,"modelViewMatrix",H.modelViewMatrix),Ae.setValue(N,"normalMatrix",H.normalMatrix),Ae.setValue(N,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ye=q.uniformsGroups;for(let rn=0,Fo=Ye.length;rn<Fo;rn++){const Li=Ye[rn];jt.update(Li,on),jt.bind(Li,on)}}return on}function om(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function lm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,k,X){const q=at.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=k,at.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const X=at.get(A);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const cm=N.createFramebuffer();this.setRenderTarget=function(A,k=0,X=0){R=A,_=k,T=X;let q=!0,H=null,ht=!1,_t=!1;if(A){const St=at.get(A);if(St.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)mt.setupRenderTarget(A);else if(St.__hasExternalTextures)mt.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Nt=A.depthTexture;if(St.__boundDepthTexture!==Nt){if(Nt!==null&&at.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(_t=!0);const Bt=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?H=Bt[k][X]:H=Bt[k],ht=!0):A.samples>0&&mt.useMultisampledRTT(A)===!1?H=at.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[X]:H=Bt,C.copy(A.viewport),I.copy(A.scissor),F=A.scissorTest}else C.copy(ft).multiplyScalar(V).floor(),I.copy(Ut).multiplyScalar(V).floor(),F=Zt;if(X!==0&&(H=cm),Z.bindFramebuffer(N.FRAMEBUFFER,H)&&q&&Z.drawBuffers(A,H),Z.viewport(C),Z.scissor(I),Z.setScissorTest(F),ht){const St=at.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,X)}else if(_t){const St=k;for(let zt=0;zt<A.textures.length;zt++){const Bt=at.get(A.textures[zt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+zt,Bt.__webglTexture,X,St)}}else if(A!==null&&X!==0){const St=at.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,X)}w=-1},this.readRenderTargetPixels=function(A,k,X,q,H,ht,_t,At=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){Z.bindFramebuffer(N.FRAMEBUFFER,St);try{const zt=A.textures[At],Bt=zt.format,Nt=zt.type;if(!Q.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-q&&X>=0&&X<=A.height-H&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+At),N.readPixels(k,X,q,H,It.convert(Bt),It.convert(Nt),ht))}finally{const zt=R!==null?at.get(R).__webglFramebuffer:null;Z.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,k,X,q,H,ht,_t,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St)if(k>=0&&k<=A.width-q&&X>=0&&X<=A.height-H){Z.bindFramebuffer(N.FRAMEBUFFER,St);const zt=A.textures[At],Bt=zt.format,Nt=zt.type;if(!Q.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,re),N.bufferData(N.PIXEL_PACK_BUFFER,ht.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+At),N.readPixels(k,X,q,H,It.convert(Bt),It.convert(Nt),0);const xe=R!==null?at.get(R).__webglFramebuffer:null;Z.bindFramebuffer(N.FRAMEBUFFER,xe);const Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await c0(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,re),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ht),N.deleteBuffer(re),N.deleteSync(Pe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,X=0){const q=Math.pow(2,-X),H=Math.floor(A.image.width*q),ht=Math.floor(A.image.height*q),_t=k!==null?k.x:0,At=k!==null?k.y:0;mt.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,_t,At,H,ht),Z.unbindTexture()};const hm=N.createFramebuffer(),um=N.createFramebuffer();this.copyTextureToTexture=function(A,k,X=null,q=null,H=0,ht=null){ht===null&&(H!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=H,H=0):ht=0);let _t,At,St,zt,Bt,Nt,re,xe,Pe;const we=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(X!==null)_t=X.max.x-X.min.x,At=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,Bt=X.min.y,Nt=X.isBox3?X.min.z:0;else{const gn=Math.pow(2,-H);_t=Math.floor(we.width*gn),At=Math.floor(we.height*gn),A.isDataArrayTexture?St=we.depth:A.isData3DTexture?St=Math.floor(we.depth*gn):St=1,zt=0,Bt=0,Nt=0}q!==null?(re=q.x,xe=q.y,Pe=q.z):(re=0,xe=0,Pe=0);const _e=It.convert(k.format),Ft=It.convert(k.type);let Ee;k.isData3DTexture?(mt.setTexture3D(k,0),Ee=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(mt.setTexture2DArray(k,0),Ee=N.TEXTURE_2D_ARRAY):(mt.setTexture2D(k,0),Ee=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const ce=N.getParameter(N.UNPACK_ROW_LENGTH),on=N.getParameter(N.UNPACK_IMAGE_HEIGHT),es=N.getParameter(N.UNPACK_SKIP_PIXELS),ln=N.getParameter(N.UNPACK_SKIP_ROWS),nr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);const Ae=A.isDataArrayTexture||A.isData3DTexture,mn=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const gn=at.get(A),Ye=at.get(k),rn=at.get(gn.__renderTarget),Fo=at.get(Ye.__renderTarget);Z.bindFramebuffer(N.READ_FRAMEBUFFER,rn.__webglFramebuffer),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let Li=0;Li<St;Li++)Ae&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,at.get(A).__webglTexture,H,Nt+Li),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,at.get(k).__webglTexture,ht,Pe+Li)),N.blitFramebuffer(zt,Bt,_t,At,re,xe,_t,At,N.DEPTH_BUFFER_BIT,N.NEAREST);Z.bindFramebuffer(N.READ_FRAMEBUFFER,null),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||at.has(A)){const gn=at.get(A),Ye=at.get(k);Z.bindFramebuffer(N.READ_FRAMEBUFFER,hm),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,um);for(let rn=0;rn<St;rn++)Ae?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,H,Nt+rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,H),mn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ye.__webglTexture,ht,Pe+rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ye.__webglTexture,ht),H!==0?N.blitFramebuffer(zt,Bt,_t,At,re,xe,_t,At,N.COLOR_BUFFER_BIT,N.NEAREST):mn?N.copyTexSubImage3D(Ee,ht,re,xe,Pe+rn,zt,Bt,_t,At):N.copyTexSubImage2D(Ee,ht,re,xe,zt,Bt,_t,At);Z.bindFramebuffer(N.READ_FRAMEBUFFER,null),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else mn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ee,ht,re,xe,Pe,_t,At,St,_e,Ft,we.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,ht,re,xe,Pe,_t,At,St,_e,we.data):N.texSubImage3D(Ee,ht,re,xe,Pe,_t,At,St,_e,Ft,we):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ht,re,xe,_t,At,_e,Ft,we.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ht,re,xe,we.width,we.height,_e,we.data):N.texSubImage2D(N.TEXTURE_2D,ht,re,xe,_t,At,_e,Ft,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,ce),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,on),N.pixelStorei(N.UNPACK_SKIP_PIXELS,es),N.pixelStorei(N.UNPACK_SKIP_ROWS,ln),N.pixelStorei(N.UNPACK_SKIP_IMAGES,nr),ht===0&&k.generateMipmaps&&N.generateMipmap(Ee),Z.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&mt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?mt.setTextureCube(A,0):A.isData3DTexture?mt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?mt.setTexture2DArray(A,0):mt.setTexture2D(A,0),Z.unbindTexture()},this.resetState=function(){_=0,T=0,R=null,Z.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Vt={x:0,z:0},Ba=64;function HM(r,t){Vt.x=Math.round(r/Ba)*Ba,Vt.z=Math.round(t/Ba)*Ba}const bh={segui:"Insegui",timone:"Timoniere",alto:"Dall’alto"},wl=Object.keys(bh);class VM{constructor(t,e){this.camera=t,this.mode="segui",this.yaw=0,this.pitch=0,this.zoom=1,this.heading=null,this.focus=new D,this.side=1,this.snap=!0,this.lift=8.2,this.shake=0,this.time=0,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.pointers=new Map,e.addEventListener("pointerdown",i=>{this.pointers.set(i.pointerId,[i.clientX,i.clientY]),e.setPointerCapture?.(i.pointerId)});const n=i=>this.pointers.delete(i.pointerId);e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointermove",i=>this.#t(i)),e.addEventListener("wheel",i=>{i.preventDefault(),this.zoom=j(this.zoom*Math.exp(i.deltaY*.0011),.35,3)},{passive:!1}),e.addEventListener("dblclick",()=>this.recenter())}#t(t){const e=this.pointers.get(t.pointerId);if(!e)return;const n=[...this.pointers].filter(([i])=>i!==t.pointerId);if(n.length){const[i,s]=n[0][1],a=Math.hypot(e[0]-i,e[1]-s),o=Math.hypot(t.clientX-i,t.clientY-s);a>10&&o>10&&(this.zoom=j(this.zoom*(a/o),.35,3))}else this.yaw+=(t.clientX-e[0])*.3,this.pitch=j(this.pitch+(t.clientY-e[1])*.2,-35,60);this.pointers.set(t.pointerId,[t.clientX,t.clientY])}jolt(t){this.calm||(this.shake=Math.min(1,this.shake+t))}recenter(){this.yaw=0,this.pitch=0,this.zoom=1}next(){return this.set(wl[(wl.indexOf(this.mode)+1)%wl.length]),bh[this.mode]}set(t){this.mode=t,this.recenter(),this.snap=!0}update(t,e,n,i){const s=this.camera,a=this.snap?1:1-Math.exp(-n*2.2);(this.heading===null||this.snap)&&(this.heading=t.heading);let o=t.heading-this.heading;o-=Math.round(o/360)*360,this.heading+=o*a,this.side+=(Math.sign(t.awa||1)-this.side)*(this.snap?1:Math.min(1,n*.7));const l=t.x-Vt.x,c=t.z-Vt.z,h=j(1.25/s.aspect,1,2.4);if(this.mode==="timone"){const u=qt(t.heading),f=qt(t.heel)*.5,d=this.side,p=new D(-d*1.15,3.15,-8.1*this.zoom).applyAxisAngle(new D(0,0,1),-f);p.applyAxisAngle(new D(0,1,0),Math.PI-u),s.position.set(l+p.x,e.heave*.7+p.y,c+p.z);const v=u+qt(this.yaw),g=qt(j(4-this.pitch*.8,-40,60));s.fov=62,s.up.set(0,1,0),s.lookAt(s.position.x+Math.sin(v)*Math.cos(g),s.position.y+Math.sin(g),s.position.z-Math.cos(v)*Math.cos(g))}else{const u=this.mode==="alto",f=(u?120:33)*this.zoom*h,d=qt(this.heading+(u?0:24*this.side)+this.yaw),p=qt(j((u?52:8)+this.pitch,2,88));this.focus.set(l,(u?0:this.lift)+e.heave*.35,c);const v=this.focus.x-Math.sin(d)*Math.cos(p)*f,g=this.focus.z+Math.cos(d)*Math.cos(p)*f,m=i(v+Vt.x,g+Vt.z)+1.1;s.position.set(v,Math.max(m,this.focus.y+Math.sin(p)*f),g),s.fov=43,s.lookAt(this.focus)}if(this.time+=n,this.shake*=Math.exp(-n*4.5),this.shake>.004){const u=this.shake*(this.mode==="timone"?.085:.22),f=this.time;s.position.y+=Math.sin(f*47)*u,s.position.x+=Math.sin(f*39+1)*u*.5,s.rotateZ(Math.sin(f*31)*this.shake*.01),s.rotateX(Math.sin(f*43+2)*this.shake*.009)}s.updateProjectionMatrix(),this.snap=!1}}const Ys=6371,ud=6471,vp=[.005802,.013558,.0331],GM=.003996,xp=.00444,_p=[65e-5,.001881,85e-6],kn=48,Ln=64,yp=r=>[Math.exp(-r/8),Math.exp(-r/1.2),Math.max(0,1-Math.abs(r-25)/15)];function Mp(r,t){const e=r*r*(t*t-1)+Ys*Ys;return t<0&&e>0?[-r*t-Math.sqrt(e),!0]:[-r*t+Math.sqrt(Math.max(0,r*r*(t*t-1)+ud*ud)),!1]}function dd(r,t,e=1,n=24){const i=Ys+r,[s,a]=Mp(i,t);if(a)return[0,0,0];let o=0,l=0,c=0;for(let h=0;h<n;h++){const u=s*(h/n)**2,f=s*((h+1)/n)**2,d=(u+f)/2,p=yp(Math.sqrt(i*i+d*d+2*i*d*t)-Ys),v=f-u;o+=p[0]*v,l+=p[1]*v,c+=p[2]*v}return vp.map((h,u)=>Math.exp(-(h*o+xp*e*l+_p[u]*c)))}function WM(r,t=1.6){const n=Math.sqrt(1-r*r),i=40,s=48,a=new Float64Array(i*s*3),o=.35;for(let v=0;v<i;v++)for(let g=0;g<s;g++)a.set(dd(60*(v/(i-1))**2,j(r-o+2*o*g/(s-1),-1,1),t,20),(v*s+g)*3);const l=(v,g,m)=>{const M=j(Math.sqrt(Math.max(0,v)/60),0,.9999)*(i-1),y=j((g-r+o)/(2*o),0,.9999)*(s-1),x=Math.floor(M),S=Math.floor(y),_=M-x,T=y-S;for(let R=0;R<3;R++){const w=(b,C)=>a[(b*s+C)*3+R];m[R]=(w(x,S)*(1-T)+w(x,S+1)*T)*(1-_)+(w(x+1,S)*(1-T)+w(x+1,S+1)*T)*_}return m},c=[0,0,0],h=(v,g,m,M,y,x)=>{const S=Ys+v,[_,T]=Mp(S,g),R=Math.min(_,400),w=[0,0,0],b=[0,0,0],C=[0,0,0],I=[1,1,1],F=g*r+m*M*n,B=x?1/(4*Math.PI):3/(16*Math.PI)*(1+F*F);for(let O=0;O<32;O++){const U=R*(O/32)**2,W=R*((O+1)/32)**2,V=(U+W)/2,nt=W-U,ot=m*M*V,ft=m*Math.sqrt(Math.max(0,1-M*M))*V,Ut=S+g*V,Zt=Math.hypot(ot,Ut,ft),le=Zt-Ys,ee=yp(le);l(le,(ot*n+Ut*r)/Zt,c);const K=y?y(le):null;for(let J=0;J<3;J++){const wt=vp[J]*ee[0],Lt=GM*t*ee[1],bt=wt+xp*t*ee[1]+_p[J]*ee[2],te=Math.exp(-bt*nt),ue=I[J]*(bt>1e-9?(1-te)/bt:nt);w[J]+=ue*(wt*c[J]*B+(K?(wt+Lt)*K[J]:0)),b[J]+=ue*Lt*c[J]*(x?1/(4*Math.PI):1),C[J]+=ue*(wt+Lt),I[J]*=te}}if(T&&x){l(0,r,c);for(let O=0;O<3;O++)w[O]+=I[O]*c[O]*Math.max(0,r)*.06/Math.PI}return{ray:w,mie:b,fms:C}},u=Array.from({length:12},(v,g)=>40*(g/11)**2),f=u.map(v=>{const g=[0,0,0],m=[0,0,0],M=48;for(let y=0;y<M;y++){const x=1-2*(y+.5)/M,S=y*2.399963,_=h(v+.01,x,Math.sqrt(1-x*x),Math.cos(S),null,!0);for(let T=0;T<3;T++)g[T]+=(_.ray[T]+_.mie[T])/M,m[T]+=_.fms[T]/M}return g.map((y,x)=>y/Math.max(.05,1-m[x]))}),d=v=>{const g=j(Math.sqrt(Math.max(0,v)/40),0,.9999)*11,m=Math.floor(g),M=g-m;return[0,1,2].map(y=>f[m][y]*(1-M)+f[m+1][y]*M)},p=new Float32Array(kn*Ln*2*4);for(let v=0;v<Ln;v++){const g=Math.max(4e-4,(v/(Ln-1))**2),m=Math.sqrt(Math.max(0,1-g*g));for(let M=0;M<kn;M++){const y=h(.01,g,m,1-2*M/(kn-1),d,!1);p.set([...y.ray,1],(v*kn+M)*4),p.set([...y.mie,1],((v+Ln)*kn+M)*4)}}return{data:p,sun:dd(.01,r,t,40)}}function XM(r){const t=e=>(1-e*e)/(4*Math.PI*(1+e*e-2*e*r)**1.5);return .82*t(.76)+.18*t(.93)}function wp(r,t,e){const n=Math.max(0,e[1]),i=Math.sqrt(n)*(Ln-1),s=Math.min(Ln-2,Math.floor(i)),a=i-s,o=Math.hypot(e[0],e[2])||1,l=Math.hypot(t[0],t[2])||1,c=Math.round((1-(e[0]*t[0]+e[2]*t[2])/(o*l))/2*(kn-1)),h=XM(e[0]*t[0]+e[1]*t[1]+e[2]*t[2]);return[0,1,2].map(u=>{const f=d=>r[(d*kn+c)*4+u];return f(s)*(1-a)+f(s+1)*a+(f(s+Ln)*(1-a)+f(s+1+Ln)*a)*h})}function qM(r,t){const e=[0,0,0],n=256;for(let i=0;i<n;i++){const s=Math.sqrt((i+.5)/n),a=Math.sqrt(1-s*s),o=i*2.399963;wp(r,t,[a*Math.cos(o),s,a*Math.sin(o)]).forEach((l,c)=>{e[c]+=l*Math.PI/n})}return e}class er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $M=new Co(-1,1,1,-1,0,1);class YM extends ye{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}}const jM=new YM;class Lo{constructor(t){this._mesh=new se(jM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$M)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const Sp=17,bp=5,Sr=Sp+bp,Ds=9.81;function Is(r,t=70){const e=Math.max(.5,r*ae),n=j(Ds*t*1e3/(e*e),1,22e3);return{hs:Math.max(.03,.0016*Math.sqrt(n)*e*e/Ds),tp:Math.max(1.2,.286*Math.cbrt(n)*e/Ds)}}const KM=r=>j(384e-8*(r*ae)**3.41,0,.5);function ZM(r){const e=[.01,.1,.5,1.25,2.5,4,6,9,14].findIndex(n=>r<n);return e<0?9:e}const JM=["calmo","quasi calmo","poco mosso","mosso","molto mosso","agitato","molto agitato","grosso","molto grosso","tempestoso"];function QM(r,t){const e=Ds/r,n=1+4*t/e;if(n<=.08)return{k:r*r/Ds*3.2,gain:.4};const i=e/2*(1+Math.sqrt(n));return{k:r*r/Ds*(e/i)**2,gain:j(e/Math.sqrt(i*Math.max(.05*e,i+2*t)),.5,2)}}function t1(r,t){const e=Array.from({length:r},(n,i)=>{const s=(i+.5)/r,a=Math.sqrt(-2*Math.log(Math.min(s,1-s))),o=a-(2.30753+.27061*a)/(1+.99229*a+.04481*a*a);return s<.5?-o:o});for(let n=r-1;n>0;n--){const i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function fd({hs:r,tp:t,from:e},n,{gamma:i,lo:s,hi:a,sharp:o},l,c){const h=[],u=t1(n,l),f=v=>s*Math.pow(a/s,v/n);for(let v=0;v<n;v++){const g=f(v),m=f(v+1),M=g+(m-g)*(.2+.6*l()),y=M<=1?.07:.09,x=Math.pow(M,-5)*Math.exp(-1.25*Math.pow(M,-4))*Math.pow(i,Math.exp(-((M-1)**2)/(2*y*y)))*(m-g),S=o*(M<1?M**5:M**-2.5),_=e+180+j(u[v]*Math.sqrt(2/(1+S))*57.3*.9,-80,80),[T,R]=Ot(_),w=2*Math.PI*M/t,b=c.speed*ae*Math.cos(qt(Wt(c.dir,_))),{k:C,gain:I}=QM(w,b);h.push({a:Math.sqrt(2*x),gain:I,k:C,omega:w,dx:T,dz:R,phase:l()*Math.PI*2})}const d=h.reduce((v,g)=>v+g.a*g.a/2,0),p=r/4/Math.sqrt(d);for(const v of h)v.a*=p*v.gain;return h}class e1{constructor({hs:t=1,tp:e=5,from:n=0,swell:i=null,current:s={speed:0,dir:0},seed:a=3}={}){this.seed=a,this.time=0,this.gain=1,this.pending=null,this.build({hs:t,tp:e,from:n,swell:i,current:s})}build({hs:t,tp:e,from:n,swell:i=null,current:s={speed:0,dir:0}}){const a=Ri(this.seed),o={hs:.001,tp:9,from:n};this.waves=[...fd(i??o,bp,{gamma:6,lo:.86,hi:1.28,sharp:60},a,s),...fd({hs:t,tp:e,from:n},Sp,{gamma:3.3,lo:.72,hi:3.4,sharp:10},a,s)],Object.assign(this,{hs:t,tp:e,from:n,swell:i});const l=this.waves.reduce((u,f)=>u+f.a*f.a/2,0);this.total=4*Math.sqrt(l);const c=this.waves.reduce((u,f)=>u+f.k*f.a,0);this.q=c>0?Math.min(1,.8/c):0;const h=u=>Float64Array.from(this.waves,u);this.waveX=h(u=>u.dx*u.k),this.waveZ=h(u=>u.dz*u.k),this.ampX=h(u=>u.dx*u.a*this.q),this.ampZ=h(u=>u.dz*u.a*this.q),this.ampY=h(u=>u.a),this.phase=new Float64Array(this.waves.length),this.#t()}#t(){const{waves:t,phase:e,time:n}=this;for(let i=0;i<t.length;i++)e[i]=t[i].phase-t[i].omega*n}foldDeviation(t){return Math.sqrt(this.waves.slice(0,t).reduce((e,n)=>e+(n.k*n.a*this.q)**2/2,0))}transitionTo(t){this.pending=t}advance(t){this.time+=t,this.pending?(this.gain-=t/5,this.gain<=.04&&(this.gain=.04,this.build(this.pending),this.pending=null)):this.gain<1&&(this.gain=Math.min(1,this.gain+t/6)),this.#t()}displacement(t,e,n={x:0,y:0,z:0}){let i=0,s=0,a=0;const{waves:o,waveX:l,waveZ:c,time:h,q:u}=this;for(let f=0;f<o.length;f++){const d=o[f],p=l[f]*t+c[f]*e-d.omega*h+d.phase,v=Math.cos(p)*d.a*u;i+=d.dx*v,a+=d.dz*v,s+=Math.sin(p)*d.a}return n.x=i*this.gain,n.y=s*this.gain,n.z=a*this.gain,n}heightAt(t,e){const{waveX:n,waveZ:i,phase:s,ampX:a,ampZ:o,ampY:l,gain:c}=this,h=s.length;let u=t,f=e,d=0;for(let p=0;p<2;p++){let v=0,g=0;for(let m=0;m<h;m++){const M=Math.cos(n[m]*u+i[m]*f+s[m]);v+=a[m]*M,g+=o[m]*M}u=t-v*c,f=e-g*c}for(let p=0;p<h;p++)d+=Math.sin(n[p]*u+i[p]*f+s[p])*l[p];return d*c}particle(t,e,n){return n.y=n.ux=n.uz=0,this.waves.forEach((i,s)=>{const a=this.waveX[s]*t+this.waveZ[s]*e-i.omega*this.time+i.phase,o=Math.sin(a)*i.a*this.gain;n.y+=o,n.ux+=i.dx*i.omega*o,n.uz+=i.dz*i.omega*o}),n}}const Ns=192,Ei=2600,pd=5,n1=600;function Tp(r,t=Ns,e=1){const n=new Float32Array(t*t),i=Ri(r);for(const[s,a]of[[8,.5],[16,.32],[32,.18]]){const o=Math.max(2,Math.round(s/e)),l=s,c=Array.from({length:o*l},()=>i()*2-1);for(let h=0;h<t;h++)for(let u=0;u<t;u++){const f=u/t*o,d=h/t*l,p=Math.floor(f),v=Math.floor(d),g=f-p,m=d-v,M=g*g*(3-2*g),y=m*m*(3-2*m),x=(S,_)=>c[_%l*o+S%o];n[h*t+u]+=a*Le(Le(x(p,v),x(p+1,v),M),Le(x(p,v+1),x(p+1,v+1),M),y)}}return Ep(n)}function Ep(r){let t=0,e=0;for(const n of r)t+=n/r.length;for(let n=0;n<r.length;n++)r[n]-=t,e=Math.max(e,Math.abs(r[n]));for(let n=0;n<r.length;n++)r[n]/=e;return r}function i1(r,t=Ns){const e=Tp(r,t,1),n=Math.exp(-(Ei/t)/480);for(let i=0;i<t;i++){let s=-1;for(let a=0;a<2;a++)for(let o=t-1;o>=0;o--){const l=i*t+o;s=Math.max(e[l],(s+1)*n-1),a&&(e[l]=s)}}return Ep(e)}function ws(r,t,e,n=Ns){const i=(t-Math.floor(t))*n,s=(e-Math.floor(e))*n,a=Math.floor(i),o=Math.floor(s),l=(c,h)=>r[h%n*n+c%n];return Le(Le(l(a,o),l(a+1,o),i-a),Le(l(a,o+1),l(a+1,o+1),i-a),s-o)}class s1{constructor({tws:t=14,twd:e=0,gust:n=t*1.25,shift:i=6,seed:s=7,south:a=!1}={}){this.seed=s,this.grid=i1(s),this.shiftGrid=Tp(s+101),this.origin={x:0,z:0},this.travel=0,this.time=0,this.veer=a?-pd:pd;const o=Ri(s+5);this.phase=[o()*6.28,o()*6.28],this.period=[240+o()*160,620+o()*380],this.set({tws:t,twd:e,gust:n,shift:i})}set({tws:t,twd:e,gust:n,shift:i},s=null){const a=s&&this.axis?this.toMap(s.x,s.z):null;if(t!==void 0&&(this.tws=j(t,0,60)),e!==void 0&&(this.twd=Xt(e)),this.gust=Math.max(this.tws,n??this.gust??this.tws*1.25),i!==void 0&&(this.shift=i),this.axis=Ot(this.twd+180),a){const[o,l]=this.axis,c=a[0]+this.travel,h=a[1];this.origin={x:s.x-(o*c-l*h),z:s.z-(l*c+o*h)}}}advance(t){this.time+=t,this.travel+=this.tws*ae*.8*t}toMap(t,e){const[n,i]=this.axis,s=t-this.origin.x,a=e-this.origin.z;return[s*n+a*i-this.travel,-s*i+a*n]}gustAt(t,e){const[n,i]=this.toMap(t,e);return ws(this.grid,n/Ei,i/Ei)}at(t,e){const[n,i]=this.toMap(t,e),s=Ei,a=ws(this.grid,n/s,i/s),o=ws(this.shiftGrid,n*7.3/s,i*7.3/s),l=ws(this.shiftGrid,n/(s*1.9)+.31,i/(s*1.9)+.17),c=this.gust-this.tws,h=Math.max(0,this.tws+(a>0?a*c:a*c*.65)+o*c*.16),u=(ws(this.grid,n/s,(i+25)/s)-ws(this.grid,n/s,(i-25)/s))/50,f=this.tws>1?j(c/this.tws,0,.6)/.25:0,d=j(-u*n1,-7,7),p=.62*Math.sin(this.time/this.period[0]*Math.PI*2+this.phase[0])+.38*Math.sin(this.time/this.period[1]*Math.PI*2+this.phase[1]),v=this.shift*(.65*p+.55*l)+(this.veer*a+d+o*1.6)*Math.min(1.4,f)*Math.min(1,this.shift/4);return{tws:h,twd:Xt(this.twd+v),gust:a}}}function r1(r,t,e){const[n,i]=Ot(e.heading+e.awa+180),s=r-e.x,a=t-e.z,o=s*n+a*i;if(o<4||o>190)return 1;const l=-s*i+a*n,c=5+o*.11;return 1-.42*(.55+.45*Math.min(1,Math.abs(e.awa)/90))*Math.exp(-o/75)*Math.exp(-((l/c)**2))}const Ap=`
#define WAVES ${Sr}
uniform vec4 uWaves[WAVES];  // kx, kz, ampiezza, fase
uniform vec2 uChop[WAVES];   // spostamento orizzontale
vec3 waveDisplace(vec2 p, float cell) {
  vec3 d = vec3(0.0);
  for (int i = 0; i < WAVES; i++) {
    vec4 w = uWaves[i];
    float fade = 1.0 - smoothstep(0.6, 1.6, length(w.xy) * cell);
    float th = dot(w.xy, p) + w.w;
    float c = cos(th) * fade;
    d += vec3(uChop[i].x * c, sin(th) * w.z * fade, uChop[i].y * c);
  }
  return d;
}`,Rp=`
float hg(float c, float g) { return (1.0 - g * g) / (12.5663706 * pow(max(1e-4, 1.0 + g * g - 2.0 * g * c), 1.5)); }
float miePhase(float c) { return 0.82 * hg(c, 0.76) + 0.18 * hg(c, 0.93); }`,Cp=`
vec2 cloudUv(vec3 d) { return vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, sqrt(max(d.y, 0.0))); }`,Th=`
${Rp}
${Cp}
uniform vec3 uSunDir, uSunColor;
uniform sampler2D uSkyLut, uCloudsA, uCloudsB;
uniform vec4 uShift;
uniform float uBlend;
const vec2 LUT = vec2(${kn.toFixed(1)}, ${Ln.toFixed(1)});
vec3 skyClear(vec3 d) {
  float y = max(d.y, 0.0), c = dot(d, uSunDir);
  float u = 0.5 - 0.5 * dot(d.xz, uSunDir.xz) / max(1e-4, length(d.xz) * length(uSunDir.xz));
  vec2 uv = vec2((u * (LUT.x - 1.0) + 0.5) / LUT.x, (sqrt(y) * (LUT.y - 1.0) + 0.5) / (LUT.y * 2.0));
  return texture2D(uSkyLut, uv).rgb + texture2D(uSkyLut, uv + vec2(0.0, 0.5)).rgb * miePhase(c);
}
/** Le nuvole si spostano riproiettando la mappa sullo strato a 1,5 km. */
vec4 cloudMap(sampler2D map, vec3 d, vec2 shift, float lod) {
  const float R = 6371.0;
  float y = max(d.y, 0.0), t = sqrt(R * R * y * y + 2.0 * R * 1.5) - R * y;
  vec3 q = vec3(d.x * t + shift.x, d.y * t, d.z * t + shift.y);
  q.y += (dot(d.xz, d.xz) * t * t - dot(q.xz, q.xz)) / (2.0 * R);
  return textureLod(map, cloudUv(normalize(q)), lod);
}
vec4 cloudsAt(vec3 d, vec2 offset, float lod) {
  vec4 a = cloudMap(uCloudsA, d, uShift.xy + offset, lod);
  if (uBlend > 0.0) a = mix(a, cloudMap(uCloudsB, d, uShift.zw + offset, lod), smoothstep(0.0, 1.0, uBlend));
  return a;
}
vec3 skyColor(vec3 d, float lod) {
  vec4 c = cloudsAt(d, vec2(0.0), lod);
  return skyClear(d) * (1.0 - c.a) + c.rgb;
}`,br={uWaves:{value:Array.from({length:Sr},()=>new ie)},uChop:{value:Array.from({length:Sr},()=>new it)},uShape:{value:Array.from({length:Sr},()=>new it)},uLag:{value:Array.from({length:Sr},()=>new ie)}};function a1(r,t){const e=Math.PI*2;r.waves.forEach((n,i)=>{const s=n.k*(n.dx*t.x+n.dz*t.z)-n.omega*r.time+n.phase;br.uWaves.value[i].set(n.dx*n.k,n.dz*n.k,n.a*r.gain,(s%e+e)%e),br.uLag.value[i].set(Math.cos(n.omega*1.4),Math.sin(n.omega*1.4),Math.cos(n.omega*3.6),Math.sin(n.omega*3.6)),br.uShape.value[i].set(n.k,n.k*n.a*r.q*r.gain),br.uChop.value[i].set(n.dx*n.a*r.q*r.gain,n.dz*n.a*r.q*r.gain)})}function Pp(r,t){const e=new na(r,t,t,Je);return e.wrapS=e.wrapT=ci,e.magFilter=De,e.minFilter=wn,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}function o1(r=512){const t=Ri(99),e=r*r,n=Math.PI*2,i=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let _=0;_<110;_++){const T=5*14**(_/109),R=(t()+t()+t()-1.5)*1.55,w=t()<.12?t()*n:R,b=Math.round(T*Math.cos(w)),C=Math.round(T*Math.sin(w)),I=t()*n,F=Math.hypot(b,C)||1,B=b/F,O=C/F;for(let U=0;U<r;U++){const W=n*b*U/r+I,V=n*C*U/r;a[U]=Math.cos(W),o[U]=Math.sin(W),l[U]=Math.cos(V),c[U]=Math.sin(V)}for(let U=0,W=0;U<r;U++){const V=l[U],nt=c[U];for(let ot=0;ot<r;ot++,W++){const ft=a[ot]*V-o[ot]*nt;i[W]+=ft*B,s[W]+=ft*O}}}const h=Math.sqrt(i.reduce((_,T,R)=>_+T*T+s[R]*s[R],0)/e),u=_=>Float32Array.from({length:_*_*2},t),f=_=>{const T=u(_);return(R,w)=>{const b=R/r*_,C=w/r*_,I=Math.floor(b),F=Math.floor(C),B=b-I,O=C-F,U=B*B*B*(B*(B*6-15)+10),W=O*O*O*(O*(O*6-15)+10),V=(nt,ot)=>T[(ot+_)%_*_+(nt+_)%_];return(V(I,F)*(1-U)+V(I+1,F)*U)*(1-W)+(V(I,F+1)*(1-U)+V(I+1,F+1)*U)*W}},d=_=>{const T=u(_);return(R,w)=>{const b=R/r*_,C=w/r*_,I=Math.floor(b),F=Math.floor(C);let B=9,O=9;for(let U=-1;U<=1;U++)for(let W=-1;W<=1;W++){const V=((F+U+_)%_*_+(I+W+_)%_)*2,nt=I+W+T[V]-b,ot=F+U+T[V+1]-C,ft=nt*nt+ot*ot;ft<B?(O=B,B=ft):ft<O&&(O=ft)}return Math.sqrt(O)-Math.sqrt(B)}},p=[[8,.42],[16,.28],[32,.18],[64,.12]].map(([_,T])=>[f(_),T]),v=[f(12),f(12),f(40),f(40)],g=[[d(13),.5],[d(29),.32],[d(61),.18]],m=[f(7),f(18)],M=new Float32Array(e),y=new Float32Array(e);for(let _=0,T=0;_<r;_++)for(let R=0;R<r;R++,T++){const w=R+(v[0](R,_)-.5)*34+(v[2](R,_)-.5)*9,b=_+(v[1](R,_)-.5)*34+(v[3](R,_)-.5)*9;M[T]=(m[0](R,_)*.6+m[1](R,_)*.4-.5)*.9-g.reduce((C,[I,F])=>C+I(w,b)*F,0),y[T]=p.reduce((C,[I,F])=>C+I(R,_)*F,0)}const x=Uint32Array.from({length:e},(_,T)=>T).sort((_,T)=>M[_]-M[T]),S=new Uint8Array(e*4);x.forEach((_,T)=>{S[_*4+3]=255*T/e});for(let _=0;_<e;_++)S[_*4]=Math.max(0,Math.min(255,127.5+i[_]/h*(255/8))),S[_*4+1]=Math.max(0,Math.min(255,127.5+s[_]/h*(255/8))),S[_*4+2]=y[_]*255;return Pp(S,r)}function l1(r){const t=new Uint8Array(Ns*Ns*4);return r.forEach((e,n)=>{t[n*4]=t[n*4+1]=t[n*4+2]=127.5+e*127.5,t[n*4+3]=255}),Pp(t,Ns)}const c1={bassa:[1536,384],media:[2560,640],alta:[4096,896],ultra:[6144,1280]},pr=144,h1=.45;function u1(r=48){const t=Ri(7),e=l=>{const c=Float32Array.from({length:l**3*3},t),h=l/r;return(u,f,d)=>{const p=u*h,v=f*h,g=d*h,m=Math.floor(p),M=Math.floor(v),y=Math.floor(g);let x=9;for(let S=-1;S<=1;S++)for(let _=-1;_<=1;_++)for(let T=-1;T<=1;T++){const R=(((y+S+l)%l*l+(M+_+l)%l)*l+(m+T+l)%l)*3,w=m+T+c[R]-p,b=M+_+c[R+1]-v,C=y+S+c[R+2]-g,I=w*w+b*b+C*C;I<x&&(x=I)}return 1-Math.min(1,Math.sqrt(x))}},n=l=>{const c=Float32Array.from({length:l**3},t),h=l/r,u=d=>d*d*(3-2*d),f=(d,p,v)=>c[(v%l*l+p%l)*l+d%l];return(d,p,v)=>{const g=d*h,m=p*h,M=v*h,y=Math.floor(g),x=Math.floor(m),S=Math.floor(M),_=u(g-y),T=u(m-x),R=u(M-S),w=(C,I)=>f(y,C,I)*(1-_)+f(y+1,C,I)*_,b=C=>w(x,C)*(1-T)+w(x+1,C)*T;return b(S)*(1-R)+b(S+1)*R}},i=[3,6,12].map(e),s=[3,6,12].map(n),a=new Uint8Array(r**3*4);for(let l=0,c=0;l<r;l++)for(let h=0;h<r;h++)for(let u=0;u<r;u++,c+=4){const[f,d,p]=i.map(m=>m(u,h,l)),v=s[0](u,h,l)*.55+s[1](u,h,l)*.3+s[2](u,h,l)*.15,g=f*.625+d*.25+p*.125;a[c]=255*j(g*.62+v*.55-.08,0,1),a[c+1]=255*j(d*.6+p*.4,0,1)}const o=new Of(a,r,r,r);return o.format=Je,o.wrapS=o.wrapT=o.wrapR=ci,o.minFilter=wn,o.magFilter=De,o.generateMipmaps=!0,o.needsUpdate=!0,o}const d1=`
precision highp float; precision highp sampler3D;
${Rp}
${Cp}
uniform sampler3D uNoise;
uniform sampler2D uDetail;
uniform vec3 uSunDir, uSun, uTopLight, uBaseLight, uHaze;
uniform vec2 uDrift; // km percorsi dal vento
uniform float uCover, uSteps;
varying vec2 vUv;
const float LOW = 1.0, HIGH = 2.5;

float shape(vec3 p, float lod, bool fine) {
  float h = (p.y - LOW) / (HIGH - LOW);
  if (h < 0.0 || h > 1.0) return 0.0;
  vec3 q = vec3(p.x + uDrift.x, p.y, p.z + uDrift.y);
  float region = textureLod(uDetail, q.xz / 47.0, 0.0).b * 0.7 + textureLod(uDetail, q.zx / 17.0 + 0.4, 0.0).b * 0.3 - 0.5; // zone più o meno coperte
  float sheet = smoothstep(0.55, 0.95, uCover);                        // i cumuli diventano uno strato
  float cover = clamp(mix(0.27, 0.66, pow(uCover, 0.75)) + region * 0.75 * (1.0 - sheet * 0.8) + sheet * 0.22, 0.0, 1.0);
  float tall = mix(clamp(cover * 1.75 - 0.10, 0.18, 1.0), 0.8, sheet);
  float profile = smoothstep(0.0, 0.07, h) * (1.0 - smoothstep(tall * 0.25, tall, h));
  float base = textureLod(uNoise, q * vec3(0.19, 0.24, 0.19), lod).r;
  base = base * 0.8 + textureLod(uNoise, q * vec3(0.43, 0.5, 0.43) + 0.37, lod).r * 0.2;
  float d = (base * (0.35 + 0.65 * profile) - (1.0 - cover)) / max(0.08, cover) * step(0.001, profile);
  if (d <= 0.0) return 0.0;
  if (fine) {
    vec3 w = q + (textureLod(uNoise, q * 0.9, lod).rgr - 0.5) * 0.12;
    float e = textureLod(uNoise, w * 0.78, lod).g * 0.55 + textureLod(uNoise, w * 2.1, lod * 0.7).g * 0.30 + textureLod(uNoise, w * 5.3, lod * 0.5).g * 0.15;
    e = mix(e, 1.0 - e, clamp(h * 5.0, 0.0, 1.0));
    d = (d - e * 0.46) / (1.0 - e * 0.46);
  }
  return clamp(d * mix(3.4, 2.2, sheet), 0.0, 1.0) * profile * (0.45 + 0.55 * h);
}
float shell(float y, float alt) { const float R = 6371.0; return sqrt(R * R * y * y + 2.0 * R * alt) - R * y; }

void main() {
  float y = vUv.y * vUv.y;
  float az = (vUv.x - 0.5) * 6.2831853, s = sqrt(max(0.0, 1.0 - y * y));
  vec3 d = vec3(sin(az) * s, y, -cos(az) * s);
  float t0 = shell(y, LOW), t1 = min(shell(y, HIGH), t0 + 14.0);
  float steps = floor(uSteps * mix(1.5, 1.0, clamp(y * 2.0, 0.0, 1.0)));
  float dt = (t1 - t0) / steps;
  float t = t0 + dt * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float c = dot(d, uSunDir), lod = clamp(log2(max(t0, 1.0)) * 0.55 - 0.6, 0.0, 3.0);
  // Tre ordini di diffusione: ogni rimbalzo attenua meno e dimentica la direzione (Wrenninge 2013).
  vec3 ph = vec3(hg(c, 0.80) * 0.45 + hg(c, -0.25) * 0.55, hg(c, 0.40) * 0.6 + hg(c, -0.1) * 0.4, hg(c, 0.12));
  vec3 L = vec3(0.0); float T = 1.0, depth = 0.0, seen = 0.0;
  float sigma = 34.0;
  for (int i = 0; i < 110; i++) {
    if (float(i) >= steps || T < 0.015) break;
    vec3 p = d * t; p.y = t * y + t * t * s * s / 12742.0;
    float rho = shape(p, lod, true);
    if (rho > 0.002) {
      float tau = 0.0, reach = 0.05;
      vec3 q = p;
      for (int k = 0; k < 5; k++) { q += uSunDir * reach; tau += shape(q, lod + float(k) * 0.4, k < 2) * reach; reach *= 1.75; }
      tau *= sigma;
      vec3 sun = uSun * (ph.x * exp(-tau) + ph.y * 0.75 * exp(-tau * 0.36) + ph.z * 0.85 * exp(-tau * 0.10)) * 1.55 * (1.0 - 0.55 * exp(-tau * 2.0 - rho * 3.0));
      float h = clamp((p.y - LOW) / (HIGH - LOW), 0.0, 1.0);
      vec3 sky = mix(uBaseLight, uTopLight, 0.15 + 0.85 * h) * (0.35 + 0.65 * h) * (0.5 + 0.5 * exp(-rho * 2.5));
      float a = exp(-rho * sigma * dt);
      L += T * (1.0 - a) * (sun + sky);
      depth += T * (1.0 - a) * t; seen += T * (1.0 - a);
      T *= a;
    }
    t += dt;
  }
  // L'aria davanti alle nuvole lontane le scioglie nella foschia.
  float far = seen > 0.0 ? depth / seen : t0;
  float air = 1.0 - exp(-far / mix(46.0, 16.0, uCover));
  L = mix(L, uHaze * seen, air);
  // Cirri sottili molto più in alto.
  float tc = shell(y, 8.5);
  vec2 w = (d.xz * tc + uDrift * 0.5);
  w = vec2(w.x * 0.83 + w.y * 0.55, -w.x * 0.55 + w.y * 0.83);
  float streak = texture2D(uDetail, w * vec2(0.010, 0.034) + 0.2).b * 0.6 + texture2D(uDetail, w * vec2(0.035, 0.12)).b * 0.4;
  float patchy = texture2D(uDetail, w * 0.006 + 0.6).b;
  float ci = smoothstep(0.50, 0.86, streak) * smoothstep(0.42, 0.66, patchy) * 0.30 * smoothstep(0.0, 0.12, y);
  L += T * ci * (uSun * (hg(c, 0.7) * 1.2 + 0.11) + uTopLight * 0.5);
  T *= 1.0 - ci;
  float edge = smoothstep(0.0, 0.0016, y);
  gl_FragColor = vec4(L, 1.0 - T);
}`;class f1{constructor(t,e){this.renderer=t,this.noise=u1(),this.material=new Se({vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:d1,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:this.noise},uDetail:{value:e},uSunDir:{value:new D},uSun:{value:new Mt},uTopLight:{value:new Mt},uBaseLight:{value:new Mt},uHaze:{value:new Mt},uDrift:{value:new it},uCover:{value:0},uSteps:{value:44}}}),this.quad=new Lo(this.material),this.drift=new it,this.maps=[null,null],this.made=[new it,new it],this.uniforms={uCloudsA:{value:null},uCloudsB:{value:null},uShift:{value:new ie},uBlend:{value:0}},this.quality="media",this.tile=-1,this.blend=0}setQuality(t){t===this.quality&&this.maps[0]||(this.quality=t,this.maps.forEach(e=>e?.dispose()),this.maps=[null,null],this.look&&this.bake(this.look))}#t(){const[t,e]=c1[this.quality];return new $e(t,e,{type:an,depthBuffer:!1,generateMipmaps:!0,minFilter:wn,magFilter:De,wrapS:ci})}#e(t,e,n){const i=this.renderer,s=i.getRenderTarget(),a=i.autoClear,o=16,l=pr/o,c=t.width/o,h=Math.ceil(t.height/l);i.autoClear=!1,t.scissorTest=!0,t.texture.generateMipmaps=n>=pr;for(let u=e;u<n;u++)t.scissor.set(u%o*c,Math.floor(u/o)*h,c,h),i.setRenderTarget(t),this.quad.render(i);t.scissorTest=!1,i.setRenderTarget(s),i.autoClear=a}bake(t){this.look=t;const e=this.material.uniforms;e.uSunDir.value.copy(t.sunDir),e.uSun.value.copy(t.sun),e.uTopLight.value.copy(t.top),e.uBaseLight.value.copy(t.base),e.uHaze.value.copy(t.haze),e.uCover.value=t.cover,e.uSteps.value={bassa:26,media:36,alta:48,ultra:60}[this.quality],this.maps[0]??=this.#t(),this.maps[1]??=this.#t(),e.uDrift.value.copy(this.drift),this.#e(this.maps[0],0,pr),this.made[0].copy(this.drift),this.tile=-1,this.blend=0,this.#n()}#n(){const t=this.uniforms,e=this.blend>0;t.uCloudsA.value=this.maps[0].texture,t.uCloudsB.value=this.maps[e?1:0].texture;const n=this.made[e?1:0];t.uShift.value.set(this.drift.x-this.made[0].x,this.drift.y-this.made[0].y,this.drift.x-n.x,this.drift.y-n.y),t.uBlend.value=this.blend}update(t,e){if(!this.maps[0])return;const n=1.35;if(this.drift.x-=e.x*n*t*.001,this.drift.y-=e.y*n*t*.001,this.blend>0)this.blend=Math.min(1,this.blend+t/14),this.blend===1&&(this.maps.reverse(),this.made.reverse(),this.blend=0);else if(this.tile>=0){const i=Math.min(pr,this.tile+1);this.#e(this.maps[1],this.tile,i),this.tile=i,i===pr&&(this.tile=-1,this.blend=1e-4)}else this.drift.distanceTo(this.made[0])>h1&&t>0&&(this.made[1].copy(this.drift),this.material.uniforms.uDrift.value.copy(this.drift),this.tile=0);this.#n()}}const Do=1,p1=new Ht().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);class m1{constructor(t){this.renderer=t,this.size=0,this.camera=new We,this.camera.layers.set(Do),this.plane=new _i,this.clip=new ie,this.q=new ie,this.look=new D,this.color=new Mt}setSize(t,e=!1){t===this.size&&e===this.screen||(this.size=t,this.screen=e,this.target?.dispose(),this.target=t?new $e(t,t,e?{type:In,samples:2,colorSpace:Re}:{type:an,samples:2}):null,this.target&&e&&(this.target.isXRRenderTarget=!0,this.target.texture.internalFormat="RGBA8"))}update(t,e,n,i){const{camera:s,renderer:a,look:o,clip:l,q:c}=this;e.updateMatrixWorld(),e.getWorldDirection(o),s.position.set(e.position.x,2*n-e.position.y,e.position.z),s.up.set(0,1,0).applyQuaternion(e.quaternion),s.up.y*=-1,s.lookAt(s.position.x+o.x,s.position.y-o.y,s.position.z+o.z),s.projectionMatrix.copy(e.projectionMatrix),s.far=e.far,s.updateMatrixWorld(),i.uMirrorMatrix.value.copy(p1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this.plane.setComponents(0,1,0,-(n-.12)).applyMatrix4(s.matrixWorldInverse),l.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant);const h=s.projectionMatrix.elements;c.set((Math.sign(l.x)+h[8])/h[0],(Math.sign(l.y)+h[9])/h[5],-1,(1+h[10])/h[14]),l.multiplyScalar(2/l.dot(c)),h[2]=l.x,h[6]=l.y,h[10]=l.z+1,h[14]=l.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();const u=a.getRenderTarget(),f=a.shadowMap.autoUpdate,d=a.getClearAlpha();a.getClearColor(this.color),i.uHasMirror.value=0,a.shadowMap.autoUpdate=!1,a.setClearColor(0,0),a.setRenderTarget(this.target),a.clear(),a.render(t,s),a.setRenderTarget(u),a.setClearColor(this.color,d),a.shadowMap.autoUpdate=f,i.uMirror.value=this.target.texture,i.uHasMirror.value=1}}const go={alba:{name:"Alba",elevation:8,azimuth:75,gain:9.5,haze:2.2,night:0},giorno:{name:"Giorno",elevation:42,azimuth:150,gain:5.2,haze:1.3,night:0},tramonto:{name:"Tramonto",elevation:4.5,azimuth:285,gain:11.5,haze:2.6,night:0},notte:{name:"Notte",elevation:34,azimuth:200,gain:1.15,haze:1,night:1}},g1="varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",v1=`
${Th}
uniform float uNight, uDisc;
uniform vec3 uSeaLight;
varying vec3 vDir;
float hash(vec3 q) { return fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 d = normalize(vDir);
  vec3 col = skyClear(d);
  vec4 cloud = cloudsAt(d, vec2(0.0), 0.45);
  float s = dot(d, uSunDir);
  if (uNight > 0.5) {
    if (d.y > 0.0) {
      vec3 p = d * 190.0, q = floor(p);
      float r = hash(q);
      vec3 at = q + 0.25 + 0.5 * vec3(hash(q + 1.3), hash(q + 2.7), hash(q + 4.1));
      float star = step(0.975, r) * smoothstep(0.16, 0.0, length(p - at)) * (0.16 + 1.8 * pow(fract(r * 917.0), 5.0));
      col += star * mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.86, 0.7), fract(r * 331.0)) * smoothstep(0.0, 0.25, d.y);
    }
    col += uDisc * smoothstep(0.999955, 0.99997, s) * vec3(1.35, 1.32, 1.2);
  } else {
    // Disco di 0,53 gradi con il bordo più scuro, come il sole vero.
    float edge = sqrt(max(0.0, 2.0 * (1.0 - s))) / 0.00467;
    col += uDisc * uSunColor * 26.0 * (1.0 - smoothstep(0.94, 1.06, edge)) * (0.45 + 0.55 * sqrt(max(0.0, 1.0 - edge * edge)));
  }
  col = col * (1.0 - cloud.a) + cloud.rgb;
  // Sotto l'orizzonte conta solo per i riflessi sulla barca: colore medio del mare.
  if (d.y < 0.0) col = mix(mix(uSeaLight, vec3(dot(uSeaLight, vec3(0.3, 0.5, 0.2))), 0.5) * 2.1 + 0.10 * skyClear(vec3(d.x, -d.y, d.z)), skyClear(vec3(d.x, 0.02, d.z)), exp(d.y * 26.0));
  // Un filo di rumore toglie le bande di colore nei gradienti.
  col *= 1.0 + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,x1=`${Th}
void main() { float a = 0.0; for (int i = 0; i < 4; i++) a += cloudsAt(normalize(uSunDir + vec3(float(i % 2) - 0.5, 0.0, float(i / 2) - 0.5) * 0.02), vec2(0.0), 2.0).a; gl_FragColor = vec4(1.0 - a * 0.25); }`;class _1{constructor(t,e,n){this.scene=t,this.renderer=e,this.clouds=new f1(e,n),this.lut=new na(new Uint16Array(kn*Ln*2*4),kn,Ln*2,Je,an),this.lut.minFilter=this.lut.magFilter=De,this.shared={uSunDir:{value:new D(0,1,0)},uSunColor:{value:new Mt},uSkyLut:{value:this.lut},...this.clouds.uniforms},this.uniforms={...this.shared,uNight:{value:0},uDisc:{value:1},uSeaLight:{value:new Mt}},this.dome=new se(new Ro(10,48,24),new Se({side:qe,depthWrite:!1,uniforms:this.uniforms,vertexShader:g1,fragmentShader:v1})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.add(this.dome),this.sun=new up(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:10,far:260}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.025,this.sun.layers.enable(Do),t.add(this.sun,this.sun.target),this.probe=new $e(1,1,{depthBuffer:!1}),this.probeScene=new uo,this.probeScene.add(new se(new Ci(2,2),new Se({uniforms:this.shared,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:x1,depthTest:!1}))),this.probeCamera=new Eo,this.probeScene.children[0].frustumCulled=!1,this.probeTimer=0,this.through=1,this.throughGoal=1,this.pmrem=new Vc(e),this.envScene=new uo,this.envTarget=null,this.tables=new Map,this.light={sun:new Mt,sky:new Mt,night:0,shade:1},this.#t()}#t(){const e=new Float32Array(8400);for(let i=0;i<1400;i++){const s=(Math.random()-.5)*60,a=Math.random()*40,o=(Math.random()-.5)*60;e.set([s,a,o,s,a-.8,o],i*6)}const n=new ye().setAttribute("position",new ve(e,3));this.rain=new mh(n,new ia({color:16777215,transparent:!0,opacity:.2,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain)}setQuality(t){this.clouds.setQuality(t),this.sun.shadow.mapSize.setScalar({media:1024,ultra:4096}[t]??2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null}set(t,e){const n=go[t]??go.giorno;this.preset=n,this.cover=j(e,0,1);const i=this.uniforms,s=n.elevation*Math.PI/180,a=n.azimuth*Math.PI/180,o=i.uSunDir.value.set(Math.sin(a)*Math.cos(s),Math.sin(s),-Math.cos(a)*Math.cos(s)),l=o.toArray();this.tables.has(n)||this.tables.set(n,WM(Math.sin(s),n.haze));const c=this.tables.get(n),h=n.night?[.62,.86,1.25]:[1.02,.965,1.07],u=$i(.4,.95,this.cover),f=w=>new Mt(...w.map((b,C)=>b*n.gain*h[C])),d=c.sun.map(w=>w*Math.sin(s)),p=f(c.sun),v=f(qM(c.data,l)),g=f(d.map((w,b)=>w*.3+[.02,.022,.026][b])),m=g.r*.3+g.g*.55+g.b*.15;g.lerp(new Mt(m*.95,m*1.01,m*1.03),.92);const M=this.lut.image.data,y=g.clone().multiplyScalar(1/Math.PI);for(let w=0;w<M.length;w+=4){for(let b=0;b<3;b++){const C=c.data[w+b]*n.gain*h[b],I=w>=M.length/2;M[w+b]=E0.toHalfFloat(Math.min(6e4,I?C*(1-u*.97):C*(1-u)+y.toArray()[b]*u*1.1))}M[w+3]=15360}this.lut.needsUpdate=!0;const x=1-.97*u;this.full=p.clone().multiplyScalar(x),this.light.sky.copy(v).lerp(g,u),this.light.night=n.night,i.uSunColor.value.copy(this.full),i.uNight.value=n.night,i.uDisc.value=1-u,i.uSeaLight.value.setRGB(.01,.03,.046).multiply(this.light.sky.clone().add(f(d).multiplyScalar(x))),this.rain.visible=this.cover>.85,this.rain.material.color.copy(this.light.sky).multiplyScalar(.5);const S=w=>f(wp(c.data,l,w)),_=[l[2],.05,-l[0]],T=S(_).lerp(y,u),R=p.r*.3+p.g*.55+p.b*.15;this.clouds.bake({sunDir:o,sun:p.clone().lerp(new Mt(R*.94,R,R*1.05),u),cover:this.cover,haze:T,top:v.clone().multiplyScalar(.36),base:T.clone().multiplyScalar(.55).add(i.uSeaLight.value)}),this.through=this.throughGoal=1,this.probeTimer=0,this.serial=(this.serial??0)+1,this.#e(),this.#n()}#e(){const t=this.uniforms.uDisc.value;this.uniforms.uDisc.value=0,this.envScene.add(this.dome),this.dome.position.set(0,0,0);const e=this.pmrem.fromScene(this.envScene,0,.1,50);this.scene.add(this.dome),this.uniforms.uDisc.value=t,this.envTarget?.dispose(),this.envTarget=e,this.scene.environment=e.texture,this.scene.environmentIntensity=1}#n(){const t=this.light.sun.copy(this.full).multiplyScalar(.12+.88*this.through),e=Math.max(t.r,t.g,t.b,1e-4);this.sun.color.setRGB(t.r/e,t.g/e,t.b/e),this.sun.intensity=e,this.light.shade=this.through}async#i(){const t=this.renderer,e=t.getRenderTarget(),n=this.serial,i=new Uint8Array(4);t.setRenderTarget(this.probe),t.render(this.probeScene,this.probeCamera),t.setRenderTarget(e);try{await t.readRenderTargetPixelsAsync(this.probe,0,0,1,1,i),n===this.serial&&(this.throughGoal=i[0]/255)}catch{this.throughGoal=1}}update(t,e,n,i){const s=this.uniforms;if(this.clouds.update(t,i),(this.probeTimer-=t)<=0&&(this.probeTimer=.7,this.#i()),this.through+=(this.throughGoal-this.through)*Math.min(1,t*.8),this.#n(),this.dome.position.copy(e.position),this.sun.position.copy(n).addScaledVector(s.uSunDir.value,70),this.sun.target.position.copy(n),this.rain.visible){this.rain.position.set(e.position.x,e.position.y-16,e.position.z);const a=this.rain.geometry.attributes.position,o=a.array;for(let l=0;l<o.length;l+=6)o[l+1]-=9*t,o[l]+=i.x*t*.8,o[l+2]+=i.y*t*.8,o[l+1]<0&&(o[l+1]+=40),Math.abs(o[l])>30&&(o[l]-=Math.sign(o[l])*60),Math.abs(o[l+2])>30&&(o[l+2]-=Math.sign(o[l+2])*60),o[l+3]=o[l]-i.x*.035,o[l+4]=o[l+1]+.4,o[l+5]=o[l+2]-i.y*.035;a.needsUpdate=!0}}}const no={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class y1 extends er{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qr.clone(t.uniforms),this.material=new Se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Lo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class md extends er{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class M1 extends er{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class w1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y1(no),this.copyPass.material.blending=ri,this.clock=new Yg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}md!==void 0&&(a instanceof md?n=!0:a instanceof M1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ha={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class S1 extends er{constructor(){super(),this.uniforms=qr.clone(Ha.uniforms),this.material=new Tg({name:Ha.name,uniforms:this.uniforms,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader}),this._fsQuad=new Lo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_f?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class b1 extends er{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const T1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class js extends er{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(s,a,{type:an}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new $e(s,a,{type:an});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new $e(s,a,{type:an});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=T1;this.highPassUniforms=qr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new it(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qr.clone(no.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:no.vertexShader,fragmentShader:no.fragmentShader,blending:oo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new ii,this._fsQuad=new Lo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=js.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=js.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Se({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}js.BlurDirectionX=new it(1,0);js.BlurDirectionY=new it(0,1);const mr=1600;function E1(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d"),e=Ri(31);for(let i=0;i<4;i++){const s=i%2*128+64,a=Math.floor(i/2)*128+64,o=i>1;for(let l=0;l<(o?130:210);l++){const c=e()*Math.PI*2,h=(o?e():e()**.8)*(o?34:54)*(.55+.45*Math.sin(c*3+i*2)),u=o?6+e()*15:.5+e()**3*3.4,f=s+Math.cos(c)*h,d=a+Math.sin(c)*h,p=t.createRadialGradient(f,d,0,f,d,u);p.addColorStop(0,`rgba(255,255,255,${o?.1:.85})`),p.addColorStop(o?.4:.6,`rgba(255,255,255,${o?.05:.45})`),p.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=p,t.fillRect(f-u,d-u,u*2,u*2)}}const n=new ts(r);return n.flipY=!1,n}class A1{constructor(t){this.drops=Array.from({length:mr},()=>({life:0,max:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:0,kind:0,turn:0})),this.next=0,this.carry=0;const e=new ye;this.position=new ve(new Float32Array(mr*3),3).setUsage(hi),this.info=new ve(new Float32Array(mr*4),4).setUsage(hi),e.setAttribute("position",this.position),e.setAttribute("info",this.info),this.uniforms={uScale:{value:400},uLight:{value:new Mt},uSunLight:{value:new Mt},uSunDir:{value:new D(0,1,0)},uMap:{value:E1()}},this.points=new Kf(e,new Se({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 info; varying vec3 vI; varying float vGlow; uniform float uScale; uniform vec3 uSunDir;
        void main() {
          vec4 mv = viewMatrix * vec4(position, 1.0); vI = vec3(info.x, info.z, info.w);
          // Le gocce brillano in controluce.
          vGlow = 0.35 + 2.2 * pow(max(0.0, dot(normalize(position - cameraPosition), uSunDir)), 6.0);
          gl_Position = projectionMatrix * mv; gl_PointSize = clamp(info.y * uScale / -mv.z, 0.0, 220.0);
        }`,fragmentShader:`varying vec3 vI; varying float vGlow; uniform vec3 uLight, uSunLight; uniform sampler2D uMap;
        void main() {
          float c = cos(vI.z), s = sin(vI.z); vec2 p = mat2(c, s, -s, c) * (gl_PointCoord - 0.5);
          if (max(abs(p.x), abs(p.y)) > 0.49) discard;
          vec2 cell = vec2(mod(vI.y, 2.0), floor(vI.y / 2.0));
          float a = texture2D(uMap, (p + 0.5 + cell) * 0.5).a * vI.x * smoothstep(0.5, 0.34, length(p));
          if (a < 0.004) discard;
          gl_FragColor = vec4(uLight * 0.27 + uSunLight * 0.22 * vGlow, min(a, 0.95));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points)}#t(t,e,n,i,s,a,o,l,c=!1){const[h,u]=Ot(t.heading),f=t.sog*.514444,d=this.drops[this.next];this.next=(this.next+1)%mr;const p=Math.sign(i)||1,v=()=>Math.random()-.5;d.x=t.x+h*n-u*i+v()*.35,d.z=t.z+u*n+h*i+v()*.35,d.y=e+Math.random()*.12,d.vx=h*f*.62-u*p*s+v()*1.3,d.vz=u*f*.62+h*p*s+v()*1.3,d.vy=a*(.45+Math.random()*.85),d.life=d.max=l*(.6+Math.random()*.7),d.s=o*(.5+Math.random()),d.kind=(c?2:0)+(Math.random()<.5?1:0),d.turn=Math.random()*6.28}#e(t,e,n,i,s,a,o,l,c){const h=this.drops[this.next];this.next=(this.next+1)%mr,Object.assign(h,{x:t,y:e,z:n,vx:i,vy:s,vz:a,life:l,max:l,s:o,kind:(c?2:0)+(Math.random()<.5?1:0),turn:Math.random()*6.28})}splash(t,e,n,i){for(let s=0,a=Math.round(30+90*i);s<a;s++){const o=Math.random()*6.28,l=Math.random()*(.8+2.4*i);this.#e(t+Math.cos(o)*.4,e+.1,n+Math.sin(o)*.4,Math.cos(o)*l,1+Math.random()*(1.5+3.8*i),Math.sin(o)*l,.25+Math.random()*.45,.7+Math.random()*.7,Math.random()<.25)}}rail(t,e,n){const[i,s]=Ot(e.heading),a=e.sog*.514444;for(const[o,l,c,h,u]of t)if(Math.random()<n*(4+a*5)*h){const f=-u*(.4+Math.random()*1.4);this.#e(o+Vt.x,l+.08,c+Vt.z,i*a*.5-s*f,.6+Math.random()*(.8+a*.22),s*a*.5+i*f,.25+Math.random()*.4,.6+Math.random()*.4,Math.random()<.2)}}burst(t,e,n){const i=Math.round(190*n);for(let s=0;s<i;s++){const a=s%2?1:-1,o=2.2+Math.random()*3.2,l=2.1*Math.sqrt(Math.max(.02,1-(o/6)**2.4));this.#t(t,e+.15,o,a*l,2+Math.random()*4*n,(2+Math.random()*3.4)*n+.8,.5+Math.random()*.5,1.2,Math.random()<.28)}}update(t,e,n,i,s,a,o,l=null){const c=this.uniforms;c.uScale.value=a*1.3,c.uLight.value.copy(s.sky),c.uSunLight.value.copy(s.sun),c.uSunDir.value.copy(o);const h=t.speed,u=-Math.sign(t.awa||1);for(this.carry+=i*Math.max(0,h-4.5)**1.5*9;this.carry>1;){this.carry--;const p=Math.random()<.68?u:-u,v=Math.random();if(h>11&&v<.4)this.#t(t,e+.05,-6.1,p*Math.random()*1.9,.7,.9+h*.07,.35+h*.018,.7,Math.random()<.4);else{const g=4.6-Math.random()**1.4*5.5,m=2.2*Math.sqrt(Math.max(.03,1-Math.max(0,g/6)**2.4));this.#t(t,e+.05,g,p*(m+.1),.7+h*.11,.5+h*.085,.16+h*.016,.55,Math.random()<.18)}}const f=this.position.array,d=this.info.array;this.drops.forEach((p,v)=>{if(p.life>0){const m=p.kind>1,M=m?2.6:.9;p.life-=i,p.vy-=(m?2.4:9.2)*i;const y=m?1+Math.sin(v*7.7)*.55:1;p.vx+=(n.x*.7*y-p.vx)*i*M,p.vz+=(n.y*.7*y-p.vz)*i*M,p.x+=p.vx*i,p.y+=p.vy*i,p.z+=p.vz*i,l&&p.vy<0&&p.y<e+3.4&&Math.abs(p.x-t.x)<7&&Math.abs(p.z-t.z)<7&&l.catch(p.x-Vt.x,p.y,p.z-Vt.z,p.s)&&(p.life=0)}const g=Math.max(0,p.life/p.max);f[v*3]=p.x-Vt.x,f[v*3+1]=g?p.y:-99,f[v*3+2]=p.z-Vt.z,d[v*4]=(p.kind>1?.2:1)*Math.min(1,g*2.2),d[v*4+1]=p.s*(p.kind>1?2:1)*(2.4-g*1.4),d[v*4+2]=p.kind,d[v*4+3]=p.turn}),this.position.needsUpdate=this.info.needsUpdate=!0}}class R1{constructor(t){this.n=130,this.list=Array.from({length:this.n},()=>({x:0,z:0,h:0,t:9,life:0,len:5,a:0,dx:0,dz:1}));const e=new Float32Array(this.n*4*2),n=[];for(let a=0;a<this.n;a++)e.set([0,-1,0,1,1,1,1,-1],a*8),n.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);const i=new ye,s=a=>new ve(new Float32Array(this.n*4*a),a).setUsage(hi);this.position=s(3),this.info=s(4),i.setAttribute("position",this.position),i.setAttribute("info",this.info),i.setAttribute("corner",new ve(e,2)),i.setIndex(n),this.uniforms={uLight:{value:new Mt}},this.mesh=new se(i,new Se({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:He,vertexShader:`attribute vec4 info; attribute vec2 corner; varying vec2 vC; varying float vA;
        void main() {
          vec3 dir = vec3(info.x, 0.0, info.y), p = position + dir * corner.x * info.z;
          vec3 side = normalize(cross(dir, cameraPosition - p)); float d = distance(p, cameraPosition);
          vC = corner; vA = info.w * smoothstep(3.0, 14.0, d) * (1.0 - smoothstep(170.0, 260.0, d));
          gl_Position = projectionMatrix * viewMatrix * vec4(p + side * corner.y * (0.22 + info.z * 0.05 + d * 0.0012), 1.0);
        }`,fragmentShader:`varying vec2 vC; varying float vA; uniform vec3 uLight;
        void main() { float a = vA * smoothstep(0.0, 0.5, vC.x) * smoothstep(1.0, 0.5, vC.x) * pow(1.0 - vC.y * vC.y, 2.0); gl_FragColor = vec4(uLight, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,t.add(this.mesh)}update(t,e,n){const{wind:i,player:s,sea:a}=t,o=this.position.array,l=this.info.array,c=j((i.gust-i.tws)/5,0,1);this.uniforms.uLight.value.copy(n.sun).multiplyScalar(.43).add(n.sky).multiplyScalar(.3),this.list.forEach((h,u)=>{if(h.t+=e,h.t>h.life&&e>0){const[p,v]=Ot(i.twd);h.a=0,h.t=0,h.life=.4+Math.random()*.5;for(let g=0;g<3;g++){const m=-50+Math.random()*230,M=(Math.random()-.5)*220,y=s.x+p*m-v*M,x=s.z+v*m+p*M,S=i.at(y,x),_=j((S.gust-.22)/.45,0,1)*c;if(_<.05)continue;const[T,R]=Ot(S.twd+180),w=S.tws*.514444;Object.assign(h,{x:y,z:x,dx:T,dz:R,v:w,h:.35+Math.random()**2*2.4,len:7+w*1.6*Math.random(),life:1.3+Math.random()*1.2,a:_*j(S.tws/16,.4,1.5)*.15});break}}h.a&&(h.x+=h.dx*h.v*e,h.z+=h.dz*h.v*e);const f=h.a?h.a*Math.sin(Math.PI*j(h.t/h.life,0,1)):0,d=f>.004?Math.max(0,a.displacement(h.x,h.z).y)+h.h:-50;for(let p=0;p<4;p++){const v=u*4+p;o[v*3]=h.x-Vt.x,o[v*3+1]=d,o[v*3+2]=h.z-Vt.z,l[v*4]=h.dx,l[v*4+1]=h.dz,l[v*4+2]=h.len,l[v*4+3]=f}}),this.position.needsUpdate=this.info.needsUpdate=!0}}const Va=130,Sl="uniform vec3 uMap; vec4 onMap(vec2 p) { return vec4((p - uMap.xy) * 2.0 * uMap.z, 0.0, 1.0); }",bl={transparent:!0,depthTest:!1,depthWrite:!1,side:He,blending:gf,blendSrc:jl,blendDst:jl,blendEquation:yi},C1=`
uniform sampler2D uDetail;
varying vec4 vInfo;
void main() {
  float t = vInfo.x, x = abs(vInfo.y), v = vInfo.z, s = vInfo.w;
  float power = clamp((v - 0.9) / 4.2, 0.0, 1.0);
  float w = 1.75 + 0.16 * t + 0.35 * smoothstep(0.0, 3.0, t);
  float body = 1.0 - smoothstep(w * 0.62, w, x);
  float rails = exp(-pow((x - w * 0.80) / (0.38 + 0.035 * t), 2.0));
  // Vortici: chiazze piene e chiazze d'acqua scura che si allungano con l'età.
  vec2 q = vec2(vInfo.y * 0.11, s * 0.035 - t * 0.02);
  float churn = texture2D(uDetail, q).b * 0.6 + texture2D(uDetail, q * 2.7 + 0.3).b * 0.4;
  float broken = mix(1.0, smoothstep(0.36, 0.62, churn) * 1.35, smoothstep(0.0, 2.2, t));
  float foam = power * (body * broken * (0.55 * exp(-t / 2.6) + 0.46 * exp(-t / 12.0)) + rails * 0.50 * exp(-t / 10.0) * (0.5 + broken * 0.5));
  float air = power * body * exp(-t / 6.5);
  float slick = power * (1.0 - smoothstep(w * 0.8, w * 1.5, x)) * exp(-t / 26.0);
  // Onde di scafo: bracci divergenti a V e onde trasversali dietro la poppa.
  float k = 9.81 / max(2.0, v * v), froude = v / 10.6;
  float open = 0.34 * min(1.0, 0.62 / max(froude, 0.1)), arm = 1.6 + s * open;
  float fade = smoothstep(0.0, 4.0, s) * exp(-s * 0.013);
  float height = 0.055 * v * pow(max(1.0, s * 0.12), -0.38);
  float band = exp(-pow((x - arm) / (0.9 + s * 0.055), 2.0));
  float h = height * band * cos(1.5 * k * (s * 0.82 + x * 0.57)) * fade;
  h += height * 0.42 * (1.0 - smoothstep(arm * 0.5, arm, x)) * cos(k * s + 2.6) * fade * exp(-s * 0.018);
  gl_FragColor = vec4(foam, air, h * power, slick);
}`,P1=`
varying vec2 vQ; varying vec3 vState; // velocità, sbandamento verso sinistra, colpo di prua
float beamAt(float z) { return 2.2 * sqrt(max(0.0, 1.0 - pow(clamp(z / 6.2, 0.0, 1.0), 2.5))); }
void main() {
  float z = vQ.y, x = vQ.x, v = vState.x, power = clamp((v - 0.6) / 5.0, 0.0, 1.0);
  float shift = clamp(vState.y, -0.5, 0.5) * 1.1; // sbandando lo scafo appoggia sul fianco
  float ax = abs(x - shift) , beam = beamAt(z);
  float gap = z > -6.2 ? ax - beam : length(vec2(max(0.0, ax - 2.0), z + 6.2));
  float lee = smoothstep(-0.3, 0.3, sign(shift) * x) * 0.5 + 0.5;
  float sheet = 0.10 + 0.085 * v;                        // quanto si allarga il baffo
  float aft = clamp((4.4 - z) / 10.0, 0.0, 1.0);
  float bow = smoothstep(5.6, 3.4, z) * exp(-max(gap, 0.0) / (sheet * (0.35 + aft))) * step(-6.6, z);
  float crest = exp(-pow((gap - (0.15 + aft * sheet * 1.5)) / (0.22 + aft * 0.35), 2.0)) * smoothstep(5.4, 3.0, z) * smoothstep(-7.5, -4.0, z);
  float foam = power * lee * (bow * (0.80 - aft * 0.42) + crest * 0.46) + vState.z * exp(-gap * 0.8) * smoothstep(0.0, 3.0, z);
  float stern = smoothstep(-5.4, -6.4, z) * (1.0 - smoothstep(1.5, 2.2, ax)) * smoothstep(-9.5, -7.0, z);
  foam += power * stern * 0.5;
  float h = v * v * 0.0045 * (exp(-pow((z - 3.6) / 1.9, 2.0)) * 1.15 - exp(-pow((z + 1.2) / 3.2, 2.0)) * 0.7) * exp(-max(gap, 0.0) * 0.75);
  gl_FragColor = vec4(foam, power * (bow * 0.45 + stern), h, power * exp(-max(gap, 0.0) * 1.4) * 0.6);
}`,L1=`
varying vec2 vQ; varying vec4 vRing; // raggio, forza, età, ampiezza del riquadro
void main() {
  float r = length(vQ) * vRing.w, p = vRing.y, t = vRing.z;
  if (t < 0.0) { float gap = r - vRing.x; gl_FragColor = vec4(p * exp(-abs(gap - 0.12) * 3.2), p * 0.4 * exp(-max(gap, 0.0) * 2.0), p * 0.05 * cos(gap * 5.0) * exp(-max(gap, 0.0) * 0.9) * step(0.0, gap), 0.0); return; }
  float front = vRing.x + 1.9 * t, band = exp(-pow((r - front) / (0.7 + 0.45 * t), 2.0)), die = exp(-t * 0.75);
  gl_FragColor = vec4(p * exp(-t * 1.5) * (1.0 - smoothstep(vRing.x * 0.7, vRing.x + 0.9 + t, r)), p * exp(-t * 0.9) * exp(-r * 0.5) * 0.8, p * 0.22 * band * cos((r - front) * 4.2) * die, 0.0);
}`,Tl=24;class D1{constructor(){this.points=[];const t=Va*2,e=[];this.position=new ve(new Float32Array(t*3),3).setUsage(hi),this.info=new ve(new Float32Array(t*4),4).setUsage(hi);for(let n=0;n<Va-1;n++){const i=n*2;e.push(i,i+1,i+2,i+1,i+3,i+2)}this.geometry=new ye,this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("info",this.info),this.geometry.setIndex(e)}update(t,e,n=!0){const[i,s]=Ot(t.heading),a=Math.max(0,t.speed)*.5144,o={x:t.x-i*5.7,z:t.z-s*5.7,dx:-s,dz:i,v:a,time:e},l=this.points[0],c=l?Math.hypot(o.x-l.x,o.z-l.z):1/0;if((c>60||l&&e<l.time)&&(this.points.length=0),c>1.5+a*.14&&(this.points.unshift(o),this.points.length>Va-1&&this.points.pop()),!n)return;const h=this.position.array,u=this.info.array,f=this.points.length;let d=0,p=o;for(let v=0;v<Va;v++){const g=v===0?o:this.points[Math.min(v,f)-1]??o;d+=Math.hypot(g.x-p.x,g.z-p.z),p=g;const m=4.5+d*.42,M=e-g.time;for(const y of[0,1]){const x=v*2+y,S=y?m:-m;h[x*3]=g.x-Vt.x+g.dx*S,h[x*3+1]=0,h[x*3+2]=g.z-Vt.z+g.dz*S,u[x*4]=M,u[x*4+1]=S,u[x*4+2]=g.v*(v>0&&v>=f?0:1),u[x*4+3]=d}}this.position.needsUpdate=this.info.needsUpdate=!0}}class I1{constructor(t,e){this.renderer=t,this.scene=new uo,this.camera=new Eo,this.spans=[112,900],this.uMap={value:new D(0,0,1)},this.wakeMaterial=new Se({...bl,uniforms:{uMap:this.uMap,uDetail:{value:e}},fragmentShader:C1,vertexShader:`${Sl} attribute vec4 info; varying vec4 vInfo; void main() { vInfo = info; gl_Position = onMap(position.xz); }`}),this.hullMaterial=new Se({...bl,uniforms:{uMap:this.uMap},fragmentShader:P1,vertexShader:`${Sl} attribute vec4 place; attribute vec3 state; varying vec2 vQ; varying vec3 vState;
        void main() { vQ = position.xz * vec2(8.0, 11.0); vState = state; vec2 f = place.zw; gl_Position = onMap(place.xy + f * vQ.y + vec2(f.y, -f.x) * vQ.x); }`}),this.ringMaterial=new Se({...bl,uniforms:{uMap:this.uMap},fragmentShader:L1,vertexShader:`${Sl} attribute vec3 spot; attribute vec4 ring; varying vec2 vQ; varying vec4 vRing;
        void main() { vQ = position.xz; vRing = ring; gl_Position = onMap(spot.xy + position.xz * ring.w); }`});const n=new Bu;n.setAttribute("position",new be([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),n.setIndex([0,1,2,0,2,3]),this.spot=new qi(new Float32Array(Tl*3),3),this.ring=new qi(new Float32Array(Tl*4),4),n.setAttribute("spot",this.spot),n.setAttribute("ring",this.ring),this.rings=new se(n,this.ringMaterial),this.rings.frustumCulled=!1,this.scene.add(this.rings),this.ripples=[],this.uniforms={uFoamNear:{value:null},uFoamFar:{value:null},uNear:{value:new D},uFar:{value:new D}},this.trails=[],this.setQuality("media")}setQuality(t){const e={bassa:512,media:768,alta:1024,ultra:2048}[t];e!==this.size&&(this.size=e,this.targets?.forEach(n=>n.dispose()),this.targets=this.spans.map(()=>new $e(e,e,{type:an,depthBuffer:!1,minFilter:De,magFilter:De})),this.uniforms.uFoamNear.value=this.targets[0].texture,this.uniforms.uFoamFar.value=this.targets[1].texture)}setBoats(t){this.clearBoats(),this.trails=Array.from({length:t},()=>new D1),this.meshes=this.trails.map(n=>{const i=new se(n.geometry,this.wakeMaterial);return i.frustumCulled=!1,this.scene.add(i),i});const e=new Bu;e.setAttribute("position",new be([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,1,2,0,2,3]),this.place=new qi(new Float32Array(t*4),4),this.state=new qi(new Float32Array(t*3),3),e.setAttribute("place",this.place),e.setAttribute("state",this.state),e.instanceCount=t,this.hulls=new se(e,this.hullMaterial),this.hulls.frustumCulled=!1,this.scene.add(this.hulls),this.splash=new Float32Array(t)}clearBoats(){this.meshes?.forEach(t=>{this.scene.remove(t),t.geometry.dispose()}),this.hulls&&(this.scene.remove(this.hulls),this.hulls.geometry.dispose())}slam(t,e){this.splash[t]=Math.min(1,this.splash[t]+e)}ripple(t,e,n,i=.6){this.ripples.push({x:t,z:e,power:Math.min(1,n),radius:i,age:0}),this.ripples.length>12&&this.ripples.shift()}#t(t,e,n){let i=0;const s=(a,o,l,c,h,u)=>{i>=Tl||(this.spot.setXYZ(i,a-Vt.x,o-Vt.z,0),this.ring.setXYZW(i++,l,c,h,u))};this.ripples=this.ripples.filter(a=>(a.age+=n)<5);for(const a of this.ripples)s(a.x,a.z,a.radius,a.power,a.age,a.radius+4+a.age*2.6);for(const a of t)Math.abs(a.x-e.x)>440||Math.abs(a.z-e.z)>440||s(a.x,a.z,a.radius,Math.min(.9,.22+Math.abs(a.vy)*.35+Math.hypot(a.water.ux-a.vx,a.water.uz-a.vz)*.35+a.knock),-1,a.radius+3);this.rings.geometry.instanceCount=i,this.rings.visible=i>0,this.spot.needsUpdate=this.ring.needsUpdate=!0}update(t,e,n,i,s=[],a=!0){this.#t(s,i,n),t.forEach(({boat:p},v)=>{const g=Math.max(Math.abs(p.x-i.x),Math.abs(p.z-i.z)),m=g<520;this.trails[v].update(p,e,m&&(a||g<90)),this.meshes[v].visible=m;const[M,y]=Ot(p.heading);this.splash[v]*=Math.exp(-n*1.3),this.place.setXYZW(v,p.x-Vt.x,p.z-Vt.z,M,y),this.state.setXYZ(v,Math.max(0,p.speed)*.5144,j(p.heel*Math.PI/180,-.6,.6),this.splash[v])}),this.place.needsUpdate=this.state.needsUpdate=!0;const o=this.renderer,l=o.getRenderTarget(),c=o.autoClear,h=o.getClearColor(new Mt),u=o.getClearAlpha(),[f,d]=Ot(i.heading);o.autoClear=!0,o.setClearColor(0,0),this.targets.forEach((p,v)=>{if(v&&!a)return;const g=this.spans[v],m=g/this.size,M=v?0:26,y=(S,_)=>Math.round((S+_)/m)*m-_,x=v?this.uniforms.uFar.value:this.uniforms.uNear.value;x.set(y(i.x-Vt.x-f*M,Vt.x),y(i.z-Vt.z-d*M,Vt.z),1/g),this.uMap.value.copy(x),o.setRenderTarget(p),o.render(this.scene,this.camera)}),o.setRenderTarget(l),o.autoClear=c,o.setClearColor(h,u)}}function N1(r,t="#f0c22e",e="#14202a"){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,128),i.fillStyle=e,i.font='700 92px "Barlow Condensed", Arial, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(r,64,68),i.fillText(r,192,68);const s=new ts(n);return s.colorSpace=Re,s}function gd(r,t){const e=new Qe,n=new se(new Zi(1.15,1.4,2.9,28,1),[new tn({map:N1(r,t),roughness:.55}),new tn({color:t,roughness:.55}),new tn({color:t,roughness:.55})]);n.position.y=1.15,n.castShadow=!0;const i=new se(new xh(1.35,.28,10,28),new tn({color:1844782,roughness:.7}));i.rotation.x=Math.PI/2,i.position.y=.05;const s=new se(new Ro(.16,10,8),new ii({color:16771488}));return s.position.y=2.8,e.add(n,i,s),e}function U1(){const r=new Qe,t=(c,h=.5)=>new tn({color:c,roughness:h}),e=new ip;e.moveTo(-1.5,-4.6),e.lineTo(1.5,-4.6),e.lineTo(1.6,1.2),e.quadraticCurveTo(1.3,3.9,0,5),e.quadraticCurveTo(-1.3,3.9,-1.6,1.2);const n=new se(new mo(e,{depth:1.5,bevelEnabled:!1}),t(15987954,.35));n.rotation.x=-Math.PI/2,n.position.y=-.45;const i=new se(new mo(e,{depth:.2,bevelEnabled:!1}),t(1924230));i.rotation.x=-Math.PI/2,i.position.y=.62,i.scale.set(1.012,1.008,1);const s=new se(new Ki(2.1,1.35,2.9),t(16316662,.4));s.position.set(0,1.7,-.3);const a=new se(new Ki(2.14,.55,2.94),t(1319468,.1));a.position.set(0,1.9,-.3);const o=new se(new Zi(.035,.045,5,8),t(13160144));o.position.set(0,4.6,-1),r.add(n,i,s,a,o),r.traverse(c=>{c.isMesh&&(c.castShadow=!0)});const l=new se(new Ci(1.5,1,8,1),new tn({color:15234107,side:He,roughness:.8}));return l.geometry.translate(.75,0,0),l.position.set(0,6.4,-1),r.add(l),r.userData.flag=l,r}function F1(r){const t=document.createElement("canvas");t.width=192,t.height=128,r(t.getContext("2d"));const e=new ts(t);e.colorSpace=Re;const n=new se(new Ci(1.8,1.2,8,1),new tn({map:e,side:He,roughness:.8}));return n.geometry.translate(.9,0,0),n.castShadow=!0,n}const z1=r=>{r.fillStyle="#f5f6f4",r.fillRect(0,0,192,128),r.fillStyle="#14324a",r.fillRect(0,0,192,14),r.fillRect(0,114,192,14),r.font='700 92px "Barlow Condensed", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("40",96,68)},O1=r=>{r.fillStyle="#1746a0",r.fillRect(0,0,192,128),r.fillStyle="#f5f6f4",r.fillRect(62,40,68,48)};class k1{constructor(t,e){const{course:n,free:i}=e;this.group=new Qe,t.add(this.group),this.scene=t,this.items=[],this.q=new Gn,this.axis=new D;const s=(a,o)=>(a.traverse(l=>l.layers.enable(Do)),a.userData.size=1,this.group.add(a),this.items.push({object:a,body:o}),a);if(!i){n.marks.forEach((f,d)=>s(gd(String(d+1),"#f07a2a"),e.floats[d]));const[a,o]=e.floats.slice(-2);s(gd("P","#f0c22e"),a).userData.size=.8,this.committee=s(U1(),o);const l=new se(new Zi(.025,.025,3,6),new tn({color:13160144,roughness:.4}));l.rotation.z=Math.PI/2,l.position.set(0,5.7,-1),this.committee.add(l),this.signals=[[z1,1.35,e.signals[0].at,0],[O1,-1.35,e.signals[1].at,e.signals[2].at]].map(([f,d,p,v])=>{const g=F1(f);return g.position.set(d,2.2,-1),g.visible=!1,this.committee.add(g),{flag:g,up:p,down:v}});const{pin:c,committee:h}=n.line,u=new ye;u.setAttribute("position",new ve(new Float32Array(183),3)),this.line=new mh(u,new ia({color:16766826,transparent:!0,opacity:.85})),this.line.frustumCulled=!1,this.lineEnds=[c,h],this.group.add(this.line)}this.beam=new se(new Zi(.3,.8,60,12,1,!0),new Se({transparent:!0,depthWrite:!1,side:He,uniforms:{uColor:{value:new Mt(16760937)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 0.34 * (1.0 - vUv.y)); }"})),this.beam.renderOrder=4,t.add(this.beam)}update(t,e,n,i){for(const{object:s,body:a}of this.items){s.position.set(a.x-Vt.x,a.y,a.z-Vt.z);const o=Math.hypot(a.tiltX,a.tiltZ),l=a.heavy?Math.PI-n*Math.PI/180:0;s.quaternion.setFromAxisAngle(this.axis.set(a.tiltZ/(o||1),0,-a.tiltX/(o||1)),o).multiply(this.q.setFromAxisAngle(this.axis.set(0,1,0),l-a.yaw));const c=a.heavy?0:a.knock*.1*Math.cos(i*17),h=s.userData.size;s.scale.set(h*(1+c),h*(1-c*.8),h*(1-c*.4))}if(this.committee){const s=this.committee.userData.flag,a=s.geometry.attributes.position;s.rotation.y=Math.PI/2;for(let u=0;u<a.count;u++)a.setZ(u,Math.sin(a.getX(u)*3-i*9)*.12*a.getX(u));a.needsUpdate=!0;const o=-t.race.clock;for(const u of this.signals){const f=o<=u.up&&o>u.down;if(u.h=u.h??(f?1:0),u.h+=((f?1:0)-u.h)*.06,u.flag.visible=u.h>.02,!u.flag.visible)continue;u.flag.position.y=2.2+2.8*u.h,u.flag.rotation.y=Math.PI/2;const d=u.flag.geometry.attributes.position;for(let p=0;p<d.count;p++)d.setZ(p,Math.sin(d.getX(p)*2.8-i*8+u.up)*.13*d.getX(p));d.needsUpdate=!0}const[l,c]=this.lineEnds,h=this.line.geometry.attributes.position;for(let u=0;u<60;u++){const f=(Math.floor(u/2)+(u%2?.6:0))/30,d=l.x+(c.x-l.x)*f,p=l.z+(c.z-l.z)*f;h.setXYZ(u,d-Vt.x,t.sea.heightAt(d,p)+.15,p-Vt.z)}h.setXYZ(60,0,-50,0),h.needsUpdate=!0,this.line.geometry.setDrawRange(0,60)}this.beam.visible=!!e,e&&this.beam.position.set(e.x-Vt.x,30,e.z-Vt.z)}dispose(){this.scene.remove(this.group,this.beam),this.group.traverse(t=>{t.geometry?.dispose(),[].concat(t.material??[]).forEach(e=>{e.map?.dispose(),e.dispose()})}),this.beam.geometry.dispose(),this.beam.material.dispose()}}const vo=6,B1=160,El={bassa:1.075,media:1.055,alta:1.042,ultra:1.032},vd={bassa:11,media:13,alta:18,ultra:18},H1={bassa:128,media:192,alta:256,ultra:336},Lp=`
uniform sampler2D uFoamNear, uFoamFar;
uniform vec3 uNear, uFar;
vec4 foamMap(vec2 p) {
  vec2 a = (p - uNear.xy) * uNear.z, b = (p - uFar.xy) * uFar.z;
  vec2 e = abs(a), g = abs(b);
  float near = 1.0 - smoothstep(0.43, 0.495, max(e.x, e.y)), far = 1.0 - smoothstep(0.43, 0.495, max(g.x, g.y));
  vec4 c = vec4(0.0);
  if (near > 0.0) c += texture2D(uFoamNear, a + 0.5) * near;
  if (near < 1.0 && far > 0.0) c += texture2D(uFoamFar, b + 0.5) * far * (1.0 - near);
  return c;
}`,V1=`
${Ap}
${Lp}
uniform vec2 uCenter;
uniform float uGrowth;
varying vec3 vPos; varying vec2 vBase;
void main() {
  vec2 p = position.xz + uCenter;
  float cell = length(position.xz) * (uGrowth - 1.0) * 1.2;
  vec3 d = waveDisplace(p, cell);
  vBase = p;
  vPos = vec3(p.x + d.x, d.y, p.y + d.z);
  vPos.y += foamMap(vPos.xz).b * (1.0 - smoothstep(0.8, 2.5, cell));
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}`,G1=`
precision highp float;
#include <packing>
${Ap}
${Th}
${Lp}
uniform sampler2D uDetail, uGust, uShadow, uMirror;
uniform mat4 uShadowMatrix, uMirrorMatrix;
uniform vec4 uGustMap; // asse sottovento e spostamento della mappa
uniform vec4 uLag[WAVES];
uniform vec2 uShape[WAVES]; // numero d'onda e peso nella piega della cresta
uniform vec2 uWindDir, uCenter;
uniform vec3 uFoam; // soglia di frangimento, morbidezza, strisce
uniform vec3 uSkyLight;
uniform float uTime, uWind, uGustSpread, uPuff, uPixel, uVariance, uHaze, uHasShadow, uHasMirror;
uniform mat4 uBoats[${vo}]; // dal mondo agli assi di ogni barca
uniform int uHulls;                // quante sono abbastanza vicine da contare
uniform float uReach;              // distanza della più lontana fra queste
varying vec3 vPos; varying vec2 vBase;

/** Vero se il punto cade dentro uno scafo: lì l'acqua non c'è, nemmeno con la barca sbandata. */
bool insideHull(vec3 p) {
  for (int i = 0; i < ${vo}; i++) {
    if (i >= uHulls) break;
    vec3 q = (uBoats[i] * vec4(p, 1.0)).xyz;
    if (dot(q, q) > 42.0 || q.z < -6.07 || q.z > 5.9) continue;
    float fore = max(q.z, 0.0) / 6.1, aft = max(-q.z, 0.0) / 6.1;
    float beam = 2.235 * (1.0 - 0.075 * aft * aft) * sqrt(max(0.0, 1.0 - pow(fore, 2.7)));
    float keel = -0.41 + 0.51 * aft * aft + 1.05 * pow(fore, 2.6);
    float w = beam * pow(clamp((q.y - keel) / 0.48, 0.0, 1.0), 0.40) - 0.07;
    if (abs(q.x) < w && q.y < 1.215 + 0.037 * q.z + 0.03) return true; // oltre la falchetta l'acqua sale in coperta
  }
  return false;
}

/** Strato di increspature: riquadro di L metri che corre alla velocità di fase della sua onda media. */
vec2 ripples(vec2 q, float L, float speed, float turn, out float seen, float foot) {
  float c = cos(turn), s = sin(turn);
  vec2 r = vec2(q.x * c + q.y * s, -q.x * s + q.y * c);
  r.x -= uTime * speed;
  seen = 1.0 / (1.0 + pow(foot * 22.0 / L, 2.0));
  vec2 g = (texture2D(uDetail, r / L).rg - 0.5) * 8.0;
  return vec2(g.x * c - g.y * s, g.x * s + g.y * c) * 0.7071;
}

#if MIRROR > 1
/** Inverso della compressione dei toni ACES di three.js: dal colore sullo schermo alla luce. */
vec3 untone(vec3 c) {
  c = mat3(0.643038, 0.059269, 0.005962, 0.311187, 0.931436, 0.063929, 0.045775, 0.009295, 0.930109) * pow(c, vec3(2.2));
  c = clamp(c, 0.0, 0.985);
  vec3 a = 1.0 - 0.983729 * c, b = 0.0245786 - 0.432951 * c, d = 0.000090537 + 0.238081 * c;
  c = (sqrt(b * b + 4.0 * a * d) - b) / (2.0 * a);
  return max(vec3(0.0), mat3(1.764741, -0.147028, -0.036337, -0.675778, 1.160252, -0.162436, -0.088963, -0.013224, 1.198773) * c) * 0.6 / toneMappingExposure;
}
#endif

#if BOAT_SHADOW
float boatShadow(vec3 p) {
  vec4 c = uShadowMatrix * vec4(p, 1.0);
  if (uHasShadow < 0.5 || c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  float lit = 0.0, turn = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;
  mat2 m = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
  for (int i = 0; i < 5; i++) {
    vec2 o = m * vec2(cos(float(i) * 2.4), sin(float(i) * 2.4)) * sqrt(float(i) + 0.5) * 0.0032;
    lit += step(c.z - 0.0006, unpackRGBAToDepth(texture2D(uShadow, c.xy + o)));
  }
  return lit * 0.2;
}
#endif

void main() {
  vec3 toCam = cameraPosition - vPos;
  float dist = length(toCam);
  if (dist < uReach && insideHull(vPos)) discard;
  vec3 V = toCam / dist;
  float foot = dist * uPixel / max(0.12, V.y) * 0.5;    // lato di un pixel sull'acqua

  // Pendenza delle onde simulate e piega delle creste: adesso, 1,4 s fa e 3,6 s fa.
  vec2 slope = vec2(0.0); vec3 fold = vec3(0.0); float kept = 1e-6, whole = 1e-6;
  for (int i = 0; i < LIT_WAVES; i++) {
    vec4 w = uWaves[i];
    float fade = 1.0 - smoothstep(0.25, 1.1, uShape[i].x * dist * 0.004);
    float th = dot(w.xy, vBase) + w.w;
    float c = cos(th), s = sin(th), bend = uShape[i].y * (0.35 + 0.65 * fade);
    slope += w.xy * w.z * c * fade;
    kept += bend * bend; whole += uShape[i].y * uShape[i].y;
    fold += bend * vec3(s, s * uLag[i].x + c * uLag[i].y, s * uLag[i].z + c * uLag[i].w);
  }

  fold *= sqrt(whole / kept); // la statistica dei frangenti non cambia con la distanza

  // Raffica locale: increspa e scurisce l'acqua.
  vec2 cell = vec2(dot(vBase, uGustMap.xy), dot(vBase, vec2(-uGustMap.y, uGustMap.x))) - uGustMap.zw;
  float g = texture2D(uGust, cell / ${Ei.toFixed(1)}).r * 2.0 - 1.0;
  float wind = max(0.0, uWind + g * uGustSpread);
  // Zampata della raffica: bordo a dita sul fronte, pelle d'acqua scura e fitta dentro.
  vec2 w0 = vec2(dot(vBase, uWindDir), dot(vBase, vec2(-uWindDir.y, uWindDir.x)));
  float claws = 0.5;
  if (uPuff > 0.0) claws = texture2D(uDetail, vec2(w0.x * 0.0045 - uTime * 0.004, w0.y * 0.021)).b * 0.65 + texture2D(uDetail, vec2(w0.x * 0.017 - uTime * 0.02, w0.y * 0.09)).b * 0.35;
  float paw = smoothstep(0.17, 0.44, g + (claws - 0.5) * 1.7) * (0.75 + 0.25 * smoothstep(0.3, 0.9, g)) * uPuff;
  float lull = smoothstep(-0.1, -0.8, g) * uPuff;

  // Barche: schiuma, aria nell'acqua, onde di scafo, superficie spianata.
  vec4 hull = foamMap(vPos.xz);
  #if HULL_WAVES
  vec2 hs = vec2(0.0);
  if (dist < HULL_RANGE) {
    float e = max(0.16, foot);
    hs = vec2(foamMap(vPos.xz + vec2(e, 0.0)).b - foamMap(vPos.xz - vec2(e, 0.0)).b, foamMap(vPos.xz + vec2(0.0, e)).b - foamMap(vPos.xz - vec2(0.0, e)).b) / (2.0 * e);
    slope += clamp(hs, -0.6, 0.6);
  }
  #endif

  // Increspature corte. La varianza totale delle pendenze è quella misurata da Cox e Munk (1954).
  vec2 across = vec2(-uWindDir.y, uWindDir.x), q = vec2(dot(vBase, uWindDir), dot(vBase, across));
  float total = (0.002 + 0.00512 * wind * 0.5144) * (1.0 + 1.9 * paw - 0.50 * lull);
  float rest = max(total * 0.25, total - uVariance) * (1.0 - 0.62 * clamp(hull.a, 0.0, 1.0));
  float a1, a2, a3;
  vec2 r1 = ripples(q, 2.3, 0.42, 0.22, a1, foot), r2 = ripples(q + 7.7, 9.1, 0.95, -0.31, a2, foot), r3 = ripples(q + 31.0, 38.0, 1.9, 0.08, a3, foot);
  float p1 = sqrt(rest * 0.36), p2 = sqrt(rest * 0.36), p3 = sqrt(rest * 0.28);
  vec2 m = r1 * p1 * a1 + r2 * p2 * a2 + r3 * p3 * a3;
  vec2 micro = uWindDir * m.x + across * m.y;
  // Ciò che il pixel non distingue diventa rugosità.
  float lost = 0.0007 + rest * (0.36 * (1.0 - a1 * a1) + 0.36 * (1.0 - a2 * a2) + 0.28 * (1.0 - a3 * a3)) + uVariance * (1.0 - exp(-dist * 0.0011)) * 0.8;
  vec3 N = normalize(vec3(-slope.x - micro.x, 1.0, -slope.y - micro.y));

  float ndv = max(dot(N, V), 0.0), sigma = sqrt(lost);
  // Fresnel mediato sulle pendenze nascoste (Bruneton 2010).
  float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 5.0 * exp(-2.69 * sigma)) / (1.0 + 22.7 * pow(sigma, 1.5));
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + sigma * 0.55 * (1.0 - V.y);          // si vedono soprattutto le facce rivolte a chi guarda
  R = normalize(R);
  vec3 mirror = skyColor(R, clamp(log2(1.0 + sigma * 420.0), 0.0, 7.0)) * (1.0 - 0.50 * paw + 0.22 * lull);

  // Luce che arriva qui: ombra delle nuvole e della barca.
  #if FINE_WATER
  float cloud = cloudsAt(uSunDir, (vPos.xz - uCenter) * 0.001, 1.5).a;
  #else
  float cloud = 0.0;
  #endif
  float sunny = 0.10 + 0.90 * (1.0 - cloud);
  float shade = 1.0;
  #if BOAT_SHADOW
  shade = boatShadow(vPos + vec3(N.x, 0.0, N.z) * 0.8);
  #endif
  vec3 Es = uSunColor * sunny;

  #if MIRROR
  if (uHasMirror > 0.5) {
    vec4 c = uMirrorMatrix * vec4(vPos - vec3(slope.x + micro.x * 0.4, 0.0, slope.y + micro.y * 0.4) * 3.4, 1.0);
    vec2 uv = c.xy / c.w;
    if (c.w > 0.0 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 b = texture2D(uMirror, uv);
      #if MIRROR > 1
      b.rgb = untone(b.rgb);
      #endif
      mirror = mix(mirror, b.rgb, clamp(b.a, 0.0, 1.0) * 0.72);
    }
  }
  #endif

  // Corpo dell'acqua: blu profondo, verde dove la luce attraversa la cresta, turchese dove c'è aria.
  float sunIn = max(uSunDir.y, 0.05) * mix(0.55, 1.0, shade);
  vec3 down = Es * sunIn + uSkyLight;
  vec3 body = vec3(0.0016, 0.0105, 0.0215) * down;
  float facing = pow(clamp(dot(V, -normalize(vec3(uSunDir.x, 0.12, uSunDir.z))) * 0.5 + 0.5, 0.0, 1.0), 3.0);
  float lean = clamp(dot(slope, normalize(uSunDir.xz + 1e-4)) * 2.2 + 0.25, 0.0, 1.0);
  body += vec3(0.0014, 0.0150, 0.0135) * (Es * shade * (0.3 + 1.5 * facing * lean) + uSkyLight * 0.6) * clamp(vPos.y * 0.55 + 0.22, 0.0, 1.3);
  float air = clamp(hull.g * 0.75 + smoothstep(uFoam.x, uFoam.x + uFoam.y * 1.8, fold.y) * 0.4, 0.0, 1.0);
  body = mix(body, vec3(0.014, 0.060, 0.074) * down, air * 0.62);
  body *= 1.0 - 0.40 * paw + 0.12 * lull;
  vec3 col = mix(body, mirror, fresnel);

  // Luccichio del sole: distribuzione di Beckmann con la rugosità non risolta.
  vec3 H = normalize(uSunDir + V);
  float nh = max(dot(N, H), 1e-3), nl = max(dot(N, uSunDir), 0.0), a = 2.0 * lost + 0.00012, n2 = nh * nh;
  float D = exp((n2 - 1.0) / (a * n2)) / (3.14159 * a * n2 * n2);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  float Vis = 1.0 / (4.0 * mix(max(ndv, 0.03), 1.0, 0.12) * mix(max(nl, 0.03), 1.0, 0.12));
  col += min(Es * shade * shade * D * Fh * Vis * nl, vec3(22.0));

  // Schiuma. La copertura locale decide quanta trina sopravvive: piena sulla cresta, filamenti poco dopo.
  float ta = texture2D(uDetail, vBase * 0.115 + 0.3).a, tb = texture2D(uDetail, vBase * 0.41 + uWindDir * uTime * 0.006).a;
  float lace = ta * 0.62 + tb * 0.38;
  float streak = texture2D(uDetail, vec2(q.x * 0.21, q.y * 0.042)).a;
  float edge = uFoam.x * (1.0 - 0.25 * clamp(g, -1.0, 1.0) - 0.13 * paw), soft = uFoam.y;
  float face = smoothstep(0.10, -0.06, dot(slope, uWindDir)); // frange sul lato che avanza
  float fresh = smoothstep(edge, edge + soft * 1.4, fold.x + (streak - 0.5) * soft * 4.5) * face;
  float recent = smoothstep(edge - soft * 0.2, edge + soft * 1.5, fold.y + (streak - 0.5) * soft * 4.0);
  float old = smoothstep(edge - soft * 0.2, edge + soft * 1.8, fold.z + (ta - 0.5) * soft * 3.0);
  float cover = max(fresh * 0.96, max(recent * 0.55, old * 0.27));
  // Strisce di schiuma allineate al vento: compaiono verso forza 7.
  if (uFoam.z > 0.0) cover = max(cover, uFoam.z * smoothstep(0.50, 0.66, texture2D(uDetail, vec2(q.x * 0.0035 - uTime * 0.0012, q.y * 0.05)).b) * 0.42);
  // Sopra i 22 nodi la raffica strappa acqua polverizzata in veli bassi che corrono sottovento.
  #if FINE_WATER
  if (uWind + uGustSpread > 20.0) {
  float smoke = texture2D(uDetail, vec2(q.x * 0.012 - uTime * 0.13, q.y * 0.07)).b * texture2D(uDetail, vec2(q.x * 0.045 - uTime * 0.37, q.y * 0.19)).b;
  cover = max(cover, smoothstep(0.27, 0.46, smoke) * paw * smoothstep(20.0, 34.0, wind) * 0.5);
  }
  #endif
  cover = 1.0 - (1.0 - cover) * (1.0 - min(0.90, hull.r * (1.0 - 0.22 * clamp(hull.r - 0.5, 0.0, 1.0))));
  float blur = mix(0.13, 0.75, 1.0 - exp(-foot * 2.6));
  float foam = smoothstep(1.0 - cover - blur * 0.5, 1.0 - cover + blur * 0.5, lace) * smoothstep(0.02, 0.14, cover);
  // Rilievo della schiuma, più spessa dove copre di più.
  vec2 e = vec2(0.006, 0.0);
  vec2 bump = vec2(0.0);
  #if FINE_WATER > 1
  bump = vec2(texture2D(uDetail, vBase * 0.41 + e.xy + uWindDir * uTime * 0.006).a - tb, texture2D(uDetail, vBase * 0.41 + e.yx + uWindDir * uTime * 0.006).a - tb) * exp(-foot * 14.0);
  #endif
  vec3 Nf = normalize(vec3(-slope.x - bump.x * 0.8, 1.0, -slope.y - bump.y * 0.8));
  float wrap = max(0.0, (dot(Nf, uSunDir) + 0.22) / 1.22);
  vec3 white = vec3(0.205, 0.216, 0.221) * (Es * shade * wrap + uSkyLight * (0.80 + 0.20 * lace)) * (0.62 + 0.38 * smoothstep(0.0, 0.7, cover) * mix(1.0, lace, 0.35));
  col = mix(col, white, foam * (0.50 + 0.46 * smoothstep(0.1, 0.8, cover)));

  // Brina: creste minute che si accendono e si spengono dentro la zampata.
  #if FINE_WATER > 1
  float frost = texture2D(uDetail, vec2(q.x * 0.33 - uTime * 0.55, q.y * 0.11)).b * texture2D(uDetail, vec2(q.x * 0.9 - uTime * 0.8, q.y * 0.31) + 0.4).b;
  col += (Es * 0.009 + uSkyLight * 0.015) * smoothstep(0.22, 0.46, frost) * paw * (1.0 - foam) * exp(-dist * 0.004);
  #endif

  // Foschia verso l'orizzonte.
  float haze = 1.0 - exp(-pow(dist * uHaze, 1.25));
  col = mix(col, skyClear(normalize(vec3(-V.x, 0.006, -V.z))), haze);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function W1(r,t,e=1.2,n=9e3){const i=[0];for(let l=e;l<n;l*=r)i.push(l);i.push(n);const s=[],a=[];for(const l of i)for(let c=0;c<t;c++){const h=c/t*Math.PI*2;s.push(Math.sin(h)*l,0,Math.cos(h)*l)}for(let l=0;l<i.length-1;l++)for(let c=0;c<t;c++){const h=l*t+c,u=l*t+(c+1)%t,f=h+t,d=u+t;a.push(h,f,u,u,f,d)}const o=new ye;return o.setAttribute("position",new be(s,3)),o.setIndex(a),o}const xd=new Ht().makeTranslation(1e5,0,0);class X1{constructor(t,e,n,i,s){this.sky=e,this.uniforms={...br,...e.shared,...s.uniforms,uSkyLight:{value:e.light.sky},uDetail:{value:n},uGust:{value:i},uGustMap:{value:new ie},uWindDir:{value:new it(1,0)},uFoam:{value:new D(1,.1,0)},uTime:{value:0},uWind:{value:10},uGustSpread:{value:3},uPuff:{value:0},uPixel:{value:.001},uVariance:{value:.01},uHaze:{value:1e-4},uCenter:{value:new it},uGrowth:{value:El.media},uShadow:{value:null},uShadowMatrix:{value:new Ht},uHasShadow:{value:0},uHulls:{value:0},uReach:{value:0},uBoats:{value:Array.from({length:vo},()=>xd.clone())},uMirror:{value:null},uMirrorMatrix:{value:new Ht},uHasMirror:{value:0}},this.material=new Se({uniforms:this.uniforms,vertexShader:V1,fragmentShader:G1,defines:{LIT_WAVES:vd.media,BOAT_SHADOW:1,HULL_WAVES:1,HULL_RANGE:"150.0",MIRROR:1,FINE_WATER:1}}),this.mesh=new se(new ye,this.material),this.mesh.frustumCulled=!1,t.add(this.mesh),this.setQuality("media")}setQuality(t,e=!1){if(t===this.quality&&e===this.screen)return;this.quality=t,this.screen=e,this.mesh.geometry.dispose(),this.mesh.geometry=W1(El[t],H1[t]),this.uniforms.uGrowth.value=El[t];const n=t==="bassa";Object.assign(this.material.defines,{LIT_WAVES:vd[t],BOAT_SHADOW:n?0:1,HULL_WAVES:n?0:1,HULL_RANGE:t==="media"?"150.0":"260.0",MIRROR:n?0:e?2:1,FINE_WATER:{bassa:0,media:1}[t]??2}),this.material.needsUpdate=!0}update(t,e,n,i,s,a){const o=this.uniforms,{sea:l,wind:c}=t;o.uCenter.value.set(e.x,e.z),o.uTime.value=t.time%4e3,o.uWind.value=c.tws,o.uGustSpread.value=c.gust-c.tws,o.uPuff.value=j((c.gust-c.tws)/Math.max(4,c.tws*.28),0,1),o.uPixel.value=2*Math.tan(i.fov*Math.PI/360)/Math.max(1,s),o.uHaze.value=1/Le(17e3,2600,$i(.55,1,this.sky.cover));const[h,u]=c.axis,f=c.toMap(Vt.x,Vt.z),d=R=>(-R%Ei+Ei)%Ei;o.uGustMap.value.set(h,u,d(f[0]),d(f[1])),o.uWindDir.value.copy(n).normalize();const p=j(KM(c.tws)*1.1*j(l.hs/Math.max(.05,t.base.hs),.2,2),1e-5,.3),v=Math.sqrt(-2*Math.log(p)),g=v-(2.30753+.27061*v)/(1+.99229*v+.04481*v*v),m=this.material.defines.LIT_WAVES,M=l.foldDeviation(m)*l.gain;o.uFoam.value.set(g*M,Math.max(.01,M*.45),j((c.tws-25)/15,0,1)),o.uVariance.value=l.waves.slice(0,m).reduce((R,w)=>R+(w.k*w.a*l.gain)**2/2,0);let y=0,x=0;const S=a.length>1?[...a].sort((R,w)=>R.range-w.range):a;for(let R=0;R<vo;R++){const w=o.uBoats.value[R],b=S[R];b&&b.range<B1?(b.root.updateMatrix(),w.copy(b.root.matrix).invert(),y=R+1,x=Math.max(x,b.range+14)):w.copy(xd)}o.uHulls.value=y,o.uReach.value=x;const{shadow:_,castShadow:T}=this.sky.sun;o.uHasShadow.value=T&&_.map&&this.sky.cover<.8?1:0,_.map&&(o.uShadow.value=_.map.texture,o.uShadowMatrix.value.copy(_.matrix))}}const Eh=(r,t,e)=>(r.onBeforeCompile=n=>{e(n)},r.customProgramCacheKey=()=>t,r),Ah={value:.001};function Wc(r,t=null){const e=!!t,n=r.name==="accent",i=r.name==="nonskid",s=r.name==="wire",a=r.name==="suit"||r.name==="matte",o=r.name==="carbon";s&&(r.transparent=!0,r.depthWrite=!1);const l=r.userData.air={uAir:{value:new D}};return Eh(r,`boat-${i}-${s}-${a}-${o}-${e}-${n}-${r.name==="hull"}`,c=>{c.uniforms.uPixelSize=Ah,n&&Object.assign(c.uniforms,l),e&&(Object.assign(c.uniforms,t),$1(c,r.name==="hull")),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;
${n?"uniform vec3 uAir;":""}${s?"uniform float uPixelSize; varying float vThin;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal = position;
${n?q1:""}${s?`
        // Un cavo lontano non scende mai sotto un pixel: si allarga e diventa trasparente, senza spezzarsi in trattini.
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz), need = away * uPixelSize * 0.62;
        vThin = clamp(0.010 / max(need, 0.0001), 0.28, 1.0); transformed += normal * max(0.0, need - 0.008);`:""}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;
${s?"varying float vThin;":""}
        float grit(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`).replace("#include <color_fragment>",`
        float boatLight = vColor.a; diffuseColor.rgb *= vColor.rgb;
        ${i||a||o?"float close = 1.0 - smoothstep(2.0, 9.0, length(vViewPosition));":""}
        ${i?"float speck = grit(floor(vLocal * 150.0)); diffuseColor.rgb *= 1.0 + (speck - 0.5) * 0.34 * close; diffuseColor.rgb *= 0.94 + 0.10 * grit(floor(vLocal * vec3(3.1, 1.0, 2.3)));":""}
        ${a?"diffuseColor.rgb *= 1.0 + (grit(floor(vLocal * 420.0)) - 0.5) * 0.16 * close;":""}
        ${o?"vec2 tow = floor(vLocal.yz * 220.0 + vLocal.x * 120.0); diffuseColor.rgb *= 1.0 + (mod(tow.x + tow.y, 2.0) - 0.5) * 0.45 * close;":""}
        ${s?"diffuseColor.a *= vThin;":""}`).replace("#include <aomap_fragment>",`
        reflectedLight.indirectDiffuse *= boatLight * boatLight; reflectedLight.indirectSpecular *= smoothstep(0.15, 0.85, boatLight);
        reflectedLight.directDiffuse *= 0.55 + 0.45 * smoothstep(0.1, 0.7, boatLight);`)})}const q1=`
  if (position.y > 18.9) {
    float c = cos(uAir.x), s = sin(uAir.x); vec2 q = vec2(position.x, position.z - 1.30);
    transformed.xz = vec2(q.x * c + q.y * s, -q.x * s + q.y * c) + vec2(0.0, 1.30);
  } else if (position.y > 2.4 && position.z < -5.82) {
    float d = -5.83 - position.z, a = uAir.x + 3.14159, k = clamp(uAir.y * 0.09, 0.0, 1.0);
    transformed.xz = vec2(position.x, -5.83) + vec2(sin(a), cos(a)) * d * mix(0.5, 1.0, k);
    transformed.xz += vec2(cos(a), -sin(a)) * sin(d * 16.0 - uAir.z * (6.0 + uAir.y * 0.9)) * d * 0.28;
    transformed.y -= d * (1.0 - k) * 0.8;
  }`;function $1(r,t){r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vUpward;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vUpward = normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vUpward; uniform sampler2D uDeck, uSides, uDeckDetail; uniform float uDeckTime; uniform vec2 uDeckRun;
      float seaFilm = 0.0, seaWet = 0.0, seaFoam = 0.0; vec2 seaRipple = vec2(0.0);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      {
        vec4 w = texture2D(uDeck, vec2((vLocal.x + 2.3) / 4.6, (vLocal.z + 6.1) / 12.2));
        float up = smoothstep(0.15, 0.65, vUpward.y) * (1.0 - smoothstep(2.0, 2.3, vLocal.y));
        seaFilm = w.r * w.r * up; seaWet = w.g * mix(0.55, 1.0, up);
        ${t?`
        float edge = texture2D(uSides, vec2((vLocal.z + 6.1) / 12.2, vLocal.x > 0.0 ? 0.25 : 0.75)).r * 2.5 - 0.5;
        edge += (texture2D(uDeckDetail, vLocal.zy * vec2(0.9, 0.12)).b - 0.5) * 0.5;
        seaWet = max(seaWet, 1.0 - smoothstep(edge - 0.10, edge + 0.05, vLocal.y));`:""}
        vec2 run = vLocal.xz - uDeckRun * uDeckTime * 2.6 + vec2(0.0, uDeckTime * 0.5);
        float lace = texture2D(uDeckDetail, run * 0.46).a * 0.6 + texture2D(uDeckDetail, run * 1.7 + 0.37).a * 0.4;
        float cover = clamp(sqrt(seaFilm) * (0.35 + 1.5 * w.b) * 1.25, 0.0, 0.92);
        seaFoam = smoothstep(1.0 - cover - 0.12, 1.0 - cover + 0.12, lace) * smoothstep(0.02, 0.18, cover);
        seaRipple = (texture2D(uDeckDetail, run * 0.8).rg - 0.5) * min(1.0, seaFilm * 9.0);
        // Bagnato: più scuro se poroso, sempre più lucido.
        diffuseColor.rgb *= mix(1.0, mix(0.86, 0.60, smoothstep(0.3, 0.9, roughness)), seaWet);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.80, 0.84), clamp(seaFilm * 2.5, 0.0, 0.7));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.78, 0.79), seaFoam);
        roughnessFactor = mix(mix(roughnessFactor, 0.07, seaWet * 0.88), 0.75, seaFoam);
      }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal = normalize(normal + (viewMatrix * vec4(seaRipple.x, 0.0, seaRipple.y, 0.0)).xyz * 1.4);`)}function Y1(r,t){return Eh(r,`sail-${t}`,e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      {
        vec3 toSun = directionalLights[0].direction;
        float behind = max(0.0, dot(-geometryNormal, toSun));
        float open = 1.0;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          // La faccia illuminata sta dall'altra parte della tela: si legge l'ombra un poco oltre lo spessore.
          DirectionalLightShadow s = directionalLightShadows[0];
          open = receiveShadow ? getShadow(directionalShadowMap[0], s.shadowMapSize, s.shadowIntensity, s.shadowBias - 0.0022, s.shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
        #endif
        float glow = pow(max(0.0, dot(normalize(-geometryViewDir), toSun)), 5.0);
        vec3 tissue = diffuseColor.rgb * (0.6 + 0.4 * diffuseColor.rgb);
        reflectedLight.directDiffuse += tissue * directionalLights[0].color * RECIPROCAL_PI * behind * (${t.toFixed(3)} + glow * 0.35) * mix(0.25, 1.0, open);
      }
      #endif
      #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectDiffuse += getIBLIrradiance(-geometryNormal) * diffuseColor.rgb * RECIPROCAL_PI * ${(t*1.1).toFixed(3)};
      #endif`)})}function j1(r,t){return Eh(r,`rope-${t}`,e=>{e.uniforms.uPixelSize=Ah,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uPixelSize;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz);
        transformed += normal * max(0.0, away * uPixelSize * 0.62 - ${t.toFixed(4)});`)})}const _d=40,yd=[1,.88,.77,.68,.6];class K1{constructor(){this.last=0,this.level=0,this.ceiling=0,this.good=0,this.poor=0,this.times=[],this.clock=0}get scale(){return yd[this.level]}due(t,e){const n=t-this.last;return e<=0||n<1e3/e-3?0:(this.last=t,n/1e3)}reset(){this.times.length=0,this.good=this.poor=0}judge(t,e){if(this.clock+=t,t>.5)return this.times.length=0,null;if(this.times.push(t),this.times.length<_d)return null;const n=[...this.times].sort((s,a)=>s-a)[Math.floor(_d*.6)]*e;if(this.times.length=0,n>1.28)return this.good=0,this.level<yd.length-1?(this.level++,this.ceiling=this.level,this.raised=this.clock,"scala"):++this.poor>=3?(this.poor=0,"meno"):null;this.poor=0,this.good++;const i=this.level<=this.ceiling&&this.clock-(this.raised??-1e9)<90?40:8;return this.level>0&&this.good>=i?(this.good=0,this.level--,"scala"):null}}function Md(r,t){if(t===Nm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Uc||t===If){let e=r.getIndex();if(e===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Uc)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Z1 extends Qs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new nw(e)}),this.register(function(e){return new iw(e)}),this.register(function(e){return new dw(e)}),this.register(function(e){return new fw(e)}),this.register(function(e){return new pw(e)}),this.register(function(e){return new rw(e)}),this.register(function(e){return new aw(e)}),this.register(function(e){return new ow(e)}),this.register(function(e){return new lw(e)}),this.register(function(e){return new ew(e)}),this.register(function(e){return new cw(e)}),this.register(function(e){return new sw(e)}),this.register(function(e){return new uw(e)}),this.register(function(e){return new hw(e)}),this.register(function(e){return new Q1(e)}),this.register(function(e){return new mw(e)}),this.register(function(e){return new gw(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ir.extractUrlBase(t);a=Ir.resolveURL(c,this.path)}else a=Ir.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new hp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Dp){try{a[ne.KHR_BINARY_GLTF]=new vw(t)}catch(u){i&&i(u);return}s=JSON.parse(a[ne.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Pw(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case ne.KHR_MATERIALS_UNLIT:a[u]=new tw;break;case ne.KHR_DRACO_MESH_COMPRESSION:a[u]=new xw(s,this.dracoLoader);break;case ne.KHR_TEXTURE_TRANSFORM:a[u]=new _w;break;case ne.KHR_MESH_QUANTIZATION:a[u]=new yw;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function J1(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const ne={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Q1{constructor(t){this.parser=t,this.name=ne.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new Mt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],sn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new up(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hc(h),c.distance=u;break;case"spot":c=new Gg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}}class tw{constructor(){this.name=ne.KHR_MATERIALS_UNLIT}getMaterialType(){return ii}extendParams(t,e,n){const i=[];t.color=new Mt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],sn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Re))}return Promise.all(i)}}class ew{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class nw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new it(o,o)}return Promise.all(s)}}class iw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class sw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class rw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Mt(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],sn)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Re)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class aw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class ow{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Mt().setRGB(o[0],o[1],o[2],sn),Promise.all(s)}}class lw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class cw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Mt().setRGB(o[0],o[1],o[2],sn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,Re)),Promise.all(s)}}class hw{constructor(t){this.parser=t,this.name=ne.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class uw{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class dw{constructor(t){this.parser=t,this.name=ne.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class fw{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}}class pw{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}}class mw{constructor(t){this.name=ne.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class gw{constructor(t){this.name=ne.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==yn.TRIANGLES&&c.mode!==yn.TRIANGLE_STRIP&&c.mode!==yn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const v=new Ht,g=new D,m=new Gn,M=new D(1,1,1),y=new H0(p.geometry,p.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&M.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,v.compose(g,m,M));for(const x in l)if(x==="_COLOR_0"){const S=l[x];y.instanceColor=new qi(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);Te.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Dp="glTF",gr=12,wd={JSON:1313821514,BIN:5130562};class vw{constructor(t){this.name=ne.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-gr,s=new DataView(t,gr);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===wd.JSON){const c=new Uint8Array(t,gr+a,o);this.content=n.decode(c)}else if(l===wd.BIN){const c=gr+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class xw{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ne.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Xc[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=Xc[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Us[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(d)},o,c,sn,f)})})}}class _w{constructor(){this.name=ne.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class yw{constructor(){this.name=ne.KHR_MESH_QUANTIZATION}}class Ip extends sa{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,v=p-c,g=-2*d+3*f,m=d-f,M=1-g,y=m-f+u;for(let x=0;x!==o;x++){const S=a[v+x+o],_=a[v+x+l]*h,T=a[p+x+o],R=a[p+x]*h;s[x]=M*S+y*_+g*T+m*R}return s}}const Mw=new Gn;class ww extends Ip{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Mw.fromArray(s).normalize().toArray(s),s}}const yn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sd={9728:nn,9729:De,9984:Tf,9985:Ka,9986:yr,9987:wn},bd={33071:Si,33648:lo,10497:ci},Al={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sw={CUBICSPLINE:void 0,LINEAR:Gr,STEP:Vr},Rl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bw(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),r.DefaultMaterial}function Oi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Fn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Tw(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Ew(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Aw(r){let t;const e=r.extensions&&r.extensions[ne.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Cl(e.attributes):t=r.indices+":"+Cl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Cl(r.targets[n]);return t}function Cl(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function qc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rw(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Cw=new Ht;class Pw{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new J1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Hg(this.options.manager):this.textureLoader=new qg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Oi(s,o,i),Fn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ne.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Ir.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=Al[i.type],o=Us[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new ve(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Al[i.type],c=Us[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(d&&d!==u){const m=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let y=e.cache.get(M);y||(v=new c(o,m*d,i.count*d/h),y=new Xf(v,d/h),e.cache.add(M,y)),g=new $r(y,l,f%d/h,p)}else o===null?v=new c(i.count*l):v=new c(o,f,i.count*l),g=new ve(v,l,p);if(i.sparse!==void 0){const m=Al.SCALAR,M=Us[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new M(a[1],y,i.sparse.count*m),_=new c(a[2],x,i.sparse.count*l);o!==null&&(g=new ve(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,R=S.length;T<R;T++){const w=S[T];if(g.setX(w,_[T*l]),l>=2&&g.setY(w,_[T*l+1]),l>=3&&g.setZ(w,_[T*l+2]),l>=4&&g.setW(w,_[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return h.magFilter=Sd[f.magFilter]||De,h.minFilter=Sd[f.minFilter]||wn,h.wrapS=bd[f.wrapS]||ci,h.wrapT=bd[f.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==De,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=i.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;e.isImageBitmapLoader===!0&&(p=function(v){const g=new Fe(v);g.needsUpdate=!0,f(g)}),e.load(Ir.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Fn(u,a),u.userData.mimeType=a.mimeType||Rw(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ne.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ne.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[ne.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new jf,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ia,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return tn}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},l=s.extensions||{},c=[];if(l[ne.KHR_MATERIALS_UNLIT]){const u=i[ne.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,e))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Mt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],sn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,Re)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=He);const h=s.alphaMode||Rl.OPAQUE;if(h===Rl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Rl.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ii&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new it(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==ii&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ii){const u=s.emissiveFactor;o.emissive=new Mt().setRGB(u[0],u[1],u[2],sn)}return s.emissiveTexture!==void 0&&a!==ii&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,Re)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),Fn(u,s),e.associations.set(u,{materials:t}),s.extensions&&Oi(i,u,s),u})}createUniqueName(t){const e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ne.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return Td(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],h=Aw(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ne.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Td(new ye,c,e),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?bw(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],g=a[d];let m;const M=c[d];if(g.mode===yn.TRIANGLES||g.mode===yn.TRIANGLE_STRIP||g.mode===yn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new O0(v,M):new se(v,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===yn.TRIANGLE_STRIP?m.geometry=Md(m.geometry,If):g.mode===yn.TRIANGLE_FAN&&(m.geometry=Md(m.geometry,Uc));else if(g.mode===yn.LINES)m=new mh(v,M);else if(g.mode===yn.LINE_STRIP)m=new Ao(v,M);else if(g.mode===yn.LINE_LOOP)m=new X0(v,M);else if(g.mode===yn.POINTS)m=new Kf(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ew(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),Fn(m,s),g.extensions&&Oi(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&Oi(i,u[0],s),u[0];const f=new Qe;s.extensions&&Oi(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new We(o0.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Co(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Fn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new Ht;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new fh(o,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let y=0,x=f.length;y<x;y++){const S=f[y],_=d[y],T=p[y],R=v[y],w=g[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const b=n._createAnimationTracks(S,_,T,R,w);if(b)for(let C=0;C<b.length;C++)m.push(b[C])}const M=new Ng(s,void 0,m);return Fn(M,i),M})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Cw)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Yf:c.length>1?h=new Qe:c.length===1?h=c[0]:h=new Te,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Fn(h,s),s.extensions&&Oi(n,h,s),s.matrix!==void 0){const u=new Ht;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Qe;n.name&&(s.name=i.createUniqueName(n.name)),Fn(s,n),n.extensions&&Oi(e,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Dn||f instanceof Fe)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,l=[];vi[s.path]===vi.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(vi[s.path]){case vi.weights:c=Xs;break;case vi.rotation:c=qs;break;case vi.translation:case vi.scale:c=$s;break;default:switch(n.itemSize){case 1:c=Xs;break;case 2:case 3:default:c=$s;break}break}const h=i.interpolation!==void 0?Sw[i.interpolation]:Gr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const p=new c(l[f]+"."+vi[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=qc(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof qs?ww:Ip;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Lw(r,t,e){const n=t.attributes,i=new Wn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const h=qc(Us[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new D,l=new D;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=qc(Us[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Xn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Td(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=Xc[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return oe.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oe.workingColorSpace}" not supported.`),Fn(r,t),Lw(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Tw(r,t.targets,e):r})}const Dw=""+new URL("class40-BsCv9fbD.glb",import.meta.url).href,Iw=[[-6.095,2.06],[-4.6,2.17],[-2.5,2.23],[-.5,2.235],[1.2,2.17],[2.6,2],[4.095,1.56],[5.1,1],[5.895,.222],[6.095,.05]],Nw=[[-6.095,1.06],[-3,1.12],[0,1.21],[3,1.33],[6.095,1.45]],Zr=r=>pn(Iw,r),$c=r=>pn(Nw,r),Ed=[-6.095,-4,-2,0,2,3.4,4.6,5.5,6.095],Uw=[...[...Ed].reverse().map(r=>[Zr(r),r]),...Ed.map(r=>[-Zr(r),r])],Np=6.5;function Yc(r){const[t,e]=Ot(r.heading);return Uw.map(([n,i])=>[r.x+t*i-e*n,r.z+e*i+t*n])}function Up(r,t,e){let n=-1/0,i=0,s=0,a=1/0,o=0,l=0;for(let c=0;c<r.length;c++){const h=r[c],u=r[(c+1)%r.length],f=u[0]-h[0],d=u[1]-h[1],p=Math.hypot(f,d)||1e-9,v=d/p,g=-f/p,m=(t-h[0])*v+(e-h[1])*g;m>n&&(n=m,i=v,s=g);const M=j(((t-h[0])*f+(e-h[1])*d)/(p*p),0,1),y=h[0]+f*M,x=h[1]+d*M,S=Math.hypot(t-y,e-x);S<a&&(a=S,o=y,l=x)}return n<=0?{d:n,nx:i,nz:s}:{d:a,nx:(t-o)/(a||1),nz:(e-l)/(a||1)}}function Fw(r,t){if(Math.hypot(r.x-t.x,r.z-t.z)>2*Np)return null;const e=Yc(r),n=Yc(t);let i=null;for(const[l,c,h]of[[e,n,1],[n,e,-1]])for(let u=0;u<l.length;u++){const f=l[u],d=l[(u+1)%l.length],p=Math.hypot(d[0]-f[0],d[1]-f[1]);if(p<1e-6)continue;const v=(d[1]-f[1])/p,g=-(d[0]-f[0])/p;let m=1/0;for(const M of c)m=Math.min(m,(M[0]-f[0])*v+(M[1]-f[1])*g);if(m>=0)return null;(!i||m>i.low)&&(i={low:m,nx:v*h,nz:g*h})}let s=0,a=0,o=0;for(const[l,c]of[[e,n],[n,e]])for(const h of c)Up(l,h[0],h[1]).d<.02&&(s+=h[0],a+=h[1],o++);return o||(s=(r.x+t.x)/2,a=(r.z+t.z)/2,o=1),{x:s/o,z:a/o,nx:i.nx,nz:i.nz,depth:-i.low}}const Ad=.085;function jc(r){const[e,n]=Ot(r.heading+r.leeway),i=r.speed*ae;return{x:r.x,z:r.z,im:1/5200,ii:1/(5200*12.19**2*Ad),vx:e*i+r.pushX,vz:n*i+r.pushZ,w:qt(r.yawRate),apply(s,a,o){const[l,c]=Ot(r.heading),h=(s*l+a*c)/5200,u=s/5200-l*h,f=a/5200-c*h;r.speed=Math.max(0,r.speed+h/ae),r.pushX+=u,r.pushZ+=f,r.yawRate=j(r.yawRate+zn(o/(5200*12.19**2*Ad)),-35,35),r.heelRate+=j(-(u*-c+f*l)*.35,-.6,.6)},move(s,a){r.x+=s,r.z+=a}}}function Fp(r,t,e,n,i){const s=e.x-r.x,a=e.z-r.z,o=e.x-t.x,l=e.z-t.z,c=t.vx-t.w*l-r.vx+r.w*a,h=t.vz+t.w*o-r.vz-r.w*s,u=(_,T)=>{const R=s*T-a*_,w=o*T-l*_;return r.im+t.im+R*R*r.ii+w*w*t.ii},f=c*e.nx+h*e.nz,d=r.im+t.im,p=Math.max(0,e.depth-.01)*.7;if(r.move(-e.nx*p*(r.im/d),-e.nz*p*(r.im/d)),t.move(e.nx*p*(t.im/d),e.nz*p*(t.im/d)),f>=0)return 0;const v=-(1+(f<-.4?n:0))*f/u(e.nx,e.nz),g=-e.nz,m=e.nx,M=c*g+h*m,y=j(-M/u(g,m),-i*v,i*v),x=e.nx*v+g*y,S=e.nz*v+m*y;return r.apply(-x,-S,-(s*S-a*x)),t.apply(x,S,o*S-l*x),v}function zw(r,t){const e=Fw(r,t);return e&&{...e,impulse:Fp(jc(r),jc(t),e,.12,.18)}}class Pl{constructor(t,{radius:e=1.4,mass:n=520,slack:i=1.2,heavy:s=!1,mark:a=null}={}){Object.assign(this,{anchor:{x:t.x,z:t.z},x:t.x,z:t.z,radius:e,mass:n,slack:i,heavy:s,mark:a}),this.vx=this.vz=0,this.w=0,this.yaw=0,this.y=0,this.vy=0,this.tiltX=this.tiltZ=0,this.rateX=this.rateZ=0,this.knock=0,this.lastHit=-1e9,this.water={y:0,ux:0,uz:0}}step(t,e,n,i){const{water:s}=this,[a,o]=Ot(n.dir),[l,c]=Ot(i.twd+180);e.particle(this.x,this.z,s);const h=e.heightAt(this.x,this.z),u=this.radius,f=this.heavy?.5:2.2,d=.004*i.tws**2*ae,p=this.x-this.anchor.x,v=this.z-this.anchor.z,g=Math.hypot(p,v),m=g>this.slack?(g-this.slack)*(this.heavy?.9:1.6)/g:0,M=s.ux+a*n.speed*ae,y=s.uz+o*n.speed*ae;if(this.vx+=((M-this.vx)*f+l*d*.4-p*m)*t,this.vz+=((y-this.vz)*f+c*d*.4-v*m)*t,g>this.slack){const b=(this.vx*p+this.vz*v)/g;if(b>0){const C=Math.min(1,t*1.5)*b/g;this.vx-=p*C,this.vz-=v*C}}this.x+=this.vx*t,this.z+=this.vz*t,this.vy+=((h-this.y)*(this.heavy?14:34)-this.vy*(this.heavy?4:5))*t,this.y+=this.vy*t;const x=(e.heightAt(this.x+u,this.z)-e.heightAt(this.x-u,this.z))/(2*u),S=(e.heightAt(this.x,this.z+u)-e.heightAt(this.x,this.z-u))/(2*u),_=this.heavy?5:11,T=this.heavy?1.6:1.5,R=-x*.8+l*d*.05+p*m*.12,w=-S*.8+c*d*.05+v*m*.12;this.rateX+=((R-this.tiltX)*_-this.rateX*T)*t,this.rateZ+=((w-this.tiltZ)*_-this.rateZ*T)*t,this.tiltX=j(this.tiltX+this.rateX*t,-1.2,1.2),this.tiltZ=j(this.tiltZ+this.rateZ*t,-1.2,1.2),this.w*=Math.exp(-t*(this.heavy?1.2:.5)),this.yaw+=this.w*t,this.knock*=Math.exp(-t*1.1)}collide(t){if(Math.hypot(t.x-this.x,t.z-this.z)>Np+this.radius)return null;const e=Up(Yc(t),this.x,this.z);if(e.d>this.radius)return null;const n={x:this.x-e.nx*Math.min(this.radius,Math.max(e.d,0)),z:this.z-e.nz*Math.min(this.radius,Math.max(e.d,0)),nx:e.nx,nz:e.nz,depth:this.radius-e.d},i=this,s={x:this.x,z:this.z,im:1/this.mass,ii:1/(.5*this.mass*this.radius**2),vx:this.vx,vz:this.vz,w:this.w,apply(o,l,c){i.vx+=o/i.mass,i.vz+=l/i.mass,i.w+=c/(.5*i.mass*i.radius**2);const h=i.heavy?.12:.55;i.rateX-=o/i.mass*h,i.rateZ-=l/i.mass*h},move(o,l){i.x+=o,i.z+=l}},a=Fp(jc(t),s,n,this.heavy?.1:.45,.25);return this.knock=Math.min(1,this.knock+a/2500),{...n,impulse:a}}}const Ne=20,Ue=64,xo=2.3,Jr=6.1,Kc=2*xo/Ne,zp=2*Jr/Ue,Ow=[[-2.7,1.3],[-1,1.27],[.8,1.08],[2,.74],[2.9,.3]],kw=[[-2.7,.62],[-1,.6],[.8,.46],[2,.24],[2.9,.01]],Ll=Float32Array.from({length:Ne},(r,t)=>-xo+(t+.5)*Kc),ki=Float32Array.from({length:Ue},(r,t)=>-Jr+(t+.5)*zp);function Bw(r,t){if(Math.abs(t)>Jr||Math.abs(r)>Zr(t))return null;if(t<-2.7&&Math.abs(r)<1.32)return .6;const e=$c(t)+.07*(1-(r/Zr(t))**2);if(t>2.9)return e;const n=pn(Ow,t);return Math.abs(r)<n?e+pn(kw,t)*Math.sqrt(1-(r/n)**4):e}class Hw{constructor(t){this.film=new Float32Array(Ne*Ue),this.wet=new Float32Array(Ne*Ue),this.flow=new Float32Array(Ne*Ue),this.floor=Float32Array.from({length:Ne*Ue},(n,i)=>Bw(Ll[i%Ne],ki[Math.floor(i/Ne)])??-9),this.level=new Float32Array(Ne*Ue),this.next=new Float32Array(Ne*Ue),this.line=[new Float32Array(Ue).fill(.12),new Float32Array(Ue).fill(.12)];const e=(n,i)=>{const s=new na(new Uint8Array(n*i*4),n,i);return s.minFilter=s.magFilter=De,s};this.map=e(Ne,Ue),this.sides=e(Ue,2),this.sides.minFilter=this.sides.magFilter=De,this.uniforms={uDeck:{value:this.map},uSides:{value:this.sides},uDeckTime:{value:0},uDeckDetail:{value:t},uDeckRun:{value:new it}},this.inverse=new Ht,this.p=new D,this.rail=[],this.dunk=0}#t(t,e){const n=Math.floor((t+xo)/Kc),i=Math.floor((e+Jr)/zp);return n<0||i<0||n>=Ne||i>=Ue?-1:i*Ne+n}add(t,e,n){const i=this.#t(t,e);i>=0&&this.floor[i]>-1&&(this.film[i]=Math.min(.14,this.film[i]+n))}wash(t){for(let e=0;e<Ue;e++)if(ki[e]>1.2)for(let n=0;n<Ne;n++)this.add(Ll[n],ki[e],.055*t*j((ki[e]-1.2)/2.5,0,1)*(.5+Math.random()))}catch(t,e,n,i){const s=this.p.set(t,e,n).applyMatrix4(this.inverse);if(Math.abs(s.x)>xo||Math.abs(s.z)>Jr)return!1;const a=this.#t(s.x,s.z);return a<0||this.floor[a]<-1||s.y>this.floor[a]+.05||s.y<this.floor[a]-.7?!1:(this.film[a]=Math.min(.14,this.film[a]+.004*i),!0)}update(t,e,n,i,s,a){if(n.updateMatrixWorld(),this.inverse.copy(n.matrixWorld).invert(),this.rail.length=0,t>0){const{film:c,wet:h,floor:u,level:f,flow:d}=this,p=Math.sin(qt(e.heel)),v=Math.sin(qt(e.pitch))+j((e.speed-(this.speed??e.speed))*.5,-.1,.1);this.speed=e.speed;let g=0;for(let S=0;S<Ue;S+=2)for(const _ of[1,-1]){const T=ki[S],R=Zr(T),w=this.p.set(_*R,$c(T),T).applyMatrix4(n.matrixWorld),b=i.heightAt(w.x+s.x,w.z+s.z)+Math.max(0,e.speed-4)*.012*(_*e.heel>0?1:0),C=b-w.y,I=this.line[_>0?0:1],F=j($c(T)+C/Math.max(.5,Math.cos(qt(e.heel)))+.1,-.4,2);for(const B of[S,S+1])I[B]=Math.max(F,I[B]-t*.035*(1+4*Math.max(0,I[B]-.5)));if(C>0){g=Math.max(g,C),this.rail.push([w.x,b,w.z,Math.min(1,C*4),_]);for(const B of[S,S+1])for(let O=0;O<3;O++)this.add(_*(R-.12-O*Kc),ki[B],Math.min(.1,C)*t*(5-O*1.5))}}this.dunk+=(g-this.dunk)*Math.min(1,t*4);const m=Math.max(.2,Math.cos(qt(e.heel)));for(let S=0;S<c.length;S++)f[S]=u[S]<-1?-9:(u[S]+c[S])*m-Ll[S%Ne]*p+ki[S/Ne|0]*v;this.next.set(c);const M=(S,_,T)=>{if(u[S]<-1&&u[_]<-1)return;const R=f[S]-f[_],w=R>0?S:_,b=R>0?_:S;if(c[w]<1e-5)return;const C=Math.min(1,Math.sqrt(Math.abs(R))*5.5*(.35+Math.sqrt(c[w])*5)*T),I=c[w]*.24*C;this.next[w]-=I,u[b]>-1&&(this.next[b]+=I),d[w]=Math.max(d[w],C)},y=t/.0167;for(let S=0;S<d.length;S++)d[S]*=Math.exp(-t*3);for(let S=0;S<Ue;S++)for(let _=0;_<Ne;_++){const T=S*Ne+_;_+1<Ne?M(T,T+1,y):u[T]>-1&&f[T]<f[T-1]&&(this.next[T]*=Math.exp(-t*4)),S+1<Ue?M(T,T+Ne,y):this.next[T]*=Math.exp(-t*4),S===0&&(this.next[T]*=Math.exp(-t*6))}c.set(this.next);const x=Math.exp(-t/40);for(let S=0;S<c.length;S++)c[S]=Math.max(0,c[S]-t*25e-5),h[S]=Math.max(h[S]*x,j(c[S]*900,0,1),a?.9:0),a&&Math.random()<t*.6&&(c[S]+=.0012);this.uniforms.uDeckTime.value+=t,this.uniforms.uDeckRun.value.set(p,-v)}const o=this.map.image.data,l=this.sides.image.data;for(let c=0;c<this.film.length;c++)o[c*4]=255*Math.sqrt(j(this.film[c]/.09,0,1)),o[c*4+1]=255*this.wet[c],o[c*4+2]=255*j(this.flow[c],0,1),o[c*4+3]=255;for(let c=0;c<2;c++)for(let h=0;h<Ue;h++)l[(c*Ue+h)*4]=255*j((this.line[c][h]+.5)/2.5,0,1);this.map.needsUpdate=this.sides.needsUpdate=!0}dispose(){this.map.dispose(),this.sides.dispose()}}const Zc=[63.1,52,40.5,28],Vw=[8.7,7.6,6.5,5.3],ge={trinchetta:{name:"Trinchetta",short:"Trinc.",area:30,arm:6,min:7,max:80,side:1,ideal:17,burst:60,drive:[[20,1],[60,1],[90,.85],[120,.55],[150,.3],[180,.2]]},solent:{name:"Solent",short:"Solent",area:50.4,arm:7.6,min:7,max:80,side:1,ideal:17,burst:46,drive:[[20,1],[60,1],[90,.85],[120,.55],[150,.3],[180,.2]]},code0:{name:"Code 0",short:"Code 0",area:79.9,arm:8.4,min:10,max:82,side:.95,ideal:24,burst:26,flying:!0,drive:[[32,0],[42,.55],[52,.95],[65,1.05],[95,1],[120,.7],[150,.42],[180,.3]]},gennaker:{name:"Gennaker",short:"Genn.",area:194.7,arm:9,min:12,max:85,side:.6,ideal:42,burst:28,flying:!0,drive:[[55,0],[68,.35],[80,.7],[95,.85],[120,.9],[150,.85],[180,.7]]}};function Rh(r,t){const e=Math.abs(r),n=ge[t];return{main:j(e-22,2,82),head:j(e-n.ideal,n.min,n.max)}}function Rd(r,t){const e=r-t;return e>0?.03+.97*Math.exp(-((e/16)**2)):.3+.7*Math.exp(-((e/28)**2))}function Cd(r,t){const e=r-t;return e>0?.06+.94*Math.exp(-((e/15)**2)):1+.18*(1-Math.exp(-((e/20)**2)))}const Ga=(r,t)=>ge[r].area*pn(ge[r].drive,Math.abs(t)),Gw=r=>pn([[0,0],[14,.6],[22,1],[50,1],[90,.72],[120,.4],[150,.18],[180,.06]],Math.abs(r)),Ww=r=>j(1-(r-16)/34,.56,1),Xw=(r,t=30)=>(1-.32*$i(22,32,r)*$i(75,125,Math.abs(t)))*pn([[0,1],[12,1],[16,.95],[20,.85],[25,.72],[30,.6],[36,.47],[45,.33]],r);function qw({reef:r,headsail:t,mainSheet:e,headSheet:n,headAvailable:i=1,awa:s,tws:a}){const o=Rh(s,t),l=Rd(e,o.main),c=Rd(n,o.head),h=Zc[r]*l+Ga(t,s)*c*i,u=Zc[0]+Math.max(Ga("solent",s),Ga("code0",s),Ga("gennaker",s));return{factor:j(h/(u*Xw(a,s)),0,1),mainEff:l,headEff:c,ideal:o}}function $w({reef:r,headsail:t,mainSheet:e,headSheet:n,headAvailable:i=1,awa:s,aws:a}){const o=Rh(s,t),l=ge[t];return .5*1.225*(a*ae)**2*1.6*Ww(a)*Gw(s)*(Zc[r]*Vw[r]*Cd(e,o.main)+l.area*l.arm*l.side*Cd(n,o.head)*i)}function Yw(r,t,e){const n=Math.abs(t),i=(o,l)=>e===o?l:0,s=pn([[5,88],[10,98],[16,112],[22,122],[28,135]],r)-i("gennaker",9);if(n>s&&n<172&&r<27+i("gennaker",2.5))return"gennaker";const a=pn([[4,48],[8,55],[12,66],[18,82],[22,96]],r)-i("code0",6);return n>a&&n<150&&r<21+i("code0",2)?"code0":r>(n<118?28:38)-i("trinchetta",2.5)?"trinchetta":"solent"}function Ch(r,t,e=null){const n=Math.abs(t),i=n<80?[17,22,30]:n<118?[20.5,25.5,33]:[29,36,42];let s=0;return i.forEach((a,o)=>{r>a+(e&&e.reef>o?-2.5:.5)&&(s=o+1)}),{reef:s,headsail:Yw(r,t,e?.headsail),ballast:n<125&&r>8.5?Math.sign(t)||1:0}}function Op(r,t){const e=Rh(r.awaSteady,r.headsail),n=j((Math.abs(r.heelSteady)-23.5)*1.5,0,22);r.mainSheet=ro(r.mainSheet,j(e.main+n,0,85),14*t),r.headSheet=ro(r.headSheet,e.head,14*t)}class kp{constructor(){this.hold=0}update(t,e,n,i,{allowFlying:s=!0,ballast:a=null}={}){this.hold-=t;const o=Ch(n,i,{reef:e.reefTarget,headsail:e.headsailTarget});ge[o.headsail].flying&&(!s||e.lost[o.headsail])&&(o.headsail="solent"),e.setBallast(a??o.ballast);const l=ge[e.headsailTarget].flying&&!ge[o.headsail].flying;this.hold>0&&!l||o.reef===e.reefTarget&&o.headsail===e.headsailTarget||(e.setReef(o.reef),e.setHeadsail(o.headsail),this.hold=22)}}const un=11,xn=5,vr=1/90;class Wa{constructor(t,e,n=.011){this.r=n,this.now=new Float32Array(un*3),this.old=new Float32Array(un*3),this.slack=0,this.ready=!1,this.carry=0;const i=[],s=new ye;for(let a=0;a<un-1;a++)for(let o=0;o<xn;o++){const l=a*xn+o,c=a*xn+(o+1)%xn;i.push(l,c,l+xn,c,c+xn,l+xn)}this.position=new ve(new Float32Array(un*xn*3),3).setUsage(hi),this.normal=new ve(new Float32Array(un*xn*3),3).setUsage(hi),s.setAttribute("position",this.position),s.setAttribute("normal",this.normal),s.setIndex(i),this.mesh=new se(s,j1(new tn({color:e,roughness:.9,side:He}),n)),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.u=new D,this.v=new D,this.d=new D}set(t,e,n,i,s){const a=this.now,o=this.old,l=(un-1)*3,c=Math.hypot(a[0]-t.x,a[1]-t.y,a[2]-t.z)>4||Math.hypot(a[l]-e.x,a[l+1]-e.y,a[l+2]-e.z)>4;if(!this.ready||c){for(let u=0;u<un;u++){const f=u/(un-1);for(const[d,p]of["x","y","z"].entries())a[u*3+d]=o[u*3+d]=t[p]+(e[p]-t[p])*f}this.ready=!0}this.slack+=(n-this.slack)*Math.min(1,s*5);const h=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)*(1.001+this.slack)/(un-1);for(this.carry=Math.min(this.carry+s,vr*4);this.carry>=vr;){this.carry-=vr;for(let u=1;u<un-1;u++)for(let f=0;f<3;f++){const d=u*3+f,p=(a[d]-o[d])*.985;o[d]=a[d],a[d]+=p+i[f]*vr*vr}for(let u=0;u<7;u++){a[0]=t.x,a[1]=t.y,a[2]=t.z,a[l]=e.x,a[l+1]=e.y,a[l+2]=e.z;for(let f=0;f<un-1;f++){const d=f*3,p=a[d+3]-a[d],v=a[d+4]-a[d+1],g=a[d+5]-a[d+2],m=Math.hypot(p,v,g)||1e-6;if(m<=h)continue;const M=(m-h)/m*.5;a[d]+=p*M,a[d+1]+=v*M,a[d+2]+=g*M,a[d+3]-=p*M,a[d+4]-=v*M,a[d+5]-=g*M}}}a[0]=t.x,a[1]=t.y,a[2]=t.z,a[l]=e.x,a[l+1]=e.y,a[l+2]=e.z,this.#t()}#t(){const t=this.now,e=this.position.array,n=this.normal.array,{u:i,v:s,d:a}=this;for(let o=0;o<un;o++){const l=Math.max(0,o-1)*3,c=Math.min(un-1,o+1)*3;a.set(t[c]-t[l],t[c+1]-t[l+1],t[c+2]-t[l+2]).normalize(),i.set(0,1,0),Math.abs(a.y)>.95&&i.set(1,0,0),i.addScaledVector(a,-i.dot(a)).normalize(),s.crossVectors(a,i);for(let h=0;h<xn;h++){const u=h/xn*Math.PI*2,f=Math.cos(u),d=Math.sin(u),p=(o*xn+h)*3,v=i.x*f+s.x*d,g=i.y*f+s.y*d,m=i.z*f+s.z*d;n[p]=v,n[p+1]=g,n[p+2]=m,e[p]=t[o*3]+v*this.r,e[p+1]=t[o*3+1]+g*this.r,e[p+2]=t[o*3+2]+m*this.r}}this.position.needsUpdate=this.normal.needsUpdate=!0}}const Ss={tack:[0,2.55,.42],luff:16,chord:[[0,5.45],[.25,5.2],[.5,4.5],[.75,3.45],[.92,2.55],[1,1.9]],twist:13,depth:.105},Jc=[0,.17,.34,.52],Dl={solent:{tack:[0,1.66,5.5],head:[0,17.1,.78],chord:[[0,5],[.3,3.75],[.7,1.75],[1,.3]],twist:12,depth:.12,bow:0},trinchetta:{tack:[0,1.62,4.75],head:[0,13.6,.8],chord:[[0,3.75],[.5,2.05],[1,.2]],twist:10,depth:.1,bow:0},code0:{tack:[0,1.75,7.9],head:[0,18,.9],chord:[[0,7.9],[.3,6.5],[.65,3.7],[.9,1.3],[1,.25]],twist:13,depth:.135,bow:.12},gennaker:{tack:[0,1.75,7.9],head:[0,18.2,.9],chord:[[0,8.4],[.25,9],[.55,7.9],[.8,4.9],[.94,2.2],[1,.4]],twist:20,depth:.235,bow:1.1}},jw=[.1,.27,.44,.61,.77,.9],Il=new Map;function Pd(r){const t=JSON.stringify(r);if(!Il.has(t)){const e=Bp(r);e.userData.shared=!0,Il.set(t,e)}return Il.get(t)}function Bp({color:r,text:t,accent:e,reefs:n,battens:i,radial:s,mirror:a,relief:o,width:l=1024}){const c=document.createElement("canvas"),h=512,u=1024,f=l/512;c.width=l,c.height=l*2;const d=c.getContext("2d"),p=Ri(s?5:3);d.scale(f,f);const v=S=>u*(1-S),g=new Mt(r),m=S=>`#${g.clone().multiplyScalar(S).getHexString()}`;d.fillStyle=o?"#808080":r,d.fillRect(0,0,h,u);const M=(S,_,T)=>{d.beginPath(),S.forEach(([R,w],b)=>b?d.lineTo(R,w):d.moveTo(R,w)),d.lineWidth=_,d.strokeStyle=T,d.stroke()},y=(S,_,T=24)=>Array.from({length:T+1},(R,w)=>[h*w/T,v(S)-Math.sin(Math.PI*w/T)*_]);if(s){const S=(_,T,R,w,b,C)=>{for(let I=0;I<b;I++){const F=R+(w-R)*I/b,B=R+(w-R)*(I+1)/b,O=U=>[_+Math.cos(U)*C,v(T)-Math.sin(U)*C];o||(d.beginPath(),d.moveTo(_,v(T)),d.lineTo(...O(F)),d.lineTo(...O(B)),d.fillStyle=e&&I%4===1?e:m(.94+.1*p()),d.fill()),M([[_,v(T)],O(F)],o?2.6:1.3,o?"rgba(255,255,255,.35)":"rgba(30,20,15,.30)")}};d.save(),d.beginPath(),d.rect(0,v(.46),h,u),d.clip(),S(0,0,.02,Math.PI/2,11,560),d.restore(),d.save(),d.beginPath(),d.moveTo(h,v(0)),d.lineTo(h,v(.46)),d.lineTo(h*.5,v(.46)),d.lineTo(h*.5,v(.22)),d.lineTo(0,v(0)),d.clip(),S(h,0,Math.PI/2,Math.PI-.02,11,620),d.restore(),d.save(),d.beginPath(),d.rect(0,0,h,v(.46)),d.clip();for(let _=0;_<12;_++){const T=h*_/12,R=h*(_+1)/12;o||(d.fillStyle=e&&_%4===2?e:m(.95+.09*p()),d.fillRect(T,0,R-T,v(.46))),M([[T,0],[T,v(.46)]],o?2.6:1.3,o?"rgba(255,255,255,.35)":"rgba(30,20,15,.30)")}d.restore(),M(y(.46,0),o?3:1.6,o?"rgba(255,255,255,.4)":"rgba(30,20,15,.35)")}else{if(!o){for(let _=0;_<11;_++)d.fillStyle=`rgba(${_%2?"120,128,132":"255,255,250"},${.05+p()*.05})`,d.fillRect(0,v((_+1)/11),h,u/11);const S=[[0,0],[h,0],[h*.5,1]];for(let _=0;_<210;_++){const[T,R]=[S[_%3],S[(_+1)%3]],w=p(),b=(p()-.5)*120,C=T[0]+(p()-.5)*26,I=R[0]+(p()-.5)*26;d.beginPath(),d.moveTo(C,v(T[1])),d.quadraticCurveTo((C+I)/2+b+(w-.5)*260,v((T[1]+R[1])/2+(w-.5)*.5),I,v(R[1])),d.lineWidth=.5+p()*.5,d.strokeStyle=`rgba(46,54,60,${.04+p()*.07})`,d.stroke()}}e&&!o&&(d.fillStyle=e,d.beginPath(),d.moveTo(0,0),d.lineTo(h,0),d.lineTo(h,120),d.quadraticCurveTo(h*.5,150,0,215),d.fill(),d.globalAlpha=.5,d.beginPath(),d.moveTo(0,232),d.quadraticCurveTo(h*.5,165,h,134),d.lineTo(h,142),d.quadraticCurveTo(h*.5,176,0,246),d.fill(),d.globalAlpha=1);for(let S=1;S<11;S++)M(y(S/11,14),o?5:2.6,o?"rgba(255,255,255,.30)":"rgba(60,70,78,.16)"),o||(M(y(S/11+.0016,14),.5,"rgba(60,70,78,.38)"),M(y(S/11-.0016,14),.5,"rgba(60,70,78,.38)"));for(const[S,_,T]of[[0,0,1],[h,0,-1],[0,1,1],[h,1,-1]])for(let R=0;R<6;R++){const w=30+R*21;d.beginPath(),d.moveTo(S,v(_)),d.lineTo(S+T*w,v(_)),d.quadraticCurveTo(S+T*w*.82,v(_)+(_?1:-1)*w*1.2,S,v(_)+(_?1:-1)*w*1.7),d.closePath(),d.fillStyle=o?"rgba(255,255,255,.07)":"rgba(70,78,82,.055)",d.fill(),d.lineWidth=.7,d.strokeStyle=o?"rgba(255,255,255,.18)":"rgba(50,60,66,.30)",d.stroke()}if(i)for(const S of jw)M(y(S,0),o?9:8,o?"rgba(255,255,255,.55)":"rgba(235,238,238,.55)"),o||(M(y(S+.0042,0),.7,"rgba(40,50,58,.5)"),M(y(S-.0042,0),.7,"rgba(40,50,58,.5)"));if(!o)for(const S of i?[.35,.56,.76]:[.28,.52,.74])M(y(S,0),3,"rgba(22,30,38,.72)");o||(M([[h-2,0],[h-2,u]],4,"rgba(60,70,76,.35)"),M([[2,0],[2,u]],5,"rgba(60,70,76,.45)"),M([[0,u-2],[h,u-2]],4,"rgba(60,70,76,.3)"))}if(n)for(const S of Jc.slice(1)){M(y(S,0),o?6:5,o?"rgba(255,255,255,.2)":"rgba(96,104,108,.28)");for(const _ of[10,h-10])d.beginPath(),d.arc(_,v(S),7,0,7),d.fillStyle=o?"#c0c0c0":"#3a4248",d.fill(),o||(d.beginPath(),d.arc(_,v(S),3.6,0,7),d.fillStyle="#c8cdd0",d.fill());for(let _=1;_<6;_++)d.beginPath(),d.arc(h*_/6,v(S),2.4,0,7),d.fillStyle=o?"#b0b0b0":"rgba(40,48,54,.8)",d.fill()}if(o)for(let S=0;S<46;S++){const _=p()<.5,T=_?0:h,R=p(),w=70+p()*190,b=(p()-.5)*120,C=d.createLinearGradient(T,0,T+(_?w:-w),0);C.addColorStop(0,`rgba(${p()<.5?"255,255,255":"0,0,0"},.13)`),C.addColorStop(1,"rgba(128,128,128,0)"),d.beginPath(),d.moveTo(T,v(R)),d.lineTo(T+(_?w:-w),v(R)+b),d.lineWidth=5+p()*13,d.strokeStyle=C,d.stroke()}if(t&&!o){d.save(),d.translate(256,462),a&&d.scale(-1,1),d.fillStyle="rgba(16,24,32,.94)",d.textAlign="center",d.textBaseline="middle",d.font='700 108px "Barlow Condensed", Arial, sans-serif';const[S,_]=t.split(" ");d.fillText(S,0,-52),d.fillText(_,0,56),d.restore()}const x=new ts(c);return o||(x.colorSpace=Re),x.anisotropy=8,x}class Nl{constructor(t,e,n,i,s=.58,a=.34){this.rows=e,this.cols=n;const o=(e+1)*(n+1),l=new Float32Array(o*2),c=[];for(let h=0,u=0;h<=e;h++)for(let f=0;f<=n;f++,u++)l[u*2]=f/n,l[u*2+1]=h/e;for(let h=0;h<e;h++)for(let u=0;u<n;u++){const f=h*(n+1)+u,d=f+n+1;c.push(f,f+1,d,f+1,d+1,d)}this.geometry=new ye,this.position=new ve(new Float32Array(o*3),3).setUsage(hi),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("uv",new ve(l,2)),this.geometry.setIndex(c),this.group=new Qe,this.materials=[Hn,qe].map((h,u)=>Y1(new tn({map:i[u],bumpMap:i[2],bumpScale:u?-2.2:2.2,side:h,roughness:s,metalness:0,shadowSide:He}),a)),this.materials.forEach((h,u)=>{const f=new se(this.geometry,h);f.castShadow=u===0,f.receiveShadow=!0,f.frustumCulled=!1,this.group.add(f)}),t.add(this.group)}write(t,{lee:e,luffing:n,time:i,v0:s=0,limit:a,flutter:o=0}){const l=this.position.array,c=this.geometry.attributes.uv.array;let h=0;for(let u=0;u<=this.rows;u++){const f=u/this.rows,d=t(f),p=Math.cos(d.angle),v=Math.sin(d.angle);for(let g=0;g<=this.cols;g++,h++){const m=g/this.cols,M=Math.sin(Math.PI*Math.pow(m,.78))*d.depth*d.chord*(1-n*.85),y=n*Math.sin(i*15-m*9+f*6)*.085*d.chord*Math.pow(m,.6)+Math.sin(i*4.2+f*5-m*4)*.008*d.chord*m+o*Math.sin(i*27+f*23-m*15)*.011*d.chord*m**5,x=M+y,S=m*d.chord;l[h*3]=d.x+v*S+e*p*x,l[h*3+1]=d.y+(d.rise??0)*m;const _=d.z-p*S+e*v*x;l[h*3+2]=a?a(l[h*3]*Math.sign(e),_):_,c[h*2+1]=Le(s,1,f)}}this.position.needsUpdate=!0,s!==this.v0&&(this.v0=s,this.geometry.attributes.uv.needsUpdate=!0),this.#t()}#t(){const{rows:t,cols:e}=this,n=this.position.array,i=e+1,s=this.geometry.attributes.normal??this.geometry.setAttribute("normal",new ve(new Float32Array(n.length),3).setUsage(hi)).attributes.normal,a=s.array;for(let o=0,l=0;o<=t;o++)for(let c=0;c<=e;c++,l+=3){const h=c<e?l+3:l,u=c>0?l-3:l,f=o<t?l+i*3:l,d=o>0?l-i*3:l,p=n[h]-n[u],v=n[h+1]-n[u+1],g=n[h+2]-n[u+2],m=n[f]-n[d],M=n[f+1]-n[d+1],y=n[f+2]-n[d+2],x=v*y-g*M,S=g*m-p*y,_=p*M-v*m,T=1/(Math.hypot(x,S,_)||1);a[l]=x*T,a[l+1]=S*T,a[l+2]=_*T}s.needsUpdate=!0}point(t,e,n){const i=(t*(this.cols+1)+e)*3,s=this.position.array;return n.set(s[i],s[i+1],s[i+2])}dispose(){this.geometry.dispose(),this.materials.forEach(t=>{t.map.userData.shared||t.map.dispose(),t.dispose()})}}function Kw(r,t){const e=.5-.42*r+Math.max(0,r-1.2)*1.6,n=t-e;return r<0||n<-.15?t:e-.15*Math.exp(-Math.max(0,n+.15)/.15)}class Zw{constructor(t,e,{color:n="#e8743b",number:i="ITA 40",detail:s=!0}={}){this.boom=e,this.group=new Qe,t.add(this.group);const a=s?1:.45,o=(d,p)=>[Math.round(d*a),Math.round(p*a)],l=s?1024:512,c=({color:d,accent:p,text:v,...g})=>{const m=M=>(v||p?Bp:Pd)({color:d,accent:p,text:v,...g,width:l,mirror:M});return[m(!1),m(!0),Pd({...g,color:"#808080",width:512,relief:!0})]},h=`#${new Mt(n).lerp(new Mt(16777215),.82).getHexString()}`;this.main=new Nl(this.group,...o(30,18),c({color:"#dedfd9",text:i,accent:n,reefs:!0,battens:!0})),this.head=new Nl(this.group,...o(28,16),c({color:"#dadcd7"})),this.kite=new Nl(this.group,...o(28,24),c({color:n,accent:h,radial:!0}),.66,.62),this.furled=new se(new Zi(.05,.085,1,8),new tn({color:14211798,roughness:.8}));const u=new D(...Dl.solent.tack),f=new D(...Dl.solent.head);this.furled.position.addVectors(u,f).multiplyScalar(.5),this.furled.quaternion.setFromUnitVectors(new D(0,1,0),f.clone().sub(u).normalize()),this.furled.scale.y=u.distanceTo(f),this.furled.castShadow=!0,this.group.add(this.furled),this.mainLine=new Wa(this.group,14179124),this.headLine=new Wa(this.group,15262415),this.kiteLine=new Wa(this.group,4165560),s&&(this.lazyLine=new Wa(this.group,15262415)),this.lee=1,this.luffMain=0,this.luffHead=0,this.swing=null,this.swingRate=0,this.mainLee=1,this.gust=0,this.force=[0,-9.8,0],this.tmp=[new D,new D,new D],s&&this.#t()}#t(){this.telltales=[];for(const t of[.2,.45,.7])for(const e of[1,-1]){const n=new ye().setAttribute("position",new ve(new Float32Array(21),3)),i=new Ao(n,new ia({color:e>0?13639712:1089616}));i.frustumCulled=!1,this.group.add(i),this.telltales.push({line:i,v:t,side:e})}}update(t,e,n){const i=Math.sign(t.awa||1);this.lee+=(i-this.lee)*Math.min(1,n*2.4);const s=this.lee,a=(w,b)=>j((w-b-4)/18,0,1),o=Math.abs(t.awa)<16?1:0,l=Math.min(1,n*4);this.luffMain+=(Math.max(o,a(t.mainSheet,t.idealMain))-this.luffMain)*l,this.luffHead+=(Math.max(o,a(t.headSheet,t.idealHead))-this.luffHead)*l;const c=Math.min(t.mainSheet,Math.max(2,Math.abs(t.awa)-2)),h=Math.min(t.headSheet,Math.max(5,Math.abs(t.awa)-2)),u=Jc[t.reef],f=Jc[t.reefTarget>t.reef?t.reef+1:Math.max(0,t.reef-1)],d=t.reefTimer>0?1-t.reefTimer/9:0,p=Le(u,f,t.reef===t.reefTarget?0:d),v=qt(Math.min(c,66)),g=this.#e(t,v,n),m=Math.min(qt(Ss.twist+c*.06+this.gust*5),qt(74)-v);this.main.write(w=>{const b=Le(p,1,w);return{x:0,y:Ss.tack[1]+(b-p)*Ss.luff,z:Ss.tack[2],chord:ao(Ss.chord,b),angle:g+m*w*this.mainLee,depth:Ss.depth*(.8+.5*w)*(1+this.gust*.12),rise:0}},{lee:this.mainLee,luffing:this.luffMain,time:e,v0:p,limit:Kw,flutter:this.gust}),this.boom.rotation.y=-g;const M=!!ge[t.headsail].flying,y=t.headsail==="gennaker",x=M?this.kite:this.head,S=Dl[t.headsail],_=t.headAvailable;this.kite.group.visible=this.kiteLine.mesh.visible=M&&_>.03,this.head.group.visible=this.headLine.mesh.visible=!M&&_>.03,this.furled.visible=t.headsail!=="solent"||_<.6;const T=qt(h),R=qt(S.twist);_>.03&&x.write(w=>{const b=w*_,C=S.bow*Math.sin(Math.PI*Math.min(1,b*1.05));return{x:Le(S.tack[0],S.head[0],b)-s*C*.55,y:Le(S.tack[1],S.head[1],b),z:Le(S.tack[2],S.head[2],b)+C*.75,chord:ao(S.chord,w)*(.35+.65*_),angle:(T+(R+this.gust*.08)*w)*s,depth:S.depth*(y?1-w*.25:1)*(1+this.gust*(y?.16:.1)),rise:y?.5*(1-w):.12*(1-w)}},{lee:s,luffing:this.luffHead,time:e,flutter:this.gust*(y?1.8:1)}),this.#n(t,x,M,s,g,e,n),this.#i(t,e,s,M||_<.9)}#e(t,e,n){const i=Math.sign(t.awa||1);this.swing===null&&(this.swing=e*i,this.mainLee=i,this.aws=t.aws);const s=Math.max(1,Math.ceil(n/.012)),a=n/s;for(let l=0;l<s;l++){const c=i*(1.5+(t.aws*.17)**2*.55)*(Math.abs(t.awa)<10?Math.abs(t.awa)/10:1),h=Math.sin(qt(t.heel))*3.2;if(this.swingRate+=(c+h-this.swingRate*1.1)*a,this.swing+=this.swingRate*a,Math.abs(this.swing)>e){const u=Math.abs(this.swingRate),f=Math.sign(this.swing);this.swingRate*f>0&&(this.swingRate*=u>.7?-.24:0);const d=Math.abs(this.swing)-e;this.swing-=f*Math.min(d,Math.max(d*9*a,a*.9)),u>1.1&&(this.snatch=Math.max(this.snatch??0,Math.min(1,u/4)))}}const o=Math.abs(this.swing)>.1||Math.abs(t.awa)>25?i:Math.sin(i*1.2);return this.mainLee+=(o-this.mainLee)*Math.min(1,n*5.5),this.aws+=(t.aws-this.aws)*Math.min(1,n/6),this.gust+=(j((t.aws-this.aws)/Math.max(4,this.aws*.16),0,1)-this.gust)*Math.min(1,n*3),this.swing}#n(t,e,n,i,s,a,o){const[l,c]=this.tmp,h=qt(t.heel),u=qt(t.awa),f=(t.aws*.5144)**2*.055,d=f*(1+.45*Math.sin(a*7.3)+.3*Math.sin(a*12.1+1)),p=this.force;p[0]=Math.sin(h)*9.8+Math.sin(u)*d,p[1]=-Math.cos(h)*9.8+Math.sin(a*9)*f*.3,p[2]=-Math.cos(u)*d;const v=4.7;l.set(Math.sin(s)*v,2.3,.44-Math.cos(s)*v),c.set(j(l.x,-1.25,1.25),.8,-4.95);const g=j((qt(Math.min(t.mainSheet,66))-Math.abs(this.swing))*.5,0,.35);this.mainLine.set(l,c,g+this.luffMain*.05,p,o),e.point(0,e.cols,l),c.set(i*(n?1.95:1.5),1.2,n?-4.3:Math.min(.4,l.z-.6)),(n?this.kiteLine:this.headLine).set(l,c,this.luffHead*.12+Math.max(0,1-Math.abs(i))*.25,p,o),this.lazyLine&&(this.lazyLine.mesh.visible=!n&&t.headAvailable>.5,this.lazyLine.mesh.visible&&(c.set(-i*1.36,1.36,.5),this.lazyLine.set(l,c,.1,p,o)))}#i(t,e,n,i){if(!this.telltales)return;const s=t.headSheet-t.idealHead,[a,o,l]=this.tmp,c=this.head;for(const{line:h,v:u,side:f}of this.telltales){if(h.visible=!i,i)continue;const d=Math.round(u*c.rows);c.point(d,1,a),c.point(d,3,o),o.sub(a).normalize(),l.set(o.z,0,-o.x).normalize(),Math.sign(l.x)!==f&&l.negate();const p=f!==Math.sign(n),v=j(p?(s-4)/10:(-s-8)/16,0,1),g=h.geometry.attributes.position;for(let m=0;m<7;m++){const M=m*.07,y=v*Math.sin(e*19-m*1.3+u*9)*.16*m/6;g.setXYZ(m,a.x+o.x*M*(1-v*.55)+l.x*.035,a.y+y+v*M*.75,a.z+o.z*M*(1-v*.55)+l.z*.035)}g.needsUpdate=!0}}dispose(){[this.main,this.head,this.kite].forEach(t=>t.dispose())}}const Jw=["BASE","DETAIL","BOOM","RUDDER_PORT","RUDDER_STARBOARD","BASE_HULL","HELM","CREW","DISPLAY"];async function Qw(r){if(r.startsWith("data:"))return Uint8Array.from(atob(r.slice(r.indexOf(",")+1)),e=>e.charCodeAt(0)).buffer;const t=await fetch(r);if(!t.ok)throw new Error(`Modello 3D non trovato (HTTP ${t.status}).`);return t.arrayBuffer()}async function tS(r=Dw){const e=(await new Z1().parseAsync(await Qw(r),"")).scene,n=Jw.filter(s=>!e.getObjectByName(s));if(n.length)throw new Error(`Modello 3D incompleto: mancano ${n.join(", ")}.`);const i=new Wn().setFromObject(e.getObjectByName("BASE_HULL")).getSize(new D);if(Math.abs(i.z-12.19)>.1||i.x>4.55)throw new Error(`Scafo fuori misura: ${i.z.toFixed(2)} × ${i.x.toFixed(2)} m.`);return e.traverse(s=>{s.isMesh&&(s.castShadow=s.receiveShadow=!0,s.material.userData.shared||Wc(s.material),s.geometry.userData.shared=s.material.userData.shared=!0,(s.material.name==="wire"||s.material.name==="glass")&&(s.receiveShadow=!1))}),e}function eS({color:r,name:t,number:e,width:n=2048}){const i=document.createElement("canvas");i.width=n,i.height=n/2;const s=i.getContext("2d"),a=n/2048,o=512,l=new Mt(r),c=u=>`#${u.getHexString()}`;s.scale(a,a);for(const u of[!0,!1]){s.save(),s.translate(0,u?0:o),s.beginPath(),s.rect(0,0,2048,o),s.clip();const f=p=>o-(p+.5)/2*o;s.fillStyle="#f1f1ed",s.fillRect(0,0,2048,o),s.fillStyle=c(l),s.beginPath(),s.moveTo(0,f(.2)),s.lineTo(0,f(1.6)),s.lineTo(560,f(1.6)),s.lineTo(900,f(.2)),s.fill(),s.globalAlpha=.45,s.beginPath(),s.moveTo(930,f(.2)),s.lineTo(590,f(1.6)),s.lineTo(640,f(1.6)),s.lineTo(980,f(.2)),s.fill(),s.globalAlpha=1,s.fillStyle=c(l.clone().multiplyScalar(.55)),s.fillRect(1900,0,148,o),s.fillStyle="#20262c",s.fillRect(0,f(.16),2048,f(.1)-f(.16)),s.fillStyle="#39424a",s.fillRect(0,f(.1),2048,o);const d=(p,v,g,m,M)=>{s.save(),s.translate(v,f(.72)),u&&s.scale(-1,1),s.fillStyle=m,s.textAlign="center",s.textBaseline="middle",s.font=`700 ${g}px "Barlow Condensed", Arial, sans-serif`,"letterSpacing"in s&&(s.letterSpacing=M),s.fillText(p,0,0),s.restore()};d(t.toUpperCase(),1330,108,"#1b242c","10px"),d(e,330,120,"#ffffff","4px"),s.restore()}const h=new ts(i);return h.colorSpace=Re,h.anisotropy=8,h.flipY=!1,h}class Ph{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.width=768,this.canvas.height=160,this.texture=new ts(this.canvas),this.texture.colorSpace=Re,this.texture.anisotropy=4,this.panels=new Qe,this.timer=0;for(let e=0;e<3;e++){const n=new Ci(.256,.156),i=n.attributes.uv;for(let a=0;a<4;a++)i.setX(a,(e+i.getX(a))/3);const s=new se(n,Ph.material(this.texture));s.position.set(.3-e*.3,0,-.0225),s.rotation.y=Math.PI,this.panels.add(s)}t.add(this.panels)}static material(t){return new tn({color:329480,emissive:16777215,emissiveMap:t,roughness:.12})}update(t,e,n){if(this.panels.children.forEach(o=>{o.material.emissiveIntensity=n?.22:1.1}),(this.timer-=e)>0)return;this.timer=.5;const i=this.canvas.getContext("2d"),s=(o,l)=>o.toFixed(l).replace(".",",");i.fillStyle="#05080a",i.fillRect(0,0,768,160),i.textAlign="center";const a=t.steady??t;[["SOG",s(a.sog??t.sog,1),"#f2f6f7"],["TWA",`${Math.round(Math.abs(a.twa??t.twa))}°`,t.twa>0?"#4be08a":"#ff6b5c"],["TWS",s(a.tws??t.tws??0,1),"#ffd479"]].forEach(([o,l,c],h)=>{i.fillStyle="#8fa3ae",i.font='600 30px "Barlow Condensed", Arial, sans-serif',i.fillText(o,128+h*256,34),i.fillStyle=c,i.font='700 116px "Barlow Condensed", Arial, sans-serif',i.fillText(l,128+h*256,140)}),this.texture.needsUpdate=!0}dispose(){this.texture.dispose()}}class Nr{constructor(t,e,{color:n=15234107,name:i="Ocean Master",sail:s="ITA 40",player:a=!1,detail:o=null}={}){this.player=a,this.root=new Qe,this.root.rotation.order="YXZ",this.model=e.clone(!0),this.water=a&&o?new Hw(o):null;const l=new Map;this.airs=[],this.root.add(this.model);const c=eS({color:n,name:i,number:s,width:a?2048:1024});this.model.traverse(h=>{if(!h.isMesh)return;const u=h.material.name,f=this.water&&["BASE","DETAIL"].includes(h.parent?.name)&&u!=="wire"&&u!=="glass";if(f&&!["hull","accent","suit"].includes(u)){if(!l.has(u)){const d=Wc(h.material.clone(),this.water.uniforms);d.userData.shared=!1,l.set(u,d)}h.material=l.get(u)}(u==="hull"||u==="accent"||u==="suit")&&(h.material=Wc(h.material.clone(),f?this.water.uniforms:null),u==="accent"&&this.airs.push(h.material.userData.air.uAir.value),h.material.userData.shared=!1,u==="hull"?(h.material.map=c,h.material.color.set(16777215)):h.material.color.set(u==="suit"?a?14239787:3108751:n)),!a&&h.parent?.name==="DETAIL"&&(h.castShadow=!1)}),this.texture=c,this.detail=this.model.getObjectByName("DETAIL"),this.rudders=["RUDDER_PORT","RUDDER_STARBOARD"].map(h=>this.model.getObjectByName(h)),this.rudderRest=this.rudders.map(h=>h.quaternion.clone()),this.sails=new Zw(this.root,this.model.getObjectByName("BOOM"),{color:`#${new Mt(n).getHexString()}`,number:s,detail:a}),this.helmsman=this.model.getObjectByName("HELM"),this.mate=this.model.getObjectByName("CREW"),a&&(this.displays=new Ph(this.model.getObjectByName("DISPLAY"))),this.helmSide=1,this.bodies=[{a:0,b:0,va:0,vb:0,k:34},{a:0,b:0,va:0,vb:0,k:22}],this.dip=0,this.dipRate=0,this.seen={heel:0,pitch:0,speed:0},this.#t(),this.root.traverse(h=>{h.parent!==this.detail&&h.layers.enable(Do)}),t.add(this.root),this.scene=t}#t(){const t=Nr.glow??=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const i=n.getContext("2d"),s=i.createRadialGradient(32,32,1,32,32,31);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new ts(n)})();this.lights=new Qe;const e=(n,i,s,a,o)=>{const l=new F0(new qf({map:t,color:n,blending:oo,depthWrite:!1,transparent:!0}));l.position.set(i,s,a),l.scale.setScalar(o),this.lights.add(l)};if(e(16724e3,.2,2.1,6,.9),e(2162544,-.2,2.1,6,.9),e(16777215,0,1.75,-6.1,.9),this.player){const n=new Hc(16756848,1.6,7,1.8);n.position.set(0,2.1,-2.6),this.lights.add(n);const i=new Hc(14674175,3.5,14,1.6);i.position.set(0,9,1.2),this.lights.add(i)}this.lights.visible=!1,this.root.add(this.lights)}setNight(t){this.lights.visible=t}#e(t,e,n){if(n<=0)return;const{seen:i}=this,s=t.heelRate??0,a=qt(e.pitch-i.pitch)/n,o=j((t.speed-i.speed)/n,-12,12),l=t.sea?.heaveRate??0,c=j((l-(i.lift??l))/n,-14,14);Object.assign(i,{pitch:e.pitch,speed:t.speed,lift:l});for(const h of this.bodies){const u=Math.min(n,.04);h.va+=(-h.a*h.k-h.va*5.5+j(a,-2,2)*5-o*.35-j(c,-6,6)*.12)*u,h.vb+=(-h.b*h.k-h.vb*5.5-j(s,-2,2)*6)*u,h.a=j(h.a+h.va*u,-.32,.32),h.b=j(h.b+h.vb*u,-.32,.32)}this.dipRate+=(-this.dip*90-this.dipRate*13+j(c,0,10)*.9)*Math.min(n,.04),this.dip=j(this.dip+this.dipRate*Math.min(n,.04),0,.12)}knock(t){for(const e of this.bodies)e.va+=t*2.2,e.vb+=(Math.random()-.5)*t*3;this.dipRate+=t*.6}update(t,e,n,i,s,a){this.root.position.set(t.x-Vt.x,e.heave,t.z-Vt.z),this.root.rotation.set(-qt(e.pitch),Math.PI-qt(t.heading),-qt(t.heel));const o=t.rudder*qt(24),l=Nr.axis??=new D(0,1,0),c=Nr.q??=new Gn;this.rudders.forEach((x,S)=>x.quaternion.copy(this.rudderRest[S]).multiply(c.setFromAxisAngle(l,o))),this.range=a,this.detail.visible=a<(this.player?110:75),this.helmsman.visible=this.mate.visible=a<(this.player?260:150);const h=-Math.sign(t.awa||1);this.helmSide+=(h-this.helmSide)*Math.min(1,i*1.6);const u=this.helmSide;this.#e(t,e,i);const[f,d]=this.bodies,p=j(qt(t.heel)*.55,-.5,.5),v=Math.sin(n*.9)*.02+j(qt(e.pitch)*.6,-.12,.12),g=this.sails.gust*.1*u,m=t.rudder*.16;this.helmsman.position.set(u*(1.5+this.sails.gust*.06),1.17+(1-Math.abs(u))*-.45-this.dip*.2,-5.05),this.helmsman.rotation.set(v+f.a,-u*.28-m,p+f.b-g),this.helmsman.scale.x=u<0?-1:1;const M=i>0?Math.abs(t.mainSheet+t.headSheet-(this.sheets??t.mainSheet+t.headSheet))/i:0;this.sheets=t.mainSheet+t.headSheet,this.grind=(this.grind??0)+(j(M/5,0,1)-(this.grind??0))*Math.min(1,i*2.5);const y=Math.sin(n*8.5)*this.grind;this.mate.position.set(u*1.02,.61-this.dip-Math.abs(y)*.02,-3.45),this.mate.rotation.set(v+d.a+Math.cos(n*8.5)*.06*this.grind,u*.95+y*.16,p+d.b),this.mate.scale.x=u<0?-1:1,this.displays?.update(t,i,s.night>0),this.rest=(this.rest??0)+i,this.turn3=((this.turn3??Math.floor(Math.random()*3))+1)%3,(a<160||this.turn3===0||i===0)&&(this.sails.update(t,n,this.rest),this.rest=0);for(const x of this.airs)x.set(-qt(t.awaSteady),t.aws*.5144,n%1e3)}dispose(){this.scene.remove(this.root),this.sails.dispose(),this.texture.dispose(),this.displays?.dispose(),this.water?.dispose(),this.root.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose();for(const e of[].concat(t.material??[]))e.userData.shared||e.dispose()})}}const Wi={bassa:{name:"Bassa",ratio:1,shadows:!1,bloom:0,mirror:0,filter:1},media:{name:"Media",ratio:1.5,shadows:!0,bloom:0,mirror:384,filter:2},alta:{name:"Alta",ratio:2,shadows:!0,bloom:.16,mirror:640,filter:4},ultra:{name:"Ultra",ratio:3,shadows:!0,bloom:.2,mirror:1024,filter:8}};function nS(){const r=matchMedia("(pointer: coarse)").matches,t=navigator.hardwareConcurrency??4,e=navigator.deviceMemory??8;return r||t<=4||e<=4?"media":"alta"}class iS{constructor(t){this.mount=t,this.renderer=new BM({antialias:!0,powerPreference:matchMedia("(pointer: coarse)").matches?"default":"high-performance"}),this.renderer.toneMapping=ih,this.renderer.toneMappingExposure=.92,this.renderer.shadowMap.type=mf,t.appendChild(this.renderer.domElement),this.scene=new uo,this.camera=new We(40,1,.3,12e3),this.rig=new VM(this.camera,this.renderer.domElement),this.detail=o1(),this.sky=new _1(this.scene,this.renderer,this.detail),this.spray=new A1(this.scene),this.wisps=new R1(this.scene),this.foam=new I1(this.renderer,this.detail),this.mirror=new m1(this.renderer),this.yachts=[],this.poses=[],this.windVec=new it,this.focus=new D,this.pacer=new K1,this.turn=0,this.fps=60,this.quality="media"}async load(){this.model=await tS()}setWorld(t){this.world=t,this.yachts.forEach(e=>e.dispose()),this.course?.dispose(),this.gust?.dispose(),this.gust=l1(t.wind.grid),this.ocean||(this.ocean=new X1(this.scene,this.sky,this.detail,this.gust,this.foam)),this.ocean.uniforms.uGust.value=this.gust,this.ocean.setQuality(this.quality,!Wi[this.quality].bloom),this.yachts=t.race.entries.map(e=>new Nr(this.scene,this.model,{color:e.color,name:e.name==="Tu"?"Ocean Master":e.name,sail:e.sail,player:!!e.player,detail:this.detail})),this.foam.setBoats(t.race.entries.length),this.poses=t.race.entries.map(()=>({heave:0,pitch:0})),this.course=new k1(this.scene,t.race),this.rig.snap=!0,this.setNight()}setSky(t,e){this.sky.set(t,e),this.setNight()}setNight(){const t=this.sky.light.night>0;this.yachts.forEach(e=>e.setNight(t))}setQuality(t){this.quality=t;const e=Wi[t];if(this.renderer.shadowMap.enabled=e.shadows,this.sky.sun.castShadow=e.shadows,this.scene.traverse(n=>{n.material&&[].concat(n.material).forEach(i=>{i.needsUpdate=!0})}),this.ocean?.setQuality(t,!e.bloom),this.foam.setQuality(t),this.sky.setQuality(t),this.mirror.setSize(e.mirror,!e.bloom),this.detail.anisotropy=e.filter,this.detail.needsUpdate=!0,this.composer?.dispose(),this.composer=null,e.bloom){const n=new $e(4,4,{type:an,samples:4});this.composer=new w1(this.renderer,n),this.composer.addPass(new b1(this.scene,this.camera)),this.composer.addPass(new js(new it(4,4),e.bloom,.5,.92)),this.composer.addPass(new S1)}this.resize()}resize(){const t=this.mount.clientWidth||innerWidth,e=this.mount.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,Wi[this.quality].ratio)*this.pacer.scale*(this.saving?.92:1);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.camera.aspect=t/e,this.camera.setViewOffset(t,e,0,this.sailing&&e>t?e*.03:0,t,e),this.height=e*n,this.rig.lift=e<500?4.6:8.2}#t(t){if(!this.watching||document.hidden)return;const e=this.pacer.judge(t,this.fps);e==="scala"&&this.resize();const n=Object.keys(Wi),i=n.indexOf(this.quality);e==="meno"&&this.adaptive&&i>0&&(this.pacer.level=1,this.pacer.reset(),this.setQuality(n[i-1]),this.onQuality?.(n[i-1]))}render(t,e,n=!0,i=t){const{world:s}=this,{player:a}=s;this.#t(i);const o=Vt.x,l=Vt.z;HM(a.x,a.z);const c=o!==Vt.x||l!==Vt.z,h=c||this.fps<=30||!this.turn;this.turn++,a1(s.sea,Vt);const u=s.playerEnv,[f,d]=Ot(u.twd+180);this.windVec.set(f*u.tws*ae,d*u.tws*ae),s.race.entries.forEach(({boat:g},m)=>{this.poses[m].heave=g.heave,this.poses[m].pitch=g.pitch}),this.focus.set(a.x-Vt.x,4,a.z-Vt.z),this.rig.update(a,this.poses[0],t,(g,m)=>s.sea.heightAt(g,m));const p=n?t:0;Ah.value=2*Math.tan(this.camera.fov*Math.PI/360)/Math.max(1,this.height),s.race.entries.forEach(({boat:g},m)=>{const M=this.camera.position.distanceTo(this.yachts[m].root.position);this.yachts[m].update(g,this.poses[m],s.time,p,this.sky.light,M)});const v=this.yachts[0].water;v?.update(Math.min(p,.05),a,this.yachts[0].root,s.sea,Vt,this.sky.cover>.85),this.spray.update(a,this.poses[0].heave,this.windVec,p,this.sky.light,this.height,this.sky.shared.uSunDir.value,v),v&&p&&this.spray.rail(v.rail,a,p),this.wisps.update(s,p,this.sky.light),this.course.update(s,e,u.twd,s.time),this.sky.update(p,this.camera,this.focus,this.windVec),this.foam.update(s.race.entries,s.time,p,a,s.race.floats,c||this.turn%(this.fps<=30?2:4)===1),this.ocean.update(s,this.focus,this.windVec,this.camera,this.height,this.yachts),Wi[this.quality].mirror?(h||this.turn%2===1)&&this.mirror.update(this.scene,this.camera,this.poses[0].heave,this.ocean.uniforms):this.ocean.uniforms.uHasMirror.value=0,this.composer?this.composer.render(t):this.renderer.render(this.scene,this.camera)}slam(t,e){this.spray.burst(t,t.heave,e),this.foam.slam(0,e),this.yachts[0].water?.wash(e),this.rig.jolt(e*.55);const[n,i]=Ot(t.heading);this.foam.ripple(t.x+n*4.5,t.z+i*4.5,e*.8,1.4)}impact(t,e,n,i){this.spray.splash(t,this.world.sea.heightAt(t,e),e,n),this.foam.ripple(t,e,.35+n,.8);for(const s of i)this.yachts[s]?.knock(n);i.includes(0)&&this.rig.jolt(.25+n*.75)}sideOf(t,e){const n=this.camera.getWorldDirection(this.tmp2??=new D),i=t-Vt.x-this.camera.position.x,s=e-Vt.z-this.camera.position.z;return n.x*s-n.z*i}project(t,e,n){const i=(this.tmp??=new D).set(t-Vt.x,e,n-Vt.z).project(this.camera);return i.z>1?null:{x:(i.x*.5+.5)*this.mount.clientWidth,y:(-i.y*.5+.5)*this.mount.clientHeight}}}const Hp="class40-ocean-master",Xa={version:2,courseId:"bastone",wind:14,swell:.6,swellFrom:"traverso",current:.3,currentFrom:"traverso",level:"medio",rivals:10,countdown:300,daytime:"giorno",quality:null,fps:null,sound:!0,trim:!0,crew:!0,seenHelp:!1,hud:"auto",name:"",mode:"solo",records:{}};function sS(r=Vp()){try{const t=JSON.parse(r?.getItem(Hp)??"{}");return t&&t.version!==Xa.version&&(delete t.rivals,t.version=Xa.version),{...Xa,...t&&typeof t=="object"?t:{},records:{...t?.records??{}}}}catch{return{...Xa,records:{}}}}function Lh(r,t=Vp()){try{return t?.setItem(Hp,JSON.stringify(r)),!0}catch{return!1}}function Vp(){try{return globalThis.localStorage??null}catch{return null}}const io=r=>r<10?"leggero":r<18?"medio":r<26?"forte":"burrasca";function rS(r,t,e,n){const i=`${t}/${io(e)}`,s=r.records[i];return s!==void 0&&s<=n?!1:(r.records[i]=Math.round(n*10)/10,!0)}const Qc=1025,_o=9.81,aS=4636,oS=170,Io=aS+oS,lS=35.3,Ld=11.469,cS=[[0,0],[5,.385],[10,.72],[15,1],[20,1.22],[25,1.38],[30,1.48],[37,1.54],[45,1.49],[60,1.22],[75,.85],[90,.5],[121.8,0],[180,-.7]],hS=r=>Math.sign(r)*ao(cS,Math.abs(r)),uS=[[0,0],[.15,3e-4],[.2,9e-4],[.3,.0052],[.35,.0102],[.4,.0195],[.45,.0315],[.5,.0405],[.6,.0495],[.8,.0585],[1,.067],[1.3,.083],[1.7,.11]];function Dd(r,t=Io){const e=Math.max(0,r)*ae;if(e<.01)return 0;const n=Math.max(1e5,e*Ld*.9/119e-8),i=.075/(Math.log10(n)-2)**2;return .5*Qc*lS*i*1.14*e*e+t*_o*pn(uS,e/Math.sqrt(_o*Ld))}const Tr=[[-5.2,1.75,.1],[-3.5,1.95,.24],[-1.7,2,.35],[0,1.95,.39],[1.7,1.75,.36],[3.5,1.3,.22],[5.1,.6,.07]],Gp=27,Id=Gp/Tr.reduce((r,[,t])=>r+2*t*1.72,0),dS=Io*2.1,fS=Io*(.25*12.19)**2*1.95;class pS{constructor(t=!0){this.full=t,this.heave=0,this.heaveRate=0,this.pitch=0,this.pitchRate=0,this.along=0,this.across=0,this.twist=0,this.orbital=0,this.slam=0,this.sample={y:0,ux:0,uz:0}}step(t,e,n){const[i,s]=Ot(e.heading),a=-s,o=i,l=this.full?Tr:[Tr[0],Tr[3],Tr[6]],c=this.full?1:Gp/(2*Id*1.72*l.reduce((y,[,x])=>y+x,0));let h=0,u=0,f=0,d=0,p=0,v=0,g=0,m=0;this.slam=0;for(const[y,x,S]of l){const _=x*1.72*Id*c,T=this.heave+this.pitch*y,R=this.heaveRate+this.pitchRate*y;for(const w of this.full?[1,-1]:[0]){const b=x*.6*w,C=n.heightAt(e.x+i*y+a*b,e.z+s*y+o*b),I=C-T,F=w?_:_*2,B=j((I+S)/S,0,1);h+=Qc*_o*F*Math.max(-S,I)-5200*F*R*B,u+=y*(Qc*_o*F*Math.max(-S,I)-5200*F*R*B),f+=y*y,d+=y*C,p+=w*C/(2*x*.6),y>3?v+=w*C/(2*x*.6):y<-3&&(g+=w*C/(2*x*.6)),y>5&&(m=I+S)}}const M=this.bowOut;this.bowOut=m<.02,M&&!this.bowOut&&(this.slam=j((-(this.heaveRate+this.pitchRate*5.1)-.9)/2.2,0,1)),this.heaveRate=j(this.heaveRate+h/dS*t,-8,8),this.heave+=this.heaveRate*t,this.pitchRate=j(this.pitchRate+u/fS*t,-1.6,1.6),this.pitch=j(this.pitch+this.pitchRate*t,-.6,.6),this.along=Math.atan(d/f),this.across=this.full?Math.atan(p/l.length):0,this.twist=this.full?v/2-g/2:0,n.particle(e.x,e.z,this.sample),this.orbital=(this.sample.ux*i+this.sample.uz*s)/ae,this.orbitalSide=(this.sample.ux*a+this.sample.uz*o)/ae}}function Nd(r,t,e,n,i){const s=(a,o)=>430*a*a/(1+(1.56*o*o/75)**2);return j(s(r,t)-s(e,n),-400,2600)*i}const Vi={tws:[6,8,10,12,14,16,20],beatAngle:[44.2,41.1,40.6,38.8,37.8,37.5,39.3],beatVmg:[4.09,4.98,5.56,5.98,6.19,6.32,6.54],runVmg:[4.12,5.26,6.36,7.23,8.04,8.99,11.18],gybeAngle:[143,145.1,145.6,149.6,147.6,146.5,138.9],speed:{52:[6.33,7.51,8.13,8.61,9.02,9.31,9.71],60:[6.76,7.91,8.51,9.06,9.54,9.86,10.36],75:[7.14,8.24,9.16,9.78,10.3,10.72,11.49],90:[7.12,8.25,9.29,10.32,11,11.61,12.63],110:[6.7,8.03,9.11,10.35,11.45,12.34,14.22],120:[6.38,7.87,9,10.22,11.25,12.46,14.81],135:[5.64,7.27,8.39,9.48,10.75,12.07,14.99],150:[4.75,6.07,7.34,8.35,9.28,10.38,12.91]}},Ud=Object.keys(Vi.speed).map(Number),mS=[{tws:4,from:6,beat:.719,speed:[.737,.75,.763,.754,.735,.718,.685,.695],run:.695,up:46,down:143},{tws:24,from:20,beat:.997,speed:[.999,1.005,1.026,1.047,1.092,1.097,1.162,1.301],run:1.3,up:39.5,down:145},{tws:30,from:24,beat:.95,speed:[.97,.98,1,1.03,1.06,1.08,1.08,1.06],run:1.05,up:41,down:147},{tws:36,from:30,beat:.88,speed:[.91,.94,.97,1,1.02,1.03,1.04,1.03],run:1.03,up:44,down:149},{tws:45,from:36,beat:.72,speed:[.78,.82,.88,.92,.94,.95,.96,.96],run:.96,up:48,down:150}],Qr=27;function gS(){const r=new Map(Vi.tws.map((t,e)=>[t,{up:Vi.beatAngle[e],beat:Vi.beatVmg[e],run:Vi.runVmg[e],down:Vi.gybeAngle[e],speed:Ud.map(n=>Vi.speed[n][e])}]));for(const t of mS){const e=r.get(t.from);r.set(t.tws,{up:t.up,down:t.down,beat:e.beat*t.beat,run:e.run*t.run,speed:e.speed.map((n,i)=>n*t.speed[i])})}return[...r].sort((t,e)=>t[0]-e[0]).map(([t,e])=>{const n=e.beat/Math.cos(qt(e.up)),i=e.run/-Math.cos(qt(e.down)),s=[[Qr,n*.42],[e.up-5,n*.855],[e.up,n],...Ud.map((a,o)=>[a,e.speed[o]])];return e.down<149&&s.splice(s.findIndex(a=>a[0]>e.down),0,[e.down,i]),s.push([165,e.run*.985],[180,e.run*.9]),{tws:t,row:Float32Array.from({length:181},(a,o)=>o<Qr?0:ao(s,o))}})}const qa=[{tws:0,row:new Float32Array(181)},...gS()];function Qi(r,t){const e=Math.min(180,Math.abs(t));if(e<Qr)return 0;const n=j(r,0,45);let i=1;for(;i<qa.length-1&&qa[i].tws<n;)i++;const s=qa[i-1],a=qa[i],o=(n-s.tws)/(a.tws-s.tws),l=Math.min(179,Math.floor(e)),c=e-l;return Le(Le(s.row[l],s.row[l+1],c),Le(a.row[l],a.row[l+1],c),o)}const Fd=new Map;function Ai(r){const t=Math.round(j(r,1,45)*2)/2;let e=Fd.get(t);if(!e){e={up:{twa:45,vmg:0,speed:0},down:{twa:150,vmg:0,speed:0}};for(let n=Qr;n<=180;n+=.5){const i=Qi(t,n),s=i*Math.cos(qt(n));s>e.up.vmg&&(e.up={twa:n,vmg:s,speed:i}),-s>e.down.vmg&&(e.down={twa:n,vmg:-s,speed:i})}Fd.set(t,e)}return e}const Ul=9.81,vS=1025,zd=750,xS=1.75,_S=4e4,yS=26e3,Od=9,MS=9,Fl=8,wS=18,SS=42;class bS{constructor(t={}){Object.assign(this,{x:0,z:0,heading:0,speed:0,yawRate:0,irons:!1,rudder:0,rudderCmd:0,heel:0,heelRate:0,pitch:0,heave:0,leeway:0,pushX:0,pushZ:0,mainSheet:20,headSheet:20,reef:0,reefTarget:0,headsail:"solent",headsailTarget:"solent",headAvailable:1,reefTimer:0,headTimer:0,ballast:0,ballastTarget:0,damage:0,kiteStress:0,lost:{},skill:1,surfing:!1,tws:0,twd:0,twa:0,aws:0,awa:0,sog:0,cog:0,vt:0,polar:0,power:0,mainEff:0,headEff:0,idealMain:0,idealHead:0,distanceSailed:0,steady:null},t),this.cog=this.heading,this.events=[],this.sea=new pS(!t.light)}get awaSteady(){return this.steady?.awa??this.awa}get heelSteady(){return this.steady?.heel??this.heel}emit(t,e={}){this.events.push({type:t,...e})}drainEvents(){return this.events.splice(0)}setReef(t){this.reefTarget=j(Math.round(t),0,3)}setHeadsail(t){return!ge[t]||this.lost[t]?!1:(this.headsailTarget=t,!0)}setBallast(t){this.ballastTarget=j(t,-1,1)}get manoeuvring(){return this.reefTimer>0||this.headTimer>0}#t(t){if(this.reefTimer>0?(this.reefTimer-=t,this.reefTimer<=0&&(this.reef+=Math.sign(this.reefTarget-this.reef),this.emit("reef",{reef:this.reef}))):this.reef!==this.reefTarget&&(this.reefTimer=MS),this.headTimer>0){const e=this.headTimer,n=Fl/2;this.headTimer-=t,e>n&&this.headTimer<=n&&(this.headsail=this.headsailTarget,this.headSheet=j(this.headSheet,ge[this.headsail].min,ge[this.headsail].max),this.emit("headsail",{headsail:this.headsail})),this.headAvailable=j(Math.abs(this.headTimer-n)/n,0,1),this.headTimer<=0&&(this.headTimer=0,this.headAvailable=1)}else this.headsail!==this.headsailTarget&&(this.headTimer=Fl);this.ballast=ro(this.ballast,this.ballastTarget,t/wS)}step(t,e){const{tws:n,twd:i,currentSpeed:s=0,currentDir:a=0,sea:o=null,base:l=null}=e;this.#t(t),this.tws=n,this.twd=i,o&&(this.sea.step(t,this,o),this.heave=this.sea.heave,this.pitch=zn(this.sea.pitch),this.sea.slam>.18&&this.speed>4&&(this.speed*=1-.07*this.sea.slam,this.emit("slam",{force:this.sea.slam})));const[c,h]=Ot(i+180),[u,f]=Ot(a),d=c*n-u*s,p=h*n-f*s,v=Math.hypot(d,p),g=this.twa;this.twa=Wt(zn(Math.atan2(-d,p)),this.heading);const m=Math.sign(this.twa)||1,[M,y]=Ot(this.heading+this.leeway),[x,S]=Ot(this.heading),_=this.heelRate*Od*Math.cos(qt(this.heel))/ae,T=o?this.sea.pitchRate*Od/ae:0,R=d-M*this.speed-S*_+x*T,w=p-y*this.speed+x*_+S*T;this.aws=Math.hypot(R,w),this.awa=this.aws>.05?Wt(zn(Math.atan2(-R,w)),this.heading):this.twa,this.#s(g,n);const b={reef:this.reef,headsail:this.headsail,mainSheet:this.mainSheet,headSheet:this.headSheet,headAvailable:this.headAvailable,awa:this.awa},C=Io+Math.abs(this.ballast)*zd,I=this.#e(t,b,C,Math.sign(this.awa)||m),F=Math.abs(this.heel);this.#n(t,{plan:b,mass:C,twsWater:v,rx:d,rz:p,heelAbs:F,sea:o,base:l}),this.#i(t,m,F,o);const B=-m*j(2.3*Math.abs(I)/1e3/Math.max(this.speed,2.6)**2,0,12)*$i(.2,1.5,this.speed);this.leeway+=(B-this.leeway)*Math.min(1,t*1.5);const[O,U]=Ot(this.heading+this.leeway),W=O*this.speed+u*s,V=U*this.speed+f*s;this.x+=(W*ae+this.pushX)*t,this.z+=(V*ae+this.pushZ)*t;const nt=Math.exp(-t*1.4);this.pushX*=nt,this.pushZ*=nt,this.sog=Math.hypot(W,V),this.distanceSailed+=this.sog*ae*t,this.sog>.15&&(this.cog=Xt(zn(Math.atan2(W,-V)))),this.#a(t),this.#r(t,F)}#e(t,e,n,i){const s=qt(this.heel),a=$w({...e,aws:this.aws})*Math.cos(s)**2*i*(1-this.damage*.4),o=this.ballast*zd*Ul*xS*Math.cos(s),l=n*Ul*hS(this.heel-zn(this.sea.across)*.75);return this.heelRate+=(a-o-l-this.heelRate*yS)/_S*t,this.heel=j(this.heel+zn(this.heelRate)*t,-85,85),a}#n(t,{plan:e,mass:n,twsWater:i,rx:s,rz:a,heelAbs:o,sea:l,base:c}){this.polar=Qi(i,this.twa);const h=qw({...e,tws:i});Object.assign(this,{power:h.factor,mainEff:h.mainEff,headEff:h.headEff,idealMain:h.ideal.main,idealHead:h.ideal.head});const u=Math.abs(this.twa),f=this.polar*this.skill,[d,p]=Ot(this.heading),v=Math.hypot(s-d*f,a-p*f),g=j((this.aws/Math.max(1,v))**2,.2,3.2),m=pn([[0,1],[22,1],[28,.9],[35,.68],[45,.36],[60,.12]],o);let M=Dd(f,n)*h.factor*m*Le(1,g,$i(65,125,u))*(this.reefTimer>0?.82:1)*(1-this.damage*.5);this.vt=f*h.factor*m,M-=.5*1.225*(this.aws*ae)**2*6*(1-$i(Qr-3,38,u))*Math.min(1,this.speed);let y=Dd(this.speed-this.sea.orbital,n);if(y+=.5*vS*.9*(this.speed*ae)**2*.07*this.rudder**2,l&&c){const _=T=>Math.max(0,Math.cos(qt(Wt(this.heading,T))));y+=Nd(l.hs,l.tp,c.hs,c.tp,_(l.from)),l.swell&&(y+=Nd(l.swell.hs,l.swell.tp,0,5,_(l.swell.from)))}const x=-n*Ul*Math.sin(this.sea.along);this.speed=j(this.speed+(M-y+x)/(n*1.06)/ae*t,0,32);const S=this.speed>Math.max(11,this.polar*1.18)&&this.sea.along<-.02;S&&!this.surfing&&this.emit("surf",{speed:this.speed}),this.surfing=S||this.surfing&&this.speed>Math.max(10,this.polar*1.06)}#i(t,e,n,i){this.rudder=ro(this.rudder,j(this.rudderCmd,-1,1),t*2.6);const s=pn([[0,1],[27,1],[38,.6],[50,.2]],n);let a=this.rudder*Math.min(13,1.2+this.speed*1.45)*s;a+=e*Math.max(0,n-18)*.17*j(this.speed/8,0,1.4),i&&(a-=j(zn(this.sea.twist)*.16,-4,4)),Math.abs(this.twa)<SS&&this.speed<1.6&&(a-=e*2.6),Math.abs(this.twa)<32&&this.speed<1.1?this.irons=!0:Math.abs(this.twa)>50&&this.speed>Math.min(5.8,this.vt*.75)&&(this.irons=!1),this.yawRate+=(a-this.yawRate)*Math.min(1,t*1.8),this.heading=Xt(this.heading+this.yawRate*t)}#a(t){const e=this.steady??={tws:this.tws,twd:this.twd,twa:this.twa,awa:this.awa,aws:this.aws,sog:this.sog,cog:this.cog,heel:this.heel,speed:this.speed},n=Math.min(1,t/1.8),i=Math.min(1,t/3.5);e.tws+=(this.tws-e.tws)*i,e.twd=Xt(e.twd+Wt(this.twd,e.twd)*i),e.awa+=Wt(this.awa,e.awa)*n,Math.abs(e.awa)>180&&(e.awa-=Math.sign(e.awa)*360),e.cog=Xt(e.cog+Wt(this.cog,e.cog)*n);for(const s of["aws","sog","heel","speed"])e[s]+=(this[s]-e[s])*n;e.twa=Wt(e.twd,this.heading)}#s(t,e){if(!t||Math.sign(t)===Math.sign(this.twa))return;if(Math.abs(this.twa)<90){this.emit("tack");return}const n=this.mainSheet>42&&e>17;n&&(this.damage=j(this.damage+(e-15)*.008,0,.6),this.heelRate+=Math.sign(this.twa)*.5),this.emit("gybe",{violent:n})}#r(t,e){const n=ge[this.headsail];if(n.flying&&this.headAvailable>.5){const i=Math.max(0,this.aws-n.burst)/8+(Math.abs(this.awa)<45&&this.headsail==="gennaker"?Math.max(0,this.aws-14)/14:0);this.kiteStress=j(this.kiteStress+(i>0?i*.06:-.02)*t,0,1),this.kiteStress>=1&&(this.emit("sailLost",{headsail:this.headsail}),this.lost[this.headsail]=!0,this.kiteStress=0,this.headsail=this.headsailTarget="solent",this.headTimer=Fl/2)}else this.kiteStress=0;e>42?(this.damage=j(this.damage+t*.004,0,.6),this.broached||(this.broached=!0,this.emit("broach"))):e<28&&(this.broached=!1)}}const bi={bastone:{name:"Bastone",detail:"Bolina e poppa, arrivo sulla linea",legs:[[0,850,"Bolina"]]},doppio:{name:"Doppio bastone",detail:"Due giri, tre boe",legs:[[0,1e3,"Bolina"],[180,120,"Poppa"],[0,1e3,"Bolina"]]},triangolo:{name:"Triangolo",detail:"Bolina, due laschi, bolina e poppa",legs:[[0,1e3,"Bolina"],[-62,560,"Lasco"],[180,120,"Poppa"],[0,1e3,"Bolina"]]},altura:{name:"Altura 12 miglia",detail:"Quattro boe su tutte le andature",legs:[[14,5200,"Nord"],[72,6900,"Est"],[118,4300,"Sud"],[-100,2600,"Ovest"]]},libera:{name:"Uscita libera",detail:"Nessuna regata: scegli tu dove andare",legs:[]}},TS=r=>r>6?130:95,kd=1.4,ES=(r,t)=>{const[e,n]=Ot(r);return{x:e*t,z:n*t}};function Wp(r,t,e=5){const n=bi[r],[i,s]=Ot(t+90),a=TS(e),o={committee:{x:i*a,z:s*a},pin:{x:-i*a,z:-s*a},x:0,z:0,up:t,half:a},l=n.legs.map(([h,u,f],d)=>({...ES(t+h,u),name:`Boa ${d+1}`,label:f,index:d})),c={x:0,z:0};return l.forEach((h,u)=>{const f=u?l[u-1]:c,d=l[u+1]??{x:0,z:0},p=(h.x-f.x)/en(f.x,f.z,h.x,h.z),v=(h.z-f.z)/en(f.x,f.z,h.x,h.z),g=en(h.x,h.z,d.x,d.z),m=(d.x-h.x)/g,M=(d.z-h.z)/g,y=Wt(li(h.x,h.z,d.x,d.z),li(f.x,f.z,h.x,h.z));h.side=Math.abs(y)>165||y<0?"port":"starboard";let x=p-m,S=v-M;const _=Math.hypot(x,S)||1;h.gate={x:x/_,z:S/_},h.prev=f}),{id:r,name:n.name,twd:t,line:o,marks:l,length:AS(l)}}function AS(r){let t=0,e=0,n=0;for(const i of r)t+=en(e,n,i.x,i.z),e=i.x,n=i.z;return t+en(e,n,0,0)}function oi(r,t,e){const[n,i]=Ot(r.line.up);return t*n+e*i}const Xp=(r,t,e)=>{const[n,i]=Ot(r.line.up+90);return t*n+e*i};function Bd(r,t,e){const n=oi(r,t.x,t.z),i=oi(r,e.x,e.z);if(n<0==i<0)return 0;const s=n/(n-i),a=Xp(r,t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s);return Math.abs(a)>r.line.half?0:i>=0?1:-1}function RS(r,t,e,n=900){const i=r.gate,s=t.x-r.x,a=t.z-r.z,o=e.x-r.x,l=e.z-r.z,c=i.x*a-i.z*s,h=i.x*l-i.z*o;if(c<0==h<0)return!1;const u=c/(c-h),f=(s+(o-s)*u)*i.x+(a+(l-a)*u)*i.z;if(f<=0||f>n)return!1;const d=h>c;return r.side==="starboard"?d:!d}function Hd(r,t,e=22){const n=r.side==="port"?1:-1,i=r.gate,s=li(r.prev.x,r.prev.z,r.x,r.z),[a,o]=Ot(s+90*n);return t===0?{x:r.x+a*e,z:r.z+o*e}:{x:r.x+i.x*e-a*e*.9,z:r.z+i.z*e-o*e*.9}}function Vd(r,t,e,n=6){if(!r)return{tws:t.tws,twd:t.twd};const i=Math.min(1,e/n);return r.tws+=(t.tws-r.tws)*i,r.twd=Xt(r.twd+Wt(t.twd,r.twd)*i),r}function Ur(r,t,e=.055){const n=r.irons?Xt(r.twd-(Math.sign(r.twa)||1)*62):t,i=Wt(n,r.heading);return j(i*e-r.yawRate*.11,-1,1)}function CS(r,t,e,n){const i=Math.sin(qt(Wt(n.dir,r)))*n.speed;return-e-zn(Math.asin(j(i/Math.max(2,t),-.6,.6)))}class qp{constructor({minHold:t=40,overstand:e=2}={}){this.minHold=t,this.overstand=e,this.reset()}reset(){this.tack=0,this.held=1e9,this.meanTwd=null}plan(t,e,{twd:n,tws:i,current:s={speed:0,dir:0}},a=0){this.held+=a,this.meanTwd=this.meanTwd===null?n:Xt(this.meanTwd+Wt(n,this.meanTwd)*Math.min(1,a/150));const o=li(t.x,t.z,e.x,e.z),l=en(t.x,t.z,e.x,e.z),c=Wt(n,o),h=Ai(i),u=Math.min(5,Math.abs(t.leeway)),f=h.up.twa+u,d=h.down.twa;let p="reach",v,g;if(Math.abs(c)<f||Math.abs(c)>d){p=Math.abs(c)<90?"up":"down";const y=p==="up"?h.up.twa:d,x=p==="up"?f:d;(!this.tack||this.mode!==p)&&(this.tack=this.#e(t,c,p));const S=p==="up"?this.tack*c<=-(x-1)+(l<60?12:0):this.tack*c<0&&Math.abs(c)<=x+1,_=Wt(n,this.meanTwd)*this.tack,T=p==="up"?_<-6:_>7;this.held>6&&(S||T&&this.held>this.minHold&&l>250)&&this.#t(-this.tack),v=Xt(n-this.tack*y),g=p==="up"?h.up.vmg:h.down.vmg}else{this.tack=Math.sign(c)||1;const y=Qi(i,c);v=Xt(o+CS(o,y,t.leeway,s)),g=y}this.mode=p;const m=Math.cos(qt(Wt(s.dir,o)))*s.speed,M=Math.max(.2,g+m);return{heading:v,mode:p,bearing:o,range:l,vmg:M,eta:l/(M*ae),tack:this.tack,twa:Wt(n,v)}}escape(){this.tack&&this.#t(-this.tack)}#t(t){this.tack=t,this.held=0}#e(t,e,n){return this.held=0,Math.abs(e)>(n==="up"?8:0)&&(n==="up"||180-Math.abs(e)>6)?Math.sign(e):Math.sign(t.twa)||1}}function PS(r,t,e){const n=Ai(t),i=e==="up"?n.up.twa:n.down.twa;return[Xt(r-i+180),Xt(r+i+180)]}const zl=["off","heading","wind","route"];class LS{constructor(){this.giving=!1,this.navigator=new qp,this.mode="off",this.target=0,this.manoeuvre=null,this.course=null}set(t,e){if(this.mode=t,this.manoeuvre=null,this.course=null,this.plan=null,this.stay=null,t==="heading"&&(this.target=Math.round(e.heading)%360),t==="wind"){const n=e.steady?.twa??e.twa;this.target=Math.sign(n||1)*j(Math.round(Math.abs(n)),34,172)}t==="route"&&this.navigator.reset()}turn(t){const e=t.steady?.twa??t.twa,n=Math.abs(e)<90,i=Ai(t.steady?.tws??t.tws),s=n?Math.max(Math.abs(e),i.up.twa):Math.min(Math.abs(e),i.down.twa);return this.manoeuvre={type:n?"tack":"gybe",twa:-Math.sign(e||1)*Math.round(s),time:0,asked:!0},this.manoeuvre.type}adjust(t){if(this.mode==="heading")this.target=Xt(this.target+t);else if(this.mode==="wind"){const e=Math.sign(this.target||1);this.target=e*j(e*(this.target-t),34,172)}}get steering(){return this.mode!=="off"||!!this.manoeuvre}update(t,e,n,i,s=null){const a=this.#e(t,e,n,i,s);return a===null&&(this.course=null),(this.mode!=="route"||a===null)&&(this.giving=!1),a}follow(t,{heading:e,urgent:n}){return this.plan=null,this.#t(t,e,n?.08:.05)}#t(t,e,n){return this.course=e,Ur(t,e,n)}#e(t,e,n,i,s){if(this.manoeuvre)return this.#n(t,e,i);if(this.mode==="heading")return this.#t(t,this.target);if(this.mode==="wind")return this.#t(t,Xt(i.twd-this.target),.05);if(this.mode==="route"&&n){if(this.plan=this.navigator.plan(t,n,i,e),this.stay&&(this.stay.left-=e)>0)return this.plan.heading=Xt(i.twd-this.stay.twa),this.#t(t,this.plan.heading);this.stay=null;const a=Wt(i.twd,this.plan.heading),o=s?.(this.plan.heading)??null;return this.giving=o!==null,this.giving?this.#t(t,o,.08):(Math.sign(a)!==Math.sign(t.twa)&&Math.abs(a)>25&&Math.abs(a)<172&&this.plan.mode!=="reach"&&(this.manoeuvre={type:this.plan.mode==="up"?"tack":"gybe",twa:a,time:0}),this.#t(t,this.plan.heading))}return null}#n(t,e,n){const i=this.manoeuvre,s=Xt(n.twd-i.twa);i.time+=e,this.course=s,i.type==="gybe"&&Math.sign(t.twa)!==Math.sign(i.twa)&&(t.mainSheet=Math.max(12,t.mainSheet-34*e));const a=Math.sign(t.twa)===Math.sign(i.twa);if(Math.abs(Wt(t.heading,s))<5&&a||i.time>45)return this.manoeuvre=null,this.mode==="wind"&&(this.target=i.twa),this.mode==="heading"&&(this.target=Math.round(s)%360),this.mode==="route"&&(this.navigator.tack=Math.sign(i.twa),this.navigator.held=0,i.asked&&(this.stay={twa:i.twa,left:30})),0;if(a)return Ur(t,s,.07);if(t.irons)return Ur(t,0);const o=Math.sign(t.twa)||1,l=i.type==="gybe"&&t.mainSheet>38&&Math.abs(t.twa)>168?.1:1;return(i.type==="tack"?o:-o)*.9*l}}const Fr=15,_n=3.8,$p=2.3,Gd=130,DS=[7,-7,14,-14,22,-22,32,-32,45,-45,62,-62,85,-85,110,-110,140,-140],IS=4;function Dh(r,t,e,n,i,s=new Float32Array((Fr+1)*5)){let{x:a,z:o,heading:l,speed:c}=r,h=r.yawRate;const u=r.sog>1?Wt(r.cog,r.heading):0,f=t===null||r.irons;for(let d=0,p=0;d<=Fr;d++,p+=5){const[v,g]=Ot(l),m=Wt(i,l);if(s[p]=a,s[p+1]=o,s[p+2]=v,s[p+3]=g,s[p+4]=m,f)h=d<2?h:0;else{const _=1.2+1.15*c,T=Wt(t,l);h=j(T*.6,-_,_)}const M=e||r.irons?0:Qi(n,m)*r.skill;c=Math.max(0,c+(M>c?.011:.0085)*(M*M-c*c));const[y,x]=Ot(l+h/2+u),S=(c+(r.sog-r.speed)*.5)*ae;a+=y*S,o+=x*S,l=Xt(l+h)}return s}const Er=(r,t,e,n,i,s)=>{const a=j((r-e)*i+(t-n)*s,-_n,_n);return Math.hypot(r-e-i*a,t-n-s*a)};function Yp(r,t,e){const n=r[e],i=r[e+1],s=r[e+2],a=r[e+3],o=t[e],l=t[e+1],c=t[e+2],h=t[e+3],u=o-n,f=l-i,d=Math.hypot(u,f);if(d>30)return d-12;const p=s*h-a*c;if(Math.abs(p)>.001){const g=(u*h-f*c)/p,m=(u*a-f*s)/p;if(Math.abs(g)<=_n&&Math.abs(m)<=_n)return 0}const v=Math.min(Er(n+s*_n,i+a*_n,o,l,c,h),Er(n-s*_n,i-a*_n,o,l,c,h),Er(o+c*_n,l+h*_n,n,i,s,a),Er(o-c*_n,l-h*_n,n,i,s,a));return Math.max(0,v-2*$p)}function NS(r,t,e){const n=r.foreseen;if(n&&t.clock-n.at<.2&&t.clock>=n.at)return n.path;const i=Dh(r.boat,r.intent??null,!!r.easing,e.tws,e.twd,n?.path);return r.foreseen={at:t.clock,path:i},i}function US({boat:r},t){if(r.speed>2.6)return null;for(const{path:e,other:n,yields:i}of t){if(n.speed>2.6||Yp(e,Dh(r,null,!0,0,0),0)>1.2)continue;const s=Math.abs(Wt(li(r.x,r.z,n.x,n.z),r.heading)),a=Math.abs(Wt(li(n.x,n.z,r.x,r.z),n.heading));return(s<70&&a<70?i:s<a)?"spinge":"libera"}return null}function FS(r,t,e,n,{luff:i=!1,last:s=null}={}){const{boat:a}=r,o=[],l=-t.clock;for(const T of t.entries){if(T===r||Math.abs(T.boat.x-a.x)>Gd||Math.abs(T.boat.z-a.z)>Gd)continue;const R=t.umpire.duty(r,T).entry===r||T.finished,w=!!T.human;o.push({other:T.boat,path:NS(T,t,e),yields:R,human:w})}const c=t.floats.filter(T=>Math.hypot(T.x-a.x,T.z-a.z)<90),h={heading:n,luff:i,urgent:!1,risk:0};if(!o.length&&!c.length&&(l<=0||l>60))return h;const u=US(r,o);if(u)return u==="spinge"?{heading:Xt(e.twd-(Math.sign(a.twa)||1)*80),luff:!0,urgent:!0,risk:999}:{...h,luff:!1};const f=Math.abs(a.twa)<36&&Math.abs(Wt(e.twd,n))>30,d=Math.sign(f?Wt(e.twd,n):a.twa)||1,p=new Float32Array((Fr+1)*5),v=Wt(e.twd,n),g=(T,R,w)=>{Dh(a,T,R,e.tws,e.twd,p);const b=Math.sign(Wt(e.twd,T))!==d;let C=0;for(const I of o){const F=I.yields||b||f,B=(b?11:F?7:2.5)+(I.human?3:0);for(let O=1,U=5;O<=Fr;O++,U+=5){let W=Yp(p,I.path,U);if(W>B+8)continue;if(F&&W>0){const nt=p[U]-I.path[U],ot=p[U+1]-I.path[U+1],ft=nt*I.path[U+2]+ot*I.path[U+3],Ut=Math.abs(nt*-I.path[U+3]+ot*I.path[U+2]);ft>5&&Ut<11&&(W=Math.max(.1,W-7))}if(W>=B)continue;const V=F||O<=IS?1:.15;if(C+=(W<.4?260:60*(1-W/B)**2)*(1-O/22)*V,C>w)return C}}for(const I of c)for(let F=5;F<p.length;F+=5){const B=Er(I.x,I.z,p[F],p[F+1],p[F+2],p[F+3])-$p-I.radius,O=I.heavy?6:3.5;B<O&&(C+=(B<.5?200:40*(1-B/O)**2)*(1-F/110))}for(let I=1,F=5;I<=Fr&&I<l-.3;I++,F+=5)oi(t.course,p[F]+p[F+2]*6.1,p[F+1]+p[F+3]*6.1)>-1.5&&(C+=30);return C},m=g(n,i,1/0);if(m<1)return h;let M={...h,risk:m,cost:m};const y=(T,R,w)=>{if(w>=M.cost)return;const b=g(T,R,M.cost+5-w),C=b+w-(s&&s.luff===R&&Math.abs(Wt(s.heading,T))<6?5:0);C<M.cost&&(M={heading:T,luff:R,urgent:!0,risk:b,cost:C})},x=f?90:o.some(T=>T.yields)?28:60,S=T=>{const R=Wt(e.twd,T),w=Math.abs(Wt(T,n)),b=Math.sign(R)!==d;return Math.abs(R)<34?60+w:!b&&Math.sign(v)!==d?14+Math.abs(Wt(T,a.heading))*.4:w*.45+(b&&Math.sign(v)===d?x:0)},_=Xt(Math.abs(a.twa)<36?e.twd-d*42:a.heading);y(_,i,S(_));for(const T of DS){const R=Xt(n+T);y(R,i,S(R))}if(Math.sign(v)!==d)for(const T of[12,-12,24,-24,40,-40]){const R=Xt(_+T);y(R,i,S(R))}if(!i&&!f)for(const T of[n,_,Xt(_+15),Xt(_-15)])y(T,!0,16+S(T));return M}function jp(r,t,e){const{boat:n}=r,i=n.steady?.twa??n.twa,s=r.started&&!r.finished?t.course.marks[r.leg]:null;if(!s||en(n.x,n.z,s.x,s.z)>Math.max(110,n.speed*ae*22))return i;const a=t.course.marks[r.leg+1]??{x:0,z:0},o=Math.max(40,Math.abs(Wt(e,li(s.x,s.z,a.x,a.z))));return Math.abs(i)>o?Math.sign(i||1)*o:i}const Wd=.2,Ol=55;class ta{constructor({slot:t=0,startDelay:e=2,minHold:n=45,patrol:i=50,turn:s=0}={}){this.think=-s*Wd,this.slot=t,this.startDelay=e,this.patrol=i,this.reach=t>0?-1:1,this.phase="attesa",this.nav=new qp({minHold:n}),this.crew=new kp,this.twsSmooth=null,this.avoid=0,this.luff=!1}static destination(t,e){if(!t.started)return ta.startPoint(t.boat,e);const n=e.marks[t.leg];if(!n)return{x:0,z:0};const{boat:i}=t,s=en(n.prev.x,n.prev.z,n.x,n.z),a=(n.x-n.prev.x)/s,o=(n.z-n.prev.z)/s,l=n.side==="port"?1:-1,c=i.x-n.x,h=i.z-n.z,u=c*a+h*o,f=(-c*o+h*a)*l;return Math.hypot(c,h)>130||u<-10?Hd(n,0):f>3||c*n.gate.x+h*n.gate.z>6&&u>8?Hd(n,1):{x:n.x-a*45-o*40*l,z:n.z-o*45+a*40*l}}static startPoint(t,e){const n=-oi(e,t.x,t.z),[i,s]=Ot(e.line.up),[a,o]=Ot(e.line.up+90),l=t.x*a+t.z*o,{half:c}=e.line,h=Math.abs(l)<c-7+Math.max(0,n)*.5;return n>-4&&h?{x:i*25+a*j(l,-c*.6,c*.6),z:s*25+o*j(l,-c*.6,c*.6)}:{x:-i*90+a*j(l,-c*.4,c*.4),z:-s*90+o*j(l,-c*.4,c*.4)}}update(t,e,n,i){const{boat:s}=e;this.twsSmooth=this.twsSmooth===null?i.tws:this.twsSmooth+(i.tws-this.twsSmooth)*Math.min(1,t/20);const a=n.clock>=0;this.crew.update(t,s,this.twsSmooth,jp(e,n,i.twd),{allowFlying:a,ballast:n.clock>-40?null:0});const{heading:o,urgent:l}=this.#n(t,e,n,i,n.clock<0);e.intent=o,e.easing=this.luff,s.rudderCmd=Ur(s,o,l?.08:.05),this.trim(t,s)}trim(t,e){Op(e,t),this.luff&&(e.mainSheet=Math.min(85,e.mainSheet+50*t),e.headSheet=Math.min(80,e.headSheet+50*t)),Math.abs(e.twa)>165&&(e.mainSheet=Math.max(20,e.mainSheet-40*t))}#t(t,e,n,i){const{boat:s}=e,{course:a}=n,{up:o,half:l}=a.line;this.luff=!1;const c=Ai(i.tws).up,h=Math.max(.6,c.vmg*ae*pn([[8,.9],[18,.86],[30,.72]],i.tws)),u=Math.tan(c.twa*Math.PI/180),f=-n.clock+this.startDelay,d=-oi(a,s.x,s.z),p=Xp(a,s.x,s.z),v=(l-12)*this.slot,g=h*Ol+8,m={across:v+g*u,below:g},M=Math.hypot(p-m.across,d-m.below),y=Math.max(2.2,c.speed*ae*.8);if(this.phase==="attesa"&&f<Ol+60+M/y&&(this.phase="ritorno",this.nav.reset()),this.phase==="ritorno"&&(M<22||f<Ol||d<m.below&&Math.abs(p-v-d*u)<14||(d-6)/h+4>f)&&(this.phase="lancio"),this.phase==="lancio"){const T=(p-d*u)/(l-12);(this.slot-T)*l>6?this.slot=j(T+4/l,-.85,.95):(T-this.slot)*l>25&&(this.slot=j(T,-.85,.95))}if(this.phase==="attesa")return this.#e(s,i,o,p-m.across+30,d-m.below-this.patrol);if(this.phase==="ritorno"){const[T,R]=Ot(o+90),[w,b]=Ot(o);return this.nav.plan(s,{x:T*m.across-w*m.below,z:R*m.across-b*m.below},{...i,current:n.current},t).heading}const x=(d-6)/h,S=j(1-s.speed/c.speed,0,1)*14;this.luff=x+S<f-.8&&s.speed>c.speed*.4||d<13&&f>3.5;const _=j((p-v-d*u)*-.3,-22,3);return Xt(i.twd-c.twa+_)}#e(t,e,n,i,s){i*this.reach>65&&(this.reach=-this.reach,this.swing=s>10&&t.speed>4.5?"vira":"stramba");const a=Xt(n+90*this.reach-j(s*.5,-28,32)*this.reach),o=Wt(a,t.heading);if(this.swing&&Math.abs(o)<70&&(this.swing=null),!this.swing)return a;const l=Math.sign(t.twa)||1;return Math.sign(Wt(e.twd,a))===Math.sign(t.twa)?a:Xt(t.heading+(this.swing==="vira"?l:-l)*60)}start(t,e,n,i){return this.#n(t,e,n,i,!0)}#n(t,e,n,i,s){if(this.think+=t,this.choice&&this.think<Wd)return this.luff=this.choice.luff,this.choice;const a=Math.max(0,this.think),o=s?this.#t(a,e,n,i):this.#i(a,e,n,i);return this.think=0,this.choice=this.clear(e,n,i,o,this.luff),this.luff=this.choice.luff,this.choice}clear(t,e,n,i,s=!1){return FS(t,e,n,i,{luff:s,last:this.choice})}#i(t,e,n,i){this.luff=!1;const s=ta.destination(e,n.course),a=e.started?e.leg:oi(n.course,e.boat.x,e.boat.z)>4?"back":"start";return a!==this.legKey&&(this.legKey=a,this.nav.reset()),this.covered=i.shade&&this.nav.mode==="up"?(this.covered??0)+t:0,this.covered>14&&this.nav.held>30&&n.remaining(e)>400&&(this.nav.escape(),this.covered=0),this.plan=this.nav.plan(e.boat,s,{...i,current:n.current},t),this.plan.heading}}const yo=12.19,Xd=3*yo,zS=37,OS=3,kS=4,Fs=r=>Math.sign(r.twa)||1;function ea(r,t){const[e,n]=Ot(t.heading);return(r.x-t.x)*e+(r.z-t.z)*n+yo/2*Math.abs(Math.cos(Wt(r.heading,t.heading)*Math.PI/180))<-yo/2}const BS=(r,t)=>!ea(r,t)&&!ea(t,r);function HS(r,t){const[e,n]=Ot(t.heading),i=(r.x-t.x)*-n+(r.z-t.z)*e;return Math.sign(i)!==Fs(t)}function VS(r,t){if(!!r.tacking!=!!t.tacking)return{boat:r.tacking?r:t,rule:"stava virando"};const e=Fs(r),n=Fs(t);return e!==n?{boat:e<0?r:t,rule:"mure a sinistra"}:ea(r,t)?{boat:r,rule:"libera dalla poppa"}:ea(t,r)?{boat:t,rule:"libera dalla poppa"}:{boat:HS(r,t)?t:r,rule:"sopravento"}}function GS(r,t,e=25){const n=p=>{const v=p.cog*Math.PI/180,g=p.sog*ae;return[Math.sin(v)*g,-Math.cos(v)*g]},[i,s]=n(r),[a,o]=n(t),l=t.x-r.x,c=t.z-r.z,h=a-i,u=o-s,f=h*h+u*u,d=f<1e-4?0:Math.max(0,Math.min(e,-(l*h+c*u)/f));return{time:d,range:Math.hypot(l+h*d,c+u*d)}}class WS{constructor(t){this.race=t,this.room=new Map,this.clock=0}step(t){for(const e of this.race.entries)this.#t(e,t);if(!((this.clock+=t)<.25)){this.clock=0;for(const e of this.race.entries)this.#e(e)}}#t(t,e){const n=t.boat,i=Fs(n),s=t.log??={side:i,past:[],wait:0,tacked:99};s.tacked+=e,i!==s.side&&(s.side=i,Math.abs(n.twa)<90&&(n.tacking=!0),s.tacked=0),n.tacking&&(Math.abs(n.twa)>=zS||s.tacked>12)&&(n.tacking=!1,s.tacked=0),!((s.wait-=e)>0)&&(s.wait=.5,s.past.push({x:n.x,z:n.z,heading:n.heading,cog:n.cog,sog:n.sog,twa:n.twa,tacking:n.tacking}),s.past.length>kS*2&&s.past.shift())}#e(t){const e=this.#n(t);if(!(e&&Math.hypot(t.boat.x-e.x,t.boat.z-e.z)<Xd)){if(t.zone&&!(t.zone.mark===this.race.course.marks[t.leg-1]&&Math.hypot(t.boat.x-t.zone.mark.x,t.boat.z-t.zone.mark.z)<Xd)){for(const i of this.room.keys())i.includes(`|${t.id}|`)&&this.room.delete(i);t.zone=null}return}if(t.zone?.mark!==e){t.zone={mark:e};for(const i of this.race.entries){if(i===t||i.finished||this.#n(i)!==e||this.room.has(this.#i(t,i))||Math.hypot(i.boat.x-t.boat.x,i.boat.z-t.boat.z)>90)continue;const s=e.side==="port"?1:-1;if(Math.abs(t.boat.twa)<70&&Fs(t.boat)!==Fs(i.boat))continue;let o=t;if(BS(t.boat,i.boat)){const[l,c]=Ot(t.boat.heading);o=((i.boat.x-t.boat.x)*-c+(i.boat.z-t.boat.z)*l)*s>0?t:i}else ea(t.boat,i.boat)&&(o=i);this.room.set(this.#i(t,i),o)}}}#n(t){return t.started&&!t.finished?this.race.course.marks[t.leg]:null}#i(t,e){return t.id<e.id?`|${t.id}|${e.id}|`:`|${e.id}|${t.id}|`}duty(t,e){const n=this.room.get(this.#i(t,e));if(n&&!t.boat.tacking&&!e.boat.tacking)return{entry:n===t?e:t,rule:"spazio alla boa"};const{boat:i,rule:s}=VS(t.boat,e.boat);return{entry:i===t.boat?t:e,rule:s}}judge(t,e){const{entry:n,rule:i}=this.duty(t,e),s=n===t?e:t,a=s.log;if(!a)return{entry:n,rule:i};if(a.tacked<OS&&Math.abs(s.boat.twa)<90&&i!=="spazio alla boa")return{entry:s,rule:"ha virato troppo vicino"};const o=a.past[0],l=n.log?.past[0];return o&&l&&a.past.length===n.log.past.length&&Math.abs(Wt(s.boat.heading,o.heading))>18&&Math.abs(Wt(n.boat.heading,l.heading))<12&&GS(o,l,8).range>yo*1.2?{entry:s,rule:"cambio di rotta improvviso"}:{entry:n,rule:i}}}const Kp={60:"1 min",120:"2 min",180:"3 min",300:"5 min",600:"10 min"},No=r=>Kp[r]?+r:300,Ih=r=>r%60?`${r} secondi`:r===60?"un minuto":`${{2:"due",3:"tre",4:"quattro",5:"cinque",10:"dieci"}[r/60]??r/60} minuti`;function XS(r){const[t,e,n]=r>=300?[300,240,60]:r===180?[180,120,60]:r===120?[120,90,30]:[60,45,15],i=(s,a)=>`${Ih(s).replace(/^./,o=>o.toUpperCase())}: ${a}`;return[{at:t,name:"avviso",text:i(t,"bandiera di classe")},{at:e,name:"preparatorio",text:i(e,"bandiera P, da ora sei in regata")},{at:n,name:n===60?"ultimo minuto":"ultimi secondi",text:i(n,"la bandiera P scende")}]}const Xe=11,Nh={facile:{name:"Facile",skill:[.84,.9]},medio:{name:"Medio",skill:[.91,.965]},esperto:{name:"Esperto",skill:[.97,1]}},Mo=[{name:"Maestrale",sail:"ITA 112",color:2060171},{name:"Vent Debout",sail:"FRA 87",color:13124911},{name:"Black Swan",sail:"SUI 163",color:2237996},{name:"Nordlicht",sail:"GER 154",color:4161359},{name:"Cabo Norte",sail:"ESP 131",color:14262811},{name:"Grey Heron",sail:"GBR 168",color:5922680},{name:"Aurora",sail:"NOR 144",color:6271968},{name:"Saudade",sail:"POR 118",color:14049172},{name:"Libeccio",sail:"ITA 127",color:8011663},{name:"Oranje Wind",sail:"NED 151",color:10207034}],qS={sail:"ITA 40",color:15234107},Zp=r=>r?{sail:Mo[Xe-1-r].sail,color:Mo[Xe-1-r].color}:qS,$a={contact:30,mark:15,early:20},$S=2,qd=.9,$d=3200;class YS{constructor({courseId:t="bastone",twd:e=0,tws:n=14,level:i="medio",rivals:s=4,seed:a=11,current:o={speed:0,dir:0},crew:l=[{id:"io",name:"Tu"}],me:c=l[0].id,countdown:h=300}={}){this.free=t==="libera";const u=this.free?0:Math.max(0,Math.min(s,Mo.length,Xe-l.length));this.course=Wp(t,e,l.length+u),this.referee=!0,this.umpire=new WS(this),this.calls=[],this.countdown=No(h),this.signals=this.free?[]:XS(this.countdown),this.clock=this.free?0:-this.countdown,this.current=o,this.events=[];const f=Ri(a),{pin:d,committee:p}=this.course.line;this.floats=this.free?[]:[...this.course.marks.map(U=>new Pl(U,{radius:kd,mark:U})),new Pl(d,{radius:kd*.8,mass:300,mark:{...d,name:"Boa di partenza"}}),new Pl(p,{radius:2.6,mass:7e3,slack:2.5,heavy:!0,mark:{...p,name:"Barca comitato"}})];const{reef:v,headsail:g}=Ch(n,45),m={reef:v,reefTarget:v,headsail:g,headsailTarget:g,mainSheet:14,headSheet:12,heel:12,ballast:0},[M,y]=Nh[i].skill,x=Ai(n);this.pace=Math.max(1.5,x.up.vmg*ae),this.entries=[];const S=l.length+u,[_,T]=Ot(e+90),[R,w]=Ot(e),b=U=>{const W=Array.from({length:U},(V,nt)=>nt);for(let V=U-1;V>0;V--){const nt=Math.floor(f()*(V+1));[W[V],W[nt]]=[W[nt],W[V]]}return W},C=U=>S>1?-.74+1.66*I[U]/(S-1):.3,I=b(S),F=b(S),B=U=>{if(this.free)return{x:_*U*45,z:T*U*45,heading:Xt(e-70),speed:5,twa:70};if(this.countdown<=60){const Ut=this.pace*this.countdown*.8+8,Zt=(this.course.line.half-12)*C(U)+Ut*Math.tan(x.up.twa*Math.PI/180);return{x:_*Zt-R*Ut,z:T*Zt-w*Ut,heading:Xt(e-x.up.twa),speed:x.up.speed*.6,twa:x.up.twa}}const W=F[U]%3,V=Math.floor(F[U]/3),nt=W%2?1:-1,ot=(V-Math.floor((S-1)/3)/2)*78+W*22-22,ft=130+W*62;return{x:_*ot-R*ft,z:T*ot-w*ft,heading:Xt(e+90*nt),speed:x.up.speed*.6,twa:-90*nt}},O=(U,W,V,nt,ot)=>{const ft=C(U);this.entries.push({...W,slot:ft,boat:new bS({light:nt,...B(U),...m,skill:V}),skipper:new ta({slot:ft,startDelay:ot,minHold:35+f()*50,patrol:10+f()*60,turn:U/S}),leg:0,started:this.free,ocs:!1,finished:!1,time:null,penalty:0,splits:[],lastContact:-1e9,lastMark:-1e9,remote:!1,fresh:!1})};l.forEach((U,W)=>O(W,{id:U.id,name:U.name,human:!0,player:U.id===c,...Zp(W)},1,U.id!==c,3)),Mo.slice(0,u).forEach((U,W)=>O(l.length+W,{id:`pc${W}`,player:c===`pc${W}`,...U},M+(y-M)*f(),c!==`pc${W}`,2+f()*(i==="esperto"?2:i==="medio"?5:11))),this.entries.sort((U,W)=>(W.player?1:0)-(U.player?1:0))}get player(){return this.entries[0]}emit(t,e,n={}){this.events.push({type:t,entry:e,...n})}drainEvents(){return this.events.splice(0)}step(t,e){const n=this.clock;if(this.clock+=t,!this.free){n<0&&this.clock>=0&&this.#t();for(const i of this.signals)n<-i.at+1e-6&&this.clock>=-i.at+1e-6&&this.emit("signal",null,{signal:i});this.entries.forEach((i,s)=>{!i.finished&&!(i.remote&&i.fresh)&&this.#e(i,e[s])}),this.umpire.step(t),this.#n()}}#t(){for(const t of this.entries){if(t.remote&&t.fresh)continue;const[e,n]=Ot(t.boat.heading),i=oi(this.course,t.boat.x+e*6.1,t.boat.z+n*6.1);if(i<=0)continue;const s=Math.max(1,Math.round(i/this.pace)),a=$a.early+$S*s;Object.assign(t,{ocs:!0,started:!0,startTime:0}),t.penalty+=a,this.emit("ocs",t,{early:s,seconds:a})}this.emit("gun",null)}#e(t,e){const n=t.boat;if(this.clock<0)return;if(!t.started){Bd(this.course,e,n)===1&&(t.started=!0,t.startTime=this.clock,this.emit("started",t));return}const i=this.course.marks[t.leg];i?RS(i,e,n)&&(t.leg++,t.splits.push(this.clock),this.emit("mark",t,{mark:i})):Bd(this.course,e,n)===-1&&(t.finished=!0,t.time=this.clock+t.penalty,this.emit("finish",t))}#n(){const t=this.entries;for(let e=0;e<t.length;e++){for(const n of this.floats)this.#i(t[e],n);for(let n=e+1;n<t.length;n++){const i=t[e],s=t[n];if(!this.referee&&e)break;const a=zw(i.boat,s.boat);if(!a)continue;if(i.boat.speed<3&&s.boat.speed<3)for(const[c,h]of[[i,-qd],[s,qd]])c.remote&&c.fresh||(c.boat.pushX+=(a.nx*h-c.boat.pushX)*.2,c.boat.pushZ+=(a.nz*h-c.boat.pushZ)*.2);a.impulse>60&&this.emit("hit",i,{other:s,impulse:a.impulse,x:a.x,z:a.z});for(const c of[i,s])a.impulse>$d&&!(c.remote&&c.fresh)&&(c.boat.damage=Math.min(.6,c.boat.damage+(a.impulse-$d)/9e4));if(!this.referee||i.finished||s.finished||this.clock-Math.max(i.lastContact,s.lastContact)<15)continue;i.lastContact=s.lastContact=this.clock;const{entry:o,rule:l}=this.umpire.judge(i,s);this.sentence(o,o===i?s:i,l,this.clock>=0?$a.contact:0)}}}sentence(t,e,n,i,s=null){t.remote&&t.fresh||(t.penalty+=i),(this.referee||s)&&(this.calls.push({n:s??(this.calls.at(-1)?.n??0)+1,who:t.id,other:e.id,rule:n,seconds:i}),this.calls.length>6&&this.calls.shift()),this.emit("contact",t,{other:e,rule:n,seconds:i})}#i(t,e){const n=e.collide(t.boat);n&&(n.impulse>30&&this.emit("hit",t,{float:e,impulse:n.impulse,x:n.x,z:n.z}),!(t.finished||this.clock<0||this.clock-t.lastMark<20||t.remote&&t.fresh)&&(t.lastMark=this.clock,t.penalty+=$a.mark,this.emit("touch",t,{mark:e.mark,seconds:$a.mark})))}toLine(t){const e=t.boat,[n,i]=Ot(e.heading),[s,a]=Ot(e.cog),o=-oi(this.course,e.x+n*6.1,e.z+i*6.1),l=oi(this.course,s,a)*e.sog*ae;return{gap:o,time:o<=0?0:l>.25?o/l:null}}remaining(t){if(t.finished)return 0;let{x:e,z:n}=t.boat,i=0;for(const s of this.course.marks.slice(t.leg))i+=en(e,n,s.x,s.z),e=s.x,n=s.z;return i+en(e,n,0,0)+(t.started?0:1)}standings(){return[...this.entries].sort((t,e)=>t.finished&&e.finished?t.time-e.time:t.finished!==e.finished?t.finished?-1:1:this.remaining(t)+t.penalty*3-(this.remaining(e)+e.penalty*3)).map((t,e)=>({entry:t,place:e+1}))}}const xr=1/60,kl={trim:.02,crew:.01,route:.01};class Yd{constructor({conditions:t,courseId:e,level:n,rivals:i,seed:s=11,crew:a,me:o,countdown:l}){this.conditions={...t};const c=this.conditions;this.wind=new s1({...c,seed:s}),this.current={speed:c.currentSpeed??0,dir:c.currentDir??0},this.sea=new e1({...this.#t(),seed:s}),this.base=Is(c.tws),this.race=new YS({courseId:e,twd:c.twd,tws:c.tws,level:n,rivals:i,seed:s,current:this.current,crew:a,me:o,countdown:l}),this.pilot=new LS,this.assist={trim:!0,crew:!1},this.helm=0,this.steered=!1,this.route=[],this.twsSmooth=c.tws,this.crew=new kp,this.shade=null,this.accumulator=0,this.time=0,this.playerEnv=this.wind.at(this.player.x,this.player.z)}get waypoint(){return this.route[0]??null}set waypoint(t){this.route=t?[t]:[]}get player(){return this.race.player.boat}#t(){const t=this.conditions,e=Is(t.tws,t.fetch);return{hs:t.hs??e.hs,tp:t.tp??e.tp,from:t.waveFrom??t.twd,swell:t.swell?.hs>.05?t.swell:null,current:this.current}}setConditions(t,e=!0){const n=Object.assign(this.conditions,t);this.wind.set(n,this.player),this.base=Is(n.tws),this.current.speed=n.currentSpeed??0,this.current.dir=n.currentDir??0,e&&this.sea.transitionTo(this.#t())}windFor(t){const{x:e,z:n}=t.boat,i=this.wind.at(e,n);let s=1,a=null,o=1;for(const l of this.race.entries){if(l===t||Math.abs(l.boat.x-e)>200||Math.abs(l.boat.z-n)>200)continue;const c=r1(e,n,l.boat);o*=c,c<s&&(s=c,a=l)}return i.tws*=Math.max(.45,o),i.shade=s<.9?a:null,i}nextGust(t=25){const{wind:e,player:n}=this,i=e.gust-e.tws;if(i<1.2)return null;const[s,a]=Ot(n.cog),[o,l]=e.axis,c=n.sog*ae,h=e.tws*ae*.8,u=d=>e.gustAt(n.x+(s*c-o*h)*d,n.z+(a*c-l*h)*d),f=d=>Math.round(e.tws+Math.max(0,d)*i);if(u(0)>.34)return{in:0,tws:f(u(0))};for(let d=1;d<=t;d++)if(u(d)>.42)return{in:d,tws:f(Math.max(u(d),u(d+2),u(d+4)))};return null}destination(){if(this.waypoint)return this.waypoint;const{race:t}=this,e=t.player;return t.free||e.finished?null:ta.destination(e,t.course)}advance(t,e=1){this.accumulator+=Math.min(t,.1)*e;let n=0;for(;this.accumulator>=xr&&n++<120;)this.tick(xr),this.accumulator-=xr;n>=120&&(this.accumulator=0)}advanceTo(t){const e=t-this.time;e>120&&this.skip(e-1);for(let n=0;this.time+xr<=t&&n<900;n++)this.tick(xr)}skip(t){this.time+=t,this.wind.advance(t),this.sea.advance(t);const e=this.race.entries.map(({boat:n})=>({x:n.x,z:n.z}));this.race.step(t,e)}tick(t){this.time+=t,this.wind.advance(t),this.sea.advance(t);const e=this.race.entries.map(({boat:i})=>({x:i.x,z:i.z}));this.count=(this.count??0)+1,this.race.entries.forEach((i,s)=>{if(i.player)this.#a(t,i);else{const{boat:a,ahead:o}=i;if((this.count+s)%2){this.#e(t,i);return}let l=t;o&&(a.x-=o.x,a.z-=o.z,a.heading=Xt(a.heading-o.h),l+=o.dt,i.ahead=null);const c=this.windFor(i);i.air=Vd(i.air,c,l),i.finished&&!(i.remote&&i.fresh)?this.#i(a,l):i.remote&&i.fresh?this.#n(l,i):i.skipper.update(l,i,this.race,{...i.air,shade:c.shade}),a.step(l,this.#r(c))}});for(const i of this.race.floats)i.step(t,this.sea,this.current,this.wind.at(i.x,i.z));this.race.step(t,e);const n=this.waypoint;n&&Math.hypot(this.player.x-n.x,this.player.z-n.z)<25&&(this.route.shift(),this.race.emit("waypoint",this.race.player,{left:this.route.length}))}#e(t,e){const{boat:n}=e,[i,s]=Ot(n.cog),a=n.sog*ae*t;e.ahead={x:i*a,z:s*a,h:n.yawRate*t,dt:t},n.x+=e.ahead.x,n.z+=e.ahead.z,n.heading=Xt(n.heading+e.ahead.h)}#n(t,{boat:e,fix:n}){if(!n)return;const i=Math.min(1,t/.35);e.x+=n.x*i,e.z+=n.z*i,e.heading=Xt(e.heading+n.h*i),n.x-=n.x*i,n.z-=n.z*i,n.h-=n.h*i}#i(t,e){t.setHeadsail("solent"),t.rudderCmd=Ur(t,Xt(t.twd-(Math.sign(t.twa)||1)*75)),Op(t,e),Math.abs(t.twa)<95&&(t.mainSheet=Math.min(85,t.mainSheet+40*e),t.headSheet=Math.min(80,t.headSheet+40*e))}#a(t,e){const{boat:n}=e,i=this.playerEnv=this.windFor(e);if(this.air=Vd(this.air,i,t),this.shade=i.shade,this.twsSmooth+=(i.tws-this.twsSmooth)*Math.min(1,t/20),this.assist.crew){const o=this.pilot.manoeuvre,c=this.race.free||this.race.clock>-40?o?.type==="tack"&&n.ballastTarget?Math.sign(o.twa):null:0;this.crew.update(t,n,this.twsSmooth,jp(e,this.race,this.air.twd),{ballast:c,allowFlying:this.race.free||this.race.clock>=0})}this.helm?(this.steered=!0,this.pilot.manoeuvre=null):this.steered&&(this.steered=!1,this.pilot.mode!=="off"&&this.pilot.set(this.pilot.mode==="route"?"wind":this.pilot.mode,n));const{skipper:s}=e;s.luff=!1,this.starting=this.pilot.mode==="route"&&!this.waypoint&&!this.race.free&&this.race.clock<0;const a=this.helm?null:this.starting&&!this.pilot.manoeuvre?this.pilot.follow(n,s.start(t,e,this.race,this.air)):this.pilot.update(n,t,this.destination(),{...this.air,current:this.current},this.race.free?null:o=>this.#s(t,e,o));e.intent=this.pilot.course,e.easing=s.luff,n.rudderCmd=a??this.helm,n.skill=1-(this.assist.trim?kl.trim:0)-(this.assist.crew?kl.crew:0)-(this.pilot.mode==="route"?kl.route:0),this.assist.trim&&this.pilot.manoeuvre?.type!=="gybe"&&s.trim(t,n),n.step(t,this.#r(i))}#s(t,e,n){if((this.looked=(this.looked??1)+t)>=.2){this.looked=0;const i=e.skipper.choice=e.skipper.clear(e,this.race,this.air,n);this.safe=i.urgent?i.heading:null,e.skipper.luff=i.luff}return this.safe??null}#r(t){return{tws:t.tws,twd:t.twd,currentSpeed:this.current.speed,currentDir:this.current.dir,sea:this.sea,base:this.base}}}const Ya={solent:["Il solent","cazzato"],trinchetta:["La trinchetta","cazzata"],code0:["Il code 0","cazzato"],gennaker:["Il gennaker","cazzato"]};function jS(r,t){const{race:e,air:n}=r,i=-e.clock;if(i>70){const l=n?Wt(n.twd,e.course.line.up):0;return Math.abs(l)>3?`Vento girato di ${Math.round(Math.abs(l))}°: conviene partire ${l>0?"vicino al comitato":"vicino alla boa"}`:null}const{gap:s,time:a}=e.toLine(t);if(s<0)return"Sei oltre la linea: rientra prima del via o prendi penalità";if(r.starting&&r.helm===0)return null;if(a===null)return i<35?"Punta la linea: il via è vicino":null;const o=Math.round(i-a);return o>8&&s<120?`In anticipo di ${o} s: lasca o allontanati`:o<-8?`In ritardo di ${-o} s: cazza e punta la linea`:null}function KS(r){const{race:t,player:e,assist:n}=r,i=t.player,s=Math.abs(e.heelSteady),a=Math.abs(e.steady?.twa??e.twa);if(e.irons&&e.speed<2)return"Sei fermo nel vento: poggia per riprendere velocità";if(s>36)return n.trim?"Sbandamento eccessivo: riduci tela o poggia":"Sbandamento eccessivo: lasca la randa";if(e.kiteStress>.45)return`${Ya[e.headsail][0]} sta per rompersi: ammaina`;if(a>172&&e.tws>12)return"Rischio di strambata: orza un poco";if(r.shade&&(t.free||t.clock>5))return`Sei nella coperta di ${r.shade.name}: cerca aria pulita`;if(!t.free&&t.clock<0&&t.clock>-130){const l=jS(r,i);if(l)return l}if(e.manoeuvring||r.pilot.manoeuvre)return null;if(!n.trim){const l=e.mainSheet-e.idealMain,c=e.headSheet-e.idealHead;if(l>10)return"La randa fileggia: cazza";if(c>10)return`${Ya[e.headsail][0]} fileggia: cazza`;if(l<-18)return"La randa è troppo cazzata: lasca";if(c<-18)return`${Ya[e.headsail][0]} è troppo ${Ya[e.headsail][1]}: lasca`}if(!n.crew&&t.clock>5){const l=Ch(r.twsSmooth,e.twa,{reef:e.reefTarget,headsail:e.headsailTarget});if(l.reef>e.reefTarget&&s>25)return"Troppa tela: prendi una mano di terzaroli";if(l.reef<e.reefTarget)return"Puoi togliere una mano di terzaroli";if(ge[l.headsail].flying&&e.headsailTarget!==l.headsail&&!e.lost[l.headsail])return`Angolo buono per il ${ge[l.headsail].name.toLowerCase()}`;if(!ge[l.headsail].flying&&ge[e.headsailTarget].flying)return`Troppo stretto o troppo vento per il ${ge[e.headsailTarget].name.toLowerCase()}`;if(s>20&&l.ballast&&e.ballastTarget!==l.ballast)return"Riempi la zavorra sopravento"}return Math.abs(Wt(e.cog,e.heading))>160?"La corrente ti porta indietro":null}const L=r=>document.getElementById(r),Be=(r,t=1)=>r.toFixed(t).replace(".",",");function Et(r,t){r.textContent!==t&&(r.textContent=t)}function fn(r,t,e){const n=L(r);n.setAttribute("role","radiogroup"),n.replaceChildren(...(Array.isArray(t)?t:Object.entries(t)).map(([a,o])=>{const l=document.createElement("label"),c=document.createElement("input"),h=document.createElement("span");return Object.assign(c,{type:"radio",name:`seg-${r}`,value:a}),h.textContent=o,c.addEventListener("change",()=>e(a)),c.addEventListener("click",u=>{u.detail&&c.blur()}),l.append(c,h),l}));const i=[...n.querySelectorAll("input")],s=a=>i.forEach(o=>{o.checked=o.value===String(a)});return s.input=a=>i.find(o=>o.value===String(a)),s}const ZS={off:"A mano",heading:"Prua",wind:"Vento",route:"Rotta"},JS=[["A D / ← →","Timone"],["W S","Cazza e lasca la randa"],["E Q","Cazza e lasca la vela di prua"],["T","Vira o stramba"],["P","Cambia modo del pilota"],[", .","Pilota: 1° a sinistra o a dritta (10° con Maiusc)"],["R","Prendi una mano"],["Maiusc R","Molla una mano"],["G","Issa o ammaina la vela volante adatta"],["Z","Zavorra sopravento o vuota"],["C","Cambia vista"],["X","Velocità del tempo"],["M","Audio"],["F","Schermo intero"],["V","Carta"],["B","Vele e zavorra"],["Spazio","Pausa"]];class QS{constructor(t){this.game=t,this.keys=new Set,this.pad=0,this.#t(),this.#e(),this.#n(),L("turn").onclick=()=>this.turn(),this.pilotSeg=fn("pilotMode",ZS,e=>this.setPilot(e)),L("nudge").onclick=e=>{const n=+e.target.dataset?.d;n&&this.nudge(n)},L("openSails").onclick=()=>this.toggleSails(),L("pilotChip").onclick=()=>this.togglePilot(),L("closeSails").onclick=()=>document.body.classList.remove("sails-open")}toggleSails(t=!document.body.classList.contains("sails-open")){document.body.classList.toggle("sails-open",t),t&&this.togglePilot(!1)}togglePilot(t=L("pilot").hidden){L("pilot").hidden=!t,L("pilotChip").setAttribute("aria-expanded",String(t)),t&&innerWidth<800&&document.body.classList.remove("sails-open")}get busy(){return!L("pilot").hidden||document.body.classList.contains("sails-open")||!!this.pad}get boat(){return this.game.world.player}readHelm(){if(this.pad)return this.pad;const t=this.keys;return(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0)}release(){this.keys.clear(),this.pad=0}#t(){const t=e=>e?.closest?.("input:not([type=range]):not([type=checkbox]):not([type=radio]), select, textarea, dialog");addEventListener("keydown",e=>{if(!this.game.active||this.game.chart.open&&!["KeyV","Escape"].includes(e.code)||e.ctrlKey||e.metaKey||e.altKey||t(e.target)||e.target.matches?.("input[type=range], input[type=radio]")&&e.code.startsWith("Arrow"))return;if(["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","ArrowLeft","ArrowRight"].includes(e.code)){this.keys.add(e.code),e.preventDefault();return}if(e.repeat)return;const{boat:s,game:a}=this,l={Space:()=>a.pause(),KeyT:()=>this.turn(),KeyP:()=>this.setPilot(zl[(zl.indexOf(a.world.pilot.mode)+1)%zl.length]),Comma:()=>this.nudge(e.shiftKey?-10:-1),Period:()=>this.nudge(e.shiftKey?10:1),KeyC:()=>a.nextView(),KeyX:()=>a.nextWarp(),KeyM:()=>a.toggleSound(),KeyF:()=>a.fullscreen(),Escape:()=>a.chart.open?a.chart.hide():a.pause(),KeyV:()=>a.chart.open?a.chart.hide():a.chart.show(),KeyB:()=>this.toggleSails(),KeyR:()=>this.setReef(s.reefTarget+(e.shiftKey?-1:1)),KeyG:()=>this.setHeadsail(ge[s.headsailTarget].flying?"solent":Math.abs(s.twa)<108||s.lost.gennaker?"code0":"gennaker"),KeyZ:()=>this.setBallast(s.ballastTarget?0:Math.sign(s.twa)||1)}[e.code];l&&(e.preventDefault(),l())}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.release())}#e(){const t=L("pad");let e=null;const n=s=>{const a=t.getBoundingClientRect(),o=j((s.clientX-(a.left+a.width/2))/(a.width/2-24),-1,1);this.pad=Math.abs(o)<.05?1e-4:Math.sign(o)*Math.abs(o)**1.35};t.addEventListener("pointerdown",s=>{e=s.pointerId,t.setPointerCapture(e),n(s)}),t.addEventListener("pointermove",s=>{s.pointerId===e&&n(s)});const i=s=>{s.pointerId===e&&(e=null,this.pad=0)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}#n(){const t=()=>{this.game.world.assist.trim&&(this.setAssist("trim",!1),this.game.say("Scotte in manuale"))},e=n=>n.addEventListener("pointerup",()=>setTimeout(()=>n.blur()));L("main").addEventListener("input",n=>{t(),this.boat.mainSheet=+n.target.value}),L("head").addEventListener("input",n=>{t(),this.boat.headSheet=+n.target.value});for(const n of["main","head","windNow"])e(L(n));this.reefSeg=fn("reef",{0:"Piena",1:"1ª",2:"2ª",3:"3ª"},n=>this.setReef(+n)),this.headSeg=fn("headsail",Object.entries(ge).map(([n,i])=>[n,i.short]),n=>this.setHeadsail(n)),this.ballastSeg=fn("ballast",[[-1,"Sinistra"],[0,"Vuota"],[1,"Dritta"]],n=>this.setBallast(+n)),L("trim").onchange=n=>this.setAssist("trim",n.target.checked),L("crew").onchange=n=>this.setAssist("crew",n.target.checked)}#i(){this.game.world.assist.crew&&(this.setAssist("crew",!1),this.game.say("Manovre in manuale"))}setAssist(t,e){this.game.world.assist[t]=e,L(t).checked=e,this.game.settings[t]=e,this.game.save()}setReef(t){t<0||t>3||(this.#i(),this.boat.setReef(t))}setHeadsail(t){this.#i(),this.boat.setHeadsail(t)||this.game.say(`${ge[t].name} rotto: non si può più issare`,!0)}setBallast(t){this.#i(),this.boat.setBallast(t)}turn(){const{world:t}=this.game;if(!t.pilot.manoeuvre){if(t.player.irons&&t.player.speed<2.5){this.game.say("Barca ferma: prima poggia e riprendi velocità",!0);return}this.game.say(t.pilot.turn(t.player)==="tack"?"Si vira":"Si stramba")}}setPilot(t){const{world:e,sound:n}=this.game,{pilot:i,player:s}=e,a=i.steering;i.set(t,s),t==="off"?(n.beep(520,.18),this.game.say("Pilota staccato: timoni tu")):(n.beep(a?880:660,.09),a||setTimeout(()=>n.beep(990,.12),110),this.game.say(t==="route"&&!e.destination()?"Apri la carta e posa un punto per dire al pilota dove andare":"Pilota inserito"))}nudge(t){const{world:e,sound:n}=this.game,{pilot:i,player:s}=e;i.mode!=="heading"&&i.mode!=="wind"&&this.setPilot("heading"),i.adjust(t),n.beep(740,.05)}pilotStatus(){const{world:t}=this.game,{pilot:e,player:n}=t,i=t.helm!==0,s=o=>`${Math.round(Math.abs(o))}° al vento, mure a ${o>0?"dritta":"sinistra"}`;if(e.manoeuvre&&!i)return["turn",e.manoeuvre.type==="tack"?"Il pilota vira":"Il pilota stramba",`Nuova prua ${Cs(n.twd-e.manoeuvre.twa)}°`];if(e.mode==="off")return["off","Timoni tu","Pilota staccato"];if(i)return["hand","Timoni tu","Se lasci, riprende il pilota"];if(e.mode==="heading")return["on","Pilota attivo",`Tiene prua ${Cs(e.target)}°`];if(e.mode==="wind")return["on","Pilota attivo",`Tiene ${s(e.target)}`];if(t.starting){const{phase:o,luff:l}=t.race.player.skipper;return["on","Pilota attivo",l?"Rallenta: è in anticipo":{attesa:"Aspetta dietro la linea",ritorno:"Va a prendere posto",lancio:"Lancio verso la linea"}[o]]}return!e.plan||!t.destination()?["wait","Pilota in attesa","Posa un punto sulla carta"]:e.giving&&!t.waypoint?["on","Pilota attivo","Dà acqua a un’altra barca"]:["on","Pilota attivo",`${{up:"In bolina",down:"In poppa",reach:"Diretto"}[e.plan.mode]}, verso ${this.game.goal()?.name??"la meta"}`]}update(t){const e=this.keys,n=this.boat,i=26*t,s=(e.has("KeyS")?1:0)-(e.has("KeyW")?1:0),a=(e.has("KeyQ")?1:0)-(e.has("KeyE")?1:0);if(s||a){this.game.world.assist.trim&&this.setAssist("trim",!1),n.mainSheet=j(n.mainSheet+s*i,0,85);const o=ge[n.headsail];n.headSheet=j(n.headSheet+a*i,o.min,o.max)}}refresh(){const t=this.boat,{world:e}=this.game,n=L("pad"),i=(u,f,d)=>{const p=L(u);(document.activeElement!==p||e.assist.trim)&&(p.value=f),Et(L(`${u}Out`),`${Math.round(f)}°`),L(`${u}Ideal`).style.setProperty("--p",`${j((d-p.min)/(p.max-p.min)*100,0,100).toFixed(1)}%`)};i("main",t.mainSheet,t.idealMain),L("head").min=ge[t.headsail].min,i("head",t.headSheet,t.idealHead),Et(L("headLabel"),ge[t.headsail].name),this.reefSeg(t.reefTarget),this.headSeg(t.headsailTarget),this.ballastSeg(Math.sign(t.ballastTarget));for(const u of Object.keys(ge))this.headSeg.input(u).disabled=!!t.lost[u];const s=(u,f,d)=>u.input(f).parentElement.classList.toggle("busy",d);for(const u of[0,1,2,3])s(this.reefSeg,u,u===t.reefTarget&&t.reef!==t.reefTarget);for(const u of Object.keys(ge))s(this.headSeg,u,u===t.headsailTarget&&(t.headsail!==u||t.headTimer>0));for(const u of[-1,0,1])s(this.ballastSeg,u,u===t.ballastTarget&&Math.abs(t.ballast-t.ballastTarget)>.02);const a=Math.round(Math.abs(t.ballast)*750/10)*10;Et(L("wear"),[a?`Zavorra ${a} l a ${t.ballast<0?"sinistra":"dritta"}`:"",t.damage>.01?`Attrezzatura danneggiata ${Math.round(t.damage*100)}%`:"",...Object.keys(t.lost).map(u=>`${ge[u].name} rotto`)].filter(Boolean).join(" · ")),n.style.setProperty("--x",`${(t.rudder*(n.clientWidth/2-27)).toFixed(1)}px`),n.setAttribute("aria-valuenow",Math.round(t.rudder*100)),Et(L("turn"),Math.abs(t.twa)<90?"Vira":"Stramba");const[o,l,c]=this.pilotStatus();L("pilotChip").dataset.state=o,Et(L("pilotTitle"),l),Et(L("pilotInfo"),c),this.pilotSeg(e.pilot.mode),L("nudge").hidden=e.pilot.mode==="route"||e.pilot.mode==="off";const h=o==="on"||o==="turn";this.auto=h,L("pilot").classList.toggle("auto",h),n.classList.toggle("auto",h),Et(L("rudder"),h?"Pilota":"Tu")}}const tb=new TextEncoder,eb=new TextDecoder,ja=r=>{const t=tb.encode(r);return[t.length>>8,t.length&255,...t]};function Bl(r,...t){const e=t.reduce((o,l)=>o+l.length,0),n=[];let i=e;do n.push(i%128|(i>127?128:0)),i=Math.floor(i/128);while(i);const s=new Uint8Array(1+n.length+e);s[0]=r,s.set(n,1);let a=1+n.length;for(const o of t)s.set(o,a),a+=o.length;return s}const nb=30,ib=12e3,sb=26e3,rb=65536;class ab{constructor(t,{Socket:e=globalThis.WebSocket}={}){Object.assign(this,{url:t,Socket:e,topics:new Set,up:!1,tries:0}),this.onUp=this.onDown=this.onMessage=()=>{}}connect(){if(clearTimeout(this.retry),this.closed||this.socket)return;let t;try{t=this.socket=new this.Socket(this.url,"mqtt")}catch{this.#e();return}t.binaryType="arraybuffer",this.rest=new Uint8Array(0),this.heard=Date.now(),this.limit=setTimeout(()=>{this.up||this.#t(t)},8e3),t.onopen=()=>t.send(Bl(16,ja("MQTT"),[4,2,0,nb],ja(`c40${Math.random().toString(36).slice(2,14)}`))),t.onmessage=({data:e})=>{this.socket===t&&this.#n(new Uint8Array(e))},t.onclose=t.onerror=()=>this.#t(t)}#t(t){if(this.socket!==t)return;clearTimeout(this.limit),this.socket=null,t.onclose=t.onerror=t.onmessage=t.onopen=null;try{t.close()}catch{}const e=this.up;this.up=!1,e&&this.onDown(),this.#e()}#e(){this.closed||(clearTimeout(this.retry),this.retry=setTimeout(()=>this.connect(),Math.min(12e3,500*2**this.tries++)))}#n(t){this.heard=Date.now();let e=t;this.rest.length&&(e=new Uint8Array(this.rest.length+t.length),e.set(this.rest),e.set(t,this.rest.length));for(let n=0;;){let i=0,s=0,a=n+1,o=!0;for(;o&&a<e.length;)i+=(e[a]&127)*2**s,s+=7,o=e[a++]>127;if(o||a+i>e.length){this.rest=e.slice(n),this.rest.length>rb&&this.#t(this.socket);return}if(this.#i(e[n],e.subarray(a,a+i)),n=a+i,!this.socket)return}}#i(t,e){const n=t>>4;if(n===2){if(e[1]){this.#t(this.socket);return}clearTimeout(this.limit),this.up=!0,this.tries=0,this.topics.size&&this.#s([...this.topics]),this.onUp()}else if(n===3){const i=e[0]<<8|e[1],s=2+i+(t&6?2:0);this.onMessage(eb.decode(e.subarray(2,2+i)),e.slice(s))}}#a(t){try{this.socket.send(t)}catch{this.#t(this.socket)}}#s(t){this.#a(Bl(130,[0,1],...t.map(e=>[...ja(e),0])))}subscribe(t){this.topics.has(t)||(this.topics.add(t),this.up&&this.#s([t]))}publish(t,e){this.up&&!(this.socket.bufferedAmount>2e5)&&this.#a(Bl(48,ja(t),e))}tend(){if(!this.socket)return;const t=Date.now()-this.heard;this.up&&t>sb?this.#t(this.socket):this.up&&t>ib&&this.#a(new Uint8Array([192,0]))}wake(){this.tries=0,this.socket?this.tend():this.connect()}close(){this.closed=!0,clearTimeout(this.retry),clearTimeout(this.limit);const t=this.socket;if(this.socket=null,!!t){t.onclose=t.onerror=t.onmessage=t.onopen=null;try{this.up&&t.send(new Uint8Array([224,0])),t.close()}catch{}this.up=!1}}}let Rn=null,ob=0;const wo=new Map;function lb(){if(Rn===null)try{const r=URL.createObjectURL(new Blob(["const t={};onmessage=({data:[id,ms]})=>{clearInterval(t[id]);delete t[id];if(ms)t[id]=setInterval(()=>postMessage(id),ms)}"],{type:"text/javascript"}));Rn=new Worker(r),Rn.onmessage=({data:t})=>wo.get(t)?.run(),Rn.onerror=()=>{Rn=!1;for(const t of wo.values())t.plain()}}catch{Rn=!1}}function Uh(r,t){const e=++ob,n={run:t,plain(){n.timer=setInterval(t,r),n.timer.unref?.()}};return typeof Worker=="function"&&typeof document=="object"?lb():Rn=!1,wo.set(e,n),Rn?Rn.postMessage([e,r]):n.plain(),()=>{wo.delete(e),clearInterval(n.timer),Rn&&Rn.postMessage([e,0])}}const cb={},Ar="class40om3",jd="ABCDEFGHJKMNPQRSTUVWXYZ23456789",So=5,An={ventotene:"Ventotene",ponza:"Ponza",capri:"Capri",ischia:"Ischia"},hb=(r=Math.random)=>Array.from({length:So},()=>jd[Math.floor(r()*jd.length)]).join(""),Kd=r=>String(r??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,So),ub=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],th=(r,t)=>{for(const[e,n]of Object.entries(t))e!=="__proto__"&&(n===null?delete r[e]:r[e]=n);return r},so=r=>r&&typeof r=="object"&&!Array.isArray(r),Jp=r=>new Promise(t=>{setTimeout(t,r)}),db={network:"Non riesco a raggiungere il servizio di gioco online. Controlla la connessione: su reti aziendali o scolastiche può essere bloccato.",secure:"Le sale private funzionano solo dalla pagina web del gioco."},zs=(r,t)=>Object.assign(new Error(t??db[r]??"Il collegamento con la sala non riesce."),{type:r});class Qp{constructor(){this.onState=this.onLeave=this.onDown=this.onUp=this.onTaken=()=>{},this.mine={}}wake(){}}const fb=2500,pb=9e3,mb=new Set(["s","b","t","echo","ping"]),Hl=new TextEncoder,Zd=new TextDecoder;class gb extends Qp{settle=1600;constructor({pid:t=`g${Math.random().toString(36).slice(2,12)}`,urls:e=ub,Socket:n}={}){super(),this.pid=t,this.boot=Date.now(),this.n=0,this.peers=new Map,this.down=!0,this.chain=Promise.resolve(),this.lines=e.map((i,s)=>{const a=new ab(i,n&&{Socket:n});return a.bit=1<<s,a.onUp=()=>{this.#e(a),this.#n()},a.onDown=()=>this.#n(),a.onMessage=(o,l)=>this.#l(o,l),a})}get links(){return this.lines.reduce((t,e)=>t|(e.up?e.bit:0),0)}async#t(){for(const t of this.lines)t.connect();this.stop=Uh(1e3,()=>this.#i());for(const t=Date.now();!this.links;await Jp(60)){if(this.closed)throw zs("closed","");if(Date.now()-t>14e3)throw this.close(),zs("network")}}async open(t){if(this.code=t,t in An)this.topic=`${Ar}/${t}`;else{const{subtle:e}=globalThis.crypto??{};if(!e)throw zs("secure");const n=async i=>new Uint8Array(await e.digest("SHA-256",Hl.encode(`${i}:${t}`)));this.topic=`${Ar}/p/${[...(await n("canale")).slice(0,12)].map(i=>i.toString(16).padStart(2,"0")).join("")}`,this.key=await e.importKey("raw",await n("chiave"),"AES-GCM",!1,["encrypt","decrypt"])}this.port=`${Ar}/porti`;for(const e of this.lines)e.subscribe(this.topic),t in An&&e.subscribe(this.port);await this.#t()}#e(t){if(!this.topic){this.#o({k:"q"}),this.#h();return}this.#r("q",null,[t])}#n(){const t=!!this.links;if(t&&this.topic&&this.#s(),t&&this.down){for(const e of this.peers.values())e.at=Date.now();clearTimeout(this.falling),this.down=!1,this.told&&(this.told=!1,this.onUp())}!t&&!this.down&&(this.down=!0,clearTimeout(this.falling),this.falling=setTimeout(()=>{!this.closed&&this.down&&(this.told=!0,this.onDown())},2500))}#i(){const t=Date.now(),e=t-(this.tended??t)>4e3;this.tended=t;for(const n of this.lines)n.tend();if(e)for(const n of this.peers.values())n.at=t;this.topic&&t-(this.sent??0)>=fb-200&&this.#s();for(const[n,i]of this.peers)t-i.at>pb&&!this.down&&(this.peers.delete(n),this.onLeave(n));this.info&&t-(this.announced??0)>=4e3&&this.#u(),this.menu&&t-(this.greeted??0)>=4e3&&this.#h(),this.look?.()}#a(){let t=this.links;for(const e of this.peers.values())t&=e.links;return t?[this.lines.find(e=>t&e.bit)]:this.lines}#s(){this.sent=Date.now(),this.#r("f",this.mine)}publish(t){th(this.mine,t),this.topic&&!this.closed&&this.#r("p",t,Object.keys(t).every(e=>mb.has(e))?this.#a():this.lines)}#r(t,e,n=this.lines){const i=Hl.encode(JSON.stringify([this.pid,this.boot,++this.n,t,this.links,e])),{topic:s,key:a}=this;if(!a){for(const o of n)o.publish(s,i);return}this.chain=this.chain.then(async()=>{const o=crypto.getRandomValues(new Uint8Array(12)),l=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:o},a,i)),c=new Uint8Array(12+l.length);c.set(o),c.set(l,12);for(const h of n)h.publish(s,c)}).catch(()=>{})}#l(t,e){if(!this.closed){if(t===this.port){this.#d(e);return}if(t===this.topic){if(!this.key){this.#c(e);return}this.arrivals=(this.arrivals??Promise.resolve()).then(async()=>this.#c(new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:e.slice(0,12)},this.key,e.slice(12))))).catch(()=>{})}}}#c(t){let e;try{e=JSON.parse(Zd.decode(t))}catch{return}if(this.closed||!Array.isArray(e))return;const[n,i,s,a,o,l]=e;if(typeof n!="string"||n.length>24||!Number.isFinite(i+s))return;if(n===this.pid){i>this.boot&&this.onTaken();return}let c=this.peers.get(n);if(!(c&&(i<c.boot||i===c.boot&&s<=c.n))&&!(a==="q"&&(Date.now()-(this.replied??0)>250&&(this.replied=Date.now(),this.#s()),!c))){if(!c||i!==c.boot){if(a!=="f"||!so(l)){a==="p"&&Date.now()-(this.asked??0)>700&&(this.asked=Date.now(),this.#r("q",null));return}this.peers.set(n,c={boot:i})}Object.assign(c,{n:s,at:Date.now(),links:+o||0}),so(l)&&(c.state=a==="f"?l:th({...c.state},l),this.onState(n,c.state))}}#o(t){const e=Hl.encode(JSON.stringify({...t,id:this.pid}));for(const n of this.lines)n.publish(this.port,e)}#u(){this.announced=Date.now(),this.#o({k:"s",code:this.code,...this.info})}#h(){this.greeted=Date.now(),this.menu&&this.#o({k:"m",name:this.menu})}announce(t){const e=JSON.stringify(this.info??null);this.info=t,JSON.stringify(t)!==e&&(t?this.#u():this.port&&this.#o({k:"s",code:this.code,n:0}))}#d(t){let e;try{e=JSON.parse(Zd.decode(t))}catch{return}!so(e)||e.id===this.pid||(e.k==="q"?(this.info&&this.#u(),this.menu&&this.#h()):this.hear?.(e))}async browse(t,e,n=""){this.port=`${Ar}/porti`,this.menu=n;const i=new Map,s=new Map;let a=0,o="";this.hear=l=>{const c=Date.now();l.k==="s"&&t.includes(l.code)&&i.set(l.code,{...l,at:c}),l.k==="m"&&(typeof l.name!="string"||!l.name?s.delete(l.id):s.size<60&&s.set(l.id,{name:l.name,at:c})),this.look()},this.look=()=>{if(this.down||!a){o!=="giù"&&this.down&&a&&(o="giù",e(null));return}const l=Date.now(),c=l-a>1500;for(const[f,d]of s)l-d.at>1e4&&s.delete(f);const h={rooms:Object.fromEntries(t.map(f=>{const d=i.get(f);return[f,d&&d.n&&l-d.at<11e3?d:c?null:void 0]})),people:[...s.values()].map(f=>f.name)},u=JSON.stringify(h,(f,d)=>f==="at"?void 0:d===void 0?0:d);u!==o&&(o=u,e(h))};for(const l of this.lines)l.subscribe(this.port);await this.#t(),a=Date.now(),setTimeout(()=>this.look?.(),1600)}greet(t){t!==this.menu&&(t||this.#o({k:"m",name:""}),this.menu=t,this.#h())}wake(){for(const t of this.lines)t.wake();this.links&&this.topic&&(this.#s(),this.#r("q",null))}close(){if(this.closed)return;this.info&&this.announce(null),this.menu&&this.#o({k:"m",name:""}),this.closed=!0,this.look=this.hear=null,clearTimeout(this.falling),this.stop?.();const{lines:t}=this;this.chain.finally(()=>{for(const e of t)e.close()})}}class vb extends Qp{settle=2600;constructor(t=globalThis.claude){super(),this.claude=t}async#t(){if(this.hall)return this.hall;const t=await Promise.race([this.claude.use("room"),Jp(9e3)]);if(!t)throw zs("closed-room","Qui il gioco online non è disponibile. Tu e i tuoi amici dovete aprire il gioco con un account Claude, oppure usare la pagina web.");return this.hall=t}async open(t){this.room=await(await this.#t()).join(`${Ar}-${t.toLowerCase()}`),this.code=t,this.stop=this.room.onPeers(e=>this.#e(e),()=>{this.closed||this.onDown()}),this.stopLine=this.room.onConnection(e=>{if(e===this.on)return;const n=this.on===void 0;this.on=e,n||(e?this.onUp:this.onDown)()}),this.publish(this.mine)}#e({joined:t,updated:e,left:n}){for(const i of[...t,...e])!i.sameTab&&i.kind!=="agent"&&this.onState(i.peer,i.presence);for(const i of n)this.onLeave(i.peer)}announce(t){const e=JSON.stringify(t??null);e!==this.told&&(this.told=e,this.hall?.presence({sala:t?{code:this.code,...t}:null}).catch(()=>{}))}publish(t){th(this.mine,t),this.room?.presence(t).catch(()=>{})}close(){this.closed||(this.told&&this.announce(null),this.menu&&this.hall?.presence({chi:null}).catch(()=>{}),this.closed=!0,this.stop?.(),this.stopLine?.(),this.room?.leave().catch(()=>{}))}async browse(t,e,n=""){const i=await this.#t();let s=!1;this.refresh=()=>{const a=i.peers().filter(l=>!l.sameTab),o=a.map(l=>l.presence?.sala).filter(so);e({rooms:Object.fromEntries(t.map(l=>[l,o.find(c=>c.code===l)??(s?null:void 0)])),people:a.map(l=>l.presence?.chi).filter(l=>typeof l=="string")})},this.greet(n),this.stop=i.onPeers(()=>{this.closed||this.refresh()}),setTimeout(()=>{s=!0,this.closed||this.refresh()},2e3)}greet(t){t!==this.menu&&(this.menu=t,this.hall?.presence({chi:t||null}).catch(()=>{}))}}function xb(r){if(globalThis.claude?.use)return new vb;const t=cb?.VITE_BROKERS;return new gb({pid:r,...t&&{urls:t.split(",")}})}const Rr=r=>r<1e3?`${Math.round(r/10)*10} m`:`${Be(r/ff,r<18520?2:1)} mg`;class _b{constructor(){this.until=0,this.touched=performance.now();const t=()=>{this.touched=performance.now()};for(const e of["pointerdown","pointermove","keydown","wheel"])addEventListener(e,t,{capture:!0,passive:!0});L("moreDials").onclick=()=>{const e=document.querySelector("#dials .more");e.hidden=!e.hidden,L("moreDials").setAttribute("aria-expanded",String(!e.hidden))}}presence(t,e,n,i){const s=i-this.touched,a=t==="sempre"||n?"on":t==="mare"?s>2500?"clean":"on":e&&s>8e3?"idle":"on";document.body.dataset.hud!==a&&(document.body.dataset.hud=a)}gust(t){const e=L("puff"),n=e.querySelector("span");e.classList.toggle("show",!!t),L("tws").classList.toggle("puff",t?.in===0),t&&(e.classList.toggle("now",t.in===0),e.style.setProperty("--f",t.in===0?1:(1-t.in/25).toFixed(2)),Et(n,t.in===0?`Raffica ${t.tws} kn`:`Raffica ${t.tws} kn fra ${t.in} s`))}say(t,e=!1,n=3){const i=L("hint");Et(i,t),i.classList.add("show"),i.classList.toggle("alert",e),this.until=performance.now()+n*1e3,this.alerting=e}advise(t,e){const n=L("hint");if(e<this.until)return;t!==this.tip&&(this.tip=t,this.tipSince=e);const i=!!t&&e-this.tipSince>1200;i&&(Et(n,t),n.classList.remove("alert")),n.classList.toggle("show",i)}instruments(t){const e=t.steady??t;Et(L("sog"),Be(e.sog));const n=(s,a)=>{const o=L(s);Et(o,`${Math.round(Math.abs(a))}°`),o.className=a<0?"p":"s"};n("twa",e.twa),n("awa",e.awa),Et(L("tws"),Be(e.tws,e.tws<9.95?1:0)),Et(L("aws"),Be(e.aws,0)),Et(L("hdg"),Cs(t.heading)),Et(L("cog"),Cs(e.cog)),Et(L("vmg"),Be(Math.abs(e.sog*Math.cos(qt(Wt(e.twd,e.cog)))))),Et(L("perf"),t.polar>.5?`${Math.min(199,Math.round(e.speed/t.polar*100))}`:"–");const i=Math.abs(e.heel);Et(L("heel"),`${Math.round(i)}°`),L("heel").className=i>27?"warn":"",Et(L("lee"),`${Math.round(Math.abs(t.leeway))}°`)}race(t,e){const{race:n}=t,i=n.player,s=t.player,a=!n.free&&n.clock<0;if(Et(L("clock"),n.free?Rs(n.clock):Rs(a?Math.ceil(-n.clock):i.finished?i.time:n.clock)),document.querySelector(".clock").classList.toggle("soon",a&&n.clock>-11),Et(L("phase"),n.free?"in mare":a?n.signals.findLast(o=>n.clock>=-o.at-.01)?.name??"attesa":i.finished?"arrivato":i.started?n.course.name:"taglia la linea"),a&&!t.waypoint){const{gap:o,time:l}=n.toLine(i);Et(L("goalName"),o<0?"Oltre la linea":"Linea"),Et(L("goalInfo"),o<0?Rr(-o):`${Rr(o)}${l!==null&&l<600?`, ${Math.round(l)} s`:""}`)}else e?(Et(L("goalName"),e.name),Et(L("goalInfo"),`${Cs(li(s.x,s.z,e.x,e.z))}° ${Rr(en(s.x,s.z,e.x,e.z))}`)):(Et(L("goalName"),n.free?"Nessuna rotta":""),Et(L("goalInfo"),""));if(n.free)Et(L("placing"),""),Et(L("penalty"),"");else{const o=n.standings().find(l=>l.entry===i).place;Et(L("placing"),a?"":`${o}ª di ${n.entries.length}`),Et(L("penalty"),i.penalty?`Penalità +${i.penalty} s`:"")}}names(t,e){const n=L("names"),i=e.race.entries.filter(s=>s.human&&!s.player);for(;n.children.length<i.length;)n.append(document.createElement("span"));[...n.children].forEach((s,a)=>{const o=i[a],l=o?.boat,c=o&&en(e.player.x,e.player.z,l.x,l.z)<1500?t.project(l.x,l.heave+20.5,l.z):null;s.hidden=!c||c.x<-40||c.x>innerWidth+40||c.y<50,!s.hidden&&(Et(s,o.fresh?o.name:`${o.name} (pilota)`),s.style.setProperty("--c",`#${o.color.toString(16).padStart(6,"0")}`),s.style.transform=`translate(-50%, -100%) translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`)})}marker(t,e,n){const i=L("marker");if(i.hidden=!e,!e)return;Et(i.lastElementChild,`${e.name} ${Rr(en(n.player.x,n.player.z,e.x,e.z))}`);const s=t.project(e.x,n.sea.heightAt(e.x,e.z)+7,e.z),a=i.offsetWidth/2+8,o=s&&s.x>a&&s.x<innerWidth-a&&s.y>60&&s.y<innerHeight-150;if(i.classList.toggle("edge",!o),o){const h=performance.now();h-this.boxAt<700||(this.boxAt=h,this.boxes=["dials","chart"].map(f=>L(f).getBoundingClientRect()));let{y:u}=s;for(const f of this.boxes)f.width&&s.x+a>f.left&&s.x-a<f.right&&u-i.offsetHeight<f.bottom+6&&(u=f.bottom+8+i.offsetHeight);i.style.transform=`translate(-50%, -100%) translate(${s.x.toFixed(1)}px, ${u.toFixed(1)}px)`;return}const l=t.sideOf(e.x,e.z),c=s&&s.y>60&&s.y<innerHeight-150?s.x>innerWidth/2:l>0;i.style.setProperty("--a",c?"0deg":"180deg"),i.style.flexDirection=c?"row-reverse":"row",i.style.transform=`translate(${c?`calc(${innerWidth-8}px - 100%)`:"8px"}, ${Math.round(innerHeight*.42)}px)`}}const yb=30,Mb=56;function Jd(r,t,e){const{tws:n,twd:i}=r.playerEnv,s=en(t.x,t.z,e.x,e.z),a=li(t.x,t.z,e.x,e.z),o=Wt(i,a),l=Math.abs(o),c=Ai(n),h=l<c.up.twa?c.up.vmg/Math.max(.5,Math.cos(l*Math.PI/180)):l>c.down.twa?Math.abs(c.down.vmg)/Math.max(.5,-Math.cos(l*Math.PI/180)):Qi(n,l);return{d:s,brg:a,twa:o,tack:l<c.up.twa,seconds:s/Math.max(.3,h*ae)}}const Qd=r=>r<90?`${Math.round(r/10)*10} s`:r<5400?`${Math.round(r/60)} min`:`${Math.floor(r/3600)} h ${String(Math.round(r%3600/60)).padStart(2,"0")}`;class wb{constructor(t,e){this.game=t,this.plot=e,this.pin=null,this.open=!1,this.pointers=new Map;const n=e.canvas;n.addEventListener("pointerdown",i=>this.#n(i)),n.addEventListener("pointermove",i=>this.#i(i));for(const i of["pointerup","pointercancel"])n.addEventListener(i,s=>this.#a(s,i==="pointerup"));n.addEventListener("wheel",i=>{i.preventDefault(),this.zoomAt(Math.exp(-i.deltaY*.0014),i.offsetX,i.offsetY)},{passive:!1}),n.addEventListener("keydown",i=>this.#s(i)),L("zoomIn").onclick=()=>this.zoomAt(1.6),L("zoomOut").onclick=()=>this.zoomAt(1/1.6),L("centerChart").onclick=()=>{this.plot.view=null},L("closeChart").onclick=()=>this.hide(),L("goPin").onclick=()=>this.#r(!1),L("addPin").onclick=()=>this.#r(!0),L("dropPin").onclick=()=>{this.pin=null,this.refresh()},L("clearWp").onclick=()=>{t.world.route=[],t.say("Rotta tolta"),this.refresh()},L("chartMode").onclick=()=>{const i=e.mode==="carta";e.mode=i?"polare":"carta",this.refresh()}}show(){this.open=!0,this.pin=null,this.plot.view=null,this.plot.mode="carta",L("bigchart").hidden=!1,this.refresh(),this.plot.canvas.focus({preventScroll:!0})}hide(){this.open=!1,this.pin=null,this.pointers.clear(),this.drag=null,L("bigchart").hidden=!0,this.plot.canvas.blur()}#t(){const t=this.plot;return t.view??={x:t.center.x,z:t.center.z,scale:t.scale}}zoomAt(t,e=this.plot.w/2,n=this.plot.h/2){const i=this.plot,s=this.#t(),a=i.toWorld(e,n),o=j(s.scale*t,.0015,6);s.x=a.x-(e-i.w/2)/o,s.z=a.z-(n-i.h/2)/o,s.scale=o,Object.assign(i.center,{x:s.x,z:s.z}),i.scale=o}#e(t,e){const n=i=>{const[s,a]=this.plot.toScreen(i.x,i.z);return Math.hypot(s-t,a-e)<yb};return this.pin&&n(this.pin)?this.pin:this.game.world.route.find(n)??null}#n(t){if(this.plot.mode!=="carta")return;if(this.plot.canvas.setPointerCapture(t.pointerId),this.plot.canvas.focus({preventScroll:!0}),this.pointers.set(t.pointerId,[t.offsetX,t.offsetY]),this.pointers.size>1){this.drag={kind:"pinch"};return}const e=this.#e(t.offsetX,t.offsetY);if(e){const[n,i]=this.plot.toScreen(e.x,e.z);this.drag={kind:"point",point:e,dx:n-t.offsetX,dy:i-t.offsetY,lift:t.pointerType==="mouse"?0:Mb,moved:0}}else this.drag={kind:"pan",moved:0};this.active=e}#i(t){const e=this.plot.canvas,n=this.pointers.get(t.pointerId);if(!n){e.classList.toggle("grab",!!this.#e(t.offsetX,t.offsetY));return}const i=this.plot,s=this.drag,a=[t.offsetX,t.offsetY],o=a[0]-n[0],l=a[1]-n[1];if(s?.kind==="pinch"){const c=[...this.pointers].find(([h])=>h!==t.pointerId)?.[1];if(c){const h=Math.hypot(n[0]-c[0],n[1]-c[1]),u=Math.hypot(a[0]-c[0],a[1]-c[1]),f=this.#t();f.x-=o/2/f.scale,f.z-=l/2/f.scale,Object.assign(i.center,{x:f.x,z:f.z}),h>8&&u>8&&this.zoomAt(u/h,(a[0]+c[0])/2,(a[1]+c[1])/2)}}else if(s&&(s.moved+=Math.hypot(o,l),s.moved>5))if(s.kind==="pan"){s.on||(s.on=!0,this.#t());const c=this.#t();c.x-=o/c.scale,c.z-=l/c.scale,Object.assign(i.center,{x:c.x,z:c.z}),e.classList.add("moving")}else{s.up=Math.min(1,(s.up??0)+.12),this.#t();const c=i.toWorld(a[0]+s.dx*(1-s.up),a[1]+s.dy*(1-s.up)-s.lift*s.up);s.point.x=c.x,s.point.z=c.z}this.pointers.set(t.pointerId,a),this.refresh()}#a(t,e){const n=this.drag;this.pointers.delete(t.pointerId),this.plot.canvas.classList.remove("moving"),!this.pointers.size&&(this.drag=null,e&&n?.kind==="pan"&&n.moved<=5&&this.plot.mode==="carta"&&(this.#t(),this.pin=this.plot.toWorld(t.offsetX,t.offsetY),this.active=this.pin),this.refresh())}#s(t){const e=t.key,n=(t.shiftKey?20:2)/this.plot.scale,i={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e];if(i){const s=this.pin??(this.game.world.route.includes(this.active)?this.active:null);if(s)this.#t(),s.x+=i[0]*n,s.z+=i[1]*n;else{const a=this.#t();a.x+=i[0]*40/a.scale,a.z+=i[1]*40/a.scale}}else if(e==="+"||e==="=")this.zoomAt(1.4);else if(e==="-")this.zoomAt(1/1.4);else if(e==="Enter"&&this.pin)this.#r(!1);else if(e==="Delete"||e==="Backspace")this.pin=null;else return;t.preventDefault(),t.stopPropagation(),this.refresh()}#r(t){this.pin&&(this.game.setWaypoint({...this.pin},t),this.pin=null,this.active=null,t?this.refresh():this.hide())}refresh(){if(!this.open)return;const{world:t}=this.game,e=t.player,{pin:n,plot:i}=this,s=t.route.length>0,a=i.mode==="polare",[o,l,c]=this.game.controls.pilotStatus();Et(L("chartInfo"),`${l}. ${c}`),L("chartInfo").dataset.state=o,Et(L("chartMode"),a?"Carta":"Polare");for(const u of["zoomIn","zoomOut","centerChart"])L(u).hidden=a;L("goPin").hidden=L("dropPin").hidden=!n,L("addPin").hidden=!n||!s,L("clearWp").hidden=!!n||!s,document.querySelector(".chart-foot").hidden=a;const h=(u,f)=>{const d=Jd(t,u,f);return`${Cs(d.brg)}°, ${Rr(d.d)}, circa ${Qd(d.seconds)}${d.tack?", bordeggiando":`, ${Math.round(Math.abs(d.twa))}° al vento`}`};if(n)Et(L("pinInfo"),`Punto a ${h(e,n)}. Trascinalo per spostarlo.`);else if(s){let u=0,f=e;for(const d of t.route)u+=Jd(t,f,d).seconds,f=d;Et(L("pinInfo"),t.route.length>1?`${t.route.length} tappe, circa ${Qd(u)}. Prima tappa a ${h(e,t.route[0])}.`:`In rotta: ${h(e,t.route[0])}.`)}else Et(L("pinInfo"),"Tocca la carta per posare il punto. Trascina per spostarti.");i.pin=n,i.holding=this.drag?.kind==="point"&&this.drag.moved>5?this.drag.point:null}}const Yi=Object.keys(ge),bs=r=>Math.round(r*10)/10,Bi=r=>Math.round(r*100)/100,tm=1,em=2,nm=4,im=8,sm=16,rm=32,tf=[[0,1e6],[-2e5,2e5],[-2e5,2e5],[0,360],[0,32],[-85,85],[-40,40],[-15,15],[-1,1],[0,85],[0,85],[0,3],[0,3],[0,Yi.length-1],[0,Yi.length-1],[-1,1],[-1,1],[0,.6],[0,63],[0,12],[0,9999],[-1,1e6],[-1,1e6]];function Vl(r,t){const e=r.boat,n=(r.started?tm:0)|(r.ocs?em:0)|(r.finished?nm:0)|(e.irons?im:0)|(e.lost.code0?sm:0)|(e.lost.gennaker?rm:0);return[Bi(t),Bi(e.x),Bi(e.z),bs(e.heading),Bi(e.speed),bs(e.heel),bs(e.yawRate),bs(e.leeway),Bi(e.rudderCmd),Math.round(e.mainSheet),Math.round(e.headSheet),e.reef,e.reefTarget,Yi.indexOf(e.headsail),Yi.indexOf(e.headsailTarget),Bi(e.ballast),e.ballastTarget,Bi(e.damage),n,r.leg,r.penalty,bs(r.time??-1),bs(r.startTime??-1)]}function Gl(r){return!Array.isArray(r)||r.length!==tf.length||!r.every(Number.isFinite)?null:r.map((t,e)=>j(t,...tf[e]))}function Wl(r,t,e,n,i=!1){const s=r.boat,[a,o,l,c,h,u,f,d,p,v,g,m,M,y,x,S,_,T,R,w,b,C,I]=t,F=j(e-a,0,1.5),[B,O]=Ot(c+d),U=h*ae*F,W={x:o+B*U-s.x,z:l+O*U-s.z,h:Wt(Xt(c+f*F),s.heading)};i||!r.fix||Math.hypot(W.x,W.z)>25||Math.abs(W.h)>70?(s.x+=W.x,s.z+=W.z,s.heading=Xt(s.heading+W.h),s.pushX=s.pushZ=0,Object.assign(s,{speed:h,heel:u,yawRate:f,leeway:d,mainSheet:v,headSheet:g,ballast:S}),r.fix={x:0,z:0,h:0}):(r.fix=W,s.speed+=(h-s.speed)*.5,s.heel+=(u-s.heel)*.3,s.yawRate+=(f-s.yawRate)*.5,s.leeway=d,s.ballast+=(S-s.ballast)*.3,s.mainSheet+=(v-s.mainSheet)*.5,s.headSheet+=(g-s.headSheet)*.5),s.rudderCmd=p,s.damage=T,s.irons=!!(R&im),s.lost={...R&sm&&{code0:!0},...R&rm&&{gennaker:!0}},s.reefTarget=Math.round(M),s.headsailTarget=Yi[Math.round(x)],s.ballastTarget=_,s.reefTimer<=0&&m===M&&(s.reef=Math.round(m)),s.headTimer<=0&&y===x&&s.headsail!==Yi[y]&&(s.headsail=Yi[Math.round(y)]),r.started=!!(R&tm),r.ocs=!!(R&em),r.finished=!!(R&nm),r.leg=Math.min(Math.round(w),n),r.penalty=b,r.time=C>=0?C:null,I>=0&&(r.startTime=I)}const Sb=.1,bb=.22,Tb=.25,Eb=1,ef=140,nf=3,sf=7,Ab=16,Rb=14,Cb=2.5,Pb=180,Lb=600,Db=14,Ze=(r,t="Ospite")=>String(r??"").replace(/[\p{C}<>]/gu,"").replace(/\s+/g," ").trim().slice(0,Db)||t,dn=(r,t,e,n)=>Number.isFinite(r)?Math.min(e,Math.max(t,r)):n,Xi=r=>Number.isFinite(r)?Math.round(r*1e3)/1e3:void 0,Ib=r=>new Promise(t=>{setTimeout(t,r)});function eh(r={}){const t=dn(r.tws,4,45,14),e={tws:t,twd:dn(r.twd,0,360,0),gust:dn(r.gust,t,70,t*1.25),shift:dn(r.shift,0,20,6)};for(const[n,i,s]of[["hs",0,12],["tp",1,20],["waveFrom",-360,720],["fetch",1,2e3],["currentSpeed",0,5],["currentDir",-360,720],["cover",0,1]])Number.isFinite(r[n])&&(e[n]=dn(r[n],i,s));Number.isFinite(r.swell?.hs)&&(e.swell={hs:dn(r.swell.hs,0,8),tp:dn(r.swell.tp,3,22,8),from:dn(r.swell.from,-360,720,0)});for(const n of Object.keys(e))n!=="swell"&&(e[n]=Xi(e[n]));if(e.swell)for(const n of Object.keys(e.swell))e.swell[n]=Xi(e.swell[n]);return e}function Xl(r){if(!r||!bi[r.courseId]||!Array.isArray(r.crew)||!r.crew.length)return null;const t=r.crew.slice(0,Xe).map(n=>({id:String(n?.id??"").slice(0,24),name:Ze(n?.name)})),e={};for(const[n,i]of Object.entries(r.seats??{}).slice(0,Xe))/^pc\d$/.test(i?.id)&&(e[String(n).slice(0,24)]={id:i.id,name:Ze(i.name)});return{no:dn(r.no,1,1e15,1),seed:Math.round(dn(r.seed,1,1e7,1)),courseId:r.courseId,level:Nh[r.level]?r.level:"medio",rivals:Math.round(dn(r.rivals,0,Xe,0)),daytime:String(r.daytime??"giorno").slice(0,12),conditions:eh(r.conditions),countdown:No(r.countdown),crew:t,seats:e}}class Nb{constructor(t,{pid:e,name:n,open:i=!1,now:s=()=>Date.now()/1e3}){Object.assign(this,{transport:t,pid:e,now:s,open:i,order:[],blocked:new Set,name:Ze(n),hosting:!1,term:0,owner:null,phase:"lobby",crew:[],cfg:null,race:null,world:null,people:new Map,down:0}),this.onChange=this.onRace=this.onLobby=this.onNotice=this.onEnd=this.onWait=this.onLead=()=>{},t.onState=(a,o)=>this.#u(a,o),t.onLeave=a=>this.#h(a),t.onDown=()=>{this.down=this.now(),this.onNotice("Linea caduta: provo a rientrare",!0),this.onChange()},t.onUp=()=>{this.down=0,this.upAt=this.now(),this.onNotice("Di nuovo in linea"),this.onChange()},t.onTaken=()=>this.#r("","taken")}async enter(t,{lead:e=this.open,owner:n=null,saved:i=null}={}){this.code=t,this.saved=i,this.lastNo=i?.lastNo,this.order=Array.isArray(i?.order)?i.order.slice(0,Xe):[],this.transport.publish({pid:this.pid,name:this.name}),await this.transport.open(t);const s=this.now(),a=(this.transport.settle??0)/1e3;for(let o=!1;!this.boss;await Ib(80)){if(this.ended)throw zs("closed","");const l=this.now()-s;if(l<a)continue;const c=![...this.people.values()].some(h=>h.state.pid<this.pid);if(e&&(c||l>a+3)){this.#t({owner:this.open?null:n??this.pid,saved:i});break}if(!e&&!o&&(o=!0,this.onWait()),l>Lb)throw this.close(),zs("timeout","La sala è rimasta vuota.")}return this.code}get boss(){const t=this.hosting?null:this.people.get(this.bossId);return t&&!t.away?t.state:null}get hostName(){return this.crew[0]?.name??""}get present(){return this.crew.filter(t=>!t.away).length}#t({owner:t=this.owner,saved:e=null}={}){const n=this.world?this.time:null,i=this.crew.map(o=>o.id);this.hosting=!0,this.term++,this.bossId=null,this.owner=t,n!==null&&(this.zero=this.now()-n),i.length&&(this.order=[...i.filter(o=>o!==this.pid)]);const s=n===null&&this.#s(e),a=this.phase==="race"&&this.race;this.crew=[],this.transport.publish({host:this.term,owner:t,pid:this.pid,name:this.name,phase:this.phase,give:null,cfg:null,...a&&{race:this.race,t:Xi(this.time),calls:this.world?.race.calls.slice(-6)??e?.calls??null}}),this.world&&(this.world.race.referee=!0,this.sent.host=-1),this.#i(),this.onLead(this.cfg),this.cfg&&this.setConfig(this.cfg),this.tend(),s&&this.onRace(this.#l(this.race)),this.onChange()}#e(t){this.hosting=!1,this.seen=null,this.offset=void 0,this.bossId=t,this.hostNews=this.now(),this.transport.announce(null),this.world&&this.zero!==void 0&&(this.offset=-this.zero),this.transport.publish({host:null,owner:null,give:null,crew:null,cfg:null,phase:null,race:null,t:null,b:null,calls:null,echo:null,out:null})}#n(){if(this.hosting||this.ended||this.down||!this.bossId||this.late||!this.crew.length)return;const t=this.now(),e=t-(this.looked??t)>2.5;if(this.looked=t,e){this.upAt=t,this.lostAt=0;return}const n=this.people.get(this.bossId),i=this.phase==="race"&&this.world,s=i?t-Math.max(this.hostNews??0,this.upAt??0)>(this.time<20?Ab:sf):!1,a=!n||n.away||n.state.bye;if(!s&&!a){this.lostAt=0;return}this.lostAt||=t;const o=!n||n.state.bye,l=o||i||this.open?0:Rb,c=this.crew.slice(1).filter(f=>f.id===this.pid||[...this.people.values()].some(d=>d.state.pid===f.id&&!d.away&&!d.state.bye)),h=Math.max(0,c.findIndex(f=>f.id===this.pid));if(t-this.lostAt<l+h*Cb)return;const u=this.hostName;this.lostAt=0,this.term=Math.max(this.term,this.bossTerm??0),this.#t(),this.onNotice(`${u||"Chi guidava"} ha lasciato la guida: ora tocca a te`,!0)}#i(){const t=[{id:this.pid,name:this.name}],e=[...this.people.values()].filter(n=>n.state.pid&&!n.state.bye&&!this.blocked.has(n.state.pid));for(const n of e)this.order.includes(n.state.pid)||this.order.push(n.state.pid);for(const n of this.order){const i=e.filter(a=>a.state.pid===n),s=i.find(a=>!a.away)??i[0];s&&n!==this.pid&&t.length<Xe&&t.push({id:n,name:Ze(s.state.name),...s.away&&{away:1}})}JSON.stringify(t)!==JSON.stringify(this.crew)&&(this.crew=t,this.transport.publish({crew:t}),this.onChange())}tend(){if(this.ended)return;const t=this.now();if(!this.hosting){this.#n(),this.#a(t);return}for(const[e,n]of this.people)n.away&&t-n.away>Pb&&(this.people.delete(e),this.#i());if(this.phase==="race"&&this.world&&this.#c(),this.owner&&this.owner!==this.pid&&this.phase==="lobby"&&!this.blocked.has(this.owner)){const e=[...this.people.values()].some(n=>n.state.pid===this.owner&&!n.away&&!n.state.bye);e!==!!this.giving&&(this.giving=e,this.transport.publish({give:e?this.owner:null}))}this.open&&this.transport.announce({n:this.present,names:this.crew.filter(e=>!e.away).map(e=>e.name),race:this.phase==="race"?1:0,tws:Xi((this.race??this.cfg)?.conditions.tws),course:(this.race??this.cfg)?.courseId})}#a(t){this.boss&&this.crew.length>=Xe&&!this.crew.some(n=>n.id===this.pid)?t-(this.fullAt||=t)>4&&this.#r("La sala è piena.","full"):this.fullAt=0}remove(t){this.blocked.add(t),this.transport.publish({out:[...this.blocked].slice(-20)});for(const[e,n]of this.people)n.state.pid===t&&this.people.delete(e);this.#i()}save(){const{world:t,race:e}=this,n={lastNo:this.lastNo,order:this.crew.map(i=>i.id),at:Date.now()};return t&&e&&this.phase==="race"&&Object.assign(n,{race:e,zero:this.hosting?this.zero:-(this.offset??0),t:t.time,b:Object.fromEntries(t.race.entries.map(i=>[i.id,Vl(i,t.time)])),calls:t.race.calls}),n}#s(t){const e=t?.race&&Xl(t.race);return!e||!Number.isFinite(t.zero)||!t.b||Date.now()-(t.at??0)>20*6e4?!1:(Object.assign(this,{race:e,phase:"race",zero:t.zero,saved:t,racing:e.no,lastNo:e.no}),!!this.#l(e).me)}setConfig(t){this.cfg=t,this.hosting&&this.phase==="lobby"&&this.transport.publish({cfg:{...t,conditions:eh(t.conditions)}})}start(t){const e=Xl({...t,seats:{},no:this.lastNo=Math.max(Date.now(),(this.lastNo??0)+1),crew:this.crew});this.phase="race",this.race=e,this.racing=e.no,this.zero=this.now(),this.transport.publish({phase:"race",race:e,cfg:null,t:0,b:null,calls:null}),this.onRace(this.#l(e))}backToLobby(){this.phase="lobby",this.race=null,this.world=null,this.transport.publish({phase:"lobby",race:null,t:null,b:null,calls:null,s:null}),this.cfg&&this.setConfig(this.cfg),this.onLobby()}close(){this.ended||(this.ended=!0,this.transport.publish({bye:1,host:this.hosting?this.term:null}),setTimeout(()=>this.transport.close(),250))}#r(t,e="lost"){this.ended||(this.ended=!0,e!=="taken"&&this.transport.publish({bye:1}),setTimeout(()=>this.transport.close(),250),this.onEnd(t,e))}#l(t){const e=t.crew.some(n=>n.id===this.pid)?this.pid:t.seats[this.pid]?.id;return{...t,me:e}}#c(){const{race:t,world:e}=this;let n=t.seats;for(const i of this.people.values()){const{pid:s}=i.state;if(!s||i.away||i.state.bye||this.blocked.has(s)||n[s]||t.crew.some(o=>o.id===s))continue;const a=e.race.standings().map(o=>o.entry).filter(o=>!o.human&&!o.finished).at(-1);if(!a)break;n={...n,[s]:{id:a.id,name:Ze(i.state.name)}},this.race={...this.race,seats:n},this.#o(),this.onNotice(`${n[s].name} entra in regata al posto di una barca del computer`)}n!==t.seats&&this.transport.publish({race:this.race})}#o(){for(const[t,{id:e,name:n}]of Object.entries(this.race?.seats??{})){const i=this.world?.race.entries.find(s=>s.id===e);i&&(Object.assign(i,{id:t,human:!0,name:n}),i.boat.skill=1)}}#u(t,e){if(this.ended||!e||typeof e!="object")return;const n=this.people.get(t),i=n??{news:-1e9};if(!(this.hosting&&this.blocked.has(e.pid))&&!(e.bye&&!n)){if(i.state=e,i.at=this.now(),this.people.set(t,i),i.away&&(i.away=0,this.hosting&&this.#i()),e.ping!==i.ping&&(i.ping=e.ping,i.pingAt=i.at),e.bye){this.#h(t);return}if(Number.isFinite(e.host)){const s=this.boss,a=(o,l)=>e.host>o||e.host===o&&e.pid<l;if(this.hosting)a(this.term,this.pid)&&(this.#e(t),this.onNotice(`Ora guida ${Ze(e.name)}`));else if(t!==this.bossId&&(!s||!Number.isFinite(s.host)||a(s.host,s.pid))){const o=Ze(e.name),l=this.bossId&&this.crew.length;this.bossId=t,this.lostAt=0,l&&this.onNotice(`Ora guida ${o}`)}!this.hosting&&t===this.bossId&&this.#d(t,e,i)}else t===this.bossId&&(this.bossId=null);if(this.hosting&&e.pid&&(!n||i.pid!==e.pid||i.name!==e.name)){i.pid=e.pid,i.name=e.name;for(const[s,a]of this.people)s!==t&&a.away&&a.state.pid===e.pid&&this.people.delete(s);this.#i()}this.world&&this.#f(e.pid,e.s,i)}}#h(t){const e=this.people.get(t);if(!e||e.away)return;const{pid:n,bye:i}=e.state,s=Ze(e.state.name),a=[...this.people].some(([o,l])=>o!==t&&l.state.pid===n&&!l.away);if(!i&&!a&&n?e.away=this.now():(t!==this.bossId||a)&&this.people.delete(t),!this.hosting){t===this.bossId&&(this.#n(),this.onChange());return}this.#i(),!a&&n&&!this.blocked.has(n)&&this.onNotice(this.phase==="race"?`${s} ${i?"ha lasciato la regata":"ha perso la linea"}: la sua barca va col pilota`:i?`${s} ha lasciato la sala`:`${s} è lontano dal gioco: il posto resta suo`)}#d(t,e,n){if(this.bossTerm=e.host,this.term=Math.max(this.term,e.host),this.owner=typeof e.owner=="string"?e.owner:null,Array.isArray(e.out)&&e.out.includes(this.pid)){this.#r(`${this.hostName||"Chi guida"} ti ha tolto dalla sala.`,"out");return}if(e.give===this.pid&&this.phase==="lobby"){this.#t(),this.onNotice("La sala è di nuovo tua");return}if(Number.isFinite(e.t)&&(e.t!==this.lastT||t!==this.lastFrom)){this.lastT=e.t,this.lastFrom=t,this.hostNews=n.at;const o=e.echo?.[this.pid];if(Array.isArray(o)&&o[0]!==this.lastEcho&&Number.isFinite(o[0]+o[1])){this.lastEcho=o[0];const h=n.at-o[0]-o[1];h>=0&&h<5&&(this.rtt=h,this.best=Math.min(h,(this.best??h)+.004))}const l=e.t+(this.rtt??.08)/2-n.at,c=l-(this.offset??1e9);Math.abs(c)>.6?this.offset=l:this.offset+=c*((this.rtt??1)<(this.best??0)*1.5+.01?.15:.03)}const i=Array.isArray(e.crew)?e.crew:[],s=JSON.stringify([t,i,e.cfg,e.phase,e.race?.no,e.race?.seats]);if(s!==this.seen){this.seen=s,i.length&&(this.crew=i.slice(0,Xe).map(l=>({id:String(l?.id??""),name:Ze(l?.name),...l?.away&&{away:1}}))),e.cfg&&bi[e.cfg.courseId]&&(this.cfg={courseId:e.cfg.courseId,rivals:dn(e.cfg.rivals,0,Xe,0),countdown:No(e.cfg.countdown),conditions:eh(e.cfg.conditions)});const o=e.phase==="race"?Xl(e.race):null;if(o&&Number.isFinite(e.t)&&o.no>=(this.racing??0)){this.lastNo=Math.max(this.lastNo??0,o.no),this.race=o,this.#o();const l=this.#l(o);this.late=!l.me,l.me&&(o.no!==this.racing||!this.world)&&(this.racing=o.no,this.phase="race",this.lastCall=e.t<5?0:e.calls?.at?.(-1)?.n??0,this.onRace(l))}else if(!o&&this.race&&e.phase==="lobby"){const l=this.phase==="race";this.race=null,this.phase="lobby",this.late=!1,this.world=null,this.transport.publish({s:null}),l&&this.onLobby()}this.onChange()}const{world:a}=this;if(!(!a||!e.b||typeof e.b!="object")){for(const o of a.race.entries)!o.player&&(!o.owner||this.now()-o.owner>nf)&&this.#p(o,e.b[o.id],!1);for(const o of Array.isArray(e.calls)?e.calls:[]){if(!(o?.n>this.lastCall))continue;this.lastCall=o.n;const l=a.race.entries.find(h=>h.id===o.who),c=a.race.entries.find(h=>h.id===o.other);l&&c&&l!==c&&a.race.sentence(l,c,String(o.rule??"").slice(0,40),dn(o.seconds,0,60,0),o.n)}}}#f(t,e,n){const i=t&&this.world.race.entries.find(s=>s.id===t);i&&!i.player&&e&&this.#p(i,e,!0)&&(n.news=this.now())}#p(t,e,n){const i=t.lastSnap??-1;if(!e||e[0]===i)return!1;const s=Gl(e);return!s||s[0]<i&&i-s[0]<5?!1:(Wl(t,s,this.time,this.world.race.course.marks.length,!t.heard),t.lastSnap=s[0],t.heard=this.now(),t.remote=t.fresh=!0,n&&(t.owner=t.heard),!0)}get time(){return Math.max(0,this.hosting?this.now()-this.zero:this.now()+(this.offset??0))}bind(t){this.world=t,this.sent={mine:-1,host:-1,ping:-1},this.#o(),t.race.referee=this.hosting;const{saved:e}=this,n=t.race.course.marks.length,i=e?.race?.no===this.race?.no?e:null;this.saved=null;let s=!1;if(this.hosting&&i?.b){t.skip(Math.max(0,i.t-t.time));for(const a of t.race.entries){const o=Gl(i.b[a.id]);o&&(Wl(a,o,i.t,n,!0),a.fix=null)}Array.isArray(i.calls)&&(t.race.calls=i.calls.slice(-6)),s=!0}else if(!this.hosting&&this.time>8){const a=this.boss?.b,[o]=[a?.[this.pid],a?.[this.race?.seats[this.pid]?.id],i?.b?.[this.pid]].map(Gl).filter(Boolean).sort((l,c)=>c[0]-l[0]);t.skip(Math.max(0,this.time-t.time)),o&&(Wl(t.race.player,o,this.time,n,!0),t.race.player.fix=null,s=!0)}for(const a of this.people.values())this.#f(a.state.pid,a.state.s,a);return s}step(){const{world:t,transport:e}=this;if(!t||this.ended)return;const n=this.now(),{race:i}=t;for(const l of i.entries)l.player||(l.fresh=l.remote&&n-(l.heard??-1e9)<nf);this.hosting||(i.referee=n-(this.hostNews??n)>sf),t.advanceTo(this.time);const s={},{boat:a}=i.player,o=i.entries.some(l=>l.human&&!l.player&&l.fresh&&Math.abs(l.boat.x-a.x)<ef&&Math.abs(l.boat.z-a.z)<ef);if(n-this.sent.mine>=(o?Sb:bb)&&(this.sent.mine=n,s.s=Vl(i.player,t.time)),!this.hosting&&n-this.sent.ping>=Eb&&(this.sent.ping=n,s.ping=Xi(n)),this.hosting&&n-this.sent.host>=Tb){this.sent.host=n,s.t=Xi(this.time),s.b=Object.fromEntries(i.entries.filter(c=>!c.player&&!c.fresh).map(c=>[c.id,Vl(c,t.time)])),s.echo=Object.fromEntries([...this.people.values()].filter(c=>Number.isFinite(c.ping)&&n-c.pingAt<5).map(c=>[c.state.pid,[c.ping,Xi(n-c.pingAt)]]));const l=i.calls.at(-1)?.n??0;l!==this.told&&(this.told=l,s.calls=i.calls)}Object.keys(s).length&&e.publish(s)}}const Ts="class40-sala:",_r="class40-pid",Ub=6*36e5,zr=(r,t)=>{try{return JSON.parse(r()?.getItem(t)??"null")}catch{return null}},Os=(r,t,e)=>{try{e?r().setItem(t,JSON.stringify(e)):r().removeItem(t)}catch{}},wi=()=>localStorage,ql=()=>sessionStorage,rf=r=>r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} e ${r.at(-1)}`,af=r=>An[r]??r;async function Fb(){const r=i=>new Promise(s=>{if(!navigator.locks){s(Date.now()-(zr(wi,Ts+i)?.beat??0)>6e3);return}navigator.locks.request(`class40-${i}`,{ifAvailable:!0},a=>(s(!!a),a?new Promise(()=>{}):void 0)).catch(()=>s(!0))}),t=zr(ql,_r),e=zr(wi,_r);for(const i of[t,t,e])if(typeof i=="string"){if(await r(i))return Os(ql,_r,i),i;await new Promise(s=>{setTimeout(s,250)})}const n=`g${Math.random().toString(36).slice(2,12)}`;return await r(n),Os(ql,_r,n),e||Os(wi,_r,n),n}class zb{constructor(t,{onRace:e,onLobby:n,onEnd:i,onNotice:s,onChange:a,onLead:o,onOpen:l,transport:c=xb}){Object.assign(this,{settings:t,onRace:e,onLobby:n,onEnd:i,onNotice:s,onChange:a,onLead:o,onOpen:l,transport:c,session:null,opening:null}),L("myName").value=t.name,L("myName").oninput=()=>{t.name=L("myName").value,this.watcher?.greet(Ze(t.name,""))},L("openRoom").onclick=()=>this.open(),L("joinRoom").onclick=()=>this.enter(L("roomCode").value),L("roomCode").oninput=()=>{L("roomCode").value=L("roomCode").value.toUpperCase()};for(const h of["myName","roomCode"])L(h).addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),h==="roomCode"?this.enter(L("roomCode").value):u.target.blur())});L("leaveRoom").onclick=()=>this.leave(),L("cancelJoin").onclick=()=>this.leave(),L("invite").onclick=()=>this.invite(),L("back").onclick=()=>this.#i(this.last),L("harbours").replaceChildren(...Object.entries(An).map(([h,u])=>{const f=document.createElement("li"),d=document.createElement("span"),p=document.createElement("small"),v=document.createElement("button");return d.textContent=u,p.id=`port-${h}`,p.textContent="Guardo chi c’è…",v.type="button",v.className="btn",v.textContent="Entra",v.setAttribute("aria-label",`Entra nella sala ${u}`),v.onclick=()=>this.harbour(h),f.append(d,p,v),f})),Uh(1e3,()=>this.#c())}async resume(){const t=Kd(/sala=([A-Za-z0-9]+)/.exec(location.hash)?.[1]);this.pid=await Fb();try{for(const n of Object.keys(localStorage))(n==="class40-sala"||n.startsWith(Ts)&&Date.now()-(zr(wi,n)?.at??0)>Ub)&&localStorage.removeItem(n)}catch{}this.last=zr(wi,Ts+this.pid);const{last:e}=this;t&&t!==e?.code?(L("roomCode").value=t,this.onOpen(),Ze(this.settings.name,"")?this.enter(t):(this.status("Scrivi il tuo nome e premi Entra."),L("myName").focus())):e&&(!e.left||t)&&(this.onOpen(),this.#i(e,!0)),this.refresh()}get active(){return!!this.session}get hosting(){return!!this.session?.hosting}status(t){Et(L("netStatus"),t)}#t(t){const e=new Nb(this.transport(this.pid),{pid:this.pid,name:this.settings.name,open:t});return e.onChange=()=>{this.session===e&&this.refresh()},e.onRace=n=>{this.session=e,this.opening=null,this.onRace(n,e),this.refresh()},e.onLobby=()=>{this.refresh(),this.onLobby()},e.onNotice=(n,i)=>{this.session===e&&(this.status(n),this.onNotice(n,i))},e.onWait=()=>{this.opening===e&&this.status(`Nella sala ${e.code} per ora non c’è nessuno. Entro appena arriva qualcuno. Intanto controlla il codice.`)},e.onLead=n=>{(this.session===e||this.opening===e)&&(this.session=e,this.onLead(n))},e.onEnd=(n,i)=>this.#e(e,n,i),e}#e(t,e,n){this.session!==t&&this.opening!==t||(this.session=this.opening=null,n==="out"||n==="taken"?this.#r():this.#s(),this.onEnd(e,n),this.status(n==="taken"?"Sei entrato da un’altra scheda o da un altro dispositivo.":e),this.refresh())}async#n(t,{lead:e,owner:n=null,saved:i=null,again:s=!1}={}){if(this.opening||this.session||!this.pid)return;const a=Ze(this.settings.name,"");if(!a){this.status("Scrivi prima il tuo nome."),L("myName").focus();return}this.settings.name=a,L("myName").value=a,Lh(this.settings),this.status(s?"Rientro nella sala…":e&&!(t in An)?"Apro la sala…":"Entro nella sala…");const o=this.opening=this.#t(t in An);this.refresh();try{if(await o.enter(t,{lead:e,owner:n,saved:i}),this.opening!==o&&this.session!==o){o.close();return}this.opening=null,this.session=o,this.status(""),this.#a()}catch(l){(this.opening===o||this.session===o)&&(this.opening=this.session=null,this.status(l.type==="closed"?"":l.message)),o.close()}this.refresh()}open(){return this.#n(hb(),{lead:!0})}harbour(t){const{last:e}=this;return this.#n(t,{lead:!0,saved:e?.code===t?e.saved:null})}enter(t){const e=Kd(t);if(e.length!==So){this.status(`Il codice ha ${So} caratteri.`),L("roomCode").focus();return}return this.#n(e,{lead:this.last?.code===e&&this.last.role==="host",owner:this.last?.code===e?this.last.owner:null})}#i(t,e=!0){return t&&this.#n(t.code,{lead:t.code in An||t.role==="host",owner:t.owner,saved:t.saved,again:e})}leave(){const t=this.session??this.opening,e=!!this.session;e&&this.#a(),this.session=this.opening=null,t?.close(),e&&this.#s(),this.status(""),this.refresh()}#a(){const t=this.session;t?.code&&(this.last={code:t.code,role:t.hosting?"host":"guest",owner:t.owner,at:Date.now(),beat:Date.now(),saved:t.save()},Os(wi,Ts+this.pid,this.last))}#s(){this.last&&(this.last={...this.last,left:1},Os(wi,Ts+this.pid,this.last)),this.#l()}#r(){this.last=null,Os(wi,Ts+this.pid,null),this.#l()}#l(){if(/sala=/.test(location.hash))try{history.replaceState(null,"",location.pathname+location.search)}catch{}L("roomCode").value=""}#c(){const{session:t}=this;t&&(t.tend(),this.session===t&&((this.turn=(this.turn??0)+1)%3===0||document.hidden)&&this.#a());const e=!t&&!this.opening&&this.pid&&this.settings.mode==="online"&&!L("menu").hidden&&!document.hidden;e&&!this.watcher?this.#o():!e&&this.watcher&&(this.watcher.close(),this.watcher=null)}wake(){this.session?.transport.wake(),this.session?.tend(),this.watcher?.wake()}sleep(){this.session&&this.#a()}#o(){const t=this.watcher=this.transport(this.pid),e=Object.keys(An),n=i=>{for(const s of e)Et(L(`port-${s}`),i);Et(L("people"),"")};t.browse(e,i=>{if(this.watcher!==t)return;if(!i){n("Linea caduta, riprovo…");return}const s=i.people.map(a=>Ze(a,"")).filter(Boolean).map(a=>`${a} (nel menu)`);for(const a of e){const o=i.rooms[a],l=L(`port-${a}`),c=Math.min(Xe,Math.max(0,Math.round(+o?.n||0))),h=(Array.isArray(o?.names)?o.names.slice(0,Xe):[]).map(u=>Ze(u));s.push(...h.map(u=>`${u} (${An[a]})`)),Et(l,o===void 0?"Guardo chi c’è…":c?`${h.length?rf(h):`${c} ${c===1?"giocatore":"giocatori"}`}, ${o.race?"in regata":"in attesa"}${bi[o.course]?`. ${bi[o.course].name}`:""}${Number.isFinite(o.tws)?`, ${Math.round(o.tws)} nodi`:""}`:"Vuota: entra e guida tu"),l.classList.toggle("busy",!!c)}Et(L("people"),s.length?`Online adesso: ${rf(s.slice(0,14))}${s.length>14?` e altri ${s.length-14}`:""}.`:"Online adesso ci sei solo tu.")},Ze(this.settings.name,"")).catch(i=>{i.type!=="closed"&&(n("Non riesco a vedere chi c’è"),this.session||this.status(i.message),this.watcher===t&&setTimeout(()=>{this.watcher===t&&(this.watcher=null)},15e3))})}async invite(){const{code:t,open:e}=this.session,n=An[t],i=!window.claude?.use&&/^https?:$/.test(location.protocol)?`${location.origin}${location.pathname}`:null,s=i&&(e?i:`${i}#sala=${t}`),a=e?`Regata su Class40 Ocean Master: scegli "Con gli amici" ed entra nella sala pubblica ${n}`:s?`Regata su Class40 Ocean Master. Codice della sala: ${t}`:`Regata su Class40 Ocean Master: apri il gioco, scegli "Con gli amici" e scrivi il codice ${t}`;try{navigator.share&&matchMedia("(pointer: coarse)").matches?await navigator.share(s?{text:a,url:s}:{text:a}):(await navigator.clipboard.writeText(s?`${a}
${s}`:a),this.status("Invito copiato: incollalo in un messaggio."))}catch(o){o.name!=="AbortError"&&this.status(s?`Manda agli amici questo link: ${s}`:`Dai agli amici il codice ${t}.`)}}refresh(){const t=this.session,e=t&&!t.hosting;if(L("doorway").hidden=!!t||!!this.opening,L("room").hidden=!t,L("cancelJoin").hidden=!this.opening,L("back").hidden=!this.last||!!t||!!this.opening,this.last&&Et(L("back"),`${this.last.saved?.race?"Rientra in regata":"Rientra in sala"}: ${af(this.last.code)}`),this.onChange?.(),!t)return;Et(L("codeLabel"),t.open?"Sala pubblica":"Codice della sala"),Et(L("codeOut"),af(t.code)??""),L("codeOut").classList.toggle("name",t.open),Et(L("crewCount"),t.down?"Linea caduta, riprovo…":t.present===1?"In sala ci sei solo tu":`In sala siete in ${t.present}`),L("crewList").replaceChildren(...t.crew.map((s,a)=>{const o=document.createElement("li"),l=document.createElement("i"),c=document.createElement("span"),h=document.createElement("small");if(l.style.background=`#${Zp(a).color.toString(16).padStart(6,"0")}`,o.classList.toggle("away",!!s.away),c.textContent=s.name,h.textContent=[a===0&&"comitato",s.id===t.pid&&"tu",s.away&&"lontano dal gioco"].filter(Boolean).join(", "),o.append(l,c,h),t.hosting&&a){const u=document.createElement("button");u.type="button",u.textContent="Togli",u.setAttribute("aria-label",`Togli ${s.name} dalla sala`),u.onclick=()=>t.remove(s.id),o.append(u)}return o}));const{cfg:n}=t,i=n?Math.min(n.rivals,Xe-t.crew.length):0;Et(L("raceCard"),t.late?"C’è una regata in corso senza barche libere: entri alla prossima.":e&&n?`${bi[n.courseId].name}, vento ${Math.round(n.conditions.tws)} nodi${bi[n.courseId].legs.length?`, partenza dopo ${Ih(n.countdown)}${i?`, più ${i} ${i===1?"barca":"barche"} del computer`:""}`:""}.`:t.hosting?t.crew.length>1?"Guidi tu: scegli percorso, vento e attesa qui sotto, poi dai il via.":t.open?"Guidi tu: scegli percorso e vento. Chi entra lo vedi qui.":"Manda il codice agli amici. Puoi uscire dal gioco e tornare: la sala resta tua.":"")}}const of=[{name:"Ventotene",lat:40.75,lon:13.35},{name:"Golfo di Gaeta",lat:41.1,lon:13.6},{name:"Bocche di Bonifacio",lat:41.3,lon:9.1},{name:"Canale di Sicilia",lat:37.2,lon:11.6},{name:"Golfo del Leone",lat:42.6,lon:4.2},{name:"Golfo di Biscaglia",lat:45.5,lon:-5.5},{name:"Nord Atlantico",lat:45,lon:-35}],Ob={kn:1,"km/h":.539957,"m/s":1.943844,"mp/h":.868976,mph:.868976},xi=r=>r==null||r===""||!Number.isFinite(Number(r))?null:Number(r),kb=r=>Date.parse(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(r??"")?r:`${r}Z`),$l=(r,t)=>r===null?null:r*(Ob[t]??1);function lf(r,t,e){const n=xi(typeof r=="string"?r.replace(",","."):r);if(n===null||Math.abs(n)>t)throw new RangeError(`${e} non valida: deve essere tra -${t} e ${t}.`);return n}async function cf(r,t,e,n){const i=await e(r,{headers:{Accept:"application/json"},signal:n});if(!i?.ok)throw new Error(`${t}: il servizio ha risposto con errore ${i?.status??"sconosciuto"}.`);const s=await i.json();if(s?.error)throw new Error(`${t}: ${s.reason||"dati non disponibili"}.`);return s}async function Bb(r,t,{fetchImpl:e=globalThis.fetch,now:n=Date.now(),hours:i=36,timeout:s=15e3}={}){const a=lf(r,90,"Latitudine"),o=lf(t,180,"Longitudine");if(typeof e!="function")throw new Error("Connessione non disponibile in questo browser.");const l=`latitude=${a}&longitude=${o}&timezone=UTC&forecast_days=3`,c=`https://api.open-meteo.com/v1/forecast?${l}&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m,cloud_cover&wind_speed_unit=kn`,h=`https://marine-api.open-meteo.com/v1/marine?${l}&cell_selection=sea&hourly=wave_height,wave_direction,wave_period,ocean_current_velocity,ocean_current_direction,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period`,u=new AbortController,f=setTimeout(()=>u.abort(),s);let d,p;try{[d,p]=await Promise.all([cf(c,"Vento",e,u.signal),cf(h,"Mare",e,u.signal).catch(_=>{if(_.name==="AbortError")throw _;return null})])}catch(_){throw _?.name==="AbortError"?new Error("Il servizio meteo non ha risposto in tempo. Riprova."):_ instanceof TypeError?new Error("Servizio meteo non raggiungibile. Controlla la connessione."):_}finally{clearTimeout(f)}const v=new Map((p?.hourly?.time??[]).map((_,T)=>[_,T])),g=d.hourly??{},m=p?.hourly??{},M=d.hourly_units?.wind_speed_10m??"kn",y=p?.hourly_units?.ocean_current_velocity??"km/h";let x=0;const S=[];for(let _=0;_<(g.time?.length??0)&&S.length<i;_++){const T=kb(g.time[_]),R=$l(xi(g.wind_speed_10m?.[_]),M),w=xi(g.wind_direction_10m?.[_]);if(!Number.isFinite(T)||T<n-36e5||R===null||w===null)continue;const b=v.get(g.time[_]),C=W=>b===void 0?null:xi(m[W]?.[b]),I=Is(R,120),F=C("wave_height"),B=C("wind_wave_height"),O=C("swell_wave_height");F===null&&x++;const U=B!==null&&O!==null;S.push({time:T,tws:R,twd:Xt(w),gust:Math.max(R,$l(xi(g.wind_gusts_10m?.[_]),M)??R*1.25),cover:(xi(g.cloud_cover?.[_])??30)/100,total:F??I.hs,hs:Math.max(.03,U?B:F??I.hs),tp:Math.max(1.2,C(U?"wind_wave_period":"wave_period")??I.tp),waveFrom:Xt(C(U?"wind_wave_direction":"wave_direction")??w),swell:{hs:U?O:0,tp:Math.max(4,C("swell_wave_period")??9),from:Xt(C("swell_wave_direction")??C("wave_direction")??w)},currentSpeed:Math.max(0,$l(C("ocean_current_velocity"),y)??0),currentDir:Xt(C("ocean_current_direction")??0)})}if(!S.length)throw new Error("Nessuna previsione del vento per questo punto.");return{lat:xi(d.latitude)??a,lon:xi(d.longitude)??o,rows:S,seaEstimated:x>S.length/2,fetchedAt:n}}function Hb(r,t){const e=r.length-1;if(t<=r[0].time)return{...r[0]};if(t>=r[e].time)return{...r[e]};let n=0;for(;r[n+1].time<t;)n++;const i=r[n],s=r[n+1],a=(t-i.time)/(s.time-i.time),o={time:t};for(const l of["tws","gust","cover","total","hs","tp","currentSpeed"])o[l]=Le(i[l],s[l],a);for(const l of["twd","waveFrom","currentDir"])o[l]=Xt(i[l]+Wt(s[l],i[l])*a);return o.swell={hs:Le(i.swell.hs,s.swell.hs,a),tp:Le(i.swell.tp,s.swell.tp,a),from:Xt(i.swell.from+Wt(s.swell.from,i.swell.from)*a)},o}const he={grid:"rgba(214,232,240,.10)",text:"#b4c6cf",white:"#f2f5f4",accent:"#f07a3a",gold:"#ffd27a",wind:"#8fd0ff",current:"#5fe0c4",port:"#ff5a4d",stbd:"#35cf7b"};class hf{constructor(t,e=!1){this.big=e,this.view=null,this.pin=null,this.holding=null,this.canvas=t,this.ctx=t.getContext("2d"),this.mode="carta",this.zoom=1,this.scale=.1,this.center={x:0,z:0},this.trail=[],this.lastTrail=-1e9}reset(){this.trail.length=0,this.lastTrail=-1e9,this.zoom=1,this.scale=null,this.view=null,this.gustAt=-1e9}toScreen(t,e){return[this.w/2+(t-this.center.x)*this.scale,this.h/2+(e-this.center.z)*this.scale]}toWorld(t,e){return{x:this.center.x+(t-this.w/2)/this.scale,z:this.center.z+(e-this.h/2)/this.scale}}#t(){const t=Math.min(devicePixelRatio||1,3),e=this.canvas.clientWidth,n=this.canvas.clientHeight;return!e||!n?!1:((this.canvas.width!==Math.round(e*t)||this.canvas.height!==Math.round(n*t))&&(this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t)),this.w=e,this.h=n,this.ctx.setTransform(t,0,0,t,0,0),this.ctx.clearRect(0,0,e,n),!0)}track(t,e){e-this.lastTrail<2||(this.lastTrail=e,this.trail.push([t.x,t.z]),this.trail.length>2400&&this.trail.splice(0,this.trail.length,...this.trail.filter((n,i)=>i%2===0)))}draw(t,e){this.#t()&&(this.mode==="carta"?this.#i(t,e):this.#o(t.player))}#e(t){const{wind:e}=t,n=this.big?84:40,i=Math.max(8,Math.round(n*this.h/this.w)),s=this.layer??=document.createElement("canvas"),a=s.getContext("2d");(s.width!==n||s.height!==i)&&(s.width=n,s.height=i);const o=a.createImageData(n,i),l=j((e.gust-e.tws)/4,.25,1);for(let c=0,h=0;c<i;c++)for(let u=0;u<n;u++,h+=4){const f=this.toWorld((u+.5)/n*this.w,(c+.5)/i*this.h),d=e.gustAt(f.x,f.z),p=Math.hypot(f.x-t.player.x,f.z-t.player.z);o.data.set([143,208,255,255*.5*l*j((d-.12)/.6,0,1)*j((1500-p)/500,0,1)],h)}a.putImageData(o,0,0),this.ctx.imageSmoothingEnabled=!0,this.ctx.drawImage(s,0,0,this.w,this.h)}#n(t,e){const n=t.player;if(this.view){this.scale=this.view.scale,this.center.x=this.view.x,this.center.z=this.view.z;return}const i=e??{x:n.x,z:n.z},s=Math.abs(i.x-n.x),a=Math.abs(i.z-n.z),o=Math.min(this.w,this.h)*.34,l=j(Math.min((this.w-o)/Math.max(s,1),(this.h-o)/Math.max(a,1)),.004,.42)*this.zoom;this.scale=this.scale===null?l:this.scale+(l-this.scale)*.12,this.center.x=(n.x+i.x)/2,this.center.z=(n.z+i.z)/2,this.zoom>1.3&&(this.center.x=n.x,this.center.z=n.z)}#i(t,e){const n=this.ctx,{race:i}=t,s=t.player;this.#n(t,e),this.scale>.012&&this.#e(t);const o=[50,100,200,500,926,1852,3704,9260].find(g=>g*this.scale>34)??18520;n.strokeStyle=he.grid,n.lineWidth=1,n.beginPath();const l=this.toWorld(0,0),c=this.toWorld(this.w,this.h);for(let g=Math.ceil(l.x/o)*o;g<c.x;g+=o){const[m]=this.toScreen(g,0);n.moveTo(m,0),n.lineTo(m,this.h)}for(let g=Math.ceil(l.z/o)*o;g<c.z;g+=o){const[,m]=this.toScreen(0,g);n.moveTo(0,m),n.lineTo(this.w,m)}if(n.stroke(),e&&this.#r(t,e),!i.free){const{pin:g,committee:m}=i.course.line;n.strokeStyle=he.gold,n.lineWidth=2,n.beginPath(),n.moveTo(...this.toScreen(g.x,g.z)),n.lineTo(...this.toScreen(m.x,m.z)),n.stroke(),i.course.marks.forEach((M,y)=>{const[x,S]=this.toScreen(M.x,M.z),_=y<i.player.leg;n.globalAlpha=_?.35:1,n.fillStyle=he.accent,n.beginPath(),n.arc(x,S,4.5,0,7),n.fill(),n.fillStyle=he.white,n.font="600 12px Barlow, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText(String(y+1),x+8,S),n.globalAlpha=1})}this.trail.length>1&&(n.strokeStyle="rgba(242,245,244,.45)",n.lineWidth=1.2,n.beginPath(),this.trail.forEach(([g,m],M)=>{const y=this.toScreen(g,m);M?n.lineTo(...y):n.moveTo(...y)}),n.lineTo(...this.toScreen(s.x,s.z)),n.stroke());for(const g of i.entries.slice(1))this.#l(g.boat,`#${g.color.toString(16).padStart(6,"0")}`,5);if(this.#a(t),t.pilot.course!==null&&t.pilot.course!==void 0){const[g,m]=this.toScreen(s.x,s.z),[M,y]=Ot(t.pilot.course);n.strokeStyle=n.fillStyle=he.stbd,n.lineWidth=2.5,n.beginPath(),n.moveTo(g,m),n.lineTo(g+M*46,m+y*46),n.stroke(),n.beginPath(),n.arc(g+M*46,m+y*46,3.5,0,7),n.fill()}this.#l(s,he.white,this.big?11:7),this.pin&&this.#s(this.pin,he.accent,this.holding===this.pin);const{twd:h,tws:u}=t.playerEnv,f=this.big?this.h*.5-60:18,d=this.big?26:16;this.#c(d,f,h+180,he.wind,this.big||this.h>130?`${Math.round(u)} kn`:""),t.current.speed>.05&&(this.big||this.h>130)&&this.#c(d,f+34,t.current.dir,he.current,`${t.current.speed.toFixed(1).replace(".",",")} kn`);const p=o*this.scale;if(!this.big){n.fillStyle=he.text,n.font="11px Barlow, sans-serif",n.textAlign="right",n.textBaseline="top",n.fillText("N",this.w-7,5);return}const v=this.h-150;n.strokeStyle=he.text,n.lineWidth=1.5,n.beginPath(),n.moveTo(14,v-5),n.lineTo(14,v),n.lineTo(14+p,v),n.lineTo(14+p,v-5),n.stroke(),n.fillStyle=he.text,n.font="12px Barlow, sans-serif",n.textAlign="left",n.textBaseline="bottom",n.fillText(o<926?`${o} m`:`${o/1852} mg`.replace(".",","),18,v-4)}#a(t){const e=this.ctx,{route:n}=t;if(n.length){e.strokeStyle=he.gold,e.lineWidth=1.6,e.setLineDash([7,5]),e.beginPath(),e.moveTo(...this.toScreen(t.player.x,t.player.z));for(const i of n)e.lineTo(...this.toScreen(i.x,i.z));e.stroke(),e.setLineDash([]),n.forEach((i,s)=>this.#s(i,he.gold,this.holding===i,n.length>1?String(s+1):""))}}#s(t,e,n,i=""){const s=this.ctx,[a,o]=this.toScreen(t.x,t.z),l=this.big?13:5,c=this.big?9:3;s.strokeStyle=e,s.lineWidth=this.big?2.2:1.8,s.beginPath(),s.arc(a,o,l,0,7);for(const[h,u]of[[1,0],[-1,0],[0,1],[0,-1]])s.moveTo(a+h*(l-c*.4),o+u*(l-c*.4)),s.lineTo(a+h*(l+c),o+u*(l+c));s.stroke(),s.fillStyle=e,s.beginPath(),s.arc(a,o,1.8,0,7),s.fill(),n&&(s.globalAlpha=.5,s.lineWidth=1,s.beginPath(),s.moveTo(0,o),s.lineTo(a-l-c-4,o),s.moveTo(a+l+c+4,o),s.lineTo(this.w,o),s.moveTo(a,0),s.lineTo(a,o-l-c-4),s.moveTo(a,o+l+c+4),s.lineTo(a,this.h),s.stroke(),s.globalAlpha=1),i&&this.big&&(s.font="600 15px Barlow, sans-serif",s.textAlign="left",s.textBaseline="bottom",s.fillText(i,a+l+4,o-l*.5))}#r(t,e){const n=this.ctx,i=t.player,{twd:s,tws:a}=t.playerEnv,o=Math.abs((Math.atan2(e.x-i.x,i.z-e.z)*180/Math.PI-s+540)%360-180),l=Ai(a),c=o<l.up.twa+6?"up":o>l.down.twa-6?"down":null,[h,u]=this.toScreen(e.x,e.z);n.setLineDash([4,4]),n.lineWidth=1.3,c?PS(s,a,c).forEach((g,m)=>{const[M,y]=Ot(g);n.strokeStyle=m?he.port:he.stbd,n.beginPath(),n.moveTo(h,u),n.lineTo(h+M*600,u+y*600),n.stroke()}):(n.strokeStyle=he.gold,n.beginPath(),n.moveTo(...this.toScreen(i.x,i.z)),n.lineTo(h,u),n.stroke()),n.setLineDash([]);const[f,d]=this.toScreen(i.x,i.z),[p,v]=Ot(i.cog);n.strokeStyle="rgba(242,245,244,.6)",n.beginPath(),n.moveTo(f,d),n.lineTo(f+p*34,d+v*34),n.stroke()}#l(t,e,n){const i=this.ctx,[s,a]=this.toScreen(t.x,t.z);i.save(),i.translate(s,a),i.rotate(qt(t.heading)),i.fillStyle=e,i.strokeStyle="rgba(11,30,43,.9)",i.lineWidth=1,i.beginPath(),i.moveTo(0,-n*1.35),i.quadraticCurveTo(n*.8,-n*.2,n*.6,n),i.lineTo(-n*.6,n),i.quadraticCurveTo(-n*.8,-n*.2,0,-n*1.35),i.fill(),i.stroke(),i.restore()}#c(t,e,n,i,s){const a=this.ctx;a.save(),a.translate(t,e),a.rotate(qt(n)),a.strokeStyle=a.fillStyle=i,a.lineWidth=2.2,a.beginPath(),a.moveTo(0,11),a.lineTo(0,-5),a.stroke(),a.beginPath(),a.moveTo(0,-12),a.lineTo(5,-3),a.lineTo(-5,-3),a.fill(),a.restore(),a.fillStyle=i,a.font="600 13px Barlow, sans-serif",a.textAlign="left",a.textBaseline="middle",a.fillText(s,t+17,e)}#o(t){const e=this.ctx,n=Math.sign(t.twa)||1,i=Math.min(this.w-46,(this.h-(this.big?150:0))/2-12,420),s=this.big?this.w/2-n*Math.min(i*.55,this.w/2-16):n>0?16:this.w-16,a=this.h*.47,o=Ai(t.tws);let l=4;for(let d=30;d<=180;d+=10)l=Math.max(l,Qi(t.tws,d));l=Math.max(l,t.speed)*1.05;const c=(d,p)=>[s+n*Math.sin(qt(d))*(p/l)*i*1.2,a-Math.cos(qt(d))*(p/l)*i*1.02];e.lineWidth=1,e.strokeStyle=he.grid,e.fillStyle=he.text,e.font="11px Barlow, sans-serif",e.textAlign="center",e.textBaseline="middle";const h=l>12?5:2;for(let d=h;d<l;d+=h){e.beginPath();for(let p=0;p<=180;p+=6){const v=c(p,d);p?e.lineTo(...v):e.moveTo(...v)}e.stroke(),e.fillText(String(d),...c(90,d))}((d,p,v)=>{e.strokeStyle=d,e.lineWidth=v,e.beginPath();for(let g=28;g<=180;g+=2){const m=c(g,Qi(p,g));g>28?e.lineTo(...m):e.moveTo(...m)}e.stroke()})(he.wind,t.tws,2),e.setLineDash([3,3]),e.strokeStyle=he.gold;for(const d of[o.up,o.down])e.beginPath(),e.moveTo(s,a),e.lineTo(...c(d.twa,d.speed)),e.stroke();e.setLineDash([]),e.fillStyle=he.accent,e.beginPath(),e.arc(...c(Math.abs(t.twa),t.speed),5,0,7),e.fill(),e.fillStyle=he.gold,e.textAlign=n>0?"right":"left",e.font="600 13px Barlow, sans-serif";const f=this.big?j(s+n*(i*1.2+110),8,this.w-8):n>0?this.w-8:8;e.fillText(`Bolina ${Math.round(o.up.twa)}°`,f,a-40),e.fillText(`Poppa ${Math.round(o.down.twa)}°`,f,a-18)}}function Vb(r,t,e){const n=Math.min(devicePixelRatio||1,3),i=r.clientWidth,s=r.clientHeight;if(!i)return;r.width=i*n,r.height=s*n;const a=r.getContext("2d");a.scale(n,n);const o=26,l=28,c=22,h=20,u=t.length-1,f=Math.max(10,...t.map(M=>M.gust))*1.08,d=Math.max(1,...t.map(M=>M.total))*1.5,p=M=>o+M/u*(i-o-l),v=M=>s-h-M/f*(s-c-h),g=M=>s-h-M/d*(s-c-h);a.font="12px Barlow, sans-serif",a.textBaseline="middle",a.lineWidth=1;for(let M=0;M<=f;M+=f>30?10:5)a.strokeStyle=he.grid,a.beginPath(),a.moveTo(o,v(M)),a.lineTo(i-l,v(M)),a.stroke(),a.fillStyle=he.text,a.textAlign="right",a.fillText(String(M),o-5,v(M));a.fillStyle="rgba(95,224,196,.22)",a.beginPath(),a.moveTo(p(0),s-h),t.forEach((M,y)=>a.lineTo(p(y),g(M.total))),a.lineTo(p(u),s-h),a.fill();const m=(M,y,x)=>{a.setLineDash(x),a.strokeStyle=y,a.lineWidth=2,a.beginPath(),t.forEach((S,_)=>_?a.lineTo(p(_),v(S[M])):a.moveTo(p(_),v(S[M]))),a.stroke(),a.setLineDash([])};m("gust",he.accent,[4,4]),m("tws",he.wind,[]),a.textAlign="center",a.fillStyle=he.text,t.forEach((M,y)=>{const x=new Date(M.time);x.getHours()%6===0&&a.fillText(`${x.getHours()}:00`,j(p(y),o+14,i-l-10),s-9)}),a.strokeStyle=he.white,a.lineWidth=1.5,a.beginPath(),a.moveTo(p(e),c-4),a.lineTo(p(e),s-h),a.stroke(),a.textAlign="left",a.font="600 13px Barlow, sans-serif",a.fillStyle=he.wind,a.fillText("Vento kn",o,10),a.fillStyle=he.accent,a.fillText("Raffica",o+62,10),a.fillStyle=he.current,a.textAlign="right",a.fillText(`Onda max ${Math.max(...t.map(M=>M.total)).toFixed(1).replace(".",",")} m`,i-6,10)}const uf={altura:250,libera:120};class Gb{constructor(t,e){this.settings=t,this.forecast=null,this.source="locale",this.#t(),L("setWind").value=t.wind,L("setWind").oninput=()=>{t.wind=+L("setWind").value,this.refresh()};for(const[i,s]of[["setSwell","swell"],["setCurrent","current"]])L(i).value=t[s],L(i).oninput=()=>{t[s]=+L(i).value,this.refresh()};const n={swellFrom:{vento:"Come il vento",traverso:"Di traverso",contro:"Contro vento"},currentFrom:{vento:"Col vento",traverso:"Di traverso",contro:"Contro vento"}};for(const[i,s]of Object.entries(n))fn(i,s,a=>{t[i]=a,this.refresh()})(t[i]);this.daytimes=fn("daytimes",Object.fromEntries(Object.entries(go).map(([i,s])=>[i,s.name])),i=>{t.daytime=i,this.onLook?.()}),this.levels=fn("levels",{nessuno:"Nessuno",...Object.fromEntries(Object.entries(Nh).map(([i,s])=>[i,s.name]))},i=>{t.level=i,this.refresh()}),t.countdown=No(t.countdown),this.timer=fn("countdown",Kp,i=>{t.countdown=+i,this.refresh()}),this.timer(t.countdown),L("setRivals").value=t.rivals,L("setRivals").oninput=()=>{t.rivals=+L("setRivals").value,this.refresh()},this.mode=fn("mode",{solo:"Contro il computer",online:"Con gli amici"},i=>{t.mode=i,this.refresh()}),this.mode(t.mode),this.daytimes(t.daytime),this.levels(t.level);for(const[i,s]of[["setTrim","trim"],["setCrew","crew"]])L(i).checked=t[s],L(i).onchange=a=>{t[s]=a.target.checked};L("source").onchange=i=>{this.source=i.target.value,L("local").hidden=this.source!=="locale",L("live").hidden=this.source!=="reale",this.refresh()},this.#e(),L("setup").onsubmit=i=>{i.preventDefault(),this.#i(e)},this.refresh()}#t(){L("courses").replaceChildren(...Object.entries(bi).map(([t,e])=>{const n=document.createElement("label"),i=document.createElement("input"),s=document.createElement("span"),a=document.createElement("b"),o=document.createElement("small");return Object.assign(i,{type:"radio",name:"course",value:t,checked:t===this.settings.courseId}),a.textContent=e.name,o.textContent=e.detail,s.append(a,o),n.append(i,s),i.onchange=()=>{this.settings.courseId=t,this.refresh()},n}))}#e(){L("place").replaceChildren(...of.map((e,n)=>new Option(e.name,n)),new Option("Altro punto","x"));const t=()=>{const e=of[L("place").value];e&&(L("lat").value=Be(e.lat,2),L("lon").value=Be(e.lon,2))};L("place").onchange=t,t(),L("lat").oninput=L("lon").oninput=()=>{L("place").value="x"},L("loadWx").onclick=()=>this.loadForecast(),L("wxHour").oninput=()=>this.#n(),addEventListener("resize",()=>{this.forecast&&this.source==="reale"&&!L("menu").hidden&&this.#n()})}async loadForecast(){const t=L("loadWx"),e=L("wxStatus");t.disabled=!0,e.textContent="Scarico le previsioni…";try{this.forecast=await Bb(L("lat").value,L("lon").value),L("wxHour").max=Math.min(24,this.forecast.rows.length-1),L("wxHour").value=0,L("wxResult").hidden=!1,this.#n()}catch(n){this.forecast=null,L("wxResult").hidden=!0,e.textContent=window.claude&&/raggiungibile/.test(n.message)?"In questa versione online le previsioni reali sono bloccate. Funzionano nella versione scaricata.":n.message}finally{t.disabled=!1,this.refresh()}}#n(){const t=+L("wxHour").value,e=this.forecast.rows[t];L("wxHourOut").textContent=new Date(e.time).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"}),Vb(L("wxChart"),this.forecast.rows,t),L("wxStatus").textContent=`Vento ${Math.round(e.tws)} kn da ${Math.round(e.twd)}°, raffiche ${Math.round(e.gust)} kn. Onda ${Be(e.total)} m${e.swell.hs>.1?` (mare vivo ${Be(e.hs)}, onda lunga ${Be(e.swell.hs)} da ${Math.round(e.swell.from)}°)`:` da ${Math.round(e.waveFrom)}°`}. Corrente ${Be(e.currentSpeed)} kn.${this.forecast.seaEstimated?" Dati del mare assenti: onda stimata dal vento.":""}`,this.refresh()}conditions(){if(this.source==="reale")return this.forecast&&{...this.forecast.rows[+L("wxHour").value]};const{wind:t,swell:e,swellFrom:n,current:i,currentFrom:s,courseId:a}=this.settings,o=this.twd??=Math.round(Math.random()*35)*10,l=uf[a]??60,c=Is(t,l);return{tws:t,twd:o,gust:t*(t>25?1.35:1.25),shift:6,fetch:l,...c,waveFrom:o,swell:{hs:e,tp:7+e*1.6,from:o+{vento:15,traverso:75,contro:170}[n]},currentSpeed:i,currentDir:(o+{vento:180,traverso:90,contro:0}[s])%360,cover:t<12?.12:t<22?.35:t<29?.7:.95}}adopt({courseId:t,rivals:e,countdown:n,conditions:i}){const s=this.settings;Object.assign(s,{courseId:t,countdown:n,wind:Math.round(Math.min(38,Math.max(6,i.tws))),current:i.currentSpeed??s.current,swell:Math.min(4,i.swell?.hs??s.swell)}),e&&(s.rivals=e),this.source!=="locale"&&(this.source="locale",L("source").querySelector("[value=locale]").checked=!0,L("local").hidden=!1,L("live").hidden=!0),this.twd=i.twd,L("setWind").value=s.wind,L("setSwell").value=s.swell,L("setCurrent").value=s.current,this.timer(n);for(const a of L("courses").querySelectorAll("input"))a.checked=a.value===t;this.refresh()}refresh(){const{settings:t,lobby:e}=this,n=t.courseId==="libera",i=t.mode==="online",s=i&&e?.active&&!e.hosting;L("online").hidden=!i;for(const p of L("mode").querySelectorAll("input"))p.disabled=!!e?.active;for(const p of["courseBox","windBox"])L(p).hidden=s;L("levelBox").hidden=L("timerBox").hidden=n||s,L("rivalsRow").hidden=t.level==="nessuno";const a=i&&e?.active?e.session.present:1;L("setRivals").max=Xe-a,L("setRivals").value=t.rivals,L("setRivalsOut").textContent=String(Math.min(t.rivals,Xe-a));const o=Is(t.wind,uf[t.courseId]??60),l=Math.hypot(o.hs,t.swell),c=ZM(l);L("setSwellOut").textContent=`${Be(t.swell)} m`,L("setCurrentOut").textContent=`${Be(t.current)} kn`,L("setWindOut").textContent=`${t.wind} kn`,L("seaNote").textContent=`Mare ${JM[c]}, onda significativa ${Be(l)} m${t.swell>0?`, di cui ${Be(t.swell)} m di onda lunga`:""}`;const h=this.conditions(),u=h?.tws??t.wind,f=t.records[`${t.courseId}/${io(u)}`],d=n?0:Wp(t.courseId,0).length/ff;L("record").textContent=n?"Posa un punto sulla carta per scegliere la meta. Il vento si può cambiare in mare.":`${Be(d)} miglia di percorso. ${f?`Il tuo primato con vento ${io(u)}: ${Rs(f)}`:`Nessun primato con vento ${io(u)}`}`,L("start").disabled=!h||s||i&&!e?.active,L("start").textContent=s?`Aspetta il via di ${e.session.hostName}`:h?i?e?.active?a>1?`Dai il via a ${a} giocatori`:"Salpa, chi manca resta fuori":"Scegli prima una sala":"Salpa":"Scarica prima le previsioni",L("start").classList.toggle("long",L("start").textContent.length>12),h&&i&&e?.hosting&&e.session.setConfig({courseId:t.courseId,countdown:t.countdown,rivals:t.level==="nessuno"?0:t.rivals,conditions:h})}#i(t){const e=this.conditions();if(!e)return;if(e.tws<6&&this.settings.courseId!=="libera"){L("wxStatus").textContent=`Solo ${Be(e.tws)} kn: troppo poco per dare la partenza. Scegli un’altra ora o l’uscita libera.`,L("wxStatus").scrollIntoView({block:"center"});return}if(this.settings.mode==="online"&&!this.lobby?.hosting)return;Lh(this.settings),this.twd=void 0;const n=this.source==="reale"?this.forecast.rows:null;t({conditions:e,evolve:n&&(i=>Hb(n,e.time+i*1e3))})}}class Wb{constructor(){this.enabled=!0,this.ctx=null}unlock(){if(this.enabled){if(!this.ctx){const t=globalThis.AudioContext??globalThis.webkitAudioContext;if(!t)return;try{this.#t(new t)}catch{this.ctx=null;return}}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}#t(t){this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);const e=t.createBuffer(1,t.sampleRate*4,t.sampleRate),n=e.getChannelData(0);for(let s=0,a=0;s<n.length;s++)a=a*.97+(Math.random()*2-1)*.18,n[s]=a;this.noise=e;const i=(s,a,o)=>{const l=t.createBufferSource(),c=t.createBiquadFilter(),h=t.createGain();return l.buffer=e,l.loop=!0,l.loopStart=Math.random(),c.type=s,c.frequency.value=a,c.Q.value=o,h.gain.value=0,l.connect(c).connect(h).connect(this.master),l.start(),{filter:c,gain:h}};this.wind=i("bandpass",420,1.1),this.rig=i("bandpass",1500,9),this.water=i("lowpass",700,.4),this.flap=i("bandpass",190,1.6)}set(t){this.enabled=t,t?this.unlock():this.master?.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}update(t,{active:e,luffing:n}){if(!this.ctx)return;const i=this.ctx.currentTime,s=(l,c,h=.25)=>l.setTargetAtTime(c,i,h);s(this.master.gain,this.enabled&&e?.8:0,.15);const a=j(t.aws/40,0,1.2),o=j(t.speed/18,0,1.2);s(this.wind.gain.gain,a**1.5*1.1),s(this.wind.filter.frequency,260+a*560),s(this.rig.gain.gain,Math.max(0,a-.4)*.5),s(this.rig.filter.frequency,1100+a*900),s(this.water.gain.gain,o*.9),s(this.water.filter.frequency,420+o*1500),s(this.flap.gain.gain,n*a*(1.4+1.2*Math.sin(i*34)),.02)}thud(t,e){this.#e(e?70:210,e?.35:.22,.4+t*.8,"lowpass"),e||this.#e(900,.5,t*.35,"bandpass")}slam(t){this.#e(130,.5,t*.9,"lowpass")}#e(t,e,n,i){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.createBufferSource(),o=s.createBiquadFilter(),l=s.createGain();a.buffer=this.noise,o.type=i,o.frequency.value=t*3,l.gain.setValueAtTime(n*2.2,s.currentTime),l.gain.exponentialRampToValueAtTime(.001,s.currentTime+e),a.connect(o).connect(l).connect(this.master),a.start(0,Math.random()*3,e+.1)}horn(t=1.1){if(!this.ctx||!this.enabled)return;const e=this.ctx,n=e.createGain();n.gain.setValueAtTime(1e-4,e.currentTime),n.gain.exponentialRampToValueAtTime(.14,e.currentTime+.04),n.gain.setValueAtTime(.14,e.currentTime+t-.1),n.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+t),n.connect(this.master);for(const i of[233,294,349]){const s=e.createOscillator();s.type="sawtooth",s.frequency.value=i,s.connect(n),s.start(),s.stop(e.currentTime+t)}}beep(t=880,e=.12){if(!this.ctx||!this.enabled)return;const n=this.ctx,i=n.createOscillator(),s=n.createGain();i.frequency.value=t,s.gain.setValueAtTime(.16,n.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+e),i.connect(s).connect(this.master),i.start(),i.stop(n.currentTime+e)}}const df=r=>An[r]??r,Yl=[1,2,4,8];class Xb{constructor(){this.settings=sS(),this.state="boot",this.warp=1,this.last=performance.now(),this.tickUi=0}get active(){return this.state==="sail"}get online(){return this.session?.world===this.world?this.session:null}save(){Lh(this.settings)}say(t,e,n){this.hud.say(t,e,n)}async boot(){L("bootRetry").hidden=!0,Et(L("bootText"),"Preparo la barca…");try{this.stage??=new iS(L("scene"))}catch{Et(L("bootText"),"Questo browser non riesce ad aprire la grafica 3D (WebGL 2). Aggiornalo o attiva l’accelerazione hardware.");return}try{await document.fonts?.load('600 40px "Barlow Condensed"').catch(()=>{}),await this.stage.load(),this.#t(),this.#n(),this.#e(this.settings.quality??nS(),!1),this.openMenu(),L("boot").classList.add("gone"),setTimeout(()=>{L("boot").hidden=!0},600),requestAnimationFrame(t=>this.#f(t)),this.lobby.resume()}catch(t){console.error(t),Et(L("bootText"),`Avvio non riuscito. ${t.message}`),L("bootRetry").hidden=!1,L("bootRetry").onclick=()=>this.boot()}}#t(){if(this.hud)return;this.hud=new _b,this.sound=new Wb,this.sound.enabled=this.settings.sound,this.plotter=new hf(L("plotter"));const t=new hf(L("bigplot"),!0);t.trail=this.plotter.trail,this.chart=new wb(this,t),L("chart").onclick=()=>this.chart.show(),this.menu=new Gb(this.settings,e=>this.sail(e)),this.menu.onLook=()=>this.stage.setSky(this.settings.daytime,.25),this.lobby=this.menu.lobby=new zb(this.settings,{onRace:(e,n)=>this.sailTogether(e,n),onLobby:()=>{this.session=null,this.shared=!1,L("results").close(),L("paused").close(),this.openMenu()},onEnd:e=>this.#i(e||"Sala chiusa."),onNotice:(e,n)=>{this.state!=="menu"&&this.say(e,n,4)},onChange:()=>this.menu.refresh(),onOpen:()=>{this.settings.mode="online",this.menu.mode("online"),this.menu.refresh()},onLead:e=>{e&&this.menu.adopt(e),this.state!=="menu"&&this.#s()}}),this.menu.refresh(),this.controls=new QS(this),this.stage.onQuality=e=>{this.qualitySeg(e),this.say(`Grafica ridotta a ${Wi[e].name.toLowerCase()} per restare fluidi`)},this.qualitySeg=fn("quality",Object.fromEntries(Object.entries(Wi).map(([e,n])=>[e,n.name])),e=>this.#e(e,!0)),this.lightSeg=fn("light",Object.fromEntries(Object.entries(go).map(([e,n])=>[e,n.name])),e=>{this.settings.daytime=e,this.menu.daytimes(e),this.save(),this.stage.setSky(e,this.cover)}),L("keys").replaceChildren(...JS.map(([e,n])=>{const i=document.createElement("li"),s=document.createElement("b");return s.textContent=e,i.append(n,s),i})),this.settings.fps??=matchMedia("(pointer: coarse)").matches?30:60,this.stage.saving=this.settings.fps<=30,fn("fpsMode",{30:"Risparmio",60:"Più fluido"},e=>{this.settings.fps=+e,this.stage.saving=+e<=30,this.stage.pacer.reset(),this.stage.resize(),this.save()})(String(this.settings.fps)),this.hudSeg=fn("hudMode",{auto:"Dinamici",sempre:"Sempre",mare:"Solo mare"},e=>{this.settings.hud=e,this.save()}),this.hudSeg(this.settings.hud),L("pause").onclick=()=>this.pause(),L("view").onclick=()=>this.nextView(),L("sound").onchange=()=>this.toggleSound(),L("warp").onclick=()=>this.nextWarp(),L("windNow").oninput=e=>{const n=+e.target.value;this.world.setConditions({tws:n,gust:n*1.25,hs:void 0,tp:void 0}),Et(L("windNowOut"),`${n} kn`)},L("resume").onclick=()=>this.resume(),L("restart").onclick=()=>{L("paused").close(),this.sail(this.options)},L("toMenu").onclick=()=>{L("paused").close(),this.#a(),this.openMenu()},L("paused").addEventListener("cancel",e=>{e.preventDefault(),this.resume()}),L("paused").addEventListener("keydown",e=>{e.code==="Space"&&!e.target.closest("button, input, summary")&&(e.preventDefault(),this.resume())}),L("resultMenu").onclick=()=>{L("results").close(),this.#a(),this.openMenu()},L("resultAgain").onclick=()=>{L("results").close(),this.online?this.session.hosting&&this.session.backToLobby():this.sail(this.options)},L("resultStay").onclick=()=>L("results").close(),this.#c(),addEventListener("resize",()=>this.stage.resize()),addEventListener("visibilitychange",()=>{document.hidden&&(this.controls.release(),this.active&&!this.online&&this.pause())}),Uh(250,()=>{document.hidden&&this.online&&(this.world.helm=0,this.session.step(),this.#o())}),addEventListener("pagehide",()=>this.lobby.sleep());for(const e of["visibilitychange","pageshow","online","focus"])addEventListener(e,()=>{document.hidden||(this.lobby.wake(),this.active&&this.#l())});this.stage.renderer.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.active&&!this.online&&this.pause(),this.say("Grafica interrotta dal sistema: riprendo appena possibile",!0,6)})}#e(t,e){this.stage.setQuality(t),this.qualitySeg(t),this.stage.adaptive=!e&&!this.settings.quality,e&&(this.settings.quality=t,this.save())}#n(){this.world=new Yd({conditions:{tws:13,twd:320,gust:15,shift:5,swell:{hs:.8,tp:8,from:250}},courseId:"libera",level:"medio",rivals:0,seed:5}),this.world.assist={trim:!0,crew:!0},this.world.player.setHeadsail("gennaker"),Object.assign(this.world.player,{headsail:"gennaker",heading:205,speed:11,twa:115}),this.world.pilot.set("wind",this.world.player),this.world.pilot.target=115,this.stage.setWorld(this.world),this.cover=.25,this.stage.setSky(this.settings.daytime,this.cover),this.stage.rig.set("segui")}openMenu(){this.state!=="boot"&&this.#n(),this.awake?.release().catch(()=>{}),this.awake=null,this.state="menu",this.warp=1,this.chart.hide(),this.controls.togglePilot(!1),this.stage.sailing=!1,this.stage.resize(),L("menu").hidden=!1,L("hud").hidden=!0,document.body.dataset.view="menu",document.body.classList.remove("sails-open"),this.menu.refresh()}sail(t){this.options=t;const e=this.settings,n=e.level==="nessuno"?0:e.rivals,{evolve:i,conditions:s}=t,a={conditions:s,courseId:e.courseId,level:e.level==="nessuno"?"medio":e.level,rivals:n,countdown:e.countdown,seed:1+Math.floor(Math.random()*1e6)};if(this.lobby.hosting){this.lobby.session.start(a);return}this.session=null,this.shared=!1,this.#r(a,i)}sailTogether(t,e){this.session=e,this.shared=!0,this.#r(t),e.bind(this.world)&&this.say("Sei rientrato in regata",!1,4)}#i(t){if(this.session){this.session=null;for(const e of this.world.race.entries)e.remote=e.fresh=!1;this.world.race.referee=!0,this.state!=="menu"&&(this.#s(),this.say(`${t} Continui contro il computer`,!0,6))}}#a(){this.shared=!1,this.session&&(this.session=null,this.lobby.leave())}#s(){const{online:t}=this,e=t?.hosting;L("warp").hidden=L("restart").hidden=!!t||!!this.shared,L("resultAgain").hidden=!!t&&!e||!t&&!!this.shared,Et(L("resultAgain"),e?"Torna in sala con tutti":"Altra regata"),Et(L("toMenu"),t?"Esci dalla regata":"Torna al menu"),Et(L("resultMenu"),t?"Esci dalla sala":"Torna al menu"),Et(L("pausedTitle"),t?"Regata in corso":"Pausa"),L("pausedNote").hidden=!t,Et(L("pausedNote"),t?e?`Sala ${df(t.code)}. La regata non si ferma. Se esci la guida passa a un altro.`:`Sala ${df(t.code)}. La regata non si ferma mentre leggi.`:""),Et(L("resume"),t?"Torna a bordo":"Riprendi"),L("libero").hidden=!(this.world.race.free&&!this.evolve&&!t)}#r(t,e=null){const n=this.settings,{conditions:i}=t;this.world=new Yd(t),this.session&&(this.session.world=this.world),this.evolve=e,this.evolveAt=0,this.world.assist={trim:n.trim,crew:n.crew},L("trim").checked=n.trim,L("crew").checked=n.crew,this.world.pilot.set(this.world.race.free?"wind":"route",this.world.player),this.cover=i.cover??.2,this.stage.setWorld(this.world),this.stage.setSky(n.daytime,this.cover),this.surf=null,this.lightSeg(n.daytime),this.stage.rig.set("segui"),this.plotter.reset(),this.chart.hide(),this.controls.release(),this.controls.togglePilot(!1),this.hud.touched=performance.now()+9e3,this.hitAt=-1e9,this.warp=1,this.beeped=99,this.resultsShown=!1,L("menu").hidden=!0,L("hud").hidden=!1,document.body.dataset.view="sail",document.body.classList.remove("sails-open"),this.#s(),L("windNow").value=Math.round(i.tws),Et(L("windNowOut"),`${Math.round(i.tws)} kn`),this.state="sail",this.stage.sailing=!0,this.stage.resize(),this.stage.pacer.reset(),this.launched=performance.now(),this.#l(),this.sound.unlock(),document.activeElement?.blur?.();const s=matchMedia("(pointer: coarse)").matches;n.seenHelp?!this.world.race.free&&!this.shared&&this.say(`${Ih(this.world.race.countdown).replace(/^./,a=>a.toUpperCase())} al via. ${s?"×1 in alto":"Il tasto X"} accelera l’attesa`,!1,6):(this.say(s?"Il pilota è inserito. Per timonare tu, trascina la barra in basso":"Il pilota è inserito. Per timonare tu, usa A e D",!1,8),n.seenHelp=!0,this.save())}pause(){!this.active||L("paused").open||(this.online||(this.state="pause"),this.controls.release(),L("paused").showModal())}resume(){L("paused").close(),this.state="sail",this.sound.unlock()}async#l(){try{this.awake??=await navigator.wakeLock?.request("screen"),this.awake?.addEventListener("release",()=>{this.awake=null})}catch{}}nextView(){this.say(bh[this.stage.rig.mode]&&this.stage.rig.next(),!1,1.2)}nextWarp(){this.online||this.shared||(this.warp=Yl[(Yl.indexOf(this.warp)+1)%Yl.length])}toggleSound(){this.settings.sound=!this.settings.sound,this.sound.set(this.settings.sound),this.save(),this.#c()}#c(){L("sound").checked=this.settings.sound}fullscreen(){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})}setWaypoint(t,e=!1){const{world:n}=this,{pilot:i,player:s}=n;e?n.route.push({...t,name:"Tappa"}):n.route=[{...t,name:"Punto"}],i.mode!=="off"&&i.mode!=="route"&&i.set("route",s),this.say(e?`Tappa ${n.route.length} aggiunta`:i.mode==="off"?"Punto messo. Timoni tu":"Punto messo: il pilota va lì")}goal(){const{race:t,waypoint:e}=this.world,n=t.player;return e||(t.free||n.finished?null:n.started?t.course.marks[n.leg]??{x:0,z:0,name:"Arrivo"}:{x:0,z:0,name:"Partenza"})}#o(){const{world:t}=this,e=t.player;for(const i of e.drainEvents())i.type==="slam"&&(this.sound.slam(i.force),this.stage.slam(e,i.force),this.state==="sail"&&this.#u(i.force*40)),this.state!=="menu"&&(i.type==="gybe"&&i.violent&&(this.say("Strambata violenta: attrezzatura danneggiata",!0),this.sound.slam(1)),i.type==="broach"&&this.say("Straorzata!",!0),i.type==="sailLost"&&this.say(`${ge[i.headsail].name} esploso`,!0,4),i.type==="surf"&&(this.surf={peak:i.speed}),i.type==="headsail"&&this.say(`${ge[i.headsail].name} a riva`,!1,1.8),i.type==="reef"&&this.say(i.reef?`${i.reef}ª mano presa`:"Randa piena",!1,1.8));this.surf&&(this.surf.peak=Math.max(this.surf.peak,e.speed),e.surfing||(this.surf.peak>13&&this.say(`Surfata a ${this.surf.peak.toFixed(1).replace(".",",")} nodi`,!1,2.2),this.surf=null));const n=this.stage.yachts[0].sails;if(n.snatch&&(this.state==="sail"&&(this.sound.slam(n.snatch*.6),this.stage.rig.jolt(n.snatch*.3)),n.snatch=0),this.state==="menu"){t.race.drainEvents();return}for(const i of t.race.drainEvents()){const s=i.entry?.player;if(i.type==="hit"){const a=j(i.impulse/(i.float&&!i.float.heavy?2600:9e3),.05,1),o=[i.entry,i.other].filter(Boolean).map(l=>t.race.entries.indexOf(l));i.impulse>260&&t.time-this.hitAt>.35&&(this.hitAt=t.time,this.stage.impact(i.x,i.z,a,o),o.includes(0)&&(this.sound.thud(a,!!i.float&&!i.float.heavy),this.#u(60+a*120)));continue}i.type==="signal"&&(this.sound.horn(.5),i.signal.at<t.race.countdown&&this.say(i.signal.text,!1,4)),i.type==="gun"&&(this.sound.horn(),t.race.player.ocs||this.say("Partiti!")),i.type==="ocs"&&s&&this.say(`Partenza anticipata di ${i.early} s: ${i.seconds} secondi di penalità`,!0,6),i.type==="mark"&&s&&(this.sound.beep(660,.2),this.say(`${i.mark.name} girata`)),i.type==="touch"&&s&&this.say(`${i.mark.name} toccata: ${i.seconds} secondi di penalità`,!0),i.type==="contact"&&(s||i.other.player)&&(this.sound.slam(1),this.say(s?`Contatto, dovevi tenerti discosto (${i.rule})${i.seconds?`: ${i.seconds} secondi di penalità`:""}`:`Contatto: ${i.entry.name} doveva tenersi discosta`,s,4)),i.type==="waypoint"&&(this.sound.beep(660,.2),this.say(i.left?`Tappa raggiunta, ne restano ${i.left}`:"Punto raggiunto"),!i.left&&t.race.free&&t.pilot.mode==="route"&&t.pilot.set("wind",e)),i.type==="finish"&&s&&(this.sound.horn(.6),this.#h(i.entry))}}#u(t){this.settings.sound&&navigator.vibrate?.(Math.round(t))}#h(t){this.warp=Math.min(this.warp,2),this.newRecord=rS(this.settings,this.settings.courseId,this.world.conditions.tws,t.time),this.save(),setTimeout(()=>{this.active&&this.world.race.player===t&&(this.#d(),L("results").showModal(),this.controls.release())},1400)}#d(){const{race:t}=this.world,e=t.player,n=t.standings(),i=n.find(a=>a.entry===e).place,{online:s}=this;Et(L("resultTitle"),t.entries.length>1?`${i}ª su ${t.entries.length}`:"Arrivo"),Et(L("resultNote"),`${t.course.name} in ${Rs(e.time)}${this.newRecord?". Nuovo primato personale":""}${s&&!s.hosting?`. Aspetta che ${s.hostName} riporti tutti in sala`:""}`),L("resultRows").replaceChildren(...n.map(({entry:a,place:o})=>{const l=document.createElement("tr");a===e&&(l.className="me");for(const c of[`${o}ª`,s&&a===e?`${a.name} (tu)`:a.name,a.finished?Rs(a.time):"in regata",a.penalty?`+${a.penalty} s`:"–"]){const h=document.createElement("td");h.textContent=c,l.append(h)}return l}))}#f(t){requestAnimationFrame(i=>this.#f(i));const{pacer:e}=this.stage,n=e.due(t,this.fps());n&&this.step(Math.min(n,.1),t,n)}fps(){if(document.hidden)return 0;const t=matchMedia("(pointer: coarse)").matches,{lobby:e}=this;return this.state==="pause"?2:this.state==="menu"?e.active||e.opening?10:t?15:30:L("results").open||L("paused").open?15:this.settings.fps}step(t,e=performance.now(),n=t){const{world:i,stage:s}=this,a=this.active,o=a||this.state==="menu";if(a){const u=L("results").open?0:this.controls.readHelm();i.helm=u,this.controls.update(t);const f=this.goal();this.warp>2&&f&&i.race.clock>=0&&en(i.player.x,i.player.z,f.x,f.z)<160&&(this.warp=1,this.say("Boa vicina: tempo reale",!1,2));const{race:p}=i;if(this.warp>1&&!p.free&&p.clock<0&&p.clock>-63&&(this.warp=1,this.say("Un minuto al via: tempo reale",!1,3)),this.online?this.session.step():i.advance(t,this.warp),this.evolve&&i.time>this.evolveAt){this.evolveAt=i.time+60;const v=this.evolve(i.time),{sea:g}=i;i.setConditions(v,Math.hypot(v.hs-g.hs,v.swell.hs-(g.swell?.hs??0))>.25)}this.#p()}else this.state==="menu"&&(i.advance(t),s.rig.yaw+=t*1.6);o&&this.#o();const l=a||this.state==="pause"?this.goal():null;s.fps=this.settings.fps,s.watching=a&&!L("results").open&&!L("paused").open&&e-this.launched>4e3,s.render(t,l,o,n);const c=j((i.player.mainSheet-i.player.idealMain-6)/18,0,1);if(this.sound.update(i.player,{active:a,luffing:c}),!a||(this.hud.marker(s,l,i),this.hud.names(s,i),this.plotter.track(i.player,i.time),e-this.tickUi<90))return;this.tickUi=e,this.hud.instruments(i.player),this.hud.race(i,l),this.hud.advise(KS(i),e),this.hud.gust(i.nextGust()),this.controls.refresh(),this.chart.open?(this.chart.refresh(),this.chart.plot.draw(i,l)):document.body.dataset.hud!=="clean"&&e-(this.tickMap??0)>240&&(this.tickMap=e,this.plotter.draw(i,l));const h=!i.race.free&&i.race.clock<0&&i.race.clock>-30;this.hud.presence(this.settings.hud,this.controls.auto,this.controls.busy||this.chart.open||h,e),Et(L("warp"),`×${this.warp}`),L("results").open&&this.#d()}#p(){const{race:t}=this.world;if(t.free||t.clock>=0)return;const e=Math.ceil(-t.clock);e!==this.beeped&&(e===30||e===20||e<=10)&&this.sound.beep(e<=5?990:740),this.beeped=e}}const qb=new Xb;qb.boot();
