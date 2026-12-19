(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const re=.514444,jd=1852,j=(r,t,e)=>Math.max(t,Math.min(e,r)),Le=(r,t,e)=>r+(t-r)*e,Vt=r=>r*Math.PI/180,Nn=r=>r*180/Math.PI,Zt=r=>(r%360+360)%360,oe=(r,t)=>{const e=Zt(r-t);return e>180?e-360:e},$i=(r,t,e)=>{const n=j((e-r)/(t-r),0,1);return n*n*(3-2*n)},Qa=(r,t,e)=>Math.abs(t-r)<=e?t:r+Math.sign(t-r)*e;function un(r,t){if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++){const[n,i]=r[e];if(t<=n){const[s,a]=r[e-1];return Le(a,i,(t-s)/(n-s))}}return r[r.length-1][1]}const On=(r,t,e,n)=>Zt(Nn(Math.atan2(e-r,t-n))),Xe=(r,t,e,n)=>Math.hypot(e-r,n-t),kt=r=>[Math.sin(Vt(r)),-Math.cos(Vt(r))];function bi(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Cs=r=>{const t=r<0?"-":"",e=Math.floor(Math.abs(r)),n=Math.floor(e/3600),i=String(Math.floor(e%3600/60)).padStart(2,"0"),s=String(e%60).padStart(2,"0");return n?`${t}${n}:${i}:${s}`:`${t}${i}:${s}`},Ps=r=>String(Math.round(Zt(r))%360).padStart(3,"0");function to(r,t){const e=r.length;if(t<=r[0][0])return r[0][1];if(t>=r[e-1][0])return r[e-1][1];let n=0;for(;t>r[n+1][0];)n++;const i=h=>(r[h+1][1]-r[h][1])/(r[h+1][0]-r[h][0]),s=h=>{if(h===0)return i(0);if(h===e-1)return i(e-2);const u=i(h-1),f=i(h);return u*f<=0?0:2*u*f/(u+f)},a=r[n+1][0]-r[n][0],o=(t-r[n][0])/a,l=o*o,c=l*o;return(2*c-3*l+1)*r[n][1]+(c-2*l+o)*a*s(n)+(3*l-2*c)*r[n+1][1]+(c-l)*a*s(n+1)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jc="180",$p=0,Lh=1,Yp=2,Kd=1,Zd=2,ti=3,kn=0,qe=1,He=2,ri=0,Ls=1,eo=2,Ih=3,Dh=4,Jd=5,vi=100,jp=101,Kp=102,Zp=103,Jp=104,Qp=200,Hl=201,tm=202,em=203,Vl=204,Gl=205,nm=206,im=207,sm=208,rm=209,am=210,om=211,lm=212,cm=213,hm=214,Wl=0,Xl=1,ql=2,zs=3,$l=4,Yl=5,jl=6,Kl=7,Qd=0,um=1,dm=2,Mi=0,tf=1,ef=2,nf=3,Kc=4,sf=5,rf=6,af=7,Nh="attached",fm="detached",of=300,Os=301,ks=302,Zl=303,Jl=304,go=306,oi=1e3,_i=1001,no=1002,tn=1003,lf=1004,yr=1005,Ie=1006,Xa=1007,xn=1008,Pn=1009,cf=1010,hf=1011,Fr=1012,Zc=1013,ji=1014,An=1015,sn=1016,Jc=1017,Qc=1018,zr=1020,uf=35902,df=35899,ff=1021,pf=1022,Ze=1023,Or=1026,kr=1027,th=1028,eh=1029,mf=1030,nh=1031,ih=1033,qa=33776,$a=33777,Ya=33778,ja=33779,Ql=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,vc=37819,xc=37820,_c=37821,yc=36492,Mc=36494,Sc=36495,wc=36283,bc=36284,Tc=36285,Ec=36286,Br=2300,Hr=2301,Co=2302,Uh=2400,Fh=2401,zh=2402,pm=2500,mm=0,gf=1,Ac=2,gm=3200,vm=3201,vf=0,xm=1,xi="",Re="srgb",en="srgb-linear",io="linear",pe="srgb",es=7680,Oh=519,_m=512,ym=513,Mm=514,xf=515,Sm=516,wm=517,bm=518,Tm=519,Rc=35044,Bn=35048,kh="300 es",zn=2e3,so=2001;class js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bh=1234567;const Rr=Math.PI/180,Bs=180/Math.PI;function yn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[r&255]+Ve[r>>8&255]+Ve[r>>16&255]+Ve[r>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Kt(r,t,e){return Math.max(t,Math.min(e,r))}function sh(r,t){return(r%t+t)%t}function Em(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Am(r,t,e){return r!==t?(e-r)/(t-r):0}function Cr(r,t,e){return(1-e)*r+e*t}function Rm(r,t,e,n){return Cr(r,t,1-Math.exp(-e*n))}function Cm(r,t=1){return t-Math.abs(sh(r,t*2)-t)}function Pm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Lm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Im(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Dm(r,t){return r+Math.random()*(t-r)}function Nm(r){return r*(.5-Math.random())}function Um(r){r!==void 0&&(Bh=r);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fm(r){return r*Rr}function zm(r){return r*Bs}function Om(r){return(r&r-1)===0&&r!==0}function km(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Bm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Hm(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function me(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Vm={DEG2RAD:Rr,RAD2DEG:Bs,generateUUID:yn,clamp:Kt,euclideanModulo:sh,mapLinear:Em,inverseLerp:Am,lerp:Cr,damp:Rm,pingpong:Cm,smoothstep:Pm,smootherstep:Lm,randInt:Im,randFloat:Dm,randFloatSpread:Nm,seededRandom:Um,degToRad:Fm,radToDeg:zm,isPowerOfTwo:Om,ceilPowerOfTwo:km,floorPowerOfTwo:Bm,setQuaternionFromProperEuler:Hm,normalize:me,denormalize:En};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let g=1-o;const m=l*f+c*d+h*p+u*v,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const S=Math.sqrt(_),y=Math.atan2(S,m*M);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S}const x=o*M;if(l=l*g+f*x,c=c*g+d*x,h=h*g+p*x,u=u*g+v*x,g===1-o){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new I,Hh=new Vn;class Yt{constructor(t,e,n,i,s,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],M=i[1],_=i[4],x=i[7],S=i[2],y=i[5],E=i[8];return s[0]=a*v+o*M+l*S,s[3]=a*g+o*_+l*y,s[6]=a*m+o*x+l*E,s[1]=c*v+h*M+u*S,s[4]=c*g+h*_+u*y,s[7]=c*m+h*x+u*E,s[2]=f*v+d*M+p*S,s[5]=f*g+d*_+p*y,s[8]=f*m+d*x+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new Yt;function _f(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Gm(){const r=Vr("canvas");return r.style.display="block",r}const Vh={};function Gr(r){r in Vh||(Vh[r]=!0,console.warn(r))}function Wm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Gh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){const r={enabled:!0,workingColorSpace:en,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pe&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?io:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[en]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),r}const ae=Xm();function ai(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Is(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ns;class qm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Vr("canvas")),ns.width=t.width,ns.height=t.height;const i=ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ai(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $m=0;class rh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Io(i[a].image)):s.push(Io(i[a]))}else s=Io(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Io(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qm.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ym=0;const Do=new I;class Fe extends js{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=_i,i=_i,s=Ie,a=xn,o=Ze,l=Pn,c=Fe.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=yn(),this.name="",this.source=new rh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=of;Fe.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,S=(m+1)/2,y=(h+f)/4,E=(u+v)/4,R=(p+g)/4;return _>x&&_>S?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=y/n,s=E/n):x>S?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=y/i,s=R/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=E/s,i=R/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jm extends js{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Fe(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new rh(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $e extends jm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yf extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mf extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),sa.subVectors(this.max,ir),is.subVectors(t.a,ir),ss.subVectors(t.b,ir),rs.subVectors(t.c,ir),li.subVectors(ss,is),ci.subVectors(rs,ss),Ri.subVectors(is,rs);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];return!No(e,is,ss,rs,sa)||(e=[1,0,0,0,1,0,0,0,1],!No(e,is,ss,rs,sa))?!1:(ra.crossVectors(li,ci),e=[ra.x,ra.y,ra.z],No(e,is,ss,rs,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new I,new I,new I,new I,new I,new I,new I,new I],Sn=new I,ia=new Gn,is=new I,ss=new I,rs=new I,li=new I,ci=new I,Ri=new I,ir=new I,sa=new I,ra=new I,Ci=new I;function No(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ci.fromArray(r,s);const o=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Km=new Gn,sr=new I,Uo=new I;class Wn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Km.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Uo)),this.expandByPoint(sr.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const jn=new I,Fo=new I,aa=new I,hi=new I,zo=new I,oa=new I,Oo=new I;class vo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fo.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Fo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=hi.dot(this.direction),l=-hi.dot(aa),c=hi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Fo).addScaledVector(aa,f),d}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),i=jn.dot(jn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,i,s){zo.subVectors(e,t),oa.subVectors(n,t),Oo.crossVectors(zo,oa);let a=this.direction.dot(Oo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,t);const l=o*this.direction.dot(oa.crossVectors(hi,oa));if(l<0)return null;const c=o*this.direction.dot(zo.cross(hi));if(c<0||l+c>a)return null;const h=-o*hi.dot(Oo);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(t,e,n,i,s,a,o,l,c,h,u,f,d,p,v,g){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,d,p,v,g)}set(t,e,n,i,s,a,o,l,c,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/as.setFromMatrixColumn(t,0).length(),s=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Jm)}lookAt(t,e,n){const i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ui.crossVectors(n,on),ui.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ui.crossVectors(n,on)),ui.normalize(),la.crossVectors(on,ui),i[0]=ui.x,i[4]=la.x,i[8]=on.x,i[1]=ui.y,i[5]=la.y,i[9]=on.y,i[2]=ui.z,i[6]=la.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],_=n[7],x=n[11],S=n[15],y=i[0],E=i[4],R=i[8],w=i[12],b=i[1],C=i[5],N=i[9],O=i[13],V=i[2],z=i[6],F=i[10],q=i[14],G=i[3],rt=i[7],ht=i[11],vt=i[15];return s[0]=a*y+o*b+l*V+c*G,s[4]=a*E+o*C+l*z+c*rt,s[8]=a*R+o*N+l*F+c*ht,s[12]=a*w+o*O+l*q+c*vt,s[1]=h*y+u*b+f*V+d*G,s[5]=h*E+u*C+f*z+d*rt,s[9]=h*R+u*N+f*F+d*ht,s[13]=h*w+u*O+f*q+d*vt,s[2]=p*y+v*b+g*V+m*G,s[6]=p*E+v*C+g*z+m*rt,s[10]=p*R+v*N+g*F+m*ht,s[14]=p*w+v*O+g*q+m*vt,s[3]=M*y+_*b+x*V+S*G,s[7]=M*E+_*C+x*z+S*rt,s[11]=M*R+_*N+x*F+S*ht,s[15]=M*w+_*O+x*q+S*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+v*(+e*l*d-e*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+g*(+e*c*u-e*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+m*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=u*g*c-v*f*c+v*l*d-o*g*d-u*l*m+o*f*m,_=p*f*c-h*g*c-p*l*d+a*g*d+h*l*m-a*f*m,x=h*v*c-p*u*c+p*o*d-a*v*d-h*o*m+a*u*m,S=p*u*l-h*v*l-p*o*f+a*v*f+h*o*g-a*u*g,y=e*M+n*_+i*x+s*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return t[0]=M*E,t[1]=(v*f*s-u*g*s-v*i*d+n*g*d+u*i*m-n*f*m)*E,t[2]=(o*g*s-v*l*s+v*i*c-n*g*c-o*i*m+n*l*m)*E,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*E,t[4]=_*E,t[5]=(h*g*s-p*f*s+p*i*d-e*g*d-h*i*m+e*f*m)*E,t[6]=(p*l*s-a*g*s-p*i*c+e*g*c+a*i*m-e*l*m)*E,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*d+e*l*d)*E,t[8]=x*E,t[9]=(p*u*s-h*v*s-p*n*d+e*v*d+h*n*m-e*u*m)*E,t[10]=(a*v*s-p*o*s+p*n*c-e*v*c-a*n*m+e*o*m)*E,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=S*E,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*g+e*u*g)*E,t[14]=(p*o*i-a*v*i-p*n*l+e*v*l+a*n*g-e*o*g)*E,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,v=a*h,g=a*u,m=o*u,M=l*c,_=l*h,x=l*u,S=n.x,y=n.y,E=n.z;return i[0]=(1-(v+m))*S,i[1]=(d+x)*S,i[2]=(p-_)*S,i[3]=0,i[4]=(d-x)*y,i[5]=(1-(f+m))*y,i[6]=(g+M)*y,i[7]=0,i[8]=(p+_)*E,i[9]=(g-M)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=as.set(i[0],i[1],i[2]).length();const a=as.set(i[4],i[5],i[6]).length(),o=as.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const c=1/s,h=1/a,u=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=zn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===zn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===so)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=zn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===zn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===so)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const as=new I,wn=new Bt,Zm=new I(0,0,0),Jm=new I(1,1,1),ui=new I,la=new I,on=new I,Xh=new Bt,qh=new Vn;class Hn{constructor(t=0,e=0,n=0,i=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Sf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qm=0;const $h=new I,os=new Vn,Kn=new Bt,ca=new I,rr=new I,t0=new I,e0=new Vn,Yh=new I(1,0,0),jh=new I(0,1,0),Kh=new I(0,0,1),Zh={type:"added"},n0={type:"removed"},ls={type:"childadded",child:null},ko={type:"childremoved",child:null};class Te extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new I,e=new Hn,n=new Vn,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Yt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(rr,ca,this.up):Kn.lookAt(ca,rr,this.up),this.quaternion.setFromRotationMatrix(Kn),i&&(Kn.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Kn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new I(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new I,Zn=new I,Bo=new I,Jn=new I,cs=new I,hs=new I,Jh=new I,Ho=new I,Vo=new I,Go=new I,Wo=new ne,Xo=new ne,qo=new ne;class vn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){bn.subVectors(i,e),Zn.subVectors(n,e),Bo.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Zn),l=bn.dot(Bo),c=Zn.dot(Zn),h=Zn.dot(Bo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,n),qo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Wo,s.x),a.addScaledVector(Xo,s.y),a.addScaledVector(qo,s.z),a}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Zn.subVectors(t,e),bn.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;cs.subVectors(i,n),hs.subVectors(s,n),Ho.subVectors(t,n);const l=cs.dot(Ho),c=hs.dot(Ho);if(l<=0&&c<=0)return e.copy(n);Vo.subVectors(t,i);const h=cs.dot(Vo),u=hs.dot(Vo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(cs,a);Go.subVectors(t,s);const d=cs.dot(Go),p=hs.dot(Go);if(p>=0&&d<=p)return e.copy(s);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(hs,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Jh.subVectors(s,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Jh,o);const m=1/(g+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ha={h:0,s:0,l:0};function $o(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=sh(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=$o(a,s,t+1/3),this.g=$o(a,s,t),this.b=$o(a,s,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=Re){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ae.workingToColorSpace(Ge.copy(this),t),Math.round(Kt(Ge.r*255,0,255))*65536+Math.round(Kt(Ge.g*255,0,255))*256+Math.round(Kt(Ge.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ge.copy(this),e);const n=Ge.r,i=Ge.g,s=Ge.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Re){ae.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,i=Ge.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(ha);const n=Cr(di.h,ha.h,e),i=Cr(di.s,ha.s,e),s=Cr(di.l,ha.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Mt;Mt.NAMES=wf;let i0=0;class Cn extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Ls,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vl&&(n.blendSrc=this.blendSrc),this.blendDst!==Gl&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ni extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ei=s0();function s0(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function r0(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Kt(r,-65504,65504),ei.floatView[0]=r;const t=ei.uint32View[0],e=t>>23&511;return ei.baseTable[e]+((t&8388607)>>ei.shiftTable[e])}function a0(r){const t=r>>10;return ei.uint32View[0]=ei.mantissaTable[ei.offsetTable[t]+(r&1023)]+ei.exponentTable[t],ei.floatView[0]}class o0{static toHalfFloat(t){return r0(t)}static fromHalfFloat(t){return a0(t)}}const De=new I,ua=new nt;let l0=0;class fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}}class bf extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tf extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let c0=0;const pn=new Bt,Yo=new Te,us=new I,ln=new Gn,ar=new Gn,ke=new I;class _e extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?Tf:bf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(ln.min,ar.min),ln.expandByPoint(ke),ke.addVectors(ln.max,ar.max),ln.expandByPoint(ke)):(ln.expandByPoint(ar.min),ln.expandByPoint(ar.max))}ln.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ke.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),ke.add(us)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;const c=new I,h=new I,u=new I,f=new nt,d=new nt,p=new nt,v=new I,g=new I;function m(R,w,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),o[R].add(v),o[w].add(v),o[b].add(v),l[R].add(g),l[w].add(g),l[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){const b=M[R],C=b.start,N=b.count;for(let O=C,V=C+N;O<V;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new I,x=new I,S=new I,y=new I;function E(R){S.fromBufferAttribute(i,R),y.copy(S);const w=o[R];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),x.crossVectors(y,w);const C=x.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,w=M.length;R<w;++R){const b=M[R],C=b.start,N=b.count;for(let O=C,V=C+N;O<V;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qh=new Bt,Pi=new vo,da=new Wn,tu=new I,fa=new I,pa=new I,ma=new I,jo=new I,ga=new I,eu=new I,va=new I;class ie extends Te{constructor(t=new _e,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){ga.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(jo.fromBufferAttribute(u,t),a?ga.addScaledVector(jo,h):ga.addScaledVector(jo.sub(e),h))}e.add(ga)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),Pi.copy(t.ray).recast(t.near),!(da.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(da,tu)===null||Pi.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(Qh.copy(s).invert(),Pi.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,S=_;x<S;x+=3){const y=o.getX(x),E=o.getX(x+1),R=o.getX(x+2);i=xa(this,m,t,n,c,h,u,y,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const M=o.getX(g),_=o.getX(g+1),x=o.getX(g+2);i=xa(this,a,t,n,c,h,u,M,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,S=_;x<S;x+=3){const y=x,E=x+1,R=x+2;i=xa(this,m,t,n,c,h,u,y,E,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const M=g,_=g+1,x=g+2;i=xa(this,a,t,n,c,h,u,M,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function h0(r,t,e,n,i,s,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===kn,o),l===null)return null;va.copy(o),va.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:r}}function xa(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,fa),r.getVertexPosition(l,pa),r.getVertexPosition(c,ma);const h=h0(r,t,e,n,fa,pa,ma,eu);if(h){const u=new I;vn.getBarycoord(eu,fa,pa,ma,u),i&&(h.uv=vn.getInterpolatedAttribute(i,o,l,c,u,new nt)),s&&(h.uv1=vn.getInterpolatedAttribute(s,o,l,c,u,new nt)),a&&(h.normal=vn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};vn.getNormal(fa,pa,ma,f.normal),h.face=f,h.barycoord=u}return h}class Ki extends _e{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function p(v,g,m,M,_,x,S,y,E,R,w){const b=x/E,C=S/R,N=x/2,O=S/2,V=y/2,z=E+1,F=R+1;let q=0,G=0;const rt=new I;for(let ht=0;ht<F;ht++){const vt=ht*C-O;for(let Gt=0;Gt<z;Gt++){const te=Gt*b-N;rt[v]=te*M,rt[g]=vt*_,rt[m]=V,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[g]=0,rt[m]=y>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Gt/E),u.push(1-ht/R),q+=1}}for(let ht=0;ht<R;ht++)for(let vt=0;vt<E;vt++){const Gt=f+vt+z*ht,te=f+vt+z*(ht+1),le=f+(vt+1)+z*(ht+1),Qt=f+(vt+1)+z*ht;l.push(Gt,te,Qt),l.push(te,le,Qt),G+=6}o.addGroup(d,G,w),d+=G,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(r){const t={};for(let e=0;e<r.length;e++){const n=Hs(r[e]);for(const i in n)t[i]=n[i]}return t}function u0(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ef(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Wr={clone:Hs,merge:Ke};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xo extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new I,nu=new nt,iu=new nt;class We extends xo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,fs=1;class p0 extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new We(ds,fs,t,e);i.layers=this.layers,this.add(i);const s=new We(ds,fs,t,e);s.layers=this.layers,this.add(s);const a=new We(ds,fs,t,e);a.layers=this.layers,this.add(a);const o=new We(ds,fs,t,e);o.layers=this.layers,this.add(o);const l=new We(ds,fs,t,e);l.layers=this.layers,this.add(l);const c=new We(ds,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Af extends Fe{constructor(t=[],e=Os,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class m0 extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Af(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ki(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ri});s.uniforms.tEquirect.value=e;const a=new ie(i,s),o=e.minFilter;return e.minFilter===xn&&(e.minFilter=Ie),new p0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Je extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g0={type:"move"};class Ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ro extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new I;class Xr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cf extends Cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const or=new I,ms=new I,gs=new I,vs=new nt,lr=new nt,Pf=new Bt,_a=new I,cr=new I,ya=new I,su=new nt,Zo=new nt,ru=new nt;class v0 extends Te{constructor(t=new Cf){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rf(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Xr(n,3,0,!1)),ps.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Ma(_a.set(-.5,-.5,0),gs,a,ms,i,s),Ma(cr.set(.5,-.5,0),gs,a,ms,i,s),Ma(ya.set(.5,.5,0),gs,a,ms,i,s),su.set(0,0),Zo.set(1,0),ru.set(1,1);let o=t.ray.intersectTriangle(_a,cr,ya,!1,or);if(o===null&&(Ma(cr.set(-.5,.5,0),gs,a,ms,i,s),Zo.set(0,1),o=t.ray.intersectTriangle(_a,ya,cr,!1,or),o===null))return;const l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:vn.getInterpolation(or,_a,cr,ya,su,Zo,ru,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ma(r,t,e,n,i,s){vs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(lr.x=s*vs.x-i*vs.y,lr.y=i*vs.x+s*vs.y):lr.copy(vs),r.copy(t),r.x+=lr.x,r.y+=lr.y,r.applyMatrix4(Pf)}const au=new I,ou=new ne,lu=new ne,x0=new I,cu=new Bt,Sa=new I,Jo=new Wn,hu=new Bt,Qo=new vo;class _0 extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nh,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),t.ray.intersectsSphere(Jo)!==!1&&(hu.copy(i).invert(),Qo.copy(t.ray).applyMatrix4(hu),!(this.boundingBox!==null&&Qo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ou.fromBufferAttribute(i.attributes.skinIndex,t),lu.fromBufferAttribute(i.attributes.skinWeight,t),au.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=lu.getComponent(s);if(a!==0){const o=ou.getComponent(s);cu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(x0.copy(au).applyMatrix4(cu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Lf extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qr extends Fe{constructor(t=null,e=1,n=1,i,s,a,o,l,c=tn,h=tn,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uu=new Bt,y0=new Bt;class ah{constructor(t=[],e=[]){this.uuid=yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:y0;uu.multiplyMatrices(o,e[s]),uu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ah(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Qr(e,t,t,Ze,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Lf),this.bones.push(a),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Xi extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new Bt,du=new Bt,wa=[],fu=new Gn,M0=new Bt,hr=new ie,ur=new Wn;class S0 extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),fu.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(fu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),ur.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,xs),du.multiplyMatrices(n,xs),hr.matrixWorld=du,hr.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){const l=wa[a];l.instanceId=s,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(i*this.count),i,this.count,th,An));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const tl=new I,w0=new I,b0=new Yt;class gi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=tl.subVectors(n,e).cross(w0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(tl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||b0.getNormalMatrix(t),i=this.coplanarPoint(tl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Wn,T0=new nt(.5,.5),ba=new I;class oh{constructor(t=new gi,e=new gi,n=new gi,i=new gi,s=new gi,a=new gi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],v=s[9],g=s[10],m=s[11],M=s[12],_=s[13],x=s[14],S=s[15];if(i[0].setComponents(c-a,d-h,m-p,S-M).normalize(),i[1].setComponents(c+a,d+h,m+p,S+M).normalize(),i[2].setComponents(c+o,d+u,m+v,S+_).normalize(),i[3].setComponents(c-o,d-u,m-v,S-_).normalize(),n)i[4].setComponents(l,f,g,x).normalize(),i[5].setComponents(c-l,d-f,m-g,S-x).normalize();else if(i[4].setComponents(c-l,d-f,m-g,S-x).normalize(),e===zn)i[5].setComponents(c+l,d+f,m+g,S+x).normalize();else if(e===so)i[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);const e=T0.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ba.x=i.normal.x>0?t.max.x:t.min.x,ba.y=i.normal.y>0?t.max.y:t.min.y,ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ks extends Cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ao=new I,oo=new I,pu=new Bt,dr=new vo,Ta=new Wn,el=new I,mu=new I;class _o extends Te{constructor(t=new _e,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ao.fromBufferAttribute(e,i-1),oo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ao.distanceTo(oo);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=s,t.ray.intersectsSphere(Ta)===!1)return;pu.copy(i).invert(),dr.copy(t.ray).applyMatrix4(pu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){const m=h.getX(v),M=h.getX(v+1),_=Ea(this,t,dr,l,m,M,v);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=Ea(this,t,dr,l,v,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){const m=Ea(this,t,dr,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Ea(this,t,dr,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ea(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(ao.fromBufferAttribute(o,i),oo.fromBufferAttribute(o,s),e.distanceSqToSegment(ao,oo,el,mu)>n)return;el.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(el);if(!(c<t.near||c>t.far))return{distance:c,point:mu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const gu=new I,vu=new I;class yo extends _o{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)gu.fromBufferAttribute(e,i),vu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gu.distanceTo(vu);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class E0 extends _o{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class If extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xu=new Bt,Cc=new vo,Aa=new Wn,Ra=new I;class Df extends Te{constructor(t=new _e,e=new If){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=s,t.ray.intersectsSphere(Aa)===!1)return;xu.copy(i).invert(),Cc.copy(t.ray).applyMatrix4(xu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){const g=c.getX(p);Ra.fromBufferAttribute(u,g),_u(Ra,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)Ra.fromBufferAttribute(u,p),_u(Ra,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function _u(r,t,e,n,i,s,a){const o=Cc.distanceSqToPoint(r);if(o<e){const l=new I;Cc.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Qi extends Fe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nf extends Fe{constructor(t,e,n=ji,i,s,a,o=tn,l=tn,c,h=Or,u=1){if(h!==Or&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Uf extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zi extends _e{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(d,2));function M(){const x=new I,S=new I;let y=0;const E=(e-t)/n;for(let R=0;R<=s;R++){const w=[],b=R/s,C=b*(e-t)+t;for(let N=0;N<=i;N++){const O=N/i,V=O*l+o,z=Math.sin(V),F=Math.cos(V);S.x=C*z,S.y=-b*n+g,S.z=C*F,u.push(S.x,S.y,S.z),x.set(z,E,F).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-b),w.push(p++)}v.push(w)}for(let R=0;R<i;R++)for(let w=0;w<s;w++){const b=v[w][R],C=v[w+1][R],N=v[w+1][R+1],O=v[w][R+1];(t>0||w!==0)&&(h.push(b,C,O),y+=3),(e>0||w!==s-1)&&(h.push(C,N,O),y+=3)}c.addGroup(m,y,0),m+=y}function _(x){const S=p,y=new nt,E=new I;let R=0;const w=x===!0?t:e,b=x===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;const C=p;for(let N=0;N<=i;N++){const V=N/i*l+o,z=Math.cos(V),F=Math.sin(V);E.x=w*F,E.y=g*b,E.z=w*z,u.push(E.x,E.y,E.z),f.push(0,b,0),y.x=z*.5+.5,y.y=F*.5*b+.5,d.push(y.x,y.y),p++}for(let N=0;N<i;N++){const O=S+N,V=C+N;x===!0?h.push(V,V+1,O):h.push(V+1,V,O),R+=3}c.addGroup(m,R,x===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new nt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],s=[],a=[],o=new I,l=new Bt;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Kt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Kt(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lh extends Xn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class A0 extends lh{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ch(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Ca=new I,nl=new ch,il=new ch,sl=new ch;class R0 extends Xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Ca.subVectors(i[0],i[1]).add(i[0]),c=Ca);const u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Ca.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),nl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,g),il.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,g),sl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),il.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),sl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(nl.calc(l),il.calc(l),sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yu(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function C0(r,t){const e=1-r;return e*e*t}function P0(r,t){return 2*(1-r)*r*t}function L0(r,t){return r*r*t}function Pr(r,t,e,n){return C0(r,t)+P0(r,e)+L0(r,n)}function I0(r,t){const e=1-r;return e*e*e*t}function D0(r,t){const e=1-r;return 3*e*e*r*t}function N0(r,t){return 3*(1-r)*r*r*t}function U0(r,t){return r*r*r*t}function Lr(r,t,e,n,i){return I0(r,t)+D0(r,e)+N0(r,n)+U0(r,i)}class Ff extends Xn{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,i.x,s.x,a.x,o.x),Lr(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F0 extends Xn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,i.x,s.x,a.x,o.x),Lr(t,i.y,s.y,a.y,o.y),Lr(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zf extends Xn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z0 extends Xn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Of extends Xn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Pr(t,i.x,s.x,a.x),Pr(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends Xn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Pr(t,i.x,s.x,a.x),Pr(t,i.y,s.y,a.y),Pr(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(yu(o,l.x,c.x,h.x,u.x),yu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new nt().fromArray(i))}return this}}var Pc=Object.freeze({__proto__:null,ArcCurve:A0,CatmullRomCurve3:R0,CubicBezierCurve:Ff,CubicBezierCurve3:F0,EllipseCurve:lh,LineCurve:zf,LineCurve3:z0,QuadraticBezierCurve:Of,QuadraticBezierCurve3:O0,SplineCurve:kf});class k0 extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Pc[i.type]().fromJSON(i))}return this}}class Mu extends k0{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zf(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Of(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new Ff(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){const c=new lh(t,e,n,i,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bf extends Mu{constructor(t){super(t),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Mu().fromJSON(i))}return this}}function B0(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Hf(r,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=X0(r,t,s,e)),r.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=r[f],p=r[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return qr(s,a,e,o,l,c,0),a}function Hf(r,t,e,n,i){let s;if(i===ng(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Su(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Su(a/n|0,r[a],r[a+1],s);return s&&Vs(s,s.next)&&(Yr(s),s=s.next),s}function Ji(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qr(r,t,e,n,i,s,a){if(!r)return;!a&&s&&K0(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?V0(r,n,i,s):H0(r)){t.push(l.i,r.i,c.i),Yr(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=G0(Ji(r),t),qr(r,t,e,n,i,s,2)):a===2&&W0(r,t,e,n,i,s):qr(Ji(r),t,e,n,i,s,1);break}}}function H0(r){const t=r.prev,e=r,n=r.next;if(Ce(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Mr(i,o,s,l,a,c,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V0(r,t,e,n){const i=r.prev,s=r,a=r.next;if(Ce(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),g=Math.max(h,u,f),m=Lc(d,p,t,e,n),M=Lc(v,g,t,e,n);let _=r.prevZ,x=r.nextZ;for(;_&&_.z>=m&&x&&x.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Mr(o,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Mr(o,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Mr(o,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Mr(o,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function G0(r,t){let e=r;do{const n=e.prev,i=e.next.next;!Vs(n,i)&&Gf(n,e,e.next,i)&&$r(n,i)&&$r(i,n)&&(t.push(n.i,e.i,i.i),Yr(e),Yr(e.next),e=r=i),e=e.next}while(e!==r);return Ji(e)}function W0(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q0(a,o)){let l=Wf(a,o);a=Ji(a,a.next),l=Ji(l,l.next),qr(a,t,e,n,i,s,0),qr(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function X0(r,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=Hf(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(J0(c))}i.sort(q0);for(let s=0;s<i.length;s++)e=$0(i[s],e);return e}function q0(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function $0(r,t){const e=Y0(r,t);if(!e)return t;const n=Wf(e,r);return Ji(n,n.next),Ji(e,e.next)}function Y0(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,a;if(Vs(r,e))return e;do{if(Vs(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vf(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);$r(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&j0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function j0(r,t){return Ce(r.prev,r,t.prev)<0&&Ce(t.next,r,r.next)<0}function K0(r,t,e,n){let i=r;do i.z===0&&(i.z=Lc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Z0(i)}function Z0(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function Lc(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function J0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Vf(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function Mr(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Vf(r,t,e,n,i,s,a,o)}function Q0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!tg(r,t)&&($r(r,t)&&$r(t,r)&&eg(r,t)&&(Ce(r.prev,r,t.prev)||Ce(r,t.prev,t))||Vs(r,t)&&Ce(r.prev,r,r.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Vs(r,t){return r.x===t.x&&r.y===t.y}function Gf(r,t,e,n){const i=La(Ce(r,t,e)),s=La(Ce(r,t,n)),a=La(Ce(e,n,r)),o=La(Ce(e,n,t));return!!(i!==s&&a!==o||i===0&&Pa(r,e,t)||s===0&&Pa(r,n,t)||a===0&&Pa(e,r,n)||o===0&&Pa(e,t,n))}function Pa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function La(r){return r>0?1:r<0?-1:0}function tg(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Gf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function $r(r,t){return Ce(r.prev,r,r.next)<0?Ce(r,t,r.next)>=0&&Ce(r,r.prev,t)>=0:Ce(r,t,r.prev)<0||Ce(r,r.next,t)<0}function eg(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Wf(r,t){const e=Ic(r.i,r.x,r.y),n=Ic(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Su(r,t,e,n){const i=Ic(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ic(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class ig{static triangulate(t,e,n=2){return B0(t,e,n)}}class As{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return As.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];wu(t),bu(n,t);let a=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,bu(n,e[l]);const o=ig.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function wu(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function bu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class lo extends _e{constructor(t=new Bf([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new be(i,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:sg;let _,x=!1,S,y,E,R;m&&(_=m.getSpacedPoints(h),x=!0,f=!1,S=m.computeFrenetFrames(h,!1),y=new I,E=new I,R=new I),f||(g=0,d=0,p=0,v=0);const w=o.extractPoints(c);let b=w.shape;const C=w.holes;if(!As.isClockWise(b)){b=b.reverse();for(let st=0,tt=C.length;st<tt;st++){const Q=C[st];As.isClockWise(Q)&&(C[st]=Q.reverse())}}function O(st){const Q=10000000000000001e-36;let Z=st[0];for(let ft=1;ft<=st.length;ft++){const at=ft%st.length,pt=st[at],Xt=pt.x-Z.x,Wt=pt.y-Z.y,P=Xt*Xt+Wt*Wt,T=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(Z.x),Math.abs(Z.y)),H=Q*T*T;if(P<=H){st.splice(at,1),ft--;continue}Z=pt}}O(b),C.forEach(O);const V=C.length,z=b;for(let st=0;st<V;st++){const tt=C[st];b=b.concat(tt)}function F(st,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(tt,Q)}const q=b.length;function G(st,tt,Q){let Z,ft,at;const pt=st.x-tt.x,Xt=st.y-tt.y,Wt=Q.x-st.x,P=Q.y-st.y,T=pt*pt+Xt*Xt,H=pt*P-Xt*Wt;if(Math.abs(H)>Number.EPSILON){const $=Math.sqrt(T),it=Math.sqrt(Wt*Wt+P*P),Y=tt.x-Xt/$,Lt=tt.y+pt/$,dt=Q.x-P/it,At=Q.y+Wt/it,Rt=((dt-Y)*P-(At-Lt)*Wt)/(pt*P-Xt*Wt);Z=Y+pt*Rt-st.x,ft=Lt+Xt*Rt-st.y;const ot=Z*Z+ft*ft;if(ot<=2)return new nt(Z,ft);at=Math.sqrt(ot/2)}else{let $=!1;pt>Number.EPSILON?Wt>Number.EPSILON&&($=!0):pt<-Number.EPSILON?Wt<-Number.EPSILON&&($=!0):Math.sign(Xt)===Math.sign(P)&&($=!0),$?(Z=-Xt,ft=pt,at=Math.sqrt(T)):(Z=pt,ft=Xt,at=Math.sqrt(T/2))}return new nt(Z/at,ft/at)}const rt=[];for(let st=0,tt=z.length,Q=tt-1,Z=st+1;st<tt;st++,Q++,Z++)Q===tt&&(Q=0),Z===tt&&(Z=0),rt[st]=G(z[st],z[Q],z[Z]);const ht=[];let vt,Gt=rt.concat();for(let st=0,tt=V;st<tt;st++){const Q=C[st];vt=[];for(let Z=0,ft=Q.length,at=ft-1,pt=Z+1;Z<ft;Z++,at++,pt++)at===ft&&(at=0),pt===ft&&(pt=0),vt[Z]=G(Q[Z],Q[at],Q[pt]);ht.push(vt),Gt=Gt.concat(vt)}let te;if(g===0)te=As.triangulateShape(z,C);else{const st=[],tt=[];for(let Q=0;Q<g;Q++){const Z=Q/g,ft=d*Math.cos(Z*Math.PI/2),at=p*Math.sin(Z*Math.PI/2)+v;for(let pt=0,Xt=z.length;pt<Xt;pt++){const Wt=F(z[pt],rt[pt],at);Pt(Wt.x,Wt.y,-ft),Z===0&&st.push(Wt)}for(let pt=0,Xt=V;pt<Xt;pt++){const Wt=C[pt];vt=ht[pt];const P=[];for(let T=0,H=Wt.length;T<H;T++){const $=F(Wt[T],vt[T],at);Pt($.x,$.y,-ft),Z===0&&P.push($)}Z===0&&tt.push(P)}}te=As.triangulateShape(st,tt)}const le=te.length,Qt=p+v;for(let st=0;st<q;st++){const tt=f?F(b[st],Gt[st],Qt):b[st];x?(E.copy(S.normals[0]).multiplyScalar(tt.x),y.copy(S.binormals[0]).multiplyScalar(tt.y),R.copy(_[0]).add(E).add(y),Pt(R.x,R.y,R.z)):Pt(tt.x,tt.y,0)}for(let st=1;st<=h;st++)for(let tt=0;tt<q;tt++){const Q=f?F(b[tt],Gt[tt],Qt):b[tt];x?(E.copy(S.normals[st]).multiplyScalar(Q.x),y.copy(S.binormals[st]).multiplyScalar(Q.y),R.copy(_[st]).add(E).add(y),Pt(R.x,R.y,R.z)):Pt(Q.x,Q.y,u/h*st)}for(let st=g-1;st>=0;st--){const tt=st/g,Q=d*Math.cos(tt*Math.PI/2),Z=p*Math.sin(tt*Math.PI/2)+v;for(let ft=0,at=z.length;ft<at;ft++){const pt=F(z[ft],rt[ft],Z);Pt(pt.x,pt.y,u+Q)}for(let ft=0,at=C.length;ft<at;ft++){const pt=C[ft];vt=ht[ft];for(let Xt=0,Wt=pt.length;Xt<Wt;Xt++){const P=F(pt[Xt],vt[Xt],Z);x?Pt(P.x,P.y+_[h-1].y,_[h-1].x+Q):Pt(P.x,P.y,u+Q)}}}K(),J();function K(){const st=i.length/3;if(f){let tt=0,Q=q*tt;for(let Z=0;Z<le;Z++){const ft=te[Z];bt(ft[2]+Q,ft[1]+Q,ft[0]+Q)}tt=h+g*2,Q=q*tt;for(let Z=0;Z<le;Z++){const ft=te[Z];bt(ft[0]+Q,ft[1]+Q,ft[2]+Q)}}else{for(let tt=0;tt<le;tt++){const Q=te[tt];bt(Q[2],Q[1],Q[0])}for(let tt=0;tt<le;tt++){const Q=te[tt];bt(Q[0]+q*h,Q[1]+q*h,Q[2]+q*h)}}n.addGroup(st,i.length/3-st,0)}function J(){const st=i.length/3;let tt=0;St(z,tt),tt+=z.length;for(let Q=0,Z=C.length;Q<Z;Q++){const ft=C[Q];St(ft,tt),tt+=ft.length}n.addGroup(st,i.length/3-st,1)}function St(st,tt){let Q=st.length;for(;--Q>=0;){const Z=Q;let ft=Q-1;ft<0&&(ft=st.length-1);for(let at=0,pt=h+g*2;at<pt;at++){const Xt=q*at,Wt=q*(at+1),P=tt+Z+Xt,T=tt+ft+Xt,H=tt+ft+Wt,$=tt+Z+Wt;Jt(P,T,H,$)}}}function Pt(st,tt,Q){l.push(st),l.push(tt),l.push(Q)}function bt(st,tt,Q){ue(st),ue(tt),ue(Q);const Z=i.length/3,ft=M.generateTopUV(n,i,Z-3,Z-2,Z-1);D(ft[0]),D(ft[1]),D(ft[2])}function Jt(st,tt,Q,Z){ue(st),ue(tt),ue(Z),ue(tt),ue(Q),ue(Z);const ft=i.length/3,at=M.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);D(at[0]),D(at[1]),D(at[3]),D(at[1]),D(at[2]),D(at[3])}function ue(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function D(st){s.push(st.x),s.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rg(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Pc[i.type]().fromJSON(i)),new lo(n,t.options)}}const sg={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new nt(s,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(f,1-p),new nt(v,1-m)]:[new nt(o,1-l),new nt(h,1-u),new nt(d,1-p),new nt(g,1-m)]}};function rg(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ti extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const M=m*f-a;for(let _=0;_<c;_++){const x=_*u-s;p.push(x,-M,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const _=M+c*m,x=M+c*(m+1),S=M+1+c*(m+1),y=M+1+c*m;d.push(_,x,y),d.push(x,S,y)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mo extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const M=[],_=m/n;let x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const y=S/e;u.x=-t*Math.cos(i+y*s)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+y*s)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(y+x,1-_),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const _=h[m][M+1],x=h[m][M],S=h[m+1][M],y=h[m+1][M+1];(m!==0||a>0)&&d.push(_,x,y),(m!==n-1||l<Math.PI)&&d.push(x,S,y)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hh extends _e{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*s,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,M=(i+1)*d+p;a.push(v,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ag extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qn extends Qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class og extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lg extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ia(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function cg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function hg(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Tu(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function Xf(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class ta{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ug extends ta{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:s=t,o=2*e-n;break;case zh:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:a=t,l=2*n-e;break;case zh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,M=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let S=0;S!==o;++S)s[S]=m*a[h+S]+M*a[c+S]+_*a[l+S]+x*a[u+S];return s}}class dg extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}}class fg extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ln{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ug(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Hr:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Co}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&cg(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Co,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Hr;class Zs extends Ln{constructor(t,e,n){super(t,e,n)}}Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Br;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class qf extends Ln{constructor(t,e,n,i){super(t,e,n,i)}}qf.prototype.ValueTypeName="color";class Gs extends Ln{constructor(t,e,n,i){super(t,e,n,i)}}Gs.prototype.ValueTypeName="number";class pg extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)Vn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Ws extends Ln{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new pg(this.times,this.values,this.getValueSize(),t)}}Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Js extends Ln{constructor(t,e,n){super(t,e,n)}}Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Br;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class Xs extends Ln{constructor(t,e,n,i){super(t,e,n,i)}}Xs.prototype.ValueTypeName="vector";class mg{constructor(t="",e=-1,n=[],i=pm){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(vg(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(Ln.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=hg(l);l=Tu(l,1,h),c=Tu(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Gs(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const g=[],m=[];Xf(d,g,m,p),g.length!==0&&v.push(new u(f,g,m))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const g=[],m=[];for(let M=0;M!==f[p].morphTargets.length;++M){const _=f[p];g.push(_.time),m.push(_.morphTarget===v?1:0)}i.push(new Gs(".morphTargetInfluence["+v+"]",g,m))}l=d.length*a}else{const d=".bones["+e[u].name+"]";n(Xs,d+".position",f,"pos",i),n(Ws,d+".quaternion",f,"rot",i),n(Xs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function gg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return Xs;case"color":return qf;case"quaternion":return Ws;case"bool":case"boolean":return Zs;case"string":return Js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function vg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=gg(r.type);if(r.times===void 0){const e=[],n=[];Xf(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const ii={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class xg{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const _g=new xg;class Qs{constructor(t){this.manager=t!==void 0?t:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qn={};class yg extends Error{constructor(t,e){super(t),this.response=e}}class $f extends Qs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=ii.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Qn[t]!==void 0){Qn[t].push({onLoad:e,onProgress:n,onError:i});return}Qn[t]=[],Qn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Qn[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const g=new ReadableStream({start(m){M();function M(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{v+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let y=0,E=h.length;y<E;y++){const R=h[y];R.onProgress&&R.onProgress(S)}m.enqueue(x),M()}},_=>{m.error(_)})}}});return new Response(g)}else throw new yg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ii.add(`file:${t}`,c);const h=Qn[t];delete Qn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Qn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Qn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const _s=new WeakMap;class Mg extends Qs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ii.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=_s.get(a);u===void 0&&(u=[],_s.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Vr("img");function l(){h(),e&&e(this);const u=_s.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}_s.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),ii.remove(`image:${t}`);const f=_s.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}_s.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ii.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Sg extends Qs{constructor(t){super(t)}load(t,e,n,i){const s=new Fe,a=new Mg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class uh extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const rl=new Bt,Eu=new I,Au=new I;class dh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oh,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wg extends dh{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Bs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class bg extends uh{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new wg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ru=new Bt,fr=new I,al=new I;class Tg extends dh{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(fr),al.copy(n.position),al.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(al),n.updateMatrixWorld(),i.makeTranslation(-fr.x,-fr.y,-fr.z),Ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,n.coordinateSystem,n.reversedDepth)}}class Dc extends uh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Tg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class So extends xo{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Eg extends dh{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yf extends uh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Eg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ir{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Cu extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const ol=new WeakMap;class Ag extends Qs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ii.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{if(ol.has(a)===!0)i&&i(ol.get(a)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),ol.set(l,c),ii.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});ii.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Rg extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Cg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const fh="\\[\\]\\.:\\/",Pg=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",Lg="[^"+fh.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",ph),Dg=/(WCOD+)?/.source.replace("WCOD",Lg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Fg=new RegExp("^"+Ig+Dg+Ng+Ug+"$"),zg=["material","materials","bones","map"];class Og{constructor(t,e,n){const i=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ge{constructor(t,e,n){this.path=e,this.parsedPath=n||ge.parseTrackName(e),this.node=ge.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ge.Composite(t,e,n):new ge(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){const e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);zg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ge.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ge.Composite=Og;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Pu(r,t,e,n){const i=kg(n);switch(e){case ff:return r*t;case th:return r*t/i.components*i.byteLength;case eh:return r*t/i.components*i.byteLength;case mf:return r*t*2/i.components*i.byteLength;case nh:return r*t*2/i.components*i.byteLength;case pf:return r*t*3/i.components*i.byteLength;case Ze:return r*t*4/i.components*i.byteLength;case ih:return r*t*4/i.components*i.byteLength;case qa:case $a:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ya:case ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(r,16)*Math.max(t,8)/4;case Ql:case ec:return Math.max(r,8)*Math.max(t,8)/2;case ic:case sc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case yc:case Mc:case Sc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case wc:case bc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Tc:case Ec:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(r){switch(r){case Pn:case cf:return{byteLength:1,components:1};case Fr:case hf:case sn:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case ji:case Zc:case An:return{byteLength:4,components:1};case uf:case df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jf(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Bg(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,ev=`#ifdef USE_BUMPMAP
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,uv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_v=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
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
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,kv=`struct PhysicalMaterial {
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
}`,Bv=`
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kv=`#if defined( USE_POINTS_UV )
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
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,o_=`#define NORMAL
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
}`,l_=`#define PHONG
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
}`,c_=`#define PHONG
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
}`,h_=`#define STANDARD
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
}`,u_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,f_=`#define TOON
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,v_=`uniform vec3 color;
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
}`,x_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Hg,alphahash_pars_fragment:Vg,alphamap_fragment:Gg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:$g,aomap_pars_fragment:Yg,batching_pars_vertex:jg,batching_vertex:Kg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:Qg,iridescence_fragment:tv,bumpmap_pars_fragment:ev,clipping_planes_fragment:nv,clipping_planes_pars_fragment:iv,clipping_planes_pars_vertex:sv,clipping_planes_vertex:rv,color_fragment:av,color_pars_fragment:ov,color_pars_vertex:lv,color_vertex:cv,common:hv,cube_uv_reflection_fragment:uv,defaultnormal_vertex:dv,displacementmap_pars_vertex:fv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:vv,colorspace_pars_fragment:xv,envmap_fragment:_v,envmap_common_pars_fragment:yv,envmap_pars_fragment:Mv,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Dv,envmap_vertex:wv,fog_vertex:bv,fog_pars_vertex:Tv,fog_fragment:Ev,fog_pars_fragment:Av,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Cv,lights_lambert_fragment:Pv,lights_lambert_pars_fragment:Lv,lights_pars_begin:Iv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Uv,lights_phong_fragment:Fv,lights_phong_pars_fragment:zv,lights_physical_fragment:Ov,lights_physical_pars_fragment:kv,lights_fragment_begin:Bv,lights_fragment_maps:Hv,lights_fragment_end:Vv,logdepthbuf_fragment:Gv,logdepthbuf_pars_fragment:Wv,logdepthbuf_pars_vertex:Xv,logdepthbuf_vertex:qv,map_fragment:$v,map_pars_fragment:Yv,map_particle_fragment:jv,map_particle_pars_fragment:Kv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:Jv,morphinstance_vertex:Qv,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ax,normal_pars_vertex:ox,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:vx,dithering_fragment:xx,dithering_pars_fragment:_x,roughnessmap_fragment:yx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:bx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ex,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:Lx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Dx,transmission_fragment:Nx,transmission_pars_fragment:Ux,uv_pars_fragment:Fx,uv_pars_vertex:zx,uv_vertex:Ox,worldpos_vertex:kx,background_vert:Bx,background_frag:Hx,backgroundCube_vert:Vx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:$x,distanceRGBA_vert:Yx,distanceRGBA_frag:jx,equirect_vert:Kx,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:Qx,meshbasic_vert:t_,meshbasic_frag:e_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:a_,meshnormal_frag:o_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:d_,meshtoon_frag:f_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:v_,sprite_vert:x_,sprite_frag:__},gt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:Ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ke([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ke([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ke([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ke([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ke([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ke([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ke([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ke([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ke([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ke([gt.lights,gt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Un.physical={uniforms:Ke([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Da={r:0,b:0,g:0},Ii=new Hn,y_=new Bt;function M_(r,t,e,n,i,s,a){const o=new Mt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const S=p(_);S===null?m(o,l):S&&S.isColor&&(m(S,1),x=!0);const y=r.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,x){const S=p(x);S&&(S.isCubeTexture||S.mapping===go)?(h===void 0&&(h=new ie(new Ki(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Hs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ii.copy(x.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Ii)),h.material.toneMapped=ae.getTransfer(S.colorSpace)!==pe,(u!==S||f!==S.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ie(new Ti(2,2),new we({name:"BackgroundMaterial",uniforms:Hs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ae.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(Da,Ef(r)),n.buffers.color.setClear(Da.r,Da.g,Da.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:v,addToRenderList:g,dispose:M}}function S_(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(b,C,N,O,V){let z=!1;const F=u(O,N,C);s!==F&&(s=F,c(s.object)),z=d(b,O,N,V),z&&p(b,O,N,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(b,C,N,O),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,C,N){const O=N.wireframe===!0;let V=n[b.id];V===void 0&&(V={},n[b.id]=V);let z=V[C.id];z===void 0&&(z={},V[C.id]=z);let F=z[O];return F===void 0&&(F=f(l()),z[O]=F),F}function f(b){const C=[],N=[],O=[];for(let V=0;V<e;V++)C[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,C,N,O){const V=s.attributes,z=C.attributes;let F=0;const q=N.getAttributes();for(const G in q)if(q[G].location>=0){const ht=V[G];let vt=z[G];if(vt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;F++}return s.attributesNum!==F||s.index!==O}function p(b,C,N,O){const V={},z=C.attributes;let F=0;const q=N.getAttributes();for(const G in q)if(q[G].location>=0){let ht=z[G];ht===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));const vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),V[G]=vt,F++}s.attributes=V,s.attributesNum=F,s.index=O}function v(){const b=s.newAttributes;for(let C=0,N=b.length;C<N;C++)b[C]=0}function g(b){m(b,0)}function m(b,C){const N=s.newAttributes,O=s.enabledAttributes,V=s.attributeDivisors;N[b]=1,O[b]===0&&(r.enableVertexAttribArray(b),O[b]=1),V[b]!==C&&(r.vertexAttribDivisor(b,C),V[b]=C)}function M(){const b=s.newAttributes,C=s.enabledAttributes;for(let N=0,O=C.length;N<O;N++)C[N]!==b[N]&&(r.disableVertexAttribArray(N),C[N]=0)}function _(b,C,N,O,V,z,F){F===!0?r.vertexAttribIPointer(b,C,N,V,z):r.vertexAttribPointer(b,C,N,O,V,z)}function x(b,C,N,O){v();const V=O.attributes,z=N.getAttributes(),F=C.defaultAttributeValues;for(const q in z){const G=z[q];if(G.location>=0){let rt=V[q];if(rt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){const ht=rt.normalized,vt=rt.itemSize,Gt=t.get(rt);if(Gt===void 0)continue;const te=Gt.buffer,le=Gt.type,Qt=Gt.bytesPerElement,K=le===r.INT||le===r.UNSIGNED_INT||rt.gpuType===Zc;if(rt.isInterleavedBufferAttribute){const J=rt.data,St=J.stride,Pt=rt.offset;if(J.isInstancedInterleavedBuffer){for(let bt=0;bt<G.locationSize;bt++)m(G.location+bt,J.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let bt=0;bt<G.locationSize;bt++)g(G.location+bt);r.bindBuffer(r.ARRAY_BUFFER,te);for(let bt=0;bt<G.locationSize;bt++)_(G.location+bt,vt/G.locationSize,le,ht,St*Qt,(Pt+vt/G.locationSize*bt)*Qt,K)}else{if(rt.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)m(G.location+J,rt.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let J=0;J<G.locationSize;J++)g(G.location+J);r.bindBuffer(r.ARRAY_BUFFER,te);for(let J=0;J<G.locationSize;J++)_(G.location+J,vt/G.locationSize,le,ht,vt*Qt,vt/G.locationSize*J*Qt,K)}}else if(F!==void 0){const ht=F[q];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(G.location,ht);break;case 3:r.vertexAttrib3fv(G.location,ht);break;case 4:r.vertexAttrib4fv(G.location,ht);break;default:r.vertexAttrib1fv(G.location,ht)}}}}M()}function S(){R();for(const b in n){const C=n[b];for(const N in C){const O=C[N];for(const V in O)h(O[V].object),delete O[V];delete C[N]}delete n[b]}}function y(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const N in C){const O=C[N];for(const V in O)h(O[V].object),delete O[V];delete C[N]}delete n[b.id]}function E(b){for(const C in n){const N=n[C];if(N[b.id]===void 0)continue;const O=N[b.id];for(const V in O)h(O[V].object),delete O[V];delete N[b.id]}}function R(){w(),a=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function w_(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function b_(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Ze&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Pn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==An&&!R)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,y=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:S,maxSamples:y}}function T_(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new gi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{const M=s?0:n,_=M*4;let x=m.clippingState||null;l.value=x,x=h(p,f,_,d);for(let S=0;S!==_;++S)x[S]=e[S];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function E_(r){let t=new WeakMap;function e(a,o){return o===Zl?a.mapping=Os:o===Jl&&(a.mapping=ks),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Zl||o===Jl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new m0(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Rs=4,Lu=[.125,.215,.35,.446,.526,.582],Vi=20,ll=new So,Iu=new Mt;let cl=null,hl=0,ul=0,dl=!1;const Bi=(1+Math.sqrt(5))/2,ys=1/Bi,Du=[new I(-Bi,ys,0),new I(Bi,ys,0),new I(-ys,0,Bi),new I(ys,0,Bi),new I(0,Bi,-ys),new I(0,Bi,ys),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],A_=new I;class Nc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=A_}=s;cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cl,hl,ul),this._renderer.xr.enabled=dl,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:sn,format:Ze,colorSpace:en,depthBuffer:!1},i=Nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R_(s)),this._blurMaterial=C_(s,t,e)}return i}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,ll)}_sceneToCubeUV(t,e,n,i,s){const l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Iu),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new ni({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new ie(new Ki,v);let m=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,m=!0):(v.color.copy(Iu),m=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));const S=this._cubeSize;Na(i,x*S,_>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Os||t.mapping===ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Na(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ll)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Du[(i-s-1)%Du.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):Vi;g>Vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);const m=[];let M=0;for(let E=0;E<Vi;++E){const R=E/v,w=Math.exp(-R*R/2);m.push(w),E===0?M+=w:E<g&&(M+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;const x=this._sizeLods[i],S=3*x*(i>_-Rs?i-_+Rs:0),y=4*(this._cubeSize-x);Na(e,S,y,3*x,2*x),l.setRenderTarget(e),l.render(u,ll)}}function R_(r){const t=[],e=[],n=[];let i=r;const s=r-Rs+1+Lu.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Rs?l=Lu[a-r+Rs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*d),_=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let y=0;y<d;y++){const E=y%3*2/3-1,R=y>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];M.set(w,v*p*y),_.set(f,g*p*y);const b=[y,y,y,y,y,y];x.set(b,m*p*y)}const S=new _e;S.setAttribute("position",new fe(M,v)),S.setAttribute("uv",new fe(_,g)),S.setAttribute("faceIndex",new fe(x,m)),t.push(S),i>Rs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nu(r,t,e){const n=new $e(r,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function C_(r,t,e){const n=new Float32Array(Vi),i=new I(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Uu(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Fu(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function P_(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Zl||l===Jl,h=l===Os||l===ks;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Nc(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Nc(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function L_(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function I_(r,t,e,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let _=0,x=M.length;_<x;_+=3){const S=M[_+0],y=M[_+1],E=M[_+2];f.push(S,y,y,E,E,S)}}else if(p!==void 0){const M=p.array;v=p.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const S=_+0,y=_+1,E=_+2;f.push(S,y,y,E,E,S)}}else return;const g=new(_f(f)?Tf:bf)(f,1);g.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function D_(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*v[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function N_(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function U_(r,t,e){const n=new WeakMap,i=new ne;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const y=new Float32Array(x*S*4*u),E=new yf(y,x,S,u);E.type=An,E.needsUpdate=!0;const R=_*4;for(let b=0;b<u;b++){const C=g[b],N=m[b],O=M[b],V=x*S*4*b;for(let z=0;z<C.count;z++){const F=z*R;d===!0&&(i.fromBufferAttribute(C,z),y[V+F+0]=i.x,y[V+F+1]=i.y,y[V+F+2]=i.z,y[V+F+3]=0),p===!0&&(i.fromBufferAttribute(N,z),y[V+F+4]=i.x,y[V+F+5]=i.y,y[V+F+6]=i.z,y[V+F+7]=0),v===!0&&(i.fromBufferAttribute(O,z),y[V+F+8]=i.x,y[V+F+9]=i.y,y[V+F+10]=i.z,y[V+F+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new nt(x,S)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function F_(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Kf=new Fe,zu=new Nf(1,1),Zf=new yf,Jf=new Mf,Qf=new Af,Ou=[],ku=[],Bu=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function tr(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ou[i];if(s===void 0&&(s=new Float32Array(i),Ou[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ze(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Oe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function wo(r,t){let e=ku[t];e===void 0&&(e=new Int32Array(t),ku[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function z_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function O_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2fv(this.addr,t),Oe(e,t)}}function k_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;r.uniform3fv(this.addr,t),Oe(e,t)}}function B_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4fv(this.addr,t),Oe(e,t)}}function H_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Vu.set(n),r.uniformMatrix2fv(this.addr,!1,Vu),Oe(e,n)}}function V_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Hu.set(n),r.uniformMatrix3fv(this.addr,!1,Hu),Oe(e,n)}}function G_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Bu.set(n),r.uniformMatrix4fv(this.addr,!1,Bu),Oe(e,n)}}function W_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function X_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2iv(this.addr,t),Oe(e,t)}}function q_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3iv(this.addr,t),Oe(e,t)}}function $_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4iv(this.addr,t),Oe(e,t)}}function Y_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function j_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2uiv(this.addr,t),Oe(e,t)}}function K_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3uiv(this.addr,t),Oe(e,t)}}function Z_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4uiv(this.addr,t),Oe(e,t)}}function J_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(zu.compareFunction=xf,s=zu):s=Kf,e.setTexture2D(t||s,i)}function Q_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jf,i)}function ty(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Qf,i)}function ey(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zf,i)}function ny(r){switch(r){case 5126:return z_;case 35664:return O_;case 35665:return k_;case 35666:return B_;case 35674:return H_;case 35675:return V_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return $_;case 5125:return Y_;case 36294:return j_;case 36295:return K_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(r,t){r.uniform1fv(this.addr,t)}function sy(r,t){const e=tr(t,this.size,2);r.uniform2fv(this.addr,e)}function ry(r,t){const e=tr(t,this.size,3);r.uniform3fv(this.addr,e)}function ay(r,t){const e=tr(t,this.size,4);r.uniform4fv(this.addr,e)}function oy(r,t){const e=tr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ly(r,t){const e=tr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function cy(r,t){const e=tr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function hy(r,t){r.uniform1iv(this.addr,t)}function uy(r,t){r.uniform2iv(this.addr,t)}function dy(r,t){r.uniform3iv(this.addr,t)}function fy(r,t){r.uniform4iv(this.addr,t)}function py(r,t){r.uniform1uiv(this.addr,t)}function my(r,t){r.uniform2uiv(this.addr,t)}function gy(r,t){r.uniform3uiv(this.addr,t)}function vy(r,t){r.uniform4uiv(this.addr,t)}function xy(r,t,e){const n=this.cache,i=t.length,s=wo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Kf,s[a])}function _y(r,t,e){const n=this.cache,i=t.length,s=wo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Jf,s[a])}function yy(r,t,e){const n=this.cache,i=t.length,s=wo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Qf,s[a])}function My(r,t,e){const n=this.cache,i=t.length,s=wo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Zf,s[a])}function Sy(r){switch(r){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return My}}class wy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}}class by{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sy(e.type)}}class Ty{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function Gu(r,t){r.seq.push(t),r.map[t.id]=t}function Ey(r,t,e){const n=r.name,i=n.length;for(fl.lastIndex=0;;){const s=fl.exec(n),a=fl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gu(e,c===void 0?new wy(o,r,t):new by(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Ty(o),Gu(e,u)),e=u}}}class Ka{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Ey(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Wu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Ay=37297;let Ry=0;function Cy(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Xu=new Yt;function Py(r){ae._getMatrix(Xu,ae.workingColorSpace,r);const t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(r)){case io:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function qu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Cy(r.getShaderSource(t),o)}else return s}function Ly(r,t){const e=Py(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Iy(r,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="Cineon";break;case Kc:e="ACESFilmic";break;case rf:e="AgX";break;case af:e="Neutral";break;case sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ua=new I;function Dy(){ae.getLuminanceCoefficients(Ua);const r=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Uy(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fy(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Sr(r){return r!==""}function $u(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(r){return r.replace(zy,ky)}const Oy=new Map;function ky(r,t){let e=jt[t];if(e===void 0){const n=Oy.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}const By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(r){return r.replace(By,Hy)}function Hy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ku(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Vy(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Kd?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Zd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Gy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Os:case ks:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wy(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function Xy(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Qd:t="ENVMAP_BLENDING_MULTIPLY";break;case um:t="ENVMAP_BLENDING_MIX";break;case dm:t="ENVMAP_BLENDING_ADD";break}return t}function qy(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $y(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Vy(e),c=Gy(e),h=Wy(e),u=Xy(e),f=qy(e),d=Ny(e),p=Uy(s),v=i.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),m.length>0&&(m+=`
`)):(g=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),m=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Iy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),Dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),a=Uc(a),a=$u(a,e),a=Yu(a,e),o=Uc(o),o=$u(o,e),o=Yu(o,e),a=ju(a),o=ju(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=M+g+a,x=M+m+o,S=Wu(i,i.VERTEX_SHADER,_),y=Wu(i,i.FRAGMENT_SHADER,x);i.attachShader(v,S),i.attachShader(v,y),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(C){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(v)||"",O=i.getShaderInfoLog(S)||"",V=i.getShaderInfoLog(y)||"",z=N.trim(),F=O.trim(),q=V.trim();let G=!0,rt=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,S,y);else{const ht=qu(i,S,"vertex"),vt=qu(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+ht+`
`+vt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||q==="")&&(rt=!1);rt&&(C.diagnostics={runnable:G,programLog:z,vertexShader:{log:F,prefix:g},fragmentShader:{log:q,prefix:m}})}i.deleteShader(S),i.deleteShader(y),R=new Ka(i,v),w=Fy(i,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,Ay)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=y,this}let Yy=0;class jy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ky(t),e.set(t,n)),n}}class Ky{constructor(t){this.id=Yy++,this.code=t,this.usedTimes=0}}function Zy(r,t,e,n,i,s,a){const o=new Sf,l=new jy,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,C,N,O){const V=N.fog,z=O.geometry,F=w.isMeshStandardMaterial?N.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),G=q&&q.mapping===go?q.image.height:null,rt=p[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ht=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=ht!==void 0?ht.length:0;let Gt=0;z.morphAttributes.position!==void 0&&(Gt=1),z.morphAttributes.normal!==void 0&&(Gt=2),z.morphAttributes.color!==void 0&&(Gt=3);let te,le,Qt,K;if(rt){const de=Un[rt];te=de.vertexShader,le=de.fragmentShader}else te=w.vertexShader,le=w.fragmentShader,l.update(w),Qt=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);const J=r.getRenderTarget(),St=r.state.buffers.depth.getReversed(),Pt=O.isInstancedMesh===!0,bt=O.isBatchedMesh===!0,Jt=!!w.map,ue=!!w.matcap,D=!!q,st=!!w.aoMap,tt=!!w.lightMap,Q=!!w.bumpMap,Z=!!w.normalMap,ft=!!w.displacementMap,at=!!w.emissiveMap,pt=!!w.metalnessMap,Xt=!!w.roughnessMap,Wt=w.anisotropy>0,P=w.clearcoat>0,T=w.dispersion>0,H=w.iridescence>0,$=w.sheen>0,it=w.transmission>0,Y=Wt&&!!w.anisotropyMap,Lt=P&&!!w.clearcoatMap,dt=P&&!!w.clearcoatNormalMap,At=P&&!!w.clearcoatRoughnessMap,Rt=H&&!!w.iridescenceMap,ot=H&&!!w.iridescenceThicknessMap,yt=$&&!!w.sheenColorMap,zt=$&&!!w.sheenRoughnessMap,Dt=!!w.specularMap,xt=!!w.specularColorMap,$t=!!w.specularIntensityMap,U=it&&!!w.transmissionMap,ut=it&&!!w.thicknessMap,mt=!!w.gradientMap,Tt=!!w.alphaMap,lt=w.alphaTest>0,et=!!w.alphaHash,Ct=!!w.extensions;let qt=Mi;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(qt=r.toneMapping);const Me={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:le,defines:w.defines,customVertexShaderID:Qt,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:bt,batchingColor:bt&&O._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&O.instanceColor!==null,instancingMorph:Pt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:en,alphaToCoverage:!!w.alphaToCoverage,map:Jt,matcap:ue,envMap:D,envMapMode:D&&q.mapping,envMapCubeUVHeight:G,aoMap:st,lightMap:tt,bumpMap:Q,normalMap:Z,displacementMap:f&&ft,emissiveMap:at,normalMapObjectSpace:Z&&w.normalMapType===xm,normalMapTangentSpace:Z&&w.normalMapType===vf,metalnessMap:pt,roughnessMap:Xt,anisotropy:Wt,anisotropyMap:Y,clearcoat:P,clearcoatMap:Lt,clearcoatNormalMap:dt,clearcoatRoughnessMap:At,dispersion:T,iridescence:H,iridescenceMap:Rt,iridescenceThicknessMap:ot,sheen:$,sheenColorMap:yt,sheenRoughnessMap:zt,specularMap:Dt,specularColorMap:xt,specularIntensityMap:$t,transmission:it,transmissionMap:U,thicknessMap:ut,gradientMap:mt,opaque:w.transparent===!1&&w.blending===Ls&&w.alphaToCoverage===!1,alphaMap:Tt,alphaTest:lt,alphaHash:et,combine:w.combine,mapUv:Jt&&v(w.map.channel),aoMapUv:st&&v(w.aoMap.channel),lightMapUv:tt&&v(w.lightMap.channel),bumpMapUv:Q&&v(w.bumpMap.channel),normalMapUv:Z&&v(w.normalMap.channel),displacementMapUv:ft&&v(w.displacementMap.channel),emissiveMapUv:at&&v(w.emissiveMap.channel),metalnessMapUv:pt&&v(w.metalnessMap.channel),roughnessMapUv:Xt&&v(w.roughnessMap.channel),anisotropyMapUv:Y&&v(w.anisotropyMap.channel),clearcoatMapUv:Lt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(w.sheenRoughnessMap.channel),specularMapUv:Dt&&v(w.specularMap.channel),specularColorMapUv:xt&&v(w.specularColorMap.channel),specularIntensityMapUv:$t&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:ut&&v(w.thicknessMap.channel),alphaMapUv:Tt&&v(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Z||Wt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Jt||Tt),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:qt,decodeVideoTexture:Jt&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===He,flipSided:w.side===qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ct&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&w.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(M(b,w),_(b,w),b.push(r.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const b=p[w.type];let C;if(b){const N=Un[b];C=Wr.clone(N.uniforms)}else C=w.uniforms;return C}function S(w,b){let C;for(let N=0,O=h.length;N<O;N++){const V=h[N];if(V.cacheKey===b){C=V,++C.usedTimes;break}}return C===void 0&&(C=new $y(r,b,w,s),h.push(C)),C}function y(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:R}}function Jy(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Qy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Zu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ju(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,p,v,g){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},r[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function o(u,f,d,p,v,g){const m=a(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,p,v,g){const m=a(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Qy),n.length>1&&n.sort(f||Zu),i.length>1&&i.sort(f||Zu)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function tM(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Ju,r.set(n,[a])):i>=s.length?(a=new Ju,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function eM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Mt};break;case"SpotLight":e={position:new I,direction:new I,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function nM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let iM=0;function sM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function rM(r){const t=new eM,e=nM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new Bt,a=new Bt;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,M=0,_=0,x=0,S=0,y=0,E=0;c.sort(sM);for(let w=0,b=c.length;w<b;w++){const C=c[w],N=C.color,O=C.intensity,V=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*O,u+=N.g*O,f+=N.b*O;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],O);E++}else if(C.isDirectionalLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,G=e.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,M++}n.directional[d]=F,d++}else if(C.isSpotLight){const F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(N).multiplyScalar(O),F.distance=V,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[v]=F;const q=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,q.updateMatrices(C),C.castShadow&&y++),n.spotLightMatrix[v]=q.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=z,x++}v++}else if(C.isRectAreaLight){const F=t.get(C);F.color.copy(N).multiplyScalar(O),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=F,g++}else if(C.isPointLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const q=C.shadow,G=e.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=F,p++}else if(C.isHemisphereLight){const F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(O),F.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[m]=F,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==S||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+S-y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,R.directionalLength=d,R.pointLength=p,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=S,R.numLightProbes=E,n.version=iM++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const _=c[m];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Qu(r){const t=new rM(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function aM(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Qu(r),t.set(i,[o])):s>=a.length?(o=new Qu(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const oM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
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
}`;function cM(r,t,e){let n=new oh;const i=new nt,s=new nt,a=new ne,o=new og({depthPacking:vm}),l=new lg,c={},h=e.maxTextureSize,u={[kn]:qe,[qe]:kn,[He]:He},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:oM,fragmentShader:lM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new _e;p.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ie(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kd;let m=this.type;this.render=function(y,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const w=r.getRenderTarget(),b=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),N=r.state;N.setBlending(ri),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=m!==ti&&this.type===ti,V=m===ti&&this.type!==ti;for(let z=0,F=y.length;z<F;z++){const q=y[z],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const rt=G.getFrameExtents();if(i.multiply(rt),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/rt.x),i.x=s.x*rt.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/rt.y),i.y=s.y*rt.y,G.mapSize.y=s.y)),G.map===null||O===!0||V===!0){const vt=this.type!==ti?{minFilter:tn,magFilter:tn}:{};G.map!==null&&G.map.dispose(),G.map=new $e(i.x,i.y,vt),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ht=G.getViewportCount();for(let vt=0;vt<ht;vt++){const Gt=G.getViewport(vt);a.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),N.viewport(a),G.updateMatrices(q,vt),n=G.getFrustum(),x(E,R,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===ti&&M(G,R),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(w,b,C)};function M(y,E){const R=t.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new $e(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,r.setRenderTarget(y.mapPass),r.clear(),r.renderBufferDirect(E,null,R,f,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,r.setRenderTarget(y.map),r.clear(),r.renderBufferDirect(E,null,R,d,v,null)}function _(y,E,R,w){let b=null;const C=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const N=b.uuid,O=E.uuid;let V=c[N];V===void 0&&(V={},c[N]=V);let z=V[O];z===void 0&&(z=b.clone(),V[O]=z,E.addEventListener("dispose",S)),b=z}if(b.visible=E.visible,b.wireframe=E.wireframe,w===ti?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=r.properties.get(b);N.light=R}return b}function x(y,E,R,w,b){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===ti)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);const O=t.update(y),V=y.material;if(Array.isArray(V)){const z=O.groups;for(let F=0,q=z.length;F<q;F++){const G=z[F],rt=V[G.materialIndex];if(rt&&rt.visible){const ht=_(y,rt,w,b);y.onBeforeShadow(r,y,E,R,O,ht,G),r.renderBufferDirect(R,null,O,ht,y,G),y.onAfterShadow(r,y,E,R,O,ht,G)}}}else if(V.visible){const z=_(y,V,w,b);y.onBeforeShadow(r,y,E,R,O,z,null),r.renderBufferDirect(R,null,O,z,y,null),y.onAfterShadow(r,y,E,R,O,z,null)}}const N=y.children;for(let O=0,V=N.length;O<V;O++)x(N[O],E,R,w,b)}function S(y){y.target.removeEventListener("dispose",S);for(const R in c){const w=c[R],b=y.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const hM={[Wl]:Xl,[ql]:jl,[$l]:Kl,[zs]:Yl,[Xl]:Wl,[jl]:ql,[Kl]:$l,[Yl]:zs};function uM(r,t){function e(){let U=!1;const ut=new ne;let mt=null;const Tt=new ne(0,0,0,0);return{setMask:function(lt){mt!==lt&&!U&&(r.colorMask(lt,lt,lt,lt),mt=lt)},setLocked:function(lt){U=lt},setClear:function(lt,et,Ct,qt,Me){Me===!0&&(lt*=qt,et*=qt,Ct*=qt),ut.set(lt,et,Ct,qt),Tt.equals(ut)===!1&&(r.clearColor(lt,et,Ct,qt),Tt.copy(ut))},reset:function(){U=!1,mt=null,Tt.set(-1,0,0,0)}}}function n(){let U=!1,ut=!1,mt=null,Tt=null,lt=null;return{setReversed:function(et){if(ut!==et){const Ct=t.get("EXT_clip_control");et?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ut=et;const qt=lt;lt=null,this.setClear(qt)}},getReversed:function(){return ut},setTest:function(et){et?J(r.DEPTH_TEST):St(r.DEPTH_TEST)},setMask:function(et){mt!==et&&!U&&(r.depthMask(et),mt=et)},setFunc:function(et){if(ut&&(et=hM[et]),Tt!==et){switch(et){case Wl:r.depthFunc(r.NEVER);break;case Xl:r.depthFunc(r.ALWAYS);break;case ql:r.depthFunc(r.LESS);break;case zs:r.depthFunc(r.LEQUAL);break;case $l:r.depthFunc(r.EQUAL);break;case Yl:r.depthFunc(r.GEQUAL);break;case jl:r.depthFunc(r.GREATER);break;case Kl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Tt=et}},setLocked:function(et){U=et},setClear:function(et){lt!==et&&(ut&&(et=1-et),r.clearDepth(et),lt=et)},reset:function(){U=!1,mt=null,Tt=null,lt=null,ut=!1}}}function i(){let U=!1,ut=null,mt=null,Tt=null,lt=null,et=null,Ct=null,qt=null,Me=null;return{setTest:function(de){U||(de?J(r.STENCIL_TEST):St(r.STENCIL_TEST))},setMask:function(de){ut!==de&&!U&&(r.stencilMask(de),ut=de)},setFunc:function(de,$n,In){(mt!==de||Tt!==$n||lt!==In)&&(r.stencilFunc(de,$n,In),mt=de,Tt=$n,lt=In)},setOp:function(de,$n,In){(et!==de||Ct!==$n||qt!==In)&&(r.stencilOp(de,$n,In),et=de,Ct=$n,qt=In)},setLocked:function(de){U=de},setClear:function(de){Me!==de&&(r.clearStencil(de),Me=de)},reset:function(){U=!1,ut=null,mt=null,Tt=null,lt=null,et=null,Ct=null,qt=null,Me=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,M=null,_=null,x=null,S=null,y=null,E=new Mt(0,0,0),R=0,w=!1,b=null,C=null,N=null,O=null,V=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,q=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=q>=2);let rt=null,ht={};const vt=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),te=new ne().fromArray(vt),le=new ne().fromArray(Gt);function Qt(U,ut,mt,Tt){const lt=new Uint8Array(4),et=r.createTexture();r.bindTexture(U,et),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ct=0;Ct<mt;Ct++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ut,0,r.RGBA,1,1,Tt,0,r.RGBA,r.UNSIGNED_BYTE,lt):r.texImage2D(ut+Ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,lt);return et}const K={};K[r.TEXTURE_2D]=Qt(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=Qt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=Qt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=Qt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(r.DEPTH_TEST),a.setFunc(zs),Q(!1),Z(Lh),J(r.CULL_FACE),st(ri);function J(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function St(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Pt(U,ut){return u[U]!==ut?(r.bindFramebuffer(U,ut),u[U]=ut,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ut),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ut),!0):!1}function bt(U,ut){let mt=d,Tt=!1;if(U){mt=f.get(ut),mt===void 0&&(mt=[],f.set(ut,mt));const lt=U.textures;if(mt.length!==lt.length||mt[0]!==r.COLOR_ATTACHMENT0){for(let et=0,Ct=lt.length;et<Ct;et++)mt[et]=r.COLOR_ATTACHMENT0+et;mt.length=lt.length,Tt=!0}}else mt[0]!==r.BACK&&(mt[0]=r.BACK,Tt=!0);Tt&&r.drawBuffers(mt)}function Jt(U){return p!==U?(r.useProgram(U),p=U,!0):!1}const ue={[vi]:r.FUNC_ADD,[jp]:r.FUNC_SUBTRACT,[Kp]:r.FUNC_REVERSE_SUBTRACT};ue[Zp]=r.MIN,ue[Jp]=r.MAX;const D={[Qp]:r.ZERO,[Hl]:r.ONE,[tm]:r.SRC_COLOR,[Vl]:r.SRC_ALPHA,[am]:r.SRC_ALPHA_SATURATE,[sm]:r.DST_COLOR,[nm]:r.DST_ALPHA,[em]:r.ONE_MINUS_SRC_COLOR,[Gl]:r.ONE_MINUS_SRC_ALPHA,[rm]:r.ONE_MINUS_DST_COLOR,[im]:r.ONE_MINUS_DST_ALPHA,[om]:r.CONSTANT_COLOR,[lm]:r.ONE_MINUS_CONSTANT_COLOR,[cm]:r.CONSTANT_ALPHA,[hm]:r.ONE_MINUS_CONSTANT_ALPHA};function st(U,ut,mt,Tt,lt,et,Ct,qt,Me,de){if(U===ri){v===!0&&(St(r.BLEND),v=!1);return}if(v===!1&&(J(r.BLEND),v=!0),U!==Jd){if(U!==g||de!==w){if((m!==vi||x!==vi)&&(r.blendEquation(r.FUNC_ADD),m=vi,x=vi),de)switch(U){case Ls:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eo:r.blendFunc(r.ONE,r.ONE);break;case Ih:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ls:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,S=null,y=null,E.set(0,0,0),R=0,g=U,w=de}return}lt=lt||ut,et=et||mt,Ct=Ct||Tt,(ut!==m||lt!==x)&&(r.blendEquationSeparate(ue[ut],ue[lt]),m=ut,x=lt),(mt!==M||Tt!==_||et!==S||Ct!==y)&&(r.blendFuncSeparate(D[mt],D[Tt],D[et],D[Ct]),M=mt,_=Tt,S=et,y=Ct),(qt.equals(E)===!1||Me!==R)&&(r.blendColor(qt.r,qt.g,qt.b,Me),E.copy(qt),R=Me),g=U,w=!1}function tt(U,ut){U.side===He?St(r.CULL_FACE):J(r.CULL_FACE);let mt=U.side===qe;ut&&(mt=!mt),Q(mt),U.blending===Ls&&U.transparent===!1?st(ri):st(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const Tt=U.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):St(r.SAMPLE_ALPHA_TO_COVERAGE)}function Q(U){b!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),b=U)}function Z(U){U!==$p?(J(r.CULL_FACE),U!==C&&(U===Lh?r.cullFace(r.BACK):U===Yp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):St(r.CULL_FACE),C=U}function ft(U){U!==N&&(F&&r.lineWidth(U),N=U)}function at(U,ut,mt){U?(J(r.POLYGON_OFFSET_FILL),(O!==ut||V!==mt)&&(r.polygonOffset(ut,mt),O=ut,V=mt)):St(r.POLYGON_OFFSET_FILL)}function pt(U){U?J(r.SCISSOR_TEST):St(r.SCISSOR_TEST)}function Xt(U){U===void 0&&(U=r.TEXTURE0+z-1),rt!==U&&(r.activeTexture(U),rt=U)}function Wt(U,ut,mt){mt===void 0&&(rt===null?mt=r.TEXTURE0+z-1:mt=rt);let Tt=ht[mt];Tt===void 0&&(Tt={type:void 0,texture:void 0},ht[mt]=Tt),(Tt.type!==U||Tt.texture!==ut)&&(rt!==mt&&(r.activeTexture(mt),rt=mt),r.bindTexture(U,ut||K[U]),Tt.type=U,Tt.texture=ut)}function P(){const U=ht[rt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(U){te.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function zt(U){le.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function Dt(U,ut){let mt=c.get(ut);mt===void 0&&(mt=new WeakMap,c.set(ut,mt));let Tt=mt.get(U);Tt===void 0&&(Tt=r.getUniformBlockIndex(ut,U.name),mt.set(U,Tt))}function xt(U,ut){const Tt=c.get(ut).get(U);l.get(ut)!==Tt&&(r.uniformBlockBinding(ut,Tt,U.__bindingPointIndex),l.set(ut,Tt))}function $t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},rt=null,ht={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,M=null,_=null,x=null,S=null,y=null,E=new Mt(0,0,0),R=0,w=!1,b=null,C=null,N=null,O=null,V=null,te.set(0,0,r.canvas.width,r.canvas.height),le.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:St,bindFramebuffer:Pt,drawBuffers:bt,useProgram:Jt,setBlending:st,setMaterial:tt,setFlipSided:Q,setCullFace:Z,setLineWidth:ft,setPolygonOffset:at,setScissorTest:pt,activeTexture:Xt,bindTexture:Wt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Rt,texImage3D:ot,updateUBOMapping:Dt,uniformBlockBinding:xt,texStorage2D:dt,texStorage3D:At,texSubImage2D:$,texSubImage3D:it,compressedTexSubImage2D:Y,compressedTexSubImage3D:Lt,scissor:yt,viewport:zt,reset:$t}}function dM(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return d?new OffscreenCanvas(P,T):Vr("canvas")}function v(P,T,H){let $=1;const it=Wt(P);if((it.width>H||it.height>H)&&($=H/Math.max(it.width,it.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor($*it.width),Lt=Math.floor($*it.height);u===void 0&&(u=p(Y,Lt));const dt=T?p(Y,Lt):u;return dt.width=Y,dt.height=Lt,dt.getContext("2d").drawImage(P,0,0,Y,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Y+"x"+Lt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){r.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(P,T,H,$,it=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=T;if(T===r.RED&&(H===r.FLOAT&&(Y=r.R32F),H===r.HALF_FLOAT&&(Y=r.R16F),H===r.UNSIGNED_BYTE&&(Y=r.R8)),T===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.R8UI),H===r.UNSIGNED_SHORT&&(Y=r.R16UI),H===r.UNSIGNED_INT&&(Y=r.R32UI),H===r.BYTE&&(Y=r.R8I),H===r.SHORT&&(Y=r.R16I),H===r.INT&&(Y=r.R32I)),T===r.RG&&(H===r.FLOAT&&(Y=r.RG32F),H===r.HALF_FLOAT&&(Y=r.RG16F),H===r.UNSIGNED_BYTE&&(Y=r.RG8)),T===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RG8UI),H===r.UNSIGNED_SHORT&&(Y=r.RG16UI),H===r.UNSIGNED_INT&&(Y=r.RG32UI),H===r.BYTE&&(Y=r.RG8I),H===r.SHORT&&(Y=r.RG16I),H===r.INT&&(Y=r.RG32I)),T===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),H===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),H===r.UNSIGNED_INT&&(Y=r.RGB32UI),H===r.BYTE&&(Y=r.RGB8I),H===r.SHORT&&(Y=r.RGB16I),H===r.INT&&(Y=r.RGB32I)),T===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),H===r.UNSIGNED_INT&&(Y=r.RGBA32UI),H===r.BYTE&&(Y=r.RGBA8I),H===r.SHORT&&(Y=r.RGBA16I),H===r.INT&&(Y=r.RGBA32I)),T===r.RGB&&(H===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),T===r.RGBA){const Lt=it?io:ae.getTransfer($);H===r.FLOAT&&(Y=r.RGBA32F),H===r.HALF_FLOAT&&(Y=r.RGBA16F),H===r.UNSIGNED_BYTE&&(Y=Lt===pe?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(P,T){let H;return P?T===null||T===ji||T===zr?H=r.DEPTH24_STENCIL8:T===An?H=r.DEPTH32F_STENCIL8:T===Fr&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===zr?H=r.DEPTH_COMPONENT24:T===An?H=r.DEPTH_COMPONENT32F:T===Fr&&(H=r.DEPTH_COMPONENT16),H}function S(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==Ie?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function y(P){const T=P.target;T.removeEventListener("dispose",y),R(T),T.isVideoTexture&&h.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),b(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const H=P.source,$=f.get(H);if($){const it=$[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(P),Object.keys($).length===0&&f.delete(H)}n.remove(P)}function w(P){const T=n.get(P);r.deleteTexture(T.__webglTexture);const H=P.source,$=f.get(H);delete $[T.__cacheKey],a.memory.textures--}function b(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let it=0;it<T.__webglFramebuffer[$].length;it++)r.deleteFramebuffer(T.__webglFramebuffer[$][it]);else r.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)r.deleteFramebuffer(T.__webglFramebuffer[$]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=P.textures;for(let $=0,it=H.length;$<it;$++){const Y=n.get(H[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(H[$])}n.remove(P)}let C=0;function N(){C=0}function O(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function V(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function z(P,T){const H=n.get(P);if(P.isVideoTexture&&pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+T)}function F(P,T){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){K(H,P,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+T)}function q(P,T){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){K(H,P,T);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+T)}function G(P,T){const H=n.get(P);if(P.version>0&&H.__version!==P.version){J(H,P,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+T)}const rt={[oi]:r.REPEAT,[_i]:r.CLAMP_TO_EDGE,[no]:r.MIRRORED_REPEAT},ht={[tn]:r.NEAREST,[lf]:r.NEAREST_MIPMAP_NEAREST,[yr]:r.NEAREST_MIPMAP_LINEAR,[Ie]:r.LINEAR,[Xa]:r.LINEAR_MIPMAP_NEAREST,[xn]:r.LINEAR_MIPMAP_LINEAR},vt={[_m]:r.NEVER,[Tm]:r.ALWAYS,[ym]:r.LESS,[xf]:r.LEQUAL,[Mm]:r.EQUAL,[bm]:r.GEQUAL,[Sm]:r.GREATER,[wm]:r.NOTEQUAL};function Gt(P,T){if(T.type===An&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ie||T.magFilter===Xa||T.magFilter===yr||T.magFilter===xn||T.minFilter===Ie||T.minFilter===Xa||T.minFilter===yr||T.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,rt[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,rt[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,rt[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ht[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==yr&&T.minFilter!==xn||T.type===An&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",y));const $=T.source;let it=f.get($);it===void 0&&(it={},f.set($,it));const Y=V(T);if(Y!==P.__cacheKey){it[Y]===void 0&&(it[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[Y].usedTimes++;const Lt=it[P.__cacheKey];Lt!==void 0&&(it[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(T)),P.__cacheKey=Y,P.__webglTexture=it[Y].texture}return H}function le(P,T,H){return Math.floor(Math.floor(P/H)/T)}function Qt(P,T,H,$){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,H,$,T.data);else{Y.sort((ot,yt)=>ot.start-yt.start);let Lt=0;for(let ot=1;ot<Y.length;ot++){const yt=Y[Lt],zt=Y[ot],Dt=yt.start+yt.count,xt=le(zt.start,T.width,4),$t=le(yt.start,T.width,4);zt.start<=Dt+1&&xt===$t&&le(zt.start+zt.count-1,T.width,4)===xt?yt.count=Math.max(yt.count,zt.start+zt.count-yt.start):(++Lt,Y[Lt]=zt)}Y.length=Lt+1;const dt=r.getParameter(r.UNPACK_ROW_LENGTH),At=r.getParameter(r.UNPACK_SKIP_PIXELS),Rt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let ot=0,yt=Y.length;ot<yt;ot++){const zt=Y[ot],Dt=Math.floor(zt.start/4),xt=Math.ceil(zt.count/4),$t=Dt%T.width,U=Math.floor(Dt/T.width),ut=xt,mt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,$t),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),e.texSubImage2D(r.TEXTURE_2D,0,$t,U,ut,mt,H,$,T.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,dt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,At),r.pixelStorei(r.UNPACK_SKIP_ROWS,Rt)}}function K(P,T,H){let $=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=r.TEXTURE_3D);const it=te(P,T),Y=T.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+H);const Lt=n.get(Y);if(Y.version!==Lt.__version||it===!0){e.activeTexture(r.TEXTURE0+H);const dt=ae.getPrimaries(ae.workingColorSpace),At=T.colorSpace===xi?null:ae.getPrimaries(T.colorSpace),Rt=T.colorSpace===xi||dt===At?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ot=v(T.image,!1,i.maxTextureSize);ot=Xt(T,ot);const yt=s.convert(T.format,T.colorSpace),zt=s.convert(T.type);let Dt=_(T.internalFormat,yt,zt,T.colorSpace,T.isVideoTexture);Gt($,T);let xt;const $t=T.mipmaps,U=T.isVideoTexture!==!0,ut=Lt.__version===void 0||it===!0,mt=Y.dataReady,Tt=S(T,ot);if(T.isDepthTexture)Dt=x(T.format===kr,T.type),ut&&(U?e.texStorage2D(r.TEXTURE_2D,1,Dt,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,Dt,ot.width,ot.height,0,yt,zt,null));else if(T.isDataTexture)if($t.length>0){U&&ut&&e.texStorage2D(r.TEXTURE_2D,Tt,Dt,$t[0].width,$t[0].height);for(let lt=0,et=$t.length;lt<et;lt++)xt=$t[lt],U?mt&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,xt.width,xt.height,yt,zt,xt.data):e.texImage2D(r.TEXTURE_2D,lt,Dt,xt.width,xt.height,0,yt,zt,xt.data);T.generateMipmaps=!1}else U?(ut&&e.texStorage2D(r.TEXTURE_2D,Tt,Dt,ot.width,ot.height),mt&&Qt(T,ot,yt,zt)):e.texImage2D(r.TEXTURE_2D,0,Dt,ot.width,ot.height,0,yt,zt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){U&&ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,Dt,$t[0].width,$t[0].height,ot.depth);for(let lt=0,et=$t.length;lt<et;lt++)if(xt=$t[lt],T.format!==Ze)if(yt!==null)if(U){if(mt)if(T.layerUpdates.size>0){const Ct=Pu(xt.width,xt.height,T.format,T.type);for(const qt of T.layerUpdates){const Me=xt.data.subarray(qt*Ct/xt.data.BYTES_PER_ELEMENT,(qt+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,qt,xt.width,xt.height,1,yt,Me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,ot.depth,yt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,lt,Dt,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?mt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,ot.depth,yt,zt,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,lt,Dt,xt.width,xt.height,ot.depth,0,yt,zt,xt.data)}else{U&&ut&&e.texStorage2D(r.TEXTURE_2D,Tt,Dt,$t[0].width,$t[0].height);for(let lt=0,et=$t.length;lt<et;lt++)xt=$t[lt],T.format!==Ze?yt!==null?U?mt&&e.compressedTexSubImage2D(r.TEXTURE_2D,lt,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,lt,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?mt&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,xt.width,xt.height,yt,zt,xt.data):e.texImage2D(r.TEXTURE_2D,lt,Dt,xt.width,xt.height,0,yt,zt,xt.data)}else if(T.isDataArrayTexture)if(U){if(ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,Dt,ot.width,ot.height,ot.depth),mt)if(T.layerUpdates.size>0){const lt=Pu(ot.width,ot.height,T.format,T.type);for(const et of T.layerUpdates){const Ct=ot.data.subarray(et*lt/ot.data.BYTES_PER_ELEMENT,(et+1)*lt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,yt,zt,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,zt,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,ot.width,ot.height,ot.depth,0,yt,zt,ot.data);else if(T.isData3DTexture)U?(ut&&e.texStorage3D(r.TEXTURE_3D,Tt,Dt,ot.width,ot.height,ot.depth),mt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,zt,ot.data)):e.texImage3D(r.TEXTURE_3D,0,Dt,ot.width,ot.height,ot.depth,0,yt,zt,ot.data);else if(T.isFramebufferTexture){if(ut)if(U)e.texStorage2D(r.TEXTURE_2D,Tt,Dt,ot.width,ot.height);else{let lt=ot.width,et=ot.height;for(let Ct=0;Ct<Tt;Ct++)e.texImage2D(r.TEXTURE_2D,Ct,Dt,lt,et,0,yt,zt,null),lt>>=1,et>>=1}}else if($t.length>0){if(U&&ut){const lt=Wt($t[0]);e.texStorage2D(r.TEXTURE_2D,Tt,Dt,lt.width,lt.height)}for(let lt=0,et=$t.length;lt<et;lt++)xt=$t[lt],U?mt&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,yt,zt,xt):e.texImage2D(r.TEXTURE_2D,lt,Dt,yt,zt,xt);T.generateMipmaps=!1}else if(U){if(ut){const lt=Wt(ot);e.texStorage2D(r.TEXTURE_2D,Tt,Dt,lt.width,lt.height)}mt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,zt,ot)}else e.texImage2D(r.TEXTURE_2D,0,Dt,yt,zt,ot);g(T)&&m($),Lt.__version=Y.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,H){if(T.image.length!==6)return;const $=te(P,T),it=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+H);const Y=n.get(it);if(it.version!==Y.__version||$===!0){e.activeTexture(r.TEXTURE0+H);const Lt=ae.getPrimaries(ae.workingColorSpace),dt=T.colorSpace===xi?null:ae.getPrimaries(T.colorSpace),At=T.colorSpace===xi||Lt===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Rt=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!Rt&&!ot?yt[et]=v(T.image[et],!0,i.maxCubemapSize):yt[et]=ot?T.image[et].image:T.image[et],yt[et]=Xt(T,yt[et]);const zt=yt[0],Dt=s.convert(T.format,T.colorSpace),xt=s.convert(T.type),$t=_(T.internalFormat,Dt,xt,T.colorSpace),U=T.isVideoTexture!==!0,ut=Y.__version===void 0||$===!0,mt=it.dataReady;let Tt=S(T,zt);Gt(r.TEXTURE_CUBE_MAP,T);let lt;if(Rt){U&&ut&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,$t,zt.width,zt.height);for(let et=0;et<6;et++){lt=yt[et].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){const qt=lt[Ct];T.format!==Ze?Dt!==null?U?mt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,qt.width,qt.height,Dt,qt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,$t,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,qt.width,qt.height,Dt,xt,qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,$t,qt.width,qt.height,0,Dt,xt,qt.data)}}}else{if(lt=T.mipmaps,U&&ut){lt.length>0&&Tt++;const et=Wt(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,$t,et.width,et.height)}for(let et=0;et<6;et++)if(ot){U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,Dt,xt,yt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,yt[et].width,yt[et].height,0,Dt,xt,yt[et].data);for(let Ct=0;Ct<lt.length;Ct++){const Me=lt[Ct].image[et].image;U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,Me.width,Me.height,Dt,xt,Me.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,$t,Me.width,Me.height,0,Dt,xt,Me.data)}}else{U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Dt,xt,yt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,Dt,xt,yt[et]);for(let Ct=0;Ct<lt.length;Ct++){const qt=lt[Ct];U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,Dt,xt,qt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,$t,Dt,xt,qt.image[et])}}}g(T)&&m(r.TEXTURE_CUBE_MAP),Y.__version=it.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function St(P,T,H,$,it,Y){const Lt=s.convert(H.format,H.colorSpace),dt=s.convert(H.type),At=_(H.internalFormat,Lt,dt,H.colorSpace),Rt=n.get(T),ot=n.get(H);if(ot.__renderTarget=T,!Rt.__hasExternalTextures){const yt=Math.max(1,T.width>>Y),zt=Math.max(1,T.height>>Y);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,Y,At,yt,zt,T.depth,0,Lt,dt,null):e.texImage2D(it,Y,At,yt,zt,0,Lt,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),at(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,it,ot.__webglTexture,0,ft(T)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,it,ot.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pt(P,T,H){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){const $=T.depthTexture,it=$&&$.isDepthTexture?$.type:null,Y=x(T.stencilBuffer,it),Lt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=ft(T);at(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,dt,Y,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,Y,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Y,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Lt,r.RENDERBUFFER,P)}else{const $=T.textures;for(let it=0;it<$.length;it++){const Y=$[it],Lt=s.convert(Y.format,Y.colorSpace),dt=s.convert(Y.type),At=_(Y.internalFormat,Lt,dt,Y.colorSpace),Rt=ft(T);H&&at(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Rt,At,T.width,T.height):at(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Rt,At,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,At,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(T.depthTexture);$.__renderTarget=T,(!$.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);const it=$.__webglTexture,Y=ft(T);if(T.depthTexture.format===Or)at(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0);else if(T.depthTexture.format===kr)at(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Jt(P){const T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){const it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",it)};$.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=$}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?bt(T.__webglFramebuffer[0],P):bt(T.__webglFramebuffer,P)}else if(H){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=r.createRenderbuffer(),Pt(T.__webglDepthbuffer[$],P,!1);else{const it=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,Y)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Pt(T.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,Y)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ue(P,T,H){const $=n.get(P);T!==void 0&&St($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Jt(P)}function D(P){const T=P.texture,H=n.get(P),$=n.get(T);P.addEventListener("dispose",E);const it=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=T.version,a.memory.textures++),Y){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let At=0;At<T.mipmaps.length;At++)H.__webglFramebuffer[dt][At]=r.createFramebuffer()}else H.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)H.__webglFramebuffer[dt]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Lt)for(let dt=0,At=it.length;dt<At;dt++){const Rt=n.get(it[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&at(P)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){const At=it[dt];H.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);const Rt=s.convert(At.format,At.colorSpace),ot=s.convert(At.type),yt=_(At.internalFormat,Rt,ot,At.colorSpace,P.isXRRenderTarget===!0),zt=ft(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,zt,yt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)St(H.__webglFramebuffer[dt][At],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,At);else St(H.__webglFramebuffer[dt],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(T)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let dt=0,At=it.length;dt<At;dt++){const Rt=it[dt],ot=n.get(Rt);let yt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,ot.__webglTexture),Gt(yt,Rt),St(H.__webglFramebuffer,P,Rt,r.COLOR_ATTACHMENT0+dt,yt,0),g(Rt)&&m(yt)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,$.__webglTexture),Gt(dt,T),T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)St(H.__webglFramebuffer[At],P,T,r.COLOR_ATTACHMENT0,dt,At);else St(H.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,dt,0);g(T)&&m(dt),e.unbindTexture()}P.depthBuffer&&Jt(P)}function st(P){const T=P.textures;for(let H=0,$=T.length;H<$;H++){const it=T[H];if(g(it)){const Y=M(P),Lt=n.get(it).__webglTexture;e.bindTexture(Y,Lt),m(Y),e.unbindTexture()}}}const tt=[],Q=[];function Z(P){if(P.samples>0){if(at(P)===!1){const T=P.textures,H=P.width,$=P.height;let it=r.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Lt=n.get(P),dt=T.length>1;if(dt)for(let Rt=0;Rt<T.length;Rt++)e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Rt=0;Rt<T.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);const ot=n.get(T[Rt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ot,0)}r.blitFramebuffer(0,0,H,$,0,0,H,$,it,r.NEAREST),l===!0&&(tt.length=0,Q.length=0,tt.push(r.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(Y),Q.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<T.length;Rt++){e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);const ot=n.get(T[Rt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.TEXTURE_2D,ot,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ft(P){return Math.min(i.maxSamples,P.samples)}function at(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Xt(P,T){const H=P.colorSpace,$=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==en&&H!==xi&&(ae.getTransfer(H)===pe?($!==Ze||it!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=at}function fM(r,t){function e(n,i=xi){let s;const a=ae.getTransfer(i);if(n===Pn)return r.UNSIGNED_BYTE;if(n===Jc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===cf)return r.BYTE;if(n===hf)return r.SHORT;if(n===Fr)return r.UNSIGNED_SHORT;if(n===Zc)return r.INT;if(n===ji)return r.UNSIGNED_INT;if(n===An)return r.FLOAT;if(n===sn)return r.HALF_FLOAT;if(n===ff)return r.ALPHA;if(n===pf)return r.RGB;if(n===Ze)return r.RGBA;if(n===Or)return r.DEPTH_COMPONENT;if(n===kr)return r.DEPTH_STENCIL;if(n===th)return r.RED;if(n===eh)return r.RED_INTEGER;if(n===mf)return r.RG;if(n===nh)return r.RG_INTEGER;if(n===ih)return r.RGBA_INTEGER;if(n===qa||n===$a||n===Ya||n===ja)if(a===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===tc||n===ec||n===nc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ic||n===sc)return a===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===_c)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ac)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return a===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===Mc||n===Sc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===yc)return a===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===bc||n===Tc||n===Ec)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const pM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mM=`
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

}`;class gM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Uf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:pM,fragmentShader:mM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vM extends js{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new gM,m={},M=e.getContextAttributes();let _=null,x=null;const S=[],y=[],E=new nt;let R=null;const w=new We;w.viewport=new ne;const b=new We;b.viewport=new ne;const C=[w,b],N=new Rg;let O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=S[K];return J===void 0&&(J=new Ko,S[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=S[K];return J===void 0&&(J=new Ko,S[K]=J),J.getGripSpace()},this.getHand=function(K){let J=S[K];return J===void 0&&(J=new Ko,S[K]=J),J.getHandSpace()};function z(K){const J=y.indexOf(K.inputSource);if(J===-1)return;const St=S[J];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",q);for(let K=0;K<S.length;K++){const J=y[K];J!==null&&(y[K]=null,S[K].disconnect(J))}O=null,V=null,g.reset();for(const K in m)delete m[K];t.setRenderTarget(_),d=null,f=null,u=null,i=null,x=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",F),i.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,bt=null;M.depth&&(bt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?kr:Or,Pt=M.stencil?zr:ji);const Jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Jt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new $e(f.textureWidth,f.textureHeight,{format:Ze,type:Pn,depthTexture:new Nf(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new $e(d.framebufferWidth,d.framebufferHeight,{format:Ze,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(K){for(let J=0;J<K.removed.length;J++){const St=K.removed[J],Pt=y.indexOf(St);Pt>=0&&(y[Pt]=null,S[Pt].disconnect(St))}for(let J=0;J<K.added.length;J++){const St=K.added[J];let Pt=y.indexOf(St);if(Pt===-1){for(let Jt=0;Jt<S.length;Jt++)if(Jt>=y.length){y.push(St),Pt=Jt;break}else if(y[Jt]===null){y[Jt]=St,Pt=Jt;break}if(Pt===-1)break}const bt=S[Pt];bt&&bt.connect(St)}}const G=new I,rt=new I;function ht(K,J,St){G.setFromMatrixPosition(J.matrixWorld),rt.setFromMatrixPosition(St.matrixWorld);const Pt=G.distanceTo(rt),bt=J.projectionMatrix.elements,Jt=St.projectionMatrix.elements,ue=bt[14]/(bt[10]-1),D=bt[14]/(bt[10]+1),st=(bt[9]+1)/bt[5],tt=(bt[9]-1)/bt[5],Q=(bt[8]-1)/bt[0],Z=(Jt[8]+1)/Jt[0],ft=ue*Q,at=ue*Z,pt=Pt/(-Q+Z),Xt=pt*-Q;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xt),K.translateZ(pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),bt[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Wt=ue+pt,P=D+pt,T=ft-Xt,H=at+(Pt-Xt),$=st*D/P*Wt,it=tt*D/P*Wt;K.projectionMatrix.makePerspective(T,H,$,it,Wt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function vt(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let J=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(St=g.depthFar)),N.near=b.near=w.near=J,N.far=b.far=w.far=St,(O!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=K.layers.mask|6,w.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;const Pt=K.parent,bt=N.cameras;vt(N,Pt);for(let Jt=0;Jt<bt.length;Jt++)vt(bt[Jt],Pt);bt.length===2?ht(N,w,b):N.projectionMatrix.copy(w.projectionMatrix),Gt(K,N,Pt)};function Gt(K,J,St){St===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Bs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let te=null;function le(K,J){if(h=J.getViewerPose(c||a),p=J,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Pt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Pt=!0);for(let D=0;D<St.length;D++){const st=St[D];let tt=null;if(d!==null)tt=d.getViewport(st);else{const Z=u.getViewSubImage(f,st);tt=Z.viewport,D===0&&(t.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(x))}let Q=C[D];Q===void 0&&(Q=new We,Q.layers.enable(D),Q.viewport=new ne,C[D]=Q),Q.matrix.fromArray(st.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(st.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),D===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pt===!0&&N.cameras.push(Q)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(St[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<St.length;D++){const st=St[D].camera;if(st){let tt=m[st];tt||(tt=new Uf,m[st]=tt);const Q=u.getCameraImage(st);tt.sourceTexture=Q}}}}for(let St=0;St<S.length;St++){const Pt=y[St],bt=S[St];Pt!==null&&bt!==void 0&&bt.update(Pt,J,c||a)}te&&te(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}const Qt=new jf;Qt.setAnimationLoop(le),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}}const Di=new Hn,xM=new Bt;function _M(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ef(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),_=M.envMap,x=M.envMapRotation;_&&(g.envMap.value=_,Di.copy(x),Di.x*=-1,Di.y*=-1,Di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(Di)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yM(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=i[M.id];x===void 0&&(p(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",g));const S=_.program;n.updateUBOMapping(M,S);const y=t.render.frame;s[M.id]!==y&&(f(M),s[M.id]=y)}function h(M){const _=u();M.__bindingPointIndex=_;const x=r.createBuffer(),S=M.__size,y=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,S,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=i[M.id],x=M.uniforms,S=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let y=0,E=x.length;y<E;y++){const R=Array.isArray(x[y])?x[y]:[x[y]];for(let w=0,b=R.length;w<b;w++){const C=R[w];if(d(C,y,w,S)===!0){const N=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let z=0;z<O.length;z++){const F=O[z],q=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,N+V,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(M,_,x,S){const y=M.value,E=_+"_"+x;if(S[E]===void 0)return typeof y=="number"||typeof y=="boolean"?S[E]=y:S[E]=y.clone(),!0;{const R=S[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return S[E]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function p(M){const _=M.uniforms;let x=0;const S=16;for(let E=0,R=_.length;E<R;E++){const w=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,C=w.length;b<C;b++){const N=w[b],O=Array.isArray(N.value)?N.value:[N.value];for(let V=0,z=O.length;V<z;V++){const F=O[V],q=v(F),G=x%S,rt=G%q.boundary,ht=G+rt;x+=rt,ht!==0&&S-ht<q.storage&&(x+=S-ht),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=q.storage}}}const y=x%S;return y>0&&(x+=S-y),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function m(){for(const M in i)r.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:l,update:c,dispose:m}}class MM{constructor(t={}){const{canvas:e=Gm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1;this._outputColorSpace=Re;let y=0,E=0,R=null,w=-1,b=null;const C=new ne,N=new ne;let O=null;const V=new Mt(0);let z=0,F=e.width,q=e.height,G=1,rt=null,ht=null;const vt=new ne(0,0,F,q),Gt=new ne(0,0,F,q);let te=!1;const le=new oh;let Qt=!1,K=!1;const J=new Bt,St=new I,Pt=new ne,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function ue(){return R===null?G:1}let D=n;function st(A,k){return e.getContext(A,k)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jc}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),D===null){const k="webgl2";if(D=st(k,A),D===null)throw st(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let tt,Q,Z,ft,at,pt,Xt,Wt,P,T,H,$,it,Y,Lt,dt,At,Rt,ot,yt,zt,Dt,xt,$t;function U(){tt=new L_(D),tt.init(),Dt=new fM(D,tt),Q=new b_(D,tt,t,Dt),Z=new uM(D,tt),Q.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),ft=new N_(D),at=new Jy,pt=new dM(D,tt,Z,at,Q,Dt,ft),Xt=new E_(x),Wt=new P_(x),P=new Bg(D),xt=new S_(D,P),T=new I_(D,P,ft,xt),H=new F_(D,T,P,ft),ot=new U_(D,Q,pt),dt=new T_(at),$=new Zy(x,Xt,Wt,tt,Q,xt,dt),it=new _M(x,at),Y=new tM,Lt=new aM(tt),Rt=new M_(x,Xt,Wt,Z,H,d,l),At=new cM(x,H,Q),$t=new yM(D,ft,Q,Z),yt=new w_(D,tt,ft),zt=new D_(D,tt,ft),ft.programs=$.programs,x.capabilities=Q,x.extensions=tt,x.properties=at,x.renderLists=Y,x.shadowMap=At,x.state=Z,x.info=ft}U();const ut=new vM(x,D);this.xr=ut,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(F,q,!1))},this.getSize=function(A){return A.set(F,q)},this.setSize=function(A,k,W=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,q=k,e.width=Math.floor(A*G),e.height=Math.floor(k*G),W===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(F*G,q*G).floor()},this.setDrawingBufferSize=function(A,k,W){F=A,q=k,G=W,e.width=Math.floor(A*W),e.height=Math.floor(k*W),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(vt)},this.setViewport=function(A,k,W,X){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,k,W,X),Z.viewport(C.copy(vt).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Gt)},this.setScissor=function(A,k,W,X){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,k,W,X),Z.scissor(N.copy(Gt).multiplyScalar(G).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){Z.setScissorTest(te=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){ht=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,W=!0){let X=0;if(A){let B=!1;if(R!==null){const ct=R.texture.format;B=ct===ih||ct===nh||ct===eh}if(B){const ct=R.texture.type,_t=ct===Pn||ct===ji||ct===Fr||ct===zr||ct===Jc||ct===Qc,Et=Rt.getClearColor(),wt=Rt.getClearAlpha(),Ft=Et.r,Ot=Et.g,Nt=Et.b;_t?(p[0]=Ft,p[1]=Ot,p[2]=Nt,p[3]=wt,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=Ft,v[1]=Ot,v[2]=Nt,v[3]=wt,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}k&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Rt.dispose(),Y.dispose(),Lt.dispose(),at.dispose(),Xt.dispose(),Wt.dispose(),H.dispose(),xt.dispose(),$t.dispose(),$.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",In),ut.removeEventListener("sessionend",Th),Ei.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=ft.autoReset,k=At.enabled,W=At.autoUpdate,X=At.needsUpdate,B=At.type;U(),ft.autoReset=A,At.enabled=k,At.autoUpdate=W,At.needsUpdate=X,At.type=B}function lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const k=A.target;k.removeEventListener("dispose",et),Ct(k)}function Ct(A){qt(A),at.remove(A)}function qt(A){const k=at.get(A).programs;k!==void 0&&(k.forEach(function(W){$.releaseProgram(W)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,W,X,B,ct){k===null&&(k=bt);const _t=B.isMesh&&B.matrixWorld.determinant()<0,Et=Hp(A,k,W,X,B);Z.setMaterial(X,_t);let wt=W.index,Ft=1;if(X.wireframe===!0){if(wt=T.getWireframeAttribute(W),wt===void 0)return;Ft=2}const Ot=W.drawRange,Nt=W.attributes.position;let se=Ot.start*Ft,xe=(Ot.start+Ot.count)*Ft;ct!==null&&(se=Math.max(se,ct.start*Ft),xe=Math.min(xe,(ct.start+ct.count)*Ft)),wt!==null?(se=Math.max(se,0),xe=Math.min(xe,wt.count)):Nt!=null&&(se=Math.max(se,0),xe=Math.min(xe,Nt.count));const Pe=xe-se;if(Pe<0||Pe===1/0)return;xt.setup(B,X,Et,W,wt);let Se,ye=yt;if(wt!==null&&(Se=P.get(wt),ye=zt,ye.setIndex(Se)),B.isMesh)X.wireframe===!0?(Z.setLineWidth(X.wireframeLinewidth*ue()),ye.setMode(D.LINES)):ye.setMode(D.TRIANGLES);else if(B.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),Z.setLineWidth(Ut*ue()),B.isLineSegments?ye.setMode(D.LINES):B.isLineLoop?ye.setMode(D.LINE_LOOP):ye.setMode(D.LINE_STRIP)}else B.isPoints?ye.setMode(D.POINTS):B.isSprite&&ye.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ye.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ut=B._multiDrawStarts,Ee=B._multiDrawCounts,ce=B._multiDrawCount,rn=wt?P.get(wt).bytesPerElement:1,ts=at.get(X).currentProgram.getUniforms();for(let an=0;an<ce;an++)ts.setValue(D,"_gl_DrawID",an),ye.render(Ut[an]/rn,Ee[an])}else if(B.isInstancedMesh)ye.renderInstances(se,Pe,B.count);else if(W.isInstancedBufferGeometry){const Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Ut);ye.renderInstances(se,Pe,Ee)}else ye.render(se,Pe)};function Me(A,k,W){A.transparent===!0&&A.side===He&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,na(A,k,W),A.side=kn,A.needsUpdate=!0,na(A,k,W),A.side=He):na(A,k,W)}this.compile=function(A,k,W=null){W===null&&(W=A),m=Lt.get(W),m.init(k),_.push(m),W.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),A!==W&&A.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const X=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ct=B.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const Et=ct[_t];Me(Et,W,B),X.add(Et)}else Me(ct,W,B),X.add(ct)}),m=_.pop(),X},this.compileAsync=function(A,k,W=null){const X=this.compile(A,k,W);return new Promise(B=>{function ct(){if(X.forEach(function(_t){at.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){B(A);return}setTimeout(ct,10)}tt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let de=null;function $n(A){de&&de(A)}function In(){Ei.stop()}function Th(){Ei.start()}const Ei=new jf;Ei.setAnimationLoop($n),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(A){de=A,ut.setAnimationLoop(A),A===null?Ei.stop():Ei.start()},ut.addEventListener("sessionstart",In),ut.addEventListener("sessionend",Th),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,k,R),m=Lt.get(A,_.length),m.init(k),_.push(m),J.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),le.setFromProjectionMatrix(J,zn,k.reversedDepth),K=this.localClippingEnabled,Qt=dt.init(this.clippingPlanes,K),g=Y.get(A,M.length),g.init(),M.push(g),ut.enabled===!0&&ut.isPresenting===!0){const ct=x.xr.getDepthSensingMesh();ct!==null&&Ao(ct,k,-1/0,x.sortObjects)}Ao(A,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(rt,ht),Jt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Jt&&Rt.addToRenderList(g,A),this.info.render.frame++,Qt===!0&&dt.beginShadows();const W=m.state.shadowsArray;At.render(W,A,k),Qt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,B=g.transmissive;if(m.setupLights(),k.isArrayCamera){const ct=k.cameras;if(B.length>0)for(let _t=0,Et=ct.length;_t<Et;_t++){const wt=ct[_t];Ah(X,B,A,wt)}Jt&&Rt.render(A);for(let _t=0,Et=ct.length;_t<Et;_t++){const wt=ct[_t];Eh(g,A,wt,wt.viewport)}}else B.length>0&&Ah(X,B,A,k),Jt&&Rt.render(A),Eh(g,A,k);R!==null&&E===0&&(pt.updateMultisampleRenderTarget(R),pt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(x,A,k),xt.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],Qt===!0&&dt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ao(A,k,W,X){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||le.intersectsSprite(A)){X&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);const _t=H.update(A),Et=A.material;Et.visible&&g.push(A,_t,Et,W,Pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||le.intersectsObject(A))){const _t=H.update(A),Et=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Pt.copy(_t.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(Et)){const wt=_t.groups;for(let Ft=0,Ot=wt.length;Ft<Ot;Ft++){const Nt=wt[Ft],se=Et[Nt.materialIndex];se&&se.visible&&g.push(A,_t,se,W,Pt.z,Nt)}}else Et.visible&&g.push(A,_t,Et,W,Pt.z,null)}}const ct=A.children;for(let _t=0,Et=ct.length;_t<Et;_t++)Ao(ct[_t],k,W,X)}function Eh(A,k,W,X){const B=A.opaque,ct=A.transmissive,_t=A.transparent;m.setupLightsView(W),Qt===!0&&dt.setGlobalState(x.clippingPlanes,W),X&&Z.viewport(C.copy(X)),B.length>0&&ea(B,k,W),ct.length>0&&ea(ct,k,W),_t.length>0&&ea(_t,k,W),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Ah(A,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new $e(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?sn:Pn,minFilter:xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ct=m.state.transmissionRenderTarget[X.id],_t=X.viewport||C;ct.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);const Et=x.getRenderTarget(),wt=x.getActiveCubeFace(),Ft=x.getActiveMipmapLevel();x.setRenderTarget(ct),x.getClearColor(V),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&Rt.render(W);const Ot=x.toneMapping;x.toneMapping=Mi;const Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Qt===!0&&dt.setGlobalState(x.clippingPlanes,X),ea(A,W,X),pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let xe=0,Pe=k.length;xe<Pe;xe++){const Se=k[xe],ye=Se.object,Ut=Se.geometry,Ee=Se.material,ce=Se.group;if(Ee.side===He&&ye.layers.test(X.layers)){const rn=Ee.side;Ee.side=qe,Ee.needsUpdate=!0,Rh(ye,W,X,Ut,Ee,ce),Ee.side=rn,Ee.needsUpdate=!0,se=!0}}se===!0&&(pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct))}x.setRenderTarget(Et,wt,Ft),x.setClearColor(V,z),Nt!==void 0&&(X.viewport=Nt),x.toneMapping=Ot}function ea(A,k,W){const X=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ct=A.length;B<ct;B++){const _t=A[B],Et=_t.object,wt=_t.geometry,Ft=_t.group;let Ot=_t.material;Ot.allowOverride===!0&&X!==null&&(Ot=X),Et.layers.test(W.layers)&&Rh(Et,k,W,wt,Ot,Ft)}}function Rh(A,k,W,X,B,ct){A.onBeforeRender(x,k,W,X,B,ct),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(x,k,W,X,A,ct),B.transparent===!0&&B.side===He&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,x.renderBufferDirect(W,k,X,B,A,ct),B.side=kn,B.needsUpdate=!0,x.renderBufferDirect(W,k,X,B,A,ct),B.side=He):x.renderBufferDirect(W,k,X,B,A,ct),A.onAfterRender(x,k,W,X,B,ct)}function na(A,k,W){k.isScene!==!0&&(k=bt);const X=at.get(A),B=m.state.lights,ct=m.state.shadowsArray,_t=B.state.version,Et=$.getParameters(A,B.state,ct,k,W),wt=$.getProgramCacheKey(Et);let Ft=X.programs;X.environment=A.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(A.isMeshStandardMaterial?Wt:Xt).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",et),Ft=new Map,X.programs=Ft);let Ot=Ft.get(wt);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===_t)return Ph(A,Et),Ot}else Et.uniforms=$.getUniforms(A),A.onBeforeCompile(Et,x),Ot=$.acquireProgram(Et,wt),Ft.set(wt,Ot),X.uniforms=Et.uniforms;const Nt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=dt.uniform),Ph(A,Et),X.needsLights=Gp(A),X.lightsStateVersion=_t,X.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function Ch(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=Ka.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Ph(A,k){const W=at.get(A);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Hp(A,k,W,X,B){k.isScene!==!0&&(k=bt),pt.resetTextureUnits();const ct=k.fog,_t=X.isMeshStandardMaterial?k.environment:null,Et=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:en,wt=(X.isMeshStandardMaterial?Wt:Xt).get(X.envMap||_t),Ft=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,xe=!!W.morphAttributes.color;let Pe=Mi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pe=x.toneMapping);const Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ye=Se!==void 0?Se.length:0,Ut=at.get(X),Ee=m.state.lights;if(Qt===!0&&(K===!0||A!==b)){const Ye=A===b&&X.id===w;dt.setState(X,A,Ye)}let ce=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Ee.state.version||Ut.outputColorSpace!==Et||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==wt||X.fog===!0&&Ut.fog!==ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==dt.numPlanes||Ut.numIntersection!==dt.numIntersection)||Ut.vertexAlphas!==Ft||Ut.vertexTangents!==Ot||Ut.morphTargets!==Nt||Ut.morphNormals!==se||Ut.morphColors!==xe||Ut.toneMapping!==Pe||Ut.morphTargetsCount!==ye)&&(ce=!0):(ce=!0,Ut.__version=X.version);let rn=Ut.currentProgram;ce===!0&&(rn=na(X,k,B));let ts=!1,an=!1,nr=!1;const Ae=rn.getUniforms(),dn=Ut.uniforms;if(Z.useProgram(rn.program)&&(ts=!0,an=!0,nr=!0),X.id!==w&&(w=X.id,an=!0),ts||b!==A){Z.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ae.setValue(D,"projectionMatrix",A.projectionMatrix),Ae.setValue(D,"viewMatrix",A.matrixWorldInverse);const nn=Ae.map.cameraPosition;nn!==void 0&&nn.setValue(D,St.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Ae.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,an=!0,nr=!0)}if(B.isSkinnedMesh){Ae.setOptional(D,B,"bindMatrix"),Ae.setOptional(D,B,"bindMatrixInverse");const Ye=B.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ae.setValue(D,"boneTexture",Ye.boneTexture,pt))}B.isBatchedMesh&&(Ae.setOptional(D,B,"batchingTexture"),Ae.setValue(D,"batchingTexture",B._matricesTexture,pt),Ae.setOptional(D,B,"batchingIdTexture"),Ae.setValue(D,"batchingIdTexture",B._indirectTexture,pt),Ae.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Ae.setValue(D,"batchingColorTexture",B._colorsTexture,pt));const fn=W.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ot.update(B,W,rn),(an||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,Ae.setValue(D,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(dn.envMap.value=wt,dn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),an&&(Ae.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ut.needsLights&&Vp(dn,nr),ct&&X.fog===!0&&it.refreshFogUniforms(dn,ct),it.refreshMaterialUniforms(dn,X,G,q,m.state.transmissionRenderTarget[A.id]),Ka.upload(D,Ch(Ut),dn,pt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ka.upload(D,Ch(Ut),dn,pt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(D,"center",B.center),Ae.setValue(D,"modelViewMatrix",B.modelViewMatrix),Ae.setValue(D,"normalMatrix",B.normalMatrix),Ae.setValue(D,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ye=X.uniformsGroups;for(let nn=0,Ro=Ye.length;nn<Ro;nn++){const Ai=Ye[nn];$t.update(Ai,rn),$t.bind(Ai,rn)}}return rn}function Vp(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Gp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,k,W){const X=at.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=k,at.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const W=at.get(A);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const Wp=D.createFramebuffer();this.setRenderTarget=function(A,k=0,W=0){R=A,y=k,E=W;let X=!0,B=null,ct=!1,_t=!1;if(A){const wt=at.get(A);if(wt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(wt.__hasExternalTextures)pt.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Nt=A.depthTexture;if(wt.__boundDepthTexture!==Nt){if(Nt!==null&&at.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(_t=!0);const Ot=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?B=Ot[k][W]:B=Ot[k],ct=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?B=at.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?B=Ot[W]:B=Ot,C.copy(A.viewport),N.copy(A.scissor),O=A.scissorTest}else C.copy(vt).multiplyScalar(G).floor(),N.copy(Gt).multiplyScalar(G).floor(),O=te;if(W!==0&&(B=Wp),Z.bindFramebuffer(D.FRAMEBUFFER,B)&&X&&Z.drawBuffers(A,B),Z.viewport(C),Z.scissor(N),Z.setScissorTest(O),ct){const wt=at.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,W)}else if(_t){const wt=k;for(let Ft=0;Ft<A.textures.length;Ft++){const Ot=at.get(A.textures[Ft]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ft,Ot.__webglTexture,W,wt)}}else if(A!==null&&W!==0){const wt=at.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wt.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(A,k,W,X,B,ct,_t,Et=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){Z.bindFramebuffer(D.FRAMEBUFFER,wt);try{const Ft=A.textures[Et],Ot=Ft.format,Nt=Ft.type;if(!Q.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-X&&W>=0&&W<=A.height-B&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(k,W,X,B,Dt.convert(Ot),Dt.convert(Nt),ct))}finally{const Ft=R!==null?at.get(R).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,k,W,X,B,ct,_t,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt)if(k>=0&&k<=A.width-X&&W>=0&&W<=A.height-B){Z.bindFramebuffer(D.FRAMEBUFFER,wt);const Ft=A.textures[Et],Ot=Ft.format,Nt=Ft.type;if(!Q.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(k,W,X,B,Dt.convert(Ot),Dt.convert(Nt),0);const xe=R!==null?at.get(R).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,xe);const Pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Wm(D,Pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(se),D.deleteSync(Pe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,W=0){const X=Math.pow(2,-W),B=Math.floor(A.image.width*X),ct=Math.floor(A.image.height*X),_t=k!==null?k.x:0,Et=k!==null?k.y:0;pt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,_t,Et,B,ct),Z.unbindTexture()};const Xp=D.createFramebuffer(),qp=D.createFramebuffer();this.copyTextureToTexture=function(A,k,W=null,X=null,B=0,ct=null){ct===null&&(B!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=B,B=0):ct=0);let _t,Et,wt,Ft,Ot,Nt,se,xe,Pe;const Se=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(W!==null)_t=W.max.x-W.min.x,Et=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Ft=W.min.x,Ot=W.min.y,Nt=W.isBox3?W.min.z:0;else{const fn=Math.pow(2,-B);_t=Math.floor(Se.width*fn),Et=Math.floor(Se.height*fn),A.isDataArrayTexture?wt=Se.depth:A.isData3DTexture?wt=Math.floor(Se.depth*fn):wt=1,Ft=0,Ot=0,Nt=0}X!==null?(se=X.x,xe=X.y,Pe=X.z):(se=0,xe=0,Pe=0);const ye=Dt.convert(k.format),Ut=Dt.convert(k.type);let Ee;k.isData3DTexture?(pt.setTexture3D(k,0),Ee=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(pt.setTexture2DArray(k,0),Ee=D.TEXTURE_2D_ARRAY):(pt.setTexture2D(k,0),Ee=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const ce=D.getParameter(D.UNPACK_ROW_LENGTH),rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ts=D.getParameter(D.UNPACK_SKIP_PIXELS),an=D.getParameter(D.UNPACK_SKIP_ROWS),nr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Se.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nt);const Ae=A.isDataArrayTexture||A.isData3DTexture,dn=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const fn=at.get(A),Ye=at.get(k),nn=at.get(fn.__renderTarget),Ro=at.get(Ye.__renderTarget);Z.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ro.__webglFramebuffer);for(let Ai=0;Ai<wt;Ai++)Ae&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(A).__webglTexture,B,Nt+Ai),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(k).__webglTexture,ct,Pe+Ai)),D.blitFramebuffer(Ft,Ot,_t,Et,se,xe,_t,Et,D.DEPTH_BUFFER_BIT,D.NEAREST);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||at.has(A)){const fn=at.get(A),Ye=at.get(k);Z.bindFramebuffer(D.READ_FRAMEBUFFER,Xp),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,qp);for(let nn=0;nn<wt;nn++)Ae?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,B,Nt+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,B),dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,ct,Pe+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,ct),B!==0?D.blitFramebuffer(Ft,Ot,_t,Et,se,xe,_t,Et,D.COLOR_BUFFER_BIT,D.NEAREST):dn?D.copyTexSubImage3D(Ee,ct,se,xe,Pe+nn,Ft,Ot,_t,Et):D.copyTexSubImage2D(Ee,ct,se,xe,Ft,Ot,_t,Et);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else dn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ee,ct,se,xe,Pe,_t,Et,wt,ye,Ut,Se.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,ct,se,xe,Pe,_t,Et,wt,ye,Se.data):D.texSubImage3D(Ee,ct,se,xe,Pe,_t,Et,wt,ye,Ut,Se):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,se,xe,_t,Et,ye,Ut,Se.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,se,xe,Se.width,Se.height,ye,Se.data):D.texSubImage2D(D.TEXTURE_2D,ct,se,xe,_t,Et,ye,Ut,Se);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ts),D.pixelStorei(D.UNPACK_SKIP_ROWS,an),D.pixelStorei(D.UNPACK_SKIP_IMAGES,nr),ct===0&&k.generateMipmaps&&D.generateMipmap(Ee),Z.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),Z.unbindTexture()},this.resetState=function(){y=0,E=0,R=null,Z.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Ht={x:0,z:0},Fa=64;function SM(r,t){Ht.x=Math.round(r/Fa)*Fa,Ht.z=Math.round(t/Fa)*Fa}const gh={segui:"Insegui",timone:"Timoniere",alto:"Dall’alto"},pl=Object.keys(gh);class wM{constructor(t,e){this.camera=t,this.mode="segui",this.yaw=0,this.pitch=0,this.zoom=1,this.heading=null,this.focus=new I,this.side=1,this.snap=!0,this.lift=8.2,this.shake=0,this.time=0,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.pointers=new Map,e.addEventListener("pointerdown",i=>{this.pointers.set(i.pointerId,[i.clientX,i.clientY]),e.setPointerCapture?.(i.pointerId)});const n=i=>this.pointers.delete(i.pointerId);e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointermove",i=>this.#t(i)),e.addEventListener("wheel",i=>{i.preventDefault(),this.zoom=j(this.zoom*Math.exp(i.deltaY*.0011),.35,3)},{passive:!1}),e.addEventListener("dblclick",()=>this.recenter())}#t(t){const e=this.pointers.get(t.pointerId);if(!e)return;const n=[...this.pointers].filter(([i])=>i!==t.pointerId);if(n.length){const[i,s]=n[0][1],a=Math.hypot(e[0]-i,e[1]-s),o=Math.hypot(t.clientX-i,t.clientY-s);a>10&&o>10&&(this.zoom=j(this.zoom*(a/o),.35,3))}else this.yaw+=(t.clientX-e[0])*.3,this.pitch=j(this.pitch+(t.clientY-e[1])*.2,-35,60);this.pointers.set(t.pointerId,[t.clientX,t.clientY])}jolt(t){this.calm||(this.shake=Math.min(1,this.shake+t))}recenter(){this.yaw=0,this.pitch=0,this.zoom=1}next(){return this.set(pl[(pl.indexOf(this.mode)+1)%pl.length]),gh[this.mode]}set(t){this.mode=t,this.recenter(),this.snap=!0}update(t,e,n,i){const s=this.camera,a=this.snap?1:1-Math.exp(-n*2.2);(this.heading===null||this.snap)&&(this.heading=t.heading);let o=t.heading-this.heading;o-=Math.round(o/360)*360,this.heading+=o*a,this.side+=(Math.sign(t.awa||1)-this.side)*(this.snap?1:Math.min(1,n*.7));const l=t.x-Ht.x,c=t.z-Ht.z,h=j(1.25/s.aspect,1,2.4);if(this.mode==="timone"){const u=Vt(t.heading),f=Vt(t.heel)*.5,d=this.side,p=new I(-d*1.15,3.15,-8.1*this.zoom).applyAxisAngle(new I(0,0,1),-f);p.applyAxisAngle(new I(0,1,0),Math.PI-u),s.position.set(l+p.x,e.heave*.7+p.y,c+p.z);const v=u+Vt(this.yaw),g=Vt(j(4-this.pitch*.8,-40,60));s.fov=62,s.up.set(0,1,0),s.lookAt(s.position.x+Math.sin(v)*Math.cos(g),s.position.y+Math.sin(g),s.position.z-Math.cos(v)*Math.cos(g))}else{const u=this.mode==="alto",f=(u?120:33)*this.zoom*h,d=Vt(this.heading+(u?0:24*this.side)+this.yaw),p=Vt(j((u?52:8)+this.pitch,2,88));this.focus.set(l,(u?0:this.lift)+e.heave*.35,c);const v=this.focus.x-Math.sin(d)*Math.cos(p)*f,g=this.focus.z+Math.cos(d)*Math.cos(p)*f,m=i(v+Ht.x,g+Ht.z)+1.1;s.position.set(v,Math.max(m,this.focus.y+Math.sin(p)*f),g),s.fov=43,s.lookAt(this.focus)}if(this.time+=n,this.shake*=Math.exp(-n*4.5),this.shake>.004){const u=this.shake*(this.mode==="timone"?.085:.22),f=this.time;s.position.y+=Math.sin(f*47)*u,s.position.x+=Math.sin(f*39+1)*u*.5,s.rotateZ(Math.sin(f*31)*this.shake*.01),s.rotateX(Math.sin(f*43+2)*this.shake*.009)}s.updateProjectionMatrix(),this.snap=!1}}const qs=6371,td=6471,tp=[.005802,.013558,.0331],bM=.003996,ep=.00444,np=[65e-5,.001881,85e-6],Fn=48,Rn=64,ip=r=>[Math.exp(-r/8),Math.exp(-r/1.2),Math.max(0,1-Math.abs(r-25)/15)];function sp(r,t){const e=r*r*(t*t-1)+qs*qs;return t<0&&e>0?[-r*t-Math.sqrt(e),!0]:[-r*t+Math.sqrt(Math.max(0,r*r*(t*t-1)+td*td)),!1]}function ed(r,t,e=1,n=24){const i=qs+r,[s,a]=sp(i,t);if(a)return[0,0,0];let o=0,l=0,c=0;for(let h=0;h<n;h++){const u=s*(h/n)**2,f=s*((h+1)/n)**2,d=(u+f)/2,p=ip(Math.sqrt(i*i+d*d+2*i*d*t)-qs),v=f-u;o+=p[0]*v,l+=p[1]*v,c+=p[2]*v}return tp.map((h,u)=>Math.exp(-(h*o+ep*e*l+np[u]*c)))}function TM(r,t=1.6){const n=Math.sqrt(1-r*r),i=40,s=48,a=new Float64Array(i*s*3),o=.35;for(let v=0;v<i;v++)for(let g=0;g<s;g++)a.set(ed(60*(v/(i-1))**2,j(r-o+2*o*g/(s-1),-1,1),t,20),(v*s+g)*3);const l=(v,g,m)=>{const M=j(Math.sqrt(Math.max(0,v)/60),0,.9999)*(i-1),_=j((g-r+o)/(2*o),0,.9999)*(s-1),x=Math.floor(M),S=Math.floor(_),y=M-x,E=_-S;for(let R=0;R<3;R++){const w=(b,C)=>a[(b*s+C)*3+R];m[R]=(w(x,S)*(1-E)+w(x,S+1)*E)*(1-y)+(w(x+1,S)*(1-E)+w(x+1,S+1)*E)*y}return m},c=[0,0,0],h=(v,g,m,M,_,x)=>{const S=qs+v,[y,E]=sp(S,g),R=Math.min(y,400),w=[0,0,0],b=[0,0,0],C=[0,0,0],N=[1,1,1],O=g*r+m*M*n,V=x?1/(4*Math.PI):3/(16*Math.PI)*(1+O*O);for(let z=0;z<32;z++){const F=R*(z/32)**2,q=R*((z+1)/32)**2,G=(F+q)/2,rt=q-F,ht=m*M*G,vt=m*Math.sqrt(Math.max(0,1-M*M))*G,Gt=S+g*G,te=Math.hypot(ht,Gt,vt),le=te-qs,Qt=ip(le);l(le,(ht*n+Gt*r)/te,c);const K=_?_(le):null;for(let J=0;J<3;J++){const St=tp[J]*Qt[0],Pt=bM*t*Qt[1],bt=St+ep*t*Qt[1]+np[J]*Qt[2],Jt=Math.exp(-bt*rt),ue=N[J]*(bt>1e-9?(1-Jt)/bt:rt);w[J]+=ue*(St*c[J]*V+(K?(St+Pt)*K[J]:0)),b[J]+=ue*Pt*c[J]*(x?1/(4*Math.PI):1),C[J]+=ue*(St+Pt),N[J]*=Jt}}if(E&&x){l(0,r,c);for(let z=0;z<3;z++)w[z]+=N[z]*c[z]*Math.max(0,r)*.06/Math.PI}return{ray:w,mie:b,fms:C}},u=Array.from({length:12},(v,g)=>40*(g/11)**2),f=u.map(v=>{const g=[0,0,0],m=[0,0,0],M=48;for(let _=0;_<M;_++){const x=1-2*(_+.5)/M,S=_*2.399963,y=h(v+.01,x,Math.sqrt(1-x*x),Math.cos(S),null,!0);for(let E=0;E<3;E++)g[E]+=(y.ray[E]+y.mie[E])/M,m[E]+=y.fms[E]/M}return g.map((_,x)=>_/Math.max(.05,1-m[x]))}),d=v=>{const g=j(Math.sqrt(Math.max(0,v)/40),0,.9999)*11,m=Math.floor(g),M=g-m;return[0,1,2].map(_=>f[m][_]*(1-M)+f[m+1][_]*M)},p=new Float32Array(Fn*Rn*2*4);for(let v=0;v<Rn;v++){const g=Math.max(4e-4,(v/(Rn-1))**2),m=Math.sqrt(Math.max(0,1-g*g));for(let M=0;M<Fn;M++){const _=h(.01,g,m,1-2*M/(Fn-1),d,!1);p.set([..._.ray,1],(v*Fn+M)*4),p.set([..._.mie,1],((v+Rn)*Fn+M)*4)}}return{data:p,sun:ed(.01,r,t,40)}}function EM(r){const t=e=>(1-e*e)/(4*Math.PI*(1+e*e-2*e*r)**1.5);return .82*t(.76)+.18*t(.93)}function rp(r,t,e){const n=Math.max(0,e[1]),i=Math.sqrt(n)*(Rn-1),s=Math.min(Rn-2,Math.floor(i)),a=i-s,o=Math.hypot(e[0],e[2])||1,l=Math.hypot(t[0],t[2])||1,c=Math.round((1-(e[0]*t[0]+e[2]*t[2])/(o*l))/2*(Fn-1)),h=EM(e[0]*t[0]+e[1]*t[1]+e[2]*t[2]);return[0,1,2].map(u=>{const f=d=>r[(d*Fn+c)*4+u];return f(s)*(1-a)+f(s+1)*a+(f(s+Rn)*(1-a)+f(s+1+Rn)*a)*h})}function AM(r,t){const e=[0,0,0],n=256;for(let i=0;i<n;i++){const s=Math.sqrt((i+.5)/n),a=Math.sqrt(1-s*s),o=i*2.399963;rp(r,t,[a*Math.cos(o),s,a*Math.sin(o)]).forEach((l,c)=>{e[c]+=l*Math.PI/n})}return e}class er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const RM=new So(-1,1,1,-1,0,1);class CM extends _e{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}}const PM=new CM;class bo{constructor(t){this._mesh=new ie(PM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,RM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const ap=17,op=5,wr=ap+op,Ds=9.81;function Ns(r,t=70){const e=Math.max(.5,r*re),n=j(Ds*t*1e3/(e*e),1,22e3);return{hs:Math.max(.03,.0016*Math.sqrt(n)*e*e/Ds),tp:Math.max(1.2,.286*Math.cbrt(n)*e/Ds)}}const LM=r=>j(384e-8*(r*re)**3.41,0,.5);function IM(r){const e=[.01,.1,.5,1.25,2.5,4,6,9,14].findIndex(n=>r<n);return e<0?9:e}const DM=["calmo","quasi calmo","poco mosso","mosso","molto mosso","agitato","molto agitato","grosso","molto grosso","tempestoso"];function NM(r,t){const e=Ds/r,n=1+4*t/e;if(n<=.08)return{k:r*r/Ds*3.2,gain:.4};const i=e/2*(1+Math.sqrt(n));return{k:r*r/Ds*(e/i)**2,gain:j(e/Math.sqrt(i*Math.max(.05*e,i+2*t)),.5,2)}}function UM(r,t){const e=Array.from({length:r},(n,i)=>{const s=(i+.5)/r,a=Math.sqrt(-2*Math.log(Math.min(s,1-s))),o=a-(2.30753+.27061*a)/(1+.99229*a+.04481*a*a);return s<.5?-o:o});for(let n=r-1;n>0;n--){const i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function nd({hs:r,tp:t,from:e},n,{gamma:i,lo:s,hi:a,sharp:o},l,c){const h=[],u=UM(n,l),f=v=>s*Math.pow(a/s,v/n);for(let v=0;v<n;v++){const g=f(v),m=f(v+1),M=g+(m-g)*(.2+.6*l()),_=M<=1?.07:.09,x=Math.pow(M,-5)*Math.exp(-1.25*Math.pow(M,-4))*Math.pow(i,Math.exp(-((M-1)**2)/(2*_*_)))*(m-g),S=o*(M<1?M**5:M**-2.5),y=e+180+j(u[v]*Math.sqrt(2/(1+S))*57.3*.9,-80,80),[E,R]=kt(y),w=2*Math.PI*M/t,b=c.speed*re*Math.cos(Vt(oe(c.dir,y))),{k:C,gain:N}=NM(w,b);h.push({a:Math.sqrt(2*x),gain:N,k:C,omega:w,dx:E,dz:R,phase:l()*Math.PI*2})}const d=h.reduce((v,g)=>v+g.a*g.a/2,0),p=r/4/Math.sqrt(d);for(const v of h)v.a*=p*v.gain;return h}class FM{constructor({hs:t=1,tp:e=5,from:n=0,swell:i=null,current:s={speed:0,dir:0},seed:a=3}={}){this.seed=a,this.time=0,this.gain=1,this.pending=null,this.build({hs:t,tp:e,from:n,swell:i,current:s})}build({hs:t,tp:e,from:n,swell:i=null,current:s={speed:0,dir:0}}){const a=bi(this.seed),o={hs:.001,tp:9,from:n};this.waves=[...nd(i??o,op,{gamma:6,lo:.86,hi:1.28,sharp:60},a,s),...nd({hs:t,tp:e,from:n},ap,{gamma:3.3,lo:.72,hi:3.4,sharp:10},a,s)],Object.assign(this,{hs:t,tp:e,from:n,swell:i});const l=this.waves.reduce((u,f)=>u+f.a*f.a/2,0);this.total=4*Math.sqrt(l);const c=this.waves.reduce((u,f)=>u+f.k*f.a,0);this.q=c>0?Math.min(1,.8/c):0;const h=u=>Float64Array.from(this.waves,u);this.waveX=h(u=>u.dx*u.k),this.waveZ=h(u=>u.dz*u.k),this.ampX=h(u=>u.dx*u.a*this.q),this.ampZ=h(u=>u.dz*u.a*this.q),this.ampY=h(u=>u.a),this.phase=new Float64Array(this.waves.length),this.#t()}#t(){const{waves:t,phase:e,time:n}=this;for(let i=0;i<t.length;i++)e[i]=t[i].phase-t[i].omega*n}foldDeviation(t){return Math.sqrt(this.waves.slice(0,t).reduce((e,n)=>e+(n.k*n.a*this.q)**2/2,0))}transitionTo(t){this.pending=t}advance(t){this.time+=t,this.pending?(this.gain-=t/5,this.gain<=.04&&(this.gain=.04,this.build(this.pending),this.pending=null)):this.gain<1&&(this.gain=Math.min(1,this.gain+t/6)),this.#t()}displacement(t,e,n={x:0,y:0,z:0}){let i=0,s=0,a=0;const{waves:o,waveX:l,waveZ:c,time:h,q:u}=this;for(let f=0;f<o.length;f++){const d=o[f],p=l[f]*t+c[f]*e-d.omega*h+d.phase,v=Math.cos(p)*d.a*u;i+=d.dx*v,a+=d.dz*v,s+=Math.sin(p)*d.a}return n.x=i*this.gain,n.y=s*this.gain,n.z=a*this.gain,n}heightAt(t,e){const{waveX:n,waveZ:i,phase:s,ampX:a,ampZ:o,ampY:l,gain:c}=this,h=s.length;let u=t,f=e,d=0;for(let p=0;p<2;p++){let v=0,g=0;for(let m=0;m<h;m++){const M=Math.cos(n[m]*u+i[m]*f+s[m]);v+=a[m]*M,g+=o[m]*M}u=t-v*c,f=e-g*c}for(let p=0;p<h;p++)d+=Math.sin(n[p]*u+i[p]*f+s[p])*l[p];return d*c}particle(t,e,n){return n.y=n.ux=n.uz=0,this.waves.forEach((i,s)=>{const a=this.waveX[s]*t+this.waveZ[s]*e-i.omega*this.time+i.phase,o=Math.sin(a)*i.a*this.gain;n.y+=o,n.ux+=i.dx*i.omega*o,n.uz+=i.dz*i.omega*o}),n}}const Us=192,Si=2600,id=5,zM=600;function lp(r,t=Us,e=1){const n=new Float32Array(t*t),i=bi(r);for(const[s,a]of[[8,.5],[16,.32],[32,.18]]){const o=Math.max(2,Math.round(s/e)),l=s,c=Array.from({length:o*l},()=>i()*2-1);for(let h=0;h<t;h++)for(let u=0;u<t;u++){const f=u/t*o,d=h/t*l,p=Math.floor(f),v=Math.floor(d),g=f-p,m=d-v,M=g*g*(3-2*g),_=m*m*(3-2*m),x=(S,y)=>c[y%l*o+S%o];n[h*t+u]+=a*Le(Le(x(p,v),x(p+1,v),M),Le(x(p,v+1),x(p+1,v+1),M),_)}}return cp(n)}function cp(r){let t=0,e=0;for(const n of r)t+=n/r.length;for(let n=0;n<r.length;n++)r[n]-=t,e=Math.max(e,Math.abs(r[n]));for(let n=0;n<r.length;n++)r[n]/=e;return r}function OM(r,t=Us){const e=lp(r,t,1),n=Math.exp(-(Si/t)/480);for(let i=0;i<t;i++){let s=-1;for(let a=0;a<2;a++)for(let o=t-1;o>=0;o--){const l=i*t+o;s=Math.max(e[l],(s+1)*n-1),a&&(e[l]=s)}}return cp(e)}function Ms(r,t,e,n=Us){const i=(t-Math.floor(t))*n,s=(e-Math.floor(e))*n,a=Math.floor(i),o=Math.floor(s),l=(c,h)=>r[h%n*n+c%n];return Le(Le(l(a,o),l(a+1,o),i-a),Le(l(a,o+1),l(a+1,o+1),i-a),s-o)}class kM{constructor({tws:t=14,twd:e=0,gust:n=t*1.25,shift:i=6,seed:s=7,south:a=!1}={}){this.seed=s,this.grid=OM(s),this.shiftGrid=lp(s+101),this.origin={x:0,z:0},this.travel=0,this.time=0,this.veer=a?-id:id;const o=bi(s+5);this.phase=[o()*6.28,o()*6.28],this.period=[240+o()*160,620+o()*380],this.set({tws:t,twd:e,gust:n,shift:i})}set({tws:t,twd:e,gust:n,shift:i},s=null){const a=s&&this.axis?this.toMap(s.x,s.z):null;if(t!==void 0&&(this.tws=j(t,0,60)),e!==void 0&&(this.twd=Zt(e)),this.gust=Math.max(this.tws,n??this.gust??this.tws*1.25),i!==void 0&&(this.shift=i),this.axis=kt(this.twd+180),a){const[o,l]=this.axis,c=a[0]+this.travel,h=a[1];this.origin={x:s.x-(o*c-l*h),z:s.z-(l*c+o*h)}}}advance(t){this.time+=t,this.travel+=this.tws*re*.8*t}toMap(t,e){const[n,i]=this.axis,s=t-this.origin.x,a=e-this.origin.z;return[s*n+a*i-this.travel,-s*i+a*n]}gustAt(t,e){const[n,i]=this.toMap(t,e);return Ms(this.grid,n/Si,i/Si)}at(t,e){const[n,i]=this.toMap(t,e),s=Si,a=Ms(this.grid,n/s,i/s),o=Ms(this.shiftGrid,n*7.3/s,i*7.3/s),l=Ms(this.shiftGrid,n/(s*1.9)+.31,i/(s*1.9)+.17),c=this.gust-this.tws,h=Math.max(0,this.tws+(a>0?a*c:a*c*.65)+o*c*.16),u=(Ms(this.grid,n/s,(i+25)/s)-Ms(this.grid,n/s,(i-25)/s))/50,f=this.tws>1?j(c/this.tws,0,.6)/.25:0,d=j(-u*zM,-7,7),p=.62*Math.sin(this.time/this.period[0]*Math.PI*2+this.phase[0])+.38*Math.sin(this.time/this.period[1]*Math.PI*2+this.phase[1]),v=this.shift*(.65*p+.55*l)+(this.veer*a+d+o*1.6)*Math.min(1.4,f)*Math.min(1,this.shift/4);return{tws:h,twd:Zt(this.twd+v),gust:a}}}function BM(r,t,e){const[n,i]=kt(e.heading+e.awa+180),s=r-e.x,a=t-e.z,o=s*n+a*i;if(o<4||o>190)return 1;const l=-s*i+a*n,c=5+o*.11;return 1-.42*(.55+.45*Math.min(1,Math.abs(e.awa)/90))*Math.exp(-o/75)*Math.exp(-((l/c)**2))}const hp=`
#define WAVES ${wr}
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
}`,up=`
float hg(float c, float g) { return (1.0 - g * g) / (12.5663706 * pow(max(1e-4, 1.0 + g * g - 2.0 * g * c), 1.5)); }
float miePhase(float c) { return 0.82 * hg(c, 0.76) + 0.18 * hg(c, 0.93); }`,dp=`
vec2 cloudUv(vec3 d) { return vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, sqrt(max(d.y, 0.0))); }`,vh=`
${up}
${dp}
uniform vec3 uSunDir, uSunColor;
uniform sampler2D uSkyLut, uCloudsA, uCloudsB;
uniform vec4 uShift;
uniform float uBlend;
const vec2 LUT = vec2(${Fn.toFixed(1)}, ${Rn.toFixed(1)});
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
}`,br={uWaves:{value:Array.from({length:wr},()=>new ne)},uChop:{value:Array.from({length:wr},()=>new nt)},uShape:{value:Array.from({length:wr},()=>new nt)},uLag:{value:Array.from({length:wr},()=>new ne)}};function HM(r,t){const e=Math.PI*2;r.waves.forEach((n,i)=>{const s=n.k*(n.dx*t.x+n.dz*t.z)-n.omega*r.time+n.phase;br.uWaves.value[i].set(n.dx*n.k,n.dz*n.k,n.a*r.gain,(s%e+e)%e),br.uLag.value[i].set(Math.cos(n.omega*1.4),Math.sin(n.omega*1.4),Math.cos(n.omega*3.6),Math.sin(n.omega*3.6)),br.uShape.value[i].set(n.k,n.k*n.a*r.q*r.gain),br.uChop.value[i].set(n.dx*n.a*r.q*r.gain,n.dz*n.a*r.q*r.gain)})}function fp(r,t){const e=new Qr(r,t,t,Ze);return e.wrapS=e.wrapT=oi,e.magFilter=Ie,e.minFilter=xn,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}function VM(r=512){const t=bi(99),e=r*r,n=Math.PI*2,i=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r);for(let y=0;y<110;y++){const E=5*14**(y/109),R=(t()+t()+t()-1.5)*1.55,w=t()<.12?t()*n:R,b=Math.round(E*Math.cos(w)),C=Math.round(E*Math.sin(w)),N=t()*n,O=Math.hypot(b,C)||1,V=b/O,z=C/O;for(let F=0;F<r;F++){const q=n*b*F/r+N,G=n*C*F/r;a[F]=Math.cos(q),o[F]=Math.sin(q),l[F]=Math.cos(G),c[F]=Math.sin(G)}for(let F=0,q=0;F<r;F++){const G=l[F],rt=c[F];for(let ht=0;ht<r;ht++,q++){const vt=a[ht]*G-o[ht]*rt;i[q]+=vt*V,s[q]+=vt*z}}}const h=Math.sqrt(i.reduce((y,E,R)=>y+E*E+s[R]*s[R],0)/e),u=y=>Float32Array.from({length:y*y*2},t),f=y=>{const E=u(y);return(R,w)=>{const b=R/r*y,C=w/r*y,N=Math.floor(b),O=Math.floor(C),V=b-N,z=C-O,F=V*V*V*(V*(V*6-15)+10),q=z*z*z*(z*(z*6-15)+10),G=(rt,ht)=>E[(ht+y)%y*y+(rt+y)%y];return(G(N,O)*(1-F)+G(N+1,O)*F)*(1-q)+(G(N,O+1)*(1-F)+G(N+1,O+1)*F)*q}},d=y=>{const E=u(y);return(R,w)=>{const b=R/r*y,C=w/r*y,N=Math.floor(b),O=Math.floor(C);let V=9,z=9;for(let F=-1;F<=1;F++)for(let q=-1;q<=1;q++){const G=((O+F+y)%y*y+(N+q+y)%y)*2,rt=N+q+E[G]-b,ht=O+F+E[G+1]-C,vt=rt*rt+ht*ht;vt<V?(z=V,V=vt):vt<z&&(z=vt)}return Math.sqrt(z)-Math.sqrt(V)}},p=[[8,.42],[16,.28],[32,.18],[64,.12]].map(([y,E])=>[f(y),E]),v=[f(12),f(12),f(40),f(40)],g=[[d(13),.5],[d(29),.32],[d(61),.18]],m=[f(7),f(18)],M=new Float32Array(e),_=new Float32Array(e);for(let y=0,E=0;y<r;y++)for(let R=0;R<r;R++,E++){const w=R+(v[0](R,y)-.5)*34+(v[2](R,y)-.5)*9,b=y+(v[1](R,y)-.5)*34+(v[3](R,y)-.5)*9;M[E]=(m[0](R,y)*.6+m[1](R,y)*.4-.5)*.9-g.reduce((C,[N,O])=>C+N(w,b)*O,0),_[E]=p.reduce((C,[N,O])=>C+N(R,y)*O,0)}const x=Uint32Array.from({length:e},(y,E)=>E).sort((y,E)=>M[y]-M[E]),S=new Uint8Array(e*4);x.forEach((y,E)=>{S[y*4+3]=255*E/e});for(let y=0;y<e;y++)S[y*4]=Math.max(0,Math.min(255,127.5+i[y]/h*(255/8))),S[y*4+1]=Math.max(0,Math.min(255,127.5+s[y]/h*(255/8))),S[y*4+2]=_[y]*255;return fp(S,r)}function GM(r){const t=new Uint8Array(Us*Us*4);return r.forEach((e,n)=>{t[n*4]=t[n*4+1]=t[n*4+2]=127.5+e*127.5,t[n*4+3]=255}),fp(t,Us)}const WM={bassa:[1536,384],media:[2560,640],alta:[4096,896],ultra:[6144,1280]},pr=144,XM=.45;function qM(r=48){const t=bi(7),e=l=>{const c=Float32Array.from({length:l**3*3},t),h=l/r;return(u,f,d)=>{const p=u*h,v=f*h,g=d*h,m=Math.floor(p),M=Math.floor(v),_=Math.floor(g);let x=9;for(let S=-1;S<=1;S++)for(let y=-1;y<=1;y++)for(let E=-1;E<=1;E++){const R=(((_+S+l)%l*l+(M+y+l)%l)*l+(m+E+l)%l)*3,w=m+E+c[R]-p,b=M+y+c[R+1]-v,C=_+S+c[R+2]-g,N=w*w+b*b+C*C;N<x&&(x=N)}return 1-Math.min(1,Math.sqrt(x))}},n=l=>{const c=Float32Array.from({length:l**3},t),h=l/r,u=d=>d*d*(3-2*d),f=(d,p,v)=>c[(v%l*l+p%l)*l+d%l];return(d,p,v)=>{const g=d*h,m=p*h,M=v*h,_=Math.floor(g),x=Math.floor(m),S=Math.floor(M),y=u(g-_),E=u(m-x),R=u(M-S),w=(C,N)=>f(_,C,N)*(1-y)+f(_+1,C,N)*y,b=C=>w(x,C)*(1-E)+w(x+1,C)*E;return b(S)*(1-R)+b(S+1)*R}},i=[3,6,12].map(e),s=[3,6,12].map(n),a=new Uint8Array(r**3*4);for(let l=0,c=0;l<r;l++)for(let h=0;h<r;h++)for(let u=0;u<r;u++,c+=4){const[f,d,p]=i.map(m=>m(u,h,l)),v=s[0](u,h,l)*.55+s[1](u,h,l)*.3+s[2](u,h,l)*.15,g=f*.625+d*.25+p*.125;a[c]=255*j(g*.62+v*.55-.08,0,1),a[c+1]=255*j(d*.6+p*.4,0,1)}const o=new Mf(a,r,r,r);return o.format=Ze,o.wrapS=o.wrapT=o.wrapR=oi,o.minFilter=xn,o.magFilter=Ie,o.generateMipmaps=!0,o.needsUpdate=!0,o}const $M=`
precision highp float; precision highp sampler3D;
${up}
${dp}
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
}`;class YM{constructor(t,e){this.renderer=t,this.noise=qM(),this.material=new we({vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:$M,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:this.noise},uDetail:{value:e},uSunDir:{value:new I},uSun:{value:new Mt},uTopLight:{value:new Mt},uBaseLight:{value:new Mt},uHaze:{value:new Mt},uDrift:{value:new nt},uCover:{value:0},uSteps:{value:44}}}),this.quad=new bo(this.material),this.drift=new nt,this.maps=[null,null],this.made=[new nt,new nt],this.uniforms={uCloudsA:{value:null},uCloudsB:{value:null},uShift:{value:new ne},uBlend:{value:0}},this.quality="media",this.tile=-1,this.blend=0}setQuality(t){t===this.quality&&this.maps[0]||(this.quality=t,this.maps.forEach(e=>e?.dispose()),this.maps=[null,null],this.look&&this.bake(this.look))}#t(){const[t,e]=WM[this.quality];return new $e(t,e,{type:sn,depthBuffer:!1,generateMipmaps:!0,minFilter:xn,magFilter:Ie,wrapS:oi})}#e(t,e,n){const i=this.renderer,s=i.getRenderTarget(),a=i.autoClear,o=16,l=pr/o,c=t.width/o,h=Math.ceil(t.height/l);i.autoClear=!1,t.scissorTest=!0,t.texture.generateMipmaps=n>=pr;for(let u=e;u<n;u++)t.scissor.set(u%o*c,Math.floor(u/o)*h,c,h),i.setRenderTarget(t),this.quad.render(i);t.scissorTest=!1,i.setRenderTarget(s),i.autoClear=a}bake(t){this.look=t;const e=this.material.uniforms;e.uSunDir.value.copy(t.sunDir),e.uSun.value.copy(t.sun),e.uTopLight.value.copy(t.top),e.uBaseLight.value.copy(t.base),e.uHaze.value.copy(t.haze),e.uCover.value=t.cover,e.uSteps.value={bassa:26,media:36,alta:48,ultra:60}[this.quality],this.maps[0]??=this.#t(),this.maps[1]??=this.#t(),e.uDrift.value.copy(this.drift),this.#e(this.maps[0],0,pr),this.made[0].copy(this.drift),this.tile=-1,this.blend=0,this.#n()}#n(){const t=this.uniforms,e=this.blend>0;t.uCloudsA.value=this.maps[0].texture,t.uCloudsB.value=this.maps[e?1:0].texture;const n=this.made[e?1:0];t.uShift.value.set(this.drift.x-this.made[0].x,this.drift.y-this.made[0].y,this.drift.x-n.x,this.drift.y-n.y),t.uBlend.value=this.blend}update(t,e){if(!this.maps[0])return;const n=1.35;if(this.drift.x-=e.x*n*t*.001,this.drift.y-=e.y*n*t*.001,this.blend>0)this.blend=Math.min(1,this.blend+t/14),this.blend===1&&(this.maps.reverse(),this.made.reverse(),this.blend=0);else if(this.tile>=0){const i=Math.min(pr,this.tile+1);this.#e(this.maps[1],this.tile,i),this.tile=i,i===pr&&(this.tile=-1,this.blend=1e-4)}else this.drift.distanceTo(this.made[0])>XM&&t>0&&(this.made[1].copy(this.drift),this.material.uniforms.uDrift.value.copy(this.drift),this.tile=0);this.#n()}}const To=1,jM=new Bt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);class KM{constructor(t){this.renderer=t,this.size=0,this.camera=new We,this.camera.layers.set(To),this.plane=new gi,this.clip=new ne,this.q=new ne,this.look=new I,this.color=new Mt}setSize(t,e=!1){t===this.size&&e===this.screen||(this.size=t,this.screen=e,this.target?.dispose(),this.target=t?new $e(t,t,e?{type:Pn,samples:2,colorSpace:Re}:{type:sn,samples:2}):null,this.target&&e&&(this.target.isXRRenderTarget=!0,this.target.texture.internalFormat="RGBA8"))}update(t,e,n,i){const{camera:s,renderer:a,look:o,clip:l,q:c}=this;e.updateMatrixWorld(),e.getWorldDirection(o),s.position.set(e.position.x,2*n-e.position.y,e.position.z),s.up.set(0,1,0).applyQuaternion(e.quaternion),s.up.y*=-1,s.lookAt(s.position.x+o.x,s.position.y-o.y,s.position.z+o.z),s.projectionMatrix.copy(e.projectionMatrix),s.far=e.far,s.updateMatrixWorld(),i.uMirrorMatrix.value.copy(jM).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this.plane.setComponents(0,1,0,-(n-.12)).applyMatrix4(s.matrixWorldInverse),l.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant);const h=s.projectionMatrix.elements;c.set((Math.sign(l.x)+h[8])/h[0],(Math.sign(l.y)+h[9])/h[5],-1,(1+h[10])/h[14]),l.multiplyScalar(2/l.dot(c)),h[2]=l.x,h[6]=l.y,h[10]=l.z+1,h[14]=l.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();const u=a.getRenderTarget(),f=a.shadowMap.autoUpdate,d=a.getClearAlpha();a.getClearColor(this.color),i.uHasMirror.value=0,a.shadowMap.autoUpdate=!1,a.setClearColor(0,0),a.setRenderTarget(this.target),a.clear(),a.render(t,s),a.setRenderTarget(u),a.setClearColor(this.color,d),a.shadowMap.autoUpdate=f,i.uMirror.value=this.target.texture,i.uHasMirror.value=1}}const co={alba:{name:"Alba",elevation:8,azimuth:75,gain:9.5,haze:2.2,night:0},giorno:{name:"Giorno",elevation:42,azimuth:150,gain:5.2,haze:1.3,night:0},tramonto:{name:"Tramonto",elevation:4.5,azimuth:285,gain:11.5,haze:2.6,night:0},notte:{name:"Notte",elevation:34,azimuth:200,gain:1.15,haze:1,night:1}},ZM="varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",JM=`
${vh}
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
}`,QM=`${vh}
void main() { float a = 0.0; for (int i = 0; i < 4; i++) a += cloudsAt(normalize(uSunDir + vec3(float(i % 2) - 0.5, 0.0, float(i / 2) - 0.5) * 0.02), vec2(0.0), 2.0).a; gl_FragColor = vec4(1.0 - a * 0.25); }`;class t1{constructor(t,e,n){this.scene=t,this.renderer=e,this.clouds=new YM(e,n),this.lut=new Qr(new Uint16Array(Fn*Rn*2*4),Fn,Rn*2,Ze,sn),this.lut.minFilter=this.lut.magFilter=Ie,this.shared={uSunDir:{value:new I(0,1,0)},uSunColor:{value:new Mt},uSkyLut:{value:this.lut},...this.clouds.uniforms},this.uniforms={...this.shared,uNight:{value:0},uDisc:{value:1},uSeaLight:{value:new Mt}},this.dome=new ie(new Mo(10,48,24),new we({side:qe,depthWrite:!1,uniforms:this.uniforms,vertexShader:ZM,fragmentShader:JM})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.add(this.dome),this.sun=new Yf(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:10,far:260}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.025,this.sun.layers.enable(To),t.add(this.sun,this.sun.target),this.probe=new $e(1,1,{depthBuffer:!1}),this.probeScene=new ro,this.probeScene.add(new ie(new Ti(2,2),new we({uniforms:this.shared,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:QM,depthTest:!1}))),this.probeCamera=new xo,this.probeScene.children[0].frustumCulled=!1,this.probeTimer=0,this.through=1,this.throughGoal=1,this.pmrem=new Nc(e),this.envScene=new ro,this.envTarget=null,this.tables=new Map,this.light={sun:new Mt,sky:new Mt,night:0,shade:1},this.#t()}#t(){const e=new Float32Array(8400);for(let i=0;i<1400;i++){const s=(Math.random()-.5)*60,a=Math.random()*40,o=(Math.random()-.5)*60;e.set([s,a,o,s,a-.8,o],i*6)}const n=new _e().setAttribute("position",new fe(e,3));this.rain=new yo(n,new Ks({color:16777215,transparent:!0,opacity:.2,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain)}setQuality(t){this.clouds.setQuality(t),this.sun.shadow.mapSize.setScalar({media:1024,ultra:4096}[t]??2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null}set(t,e){const n=co[t]??co.giorno;this.preset=n,this.cover=j(e,0,1);const i=this.uniforms,s=n.elevation*Math.PI/180,a=n.azimuth*Math.PI/180,o=i.uSunDir.value.set(Math.sin(a)*Math.cos(s),Math.sin(s),-Math.cos(a)*Math.cos(s)),l=o.toArray();this.tables.has(n)||this.tables.set(n,TM(Math.sin(s),n.haze));const c=this.tables.get(n),h=n.night?[.62,.86,1.25]:[1.02,.965,1.07],u=$i(.4,.95,this.cover),f=w=>new Mt(...w.map((b,C)=>b*n.gain*h[C])),d=c.sun.map(w=>w*Math.sin(s)),p=f(c.sun),v=f(AM(c.data,l)),g=f(d.map((w,b)=>w*.3+[.02,.022,.026][b])),m=g.r*.3+g.g*.55+g.b*.15;g.lerp(new Mt(m*.95,m*1.01,m*1.03),.92);const M=this.lut.image.data,_=g.clone().multiplyScalar(1/Math.PI);for(let w=0;w<M.length;w+=4){for(let b=0;b<3;b++){const C=c.data[w+b]*n.gain*h[b],N=w>=M.length/2;M[w+b]=o0.toHalfFloat(Math.min(6e4,N?C*(1-u*.97):C*(1-u)+_.toArray()[b]*u*1.1))}M[w+3]=15360}this.lut.needsUpdate=!0;const x=1-.97*u;this.full=p.clone().multiplyScalar(x),this.light.sky.copy(v).lerp(g,u),this.light.night=n.night,i.uSunColor.value.copy(this.full),i.uNight.value=n.night,i.uDisc.value=1-u,i.uSeaLight.value.setRGB(.01,.03,.046).multiply(this.light.sky.clone().add(f(d).multiplyScalar(x))),this.rain.visible=this.cover>.85,this.rain.material.color.copy(this.light.sky).multiplyScalar(.5);const S=w=>f(rp(c.data,l,w)),y=[l[2],.05,-l[0]],E=S(y).lerp(_,u),R=p.r*.3+p.g*.55+p.b*.15;this.clouds.bake({sunDir:o,sun:p.clone().lerp(new Mt(R*.94,R,R*1.05),u),cover:this.cover,haze:E,top:v.clone().multiplyScalar(.36),base:E.clone().multiplyScalar(.55).add(i.uSeaLight.value)}),this.through=this.throughGoal=1,this.probeTimer=0,this.serial=(this.serial??0)+1,this.#e(),this.#n()}#e(){const t=this.uniforms.uDisc.value;this.uniforms.uDisc.value=0,this.envScene.add(this.dome),this.dome.position.set(0,0,0);const e=this.pmrem.fromScene(this.envScene,0,.1,50);this.scene.add(this.dome),this.uniforms.uDisc.value=t,this.envTarget?.dispose(),this.envTarget=e,this.scene.environment=e.texture,this.scene.environmentIntensity=1}#n(){const t=this.light.sun.copy(this.full).multiplyScalar(.12+.88*this.through),e=Math.max(t.r,t.g,t.b,1e-4);this.sun.color.setRGB(t.r/e,t.g/e,t.b/e),this.sun.intensity=e,this.light.shade=this.through}async#i(){const t=this.renderer,e=t.getRenderTarget(),n=this.serial,i=new Uint8Array(4);t.setRenderTarget(this.probe),t.render(this.probeScene,this.probeCamera),t.setRenderTarget(e);try{await t.readRenderTargetPixelsAsync(this.probe,0,0,1,1,i),n===this.serial&&(this.throughGoal=i[0]/255)}catch{this.throughGoal=1}}update(t,e,n,i){const s=this.uniforms;if(this.clouds.update(t,i),(this.probeTimer-=t)<=0&&(this.probeTimer=.7,this.#i()),this.through+=(this.throughGoal-this.through)*Math.min(1,t*.8),this.#n(),this.dome.position.copy(e.position),this.sun.position.copy(n).addScaledVector(s.uSunDir.value,70),this.sun.target.position.copy(n),this.rain.visible){this.rain.position.set(e.position.x,e.position.y-16,e.position.z);const a=this.rain.geometry.attributes.position,o=a.array;for(let l=0;l<o.length;l+=6)o[l+1]-=9*t,o[l]+=i.x*t*.8,o[l+2]+=i.y*t*.8,o[l+1]<0&&(o[l+1]+=40),Math.abs(o[l])>30&&(o[l]-=Math.sign(o[l])*60),Math.abs(o[l+2])>30&&(o[l+2]-=Math.sign(o[l+2])*60),o[l+3]=o[l]-i.x*.035,o[l+4]=o[l+1]+.4,o[l+5]=o[l+2]-i.y*.035;a.needsUpdate=!0}}}const Za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class e1 extends er{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wr.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new bo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sd extends er{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class n1 extends er{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class i1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new e1(Za),this.copyPass.material.blending=ri,this.clock=new Cg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}sd!==void 0&&(a instanceof sd?n=!0:a instanceof n1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const za={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class s1 extends er{constructor(){super(),this.uniforms=Wr.clone(za.uniforms),this.material=new ag({name:za.name,uniforms:this.uniforms,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader}),this._fsQuad=new bo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===af?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class r1 extends er{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const a1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $s extends er{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(s,a,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new $e(s,a,{type:sn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new $e(s,a,{type:sn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=a1;this.highPassUniforms=Wr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wr.clone(Za.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader,blending:eo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new ni,this._fsQuad=new bo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}$s.BlurDirectionX=new nt(1,0);$s.BlurDirectionY=new nt(0,1);const mr=1600;function o1(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d"),e=bi(31);for(let i=0;i<4;i++){const s=i%2*128+64,a=Math.floor(i/2)*128+64,o=i>1;for(let l=0;l<(o?130:210);l++){const c=e()*Math.PI*2,h=(o?e():e()**.8)*(o?34:54)*(.55+.45*Math.sin(c*3+i*2)),u=o?6+e()*15:.5+e()**3*3.4,f=s+Math.cos(c)*h,d=a+Math.sin(c)*h,p=t.createRadialGradient(f,d,0,f,d,u);p.addColorStop(0,`rgba(255,255,255,${o?.1:.85})`),p.addColorStop(o?.4:.6,`rgba(255,255,255,${o?.05:.45})`),p.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=p,t.fillRect(f-u,d-u,u*2,u*2)}}const n=new Qi(r);return n.flipY=!1,n}class l1{constructor(t){this.drops=Array.from({length:mr},()=>({life:0,max:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:0,kind:0,turn:0})),this.next=0,this.carry=0;const e=new _e;this.position=new fe(new Float32Array(mr*3),3).setUsage(Bn),this.info=new fe(new Float32Array(mr*4),4).setUsage(Bn),e.setAttribute("position",this.position),e.setAttribute("info",this.info),this.uniforms={uScale:{value:400},uLight:{value:new Mt},uSunLight:{value:new Mt},uSunDir:{value:new I(0,1,0)},uMap:{value:o1()}},this.points=new Df(e,new we({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 info; varying vec3 vI; varying float vGlow; uniform float uScale; uniform vec3 uSunDir;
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
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points)}#t(t,e,n,i,s,a,o,l,c=!1){const[h,u]=kt(t.heading),f=t.sog*.514444,d=this.drops[this.next];this.next=(this.next+1)%mr;const p=Math.sign(i)||1,v=()=>Math.random()-.5;d.x=t.x+h*n-u*i+v()*.35,d.z=t.z+u*n+h*i+v()*.35,d.y=e+Math.random()*.12,d.vx=h*f*.62-u*p*s+v()*1.3,d.vz=u*f*.62+h*p*s+v()*1.3,d.vy=a*(.45+Math.random()*.85),d.life=d.max=l*(.6+Math.random()*.7),d.s=o*(.5+Math.random()),d.kind=(c?2:0)+(Math.random()<.5?1:0),d.turn=Math.random()*6.28}#e(t,e,n,i,s,a,o,l,c){const h=this.drops[this.next];this.next=(this.next+1)%mr,Object.assign(h,{x:t,y:e,z:n,vx:i,vy:s,vz:a,life:l,max:l,s:o,kind:(c?2:0)+(Math.random()<.5?1:0),turn:Math.random()*6.28})}splash(t,e,n,i){for(let s=0,a=Math.round(30+90*i);s<a;s++){const o=Math.random()*6.28,l=Math.random()*(.8+2.4*i);this.#e(t+Math.cos(o)*.4,e+.1,n+Math.sin(o)*.4,Math.cos(o)*l,1+Math.random()*(1.5+3.8*i),Math.sin(o)*l,.25+Math.random()*.45,.7+Math.random()*.7,Math.random()<.25)}}rail(t,e,n){const[i,s]=kt(e.heading),a=e.sog*.514444;for(const[o,l,c,h,u]of t)if(Math.random()<n*(4+a*5)*h){const f=-u*(.4+Math.random()*1.4);this.#e(o+Ht.x,l+.08,c+Ht.z,i*a*.5-s*f,.6+Math.random()*(.8+a*.22),s*a*.5+i*f,.25+Math.random()*.4,.6+Math.random()*.4,Math.random()<.2)}}burst(t,e,n){const i=Math.round(190*n);for(let s=0;s<i;s++){const a=s%2?1:-1,o=2.2+Math.random()*3.2,l=2.1*Math.sqrt(Math.max(.02,1-(o/6)**2.4));this.#t(t,e+.15,o,a*l,2+Math.random()*4*n,(2+Math.random()*3.4)*n+.8,.5+Math.random()*.5,1.2,Math.random()<.28)}}update(t,e,n,i,s,a,o,l=null){const c=this.uniforms;c.uScale.value=a*1.3,c.uLight.value.copy(s.sky),c.uSunLight.value.copy(s.sun),c.uSunDir.value.copy(o);const h=t.speed,u=-Math.sign(t.awa||1);for(this.carry+=i*Math.max(0,h-4.5)**1.5*9;this.carry>1;){this.carry--;const p=Math.random()<.68?u:-u,v=Math.random();if(h>11&&v<.4)this.#t(t,e+.05,-6.1,p*Math.random()*1.9,.7,.9+h*.07,.35+h*.018,.7,Math.random()<.4);else{const g=4.6-Math.random()**1.4*5.5,m=2.2*Math.sqrt(Math.max(.03,1-Math.max(0,g/6)**2.4));this.#t(t,e+.05,g,p*(m+.1),.7+h*.11,.5+h*.085,.16+h*.016,.55,Math.random()<.18)}}const f=this.position.array,d=this.info.array;this.drops.forEach((p,v)=>{if(p.life>0){const m=p.kind>1,M=m?2.6:.9;p.life-=i,p.vy-=(m?2.4:9.2)*i;const _=m?1+Math.sin(v*7.7)*.55:1;p.vx+=(n.x*.7*_-p.vx)*i*M,p.vz+=(n.y*.7*_-p.vz)*i*M,p.x+=p.vx*i,p.y+=p.vy*i,p.z+=p.vz*i,l&&p.vy<0&&p.y<e+3.4&&Math.abs(p.x-t.x)<7&&Math.abs(p.z-t.z)<7&&l.catch(p.x-Ht.x,p.y,p.z-Ht.z,p.s)&&(p.life=0)}const g=Math.max(0,p.life/p.max);f[v*3]=p.x-Ht.x,f[v*3+1]=g?p.y:-99,f[v*3+2]=p.z-Ht.z,d[v*4]=(p.kind>1?.2:1)*Math.min(1,g*2.2),d[v*4+1]=p.s*(p.kind>1?2:1)*(2.4-g*1.4),d[v*4+2]=p.kind,d[v*4+3]=p.turn}),this.position.needsUpdate=this.info.needsUpdate=!0}}class c1{constructor(t){this.n=130,this.list=Array.from({length:this.n},()=>({x:0,z:0,h:0,t:9,life:0,len:5,a:0,dx:0,dz:1}));const e=new Float32Array(this.n*4*2),n=[];for(let a=0;a<this.n;a++)e.set([0,-1,0,1,1,1,1,-1],a*8),n.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);const i=new _e,s=a=>new fe(new Float32Array(this.n*4*a),a).setUsage(Bn);this.position=s(3),this.info=s(4),i.setAttribute("position",this.position),i.setAttribute("info",this.info),i.setAttribute("corner",new fe(e,2)),i.setIndex(n),this.uniforms={uLight:{value:new Mt}},this.mesh=new ie(i,new we({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:He,vertexShader:`attribute vec4 info; attribute vec2 corner; varying vec2 vC; varying float vA;
        void main() {
          vec3 dir = vec3(info.x, 0.0, info.y), p = position + dir * corner.x * info.z;
          vec3 side = normalize(cross(dir, cameraPosition - p)); float d = distance(p, cameraPosition);
          vC = corner; vA = info.w * smoothstep(3.0, 14.0, d) * (1.0 - smoothstep(170.0, 260.0, d));
          gl_Position = projectionMatrix * viewMatrix * vec4(p + side * corner.y * (0.22 + info.z * 0.05 + d * 0.0012), 1.0);
        }`,fragmentShader:`varying vec2 vC; varying float vA; uniform vec3 uLight;
        void main() { float a = vA * smoothstep(0.0, 0.5, vC.x) * smoothstep(1.0, 0.5, vC.x) * pow(1.0 - vC.y * vC.y, 2.0); gl_FragColor = vec4(uLight, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,t.add(this.mesh)}update(t,e,n){const{wind:i,player:s,sea:a}=t,o=this.position.array,l=this.info.array,c=j((i.gust-i.tws)/5,0,1);this.uniforms.uLight.value.copy(n.sun).multiplyScalar(.43).add(n.sky).multiplyScalar(.3),this.list.forEach((h,u)=>{if(h.t+=e,h.t>h.life&&e>0){const[p,v]=kt(i.twd);h.a=0,h.t=0,h.life=.4+Math.random()*.5;for(let g=0;g<3;g++){const m=-50+Math.random()*230,M=(Math.random()-.5)*220,_=s.x+p*m-v*M,x=s.z+v*m+p*M,S=i.at(_,x),y=j((S.gust-.22)/.45,0,1)*c;if(y<.05)continue;const[E,R]=kt(S.twd+180),w=S.tws*.514444;Object.assign(h,{x:_,z:x,dx:E,dz:R,v:w,h:.35+Math.random()**2*2.4,len:7+w*1.6*Math.random(),life:1.3+Math.random()*1.2,a:y*j(S.tws/16,.4,1.5)*.15});break}}h.a&&(h.x+=h.dx*h.v*e,h.z+=h.dz*h.v*e);const f=h.a?h.a*Math.sin(Math.PI*j(h.t/h.life,0,1)):0,d=f>.004?Math.max(0,a.displacement(h.x,h.z).y)+h.h:-50;for(let p=0;p<4;p++){const v=u*4+p;o[v*3]=h.x-Ht.x,o[v*3+1]=d,o[v*3+2]=h.z-Ht.z,l[v*4]=h.dx,l[v*4+1]=h.dz,l[v*4+2]=h.len,l[v*4+3]=f}}),this.position.needsUpdate=this.info.needsUpdate=!0}}class h1{constructor(t){this.n=90,this.lanes=Array.from({length:this.n},(n,i)=>({y:2.2+i*.618%1*15,lane:i*.377%1*2-1,t:Math.random()})),this.position=new fe(new Float32Array(this.n*12*3),3).setUsage(Bn);const e=new _e().setAttribute("position",this.position);this.lines=new yo(e,new Ks({color:12580095,transparent:!0,opacity:.6,depthWrite:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,t.add(this.lines)}set visible(t){this.lines.visible=t}get visible(){return this.lines.visible}update(t,e){if(!this.visible)return;const n=Vt(t.awa),i=Math.sin(n),s=-Math.cos(n),a=Math.sign(t.awa||1),o=Vt(j(t.mainSheet,4,80)),l=Math.sin(o)*a,c=-Math.cos(o),h=this.position.array,u=18;let f=0;for(const d of this.lanes){d.t=(d.t+e*t.aws*.514444/u)%1;const p=v=>{const g=(v-.5)*u,m=d.lane*5.5;let M=i*g+s*m,_=s*g-i*m;const x=Math.max(0,1-Math.hypot(M,_+1)/5.5),S=x*2.4;return M+=(l-i)*S*v*1.3,_+=(c-s)*S*v*1.3,[M,d.y,_]};for(let v=0;v<6;v++){const g=d.t+v*.012,m=g+.012;h.set(p(g),f),h.set(p(m),f+3),f+=6}}this.position.needsUpdate=!0}}const Oa=130,ml="uniform vec3 uMap; vec4 onMap(vec2 p) { return vec4((p - uMap.xy) * 2.0 * uMap.z, 0.0, 1.0); }",gl={transparent:!0,depthTest:!1,depthWrite:!1,side:He,blending:Jd,blendSrc:Hl,blendDst:Hl,blendEquation:vi},u1=`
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
}`,d1=`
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
}`,f1=`
varying vec2 vQ; varying vec4 vRing; // raggio, forza, età, ampiezza del riquadro
void main() {
  float r = length(vQ) * vRing.w, p = vRing.y, t = vRing.z;
  if (t < 0.0) { float gap = r - vRing.x; gl_FragColor = vec4(p * exp(-abs(gap - 0.12) * 3.2), p * 0.4 * exp(-max(gap, 0.0) * 2.0), p * 0.05 * cos(gap * 5.0) * exp(-max(gap, 0.0) * 0.9) * step(0.0, gap), 0.0); return; }
  float front = vRing.x + 1.9 * t, band = exp(-pow((r - front) / (0.7 + 0.45 * t), 2.0)), die = exp(-t * 0.75);
  gl_FragColor = vec4(p * exp(-t * 1.5) * (1.0 - smoothstep(vRing.x * 0.7, vRing.x + 0.9 + t, r)), p * exp(-t * 0.9) * exp(-r * 0.5) * 0.8, p * 0.22 * band * cos((r - front) * 4.2) * die, 0.0);
}`,vl=24;class p1{constructor(){this.points=[];const t=Oa*2,e=[];this.position=new fe(new Float32Array(t*3),3).setUsage(Bn),this.info=new fe(new Float32Array(t*4),4).setUsage(Bn);for(let n=0;n<Oa-1;n++){const i=n*2;e.push(i,i+1,i+2,i+1,i+3,i+2)}this.geometry=new _e,this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("info",this.info),this.geometry.setIndex(e)}update(t,e,n=!0){const[i,s]=kt(t.heading),a=Math.max(0,t.speed)*.5144,o={x:t.x-i*5.7,z:t.z-s*5.7,dx:-s,dz:i,v:a,time:e},l=this.points[0],c=l?Math.hypot(o.x-l.x,o.z-l.z):1/0;if((c>60||l&&e<l.time)&&(this.points.length=0),c>1.5+a*.14&&(this.points.unshift(o),this.points.length>Oa-1&&this.points.pop()),!n)return;const h=this.position.array,u=this.info.array,f=this.points.length;let d=0,p=o;for(let v=0;v<Oa;v++){const g=v===0?o:this.points[Math.min(v,f)-1]??o;d+=Math.hypot(g.x-p.x,g.z-p.z),p=g;const m=4.5+d*.42,M=e-g.time;for(const _ of[0,1]){const x=v*2+_,S=_?m:-m;h[x*3]=g.x-Ht.x+g.dx*S,h[x*3+1]=0,h[x*3+2]=g.z-Ht.z+g.dz*S,u[x*4]=M,u[x*4+1]=S,u[x*4+2]=g.v*(v>0&&v>=f?0:1),u[x*4+3]=d}}this.position.needsUpdate=this.info.needsUpdate=!0}}class m1{constructor(t,e){this.renderer=t,this.scene=new ro,this.camera=new xo,this.spans=[112,900],this.uMap={value:new I(0,0,1)},this.wakeMaterial=new we({...gl,uniforms:{uMap:this.uMap,uDetail:{value:e}},fragmentShader:u1,vertexShader:`${ml} attribute vec4 info; varying vec4 vInfo; void main() { vInfo = info; gl_Position = onMap(position.xz); }`}),this.hullMaterial=new we({...gl,uniforms:{uMap:this.uMap},fragmentShader:d1,vertexShader:`${ml} attribute vec4 place; attribute vec3 state; varying vec2 vQ; varying vec3 vState;
        void main() { vQ = position.xz * vec2(8.0, 11.0); vState = state; vec2 f = place.zw; gl_Position = onMap(place.xy + f * vQ.y + vec2(f.y, -f.x) * vQ.x); }`}),this.ringMaterial=new we({...gl,uniforms:{uMap:this.uMap},fragmentShader:f1,vertexShader:`${ml} attribute vec3 spot; attribute vec4 ring; varying vec2 vQ; varying vec4 vRing;
        void main() { vQ = position.xz; vRing = ring; gl_Position = onMap(spot.xy + position.xz * ring.w); }`});const n=new Cu;n.setAttribute("position",new be([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),n.setIndex([0,1,2,0,2,3]),this.spot=new Xi(new Float32Array(vl*3),3),this.ring=new Xi(new Float32Array(vl*4),4),n.setAttribute("spot",this.spot),n.setAttribute("ring",this.ring),this.rings=new ie(n,this.ringMaterial),this.rings.frustumCulled=!1,this.scene.add(this.rings),this.ripples=[],this.uniforms={uFoamNear:{value:null},uFoamFar:{value:null},uNear:{value:new I},uFar:{value:new I}},this.trails=[],this.setQuality("media")}setQuality(t){const e={bassa:512,media:768,alta:1024,ultra:2048}[t];e!==this.size&&(this.size=e,this.targets?.forEach(n=>n.dispose()),this.targets=this.spans.map(()=>new $e(e,e,{type:sn,depthBuffer:!1,minFilter:Ie,magFilter:Ie})),this.uniforms.uFoamNear.value=this.targets[0].texture,this.uniforms.uFoamFar.value=this.targets[1].texture)}setBoats(t){this.clearBoats(),this.trails=Array.from({length:t},()=>new p1),this.meshes=this.trails.map(n=>{const i=new ie(n.geometry,this.wakeMaterial);return i.frustumCulled=!1,this.scene.add(i),i});const e=new Cu;e.setAttribute("position",new be([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,1,2,0,2,3]),this.place=new Xi(new Float32Array(t*4),4),this.state=new Xi(new Float32Array(t*3),3),e.setAttribute("place",this.place),e.setAttribute("state",this.state),e.instanceCount=t,this.hulls=new ie(e,this.hullMaterial),this.hulls.frustumCulled=!1,this.scene.add(this.hulls),this.splash=new Float32Array(t)}clearBoats(){this.meshes?.forEach(t=>{this.scene.remove(t),t.geometry.dispose()}),this.hulls&&(this.scene.remove(this.hulls),this.hulls.geometry.dispose())}slam(t,e){this.splash[t]=Math.min(1,this.splash[t]+e)}ripple(t,e,n,i=.6){this.ripples.push({x:t,z:e,power:Math.min(1,n),radius:i,age:0}),this.ripples.length>12&&this.ripples.shift()}#t(t,e,n){let i=0;const s=(a,o,l,c,h,u)=>{i>=vl||(this.spot.setXYZ(i,a-Ht.x,o-Ht.z,0),this.ring.setXYZW(i++,l,c,h,u))};this.ripples=this.ripples.filter(a=>(a.age+=n)<5);for(const a of this.ripples)s(a.x,a.z,a.radius,a.power,a.age,a.radius+4+a.age*2.6);for(const a of t)Math.abs(a.x-e.x)>440||Math.abs(a.z-e.z)>440||s(a.x,a.z,a.radius,Math.min(.9,.22+Math.abs(a.vy)*.35+Math.hypot(a.water.ux-a.vx,a.water.uz-a.vz)*.35+a.knock),-1,a.radius+3);this.rings.geometry.instanceCount=i,this.rings.visible=i>0,this.spot.needsUpdate=this.ring.needsUpdate=!0}update(t,e,n,i,s=[],a=!0){this.#t(s,i,n),t.forEach(({boat:p},v)=>{const g=Math.max(Math.abs(p.x-i.x),Math.abs(p.z-i.z)),m=g<520;this.trails[v].update(p,e,m&&(a||g<90)),this.meshes[v].visible=m;const[M,_]=kt(p.heading);this.splash[v]*=Math.exp(-n*1.3),this.place.setXYZW(v,p.x-Ht.x,p.z-Ht.z,M,_),this.state.setXYZ(v,Math.max(0,p.speed)*.5144,j(p.heel*Math.PI/180,-.6,.6),this.splash[v])}),this.place.needsUpdate=this.state.needsUpdate=!0;const o=this.renderer,l=o.getRenderTarget(),c=o.autoClear,h=o.getClearColor(new Mt),u=o.getClearAlpha(),[f,d]=kt(i.heading);o.autoClear=!0,o.setClearColor(0,0),this.targets.forEach((p,v)=>{if(v&&!a)return;const g=this.spans[v],m=g/this.size,M=v?0:26,_=(S,y)=>Math.round((S+y)/m)*m-y,x=v?this.uniforms.uFar.value:this.uniforms.uNear.value;x.set(_(i.x-Ht.x-f*M,Ht.x),_(i.z-Ht.z-d*M,Ht.z),1/g),this.uMap.value.copy(x),o.setRenderTarget(p),o.render(this.scene,this.camera)}),o.setRenderTarget(l),o.autoClear=c,o.setClearColor(h,u)}}function g1(r,t="#f0c22e",e="#14202a"){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,128),i.fillStyle=e,i.font='700 92px "Barlow Condensed", Arial, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(r,64,68),i.fillText(r,192,68);const s=new Qi(n);return s.colorSpace=Re,s}function rd(r,t){const e=new Je,n=new ie(new Zi(1.15,1.4,2.9,28,1),[new Qe({map:g1(r,t),roughness:.55}),new Qe({color:t,roughness:.55}),new Qe({color:t,roughness:.55})]);n.position.y=1.15,n.castShadow=!0;const i=new ie(new hh(1.35,.28,10,28),new Qe({color:1844782,roughness:.7}));i.rotation.x=Math.PI/2,i.position.y=.05;const s=new ie(new Mo(.16,10,8),new ni({color:16771488}));return s.position.y=2.8,e.add(n,i,s),e}function v1(){const r=new Je,t=(c,h=.5)=>new Qe({color:c,roughness:h}),e=new Bf;e.moveTo(-1.5,-4.6),e.lineTo(1.5,-4.6),e.lineTo(1.6,1.2),e.quadraticCurveTo(1.3,3.9,0,5),e.quadraticCurveTo(-1.3,3.9,-1.6,1.2);const n=new ie(new lo(e,{depth:1.5,bevelEnabled:!1}),t(15987954,.35));n.rotation.x=-Math.PI/2,n.position.y=-.45;const i=new ie(new lo(e,{depth:.2,bevelEnabled:!1}),t(1924230));i.rotation.x=-Math.PI/2,i.position.y=.62,i.scale.set(1.012,1.008,1);const s=new ie(new Ki(2.1,1.35,2.9),t(16316662,.4));s.position.set(0,1.7,-.3);const a=new ie(new Ki(2.14,.55,2.94),t(1319468,.1));a.position.set(0,1.9,-.3);const o=new ie(new Zi(.035,.045,5,8),t(13160144));o.position.set(0,4.6,-1),r.add(n,i,s,a,o),r.traverse(c=>{c.isMesh&&(c.castShadow=!0)});const l=new ie(new Ti(1.5,1,8,1),new Qe({color:15234107,side:He,roughness:.8}));return l.geometry.translate(.75,0,0),l.position.set(0,6.4,-1),r.add(l),r.userData.flag=l,r}function x1(r){const t=document.createElement("canvas");t.width=192,t.height=128,r(t.getContext("2d"));const e=new Qi(t);e.colorSpace=Re;const n=new ie(new Ti(1.8,1.2,8,1),new Qe({map:e,side:He,roughness:.8}));return n.geometry.translate(.9,0,0),n.castShadow=!0,n}const _1=r=>{r.fillStyle="#f5f6f4",r.fillRect(0,0,192,128),r.fillStyle="#14324a",r.fillRect(0,0,192,14),r.fillRect(0,114,192,14),r.font='700 92px "Barlow Condensed", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("40",96,68)},y1=r=>{r.fillStyle="#1746a0",r.fillRect(0,0,192,128),r.fillStyle="#f5f6f4",r.fillRect(62,40,68,48)};class M1{constructor(t,e){const{course:n,free:i}=e;this.group=new Je,t.add(this.group),this.scene=t,this.items=[],this.q=new Vn,this.axis=new I;const s=(a,o)=>(a.traverse(l=>l.layers.enable(To)),a.userData.size=1,this.group.add(a),this.items.push({object:a,body:o}),a);if(!i){n.marks.forEach((f,d)=>s(rd(String(d+1),"#f07a2a"),e.floats[d]));const[a,o]=e.floats.slice(-2);s(rd("P","#f0c22e"),a).userData.size=.8,this.committee=s(v1(),o);const l=new ie(new Zi(.025,.025,3,6),new Qe({color:13160144,roughness:.4}));l.rotation.z=Math.PI/2,l.position.set(0,5.7,-1),this.committee.add(l),this.signals=[[_1,1.35,300,0],[y1,-1.35,240,60]].map(([f,d,p,v])=>{const g=x1(f);return g.position.set(d,2.2,-1),g.visible=!1,this.committee.add(g),{flag:g,up:p,down:v}});const{pin:c,committee:h}=n.line,u=new _e;u.setAttribute("position",new fe(new Float32Array(183),3)),this.line=new yo(u,new Ks({color:16766826,transparent:!0,opacity:.85})),this.line.frustumCulled=!1,this.lineEnds=[c,h],this.group.add(this.line)}this.beam=new ie(new Zi(.3,.8,60,12,1,!0),new we({transparent:!0,depthWrite:!1,side:He,uniforms:{uColor:{value:new Mt(16760937)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 0.34 * (1.0 - vUv.y)); }"})),this.beam.renderOrder=4,t.add(this.beam)}update(t,e,n,i){for(const{object:s,body:a}of this.items){s.position.set(a.x-Ht.x,a.y,a.z-Ht.z);const o=Math.hypot(a.tiltX,a.tiltZ),l=a.heavy?Math.PI-n*Math.PI/180:0;s.quaternion.setFromAxisAngle(this.axis.set(a.tiltZ/(o||1),0,-a.tiltX/(o||1)),o).multiply(this.q.setFromAxisAngle(this.axis.set(0,1,0),l-a.yaw));const c=a.heavy?0:a.knock*.1*Math.cos(i*17),h=s.userData.size;s.scale.set(h*(1+c),h*(1-c*.8),h*(1-c*.4))}if(this.committee){const s=this.committee.userData.flag,a=s.geometry.attributes.position;s.rotation.y=Math.PI/2;for(let u=0;u<a.count;u++)a.setZ(u,Math.sin(a.getX(u)*3-i*9)*.12*a.getX(u));a.needsUpdate=!0;const o=-t.race.clock;for(const u of this.signals){const f=o<=u.up&&o>u.down;if(u.h=u.h??(f?1:0),u.h+=((f?1:0)-u.h)*.06,u.flag.visible=u.h>.02,!u.flag.visible)continue;u.flag.position.y=2.2+2.8*u.h,u.flag.rotation.y=Math.PI/2;const d=u.flag.geometry.attributes.position;for(let p=0;p<d.count;p++)d.setZ(p,Math.sin(d.getX(p)*2.8-i*8+u.up)*.13*d.getX(p));d.needsUpdate=!0}const[l,c]=this.lineEnds,h=this.line.geometry.attributes.position;for(let u=0;u<60;u++){const f=(Math.floor(u/2)+(u%2?.6:0))/30,d=l.x+(c.x-l.x)*f,p=l.z+(c.z-l.z)*f;h.setXYZ(u,d-Ht.x,t.sea.heightAt(d,p)+.15,p-Ht.z)}h.setXYZ(60,0,-50,0),h.needsUpdate=!0,this.line.geometry.setDrawRange(0,60)}this.beam.visible=!!e,e&&this.beam.position.set(e.x-Ht.x,30,e.z-Ht.z)}dispose(){this.scene.remove(this.group,this.beam),this.group.traverse(t=>{t.geometry?.dispose(),[].concat(t.material??[]).forEach(e=>{e.map?.dispose(),e.dispose()})}),this.beam.geometry.dispose(),this.beam.material.dispose()}}const ho=6,S1=160,xl={bassa:1.075,media:1.055,alta:1.042,ultra:1.032},ad={bassa:11,media:13,alta:18,ultra:18},w1={bassa:128,media:192,alta:256,ultra:336},pp=`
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
}`,b1=`
${hp}
${pp}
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
}`,T1=`
precision highp float;
#include <packing>
${hp}
${vh}
${pp}
uniform sampler2D uDetail, uGust, uShadow, uMirror;
uniform mat4 uShadowMatrix, uMirrorMatrix;
uniform vec4 uGustMap; // asse sottovento e spostamento della mappa
uniform vec4 uLag[WAVES];
uniform vec2 uShape[WAVES]; // numero d'onda e peso nella piega della cresta
uniform vec2 uWindDir, uCenter;
uniform vec3 uFoam; // soglia di frangimento, morbidezza, strisce
uniform vec3 uSkyLight;
uniform float uTime, uWind, uGustSpread, uPuff, uPixel, uVariance, uHaze, uHasShadow, uHasMirror;
uniform mat4 uBoats[${ho}]; // dal mondo agli assi di ogni barca
uniform int uHulls;                // quante sono abbastanza vicine da contare
uniform float uReach;              // distanza della più lontana fra queste
varying vec3 vPos; varying vec2 vBase;

/** Vero se il punto cade dentro uno scafo: lì l'acqua non c'è, nemmeno con la barca sbandata. */
bool insideHull(vec3 p) {
  for (int i = 0; i < ${ho}; i++) {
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
  float g = texture2D(uGust, cell / ${Si.toFixed(1)}).r * 2.0 - 1.0;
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
}`;function E1(r,t,e=1.2,n=9e3){const i=[0];for(let l=e;l<n;l*=r)i.push(l);i.push(n);const s=[],a=[];for(const l of i)for(let c=0;c<t;c++){const h=c/t*Math.PI*2;s.push(Math.sin(h)*l,0,Math.cos(h)*l)}for(let l=0;l<i.length-1;l++)for(let c=0;c<t;c++){const h=l*t+c,u=l*t+(c+1)%t,f=h+t,d=u+t;a.push(h,f,u,u,f,d)}const o=new _e;return o.setAttribute("position",new be(s,3)),o.setIndex(a),o}const od=new Bt().makeTranslation(1e5,0,0);class A1{constructor(t,e,n,i,s){this.sky=e,this.uniforms={...br,...e.shared,...s.uniforms,uSkyLight:{value:e.light.sky},uDetail:{value:n},uGust:{value:i},uGustMap:{value:new ne},uWindDir:{value:new nt(1,0)},uFoam:{value:new I(1,.1,0)},uTime:{value:0},uWind:{value:10},uGustSpread:{value:3},uPuff:{value:0},uPixel:{value:.001},uVariance:{value:.01},uHaze:{value:1e-4},uCenter:{value:new nt},uGrowth:{value:xl.media},uShadow:{value:null},uShadowMatrix:{value:new Bt},uHasShadow:{value:0},uHulls:{value:0},uReach:{value:0},uBoats:{value:Array.from({length:ho},()=>od.clone())},uMirror:{value:null},uMirrorMatrix:{value:new Bt},uHasMirror:{value:0}},this.material=new we({uniforms:this.uniforms,vertexShader:b1,fragmentShader:T1,defines:{LIT_WAVES:ad.media,BOAT_SHADOW:1,HULL_WAVES:1,HULL_RANGE:"150.0",MIRROR:1,FINE_WATER:1}}),this.mesh=new ie(new _e,this.material),this.mesh.frustumCulled=!1,t.add(this.mesh),this.setQuality("media")}setQuality(t,e=!1){if(t===this.quality&&e===this.screen)return;this.quality=t,this.screen=e,this.mesh.geometry.dispose(),this.mesh.geometry=E1(xl[t],w1[t]),this.uniforms.uGrowth.value=xl[t];const n=t==="bassa";Object.assign(this.material.defines,{LIT_WAVES:ad[t],BOAT_SHADOW:n?0:1,HULL_WAVES:n?0:1,HULL_RANGE:t==="media"?"150.0":"260.0",MIRROR:n?0:e?2:1,FINE_WATER:{bassa:0,media:1}[t]??2}),this.material.needsUpdate=!0}update(t,e,n,i,s,a){const o=this.uniforms,{sea:l,wind:c}=t;o.uCenter.value.set(e.x,e.z),o.uTime.value=t.time%4e3,o.uWind.value=c.tws,o.uGustSpread.value=c.gust-c.tws,o.uPuff.value=j((c.gust-c.tws)/Math.max(4,c.tws*.28),0,1),o.uPixel.value=2*Math.tan(i.fov*Math.PI/360)/Math.max(1,s),o.uHaze.value=1/Le(17e3,2600,$i(.55,1,this.sky.cover));const[h,u]=c.axis,f=c.toMap(Ht.x,Ht.z),d=R=>(-R%Si+Si)%Si;o.uGustMap.value.set(h,u,d(f[0]),d(f[1])),o.uWindDir.value.copy(n).normalize();const p=j(LM(c.tws)*1.1*j(l.hs/Math.max(.05,t.base.hs),.2,2),1e-5,.3),v=Math.sqrt(-2*Math.log(p)),g=v-(2.30753+.27061*v)/(1+.99229*v+.04481*v*v),m=this.material.defines.LIT_WAVES,M=l.foldDeviation(m)*l.gain;o.uFoam.value.set(g*M,Math.max(.01,M*.45),j((c.tws-25)/15,0,1)),o.uVariance.value=l.waves.slice(0,m).reduce((R,w)=>R+(w.k*w.a*l.gain)**2/2,0);let _=0,x=0;const S=a.length>1?[...a].sort((R,w)=>R.range-w.range):a;for(let R=0;R<ho;R++){const w=o.uBoats.value[R],b=S[R];b&&b.range<S1?(b.root.updateMatrix(),w.copy(b.root.matrix).invert(),_=R+1,x=Math.max(x,b.range+14)):w.copy(od)}o.uHulls.value=_,o.uReach.value=x;const{shadow:y,castShadow:E}=this.sky.sun;o.uHasShadow.value=E&&y.map&&this.sky.cover<.8?1:0,y.map&&(o.uShadow.value=y.map.texture,o.uShadowMatrix.value.copy(y.matrix))}}const xh=(r,t,e)=>(r.onBeforeCompile=n=>{e(n)},r.customProgramCacheKey=()=>t,r),_h={value:.001};function Fc(r,t=null){const e=!!t,n=r.name==="accent",i=r.name==="nonskid",s=r.name==="wire",a=r.name==="suit"||r.name==="matte",o=r.name==="carbon";s&&(r.transparent=!0,r.depthWrite=!1);const l=r.userData.air={uAir:{value:new I}};return xh(r,`boat-${i}-${s}-${a}-${o}-${e}-${n}-${r.name==="hull"}`,c=>{c.uniforms.uPixelSize=_h,n&&Object.assign(c.uniforms,l),e&&(Object.assign(c.uniforms,t),C1(c,r.name==="hull")),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;
${n?"uniform vec3 uAir;":""}${s?"uniform float uPixelSize; varying float vThin;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal = position;
${n?R1:""}${s?`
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
        reflectedLight.directDiffuse *= 0.55 + 0.45 * smoothstep(0.1, 0.7, boatLight);`)})}const R1=`
  if (position.y > 18.9) {
    float c = cos(uAir.x), s = sin(uAir.x); vec2 q = vec2(position.x, position.z - 1.30);
    transformed.xz = vec2(q.x * c + q.y * s, -q.x * s + q.y * c) + vec2(0.0, 1.30);
  } else if (position.y > 2.4 && position.z < -5.82) {
    float d = -5.83 - position.z, a = uAir.x + 3.14159, k = clamp(uAir.y * 0.09, 0.0, 1.0);
    transformed.xz = vec2(position.x, -5.83) + vec2(sin(a), cos(a)) * d * mix(0.5, 1.0, k);
    transformed.xz += vec2(cos(a), -sin(a)) * sin(d * 16.0 - uAir.z * (6.0 + uAir.y * 0.9)) * d * 0.28;
    transformed.y -= d * (1.0 - k) * 0.8;
  }`;function C1(r,t){r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
      normal = normalize(normal + (viewMatrix * vec4(seaRipple.x, 0.0, seaRipple.y, 0.0)).xyz * 1.4);`)}function P1(r,t){return xh(r,`sail-${t}`,e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
      #endif`)})}function L1(r,t){return xh(r,`rope-${t}`,e=>{e.uniforms.uPixelSize=_h,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uPixelSize;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz);
        transformed += normal * max(0.0, away * uPixelSize * 0.62 - ${t.toFixed(4)});`)})}const ld=40,cd=[1,.88,.77,.68,.6];class I1{constructor(){this.last=0,this.level=0,this.ceiling=0,this.good=0,this.poor=0,this.times=[],this.clock=0}get scale(){return cd[this.level]}due(t,e){const n=t-this.last;return e<=0||n<1e3/e-3?0:(this.last=t,n/1e3)}reset(){this.times.length=0,this.good=this.poor=0}judge(t,e){if(this.clock+=t,t>.5)return this.times.length=0,null;if(this.times.push(t),this.times.length<ld)return null;const n=[...this.times].sort((s,a)=>s-a)[Math.floor(ld*.6)]*e;if(this.times.length=0,n>1.28)return this.good=0,this.level<cd.length-1?(this.level++,this.ceiling=this.level,this.raised=this.clock,"scala"):++this.poor>=3?(this.poor=0,"meno"):null;this.poor=0,this.good++;const i=this.level<=this.ceiling&&this.clock-(this.raised??-1e9)<90?40:8;return this.level>0&&this.good>=i?(this.good=0,this.level--,"scala"):null}}function hd(r,t){if(t===mm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Ac||t===gf){let e=r.getIndex();if(e===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Ac)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class D1 extends Qs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new O1(e)}),this.register(function(e){return new k1(e)}),this.register(function(e){return new Y1(e)}),this.register(function(e){return new j1(e)}),this.register(function(e){return new K1(e)}),this.register(function(e){return new H1(e)}),this.register(function(e){return new V1(e)}),this.register(function(e){return new G1(e)}),this.register(function(e){return new W1(e)}),this.register(function(e){return new z1(e)}),this.register(function(e){return new X1(e)}),this.register(function(e){return new B1(e)}),this.register(function(e){return new $1(e)}),this.register(function(e){return new q1(e)}),this.register(function(e){return new U1(e)}),this.register(function(e){return new Z1(e)}),this.register(function(e){return new J1(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ir.extractUrlBase(t);a=Ir.resolveURL(c,this.path)}else a=Ir.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new $f(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===mp){try{a[ee.KHR_BINARY_GLTF]=new Q1(t)}catch(u){i&&i(u);return}s=JSON.parse(a[ee.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new dS(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case ee.KHR_MATERIALS_UNLIT:a[u]=new F1;break;case ee.KHR_DRACO_MESH_COMPRESSION:a[u]=new tS(s,this.dracoLoader);break;case ee.KHR_TEXTURE_TRANSFORM:a[u]=new eS;break;case ee.KHR_MESH_QUANTIZATION:a[u]=new nS;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function N1(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const ee={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class U1{constructor(t){this.parser=t,this.name=ee.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new Mt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],en);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Yf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Dc(h),c.distance=u;break;case"spot":c=new bg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Dn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}}class F1{constructor(){this.name=ee.KHR_MATERIALS_UNLIT}getMaterialType(){return ni}extendParams(t,e,n){const i=[];t.color=new Mt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],en),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Re))}return Promise.all(i)}}class z1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class O1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new nt(o,o)}return Promise.all(s)}}class k1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class B1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class H1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Mt(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],en)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Re)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class V1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class G1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Mt().setRGB(o[0],o[1],o[2],en),Promise.all(s)}}class W1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class X1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Mt().setRGB(o[0],o[1],o[2],en),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,Re)),Promise.all(s)}}class q1{constructor(t){this.parser=t,this.name=ee.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class $1{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Y1{constructor(t){this.parser=t,this.name=ee.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class j1{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}}class K1{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}}class Z1{constructor(t){this.name=ee.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class J1{constructor(t){this.name=ee.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==gn.TRIANGLES&&c.mode!==gn.TRIANGLE_STRIP&&c.mode!==gn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const v=new Bt,g=new I,m=new Vn,M=new I(1,1,1),_=new S0(p.geometry,p.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&M.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,v.compose(g,m,M));for(const x in l)if(x==="_COLOR_0"){const S=l[x];_.instanceColor=new Xi(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&p.geometry.setAttribute(x,l[x]);Te.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const mp="glTF",gr=12,ud={JSON:1313821514,BIN:5130562};class Q1{constructor(t){this.name=ee.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-gr,s=new DataView(t,gr);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===ud.JSON){const c=new Uint8Array(t,gr+a,o);this.content=n.decode(c)}else if(l===ud.BIN){const c=gr+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class tS{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ee.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=zc[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=zc[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Fs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(d)},o,c,en,f)})})}}class eS{constructor(){this.name=ee.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class nS{constructor(){this.name=ee.KHR_MESH_QUANTIZATION}}class gp extends ta{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,v=p-c,g=-2*d+3*f,m=d-f,M=1-g,_=m-f+u;for(let x=0;x!==o;x++){const S=a[v+x+o],y=a[v+x+l]*h,E=a[p+x+o],R=a[p+x]*h;s[x]=M*S+_*y+g*E+m*R}return s}}const iS=new Vn;class sS extends gp{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return iS.fromArray(s).normalize().toArray(s),s}}const gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Fs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dd={9728:tn,9729:Ie,9984:lf,9985:Xa,9986:yr,9987:xn},fd={33071:_i,33648:no,10497:oi},_l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Br},yl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aS(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),r.DefaultMaterial}function Ni(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Dn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function oS(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function lS(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cS(r){let t;const e=r.extensions&&r.extensions[ee.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ml(e.attributes):t=r.indices+":"+Ml(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Ml(r.targets[n]);return t}function Ml(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Oc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const uS=new Bt;class dS{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new N1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Sg(this.options.manager):this.textureLoader=new Ag(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $f(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ni(s,o,i),Dn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ee.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Ir.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=_l[i.type],o=Fs[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new fe(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=_l[i.type],c=Fs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(d&&d!==u){const m=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let _=e.cache.get(M);_||(v=new c(o,m*d,i.count*d/h),_=new Rf(v,d/h),e.cache.add(M,_)),g=new Xr(_,l,f%d/h,p)}else o===null?v=new c(i.count*l):v=new c(o,f,i.count*l),g=new fe(v,l,p);if(i.sparse!==void 0){const m=_l.SCALAR,M=Fs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new M(a[1],_,i.sparse.count*m),y=new c(a[2],x,i.sparse.count*l);o!==null&&(g=new fe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=S.length;E<R;E++){const w=S[E];if(g.setX(w,y[E*l]),l>=2&&g.setY(w,y[E*l+1]),l>=3&&g.setZ(w,y[E*l+2]),l>=4&&g.setW(w,y[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return h.magFilter=dd[f.magFilter]||Ie,h.minFilter=dd[f.minFilter]||xn,h.wrapS=fd[f.wrapS]||oi,h.wrapT=fd[f.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==Ie,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=i.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;e.isImageBitmapLoader===!0&&(p=function(v){const g=new Fe(v);g.needsUpdate=!0,f(g)}),e.load(Ir.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Dn(u,a),u.userData.mimeType=a.mimeType||hS(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ee.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ee.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[ee.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new If,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ks,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Qe}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},l=s.extensions||{},c=[];if(l[ee.KHR_MATERIALS_UNLIT]){const u=i[ee.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,e))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Mt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],en),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,Re)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=He);const h=s.alphaMode||yl.OPAQUE;if(h===yl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yl.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ni&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new nt(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==ni&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ni){const u=s.emissiveFactor;o.emissive=new Mt().setRGB(u[0],u[1],u[2],en)}return s.emissiveTexture!==void 0&&a!==ni&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,Re)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),Dn(u,s),e.associations.set(u,{materials:t}),s.extensions&&Ni(i,u,s),u})}createUniqueName(t){const e=ge.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ee.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return pd(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],h=cS(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ee.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=pd(new _e,c,e),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?aS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],g=a[d];let m;const M=c[d];if(g.mode===gn.TRIANGLES||g.mode===gn.TRIANGLE_STRIP||g.mode===gn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new _0(v,M):new ie(v,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===gn.TRIANGLE_STRIP?m.geometry=hd(m.geometry,gf):g.mode===gn.TRIANGLE_FAN&&(m.geometry=hd(m.geometry,Ac));else if(g.mode===gn.LINES)m=new yo(v,M);else if(g.mode===gn.LINE_STRIP)m=new _o(v,M);else if(g.mode===gn.LINE_LOOP)m=new E0(v,M);else if(g.mode===gn.POINTS)m=new Df(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&lS(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),Dn(m,s),g.extensions&&Ni(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&Ni(i,u[0],s),u[0];const f=new Je;s.extensions&&Ni(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new We(Vm.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new So(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Dn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new Bt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ah(o,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let _=0,x=f.length;_<x;_++){const S=f[_],y=d[_],E=p[_],R=v[_],w=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const b=n._createAnimationTracks(S,y,E,R,w);if(b)for(let C=0;C<b.length;C++)m.push(b[C])}const M=new mg(s,void 0,m);return Dn(M,i),M})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,uS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Lf:c.length>1?h=new Je:c.length===1?h=c[0]:h=new Te,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Dn(h,s),s.extensions&&Ni(n,h,s),s.matrix!==void 0){const u=new Bt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Je;n.name&&(s.name=i.createUniqueName(n.name)),Dn(s,n),n.extensions&&Ni(e,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Cn||f instanceof Fe)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,l=[];pi[s.path]===pi.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(pi[s.path]){case pi.weights:c=Gs;break;case pi.rotation:c=Ws;break;case pi.translation:case pi.scale:c=Xs;break;default:switch(n.itemSize){case 1:c=Gs;break;case 2:case 3:default:c=Xs;break}break}const h=i.interpolation!==void 0?rS[i.interpolation]:Hr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const p=new c(l[f]+"."+pi[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Oc(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ws?sS:gp;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fS(r,t,e){const n=t.attributes,i=new Gn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=Oc(Fs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=Oc(Fs[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Wn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function pd(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=zc[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return ae.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ae.workingColorSpace}" not supported.`),Dn(r,t),fS(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?oS(r,t.targets,e):r})}const pS=""+new URL("class40-BsCv9fbD.glb",import.meta.url).href,mS=[[-6.095,2.06],[-4.6,2.17],[-2.5,2.23],[-.5,2.235],[1.2,2.17],[2.6,2],[4.095,1.56],[5.1,1],[5.895,.222],[6.095,.05]],gS=[[-6.095,1.06],[-3,1.12],[0,1.21],[3,1.33],[6.095,1.45]],jr=r=>un(mS,r),kc=r=>un(gS,r),md=[-6.095,-4,-2,0,2,3.4,4.6,5.5,6.095],vS=[...[...md].reverse().map(r=>[jr(r),r]),...md.map(r=>[-jr(r),r])],vp=6.5;function Bc(r){const[t,e]=kt(r.heading);return vS.map(([n,i])=>[r.x+t*i-e*n,r.z+e*i+t*n])}function xp(r,t,e){let n=-1/0,i=0,s=0,a=1/0,o=0,l=0;for(let c=0;c<r.length;c++){const h=r[c],u=r[(c+1)%r.length],f=u[0]-h[0],d=u[1]-h[1],p=Math.hypot(f,d)||1e-9,v=d/p,g=-f/p,m=(t-h[0])*v+(e-h[1])*g;m>n&&(n=m,i=v,s=g);const M=j(((t-h[0])*f+(e-h[1])*d)/(p*p),0,1),_=h[0]+f*M,x=h[1]+d*M,S=Math.hypot(t-_,e-x);S<a&&(a=S,o=_,l=x)}return n<=0?{d:n,nx:i,nz:s}:{d:a,nx:(t-o)/(a||1),nz:(e-l)/(a||1)}}function xS(r,t){if(Math.hypot(r.x-t.x,r.z-t.z)>2*vp)return null;const e=Bc(r),n=Bc(t);let i=null;for(const[l,c,h]of[[e,n,1],[n,e,-1]])for(let u=0;u<l.length;u++){const f=l[u],d=l[(u+1)%l.length],p=Math.hypot(d[0]-f[0],d[1]-f[1]);if(p<1e-6)continue;const v=(d[1]-f[1])/p,g=-(d[0]-f[0])/p;let m=1/0;for(const M of c)m=Math.min(m,(M[0]-f[0])*v+(M[1]-f[1])*g);if(m>=0)return null;(!i||m>i.low)&&(i={low:m,nx:v*h,nz:g*h})}let s=0,a=0,o=0;for(const[l,c]of[[e,n],[n,e]])for(const h of c)xp(l,h[0],h[1]).d<.02&&(s+=h[0],a+=h[1],o++);return o||(s=(r.x+t.x)/2,a=(r.z+t.z)/2,o=1),{x:s/o,z:a/o,nx:i.nx,nz:i.nz,depth:-i.low}}const gd=.085;function Hc(r){const[e,n]=kt(r.heading+r.leeway),i=r.speed*re;return{x:r.x,z:r.z,im:1/5200,ii:1/(5200*12.19**2*gd),vx:e*i+r.pushX,vz:n*i+r.pushZ,w:Vt(r.yawRate),apply(s,a,o){const[l,c]=kt(r.heading),h=(s*l+a*c)/5200,u=s/5200-l*h,f=a/5200-c*h;r.speed=Math.max(0,r.speed+h/re),r.pushX+=u,r.pushZ+=f,r.yawRate=j(r.yawRate+Nn(o/(5200*12.19**2*gd)),-35,35),r.heelRate+=j(-(u*-c+f*l)*.35,-.6,.6)},move(s,a){r.x+=s,r.z+=a}}}function _p(r,t,e,n,i){const s=e.x-r.x,a=e.z-r.z,o=e.x-t.x,l=e.z-t.z,c=t.vx-t.w*l-r.vx+r.w*a,h=t.vz+t.w*o-r.vz-r.w*s,u=(y,E)=>{const R=s*E-a*y,w=o*E-l*y;return r.im+t.im+R*R*r.ii+w*w*t.ii},f=c*e.nx+h*e.nz,d=r.im+t.im,p=Math.max(0,e.depth-.01)*.7;if(r.move(-e.nx*p*(r.im/d),-e.nz*p*(r.im/d)),t.move(e.nx*p*(t.im/d),e.nz*p*(t.im/d)),f>=0)return 0;const v=-(1+(f<-.4?n:0))*f/u(e.nx,e.nz),g=-e.nz,m=e.nx,M=c*g+h*m,_=j(-M/u(g,m),-i*v,i*v),x=e.nx*v+g*_,S=e.nz*v+m*_;return r.apply(-x,-S,-(s*S-a*x)),t.apply(x,S,o*S-l*x),v}function _S(r,t){const e=xS(r,t);return e&&{...e,impulse:_p(Hc(r),Hc(t),e,.12,.18)}}class Sl{constructor(t,{radius:e=1.4,mass:n=520,slack:i=1.2,heavy:s=!1,mark:a=null}={}){Object.assign(this,{anchor:{x:t.x,z:t.z},x:t.x,z:t.z,radius:e,mass:n,slack:i,heavy:s,mark:a}),this.vx=this.vz=0,this.w=0,this.yaw=0,this.y=0,this.vy=0,this.tiltX=this.tiltZ=0,this.rateX=this.rateZ=0,this.knock=0,this.lastHit=-1e9,this.water={y:0,ux:0,uz:0}}step(t,e,n,i){const{water:s}=this,[a,o]=kt(n.dir),[l,c]=kt(i.twd+180);e.particle(this.x,this.z,s);const h=e.heightAt(this.x,this.z),u=this.radius,f=this.heavy?.5:2.2,d=.004*i.tws**2*re,p=this.x-this.anchor.x,v=this.z-this.anchor.z,g=Math.hypot(p,v),m=g>this.slack?(g-this.slack)*(this.heavy?.9:1.6)/g:0,M=s.ux+a*n.speed*re,_=s.uz+o*n.speed*re;if(this.vx+=((M-this.vx)*f+l*d*.4-p*m)*t,this.vz+=((_-this.vz)*f+c*d*.4-v*m)*t,g>this.slack){const b=(this.vx*p+this.vz*v)/g;if(b>0){const C=Math.min(1,t*1.5)*b/g;this.vx-=p*C,this.vz-=v*C}}this.x+=this.vx*t,this.z+=this.vz*t,this.vy+=((h-this.y)*(this.heavy?14:34)-this.vy*(this.heavy?4:5))*t,this.y+=this.vy*t;const x=(e.heightAt(this.x+u,this.z)-e.heightAt(this.x-u,this.z))/(2*u),S=(e.heightAt(this.x,this.z+u)-e.heightAt(this.x,this.z-u))/(2*u),y=this.heavy?5:11,E=this.heavy?1.6:1.5,R=-x*.8+l*d*.05+p*m*.12,w=-S*.8+c*d*.05+v*m*.12;this.rateX+=((R-this.tiltX)*y-this.rateX*E)*t,this.rateZ+=((w-this.tiltZ)*y-this.rateZ*E)*t,this.tiltX=j(this.tiltX+this.rateX*t,-1.2,1.2),this.tiltZ=j(this.tiltZ+this.rateZ*t,-1.2,1.2),this.w*=Math.exp(-t*(this.heavy?1.2:.5)),this.yaw+=this.w*t,this.knock*=Math.exp(-t*1.1)}collide(t){if(Math.hypot(t.x-this.x,t.z-this.z)>vp+this.radius)return null;const e=xp(Bc(t),this.x,this.z);if(e.d>this.radius)return null;const n={x:this.x-e.nx*Math.min(this.radius,Math.max(e.d,0)),z:this.z-e.nz*Math.min(this.radius,Math.max(e.d,0)),nx:e.nx,nz:e.nz,depth:this.radius-e.d},i=this,s={x:this.x,z:this.z,im:1/this.mass,ii:1/(.5*this.mass*this.radius**2),vx:this.vx,vz:this.vz,w:this.w,apply(o,l,c){i.vx+=o/i.mass,i.vz+=l/i.mass,i.w+=c/(.5*i.mass*i.radius**2);const h=i.heavy?.12:.55;i.rateX-=o/i.mass*h,i.rateZ-=l/i.mass*h},move(o,l){i.x+=o,i.z+=l}},a=_p(Hc(t),s,n,this.heavy?.1:.45,.25);return this.knock=Math.min(1,this.knock+a/2500),{...n,impulse:a}}}const Ne=20,Ue=64,uo=2.3,Kr=6.1,Vc=2*uo/Ne,yp=2*Kr/Ue,yS=[[-2.7,1.3],[-1,1.27],[.8,1.08],[2,.74],[2.9,.3]],MS=[[-2.7,.62],[-1,.6],[.8,.46],[2,.24],[2.9,.01]],wl=Float32Array.from({length:Ne},(r,t)=>-uo+(t+.5)*Vc),Ui=Float32Array.from({length:Ue},(r,t)=>-Kr+(t+.5)*yp);function SS(r,t){if(Math.abs(t)>Kr||Math.abs(r)>jr(t))return null;if(t<-2.7&&Math.abs(r)<1.32)return .6;const e=kc(t)+.07*(1-(r/jr(t))**2);if(t>2.9)return e;const n=un(yS,t);return Math.abs(r)<n?e+un(MS,t)*Math.sqrt(1-(r/n)**4):e}class wS{constructor(t){this.film=new Float32Array(Ne*Ue),this.wet=new Float32Array(Ne*Ue),this.flow=new Float32Array(Ne*Ue),this.floor=Float32Array.from({length:Ne*Ue},(n,i)=>SS(wl[i%Ne],Ui[Math.floor(i/Ne)])??-9),this.level=new Float32Array(Ne*Ue),this.next=new Float32Array(Ne*Ue),this.line=[new Float32Array(Ue).fill(.12),new Float32Array(Ue).fill(.12)];const e=(n,i)=>{const s=new Qr(new Uint8Array(n*i*4),n,i);return s.minFilter=s.magFilter=Ie,s};this.map=e(Ne,Ue),this.sides=e(Ue,2),this.sides.minFilter=this.sides.magFilter=Ie,this.uniforms={uDeck:{value:this.map},uSides:{value:this.sides},uDeckTime:{value:0},uDeckDetail:{value:t},uDeckRun:{value:new nt}},this.inverse=new Bt,this.p=new I,this.rail=[],this.dunk=0}#t(t,e){const n=Math.floor((t+uo)/Vc),i=Math.floor((e+Kr)/yp);return n<0||i<0||n>=Ne||i>=Ue?-1:i*Ne+n}add(t,e,n){const i=this.#t(t,e);i>=0&&this.floor[i]>-1&&(this.film[i]=Math.min(.14,this.film[i]+n))}wash(t){for(let e=0;e<Ue;e++)if(Ui[e]>1.2)for(let n=0;n<Ne;n++)this.add(wl[n],Ui[e],.055*t*j((Ui[e]-1.2)/2.5,0,1)*(.5+Math.random()))}catch(t,e,n,i){const s=this.p.set(t,e,n).applyMatrix4(this.inverse);if(Math.abs(s.x)>uo||Math.abs(s.z)>Kr)return!1;const a=this.#t(s.x,s.z);return a<0||this.floor[a]<-1||s.y>this.floor[a]+.05||s.y<this.floor[a]-.7?!1:(this.film[a]=Math.min(.14,this.film[a]+.004*i),!0)}update(t,e,n,i,s,a){if(n.updateMatrixWorld(),this.inverse.copy(n.matrixWorld).invert(),this.rail.length=0,t>0){const{film:c,wet:h,floor:u,level:f,flow:d}=this,p=Math.sin(Vt(e.heel)),v=Math.sin(Vt(e.pitch))+j((e.speed-(this.speed??e.speed))*.5,-.1,.1);this.speed=e.speed;let g=0;for(let S=0;S<Ue;S+=2)for(const y of[1,-1]){const E=Ui[S],R=jr(E),w=this.p.set(y*R,kc(E),E).applyMatrix4(n.matrixWorld),b=i.heightAt(w.x+s.x,w.z+s.z)+Math.max(0,e.speed-4)*.012*(y*e.heel>0?1:0),C=b-w.y,N=this.line[y>0?0:1],O=j(kc(E)+C/Math.max(.5,Math.cos(Vt(e.heel)))+.1,-.4,2);for(const V of[S,S+1])N[V]=Math.max(O,N[V]-t*.035*(1+4*Math.max(0,N[V]-.5)));if(C>0){g=Math.max(g,C),this.rail.push([w.x,b,w.z,Math.min(1,C*4),y]);for(const V of[S,S+1])for(let z=0;z<3;z++)this.add(y*(R-.12-z*Vc),Ui[V],Math.min(.1,C)*t*(5-z*1.5))}}this.dunk+=(g-this.dunk)*Math.min(1,t*4);const m=Math.max(.2,Math.cos(Vt(e.heel)));for(let S=0;S<c.length;S++)f[S]=u[S]<-1?-9:(u[S]+c[S])*m-wl[S%Ne]*p+Ui[S/Ne|0]*v;this.next.set(c);const M=(S,y,E)=>{if(u[S]<-1&&u[y]<-1)return;const R=f[S]-f[y],w=R>0?S:y,b=R>0?y:S;if(c[w]<1e-5)return;const C=Math.min(1,Math.sqrt(Math.abs(R))*5.5*(.35+Math.sqrt(c[w])*5)*E),N=c[w]*.24*C;this.next[w]-=N,u[b]>-1&&(this.next[b]+=N),d[w]=Math.max(d[w],C)},_=t/.0167;for(let S=0;S<d.length;S++)d[S]*=Math.exp(-t*3);for(let S=0;S<Ue;S++)for(let y=0;y<Ne;y++){const E=S*Ne+y;y+1<Ne?M(E,E+1,_):u[E]>-1&&f[E]<f[E-1]&&(this.next[E]*=Math.exp(-t*4)),S+1<Ue?M(E,E+Ne,_):this.next[E]*=Math.exp(-t*4),S===0&&(this.next[E]*=Math.exp(-t*6))}c.set(this.next);const x=Math.exp(-t/40);for(let S=0;S<c.length;S++)c[S]=Math.max(0,c[S]-t*25e-5),h[S]=Math.max(h[S]*x,j(c[S]*900,0,1),a?.9:0),a&&Math.random()<t*.6&&(c[S]+=.0012);this.uniforms.uDeckTime.value+=t,this.uniforms.uDeckRun.value.set(p,-v)}const o=this.map.image.data,l=this.sides.image.data;for(let c=0;c<this.film.length;c++)o[c*4]=255*Math.sqrt(j(this.film[c]/.09,0,1)),o[c*4+1]=255*this.wet[c],o[c*4+2]=255*j(this.flow[c],0,1),o[c*4+3]=255;for(let c=0;c<2;c++)for(let h=0;h<Ue;h++)l[(c*Ue+h)*4]=255*j((this.line[c][h]+.5)/2.5,0,1);this.map.needsUpdate=this.sides.needsUpdate=!0}dispose(){this.map.dispose(),this.sides.dispose()}}const Gc=[63.1,52,40.5,28],bS=[8.7,7.6,6.5,5.3],ve={trinchetta:{name:"Trinchetta",short:"Trinc.",area:30,arm:6,min:7,max:80,side:1,ideal:17,burst:60,drive:[[20,1],[60,1],[90,.85],[120,.55],[150,.3],[180,.2]]},solent:{name:"Solent",short:"Solent",area:50.4,arm:7.6,min:7,max:80,side:1,ideal:17,burst:46,drive:[[20,1],[60,1],[90,.85],[120,.55],[150,.3],[180,.2]]},code0:{name:"Code 0",short:"Code 0",area:79.9,arm:8.4,min:10,max:82,side:.95,ideal:24,burst:26,flying:!0,drive:[[32,0],[42,.55],[52,.95],[65,1.05],[95,1],[120,.7],[150,.42],[180,.3]]},gennaker:{name:"Gennaker",short:"Genn.",area:194.7,arm:9,min:12,max:85,side:.6,ideal:42,burst:28,flying:!0,drive:[[55,0],[68,.35],[80,.7],[95,.85],[120,.9],[150,.85],[180,.7]]}};function yh(r,t){const e=Math.abs(r),n=ve[t];return{main:j(e-22,2,82),head:j(e-n.ideal,n.min,n.max)}}function vd(r,t){const e=r-t;return e>0?.03+.97*Math.exp(-((e/16)**2)):.3+.7*Math.exp(-((e/28)**2))}function xd(r,t){const e=r-t;return e>0?.06+.94*Math.exp(-((e/15)**2)):1+.18*(1-Math.exp(-((e/20)**2)))}const ka=(r,t)=>ve[r].area*un(ve[r].drive,Math.abs(t)),TS=r=>un([[0,0],[14,.6],[22,1],[50,1],[90,.72],[120,.4],[150,.18],[180,.06]],Math.abs(r)),ES=r=>j(1-(r-16)/34,.56,1),AS=(r,t=30)=>(1-.32*$i(22,32,r)*$i(75,125,Math.abs(t)))*un([[0,1],[12,1],[16,.95],[20,.85],[25,.72],[30,.6],[36,.47],[45,.33]],r);function RS({reef:r,headsail:t,mainSheet:e,headSheet:n,headAvailable:i=1,awa:s,tws:a}){const o=yh(s,t),l=vd(e,o.main),c=vd(n,o.head),h=Gc[r]*l+ka(t,s)*c*i,u=Gc[0]+Math.max(ka("solent",s),ka("code0",s),ka("gennaker",s));return{factor:j(h/(u*AS(a,s)),0,1),mainEff:l,headEff:c,ideal:o}}function CS({reef:r,headsail:t,mainSheet:e,headSheet:n,headAvailable:i=1,awa:s,aws:a}){const o=yh(s,t),l=ve[t];return .5*1.225*(a*re)**2*1.6*ES(a)*TS(s)*(Gc[r]*bS[r]*xd(e,o.main)+l.area*l.arm*l.side*xd(n,o.head)*i)}function PS(r,t,e){const n=Math.abs(t),i=(o,l)=>e===o?l:0,s=un([[5,88],[10,98],[16,112],[22,122],[28,135]],r)-i("gennaker",9);if(n>s&&n<172&&r<27+i("gennaker",2.5))return"gennaker";const a=un([[4,48],[8,55],[12,66],[18,82],[22,96]],r)-i("code0",6);return n>a&&n<150&&r<21+i("code0",2)?"code0":r>(n<118?28:38)-i("trinchetta",2.5)?"trinchetta":"solent"}function Mh(r,t,e=null){const n=Math.abs(t),i=n<80?[17,22,30]:n<118?[20.5,25.5,33]:[29,36,42];let s=0;return i.forEach((a,o)=>{r>a+(e&&e.reef>o?-2.5:.5)&&(s=o+1)}),{reef:s,headsail:PS(r,t,e?.headsail),ballast:n<125&&r>8.5?Math.sign(t)||1:0}}function Mp(r,t){const e=yh(r.awaSteady,r.headsail),n=j((Math.abs(r.heelSteady)-23.5)*1.5,0,22);r.mainSheet=Qa(r.mainSheet,j(e.main+n,0,85),14*t),r.headSheet=Qa(r.headSheet,e.head,14*t)}class Sp{constructor(){this.hold=0}update(t,e,n,i,{allowFlying:s=!0,ballast:a=null}={}){this.hold-=t;const o=Mh(n,i,{reef:e.reefTarget,headsail:e.headsailTarget});ve[o.headsail].flying&&(!s||e.lost[o.headsail])&&(o.headsail="solent"),e.setBallast(a??o.ballast);const l=ve[e.headsailTarget].flying&&!ve[o.headsail].flying;this.hold>0&&!l||o.reef===e.reefTarget&&o.headsail===e.headsailTarget||(e.setReef(o.reef),e.setHeadsail(o.headsail),this.hold=22)}}const cn=11,mn=5,vr=1/90;class Ba{constructor(t,e,n=.011){this.r=n,this.now=new Float32Array(cn*3),this.old=new Float32Array(cn*3),this.slack=0,this.ready=!1,this.carry=0;const i=[],s=new _e;for(let a=0;a<cn-1;a++)for(let o=0;o<mn;o++){const l=a*mn+o,c=a*mn+(o+1)%mn;i.push(l,c,l+mn,c,c+mn,l+mn)}this.position=new fe(new Float32Array(cn*mn*3),3).setUsage(Bn),this.normal=new fe(new Float32Array(cn*mn*3),3).setUsage(Bn),s.setAttribute("position",this.position),s.setAttribute("normal",this.normal),s.setIndex(i),this.mesh=new ie(s,L1(new Qe({color:e,roughness:.9,side:He}),n)),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.u=new I,this.v=new I,this.d=new I}set(t,e,n,i,s){const a=this.now,o=this.old,l=(cn-1)*3,c=Math.hypot(a[0]-t.x,a[1]-t.y,a[2]-t.z)>4||Math.hypot(a[l]-e.x,a[l+1]-e.y,a[l+2]-e.z)>4;if(!this.ready||c){for(let u=0;u<cn;u++){const f=u/(cn-1);for(const[d,p]of["x","y","z"].entries())a[u*3+d]=o[u*3+d]=t[p]+(e[p]-t[p])*f}this.ready=!0}this.slack+=(n-this.slack)*Math.min(1,s*5);const h=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)*(1.001+this.slack)/(cn-1);for(this.carry=Math.min(this.carry+s,vr*4);this.carry>=vr;){this.carry-=vr;for(let u=1;u<cn-1;u++)for(let f=0;f<3;f++){const d=u*3+f,p=(a[d]-o[d])*.985;o[d]=a[d],a[d]+=p+i[f]*vr*vr}for(let u=0;u<7;u++){a[0]=t.x,a[1]=t.y,a[2]=t.z,a[l]=e.x,a[l+1]=e.y,a[l+2]=e.z;for(let f=0;f<cn-1;f++){const d=f*3,p=a[d+3]-a[d],v=a[d+4]-a[d+1],g=a[d+5]-a[d+2],m=Math.hypot(p,v,g)||1e-6;if(m<=h)continue;const M=(m-h)/m*.5;a[d]+=p*M,a[d+1]+=v*M,a[d+2]+=g*M,a[d+3]-=p*M,a[d+4]-=v*M,a[d+5]-=g*M}}}a[0]=t.x,a[1]=t.y,a[2]=t.z,a[l]=e.x,a[l+1]=e.y,a[l+2]=e.z,this.#t()}#t(){const t=this.now,e=this.position.array,n=this.normal.array,{u:i,v:s,d:a}=this;for(let o=0;o<cn;o++){const l=Math.max(0,o-1)*3,c=Math.min(cn-1,o+1)*3;a.set(t[c]-t[l],t[c+1]-t[l+1],t[c+2]-t[l+2]).normalize(),i.set(0,1,0),Math.abs(a.y)>.95&&i.set(1,0,0),i.addScaledVector(a,-i.dot(a)).normalize(),s.crossVectors(a,i);for(let h=0;h<mn;h++){const u=h/mn*Math.PI*2,f=Math.cos(u),d=Math.sin(u),p=(o*mn+h)*3,v=i.x*f+s.x*d,g=i.y*f+s.y*d,m=i.z*f+s.z*d;n[p]=v,n[p+1]=g,n[p+2]=m,e[p]=t[o*3]+v*this.r,e[p+1]=t[o*3+1]+g*this.r,e[p+2]=t[o*3+2]+m*this.r}}this.position.needsUpdate=this.normal.needsUpdate=!0}}const Ss={tack:[0,2.55,.42],luff:16,chord:[[0,5.45],[.25,5.2],[.5,4.5],[.75,3.45],[.92,2.55],[1,1.9]],twist:13,depth:.105},Wc=[0,.17,.34,.52],bl={solent:{tack:[0,1.66,5.5],head:[0,17.1,.78],chord:[[0,5],[.3,3.75],[.7,1.75],[1,.3]],twist:12,depth:.12,bow:0},trinchetta:{tack:[0,1.62,4.75],head:[0,13.6,.8],chord:[[0,3.75],[.5,2.05],[1,.2]],twist:10,depth:.1,bow:0},code0:{tack:[0,1.75,7.9],head:[0,18,.9],chord:[[0,7.9],[.3,6.5],[.65,3.7],[.9,1.3],[1,.25]],twist:13,depth:.135,bow:.12},gennaker:{tack:[0,1.75,7.9],head:[0,18.2,.9],chord:[[0,8.4],[.25,9],[.55,7.9],[.8,4.9],[.94,2.2],[1,.4]],twist:20,depth:.235,bow:1.1}},LS=[.1,.27,.44,.61,.77,.9],Tl=new Map;function _d(r){const t=JSON.stringify(r);if(!Tl.has(t)){const e=wp(r);e.userData.shared=!0,Tl.set(t,e)}return Tl.get(t)}function wp({color:r,text:t,accent:e,reefs:n,battens:i,radial:s,mirror:a,relief:o,width:l=1024}){const c=document.createElement("canvas"),h=512,u=1024,f=l/512;c.width=l,c.height=l*2;const d=c.getContext("2d"),p=bi(s?5:3);d.scale(f,f);const v=S=>u*(1-S),g=new Mt(r),m=S=>`#${g.clone().multiplyScalar(S).getHexString()}`;d.fillStyle=o?"#808080":r,d.fillRect(0,0,h,u);const M=(S,y,E)=>{d.beginPath(),S.forEach(([R,w],b)=>b?d.lineTo(R,w):d.moveTo(R,w)),d.lineWidth=y,d.strokeStyle=E,d.stroke()},_=(S,y,E=24)=>Array.from({length:E+1},(R,w)=>[h*w/E,v(S)-Math.sin(Math.PI*w/E)*y]);if(s){const S=(y,E,R,w,b,C)=>{for(let N=0;N<b;N++){const O=R+(w-R)*N/b,V=R+(w-R)*(N+1)/b,z=F=>[y+Math.cos(F)*C,v(E)-Math.sin(F)*C];o||(d.beginPath(),d.moveTo(y,v(E)),d.lineTo(...z(O)),d.lineTo(...z(V)),d.fillStyle=e&&N%4===1?e:m(.94+.1*p()),d.fill()),M([[y,v(E)],z(O)],o?2.6:1.3,o?"rgba(255,255,255,.35)":"rgba(30,20,15,.30)")}};d.save(),d.beginPath(),d.rect(0,v(.46),h,u),d.clip(),S(0,0,.02,Math.PI/2,11,560),d.restore(),d.save(),d.beginPath(),d.moveTo(h,v(0)),d.lineTo(h,v(.46)),d.lineTo(h*.5,v(.46)),d.lineTo(h*.5,v(.22)),d.lineTo(0,v(0)),d.clip(),S(h,0,Math.PI/2,Math.PI-.02,11,620),d.restore(),d.save(),d.beginPath(),d.rect(0,0,h,v(.46)),d.clip();for(let y=0;y<12;y++){const E=h*y/12,R=h*(y+1)/12;o||(d.fillStyle=e&&y%4===2?e:m(.95+.09*p()),d.fillRect(E,0,R-E,v(.46))),M([[E,0],[E,v(.46)]],o?2.6:1.3,o?"rgba(255,255,255,.35)":"rgba(30,20,15,.30)")}d.restore(),M(_(.46,0),o?3:1.6,o?"rgba(255,255,255,.4)":"rgba(30,20,15,.35)")}else{if(!o){for(let y=0;y<11;y++)d.fillStyle=`rgba(${y%2?"120,128,132":"255,255,250"},${.05+p()*.05})`,d.fillRect(0,v((y+1)/11),h,u/11);const S=[[0,0],[h,0],[h*.5,1]];for(let y=0;y<210;y++){const[E,R]=[S[y%3],S[(y+1)%3]],w=p(),b=(p()-.5)*120,C=E[0]+(p()-.5)*26,N=R[0]+(p()-.5)*26;d.beginPath(),d.moveTo(C,v(E[1])),d.quadraticCurveTo((C+N)/2+b+(w-.5)*260,v((E[1]+R[1])/2+(w-.5)*.5),N,v(R[1])),d.lineWidth=.5+p()*.5,d.strokeStyle=`rgba(46,54,60,${.04+p()*.07})`,d.stroke()}}e&&!o&&(d.fillStyle=e,d.beginPath(),d.moveTo(0,0),d.lineTo(h,0),d.lineTo(h,120),d.quadraticCurveTo(h*.5,150,0,215),d.fill(),d.globalAlpha=.5,d.beginPath(),d.moveTo(0,232),d.quadraticCurveTo(h*.5,165,h,134),d.lineTo(h,142),d.quadraticCurveTo(h*.5,176,0,246),d.fill(),d.globalAlpha=1);for(let S=1;S<11;S++)M(_(S/11,14),o?5:2.6,o?"rgba(255,255,255,.30)":"rgba(60,70,78,.16)"),o||(M(_(S/11+.0016,14),.5,"rgba(60,70,78,.38)"),M(_(S/11-.0016,14),.5,"rgba(60,70,78,.38)"));for(const[S,y,E]of[[0,0,1],[h,0,-1],[0,1,1],[h,1,-1]])for(let R=0;R<6;R++){const w=30+R*21;d.beginPath(),d.moveTo(S,v(y)),d.lineTo(S+E*w,v(y)),d.quadraticCurveTo(S+E*w*.82,v(y)+(y?1:-1)*w*1.2,S,v(y)+(y?1:-1)*w*1.7),d.closePath(),d.fillStyle=o?"rgba(255,255,255,.07)":"rgba(70,78,82,.055)",d.fill(),d.lineWidth=.7,d.strokeStyle=o?"rgba(255,255,255,.18)":"rgba(50,60,66,.30)",d.stroke()}if(i)for(const S of LS)M(_(S,0),o?9:8,o?"rgba(255,255,255,.55)":"rgba(235,238,238,.55)"),o||(M(_(S+.0042,0),.7,"rgba(40,50,58,.5)"),M(_(S-.0042,0),.7,"rgba(40,50,58,.5)"));if(!o)for(const S of i?[.35,.56,.76]:[.28,.52,.74])M(_(S,0),3,"rgba(22,30,38,.72)");o||(M([[h-2,0],[h-2,u]],4,"rgba(60,70,76,.35)"),M([[2,0],[2,u]],5,"rgba(60,70,76,.45)"),M([[0,u-2],[h,u-2]],4,"rgba(60,70,76,.3)"))}if(n)for(const S of Wc.slice(1)){M(_(S,0),o?6:5,o?"rgba(255,255,255,.2)":"rgba(96,104,108,.28)");for(const y of[10,h-10])d.beginPath(),d.arc(y,v(S),7,0,7),d.fillStyle=o?"#c0c0c0":"#3a4248",d.fill(),o||(d.beginPath(),d.arc(y,v(S),3.6,0,7),d.fillStyle="#c8cdd0",d.fill());for(let y=1;y<6;y++)d.beginPath(),d.arc(h*y/6,v(S),2.4,0,7),d.fillStyle=o?"#b0b0b0":"rgba(40,48,54,.8)",d.fill()}if(o)for(let S=0;S<46;S++){const y=p()<.5,E=y?0:h,R=p(),w=70+p()*190,b=(p()-.5)*120,C=d.createLinearGradient(E,0,E+(y?w:-w),0);C.addColorStop(0,`rgba(${p()<.5?"255,255,255":"0,0,0"},.13)`),C.addColorStop(1,"rgba(128,128,128,0)"),d.beginPath(),d.moveTo(E,v(R)),d.lineTo(E+(y?w:-w),v(R)+b),d.lineWidth=5+p()*13,d.strokeStyle=C,d.stroke()}if(t&&!o){d.save(),d.translate(256,462),a&&d.scale(-1,1),d.fillStyle="rgba(16,24,32,.94)",d.textAlign="center",d.textBaseline="middle",d.font='700 108px "Barlow Condensed", Arial, sans-serif';const[S,y]=t.split(" ");d.fillText(S,0,-52),d.fillText(y,0,56),d.restore()}const x=new Qi(c);return o||(x.colorSpace=Re),x.anisotropy=8,x}class El{constructor(t,e,n,i,s=.58,a=.34){this.rows=e,this.cols=n;const o=(e+1)*(n+1),l=new Float32Array(o*2),c=[];for(let h=0,u=0;h<=e;h++)for(let f=0;f<=n;f++,u++)l[u*2]=f/n,l[u*2+1]=h/e;for(let h=0;h<e;h++)for(let u=0;u<n;u++){const f=h*(n+1)+u,d=f+n+1;c.push(f,f+1,d,f+1,d+1,d)}this.geometry=new _e,this.position=new fe(new Float32Array(o*3),3).setUsage(Bn),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("uv",new fe(l,2)),this.geometry.setIndex(c),this.group=new Je,this.materials=[kn,qe].map((h,u)=>P1(new Qe({map:i[u],bumpMap:i[2],bumpScale:u?-2.2:2.2,side:h,roughness:s,metalness:0,shadowSide:He}),a)),this.materials.forEach((h,u)=>{const f=new ie(this.geometry,h);f.castShadow=u===0,f.receiveShadow=!0,f.frustumCulled=!1,this.group.add(f)}),t.add(this.group)}write(t,{lee:e,luffing:n,time:i,v0:s=0,limit:a,flutter:o=0}){const l=this.position.array,c=this.geometry.attributes.uv.array;let h=0;for(let u=0;u<=this.rows;u++){const f=u/this.rows,d=t(f),p=Math.cos(d.angle),v=Math.sin(d.angle);for(let g=0;g<=this.cols;g++,h++){const m=g/this.cols,M=Math.sin(Math.PI*Math.pow(m,.78))*d.depth*d.chord*(1-n*.85),_=n*Math.sin(i*15-m*9+f*6)*.085*d.chord*Math.pow(m,.6)+Math.sin(i*4.2+f*5-m*4)*.008*d.chord*m+o*Math.sin(i*27+f*23-m*15)*.011*d.chord*m**5,x=M+_,S=m*d.chord;l[h*3]=d.x+v*S+e*p*x,l[h*3+1]=d.y+(d.rise??0)*m;const y=d.z-p*S+e*v*x;l[h*3+2]=a?a(l[h*3]*Math.sign(e),y):y,c[h*2+1]=Le(s,1,f)}}this.position.needsUpdate=!0,s!==this.v0&&(this.v0=s,this.geometry.attributes.uv.needsUpdate=!0),this.#t()}#t(){const{rows:t,cols:e}=this,n=this.position.array,i=e+1,s=this.geometry.attributes.normal??this.geometry.setAttribute("normal",new fe(new Float32Array(n.length),3).setUsage(Bn)).attributes.normal,a=s.array;for(let o=0,l=0;o<=t;o++)for(let c=0;c<=e;c++,l+=3){const h=c<e?l+3:l,u=c>0?l-3:l,f=o<t?l+i*3:l,d=o>0?l-i*3:l,p=n[h]-n[u],v=n[h+1]-n[u+1],g=n[h+2]-n[u+2],m=n[f]-n[d],M=n[f+1]-n[d+1],_=n[f+2]-n[d+2],x=v*_-g*M,S=g*m-p*_,y=p*M-v*m,E=1/(Math.hypot(x,S,y)||1);a[l]=x*E,a[l+1]=S*E,a[l+2]=y*E}s.needsUpdate=!0}point(t,e,n){const i=(t*(this.cols+1)+e)*3,s=this.position.array;return n.set(s[i],s[i+1],s[i+2])}dispose(){this.geometry.dispose(),this.materials.forEach(t=>{t.map.userData.shared||t.map.dispose(),t.dispose()})}}function IS(r,t){const e=.5-.42*r+Math.max(0,r-1.2)*1.6,n=t-e;return r<0||n<-.15?t:e-.15*Math.exp(-Math.max(0,n+.15)/.15)}class DS{constructor(t,e,{color:n="#e8743b",number:i="ITA 40",detail:s=!0}={}){this.boom=e,this.group=new Je,t.add(this.group);const a=s?1:.45,o=(d,p)=>[Math.round(d*a),Math.round(p*a)],l=s?1024:512,c=({color:d,accent:p,text:v,...g})=>{const m=M=>(v||p?wp:_d)({color:d,accent:p,text:v,...g,width:l,mirror:M});return[m(!1),m(!0),_d({...g,color:"#808080",width:512,relief:!0})]},h=`#${new Mt(n).lerp(new Mt(16777215),.82).getHexString()}`;this.main=new El(this.group,...o(30,18),c({color:"#dedfd9",text:i,accent:n,reefs:!0,battens:!0})),this.head=new El(this.group,...o(28,16),c({color:"#dadcd7"})),this.kite=new El(this.group,...o(28,24),c({color:n,accent:h,radial:!0}),.66,.62),this.furled=new ie(new Zi(.05,.085,1,8),new Qe({color:14211798,roughness:.8}));const u=new I(...bl.solent.tack),f=new I(...bl.solent.head);this.furled.position.addVectors(u,f).multiplyScalar(.5),this.furled.quaternion.setFromUnitVectors(new I(0,1,0),f.clone().sub(u).normalize()),this.furled.scale.y=u.distanceTo(f),this.furled.castShadow=!0,this.group.add(this.furled),this.mainLine=new Ba(this.group,14179124),this.headLine=new Ba(this.group,15262415),this.kiteLine=new Ba(this.group,4165560),s&&(this.lazyLine=new Ba(this.group,15262415)),this.lee=1,this.luffMain=0,this.luffHead=0,this.swing=null,this.swingRate=0,this.mainLee=1,this.gust=0,this.force=[0,-9.8,0],this.tmp=[new I,new I,new I],s&&this.#t()}#t(){this.telltales=[];for(const t of[.2,.45,.7])for(const e of[1,-1]){const n=new _e().setAttribute("position",new fe(new Float32Array(21),3)),i=new _o(n,new Ks({color:e>0?13639712:1089616}));i.frustumCulled=!1,this.group.add(i),this.telltales.push({line:i,v:t,side:e})}}update(t,e,n){const i=Math.sign(t.awa||1);this.lee+=(i-this.lee)*Math.min(1,n*2.4);const s=this.lee,a=(w,b)=>j((w-b-4)/18,0,1),o=Math.abs(t.awa)<16?1:0,l=Math.min(1,n*4);this.luffMain+=(Math.max(o,a(t.mainSheet,t.idealMain))-this.luffMain)*l,this.luffHead+=(Math.max(o,a(t.headSheet,t.idealHead))-this.luffHead)*l;const c=Math.min(t.mainSheet,Math.max(2,Math.abs(t.awa)-2)),h=Math.min(t.headSheet,Math.max(5,Math.abs(t.awa)-2)),u=Wc[t.reef],f=Wc[t.reefTarget>t.reef?t.reef+1:Math.max(0,t.reef-1)],d=t.reefTimer>0?1-t.reefTimer/9:0,p=Le(u,f,t.reef===t.reefTarget?0:d),v=Vt(Math.min(c,66)),g=this.#e(t,v,n),m=Math.min(Vt(Ss.twist+c*.06+this.gust*5),Vt(74)-v);this.main.write(w=>{const b=Le(p,1,w);return{x:0,y:Ss.tack[1]+(b-p)*Ss.luff,z:Ss.tack[2],chord:to(Ss.chord,b),angle:g+m*w*this.mainLee,depth:Ss.depth*(.8+.5*w)*(1+this.gust*.12),rise:0}},{lee:this.mainLee,luffing:this.luffMain,time:e,v0:p,limit:IS,flutter:this.gust}),this.boom.rotation.y=-g;const M=!!ve[t.headsail].flying,_=t.headsail==="gennaker",x=M?this.kite:this.head,S=bl[t.headsail],y=t.headAvailable;this.kite.group.visible=this.kiteLine.mesh.visible=M&&y>.03,this.head.group.visible=this.headLine.mesh.visible=!M&&y>.03,this.furled.visible=t.headsail!=="solent"||y<.6;const E=Vt(h),R=Vt(S.twist);y>.03&&x.write(w=>{const b=w*y,C=S.bow*Math.sin(Math.PI*Math.min(1,b*1.05));return{x:Le(S.tack[0],S.head[0],b)-s*C*.55,y:Le(S.tack[1],S.head[1],b),z:Le(S.tack[2],S.head[2],b)+C*.75,chord:to(S.chord,w)*(.35+.65*y),angle:(E+(R+this.gust*.08)*w)*s,depth:S.depth*(_?1-w*.25:1)*(1+this.gust*(_?.16:.1)),rise:_?.5*(1-w):.12*(1-w)}},{lee:s,luffing:this.luffHead,time:e,flutter:this.gust*(_?1.8:1)}),this.#n(t,x,M,s,g,e,n),this.#i(t,e,s,M||y<.9)}#e(t,e,n){const i=Math.sign(t.awa||1);this.swing===null&&(this.swing=e*i,this.mainLee=i,this.aws=t.aws);const s=Math.max(1,Math.ceil(n/.012)),a=n/s;for(let l=0;l<s;l++){const c=i*(1.5+(t.aws*.17)**2*.55)*(Math.abs(t.awa)<10?Math.abs(t.awa)/10:1),h=Math.sin(Vt(t.heel))*3.2;if(this.swingRate+=(c+h-this.swingRate*1.1)*a,this.swing+=this.swingRate*a,Math.abs(this.swing)>e){const u=Math.abs(this.swingRate),f=Math.sign(this.swing);this.swingRate*f>0&&(this.swingRate*=u>.7?-.24:0);const d=Math.abs(this.swing)-e;this.swing-=f*Math.min(d,Math.max(d*9*a,a*.9)),u>1.1&&(this.snatch=Math.max(this.snatch??0,Math.min(1,u/4)))}}const o=Math.abs(this.swing)>.1||Math.abs(t.awa)>25?i:Math.sin(i*1.2);return this.mainLee+=(o-this.mainLee)*Math.min(1,n*5.5),this.aws+=(t.aws-this.aws)*Math.min(1,n/6),this.gust+=(j((t.aws-this.aws)/Math.max(4,this.aws*.16),0,1)-this.gust)*Math.min(1,n*3),this.swing}#n(t,e,n,i,s,a,o){const[l,c]=this.tmp,h=Vt(t.heel),u=Vt(t.awa),f=(t.aws*.5144)**2*.055,d=f*(1+.45*Math.sin(a*7.3)+.3*Math.sin(a*12.1+1)),p=this.force;p[0]=Math.sin(h)*9.8+Math.sin(u)*d,p[1]=-Math.cos(h)*9.8+Math.sin(a*9)*f*.3,p[2]=-Math.cos(u)*d;const v=4.7;l.set(Math.sin(s)*v,2.3,.44-Math.cos(s)*v),c.set(j(l.x,-1.25,1.25),.8,-4.95);const g=j((Vt(Math.min(t.mainSheet,66))-Math.abs(this.swing))*.5,0,.35);this.mainLine.set(l,c,g+this.luffMain*.05,p,o),e.point(0,e.cols,l),c.set(i*(n?1.95:1.5),1.2,n?-4.3:Math.min(.4,l.z-.6)),(n?this.kiteLine:this.headLine).set(l,c,this.luffHead*.12+Math.max(0,1-Math.abs(i))*.25,p,o),this.lazyLine&&(this.lazyLine.mesh.visible=!n&&t.headAvailable>.5,this.lazyLine.mesh.visible&&(c.set(-i*1.36,1.36,.5),this.lazyLine.set(l,c,.1,p,o)))}#i(t,e,n,i){if(!this.telltales)return;const s=t.headSheet-t.idealHead,[a,o,l]=this.tmp,c=this.head;for(const{line:h,v:u,side:f}of this.telltales){if(h.visible=!i,i)continue;const d=Math.round(u*c.rows);c.point(d,1,a),c.point(d,3,o),o.sub(a).normalize(),l.set(o.z,0,-o.x).normalize(),Math.sign(l.x)!==f&&l.negate();const p=f!==Math.sign(n),v=j(p?(s-4)/10:(-s-8)/16,0,1),g=h.geometry.attributes.position;for(let m=0;m<7;m++){const M=m*.07,_=v*Math.sin(e*19-m*1.3+u*9)*.16*m/6;g.setXYZ(m,a.x+o.x*M*(1-v*.55)+l.x*.035,a.y+_+v*M*.75,a.z+o.z*M*(1-v*.55)+l.z*.035)}g.needsUpdate=!0}}dispose(){[this.main,this.head,this.kite].forEach(t=>t.dispose())}}const NS=["BASE","DETAIL","BOOM","RUDDER_PORT","RUDDER_STARBOARD","BASE_HULL","HELM","CREW","DISPLAY"];async function US(r){if(r.startsWith("data:"))return Uint8Array.from(atob(r.slice(r.indexOf(",")+1)),e=>e.charCodeAt(0)).buffer;const t=await fetch(r);if(!t.ok)throw new Error(`Modello 3D non trovato (HTTP ${t.status}).`);return t.arrayBuffer()}async function FS(r=pS){const e=(await new D1().parseAsync(await US(r),"")).scene,n=NS.filter(s=>!e.getObjectByName(s));if(n.length)throw new Error(`Modello 3D incompleto: mancano ${n.join(", ")}.`);const i=new Gn().setFromObject(e.getObjectByName("BASE_HULL")).getSize(new I);if(Math.abs(i.z-12.19)>.1||i.x>4.55)throw new Error(`Scafo fuori misura: ${i.z.toFixed(2)} × ${i.x.toFixed(2)} m.`);return e.traverse(s=>{s.isMesh&&(s.castShadow=s.receiveShadow=!0,s.material.userData.shared||Fc(s.material),s.geometry.userData.shared=s.material.userData.shared=!0,(s.material.name==="wire"||s.material.name==="glass")&&(s.receiveShadow=!1))}),e}function zS({color:r,name:t,number:e,width:n=2048}){const i=document.createElement("canvas");i.width=n,i.height=n/2;const s=i.getContext("2d"),a=n/2048,o=512,l=new Mt(r),c=u=>`#${u.getHexString()}`;s.scale(a,a);for(const u of[!0,!1]){s.save(),s.translate(0,u?0:o),s.beginPath(),s.rect(0,0,2048,o),s.clip();const f=p=>o-(p+.5)/2*o;s.fillStyle="#f1f1ed",s.fillRect(0,0,2048,o),s.fillStyle=c(l),s.beginPath(),s.moveTo(0,f(.2)),s.lineTo(0,f(1.6)),s.lineTo(560,f(1.6)),s.lineTo(900,f(.2)),s.fill(),s.globalAlpha=.45,s.beginPath(),s.moveTo(930,f(.2)),s.lineTo(590,f(1.6)),s.lineTo(640,f(1.6)),s.lineTo(980,f(.2)),s.fill(),s.globalAlpha=1,s.fillStyle=c(l.clone().multiplyScalar(.55)),s.fillRect(1900,0,148,o),s.fillStyle="#20262c",s.fillRect(0,f(.16),2048,f(.1)-f(.16)),s.fillStyle="#39424a",s.fillRect(0,f(.1),2048,o);const d=(p,v,g,m,M)=>{s.save(),s.translate(v,f(.72)),u&&s.scale(-1,1),s.fillStyle=m,s.textAlign="center",s.textBaseline="middle",s.font=`700 ${g}px "Barlow Condensed", Arial, sans-serif`,"letterSpacing"in s&&(s.letterSpacing=M),s.fillText(p,0,0),s.restore()};d(t.toUpperCase(),1330,108,"#1b242c","10px"),d(e,330,120,"#ffffff","4px"),s.restore()}const h=new Qi(i);return h.colorSpace=Re,h.anisotropy=8,h.flipY=!1,h}class Sh{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.width=768,this.canvas.height=160,this.texture=new Qi(this.canvas),this.texture.colorSpace=Re,this.texture.anisotropy=4,this.panels=new Je,this.timer=0;for(let e=0;e<3;e++){const n=new Ti(.256,.156),i=n.attributes.uv;for(let a=0;a<4;a++)i.setX(a,(e+i.getX(a))/3);const s=new ie(n,Sh.material(this.texture));s.position.set(.3-e*.3,0,-.0225),s.rotation.y=Math.PI,this.panels.add(s)}t.add(this.panels)}static material(t){return new Qe({color:329480,emissive:16777215,emissiveMap:t,roughness:.12})}update(t,e,n){if(this.panels.children.forEach(o=>{o.material.emissiveIntensity=n?.22:1.1}),(this.timer-=e)>0)return;this.timer=.5;const i=this.canvas.getContext("2d"),s=(o,l)=>o.toFixed(l).replace(".",",");i.fillStyle="#05080a",i.fillRect(0,0,768,160),i.textAlign="center";const a=t.steady??t;[["SOG",s(a.sog??t.sog,1),"#f2f6f7"],["TWA",`${Math.round(Math.abs(a.twa??t.twa))}°`,t.twa>0?"#4be08a":"#ff6b5c"],["TWS",s(a.tws??t.tws??0,1),"#ffd479"]].forEach(([o,l,c],h)=>{i.fillStyle="#8fa3ae",i.font='600 30px "Barlow Condensed", Arial, sans-serif',i.fillText(o,128+h*256,34),i.fillStyle=c,i.font='700 116px "Barlow Condensed", Arial, sans-serif',i.fillText(l,128+h*256,140)}),this.texture.needsUpdate=!0}dispose(){this.texture.dispose()}}class Dr{constructor(t,e,{color:n=15234107,name:i="Ocean Master",sail:s="ITA 40",player:a=!1,detail:o=null}={}){this.player=a,this.root=new Je,this.root.rotation.order="YXZ",this.model=e.clone(!0),this.water=a&&o?new wS(o):null;const l=new Map;this.airs=[],this.root.add(this.model);const c=zS({color:n,name:i,number:s,width:a?2048:1024});this.model.traverse(h=>{if(!h.isMesh)return;const u=h.material.name,f=this.water&&["BASE","DETAIL"].includes(h.parent?.name)&&u!=="wire"&&u!=="glass";if(f&&!["hull","accent","suit"].includes(u)){if(!l.has(u)){const d=Fc(h.material.clone(),this.water.uniforms);d.userData.shared=!1,l.set(u,d)}h.material=l.get(u)}(u==="hull"||u==="accent"||u==="suit")&&(h.material=Fc(h.material.clone(),f?this.water.uniforms:null),u==="accent"&&this.airs.push(h.material.userData.air.uAir.value),h.material.userData.shared=!1,u==="hull"?(h.material.map=c,h.material.color.set(16777215)):h.material.color.set(u==="suit"?a?14239787:3108751:n)),!a&&h.parent?.name==="DETAIL"&&(h.castShadow=!1)}),this.texture=c,this.detail=this.model.getObjectByName("DETAIL"),this.rudders=["RUDDER_PORT","RUDDER_STARBOARD"].map(h=>this.model.getObjectByName(h)),this.rudderRest=this.rudders.map(h=>h.quaternion.clone()),this.sails=new DS(this.root,this.model.getObjectByName("BOOM"),{color:`#${new Mt(n).getHexString()}`,number:s,detail:a}),this.helmsman=this.model.getObjectByName("HELM"),this.mate=this.model.getObjectByName("CREW"),a&&(this.displays=new Sh(this.model.getObjectByName("DISPLAY"))),this.helmSide=1,this.bodies=[{a:0,b:0,va:0,vb:0,k:34},{a:0,b:0,va:0,vb:0,k:22}],this.dip=0,this.dipRate=0,this.seen={heel:0,pitch:0,speed:0},this.#t(),this.root.traverse(h=>{h.parent!==this.detail&&h.layers.enable(To)}),t.add(this.root),this.scene=t}#t(){const t=Dr.glow??=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const i=n.getContext("2d"),s=i.createRadialGradient(32,32,1,32,32,31);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new Qi(n)})();this.lights=new Je;const e=(n,i,s,a,o)=>{const l=new v0(new Cf({map:t,color:n,blending:eo,depthWrite:!1,transparent:!0}));l.position.set(i,s,a),l.scale.setScalar(o),this.lights.add(l)};if(e(16724e3,.2,2.1,6,.9),e(2162544,-.2,2.1,6,.9),e(16777215,0,1.75,-6.1,.9),this.player){const n=new Dc(16756848,1.6,7,1.8);n.position.set(0,2.1,-2.6),this.lights.add(n);const i=new Dc(14674175,3.5,14,1.6);i.position.set(0,9,1.2),this.lights.add(i)}this.lights.visible=!1,this.root.add(this.lights)}setNight(t){this.lights.visible=t}#e(t,e,n){if(n<=0)return;const{seen:i}=this,s=t.heelRate??0,a=Vt(e.pitch-i.pitch)/n,o=j((t.speed-i.speed)/n,-12,12),l=t.sea?.heaveRate??0,c=j((l-(i.lift??l))/n,-14,14);Object.assign(i,{pitch:e.pitch,speed:t.speed,lift:l});for(const h of this.bodies){const u=Math.min(n,.04);h.va+=(-h.a*h.k-h.va*5.5+j(a,-2,2)*5-o*.35-j(c,-6,6)*.12)*u,h.vb+=(-h.b*h.k-h.vb*5.5-j(s,-2,2)*6)*u,h.a=j(h.a+h.va*u,-.32,.32),h.b=j(h.b+h.vb*u,-.32,.32)}this.dipRate+=(-this.dip*90-this.dipRate*13+j(c,0,10)*.9)*Math.min(n,.04),this.dip=j(this.dip+this.dipRate*Math.min(n,.04),0,.12)}knock(t){for(const e of this.bodies)e.va+=t*2.2,e.vb+=(Math.random()-.5)*t*3;this.dipRate+=t*.6}update(t,e,n,i,s,a){this.root.position.set(t.x-Ht.x,e.heave,t.z-Ht.z),this.root.rotation.set(-Vt(e.pitch),Math.PI-Vt(t.heading),-Vt(t.heel));const o=t.rudder*Vt(24),l=Dr.axis??=new I(0,1,0),c=Dr.q??=new Vn;this.rudders.forEach((x,S)=>x.quaternion.copy(this.rudderRest[S]).multiply(c.setFromAxisAngle(l,o))),this.range=a,this.detail.visible=a<(this.player?110:75),this.helmsman.visible=this.mate.visible=a<(this.player?260:150);const h=-Math.sign(t.awa||1);this.helmSide+=(h-this.helmSide)*Math.min(1,i*1.6);const u=this.helmSide;this.#e(t,e,i);const[f,d]=this.bodies,p=j(Vt(t.heel)*.55,-.5,.5),v=Math.sin(n*.9)*.02+j(Vt(e.pitch)*.6,-.12,.12),g=this.sails.gust*.1*u,m=t.rudder*.16;this.helmsman.position.set(u*(1.5+this.sails.gust*.06),1.17+(1-Math.abs(u))*-.45-this.dip*.2,-5.05),this.helmsman.rotation.set(v+f.a,-u*.28-m,p+f.b-g),this.helmsman.scale.x=u<0?-1:1;const M=i>0?Math.abs(t.mainSheet+t.headSheet-(this.sheets??t.mainSheet+t.headSheet))/i:0;this.sheets=t.mainSheet+t.headSheet,this.grind=(this.grind??0)+(j(M/5,0,1)-(this.grind??0))*Math.min(1,i*2.5);const _=Math.sin(n*8.5)*this.grind;this.mate.position.set(u*1.02,.61-this.dip-Math.abs(_)*.02,-3.45),this.mate.rotation.set(v+d.a+Math.cos(n*8.5)*.06*this.grind,u*.95+_*.16,p+d.b),this.mate.scale.x=u<0?-1:1,this.displays?.update(t,i,s.night>0),this.rest=(this.rest??0)+i,this.turn3=((this.turn3??Math.floor(Math.random()*3))+1)%3,(a<160||this.turn3===0||i===0)&&(this.sails.update(t,n,this.rest),this.rest=0);for(const x of this.airs)x.set(-Vt(t.awaSteady),t.aws*.5144,n%1e3)}dispose(){this.scene.remove(this.root),this.sails.dispose(),this.texture.dispose(),this.displays?.dispose(),this.water?.dispose(),this.root.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose();for(const e of[].concat(t.material??[]))e.userData.shared||e.dispose()})}}const Gi={bassa:{name:"Bassa",ratio:1,shadows:!1,bloom:0,mirror:0,filter:1},media:{name:"Media",ratio:1.5,shadows:!0,bloom:0,mirror:384,filter:2},alta:{name:"Alta",ratio:2,shadows:!0,bloom:.16,mirror:640,filter:4},ultra:{name:"Ultra",ratio:3,shadows:!0,bloom:.2,mirror:1024,filter:8}};function OS(){const r=matchMedia("(pointer: coarse)").matches,t=navigator.hardwareConcurrency??4,e=navigator.deviceMemory??8;return r||t<=4||e<=4?"media":"alta"}class kS{constructor(t){this.mount=t,this.renderer=new MM({antialias:!0,powerPreference:matchMedia("(pointer: coarse)").matches?"default":"high-performance"}),this.renderer.toneMapping=Kc,this.renderer.toneMappingExposure=.92,this.renderer.shadowMap.type=Zd,t.appendChild(this.renderer.domElement),this.scene=new ro,this.camera=new We(40,1,.3,12e3),this.rig=new wM(this.camera,this.renderer.domElement),this.detail=VM(),this.sky=new t1(this.scene,this.renderer,this.detail),this.spray=new l1(this.scene),this.wisps=new c1(this.scene),this.foam=new m1(this.renderer,this.detail),this.mirror=new KM(this.renderer),this.yachts=[],this.poses=[],this.windVec=new nt,this.focus=new I,this.pacer=new I1,this.turn=0,this.fps=60,this.quality="media"}async load(){this.model=await FS()}setWorld(t){this.world=t,this.yachts.forEach(n=>n.dispose()),this.course?.dispose(),this.gust?.dispose(),this.gust=GM(t.wind.grid),this.ocean||(this.ocean=new A1(this.scene,this.sky,this.detail,this.gust,this.foam)),this.ocean.uniforms.uGust.value=this.gust,this.ocean.setQuality(this.quality,!Gi[this.quality].bloom),this.yachts=t.race.entries.map(n=>new Dr(this.scene,this.model,{color:n.color,name:n.name==="Tu"?"Ocean Master":n.name,sail:n.sail,player:!!n.player,detail:this.detail})),this.foam.setBoats(t.race.entries.length),this.poses=t.race.entries.map(()=>({heave:0,pitch:0}));const e=this.flow?.visible??!1;this.flow=new h1(this.yachts[0].root),this.flow.visible=e,this.course=new M1(this.scene,t.race),this.rig.snap=!0,this.setNight()}setSky(t,e){this.sky.set(t,e),this.setNight()}setNight(){const t=this.sky.light.night>0;this.yachts.forEach(e=>e.setNight(t))}setQuality(t){this.quality=t;const e=Gi[t];if(this.renderer.shadowMap.enabled=e.shadows,this.sky.sun.castShadow=e.shadows,this.scene.traverse(n=>{n.material&&[].concat(n.material).forEach(i=>{i.needsUpdate=!0})}),this.ocean?.setQuality(t,!e.bloom),this.foam.setQuality(t),this.sky.setQuality(t),this.mirror.setSize(e.mirror,!e.bloom),this.detail.anisotropy=e.filter,this.detail.needsUpdate=!0,this.composer?.dispose(),this.composer=null,e.bloom){const n=new $e(4,4,{type:sn,samples:4});this.composer=new i1(this.renderer,n),this.composer.addPass(new r1(this.scene,this.camera)),this.composer.addPass(new $s(new nt(4,4),e.bloom,.5,.92)),this.composer.addPass(new s1)}this.resize()}resize(){const t=this.mount.clientWidth||innerWidth,e=this.mount.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,Gi[this.quality].ratio)*this.pacer.scale*(this.saving?.92:1);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.camera.aspect=t/e,this.camera.setViewOffset(t,e,0,this.sailing&&e>t?e*.03:0,t,e),this.height=e*n,this.rig.lift=e<500?4.6:8.2}#t(t){if(!this.watching||document.hidden)return;const e=this.pacer.judge(t,this.fps);e==="scala"&&this.resize();const n=Object.keys(Gi),i=n.indexOf(this.quality);e==="meno"&&this.adaptive&&i>0&&(this.pacer.level=1,this.pacer.reset(),this.setQuality(n[i-1]),this.onQuality?.(n[i-1]))}render(t,e,n=!0,i=t){const{world:s}=this,{player:a}=s;this.#t(i);const o=Ht.x,l=Ht.z;SM(a.x,a.z);const c=o!==Ht.x||l!==Ht.z,h=c||this.fps<=30||!this.turn;this.turn++,HM(s.sea,Ht);const u=s.playerEnv,[f,d]=kt(u.twd+180);this.windVec.set(f*u.tws*re,d*u.tws*re),s.race.entries.forEach(({boat:g},m)=>{this.poses[m].heave=g.heave,this.poses[m].pitch=g.pitch}),this.focus.set(a.x-Ht.x,4,a.z-Ht.z),this.rig.update(a,this.poses[0],t,(g,m)=>s.sea.heightAt(g,m));const p=n?t:0;_h.value=2*Math.tan(this.camera.fov*Math.PI/360)/Math.max(1,this.height),s.race.entries.forEach(({boat:g},m)=>{const M=this.camera.position.distanceTo(this.yachts[m].root.position);this.yachts[m].update(g,this.poses[m],s.time,p,this.sky.light,M)});const v=this.yachts[0].water;v?.update(Math.min(p,.05),a,this.yachts[0].root,s.sea,Ht,this.sky.cover>.85),this.spray.update(a,this.poses[0].heave,this.windVec,p,this.sky.light,this.height,this.sky.shared.uSunDir.value,v),v&&p&&this.spray.rail(v.rail,a,p),this.wisps.update(s,p,this.sky.light),this.flow.update(a,p),this.course.update(s,e,u.twd,s.time),this.sky.update(p,this.camera,this.focus,this.windVec),this.foam.update(s.race.entries,s.time,p,a,s.race.floats,c||this.turn%(this.fps<=30?2:4)===1),this.ocean.update(s,this.focus,this.windVec,this.camera,this.height,this.yachts),this.renderer.shadowMap.autoUpdate=h||this.turn%2===0,Gi[this.quality].mirror?(h||this.turn%2===1)&&this.mirror.update(this.scene,this.camera,this.poses[0].heave,this.ocean.uniforms):this.ocean.uniforms.uHasMirror.value=0,this.composer?this.composer.render(t):this.renderer.render(this.scene,this.camera)}slam(t,e){this.spray.burst(t,t.heave,e),this.foam.slam(0,e),this.yachts[0].water?.wash(e),this.rig.jolt(e*.55);const[n,i]=kt(t.heading);this.foam.ripple(t.x+n*4.5,t.z+i*4.5,e*.8,1.4)}impact(t,e,n,i){this.spray.splash(t,this.world.sea.heightAt(t,e),e,n),this.foam.ripple(t,e,.35+n,.8);for(const s of i)this.yachts[s]?.knock(n);i.includes(0)&&this.rig.jolt(.25+n*.75)}sideOf(t,e){const n=this.camera.getWorldDirection(this.tmp2??=new I),i=t-Ht.x-this.camera.position.x,s=e-Ht.z-this.camera.position.z;return n.x*s-n.z*i}project(t,e,n){const i=(this.tmp??=new I).set(t-Ht.x,e,n-Ht.z).project(this.camera);return i.z>1?null:{x:(i.x*.5+.5)*this.mount.clientWidth,y:(-i.y*.5+.5)*this.mount.clientHeight}}}const bp="class40-ocean-master",Ha={version:2,courseId:"bastone",wind:14,swell:.6,swellFrom:"traverso",current:.3,currentFrom:"traverso",level:"medio",rivals:10,daytime:"giorno",quality:null,fps:null,sound:!0,trim:!0,crew:!0,seenHelp:!1,hud:"auto",name:"",mode:"solo",records:{}};function BS(r=Tp()){try{const t=JSON.parse(r?.getItem(bp)??"{}");return t&&t.version!==Ha.version&&(delete t.rivals,t.version=Ha.version),{...Ha,...t&&typeof t=="object"?t:{},records:{...t?.records??{}}}}catch{return{...Ha,records:{}}}}function wh(r,t=Tp()){try{return t?.setItem(bp,JSON.stringify(r)),!0}catch{return!1}}function Tp(){try{return globalThis.localStorage??null}catch{return null}}const Ja=r=>r<10?"leggero":r<18?"medio":r<26?"forte":"burrasca";function HS(r,t,e,n){const i=`${t}/${Ja(e)}`,s=r.records[i];return s!==void 0&&s<=n?!1:(r.records[i]=Math.round(n*10)/10,!0)}const Xc=1025,fo=9.81,VS=4636,GS=170,Eo=VS+GS,WS=35.3,yd=11.469,XS=[[0,0],[5,.385],[10,.72],[15,1],[20,1.22],[25,1.38],[30,1.48],[37,1.54],[45,1.49],[60,1.22],[75,.85],[90,.5],[121.8,0],[180,-.7]],qS=r=>Math.sign(r)*to(XS,Math.abs(r)),$S=[[0,0],[.15,3e-4],[.2,9e-4],[.3,.0052],[.35,.0102],[.4,.0195],[.45,.0315],[.5,.0405],[.6,.0495],[.8,.0585],[1,.067],[1.3,.083],[1.7,.11]];function Md(r,t=Eo){const e=Math.max(0,r)*re;if(e<.01)return 0;const n=Math.max(1e5,e*yd*.9/119e-8),i=.075/(Math.log10(n)-2)**2;return .5*Xc*WS*i*1.14*e*e+t*fo*un($S,e/Math.sqrt(fo*yd))}const Tr=[[-5.2,1.75,.1],[-3.5,1.95,.24],[-1.7,2,.35],[0,1.95,.39],[1.7,1.75,.36],[3.5,1.3,.22],[5.1,.6,.07]],Ep=27,Sd=Ep/Tr.reduce((r,[,t])=>r+2*t*1.72,0),YS=Eo*2.1,jS=Eo*(.25*12.19)**2*1.95;class KS{constructor(t=!0){this.full=t,this.heave=0,this.heaveRate=0,this.pitch=0,this.pitchRate=0,this.along=0,this.across=0,this.twist=0,this.orbital=0,this.slam=0,this.sample={y:0,ux:0,uz:0}}step(t,e,n){const[i,s]=kt(e.heading),a=-s,o=i,l=this.full?Tr:[Tr[0],Tr[3],Tr[6]],c=this.full?1:Ep/(2*Sd*1.72*l.reduce((_,[,x])=>_+x,0));let h=0,u=0,f=0,d=0,p=0,v=0,g=0,m=0;this.slam=0;for(const[_,x,S]of l){const y=x*1.72*Sd*c,E=this.heave+this.pitch*_,R=this.heaveRate+this.pitchRate*_;for(const w of this.full?[1,-1]:[0]){const b=x*.6*w,C=n.heightAt(e.x+i*_+a*b,e.z+s*_+o*b),N=C-E,O=w?y:y*2,V=j((N+S)/S,0,1);h+=Xc*fo*O*Math.max(-S,N)-5200*O*R*V,u+=_*(Xc*fo*O*Math.max(-S,N)-5200*O*R*V),f+=_*_,d+=_*C,p+=w*C/(2*x*.6),_>3?v+=w*C/(2*x*.6):_<-3&&(g+=w*C/(2*x*.6)),_>5&&(m=N+S)}}const M=this.bowOut;this.bowOut=m<.02,M&&!this.bowOut&&(this.slam=j((-(this.heaveRate+this.pitchRate*5.1)-.9)/2.2,0,1)),this.heaveRate=j(this.heaveRate+h/YS*t,-8,8),this.heave+=this.heaveRate*t,this.pitchRate=j(this.pitchRate+u/jS*t,-1.6,1.6),this.pitch=j(this.pitch+this.pitchRate*t,-.6,.6),this.along=Math.atan(d/f),this.across=this.full?Math.atan(p/l.length):0,this.twist=this.full?v/2-g/2:0,n.particle(e.x,e.z,this.sample),this.orbital=(this.sample.ux*i+this.sample.uz*s)/re,this.orbitalSide=(this.sample.ux*a+this.sample.uz*o)/re}}function wd(r,t,e,n,i){const s=(a,o)=>430*a*a/(1+(1.56*o*o/75)**2);return j(s(r,t)-s(e,n),-400,2600)*i}const Hi={tws:[6,8,10,12,14,16,20],beatAngle:[44.2,41.1,40.6,38.8,37.8,37.5,39.3],beatVmg:[4.09,4.98,5.56,5.98,6.19,6.32,6.54],runVmg:[4.12,5.26,6.36,7.23,8.04,8.99,11.18],gybeAngle:[143,145.1,145.6,149.6,147.6,146.5,138.9],speed:{52:[6.33,7.51,8.13,8.61,9.02,9.31,9.71],60:[6.76,7.91,8.51,9.06,9.54,9.86,10.36],75:[7.14,8.24,9.16,9.78,10.3,10.72,11.49],90:[7.12,8.25,9.29,10.32,11,11.61,12.63],110:[6.7,8.03,9.11,10.35,11.45,12.34,14.22],120:[6.38,7.87,9,10.22,11.25,12.46,14.81],135:[5.64,7.27,8.39,9.48,10.75,12.07,14.99],150:[4.75,6.07,7.34,8.35,9.28,10.38,12.91]}},bd=Object.keys(Hi.speed).map(Number),ZS=[{tws:4,from:6,beat:.719,speed:[.737,.75,.763,.754,.735,.718,.685,.695],run:.695,up:46,down:143},{tws:24,from:20,beat:.997,speed:[.999,1.005,1.026,1.047,1.092,1.097,1.162,1.301],run:1.3,up:39.5,down:145},{tws:30,from:24,beat:.95,speed:[.97,.98,1,1.03,1.06,1.08,1.08,1.06],run:1.05,up:41,down:147},{tws:36,from:30,beat:.88,speed:[.91,.94,.97,1,1.02,1.03,1.04,1.03],run:1.03,up:44,down:149},{tws:45,from:36,beat:.72,speed:[.78,.82,.88,.92,.94,.95,.96,.96],run:.96,up:48,down:150}],Zr=27;function JS(){const r=new Map(Hi.tws.map((t,e)=>[t,{up:Hi.beatAngle[e],beat:Hi.beatVmg[e],run:Hi.runVmg[e],down:Hi.gybeAngle[e],speed:bd.map(n=>Hi.speed[n][e])}]));for(const t of ZS){const e=r.get(t.from);r.set(t.tws,{up:t.up,down:t.down,beat:e.beat*t.beat,run:e.run*t.run,speed:e.speed.map((n,i)=>n*t.speed[i])})}return[...r].sort((t,e)=>t[0]-e[0]).map(([t,e])=>{const n=e.beat/Math.cos(Vt(e.up)),i=e.run/-Math.cos(Vt(e.down)),s=[[Zr,n*.42],[e.up-5,n*.855],[e.up,n],...bd.map((a,o)=>[a,e.speed[o]])];return e.down<149&&s.splice(s.findIndex(a=>a[0]>e.down),0,[e.down,i]),s.push([165,e.run*.985],[180,e.run*.9]),{tws:t,row:Float32Array.from({length:181},(a,o)=>o<Zr?0:to(s,o))}})}const Va=[{tws:0,row:new Float32Array(181)},...JS()];function Ys(r,t){const e=Math.min(180,Math.abs(t));if(e<Zr)return 0;const n=j(r,0,45);let i=1;for(;i<Va.length-1&&Va[i].tws<n;)i++;const s=Va[i-1],a=Va[i],o=(n-s.tws)/(a.tws-s.tws),l=Math.min(179,Math.floor(e)),c=e-l;return Le(Le(s.row[l],s.row[l+1],c),Le(a.row[l],a.row[l+1],c),o)}const Td=new Map;function wi(r){const t=Math.round(j(r,1,45)*2)/2;let e=Td.get(t);if(!e){e={up:{twa:45,vmg:0,speed:0},down:{twa:150,vmg:0,speed:0}};for(let n=Zr;n<=180;n+=.5){const i=Ys(t,n),s=i*Math.cos(Vt(n));s>e.up.vmg&&(e.up={twa:n,vmg:s,speed:i}),-s>e.down.vmg&&(e.down={twa:n,vmg:-s,speed:i})}Td.set(t,e)}return e}const Al=9.81,QS=1025,Ed=750,tw=1.75,ew=4e4,nw=26e3,Ad=9,iw=9,Rl=8,sw=18,rw=42;class aw{constructor(t={}){Object.assign(this,{x:0,z:0,heading:0,speed:0,yawRate:0,irons:!1,rudder:0,rudderCmd:0,heel:0,heelRate:0,pitch:0,heave:0,leeway:0,pushX:0,pushZ:0,mainSheet:20,headSheet:20,reef:0,reefTarget:0,headsail:"solent",headsailTarget:"solent",headAvailable:1,reefTimer:0,headTimer:0,ballast:0,ballastTarget:0,damage:0,kiteStress:0,lost:{},skill:1,surfing:!1,tws:0,twd:0,twa:0,aws:0,awa:0,sog:0,cog:0,vt:0,polar:0,power:0,mainEff:0,headEff:0,idealMain:0,idealHead:0,distanceSailed:0,steady:null},t),this.cog=this.heading,this.events=[],this.sea=new KS(!t.light)}get awaSteady(){return this.steady?.awa??this.awa}get heelSteady(){return this.steady?.heel??this.heel}emit(t,e={}){this.events.push({type:t,...e})}drainEvents(){return this.events.splice(0)}setReef(t){this.reefTarget=j(Math.round(t),0,3)}setHeadsail(t){return!ve[t]||this.lost[t]?!1:(this.headsailTarget=t,!0)}setBallast(t){this.ballastTarget=j(t,-1,1)}get manoeuvring(){return this.reefTimer>0||this.headTimer>0}#t(t){if(this.reefTimer>0?(this.reefTimer-=t,this.reefTimer<=0&&(this.reef+=Math.sign(this.reefTarget-this.reef),this.emit("reef",{reef:this.reef}))):this.reef!==this.reefTarget&&(this.reefTimer=iw),this.headTimer>0){const e=this.headTimer,n=Rl/2;this.headTimer-=t,e>n&&this.headTimer<=n&&(this.headsail=this.headsailTarget,this.headSheet=j(this.headSheet,ve[this.headsail].min,ve[this.headsail].max),this.emit("headsail",{headsail:this.headsail})),this.headAvailable=j(Math.abs(this.headTimer-n)/n,0,1),this.headTimer<=0&&(this.headTimer=0,this.headAvailable=1)}else this.headsail!==this.headsailTarget&&(this.headTimer=Rl);this.ballast=Qa(this.ballast,this.ballastTarget,t/sw)}step(t,e){const{tws:n,twd:i,currentSpeed:s=0,currentDir:a=0,sea:o=null,base:l=null}=e;this.#t(t),this.tws=n,this.twd=i,o&&(this.sea.step(t,this,o),this.heave=this.sea.heave,this.pitch=Nn(this.sea.pitch),this.sea.slam>.18&&this.speed>4&&(this.speed*=1-.07*this.sea.slam,this.emit("slam",{force:this.sea.slam})));const[c,h]=kt(i+180),[u,f]=kt(a),d=c*n-u*s,p=h*n-f*s,v=Math.hypot(d,p),g=this.twa;this.twa=oe(Nn(Math.atan2(-d,p)),this.heading);const m=Math.sign(this.twa)||1,[M,_]=kt(this.heading+this.leeway),[x,S]=kt(this.heading),y=this.heelRate*Ad*Math.cos(Vt(this.heel))/re,E=o?this.sea.pitchRate*Ad/re:0,R=d-M*this.speed-S*y+x*E,w=p-_*this.speed+x*y+S*E;this.aws=Math.hypot(R,w),this.awa=this.aws>.05?oe(Nn(Math.atan2(-R,w)),this.heading):this.twa,this.#s(g,n);const b={reef:this.reef,headsail:this.headsail,mainSheet:this.mainSheet,headSheet:this.headSheet,headAvailable:this.headAvailable,awa:this.awa},C=Eo+Math.abs(this.ballast)*Ed,N=this.#e(t,b,C,Math.sign(this.awa)||m),O=Math.abs(this.heel);this.#n(t,{plan:b,mass:C,twsWater:v,rx:d,rz:p,heelAbs:O,sea:o,base:l}),this.#i(t,m,O,o);const V=-m*j(2.3*Math.abs(N)/1e3/Math.max(this.speed,2.6)**2,0,12)*$i(.2,1.5,this.speed);this.leeway+=(V-this.leeway)*Math.min(1,t*1.5);const[z,F]=kt(this.heading+this.leeway),q=z*this.speed+u*s,G=F*this.speed+f*s;this.x+=(q*re+this.pushX)*t,this.z+=(G*re+this.pushZ)*t;const rt=Math.exp(-t*1.4);this.pushX*=rt,this.pushZ*=rt,this.sog=Math.hypot(q,G),this.distanceSailed+=this.sog*re*t,this.sog>.15&&(this.cog=Zt(Nn(Math.atan2(q,-G)))),this.#r(t),this.#a(t,O)}#e(t,e,n,i){const s=Vt(this.heel),a=CS({...e,aws:this.aws})*Math.cos(s)**2*i*(1-this.damage*.4),o=this.ballast*Ed*Al*tw*Math.cos(s),l=n*Al*qS(this.heel-Nn(this.sea.across)*.75);return this.heelRate+=(a-o-l-this.heelRate*nw)/ew*t,this.heel=j(this.heel+Nn(this.heelRate)*t,-85,85),a}#n(t,{plan:e,mass:n,twsWater:i,rx:s,rz:a,heelAbs:o,sea:l,base:c}){this.polar=Ys(i,this.twa);const h=RS({...e,tws:i});Object.assign(this,{power:h.factor,mainEff:h.mainEff,headEff:h.headEff,idealMain:h.ideal.main,idealHead:h.ideal.head});const u=Math.abs(this.twa),f=this.polar*this.skill,[d,p]=kt(this.heading),v=Math.hypot(s-d*f,a-p*f),g=j((this.aws/Math.max(1,v))**2,.2,3.2),m=un([[0,1],[22,1],[28,.9],[35,.68],[45,.36],[60,.12]],o);let M=Md(f,n)*h.factor*m*Le(1,g,$i(65,125,u))*(this.reefTimer>0?.82:1)*(1-this.damage*.5);this.vt=f*h.factor*m,M-=.5*1.225*(this.aws*re)**2*6*(1-$i(Zr-3,38,u))*Math.min(1,this.speed);let _=Md(this.speed-this.sea.orbital,n);if(_+=.5*QS*.9*(this.speed*re)**2*.07*this.rudder**2,l&&c){const y=E=>Math.max(0,Math.cos(Vt(oe(this.heading,E))));_+=wd(l.hs,l.tp,c.hs,c.tp,y(l.from)),l.swell&&(_+=wd(l.swell.hs,l.swell.tp,0,5,y(l.swell.from)))}const x=-n*Al*Math.sin(this.sea.along);this.speed=j(this.speed+(M-_+x)/(n*1.06)/re*t,0,32);const S=this.speed>Math.max(11,this.polar*1.18)&&this.sea.along<-.02;S&&!this.surfing&&this.emit("surf",{speed:this.speed}),this.surfing=S||this.surfing&&this.speed>Math.max(10,this.polar*1.06)}#i(t,e,n,i){this.rudder=Qa(this.rudder,j(this.rudderCmd,-1,1),t*2.6);const s=un([[0,1],[27,1],[38,.6],[50,.2]],n);let a=this.rudder*Math.min(13,1.2+this.speed*1.45)*s;a+=e*Math.max(0,n-18)*.17*j(this.speed/8,0,1.4),i&&(a-=j(Nn(this.sea.twist)*.16,-4,4)),Math.abs(this.twa)<rw&&this.speed<1.6&&(a-=e*2.6),Math.abs(this.twa)<32&&this.speed<1.1?this.irons=!0:Math.abs(this.twa)>50&&this.speed>Math.min(5.8,this.vt*.75)&&(this.irons=!1),this.yawRate+=(a-this.yawRate)*Math.min(1,t*1.8),this.heading=Zt(this.heading+this.yawRate*t)}#r(t){const e=this.steady??={tws:this.tws,twd:this.twd,twa:this.twa,awa:this.awa,aws:this.aws,sog:this.sog,cog:this.cog,heel:this.heel,speed:this.speed},n=Math.min(1,t/1.8),i=Math.min(1,t/3.5);e.tws+=(this.tws-e.tws)*i,e.twd=Zt(e.twd+oe(this.twd,e.twd)*i),e.awa+=oe(this.awa,e.awa)*n,Math.abs(e.awa)>180&&(e.awa-=Math.sign(e.awa)*360),e.cog=Zt(e.cog+oe(this.cog,e.cog)*n);for(const s of["aws","sog","heel","speed"])e[s]+=(this[s]-e[s])*n;e.twa=oe(e.twd,this.heading)}#s(t,e){if(!t||Math.sign(t)===Math.sign(this.twa))return;if(Math.abs(this.twa)<90){this.emit("tack");return}const n=this.mainSheet>42&&e>17;n&&(this.damage=j(this.damage+(e-15)*.008,0,.6),this.heelRate+=Math.sign(this.twa)*.5),this.emit("gybe",{violent:n})}#a(t,e){const n=ve[this.headsail];if(n.flying&&this.headAvailable>.5){const i=Math.max(0,this.aws-n.burst)/8+(Math.abs(this.awa)<45&&this.headsail==="gennaker"?Math.max(0,this.aws-14)/14:0);this.kiteStress=j(this.kiteStress+(i>0?i*.06:-.02)*t,0,1),this.kiteStress>=1&&(this.emit("sailLost",{headsail:this.headsail}),this.lost[this.headsail]=!0,this.kiteStress=0,this.headsail=this.headsailTarget="solent",this.headTimer=Rl/2)}else this.kiteStress=0;e>42?(this.damage=j(this.damage+t*.004,0,.6),this.broached||(this.broached=!0,this.emit("broach"))):e<28&&(this.broached=!1)}}const yi={bastone:{name:"Bastone",detail:"Bolina e poppa, arrivo sulla linea",legs:[[0,850,"Bolina"]]},doppio:{name:"Doppio bastone",detail:"Due giri, tre boe",legs:[[0,1e3,"Bolina"],[180,120,"Poppa"],[0,1e3,"Bolina"]]},triangolo:{name:"Triangolo",detail:"Bolina, due laschi, bolina e poppa",legs:[[0,1e3,"Bolina"],[-62,560,"Lasco"],[180,120,"Poppa"],[0,1e3,"Bolina"]]},altura:{name:"Altura 12 miglia",detail:"Quattro boe su tutte le andature",legs:[[14,5200,"Nord"],[72,6900,"Est"],[118,4300,"Sud"],[-100,2600,"Ovest"]]},libera:{name:"Uscita libera",detail:"Nessuna regata: scegli tu dove andare",legs:[]}},ow=r=>r>6?130:95,Rd=1.4,lw=(r,t)=>{const[e,n]=kt(r);return{x:e*t,z:n*t}};function Ap(r,t,e=5){const n=yi[r],[i,s]=kt(t+90),a=ow(e),o={committee:{x:i*a,z:s*a},pin:{x:-i*a,z:-s*a},x:0,z:0,up:t,half:a},l=n.legs.map(([h,u,f],d)=>({...lw(t+h,u),name:`Boa ${d+1}`,label:f,index:d})),c={x:0,z:0};return l.forEach((h,u)=>{const f=u?l[u-1]:c,d=l[u+1]??{x:0,z:0},p=(h.x-f.x)/Xe(f.x,f.z,h.x,h.z),v=(h.z-f.z)/Xe(f.x,f.z,h.x,h.z),g=Xe(h.x,h.z,d.x,d.z),m=(d.x-h.x)/g,M=(d.z-h.z)/g,_=oe(On(h.x,h.z,d.x,d.z),On(f.x,f.z,h.x,h.z));h.side=Math.abs(_)>165||_<0?"port":"starboard";let x=p-m,S=v-M;const y=Math.hypot(x,S)||1;h.gate={x:x/y,z:S/y},h.prev=f}),{id:r,name:n.name,twd:t,line:o,marks:l,length:cw(l)}}function cw(r){let t=0,e=0,n=0;for(const i of r)t+=Xe(e,n,i.x,i.z),e=i.x,n=i.z;return t+Xe(e,n,0,0)}function si(r,t,e){const[n,i]=kt(r.line.up);return t*n+e*i}const Rp=(r,t,e)=>{const[n,i]=kt(r.line.up+90);return t*n+e*i};function Cd(r,t,e){const n=si(r,t.x,t.z),i=si(r,e.x,e.z);if(n<0==i<0)return 0;const s=n/(n-i),a=Rp(r,t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s);return Math.abs(a)>r.line.half?0:i>=0?1:-1}function hw(r,t,e,n=900){const i=r.gate,s=t.x-r.x,a=t.z-r.z,o=e.x-r.x,l=e.z-r.z,c=i.x*a-i.z*s,h=i.x*l-i.z*o;if(c<0==h<0)return!1;const u=c/(c-h),f=(s+(o-s)*u)*i.x+(a+(l-a)*u)*i.z;if(f<=0||f>n)return!1;const d=h>c;return r.side==="starboard"?d:!d}function Pd(r,t,e=22){const n=r.side==="port"?1:-1,i=r.gate,s=On(r.prev.x,r.prev.z,r.x,r.z),[a,o]=kt(s+90*n);return t===0?{x:r.x+a*e,z:r.z+o*e}:{x:r.x+i.x*e-a*e*.9,z:r.z+i.z*e-o*e*.9}}function Ld(r,t,e,n=6){if(!r)return{tws:t.tws,twd:t.twd};const i=Math.min(1,e/n);return r.tws+=(t.tws-r.tws)*i,r.twd=Zt(r.twd+oe(t.twd,r.twd)*i),r}function Nr(r,t,e=.055){const n=r.irons?Zt(r.twd-(Math.sign(r.twa)||1)*62):t,i=oe(n,r.heading);return j(i*e-r.yawRate*.11,-1,1)}function uw(r,t,e,n){const i=Math.sin(Vt(oe(n.dir,r)))*n.speed;return-e-Nn(Math.asin(j(i/Math.max(2,t),-.6,.6)))}class Cp{constructor({minHold:t=40,overstand:e=2}={}){this.minHold=t,this.overstand=e,this.reset()}reset(){this.tack=0,this.held=1e9,this.meanTwd=null}plan(t,e,{twd:n,tws:i,current:s={speed:0,dir:0}},a=0){this.held+=a,this.meanTwd=this.meanTwd===null?n:Zt(this.meanTwd+oe(n,this.meanTwd)*Math.min(1,a/150));const o=On(t.x,t.z,e.x,e.z),l=Xe(t.x,t.z,e.x,e.z),c=oe(n,o),h=wi(i),u=Math.min(5,Math.abs(t.leeway)),f=h.up.twa+u,d=h.down.twa;let p="reach",v,g;if(Math.abs(c)<f||Math.abs(c)>d){p=Math.abs(c)<90?"up":"down";const _=p==="up"?h.up.twa:d,x=p==="up"?f:d;(!this.tack||this.mode!==p)&&(this.tack=this.#e(t,c,p));const S=p==="up"?this.tack*c<=-(x-1)+(l<60?12:0):this.tack*c<0&&Math.abs(c)<=x+1,y=oe(n,this.meanTwd)*this.tack,E=p==="up"?y<-6:y>7;this.held>6&&(S||E&&this.held>this.minHold&&l>250)&&this.#t(-this.tack),v=Zt(n-this.tack*_),g=p==="up"?h.up.vmg:h.down.vmg}else{this.tack=Math.sign(c)||1;const _=Ys(i,c);v=Zt(o+uw(o,_,t.leeway,s)),g=_}this.mode=p;const m=Math.cos(Vt(oe(s.dir,o)))*s.speed,M=Math.max(.2,g+m);return{heading:v,mode:p,bearing:o,range:l,vmg:M,eta:l/(M*re),tack:this.tack,twa:oe(n,v)}}escape(){this.tack&&this.#t(-this.tack)}#t(t){this.tack=t,this.held=0}#e(t,e,n){return this.held=0,Math.abs(e)>(n==="up"?8:0)&&(n==="up"||180-Math.abs(e)>6)?Math.sign(e):Math.sign(t.twa)||1}}function dw(r,t,e){const n=wi(t),i=e==="up"?n.up.twa:n.down.twa;return[Zt(r-i+180),Zt(r+i+180)]}const Cl=["off","heading","wind","route"];class fw{constructor(){this.navigator=new Cp,this.mode="off",this.target=0,this.manoeuvre=null,this.course=null}set(t,e){if(this.mode=t,this.manoeuvre=null,this.course=null,this.plan=null,this.stay=null,t==="heading"&&(this.target=Math.round(e.heading)%360),t==="wind"){const n=e.steady?.twa??e.twa;this.target=Math.sign(n||1)*j(Math.round(Math.abs(n)),34,172)}t==="route"&&this.navigator.reset()}turn(t){const e=t.steady?.twa??t.twa,n=Math.abs(e)<90,i=wi(t.steady?.tws??t.tws),s=n?Math.max(Math.abs(e),i.up.twa):Math.min(Math.abs(e),i.down.twa);return this.manoeuvre={type:n?"tack":"gybe",twa:-Math.sign(e||1)*Math.round(s),time:0,asked:!0},this.manoeuvre.type}adjust(t){if(this.mode==="heading")this.target=Zt(this.target+t);else if(this.mode==="wind"){const e=Math.sign(this.target||1);this.target=e*j(e*(this.target-t),34,172)}}get steering(){return this.mode!=="off"||!!this.manoeuvre}update(t,e,n,i){const s=this.#e(t,e,n,i);return s===null&&(this.course=null),s}follow(t,{heading:e,urgent:n}){return this.plan=null,this.#t(t,e,n?.08:.05)}#t(t,e,n){return this.course=e,Nr(t,e,n)}#e(t,e,n,i){if(this.manoeuvre)return this.#n(t,e,i);if(this.mode==="heading")return this.#t(t,this.target);if(this.mode==="wind")return this.#t(t,Zt(i.twd-this.target),.05);if(this.mode==="route"&&n){if(this.plan=this.navigator.plan(t,n,i,e),this.stay&&(this.stay.left-=e)>0)return this.plan.heading=Zt(i.twd-this.stay.twa),this.#t(t,this.plan.heading);this.stay=null;const s=oe(i.twd,this.plan.heading);return Math.sign(s)!==Math.sign(t.twa)&&Math.abs(s)>25&&Math.abs(s)<172&&this.plan.mode!=="reach"&&(this.manoeuvre={type:this.plan.mode==="up"?"tack":"gybe",twa:s,time:0}),this.#t(t,this.plan.heading)}return null}#n(t,e,n){const i=this.manoeuvre,s=Zt(n.twd-i.twa);i.time+=e,this.course=s,i.type==="gybe"&&Math.sign(t.twa)!==Math.sign(i.twa)&&(t.mainSheet=Math.max(12,t.mainSheet-34*e));const a=Math.sign(t.twa)===Math.sign(i.twa);if(Math.abs(oe(t.heading,s))<5&&a||i.time>45)return this.manoeuvre=null,this.mode==="wind"&&(this.target=i.twa),this.mode==="heading"&&(this.target=Math.round(s)%360),this.mode==="route"&&(this.navigator.tack=Math.sign(i.twa),this.navigator.held=0,i.asked&&(this.stay={twa:i.twa,left:30})),0;if(a)return Nr(t,s,.07);if(t.irons)return Nr(t,0);const o=Math.sign(t.twa)||1,l=i.type==="gybe"&&t.mainSheet>38&&Math.abs(t.twa)>168?.1:1;return(i.type==="tack"?o:-o)*.9*l}}function Pp(r,t){const e=Math.sign(r.twa)||1,n=Math.sign(t.twa)||1;if(e!==n)return e<0?{boat:r,rule:"mure a sinistra"}:{boat:t,rule:"mure a sinistra"};const i=oe(On(r.x,r.z,t.x,t.z),r.heading),s=oe(On(t.x,t.z,r.x,r.z),t.heading);return Math.abs(i)>135&&Math.abs(s)<90?{boat:t,rule:"libera dalla poppa"}:Math.abs(s)>135&&Math.abs(i)<90?{boat:r,rule:"libera dalla poppa"}:Math.sign(s)!==e?{boat:t,rule:"sopravento"}:{boat:r,rule:"sopravento"}}function Lp(r,t,e){const{boat:n}=r,i=n.steady?.twa??n.twa,s=r.started&&!r.finished?t.course.marks[r.leg]:null;if(!s||Xe(n.x,n.z,s.x,s.z)>Math.max(110,n.speed*re*22))return i;const a=t.course.marks[r.leg+1]??{x:0,z:0},o=Math.max(40,Math.abs(oe(e,On(s.x,s.z,a.x,a.z))));return Math.abs(i)>o?Math.sign(i||1)*o:i}const pw=[0,8,-8,16,-16,26,-26,38,-38,54,-54,75,-75,100,-100],Pl=55;class Jr{constructor({slot:t=0,startDelay:e=2,minHold:n=45,patrol:i=50}={}){this.slot=t,this.startDelay=e,this.patrol=i,this.reach=t>0?-1:1,this.phase="attesa",this.nav=new Cp({minHold:n}),this.crew=new Sp,this.twsSmooth=null,this.avoid=0,this.luff=!1}static destination(t,e){if(!t.started)return Jr.startPoint(t.boat,e);const n=e.marks[t.leg];if(!n)return{x:0,z:0};const{boat:i}=t,s=Xe(n.prev.x,n.prev.z,n.x,n.z),a=(n.x-n.prev.x)/s,o=(n.z-n.prev.z)/s,l=n.side==="port"?1:-1,c=i.x-n.x,h=i.z-n.z,u=c*a+h*o,f=(-c*o+h*a)*l;return Math.hypot(c,h)>130||u<-10?Pd(n,0):f>3||c*n.gate.x+h*n.gate.z>6&&u>8?Pd(n,1):{x:n.x-a*45-o*40*l,z:n.z-o*45+a*40*l}}static startPoint(t,e){const n=-si(e,t.x,t.z),[i,s]=kt(e.line.up),[a,o]=kt(e.line.up+90),l=t.x*a+t.z*o,{half:c}=e.line,h=Math.abs(l)<c-7+Math.max(0,n)*.5;return n>-4&&h?{x:i*25+a*j(l,-c*.6,c*.6),z:s*25+o*j(l,-c*.6,c*.6)}:{x:-i*90+a*j(l,-c*.4,c*.4),z:-s*90+o*j(l,-c*.4,c*.4)}}update(t,e,n,i){const{boat:s}=e;this.twsSmooth=this.twsSmooth===null?i.tws:this.twsSmooth+(i.tws-this.twsSmooth)*Math.min(1,t/20);const a=n.clock>=0;this.crew.update(t,s,this.twsSmooth,Lp(e,n,i.twd),{allowFlying:a,ballast:n.clock>-40?null:0});const{heading:o,urgent:l}=this.#n(t,e,n,i,n.clock<0||e.ocs);s.rudderCmd=Nr(s,o,l?.08:.05),this.trim(t,s)}trim(t,e){Mp(e,t),this.luff&&(e.mainSheet=Math.min(85,e.mainSheet+50*t),e.headSheet=Math.min(80,e.headSheet+50*t)),Math.abs(e.twa)>165&&(e.mainSheet=Math.max(20,e.mainSheet-40*t))}#t(t,e,n,i){const{boat:s}=e,{course:a}=n,{up:o,half:l}=a.line;if(this.luff=!1,e.ocs)return Zt(o+180+(this.slot>0?15:-15));const c=wi(i.tws).up,h=Math.max(.6,c.vmg*re*un([[8,.9],[18,.86],[30,.72]],i.tws)),u=Math.tan(c.twa*Math.PI/180),f=-n.clock+this.startDelay,d=-si(a,s.x,s.z),p=Rp(a,s.x,s.z),v=(l-12)*this.slot,g=h*Pl+8,m={across:v+g*u,below:g},M=Math.hypot(p-m.across,d-m.below),_=Math.max(2.2,c.speed*re*.8);if(this.phase==="attesa"&&f<Pl+34+M/_&&(this.phase="ritorno",this.nav.reset()),this.phase==="ritorno"&&(M<22||f<Pl||d<m.below&&Math.abs(p-v-d*u)<14)&&(this.phase="lancio"),this.phase==="attesa")return this.#e(s,i,o,p-m.across+30,d-m.below-this.patrol);if(this.phase==="ritorno"){const[E,R]=kt(o+90),[w,b]=kt(o);return this.nav.plan(s,{x:E*m.across-w*m.below,z:R*m.across-b*m.below},{...i,current:n.current},t).heading}const x=(d-6)/h,S=j(1-s.speed/c.speed,0,1)*11;this.luff=x+S<f-.8||d<13&&f>3.5;const y=j((p-v-d*u)*-.3,-22,9);return Zt(i.twd-c.twa+y)}#e(t,e,n,i,s){i*this.reach>65&&(this.reach=-this.reach,this.swing=s>10&&t.speed>4.5?"vira":"stramba");const a=Zt(n+90*this.reach-j(s*.5,-28,32)*this.reach),o=oe(a,t.heading);if(this.swing&&Math.abs(o)<70&&(this.swing=null),!this.swing)return a;const l=Math.sign(t.twa)||1;return Math.sign(oe(e.twd,a))===Math.sign(t.twa)?a:Zt(t.heading+(this.swing==="vira"?l:-l)*60)}start(t,e,n,i){return this.#n(t,e,n,i,!0)}#n(t,e,n,i,s){if(this.think=(this.think??0)+t,this.choice&&this.think<.1)return this.luff=this.choice.luff,this.choice;const a=s?this.#t(this.think,e,n,i):this.#i(this.think,e,n,i),[o,l]=this.#r(a,e,n,i);return this.think=0,this.choice={heading:o,urgent:l,luff:this.luff}}#i(t,e,n,i){this.luff=!1;const s=Jr.destination(e,n.course),a=e.started?e.leg:si(n.course,e.boat.x,e.boat.z)>4?"back":"start";return a!==this.legKey&&(this.legKey=a,this.nav.reset()),this.covered=i.shade&&this.nav.mode==="up"?(this.covered??0)+t:0,this.covered>14&&this.nav.held>30&&n.remaining(e)>400&&(this.nav.escape(),this.covered=0),this.plan=this.nav.plan(e.boat,s,{...i,current:n.current},t),this.plan.heading}#r(t,e,n,i){const{boat:s}=e,a=[];for(const o of n.entries){if(o===e||o.finished)continue;const l=o.boat.x-s.x,c=o.boat.z-s.z,h=Math.hypot(l,c);if(h>85)continue;const[u,f]=kt(o.boat.cog),[d,p]=kt(o.boat.heading),v=o.boat.sog*re;a.push({dx:l,dz:c,vx:u*v,vz:f*v,fx:d,fz:p,duty:Pp(s,o.boat).boat===s,range:h})}if(a.length){const o=Math.max(4,s.sog)*re,l=oe(i.twd,s.heading);let c=null;for(const h of pw){const u=Zt(t+h),[f,d]=kt(u),p=oe(i.twd,u);let v=Math.abs(h)*.55;h&&Math.abs(p)<36&&(v+=45),h&&Math.sign(p)!==Math.sign(l)&&(v+=22);let g=0;for(const m of a){const M=m.vx-f*o,_=m.vz-d*o,x=M*M+_*_,S=x<.02?2.5:j(-(m.dx*M+m.dz*_)/x,2.5,13),y=m.dx+M*S,E=m.dz+_*S,R=Math.hypot((y*m.fx+E*m.fz)/19,(y*-m.fz+E*m.fx)/13);R<1&&(g+=(1-R*.75)*(1-S*.05)*(m.duty?1:m.range<30?.8:.4))}v+=g*300,(!c||v<c.cost)&&(c={cost:v,h:u,off:h,risk:g})}if(c.risk>.45&&n.clock<-8&&a.some(h=>h.duty&&h.range<30)&&(this.luff=!0),c.off)return[c.h,!0]}for(const o of[...n.course.marks,n.course.line.committee,n.course.line.pin]){const l=Xe(s.x,s.z,o.x,o.z);if(l>45||l<.5)continue;const c=oe(On(s.x,s.z,o.x,o.z),s.cog),h=Math.sin(c*Math.PI/180)*l;if(Math.abs(c)<80&&Math.abs(h)<8){const u=o.side==="starboard"?-1:o.side==="port"?1:-(Math.sign(h)||1);return[Zt(s.heading+u*22),!0]}}return[t,!1]}}const qc=[{at:300,name:"Segnale di avviso",text:"Cinque minuti: bandiera di classe"},{at:240,name:"Preparatorio",text:"Quattro minuti: bandiera P, da ora sei in regata"},{at:60,name:"Ultimo minuto",text:"Un minuto: la bandiera P scende"}],Mn=11,bh={facile:{name:"Facile",skill:[.84,.9]},medio:{name:"Medio",skill:[.91,.965]},esperto:{name:"Esperto",skill:[.97,1]}},po=[{name:"Maestrale",sail:"ITA 112",color:2060171},{name:"Vent Debout",sail:"FRA 87",color:13124911},{name:"Black Swan",sail:"SUI 163",color:2237996},{name:"Nordlicht",sail:"GER 154",color:4161359},{name:"Cabo Norte",sail:"ESP 131",color:14262811},{name:"Grey Heron",sail:"GBR 168",color:5922680},{name:"Aurora",sail:"NOR 144",color:6271968},{name:"Saudade",sail:"POR 118",color:14049172},{name:"Libeccio",sail:"ITA 127",color:8011663},{name:"Oranje Wind",sail:"NED 151",color:10207034}],mw={sail:"ITA 40",color:15234107},Ip=r=>r?{sail:po[Mn-1-r].sail,color:po[Mn-1-r].color}:mw,Ll={contact:30,mark:15},Id=3200;class gw{constructor({courseId:t="bastone",twd:e=0,tws:n=14,level:i="medio",rivals:s=4,seed:a=11,current:o={speed:0,dir:0},crew:l=[{id:"io",name:"Tu"}],me:c=l[0].id}={}){this.free=t==="libera";const h=this.free?0:Math.max(0,Math.min(s,po.length,Mn-l.length));this.course=Ap(t,e,l.length+h),this.referee=!0,this.calls=[],this.clock=this.free?0:-300,this.current=o,this.events=[];const u=bi(a),{pin:f,committee:d}=this.course.line;this.floats=this.free?[]:[...this.course.marks.map(z=>new Sl(z,{radius:Rd,mark:z})),new Sl(f,{radius:Rd*.8,mass:300,mark:{...f,name:"Boa di partenza"}}),new Sl(d,{radius:2.6,mass:7e3,slack:2.5,heavy:!0,mark:{...d,name:"Barca comitato"}})];const{reef:p,headsail:v}=Mh(n,45),g={reef:p,reefTarget:p,headsail:v,headsailTarget:v,mainSheet:14,headSheet:12,heel:12,ballast:0},[m,M]=bh[i].skill,_=wi(n);this.entries=[];const x=_.up.vmg*re,S=l.length+h,[y,E]=kt(e+90),[R,w]=kt(e),b=z=>{const F=Array.from({length:z},(q,G)=>G);for(let q=z-1;q>0;q--){const G=Math.floor(u()*(q+1));[F[q],F[G]]=[F[G],F[q]]}return F},C=b(S),N=b(S),O=z=>{if(this.free)return{x:y*z*45,z:E*z*45,heading:Zt(e-70),speed:5,twa:70};const F=N[z]%3,q=Math.floor(N[z]/3),G=F%2?1:-1,rt=(q-Math.floor((S-1)/3)/2)*78+F*22-22,ht=130+F*62;return{x:y*rt-R*ht,z:E*rt-w*ht,heading:Zt(e+90*G),speed:_.up.speed*.6,twa:-90*G}},V=(z,F,q,G,rt)=>{const ht=S>1?-.74+1.66*C[z]/(S-1):.3;this.entries.push({...F,slot:ht,boat:new aw({light:G,...O(z),...g,skill:q}),skipper:new Jr({slot:ht,startDelay:rt,minHold:35+u()*50,patrol:10+u()*60,run:x}),leg:0,started:this.free,ocs:!1,finished:!1,time:null,penalty:0,splits:[],lastContact:-1e9,lastMark:-1e9,remote:!1,fresh:!1})};l.forEach((z,F)=>V(F,{id:z.id,name:z.name,human:!0,player:z.id===c,...Ip(F)},1,z.id!==c,3)),po.slice(0,h).forEach((z,F)=>V(l.length+F,{id:`pc${F}`,...z},m+(M-m)*u(),!0,2+u()*(i==="esperto"?2:i==="medio"?5:11))),this.entries.sort((z,F)=>(F.player?1:0)-(z.player?1:0))}get player(){return this.entries[0]}emit(t,e,n={}){this.events.push({type:t,entry:e,...n})}drainEvents(){return this.events.splice(0)}step(t,e){const n=this.clock;if(this.clock+=t,!this.free){n<0&&this.clock>=0&&this.#t();for(const i of qc)n<-i.at+1e-6&&this.clock>=-i.at+1e-6&&this.emit("signal",null,{signal:i});this.entries.forEach((i,s)=>{!i.finished&&!(i.remote&&i.fresh)&&this.#e(i,e[s])}),this.#n()}}#t(){for(const t of this.entries){if(t.remote&&t.fresh)continue;const[e,n]=kt(t.boat.heading);t.ocs=si(this.course,t.boat.x+e*6.1,t.boat.z+n*6.1)>0,t.ocs&&this.emit("ocs",t)}this.emit("gun",null)}#e(t,e){const n=t.boat;if(this.clock<0)return;if(!t.started){if(t.ocs){si(this.course,n.x,n.z)<-6.5&&(t.ocs=!1,this.emit("ocsClear",t));return}Cd(this.course,e,n)===1&&(t.started=!0,t.startTime=this.clock,this.emit("started",t));return}const i=this.course.marks[t.leg];i?hw(i,e,n)&&(t.leg++,t.splits.push(this.clock),this.emit("mark",t,{mark:i})):Cd(this.course,e,n)===-1&&(t.finished=!0,t.time=this.clock+t.penalty,this.emit("finish",t))}#n(){const t=this.entries;for(let e=0;e<t.length;e++){for(const n of this.floats)this.#i(t[e],n);for(let n=e+1;n<t.length;n++){const i=t[e],s=t[n];if(!this.referee&&e)break;const a=_S(i.boat,s.boat);if(!a)continue;a.impulse>60&&this.emit("hit",i,{other:s,impulse:a.impulse,x:a.x,z:a.z});for(const c of[i,s])a.impulse>Id&&!(c.remote&&c.fresh)&&(c.boat.damage=Math.min(.6,c.boat.damage+(a.impulse-Id)/9e4));if(!this.referee||i.finished||s.finished||this.clock-Math.max(i.lastContact,s.lastContact)<15)continue;i.lastContact=s.lastContact=this.clock;const o=Pp(i.boat,s.boat),l=o.boat===i.boat?i:s;this.sentence(l,l===i?s:i,o.rule,this.clock>=0?Ll.contact:0)}}}sentence(t,e,n,i){t.remote&&t.fresh||(t.penalty+=i),this.referee&&(this.calls.push({n:(this.calls.at(-1)?.n??0)+1,who:t.id,other:e.id,rule:n,seconds:i}),this.calls.length>6&&this.calls.shift()),this.emit("contact",t,{other:e,rule:n,seconds:i})}#i(t,e){const n=e.collide(t.boat);n&&(n.impulse>30&&this.emit("hit",t,{float:e,impulse:n.impulse,x:n.x,z:n.z}),!(t.finished||this.clock<0||this.clock-t.lastMark<20||t.remote&&t.fresh)&&(t.lastMark=this.clock,t.penalty+=Ll.mark,this.emit("touch",t,{mark:e.mark,seconds:Ll.mark})))}toLine(t){const e=t.boat,[n,i]=kt(e.heading),[s,a]=kt(e.cog),o=-si(this.course,e.x+n*6.1,e.z+i*6.1),l=si(this.course,s,a)*e.sog*re;return{gap:o,time:o<=0?0:l>.25?o/l:null}}remaining(t){if(t.finished)return 0;let{x:e,z:n}=t.boat,i=0;for(const s of this.course.marks.slice(t.leg))i+=Xe(e,n,s.x,s.z),e=s.x,n=s.z;return i+Xe(e,n,0,0)+(t.started?0:1)}standings(){return[...this.entries].sort((t,e)=>t.finished&&e.finished?t.time-e.time:t.finished!==e.finished?t.finished?-1:1:this.remaining(t)+t.penalty*3-(this.remaining(e)+e.penalty*3)).map((t,e)=>({entry:t,place:e+1}))}}const xr=1/60,Il={trim:.02,crew:.01,route:.01};class Dd{constructor({conditions:t,courseId:e,level:n,rivals:i,seed:s=11,crew:a,me:o}){this.conditions={...t};const l=this.conditions;this.wind=new kM({...l,seed:s}),this.current={speed:l.currentSpeed??0,dir:l.currentDir??0},this.sea=new FM({...this.#t(),seed:s}),this.base=Ns(l.tws),this.race=new gw({courseId:e,twd:l.twd,tws:l.tws,level:n,rivals:i,seed:s,current:this.current,crew:a,me:o}),this.pilot=new fw,this.assist={trim:!0,crew:!1},this.helm=0,this.steered=!1,this.route=[],this.twsSmooth=l.tws,this.crew=new Sp,this.shade=null,this.accumulator=0,this.time=0,this.playerEnv=this.wind.at(this.player.x,this.player.z)}get waypoint(){return this.route[0]??null}set waypoint(t){this.route=t?[t]:[]}get player(){return this.race.player.boat}#t(){const t=this.conditions,e=Ns(t.tws,t.fetch);return{hs:t.hs??e.hs,tp:t.tp??e.tp,from:t.waveFrom??t.twd,swell:t.swell?.hs>.05?t.swell:null,current:this.current}}setConditions(t,e=!0){const n=Object.assign(this.conditions,t);this.wind.set(n,this.player),this.base=Ns(n.tws),this.current.speed=n.currentSpeed??0,this.current.dir=n.currentDir??0,e&&this.sea.transitionTo(this.#t())}windFor(t){const{x:e,z:n}=t.boat,i=this.wind.at(e,n);let s=1,a=null,o=1;for(const l of this.race.entries){if(l===t||Math.abs(l.boat.x-e)>200||Math.abs(l.boat.z-n)>200)continue;const c=BM(e,n,l.boat);o*=c,c<s&&(s=c,a=l)}return i.tws*=Math.max(.45,o),i.shade=s<.9?a:null,i}nextGust(t=25){const{wind:e,player:n}=this,i=e.gust-e.tws;if(i<1.2)return null;const[s,a]=kt(n.cog),[o,l]=e.axis,c=n.sog*re,h=e.tws*re*.8,u=d=>e.gustAt(n.x+(s*c-o*h)*d,n.z+(a*c-l*h)*d),f=d=>Math.round(e.tws+Math.max(0,d)*i);if(u(0)>.34)return{in:0,tws:f(u(0))};for(let d=1;d<=t;d++)if(u(d)>.42)return{in:d,tws:f(Math.max(u(d),u(d+2),u(d+4)))};return null}destination(){if(this.waypoint)return this.waypoint;const{race:t}=this,e=t.player;return t.free||e.finished?null:Jr.destination(e,t.course)}advance(t,e=1){this.accumulator+=Math.min(t,.1)*e;let n=0;for(;this.accumulator>=xr&&n++<120;)this.tick(xr),this.accumulator-=xr;n>=120&&(this.accumulator=0)}advanceTo(t){const e=t-this.time;e>120&&this.skip(e-1);for(let n=0;this.time+xr<=t&&n<900;n++)this.tick(xr)}skip(t){this.time+=t,this.wind.advance(t),this.sea.advance(t);const e=this.race.entries.map(({boat:n})=>({x:n.x,z:n.z}));this.race.step(t,e)}tick(t){this.time+=t,this.wind.advance(t),this.sea.advance(t);const e=this.race.entries.map(({boat:i})=>({x:i.x,z:i.z}));this.count=(this.count??0)+1,this.race.entries.forEach((i,s)=>{if(i.player)this.#r(t,i);else{const{boat:a,ahead:o}=i;if((this.count+s)%2){this.#e(t,i);return}let l=t;o&&(a.x-=o.x,a.z-=o.z,a.heading=Zt(a.heading-o.h),l+=o.dt,i.ahead=null);const c=this.windFor(i);i.air=Ld(i.air,c,l),i.finished&&!(i.remote&&i.fresh)?this.#i(a,l):i.remote&&i.fresh?this.#n(l,i):i.skipper.update(l,i,this.race,{...i.air,shade:c.shade}),a.step(l,this.#s(c))}});for(const i of this.race.floats)i.step(t,this.sea,this.current,this.wind.at(i.x,i.z));this.race.step(t,e);const n=this.waypoint;n&&Math.hypot(this.player.x-n.x,this.player.z-n.z)<25&&(this.route.shift(),this.race.emit("waypoint",this.race.player,{left:this.route.length}))}#e(t,e){const{boat:n}=e,[i,s]=kt(n.cog),a=n.sog*re*t;e.ahead={x:i*a,z:s*a,h:n.yawRate*t,dt:t},n.x+=e.ahead.x,n.z+=e.ahead.z,n.heading=Zt(n.heading+e.ahead.h)}#n(t,{boat:e,fix:n}){if(!n)return;const i=Math.min(1,t/.35);e.x+=n.x*i,e.z+=n.z*i,e.heading=Zt(e.heading+n.h*i),n.x-=n.x*i,n.z-=n.z*i,n.h-=n.h*i}#i(t,e){t.setHeadsail("solent"),t.rudderCmd=Nr(t,Zt(t.twd-(Math.sign(t.twa)||1)*75)),Mp(t,e),Math.abs(t.twa)<95&&(t.mainSheet=Math.min(85,t.mainSheet+40*e),t.headSheet=Math.min(80,t.headSheet+40*e))}#r(t,e){const{boat:n}=e,i=this.playerEnv=this.windFor(e);if(this.air=Ld(this.air,i,t),this.shade=i.shade,this.twsSmooth+=(i.tws-this.twsSmooth)*Math.min(1,t/20),this.assist.crew){const o=this.pilot.manoeuvre,c=this.race.free||this.race.clock>-40?o?.type==="tack"&&n.ballastTarget?Math.sign(o.twa):null:0;this.crew.update(t,n,this.twsSmooth,Lp(e,this.race,this.air.twd),{ballast:c,allowFlying:this.race.free||this.race.clock>=0})}this.helm?(this.steered=!0,this.pilot.manoeuvre=null):this.steered&&(this.steered=!1,this.pilot.mode!=="off"&&this.pilot.set(this.pilot.mode==="route"?"wind":this.pilot.mode,n));const{skipper:s}=e;s.luff=!1,this.starting=this.pilot.mode==="route"&&!this.waypoint&&!this.race.free&&this.race.clock<0;const a=this.helm?null:this.starting&&!this.pilot.manoeuvre?this.pilot.follow(n,s.start(t,e,this.race,this.air)):this.pilot.update(n,t,this.destination(),{...this.air,current:this.current});n.rudderCmd=a??this.helm,n.skill=1-(this.assist.trim?Il.trim:0)-(this.assist.crew?Il.crew:0)-(this.pilot.mode==="route"?Il.route:0),this.assist.trim&&this.pilot.manoeuvre?.type!=="gybe"&&s.trim(t,n),n.step(t,this.#s(i))}#s(t){return{tws:t.tws,twd:t.twd,currentSpeed:this.current.speed,currentDir:this.current.dir,sea:this.sea,base:this.base}}}const Ga={solent:["Il solent","cazzato"],trinchetta:["La trinchetta","cazzata"],code0:["Il code 0","cazzato"],gennaker:["Il gennaker","cazzato"]};function vw(r,t){const{race:e,air:n}=r,i=-e.clock;if(i>70){const l=n?oe(n.twd,e.course.line.up):0;return Math.abs(l)>3?`Vento girato di ${Math.round(Math.abs(l))}°: conviene partire ${l>0?"vicino al comitato":"vicino alla boa"}`:null}const{gap:s,time:a}=e.toLine(t);if(s<0)return"Sei oltre la linea: rientra prima del via";if(r.starting&&r.helm===0)return null;if(a===null)return i<35?"Punta la linea: il via è vicino":null;const o=Math.round(i-a);return o>8&&s<120?`In anticipo di ${o} s: lasca o allontanati`:o<-8?`In ritardo di ${-o} s: cazza e punta la linea`:null}function xw(r){const{race:t,player:e,assist:n}=r,i=t.player,s=Math.abs(e.heelSteady),a=Math.abs(e.steady?.twa??e.twa);if(i.ocs)return"Partenza anticipata: torna sotto la linea e riattraversala";if(e.irons&&e.speed<2)return"Sei fermo nel vento: poggia per riprendere velocità";if(s>36)return n.trim?"Sbandamento eccessivo: riduci tela o poggia":"Sbandamento eccessivo: lasca la randa";if(e.kiteStress>.45)return`${Ga[e.headsail][0]} sta per rompersi: ammaina`;if(a>172&&e.tws>12)return"Rischio di strambata: orza un poco";if(r.shade&&(t.free||t.clock>5))return`Sei nella coperta di ${r.shade.name}: cerca aria pulita`;if(!t.free&&t.clock<0&&t.clock>-130){const l=vw(r,i);if(l)return l}if(e.manoeuvring||r.pilot.manoeuvre)return null;if(!n.trim){const l=e.mainSheet-e.idealMain,c=e.headSheet-e.idealHead;if(l>10)return"La randa fileggia: cazza";if(c>10)return`${Ga[e.headsail][0]} fileggia: cazza`;if(l<-18)return"La randa è troppo cazzata: lasca";if(c<-18)return`${Ga[e.headsail][0]} è troppo ${Ga[e.headsail][1]}: lasca`}if(!n.crew&&t.clock>5){const l=Mh(r.twsSmooth,e.twa,{reef:e.reefTarget,headsail:e.headsailTarget});if(l.reef>e.reefTarget&&s>25)return"Troppa tela: prendi una mano di terzaroli";if(l.reef<e.reefTarget)return"Puoi togliere una mano di terzaroli";if(ve[l.headsail].flying&&e.headsailTarget!==l.headsail&&!e.lost[l.headsail])return`Angolo buono per il ${ve[l.headsail].name.toLowerCase()}`;if(!ve[l.headsail].flying&&ve[e.headsailTarget].flying)return`Troppo stretto o troppo vento per il ${ve[e.headsailTarget].name.toLowerCase()}`;if(s>20&&l.ballast&&e.ballastTarget!==l.ballast)return"Riempi la zavorra sopravento"}return Math.abs(oe(e.cog,e.heading))>160?"La corrente ti porta indietro":null}const L=r=>document.getElementById(r),Be=(r,t=1)=>r.toFixed(t).replace(".",",");function It(r,t){r.textContent!==t&&(r.textContent=t)}function _n(r,t,e){const n=L(r);n.setAttribute("role","radiogroup"),n.replaceChildren(...(Array.isArray(t)?t:Object.entries(t)).map(([a,o])=>{const l=document.createElement("label"),c=document.createElement("input"),h=document.createElement("span");return Object.assign(c,{type:"radio",name:`seg-${r}`,value:a}),h.textContent=o,c.addEventListener("change",()=>e(a)),c.addEventListener("click",u=>{u.detail&&c.blur()}),l.append(c,h),l}));const i=[...n.querySelectorAll("input")],s=a=>i.forEach(o=>{o.checked=o.value===String(a)});return s.input=a=>i.find(o=>o.value===String(a)),s}const _w={off:"A mano",heading:"Prua",wind:"Vento",route:"Rotta"},yw=[["A D / ← →","Timone"],["W S","Cazza e lasca la randa"],["E Q","Cazza e lasca la vela di prua"],["T","Vira o stramba"],["P","Cambia modo del pilota"],[", .","Pilota: 1° a sinistra o a dritta (10° con Maiusc)"],["R","Prendi una mano"],["Maiusc R","Molla una mano"],["G","Issa o ammaina la vela volante adatta"],["Z","Zavorra sopravento o vuota"],["C","Cambia vista"],["X","Velocità del tempo"],["M","Audio"],["F","Schermo intero"],["V","Carta"],["B","Vele e zavorra"],["Spazio","Pausa"]];class Mw{constructor(t){this.game=t,this.keys=new Set,this.pad=0,this.#t(),this.#e(),this.#n(),L("turn").onclick=()=>this.turn(),this.pilotSeg=_n("pilotMode",_w,e=>this.setPilot(e)),L("nudge").onclick=e=>{const n=+e.target.dataset?.d;n&&this.nudge(n)},L("openSails").onclick=()=>this.toggleSails(),L("pilotChip").onclick=()=>this.togglePilot(),L("closeSails").onclick=()=>document.body.classList.remove("sails-open")}toggleSails(t=!document.body.classList.contains("sails-open")){document.body.classList.toggle("sails-open",t),t&&this.togglePilot(!1)}togglePilot(t=L("pilot").hidden){L("pilot").hidden=!t,L("pilotChip").setAttribute("aria-expanded",String(t)),t&&innerWidth<800&&document.body.classList.remove("sails-open")}get busy(){return!L("pilot").hidden||document.body.classList.contains("sails-open")||!!this.pad}get boat(){return this.game.world.player}readHelm(){if(this.pad)return this.pad;const t=this.keys;return(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0)}release(){this.keys.clear(),this.pad=0}#t(){const t=e=>e?.closest?.("input:not([type=range]):not([type=checkbox]):not([type=radio]), select, textarea, dialog");addEventListener("keydown",e=>{if(!this.game.active||this.game.chart.open&&!["KeyV","Escape"].includes(e.code)||e.ctrlKey||e.metaKey||e.altKey||t(e.target)||e.target.matches?.("input[type=range], input[type=radio]")&&e.code.startsWith("Arrow"))return;if(["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","ArrowLeft","ArrowRight"].includes(e.code)){this.keys.add(e.code),e.preventDefault();return}if(e.repeat)return;const{boat:s,game:a}=this,l={Space:()=>a.pause(),KeyT:()=>this.turn(),KeyP:()=>this.setPilot(Cl[(Cl.indexOf(a.world.pilot.mode)+1)%Cl.length]),Comma:()=>this.nudge(e.shiftKey?-10:-1),Period:()=>this.nudge(e.shiftKey?10:1),KeyC:()=>a.nextView(),KeyX:()=>a.nextWarp(),KeyM:()=>a.toggleSound(),KeyF:()=>a.fullscreen(),Escape:()=>a.chart.open?a.chart.hide():a.pause(),KeyV:()=>a.chart.open?a.chart.hide():a.chart.show(),KeyB:()=>this.toggleSails(),KeyR:()=>this.setReef(s.reefTarget+(e.shiftKey?-1:1)),KeyG:()=>this.setHeadsail(ve[s.headsailTarget].flying?"solent":Math.abs(s.twa)<108||s.lost.gennaker?"code0":"gennaker"),KeyZ:()=>this.setBallast(s.ballastTarget?0:Math.sign(s.twa)||1)}[e.code];l&&(e.preventDefault(),l())}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.release())}#e(){const t=L("pad");let e=null;const n=s=>{const a=t.getBoundingClientRect(),o=j((s.clientX-(a.left+a.width/2))/(a.width/2-24),-1,1);this.pad=Math.abs(o)<.05?1e-4:Math.sign(o)*Math.abs(o)**1.35};t.addEventListener("pointerdown",s=>{e=s.pointerId,t.setPointerCapture(e),n(s)}),t.addEventListener("pointermove",s=>{s.pointerId===e&&n(s)});const i=s=>{s.pointerId===e&&(e=null,this.pad=0)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}#n(){const t=()=>{this.game.world.assist.trim&&(this.setAssist("trim",!1),this.game.say("Scotte in manuale"))},e=n=>n.addEventListener("pointerup",()=>setTimeout(()=>n.blur()));L("main").addEventListener("input",n=>{t(),this.boat.mainSheet=+n.target.value}),L("head").addEventListener("input",n=>{t(),this.boat.headSheet=+n.target.value});for(const n of["main","head","windNow"])e(L(n));this.reefSeg=_n("reef",{0:"Piena",1:"1ª",2:"2ª",3:"3ª"},n=>this.setReef(+n)),this.headSeg=_n("headsail",Object.entries(ve).map(([n,i])=>[n,i.short]),n=>this.setHeadsail(n)),this.ballastSeg=_n("ballast",[[-1,"Sinistra"],[0,"Vuota"],[1,"Dritta"]],n=>this.setBallast(+n)),L("trim").onchange=n=>this.setAssist("trim",n.target.checked),L("crew").onchange=n=>this.setAssist("crew",n.target.checked),L("flow").onchange=n=>{this.game.stage.flow.visible=n.target.checked}}#i(){this.game.world.assist.crew&&(this.setAssist("crew",!1),this.game.say("Manovre in manuale"))}setAssist(t,e){this.game.world.assist[t]=e,L(t).checked=e,this.game.settings[t]=e,this.game.save()}setReef(t){t<0||t>3||(this.#i(),this.boat.setReef(t))}setHeadsail(t){this.#i(),this.boat.setHeadsail(t)||this.game.say(`${ve[t].name} rotto: non si può più issare`,!0)}setBallast(t){this.#i(),this.boat.setBallast(t)}turn(){const{world:t}=this.game;if(!t.pilot.manoeuvre){if(t.player.irons&&t.player.speed<2.5){this.game.say("Barca ferma: prima poggia e riprendi velocità",!0);return}this.game.say(t.pilot.turn(t.player)==="tack"?"Si vira":"Si stramba")}}setPilot(t){const{world:e,sound:n}=this.game,{pilot:i,player:s}=e,a=i.steering;i.set(t,s),t==="off"?(n.beep(520,.18),this.game.say("Pilota staccato: timoni tu")):(n.beep(a?880:660,.09),a||setTimeout(()=>n.beep(990,.12),110),this.game.say(t==="route"&&!e.destination()?"Apri la carta e posa un punto per dire al pilota dove andare":"Pilota inserito"))}nudge(t){const{world:e,sound:n}=this.game,{pilot:i,player:s}=e;i.mode!=="heading"&&i.mode!=="wind"&&this.setPilot("heading"),i.adjust(t),n.beep(740,.05)}pilotStatus(){const{world:t}=this.game,{pilot:e,player:n}=t,i=t.helm!==0,s=o=>`${Math.round(Math.abs(o))}° al vento, mure a ${o>0?"dritta":"sinistra"}`;if(e.manoeuvre&&!i)return["turn",e.manoeuvre.type==="tack"?"Il pilota vira":"Il pilota stramba",`Nuova prua ${Ps(n.twd-e.manoeuvre.twa)}°`];if(e.mode==="off")return["off","Timoni tu","Pilota staccato"];if(i)return["hand","Timoni tu","Se lasci, riprende il pilota"];if(e.mode==="heading")return["on","Pilota attivo",`Tiene prua ${Ps(e.target)}°`];if(e.mode==="wind")return["on","Pilota attivo",`Tiene ${s(e.target)}`];if(t.starting){const{phase:o,luff:l}=t.race.player.skipper;return["on","Pilota attivo",l?"Rallenta: è in anticipo":{attesa:"Aspetta dietro la linea",ritorno:"Va a prendere posto",lancio:"Lancio verso la linea"}[o]]}return!e.plan||!t.destination()?["wait","Pilota in attesa","Posa un punto sulla carta"]:["on","Pilota attivo",`${{up:"In bolina",down:"In poppa",reach:"Diretto"}[e.plan.mode]}, verso ${this.game.goal()?.name??"la meta"}`]}update(t){const e=this.keys,n=this.boat,i=26*t,s=(e.has("KeyS")?1:0)-(e.has("KeyW")?1:0),a=(e.has("KeyQ")?1:0)-(e.has("KeyE")?1:0);if(s||a){this.game.world.assist.trim&&this.setAssist("trim",!1),n.mainSheet=j(n.mainSheet+s*i,0,85);const o=ve[n.headsail];n.headSheet=j(n.headSheet+a*i,o.min,o.max)}}refresh(){const t=this.boat,{world:e}=this.game,n=L("pad"),i=(u,f,d)=>{const p=L(u);(document.activeElement!==p||e.assist.trim)&&(p.value=f),It(L(`${u}Out`),`${Math.round(f)}°`),L(`${u}Ideal`).style.setProperty("--p",`${j((d-p.min)/(p.max-p.min)*100,0,100).toFixed(1)}%`)};i("main",t.mainSheet,t.idealMain),L("head").min=ve[t.headsail].min,i("head",t.headSheet,t.idealHead),It(L("headLabel"),ve[t.headsail].name),this.reefSeg(t.reefTarget),this.headSeg(t.headsailTarget),this.ballastSeg(Math.sign(t.ballastTarget));for(const u of Object.keys(ve))this.headSeg.input(u).disabled=!!t.lost[u];const s=(u,f,d)=>u.input(f).parentElement.classList.toggle("busy",d);for(const u of[0,1,2,3])s(this.reefSeg,u,u===t.reefTarget&&t.reef!==t.reefTarget);for(const u of Object.keys(ve))s(this.headSeg,u,u===t.headsailTarget&&(t.headsail!==u||t.headTimer>0));for(const u of[-1,0,1])s(this.ballastSeg,u,u===t.ballastTarget&&Math.abs(t.ballast-t.ballastTarget)>.02);const a=Math.round(Math.abs(t.ballast)*750/10)*10;It(L("wear"),[a?`Zavorra ${a} l a ${t.ballast<0?"sinistra":"dritta"}`:"",t.damage>.01?`Attrezzatura danneggiata ${Math.round(t.damage*100)}%`:"",...Object.keys(t.lost).map(u=>`${ve[u].name} rotto`)].filter(Boolean).join(" · ")),n.style.setProperty("--x",`${(t.rudder*(n.clientWidth/2-27)).toFixed(1)}px`),n.setAttribute("aria-valuenow",Math.round(t.rudder*100)),It(L("turn"),Math.abs(t.twa)<90?"Vira":"Stramba");const[o,l,c]=this.pilotStatus();L("pilotChip").dataset.state=o,It(L("pilotTitle"),l),It(L("pilotInfo"),c),this.pilotSeg(e.pilot.mode),L("nudge").hidden=e.pilot.mode==="route"||e.pilot.mode==="off";const h=o==="on"||o==="turn";this.auto=h,L("pilot").classList.toggle("auto",h),n.classList.toggle("auto",h),It(L("rudder"),h?"Pilota":"Tu")}}const Er=r=>r<1e3?`${Math.round(r/10)*10} m`:`${Be(r/jd,r<18520?2:1)} mg`;class Sw{constructor(){this.until=0,this.touched=performance.now();const t=()=>{this.touched=performance.now()};for(const e of["pointerdown","pointermove","keydown","wheel"])addEventListener(e,t,{capture:!0,passive:!0});L("moreDials").onclick=()=>{const e=document.querySelector("#dials .more");e.hidden=!e.hidden,L("moreDials").setAttribute("aria-expanded",String(!e.hidden))}}presence(t,e,n,i){const s=i-this.touched,a=t==="sempre"||n?"on":t==="mare"?s>2500?"clean":"on":e&&s>8e3?"idle":"on";document.body.dataset.hud!==a&&(document.body.dataset.hud=a)}gust(t){const e=L("puff"),n=e.querySelector("span");e.classList.toggle("show",!!t),L("tws").classList.toggle("puff",t?.in===0),t&&(e.classList.toggle("now",t.in===0),e.style.setProperty("--f",t.in===0?1:(1-t.in/25).toFixed(2)),It(n,t.in===0?`Raffica ${t.tws} kn`:`Raffica ${t.tws} kn fra ${t.in} s`))}say(t,e=!1,n=3){const i=L("hint");It(i,t),i.classList.add("show"),i.classList.toggle("alert",e),this.until=performance.now()+n*1e3,this.alerting=e}advise(t,e){const n=L("hint");if(e<this.until)return;t!==this.tip&&(this.tip=t,this.tipSince=e);const i=!!t&&e-this.tipSince>1200;i&&(It(n,t),n.classList.remove("alert")),n.classList.toggle("show",i)}instruments(t){const e=t.steady??t;It(L("sog"),Be(e.sog));const n=(s,a)=>{const o=L(s);It(o,`${Math.round(Math.abs(a))}°`),o.className=a<0?"p":"s"};n("twa",e.twa),n("awa",e.awa),It(L("tws"),Be(e.tws,e.tws<9.95?1:0)),It(L("aws"),Be(e.aws,0)),It(L("hdg"),Ps(t.heading)),It(L("cog"),Ps(e.cog)),It(L("vmg"),Be(Math.abs(e.sog*Math.cos(Vt(oe(e.twd,e.cog)))))),It(L("perf"),t.polar>.5?`${Math.min(199,Math.round(e.speed/t.polar*100))}`:"–");const i=Math.abs(e.heel);It(L("heel"),`${Math.round(i)}°`),L("heel").className=i>27?"warn":"",It(L("lee"),`${Math.round(Math.abs(t.leeway))}°`)}race(t,e){const{race:n}=t,i=n.player,s=t.player,a=!n.free&&n.clock<0;if(It(L("clock"),n.free?Cs(n.clock):Cs(a?Math.ceil(-n.clock):i.finished?i.time:n.clock)),document.querySelector(".clock").classList.toggle("soon",a&&n.clock>-11),It(L("phase"),n.free?"in mare":a?n.clock<-qc[1].at?"avviso":n.clock<-qc[2].at?"preparatorio":"ultimo minuto":i.finished?"arrivato":i.ocs?"partenza anticipata":i.started?n.course.name:"taglia la linea"),a&&!t.waypoint){const{gap:o,time:l}=n.toLine(i);It(L("goalName"),o<0?"Oltre la linea":"Linea"),It(L("goalInfo"),o<0?Er(-o):`${Er(o)}${l!==null&&l<600?`, ${Math.round(l)} s`:""}`)}else e?(It(L("goalName"),e.name),It(L("goalInfo"),`${Ps(On(s.x,s.z,e.x,e.z))}° ${Er(Xe(s.x,s.z,e.x,e.z))}`)):(It(L("goalName"),n.free?"Nessuna rotta":""),It(L("goalInfo"),""));if(n.free)It(L("placing"),""),It(L("penalty"),"");else{const o=n.standings().find(l=>l.entry===i).place;It(L("placing"),a?"":`${o}ª di ${n.entries.length}`),It(L("penalty"),i.penalty?`Penalità +${i.penalty} s`:"")}}names(t,e){const n=L("names"),i=e.race.entries.filter(s=>s.human&&!s.player);for(;n.children.length<i.length;)n.append(document.createElement("span"));[...n.children].forEach((s,a)=>{const o=i[a],l=o?.boat,c=o&&Xe(e.player.x,e.player.z,l.x,l.z)<1500?t.project(l.x,l.heave+20.5,l.z):null;s.hidden=!c||c.x<-40||c.x>innerWidth+40||c.y<50,!s.hidden&&(It(s,o.fresh?o.name:`${o.name} (pilota)`),s.style.setProperty("--c",`#${o.color.toString(16).padStart(6,"0")}`),s.style.transform=`translate(-50%, -100%) translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`)})}marker(t,e,n){const i=L("marker");if(i.hidden=!e,!e)return;It(i.lastElementChild,`${e.name} ${Er(Xe(n.player.x,n.player.z,e.x,e.z))}`);const s=t.project(e.x,n.sea.heightAt(e.x,e.z)+7,e.z),a=i.offsetWidth/2+8,o=s&&s.x>a&&s.x<innerWidth-a&&s.y>60&&s.y<innerHeight-150;if(i.classList.toggle("edge",!o),o){const h=performance.now();h-this.boxAt<700||(this.boxAt=h,this.boxes=["dials","chart"].map(f=>L(f).getBoundingClientRect()));let{y:u}=s;for(const f of this.boxes)f.width&&s.x+a>f.left&&s.x-a<f.right&&u-i.offsetHeight<f.bottom+6&&(u=f.bottom+8+i.offsetHeight);i.style.transform=`translate(-50%, -100%) translate(${s.x.toFixed(1)}px, ${u.toFixed(1)}px)`;return}const l=t.sideOf(e.x,e.z),c=s&&s.y>60&&s.y<innerHeight-150?s.x>innerWidth/2:l>0;i.style.setProperty("--a",c?"0deg":"180deg"),i.style.flexDirection=c?"row-reverse":"row",i.style.transform=`translate(${c?`calc(${innerWidth-8}px - 100%)`:"8px"}, ${Math.round(innerHeight*.42)}px)`}}const ww=30,bw=56;function Nd(r,t,e){const{tws:n,twd:i}=r.playerEnv,s=Xe(t.x,t.z,e.x,e.z),a=On(t.x,t.z,e.x,e.z),o=oe(i,a),l=Math.abs(o),c=wi(n),h=l<c.up.twa?c.up.vmg/Math.max(.5,Math.cos(l*Math.PI/180)):l>c.down.twa?Math.abs(c.down.vmg)/Math.max(.5,-Math.cos(l*Math.PI/180)):Ys(n,l);return{d:s,brg:a,twa:o,tack:l<c.up.twa,seconds:s/Math.max(.3,h*re)}}const Ud=r=>r<90?`${Math.round(r/10)*10} s`:r<5400?`${Math.round(r/60)} min`:`${Math.floor(r/3600)} h ${String(Math.round(r%3600/60)).padStart(2,"0")}`;class Tw{constructor(t,e){this.game=t,this.plot=e,this.pin=null,this.open=!1,this.pointers=new Map;const n=e.canvas;n.addEventListener("pointerdown",i=>this.#n(i)),n.addEventListener("pointermove",i=>this.#i(i));for(const i of["pointerup","pointercancel"])n.addEventListener(i,s=>this.#r(s,i==="pointerup"));n.addEventListener("wheel",i=>{i.preventDefault(),this.zoomAt(Math.exp(-i.deltaY*.0014),i.offsetX,i.offsetY)},{passive:!1}),n.addEventListener("keydown",i=>this.#s(i)),L("zoomIn").onclick=()=>this.zoomAt(1.6),L("zoomOut").onclick=()=>this.zoomAt(1/1.6),L("centerChart").onclick=()=>{this.plot.view=null},L("closeChart").onclick=()=>this.hide(),L("goPin").onclick=()=>this.#a(!1),L("addPin").onclick=()=>this.#a(!0),L("dropPin").onclick=()=>{this.pin=null,this.refresh()},L("clearWp").onclick=()=>{t.world.route=[],t.say("Rotta tolta"),this.refresh()},L("chartMode").onclick=()=>{const i=e.mode==="carta";e.mode=i?"polare":"carta",this.refresh()}}show(){this.open=!0,this.pin=null,this.plot.view=null,this.plot.mode="carta",L("bigchart").hidden=!1,this.refresh(),this.plot.canvas.focus({preventScroll:!0})}hide(){this.open=!1,this.pin=null,this.pointers.clear(),this.drag=null,L("bigchart").hidden=!0,this.plot.canvas.blur()}#t(){const t=this.plot;return t.view??={x:t.center.x,z:t.center.z,scale:t.scale}}zoomAt(t,e=this.plot.w/2,n=this.plot.h/2){const i=this.plot,s=this.#t(),a=i.toWorld(e,n),o=j(s.scale*t,.0015,6);s.x=a.x-(e-i.w/2)/o,s.z=a.z-(n-i.h/2)/o,s.scale=o,Object.assign(i.center,{x:s.x,z:s.z}),i.scale=o}#e(t,e){const n=i=>{const[s,a]=this.plot.toScreen(i.x,i.z);return Math.hypot(s-t,a-e)<ww};return this.pin&&n(this.pin)?this.pin:this.game.world.route.find(n)??null}#n(t){if(this.plot.mode!=="carta")return;if(this.plot.canvas.setPointerCapture(t.pointerId),this.plot.canvas.focus({preventScroll:!0}),this.pointers.set(t.pointerId,[t.offsetX,t.offsetY]),this.pointers.size>1){this.drag={kind:"pinch"};return}const e=this.#e(t.offsetX,t.offsetY);if(e){const[n,i]=this.plot.toScreen(e.x,e.z);this.drag={kind:"point",point:e,dx:n-t.offsetX,dy:i-t.offsetY,lift:t.pointerType==="mouse"?0:bw,moved:0}}else this.drag={kind:"pan",moved:0};this.active=e}#i(t){const e=this.plot.canvas,n=this.pointers.get(t.pointerId);if(!n){e.classList.toggle("grab",!!this.#e(t.offsetX,t.offsetY));return}const i=this.plot,s=this.drag,a=[t.offsetX,t.offsetY],o=a[0]-n[0],l=a[1]-n[1];if(s?.kind==="pinch"){const c=[...this.pointers].find(([h])=>h!==t.pointerId)?.[1];if(c){const h=Math.hypot(n[0]-c[0],n[1]-c[1]),u=Math.hypot(a[0]-c[0],a[1]-c[1]),f=this.#t();f.x-=o/2/f.scale,f.z-=l/2/f.scale,Object.assign(i.center,{x:f.x,z:f.z}),h>8&&u>8&&this.zoomAt(u/h,(a[0]+c[0])/2,(a[1]+c[1])/2)}}else if(s&&(s.moved+=Math.hypot(o,l),s.moved>5))if(s.kind==="pan"){s.on||(s.on=!0,this.#t());const c=this.#t();c.x-=o/c.scale,c.z-=l/c.scale,Object.assign(i.center,{x:c.x,z:c.z}),e.classList.add("moving")}else{s.up=Math.min(1,(s.up??0)+.12),this.#t();const c=i.toWorld(a[0]+s.dx*(1-s.up),a[1]+s.dy*(1-s.up)-s.lift*s.up);s.point.x=c.x,s.point.z=c.z}this.pointers.set(t.pointerId,a),this.refresh()}#r(t,e){const n=this.drag;this.pointers.delete(t.pointerId),this.plot.canvas.classList.remove("moving"),!this.pointers.size&&(this.drag=null,e&&n?.kind==="pan"&&n.moved<=5&&this.plot.mode==="carta"&&(this.#t(),this.pin=this.plot.toWorld(t.offsetX,t.offsetY),this.active=this.pin),this.refresh())}#s(t){const e=t.key,n=(t.shiftKey?20:2)/this.plot.scale,i={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e];if(i){const s=this.pin??(this.game.world.route.includes(this.active)?this.active:null);if(s)this.#t(),s.x+=i[0]*n,s.z+=i[1]*n;else{const a=this.#t();a.x+=i[0]*40/a.scale,a.z+=i[1]*40/a.scale}}else if(e==="+"||e==="=")this.zoomAt(1.4);else if(e==="-")this.zoomAt(1/1.4);else if(e==="Enter"&&this.pin)this.#a(!1);else if(e==="Delete"||e==="Backspace")this.pin=null;else return;t.preventDefault(),t.stopPropagation(),this.refresh()}#a(t){this.pin&&(this.game.setWaypoint({...this.pin},t),this.pin=null,this.active=null,t?this.refresh():this.hide())}refresh(){if(!this.open)return;const{world:t}=this.game,e=t.player,{pin:n,plot:i}=this,s=t.route.length>0,a=i.mode==="polare",[o,l,c]=this.game.controls.pilotStatus();It(L("chartInfo"),`${l}. ${c}`),L("chartInfo").dataset.state=o,It(L("chartMode"),a?"Carta":"Polare");for(const u of["zoomIn","zoomOut","centerChart"])L(u).hidden=a;L("goPin").hidden=L("dropPin").hidden=!n,L("addPin").hidden=!n||!s,L("clearWp").hidden=!!n||!s,document.querySelector(".chart-foot").hidden=a;const h=(u,f)=>{const d=Nd(t,u,f);return`${Ps(d.brg)}°, ${Er(d.d)}, circa ${Ud(d.seconds)}${d.tack?", bordeggiando":`, ${Math.round(Math.abs(d.twa))}° al vento`}`};if(n)It(L("pinInfo"),`Punto a ${h(e,n)}. Trascinalo per spostarlo.`);else if(s){let u=0,f=e;for(const d of t.route)u+=Nd(t,f,d).seconds,f=d;It(L("pinInfo"),t.route.length>1?`${t.route.length} tappe, circa ${Ud(u)}. Prima tappa a ${h(e,t.route[0])}.`:`In rotta: ${h(e,t.route[0])}.`)}else It(L("pinInfo"),"Tocca la carta per posare il punto. Trascina per spostarti.");i.pin=n,i.holding=this.drag?.kind==="point"&&this.drag.moved>5?this.drag.point:null}}const Yi=Object.keys(ve),ws=r=>Math.round(r*10)/10,Fi=r=>Math.round(r*100)/100,Dp=1,Np=2,Up=4,Fp=8,zp=16,Op=32,Fd=[[0,1e6],[-2e5,2e5],[-2e5,2e5],[0,360],[0,32],[-85,85],[-40,40],[-15,15],[-1,1],[0,85],[0,85],[0,3],[0,3],[0,Yi.length-1],[0,Yi.length-1],[-1,1],[-1,1],[0,.6],[0,63],[0,12],[0,9999],[-1,1e6],[-1,1e6]];function Dl(r,t){const e=r.boat,n=(r.started?Dp:0)|(r.ocs?Np:0)|(r.finished?Up:0)|(e.irons?Fp:0)|(e.lost.code0?zp:0)|(e.lost.gennaker?Op:0);return[Fi(t),Fi(e.x),Fi(e.z),ws(e.heading),Fi(e.speed),ws(e.heel),ws(e.yawRate),ws(e.leeway),Fi(e.rudderCmd),Math.round(e.mainSheet),Math.round(e.headSheet),e.reef,e.reefTarget,Yi.indexOf(e.headsail),Yi.indexOf(e.headsailTarget),Fi(e.ballast),e.ballastTarget,Fi(e.damage),n,r.leg,r.penalty,ws(r.time??-1),ws(r.startTime??-1)]}function Nl(r){return!Array.isArray(r)||r.length!==Fd.length||!r.every(Number.isFinite)?null:r.map((t,e)=>j(t,...Fd[e]))}function Ul(r,t,e,n,i=!1){const s=r.boat,[a,o,l,c,h,u,f,d,p,v,g,m,M,_,x,S,y,E,R,w,b,C,N]=t,O=j(e-a,0,1.5),[V,z]=kt(c+d),F=h*re*O,q={x:o+V*F-s.x,z:l+z*F-s.z,h:oe(Zt(c+f*O),s.heading)};i||!r.fix||Math.hypot(q.x,q.z)>25||Math.abs(q.h)>70?(s.x+=q.x,s.z+=q.z,s.heading=Zt(s.heading+q.h),s.pushX=s.pushZ=0,Object.assign(s,{speed:h,heel:u,yawRate:f,leeway:d,mainSheet:v,headSheet:g,ballast:S}),r.fix={x:0,z:0,h:0}):(r.fix=q,s.speed+=(h-s.speed)*.5,s.heel+=(u-s.heel)*.3,s.yawRate+=(f-s.yawRate)*.5,s.leeway=d,s.ballast+=(S-s.ballast)*.3,s.mainSheet+=(v-s.mainSheet)*.5,s.headSheet+=(g-s.headSheet)*.5),s.rudderCmd=p,s.damage=E,s.irons=!!(R&Fp),s.lost={...R&zp&&{code0:!0},...R&Op&&{gennaker:!0}},s.reefTarget=Math.round(M),s.headsailTarget=Yi[Math.round(x)],s.ballastTarget=y,s.reefTimer<=0&&m===M&&(s.reef=Math.round(m)),s.headTimer<=0&&_===x&&s.headsail!==Yi[_]&&(s.headsail=Yi[Math.round(_)]),r.started=!!(R&Dp),r.ocs=!!(R&Np),r.finished=!!(R&Up),r.leg=Math.min(Math.round(w),n),r.penalty=b,r.time=C>=0?C:null,N>=0&&(r.startTime=N)}const Ew=.1,Aw=.2,Rw=1,zd=3,Cw=12,Pw=180,Lw=20,Iw=14,qi=(r,t="Ospite")=>String(r??"").replace(/[\p{C}<>]/gu,"").replace(/\s+/g," ").trim().slice(0,Iw)||t,hn=(r,t,e,n)=>Number.isFinite(r)?Math.min(e,Math.max(t,r)):n,Wi=r=>Number.isFinite(r)?Math.round(r*1e3)/1e3:void 0;function $c(r={}){const t=hn(r.tws,4,45,14),e={tws:t,twd:hn(r.twd,0,360,0),gust:hn(r.gust,t,70,t*1.25),shift:hn(r.shift,0,20,6)};for(const[n,i,s]of[["hs",0,12],["tp",1,20],["waveFrom",-360,720],["fetch",1,2e3],["currentSpeed",0,5],["currentDir",-360,720],["cover",0,1]])Number.isFinite(r[n])&&(e[n]=hn(r[n],i,s));Number.isFinite(r.swell?.hs)&&(e.swell={hs:hn(r.swell.hs,0,8),tp:hn(r.swell.tp,3,22,8),from:hn(r.swell.from,-360,720,0)});for(const n of Object.keys(e))n!=="swell"&&(e[n]=Wi(e[n]));if(e.swell)for(const n of Object.keys(e.swell))e.swell[n]=Wi(e.swell[n]);return e}function Fl(r){if(!r||!yi[r.courseId]||!Array.isArray(r.crew)||!r.crew.length)return null;const t=r.crew.slice(0,Mn).map(e=>({id:String(e?.id??"").slice(0,24),name:qi(e?.name)}));return{no:hn(r.no,1,1e15,1),seed:Math.round(hn(r.seed,1,1e7,1)),courseId:r.courseId,level:bh[r.level]?r.level:"medio",rivals:Math.round(hn(r.rivals,0,Mn,0)),daytime:String(r.daytime??"giorno").slice(0,12),conditions:$c(r.conditions),crew:t}}class Dw{constructor(t,{pid:e,name:n,open:i=!1,now:s=()=>Date.now()/1e3}){Object.assign(this,{transport:t,pid:e,now:s,open:i,order:[],blocked:new Set,name:qi(n),hosting:!1,phase:"lobby",crew:[],cfg:null,race:null,world:null,people:new Map}),this.onChange=this.onRace=this.onLobby=this.onNotice=this.onEnd=this.onWait=()=>{},t.onState=(a,o)=>this.#i(a,o),t.onLeave=a=>this.#r(a),t.onDown=()=>{this.down=this.now(),this.onNotice(this.phase==="race"?"Linea caduta: provo a rientrare":`${this.hostName||"Chi ospita"} non è davanti al gioco: lo aspetto`,!0),this.onChange()},t.onUp=()=>{this.down=0,this.onNotice("Di nuovo in linea"),this.onChange()},t.onError=(a,o)=>this.#n(a,o),t.onWait=a=>this.onWait(a),t.onTaken=()=>this.#n("","taken")}async host(t=null,e=null,n=null){this.code=await this.transport.host(t,e),this.token=this.transport.token,this.hosting=!0,this.lastNo=n?.lastNo;const i=this.#e(n);return this.transport.publish({host:1,pid:this.pid,name:this.name,phase:this.phase,...i&&{race:this.race,t:Wi(this.time),calls:n.calls??null}}),this.#t(),this.tend(),i&&this.onRace(this.race),this.code}async join(t,e){this.transport.publish({pid:this.pid,name:this.name}),this.code=t,await this.transport.join(t,e),this.transport.publish({pid:this.pid,name:this.name}),await new Promise((n,i)=>{const s=this.now(),a=setInterval(()=>{this.boss?(clearInterval(a),n()):(this.now()-s>12||this.ended)&&(clearInterval(a),this.close(),i(Object.assign(new Error("La sala non risponde."),{type:"timeout"})))},100)})}get boss(){return this.hosting?null:this.people.get(this.bossId)?.state??null}get hostName(){return this.crew[0]?.name??""}#t(){const t=[{id:this.pid,name:this.name}],e=[...this.people.values()].filter(n=>n.state.pid&&!this.blocked.has(n.state.pid));for(const n of e)this.order.includes(n.state.pid)||this.order.push(n.state.pid);for(const n of this.order){const i=e.filter(a=>a.state.pid===n),s=i.find(a=>!a.away)??i[0];s&&n!==this.pid&&t.length<Mn&&t.push({id:n,name:qi(s.state.name),...s.away&&{away:1}})}JSON.stringify(t)!==JSON.stringify(this.crew)&&(this.crew=t,this.transport.publish({crew:t}),this.onChange())}tend(){if(this.ended)return;const t=this.now();if(this.hosting){for(const[e,n]of this.people)n.away&&t-n.away>Pw&&(this.people.delete(e),this.#t());this.open&&this.transport.announce({host:this.name,n:this.crew.length,race:this.phase==="race"?1:0,tws:Wi(this.cfg?.conditions.tws),course:this.cfg?.courseId})}else this.open&&this.phase==="lobby"&&this.down&&t-this.down>Lw&&this.#n("","lost")}remove(t){this.blocked.add(t),this.transport.publish({out:[...this.blocked].slice(-20)});for(const[e,n]of this.people)n.state.pid===t&&(this.transport.drop(e),this.people.delete(e));this.#t()}save(){const{world:t,race:e}=this,n={lastNo:this.lastNo};return t&&e&&this.phase==="race"&&Object.assign(n,{race:e,zero:this.zero,t:t.time,b:Object.fromEntries(t.race.entries.filter(i=>this.hosting||i.player).map(i=>[i.id,Dl(i,t.time)])),calls:t.race.calls}),n}#e(t){const e=t?.race&&Fl(t.race);return!e||!Number.isFinite(t.zero)?!1:(Object.assign(this,{race:e,phase:"race",zero:t.zero,saved:t}),!0)}setConfig(t){this.cfg=t,this.hosting&&this.phase==="lobby"&&this.transport.publish({cfg:{...t,conditions:$c(t.conditions)}})}start(t){const e=Fl({...t,no:this.lastNo=Math.max(Date.now(),(this.lastNo??0)+1),crew:this.crew});this.phase="race",this.race=e,this.zero=this.now(),this.transport.publish({phase:"race",race:e,cfg:null,t:0,b:null,calls:null}),this.onRace(e)}backToLobby(){this.phase="lobby",this.race=null,this.world=null,this.transport.publish({phase:"lobby",race:null,t:null,b:null,calls:null,s:null}),this.cfg&&this.setConfig(this.cfg),this.onLobby()}close(){this.ended||(this.ended=!0,this.transport.publish({bye:1}),setTimeout(()=>this.transport.close(),250))}#n(t,e="lost"){this.ended||(this.ended=!0,this.transport.close(),this.onEnd(t,e))}#i(t,e){if(this.ended||!e||typeof e!="object")return;const n=this.people.get(t),i=n??{news:-1e9};if(this.hosting&&this.blocked.has(e.pid)){this.transport.drop(t);return}if(i.state=e,i.at=this.now(),this.people.set(t,i),i.away&&(i.away=0,this.#t()),e.ping!==i.ping&&(i.ping=e.ping,i.pingAt=i.at),this.hosting){if(e.pid&&(!n||i.pid!==e.pid||i.name!==e.name)){i.pid=e.pid,i.name=e.name;for(const[s,a]of this.people)s!==t&&a.away&&a.state.pid===e.pid&&this.people.delete(s);this.#t()}}else e.host&&this.#s(t,e,i);this.world&&this.#a(e.pid,e.s,i)}#r(t){const e=this.people.get(t);if(!e)return;const{pid:n,bye:i}=e.state,s=qi(e.state.name),a=[...this.people].some(([o,l])=>o!==t&&l.state.pid===n&&!l.away);if(!this.hosting||i||a||!n?this.people.delete(t):e.away=this.now(),!this.hosting){t===this.bossId&&!this.down&&this.transport.onDown();return}this.#t(),!a&&!this.blocked.has(n)&&this.onNotice(this.phase==="race"?`${s} si è scollegato: la sua barca va col pilota`:i?`${s} è uscito`:`${s} si è allontanato: gli tengo il posto`)}#s(t,e,n){if(this.bossId=t,this.down&&this.transport.onUp(),e.bye){this.#n(`${this.hostName||"Chi ospita"} ha chiuso la sala.`,"bye");return}if(Array.isArray(e.out)&&e.out.includes(this.pid)){this.#n(`${this.hostName||"Chi ospita"} ti ha tolto dalla sala.`,"out");return}if(Number.isFinite(e.t)&&e.t!==this.lastT){this.lastT=e.t,this.hostNews=n.at;const o=e.echo?.[this.pid];if(Array.isArray(o)&&o[0]!==this.lastEcho&&Number.isFinite(o[0]+o[1])){this.lastEcho=o[0];const h=n.at-o[0]-o[1];h>=0&&h<5&&(this.rtt=h,this.best=Math.min(h,(this.best??h)+.004))}const l=e.t+(this.rtt??.08)/2-n.at,c=l-(this.offset??1e9);Math.abs(c)>.6?this.offset=l:this.offset+=c*((this.rtt??1)<(this.best??0)*1.5+.01?.15:.03)}const i=Array.isArray(e.crew)?e.crew:[],s=JSON.stringify([i,e.cfg,e.phase,e.race?.no]);if(s!==this.seen){this.seen=s,this.crew=i.slice(0,Mn).map(l=>({id:String(l?.id??""),name:qi(l?.name),...l?.away&&{away:1}})),this.cfg=e.cfg&&yi[e.cfg.courseId]?{courseId:e.cfg.courseId,rivals:hn(e.cfg.rivals,0,Mn,0),conditions:$c(e.cfg.conditions)}:null;const o=e.phase==="race"?Fl(e.race):null;if(o&&o.no>(this.lastNo??0)&&Number.isFinite(e.t))this.lastNo=o.no,this.race=o,this.late=!o.crew.some(l=>l.id===this.pid),this.late||(this.phase="race",this.lastCall=e.t<5?0:e.calls?.at?.(-1)?.n??0,this.onRace(o));else if(!o&&this.race){const l=this.phase==="race";this.race=null,this.phase="lobby",this.late=!1,this.world=null,this.transport.publish({s:null}),l&&this.onLobby()}this.onChange()}const{world:a}=this;if(!(!a||!e.b||typeof e.b!="object")){for(const o of a.race.entries)!o.player&&(!o.owner||this.now()-o.owner>zd)&&this.#o(o,e.b[o.id],!1);for(const o of Array.isArray(e.calls)?e.calls:[]){if(!(o?.n>this.lastCall))continue;this.lastCall=o.n;const l=a.race.entries.find(h=>h.id===o.who),c=a.race.entries.find(h=>h.id===o.other);l&&c&&l!==c&&a.race.sentence(l,c,String(o.rule??"").slice(0,40),hn(o.seconds,0,60,0))}}}#a(t,e,n){const i=t&&this.world.race.entries.find(s=>s.id===t);i&&!i.player&&e&&this.#o(i,e,!0)&&(n.news=this.now())}#o(t,e,n){const i=t.lastSnap??-1;if(!e||e[0]===i)return!1;const s=Nl(e);return!s||s[0]<i&&i-s[0]<5?!1:(Ul(t,s,this.time,this.world.race.course.marks.length,!t.heard),t.lastSnap=s[0],t.heard=this.now(),t.remote=t.fresh=!0,n&&(t.owner=t.heard),!0)}get time(){return Math.max(0,this.hosting?this.now()-this.zero:this.now()+(this.offset??0))}bind(t){this.world=t,this.sent={mine:-1,host:-1,ping:-1},t.race.referee=this.hosting;const{saved:e}=this,n=t.race.course.marks.length,i=e?.race?.no===this.race?.no?e:null;this.saved=null;let s=!1;if(this.hosting&&i?.b){t.skip(Math.max(0,i.t-t.time));for(const a of t.race.entries){const o=Nl(i.b[a.id]);o&&(Ul(a,o,i.t,n,!0),a.fix=null)}Array.isArray(i.calls)&&(t.race.calls=i.calls.slice(-6)),s=!0}else if(!this.hosting&&this.time>8){const[a]=[this.boss?.b?.[this.pid],i?.b?.[this.pid]].map(Nl).filter(Boolean).sort((o,l)=>l[0]-o[0]);a&&(t.advanceTo(this.time),Ul(t.race.player,a,this.time,n,!0),t.race.player.fix=null,s=!0)}for(const a of this.people.values())this.#a(a.state.pid,a.state.s,a);return s}step(){const{world:t,transport:e}=this;if(!t||this.ended)return;const n=this.now(),{race:i}=t;for(const a of i.entries)a.player||(a.fresh=a.remote&&n-(a.heard??-1e9)<zd);this.hosting||(i.referee=n-(this.hostNews??n)>Cw),t.advanceTo(this.time);const s={};if(n-this.sent.mine>=Ew&&(this.sent.mine=n,s.s=Dl(i.player,t.time)),!this.hosting&&n-this.sent.ping>=Rw&&(this.sent.ping=n,s.ping=Wi(n)),this.hosting&&n-this.sent.host>=Aw){this.sent.host=n,s.t=Wi(this.time),s.b=Object.fromEntries(i.entries.filter(o=>!o.player&&!o.fresh).map(o=>[o.id,Dl(o,t.time)])),s.echo=Object.fromEntries([...this.people.values()].filter(o=>Number.isFinite(o.ping)&&n-o.pingAt<5).map(o=>[o.state.pid,[o.ping,Wi(n-o.pingAt)]]));const a=i.calls.at(-1)?.n??0;a!==this.told&&(this.told=a,s.calls=i.calls)}Object.keys(s).length&&e.publish(s)}}const Nw="modulepreload",Uw=function(r,t){return new URL(r,t).href},Od={},Fw=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let a=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");i=a(e.map(h=>{if(h=Uw(h,n),h in Od)return;Od[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let v=o.length-1;v>=0;v--){const g=o[v];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Nw,u||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return t().catch(s)})},zw={},Ts="class40om2-",kd="ABCDEFGHJKMNPQRSTUVWXYZ23456789",mo=5,zi={ventotene:"Ventotene",ponza:"Ponza",capri:"Capri",ischia:"Ischia"},Ar=(r=Math.random)=>Array.from({length:mo},()=>kd[Math.floor(r()*kd.length)]).join(""),Bd=r=>String(r??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,mo),zl=(r,t)=>{for(const[e,n]of Object.entries(t))e!=="__proto__"&&(n===null?delete r[e]:r[e]=n);return r},Es=r=>r&&typeof r=="object"&&!Array.isArray(r),kp={"peer-unavailable":"Nessuna sala con questo codice. Controlla di averlo scritto giusto.","browser-incompatible":"Questo browser non permette il gioco online.",full:"La sala è piena.",network:"Non riesco a raggiungere il servizio per trovarsi. Controlla la connessione."},Ur=r=>new Promise(t=>{setTimeout(t,r)}),Tn=(r,t)=>Object.assign(new Error(t??kp[r]??"Il collegamento con la sala non riesce. Su reti aziendali o scolastiche può essere bloccato."),{type:r});class Bp{constructor(){this.onState=this.onLeave=this.onDown=this.onUp=this.onError=this.onWait=this.onTaken=()=>{},this.mine={}}announce(t){this.info=t}drop(){}wake(){}}const Hd=2e3,Vd=8e3,Ow=2e4,Yc=10*6e4;class kw extends Bp{constructor({server:t=null,Peer:e=null,limit:n=11}={}){super(),Object.assign(this,{server:t,Peer:e,limit:n,links:new Map,states:new Map})}async#t(t,e){this.Peer??=(await Fw(async()=>{const{Peer:i}=await import("./bundler-DxzfjLKg.js");return{Peer:i}},[],import.meta.url)).Peer;const n={debug:0,...this.server??{},...e&&{token:e}};return new Promise((i,s)=>{const a=t?new this.Peer(t,n):new this.Peer(n);let o=0;const l=()=>{clearTimeout(u),clearInterval(f),a.off("error",h),a.off("open",c)},c=()=>{l(),this.closed?(a.destroy(),s(Tn("closed"))):i(a)},h=d=>{l(),a.destroy(),s(Tn(d.type in kp||d.type==="unavailable-id"?d.type:"network"))},u=setTimeout(()=>h({type:"network"}),12e3),f=setInterval(()=>{e&&this.#e(a)&&++o>=8&&c()},250);a.on("open",c),a.on("error",h)})}#e(t){return t.socket?._socket?.readyState===1}async host(t=null,e=null){this.token=e??Ar()+Ar()+Ar();for(let n=0;;n++){const i=t??Ar();try{this.peer=await this.#t(Ts+i,this.token),this.code=i;break}catch(s){if(s.type!=="unavailable-id"||t||n>4)throw s}}return this.id=Ts+this.code,this.hosting=!0,this.beat=Date.now(),this.#n(),this.flusher=setInterval(()=>this.#o(),60),this.timer=setInterval(()=>this.#h(),Hd),this.code}#n(){const{peer:t}=this;t.on("connection",e=>this.#r(e)),t.on("error",e=>{e.type==="unavailable-id"&&!this.closed&&this.onTaken()})}async#i(t){const{peer:e}=this,n=Date.now();if(!(this.reviving||!t&&n-(this.revived??0)<3e3)&&!(!t&&!e.destroyed&&!e.disconnected&&this.#e(e))&&!(!t&&!e.destroyed&&!e.disconnected&&n-(this.revived??0)<9e3)){this.revived=n,this.reviving=!0;try{e.destroyed?(this.peer=await this.#t(this.id,this.token),this.#n()):(e.disconnected||e.disconnect(),e.reconnect())}catch(i){i.type==="unavailable-id"&&!this.closed&&this.onTaken()}finally{this.reviving=!1}}}#r(t){if(t.metadata?.probe){t.on("open",()=>{t.send({info:this.info??null}),setTimeout(()=>t.close(),1500)});return}t.on("open",()=>{if(this.links.size>=this.limit-1&&!this.links.has(t.peer)){t.send({full:1}),setTimeout(()=>t.close(),500);return}const e=this.links.get(t.peer);this.links.set(t.peer,t),this.states.set(t.peer,{}),t.heard=Date.now(),e?.close(),t.send({all:{[this.id]:this.mine,...Object.fromEntries([...this.states].filter(([n])=>n!==t.peer))}})}),t.on("data",e=>{if(this.links.get(t.peer)!==t||(t.heard=Date.now(),!Es(e?.p)||JSON.stringify(e.p).length>8e3))return;const n=zl(this.states.get(t.peer),e.p);this.#a(t.peer,e.p),this.onState(t.peer,n)}),t.on("close",()=>this.#s(t)),t.on("error",()=>this.#s(t)),t.on("iceStateChanged",e=>{(e==="failed"||e==="closed")&&(t.close(),this.#s(t))})}#s(t){this.links.get(t.peer)===t&&(this.links.delete(t.peer),this.states.delete(t.peer),(this.left??=[]).push(t.peer),this.onLeave(t.peer))}drop(t){const e=this.links.get(t);e&&setTimeout(()=>{e.close(),this.#s(e)},400)}#a(t,e){const n=this.waiting??={};n[t]={...n[t]??{},...e}}#o(){const{waiting:t,left:e}=this;if(this.waiting=null,this.left=null,!(!t&&!e))for(const[n,i]of this.links){const s=t&&Object.fromEntries(Object.entries(t).filter(([o])=>o!==n));(!((i.dataChannel?.bufferedAmount??0)>12e4)||e)&&i.send({...s&&Object.keys(s).length&&{s},...e&&{left:e}})}}async join(t,{patient:e=!1}={}){this.code=t,this.hostId=Ts+t;for(const n=Date.now();;)try{await this.#l();break}catch(i){if(this.closed)throw Tn("closed","");if(!e||i.type==="full"||i.type==="browser-incompatible"||Date.now()-n>Yc)throw this.close(),i;if(this.onWait(i),await Ur(2500),this.closed)throw Tn("closed","")}this.beat=Date.now(),this.timer=setInterval(()=>this.#h(),Hd)}async#l(){(!this.peer||this.peer.destroyed||this.peer.disconnected)&&(this.peer?.destroy(),this.peer=await this.#t(null),this.id=this.peer.id);try{await this.#c()}catch(t){throw t.type!=="peer-unavailable"&&(this.peer?.destroy(),this.peer=null),t}}#c(){return new Promise((t,e)=>{const{peer:n}=this,i=n.connect(this.hostId,{reliable:!0,serialization:"json"});if(!i){e(Tn("network"));return}let s=!1;const a=c=>{s||(clearTimeout(o),n.off("error",a),i.close(),e(Tn(c?.type)))},o=setTimeout(a,9e3,{type:"timeout"});n.on("error",a),i.on("data",c=>{if(c?.full){a({type:"full"});return}if(s||(s=!0,clearTimeout(o),n.off("error",a),n.on("error",()=>{}),this.link=i,this.#d(this.mine),t()),this.link!==i)return;this.heard=Date.now();const h=c?.all??c?.s;if(Es(c?.all))for(const u of[...this.states.keys()])u in c.all||(this.states.delete(u),this.onLeave(u));if(Es(h)){for(const[u,f]of Object.entries(h))if(Es(f)){c.all&&this.states.set(u,{});const d=zl(this.states.get(u)??this.states.set(u,{}).get(u),f);this.onState(u,d)}}if(Array.isArray(c?.left))for(const u of c.left)this.states.delete(u)&&this.onLeave(u)});const l=()=>{this.link===i&&this.#u()};i.on("close",l),i.on("iceStateChanged",c=>{(c==="failed"||c==="closed")&&l()})})}async#u(){const{link:t}=this;if(this.link=null,t?.close(),!(this.closed||this.retrying)){this.retrying=!0,this.onDown();for(const e=Date.now();!this.closed&&Date.now()-e<Yc;){if(await Ur(1500),this.closed)return;try{await this.#l(),this.retrying=!1,this.beat=Date.now(),this.onUp();return}catch(n){if(n.type==="full")break}}this.retrying=!1,this.closed||this.onError("Collegamento perso.","lost")}}#d(t){this.link?.open&&(this.link.dataChannel?.bufferedAmount??0)<12e4&&this.link.send({p:t})}#h(){if(this.closed)return;const t=Date.now(),e=t-this.beat>6e3;if(this.beat=t,this.hosting){for(const n of[...this.links.values()]){if(e)n.heard=t;else if(t-n.heard>Ow){n.close(),this.#s(n);continue}n.open&&n.send({k:1})}this.#i(e)}else if(this.link){if(e)this.heard=t-Vd+3500;else if(t-this.heard>Vd){this.#u();return}this.link.open&&this.link.send({k:1})}}wake(){this.timer&&this.#h()}publish(t){zl(this.mine,t),this.hosting?this.#a(this.id,t):this.#d(t)}close(){this.closed=!0,clearInterval(this.timer),clearInterval(this.flusher),this.hosting&&this.#o();const{peer:t}=this;setTimeout(()=>t?.destroy(),this.hosting?200:0),this.links.clear(),this.states.clear()}async browse(t,e){this.peer=await this.#t(null);const n=new Map,i=(a,o)=>{const l=n.get(a);l&&(clearTimeout(l.timer),n.delete(a),setTimeout(()=>l.link?.close(),50),this.closed||e(a,o))};this.peer.on("error",a=>{const o=t.find(l=>String(a.message).includes(Ts+l));o&&i(o,null)});const s=()=>{if(!(this.closed||globalThis.document?.hidden)){if(this.peer.disconnected&&!this.peer.destroyed){this.peer.reconnect();return}for(const a of t){if(n.has(a))continue;const o=this.peer.connect(Ts+a,{reliable:!0,serialization:"json",metadata:{probe:1}});n.set(a,{link:o,timer:setTimeout(()=>i(a,null),9e3)}),o?.on("data",l=>i(a,Es(l?.info)?l.info:null))}}};s(),this.timer=setInterval(s,12e3),this.refresh=s}}class Bw extends Bp{constructor(t=globalThis.claude){super(),this.claude=t}async#t(){if(this.hall)return this.hall;const t=await Promise.race([this.claude.use("room"),Ur(9e3)]);if(!t)throw Tn("closed-room","Qui il gioco online non è disponibile. Tu e i tuoi amici dovete aprire il gioco con un account Claude, oppure usare la pagina web.");return this.hall=t}async#e(t){this.room=await(await this.#t()).join(Ts+t.toLowerCase()),this.code=t,this.stop=this.room.onPeers(e=>this.#n(e),()=>{this.closed||(this.onDown(),this.onError("Collegamento perso.","lost"))}),this.stopLine=this.room.onConnection(e=>{if(e===this.on)return;const n=this.on===void 0;this.on=e,n||(e?this.onUp:this.onDown)()}),await Ur(2500)}#n({joined:t,updated:e,left:n}){for(const i of[...t,...e]){if(i.sameTab){this.id=i.peer;continue}if(i.kind!=="agent"){if(this.hosting&&i.presence?.host&&i.peer<this.id){this.onTaken();return}this.onState(i.peer,i.presence)}}for(const i of n)this.onLeave(i.peer)}#i(){return this.room.peers().some(t=>!t.sameTab&&t.presence?.host&&!t.presence.bye)}async host(t=null){if(await this.#e(t??Ar()),t&&this.#i())throw this.close(),Tn("unavailable-id");return this.hosting=!0,this.code}async join(t,{patient:e=!1}={}){await this.#e(t);for(const n=Date.now();!this.#i();){if(this.closed)throw Tn("closed","");if(!e||Date.now()-n>Yc)throw this.close(),Tn("peer-unavailable");this.onWait(Tn("peer-unavailable")),await Ur(1e3)}}announce(t){const e=JSON.stringify(t);e!==this.told&&(this.told=e,this.hall?.presence({sala:t?{code:this.code,...t}:null}).catch(()=>{}))}publish(t){this.room?.presence(t).catch(()=>{})}close(){this.closed=!0,clearInterval(this.timer),this.stop?.(),this.stopLine?.(),this.told&&this.announce(null),this.room?.leave().catch(()=>{})}async browse(t,e){const n=await this.#t();this.refresh=()=>{const i=n.peers().map(s=>s.presence?.sala).filter(Es);for(const s of t)e(s,i.find(a=>a.code===s)??null)},this.stop=n.onPeers(()=>{this.closed||this.refresh()}),setTimeout(()=>{this.closed||this.refresh()},2e3)}}function Hw(){if(globalThis.claude?.use)return new Bw;const r=zw?.VITE_PEER_HOST;return new kw({server:r?{host:r,port:443,path:"/",secure:!0}:null})}const Oi="class40-sala",Vw=6,Gd=6e3,bs=(r,t)=>{try{return JSON.parse(r()?.getItem(t)??"null")}catch{return null}},_r=(r,t,e)=>{try{e?r().setItem(t,JSON.stringify(e)):r().removeItem(t)}catch{}},ki=()=>localStorage,Wa=()=>sessionStorage,Ol=r=>r+Math.random().toString(36).slice(2,12);class Gw{constructor(t,{onRace:e,onLobby:n,onEnd:i,onNotice:s,onChange:a,transport:o=Hw}){Object.assign(this,{settings:t,onRace:e,onLobby:n,onEnd:i,onNotice:s,onChange:a,transport:o,session:null,opening:null,infos:{}}),L("myName").value=t.name,L("myName").oninput=()=>{t.name=L("myName").value},L("openRoom").onclick=()=>this.open(),L("joinRoom").onclick=()=>this.enter(L("roomCode").value),L("roomCode").oninput=()=>{L("roomCode").value=L("roomCode").value.toUpperCase()};for(const u of["myName","roomCode"])L(u).addEventListener("keydown",f=>{f.key==="Enter"&&(f.preventDefault(),u==="roomCode"?this.enter(L("roomCode").value):f.target.blur())});L("leaveRoom").onclick=()=>this.leave(),L("cancelJoin").onclick=()=>this.leave(),L("invite").onclick=()=>this.invite(),L("harbours").replaceChildren(...Object.entries(zi).map(([u,f])=>{const d=document.createElement("li"),p=document.createElement("span"),v=document.createElement("small"),g=document.createElement("button");return p.textContent=f,v.id=`port-${u}`,v.textContent="Guardo chi c’è…",g.type="button",g.className="btn",g.textContent="Entra",g.setAttribute("aria-label",`Entra nella sala ${f}`),g.onclick=()=>this.harbour(u),d.append(p,v,g),d})),this.tab=bs(Wa,"class40-tab")??Ol("t"),_r(Wa,"class40-tab",this.tab),this.pid=bs(Wa,"class40-pid")??Ol("g");const l=Bd(/sala=([A-Za-z0-9]+)/.exec(location.hash)?.[1]),c=bs(ki,Oi);c&&(c.tab===this.tab||Date.now()-c.beat>Gd)&&Date.now()-c.at<Vw*36e5&&(!l||l===c.code)?(this.record=c,this.pid=c.pid):l&&(L("roomCode").value=l),_r(Wa,"class40-pid",this.pid),this.invited=!!this.record||!!l,setInterval(()=>this.#a(),1e3)}resume(){const{record:t}=this;this.record=null,t?this.#n(t.code,{role:t.role,token:t.token,saved:t.saved,again:!0}):L("roomCode").value&&qi(this.settings.name,"")&&this.enter(L("roomCode").value)}get active(){return!!this.session}get hosting(){return!!this.session?.hosting}status(t){It(L("netStatus"),t)}#t(t){const e=new Dw(this.transport(),{pid:this.pid,name:this.settings.name,open:t});return e.onChange=()=>{this.session===e&&this.refresh()},e.onRace=n=>this.onRace(n,e),e.onLobby=()=>{this.refresh(),this.onLobby()},e.onNotice=(n,i)=>{this.session===e&&(this.status(n),this.onNotice(n,i))},e.onWait=n=>{this.opening===e&&this.status(n.type==="peer-unavailable"||n.type==="timeout"?`Nella sala ${e.code} per ora non risponde nessuno. Entro appena chi ospita riapre il gioco. Intanto controlla il codice.`:n.message)},e.onEnd=(n,i)=>this.#e(e,n,i),e}#e(t,e,n){if(this.session!==t)return;const i=Math.max(0,t.crew.filter(a=>!a.away).slice(1).findIndex(a=>a.id===this.pid)),s=t.phase==="race";if(this.session=null,this.onEnd(e,n),t.open&&!s&&n!=="out"){this.status("Chi guidava è uscito: riapro la sala…"),this.refresh(),setTimeout(()=>{!this.session&&!this.opening&&this.#n(t.code,{again:!0,lead:n!=="taken"&&!i})},n==="taken"?300:1200+i*4e3);return}this.#s(),this.status(n==="taken"?"La sala è aperta in un’altra scheda.":e),this.refresh()}async#n(t,{role:e=null,token:n=null,saved:i=null,again:s=!1,lead:a=!1}={}){if(this.opening||this.session)return;const o=qi(this.settings.name,"");if(!o){this.status("Scrivi prima il tuo nome."),L("myName").focus();return}this.settings.name=o,L("myName").value=o,wh(this.settings);const l=t in zi;this.status(e==="host"&&!t?"Apro la sala…":s?"Rientro nella sala…":"Entro nella sala…");const c=async h=>{const u=this.opening=this.#t(l);u.saved=i,this.refresh();try{await h(u)}catch(f){throw u.close(),this.opening===u&&(this.opening=null),f}if(this.opening!==u)throw u.close(),Object.assign(new Error(""),{type:"closed"});return this.opening=null,this.session=u,u};try{if(e==="host")await this.#i(c,t,n,i);else if(!l)await c(h=>h.join(t,{patient:!0}));else for(let h=0;;h++){if(h||!a)try{await c(u=>u.join(t));break}catch(u){if(!["peer-unavailable","timeout"].includes(u.type)||h>4)throw u}try{await c(u=>u.host(t,Ol("k")));break}catch(u){if(u.type!=="unavailable-id")throw u}}this.status(""),this.#r()}catch(h){h.type!=="closed"&&(this.status(h.message),this.#s())}this.refresh()}async#i(t,e,n,i){for(let s=0;;s++)try{await t(a=>a.host(e,n,i));return}catch(a){if(a.type==="unavailable-id"&&e in zi){await t(l=>l.join(e,{patient:!0}));return}if(!["unavailable-id","network"].includes(a.type)||!e||s>25)throw a;const o=this.opening={close(){}};if(this.status("Riapro la tua sala…"),this.refresh(),await new Promise(l=>{setTimeout(l,3500)}),this.opening!==o)throw Object.assign(new Error(""),{type:"closed"})}}open(){return this.#n(null,{role:"host"})}harbour(t){return this.#n(t)}enter(t){const e=Bd(t);if(e.length!==mo){this.status(`Il codice ha ${mo} caratteri.`),L("roomCode").focus();return}return this.#n(e)}leave(){const t=this.session??this.opening;this.session=this.opening=null,t?.close(),this.#s(),this.status(""),this.refresh()}#r(){const t=this.session;if(!t?.code)return;const e=bs(ki,Oi);if(e&&e.tab!==this.tab&&e.code===t.code&&e.pid===this.pid&&Date.now()-e.beat<Gd){t.onEnd=()=>{},this.session=null,t.transport.close(),t.ended=!0,this.status("La sala è aperta in un’altra scheda."),this.refresh(),this.onEnd("","taken");return}_r(ki,Oi,{code:t.code,role:t.hosting?"host":"guest",token:t.token,pid:this.pid,tab:this.tab,at:Date.now(),beat:Date.now(),saved:t.save()})}#s(){if(bs(ki,Oi)?.tab===this.tab&&_r(ki,Oi,null),/sala=/.test(location.hash))try{history.replaceState(null,"",location.pathname+location.search)}catch{}L("roomCode").value=""}#a(){const{session:t}=this;t&&(t.tend(),this.session===t&&((this.turn=(this.turn??0)+1)%2||document.hidden)&&this.#r());const e=!t&&!this.opening&&this.settings.mode==="online"&&!L("menu").hidden&&!document.hidden;e&&!this.watcher?this.#o():!e&&this.watcher&&(this.watcher.close(),this.watcher=null)}wake(){this.session?.transport.wake(),this.session?.tend(),this.watcher?.refresh?.()}sleep(){if(this.session){this.#r();const t=bs(ki,Oi);t?.tab===this.tab&&_r(ki,Oi,{...t,beat:0})}}#o(){(this.watcher=this.transport()).browse(Object.keys(zi),(e,n)=>{const i=Math.min(Mn,Math.max(0,Math.round(+n?.n||0)));It(L(`port-${e}`),i?`${i} ${i===1?"giocatore":"giocatori"}, ${n.race?"in regata":"in attesa"}${yi[n.course]?`, ${yi[n.course].name.toLowerCase()}`:""}${Number.isFinite(n.tws)?`, ${Math.round(n.tws)} nodi`:""}`:"Vuota: entra e guida tu"),L(`port-${e}`).classList.toggle("busy",!!i)}).catch(e=>{for(const n of Object.keys(zi))It(L(`port-${n}`),"Non riesco a vedere chi c’è");this.session||this.status(e.message)})}async invite(){const{code:t,open:e}=this.session,n=zi[t],i=!window.claude?.use&&/^https?:$/.test(location.protocol)?`${location.origin}${location.pathname}`:null,s=i&&(e?i:`${i}#sala=${t}`),a=e?`Regata su Class40 Ocean Master: scegli "Con gli amici" ed entra nella sala pubblica ${n}`:s?`Regata su Class40 Ocean Master. Codice della sala: ${t}`:`Regata su Class40 Ocean Master: apri il gioco, scegli "Con gli amici" e scrivi il codice ${t}`;try{navigator.share&&matchMedia("(pointer: coarse)").matches?await navigator.share(s?{text:a,url:s}:{text:a}):(await navigator.clipboard.writeText(s?`${a}
${s}`:a),this.status("Invito copiato: incollalo in un messaggio."))}catch(o){o.name!=="AbortError"&&this.status(s?`Manda agli amici questo link: ${s}`:`Dai agli amici il codice ${t}.`)}}refresh(){const t=this.session,e=t&&!t.hosting;if(L("doorway").hidden=!!t||!!this.opening,L("room").hidden=!t,L("cancelJoin").hidden=!this.opening,this.onChange?.(),!t)return;It(L("codeLabel"),t.open?"Sala pubblica":"Codice della sala"),It(L("codeOut"),zi[t.code]??t.code??""),L("codeOut").classList.toggle("name",t.open),L("crewList").replaceChildren(...t.crew.map((s,a)=>{const o=document.createElement("li"),l=document.createElement("i"),c=document.createElement("span"),h=document.createElement("small");if(l.style.background=`#${Ip(a).color.toString(16).padStart(6,"0")}`,c.textContent=s.name,h.textContent=[a===0&&"comitato",s.id===t.pid&&"tu",(s.away||a===0&&t.down)&&"lontano dal gioco"].filter(Boolean).join(", "),o.append(l,c,h),t.hosting&&a){const u=document.createElement("button");u.type="button",u.textContent="Togli",u.setAttribute("aria-label",`Togli ${s.name} dalla sala`),u.onclick=()=>t.remove(s.id),o.append(u)}return o}));const{cfg:n}=t,i=n?Math.min(n.rivals,Mn-t.crew.length):0;It(L("raceCard"),t.late?"C’è una regata in corso: entri alla prossima.":e&&n?`${yi[n.courseId].name}, vento ${Math.round(n.conditions.tws)} nodi${yi[n.courseId].legs.length&&i?`, più ${i} ${i===1?"barca":"barche"} del computer`:""}.`:t.hosting?t.crew.length>1?"Scegli percorso e vento qui sotto, poi dai il via.":t.open?"Guidi tu: scegli percorso e vento. Chi entra lo vedi qui.":"Manda il codice agli amici. Puoi uscire dal gioco e tornare: la sala resta tua.":"")}}const Wd=[{name:"Ventotene",lat:40.75,lon:13.35},{name:"Golfo di Gaeta",lat:41.1,lon:13.6},{name:"Bocche di Bonifacio",lat:41.3,lon:9.1},{name:"Canale di Sicilia",lat:37.2,lon:11.6},{name:"Golfo del Leone",lat:42.6,lon:4.2},{name:"Golfo di Biscaglia",lat:45.5,lon:-5.5},{name:"Nord Atlantico",lat:45,lon:-35}],Ww={kn:1,"km/h":.539957,"m/s":1.943844,"mp/h":.868976,mph:.868976},mi=r=>r==null||r===""||!Number.isFinite(Number(r))?null:Number(r),Xw=r=>Date.parse(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(r??"")?r:`${r}Z`),kl=(r,t)=>r===null?null:r*(Ww[t]??1);function Xd(r,t,e){const n=mi(typeof r=="string"?r.replace(",","."):r);if(n===null||Math.abs(n)>t)throw new RangeError(`${e} non valida: deve essere tra -${t} e ${t}.`);return n}async function qd(r,t,e,n){const i=await e(r,{headers:{Accept:"application/json"},signal:n});if(!i?.ok)throw new Error(`${t}: il servizio ha risposto con errore ${i?.status??"sconosciuto"}.`);const s=await i.json();if(s?.error)throw new Error(`${t}: ${s.reason||"dati non disponibili"}.`);return s}async function qw(r,t,{fetchImpl:e=globalThis.fetch,now:n=Date.now(),hours:i=36,timeout:s=15e3}={}){const a=Xd(r,90,"Latitudine"),o=Xd(t,180,"Longitudine");if(typeof e!="function")throw new Error("Connessione non disponibile in questo browser.");const l=`latitude=${a}&longitude=${o}&timezone=UTC&forecast_days=3`,c=`https://api.open-meteo.com/v1/forecast?${l}&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m,cloud_cover&wind_speed_unit=kn`,h=`https://marine-api.open-meteo.com/v1/marine?${l}&cell_selection=sea&hourly=wave_height,wave_direction,wave_period,ocean_current_velocity,ocean_current_direction,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period`,u=new AbortController,f=setTimeout(()=>u.abort(),s);let d,p;try{[d,p]=await Promise.all([qd(c,"Vento",e,u.signal),qd(h,"Mare",e,u.signal).catch(y=>{if(y.name==="AbortError")throw y;return null})])}catch(y){throw y?.name==="AbortError"?new Error("Il servizio meteo non ha risposto in tempo. Riprova."):y instanceof TypeError?new Error("Servizio meteo non raggiungibile. Controlla la connessione."):y}finally{clearTimeout(f)}const v=new Map((p?.hourly?.time??[]).map((y,E)=>[y,E])),g=d.hourly??{},m=p?.hourly??{},M=d.hourly_units?.wind_speed_10m??"kn",_=p?.hourly_units?.ocean_current_velocity??"km/h";let x=0;const S=[];for(let y=0;y<(g.time?.length??0)&&S.length<i;y++){const E=Xw(g.time[y]),R=kl(mi(g.wind_speed_10m?.[y]),M),w=mi(g.wind_direction_10m?.[y]);if(!Number.isFinite(E)||E<n-36e5||R===null||w===null)continue;const b=v.get(g.time[y]),C=q=>b===void 0?null:mi(m[q]?.[b]),N=Ns(R,120),O=C("wave_height"),V=C("wind_wave_height"),z=C("swell_wave_height");O===null&&x++;const F=V!==null&&z!==null;S.push({time:E,tws:R,twd:Zt(w),gust:Math.max(R,kl(mi(g.wind_gusts_10m?.[y]),M)??R*1.25),cover:(mi(g.cloud_cover?.[y])??30)/100,total:O??N.hs,hs:Math.max(.03,F?V:O??N.hs),tp:Math.max(1.2,C(F?"wind_wave_period":"wave_period")??N.tp),waveFrom:Zt(C(F?"wind_wave_direction":"wave_direction")??w),swell:{hs:F?z:0,tp:Math.max(4,C("swell_wave_period")??9),from:Zt(C("swell_wave_direction")??C("wave_direction")??w)},currentSpeed:Math.max(0,kl(C("ocean_current_velocity"),_)??0),currentDir:Zt(C("ocean_current_direction")??0)})}if(!S.length)throw new Error("Nessuna previsione del vento per questo punto.");return{lat:mi(d.latitude)??a,lon:mi(d.longitude)??o,rows:S,seaEstimated:x>S.length/2,fetchedAt:n}}function $w(r,t){const e=r.length-1;if(t<=r[0].time)return{...r[0]};if(t>=r[e].time)return{...r[e]};let n=0;for(;r[n+1].time<t;)n++;const i=r[n],s=r[n+1],a=(t-i.time)/(s.time-i.time),o={time:t};for(const l of["tws","gust","cover","total","hs","tp","currentSpeed"])o[l]=Le(i[l],s[l],a);for(const l of["twd","waveFrom","currentDir"])o[l]=Zt(i[l]+oe(s[l],i[l])*a);return o.swell={hs:Le(i.swell.hs,s.swell.hs,a),tp:Le(i.swell.tp,s.swell.tp,a),from:Zt(i.swell.from+oe(s.swell.from,i.swell.from)*a)},o}const he={grid:"rgba(214,232,240,.10)",text:"#b4c6cf",white:"#f2f5f4",accent:"#f07a3a",gold:"#ffd27a",wind:"#8fd0ff",current:"#5fe0c4",port:"#ff5a4d",stbd:"#35cf7b"};class $d{constructor(t,e=!1){this.big=e,this.view=null,this.pin=null,this.holding=null,this.canvas=t,this.ctx=t.getContext("2d"),this.mode="carta",this.zoom=1,this.scale=.1,this.center={x:0,z:0},this.trail=[],this.lastTrail=-1e9}reset(){this.trail.length=0,this.lastTrail=-1e9,this.zoom=1,this.scale=null,this.view=null,this.gustAt=-1e9}toScreen(t,e){return[this.w/2+(t-this.center.x)*this.scale,this.h/2+(e-this.center.z)*this.scale]}toWorld(t,e){return{x:this.center.x+(t-this.w/2)/this.scale,z:this.center.z+(e-this.h/2)/this.scale}}#t(){const t=Math.min(devicePixelRatio||1,3),e=this.canvas.clientWidth,n=this.canvas.clientHeight;return!e||!n?!1:((this.canvas.width!==Math.round(e*t)||this.canvas.height!==Math.round(n*t))&&(this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t)),this.w=e,this.h=n,this.ctx.setTransform(t,0,0,t,0,0),this.ctx.clearRect(0,0,e,n),!0)}track(t,e){e-this.lastTrail<2||(this.lastTrail=e,this.trail.push([t.x,t.z]),this.trail.length>2400&&this.trail.splice(0,this.trail.length,...this.trail.filter((n,i)=>i%2===0)))}draw(t,e){this.#t()&&(this.mode==="carta"?this.#i(t,e):this.#c(t.player))}#e(t){const{wind:e}=t,n=this.big?84:40,i=Math.max(8,Math.round(n*this.h/this.w)),s=this.layer??=document.createElement("canvas"),a=s.getContext("2d");(s.width!==n||s.height!==i)&&(s.width=n,s.height=i);const o=a.createImageData(n,i),l=j((e.gust-e.tws)/4,.25,1);for(let c=0,h=0;c<i;c++)for(let u=0;u<n;u++,h+=4){const f=this.toWorld((u+.5)/n*this.w,(c+.5)/i*this.h),d=e.gustAt(f.x,f.z),p=Math.hypot(f.x-t.player.x,f.z-t.player.z);o.data.set([143,208,255,255*.5*l*j((d-.12)/.6,0,1)*j((1500-p)/500,0,1)],h)}a.putImageData(o,0,0),this.ctx.imageSmoothingEnabled=!0,this.ctx.drawImage(s,0,0,this.w,this.h)}#n(t,e){const n=t.player;if(this.view){this.scale=this.view.scale,this.center.x=this.view.x,this.center.z=this.view.z;return}const i=e??{x:n.x,z:n.z},s=Math.abs(i.x-n.x),a=Math.abs(i.z-n.z),o=Math.min(this.w,this.h)*.34,l=j(Math.min((this.w-o)/Math.max(s,1),(this.h-o)/Math.max(a,1)),.004,.42)*this.zoom;this.scale=this.scale===null?l:this.scale+(l-this.scale)*.12,this.center.x=(n.x+i.x)/2,this.center.z=(n.z+i.z)/2,this.zoom>1.3&&(this.center.x=n.x,this.center.z=n.z)}#i(t,e){const n=this.ctx,{race:i}=t,s=t.player;this.#n(t,e),this.scale>.012&&this.#e(t);const o=[50,100,200,500,926,1852,3704,9260].find(g=>g*this.scale>34)??18520;n.strokeStyle=he.grid,n.lineWidth=1,n.beginPath();const l=this.toWorld(0,0),c=this.toWorld(this.w,this.h);for(let g=Math.ceil(l.x/o)*o;g<c.x;g+=o){const[m]=this.toScreen(g,0);n.moveTo(m,0),n.lineTo(m,this.h)}for(let g=Math.ceil(l.z/o)*o;g<c.z;g+=o){const[,m]=this.toScreen(0,g);n.moveTo(0,m),n.lineTo(this.w,m)}if(n.stroke(),e&&this.#a(t,e),!i.free){const{pin:g,committee:m}=i.course.line;n.strokeStyle=he.gold,n.lineWidth=2,n.beginPath(),n.moveTo(...this.toScreen(g.x,g.z)),n.lineTo(...this.toScreen(m.x,m.z)),n.stroke(),i.course.marks.forEach((M,_)=>{const[x,S]=this.toScreen(M.x,M.z),y=_<i.player.leg;n.globalAlpha=y?.35:1,n.fillStyle=he.accent,n.beginPath(),n.arc(x,S,4.5,0,7),n.fill(),n.fillStyle=he.white,n.font="600 12px Barlow, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText(String(_+1),x+8,S),n.globalAlpha=1})}this.trail.length>1&&(n.strokeStyle="rgba(242,245,244,.45)",n.lineWidth=1.2,n.beginPath(),this.trail.forEach(([g,m],M)=>{const _=this.toScreen(g,m);M?n.lineTo(..._):n.moveTo(..._)}),n.lineTo(...this.toScreen(s.x,s.z)),n.stroke());for(const g of i.entries.slice(1))this.#o(g.boat,`#${g.color.toString(16).padStart(6,"0")}`,5);if(this.#r(t),t.pilot.course!==null&&t.pilot.course!==void 0){const[g,m]=this.toScreen(s.x,s.z),[M,_]=kt(t.pilot.course);n.strokeStyle=n.fillStyle=he.stbd,n.lineWidth=2.5,n.beginPath(),n.moveTo(g,m),n.lineTo(g+M*46,m+_*46),n.stroke(),n.beginPath(),n.arc(g+M*46,m+_*46,3.5,0,7),n.fill()}this.#o(s,he.white,this.big?11:7),this.pin&&this.#s(this.pin,he.accent,this.holding===this.pin);const{twd:h,tws:u}=t.playerEnv,f=this.big?this.h*.5-60:18,d=this.big?26:16;this.#l(d,f,h+180,he.wind,this.big||this.h>130?`${Math.round(u)} kn`:""),t.current.speed>.05&&(this.big||this.h>130)&&this.#l(d,f+34,t.current.dir,he.current,`${t.current.speed.toFixed(1).replace(".",",")} kn`);const p=o*this.scale;if(!this.big){n.fillStyle=he.text,n.font="11px Barlow, sans-serif",n.textAlign="right",n.textBaseline="top",n.fillText("N",this.w-7,5);return}const v=this.h-150;n.strokeStyle=he.text,n.lineWidth=1.5,n.beginPath(),n.moveTo(14,v-5),n.lineTo(14,v),n.lineTo(14+p,v),n.lineTo(14+p,v-5),n.stroke(),n.fillStyle=he.text,n.font="12px Barlow, sans-serif",n.textAlign="left",n.textBaseline="bottom",n.fillText(o<926?`${o} m`:`${o/1852} mg`.replace(".",","),18,v-4)}#r(t){const e=this.ctx,{route:n}=t;if(n.length){e.strokeStyle=he.gold,e.lineWidth=1.6,e.setLineDash([7,5]),e.beginPath(),e.moveTo(...this.toScreen(t.player.x,t.player.z));for(const i of n)e.lineTo(...this.toScreen(i.x,i.z));e.stroke(),e.setLineDash([]),n.forEach((i,s)=>this.#s(i,he.gold,this.holding===i,n.length>1?String(s+1):""))}}#s(t,e,n,i=""){const s=this.ctx,[a,o]=this.toScreen(t.x,t.z),l=this.big?13:5,c=this.big?9:3;s.strokeStyle=e,s.lineWidth=this.big?2.2:1.8,s.beginPath(),s.arc(a,o,l,0,7);for(const[h,u]of[[1,0],[-1,0],[0,1],[0,-1]])s.moveTo(a+h*(l-c*.4),o+u*(l-c*.4)),s.lineTo(a+h*(l+c),o+u*(l+c));s.stroke(),s.fillStyle=e,s.beginPath(),s.arc(a,o,1.8,0,7),s.fill(),n&&(s.globalAlpha=.5,s.lineWidth=1,s.beginPath(),s.moveTo(0,o),s.lineTo(a-l-c-4,o),s.moveTo(a+l+c+4,o),s.lineTo(this.w,o),s.moveTo(a,0),s.lineTo(a,o-l-c-4),s.moveTo(a,o+l+c+4),s.lineTo(a,this.h),s.stroke(),s.globalAlpha=1),i&&this.big&&(s.font="600 15px Barlow, sans-serif",s.textAlign="left",s.textBaseline="bottom",s.fillText(i,a+l+4,o-l*.5))}#a(t,e){const n=this.ctx,i=t.player,{twd:s,tws:a}=t.playerEnv,o=Math.abs((Math.atan2(e.x-i.x,i.z-e.z)*180/Math.PI-s+540)%360-180),l=wi(a),c=o<l.up.twa+6?"up":o>l.down.twa-6?"down":null,[h,u]=this.toScreen(e.x,e.z);n.setLineDash([4,4]),n.lineWidth=1.3,c?dw(s,a,c).forEach((g,m)=>{const[M,_]=kt(g);n.strokeStyle=m?he.port:he.stbd,n.beginPath(),n.moveTo(h,u),n.lineTo(h+M*600,u+_*600),n.stroke()}):(n.strokeStyle=he.gold,n.beginPath(),n.moveTo(...this.toScreen(i.x,i.z)),n.lineTo(h,u),n.stroke()),n.setLineDash([]);const[f,d]=this.toScreen(i.x,i.z),[p,v]=kt(i.cog);n.strokeStyle="rgba(242,245,244,.6)",n.beginPath(),n.moveTo(f,d),n.lineTo(f+p*34,d+v*34),n.stroke()}#o(t,e,n){const i=this.ctx,[s,a]=this.toScreen(t.x,t.z);i.save(),i.translate(s,a),i.rotate(Vt(t.heading)),i.fillStyle=e,i.strokeStyle="rgba(11,30,43,.9)",i.lineWidth=1,i.beginPath(),i.moveTo(0,-n*1.35),i.quadraticCurveTo(n*.8,-n*.2,n*.6,n),i.lineTo(-n*.6,n),i.quadraticCurveTo(-n*.8,-n*.2,0,-n*1.35),i.fill(),i.stroke(),i.restore()}#l(t,e,n,i,s){const a=this.ctx;a.save(),a.translate(t,e),a.rotate(Vt(n)),a.strokeStyle=a.fillStyle=i,a.lineWidth=2.2,a.beginPath(),a.moveTo(0,11),a.lineTo(0,-5),a.stroke(),a.beginPath(),a.moveTo(0,-12),a.lineTo(5,-3),a.lineTo(-5,-3),a.fill(),a.restore(),a.fillStyle=i,a.font="600 13px Barlow, sans-serif",a.textAlign="left",a.textBaseline="middle",a.fillText(s,t+17,e)}#c(t){const e=this.ctx,n=Math.sign(t.twa)||1,i=Math.min(this.w-46,(this.h-(this.big?150:0))/2-12,420),s=this.big?this.w/2-n*Math.min(i*.55,this.w/2-16):n>0?16:this.w-16,a=this.h*.47,o=wi(t.tws);let l=4;for(let d=30;d<=180;d+=10)l=Math.max(l,Ys(t.tws,d));l=Math.max(l,t.speed)*1.05;const c=(d,p)=>[s+n*Math.sin(Vt(d))*(p/l)*i*1.2,a-Math.cos(Vt(d))*(p/l)*i*1.02];e.lineWidth=1,e.strokeStyle=he.grid,e.fillStyle=he.text,e.font="11px Barlow, sans-serif",e.textAlign="center",e.textBaseline="middle";const h=l>12?5:2;for(let d=h;d<l;d+=h){e.beginPath();for(let p=0;p<=180;p+=6){const v=c(p,d);p?e.lineTo(...v):e.moveTo(...v)}e.stroke(),e.fillText(String(d),...c(90,d))}((d,p,v)=>{e.strokeStyle=d,e.lineWidth=v,e.beginPath();for(let g=28;g<=180;g+=2){const m=c(g,Ys(p,g));g>28?e.lineTo(...m):e.moveTo(...m)}e.stroke()})(he.wind,t.tws,2),e.setLineDash([3,3]),e.strokeStyle=he.gold;for(const d of[o.up,o.down])e.beginPath(),e.moveTo(s,a),e.lineTo(...c(d.twa,d.speed)),e.stroke();e.setLineDash([]),e.fillStyle=he.accent,e.beginPath(),e.arc(...c(Math.abs(t.twa),t.speed),5,0,7),e.fill(),e.fillStyle=he.gold,e.textAlign=n>0?"right":"left",e.font="600 13px Barlow, sans-serif";const f=this.big?j(s+n*(i*1.2+110),8,this.w-8):n>0?this.w-8:8;e.fillText(`Bolina ${Math.round(o.up.twa)}°`,f,a-40),e.fillText(`Poppa ${Math.round(o.down.twa)}°`,f,a-18)}}function Yw(r,t,e){const n=Math.min(devicePixelRatio||1,3),i=r.clientWidth,s=r.clientHeight;if(!i)return;r.width=i*n,r.height=s*n;const a=r.getContext("2d");a.scale(n,n);const o=26,l=28,c=22,h=20,u=t.length-1,f=Math.max(10,...t.map(M=>M.gust))*1.08,d=Math.max(1,...t.map(M=>M.total))*1.5,p=M=>o+M/u*(i-o-l),v=M=>s-h-M/f*(s-c-h),g=M=>s-h-M/d*(s-c-h);a.font="12px Barlow, sans-serif",a.textBaseline="middle",a.lineWidth=1;for(let M=0;M<=f;M+=f>30?10:5)a.strokeStyle=he.grid,a.beginPath(),a.moveTo(o,v(M)),a.lineTo(i-l,v(M)),a.stroke(),a.fillStyle=he.text,a.textAlign="right",a.fillText(String(M),o-5,v(M));a.fillStyle="rgba(95,224,196,.22)",a.beginPath(),a.moveTo(p(0),s-h),t.forEach((M,_)=>a.lineTo(p(_),g(M.total))),a.lineTo(p(u),s-h),a.fill();const m=(M,_,x)=>{a.setLineDash(x),a.strokeStyle=_,a.lineWidth=2,a.beginPath(),t.forEach((S,y)=>y?a.lineTo(p(y),v(S[M])):a.moveTo(p(y),v(S[M]))),a.stroke(),a.setLineDash([])};m("gust",he.accent,[4,4]),m("tws",he.wind,[]),a.textAlign="center",a.fillStyle=he.text,t.forEach((M,_)=>{const x=new Date(M.time);x.getHours()%6===0&&a.fillText(`${x.getHours()}:00`,j(p(_),o+14,i-l-10),s-9)}),a.strokeStyle=he.white,a.lineWidth=1.5,a.beginPath(),a.moveTo(p(e),c-4),a.lineTo(p(e),s-h),a.stroke(),a.textAlign="left",a.font="600 13px Barlow, sans-serif",a.fillStyle=he.wind,a.fillText("Vento kn",o,10),a.fillStyle=he.accent,a.fillText("Raffica",o+62,10),a.fillStyle=he.current,a.textAlign="right",a.fillText(`Onda max ${Math.max(...t.map(M=>M.total)).toFixed(1).replace(".",",")} m`,i-6,10)}const Yd={altura:250,libera:120};class jw{constructor(t,e){this.settings=t,this.forecast=null,this.source="locale",this.#t(),L("setWind").value=t.wind,L("setWind").oninput=()=>{t.wind=+L("setWind").value,this.refresh()};for(const[i,s]of[["setSwell","swell"],["setCurrent","current"]])L(i).value=t[s],L(i).oninput=()=>{t[s]=+L(i).value,this.refresh()};const n={swellFrom:{vento:"Come il vento",traverso:"Di traverso",contro:"Contro vento"},currentFrom:{vento:"Col vento",traverso:"Di traverso",contro:"Contro vento"}};for(const[i,s]of Object.entries(n))_n(i,s,a=>{t[i]=a,this.refresh()})(t[i]);this.daytimes=_n("daytimes",Object.fromEntries(Object.entries(co).map(([i,s])=>[i,s.name])),i=>{t.daytime=i,this.onLook?.()}),this.levels=_n("levels",{nessuno:"Nessuno",...Object.fromEntries(Object.entries(bh).map(([i,s])=>[i,s.name]))},i=>{t.level=i,this.refresh()}),L("setRivals").value=t.rivals,L("setRivals").oninput=()=>{t.rivals=+L("setRivals").value,this.refresh()},this.mode=_n("mode",{solo:"Contro il computer",online:"Con gli amici"},i=>{t.mode=i,this.refresh()}),this.mode(t.mode),this.daytimes(t.daytime),this.levels(t.level);for(const[i,s]of[["setTrim","trim"],["setCrew","crew"]])L(i).checked=t[s],L(i).onchange=a=>{t[s]=a.target.checked};L("source").onchange=i=>{this.source=i.target.value,L("local").hidden=this.source!=="locale",L("live").hidden=this.source!=="reale",this.refresh()},this.#e(),L("setup").onsubmit=i=>{i.preventDefault(),this.#i(e)},this.refresh()}#t(){L("courses").replaceChildren(...Object.entries(yi).map(([t,e])=>{const n=document.createElement("label"),i=document.createElement("input"),s=document.createElement("span"),a=document.createElement("b"),o=document.createElement("small");return Object.assign(i,{type:"radio",name:"course",value:t,checked:t===this.settings.courseId}),a.textContent=e.name,o.textContent=e.detail,s.append(a,o),n.append(i,s),i.onchange=()=>{this.settings.courseId=t,this.refresh()},n}))}#e(){L("place").replaceChildren(...Wd.map((e,n)=>new Option(e.name,n)),new Option("Altro punto","x"));const t=()=>{const e=Wd[L("place").value];e&&(L("lat").value=Be(e.lat,2),L("lon").value=Be(e.lon,2))};L("place").onchange=t,t(),L("lat").oninput=L("lon").oninput=()=>{L("place").value="x"},L("loadWx").onclick=()=>this.loadForecast(),L("wxHour").oninput=()=>this.#n(),addEventListener("resize",()=>{this.forecast&&this.source==="reale"&&!L("menu").hidden&&this.#n()})}async loadForecast(){const t=L("loadWx"),e=L("wxStatus");t.disabled=!0,e.textContent="Scarico le previsioni…";try{this.forecast=await qw(L("lat").value,L("lon").value),L("wxHour").max=Math.min(24,this.forecast.rows.length-1),L("wxHour").value=0,L("wxResult").hidden=!1,this.#n()}catch(n){this.forecast=null,L("wxResult").hidden=!0,e.textContent=window.claude&&/raggiungibile/.test(n.message)?"In questa versione online le previsioni reali sono bloccate. Funzionano nella versione scaricata.":n.message}finally{t.disabled=!1,this.refresh()}}#n(){const t=+L("wxHour").value,e=this.forecast.rows[t];L("wxHourOut").textContent=new Date(e.time).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"}),Yw(L("wxChart"),this.forecast.rows,t),L("wxStatus").textContent=`Vento ${Math.round(e.tws)} kn da ${Math.round(e.twd)}°, raffiche ${Math.round(e.gust)} kn. Onda ${Be(e.total)} m${e.swell.hs>.1?` (mare vivo ${Be(e.hs)}, onda lunga ${Be(e.swell.hs)} da ${Math.round(e.swell.from)}°)`:` da ${Math.round(e.waveFrom)}°`}. Corrente ${Be(e.currentSpeed)} kn.${this.forecast.seaEstimated?" Dati del mare assenti: onda stimata dal vento.":""}`,this.refresh()}conditions(){if(this.source==="reale")return this.forecast&&{...this.forecast.rows[+L("wxHour").value]};const{wind:t,swell:e,swellFrom:n,current:i,currentFrom:s,courseId:a}=this.settings,o=this.twd??=Math.round(Math.random()*35)*10,l=Yd[a]??60,c=Ns(t,l);return{tws:t,twd:o,gust:t*(t>25?1.35:1.25),shift:6,fetch:l,...c,waveFrom:o,swell:{hs:e,tp:7+e*1.6,from:o+{vento:15,traverso:75,contro:170}[n]},currentSpeed:i,currentDir:(o+{vento:180,traverso:90,contro:0}[s])%360,cover:t<12?.12:t<22?.35:t<29?.7:.95}}refresh(){const{settings:t,lobby:e}=this,n=t.courseId==="libera",i=t.mode==="online",s=i&&e?.active&&!e.hosting;L("online").hidden=!i;for(const p of L("mode").querySelectorAll("input"))p.disabled=!!e?.active;for(const p of["courseBox","windBox"])L(p).hidden=s;L("levelBox").hidden=n||s,L("rivalsRow").hidden=t.level==="nessuno";const a=i&&e?.active?e.session.crew.length:1;L("setRivals").max=Mn-a,L("setRivals").value=t.rivals,L("setRivalsOut").textContent=String(Math.min(t.rivals,Mn-a));const o=Ns(t.wind,Yd[t.courseId]??60),l=Math.hypot(o.hs,t.swell),c=IM(l);L("setSwellOut").textContent=`${Be(t.swell)} m`,L("setCurrentOut").textContent=`${Be(t.current)} kn`,L("setWindOut").textContent=`${t.wind} kn`,L("seaNote").textContent=`Mare ${DM[c]}, onda significativa ${Be(l)} m${t.swell>0?`, di cui ${Be(t.swell)} m di onda lunga`:""}`;const h=this.conditions(),u=h?.tws??t.wind,f=t.records[`${t.courseId}/${Ja(u)}`],d=n?0:Ap(t.courseId,0).length/jd;L("record").textContent=n?"Posa un punto sulla carta per scegliere la meta. Il vento si può cambiare in mare.":`${Be(d)} miglia di percorso. ${f?`Il tuo primato con vento ${Ja(u)}: ${Cs(f)}`:`Nessun primato con vento ${Ja(u)}`}`,L("start").disabled=!h||s||i&&!e?.active,L("start").textContent=s?`Aspetta il via di ${e.session.hostName}`:h?i?e?.active?a>1?`Dai il via a ${a} giocatori`:"Salpa, chi manca resta fuori":"Scegli prima una sala":"Salpa":"Scarica prima le previsioni",L("start").classList.toggle("long",L("start").textContent.length>12),h&&i&&e?.hosting&&e.session.setConfig({courseId:t.courseId,rivals:t.level==="nessuno"?0:t.rivals,conditions:h})}#i(t){const e=this.conditions();if(!e)return;if(e.tws<6&&this.settings.courseId!=="libera"){L("wxStatus").textContent=`Solo ${Be(e.tws)} kn: troppo poco per dare la partenza. Scegli un’altra ora o l’uscita libera.`,L("wxStatus").scrollIntoView({block:"center"});return}if(this.settings.mode==="online"&&!this.lobby?.hosting)return;wh(this.settings),this.twd=void 0;const n=this.source==="reale"?this.forecast.rows:null;t({conditions:e,evolve:n&&(i=>$w(n,e.time+i*1e3))})}}class Kw{constructor(){this.enabled=!0,this.ctx=null}unlock(){if(this.enabled){if(!this.ctx){const t=globalThis.AudioContext??globalThis.webkitAudioContext;if(!t)return;try{this.#t(new t)}catch{this.ctx=null;return}}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}#t(t){this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);const e=t.createBuffer(1,t.sampleRate*4,t.sampleRate),n=e.getChannelData(0);for(let s=0,a=0;s<n.length;s++)a=a*.97+(Math.random()*2-1)*.18,n[s]=a;this.noise=e;const i=(s,a,o)=>{const l=t.createBufferSource(),c=t.createBiquadFilter(),h=t.createGain();return l.buffer=e,l.loop=!0,l.loopStart=Math.random(),c.type=s,c.frequency.value=a,c.Q.value=o,h.gain.value=0,l.connect(c).connect(h).connect(this.master),l.start(),{filter:c,gain:h}};this.wind=i("bandpass",420,1.1),this.rig=i("bandpass",1500,9),this.water=i("lowpass",700,.4),this.flap=i("bandpass",190,1.6)}set(t){this.enabled=t,t?this.unlock():this.master?.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}update(t,{active:e,luffing:n}){if(!this.ctx)return;const i=this.ctx.currentTime,s=(l,c,h=.25)=>l.setTargetAtTime(c,i,h);s(this.master.gain,this.enabled&&e?.8:0,.15);const a=j(t.aws/40,0,1.2),o=j(t.speed/18,0,1.2);s(this.wind.gain.gain,a**1.5*1.1),s(this.wind.filter.frequency,260+a*560),s(this.rig.gain.gain,Math.max(0,a-.4)*.5),s(this.rig.filter.frequency,1100+a*900),s(this.water.gain.gain,o*.9),s(this.water.filter.frequency,420+o*1500),s(this.flap.gain.gain,n*a*(1.4+1.2*Math.sin(i*34)),.02)}thud(t,e){this.#e(e?70:210,e?.35:.22,.4+t*.8,"lowpass"),e||this.#e(900,.5,t*.35,"bandpass")}slam(t){this.#e(130,.5,t*.9,"lowpass")}#e(t,e,n,i){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.createBufferSource(),o=s.createBiquadFilter(),l=s.createGain();a.buffer=this.noise,o.type=i,o.frequency.value=t*3,l.gain.setValueAtTime(n*2.2,s.currentTime),l.gain.exponentialRampToValueAtTime(.001,s.currentTime+e),a.connect(o).connect(l).connect(this.master),a.start(0,Math.random()*3,e+.1)}horn(t=1.1){if(!this.ctx||!this.enabled)return;const e=this.ctx,n=e.createGain();n.gain.setValueAtTime(1e-4,e.currentTime),n.gain.exponentialRampToValueAtTime(.14,e.currentTime+.04),n.gain.setValueAtTime(.14,e.currentTime+t-.1),n.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+t),n.connect(this.master);for(const i of[233,294,349]){const s=e.createOscillator();s.type="sawtooth",s.frequency.value=i,s.connect(n),s.start(),s.stop(e.currentTime+t)}}beep(t=880,e=.12){if(!this.ctx||!this.enabled)return;const n=this.ctx,i=n.createOscillator(),s=n.createGain();i.frequency.value=t,s.gain.setValueAtTime(.16,n.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+e),i.connect(s).connect(this.master),i.start(),i.stop(n.currentTime+e)}}const Bl=[1,2,4,8];class Zw{constructor(){this.settings=BS(),this.state="boot",this.warp=1,this.last=performance.now(),this.tickUi=0}get active(){return this.state==="sail"}get online(){return this.session?.world===this.world?this.session:null}save(){wh(this.settings)}say(t,e,n){this.hud.say(t,e,n)}async boot(){L("bootRetry").hidden=!0,It(L("bootText"),"Preparo la barca…");try{this.stage??=new kS(L("scene"))}catch{It(L("bootText"),"Questo browser non riesce ad aprire la grafica 3D (WebGL 2). Aggiornalo o attiva l’accelerazione hardware.");return}try{await document.fonts?.load('600 40px "Barlow Condensed"').catch(()=>{}),await this.stage.load(),this.#t(),this.#n(),this.#e(this.settings.quality??OS(),!1),this.openMenu(),L("boot").classList.add("gone"),setTimeout(()=>{L("boot").hidden=!0},600),requestAnimationFrame(t=>this.#f(t)),this.lobby.resume()}catch(t){console.error(t),It(L("bootText"),`Avvio non riuscito. ${t.message}`),L("bootRetry").hidden=!1,L("bootRetry").onclick=()=>this.boot()}}#t(){if(this.hud)return;this.hud=new Sw,this.sound=new Kw,this.sound.enabled=this.settings.sound,this.plotter=new $d(L("plotter"));const t=new $d(L("bigplot"),!0);t.trail=this.plotter.trail,this.chart=new Tw(this,t),L("chart").onclick=()=>this.chart.show(),this.menu=new jw(this.settings,e=>this.sail(e)),this.menu.onLook=()=>this.stage.setSky(this.settings.daytime,.25),this.lobby=this.menu.lobby=new Gw(this.settings,{onRace:(e,n)=>this.sailTogether(e,n),onLobby:()=>{this.session=null,L("results").close(),L("paused").close(),this.openMenu()},onEnd:e=>this.#i(e||"Sala chiusa."),onNotice:(e,n)=>{this.state!=="menu"&&this.say(e,n,4)},onChange:()=>this.menu.refresh()}),this.lobby.invited&&(this.settings.mode="online",this.menu.mode("online")),this.menu.refresh(),this.controls=new Mw(this),this.stage.onQuality=e=>{this.qualitySeg(e),this.say(`Grafica ridotta a ${Gi[e].name.toLowerCase()} per restare fluidi`)},this.qualitySeg=_n("quality",Object.fromEntries(Object.entries(Gi).map(([e,n])=>[e,n.name])),e=>this.#e(e,!0)),this.lightSeg=_n("light",Object.fromEntries(Object.entries(co).map(([e,n])=>[e,n.name])),e=>{this.settings.daytime=e,this.menu.daytimes(e),this.save(),this.stage.setSky(e,this.cover)}),L("keys").replaceChildren(...yw.map(([e,n])=>{const i=document.createElement("li"),s=document.createElement("b");return s.textContent=e,i.append(n,s),i})),this.settings.fps??=matchMedia("(pointer: coarse)").matches?30:60,this.stage.saving=this.settings.fps<=30,_n("fpsMode",{30:"Risparmio",60:"Più fluido"},e=>{this.settings.fps=+e,this.stage.saving=+e<=30,this.stage.pacer.reset(),this.stage.resize(),this.save()})(String(this.settings.fps)),this.hudSeg=_n("hudMode",{auto:"Dinamici",sempre:"Sempre",mare:"Solo mare"},e=>{this.settings.hud=e,this.save()}),this.hudSeg(this.settings.hud),L("pause").onclick=()=>this.pause(),L("view").onclick=()=>this.nextView(),L("sound").onchange=()=>this.toggleSound(),L("warp").onclick=()=>this.nextWarp(),L("windNow").oninput=e=>{const n=+e.target.value;this.world.setConditions({tws:n,gust:n*1.25,hs:void 0,tp:void 0}),It(L("windNowOut"),`${n} kn`)},L("resume").onclick=()=>this.resume(),L("restart").onclick=()=>{L("paused").close(),this.sail(this.options)},L("toMenu").onclick=()=>{L("paused").close(),this.#r(),this.openMenu()},L("paused").addEventListener("cancel",e=>{e.preventDefault(),this.resume()}),L("paused").addEventListener("keydown",e=>{e.code==="Space"&&!e.target.closest("button, input, summary")&&(e.preventDefault(),this.resume())}),L("resultMenu").onclick=()=>{L("results").close(),this.#r(),this.openMenu()},L("resultAgain").onclick=()=>{L("results").close(),this.online?this.session.backToLobby():this.sail(this.options)},L("resultStay").onclick=()=>L("results").close(),this.#l(),addEventListener("resize",()=>this.stage.resize()),addEventListener("visibilitychange",()=>{document.hidden&&(this.controls.release(),this.active&&!this.online&&this.pause())}),setInterval(()=>{document.hidden&&this.online&&(this.world.helm=0,this.session.step(),this.#c())},500),addEventListener("pagehide",()=>this.lobby.sleep());for(const e of["visibilitychange","pageshow","online","focus"])addEventListener(e,()=>{document.hidden||(this.lobby.wake(),this.active&&this.#o())});this.stage.renderer.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.active&&!this.online&&this.pause(),this.say("Grafica interrotta dal sistema: riprendo appena possibile",!0,6)})}#e(t,e){this.stage.setQuality(t),this.qualitySeg(t),this.stage.adaptive=!e&&!this.settings.quality,e&&(this.settings.quality=t,this.save())}#n(){this.world=new Dd({conditions:{tws:13,twd:320,gust:15,shift:5,swell:{hs:.8,tp:8,from:250}},courseId:"libera",level:"medio",rivals:0,seed:5}),this.world.assist={trim:!0,crew:!0},this.world.player.setHeadsail("gennaker"),Object.assign(this.world.player,{headsail:"gennaker",heading:205,speed:11,twa:115}),this.world.pilot.set("wind",this.world.player),this.world.pilot.target=115,this.stage.setWorld(this.world),this.cover=.25,this.stage.setSky(this.settings.daytime,this.cover),this.stage.rig.set("segui")}openMenu(){this.state!=="boot"&&this.#n(),this.awake?.release().catch(()=>{}),this.awake=null,this.state="menu",this.warp=1,this.chart.hide(),this.controls.togglePilot(!1),this.stage.sailing=!1,this.stage.resize(),L("menu").hidden=!1,L("hud").hidden=!0,document.body.dataset.view="menu",document.body.classList.remove("sails-open"),this.menu.refresh()}sail(t){this.options=t;const e=this.settings,n=e.level==="nessuno"?0:e.rivals,{evolve:i,conditions:s}=t,a={conditions:s,courseId:e.courseId,level:e.level==="nessuno"?"medio":e.level,rivals:n,seed:1+Math.floor(Math.random()*1e6)};if(this.lobby.hosting){this.lobby.session.start(a);return}this.session=null,this.#a(a,i)}sailTogether(t,e){this.session=e,this.#a({...t,me:e.pid}),e.bind(this.world)&&this.say("Sei rientrato in regata",!1,4)}#i(t){if(this.session){this.session=null;for(const e of this.world.race.entries)e.remote=e.fresh=!1;this.world.race.referee=!0,this.state!=="menu"&&(this.#s(),this.say(`${t} Continui contro il computer`,!0,6))}}#r(){this.session&&(this.session=null,this.lobby.leave())}#s(){const{online:t}=this,e=t?.hosting;L("warp").hidden=L("restart").hidden=!!t,L("resultAgain").hidden=!!t&&!e,It(L("resultAgain"),e?"Torna in sala con tutti":"Altra regata"),It(L("toMenu"),t?"Esci dalla regata":"Torna al menu"),It(L("resultMenu"),t?"Esci dalla sala":"Torna al menu"),It(L("pausedTitle"),t?"Regata in corso":"Pausa"),L("pausedNote").hidden=!t,It(L("pausedNote"),t?e?`Sala ${t.code}. La regata non si ferma. Se esci si chiude per tutti.`:`Sala ${t.code}. La regata non si ferma mentre leggi.`:""),It(L("resume"),t?"Torna a bordo":"Riprendi"),L("libero").hidden=!(this.world.race.free&&!this.evolve&&!t)}#a(t,e=null){const n=this.settings,{conditions:i}=t;this.world=new Dd(t),this.session&&(this.session.world=this.world),this.evolve=e,this.evolveAt=0,this.world.assist={trim:n.trim,crew:n.crew},L("trim").checked=n.trim,L("crew").checked=n.crew,this.world.pilot.set(this.world.race.free?"wind":"route",this.world.player),this.cover=i.cover??.2,this.stage.setWorld(this.world),this.stage.setSky(n.daytime,this.cover),this.surf=null,this.lightSeg(n.daytime),this.stage.rig.set("segui"),this.plotter.reset(),this.chart.hide(),this.controls.release(),this.controls.togglePilot(!1),this.hud.touched=performance.now()+9e3,this.hitAt=-1e9,this.warp=1,this.beeped=99,this.resultsShown=!1,L("menu").hidden=!0,L("hud").hidden=!1,document.body.dataset.view="sail",document.body.classList.remove("sails-open"),this.#s(),L("windNow").value=Math.round(i.tws),It(L("windNowOut"),`${Math.round(i.tws)} kn`),this.state="sail",this.stage.sailing=!0,this.stage.resize(),this.stage.pacer.reset(),this.launched=performance.now(),this.#o(),this.sound.unlock(),document.activeElement?.blur?.();const s=matchMedia("(pointer: coarse)").matches;n.seenHelp?!this.world.race.free&&!this.online&&this.say(`Cinque minuti al via. ${s?"×1 in alto":"Il tasto X"} accelera l’attesa`,!1,6):(this.say(s?"Il pilota è inserito. Per timonare tu, trascina la barra in basso":"Il pilota è inserito. Per timonare tu, usa A e D",!1,8),n.seenHelp=!0,this.save())}pause(){!this.active||L("paused").open||(this.online||(this.state="pause"),this.controls.release(),L("paused").showModal())}resume(){L("paused").close(),this.state="sail",this.sound.unlock()}async#o(){try{this.awake??=await navigator.wakeLock?.request("screen"),this.awake?.addEventListener("release",()=>{this.awake=null})}catch{}}nextView(){this.say(gh[this.stage.rig.mode]&&this.stage.rig.next(),!1,1.2)}nextWarp(){this.online||(this.warp=Bl[(Bl.indexOf(this.warp)+1)%Bl.length])}toggleSound(){this.settings.sound=!this.settings.sound,this.sound.set(this.settings.sound),this.save(),this.#l()}#l(){L("sound").checked=this.settings.sound}fullscreen(){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})}setWaypoint(t,e=!1){const{world:n}=this,{pilot:i,player:s}=n;e?n.route.push({...t,name:"Tappa"}):n.route=[{...t,name:"Punto"}],i.mode!=="off"&&i.mode!=="route"&&i.set("route",s),this.say(e?`Tappa ${n.route.length} aggiunta`:i.mode==="off"?"Punto messo. Timoni tu":"Punto messo: il pilota va lì")}goal(){const{race:t,waypoint:e}=this.world,n=t.player;return e||(t.free||n.finished?null:n.started?t.course.marks[n.leg]??{x:0,z:0,name:"Arrivo"}:{x:0,z:0,name:"Partenza"})}#c(){const{world:t}=this,e=t.player;for(const i of e.drainEvents())i.type==="slam"&&(this.sound.slam(i.force),this.stage.slam(e,i.force),this.state==="sail"&&this.#u(i.force*40)),this.state!=="menu"&&(i.type==="gybe"&&i.violent&&(this.say("Strambata violenta: attrezzatura danneggiata",!0),this.sound.slam(1)),i.type==="broach"&&this.say("Straorzata!",!0),i.type==="sailLost"&&this.say(`${ve[i.headsail].name} esploso`,!0,4),i.type==="surf"&&(this.surf={peak:i.speed}),i.type==="headsail"&&this.say(`${ve[i.headsail].name} a riva`,!1,1.8),i.type==="reef"&&this.say(i.reef?`${i.reef}ª mano presa`:"Randa piena",!1,1.8));this.surf&&(this.surf.peak=Math.max(this.surf.peak,e.speed),e.surfing||(this.surf.peak>13&&this.say(`Surfata a ${this.surf.peak.toFixed(1).replace(".",",")} nodi`,!1,2.2),this.surf=null));const n=this.stage.yachts[0].sails;if(n.snatch&&(this.state==="sail"&&(this.sound.slam(n.snatch*.6),this.stage.rig.jolt(n.snatch*.3)),n.snatch=0),this.state==="menu"){t.race.drainEvents();return}for(const i of t.race.drainEvents()){const s=i.entry?.player;if(i.type==="hit"){const a=j(i.impulse/(i.float&&!i.float.heavy?2600:9e3),.05,1),o=[i.entry,i.other].filter(Boolean).map(l=>t.race.entries.indexOf(l));i.impulse>260&&t.time-this.hitAt>.35&&(this.hitAt=t.time,this.stage.impact(i.x,i.z,a,o),o.includes(0)&&(this.sound.thud(a,!!i.float&&!i.float.heavy),this.#u(60+a*120)));continue}i.type==="signal"&&(this.sound.horn(.5),i.signal.at<300&&this.say(i.signal.text,!1,4)),i.type==="gun"&&(this.sound.horn(),t.race.player.ocs||this.say("Partiti!")),i.type==="ocs"&&s&&this.say("Partenza anticipata: torna sotto la linea",!0,5),i.type==="ocsClear"&&s&&this.say("Sei di nuovo in regola: parti"),i.type==="mark"&&s&&(this.sound.beep(660,.2),this.say(`${i.mark.name} girata`)),i.type==="touch"&&s&&this.say(`${i.mark.name} toccata: ${i.seconds} secondi di penalità`,!0),i.type==="contact"&&(s||i.other.player)&&(this.sound.slam(1),this.say(s?`Contatto, dovevi tenerti discosto (${i.rule})${i.seconds?`: ${i.seconds} secondi di penalità`:""}`:`Contatto: ${i.entry.name} doveva tenersi discosta`,s,4)),i.type==="waypoint"&&(this.sound.beep(660,.2),this.say(i.left?`Tappa raggiunta, ne restano ${i.left}`:"Punto raggiunto"),!i.left&&t.race.free&&t.pilot.mode==="route"&&t.pilot.set("wind",e)),i.type==="finish"&&s&&(this.sound.horn(.6),this.#d(i.entry))}}#u(t){this.settings.sound&&navigator.vibrate?.(Math.round(t))}#d(t){this.warp=Math.min(this.warp,2),this.newRecord=HS(this.settings,this.settings.courseId,this.world.conditions.tws,t.time),this.save(),setTimeout(()=>{this.active&&this.world.race.player===t&&(this.#h(),L("results").showModal(),this.controls.release())},1400)}#h(){const{race:t}=this.world,e=t.player,n=t.standings(),i=n.find(a=>a.entry===e).place,{online:s}=this;It(L("resultTitle"),t.entries.length>1?`${i}ª su ${t.entries.length}`:"Arrivo"),It(L("resultNote"),`${t.course.name} in ${Cs(e.time)}${this.newRecord?". Nuovo primato personale":""}${s&&!s.hosting?`. Aspetta che ${s.hostName} riporti tutti in sala`:""}`),L("resultRows").replaceChildren(...n.map(({entry:a,place:o})=>{const l=document.createElement("tr");a===e&&(l.className="me");for(const c of[`${o}ª`,s&&a===e?`${a.name} (tu)`:a.name,a.finished?Cs(a.time):"in regata",a.penalty?`+${a.penalty} s`:"–"]){const h=document.createElement("td");h.textContent=c,l.append(h)}return l}))}#f(t){requestAnimationFrame(i=>this.#f(i));const{pacer:e}=this.stage,n=e.due(t,this.fps());n&&this.step(Math.min(n,.1),t,n)}fps(){if(document.hidden)return 0;const t=matchMedia("(pointer: coarse)").matches,{lobby:e}=this;return this.state==="pause"?2:this.state==="menu"?e.active||e.opening?10:t?15:30:L("results").open||L("paused").open?15:this.settings.fps}step(t,e=performance.now(),n=t){const{world:i,stage:s}=this,a=this.active,o=a||this.state==="menu";if(a){const u=L("results").open?0:this.controls.readHelm();i.helm=u,this.controls.update(t);const f=this.goal();this.warp>2&&f&&i.race.clock>=0&&Xe(i.player.x,i.player.z,f.x,f.z)<160&&(this.warp=1,this.say("Boa vicina: tempo reale",!1,2));const{race:p}=i;if(this.warp>1&&!p.free&&p.clock<0&&p.clock>-63&&(this.warp=1,this.say("Un minuto al via: tempo reale",!1,3)),this.online?this.session.step():i.advance(t,this.warp),this.evolve&&i.time>this.evolveAt){this.evolveAt=i.time+60;const v=this.evolve(i.time),{sea:g}=i;i.setConditions(v,Math.hypot(v.hs-g.hs,v.swell.hs-(g.swell?.hs??0))>.25)}this.#p()}else this.state==="menu"&&(i.advance(t),s.rig.yaw+=t*1.6);o&&this.#c();const l=a||this.state==="pause"?this.goal():null;s.fps=this.settings.fps,s.watching=a&&!L("results").open&&!L("paused").open&&e-this.launched>4e3,s.render(t,l,o,n);const c=j((i.player.mainSheet-i.player.idealMain-6)/18,0,1);if(this.sound.update(i.player,{active:a,luffing:c}),!a||(this.hud.marker(s,l,i),this.hud.names(s,i),this.plotter.track(i.player,i.time),e-this.tickUi<90))return;this.tickUi=e,this.hud.instruments(i.player),this.hud.race(i,l),this.hud.advise(xw(i),e),this.hud.gust(i.nextGust()),this.controls.refresh(),this.chart.open?(this.chart.refresh(),this.chart.plot.draw(i,l)):document.body.dataset.hud!=="clean"&&e-(this.tickMap??0)>240&&(this.tickMap=e,this.plotter.draw(i,l));const h=!i.race.free&&i.race.clock<0&&i.race.clock>-30;this.hud.presence(this.settings.hud,this.controls.auto,this.controls.busy||this.chart.open||h,e),It(L("warp"),`×${this.warp}`),L("results").open&&this.#h()}#p(){const{race:t}=this.world;if(t.free||t.clock>=0)return;const e=Math.ceil(-t.clock);e!==this.beeped&&(e===30||e===20||e<=10)&&this.sound.beep(e<=5?990:740),this.beeped=e}}const Jw=new Zw;Jw.boot();
