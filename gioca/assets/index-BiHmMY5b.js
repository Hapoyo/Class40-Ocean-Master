(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const oe=.514444,Gd=1852,Y=(r,t,e)=>Math.max(t,Math.min(e,r)),Pe=(r,t,e)=>r+(t-r)*e,qt=r=>r*Math.PI/180,Fn=r=>r*180/Math.PI,$t=r=>(r%360+360)%360,Ht=(r,t)=>{const e=$t(r-t);return e>180?e-360:e},qi=(r,t,e)=>{const n=Y((e-r)/(t-r),0,1);return n*n*(3-2*n)},Za=(r,t,e)=>Math.abs(t-r)<=e?t:r+Math.sign(t-r)*e;function pn(r,t){if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++){const[n,i]=r[e];if(t<=n){const[s,a]=r[e-1];return Pe(a,i,(t-s)/(n-s))}}return r[r.length-1][1]}const Wn=(r,t,e,n)=>$t(Fn(Math.atan2(e-r,t-n))),en=(r,t,e,n)=>Math.hypot(e-r,n-t),Ot=r=>[Math.sin(qt(r)),-Math.cos(qt(r))];function Ci(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Ts=r=>{const t=r<0?"-":"",e=Math.floor(Math.abs(r)),n=Math.floor(e/3600),i=String(Math.floor(e%3600/60)).padStart(2,"0"),s=String(e%60).padStart(2,"0");return n?`${t}${n}:${i}:${s}`:`${t}${i}:${s}`},Es=r=>String(Math.round($t(r))%360).padStart(3,"0");function Ja(r,t){const e=r.length;if(t<=r[0][0])return r[0][1];if(t>=r[e-1][0])return r[e-1][1];let n=0;for(;t>r[n+1][0];)n++;const i=u=>(r[u+1][1]-r[u][1])/(r[u+1][0]-r[u][0]),s=u=>{if(u===0)return i(0);if(u===e-1)return i(e-2);const c=i(u-1),d=i(u);return c*d<=0?0:2*c*d/(c+d)},a=r[n+1][0]-r[n][0],o=(t-r[n][0])/a,l=o*o,h=l*o;return(2*h-3*l+1)*r[n][1]+(h-2*l+o)*a*s(n)+(3*l-2*h)*r[n+1][1]+(h-l)*a*s(n+1)}class Wd{constructor({orc:t,extra:e=[],noGo:n=27}){this.orc=t,this.noGo=n,this.cache=new Map,this.columns=[{tws:0,row:new Float32Array(181)},...this.#t(t,e)]}#t(t,e){const n=Object.keys(t.speed).map(Number),{noGo:i}=this,s=new Map(t.tws.map((a,o)=>[a,{up:t.beatAngle[o],beat:t.beatVmg[o],run:t.runVmg[o],down:t.gybeAngle[o],speed:n.map(l=>t.speed[l][o])}]));for(const a of e){const o=s.get(a.from);s.set(a.tws,{up:a.up,down:a.down,beat:o.beat*a.beat,run:o.run*a.run,speed:o.speed.map((l,h)=>l*a.speed[h])})}return[...s].sort((a,o)=>a[0]-o[0]).map(([a,o])=>{const l=o.beat/Math.cos(qt(o.up)),h=o.run/-Math.cos(qt(o.down)),u=[[i,l*.42],[o.up-5,l*.855],[o.up,l],...n.map((c,d)=>[c,o.speed[d]])];return o.down<149&&u.splice(u.findIndex(c=>c[0]>o.down),0,[o.down,h]),u.push([165,o.run*.985],[180,o.run*.9]),{tws:a,row:Float32Array.from({length:181},(c,d)=>d<i?0:Ja(u,d))}})}speed(t,e){const n=Math.min(180,Math.abs(e)),{columns:i}=this;if(n<this.noGo)return 0;const s=Y(t,0,45);let a=1;for(;a<i.length-1&&i[a].tws<s;)a++;const o=i[a-1],l=i[a],h=(s-o.tws)/(l.tws-o.tws),u=Math.min(179,Math.floor(n)),c=n-u;return Pe(Pe(o.row[u],o.row[u+1],c),Pe(l.row[u],l.row[u+1],c),h)}targets(t){const e=Math.round(Y(t,1,45)*2)/2;let n=this.cache.get(e);if(!n){n={up:{twa:45,vmg:0,speed:0},down:{twa:150,vmg:0,speed:0}};for(let i=this.noGo;i<=180;i+=.5){const s=this.speed(e,i),a=s*Math.cos(qt(i));a>n.up.vmg&&(n.up={twa:i,vmg:a,speed:s}),-a>n.down.vmg&&(n.down={twa:i,vmg:-a,speed:s})}this.cache.set(e,n)}return n}}const Ul=1025,Qa=9.81,Wp=[[0,0],[.15,3e-4],[.2,9e-4],[.3,.0052],[.35,.0102],[.4,.0195],[.45,.0315],[.5,.0405],[.6,.0495],[.8,.0585],[1,.067],[1.3,.083],[1.7,.11]],zl=1.72;class Xd{constructor(t){Object.assign(this,t),this.mass=t.displacement+t.people,this.areaScale=t.waterplane/t.stations.reduce((e,[,n])=>e+2*n*zl,0),this.heaveMass=this.mass*2.1,this.pitchInertia=this.mass*(.25*t.length)**2*1.95,this.bowAt=t.stations.at(-1)[0]}righting(t){return Math.sign(t)*Ja(this.gz,Math.abs(t))}resistance(t,e=this.mass){const n=Math.max(0,t)*oe,{waterline:i}=this;if(n<.01)return 0;const s=Math.max(1e5,n*i*.9/119e-8),a=.075/(Math.log10(s)-2)**2;return .5*Ul*this.wetted*a*1.14*n*n+e*Qa*pn(Wp,n/Math.sqrt(Qa*i))}}class Xp{constructor(t,e=!0){this.hull=t,this.full=e,this.heave=0,this.heaveRate=0,this.pitch=0,this.pitchRate=0,this.along=0,this.across=0,this.twist=0,this.orbital=0,this.slam=0,this.sample={y:0,ux:0,uz:0}}step(t,e,n){const[i,s]=Ot(e.heading),a=-s,o=i,{hull:l}=this,{stations:h,areaScale:u,bowAt:c}=l,d=this.full?h:[h[0],h[3],h[6]],f=this.full?1:l.waterplane/(2*u*zl*d.reduce((b,[,T])=>b+T,0));let p=0,v=0,g=0,m=0,x=0,y=0,_=0,A=0;this.slam=0;for(const[b,T,M]of d){const S=T*zl*u*f,C=this.heave+this.pitch*b,I=this.heaveRate+this.pitchRate*b;for(const U of this.full?[1,-1]:[0]){const B=T*.6*U,z=n.heightAt(e.x+i*b+a*B,e.z+s*b+o*B),F=z-C,W=U?S:S*2,O=Y((F+M)/M,0,1);p+=Ul*Qa*W*Math.max(-M,F)-5200*W*I*O,v+=b*(Ul*Qa*W*Math.max(-M,F)-5200*W*I*O),g+=b*b,m+=b*z,x+=U*z/(2*T*.6),b>c*.59?y+=U*z/(2*T*.6):b<-c*.59&&(_+=U*z/(2*T*.6)),b>c-.1&&(A=F+M)}}const w=this.bowOut;this.bowOut=A<.02,w&&!this.bowOut&&(this.slam=Y((-(this.heaveRate+this.pitchRate*c)-.9)/2.2,0,1)),this.heaveRate=Y(this.heaveRate+p/l.heaveMass*t,-8,8),this.heave+=this.heaveRate*t,this.pitchRate=Y(this.pitchRate+v/l.pitchInertia*t,-1.6,1.6),this.pitch=Y(this.pitch+this.pitchRate*t,-.6,.6),this.along=Math.atan(m/g),this.across=this.full?Math.atan(x/d.length):0,this.twist=this.full?y/2-_/2:0,n.particle(e.x,e.z,this.sample),this.orbital=(this.sample.ux*i+this.sample.uz*s)/oe,this.orbitalSide=(this.sample.ux*a+this.sample.uz*o)/oe}}function Ac(r,t,e,n,i){const s=(a,o)=>430*a*a/(1+(1.56*o*o/75)**2);return Y(s(r,t)-s(e,n),-400,2600)*i}class qd{constructor({length:t,halfBeam:e,sheer:n,stations:i,push:s}){this.length=t,this.push=s,this.beam=e,this.edge=n,this.reach=t/2+.4,this.outline=[...[...i].reverse().map(a=>[this.halfBeam(a),a]),...i.map(a=>[-this.halfBeam(a),a])],this.widest=Math.max(...e.map(a=>a[1]))}halfBeam(t){return pn(this.beam,t)}sheer(t){return pn(this.edge,t)}place(t){const[e,n]=Ot(t.heading);return this.outline.map(([i,s])=>[t.x+e*s-n*i,t.z+n*s+e*i])}}function Rc(r,t){const e=r-t;return e>0?.03+.97*Math.exp(-((e/16)**2)):.3+.7*Math.exp(-((e/28)**2))}function Cc(r,t){const e=r-t;return e>0?.06+.94*Math.exp(-((e/15)**2)):1+.18*(1-Math.exp(-((e/20)**2)))}const qp=r=>pn([[0,0],[14,.6],[22,1],[50,1],[90,.72],[120,.4],[150,.18],[180,.06]],Math.abs(r)),$p=r=>Y(1-(r-16)/34,.56,1),jp=(r,t=30)=>(1-.32*qi(22,32,r)*qi(75,125,Math.abs(t)))*pn([[0,1],[12,1],[16,.95],[20,.85],[25,.72],[30,.6],[36,.47],[45,.33]],r),Gn=["trinchetta","solent","code0","gennaker"];class kn{static JIB=[[20,1],[60,1],[90,.85],[120,.55],[150,.3],[180,.2]];static ZERO=[[32,0],[42,.55],[52,.95],[65,1.05],[95,1],[120,.7],[150,.42],[180,.3]];static KITE=[[55,0],[68,.35],[80,.7],[95,.85],[120,.9],[150,.85],[180,.7]];constructor(t){Object.assign(this,t),this.reefs=t.main.length-1}ideal(t,e){const n=Math.abs(t),i=this.heads[e];return{main:Y(n-22,2,82),head:Y(n-i.ideal,i.min,i.max)}}#t(t,e){const n=this.heads[t];return n.area*pn(n.drive,Math.abs(e))}power({reef:t,headsail:e,mainSheet:n,headSheet:i,headAvailable:s=1,awa:a,tws:o}){const l=this.ideal(a,e),h=Rc(n,l.main),u=Rc(i,l.head),c=this.main[t]*h+this.#t(e,a)*u*s,d=this.main[0]+Math.max(this.#t("solent",a),this.#t("code0",a),this.#t("gennaker",a));return{factor:Y(c/(d*jp(o,a)),0,1),mainEff:h,headEff:u,ideal:l}}heeling({reef:t,headsail:e,mainSheet:n,headSheet:i,headAvailable:s=1,awa:a,aws:o}){const l=this.ideal(a,e),h=this.heads[e];return .5*1.225*(o*oe)**2*1.6*$p(o)*qp(a)*(this.main[t]*this.mainArm[t]*Cc(n,l.main)+h.area*h.arm*h.side*Cc(i,l.head)*s)}#e(t,e,n){const i=Math.abs(e),{kite:s,zero:a,heavyJib:o}=this,l=(c,d)=>n===c?d:0,h=pn(s.from,t)-l("gennaker",9);if(i>h&&t<s.max+l("gennaker",2.5))return"gennaker";const u=pn(a.from,t)-l("code0",6);return i>u&&i<150&&t<a.max+l("code0",2)?"code0":t>(i<118?o[0]:o[1])-l("trinchetta",2.5)?"trinchetta":"solent"}recommend(t,e,n=null){const i=Math.abs(e),{reefAt:s}=this,a=i<80?s.up:i<118?s.reach:s.run;let o=0;return a.forEach((l,h)=>{t>l+(n&&n.reef>h?-2.5:.5)&&(o=h+1)}),{reef:o,headsail:this.#e(t,e,n?.headsail),ballast:i<125&&t>8.5?Math.sign(e)||1:0}}}function $d(r,t){const{sails:e}=r.spec,n=e.ideal(r.awaSteady,r.headsail),i=Y((Math.abs(r.heelSteady)-e.ease)*1.5,0,22),s=Y(n.main+i,0,85);r.mainSheet=Za(r.mainSheet,s,(s>r.mainSheet?30:14)*t),r.headSheet=Za(r.headSheet,n.head,14*t)}class jd{constructor(){this.hold=0,this.wish=null,this.since=0,this.settle=0,this.side=0}update(t,e,n,i,{allowFlying:s=!0,ballast:a=null}={}){this.hold-=t,this.settle-=t;const{sails:o}=e.spec,{heads:l}=o,h=o.recommend(n,i,{reef:e.reefTarget,headsail:e.headsailTarget});l[h.headsail].flying&&(!s||e.lost[h.headsail])&&(h.headsail="solent"),e.setBallast(a??h.ballast);const u=Math.sign(e.twa)||1,c=Math.abs(e.twa);(c>162||c>90&&u!==this.side)&&(this.settle=5),this.side=u,h.headsail!==this.wish?(this.wish=h.headsail,this.since=0):this.since+=t;const d=e.headsailTarget,f=l[d].flying,p=l[h.headsail].flying;if(h.headsail!==d){const v=f&&!p&&(!s||n>o.kite.max+2.5||Math.abs(i)<62),g=d==="gennaker"||f&&!p?this.since>3:p&&!f?this.since>2&&this.hold<14:this.since>4&&this.hold<=0;(v||g&&this.settle<=0)&&(e.setHeadsail(h.headsail),this.hold=22)}h.reef!==e.reefTarget&&this.settle<=0&&(this.hold<=0||h.reef>e.reefTarget&&this.hold<16)&&(e.setReef(h.reef),this.hold=Math.max(this.hold,22))}}const $i={id:"class40",name:"Class40",note:"12,19 m, due persone, zavorra d’acqua, due timoni",length:12.19,crew:2,polar:new Wd({noGo:27,orc:{tws:[6,8,10,12,14,16,20],beatAngle:[44.2,41.1,40.6,38.8,37.8,37.5,39.3],beatVmg:[4.09,4.98,5.56,5.98,6.19,6.32,6.54],runVmg:[4.12,5.26,6.36,7.23,8.04,8.99,11.18],gybeAngle:[143,145.1,145.6,149.6,147.6,146.5,138.9],speed:{52:[6.33,7.51,8.13,8.61,9.02,9.31,9.71],60:[6.76,7.91,8.51,9.06,9.54,9.86,10.36],75:[7.14,8.24,9.16,9.78,10.3,10.72,11.49],90:[7.12,8.25,9.29,10.32,11,11.61,12.63],110:[6.7,8.03,9.11,10.35,11.45,12.34,14.22],120:[6.38,7.87,9,10.22,11.25,12.46,14.81],135:[5.64,7.27,8.39,9.48,10.75,12.07,14.99],150:[4.75,6.07,7.34,8.35,9.28,10.38,12.91]}},extra:[{tws:4,from:6,beat:.719,speed:[.737,.75,.763,.754,.735,.718,.685,.695],run:.695,up:46,down:143},{tws:24,from:20,beat:.997,speed:[.999,1.005,1.026,1.047,1.092,1.097,1.162,1.301],run:1.3,up:39.5,down:145},{tws:30,from:24,beat:.95,speed:[.97,.98,1,1.03,1.06,1.08,1.08,1.06],run:1.05,up:41,down:147},{tws:36,from:30,beat:.88,speed:[.91,.94,.97,1,1.02,1.03,1.04,1.03],run:1.03,up:44,down:149},{tws:45,from:36,beat:.72,speed:[.78,.82,.88,.92,.94,.95,.96,.96],run:.96,up:48,down:150}]}),hull:new Xd({displacement:4636,people:170,wetted:35.3,waterline:11.469,length:12.19,rmOneDegree:372.2,gz:[[0,0],[5,.385],[10,.72],[15,1],[20,1.22],[25,1.38],[30,1.48],[37,1.54],[45,1.49],[60,1.22],[75,.85],[90,.5],[121.8,0],[180,-.7]],stations:[[-5.2,1.75,.1],[-3.5,1.95,.24],[-1.7,2,.35],[0,1.95,.39],[1.7,1.75,.36],[3.5,1.3,.22],[5.1,.6,.07]],waterplane:27,rollInertia:4e4,rollDamping:26e3}),contour:new qd({length:12.19,push:5200,halfBeam:[[-6.095,2.06],[-4.6,2.17],[-2.5,2.23],[-.5,2.235],[1.2,2.17],[2.6,2],[4.095,1.56],[5.1,1],[5.895,.222],[6.095,.05]],sheer:[[-6.095,1.06],[-3,1.12],[0,1.21],[3,1.33],[6.095,1.45]],stations:[-6.095,-4,-2,0,2,3.4,4.6,5.5,6.095]}),trimWeight:{kind:"acqua",max:750,arm:1.75,time:18,adds:!0},handling:{turn:1.45,turnMax:13,sailHeight:9,reefTime:9,headsailTime:8},sails:new kn({main:[63.1,52,40.5,28],mainArm:[8.7,7.6,6.5,5.3],cut:[0,.17,.34,.52],heads:{trinchetta:{name:"Trinchetta",short:"Trinc.",call:["La trinchetta","cazzata"],area:30,arm:6,min:7,max:80,side:1,ideal:17,burst:60,drive:kn.JIB},solent:{name:"Solent",short:"Solent",call:["Il solent","cazzato"],area:50.4,arm:7.6,min:7,max:80,side:1,ideal:17,burst:46,drive:kn.JIB},code0:{name:"Code 0",short:"Code 0",call:["Il code 0","cazzato"],area:79.9,arm:8.4,min:10,max:82,side:.95,ideal:24,burst:26,flying:!0,drive:kn.ZERO},gennaker:{name:"Gennaker",short:"Genn.",call:["Il gennaker","cazzato"],area:194.7,arm:9,min:12,max:85,side:.6,ideal:42,burst:28,flying:!0,drive:kn.KITE}},reefAt:{up:[17,22,30],reach:[20.5,25.5,33],run:[29,36,42]},kite:{from:[[5,88],[10,98],[16,112],[22,122],[28,135]],max:27},zero:{from:[[4,48],[8,55],[12,66],[18,82],[22,96]],max:21},heavyJib:[28,38],ease:23.5})},Fl={id:"tp52",name:"TP52",note:"15,85 m, dodici persone, peso in falchetta, un timone",length:15.85,crew:12,polar:new Wd({noGo:25,orc:{tws:[6,8,10,12,14,16,20],beatAngle:[44.2,41.8,39.6,38.1,36.9,36.3,36.1],beatVmg:[5,6.1,6.62,6.9,7.13,7.3,7.42],runVmg:[5.02,6.53,7.68,8.58,9.71,11.07,14.03],gybeAngle:[140.6,141.2,147.4,146.9,143.5,143.3,145.3],speed:{52:[7.76,9.08,9.54,9.86,10.12,10.51,10.9],60:[8.33,9.44,10.01,10.44,10.76,11.14,11.69],75:[8.74,9.8,10.79,11.39,11.83,12.17,13.2],90:[8.7,9.75,10.99,12.09,12.82,13.41,14.16],110:[8.06,9.56,10.48,11.24,12.64,14.18,16.2],120:[7.81,9.43,10.75,11.65,12.51,13.36,16.08],135:[6.98,8.9,10.06,11.5,13.09,14.31,16.38],150:[5.8,7.54,8.86,9.9,11.21,12.78,16.2]}},extra:[{tws:4,from:6,beat:.7,speed:[.73,.74,.75,.74,.72,.71,.69,.69],run:.69,up:46,down:140},{tws:24,from:20,beat:.995,speed:[1,1.01,1.03,1.05,1.08,1.1,1.13,1.18],run:1.18,up:37,down:147},{tws:30,from:24,beat:.95,speed:[.97,.98,1,1.02,1.04,1.06,1.07,1.06],run:1.05,up:39.5,down:148},{tws:36,from:30,beat:.87,speed:[.9,.93,.96,.98,1,1.01,1.02,1.02],run:1.02,up:43,down:149},{tws:45,from:36,beat:.7,speed:[.76,.8,.86,.9,.92,.93,.94,.94],run:.94,up:47,down:150}]}),hull:new Xd({displacement:7200,people:1050,wetted:40.4,waterline:15.536,length:15.85,rmOneDegree:730,gz:[[0,0],[5,.44],[10,.85],[15,1.2],[20,1.49],[25,1.72],[30,1.9],[40,2.12],[50,2.17],[60,2.08],[75,1.75],[90,1.32],[135,0],[180,-.9]],stations:[[-7.1,1.35,.07],[-4.8,1.68,.26],[-2.4,1.78,.42],[0,1.74,.5],[2.4,1.5,.45],[4.8,1.02,.26],[6.8,.42,.12]],waterplane:35,rollInertia:92e3,rollDamping:58e3}),contour:new qd({length:15.85,push:9e3,halfBeam:[[-7.925,1.74],[-6,1.98],[-3.5,2.165],[-1.2,2.208],[1,2.12],[3,1.85],[5,1.32],[6.5,.75],[7.5,.26],[7.925,.04]],sheer:[[-7.925,1.14],[-3,1.17],[1.5,1.27],[5,1.38],[7.925,1.46]],stations:[-7.925,-5,-2.5,0,2.4,4.4,6,7.2,7.925]}),trimWeight:{kind:"equipaggio",max:900,arm:2,time:3.5,adds:!1},handling:{turn:1.3,turnMax:12,sailHeight:11.5,reefTime:9,headsailTime:6,leeway:1.45},sails:new kn({main:[98,82,67],mainArm:[10.9,9.6,8.4],cut:[0,.15,.3],heads:{trinchetta:{name:"Fiocco J4",short:"J4",call:["Il J4","cazzato"],area:41,arm:7.4,min:6,max:80,side:1,ideal:16,burst:62,drive:kn.JIB},solent:{name:"Fiocco J1",short:"J1",call:["Il J1","cazzato"],area:66,arm:8.9,min:6,max:80,side:1,ideal:16,burst:48,drive:kn.JIB},code0:{name:"Code 0",short:"Code 0",call:["Il code 0","cazzato"],area:118,arm:9.8,min:10,max:82,side:.95,ideal:24,burst:28,flying:!0,drive:kn.ZERO},gennaker:{name:"Gennaker",short:"Genn.",call:["Il gennaker","cazzato"],area:270,arm:10.4,min:12,max:85,side:.6,ideal:42,burst:32,flying:!0,drive:kn.KITE}},reefAt:{up:[18.5,26],reach:[26,32],run:[33,40]},kite:{from:[[5,82],[10,92],[16,102],[22,108],[30,126]],max:30},zero:{from:[[4,50],[8,56],[12,66],[18,80],[22,92]],max:20},heavyJib:[21,34],ease:22})},Hn={class40:$i,tp52:Fl},Ur=r=>Object.hasOwn(Hn,r)?r:"class40";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gh="180",Yp=0,Pc=1,Kp=2,Yd=1,Kd=2,ri=3,Xn=0,Xe=1,Be=2,hi=0,As=1,to=2,Lc=3,Dc=4,Zd=5,wi=100,Zp=101,Jp=102,Qp=103,tm=104,em=200,Ol=201,nm=202,im=203,kl=204,Bl=205,sm=206,rm=207,am=208,om=209,lm=210,hm=211,cm=212,um=213,dm=214,Hl=0,Vl=1,Gl=2,Fs=3,Wl=4,Xl=5,ql=6,$l=7,Jd=0,fm=1,pm=2,Ai=0,Qd=1,tf=2,ef=3,Wh=4,nf=5,sf=6,rf=7,Ic="attached",mm="detached",af=300,Os=301,ks=302,jl=303,Yl=304,po=306,di=1e3,Ti=1001,eo=1002,nn=1003,of=1004,xr=1005,Le=1006,Ga=1007,Mn=1008,Dn=1009,lf=1010,hf=1011,zr=1012,Xh=1013,ji=1014,Cn=1015,on=1016,qh=1017,$h=1018,Fr=1020,cf=35902,uf=35899,df=1021,ff=1022,Je=1023,Or=1026,kr=1027,jh=1028,Yh=1029,pf=1030,Kh=1031,Zh=1033,Wa=33776,Xa=33777,qa=33778,$a=33779,Kl=35840,Zl=35841,Jl=35842,Ql=35843,th=36196,eh=37492,nh=37496,ih=37808,sh=37809,rh=37810,ah=37811,oh=37812,lh=37813,hh=37814,ch=37815,uh=37816,dh=37817,fh=37818,ph=37819,mh=37820,gh=37821,vh=36492,xh=36494,_h=36495,yh=36283,Mh=36284,wh=36285,Sh=36286,Br=2300,Hr=2301,Eo=2302,Nc=2400,Uc=2401,zc=2402,gm=2500,vm=0,mf=1,bh=2,xm=3200,_m=3201,gf=0,ym=1,Si="",Ae="srgb",sn="srgb-linear",no="linear",fe="srgb",ts=7680,Fc=519,Mm=512,wm=513,Sm=514,vf=515,bm=516,Tm=517,Em=518,Am=519,Th=35044,qn=35048,Oc="300 es",Vn=2e3,io=2001;class js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kc=1234567;const Er=Math.PI/180,Bs=180/Math.PI;function wn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[r&255]+He[r>>8&255]+He[r>>16&255]+He[r>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function te(r,t,e){return Math.max(t,Math.min(e,r))}function Jh(r,t){return(r%t+t)%t}function Rm(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Cm(r,t,e){return r!==t?(e-r)/(t-r):0}function Ar(r,t,e){return(1-e)*r+e*t}function Pm(r,t,e,n){return Ar(r,t,1-Math.exp(-e*n))}function Lm(r,t=1){return t-Math.abs(Jh(r,t*2)-t)}function Dm(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Im(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Nm(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Um(r,t){return r+Math.random()*(t-r)}function zm(r){return r*(.5-Math.random())}function Fm(r){r!==void 0&&(kc=r);let t=kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Om(r){return r*Er}function km(r){return r*Bs}function Bm(r){return(r&r-1)===0&&r!==0}function Hm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Vm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Gm(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),h=s((t+n)/2),u=a((t+n)/2),c=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":r.set(o*u,l*c,l*d,o*h);break;case"YZY":r.set(l*d,o*u,l*c,o*h);break;case"ZXZ":r.set(l*c,l*d,o*u,o*h);break;case"XZX":r.set(o*u,l*p,l*f,o*h);break;case"YXY":r.set(l*f,o*u,l*p,o*h);break;case"ZYZ":r.set(l*p,l*f,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function pe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Wm={DEG2RAD:Er,RAD2DEG:Bs,generateUUID:wn,clamp:te,euclideanModulo:Jh,mapLinear:Rm,inverseLerp:Cm,lerp:Ar,damp:Pm,pingpong:Lm,smoothstep:Dm,smootherstep:Im,randInt:Nm,randFloat:Um,randFloatSpread:zm,seededRandom:Fm,degToRad:Om,radToDeg:km,isPowerOfTwo:Bm,ceilPowerOfTwo:Hm,floorPowerOfTwo:Vm,setQuaternionFromProperEuler:Gm,normalize:pe,denormalize:Rn};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],h=n[i+1],u=n[i+2],c=n[i+3];const d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(c!==v||l!==d||h!==f||u!==p){let g=1-o;const m=l*d+h*f+u*p+c*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),w=Math.atan2(A,m*x);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A}const _=o*x;if(l=l*g+d*_,h=h*g+f*_,u=u*g+p*_,c=c*g+v*_,g===1-o){const A=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=A,h*=A,u*=A,c*=A}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],h=n[i+2],u=n[i+3],c=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+u*c+l*f-h*d,t[e+1]=l*p+u*d+h*c-o*f,t[e+2]=h*p+u*f+o*d-l*c,t[e+3]=u*p-o*c-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(i/2),c=o(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=d*u*c+h*f*p,this._y=h*f*c-d*u*p,this._z=h*u*p+d*f*c,this._w=h*u*c-d*f*p;break;case"YXZ":this._x=d*u*c+h*f*p,this._y=h*f*c-d*u*p,this._z=h*u*p-d*f*c,this._w=h*u*c+d*f*p;break;case"ZXY":this._x=d*u*c-h*f*p,this._y=h*f*c+d*u*p,this._z=h*u*p+d*f*c,this._w=h*u*c-d*f*p;break;case"ZYX":this._x=d*u*c-h*f*p,this._y=h*f*c+d*u*p,this._z=h*u*p-d*f*c,this._w=h*u*c+d*f*p;break;case"YZX":this._x=d*u*c+h*f*p,this._y=h*f*c+d*u*p,this._z=h*u*p-d*f*c,this._w=h*u*c-d*f*p;break;case"XZY":this._x=d*u*c-h*f*p,this._y=h*f*c-d*u*p,this._z=h*u*p+d*f*c,this._w=h*u*c+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],c=e[10],d=n+o+c;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-h)*f,this._z=(a-i)*f}else if(n>o&&n>c){const f=2*Math.sqrt(1+n-o-c);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+h)/f}else if(o>c){const f=2*Math.sqrt(1+o-n-c);this._w=(s-h)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+c-n-o);this._w=(a-i)/f,this._x=(s+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+i*h-s*l,this._y=i*u+a*l+s*o-n*h,this._z=s*u+a*h+n*l-i*o,this._w=a*u-n*o-i*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const h=Math.sqrt(l),u=Math.atan2(h,o),c=Math.sin((1-e)*u)/h,d=Math.sin(e*u)/h;return this._w=a*c+this._w*d,this._x=n*c+this._x*d,this._y=i*c+this._y*d,this._z=s*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),u=2*(o*e-s*i),c=2*(s*n-a*e);return this.x=e+l*h+a*c-o*u,this.y=n+l*u+o*h-s*c,this.z=i+l*c+s*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ao=new D,Bc=new jn;class Jt{constructor(t,e,n,i,s,a,o,l,h){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,h)}set(t,e,n,i,s,a,o,l,h){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],c=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],x=i[1],y=i[4],_=i[7],A=i[2],w=i[5],b=i[8];return s[0]=a*v+o*x+l*A,s[3]=a*g+o*y+l*w,s[6]=a*m+o*_+l*b,s[1]=h*v+u*x+c*A,s[4]=h*g+u*y+c*w,s[7]=h*m+u*_+c*b,s[2]=d*v+f*x+p*A,s[5]=d*g+f*y+p*w,s[8]=d*m+f*_+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*s*u+n*o*l+i*s*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*a-o*h,d=o*l-u*s,f=h*s-a*l,p=e*c+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=c*v,t[1]=(i*h-u*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(u*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ro.makeScale(t,e)),this}rotate(t){return this.premultiply(Ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ro=new Jt;function xf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xm(){const r=Vr("canvas");return r.style.display="block",r}const Hc={};function Gr(r){r in Hc||(Hc[r]=!0,console.warn(r))}function qm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Vc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){const r={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===fe&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?no:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[sn]:{primaries:t,whitePoint:n,transfer:no,toXYZ:Vc,fromXYZ:Gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Vc,fromXYZ:Gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),r}const le=$m();function ci(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Rs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let es;class jm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=Vr("canvas")),es.width=t.width,es.height=t.height;const i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ci(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ym=0;class Qh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Co(i[a].image)):s.push(Co(i[a]))}else s=Co(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Co(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?jm.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Km=0;const Po=new D;class Ue extends js{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Ti,i=Ti,s=Le,a=Mn,o=Je,l=Dn,h=Ue.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=wn(),this.name="",this.source=new Qh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=af;Ue.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,h=l[0],u=l[4],c=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(c-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(c+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,_=(f+1)/2,A=(m+1)/2,w=(u+d)/4,b=(c+v)/4,T=(p+g)/4;return y>_&&y>A?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=b/n):_>A?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=T/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=b/s,i=T/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-p)*(g-p)+(c-v)*(c-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(c-v)/x,this.z=(d-u)/x,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zm extends js{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Ue(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Qh(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qe extends Zm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _f extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yf extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),sa.subVectors(this.max,er),ns.subVectors(t.a,er),is.subVectors(t.b,er),ss.subVectors(t.c,er),fi.subVectors(is,ns),pi.subVectors(ss,is),Ii.subVectors(ns,ss);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return!Lo(e,ns,is,ss,sa)||(e=[1,0,0,0,1,0,0,0,1],!Lo(e,ns,is,ss,sa))?!1:(ra.crossVectors(fi,pi),e=[ra.x,ra.y,ra.z],Lo(e,ns,is,ss,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qn=[new D,new D,new D,new D,new D,new D,new D,new D],Sn=new D,ia=new Yn,ns=new D,is=new D,ss=new D,fi=new D,pi=new D,Ii=new D,er=new D,sa=new D,ra=new D,Ni=new D;function Lo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ni.fromArray(r,s);const o=i.x*Math.abs(Ni.x)+i.y*Math.abs(Ni.y)+i.z*Math.abs(Ni.z),l=t.dot(Ni),h=e.dot(Ni),u=n.dot(Ni);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const Jm=new Yn,nr=new D,Do=new D;class In{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Jm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(nr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Do)),this.expandByPoint(nr.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ti=new D,Io=new D,aa=new D,mi=new D,No=new D,oa=new D,Uo=new D;class mo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Io.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Io);const s=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=mi.dot(this.direction),l=-mi.dot(aa),h=mi.lengthSq(),u=Math.abs(1-a*a);let c,d,f,p;if(u>0)if(c=a*l-o,d=a*o-l,p=s*u,c>=0)if(d>=-p)if(d<=p){const v=1/u;c*=v,d*=v,f=c*(c+a*d+2*o)+d*(a*c+d+2*l)+h}else d=s,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;else d=-s,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;else d<=-p?(c=Math.max(0,-(-a*s+o)),d=c>0?-s:Math.min(Math.max(-s,-l),s),f=-c*c+d*(d+2*l)+h):d<=p?(c=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+h):(c=Math.max(0,-(a*s+o)),d=c>0?s:Math.min(Math.max(-s,-l),s),f=-c*c+d*(d+2*l)+h);else d=a>0?-s:s,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(Io).addScaledVector(aa,d),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const n=ti.dot(this.direction),i=ti.dot(ti)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),u>=0?(s=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),c>=0?(o=(t.min.z-d.z)*c,l=(t.max.z-d.z)*c):(o=(t.max.z-d.z)*c,l=(t.min.z-d.z)*c),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,s){No.subVectors(e,t),oa.subVectors(n,t),Uo.crossVectors(No,oa);let a=this.direction.dot(Uo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,t);const l=o*this.direction.dot(oa.crossVectors(mi,oa));if(l<0)return null;const h=o*this.direction.dot(No.cross(mi));if(h<0||l+h>a)return null;const u=-o*mi.dot(Uo);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(t,e,n,i,s,a,o,l,h,u,c,d,f,p,v,g){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,h,u,c,d,f,p,v,g)}set(t,e,n,i,s,a,o,l,h,u,c,d,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),s=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),u=Math.cos(s),c=Math.sin(s);if(t.order==="XYZ"){const d=a*u,f=a*c,p=o*u,v=o*c;e[0]=l*u,e[4]=-l*c,e[8]=h,e[1]=f+p*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,f=l*c,p=h*u,v=h*c;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*c,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,f=l*c,p=h*u,v=h*c;e[0]=d-v*o,e[4]=-a*c,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,f=a*c,p=o*u,v=o*c;e[0]=l*u,e[4]=p*h-f,e[8]=d*h+v,e[1]=l*c,e[5]=v*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*u,e[4]=v-d*c,e[8]=p*c+f,e[1]=c,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=f*c+p,e[10]=d-v*c}else if(t.order==="XZY"){const d=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*u,e[4]=-c,e[8]=h*u,e[1]=d*c+v,e[5]=a*u,e[9]=f*c-p,e[2]=p*c-f,e[6]=o*u,e[10]=v*c+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qm,t,t0)}lookAt(t,e,n){const i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(n,cn),gi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(n,cn)),gi.normalize(),la.crossVectors(cn,gi),i[0]=gi.x,i[4]=la.x,i[8]=cn.x,i[1]=gi.y,i[5]=la.y,i[9]=cn.y,i[2]=gi.z,i[6]=la.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],c=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],y=n[7],_=n[11],A=n[15],w=i[0],b=i[4],T=i[8],M=i[12],S=i[1],C=i[5],I=i[9],U=i[13],B=i[2],z=i[6],F=i[10],W=i[14],O=i[3],K=i[7],rt=i[11],ut=i[15];return s[0]=a*w+o*S+l*B+h*O,s[4]=a*b+o*C+l*z+h*K,s[8]=a*T+o*I+l*F+h*rt,s[12]=a*M+o*U+l*W+h*ut,s[1]=u*w+c*S+d*B+f*O,s[5]=u*b+c*C+d*z+f*K,s[9]=u*T+c*I+d*F+f*rt,s[13]=u*M+c*U+d*W+f*ut,s[2]=p*w+v*S+g*B+m*O,s[6]=p*b+v*C+g*z+m*K,s[10]=p*T+v*I+g*F+m*rt,s[14]=p*M+v*U+g*W+m*ut,s[3]=x*w+y*S+_*B+A*O,s[7]=x*b+y*C+_*z+A*K,s[11]=x*T+y*I+_*F+A*rt,s[15]=x*M+y*U+_*W+A*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*l*c-i*h*c-s*o*d+n*h*d+i*o*f-n*l*f)+v*(+e*l*f-e*h*d+s*a*d-i*a*f+i*h*u-s*l*u)+g*(+e*h*c-e*o*f-s*a*c+n*a*f+s*o*u-n*h*u)+m*(-i*o*u-e*l*c+e*o*d+i*a*c-n*a*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=c*g*h-v*d*h+v*l*f-o*g*f-c*l*m+o*d*m,y=p*d*h-u*g*h-p*l*f+a*g*f+u*l*m-a*d*m,_=u*v*h-p*c*h+p*o*f-a*v*f-u*o*m+a*c*m,A=p*c*l-u*v*l-p*o*d+a*v*d+u*o*g-a*c*g,w=e*x+n*y+i*_+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=x*b,t[1]=(v*d*s-c*g*s-v*i*f+n*g*f+c*i*m-n*d*m)*b,t[2]=(o*g*s-v*l*s+v*i*h-n*g*h-o*i*m+n*l*m)*b,t[3]=(c*l*s-o*d*s-c*i*h+n*d*h+o*i*f-n*l*f)*b,t[4]=y*b,t[5]=(u*g*s-p*d*s+p*i*f-e*g*f-u*i*m+e*d*m)*b,t[6]=(p*l*s-a*g*s-p*i*h+e*g*h+a*i*m-e*l*m)*b,t[7]=(a*d*s-u*l*s+u*i*h-e*d*h-a*i*f+e*l*f)*b,t[8]=_*b,t[9]=(p*c*s-u*v*s-p*n*f+e*v*f+u*n*m-e*c*m)*b,t[10]=(a*v*s-p*o*s+p*n*h-e*v*h-a*n*m+e*o*m)*b,t[11]=(u*o*s-a*c*s-u*n*h+e*c*h+a*n*f-e*o*f)*b,t[12]=A*b,t[13]=(u*v*i-p*c*i+p*n*d-e*v*d-u*n*g+e*c*g)*b,t[14]=(p*o*i-a*v*i-p*n*l+e*v*l+a*n*g-e*o*g)*b,t[15]=(a*c*i-u*o*i+u*n*l-e*c*l-a*n*d+e*o*d)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,h=s*a,u=s*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,u*o+n,u*l-i*a,0,h*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,u=a+a,c=o+o,d=s*h,f=s*u,p=s*c,v=a*u,g=a*c,m=o*c,x=l*h,y=l*u,_=l*c,A=n.x,w=n.y,b=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+_)*A,i[2]=(p-y)*A,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+m))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(p+y)*b,i[9]=(g-x)*b,i[10]=(1-(d+v))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=rs.set(i[0],i[1],i[2]).length();const a=rs.set(i[4],i[5],i[6]).length(),o=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const h=1/s,u=1/a,c=1/o;return bn.elements[0]*=h,bn.elements[1]*=h,bn.elements[2]*=h,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=c,bn.elements[9]*=c,bn.elements[10]*=c,e.setFromRotationMatrix(bn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Vn,l=!1){const h=this.elements,u=2*s/(e-t),c=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===Vn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===io)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Vn,l=!1){const h=this.elements,u=2/(e-t),c=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===Vn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===io)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rs=new D,bn=new Vt,Qm=new D(0,0,0),t0=new D(1,1,1),gi=new D,la=new D,cn=new D,Wc=new Vt,Xc=new jn;class $n{constructor(t=0,e=0,n=0,i=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],h=i[5],u=i[9],c=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Mf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let e0=0;const qc=new D,as=new jn,ei=new Vt,ha=new D,ir=new D,n0=new D,i0=new jn,$c=new D(1,0,0),jc=new D(0,1,0),Yc=new D(0,0,1),Kc={type:"added"},s0={type:"removed"},os={type:"childadded",child:null},zo={type:"childremoved",child:null};class Se extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new D,e=new $n,n=new jn,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Jt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ir,ha,this.up):ei.lookAt(ha,ir,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),as.setFromRotationMatrix(ei),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s0),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,n0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];s(t.shapes,c)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),c=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new D(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new D,ni=new D,Fo=new D,ii=new D,ls=new D,hs=new D,Zc=new D,Oo=new D,ko=new D,Bo=new D,Ho=new ie,Vo=new ie,Go=new ie;class yn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Tn.subVectors(t,e),i.cross(Tn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Tn.subVectors(i,e),ni.subVectors(n,e),Fo.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot(ni),l=Tn.dot(Fo),h=ni.dot(ni),u=ni.dot(Fo),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;const d=1/c,f=(h*l-o*u)*d,p=(a*u-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Go.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ho,s.x),a.addScaledVector(Vo,s.y),a.addScaledVector(Go,s.z),a}static isFrontFacing(t,e,n,i){return Tn.subVectors(n,e),ni.subVectors(t,e),Tn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Tn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;ls.subVectors(i,n),hs.subVectors(s,n),Oo.subVectors(t,n);const l=ls.dot(Oo),h=hs.dot(Oo);if(l<=0&&h<=0)return e.copy(n);ko.subVectors(t,i);const u=ls.dot(ko),c=hs.dot(ko);if(u>=0&&c<=u)return e.copy(i);const d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ls,a);Bo.subVectors(t,s);const f=ls.dot(Bo),p=hs.dot(Bo);if(p>=0&&f<=p)return e.copy(s);const v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(hs,o);const g=u*p-f*c;if(g<=0&&c-u>=0&&f-p>=0)return Zc.subVectors(s,i),o=(c-u)/(c-u+(f-p)),e.copy(i).addScaledVector(Zc,o);const m=1/(g+v+d);return a=v*m,o=d*m,e.copy(n).addScaledVector(ls,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Wo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Jh(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Wo(a,s,t+1/3),this.g=Wo(a,s,t),this.b=Wo(a,s,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=Ae){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return le.workingToColorSpace(Ve.copy(this),t),Math.round(te(Ve.r*255,0,255))*65536+Math.round(te(Ve.g*255,0,255))*256+Math.round(te(Ve.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,s=Ve.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,h;const u=(o+a)/2;if(o===a)l=0,h=0;else{const c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case n:l=(i-s)/c+(i<s?6:0);break;case i:l=(s-n)/c+2;break;case s:l=(n-i)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ae){le.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(ca);const n=Ar(vi.h,ca.h,e),i=Ar(vi.s,ca.s,e),s=Ar(vi.l,ca.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Mt;Mt.NAMES=wf;let r0=0;class Ln extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=As,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Bl,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kl&&(n.blendSrc=this.blendSrc),this.blendDst!==Bl&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oi extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ai=a0();function a0(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;(h&8388608)===0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,s[l]=h|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function o0(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=te(r,-65504,65504),ai.floatView[0]=r;const t=ai.uint32View[0],e=t>>23&511;return ai.baseTable[e]+((t&8388607)>>ai.shiftTable[e])}function l0(r){const t=r>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[t]+(r&1023)]+ai.exponentTable[t],ai.floatView[0]}class h0{static toHalfFloat(t){return o0(t)}static fromHalfFloat(t){return l0(t)}}const De=new D,ua=new it;let c0=0;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Th&&(t.usage=this.usage),t}}class Sf extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bf extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let u0=0;const vn=new Vt,Xo=new Se,cs=new D,un=new Yn,sr=new Yn,Oe=new D;class _e extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xf(t)?bf:Sf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(un.min,sr.min),un.expandByPoint(Oe),Oe.addVectors(un.max,sr.max),un.expandByPoint(Oe)):(un.expandByPoint(sr.min),un.expandByPoint(sr.max))}un.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Oe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Oe.fromBufferAttribute(o,h),l&&(cs.fromBufferAttribute(t,h),Oe.add(cs)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new D,l[T]=new D;const h=new D,u=new D,c=new D,d=new it,f=new it,p=new it,v=new D,g=new D;function m(T,M,S){h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),c.fromBufferAttribute(n,S),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,M),p.fromBufferAttribute(s,S),u.sub(h),c.sub(h),f.sub(d),p.sub(d);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(c,-f.y).multiplyScalar(C),g.copy(c).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(C),o[T].add(v),o[M].add(v),o[S].add(v),l[T].add(g),l[M].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,M=x.length;T<M;++T){const S=x[T],C=S.start,I=S.count;for(let U=C,B=C+I;U<B;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new D,_=new D,A=new D,w=new D;function b(T){A.fromBufferAttribute(i,T),w.copy(A);const M=o[T];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),_.crossVectors(w,M);const C=_.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,M=x.length;T<M;++T){const S=x[T],C=S.start,I=S.count;for(let U=C,B=C+I;U<B;U+=3)b(t.getX(U+0)),b(t.getX(U+1)),b(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,s=new D,a=new D,o=new D,l=new D,h=new D,u=new D,c=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,s),c.subVectors(i,s),u.cross(c),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,s),c.subVectors(i,s),u.cross(c),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)d[p++]=h[f++]}return new ge(d,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let u=0,c=h.length;u<c;u++){const d=h[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){const f=h[c];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const h in i){const u=i[h];this.setAttribute(h,u.clone(e))}const s=t.morphAttributes;for(const h in s){const u=[],c=s[h];for(let d=0,f=c.length;d<f;d++)u.push(c[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,u=a.length;h<u;h++){const c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jc=new Vt,Ui=new mo,da=new In,Qc=new D,fa=new D,pa=new D,ma=new D,qo=new D,ga=new D,tu=new D,va=new D;class re extends Se{constructor(t=new _e,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){ga.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const u=o[l],c=s[l];u!==0&&(qo.fromBufferAttribute(c,t),a?ga.addScaledVector(qo,u):ga.addScaledVector(qo.sub(e),u))}e.add(ga)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),Ui.copy(t.ray).recast(t.near),!(da.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(da,Qc)===null||Ui.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(Jc.copy(s).invert(),Ui.copy(t.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,c=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,A=y;_<A;_+=3){const w=o.getX(_),b=o.getX(_+1),T=o.getX(_+2);i=xa(this,m,t,n,h,u,c,w,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);i=xa(this,a,t,n,h,u,c,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,A=y;_<A;_+=3){const w=_,b=_+1,T=_+2;i=xa(this,m,t,n,h,u,c,w,b,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=g,y=g+1,_=g+2;i=xa(this,a,t,n,h,u,c,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function d0(r,t,e,n,i,s,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Xn,o),l===null)return null;va.copy(o),va.applyMatrix4(r.matrixWorld);const h=e.ray.origin.distanceTo(va);return h<e.near||h>e.far?null:{distance:h,point:va.clone(),object:r}}function xa(r,t,e,n,i,s,a,o,l,h){r.getVertexPosition(o,fa),r.getVertexPosition(l,pa),r.getVertexPosition(h,ma);const u=d0(r,t,e,n,fa,pa,ma,tu);if(u){const c=new D;yn.getBarycoord(tu,fa,pa,ma,c),i&&(u.uv=yn.getInterpolatedAttribute(i,o,l,h,c,new it)),s&&(u.uv1=yn.getInterpolatedAttribute(s,o,l,h,c,new it)),a&&(u.normal=yn.getInterpolatedAttribute(a,o,l,h,c,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new D,materialIndex:0};yn.getNormal(fa,pa,ma,d.normal),u.face=d,u.barycoord=c}return u}class Yi extends _e{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],u=[],c=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(c,2));function p(v,g,m,x,y,_,A,w,b,T,M){const S=_/b,C=A/T,I=_/2,U=A/2,B=w/2,z=b+1,F=T+1;let W=0,O=0;const K=new D;for(let rt=0;rt<F;rt++){const ut=rt*C-U;for(let Nt=0;Nt<z;Nt++){const Wt=Nt*S-I;K[v]=Wt*x,K[g]=ut*y,K[m]=B,h.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[m]=w>0?1:-1,u.push(K.x,K.y,K.z),c.push(Nt/b),c.push(1-rt/T),W+=1}}for(let rt=0;rt<T;rt++)for(let ut=0;ut<b;ut++){const Nt=d+ut+z*rt,Wt=d+ut+z*(rt+1),ee=d+(ut+1)+z*(rt+1),Kt=d+(ut+1)+z*rt;l.push(Nt,Wt,Kt),l.push(Wt,ee,Kt),O+=6}o.addGroup(f,O,M),f+=O,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(r){const t={};for(let e=0;e<r.length;e++){const n=Hs(r[e]);for(const i in n)t[i]=n[i]}return t}function f0(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Tf(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Wr={clone:Hs,merge:Ye};var p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class go extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new D,eu=new it,nu=new it;class Ge extends go{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const us=-90,ds=1;class g0 extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(us,ds,t,e);i.layers=this.layers,this.add(i);const s=new Ge(us,ds,t,e);s.layers=this.layers,this.add(s);const a=new Ge(us,ds,t,e);a.layers=this.layers,this.add(a);const o=new Ge(us,ds,t,e);o.layers=this.layers,this.add(o);const l=new Ge(us,ds,t,e);l.layers=this.layers,this.add(l);const h=new Ge(us,ds,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const h of e)this.remove(h);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,u]=this.children,c=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(c,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ef extends Ue{constructor(t=[],e=Os,n,i,s,a,o,l,h,u){super(t,e,n,i,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class v0 extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ef(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:hi});s.uniforms.tEquirect.value=e;const a=new re(i,s),o=e.minFilter;return e.minFilter===Mn&&(e.minFilter=Le),new g0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Qe extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const x0={type:"move"};class $o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class so extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Af{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new D;class Xr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rf extends Ln{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const rr=new D,ps=new D,ms=new D,gs=new it,ar=new it,Cf=new Vt,_a=new D,or=new D,ya=new D,iu=new it,jo=new it,su=new it;class _0 extends Se{constructor(t=new Rf){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Af(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Xr(n,3,0,!1)),fs.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Ma(_a.set(-.5,-.5,0),ms,a,ps,i,s),Ma(or.set(.5,-.5,0),ms,a,ps,i,s),Ma(ya.set(.5,.5,0),ms,a,ps,i,s),iu.set(0,0),jo.set(1,0),su.set(1,1);let o=t.ray.intersectTriangle(_a,or,ya,!1,rr);if(o===null&&(Ma(or.set(-.5,.5,0),ms,a,ps,i,s),jo.set(0,1),o=t.ray.intersectTriangle(_a,ya,or,!1,rr),o===null))return;const l=t.ray.origin.distanceTo(rr);l<t.near||l>t.far||e.push({distance:l,point:rr.clone(),uv:yn.getInterpolation(rr,_a,or,ya,iu,jo,su,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ma(r,t,e,n,i,s){gs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(ar.x=s*gs.x-i*gs.y,ar.y=i*gs.x+s*gs.y):ar.copy(gs),r.copy(t),r.x+=ar.x,r.y+=ar.y,r.applyMatrix4(Cf)}const ru=new D,au=new ie,ou=new ie,y0=new D,lu=new Vt,wa=new D,Yo=new In,hu=new Vt,Ko=new mo;class M0 extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ic,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),t.ray.intersectsSphere(Yo)!==!1&&(hu.copy(i).invert(),Ko.copy(t.ray).applyMatrix4(hu),!(this.boundingBox!==null&&Ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ko)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;au.fromBufferAttribute(i.attributes.skinIndex,t),ou.fromBufferAttribute(i.attributes.skinWeight,t),ru.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=ou.getComponent(s);if(a!==0){const o=au.getComponent(s);lu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(y0.copy(ru).applyMatrix4(lu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Pf extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Jr extends Ue{constructor(t=null,e=1,n=1,i,s,a,o,l,h=nn,u=nn,c,d){super(null,a,o,l,h,u,i,s,c,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cu=new Vt,w0=new Vt;class tc{constructor(t=[],e=[]){this.uuid=wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:w0;cu.multiplyMatrices(o,e[s]),cu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new tc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Jr(e,t,t,Je,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Pf),this.bones.push(a),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Xi extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new Vt,uu=new Vt,Sa=[],du=new Yn,S0=new Vt,lr=new re,hr=new In;class Lf extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,S0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),du.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(du)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),hr.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,vs),uu.multiplyMatrices(n,vs),lr.matrixWorld=uu,lr.raycast(t,Sa);for(let a=0,o=Sa.length;a<o;a++){const l=Sa[a];l.instanceId=s,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(i*this.count),i,this.count,jh,Cn));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zo=new D,b0=new D,T0=new Jt;class Mi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Zo.subVectors(n,e).cross(b0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Zo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||T0.getNormalMatrix(t),i=this.coplanarPoint(Zo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new In,E0=new it(.5,.5),ba=new D;class ec{constructor(t=new Mi,e=new Mi,n=new Mi,i=new Mi,s=new Mi,a=new Mi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],h=s[3],u=s[4],c=s[5],d=s[6],f=s[7],p=s[8],v=s[9],g=s[10],m=s[11],x=s[12],y=s[13],_=s[14],A=s[15];if(i[0].setComponents(h-a,f-u,m-p,A-x).normalize(),i[1].setComponents(h+a,f+u,m+p,A+x).normalize(),i[2].setComponents(h+o,f+c,m+v,A+y).normalize(),i[3].setComponents(h-o,f-c,m-v,A-y).normalize(),n)i[4].setComponents(l,d,g,_).normalize(),i[5].setComponents(h-l,f-d,m-g,A-_).normalize();else if(i[4].setComponents(h-l,f-d,m-g,A-_).normalize(),e===Vn)i[5].setComponents(h+l,f+d,m+g,A+_).normalize();else if(e===io)i[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);const e=E0.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ba.x=i.normal.x>0?t.max.x:t.min.x,ba.y=i.normal.y>0?t.max.y:t.min.y,ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qr extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ro=new D,ao=new D,fu=new Vt,cr=new mo,Ta=new In,Jo=new D,pu=new D;class vo extends Se{constructor(t=new _e,e=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ro.fromBufferAttribute(e,i-1),ao.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ro.distanceTo(ao);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=s,t.ray.intersectsSphere(Ta)===!1)return;fu.copy(i).invert(),cr.copy(t.ray).applyMatrix4(fu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=h){const m=u.getX(v),x=u.getX(v+1),y=Ea(this,t,cr,l,m,x,v);y&&e.push(y)}if(this.isLineLoop){const v=u.getX(p-1),g=u.getX(f),m=Ea(this,t,cr,l,v,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=h){const m=Ea(this,t,cr,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Ea(this,t,cr,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ea(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(ro.fromBufferAttribute(o,i),ao.fromBufferAttribute(o,s),e.distanceSqToSegment(ro,ao,Jo,pu)>n)return;Jo.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Jo);if(!(h<t.near||h>t.far))return{distance:h,point:pu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const mu=new D,gu=new D;class nc extends vo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)mu.fromBufferAttribute(e,i),gu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mu.distanceTo(gu);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class A0 extends vo{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Df extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vu=new Vt,Eh=new mo,Aa=new In,Ra=new D;class If extends Se{constructor(t=new _e,e=new Df){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=s,t.ray.intersectsSphere(Aa)===!1)return;vu.copy(i).invert(),Eh.copy(t.ray).applyMatrix4(vu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,c=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,v=f;p<v;p++){const g=h.getX(p);Ra.fromBufferAttribute(c,g),xu(Ra,g,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Ra.fromBufferAttribute(c,p),xu(Ra,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function xu(r,t,e,n,i,s,a){const o=Eh.distanceSqToPoint(r);if(o<e){const l=new D;Eh.closestPointToPoint(r,l),l.applyMatrix4(n);const h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ji extends Ue{constructor(t,e,n,i,s,a,o,l,h){super(t,e,n,i,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nf extends Ue{constructor(t,e,n=ji,i,s,a,o=nn,l=nn,h,u=Or,c=1){if(u!==Or&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:c};super(d,i,s,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Uf extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ki extends _e{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),s=Math.floor(s);const u=[],c=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function x(){const _=new D,A=new D;let w=0;const b=(e-t)/n;for(let T=0;T<=s;T++){const M=[],S=T/s,C=S*(e-t)+t;for(let I=0;I<=i;I++){const U=I/i,B=U*l+o,z=Math.sin(B),F=Math.cos(B);A.x=C*z,A.y=-S*n+g,A.z=C*F,c.push(A.x,A.y,A.z),_.set(z,b,F).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-S),M.push(p++)}v.push(M)}for(let T=0;T<i;T++)for(let M=0;M<s;M++){const S=v[M][T],C=v[M+1][T],I=v[M+1][T+1],U=v[M][T+1];(t>0||M!==0)&&(u.push(S,C,U),w+=3),(e>0||M!==s-1)&&(u.push(C,I,U),w+=3)}h.addGroup(m,w,0),m+=w}function y(_){const A=p,w=new it,b=new D;let T=0;const M=_===!0?t:e,S=_===!0?1:-1;for(let I=1;I<=i;I++)c.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const C=p;for(let I=0;I<=i;I++){const B=I/i*l+o,z=Math.cos(B),F=Math.sin(B);b.x=M*F,b.y=g*S,b.z=M*z,c.push(b.x,b.y,b.z),d.push(0,S,0),w.x=z*.5+.5,w.y=F*.5*S+.5,f.push(w.x,w.y),p++}for(let I=0;I<i;I++){const U=A+I,B=C+I;_===!0?u.push(B,B+1,U):u.push(B+1,B,U),T+=3}h.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new it:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],s=[],a=[],o=new D,l=new Vt;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new D)}s[0]=new D,a[0]=new D;let h=Number.MAX_VALUE;const u=Math.abs(i[0].x),c=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=h&&(h=u,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(te(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(te(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ic extends Kn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*u-f*c+this.aX,h=d*c+f*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class R0 extends ic{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function sc(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){i(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,u,c){let d=(a-s)/h-(o-s)/(h+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+c)+(l-o)/c;d*=u,f*=u,i(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Ca=new D,Qo=new sc,tl=new sc,el=new sc;class C0 extends Kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,u;this.closed||o>0?h=i[(o-1)%s]:(Ca.subVectors(i[0],i[1]).add(i[0]),h=Ca);const c=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(Ca.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(c),f),v=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Qo.initNonuniformCatmullRom(h.x,c.x,d.x,u.x,p,v,g),tl.initNonuniformCatmullRom(h.y,c.y,d.y,u.y,p,v,g),el.initNonuniformCatmullRom(h.z,c.z,d.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(h.x,c.x,d.x,u.x,this.tension),tl.initCatmullRom(h.y,c.y,d.y,u.y,this.tension),el.initCatmullRom(h.z,c.z,d.z,u.z,this.tension));return n.set(Qo.calc(l),tl.calc(l),el.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _u(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function P0(r,t){const e=1-r;return e*e*t}function L0(r,t){return 2*(1-r)*r*t}function D0(r,t){return r*r*t}function Rr(r,t,e,n){return P0(r,t)+L0(r,e)+D0(r,n)}function I0(r,t){const e=1-r;return e*e*e*t}function N0(r,t){const e=1-r;return 3*e*e*r*t}function U0(r,t){return 3*(1-r)*r*r*t}function z0(r,t){return r*r*r*t}function Cr(r,t,e,n,i){return I0(r,t)+N0(r,e)+U0(r,n)+z0(r,i)}class zf extends Kn{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cr(t,i.x,s.x,a.x,o.x),Cr(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F0 extends Kn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cr(t,i.x,s.x,a.x,o.x),Cr(t,i.y,s.y,a.y,o.y),Cr(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ff extends Kn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends Kn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Of extends Kn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Rr(t,i.x,s.x,a.x),Rr(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k0 extends Kn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Rr(t,i.x,s.x,a.x),Rr(t,i.y,s.y,a.y),Rr(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],h=i[a],u=i[a>i.length-2?i.length-1:a+1],c=i[a>i.length-3?i.length-1:a+2];return n.set(_u(o,l.x,h.x,u.x,c.x),_u(o,l.y,h.y,u.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var Ah=Object.freeze({__proto__:null,ArcCurve:R0,CatmullRomCurve3:C0,CubicBezierCurve:zf,CubicBezierCurve3:F0,EllipseCurve:ic,LineCurve:Ff,LineCurve3:O0,QuadraticBezierCurve:Of,QuadraticBezierCurve3:k0,SplineCurve:kf});class B0 extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ah[i.type]().fromJSON(i))}return this}}class yu extends B0{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ff(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Of(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new zf(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){const h=new ic(t,e,n,i,s,a,o,l);if(this.curves.length>0){const c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);const u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bf extends yu{constructor(t){super(t),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new yu().fromJSON(i))}return this}}function H0(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Hf(r,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,h;if(n&&(s=q0(r,t,s,e)),r.length>80*e){o=1/0,l=1/0;let u=-1/0,c=-1/0;for(let d=e;d<i;d+=e){const f=r[d],p=r[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>c&&(c=p)}h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return qr(s,a,e,o,l,h,0),a}function Hf(r,t,e,n,i){let s;if(i===ig(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Mu(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Mu(a/n|0,r[a],r[a+1],s);return s&&Vs(s,s.next)&&(jr(s),s=s.next),s}function Zi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Re(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qr(r,t,e,n,i,s,a){if(!r)return;!a&&s&&Z0(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,h=r.next;if(s?G0(r,n,i,s):V0(r)){t.push(l.i,r.i,h.i),jr(r),r=h.next,o=h.next;continue}if(r=h,r===o){a?a===1?(r=W0(Zi(r),t),qr(r,t,e,n,i,s,2)):a===2&&X0(r,t,e,n,i,s):qr(Zi(r),t,e,n,i,s,1);break}}}function V0(r){const t=r.prev,e=r,n=r.next;if(Re(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,h=n.y,u=Math.min(i,s,a),c=Math.min(o,l,h),d=Math.max(i,s,a),f=Math.max(o,l,h);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=c&&p.y<=f&&_r(i,o,s,l,a,h,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function G0(r,t,e,n){const i=r.prev,s=r,a=r.next;if(Re(i,s,a)>=0)return!1;const o=i.x,l=s.x,h=a.x,u=i.y,c=s.y,d=a.y,f=Math.min(o,l,h),p=Math.min(u,c,d),v=Math.max(o,l,h),g=Math.max(u,c,d),m=Rh(f,p,t,e,n),x=Rh(v,g,t,e,n);let y=r.prevZ,_=r.nextZ;for(;y&&y.z>=m&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&_r(o,u,l,c,h,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&_r(o,u,l,c,h,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&_r(o,u,l,c,h,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&_r(o,u,l,c,h,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function W0(r,t){let e=r;do{const n=e.prev,i=e.next.next;!Vs(n,i)&&Gf(n,e,e.next,i)&&$r(n,i)&&$r(i,n)&&(t.push(n.i,e.i,i.i),jr(e),jr(e.next),e=r=i),e=e.next}while(e!==r);return Zi(e)}function X0(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tg(a,o)){let l=Wf(a,o);a=Zi(a,a.next),l=Zi(l,l.next),qr(a,t,e,n,i,s,0),qr(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function q0(r,t,e,n){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,h=Hf(r,o,l,n,!1);h===h.next&&(h.steiner=!0),i.push(Q0(h))}i.sort($0);for(let s=0;s<i.length;s++)e=j0(i[s],e);return e}function $0(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function j0(r,t){const e=Y0(r,t);if(!e)return t;const n=Wf(e,r);return Zi(n,n.next),Zi(e,e.next)}function Y0(r,t){let e=t;const n=r.x,i=r.y;let s=-1/0,a;if(Vs(r,e))return e;do{if(Vs(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const c=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=n&&c>s&&(s=c,a=e.x<e.next.x?e:e.next,c===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,h=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vf(i<h?n:s,i,l,h,i<h?s:n,i,e.x,e.y)){const c=Math.abs(i-e.y)/(n-e.x);$r(e,r)&&(c<u||c===u&&(e.x>a.x||e.x===a.x&&K0(a,e)))&&(a=e,u=c)}e=e.next}while(e!==o);return a}function K0(r,t){return Re(r.prev,r,t.prev)<0&&Re(t.next,r,r.next)<0}function Z0(r,t,e,n){let i=r;do i.z===0&&(i.z=Rh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,J0(i)}function J0(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function Rh(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Q0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Vf(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function _r(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Vf(r,t,e,n,i,s,a,o)}function tg(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!eg(r,t)&&($r(r,t)&&$r(t,r)&&ng(r,t)&&(Re(r.prev,r,t.prev)||Re(r,t.prev,t))||Vs(r,t)&&Re(r.prev,r,r.next)>0&&Re(t.prev,t,t.next)>0)}function Re(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Vs(r,t){return r.x===t.x&&r.y===t.y}function Gf(r,t,e,n){const i=La(Re(r,t,e)),s=La(Re(r,t,n)),a=La(Re(e,n,r)),o=La(Re(e,n,t));return!!(i!==s&&a!==o||i===0&&Pa(r,e,t)||s===0&&Pa(r,n,t)||a===0&&Pa(e,r,n)||o===0&&Pa(e,t,n))}function Pa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function La(r){return r>0?1:r<0?-1:0}function eg(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Gf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function $r(r,t){return Re(r.prev,r,r.next)<0?Re(r,t,r.next)>=0&&Re(r,r.prev,t)>=0:Re(r,t,r.prev)<0||Re(r,r.next,t)<0}function ng(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Wf(r,t){const e=Ch(r.i,r.x,r.y),n=Ch(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Mu(r,t,e,n){const i=Ch(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function jr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ch(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class sg{static triangulate(t,e,n=2){return H0(t,e,n)}}class Ss{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ss.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];wu(t),Su(n,t);let a=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Su(n,e[l]);const o=sg.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function wu(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Su(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class oo extends _e{constructor(t=new Bf([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new be(i,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,c=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:rg;let y,_=!1,A,w,b,T;m&&(y=m.getSpacedPoints(u),_=!0,d=!1,A=m.computeFrenetFrames(u,!1),w=new D,b=new D,T=new D),d||(g=0,f=0,p=0,v=0);const M=o.extractPoints(h);let S=M.shape;const C=M.holes;if(!Ss.isClockWise(S)){S=S.reverse();for(let at=0,et=C.length;at<et;at++){const tt=C[at];Ss.isClockWise(tt)&&(C[at]=tt.reverse())}}function U(at){const tt=10000000000000001e-36;let J=at[0];for(let pt=1;pt<=at.length;pt++){const ot=pt%at.length,mt=at[ot],jt=mt.x-J.x,Xt=mt.y-J.y,P=jt*jt+Xt*Xt,E=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(J.x),Math.abs(J.y)),G=tt*E*E;if(P<=G){at.splice(ot,1),pt--;continue}J=mt}}U(S),C.forEach(U);const B=C.length,z=S;for(let at=0;at<B;at++){const et=C[at];S=S.concat(et)}function F(at,et,tt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(et,tt)}const W=S.length;function O(at,et,tt){let J,pt,ot;const mt=at.x-et.x,jt=at.y-et.y,Xt=tt.x-at.x,P=tt.y-at.y,E=mt*mt+jt*jt,G=mt*P-jt*Xt;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(E),st=Math.sqrt(Xt*Xt+P*P),j=et.x-jt/$,Dt=et.y+mt/$,ft=tt.x-P/st,Rt=tt.y+Xt/st,Ct=((ft-j)*P-(Rt-Dt)*Xt)/(mt*P-jt*Xt);J=j+mt*Ct-at.x,pt=Dt+jt*Ct-at.y;const lt=J*J+pt*pt;if(lt<=2)return new it(J,pt);ot=Math.sqrt(lt/2)}else{let $=!1;mt>Number.EPSILON?Xt>Number.EPSILON&&($=!0):mt<-Number.EPSILON?Xt<-Number.EPSILON&&($=!0):Math.sign(jt)===Math.sign(P)&&($=!0),$?(J=-jt,pt=mt,ot=Math.sqrt(E)):(J=mt,pt=jt,ot=Math.sqrt(E/2))}return new it(J/ot,pt/ot)}const K=[];for(let at=0,et=z.length,tt=et-1,J=at+1;at<et;at++,tt++,J++)tt===et&&(tt=0),J===et&&(J=0),K[at]=O(z[at],z[tt],z[J]);const rt=[];let ut,Nt=K.concat();for(let at=0,et=B;at<et;at++){const tt=C[at];ut=[];for(let J=0,pt=tt.length,ot=pt-1,mt=J+1;J<pt;J++,ot++,mt++)ot===pt&&(ot=0),mt===pt&&(mt=0),ut[J]=O(tt[J],tt[ot],tt[mt]);rt.push(ut),Nt=Nt.concat(ut)}let Wt;if(g===0)Wt=Ss.triangulateShape(z,C);else{const at=[],et=[];for(let tt=0;tt<g;tt++){const J=tt/g,pt=f*Math.cos(J*Math.PI/2),ot=p*Math.sin(J*Math.PI/2)+v;for(let mt=0,jt=z.length;mt<jt;mt++){const Xt=F(z[mt],K[mt],ot);Lt(Xt.x,Xt.y,-pt),J===0&&at.push(Xt)}for(let mt=0,jt=B;mt<jt;mt++){const Xt=C[mt];ut=rt[mt];const P=[];for(let E=0,G=Xt.length;E<G;E++){const $=F(Xt[E],ut[E],ot);Lt($.x,$.y,-pt),J===0&&P.push($)}J===0&&et.push(P)}}Wt=Ss.triangulateShape(at,et)}const ee=Wt.length,Kt=p+v;for(let at=0;at<W;at++){const et=d?F(S[at],Nt[at],Kt):S[at];_?(b.copy(A.normals[0]).multiplyScalar(et.x),w.copy(A.binormals[0]).multiplyScalar(et.y),T.copy(y[0]).add(b).add(w),Lt(T.x,T.y,T.z)):Lt(et.x,et.y,0)}for(let at=1;at<=u;at++)for(let et=0;et<W;et++){const tt=d?F(S[et],Nt[et],Kt):S[et];_?(b.copy(A.normals[at]).multiplyScalar(tt.x),w.copy(A.binormals[at]).multiplyScalar(tt.y),T.copy(y[at]).add(b).add(w),Lt(T.x,T.y,T.z)):Lt(tt.x,tt.y,c/u*at)}for(let at=g-1;at>=0;at--){const et=at/g,tt=f*Math.cos(et*Math.PI/2),J=p*Math.sin(et*Math.PI/2)+v;for(let pt=0,ot=z.length;pt<ot;pt++){const mt=F(z[pt],K[pt],J);Lt(mt.x,mt.y,c+tt)}for(let pt=0,ot=C.length;pt<ot;pt++){const mt=C[pt];ut=rt[pt];for(let jt=0,Xt=mt.length;jt<Xt;jt++){const P=F(mt[jt],ut[jt],J);_?Lt(P.x,P.y+y[u-1].y,y[u-1].x+tt):Lt(P.x,P.y,c+tt)}}}Z(),Q();function Z(){const at=i.length/3;if(d){let et=0,tt=W*et;for(let J=0;J<ee;J++){const pt=Wt[J];Tt(pt[2]+tt,pt[1]+tt,pt[0]+tt)}et=u+g*2,tt=W*et;for(let J=0;J<ee;J++){const pt=Wt[J];Tt(pt[0]+tt,pt[1]+tt,pt[2]+tt)}}else{for(let et=0;et<ee;et++){const tt=Wt[et];Tt(tt[2],tt[1],tt[0])}for(let et=0;et<ee;et++){const tt=Wt[et];Tt(tt[0]+W*u,tt[1]+W*u,tt[2]+W*u)}}n.addGroup(at,i.length/3-at,0)}function Q(){const at=i.length/3;let et=0;wt(z,et),et+=z.length;for(let tt=0,J=C.length;tt<J;tt++){const pt=C[tt];wt(pt,et),et+=pt.length}n.addGroup(at,i.length/3-at,1)}function wt(at,et){let tt=at.length;for(;--tt>=0;){const J=tt;let pt=tt-1;pt<0&&(pt=at.length-1);for(let ot=0,mt=u+g*2;ot<mt;ot++){const jt=W*ot,Xt=W*(ot+1),P=et+J+jt,E=et+pt+jt,G=et+pt+Xt,$=et+J+Xt;ne(P,E,G,$)}}}function Lt(at,et,tt){l.push(at),l.push(et),l.push(tt)}function Tt(at,et,tt){ue(at),ue(et),ue(tt);const J=i.length/3,pt=x.generateTopUV(n,i,J-3,J-2,J-1);N(pt[0]),N(pt[1]),N(pt[2])}function ne(at,et,tt,J){ue(at),ue(et),ue(J),ue(et),ue(tt),ue(J);const pt=i.length/3,ot=x.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);N(ot[0]),N(ot[1]),N(ot[3]),N(ot[1]),N(ot[2]),N(ot[3])}function ue(at){i.push(l[at*3+0]),i.push(l[at*3+1]),i.push(l[at*3+2])}function N(at){s.push(at.x),s.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ag(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ah[i.type]().fromJSON(i)),new oo(n,t.options)}}const rg={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[i*3],u=t[i*3+1];return[new it(s,a),new it(o,l),new it(h,u)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],u=t[n*3+1],c=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new it(a,1-l),new it(h,1-c),new it(d,1-p),new it(v,1-m)]:[new it(o,1-l),new it(u,1-c),new it(f,1-p),new it(g,1-m)]}};function ag(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Pi extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,u=l+1,c=t/o,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const x=m*d-a;for(let y=0;y<h;y++){const _=y*c-s;p.push(_,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const y=x+h*m,_=x+h*(m+1),A=x+1+h*(m+1),w=x+1+h*m;f.push(y,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.width,t.height,t.widthSegments,t.heightSegments)}}class xo extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const u=[],c=new D,d=new D,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let _=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const w=A/e;c.x=-t*Math.cos(i+w*s)*Math.sin(a+y*o),c.y=t*Math.cos(a+y*o),c.z=t*Math.sin(i+w*s)*Math.sin(a+y*o),p.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),g.push(w+_,1-y),x.push(h++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=u[m][x+1],_=u[m][x],A=u[m+1][x],w=u[m+1][x+1];(m!==0||a>0)&&f.push(y,_,w),(m!==n-1||l<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rc extends _e{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],h=[],u=new D,c=new D,d=new D;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*s,g=f/n*Math.PI*2;c.x=(t+e*Math.cos(g))*Math.cos(v),c.y=(t+e*Math.cos(g))*Math.sin(v),c.z=e*Math.sin(g),o.push(c.x,c.y,c.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(c,u).normalize(),l.push(d.x,d.y,d.z),h.push(p/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,x=(i+1)*f+p;a.push(v,g,x),a.push(g,m,x)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class og extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tn extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gf,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zn extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lg extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hg extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Da(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function cg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ug(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function bu(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function Xf(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class ta{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class dg extends ta{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:s=t,o=2*e-n;break;case zc:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=t,l=2*n-e;break;case zc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*v+.5*p,_=f*g-f*v;for(let A=0;A!==o;++A)s[A]=m*a[u+A]+x*a[h+A]+y*a[l+A]+_*a[c+A];return s}}class fg extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(i-e),c=1-u;for(let d=0;d!==o;++d)s[d]=a[h+d]*c+a[l+d]*u;return s}}class pg extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Nn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dg(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Hr:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&cg(i))for(let o=0,l=i.length;o!==l;++o){const h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Eo,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(i)l=!0;else{const c=o*n,d=c-n,f=c+n;for(let p=0;p!==n;++p){const v=e[c+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const c=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[c+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Hr;class Ys extends Nn{constructor(t,e,n){super(t,e,n)}}Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Br;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;class qf extends Nn{constructor(t,e,n,i){super(t,e,n,i)}}qf.prototype.ValueTypeName="color";class Gs extends Nn{constructor(t,e,n,i){super(t,e,n,i)}}Gs.prototype.ValueTypeName="number";class mg extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let h=t*o;for(let u=h+o;h!==u;h+=4)jn.slerpFlat(s,0,a,h-o,a,h,l);return s}}class Ws extends Nn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new mg(this.times,this.values,this.getValueSize(),t)}}Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Ks extends Nn{constructor(t,e,n){super(t,e,n)}}Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Br;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Xs extends Nn{constructor(t,e,n,i){super(t,e,n,i)}}Xs.prototype.ValueTypeName="vector";class gg{constructor(t="",e=-1,n=[],i=gm){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(xg(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(Nn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],h=[];l.push((o+s-1)%s,o,(o+1)%s),h.push(0,1,0);const u=ug(l);l=bu(l,1,u),h=bu(h,1,u),!i&&l[0]===0&&(l.push(s),h.push(h[0])),a.push(new Gs(".morphTargetInfluences["+e[o].name+"]",l,h).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const h=t[o],u=h.name.match(s);if(u&&u.length>1){const c=u[1];let d=i[c];d||(i[c]=d=[]),d.push(h)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(c,d,f,p,v){if(f.length!==0){const g=[],m=[];Xf(f,g,m,p),g.length!==0&&v.push(new c(d,g,m))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const h=t.hierarchy||[];for(let c=0;c<h.length;c++){const d=h[c].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const g=[],m=[];for(let x=0;x!==d[p].morphTargets.length;++x){const y=d[p];g.push(y.time),m.push(y.morphTarget===v?1:0)}i.push(new Gs(".morphTargetInfluence["+v+"]",g,m))}l=f.length*a}else{const f=".bones["+e[c].name+"]";n(Xs,f+".position",d,"pos",i),n(Ws,f+".quaternion",d,"rot",i),n(Xs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function vg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return Xs;case"color":return qf;case"quaternion":return Ws;case"bool":case"boolean":return Ys;case"string":return Ks}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function xg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=vg(r.type);if(r.times===void 0){const e=[],n=[];Xf(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const li={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class _g{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){const c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,d=h.length;c<d;c+=2){const f=h[c],p=h[c+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const yg=new _g;class Zs{constructor(t){this.manager=t!==void 0?t:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";const si={};class Mg extends Error{constructor(t,e){super(t),this.response=e}}class $f extends Zs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=li.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(si[t]!==void 0){si[t].push({onLoad:e,onProgress:n,onError:i});return}si[t]=[],si[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const u=si[t],c=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const g=new ReadableStream({start(m){x();function x(){c.read().then(({done:y,value:_})=>{if(y)m.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let w=0,b=u.length;w<b;w++){const T=u[w];T.onProgress&&T.onProgress(A)}m.enqueue(_),x()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Mg(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return h.json();default:if(o==="")return h.text();{const c=/charset="?([^;"\s]*)"?/i.exec(o),d=c&&c[1]?c[1].toLowerCase():void 0,f=new TextDecoder(d);return h.arrayBuffer().then(p=>f.decode(p))}}}).then(h=>{li.add(`file:${t}`,h);const u=si[t];delete si[t];for(let c=0,d=u.length;c<d;c++){const f=u[c];f.onLoad&&f.onLoad(h)}}).catch(h=>{const u=si[t];if(u===void 0)throw this.manager.itemError(t),h;delete si[t];for(let c=0,d=u.length;c<d;c++){const f=u[c];f.onError&&f.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xs=new WeakMap;class wg extends Zs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=li.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let c=xs.get(a);c===void 0&&(c=[],xs.set(a,c)),c.push({onLoad:e,onError:i})}return a}const o=Vr("img");function l(){u(),e&&e(this);const c=xs.get(this)||[];for(let d=0;d<c.length;d++){const f=c[d];f.onLoad&&f.onLoad(this)}xs.delete(this),s.manager.itemEnd(t)}function h(c){u(),i&&i(c),li.remove(`image:${t}`);const d=xs.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(c)}xs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),li.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Sg extends Zs{constructor(t){super(t)}load(t,e,n,i){const s=new Ue,a=new wg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class ac extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const nl=new Vt,Tu=new D,Eu=new D;class oc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class bg extends oc{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Bs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Tg extends ac{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new bg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Au=new Vt,ur=new D,il=new D;class Eg extends oc{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),il.copy(n.position),il.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(il),n.updateMatrixWorld(),i.makeTranslation(-ur.x,-ur.y,-ur.z),Au.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,n.coordinateSystem,n.reversedDepth)}}class Ph extends ac{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Eg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _o extends go{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ag extends oc{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jf extends ac{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Ag}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Pr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Ru extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const sl=new WeakMap;class Rg extends Zs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=li.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(h=>{if(sl.has(a)===!0)i&&i(sl.get(a)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(h),s.manager.itemEnd(t),h});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return li.add(`image-bitmap:${t}`,h),e&&e(h),s.manager.itemEnd(t),h}).catch(function(h){i&&i(h),sl.set(l,h),li.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});li.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Cg extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Pg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const lc="\\[\\]\\.:\\/",Lg=new RegExp("["+lc+"]","g"),hc="[^"+lc+"]",Dg="[^"+lc.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",hc),Ng=/(WCOD+)?/.source.replace("WCOD",Dg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Fg=new RegExp("^"+Ig+Ng+Ug+zg+"$"),Og=["material","materials","bones","map"];class kg{constructor(t,e,n){const i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new me.Composite(t,e,n):new me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){const e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Og.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}const a=t[i];if(a===void 0){const h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=kg;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Cu(r,t,e,n){const i=Bg(n);switch(e){case df:return r*t;case jh:return r*t/i.components*i.byteLength;case Yh:return r*t/i.components*i.byteLength;case pf:return r*t*2/i.components*i.byteLength;case Kh:return r*t*2/i.components*i.byteLength;case ff:return r*t*3/i.components*i.byteLength;case Je:return r*t*4/i.components*i.byteLength;case Zh:return r*t*4/i.components*i.byteLength;case Wa:case Xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case qa:case $a:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Ql:return Math.max(r,16)*Math.max(t,8)/4;case Kl:case Jl:return Math.max(r,8)*Math.max(t,8)/2;case th:case eh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case nh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ah:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case lh:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case hh:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case uh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case dh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ph:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case mh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case vh:case xh:case _h:return Math.ceil(r/4)*Math.ceil(t/4)*16;case yh:case Mh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case wh:case Sh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(r){switch(r){case Dn:case lf:return{byteLength:1,components:1};case zr:case hf:case on:return{byteLength:2,components:1};case qh:case $h:return{byteLength:2,components:4};case ji:case Xh:case Cn:return{byteLength:4,components:1};case cf:case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yf(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Hg(r){const t=new WeakMap;function e(o,l){const h=o.array,u=o.usage,c=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,u),o.onUploadCallback();let f;if(h instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=r.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=r.SHORT;else if(h instanceof Uint32Array)f=r.UNSIGNED_INT;else if(h instanceof Int32Array)f=r.INT;else if(h instanceof Int8Array)f=r.BYTE;else if(h instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,l,h){const u=l.array,c=l.updateRanges;if(r.bindBuffer(h,o),c.length===0)r.bufferSubData(h,0,u);else{c.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<c.length;f++){const p=c[d],v=c[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,c[d]=v)}c.length=d+1;for(let f=0,p=c.length;f<p;f++){const v=c[f];r.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:s,update:a}}var Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ev=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fv=`vec3 transformedNormal = objectNormal;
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
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cv=`#ifdef USE_GRADIENTMAP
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
}`,Pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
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
#endif`,Bv=`struct PhysicalMaterial {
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
}`,Hv=`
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
}`,f_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:$g,aomap_fragment:jg,aomap_pars_fragment:Yg,batching_pars_vertex:Kg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:Qg,bsdfs:tv,iridescence_fragment:ev,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:av,color_fragment:ov,color_pars_fragment:lv,color_pars_vertex:hv,color_vertex:cv,common:uv,cube_uv_reflection_fragment:dv,defaultnormal_vertex:fv,displacementmap_pars_vertex:pv,displacementmap_vertex:mv,emissivemap_fragment:gv,emissivemap_pars_fragment:vv,colorspace_fragment:xv,colorspace_pars_fragment:_v,envmap_fragment:yv,envmap_common_pars_fragment:Mv,envmap_pars_fragment:wv,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Nv,envmap_vertex:bv,fog_vertex:Tv,fog_pars_vertex:Ev,fog_fragment:Av,fog_pars_fragment:Rv,gradientmap_pars_fragment:Cv,lightmap_pars_fragment:Pv,lights_lambert_fragment:Lv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Iv,lights_toon_fragment:Uv,lights_toon_pars_fragment:zv,lights_phong_fragment:Fv,lights_phong_pars_fragment:Ov,lights_physical_fragment:kv,lights_physical_pars_fragment:Bv,lights_fragment_begin:Hv,lights_fragment_maps:Vv,lights_fragment_end:Gv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:Xv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:$v,map_fragment:jv,map_pars_fragment:Yv,map_particle_fragment:Kv,map_particle_pars_fragment:Zv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Qv,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ax,normal_pars_fragment:ox,normal_pars_vertex:lx,normal_vertex:hx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:vx,project_vertex:xx,dithering_fragment:_x,dithering_pars_fragment:yx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:bx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ex,skinbase_vertex:Ax,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Lx,specularmap_pars_fragment:Dx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Nx,transmission_fragment:Ux,transmission_pars_fragment:zx,uv_pars_fragment:Fx,uv_pars_vertex:Ox,uv_vertex:kx,worldpos_vertex:Bx,background_vert:Hx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:$x,depth_frag:jx,distanceRGBA_vert:Yx,distanceRGBA_frag:Kx,equirect_vert:Zx,equirect_frag:Jx,linedashed_vert:Qx,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:a_,meshnormal_vert:o_,meshnormal_frag:l_,meshphong_vert:h_,meshphong_frag:c_,meshphysical_vert:u_,meshphysical_frag:d_,meshtoon_vert:f_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:v_,shadow_frag:x_,sprite_vert:__,sprite_frag:y_},vt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},On={basic:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ye([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ye([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ye([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ye([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ye([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ye([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ye([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ye([vt.lights,vt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};On.physical={uniforms:Ye([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ia={r:0,b:0,g:0},Fi=new $n,M_=new Vt;function w_(r,t,e,n,i,s,a){const o=new Mt(0);let l=s===!0?0:1,h,u,c=null,d=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const A=p(y);A===null?m(o,l):A&&A.isColor&&(m(A,1),_=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){const A=p(_);A&&(A.isCubeTexture||A.mapping===po)?(u===void 0&&(u=new re(new Yi(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Hs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Fi.copy(_.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(Fi)),u.material.toneMapped=le.getTransfer(A.colorSpace)!==fe,(c!==A||d!==A.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,c=A,d=A.version,f=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new re(new Pi(2,2),new we({name:"BackgroundMaterial",uniforms:Hs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=le.getTransfer(A.colorSpace)!==fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(c!==A||d!==A.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,c=A,d=A.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,_){y.getRGB(Ia,Tf(r)),n.buffers.color.setClear(Ia.r,Ia.g,Ia.b,_,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:v,addToRenderList:g,dispose:x}}function S_(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(S,C,I,U,B){let z=!1;const F=c(U,I,C);s!==F&&(s=F,h(s.object)),z=f(S,U,I,B),z&&p(S,U,I,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(S,C,I,U),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function h(S){return r.bindVertexArray(S)}function u(S){return r.deleteVertexArray(S)}function c(S,C,I){const U=I.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let z=B[C.id];z===void 0&&(z={},B[C.id]=z);let F=z[U];return F===void 0&&(F=d(l()),z[U]=F),F}function d(S){const C=[],I=[],U=[];for(let B=0;B<e;B++)C[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,C,I,U){const B=s.attributes,z=C.attributes;let F=0;const W=I.getAttributes();for(const O in W)if(W[O].location>=0){const rt=B[O];let ut=z[O];if(ut===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function p(S,C,I,U){const B={},z=C.attributes;let F=0;const W=I.getAttributes();for(const O in W)if(W[O].location>=0){let rt=z[O];rt===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));const ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),B[O]=ut,F++}s.attributes=B,s.attributesNum=F,s.index=U}function v(){const S=s.newAttributes;for(let C=0,I=S.length;C<I;C++)S[C]=0}function g(S){m(S,0)}function m(S,C){const I=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;I[S]=1,U[S]===0&&(r.enableVertexAttribArray(S),U[S]=1),B[S]!==C&&(r.vertexAttribDivisor(S,C),B[S]=C)}function x(){const S=s.newAttributes,C=s.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==S[I]&&(r.disableVertexAttribArray(I),C[I]=0)}function y(S,C,I,U,B,z,F){F===!0?r.vertexAttribIPointer(S,C,I,B,z):r.vertexAttribPointer(S,C,I,U,B,z)}function _(S,C,I,U){v();const B=U.attributes,z=I.getAttributes(),F=C.defaultAttributeValues;for(const W in z){const O=z[W];if(O.location>=0){let K=B[W];if(K===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){const rt=K.normalized,ut=K.itemSize,Nt=t.get(K);if(Nt===void 0)continue;const Wt=Nt.buffer,ee=Nt.type,Kt=Nt.bytesPerElement,Z=ee===r.INT||ee===r.UNSIGNED_INT||K.gpuType===Xh;if(K.isInterleavedBufferAttribute){const Q=K.data,wt=Q.stride,Lt=K.offset;if(Q.isInstancedInterleavedBuffer){for(let Tt=0;Tt<O.locationSize;Tt++)m(O.location+Tt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Tt=0;Tt<O.locationSize;Tt++)g(O.location+Tt);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let Tt=0;Tt<O.locationSize;Tt++)y(O.location+Tt,ut/O.locationSize,ee,rt,wt*Kt,(Lt+ut/O.locationSize*Tt)*Kt,Z)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q,K.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<O.locationSize;Q++)g(O.location+Q);r.bindBuffer(r.ARRAY_BUFFER,Wt);for(let Q=0;Q<O.locationSize;Q++)y(O.location+Q,ut/O.locationSize,ee,rt,ut*Kt,ut/O.locationSize*Q*Kt,Z)}}else if(F!==void 0){const rt=F[W];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(O.location,rt);break;case 3:r.vertexAttrib3fv(O.location,rt);break;case 4:r.vertexAttrib4fv(O.location,rt);break;default:r.vertexAttrib1fv(O.location,rt)}}}}x()}function A(){T();for(const S in n){const C=n[S];for(const I in C){const U=C[I];for(const B in U)u(U[B].object),delete U[B];delete C[I]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const I in C){const U=C[I];for(const B in U)u(U[B].object),delete U[B];delete C[I]}delete n[S.id]}function b(S){for(const C in n){const I=n[C];if(I[S.id]===void 0)continue;const U=I[S.id];for(const B in U)u(U[B].object),delete U[B];delete I[S.id]}}function T(){M(),a=!0,s!==i&&(s=i,h(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function b_(r,t,e){let n;function i(h){n=h}function s(h,u){r.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,c){c!==0&&(r.drawArraysInstanced(n,h,u,c),e.update(u,n,c))}function o(h,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];e.update(f,n,1)}function l(h,u,c,d){if(c===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<h.length;p++)a(h[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,u,0,d,0,c);let p=0;for(let v=0;v<c;v++)p+=u[v]*d[v];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function T_(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==Je&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const T=b===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Dn&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Cn&&!T)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function E_(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Mi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const f=c.length!==0||d||n!==0||i;return i=d,n=c.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,d){e=u(c,d,0)},this.setState=function(c,d,f){const p=c.clippingPlanes,v=c.clipIntersection,g=c.clipShadows,m=r.get(c);if(!i||p===null||p.length===0||s&&!g)s?u(null):h();else{const x=s?0:n,y=x*4;let _=m.clippingState||null;l.value=_,_=u(p,d,y,f);for(let A=0;A!==y;++A)_[A]=e[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(c,d,f,p){const v=c!==null?c.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(c[y]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function A_(r){let t=new WeakMap;function e(a,o){return o===jl?a.mapping=Os:o===Yl&&(a.mapping=ks),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===jl||o===Yl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new v0(l.height);return h.fromEquirectangularTexture(r,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const bs=4,Pu=[.125,.215,.35,.446,.526,.582],Vi=20,rl=new _o,Lu=new Mt;let al=null,ol=0,ll=0,hl=!1;const Hi=(1+Math.sqrt(5))/2,_s=1/Hi,Du=[new D(-Hi,_s,0),new D(Hi,_s,0),new D(-_s,0,Hi),new D(_s,0,Hi),new D(0,Hi,-_s),new D(0,Hi,_s),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],R_=new D;class Lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=R_}=s;al=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(al,ol,ll),this._renderer.xr.enabled=hl,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),al=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:on,format:Je,colorSpace:sn,depthBuffer:!1},i=Iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C_(s)),this._blurMaterial=P_(s,t,e)}return i}_compileMaterial(t){const e=new re(this._lodPlanes[0],t);this._renderer.compile(e,rl)}_sceneToCubeUV(t,e,n,i,s){const l=new Ge(90,1,e,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(Lu),c.toneMapping=Ai,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null));const v=new oi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new re(new Yi,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(Lu),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,h[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):_===1?(l.up.set(0,0,h[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,h[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));const A=this._cubeSize;Na(i,_*A,y>2?A:0,A,A),c.setRenderTarget(i),m&&c.render(g,l),c.render(t,l)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Os||t.mapping===ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new re(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Na(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,rl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Du[(i-s-1)%Du.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,c=new re(this._lodPlanes[i],h),d=h.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),v=s/p,g=isFinite(s)?1+Math.floor(u*v):Vi;g>Vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);const m=[];let x=0;for(let b=0;b<Vi;++b){const T=b/v,M=Math.exp(-T*T/2);m.push(M),b===0?x+=M:b<g&&(x+=2*M)}for(let b=0;b<m.length;b++)m[b]=m[b]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;const _=this._sizeLods[i],A=3*_*(i>y-bs?i-y+bs:0),w=4*(this._cubeSize-_);Na(e,A,w,3*_,2*_),l.setRenderTarget(e),l.render(c,rl)}}function C_(r){const t=[],e=[],n=[];let i=r;const s=r-bs+1+Pu.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-bs?l=Pu[a-r+bs-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),u=-h,c=1+h,d=[u,u,c,u,c,c,u,u,c,c,u,c],f=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*f),y=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,T=w>2?0:-1,M=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];x.set(M,v*p*w),y.set(d,g*p*w);const S=[w,w,w,w,w,w];_.set(S,m*p*w)}const A=new _e;A.setAttribute("position",new ge(x,v)),A.setAttribute("uv",new ge(y,g)),A.setAttribute("faceIndex",new ge(_,m)),t.push(A),i>bs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Iu(r,t,e){const n=new qe(r,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function P_(r,t,e){const n=new Float32Array(Vi),i=new D(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Nu(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Uu(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function L_(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===jl||l===Yl,u=l===Os||l===ks;if(h||u){let c=t.get(o);const d=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Lh(r)),c=h?e.fromEquirectangular(o,c):e.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),c.texture;if(c!==void 0)return c.texture;{const f=o.image;return h&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Lh(r)),c=h?e.fromEquirectangular(o):e.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),o.addEventListener("dispose",s),c.texture):null}}}return o}function i(o){let l=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function s(o){const l=o.target;l.removeEventListener("dispose",s);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function D_(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function I_(r,t,e,n){const i={},s=new WeakMap;function a(c){const d=c.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(c,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(c){const d=c.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function h(c){const d=[],f=c.index,p=c.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const A=x[y+0],w=x[y+1],b=x[y+2];d.push(A,w,w,b,b,A)}}else if(p!==void 0){const x=p.array;v=p.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const A=y+0,w=y+1,b=y+2;d.push(A,w,w,b,b,A)}}else return;const g=new(xf(d)?bf:Sf)(d,1);g.version=v;const m=s.get(c);m&&t.remove(m),s.set(c,g)}function u(c){const d=s.get(c);if(d){const f=c.index;f!==null&&d.version<f.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function N_(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function h(d,f,p){p!==0&&(r.drawElementsInstanced(n,f,s,d*a,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function c(d,f,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/a,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x]*v[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=c}function U_(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function z_(r,t,e){const n=new WeakMap,i=new ie;function s(a,o,l){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==c){let M=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*A*4*c),b=new _f(w,_,A,c);b.type=Cn,b.needsUpdate=!0;const T=y*4;for(let S=0;S<c;S++){const C=g[S],I=m[S],U=x[S],B=_*A*4*S;for(let z=0;z<C.count;z++){const F=z*T;f===!0&&(i.fromBufferAttribute(C,z),w[B+F+0]=i.x,w[B+F+1]=i.y,w[B+F+2]=i.z,w[B+F+3]=0),p===!0&&(i.fromBufferAttribute(I,z),w[B+F+4]=i.x,w[B+F+5]=i.y,w[B+F+6]=i.z,w[B+F+7]=0),v===!0&&(i.fromBufferAttribute(U,z),w[B+F+8]=i.x,w[B+F+9]=i.y,w[B+F+10]=i.z,w[B+F+11]=U.itemSize===4?i.w:1)}}d={count:c,texture:b,size:new it(_,A)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function F_(r,t,e,n){let i=new WeakMap;function s(l){const h=n.render.frame,u=l.geometry,c=t.get(l,u);if(i.get(c)!==h&&(t.update(c),i.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==h&&(d.update(),i.set(d,h))}return c}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:a}}const Kf=new Ue,zu=new Nf(1,1),Zf=new _f,Jf=new yf,Qf=new Ef,Fu=[],Ou=[],ku=new Float32Array(16),Bu=new Float32Array(9),Hu=new Float32Array(4);function Js(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Fu[i];if(s===void 0&&(s=new Float32Array(i),Fu[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ze(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Fe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function yo(r,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function O_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function k_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2fv(this.addr,t),Fe(e,t)}}function B_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;r.uniform3fv(this.addr,t),Fe(e,t)}}function H_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4fv(this.addr,t),Fe(e,t)}}function V_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Hu.set(n),r.uniformMatrix2fv(this.addr,!1,Hu),Fe(e,n)}}function G_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Bu.set(n),r.uniformMatrix3fv(this.addr,!1,Bu),Fe(e,n)}}function W_(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;ku.set(n),r.uniformMatrix4fv(this.addr,!1,ku),Fe(e,n)}}function X_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function q_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2iv(this.addr,t),Fe(e,t)}}function $_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3iv(this.addr,t),Fe(e,t)}}function j_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4iv(this.addr,t),Fe(e,t)}}function Y_(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function K_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2uiv(this.addr,t),Fe(e,t)}}function Z_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3uiv(this.addr,t),Fe(e,t)}}function J_(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4uiv(this.addr,t),Fe(e,t)}}function Q_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(zu.compareFunction=vf,s=zu):s=Kf,e.setTexture2D(t||s,i)}function t1(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jf,i)}function e1(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Qf,i)}function n1(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zf,i)}function i1(r){switch(r){case 5126:return O_;case 35664:return k_;case 35665:return B_;case 35666:return H_;case 35674:return V_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return $_;case 35669:case 35673:return j_;case 5125:return Y_;case 36294:return K_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(r,t){r.uniform1fv(this.addr,t)}function r1(r,t){const e=Js(t,this.size,2);r.uniform2fv(this.addr,e)}function a1(r,t){const e=Js(t,this.size,3);r.uniform3fv(this.addr,e)}function o1(r,t){const e=Js(t,this.size,4);r.uniform4fv(this.addr,e)}function l1(r,t){const e=Js(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function h1(r,t){const e=Js(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function c1(r,t){const e=Js(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function u1(r,t){r.uniform1iv(this.addr,t)}function d1(r,t){r.uniform2iv(this.addr,t)}function f1(r,t){r.uniform3iv(this.addr,t)}function p1(r,t){r.uniform4iv(this.addr,t)}function m1(r,t){r.uniform1uiv(this.addr,t)}function g1(r,t){r.uniform2uiv(this.addr,t)}function v1(r,t){r.uniform3uiv(this.addr,t)}function x1(r,t){r.uniform4uiv(this.addr,t)}function _1(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Kf,s[a])}function y1(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Jf,s[a])}function M1(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Qf,s[a])}function w1(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);ze(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Zf,s[a])}function S1(r){switch(r){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return l1;case 35675:return h1;case 35676:return c1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return v1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return w1}}class b1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}}class T1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S1(e.type)}}class E1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function Vu(r,t){r.seq.push(t),r.map[t.id]=t}function A1(r,t,e){const n=r.name,i=n.length;for(cl.lastIndex=0;;){const s=cl.exec(n),a=cl.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){Vu(e,h===void 0?new b1(o,r,t):new T1(o,r,t));break}else{let c=e.map[o];c===void 0&&(c=new E1(o),Vu(e,c)),e=c}}}class ja{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);A1(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Gu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const R1=37297;let C1=0;function P1(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Wu=new Jt;function L1(r){le._getMatrix(Wu,le.workingColorSpace,r);const t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case no:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Xu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+P1(r.getShaderSource(t),o)}else return s}function D1(r,t){const e=L1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I1(r,t){let e;switch(t){case Qd:e="Linear";break;case tf:e="Reinhard";break;case ef:e="Cineon";break;case Wh:e="ACESFilmic";break;case sf:e="AgX";break;case rf:e="Neutral";break;case nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ua=new D;function N1(){le.getLuminanceCoefficients(Ua);const r=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function z1(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F1(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function yr(r){return r!==""}function qu(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $u(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(r){return r.replace(O1,B1)}const k1=new Map;function B1(r,t){let e=Qt[t];if(e===void 0){const n=k1.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dh(e)}const H1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(r){return r.replace(H1,V1)}function V1(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Yu(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function G1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Kd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function W1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Os:case ks:t="ENVMAP_TYPE_CUBE";break;case po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X1(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function q1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Jd:t="ENVMAP_BLENDING_MULTIPLY";break;case fm:t="ENVMAP_BLENDING_MIX";break;case pm:t="ENVMAP_BLENDING_ADD";break}return t}function $1(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j1(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=G1(e),h=W1(e),u=X1(e),c=q1(e),d=$1(e),f=U1(e),p=z1(s),v=i.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),m.length>0&&(m+=`
`)):(g=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),m=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?I1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,D1("linearToOutputTexel",e.outputColorSpace),N1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=Dh(a),a=qu(a,e),a=$u(a,e),o=Dh(o),o=qu(o,e),o=$u(o,e),a=ju(a),o=ju(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+g+a,_=x+m+o,A=Gu(i,i.VERTEX_SHADER,y),w=Gu(i,i.FRAGMENT_SHADER,_);i.attachShader(v,A),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function b(C){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(v)||"",U=i.getShaderInfoLog(A)||"",B=i.getShaderInfoLog(w)||"",z=I.trim(),F=U.trim(),W=B.trim();let O=!0,K=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,A,w);else{const rt=Xu(i,A,"vertex"),ut=Xu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+rt+`
`+ut)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||W==="")&&(K=!1);K&&(C.diagnostics={runnable:O,programLog:z,vertexShader:{log:F,prefix:g},fragmentShader:{log:W,prefix:m}})}i.deleteShader(A),i.deleteShader(w),T=new ja(i,v),M=F1(i,v)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,R1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let Y1=0;class K1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Z1(t),e.set(t,n)),n}}class Z1{constructor(t){this.id=Y1++,this.code=t,this.usedTimes=0}}function J1(r,t,e,n,i,s,a){const o=new Mf,l=new K1,h=new Set,u=[],c=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,S,C,I,U){const B=I.fog,z=U.geometry,F=M.isMeshStandardMaterial?I.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||F),O=W&&W.mapping===po?W.image.height:null,K=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ut=rt!==void 0?rt.length:0;let Nt=0;z.morphAttributes.position!==void 0&&(Nt=1),z.morphAttributes.normal!==void 0&&(Nt=2),z.morphAttributes.color!==void 0&&(Nt=3);let Wt,ee,Kt,Z;if(K){const de=On[K];Wt=de.vertexShader,ee=de.fragmentShader}else Wt=M.vertexShader,ee=M.fragmentShader,l.update(M),Kt=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);const Q=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),Lt=U.isInstancedMesh===!0,Tt=U.isBatchedMesh===!0,ne=!!M.map,ue=!!M.matcap,N=!!W,at=!!M.aoMap,et=!!M.lightMap,tt=!!M.bumpMap,J=!!M.normalMap,pt=!!M.displacementMap,ot=!!M.emissiveMap,mt=!!M.metalnessMap,jt=!!M.roughnessMap,Xt=M.anisotropy>0,P=M.clearcoat>0,E=M.dispersion>0,G=M.iridescence>0,$=M.sheen>0,st=M.transmission>0,j=Xt&&!!M.anisotropyMap,Dt=P&&!!M.clearcoatMap,ft=P&&!!M.clearcoatNormalMap,Rt=P&&!!M.clearcoatRoughnessMap,Ct=G&&!!M.iridescenceMap,lt=G&&!!M.iridescenceThicknessMap,yt=$&&!!M.sheenColorMap,kt=$&&!!M.sheenRoughnessMap,It=!!M.specularMap,xt=!!M.specularColorMap,Zt=!!M.specularIntensityMap,k=st&&!!M.transmissionMap,dt=st&&!!M.thicknessMap,gt=!!M.gradientMap,Et=!!M.alphaMap,ht=M.alphaTest>0,nt=!!M.alphaHash,Pt=!!M.extensions;let Yt=Ai;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Yt=r.toneMapping);const ye={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:ee,defines:M.defines,customVertexShaderID:Kt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&U._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&U.instanceColor!==null,instancingMorph:Lt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:sn,alphaToCoverage:!!M.alphaToCoverage,map:ne,matcap:ue,envMap:N,envMapMode:N&&W.mapping,envMapCubeUVHeight:O,aoMap:at,lightMap:et,bumpMap:tt,normalMap:J,displacementMap:d&&pt,emissiveMap:ot,normalMapObjectSpace:J&&M.normalMapType===ym,normalMapTangentSpace:J&&M.normalMapType===gf,metalnessMap:mt,roughnessMap:jt,anisotropy:Xt,anisotropyMap:j,clearcoat:P,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Rt,dispersion:E,iridescence:G,iridescenceMap:Ct,iridescenceThicknessMap:lt,sheen:$,sheenColorMap:yt,sheenRoughnessMap:kt,specularMap:It,specularColorMap:xt,specularIntensityMap:Zt,transmission:st,transmissionMap:k,thicknessMap:dt,gradientMap:gt,opaque:M.transparent===!1&&M.blending===As&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:ht,alphaHash:nt,combine:M.combine,mapUv:ne&&v(M.map.channel),aoMapUv:at&&v(M.aoMap.channel),lightMapUv:et&&v(M.lightMap.channel),bumpMapUv:tt&&v(M.bumpMap.channel),normalMapUv:J&&v(M.normalMap.channel),displacementMapUv:pt&&v(M.displacementMap.channel),emissiveMapUv:ot&&v(M.emissiveMap.channel),metalnessMapUv:mt&&v(M.metalnessMap.channel),roughnessMapUv:jt&&v(M.roughnessMap.channel),anisotropyMapUv:j&&v(M.anisotropyMap.channel),clearcoatMapUv:Dt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(M.sheenRoughnessMap.channel),specularMapUv:It&&v(M.specularMap.channel),specularColorMapUv:xt&&v(M.specularColorMap.channel),specularIntensityMapUv:Zt&&v(M.specularIntensityMap.channel),transmissionMapUv:k&&v(M.transmissionMap.channel),thicknessMapUv:dt&&v(M.thicknessMap.channel),alphaMapUv:Et&&v(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(J||Xt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(ne||Et),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:wt,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Yt,decodeVideoTexture:ne&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:ot&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Be,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&M.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ye.vertexUv1s=h.has(1),ye.vertexUv2s=h.has(2),ye.vertexUv3s=h.has(3),h.clear(),ye}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(S,M),y(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const S=p[M.type];let C;if(S){const I=On[S];C=Wr.clone(I.uniforms)}else C=M.uniforms;return C}function A(M,S){let C;for(let I=0,U=u.length;I<U;I++){const B=u[I];if(B.cacheKey===S){C=B,++C.usedTimes;break}}return C===void 0&&(C=new j1(r,S,M,s),u.push(C)),C}function w(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function b(M){l.remove(M)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:T}}function Q1(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function ty(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ku(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Zu(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(c,d,f,p,v,g){let m=r[t];return m===void 0?(m={id:c.id,object:c,geometry:d,material:f,groupOrder:p,renderOrder:c.renderOrder,z:v,group:g},r[t]=m):(m.id=c.id,m.object=c,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=c.renderOrder,m.z=v,m.group=g),t++,m}function o(c,d,f,p,v,g){const m=a(c,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(c,d,f,p,v,g){const m=a(c,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function h(c,d){e.length>1&&e.sort(c||ty),n.length>1&&n.sort(d||Ku),i.length>1&&i.sort(d||Ku)}function u(){for(let c=t,d=r.length;c<d;c++){const f=r[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:u,sort:h}}function ey(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Zu,r.set(n,[a])):i>=s.length?(a=new Zu,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function ny(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Mt};break;case"SpotLight":e={position:new D,direction:new D,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function iy(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let sy=0;function ry(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ay(r){const t=new ny,e=iy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);const i=new D,s=new Vt,a=new Vt;function o(h){let u=0,c=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,y=0,_=0,A=0,w=0,b=0;h.sort(ry);for(let M=0,S=h.length;M<S;M++){const C=h[M],I=C.color,U=C.intensity,B=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*U,c+=I.g*U,d+=I.b*U;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],U);b++}else if(C.isDirectionalLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,O=e.get(C);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=F,f++}else if(C.isSpotLight){const F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=B,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[v]=F;const W=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,W.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=W.matrix,C.castShadow){const O=e.get(C);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=z,_++}v++}else if(C.isRectAreaLight){const F=t.get(C);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=F,g++}else if(C.isPointLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const W=C.shadow,O=e.get(C);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=C.shadow.matrix,y++}n.point[p]=F,p++}else if(C.isHemisphereLight){const F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(U),F.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[m]=F,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==x||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==A||T.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,T.directionalLength=f,T.pointLength=p,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=x,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=A,T.numLightProbes=b,n.version=sy++)}function l(h,u){let c=0,d=0,f=0,p=0,v=0;const g=u.matrixWorldInverse;for(let m=0,x=h.length;m<x;m++){const y=h[m];if(y.isDirectionalLight){const _=n.directional[c];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),c++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Ju(r){const t=new ay(r),e=[],n=[];function i(u){h.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function oy(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Ju(r),t.set(i,[o])):s>=a.length?(o=new Ju(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`;function cy(r,t,e){let n=new ec;const i=new it,s=new it,a=new ie,o=new lg({depthPacking:_m}),l=new hg,h={},u=e.maxTextureSize,c={[Xn]:Xe,[Xe]:Xn,[Be]:Be},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:ly,fragmentShader:hy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new _e;p.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yd;let m=this.type;this.render=function(w,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const M=r.getRenderTarget(),S=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=m!==ri&&this.type===ri,B=m===ri&&this.type!==ri;for(let z=0,F=w.length;z<F;z++){const W=w[z],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const K=O.getFrameExtents();if(i.multiply(K),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/K.x),i.x=s.x*K.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/K.y),i.y=s.y*K.y,O.mapSize.y=s.y)),O.map===null||U===!0||B===!0){const ut=this.type!==ri?{minFilter:nn,magFilter:nn}:{};O.map!==null&&O.map.dispose(),O.map=new qe(i.x,i.y,ut),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();const rt=O.getViewportCount();for(let ut=0;ut<rt;ut++){const Nt=O.getViewport(ut);a.set(s.x*Nt.x,s.y*Nt.y,s.x*Nt.z,s.y*Nt.w),I.viewport(a),O.updateMatrices(W,ut),n=O.getFrustum(),_(b,T,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===ri&&x(O,T),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(M,S,C)};function x(w,b){const T=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qe(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(b,null,T,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(b,null,T,f,v,null)}function y(w,b,T,M){let S=null;const C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?l:o,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const I=S.uuid,U=b.uuid;let B=h[I];B===void 0&&(B={},h[I]=B);let z=B[U];z===void 0&&(z=S.clone(),B[U]=z,b.addEventListener("dispose",A)),S=z}if(S.visible=b.visible,S.wireframe=b.wireframe,M===ri?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:c[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=r.properties.get(S);I.light=T}return S}function _(w,b,T,M,S){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const U=t.update(w),B=w.material;if(Array.isArray(B)){const z=U.groups;for(let F=0,W=z.length;F<W;F++){const O=z[F],K=B[O.materialIndex];if(K&&K.visible){const rt=y(w,K,M,S);w.onBeforeShadow(r,w,b,T,U,rt,O),r.renderBufferDirect(T,null,U,rt,w,O),w.onAfterShadow(r,w,b,T,U,rt,O)}}}else if(B.visible){const z=y(w,B,M,S);w.onBeforeShadow(r,w,b,T,U,z,null),r.renderBufferDirect(T,null,U,z,w,null),w.onAfterShadow(r,w,b,T,U,z,null)}}const I=w.children;for(let U=0,B=I.length;U<B;U++)_(I[U],b,T,M,S)}function A(w){w.target.removeEventListener("dispose",A);for(const T in h){const M=h[T],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const uy={[Hl]:Vl,[Gl]:ql,[Wl]:$l,[Fs]:Xl,[Vl]:Hl,[ql]:Gl,[$l]:Wl,[Xl]:Fs};function dy(r,t){function e(){let k=!1;const dt=new ie;let gt=null;const Et=new ie(0,0,0,0);return{setMask:function(ht){gt!==ht&&!k&&(r.colorMask(ht,ht,ht,ht),gt=ht)},setLocked:function(ht){k=ht},setClear:function(ht,nt,Pt,Yt,ye){ye===!0&&(ht*=Yt,nt*=Yt,Pt*=Yt),dt.set(ht,nt,Pt,Yt),Et.equals(dt)===!1&&(r.clearColor(ht,nt,Pt,Yt),Et.copy(dt))},reset:function(){k=!1,gt=null,Et.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,gt=null,Et=null,ht=null;return{setReversed:function(nt){if(dt!==nt){const Pt=t.get("EXT_clip_control");nt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),dt=nt;const Yt=ht;ht=null,this.setClear(Yt)}},getReversed:function(){return dt},setTest:function(nt){nt?Q(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(nt){gt!==nt&&!k&&(r.depthMask(nt),gt=nt)},setFunc:function(nt){if(dt&&(nt=uy[nt]),Et!==nt){switch(nt){case Hl:r.depthFunc(r.NEVER);break;case Vl:r.depthFunc(r.ALWAYS);break;case Gl:r.depthFunc(r.LESS);break;case Fs:r.depthFunc(r.LEQUAL);break;case Wl:r.depthFunc(r.EQUAL);break;case Xl:r.depthFunc(r.GEQUAL);break;case ql:r.depthFunc(r.GREATER);break;case $l:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Et=nt}},setLocked:function(nt){k=nt},setClear:function(nt){ht!==nt&&(dt&&(nt=1-nt),r.clearDepth(nt),ht=nt)},reset:function(){k=!1,gt=null,Et=null,ht=null,dt=!1}}}function i(){let k=!1,dt=null,gt=null,Et=null,ht=null,nt=null,Pt=null,Yt=null,ye=null;return{setTest:function(de){k||(de?Q(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(de){dt!==de&&!k&&(r.stencilMask(de),dt=de)},setFunc:function(de,Jn,Un){(gt!==de||Et!==Jn||ht!==Un)&&(r.stencilFunc(de,Jn,Un),gt=de,Et=Jn,ht=Un)},setOp:function(de,Jn,Un){(nt!==de||Pt!==Jn||Yt!==Un)&&(r.stencilOp(de,Jn,Un),nt=de,Pt=Jn,Yt=Un)},setLocked:function(de){k=de},setClear:function(de){ye!==de&&(r.clearStencil(de),ye=de)},reset:function(){k=!1,dt=null,gt=null,Et=null,ht=null,nt=null,Pt=null,Yt=null,ye=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let u={},c={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,x=null,y=null,_=null,A=null,w=null,b=new Mt(0,0,0),T=0,M=!1,S=null,C=null,I=null,U=null,B=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,W=0;const O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=W>=2);let K=null,rt={};const ut=r.getParameter(r.SCISSOR_BOX),Nt=r.getParameter(r.VIEWPORT),Wt=new ie().fromArray(ut),ee=new ie().fromArray(Nt);function Kt(k,dt,gt,Et){const ht=new Uint8Array(4),nt=r.createTexture();r.bindTexture(k,nt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pt=0;Pt<gt;Pt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(dt,0,r.RGBA,1,1,Et,0,r.RGBA,r.UNSIGNED_BYTE,ht):r.texImage2D(dt+Pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ht);return nt}const Z={};Z[r.TEXTURE_2D]=Kt(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=Kt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=Kt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=Kt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(r.DEPTH_TEST),a.setFunc(Fs),tt(!1),J(Pc),Q(r.CULL_FACE),at(hi);function Q(k){u[k]!==!0&&(r.enable(k),u[k]=!0)}function wt(k){u[k]!==!1&&(r.disable(k),u[k]=!1)}function Lt(k,dt){return c[k]!==dt?(r.bindFramebuffer(k,dt),c[k]=dt,k===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=dt),k===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=dt),!0):!1}function Tt(k,dt){let gt=f,Et=!1;if(k){gt=d.get(dt),gt===void 0&&(gt=[],d.set(dt,gt));const ht=k.textures;if(gt.length!==ht.length||gt[0]!==r.COLOR_ATTACHMENT0){for(let nt=0,Pt=ht.length;nt<Pt;nt++)gt[nt]=r.COLOR_ATTACHMENT0+nt;gt.length=ht.length,Et=!0}}else gt[0]!==r.BACK&&(gt[0]=r.BACK,Et=!0);Et&&r.drawBuffers(gt)}function ne(k){return p!==k?(r.useProgram(k),p=k,!0):!1}const ue={[wi]:r.FUNC_ADD,[Zp]:r.FUNC_SUBTRACT,[Jp]:r.FUNC_REVERSE_SUBTRACT};ue[Qp]=r.MIN,ue[tm]=r.MAX;const N={[em]:r.ZERO,[Ol]:r.ONE,[nm]:r.SRC_COLOR,[kl]:r.SRC_ALPHA,[lm]:r.SRC_ALPHA_SATURATE,[am]:r.DST_COLOR,[sm]:r.DST_ALPHA,[im]:r.ONE_MINUS_SRC_COLOR,[Bl]:r.ONE_MINUS_SRC_ALPHA,[om]:r.ONE_MINUS_DST_COLOR,[rm]:r.ONE_MINUS_DST_ALPHA,[hm]:r.CONSTANT_COLOR,[cm]:r.ONE_MINUS_CONSTANT_COLOR,[um]:r.CONSTANT_ALPHA,[dm]:r.ONE_MINUS_CONSTANT_ALPHA};function at(k,dt,gt,Et,ht,nt,Pt,Yt,ye,de){if(k===hi){v===!0&&(wt(r.BLEND),v=!1);return}if(v===!1&&(Q(r.BLEND),v=!0),k!==Zd){if(k!==g||de!==M){if((m!==wi||_!==wi)&&(r.blendEquation(r.FUNC_ADD),m=wi,_=wi),de)switch(k){case As:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case to:r.blendFunc(r.ONE,r.ONE);break;case Lc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case As:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case to:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,y=null,A=null,w=null,b.set(0,0,0),T=0,g=k,M=de}return}ht=ht||dt,nt=nt||gt,Pt=Pt||Et,(dt!==m||ht!==_)&&(r.blendEquationSeparate(ue[dt],ue[ht]),m=dt,_=ht),(gt!==x||Et!==y||nt!==A||Pt!==w)&&(r.blendFuncSeparate(N[gt],N[Et],N[nt],N[Pt]),x=gt,y=Et,A=nt,w=Pt),(Yt.equals(b)===!1||ye!==T)&&(r.blendColor(Yt.r,Yt.g,Yt.b,ye),b.copy(Yt),T=ye),g=k,M=!1}function et(k,dt){k.side===Be?wt(r.CULL_FACE):Q(r.CULL_FACE);let gt=k.side===Xe;dt&&(gt=!gt),tt(gt),k.blending===As&&k.transparent===!1?at(hi):at(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);const Et=k.stencilWrite;o.setTest(Et),Et&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ot(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function tt(k){S!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),S=k)}function J(k){k!==Yp?(Q(r.CULL_FACE),k!==C&&(k===Pc?r.cullFace(r.BACK):k===Kp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),C=k}function pt(k){k!==I&&(F&&r.lineWidth(k),I=k)}function ot(k,dt,gt){k?(Q(r.POLYGON_OFFSET_FILL),(U!==dt||B!==gt)&&(r.polygonOffset(dt,gt),U=dt,B=gt)):wt(r.POLYGON_OFFSET_FILL)}function mt(k){k?Q(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function jt(k){k===void 0&&(k=r.TEXTURE0+z-1),K!==k&&(r.activeTexture(k),K=k)}function Xt(k,dt,gt){gt===void 0&&(K===null?gt=r.TEXTURE0+z-1:gt=K);let Et=rt[gt];Et===void 0&&(Et={type:void 0,texture:void 0},rt[gt]=Et),(Et.type!==k||Et.texture!==dt)&&(K!==gt&&(r.activeTexture(gt),K=gt),r.bindTexture(k,dt||Z[k]),Et.type=k,Et.texture=dt)}function P(){const k=rt[K];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{r.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{r.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{r.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{r.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{r.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{r.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{r.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{r.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(k){Wt.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Wt.copy(k))}function kt(k){ee.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function It(k,dt){let gt=h.get(dt);gt===void 0&&(gt=new WeakMap,h.set(dt,gt));let Et=gt.get(k);Et===void 0&&(Et=r.getUniformBlockIndex(dt,k.name),gt.set(k,Et))}function xt(k,dt){const Et=h.get(dt).get(k);l.get(dt)!==Et&&(r.uniformBlockBinding(dt,Et,k.__bindingPointIndex),l.set(dt,Et))}function Zt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},K=null,rt={},c={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,x=null,y=null,_=null,A=null,w=null,b=new Mt(0,0,0),T=0,M=!1,S=null,C=null,I=null,U=null,B=null,Wt.set(0,0,r.canvas.width,r.canvas.height),ee.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:wt,bindFramebuffer:Lt,drawBuffers:Tt,useProgram:ne,setBlending:at,setMaterial:et,setFlipSided:tt,setCullFace:J,setLineWidth:pt,setPolygonOffset:ot,setScissorTest:mt,activeTexture:jt,bindTexture:Xt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Ct,texImage3D:lt,updateUBOMapping:It,uniformBlockBinding:xt,texStorage2D:ft,texStorage3D:Rt,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:Dt,scissor:yt,viewport:kt,reset:Zt}}function fy(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,u=new WeakMap;let c;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return f?new OffscreenCanvas(P,E):Vr("canvas")}function v(P,E,G){let $=1;const st=Xt(P);if((st.width>G||st.height>G)&&($=G/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor($*st.width),Dt=Math.floor($*st.height);c===void 0&&(c=p(j,Dt));const ft=E?p(j,Dt):c;return ft.width=j,ft.height=Dt,ft.getContext("2d").drawImage(P,0,0,j,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+Dt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){r.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,E,G,$,st=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=E;if(E===r.RED&&(G===r.FLOAT&&(j=r.R32F),G===r.HALF_FLOAT&&(j=r.R16F),G===r.UNSIGNED_BYTE&&(j=r.R8)),E===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.R8UI),G===r.UNSIGNED_SHORT&&(j=r.R16UI),G===r.UNSIGNED_INT&&(j=r.R32UI),G===r.BYTE&&(j=r.R8I),G===r.SHORT&&(j=r.R16I),G===r.INT&&(j=r.R32I)),E===r.RG&&(G===r.FLOAT&&(j=r.RG32F),G===r.HALF_FLOAT&&(j=r.RG16F),G===r.UNSIGNED_BYTE&&(j=r.RG8)),E===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.RG8UI),G===r.UNSIGNED_SHORT&&(j=r.RG16UI),G===r.UNSIGNED_INT&&(j=r.RG32UI),G===r.BYTE&&(j=r.RG8I),G===r.SHORT&&(j=r.RG16I),G===r.INT&&(j=r.RG32I)),E===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.RGB8UI),G===r.UNSIGNED_SHORT&&(j=r.RGB16UI),G===r.UNSIGNED_INT&&(j=r.RGB32UI),G===r.BYTE&&(j=r.RGB8I),G===r.SHORT&&(j=r.RGB16I),G===r.INT&&(j=r.RGB32I)),E===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),G===r.UNSIGNED_INT&&(j=r.RGBA32UI),G===r.BYTE&&(j=r.RGBA8I),G===r.SHORT&&(j=r.RGBA16I),G===r.INT&&(j=r.RGBA32I)),E===r.RGB&&(G===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),E===r.RGBA){const Dt=st?no:le.getTransfer($);G===r.FLOAT&&(j=r.RGBA32F),G===r.HALF_FLOAT&&(j=r.RGBA16F),G===r.UNSIGNED_BYTE&&(j=Dt===fe?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(P,E){let G;return P?E===null||E===ji||E===Fr?G=r.DEPTH24_STENCIL8:E===Cn?G=r.DEPTH32F_STENCIL8:E===zr&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===Fr?G=r.DEPTH_COMPONENT24:E===Cn?G=r.DEPTH_COMPONENT32F:E===zr&&(G=r.DEPTH_COMPONENT16),G}function A(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==Le?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){const E=P.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&u.delete(E)}function b(P){const E=P.target;E.removeEventListener("dispose",b),S(E)}function T(P){const E=n.get(P);if(E.__webglInit===void 0)return;const G=P.source,$=d.get(G);if($){const st=$[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(P),Object.keys($).length===0&&d.delete(G)}n.remove(P)}function M(P){const E=n.get(P);r.deleteTexture(E.__webglTexture);const G=P.source,$=d.get(G);delete $[E.__cacheKey],a.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let st=0;st<E.__webglFramebuffer[$].length;st++)r.deleteFramebuffer(E.__webglFramebuffer[$][st]);else r.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)r.deleteFramebuffer(E.__webglFramebuffer[$]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=P.textures;for(let $=0,st=G.length;$<st;$++){const j=n.get(G[$]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(P)}let C=0;function I(){C=0}function U(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function B(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function z(P,E){const G=n.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+E)}function F(P,E){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+E)}function W(P,E){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,E);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+E)}function O(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+E)}const K={[di]:r.REPEAT,[Ti]:r.CLAMP_TO_EDGE,[eo]:r.MIRRORED_REPEAT},rt={[nn]:r.NEAREST,[of]:r.NEAREST_MIPMAP_NEAREST,[xr]:r.NEAREST_MIPMAP_LINEAR,[Le]:r.LINEAR,[Ga]:r.LINEAR_MIPMAP_NEAREST,[Mn]:r.LINEAR_MIPMAP_LINEAR},ut={[Mm]:r.NEVER,[Am]:r.ALWAYS,[wm]:r.LESS,[vf]:r.LEQUAL,[Sm]:r.EQUAL,[Em]:r.GEQUAL,[bm]:r.GREATER,[Tm]:r.NOTEQUAL};function Nt(P,E){if(E.type===Cn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Le||E.magFilter===Ga||E.magFilter===xr||E.magFilter===Mn||E.minFilter===Le||E.minFilter===Ga||E.minFilter===xr||E.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,K[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,K[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,K[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,rt[E.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==xr&&E.minFilter!==Mn||E.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));const $=E.source;let st=d.get($);st===void 0&&(st={},d.set($,st));const j=B(E);if(j!==P.__cacheKey){st[j]===void 0&&(st[j]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[j].usedTimes++;const Dt=st[P.__cacheKey];Dt!==void 0&&(st[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&M(E)),P.__cacheKey=j,P.__webglTexture=st[j].texture}return G}function ee(P,E,G){return Math.floor(Math.floor(P/G)/E)}function Kt(P,E,G,$){const j=P.updateRanges;if(j.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,G,$,E.data);else{j.sort((lt,yt)=>lt.start-yt.start);let Dt=0;for(let lt=1;lt<j.length;lt++){const yt=j[Dt],kt=j[lt],It=yt.start+yt.count,xt=ee(kt.start,E.width,4),Zt=ee(yt.start,E.width,4);kt.start<=It+1&&xt===Zt&&ee(kt.start+kt.count-1,E.width,4)===xt?yt.count=Math.max(yt.count,kt.start+kt.count-yt.start):(++Dt,j[Dt]=kt)}j.length=Dt+1;const ft=r.getParameter(r.UNPACK_ROW_LENGTH),Rt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ct=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let lt=0,yt=j.length;lt<yt;lt++){const kt=j[lt],It=Math.floor(kt.start/4),xt=Math.ceil(kt.count/4),Zt=It%E.width,k=Math.floor(It/E.width),dt=xt,gt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Zt),r.pixelStorei(r.UNPACK_SKIP_ROWS,k),e.texSubImage2D(r.TEXTURE_2D,0,Zt,k,dt,gt,G,$,E.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ft),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Rt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ct)}}function Z(P,E,G){let $=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=r.TEXTURE_3D);const st=Wt(P,E),j=E.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+G);const Dt=n.get(j);if(j.version!==Dt.__version||st===!0){e.activeTexture(r.TEXTURE0+G);const ft=le.getPrimaries(le.workingColorSpace),Rt=E.colorSpace===Si?null:le.getPrimaries(E.colorSpace),Ct=E.colorSpace===Si||ft===Rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let lt=v(E.image,!1,i.maxTextureSize);lt=jt(E,lt);const yt=s.convert(E.format,E.colorSpace),kt=s.convert(E.type);let It=y(E.internalFormat,yt,kt,E.colorSpace,E.isVideoTexture);Nt($,E);let xt;const Zt=E.mipmaps,k=E.isVideoTexture!==!0,dt=Dt.__version===void 0||st===!0,gt=j.dataReady,Et=A(E,lt);if(E.isDepthTexture)It=_(E.format===kr,E.type),dt&&(k?e.texStorage2D(r.TEXTURE_2D,1,It,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,It,lt.width,lt.height,0,yt,kt,null));else if(E.isDataTexture)if(Zt.length>0){k&&dt&&e.texStorage2D(r.TEXTURE_2D,Et,It,Zt[0].width,Zt[0].height);for(let ht=0,nt=Zt.length;ht<nt;ht++)xt=Zt[ht],k?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,xt.width,xt.height,yt,kt,xt.data):e.texImage2D(r.TEXTURE_2D,ht,It,xt.width,xt.height,0,yt,kt,xt.data);E.generateMipmaps=!1}else k?(dt&&e.texStorage2D(r.TEXTURE_2D,Et,It,lt.width,lt.height),gt&&Kt(E,lt,yt,kt)):e.texImage2D(r.TEXTURE_2D,0,It,lt.width,lt.height,0,yt,kt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,It,Zt[0].width,Zt[0].height,lt.depth);for(let ht=0,nt=Zt.length;ht<nt;ht++)if(xt=Zt[ht],E.format!==Je)if(yt!==null)if(k){if(gt)if(E.layerUpdates.size>0){const Pt=Cu(xt.width,xt.height,E.format,E.type);for(const Yt of E.layerUpdates){const ye=xt.data.subarray(Yt*Pt/xt.data.BYTES_PER_ELEMENT,(Yt+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,Yt,xt.width,xt.height,1,yt,ye)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,lt.depth,yt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ht,It,xt.width,xt.height,lt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?gt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,lt.depth,yt,kt,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ht,It,xt.width,xt.height,lt.depth,0,yt,kt,xt.data)}else{k&&dt&&e.texStorage2D(r.TEXTURE_2D,Et,It,Zt[0].width,Zt[0].height);for(let ht=0,nt=Zt.length;ht<nt;ht++)xt=Zt[ht],E.format!==Je?yt!==null?k?gt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ht,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,ht,It,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,xt.width,xt.height,yt,kt,xt.data):e.texImage2D(r.TEXTURE_2D,ht,It,xt.width,xt.height,0,yt,kt,xt.data)}else if(E.isDataArrayTexture)if(k){if(dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,It,lt.width,lt.height,lt.depth),gt)if(E.layerUpdates.size>0){const ht=Cu(lt.width,lt.height,E.format,E.type);for(const nt of E.layerUpdates){const Pt=lt.data.subarray(nt*ht/lt.data.BYTES_PER_ELEMENT,(nt+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,yt,kt,Pt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,It,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(E.isData3DTexture)k?(dt&&e.texStorage3D(r.TEXTURE_3D,Et,It,lt.width,lt.height,lt.depth),gt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,kt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,It,lt.width,lt.height,lt.depth,0,yt,kt,lt.data);else if(E.isFramebufferTexture){if(dt)if(k)e.texStorage2D(r.TEXTURE_2D,Et,It,lt.width,lt.height);else{let ht=lt.width,nt=lt.height;for(let Pt=0;Pt<Et;Pt++)e.texImage2D(r.TEXTURE_2D,Pt,It,ht,nt,0,yt,kt,null),ht>>=1,nt>>=1}}else if(Zt.length>0){if(k&&dt){const ht=Xt(Zt[0]);e.texStorage2D(r.TEXTURE_2D,Et,It,ht.width,ht.height)}for(let ht=0,nt=Zt.length;ht<nt;ht++)xt=Zt[ht],k?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,yt,kt,xt):e.texImage2D(r.TEXTURE_2D,ht,It,yt,kt,xt);E.generateMipmaps=!1}else if(k){if(dt){const ht=Xt(lt);e.texStorage2D(r.TEXTURE_2D,Et,It,ht.width,ht.height)}gt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,kt,lt)}else e.texImage2D(r.TEXTURE_2D,0,It,yt,kt,lt);g(E)&&m($),Dt.__version=j.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,G){if(E.image.length!==6)return;const $=Wt(P,E),st=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const j=n.get(st);if(st.version!==j.__version||$===!0){e.activeTexture(r.TEXTURE0+G);const Dt=le.getPrimaries(le.workingColorSpace),ft=E.colorSpace===Si?null:le.getPrimaries(E.colorSpace),Rt=E.colorSpace===Si||Dt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let nt=0;nt<6;nt++)!Ct&&!lt?yt[nt]=v(E.image[nt],!0,i.maxCubemapSize):yt[nt]=lt?E.image[nt].image:E.image[nt],yt[nt]=jt(E,yt[nt]);const kt=yt[0],It=s.convert(E.format,E.colorSpace),xt=s.convert(E.type),Zt=y(E.internalFormat,It,xt,E.colorSpace),k=E.isVideoTexture!==!0,dt=j.__version===void 0||$===!0,gt=st.dataReady;let Et=A(E,kt);Nt(r.TEXTURE_CUBE_MAP,E);let ht;if(Ct){k&&dt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Zt,kt.width,kt.height);for(let nt=0;nt<6;nt++){ht=yt[nt].mipmaps;for(let Pt=0;Pt<ht.length;Pt++){const Yt=ht[Pt];E.format!==Je?It!==null?k?gt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,0,0,Yt.width,Yt.height,It,Yt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,Zt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,0,0,Yt.width,Yt.height,It,xt,Yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,Zt,Yt.width,Yt.height,0,It,xt,Yt.data)}}}else{if(ht=E.mipmaps,k&&dt){ht.length>0&&Et++;const nt=Xt(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,yt[nt].width,yt[nt].height,It,xt,yt[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,yt[nt].width,yt[nt].height,0,It,xt,yt[nt].data);for(let Pt=0;Pt<ht.length;Pt++){const ye=ht[Pt].image[nt].image;k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,0,0,ye.width,ye.height,It,xt,ye.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,Zt,ye.width,ye.height,0,It,xt,ye.data)}}else{k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,It,xt,yt[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,It,xt,yt[nt]);for(let Pt=0;Pt<ht.length;Pt++){const Yt=ht[Pt];k?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,0,0,It,xt,Yt.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,Zt,It,xt,Yt.image[nt])}}}g(E)&&m(r.TEXTURE_CUBE_MAP),j.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function wt(P,E,G,$,st,j){const Dt=s.convert(G.format,G.colorSpace),ft=s.convert(G.type),Rt=y(G.internalFormat,Dt,ft,G.colorSpace),Ct=n.get(E),lt=n.get(G);if(lt.__renderTarget=E,!Ct.__hasExternalTextures){const yt=Math.max(1,E.width>>j),kt=Math.max(1,E.height>>j);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,j,Rt,yt,kt,E.depth,0,Dt,ft,null):e.texImage2D(st,j,Rt,yt,kt,0,Dt,ft,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),ot(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,st,lt.__webglTexture,0,pt(E)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,st,lt.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(P,E,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){const $=E.depthTexture,st=$&&$.isDepthTexture?$.type:null,j=_(E.stencilBuffer,st),Dt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=pt(E);ot(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,j,E.width,E.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,j,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,j,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Dt,r.RENDERBUFFER,P)}else{const $=E.textures;for(let st=0;st<$.length;st++){const j=$[st],Dt=s.convert(j.format,j.colorSpace),ft=s.convert(j.type),Rt=y(j.internalFormat,Dt,ft,j.colorSpace),Ct=pt(E);G&&ot(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,Rt,E.width,E.height):ot(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct,Rt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Rt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Tt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(E.depthTexture);$.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const st=$.__webglTexture,j=pt(E);if(E.depthTexture.format===Or)ot(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0);else if(E.depthTexture.format===kr)ot(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ne(P){const E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=$}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?Tt(E.__webglFramebuffer[0],P):Tt(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=r.createRenderbuffer(),Lt(E.__webglDepthbuffer[$],P,!1);else{const st=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,j)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Lt(E.__webglDepthbuffer,P,!1);else{const st=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,j)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ue(P,E,G){const $=n.get(P);E!==void 0&&wt($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&ne(P)}function N(P){const E=P.texture,G=n.get(P),$=n.get(E);P.addEventListener("dispose",b);const st=P.textures,j=P.isWebGLCubeRenderTarget===!0,Dt=st.length>1;if(Dt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=E.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let Rt=0;Rt<E.mipmaps.length;Rt++)G.__webglFramebuffer[ft][Rt]=r.createFramebuffer()}else G.__webglFramebuffer[ft]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)G.__webglFramebuffer[ft]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Dt)for(let ft=0,Rt=st.length;ft<Rt;ft++){const Ct=n.get(st[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&ot(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){const Rt=st[ft];G.__webglColorRenderbuffer[ft]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const Ct=s.convert(Rt.format,Rt.colorSpace),lt=s.convert(Rt.type),yt=y(Rt.internalFormat,Ct,lt,Rt.colorSpace,P.isXRRenderTarget===!0),kt=pt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,kt,yt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Nt(r.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)wt(G.__webglFramebuffer[ft][Rt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt);else wt(G.__webglFramebuffer[ft],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(E)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,Rt=st.length;ft<Rt;ft++){const Ct=st[ft],lt=n.get(Ct);let yt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),Nt(yt,Ct),wt(G.__webglFramebuffer,P,Ct,r.COLOR_ATTACHMENT0+ft,yt,0),g(Ct)&&m(yt)}e.unbindTexture()}else{let ft=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,$.__webglTexture),Nt(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)wt(G.__webglFramebuffer[Rt],P,E,r.COLOR_ATTACHMENT0,ft,Rt);else wt(G.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,ft,0);g(E)&&m(ft),e.unbindTexture()}P.depthBuffer&&ne(P)}function at(P){const E=P.textures;for(let G=0,$=E.length;G<$;G++){const st=E[G];if(g(st)){const j=x(P),Dt=n.get(st).__webglTexture;e.bindTexture(j,Dt),m(j),e.unbindTexture()}}}const et=[],tt=[];function J(P){if(P.samples>0){if(ot(P)===!1){const E=P.textures,G=P.width,$=P.height;let st=r.COLOR_BUFFER_BIT;const j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=n.get(P),ft=E.length>1;if(ft)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Rt=P.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),ft){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const lt=n.get(E[Ct]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,lt,0)}r.blitFramebuffer(0,0,G,$,0,0,G,$,st,r.NEAREST),l===!0&&(et.length=0,tt.length=0,et.push(r.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(et.push(j),tt.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,tt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const lt=n.get(E[Ct]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function pt(P){return Math.min(i.maxSamples,P.samples)}function ot(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(P){const E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function jt(P,E){const G=P.colorSpace,$=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==sn&&G!==Si&&(le.getTransfer(G)===fe?($!==Je||st!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=O,this.rebindTextures=ue,this.setupRenderTarget=N,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ot}function py(r,t){function e(n,i=Si){let s;const a=le.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===qh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===$h)return r.UNSIGNED_SHORT_5_5_5_1;if(n===cf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===lf)return r.BYTE;if(n===hf)return r.SHORT;if(n===zr)return r.UNSIGNED_SHORT;if(n===Xh)return r.INT;if(n===ji)return r.UNSIGNED_INT;if(n===Cn)return r.FLOAT;if(n===on)return r.HALF_FLOAT;if(n===df)return r.ALPHA;if(n===ff)return r.RGB;if(n===Je)return r.RGBA;if(n===Or)return r.DEPTH_COMPONENT;if(n===kr)return r.DEPTH_STENCIL;if(n===jh)return r.RED;if(n===Yh)return r.RED_INTEGER;if(n===pf)return r.RG;if(n===Kh)return r.RG_INTEGER;if(n===Zh)return r.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===$a)if(a===fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Zl||n===Jl||n===Ql)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===eh||n===nh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===th||n===eh)return a===fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===hh||n===ch||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ih)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ch)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ph)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gh)return a===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vh||n===xh||n===_h)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===vh)return a===fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_h)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yh||n===Mh||n===wh||n===Sh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===yh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`;class vy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Uf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xy extends js{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new vy,m={},x=e.getContextAttributes();let y=null,_=null;const A=[],w=[],b=new it;let T=null;const M=new Ge;M.viewport=new ie;const S=new Ge;S.viewport=new ie;const C=[M,S],I=new Cg;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=A[Z];return Q===void 0&&(Q=new $o,A[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=A[Z];return Q===void 0&&(Q=new $o,A[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=A[Z];return Q===void 0&&(Q=new $o,A[Z]=Q),Q.getHandSpace()};function z(Z){const Q=w.indexOf(Z.inputSource);if(Q===-1)return;const wt=A[Q];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,h||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",W);for(let Z=0;Z<A.length;Z++){const Q=w[Z];Q!==null&&(w[Z]=null,A[Z].disconnect(Q))}U=null,B=null,g.reset();for(const Z in m)delete m[Z];t.setRenderTarget(y),f=null,d=null,c=null,i=null,_=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(i,e)),c},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",F),i.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,Tt=null;x.depth&&(Tt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?kr:Or,Lt=x.stencil?Fr:ji);const ne={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(ne),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new qe(d.textureWidth,d.textureHeight,{format:Je,type:Dn,depthTexture:new Nf(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qe(f.framebufferWidth,f.framebufferHeight,{format:Je,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Z){for(let Q=0;Q<Z.removed.length;Q++){const wt=Z.removed[Q],Lt=w.indexOf(wt);Lt>=0&&(w[Lt]=null,A[Lt].disconnect(wt))}for(let Q=0;Q<Z.added.length;Q++){const wt=Z.added[Q];let Lt=w.indexOf(wt);if(Lt===-1){for(let ne=0;ne<A.length;ne++)if(ne>=w.length){w.push(wt),Lt=ne;break}else if(w[ne]===null){w[ne]=wt,Lt=ne;break}if(Lt===-1)break}const Tt=A[Lt];Tt&&Tt.connect(wt)}}const O=new D,K=new D;function rt(Z,Q,wt){O.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(wt.matrixWorld);const Lt=O.distanceTo(K),Tt=Q.projectionMatrix.elements,ne=wt.projectionMatrix.elements,ue=Tt[14]/(Tt[10]-1),N=Tt[14]/(Tt[10]+1),at=(Tt[9]+1)/Tt[5],et=(Tt[9]-1)/Tt[5],tt=(Tt[8]-1)/Tt[0],J=(ne[8]+1)/ne[0],pt=ue*tt,ot=ue*J,mt=Lt/(-tt+J),jt=mt*-tt;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(jt),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Tt[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Xt=ue+mt,P=N+mt,E=pt-jt,G=ot+(Lt-jt),$=at*N/P*Xt,st=et*N/P*Xt;Z.projectionMatrix.makePerspective(E,G,$,st,Xt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ut(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let Q=Z.near,wt=Z.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),I.near=S.near=M.near=Q,I.far=S.far=M.far=wt,(U!==I.near||B!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=Z.layers.mask|6,M.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const Lt=Z.parent,Tt=I.cameras;ut(I,Lt);for(let ne=0;ne<Tt.length;ne++)ut(Tt[ne],Lt);Tt.length===2?rt(I,M,S):I.projectionMatrix.copy(M.projectionMatrix),Nt(Z,I,Lt)};function Nt(Z,Q,wt){wt===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Z){return m[Z]};let Wt=null;function ee(Z,Q){if(u=Q.getViewerPose(h||a),p=Q,u!==null){const wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Lt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,Lt=!0);for(let N=0;N<wt.length;N++){const at=wt[N];let et=null;if(f!==null)et=f.getViewport(at);else{const J=c.getViewSubImage(d,at);et=J.viewport,N===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let tt=C[N];tt===void 0&&(tt=new Ge,tt.layers.enable(N),tt.viewport=new ie,C[N]=tt),tt.matrix.fromArray(at.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(at.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(et.x,et.y,et.width,et.height),N===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Lt===!0&&I.cameras.push(tt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){c=n.getBinding();const N=c.getDepthInformation(wt[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),c=n.getBinding();for(let N=0;N<wt.length;N++){const at=wt[N].camera;if(at){let et=m[at];et||(et=new Uf,m[at]=et);const tt=c.getCameraImage(at);et.sourceTexture=tt}}}}for(let wt=0;wt<A.length;wt++){const Lt=w[wt],Tt=A[wt];Lt!==null&&Tt!==void 0&&Tt.update(Lt,Q,h||a)}Wt&&Wt(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}const Kt=new Yf;Kt.setAnimationLoop(ee),this.setAnimationLoop=function(Z){Wt=Z},this.dispose=function(){}}}const Oi=new $n,_y=new Vt;function yy(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Tf(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),c(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,y):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,Oi.copy(_),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Oi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function My(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function h(x,y){let _=i[x.id];_===void 0&&(p(x),_=u(x),i[x.id]=_,x.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(x,A);const w=t.render.frame;s[x.id]!==w&&(d(x),s[x.id]=w)}function u(x){const y=c();x.__bindingPointIndex=y;const _=r.createBuffer(),A=x.__size,w=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,A,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function c(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],_=x.uniforms,A=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let w=0,b=_.length;w<b;w++){const T=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,S=T.length;M<S;M++){const C=T[M];if(f(C,w,M,A)===!0){const I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let z=0;z<U.length;z++){const F=U[z],W=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,I+B,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,B),B+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,y,_,A){const w=x.value,b=y+"_"+_;if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:A[b]=w.clone(),!0;{const T=A[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return A[b]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(x){const y=x.uniforms;let _=0;const A=16;for(let b=0,T=y.length;b<T;b++){const M=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,C=M.length;S<C;S++){const I=M[S],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,z=U.length;B<z;B++){const F=U[B],W=v(F),O=_%A,K=O%W.boundary,rt=O+K;_+=K,rt!==0&&A-rt<W.storage&&(_+=A-rt),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=W.storage}}}const w=_%A;return w>0&&(_+=A-w),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const x in i)r.deleteBuffer(i[x]);a=[],i={},s={}}return{bind:l,update:h,dispose:m}}class wy{constructor(t={}){const{canvas:e=Xm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=Ae;let w=0,b=0,T=null,M=-1,S=null;const C=new ie,I=new ie;let U=null;const B=new Mt(0);let z=0,F=e.width,W=e.height,O=1,K=null,rt=null;const ut=new ie(0,0,F,W),Nt=new ie(0,0,F,W);let Wt=!1;const ee=new ec;let Kt=!1,Z=!1;const Q=new Vt,wt=new D,Lt=new ie,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function ue(){return T===null?O:1}let N=n;function at(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gh}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ht,!1),N===null){const H="webgl2";if(N=at(H,R),N===null)throw at(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let et,tt,J,pt,ot,mt,jt,Xt,P,E,G,$,st,j,Dt,ft,Rt,Ct,lt,yt,kt,It,xt,Zt;function k(){et=new D_(N),et.init(),It=new py(N,et),tt=new T_(N,et,t,It),J=new dy(N,et),tt.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),pt=new U_(N),ot=new Q1,mt=new fy(N,et,J,ot,tt,It,pt),jt=new A_(_),Xt=new L_(_),P=new Hg(N),xt=new S_(N,P),E=new I_(N,P,pt,xt),G=new F_(N,E,P,pt),lt=new z_(N,tt,mt),ft=new E_(ot),$=new J1(_,jt,Xt,et,tt,xt,ft),st=new yy(_,ot),j=new ey,Dt=new oy(et),Ct=new w_(_,jt,Xt,J,G,f,l),Rt=new cy(_,G,tt),Zt=new My(N,pt,tt,J),yt=new b_(N,et,pt),kt=new N_(N,et,pt),pt.programs=$.programs,_.capabilities=tt,_.extensions=et,_.properties=ot,_.renderLists=j,_.shadowMap=Rt,_.state=J,_.info=pt}k();const dt=new xy(_,N);this.xr=dt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(F,W,!1))},this.getSize=function(R){return R.set(F,W)},this.setSize=function(R,H,X=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,W=H,e.width=Math.floor(R*O),e.height=Math.floor(H*O),X===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(F*O,W*O).floor()},this.setDrawingBufferSize=function(R,H,X){F=R,W=H,O=X,e.width=Math.floor(R*X),e.height=Math.floor(H*X),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ut)},this.setViewport=function(R,H,X,q){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,H,X,q),J.viewport(C.copy(ut).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(Nt)},this.setScissor=function(R,H,X,q){R.isVector4?Nt.set(R.x,R.y,R.z,R.w):Nt.set(R,H,X,q),J.scissor(I.copy(Nt).multiplyScalar(O).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(R){J.setScissorTest(Wt=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,X=!0){let q=0;if(R){let V=!1;if(T!==null){const ct=T.texture.format;V=ct===Zh||ct===Kh||ct===Yh}if(V){const ct=T.texture.type,_t=ct===Dn||ct===ji||ct===zr||ct===Fr||ct===qh||ct===$h,At=Ct.getClearColor(),bt=Ct.getClearAlpha(),Ft=At.r,Bt=At.g,Ut=At.b;_t?(p[0]=Ft,p[1]=Bt,p[2]=Ut,p[3]=bt,N.clearBufferuiv(N.COLOR,0,p)):(v[0]=Ft,v[1]=Bt,v[2]=Ut,v[3]=bt,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}H&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ct.dispose(),j.dispose(),Dt.dispose(),ot.dispose(),jt.dispose(),Xt.dispose(),G.dispose(),xt.dispose(),Zt.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Un),dt.removeEventListener("sessionend",Mc),Li.stop()};function gt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=pt.autoReset,H=Rt.enabled,X=Rt.autoUpdate,q=Rt.needsUpdate,V=Rt.type;k(),pt.autoReset=R,Rt.enabled=H,Rt.autoUpdate=X,Rt.needsUpdate=q,Rt.type=V}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){const H=R.target;H.removeEventListener("dispose",nt),Pt(H)}function Pt(R){Yt(R),ot.remove(R)}function Yt(R){const H=ot.get(R).programs;H!==void 0&&(H.forEach(function(X){$.releaseProgram(X)}),R.isShaderMaterial&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,X,q,V,ct){H===null&&(H=Tt);const _t=V.isMesh&&V.matrixWorld.determinant()<0,At=Op(R,H,X,q,V);J.setMaterial(q,_t);let bt=X.index,Ft=1;if(q.wireframe===!0){if(bt=E.getWireframeAttribute(X),bt===void 0)return;Ft=2}const Bt=X.drawRange,Ut=X.attributes.position;let ae=Bt.start*Ft,ve=(Bt.start+Bt.count)*Ft;ct!==null&&(ae=Math.max(ae,ct.start*Ft),ve=Math.min(ve,(ct.start+ct.count)*Ft)),bt!==null?(ae=Math.max(ae,0),ve=Math.min(ve,bt.count)):Ut!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,Ut.count));const Ce=ve-ae;if(Ce<0||Ce===1/0)return;xt.setup(V,q,At,X,bt);let Me,xe=yt;if(bt!==null&&(Me=P.get(bt),xe=kt,xe.setIndex(Me)),V.isMesh)q.wireframe===!0?(J.setLineWidth(q.wireframeLinewidth*ue()),xe.setMode(N.LINES)):xe.setMode(N.TRIANGLES);else if(V.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),J.setLineWidth(zt*ue()),V.isLineSegments?xe.setMode(N.LINES):V.isLineLoop?xe.setMode(N.LINE_LOOP):xe.setMode(N.LINE_STRIP)}else V.isPoints?xe.setMode(N.POINTS):V.isSprite&&xe.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const zt=V._multiDrawStarts,Te=V._multiDrawCounts,he=V._multiDrawCount,ln=bt?P.get(bt).bytesPerElement:1,Qi=ot.get(q).currentProgram.getUniforms();for(let hn=0;hn<he;hn++)Qi.setValue(N,"_gl_DrawID",hn),xe.render(zt[hn]/ln,Te[hn])}else if(V.isInstancedMesh)xe.renderInstances(ae,Ce,V.count);else if(X.isInstancedBufferGeometry){const zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,zt);xe.renderInstances(ae,Ce,Te)}else xe.render(ae,Ce)};function ye(R,H,X){R.transparent===!0&&R.side===Be&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,na(R,H,X),R.side=Xn,R.needsUpdate=!0,na(R,H,X),R.side=Be):na(R,H,X)}this.compile=function(R,H,X=null){X===null&&(X=R),m=Dt.get(X),m.init(H),y.push(m),X.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),R!==X&&R.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const q=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ct=V.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const At=ct[_t];ye(At,X,V),q.add(At)}else ye(ct,X,V),q.add(ct)}),m=y.pop(),q},this.compileAsync=function(R,H,X=null){const q=this.compile(R,H,X);return new Promise(V=>{function ct(){if(q.forEach(function(_t){ot.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){V(R);return}setTimeout(ct,10)}et.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let de=null;function Jn(R){de&&de(R)}function Un(){Li.stop()}function Mc(){Li.start()}const Li=new Yf;Li.setAnimationLoop(Jn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(R){de=R,dt.setAnimationLoop(R),R===null?Li.stop():Li.start()},dt.addEventListener("sessionstart",Un),dt.addEventListener("sessionend",Mc),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,T),m=Dt.get(R,y.length),m.init(H),y.push(m),Q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ee.setFromProjectionMatrix(Q,Vn,H.reversedDepth),Z=this.localClippingEnabled,Kt=ft.init(this.clippingPlanes,Z),g=j.get(R,x.length),g.init(),x.push(g),dt.enabled===!0&&dt.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&bo(ct,H,-1/0,_.sortObjects)}bo(R,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(K,rt),ne=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ne&&Ct.addToRenderList(g,R),this.info.render.frame++,Kt===!0&&ft.beginShadows();const X=m.state.shadowsArray;Rt.render(X,R,H),Kt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){const ct=H.cameras;if(V.length>0)for(let _t=0,At=ct.length;_t<At;_t++){const bt=ct[_t];Sc(q,V,R,bt)}ne&&Ct.render(R);for(let _t=0,At=ct.length;_t<At;_t++){const bt=ct[_t];wc(g,R,bt,bt.viewport)}}else V.length>0&&Sc(q,V,R,H),ne&&Ct.render(R),wc(g,R,H);T!==null&&b===0&&(mt.updateMultisampleRenderTarget(T),mt.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(_,R,H),xt.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],Kt===!0&&ft.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function bo(R,H,X,q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ee.intersectsSprite(R)){q&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);const _t=G.update(R),At=R.material;At.visible&&g.push(R,_t,At,X,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ee.intersectsObject(R))){const _t=G.update(R),At=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Lt.copy(_t.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(At)){const bt=_t.groups;for(let Ft=0,Bt=bt.length;Ft<Bt;Ft++){const Ut=bt[Ft],ae=At[Ut.materialIndex];ae&&ae.visible&&g.push(R,_t,ae,X,Lt.z,Ut)}}else At.visible&&g.push(R,_t,At,X,Lt.z,null)}}const ct=R.children;for(let _t=0,At=ct.length;_t<At;_t++)bo(ct[_t],H,X,q)}function wc(R,H,X,q){const V=R.opaque,ct=R.transmissive,_t=R.transparent;m.setupLightsView(X),Kt===!0&&ft.setGlobalState(_.clippingPlanes,X),q&&J.viewport(C.copy(q)),V.length>0&&ea(V,H,X),ct.length>0&&ea(ct,H,X),_t.length>0&&ea(_t,H,X),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Sc(R,H,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new qe(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?on:Dn,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ct=m.state.transmissionRenderTarget[q.id],_t=q.viewport||C;ct.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const At=_.getRenderTarget(),bt=_.getActiveCubeFace(),Ft=_.getActiveMipmapLevel();_.setRenderTarget(ct),_.getClearColor(B),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),ne&&Ct.render(X);const Bt=_.toneMapping;_.toneMapping=Ai;const Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),Kt===!0&&ft.setGlobalState(_.clippingPlanes,q),ea(R,X,q),mt.updateMultisampleRenderTarget(ct),mt.updateRenderTargetMipmap(ct),et.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ve=0,Ce=H.length;ve<Ce;ve++){const Me=H[ve],xe=Me.object,zt=Me.geometry,Te=Me.material,he=Me.group;if(Te.side===Be&&xe.layers.test(q.layers)){const ln=Te.side;Te.side=Xe,Te.needsUpdate=!0,bc(xe,X,q,zt,Te,he),Te.side=ln,Te.needsUpdate=!0,ae=!0}}ae===!0&&(mt.updateMultisampleRenderTarget(ct),mt.updateRenderTargetMipmap(ct))}_.setRenderTarget(At,bt,Ft),_.setClearColor(B,z),Ut!==void 0&&(q.viewport=Ut),_.toneMapping=Bt}function ea(R,H,X){const q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ct=R.length;V<ct;V++){const _t=R[V],At=_t.object,bt=_t.geometry,Ft=_t.group;let Bt=_t.material;Bt.allowOverride===!0&&q!==null&&(Bt=q),At.layers.test(X.layers)&&bc(At,H,X,bt,Bt,Ft)}}function bc(R,H,X,q,V,ct){R.onBeforeRender(_,H,X,q,V,ct),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(_,H,X,q,R,ct),V.transparent===!0&&V.side===Be&&V.forceSinglePass===!1?(V.side=Xe,V.needsUpdate=!0,_.renderBufferDirect(X,H,q,V,R,ct),V.side=Xn,V.needsUpdate=!0,_.renderBufferDirect(X,H,q,V,R,ct),V.side=Be):_.renderBufferDirect(X,H,q,V,R,ct),R.onAfterRender(_,H,X,q,V,ct)}function na(R,H,X){H.isScene!==!0&&(H=Tt);const q=ot.get(R),V=m.state.lights,ct=m.state.shadowsArray,_t=V.state.version,At=$.getParameters(R,V.state,ct,H,X),bt=$.getProgramCacheKey(At);let Ft=q.programs;q.environment=R.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(R.isMeshStandardMaterial?Xt:jt).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ft===void 0&&(R.addEventListener("dispose",nt),Ft=new Map,q.programs=Ft);let Bt=Ft.get(bt);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===_t)return Ec(R,At),Bt}else At.uniforms=$.getUniforms(R),R.onBeforeCompile(At,_),Bt=$.acquireProgram(At,bt),Ft.set(bt,Bt),q.uniforms=At.uniforms;const Ut=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=ft.uniform),Ec(R,At),q.needsLights=Bp(R),q.lightsStateVersion=_t,q.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function Tc(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=ja.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ec(R,H){const X=ot.get(R);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function Op(R,H,X,q,V){H.isScene!==!0&&(H=Tt),mt.resetTextureUnits();const ct=H.fog,_t=q.isMeshStandardMaterial?H.environment:null,At=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:sn,bt=(q.isMeshStandardMaterial?Xt:jt).get(q.envMap||_t),Ft=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Bt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color;let Ce=Ai;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ce=_.toneMapping);const Me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=Me!==void 0?Me.length:0,zt=ot.get(q),Te=m.state.lights;if(Kt===!0&&(Z===!0||R!==S)){const $e=R===S&&q.id===M;ft.setState(q,R,$e)}let he=!1;q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Te.state.version||zt.outputColorSpace!==At||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==bt||q.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ft.numPlanes||zt.numIntersection!==ft.numIntersection)||zt.vertexAlphas!==Ft||zt.vertexTangents!==Bt||zt.morphTargets!==Ut||zt.morphNormals!==ae||zt.morphColors!==ve||zt.toneMapping!==Ce||zt.morphTargetsCount!==xe)&&(he=!0):(he=!0,zt.__version=q.version);let ln=zt.currentProgram;he===!0&&(ln=na(q,H,V));let Qi=!1,hn=!1,tr=!1;const Ee=ln.getUniforms(),mn=zt.uniforms;if(J.useProgram(ln.program)&&(Qi=!0,hn=!0,tr=!0),q.id!==M&&(M=q.id,hn=!0),Qi||S!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ee.setValue(N,"projectionMatrix",R.projectionMatrix),Ee.setValue(N,"viewMatrix",R.matrixWorldInverse);const rn=Ee.map.cameraPosition;rn!==void 0&&rn.setValue(N,wt.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,hn=!0,tr=!0)}if(V.isSkinnedMesh){Ee.setOptional(N,V,"bindMatrix"),Ee.setOptional(N,V,"bindMatrixInverse");const $e=V.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ee.setValue(N,"boneTexture",$e.boneTexture,mt))}V.isBatchedMesh&&(Ee.setOptional(N,V,"batchingTexture"),Ee.setValue(N,"batchingTexture",V._matricesTexture,mt),Ee.setOptional(N,V,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",V._indirectTexture,mt),Ee.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",V._colorsTexture,mt));const gn=X.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&lt.update(V,X,ln),(hn||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,Ee.setValue(N,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(mn.envMap.value=bt,mn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(mn.envMapIntensity.value=H.environmentIntensity),hn&&(Ee.setValue(N,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&kp(mn,tr),ct&&q.fog===!0&&st.refreshFogUniforms(mn,ct),st.refreshMaterialUniforms(mn,q,O,W,m.state.transmissionRenderTarget[R.id]),ja.upload(N,Tc(zt),mn,mt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ja.upload(N,Tc(zt),mn,mt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ee.setValue(N,"center",V.center),Ee.setValue(N,"modelViewMatrix",V.modelViewMatrix),Ee.setValue(N,"normalMatrix",V.normalMatrix),Ee.setValue(N,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const $e=q.uniformsGroups;for(let rn=0,To=$e.length;rn<To;rn++){const Di=$e[rn];Zt.update(Di,ln),Zt.bind(Di,ln)}}return ln}function kp(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Bp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,H,X){const q=ot.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ot.get(R.texture).__webglTexture=H,ot.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const X=ot.get(R);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0};const Hp=N.createFramebuffer();this.setRenderTarget=function(R,H=0,X=0){T=R,w=H,b=X;let q=!0,V=null,ct=!1,_t=!1;if(R){const bt=ot.get(R);if(bt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(bt.__hasExternalTextures)mt.rebindTextures(R,ot.get(R.texture).__webglTexture,ot.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ut=R.depthTexture;if(bt.__boundDepthTexture!==Ut){if(Ut!==null&&ot.has(Ut)&&(R.width!==Ut.image.width||R.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}const Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(_t=!0);const Bt=ot.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Bt[H])?V=Bt[H][X]:V=Bt[H],ct=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?V=ot.get(R).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[X]:V=Bt,C.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else C.copy(ut).multiplyScalar(O).floor(),I.copy(Nt).multiplyScalar(O).floor(),U=Wt;if(X!==0&&(V=Hp),J.bindFramebuffer(N.FRAMEBUFFER,V)&&q&&J.drawBuffers(R,V),J.viewport(C),J.scissor(I),J.setScissorTest(U),ct){const bt=ot.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,bt.__webglTexture,X)}else if(_t){const bt=H;for(let Ft=0;Ft<R.textures.length;Ft++){const Bt=ot.get(R.textures[Ft]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ft,Bt.__webglTexture,X,bt)}}else if(R!==null&&X!==0){const bt=ot.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bt.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(R,H,X,q,V,ct,_t,At=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){J.bindFramebuffer(N.FRAMEBUFFER,bt);try{const Ft=R.textures[At],Bt=Ft.format,Ut=Ft.type;if(!tt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-q&&X>=0&&X<=R.height-V&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+At),N.readPixels(H,X,q,V,It.convert(Bt),It.convert(Ut),ct))}finally{const Ft=T!==null?ot.get(T).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,H,X,q,V,ct,_t,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(H>=0&&H<=R.width-q&&X>=0&&X<=R.height-V){J.bindFramebuffer(N.FRAMEBUFFER,bt);const Ft=R.textures[At],Bt=Ft.format,Ut=Ft.type;if(!tt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.bufferData(N.PIXEL_PACK_BUFFER,ct.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+At),N.readPixels(H,X,q,V,It.convert(Bt),It.convert(Ut),0);const ve=T!==null?ot.get(T).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,ve);const Ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await qm(N,Ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ct),N.deleteBuffer(ae),N.deleteSync(Ce),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,X=0){const q=Math.pow(2,-X),V=Math.floor(R.image.width*q),ct=Math.floor(R.image.height*q),_t=H!==null?H.x:0,At=H!==null?H.y:0;mt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,_t,At,V,ct),J.unbindTexture()};const Vp=N.createFramebuffer(),Gp=N.createFramebuffer();this.copyTextureToTexture=function(R,H,X=null,q=null,V=0,ct=null){ct===null&&(V!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=V,V=0):ct=0);let _t,At,bt,Ft,Bt,Ut,ae,ve,Ce;const Me=R.isCompressedTexture?R.mipmaps[ct]:R.image;if(X!==null)_t=X.max.x-X.min.x,At=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Bt=X.min.y,Ut=X.isBox3?X.min.z:0;else{const gn=Math.pow(2,-V);_t=Math.floor(Me.width*gn),At=Math.floor(Me.height*gn),R.isDataArrayTexture?bt=Me.depth:R.isData3DTexture?bt=Math.floor(Me.depth*gn):bt=1,Ft=0,Bt=0,Ut=0}q!==null?(ae=q.x,ve=q.y,Ce=q.z):(ae=0,ve=0,Ce=0);const xe=It.convert(H.format),zt=It.convert(H.type);let Te;H.isData3DTexture?(mt.setTexture3D(H,0),Te=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(mt.setTexture2DArray(H,0),Te=N.TEXTURE_2D_ARRAY):(mt.setTexture2D(H,0),Te=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const he=N.getParameter(N.UNPACK_ROW_LENGTH),ln=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qi=N.getParameter(N.UNPACK_SKIP_PIXELS),hn=N.getParameter(N.UNPACK_SKIP_ROWS),tr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ut);const Ee=R.isDataArrayTexture||R.isData3DTexture,mn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const gn=ot.get(R),$e=ot.get(H),rn=ot.get(gn.__renderTarget),To=ot.get($e.__renderTarget);J.bindFramebuffer(N.READ_FRAMEBUFFER,rn.__webglFramebuffer),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,To.__webglFramebuffer);for(let Di=0;Di<bt;Di++)Ee&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.get(R).__webglTexture,V,Ut+Di),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.get(H).__webglTexture,ct,Ce+Di)),N.blitFramebuffer(Ft,Bt,_t,At,ae,ve,_t,At,N.DEPTH_BUFFER_BIT,N.NEAREST);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||ot.has(R)){const gn=ot.get(R),$e=ot.get(H);J.bindFramebuffer(N.READ_FRAMEBUFFER,Vp),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gp);for(let rn=0;rn<bt;rn++)Ee?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,V,Ut+rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,V),mn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.__webglTexture,ct,Ce+rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$e.__webglTexture,ct),V!==0?N.blitFramebuffer(Ft,Bt,_t,At,ae,ve,_t,At,N.COLOR_BUFFER_BIT,N.NEAREST):mn?N.copyTexSubImage3D(Te,ct,ae,ve,Ce+rn,Ft,Bt,_t,At):N.copyTexSubImage2D(Te,ct,ae,ve,Ft,Bt,_t,At);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else mn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Te,ct,ae,ve,Ce,_t,At,bt,xe,zt,Me.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Te,ct,ae,ve,Ce,_t,At,bt,xe,Me.data):N.texSubImage3D(Te,ct,ae,ve,Ce,_t,At,bt,xe,zt,Me):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ct,ae,ve,_t,At,xe,zt,Me.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ct,ae,ve,Me.width,Me.height,xe,Me.data):N.texSubImage2D(N.TEXTURE_2D,ct,ae,ve,_t,At,xe,zt,Me);N.pixelStorei(N.UNPACK_ROW_LENGTH,he),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ln),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qi),N.pixelStorei(N.UNPACK_SKIP_ROWS,hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,tr),ct===0&&H.generateMipmaps&&N.generateMipmap(Te),J.unbindTexture()},this.initRenderTarget=function(R){ot.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,J.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const Gt={x:0,z:0},za=64;function Sy(r,t){Gt.x=Math.round(r/za)*za,Gt.z=Math.round(t/za)*za}const uc={segui:"Insegui",timone:"Timoniere",alto:"Dall’alto"},ul=Object.keys(uc);class by{constructor(t,e){this.camera=t,this.mode="segui",this.yaw=0,this.pitch=0,this.zoom=1,this.heading=null,this.focus=new D,this.side=1,this.snap=!0,this.lift=8.2,this.size=1,this.helm=[1.15,3.15,-8.1],this.shake=0,this.time=0,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.pointers=new Map,e.addEventListener("pointerdown",i=>{this.pointers.set(i.pointerId,[i.clientX,i.clientY]),e.setPointerCapture?.(i.pointerId)});const n=i=>this.pointers.delete(i.pointerId);e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointermove",i=>this.#t(i)),e.addEventListener("wheel",i=>{i.preventDefault(),this.zoom=Y(this.zoom*Math.exp(i.deltaY*.0011),.35,3)},{passive:!1}),e.addEventListener("dblclick",()=>this.recenter())}#t(t){const e=this.pointers.get(t.pointerId);if(!e)return;const n=[...this.pointers].filter(([i])=>i!==t.pointerId);if(n.length){const[i,s]=n[0][1],a=Math.hypot(e[0]-i,e[1]-s),o=Math.hypot(t.clientX-i,t.clientY-s);a>10&&o>10&&(this.zoom=Y(this.zoom*(a/o),.35,3))}else this.yaw+=(t.clientX-e[0])*.3,this.pitch=Y(this.pitch+(t.clientY-e[1])*.2,-35,60);this.pointers.set(t.pointerId,[t.clientX,t.clientY])}jolt(t){this.calm||(this.shake=Math.min(1,this.shake+t))}recenter(){this.yaw=0,this.pitch=0,this.zoom=1}next(){return this.set(ul[(ul.indexOf(this.mode)+1)%ul.length]),uc[this.mode]}set(t){this.mode=t,this.recenter(),this.snap=!0}update(t,e,n,i){const s=this.camera,a=this.snap?1:1-Math.exp(-n*2.2);(this.heading===null||this.snap)&&(this.heading=t.heading);let o=t.heading-this.heading;o-=Math.round(o/360)*360,this.heading+=o*a,this.side+=(Math.sign(t.awa||1)-this.side)*(this.snap?1:Math.min(1,n*.7));const l=t.x-Gt.x,h=t.z-Gt.z,u=Y(1.25/s.aspect,1,2.4);if(this.mode==="timone"){const c=qt(t.heading),d=qt(t.heel)*.5,f=this.side,p=new D(-f*this.helm[0],this.helm[1],this.helm[2]*this.zoom).applyAxisAngle(new D(0,0,1),-d);p.applyAxisAngle(new D(0,1,0),Math.PI-c),s.position.set(l+p.x,e.heave*.7+p.y,h+p.z);const v=c+qt(this.yaw),g=qt(Y(4-this.pitch*.8,-40,60));s.fov=62,s.up.set(0,1,0),s.lookAt(s.position.x+Math.sin(v)*Math.cos(g),s.position.y+Math.sin(g),s.position.z-Math.cos(v)*Math.cos(g))}else{const c=this.mode==="alto",d=(c?120:33*this.size)*this.zoom*u,f=qt(this.heading+(c?0:24*this.side)+this.yaw),p=qt(Y((c?52:8)+this.pitch,2,88));this.focus.set(l,(c?0:this.lift)+e.heave*.35,h);const v=this.focus.x-Math.sin(f)*Math.cos(p)*d,g=this.focus.z+Math.cos(f)*Math.cos(p)*d,m=i(v+Gt.x,g+Gt.z)+1.1;s.position.set(v,Math.max(m,this.focus.y+Math.sin(p)*d),g),s.fov=43,s.lookAt(this.focus)}if(this.time+=n,this.shake*=Math.exp(-n*4.5),this.shake>.004){const c=this.shake*(this.mode==="timone"?.085:.22),d=this.time;s.position.y+=Math.sin(d*47)*c,s.position.x+=Math.sin(d*39+1)*c*.5,s.rotateZ(Math.sin(d*31)*this.shake*.01),s.rotateX(Math.sin(d*43+2)*this.shake*.009)}s.updateProjectionMatrix(),this.snap=!1}}const qs=6371,Qu=6471,tp=[.005802,.013558,.0331],Ty=.003996,ep=.00444,np=[65e-5,.001881,85e-6],Bn=48,Pn=64,ip=r=>[Math.exp(-r/8),Math.exp(-r/1.2),Math.max(0,1-Math.abs(r-25)/15)];function sp(r,t){const e=r*r*(t*t-1)+qs*qs;return t<0&&e>0?[-r*t-Math.sqrt(e),!0]:[-r*t+Math.sqrt(Math.max(0,r*r*(t*t-1)+Qu*Qu)),!1]}function td(r,t,e=1,n=24){const i=qs+r,[s,a]=sp(i,t);if(a)return[0,0,0];let o=0,l=0,h=0;for(let u=0;u<n;u++){const c=s*(u/n)**2,d=s*((u+1)/n)**2,f=(c+d)/2,p=ip(Math.sqrt(i*i+f*f+2*i*f*t)-qs),v=d-c;o+=p[0]*v,l+=p[1]*v,h+=p[2]*v}return tp.map((u,c)=>Math.exp(-(u*o+ep*e*l+np[c]*h)))}function Ey(r,t=1.6){const n=Math.sqrt(1-r*r),i=40,s=48,a=new Float64Array(i*s*3),o=.35;for(let v=0;v<i;v++)for(let g=0;g<s;g++)a.set(td(60*(v/(i-1))**2,Y(r-o+2*o*g/(s-1),-1,1),t,20),(v*s+g)*3);const l=(v,g,m)=>{const x=Y(Math.sqrt(Math.max(0,v)/60),0,.9999)*(i-1),y=Y((g-r+o)/(2*o),0,.9999)*(s-1),_=Math.floor(x),A=Math.floor(y),w=x-_,b=y-A;for(let T=0;T<3;T++){const M=(S,C)=>a[(S*s+C)*3+T];m[T]=(M(_,A)*(1-b)+M(_,A+1)*b)*(1-w)+(M(_+1,A)*(1-b)+M(_+1,A+1)*b)*w}return m},h=[0,0,0],u=(v,g,m,x,y,_)=>{const A=qs+v,[w,b]=sp(A,g),T=Math.min(w,400),M=[0,0,0],S=[0,0,0],C=[0,0,0],I=[1,1,1],U=g*r+m*x*n,B=_?1/(4*Math.PI):3/(16*Math.PI)*(1+U*U);for(let z=0;z<32;z++){const F=T*(z/32)**2,W=T*((z+1)/32)**2,O=(F+W)/2,K=W-F,rt=m*x*O,ut=m*Math.sqrt(Math.max(0,1-x*x))*O,Nt=A+g*O,Wt=Math.hypot(rt,Nt,ut),ee=Wt-qs,Kt=ip(ee);l(ee,(rt*n+Nt*r)/Wt,h);const Z=y?y(ee):null;for(let Q=0;Q<3;Q++){const wt=tp[Q]*Kt[0],Lt=Ty*t*Kt[1],Tt=wt+ep*t*Kt[1]+np[Q]*Kt[2],ne=Math.exp(-Tt*K),ue=I[Q]*(Tt>1e-9?(1-ne)/Tt:K);M[Q]+=ue*(wt*h[Q]*B+(Z?(wt+Lt)*Z[Q]:0)),S[Q]+=ue*Lt*h[Q]*(_?1/(4*Math.PI):1),C[Q]+=ue*(wt+Lt),I[Q]*=ne}}if(b&&_){l(0,r,h);for(let z=0;z<3;z++)M[z]+=I[z]*h[z]*Math.max(0,r)*.06/Math.PI}return{ray:M,mie:S,fms:C}},c=Array.from({length:12},(v,g)=>40*(g/11)**2),d=c.map(v=>{const g=[0,0,0],m=[0,0,0],x=48;for(let y=0;y<x;y++){const _=1-2*(y+.5)/x,A=y*2.399963,w=u(v+.01,_,Math.sqrt(1-_*_),Math.cos(A),null,!0);for(let b=0;b<3;b++)g[b]+=(w.ray[b]+w.mie[b])/x,m[b]+=w.fms[b]/x}return g.map((y,_)=>y/Math.max(.05,1-m[_]))}),f=v=>{const g=Y(Math.sqrt(Math.max(0,v)/40),0,.9999)*11,m=Math.floor(g),x=g-m;return[0,1,2].map(y=>d[m][y]*(1-x)+d[m+1][y]*x)},p=new Float32Array(Bn*Pn*2*4);for(let v=0;v<Pn;v++){const g=Math.max(4e-4,(v/(Pn-1))**2),m=Math.sqrt(Math.max(0,1-g*g));for(let x=0;x<Bn;x++){const y=u(.01,g,m,1-2*x/(Bn-1),f,!1);p.set([...y.ray,1],(v*Bn+x)*4),p.set([...y.mie,1],((v+Pn)*Bn+x)*4)}}return{data:p,sun:td(.01,r,t,40)}}function Ay(r){const t=e=>(1-e*e)/(4*Math.PI*(1+e*e-2*e*r)**1.5);return .82*t(.76)+.18*t(.93)}function rp(r,t,e){const n=Math.max(0,e[1]),i=Math.sqrt(n)*(Pn-1),s=Math.min(Pn-2,Math.floor(i)),a=i-s,o=Math.hypot(e[0],e[2])||1,l=Math.hypot(t[0],t[2])||1,h=Math.round((1-(e[0]*t[0]+e[2]*t[2])/(o*l))/2*(Bn-1)),u=Ay(e[0]*t[0]+e[1]*t[1]+e[2]*t[2]);return[0,1,2].map(c=>{const d=f=>r[(f*Bn+h)*4+c];return d(s)*(1-a)+d(s+1)*a+(d(s+Pn)*(1-a)+d(s+1+Pn)*a)*u})}function Ry(r,t){const e=[0,0,0],n=256;for(let i=0;i<n;i++){const s=Math.sqrt((i+.5)/n),a=Math.sqrt(1-s*s),o=i*2.399963;rp(r,t,[a*Math.cos(o),s,a*Math.sin(o)]).forEach((l,h)=>{e[h]+=l*Math.PI/n})}return e}class Qs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Cy=new _o(-1,1,1,-1,0,1);class Py extends _e{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}}const Ly=new Py;class Mo{constructor(t){this._mesh=new re(Ly,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const ap=17,op=5,Mr=ap+op,Cs=9.81;function Ps(r,t=70){const e=Math.max(.5,r*oe),n=Y(Cs*t*1e3/(e*e),1,22e3);return{hs:Math.max(.03,.0016*Math.sqrt(n)*e*e/Cs),tp:Math.max(1.2,.286*Math.cbrt(n)*e/Cs)}}const Dy=r=>Y(384e-8*(r*oe)**3.41,0,.5);function Iy(r){const e=[.01,.1,.5,1.25,2.5,4,6,9,14].findIndex(n=>r<n);return e<0?9:e}const Ny=["calmo","quasi calmo","poco mosso","mosso","molto mosso","agitato","molto agitato","grosso","molto grosso","tempestoso"];function Uy(r,t){const e=Cs/r,n=1+4*t/e;if(n<=.08)return{k:r*r/Cs*3.2,gain:.4};const i=e/2*(1+Math.sqrt(n));return{k:r*r/Cs*(e/i)**2,gain:Y(e/Math.sqrt(i*Math.max(.05*e,i+2*t)),.5,2)}}function zy(r,t){const e=Array.from({length:r},(n,i)=>{const s=(i+.5)/r,a=Math.sqrt(-2*Math.log(Math.min(s,1-s))),o=a-(2.30753+.27061*a)/(1+.99229*a+.04481*a*a);return s<.5?-o:o});for(let n=r-1;n>0;n--){const i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function ed({hs:r,tp:t,from:e},n,{gamma:i,lo:s,hi:a,sharp:o},l,h){const u=[],c=zy(n,l),d=v=>s*Math.pow(a/s,v/n);for(let v=0;v<n;v++){const g=d(v),m=d(v+1),x=g+(m-g)*(.2+.6*l()),y=x<=1?.07:.09,_=Math.pow(x,-5)*Math.exp(-1.25*Math.pow(x,-4))*Math.pow(i,Math.exp(-((x-1)**2)/(2*y*y)))*(m-g),A=o*(x<1?x**5:x**-2.5),w=e+180+Y(c[v]*Math.sqrt(2/(1+A))*57.3*.9,-80,80),[b,T]=Ot(w),M=2*Math.PI*x/t,S=h.speed*oe*Math.cos(qt(Ht(h.dir,w))),{k:C,gain:I}=Uy(M,S);u.push({a:Math.sqrt(2*_),gain:I,k:C,omega:M,dx:b,dz:T,phase:l()*Math.PI*2})}const f=u.reduce((v,g)=>v+g.a*g.a/2,0),p=r/4/Math.sqrt(f);for(const v of u)v.a*=p*v.gain;return u}class Fy{constructor({hs:t=1,tp:e=5,from:n=0,swell:i=null,current:s={speed:0,dir:0},seed:a=3}={}){this.seed=a,this.time=0,this.gain=1,this.pending=null,this.build({hs:t,tp:e,from:n,swell:i,current:s})}build({hs:t,tp:e,from:n,swell:i=null,current:s={speed:0,dir:0}}){const a=Ci(this.seed),o={hs:.001,tp:9,from:n};this.waves=[...ed(i??o,op,{gamma:6,lo:.86,hi:1.28,sharp:60},a,s),...ed({hs:t,tp:e,from:n},ap,{gamma:3.3,lo:.72,hi:3.4,sharp:10},a,s)],Object.assign(this,{hs:t,tp:e,from:n,swell:i});const l=this.waves.reduce((c,d)=>c+d.a*d.a/2,0);this.total=4*Math.sqrt(l);const h=this.waves.reduce((c,d)=>c+d.k*d.a,0);this.q=h>0?Math.min(1,.8/h):0;const u=c=>Float64Array.from(this.waves,c);this.waveX=u(c=>c.dx*c.k),this.waveZ=u(c=>c.dz*c.k),this.ampX=u(c=>c.dx*c.a*this.q),this.ampZ=u(c=>c.dz*c.a*this.q),this.ampY=u(c=>c.a),this.phase=new Float64Array(this.waves.length),this.#t()}#t(){const{waves:t,phase:e,time:n}=this;for(let i=0;i<t.length;i++)e[i]=t[i].phase-t[i].omega*n}foldDeviation(t){return Math.sqrt(this.waves.slice(0,t).reduce((e,n)=>e+(n.k*n.a*this.q)**2/2,0))}transitionTo(t){this.pending=t}advance(t){this.time+=t,this.pending?(this.gain-=t/5,this.gain<=.04&&(this.gain=.04,this.build(this.pending),this.pending=null)):this.gain<1&&(this.gain=Math.min(1,this.gain+t/6)),this.#t()}displacement(t,e,n={x:0,y:0,z:0}){let i=0,s=0,a=0;const{waves:o,waveX:l,waveZ:h,time:u,q:c}=this;for(let d=0;d<o.length;d++){const f=o[d],p=l[d]*t+h[d]*e-f.omega*u+f.phase,v=Math.cos(p)*f.a*c;i+=f.dx*v,a+=f.dz*v,s+=Math.sin(p)*f.a}return n.x=i*this.gain,n.y=s*this.gain,n.z=a*this.gain,n}heightAt(t,e){const{waveX:n,waveZ:i,phase:s,ampX:a,ampZ:o,ampY:l,gain:h}=this,u=s.length;let c=t,d=e,f=0;for(let p=0;p<2;p++){let v=0,g=0;for(let m=0;m<u;m++){const x=Math.cos(n[m]*c+i[m]*d+s[m]);v+=a[m]*x,g+=o[m]*x}c=t-v*h,d=e-g*h}for(let p=0;p<u;p++)f+=Math.sin(n[p]*c+i[p]*d+s[p])*l[p];return f*h}particle(t,e,n){return n.y=n.ux=n.uz=0,this.waves.forEach((i,s)=>{const a=this.waveX[s]*t+this.waveZ[s]*e-i.omega*this.time+i.phase,o=Math.sin(a)*i.a*this.gain;n.y+=o,n.ux+=i.dx*i.omega*o,n.uz+=i.dz*i.omega*o}),n}}const Ls=192,Ri=2600,nd=5,Oy=600;function lp(r,t=Ls,e=1){const n=new Float32Array(t*t),i=Ci(r);for(const[s,a]of[[8,.5],[16,.32],[32,.18]]){const o=Math.max(2,Math.round(s/e)),l=s,h=Array.from({length:o*l},()=>i()*2-1);for(let u=0;u<t;u++)for(let c=0;c<t;c++){const d=c/t*o,f=u/t*l,p=Math.floor(d),v=Math.floor(f),g=d-p,m=f-v,x=g*g*(3-2*g),y=m*m*(3-2*m),_=(A,w)=>h[w%l*o+A%o];n[u*t+c]+=a*Pe(Pe(_(p,v),_(p+1,v),x),Pe(_(p,v+1),_(p+1,v+1),x),y)}}return hp(n)}function hp(r){let t=0,e=0;for(const n of r)t+=n/r.length;for(let n=0;n<r.length;n++)r[n]-=t,e=Math.max(e,Math.abs(r[n]));for(let n=0;n<r.length;n++)r[n]/=e;return r}function ky(r,t=Ls){const e=lp(r,t,1),n=Math.exp(-(Ri/t)/480);for(let i=0;i<t;i++){let s=-1;for(let a=0;a<2;a++)for(let o=t-1;o>=0;o--){const l=i*t+o;s=Math.max(e[l],(s+1)*n-1),a&&(e[l]=s)}}return hp(e)}function ys(r,t,e,n=Ls){const i=(t-Math.floor(t))*n,s=(e-Math.floor(e))*n,a=Math.floor(i),o=Math.floor(s),l=(h,u)=>r[u%n*n+h%n];return Pe(Pe(l(a,o),l(a+1,o),i-a),Pe(l(a,o+1),l(a+1,o+1),i-a),s-o)}class By{constructor({tws:t=14,twd:e=0,gust:n=t*1.25,shift:i=6,seed:s=7,south:a=!1}={}){this.seed=s,this.grid=ky(s),this.shiftGrid=lp(s+101),this.origin={x:0,z:0},this.travel=0,this.time=0,this.veer=a?-nd:nd;const o=Ci(s+5);this.phase=[o()*6.28,o()*6.28],this.period=[240+o()*160,620+o()*380],this.set({tws:t,twd:e,gust:n,shift:i})}set({tws:t,twd:e,gust:n,shift:i},s=null){const a=s&&this.axis?this.toMap(s.x,s.z):null;if(t!==void 0&&(this.tws=Y(t,0,60)),e!==void 0&&(this.twd=$t(e)),this.gust=Math.max(this.tws,n??this.gust??this.tws*1.25),i!==void 0&&(this.shift=i),this.axis=Ot(this.twd+180),a){const[o,l]=this.axis,h=a[0]+this.travel,u=a[1];this.origin={x:s.x-(o*h-l*u),z:s.z-(l*h+o*u)}}}advance(t){this.time+=t,this.travel+=this.tws*oe*.8*t}toMap(t,e){const[n,i]=this.axis,s=t-this.origin.x,a=e-this.origin.z;return[s*n+a*i-this.travel,-s*i+a*n]}gustAt(t,e){const[n,i]=this.toMap(t,e);return ys(this.grid,n/Ri,i/Ri)}at(t,e){const[n,i]=this.toMap(t,e),s=Ri,a=ys(this.grid,n/s,i/s),o=ys(this.shiftGrid,n*7.3/s,i*7.3/s),l=ys(this.shiftGrid,n/(s*1.9)+.31,i/(s*1.9)+.17),h=this.gust-this.tws,u=Math.max(0,this.tws+(a>0?a*h:a*h*.65)+o*h*.16),c=(ys(this.grid,n/s,(i+25)/s)-ys(this.grid,n/s,(i-25)/s))/50,d=this.tws>1?Y(h/this.tws,0,.6)/.25:0,f=Y(-c*Oy,-7,7),p=.62*Math.sin(this.time/this.period[0]*Math.PI*2+this.phase[0])+.38*Math.sin(this.time/this.period[1]*Math.PI*2+this.phase[1]),v=this.shift*(.65*p+.55*l)+(this.veer*a+f+o*1.6)*Math.min(1.4,d)*Math.min(1,this.shift/4);return{tws:u,twd:$t(this.twd+v),gust:a}}}function Hy(r,t,e){const[n,i]=Ot(e.heading+e.awa+180),s=r-e.x,a=t-e.z,o=s*n+a*i;if(o<4||o>190)return 1;const l=-s*i+a*n,h=(e.spec?.length??12.19)/12.19,u=5*h+o*.11;return 1-.42*(.55+.45*Math.min(1,Math.abs(e.awa)/90))*Math.exp(-o/(75*h))*Math.exp(-((l/u)**2))}const cp=`
#define WAVES ${Mr}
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
vec2 cloudUv(vec3 d) { return vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, sqrt(max(d.y, 0.0))); }`,dc=`
${up}
${dp}
uniform vec3 uSunDir, uSunColor;
uniform sampler2D uSkyLut, uCloudsA, uCloudsB;
uniform vec4 uShift;
uniform float uBlend;
const vec2 LUT = vec2(${Bn.toFixed(1)}, ${Pn.toFixed(1)});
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
}`,wr={uWaves:{value:Array.from({length:Mr},()=>new ie)},uChop:{value:Array.from({length:Mr},()=>new it)},uShape:{value:Array.from({length:Mr},()=>new it)},uLag:{value:Array.from({length:Mr},()=>new ie)}};function Vy(r,t){const e=Math.PI*2;r.waves.forEach((n,i)=>{const s=n.k*(n.dx*t.x+n.dz*t.z)-n.omega*r.time+n.phase;wr.uWaves.value[i].set(n.dx*n.k,n.dz*n.k,n.a*r.gain,(s%e+e)%e),wr.uLag.value[i].set(Math.cos(n.omega*1.4),Math.sin(n.omega*1.4),Math.cos(n.omega*3.6),Math.sin(n.omega*3.6)),wr.uShape.value[i].set(n.k,n.k*n.a*r.q*r.gain),wr.uChop.value[i].set(n.dx*n.a*r.q*r.gain,n.dz*n.a*r.q*r.gain)})}function fp(r,t){const e=new Jr(r,t,t,Je);return e.wrapS=e.wrapT=di,e.magFilter=Le,e.minFilter=Mn,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}function Gy(r=512){const t=Ci(99),e=r*r,n=Math.PI*2,i=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(r),o=new Float32Array(r),l=new Float32Array(r),h=new Float32Array(r);for(let w=0;w<110;w++){const b=5*14**(w/109),T=(t()+t()+t()-1.5)*1.55,M=t()<.12?t()*n:T,S=Math.round(b*Math.cos(M)),C=Math.round(b*Math.sin(M)),I=t()*n,U=Math.hypot(S,C)||1,B=S/U,z=C/U;for(let F=0;F<r;F++){const W=n*S*F/r+I,O=n*C*F/r;a[F]=Math.cos(W),o[F]=Math.sin(W),l[F]=Math.cos(O),h[F]=Math.sin(O)}for(let F=0,W=0;F<r;F++){const O=l[F],K=h[F];for(let rt=0;rt<r;rt++,W++){const ut=a[rt]*O-o[rt]*K;i[W]+=ut*B,s[W]+=ut*z}}}const u=Math.sqrt(i.reduce((w,b,T)=>w+b*b+s[T]*s[T],0)/e),c=w=>Float32Array.from({length:w*w*2},t),d=w=>{const b=c(w);return(T,M)=>{const S=T/r*w,C=M/r*w,I=Math.floor(S),U=Math.floor(C),B=S-I,z=C-U,F=B*B*B*(B*(B*6-15)+10),W=z*z*z*(z*(z*6-15)+10),O=(K,rt)=>b[(rt+w)%w*w+(K+w)%w];return(O(I,U)*(1-F)+O(I+1,U)*F)*(1-W)+(O(I,U+1)*(1-F)+O(I+1,U+1)*F)*W}},f=w=>{const b=c(w);return(T,M)=>{const S=T/r*w,C=M/r*w,I=Math.floor(S),U=Math.floor(C);let B=9,z=9;for(let F=-1;F<=1;F++)for(let W=-1;W<=1;W++){const O=((U+F+w)%w*w+(I+W+w)%w)*2,K=I+W+b[O]-S,rt=U+F+b[O+1]-C,ut=K*K+rt*rt;ut<B?(z=B,B=ut):ut<z&&(z=ut)}return Math.sqrt(z)-Math.sqrt(B)}},p=[[8,.42],[16,.28],[32,.18],[64,.12]].map(([w,b])=>[d(w),b]),v=[d(12),d(12),d(40),d(40)],g=[[f(13),.5],[f(29),.32],[f(61),.18]],m=[d(7),d(18)],x=new Float32Array(e),y=new Float32Array(e);for(let w=0,b=0;w<r;w++)for(let T=0;T<r;T++,b++){const M=T+(v[0](T,w)-.5)*34+(v[2](T,w)-.5)*9,S=w+(v[1](T,w)-.5)*34+(v[3](T,w)-.5)*9;x[b]=(m[0](T,w)*.6+m[1](T,w)*.4-.5)*.9-g.reduce((C,[I,U])=>C+I(M,S)*U,0),y[b]=p.reduce((C,[I,U])=>C+I(T,w)*U,0)}const _=Uint32Array.from({length:e},(w,b)=>b).sort((w,b)=>x[w]-x[b]),A=new Uint8Array(e*4);_.forEach((w,b)=>{A[w*4+3]=255*b/e});for(let w=0;w<e;w++)A[w*4]=Math.max(0,Math.min(255,127.5+i[w]/u*(255/8))),A[w*4+1]=Math.max(0,Math.min(255,127.5+s[w]/u*(255/8))),A[w*4+2]=y[w]*255;return fp(A,r)}function Wy(r){const t=new Uint8Array(Ls*Ls*4);return r.forEach((e,n)=>{t[n*4]=t[n*4+1]=t[n*4+2]=127.5+e*127.5,t[n*4+3]=255}),fp(t,Ls)}const Xy={bassa:[1536,384],media:[2560,640],alta:[4096,896],ultra:[6144,1280]},dr=144,qy=.45;function $y(r=48){const t=Ci(7),e=l=>{const h=Float32Array.from({length:l**3*3},t),u=l/r;return(c,d,f)=>{const p=c*u,v=d*u,g=f*u,m=Math.floor(p),x=Math.floor(v),y=Math.floor(g);let _=9;for(let A=-1;A<=1;A++)for(let w=-1;w<=1;w++)for(let b=-1;b<=1;b++){const T=(((y+A+l)%l*l+(x+w+l)%l)*l+(m+b+l)%l)*3,M=m+b+h[T]-p,S=x+w+h[T+1]-v,C=y+A+h[T+2]-g,I=M*M+S*S+C*C;I<_&&(_=I)}return 1-Math.min(1,Math.sqrt(_))}},n=l=>{const h=Float32Array.from({length:l**3},t),u=l/r,c=f=>f*f*(3-2*f),d=(f,p,v)=>h[(v%l*l+p%l)*l+f%l];return(f,p,v)=>{const g=f*u,m=p*u,x=v*u,y=Math.floor(g),_=Math.floor(m),A=Math.floor(x),w=c(g-y),b=c(m-_),T=c(x-A),M=(C,I)=>d(y,C,I)*(1-w)+d(y+1,C,I)*w,S=C=>M(_,C)*(1-b)+M(_+1,C)*b;return S(A)*(1-T)+S(A+1)*T}},i=[3,6,12].map(e),s=[3,6,12].map(n),a=new Uint8Array(r**3*4);for(let l=0,h=0;l<r;l++)for(let u=0;u<r;u++)for(let c=0;c<r;c++,h+=4){const[d,f,p]=i.map(m=>m(c,u,l)),v=s[0](c,u,l)*.55+s[1](c,u,l)*.3+s[2](c,u,l)*.15,g=d*.625+f*.25+p*.125;a[h]=255*Y(g*.62+v*.55-.08,0,1),a[h+1]=255*Y(f*.6+p*.4,0,1)}const o=new yf(a,r,r,r);return o.format=Je,o.wrapS=o.wrapT=o.wrapR=di,o.minFilter=Mn,o.magFilter=Le,o.generateMipmaps=!0,o.needsUpdate=!0,o}const jy=`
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
}`;class Yy{constructor(t,e){this.renderer=t,this.noise=$y(),this.material=new we({vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:jy,depthTest:!1,depthWrite:!1,uniforms:{uNoise:{value:this.noise},uDetail:{value:e},uSunDir:{value:new D},uSun:{value:new Mt},uTopLight:{value:new Mt},uBaseLight:{value:new Mt},uHaze:{value:new Mt},uDrift:{value:new it},uCover:{value:0},uSteps:{value:44}}}),this.quad=new Mo(this.material),this.drift=new it,this.maps=[null,null],this.made=[new it,new it],this.uniforms={uCloudsA:{value:null},uCloudsB:{value:null},uShift:{value:new ie},uBlend:{value:0}},this.quality="media",this.tile=-1,this.blend=0}setQuality(t){t===this.quality&&this.maps[0]||(this.quality=t,this.maps.forEach(e=>e?.dispose()),this.maps=[null,null],this.look&&this.bake(this.look))}#t(){const[t,e]=Xy[this.quality];return new qe(t,e,{type:on,depthBuffer:!1,generateMipmaps:!0,minFilter:Mn,magFilter:Le,wrapS:di})}#e(t,e,n){const i=this.renderer,s=i.getRenderTarget(),a=i.autoClear,o=16,l=dr/o,h=t.width/o,u=Math.ceil(t.height/l);i.autoClear=!1,t.scissorTest=!0,t.texture.generateMipmaps=n>=dr;for(let c=e;c<n;c++)t.scissor.set(c%o*h,Math.floor(c/o)*u,h,u),i.setRenderTarget(t),this.quad.render(i);t.scissorTest=!1,i.setRenderTarget(s),i.autoClear=a}bake(t){this.look=t;const e=this.material.uniforms;e.uSunDir.value.copy(t.sunDir),e.uSun.value.copy(t.sun),e.uTopLight.value.copy(t.top),e.uBaseLight.value.copy(t.base),e.uHaze.value.copy(t.haze),e.uCover.value=t.cover,e.uSteps.value={bassa:26,media:36,alta:48,ultra:60}[this.quality],this.maps[0]??=this.#t(),this.maps[1]??=this.#t(),e.uDrift.value.copy(this.drift),this.#e(this.maps[0],0,dr),this.made[0].copy(this.drift),this.tile=-1,this.blend=0,this.#n()}#n(){const t=this.uniforms,e=this.blend>0;t.uCloudsA.value=this.maps[0].texture,t.uCloudsB.value=this.maps[e?1:0].texture;const n=this.made[e?1:0];t.uShift.value.set(this.drift.x-this.made[0].x,this.drift.y-this.made[0].y,this.drift.x-n.x,this.drift.y-n.y),t.uBlend.value=this.blend}update(t,e){if(!this.maps[0])return;const n=1.35;if(this.drift.x-=e.x*n*t*.001,this.drift.y-=e.y*n*t*.001,this.blend>0)this.blend=Math.min(1,this.blend+t/14),this.blend===1&&(this.maps.reverse(),this.made.reverse(),this.blend=0);else if(this.tile>=0){const i=Math.min(dr,this.tile+1);this.#e(this.maps[1],this.tile,i),this.tile=i,i===dr&&(this.tile=-1,this.blend=1e-4)}else this.drift.distanceTo(this.made[0])>qy&&t>0&&(this.made[1].copy(this.drift),this.material.uniforms.uDrift.value.copy(this.drift),this.tile=0);this.#n()}}const wo=1,Ky=new Vt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);class Zy{constructor(t){this.renderer=t,this.size=0,this.camera=new Ge,this.camera.layers.set(wo),this.plane=new Mi,this.clip=new ie,this.q=new ie,this.look=new D,this.color=new Mt}setSize(t,e=!1){t===this.size&&e===this.screen||(this.size=t,this.screen=e,this.target?.dispose(),this.target=t?new qe(t,t,e?{type:Dn,samples:2,colorSpace:Ae}:{type:on,samples:2}):null,this.target&&e&&(this.target.isXRRenderTarget=!0,this.target.texture.internalFormat="RGBA8"))}update(t,e,n,i){const{camera:s,renderer:a,look:o,clip:l,q:h}=this;e.updateMatrixWorld(),e.getWorldDirection(o),s.position.set(e.position.x,2*n-e.position.y,e.position.z),s.up.set(0,1,0).applyQuaternion(e.quaternion),s.up.y*=-1,s.lookAt(s.position.x+o.x,s.position.y-o.y,s.position.z+o.z),s.projectionMatrix.copy(e.projectionMatrix),s.far=e.far,s.updateMatrixWorld(),i.uMirrorMatrix.value.copy(Ky).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this.plane.setComponents(0,1,0,-(n-.12)).applyMatrix4(s.matrixWorldInverse),l.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant);const u=s.projectionMatrix.elements;h.set((Math.sign(l.x)+u[8])/u[0],(Math.sign(l.y)+u[9])/u[5],-1,(1+u[10])/u[14]),l.multiplyScalar(2/l.dot(h)),u[2]=l.x,u[6]=l.y,u[10]=l.z+1,u[14]=l.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();const c=a.getRenderTarget(),d=a.shadowMap.autoUpdate,f=a.getClearAlpha();a.getClearColor(this.color),i.uHasMirror.value=0,a.shadowMap.autoUpdate=!1,a.setClearColor(0,0),a.setRenderTarget(this.target),a.clear(),a.render(t,s),a.setRenderTarget(c),a.setClearColor(this.color,f),a.shadowMap.autoUpdate=d,i.uMirror.value=this.target.texture,i.uHasMirror.value=1}}const lo={alba:{name:"Alba",elevation:8,azimuth:75,gain:9.5,haze:2.2,night:0},giorno:{name:"Giorno",elevation:42,azimuth:150,gain:5.2,haze:1.3,night:0},tramonto:{name:"Tramonto",elevation:4.5,azimuth:285,gain:11.5,haze:2.6,night:0},notte:{name:"Notte",elevation:34,azimuth:200,gain:1.15,haze:1,night:1}},Jy="varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",Qy=`
${dc}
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
}`,tM=`${dc}
void main() { float a = 0.0; for (int i = 0; i < 4; i++) a += cloudsAt(normalize(uSunDir + vec3(float(i % 2) - 0.5, 0.0, float(i / 2) - 0.5) * 0.02), vec2(0.0), 2.0).a; gl_FragColor = vec4(1.0 - a * 0.25); }`;class eM{constructor(t,e,n){this.scene=t,this.renderer=e,this.clouds=new Yy(e,n),this.lut=new Jr(new Uint16Array(Bn*Pn*2*4),Bn,Pn*2,Je,on),this.lut.minFilter=this.lut.magFilter=Le,this.shared={uSunDir:{value:new D(0,1,0)},uSunColor:{value:new Mt},uSkyLut:{value:this.lut},...this.clouds.uniforms},this.uniforms={...this.shared,uNight:{value:0},uDisc:{value:1},uSeaLight:{value:new Mt}},this.dome=new re(new xo(10,48,24),new we({side:Xe,depthWrite:!1,uniforms:this.uniforms,vertexShader:Jy,fragmentShader:Qy})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.add(this.dome),this.sun=new jf(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:10,far:260}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.025,this.sun.layers.enable(wo),t.add(this.sun,this.sun.target),this.probe=new qe(1,1,{depthBuffer:!1}),this.probeScene=new so,this.probeScene.add(new re(new Pi(2,2),new we({uniforms:this.shared,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:tM,depthTest:!1}))),this.probeCamera=new go,this.probeScene.children[0].frustumCulled=!1,this.probeTimer=0,this.through=1,this.throughGoal=1,this.pmrem=new Lh(e),this.envScene=new so,this.envTarget=null,this.tables=new Map,this.light={sun:new Mt,sky:new Mt,night:0,shade:1},this.#t()}#t(){const e=new Float32Array(8400);for(let i=0;i<1400;i++){const s=(Math.random()-.5)*60,a=Math.random()*40,o=(Math.random()-.5)*60;e.set([s,a,o,s,a-.8,o],i*6)}const n=new _e().setAttribute("position",new ge(e,3));this.rain=new nc(n,new Qr({color:16777215,transparent:!0,opacity:.2,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain)}setReach(t){const e=this.sun.shadow.camera;Object.assign(e,{left:-t,right:t,top:t,bottom:-t}),e.updateProjectionMatrix()}setQuality(t){this.clouds.setQuality(t),this.sun.shadow.mapSize.setScalar({media:1024,ultra:4096}[t]??2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null}set(t,e){const n=lo[t]??lo.giorno;this.preset=n,this.cover=Y(e,0,1);const i=this.uniforms,s=n.elevation*Math.PI/180,a=n.azimuth*Math.PI/180,o=i.uSunDir.value.set(Math.sin(a)*Math.cos(s),Math.sin(s),-Math.cos(a)*Math.cos(s)),l=o.toArray();this.tables.has(n)||this.tables.set(n,Ey(Math.sin(s),n.haze));const h=this.tables.get(n),u=n.night?[.62,.86,1.25]:[1.02,.965,1.07],c=qi(.4,.95,this.cover),d=M=>new Mt(...M.map((S,C)=>S*n.gain*u[C])),f=h.sun.map(M=>M*Math.sin(s)),p=d(h.sun),v=d(Ry(h.data,l)),g=d(f.map((M,S)=>M*.3+[.02,.022,.026][S])),m=g.r*.3+g.g*.55+g.b*.15;g.lerp(new Mt(m*.95,m*1.01,m*1.03),.92);const x=this.lut.image.data,y=g.clone().multiplyScalar(1/Math.PI);for(let M=0;M<x.length;M+=4){for(let S=0;S<3;S++){const C=h.data[M+S]*n.gain*u[S],I=M>=x.length/2;x[M+S]=h0.toHalfFloat(Math.min(6e4,I?C*(1-c*.97):C*(1-c)+y.toArray()[S]*c*1.1))}x[M+3]=15360}this.lut.needsUpdate=!0;const _=1-.97*c;this.full=p.clone().multiplyScalar(_),this.light.sky.copy(v).lerp(g,c),this.light.night=n.night,i.uSunColor.value.copy(this.full),i.uNight.value=n.night,i.uDisc.value=1-c,i.uSeaLight.value.setRGB(.01,.03,.046).multiply(this.light.sky.clone().add(d(f).multiplyScalar(_))),this.rain.visible=this.cover>.85,this.rain.material.color.copy(this.light.sky).multiplyScalar(.5);const A=M=>d(rp(h.data,l,M)),w=[l[2],.05,-l[0]],b=A(w).lerp(y,c),T=p.r*.3+p.g*.55+p.b*.15;this.clouds.bake({sunDir:o,sun:p.clone().lerp(new Mt(T*.94,T,T*1.05),c),cover:this.cover,haze:b,top:v.clone().multiplyScalar(.36),base:b.clone().multiplyScalar(.55).add(i.uSeaLight.value)}),this.through=this.throughGoal=1,this.probeTimer=0,this.serial=(this.serial??0)+1,this.#e(),this.#n()}#e(){const t=this.uniforms.uDisc.value;this.uniforms.uDisc.value=0,this.envScene.add(this.dome),this.dome.position.set(0,0,0);const e=this.pmrem.fromScene(this.envScene,0,.1,50);this.scene.add(this.dome),this.uniforms.uDisc.value=t,this.envTarget?.dispose(),this.envTarget=e,this.scene.environment=e.texture,this.scene.environmentIntensity=1}#n(){const t=this.light.sun.copy(this.full).multiplyScalar(.12+.88*this.through),e=Math.max(t.r,t.g,t.b,1e-4);this.sun.color.setRGB(t.r/e,t.g/e,t.b/e),this.sun.intensity=e,this.light.shade=this.through}async#i(){const t=this.renderer,e=t.getRenderTarget(),n=this.serial,i=new Uint8Array(4);t.setRenderTarget(this.probe),t.render(this.probeScene,this.probeCamera),t.setRenderTarget(e);try{await t.readRenderTargetPixelsAsync(this.probe,0,0,1,1,i),n===this.serial&&(this.throughGoal=i[0]/255)}catch{this.throughGoal=1}}update(t,e,n,i){const s=this.uniforms;if(this.clouds.update(t,i),(this.probeTimer-=t)<=0&&(this.probeTimer=.7,this.#i()),this.through+=(this.throughGoal-this.through)*Math.min(1,t*.8),this.#n(),this.dome.position.copy(e.position),this.sun.position.copy(n).addScaledVector(s.uSunDir.value,70),this.sun.target.position.copy(n),this.rain.visible){this.rain.position.set(e.position.x,e.position.y-16,e.position.z);const a=this.rain.geometry.attributes.position,o=a.array;for(let l=0;l<o.length;l+=6)o[l+1]-=9*t,o[l]+=i.x*t*.8,o[l+2]+=i.y*t*.8,o[l+1]<0&&(o[l+1]+=40),Math.abs(o[l])>30&&(o[l]-=Math.sign(o[l])*60),Math.abs(o[l+2])>30&&(o[l+2]-=Math.sign(o[l+2])*60),o[l+3]=o[l]-i.x*.035,o[l+4]=o[l+1]+.4,o[l+5]=o[l+2]-i.y*.035;a.needsUpdate=!0}}}const Ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class nM extends Qs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wr.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Mo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class id extends Qs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class iM extends Qs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class sM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nM(Ya),this.copyPass.material.blending=hi,this.clock=new Pg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}id!==void 0&&(a instanceof id?n=!0:a instanceof iM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class rM extends Qs{constructor(){super(),this.uniforms=Wr.clone(Fa.uniforms),this.material=new og({name:Fa.name,uniforms:this.uniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader}),this._fsQuad=new Mo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class aM extends Qs{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const oM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $s extends Qs{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(s,a,{type:on}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const c=new qe(s,a,{type:on});c.texture.name="UnrealBloomPass.h"+u,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const d=new qe(s,a,{type:on});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=oM;this.highPassUniforms=Wr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wr.clone(Ya.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,blending:to,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new oi,this._fsQuad=new Mo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}$s.BlurDirectionX=new it(1,0);$s.BlurDirectionY=new it(0,1);const fr=1600;function lM(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d"),e=Ci(31);for(let i=0;i<4;i++){const s=i%2*128+64,a=Math.floor(i/2)*128+64,o=i>1;for(let l=0;l<(o?130:210);l++){const h=e()*Math.PI*2,u=(o?e():e()**.8)*(o?34:54)*(.55+.45*Math.sin(h*3+i*2)),c=o?6+e()*15:.5+e()**3*3.4,d=s+Math.cos(h)*u,f=a+Math.sin(h)*u,p=t.createRadialGradient(d,f,0,d,f,c);p.addColorStop(0,`rgba(255,255,255,${o?.1:.85})`),p.addColorStop(o?.4:.6,`rgba(255,255,255,${o?.05:.45})`),p.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=p,t.fillRect(d-c,f-c,c*2,c*2)}}const n=new Ji(r);return n.flipY=!1,n}class hM{constructor(t){this.drops=Array.from({length:fr},()=>({life:0,max:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:0,kind:0,turn:0})),this.next=0,this.carry=0;const e=new _e;this.position=new ge(new Float32Array(fr*3),3).setUsage(qn),this.info=new ge(new Float32Array(fr*4),4).setUsage(qn),e.setAttribute("position",this.position),e.setAttribute("info",this.info),this.uniforms={uScale:{value:400},uLight:{value:new Mt},uSunLight:{value:new Mt},uSunDir:{value:new D(0,1,0)},uMap:{value:lM()}},this.points=new If(e,new we({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 info; varying vec3 vI; varying float vGlow; uniform float uScale; uniform vec3 uSunDir;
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
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points)}#t(t,e,n,i,s,a,o,l,h=!1){const[u,c]=Ot(t.heading),d=t.sog*.514444,f=this.drops[this.next];this.next=(this.next+1)%fr;const p=Math.sign(i)||1,v=()=>Math.random()-.5;f.x=t.x+u*n-c*i+v()*.35,f.z=t.z+c*n+u*i+v()*.35,f.y=e+Math.random()*.12,f.vx=u*d*.62-c*p*s+v()*1.3,f.vz=c*d*.62+u*p*s+v()*1.3,f.vy=a*(.45+Math.random()*.85),f.life=f.max=l*(.6+Math.random()*.7),f.s=o*(.5+Math.random()),f.kind=(h?2:0)+(Math.random()<.5?1:0),f.turn=Math.random()*6.28}#e(t,e,n,i,s,a,o,l,h){const u=this.drops[this.next];this.next=(this.next+1)%fr,Object.assign(u,{x:t,y:e,z:n,vx:i,vy:s,vz:a,life:l,max:l,s:o,kind:(h?2:0)+(Math.random()<.5?1:0),turn:Math.random()*6.28})}splash(t,e,n,i){for(let s=0,a=Math.round(30+90*i);s<a;s++){const o=Math.random()*6.28,l=Math.random()*(.8+2.4*i);this.#e(t+Math.cos(o)*.4,e+.1,n+Math.sin(o)*.4,Math.cos(o)*l,1+Math.random()*(1.5+3.8*i),Math.sin(o)*l,.25+Math.random()*.45,.7+Math.random()*.7,Math.random()<.25)}}rail(t,e,n){const[i,s]=Ot(e.heading),a=e.sog*.514444;for(const[o,l,h,u,c]of t)if(Math.random()<n*(4+a*5)*u){const d=-c*(.4+Math.random()*1.4);this.#e(o+Gt.x,l+.08,h+Gt.z,i*a*.5-s*d,.6+Math.random()*(.8+a*.22),s*a*.5+i*d,.25+Math.random()*.4,.6+Math.random()*.4,Math.random()<.2)}}burst(t,e,n){const i=Math.round(190*n);for(let s=0;s<i;s++){const a=s%2?1:-1,{contour:o,length:l}=t.spec,h=l*(.18+Math.random()*.263),u=o.halfBeam(h)*.97;this.#t(t,e+.15,h,a*u,2+Math.random()*4*n,(2+Math.random()*3.4)*n+.8,.5+Math.random()*.5,1.2,Math.random()<.28)}}update(t,e,n,i,s,a,o,l=null){const h=this.uniforms;h.uScale.value=a*1.3,h.uLight.value.copy(s.sky),h.uSunLight.value.copy(s.sun),h.uSunDir.value.copy(o);const{contour:u,length:c}=t.spec,d=c/12.19,f=u.reach+.6,p=t.speed,v=-Math.sign(t.awa||1);for(this.carry+=i*Math.max(0,p-4.5)**1.5*9;this.carry>1;){this.carry--;const x=Math.random()<.68?v:-v,y=Math.random();if(p>11&&y<.4)this.#t(t,e+.05,-c/2,x*Math.random()*u.halfBeam(-c/2)*.92,.7,.9+p*.07,.35+p*.018,.7,Math.random()<.4);else{const _=(4.6-Math.random()**1.4*5.5)*d,A=u.halfBeam(_);this.#t(t,e+.05,_,x*(A+.1),.7+p*.11,.5+p*.085,.16+p*.016,.55,Math.random()<.18)}}const g=this.position.array,m=this.info.array;this.drops.forEach((x,y)=>{if(x.life>0){const A=x.kind>1,w=A?2.6:.9;x.life-=i,x.vy-=(A?2.4:9.2)*i;const b=A?1+Math.sin(y*7.7)*.55:1;x.vx+=(n.x*.7*b-x.vx)*i*w,x.vz+=(n.y*.7*b-x.vz)*i*w,x.x+=x.vx*i,x.y+=x.vy*i,x.z+=x.vz*i,l&&x.vy<0&&x.y<e+3.4&&Math.abs(x.x-t.x)<f&&Math.abs(x.z-t.z)<f&&l.catch(x.x-Gt.x,x.y,x.z-Gt.z,x.s)&&(x.life=0)}const _=Math.max(0,x.life/x.max);g[y*3]=x.x-Gt.x,g[y*3+1]=_?x.y:-99,g[y*3+2]=x.z-Gt.z,m[y*4]=(x.kind>1?.2:1)*Math.min(1,_*2.2),m[y*4+1]=x.s*(x.kind>1?2:1)*(2.4-_*1.4),m[y*4+2]=x.kind,m[y*4+3]=x.turn}),this.position.needsUpdate=this.info.needsUpdate=!0}}class cM{constructor(t){this.n=130,this.list=Array.from({length:this.n},()=>({x:0,z:0,h:0,t:9,life:0,len:5,a:0,dx:0,dz:1}));const e=new Float32Array(this.n*4*2),n=[];for(let a=0;a<this.n;a++)e.set([0,-1,0,1,1,1,1,-1],a*8),n.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);const i=new _e,s=a=>new ge(new Float32Array(this.n*4*a),a).setUsage(qn);this.position=s(3),this.info=s(4),i.setAttribute("position",this.position),i.setAttribute("info",this.info),i.setAttribute("corner",new ge(e,2)),i.setIndex(n),this.uniforms={uLight:{value:new Mt}},this.mesh=new re(i,new we({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:Be,vertexShader:`attribute vec4 info; attribute vec2 corner; varying vec2 vC; varying float vA;
        void main() {
          vec3 dir = vec3(info.x, 0.0, info.y), p = position + dir * corner.x * info.z;
          vec3 side = normalize(cross(dir, cameraPosition - p)); float d = distance(p, cameraPosition);
          vC = corner; vA = info.w * smoothstep(3.0, 14.0, d) * (1.0 - smoothstep(170.0, 260.0, d));
          gl_Position = projectionMatrix * viewMatrix * vec4(p + side * corner.y * (0.22 + info.z * 0.05 + d * 0.0012), 1.0);
        }`,fragmentShader:`varying vec2 vC; varying float vA; uniform vec3 uLight;
        void main() { float a = vA * smoothstep(0.0, 0.5, vC.x) * smoothstep(1.0, 0.5, vC.x) * pow(1.0 - vC.y * vC.y, 2.0); gl_FragColor = vec4(uLight, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,t.add(this.mesh)}update(t,e,n){const{wind:i,player:s,sea:a}=t,o=this.position.array,l=this.info.array,h=Y((i.gust-i.tws)/5,0,1);this.uniforms.uLight.value.copy(n.sun).multiplyScalar(.43).add(n.sky).multiplyScalar(.3),this.list.forEach((u,c)=>{if(u.t+=e,u.t>u.life&&e>0){const[p,v]=Ot(i.twd);u.a=0,u.t=0,u.life=.4+Math.random()*.5;for(let g=0;g<3;g++){const m=-50+Math.random()*230,x=(Math.random()-.5)*220,y=s.x+p*m-v*x,_=s.z+v*m+p*x,A=i.at(y,_),w=Y((A.gust-.22)/.45,0,1)*h;if(w<.05)continue;const[b,T]=Ot(A.twd+180),M=A.tws*.514444;Object.assign(u,{x:y,z:_,dx:b,dz:T,v:M,h:.35+Math.random()**2*2.4,len:7+M*1.6*Math.random(),life:1.3+Math.random()*1.2,a:w*Y(A.tws/16,.4,1.5)*.15});break}}u.a&&(u.x+=u.dx*u.v*e,u.z+=u.dz*u.v*e);const d=u.a?u.a*Math.sin(Math.PI*Y(u.t/u.life,0,1)):0,f=d>.004?Math.max(0,a.displacement(u.x,u.z).y)+u.h:-50;for(let p=0;p<4;p++){const v=c*4+p;o[v*3]=u.x-Gt.x,o[v*3+1]=f,o[v*3+2]=u.z-Gt.z,l[v*4]=u.dx,l[v*4+1]=u.dz,l[v*4+2]=u.len,l[v*4+3]=d}}),this.position.needsUpdate=this.info.needsUpdate=!0}}const Oa=130,dl="uniform vec3 uMap; vec4 onMap(vec2 p) { return vec4((p - uMap.xy) * 2.0 * uMap.z, 0.0, 1.0); }",fl={transparent:!0,depthTest:!1,depthWrite:!1,side:Be,blending:Zd,blendSrc:Ol,blendDst:Ol,blendEquation:wi},uM=`
uniform sampler2D uDetail; uniform vec2 uHull;
varying vec4 vInfo;
void main() {
  float t = vInfo.x, x = abs(vInfo.y), v = vInfo.z, s = vInfo.w;
  float power = clamp((v - 0.9) / 4.2, 0.0, 1.0);
  float w = 1.75 * uHull.x + 0.16 * t + 0.35 * smoothstep(0.0, 3.0, t);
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
  float k = 9.81 / max(2.0, v * v), froude = v / (10.6 * sqrt(uHull.y));
  float open = 0.34 * min(1.0, 0.62 / max(froude, 0.1)), arm = 1.6 + s * open;
  float fade = smoothstep(0.0, 4.0, s) * exp(-s * 0.013);
  float height = 0.055 * v * pow(max(1.0, s * 0.12), -0.38);
  float band = exp(-pow((x - arm) / (0.9 + s * 0.055), 2.0));
  float h = height * band * cos(1.5 * k * (s * 0.82 + x * 0.57)) * fade;
  h += height * 0.42 * (1.0 - smoothstep(arm * 0.5, arm, x)) * cos(k * s + 2.6) * fade * exp(-s * 0.018);
  gl_FragColor = vec4(foam, air, h * power, slick);
}`,dM=`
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
}`,fM=`
varying vec2 vQ; varying vec4 vRing; // raggio, forza, età, ampiezza del riquadro
void main() {
  float r = length(vQ) * vRing.w, p = vRing.y, t = vRing.z;
  if (t < 0.0) { float gap = r - vRing.x; gl_FragColor = vec4(p * exp(-abs(gap - 0.12) * 3.2), p * 0.4 * exp(-max(gap, 0.0) * 2.0), p * 0.05 * cos(gap * 5.0) * exp(-max(gap, 0.0) * 0.9) * step(0.0, gap), 0.0); return; }
  float front = vRing.x + 1.9 * t, band = exp(-pow((r - front) / (0.7 + 0.45 * t), 2.0)), die = exp(-t * 0.75);
  gl_FragColor = vec4(p * exp(-t * 1.5) * (1.0 - smoothstep(vRing.x * 0.7, vRing.x + 0.9 + t, r)), p * exp(-t * 0.9) * exp(-r * 0.5) * 0.8, p * 0.22 * band * cos((r - front) * 4.2) * die, 0.0);
}`,pl=24;class pM{constructor(){this.points=[];const t=Oa*2,e=[];this.position=new ge(new Float32Array(t*3),3).setUsage(qn),this.info=new ge(new Float32Array(t*4),4).setUsage(qn);for(let n=0;n<Oa-1;n++){const i=n*2;e.push(i,i+1,i+2,i+1,i+3,i+2)}this.geometry=new _e,this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("info",this.info),this.geometry.setIndex(e)}update(t,e,n,i=!0){const[s,a]=Ot(t.heading),o=Math.max(0,t.speed)*.5144,l={x:t.x-s*n,z:t.z-a*n,dx:-a,dz:s,v:o,time:e},h=this.points[0],u=h?Math.hypot(l.x-h.x,l.z-h.z):1/0;if((u>60||h&&e<h.time)&&(this.points.length=0),u>1.5+o*.14&&(this.points.unshift(l),this.points.length>Oa-1&&this.points.pop()),!i)return;const c=this.position.array,d=this.info.array,f=this.points.length;let p=0,v=l;for(let g=0;g<Oa;g++){const m=g===0?l:this.points[Math.min(g,f)-1]??l;p+=Math.hypot(m.x-v.x,m.z-v.z),v=m;const x=4.5+p*.42,y=e-m.time;for(const _ of[0,1]){const A=g*2+_,w=_?x:-x;c[A*3]=m.x-Gt.x+m.dx*w,c[A*3+1]=0,c[A*3+2]=m.z-Gt.z+m.dz*w,d[A*4]=y,d[A*4+1]=w,d[A*4+2]=m.v*(g>0&&g>=f?0:1),d[A*4+3]=p}}this.position.needsUpdate=this.info.needsUpdate=!0}}class mM{constructor(t,e){this.renderer=t,this.scene=new so,this.camera=new go,this.spans=[112,900],this.uMap={value:new D(0,0,1)},this.uHull={value:new it(1,1)},this.wakeMaterial=new we({...fl,uniforms:{uMap:this.uMap,uHull:this.uHull,uDetail:{value:e}},fragmentShader:uM,vertexShader:`${dl} attribute vec4 info; varying vec4 vInfo; void main() { vInfo = info; gl_Position = onMap(position.xz); }`}),this.hullMaterial=new we({...fl,uniforms:{uMap:this.uMap,uHull:this.uHull},fragmentShader:dM,vertexShader:`${dl} uniform vec2 uHull; attribute vec4 place; attribute vec3 state; varying vec2 vQ; varying vec3 vState;
        void main() { vQ = position.xz * vec2(8.0, 11.0); vState = state; vec2 f = place.zw; gl_Position = onMap(place.xy + f * vQ.y * uHull.y + vec2(f.y, -f.x) * vQ.x * uHull.x); }`}),this.ringMaterial=new we({...fl,uniforms:{uMap:this.uMap},fragmentShader:fM,vertexShader:`${dl} attribute vec3 spot; attribute vec4 ring; varying vec2 vQ; varying vec4 vRing;
        void main() { vQ = position.xz; vRing = ring; gl_Position = onMap(spot.xy + position.xz * ring.w); }`});const n=new Ru;n.setAttribute("position",new be([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),n.setIndex([0,1,2,0,2,3]),this.spot=new Xi(new Float32Array(pl*3),3),this.ring=new Xi(new Float32Array(pl*4),4),n.setAttribute("spot",this.spot),n.setAttribute("ring",this.ring),this.rings=new re(n,this.ringMaterial),this.rings.frustumCulled=!1,this.scene.add(this.rings),this.ripples=[],this.uniforms={uFoamNear:{value:null},uFoamFar:{value:null},uNear:{value:new D},uFar:{value:new D}},this.trails=[],this.setQuality("media")}setQuality(t){const e={bassa:512,media:768,alta:1024,ultra:2048}[t];e!==this.size&&(this.size=e,this.targets?.forEach(n=>n.dispose()),this.targets=this.spans.map(()=>new qe(e,e,{type:on,depthBuffer:!1,minFilter:Le,magFilter:Le})),this.uniforms.uFoamNear.value=this.targets[0].texture,this.uniforms.uFoamFar.value=this.targets[1].texture)}setBoats(t,e){this.uHull.value.set(e.contour.widest/2.235,e.length/12.19),this.clearBoats(),this.trails=Array.from({length:t},()=>new pM),this.meshes=this.trails.map(i=>{const s=new re(i.geometry,this.wakeMaterial);return s.frustumCulled=!1,this.scene.add(s),s});const n=new Ru;n.setAttribute("position",new be([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),n.setIndex([0,1,2,0,2,3]),this.place=new Xi(new Float32Array(t*4),4),this.state=new Xi(new Float32Array(t*3),3),n.setAttribute("place",this.place),n.setAttribute("state",this.state),n.instanceCount=t,this.hulls=new re(n,this.hullMaterial),this.hulls.frustumCulled=!1,this.scene.add(this.hulls),this.splash=new Float32Array(t)}clearBoats(){this.meshes?.forEach(t=>{this.scene.remove(t),t.geometry.dispose()}),this.hulls&&(this.scene.remove(this.hulls),this.hulls.geometry.dispose())}slam(t,e){this.splash[t]=Math.min(1,this.splash[t]+e)}ripple(t,e,n,i=.6){this.ripples.push({x:t,z:e,power:Math.min(1,n),radius:i,age:0}),this.ripples.length>12&&this.ripples.shift()}#t(t,e,n){let i=0;const s=(a,o,l,h,u,c)=>{i>=pl||(this.spot.setXYZ(i,a-Gt.x,o-Gt.z,0),this.ring.setXYZW(i++,l,h,u,c))};this.ripples=this.ripples.filter(a=>(a.age+=n)<5);for(const a of this.ripples)s(a.x,a.z,a.radius,a.power,a.age,a.radius+4+a.age*2.6);for(const a of t)Math.abs(a.x-e.x)>440||Math.abs(a.z-e.z)>440||s(a.x,a.z,a.radius,Math.min(.9,.22+Math.abs(a.vy)*.35+Math.hypot(a.water.ux-a.vx,a.water.uz-a.vz)*.35+a.knock),-1,a.radius+3);this.rings.geometry.instanceCount=i,this.rings.visible=i>0,this.spot.needsUpdate=this.ring.needsUpdate=!0}update(t,e,n,i,s=[],a=!0){this.#t(s,i,n),t.forEach(({boat:p},v)=>{const g=Math.max(Math.abs(p.x-i.x),Math.abs(p.z-i.z)),m=g<520;this.trails[v].update(p,e,5.7*this.uHull.value.y,m&&(a||g<90)),this.meshes[v].visible=m;const[x,y]=Ot(p.heading);this.splash[v]*=Math.exp(-n*1.3),this.place.setXYZW(v,p.x-Gt.x,p.z-Gt.z,x,y),this.state.setXYZ(v,Math.max(0,p.speed)*.5144,Y(p.heel*Math.PI/180,-.6,.6),this.splash[v])}),this.place.needsUpdate=this.state.needsUpdate=!0;const o=this.renderer,l=o.getRenderTarget(),h=o.autoClear,u=o.getClearColor(new Mt),c=o.getClearAlpha(),[d,f]=Ot(i.heading);o.autoClear=!0,o.setClearColor(0,0),this.targets.forEach((p,v)=>{if(v&&!a)return;const g=this.spans[v],m=g/this.size,x=v?0:26,y=(A,w)=>Math.round((A+w)/m)*m-w,_=v?this.uniforms.uFar.value:this.uniforms.uNear.value;_.set(y(i.x-Gt.x-d*x,Gt.x),y(i.z-Gt.z-f*x,Gt.z),1/g),this.uMap.value.copy(_),o.setRenderTarget(p),o.render(this.scene,this.camera)}),o.setRenderTarget(l),o.autoClear=h,o.setClearColor(u,c)}}function gM(r,t="#f0c22e",e="#14202a"){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,128),i.fillStyle=e,i.font='700 92px "Barlow Condensed", Arial, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(r,64,68),i.fillText(r,192,68);const s=new Ji(n);return s.colorSpace=Ae,s}function sd(r,t){const e=new Qe,n=new re(new Ki(1.15,1.4,2.9,28,1),[new tn({map:gM(r,t),roughness:.55}),new tn({color:t,roughness:.55}),new tn({color:t,roughness:.55})]);n.position.y=1.15,n.castShadow=!0;const i=new re(new rc(1.35,.28,10,28),new tn({color:1844782,roughness:.7}));i.rotation.x=Math.PI/2,i.position.y=.05;const s=new re(new xo(.16,10,8),new oi({color:16771488}));return s.position.y=2.8,e.add(n,i,s),e}function vM(){const r=new Qe,t=(h,u=.5)=>new tn({color:h,roughness:u}),e=new Bf;e.moveTo(-1.5,-4.6),e.lineTo(1.5,-4.6),e.lineTo(1.6,1.2),e.quadraticCurveTo(1.3,3.9,0,5),e.quadraticCurveTo(-1.3,3.9,-1.6,1.2);const n=new re(new oo(e,{depth:1.5,bevelEnabled:!1}),t(15987954,.35));n.rotation.x=-Math.PI/2,n.position.y=-.45;const i=new re(new oo(e,{depth:.2,bevelEnabled:!1}),t(1924230));i.rotation.x=-Math.PI/2,i.position.y=.62,i.scale.set(1.012,1.008,1);const s=new re(new Yi(2.1,1.35,2.9),t(16316662,.4));s.position.set(0,1.7,-.3);const a=new re(new Yi(2.14,.55,2.94),t(1319468,.1));a.position.set(0,1.9,-.3);const o=new re(new Ki(.035,.045,5,8),t(13160144));o.position.set(0,4.6,-1),r.add(n,i,s,a,o),r.traverse(h=>{h.isMesh&&(h.castShadow=!0)});const l=new re(new Pi(1.5,1,8,1),new tn({color:15234107,side:Be,roughness:.8}));return l.geometry.translate(.75,0,0),l.position.set(0,6.4,-1),r.add(l),r.userData.flag=l,r}function xM(r){const t=document.createElement("canvas");t.width=192,t.height=128,r(t.getContext("2d"));const e=new Ji(t);e.colorSpace=Ae;const n=new re(new Pi(1.8,1.2,8,1),new tn({map:e,side:Be,roughness:.8}));return n.geometry.translate(.9,0,0),n.castShadow=!0,n}const _M=r=>{r.fillStyle="#f5f6f4",r.fillRect(0,0,192,128),r.fillStyle="#14324a",r.fillRect(0,0,192,14),r.fillRect(0,114,192,14),r.font='700 92px "Barlow Condensed", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("40",96,68)},yM=r=>{r.fillStyle="#1746a0",r.fillRect(0,0,192,128),r.fillStyle="#f5f6f4",r.fillRect(62,40,68,48)};class MM{constructor(t,e){const{course:n,free:i}=e;this.group=new Qe,t.add(this.group),this.scene=t,this.items=[],this.q=new jn,this.axis=new D;const s=(a,o)=>(a.traverse(l=>l.layers.enable(wo)),a.userData.size=1,this.group.add(a),this.items.push({object:a,body:o}),a);if(!i){n.marks.forEach((d,f)=>s(sd(String(f+1),"#f07a2a"),e.floats[f]));const[a,o]=e.floats.slice(-2);s(sd("P","#f0c22e"),a).userData.size=.8,this.committee=s(vM(),o);const l=new re(new Ki(.025,.025,3,6),new tn({color:13160144,roughness:.4}));l.rotation.z=Math.PI/2,l.position.set(0,5.7,-1),this.committee.add(l),this.signals=[[_M,1.35,e.signals[0].at,0],[yM,-1.35,e.signals[1].at,e.signals[2].at]].map(([d,f,p,v])=>{const g=xM(d);return g.position.set(f,2.2,-1),g.visible=!1,this.committee.add(g),{flag:g,up:p,down:v}});const{pin:h,committee:u}=n.line,c=new _e;c.setAttribute("position",new ge(new Float32Array(183),3)),this.line=new nc(c,new Qr({color:16766826,transparent:!0,opacity:.85})),this.line.frustumCulled=!1,this.lineEnds=[h,u],this.group.add(this.line)}this.beam=new re(new Ki(.3,.8,60,12,1,!0),new we({transparent:!0,depthWrite:!1,side:Be,uniforms:{uColor:{value:new Mt(16760937)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 0.34 * (1.0 - vUv.y)); }"})),this.beam.renderOrder=4,t.add(this.beam)}update(t,e,n,i){for(const{object:s,body:a}of this.items){s.position.set(a.x-Gt.x,a.y,a.z-Gt.z);const o=Math.hypot(a.tiltX,a.tiltZ),l=a.heavy?Math.PI-n*Math.PI/180:0;s.quaternion.setFromAxisAngle(this.axis.set(a.tiltZ/(o||1),0,-a.tiltX/(o||1)),o).multiply(this.q.setFromAxisAngle(this.axis.set(0,1,0),l-a.yaw));const h=a.heavy?0:a.knock*.1*Math.cos(i*17),u=s.userData.size;s.scale.set(u*(1+h),u*(1-h*.8),u*(1-h*.4))}if(this.committee){const s=this.committee.userData.flag,a=s.geometry.attributes.position;s.rotation.y=Math.PI/2;for(let c=0;c<a.count;c++)a.setZ(c,Math.sin(a.getX(c)*3-i*9)*.12*a.getX(c));a.needsUpdate=!0;const o=-t.race.clock;for(const c of this.signals){const d=o<=c.up&&o>c.down;if(c.h=c.h??(d?1:0),c.h+=((d?1:0)-c.h)*.06,c.flag.visible=c.h>.02,!c.flag.visible)continue;c.flag.position.y=2.2+2.8*c.h,c.flag.rotation.y=Math.PI/2;const f=c.flag.geometry.attributes.position;for(let p=0;p<f.count;p++)f.setZ(p,Math.sin(f.getX(p)*2.8-i*8+c.up)*.13*f.getX(p));f.needsUpdate=!0}const[l,h]=this.lineEnds,u=this.line.geometry.attributes.position;for(let c=0;c<60;c++){const d=(Math.floor(c/2)+(c%2?.6:0))/30,f=l.x+(h.x-l.x)*d,p=l.z+(h.z-l.z)*d;u.setXYZ(c,f-Gt.x,t.sea.heightAt(f,p)+.15,p-Gt.z)}u.setXYZ(60,0,-50,0),u.needsUpdate=!0,this.line.geometry.setDrawRange(0,60)}this.beam.visible=!!e,e&&this.beam.position.set(e.x-Gt.x,30,e.z-Gt.z)}dispose(){this.scene.remove(this.group,this.beam),this.group.traverse(t=>{t.geometry?.dispose(),[].concat(t.material??[]).forEach(e=>{e.map?.dispose(),e.dispose()})}),this.beam.geometry.dispose(),this.beam.material.dispose()}}function rd({contour:r},{long:t,camber:e,roofFrom:n,roofHalf:i,roofHeight:s,power:a,well:o}){const h=i.at(-1)[0];return{half:2.3,long:t,floorAt:(c,d)=>{if(Math.abs(d)>t||Math.abs(c)>r.halfBeam(d))return null;if(d<o.z&&Math.abs(c)<o.half)return o.floor;const f=r.sheer(d)+e*(1-(c/r.halfBeam(d))**2);if(d>h||d<n)return f;const p=pn(i,d);return Math.abs(c)<p?f+pn(s,d)*Math.sqrt(1-(c/p)**a):f},contour:r}}const Ih={class40:{spec:$i,scale:1,size:{z:12.19,x:4.55},nodes:["BASE","DETAIL","BOOM","RUDDER_PORT","RUDDER_STARBOARD","BASE_HULL","HELM","CREW","DISPLAY"],rudders:["RUDDER_PORT","RUDDER_STARBOARD"],livery:"taglio",vane:[18.9,1.3,-5.83],lines:[[6.1,2.235,.075,2.7],[.5,-.41,.51,1.05],[2.6,.48,.4,.07],[1.245,.037,-6.07,5.9]],deck:rd($i,{long:6.1,camber:.07,roofFrom:-2.7,power:4,well:{z:-2.7,half:1.32,floor:.6},roofHalf:[[-2.7,1.3],[-1,1.27],[.8,1.08],[2,.74],[2.9,.3]],roofHeight:[[-2.7,.62],[-1,.6],[.8,.46],[2,.24],[2.9,.01]]}),main:{tack:[0,2.55,.42],luff:16,chord:[[0,5.45],[.25,5.2],[.5,4.5],[.75,3.45],[.92,2.55],[1,1.9]],twist:13,depth:.105},heads:{solent:{tack:[0,1.66,5.5],head:[0,17.1,.78],chord:[[0,5],[.3,3.75],[.7,1.75],[1,.3]],twist:12,depth:.12,bow:0},trinchetta:{tack:[0,1.62,4.75],head:[0,13.6,.8],chord:[[0,3.75],[.5,2.05],[1,.2]],twist:10,depth:.1,bow:0},code0:{tack:[0,1.75,7.9],head:[0,18,.9],chord:[[0,7.9],[.3,6.5],[.65,3.7],[.9,1.3],[1,.25]],twist:13,depth:.135,bow:.12},gennaker:{tack:[0,1.75,7.9],head:[0,18.2,.9],chord:[[0,8.4],[.25,9],[.55,7.9],[.8,4.9],[.94,2.2],[1,.4]],twist:20,depth:.235,bow:1.1}},furls:!0,cloth:{main:"#dedfd9",head:"#dadcd7",ink:"rgba(16,24,32,.94)",through:.34},spreaders:{from:.5,sweep:.42,tip:1.2},lines3:{boom:[4.7,2.3,.44],car:[1.25,.8,-4.95],jib:[1.5,1.2,.4,.6],kite:[1.95,1.2,-4.3],lazy:[1.36,1.36,.5]},displays:{size:[.256,.156],at:[[.3,0],[0,0],[-.3,0]],z:-.0225},lamps:{bow:[.2,2.1,6],stern:[0,1.75,-6.1],cockpit:[0,2.1,-2.6],mast:[0,9,1.2]},camera:{helm:[1.15,3.15,-8.1]}},tp52:{spec:Fl,scale:1.3,size:{z:15.85,x:4.43},nodes:["BASE","DETAIL","BOOM","RUDDER","BASE_HULL","HELM","CREW","RAIL","DISPLAY","WHEEL_PORT","WHEEL_STARBOARD","RUNNER_PORT","RUNNER_STARBOARD"],rudders:["RUDDER"],livery:"onda",vane:[24,1.24,-99],lines:[[7.925,2.149,.127,1.23],[.722,-.384,.442,.54],[2.556,.911,.414,.13],[1.28,.0205,-7.88,7.5]],deck:rd(Fl,{long:7.925,camber:.085,roofFrom:-.8,power:6,well:{z:-.78,half:1.4,floor:.7},roofHalf:[[-.8,1],[.6,.92],[2,.62],[3,.24]],roofHeight:[[-.8,.24],[.6,.2],[2,.1],[3,.005]]}),main:{tack:[0,3.52,.91],luff:20.25,chord:[[0,6.95],[.25,6.2],[.5,5.15],[.75,3.8],[.92,2.65],[1,2]],twist:12,depth:.098},heads:{solent:{tack:[0,1.62,7.06],head:[0,20.5,1.34],chord:[[0,6.5],[.25,4.9],[.5,3.25],[.75,1.8],[1,.14]],twist:10,depth:.105,bow:0},trinchetta:{tack:[0,1.62,7.06],head:[0,17.6,2.22],chord:[[0,4.9],[.25,3.7],[.5,2.5],[.75,1.35],[1,.14]],twist:9,depth:.085,bow:0},code0:{tack:[0,1.78,9.96],head:[0,21.6,1.35],chord:[[0,9.8],[.3,7.8],[.65,4.2],[.9,1.5],[1,.25]],twist:13,depth:.125,bow:.15},gennaker:{tack:[0,1.78,9.96],head:[0,23.3,1.35],chord:[[0,11.4],[.25,12.4],[.55,11],[.8,6.9],[.94,3],[1,.4]],twist:20,depth:.22,bow:1.5}},cloth:{main:"#80868a",head:"#868c90",ink:"rgba(240,242,240,.92)",through:.16},spreaders:{from:.98,sweep:.4,tip:1.56},lines3:{boom:[6.92,3.17,.91],car:[1.28,.84,-6.5],jib:[1.45,1.36,.2,.5],kite:[1.86,1.28,-6.2],lazy:[1.45,1.36,.1]},displays:{size:[.29,.21],at:[[0,.25],[0,0],[0,-.25]],z:-.006},lamps:{bow:[.2,2.2,7.75],stern:[0,1.9,-7.9],cockpit:[0,2.2,-2.2],mast:[0,11,1.5]},camera:{helm:[.45,3.35,-8.9]},wheels:["WHEEL_PORT","WHEEL_STARBOARD"],runners:["RUNNER_PORT","RUNNER_STARBOARD"],crew:{helm:[.98,.7,-6.02],grind:[[0,.7,-2.82,0],[0,.7,-1.88,Math.PI],[0,.7,-4.42,0]],rail:[-5.45,-4.85,-4.25,-3.65,-3.05,-2.45,-1.85,-1.25]}}},ho=6,wM=160,ml={bassa:1.075,media:1.055,alta:1.042,ultra:1.032},ad={bassa:11,media:13,alta:18,ultra:18},SM={bassa:128,media:192,alta:256,ultra:336},pp=`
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
}`,bM=`
${cp}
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
}`,TM=`
precision highp float;
#include <packing>
${cp}
${dc}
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
uniform vec4 uLines[4];              // forma dello scafo: vedi LOOKS.lines
uniform int uHulls;                // quante sono abbastanza vicine da contare
uniform float uReach;              // distanza della più lontana fra queste
varying vec3 vPos; varying vec2 vBase;

/** Vero se il punto cade dentro uno scafo: lì l'acqua non c'è, nemmeno con la barca sbandata. */
bool insideHull(vec3 p) {
  for (int i = 0; i < ${ho}; i++) {
    if (i >= uHulls) break;
    vec3 q = (uBoats[i] * vec4(p, 1.0)).xyz;
    if (q.z < uLines[3].z || q.z > uLines[3].w || abs(q.x) > uLines[0].y) continue;
    float fore = max(q.z, 0.0) / uLines[0].x, aft = max(-q.z, 0.0) / uLines[0].x;
    float beam = uLines[0].y * (1.0 - uLines[0].z * aft * aft) * pow(max(0.0, 1.0 - pow(fore, uLines[0].w)), uLines[1].x);
    float keel = uLines[1].y + uLines[1].z * aft * aft + uLines[1].w * pow(fore, uLines[2].x);
    float w = beam * pow(clamp((q.y - keel) / uLines[2].y, 0.0, 1.0), uLines[2].z) - uLines[2].w;
    if (abs(q.x) < w && q.y < uLines[3].x + uLines[3].y * q.z) return true; // oltre la falchetta l'acqua sale in coperta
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
  float g = texture2D(uGust, cell / ${Ri.toFixed(1)}).r * 2.0 - 1.0;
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
}`;function EM(r,t,e=1.2,n=9e3){const i=[0];for(let l=e;l<n;l*=r)i.push(l);i.push(n);const s=[],a=[];for(const l of i)for(let h=0;h<t;h++){const u=h/t*Math.PI*2;s.push(Math.sin(u)*l,0,Math.cos(u)*l)}for(let l=0;l<i.length-1;l++)for(let h=0;h<t;h++){const u=l*t+h,c=l*t+(h+1)%t,d=u+t,f=c+t;a.push(u,d,c,c,d,f)}const o=new _e;return o.setAttribute("position",new be(s,3)),o.setIndex(a),o}const od=new Vt().makeTranslation(1e5,0,0);class AM{constructor(t,e,n,i,s){this.sky=e,this.uniforms={...wr,...e.shared,...s.uniforms,uSkyLight:{value:e.light.sky},uDetail:{value:n},uGust:{value:i},uGustMap:{value:new ie},uWindDir:{value:new it(1,0)},uFoam:{value:new D(1,.1,0)},uTime:{value:0},uWind:{value:10},uGustSpread:{value:3},uPuff:{value:0},uPixel:{value:.001},uVariance:{value:.01},uHaze:{value:1e-4},uCenter:{value:new it},uGrowth:{value:ml.media},uShadow:{value:null},uShadowMatrix:{value:new Vt},uHasShadow:{value:0},uLines:{value:Ih.class40.lines.map(a=>new ie(...a))},uHulls:{value:0},uReach:{value:0},uBoats:{value:Array.from({length:ho},()=>od.clone())},uMirror:{value:null},uMirrorMatrix:{value:new Vt},uHasMirror:{value:0}},this.material=new we({uniforms:this.uniforms,vertexShader:bM,fragmentShader:TM,defines:{LIT_WAVES:ad.media,BOAT_SHADOW:1,HULL_WAVES:1,HULL_RANGE:"150.0",MIRROR:1,FINE_WATER:1}}),this.mesh=new re(new _e,this.material),this.mesh.frustumCulled=!1,t.add(this.mesh),this.setQuality("media")}setQuality(t,e=!1){if(t===this.quality&&e===this.screen)return;this.quality=t,this.screen=e,this.mesh.geometry.dispose(),this.mesh.geometry=EM(ml[t],SM[t]),this.uniforms.uGrowth.value=ml[t];const n=t==="bassa";Object.assign(this.material.defines,{LIT_WAVES:ad[t],BOAT_SHADOW:n?0:1,HULL_WAVES:n?0:1,HULL_RANGE:t==="media"?"150.0":"260.0",MIRROR:n?0:e?2:1,FINE_WATER:{bassa:0,media:1}[t]??2}),this.material.needsUpdate=!0}setHull(t){t.lines.forEach((e,n)=>this.uniforms.uLines.value[n].set(...e))}update(t,e,n,i,s,a){const o=this.uniforms,{sea:l,wind:h}=t;o.uCenter.value.set(e.x,e.z),o.uTime.value=t.time%4e3,o.uWind.value=h.tws,o.uGustSpread.value=h.gust-h.tws,o.uPuff.value=Y((h.gust-h.tws)/Math.max(4,h.tws*.28),0,1),o.uPixel.value=2*Math.tan(i.fov*Math.PI/360)/Math.max(1,s),o.uHaze.value=1/Pe(17e3,2600,qi(.55,1,this.sky.cover));const[u,c]=h.axis,d=h.toMap(Gt.x,Gt.z),f=T=>(-T%Ri+Ri)%Ri;o.uGustMap.value.set(u,c,f(d[0]),f(d[1])),o.uWindDir.value.copy(n).normalize();const p=Y(Dy(h.tws)*1.1*Y(l.hs/Math.max(.05,t.base.hs),.2,2),1e-5,.3),v=Math.sqrt(-2*Math.log(p)),g=v-(2.30753+.27061*v)/(1+.99229*v+.04481*v*v),m=this.material.defines.LIT_WAVES,x=l.foldDeviation(m)*l.gain;o.uFoam.value.set(g*x,Math.max(.01,x*.45),Y((h.tws-25)/15,0,1)),o.uVariance.value=l.waves.slice(0,m).reduce((T,M)=>T+(M.k*M.a*l.gain)**2/2,0);let y=0,_=0;const A=a.length>1?[...a].sort((T,M)=>T.range-M.range):a;for(let T=0;T<ho;T++){const M=o.uBoats.value[T],S=A[T];S&&S.range<wM?(S.root.updateMatrix(),M.copy(S.root.matrix).invert(),y=T+1,_=Math.max(_,S.range+14)):M.copy(od)}o.uHulls.value=y,o.uReach.value=_;const{shadow:w,castShadow:b}=this.sky.sun;o.uHasShadow.value=b&&w.map&&this.sky.cover<.8?1:0,w.map&&(o.uShadow.value=w.map.texture,o.uShadowMatrix.value.copy(w.matrix))}}const fc=(r,t,e)=>(r.onBeforeCompile=n=>{e(n)},r.customProgramCacheKey=()=>t,r),pc={value:.001};function Nh(r,t=null){const e=!!t,n=r.name==="accent",i=r.name==="nonskid",s=r.name==="wire",a=r.name==="suit"||r.name==="matte",o=r.name==="carbon";s&&(r.transparent=!0,r.depthWrite=!1);const l=r.userData.air={uAir:{value:new D},uVane:{value:new D(18.9,1.3,-5.83)}};return fc(r,`boat-${i}-${s}-${a}-${o}-${e}-${n}-${r.name==="hull"}`,h=>{h.uniforms.uPixelSize=pc,n&&Object.assign(h.uniforms,l),e&&(Object.assign(h.uniforms,t),CM(h,r.name==="hull")),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;
${n?"uniform vec3 uAir, uVane;":""}${s?"uniform float uPixelSize; varying float vThin;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal = position;
${n?RM:""}${s?`
        // Un cavo lontano non scende mai sotto un pixel: si allarga e diventa trasparente, senza spezzarsi in trattini.
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz), need = away * uPixelSize * 0.62;
        vThin = clamp(0.010 / max(need, 0.0001), 0.28, 1.0); transformed += normal * max(0.0, need - 0.008);`:""}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
        reflectedLight.directDiffuse *= 0.55 + 0.45 * smoothstep(0.1, 0.7, boatLight);`)})}const RM=`
  if (position.y > uVane.x) {
    float c = cos(uAir.x), s = sin(uAir.x); vec2 q = vec2(position.x, position.z - uVane.y);
    transformed.xz = vec2(q.x * c + q.y * s, -q.x * s + q.y * c) + vec2(0.0, uVane.y);
  } else if (position.y > 2.4 && position.z < uVane.z + 0.01) {
    float d = uVane.z - position.z, a = uAir.x + 3.14159, k = clamp(uAir.y * 0.09, 0.0, 1.0);
    transformed.xz = vec2(position.x, uVane.z) + vec2(sin(a), cos(a)) * d * mix(0.5, 1.0, k);
    transformed.xz += vec2(cos(a), -sin(a)) * sin(d * 16.0 - uAir.z * (6.0 + uAir.y * 0.9)) * d * 0.28;
    transformed.y -= d * (1.0 - k) * 0.8;
  }`;function CM(r,t){r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vUpward;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vUpward = normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vUpward; uniform sampler2D uDeck, uSides, uDeckDetail; uniform float uDeckTime; uniform vec2 uDeckRun, uDeckSize;
      float seaFilm = 0.0, seaWet = 0.0, seaFoam = 0.0; vec2 seaRipple = vec2(0.0);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      {
        vec4 w = texture2D(uDeck, vLocal.xz / (2.0 * uDeckSize) + 0.5);
        float up = smoothstep(0.15, 0.65, vUpward.y) * (1.0 - smoothstep(2.0, 2.3, vLocal.y));
        seaFilm = w.r * w.r * up; seaWet = w.g * mix(0.55, 1.0, up);
        ${t?`
        float edge = texture2D(uSides, vec2(vLocal.z / (2.0 * uDeckSize.y) + 0.5, vLocal.x > 0.0 ? 0.25 : 0.75)).r * 2.5 - 0.5;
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
      normal = normalize(normal + (viewMatrix * vec4(seaRipple.x, 0.0, seaRipple.y, 0.0)).xyz * 1.4);`)}function PM(r,t){return fc(r,`sail-${t}`,e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
      #endif`)})}function LM(r,t){return fc(r,`rope-${t}`,e=>{e.uniforms.uPixelSize=pc,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uPixelSize;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz);
        transformed += normal * max(0.0, away * uPixelSize * 0.62 - ${t.toFixed(4)});`)})}const ld=40,hd=[1,.88,.77,.68,.6];class DM{constructor(){this.last=0,this.level=0,this.ceiling=0,this.good=0,this.poor=0,this.times=[],this.clock=0}get scale(){return hd[this.level]}due(t,e){const n=t-this.last;return e<=0||n<1e3/e-3?0:(this.last=t,n/1e3)}reset(){this.times.length=0,this.good=this.poor=0}judge(t,e){if(this.clock+=t,t>.5)return this.times.length=0,null;if(this.times.push(t),this.times.length<ld)return null;const n=[...this.times].sort((s,a)=>s-a)[Math.floor(ld*.6)]*e;if(this.times.length=0,n>1.28)return this.good=0,this.level<hd.length-1?(this.level++,this.ceiling=this.level,this.raised=this.clock,"scala"):++this.poor>=3?(this.poor=0,"meno"):null;this.poor=0,this.good++;const i=this.level<=this.ceiling&&this.clock-(this.raised??-1e9)<90?40:8;return this.level>0&&this.good>=i?(this.good=0,this.level--,"scala"):null}}function cd(r,t){if(t===vm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===bh||t===mf){let e=r.getIndex();if(e===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===bh)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class IM extends Zs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new OM(e)}),this.register(function(e){return new kM(e)}),this.register(function(e){return new jM(e)}),this.register(function(e){return new YM(e)}),this.register(function(e){return new KM(e)}),this.register(function(e){return new HM(e)}),this.register(function(e){return new VM(e)}),this.register(function(e){return new GM(e)}),this.register(function(e){return new WM(e)}),this.register(function(e){return new FM(e)}),this.register(function(e){return new XM(e)}),this.register(function(e){return new BM(e)}),this.register(function(e){return new $M(e)}),this.register(function(e){return new qM(e)}),this.register(function(e){return new UM(e)}),this.register(function(e){return new ZM(e)}),this.register(function(e){return new JM(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const h=Pr.extractUrlBase(t);a=Pr.resolveURL(h,this.path)}else a=Pr.extractUrlBase(t);this.manager.itemStart(t);const o=function(h){i?i(h):console.error(h),s.manager.itemError(t),s.manager.itemEnd(t)},l=new $f(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(h){try{s.parse(h,a,function(u){e(u),s.manager.itemEnd(t)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===mp){try{a[se.KHR_BINARY_GLTF]=new QM(t)}catch(c){i&&i(c);return}s=JSON.parse(a[se.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new dw(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const c=this.pluginCallbacks[u](h);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[c.name]=c,a[c.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const c=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(c){case se.KHR_MATERIALS_UNLIT:a[c]=new zM;break;case se.KHR_DRACO_MESH_COMPRESSION:a[c]=new tw(s,this.dracoLoader);break;case se.KHR_TEXTURE_TRANSFORM:a[c]=new ew;break;case se.KHR_MESH_QUANTIZATION:a[c]=new nw;break;default:d.indexOf(c)>=0&&o[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}h.setExtensions(a),h.setPlugins(o),h.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function NM(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const se={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class UM{constructor(t){this.parser=t,this.name=se.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let h;const u=new Mt(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],sn);const c=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new jf(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Ph(u),h.distance=c;break;case"spot":h=new Tg(u),h.distance=c,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),zn(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(h),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}}class zM{constructor(){this.name=se.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(t,e,n){const i=[];t.color=new Mt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],sn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ae))}return Promise.all(i)}}class FM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class OM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new it(o,o)}return Promise.all(s)}}class kM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class BM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class HM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Mt(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],sn)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Ae)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class VM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class GM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Mt().setRGB(o[0],o[1],o[2],sn),Promise.all(s)}}class WM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class XM{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Mt().setRGB(o[0],o[1],o[2],sn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,Ae)),Promise.all(s)}}class qM{constructor(t){this.parser=t,this.name=se.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class $M{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class jM{constructor(t){this.parser=t,this.name=se.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class YM{constructor(t){this.parser=t,this.name=se.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return n.loadTextureImage(t,a.source,l)}}class KM{constructor(t){this.parser=t,this.name=se.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return n.loadTextureImage(t,a.source,l)}}class ZM{constructor(t){this.name=se.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,h=i.byteLength||0,u=i.count,c=i.byteStride,d=new Uint8Array(o,l,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,c,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*c);return a.decodeGltfBuffer(new Uint8Array(f),u,c,d,i.mode,i.filter),f})})}else return null}}class JM{constructor(t){this.name=se.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const h of i.primitives)if(h.mode!==_n.TRIANGLES&&h.mode!==_n.TRIANGLE_STRIP&&h.mode!==_n.TRIANGLE_FAN&&h.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const h in a)o.push(this.parser.getDependency("accessor",a[h]).then(u=>(l[h]=u,l[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(h=>{const u=h.pop(),c=u.isGroup?u.children:[u],d=h[0].count,f=[];for(const p of c){const v=new Vt,g=new D,m=new jn,x=new D(1,1,1),y=new Lf(p.geometry,p.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&x.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,v.compose(g,m,x));for(const _ in l)if(_==="_COLOR_0"){const A=l[_];y.instanceColor=new Xi(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);Se.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const mp="glTF",pr=12,ud={JSON:1313821514,BIN:5130562};class QM{constructor(t){this.name=se.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-pr,s=new DataView(t,pr);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===ud.JSON){const h=new Uint8Array(t,pr+a,o);this.content=n.decode(h)}else if(l===ud.BIN){const h=pr+a;this.body=t.slice(h,h+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class tw{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=se.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},h={};for(const u in a){const c=Uh[u]||u.toLowerCase();o[c]=a[u]}for(const u in t.attributes){const c=Uh[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[t.attributes[u]],f=Ds[d.componentType];h[c]=f.name,l[c]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(u){return new Promise(function(c,d){i.decodeDracoFile(u,function(f){for(const p in f.attributes){const v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}c(f)},o,h,sn,d)})})}}class ew{constructor(){this.name=se.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class nw{constructor(){this.name=se.KHR_MESH_QUANTIZATION}}class gp extends ta{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,h=o*3,u=i-e,c=(n-e)/u,d=c*c,f=d*c,p=t*h,v=p-h,g=-2*f+3*d,m=f-d,x=1-g,y=m-d+c;for(let _=0;_!==o;_++){const A=a[v+_+o],w=a[v+_+l]*u,b=a[p+_+o],T=a[p+_]*u;s[_]=x*A+y*w+g*b+m*T}return s}}const iw=new jn;class sw extends gp{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return iw.fromArray(s).normalize().toArray(s),s}}const _n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dd={9728:nn,9729:Le,9984:of,9985:Ga,9986:xr,9987:Mn},fd={33071:Ti,33648:eo,10497:di},gl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rw={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Br},vl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aw(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),r.DefaultMaterial}function ki(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function zn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ow(r,t,e){let n=!1,i=!1,s=!1;for(let h=0,u=t.length;h<u;h++){const c=t[h];if(c.POSITION!==void 0&&(n=!0),c.NORMAL!==void 0&&(i=!0),c.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let h=0,u=t.length;h<u;h++){const c=t[h];if(n){const d=c.POSITION!==void 0?e.getDependency("accessor",c.POSITION):r.attributes.position;a.push(d)}if(i){const d=c.NORMAL!==void 0?e.getDependency("accessor",c.NORMAL):r.attributes.normal;o.push(d)}if(s){const d=c.COLOR_0!==void 0?e.getDependency("accessor",c.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(h){const u=h[0],c=h[1],d=h[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=c),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function lw(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hw(r){let t;const e=r.extensions&&r.extensions[se.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+xl(e.attributes):t=r.indices+":"+xl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+xl(r.targets[n]);return t}function xl(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function zh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cw(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const uw=new Vt;class dw{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new NM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Sg(this.options.manager):this.textureLoader=new Rg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $f(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ki(s,o,i),zn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[h,u]of a.children.entries())s(u,o.children[h])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[se.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Pr.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=gl[i.type],o=Ds[i.componentType],l=i.normalized===!0,h=new o(i.count*a);return Promise.resolve(new ge(h,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=gl[i.type],h=Ds[i.componentType],u=h.BYTES_PER_ELEMENT,c=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(f&&f!==c){const m=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let y=e.cache.get(x);y||(v=new h(o,m*f,i.count*f/u),y=new Af(v,f/u),e.cache.add(x,y)),g=new Xr(y,l,d%f/u,p)}else o===null?v=new h(i.count*l):v=new h(o,d,i.count*l),g=new ge(v,l,p);if(i.sparse!==void 0){const m=gl.SCALAR,x=Ds[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new x(a[1],y,i.sparse.count*m),w=new h(a[2],_,i.sparse.count*l);o!==null&&(g=new ge(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,T=A.length;b<T;b++){const M=A[b];if(g.setX(M,w[b*l]),l>=2&&g.setY(M,w[b*l+1]),l>=3&&g.setZ(M,w[b*l+2]),l>=4&&g.setW(M,w[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return u.magFilter=dd[d.magFilter]||Le,u.minFilter=dd[d.minFilter]||Mn,u.wrapS=fd[d.wrapS]||di,u.wrapT=fd[d.wrapT]||di,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==Le,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(c=>c.clone());const a=i.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",h=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(c){h=!0;const d=new Blob([c],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(c){return new Promise(function(d,f){let p=d;e.isImageBitmapLoader===!0&&(p=function(v){const g=new Ue(v);g.needsUpdate=!0,d(g)}),e.load(Pr.resolveURL(c,s.path),p,void 0,f)})}).then(function(c){return h===!0&&o.revokeObjectURL(l),zn(c,a),c.userData.mimeType=a.mimeType||cw(a.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),c});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[se.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[se.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[se.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Df,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Qr,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return tn}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},l=s.extensions||{},h=[];if(l[se.KHR_MATERIALS_UNLIT]){const c=i[se.KHR_MATERIALS_UNLIT];a=c.getMaterialType(),h.push(c.extendParams(o,s,e))}else{const c=s.pbrMetallicRoughness||{};if(o.color=new Mt(1,1,1),o.opacity=1,Array.isArray(c.baseColorFactor)){const d=c.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],sn),o.opacity=d[3]}c.baseColorTexture!==void 0&&h.push(e.assignTexture(o,"map",c.baseColorTexture,Ae)),o.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,o.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(o,"metalnessMap",c.metallicRoughnessTexture)),h.push(e.assignTexture(o,"roughnessMap",c.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=Be);const u=s.alphaMode||vl.OPAQUE;if(u===vl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===vl.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==oi&&(h.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new it(1,1),s.normalTexture.scale!==void 0)){const c=s.normalTexture.scale;o.normalScale.set(c,c)}if(s.occlusionTexture!==void 0&&a!==oi&&(h.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==oi){const c=s.emissiveFactor;o.emissive=new Mt().setRGB(c[0],c[1],c[2],sn)}return s.emissiveTexture!==void 0&&a!==oi&&h.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,Ae)),Promise.all(h).then(function(){const c=new a(o);return s.name&&(c.name=s.name),zn(c,s),e.associations.set(c,{materials:t}),s.extensions&&ki(i,c,s),c})}createUniqueName(t){const e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[se.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return pd(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const h=t[o],u=hw(h),c=i[u];if(c)a.push(c.promise);else{let d;h.extensions&&h.extensions[se.KHR_DRACO_MESH_COMPRESSION]?d=s(h):d=pd(new _e,h,e),i[u]={primitive:h,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,h=a.length;l<h;l++){const u=a[l].material===void 0?aw(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(l){const h=l.slice(0,l.length-1),u=l[l.length-1],c=[];for(let f=0,p=u.length;f<p;f++){const v=u[f],g=a[f];let m;const x=h[f];if(g.mode===_n.TRIANGLES||g.mode===_n.TRIANGLE_STRIP||g.mode===_n.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new M0(v,x):new re(v,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===_n.TRIANGLE_STRIP?m.geometry=cd(m.geometry,mf):g.mode===_n.TRIANGLE_FAN&&(m.geometry=cd(m.geometry,bh));else if(g.mode===_n.LINES)m=new nc(v,x);else if(g.mode===_n.LINE_STRIP)m=new vo(v,x);else if(g.mode===_n.LINE_LOOP)m=new A0(v,x);else if(g.mode===_n.POINTS)m=new If(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&lw(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),zn(m,s),g.extensions&&ki(i,m,g),e.assignFinalMaterial(m),c.push(m)}for(let f=0,p=c.length;f<p;f++)e.associations.set(c[f],{meshes:t,primitives:f});if(c.length===1)return s.extensions&&ki(i,c[0],s),c[0];const d=new Qe;s.extensions&&ki(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,p=c.length;f<p;f++)d.add(c[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ge(Wm.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new _o(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),zn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let h=0,u=a.length;h<u;h++){const c=a[h];if(c){o.push(c);const d=new Vt;s!==null&&d.fromArray(s.array,h*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new tc(o,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],h=[],u=[];for(let c=0,d=i.channels.length;c<d;c++){const f=i.channels[c],p=i.samplers[f.sampler],v=f.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),h.push(p),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(h),Promise.all(u)]).then(function(c){const d=c[0],f=c[1],p=c[2],v=c[3],g=c[4],m=[];for(let y=0,_=d.length;y<_;y++){const A=d[y],w=f[y],b=p[y],T=v[y],M=g[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const S=n._createAnimationTracks(A,w,b,T,M);if(S)for(let C=0;C<S.length;C++)m.push(S[C])}const x=new gg(s,void 0,m);return zn(x,i),x})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,h=i.weights.length;l<h;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let h=0,u=o.length;h<u;h++)a.push(n.getDependency("node",o[h]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(h){const u=h[0],c=h[1],d=h[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,uw)});for(let f=0,p=c.length;f<p;f++)u.add(c[f]);return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(h){return i._getNodeRef(i.cameraCache,s.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){o.push(h)}),this.nodeCache[t]=Promise.all(o).then(function(h){let u;if(s.isBone===!0?u=new Pf:h.length>1?u=new Qe:h.length===1?u=h[0]:u=new Se,u!==h[0])for(let c=0,d=h.length;c<d;c++)u.add(h[c]);if(s.name&&(u.userData.name=s.name,u.name=a),zn(u,s),s.extensions&&ki(n,u,s),s.matrix!==void 0){const c=new Vt;c.fromArray(s.matrix),u.applyMatrix4(c)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const c=i.associations.get(u);i.associations.set(u,{...c})}return i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Qe;n.name&&(s.name=i.createUniqueName(n.name)),zn(s,n),n.extensions&&ki(e,s,n);const a=n.nodes||[],o=[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,c=l.length;u<c;u++)s.add(l[u]);const h=u=>{const c=new Map;for(const[d,f]of i.associations)(d instanceof Ln||d instanceof Ue)&&c.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&c.set(d,f)}),c};return i.associations=h(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,l=[];_i[s.path]===_i.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let h;switch(_i[s.path]){case _i.weights:h=Gs;break;case _i.rotation:h=Ws;break;case _i.translation:case _i.scale:h=Xs;break;default:switch(n.itemSize){case 1:h=Gs;break;case 2:case 3:default:h=Xs;break}break}const u=i.interpolation!==void 0?rw[i.interpolation]:Hr,c=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new h(l[d]+"."+_i[s.path],e.array,c,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=zh(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ws?sw:gp;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fw(r,t,e){const n=t.attributes,i=new Yn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(h[0],h[1],h[2])),o.normalized){const u=zh(Ds[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new D,l=new D;for(let h=0,u=s.length;h<u;h++){const c=s[h];if(c.POSITION!==void 0){const d=e.json.accessors[c.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=zh(Ds[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new In;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function pd(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=Uh[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return le.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${le.workingColorSpace}" not supported.`),zn(r,t),fw(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?ow(r,t.targets,e):r})}const pw=""+new URL("class40-BsCv9fbD.glb",import.meta.url).href,mw=""+new URL("tp52-JYbghz-V.glb",import.meta.url).href,Ie=20,Ne=64;class gw{constructor(t,e){this.deck=e,this.dx=2*e.half/Ie,this.dz=2*e.long/Ne,this.xs=Float32Array.from({length:Ie},(o,l)=>-e.half+(l+.5)*this.dx),this.zs=Float32Array.from({length:Ne},(o,l)=>-e.long+(l+.5)*this.dz);const{xs:n,zs:i}=this,{floorAt:s}=e;this.film=new Float32Array(Ie*Ne),this.wet=new Float32Array(Ie*Ne),this.flow=new Float32Array(Ie*Ne),this.floor=Float32Array.from({length:Ie*Ne},(o,l)=>s(n[l%Ie],i[Math.floor(l/Ie)])??-9),this.level=new Float32Array(Ie*Ne),this.next=new Float32Array(Ie*Ne),this.line=[new Float32Array(Ne).fill(.12),new Float32Array(Ne).fill(.12)];const a=(o,l)=>{const h=new Jr(new Uint8Array(o*l*4),o,l);return h.minFilter=h.magFilter=Le,h};this.map=a(Ie,Ne),this.sides=a(Ne,2),this.sides.minFilter=this.sides.magFilter=Le,this.uniforms={uDeck:{value:this.map},uSides:{value:this.sides},uDeckTime:{value:0},uDeckDetail:{value:t},uDeckRun:{value:new it},uDeckSize:{value:new it(e.half,e.long)}},this.inverse=new Vt,this.p=new D,this.rail=[],this.dunk=0}#t(t,e){const n=Math.floor((t+this.deck.half)/this.dx),i=Math.floor((e+this.deck.long)/this.dz);return n<0||i<0||n>=Ie||i>=Ne?-1:i*Ie+n}add(t,e,n){const i=this.#t(t,e);i>=0&&this.floor[i]>-1&&(this.film[i]=Math.min(.14,this.film[i]+n))}wash(t){const{xs:e,zs:n}=this,i=this.deck.long*.2,s=this.deck.long*.41;for(let a=0;a<Ne;a++)if(n[a]>i)for(let o=0;o<Ie;o++)this.add(e[o],n[a],.055*t*Y((n[a]-i)/s,0,1)*(.5+Math.random()))}catch(t,e,n,i){const s=this.p.set(t,e,n).applyMatrix4(this.inverse);if(Math.abs(s.x)>this.deck.half||Math.abs(s.z)>this.deck.long)return!1;const a=this.#t(s.x,s.z);return a<0||this.floor[a]<-1||s.y>this.floor[a]+.05||s.y<this.floor[a]-.7?!1:(this.film[a]=Math.min(.14,this.film[a]+.004*i),!0)}update(t,e,n,i,s,a){if(n.updateMatrixWorld(),this.inverse.copy(n.matrixWorld).invert(),this.rail.length=0,t>0){const{film:h,wet:u,floor:c,level:d,flow:f,xs:p,zs:v}=this,{contour:g}=this.deck,m=Math.sin(qt(e.heel)),x=Math.sin(qt(e.pitch))+Y((e.speed-(this.speed??e.speed))*.5,-.1,.1);this.speed=e.speed;let y=0;for(let T=0;T<Ne;T+=2)for(const M of[1,-1]){const S=v[T],C=g.halfBeam(S),I=this.p.set(M*C,g.sheer(S),S).applyMatrix4(n.matrixWorld),U=i.heightAt(I.x+s.x,I.z+s.z)+Math.max(0,e.speed-4)*.012*(M*e.heel>0?1:0),B=U-I.y,z=this.line[M>0?0:1],F=Y(g.sheer(S)+B/Math.max(.5,Math.cos(qt(e.heel)))+.1,-.4,2);for(const W of[T,T+1])z[W]=Math.max(F,z[W]-t*.035*(1+4*Math.max(0,z[W]-.5)));if(B>0){y=Math.max(y,B),this.rail.push([I.x,U,I.z,Math.min(1,B*4),M]);for(const W of[T,T+1])for(let O=0;O<3;O++)this.add(M*(C-.12-O*this.dx),v[W],Math.min(.1,B)*t*(5-O*1.5))}}this.dunk+=(y-this.dunk)*Math.min(1,t*4);const _=Math.max(.2,Math.cos(qt(e.heel)));for(let T=0;T<h.length;T++)d[T]=c[T]<-1?-9:(c[T]+h[T])*_-p[T%Ie]*m+v[T/Ie|0]*x;this.next.set(h);const A=(T,M,S)=>{if(c[T]<-1&&c[M]<-1)return;const C=d[T]-d[M],I=C>0?T:M,U=C>0?M:T;if(h[I]<1e-5)return;const B=Math.min(1,Math.sqrt(Math.abs(C))*5.5*(.35+Math.sqrt(h[I])*5)*S),z=h[I]*.24*B;this.next[I]-=z,c[U]>-1&&(this.next[U]+=z),f[I]=Math.max(f[I],B)},w=t/.0167;for(let T=0;T<f.length;T++)f[T]*=Math.exp(-t*3);for(let T=0;T<Ne;T++)for(let M=0;M<Ie;M++){const S=T*Ie+M;M+1<Ie?A(S,S+1,w):c[S]>-1&&d[S]<d[S-1]&&(this.next[S]*=Math.exp(-t*4)),T+1<Ne?A(S,S+Ie,w):this.next[S]*=Math.exp(-t*4),T===0&&(this.next[S]*=Math.exp(-t*6))}h.set(this.next);const b=Math.exp(-t/40);for(let T=0;T<h.length;T++)h[T]=Math.max(0,h[T]-t*25e-5),u[T]=Math.max(u[T]*b,Y(h[T]*900,0,1),a?.9:0),a&&Math.random()<t*.6&&(h[T]+=.0012);this.uniforms.uDeckTime.value+=t,this.uniforms.uDeckRun.value.set(m,-x)}const o=this.map.image.data,l=this.sides.image.data;for(let h=0;h<this.film.length;h++)o[h*4]=255*Math.sqrt(Y(this.film[h]/.09,0,1)),o[h*4+1]=255*this.wet[h],o[h*4+2]=255*Y(this.flow[h],0,1),o[h*4+3]=255;for(let h=0;h<2;h++)for(let u=0;u<Ne;u++)l[(h*Ne+u)*4]=255*Y((this.line[h][u]+.5)/2.5,0,1);this.map.needsUpdate=this.sides.needsUpdate=!0}dispose(){this.map.dispose(),this.sides.dispose()}}const dn=11,xn=5,mr=1/90;class ka{constructor(t,e,n=.011){this.r=n,this.now=new Float32Array(dn*3),this.old=new Float32Array(dn*3),this.slack=0,this.ready=!1,this.carry=0;const i=[],s=new _e;for(let a=0;a<dn-1;a++)for(let o=0;o<xn;o++){const l=a*xn+o,h=a*xn+(o+1)%xn;i.push(l,h,l+xn,h,h+xn,l+xn)}this.position=new ge(new Float32Array(dn*xn*3),3).setUsage(qn),this.normal=new ge(new Float32Array(dn*xn*3),3).setUsage(qn),s.setAttribute("position",this.position),s.setAttribute("normal",this.normal),s.setIndex(i),this.mesh=new re(s,LM(new tn({color:e,roughness:.9,side:Be}),n)),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,t.add(this.mesh),this.u=new D,this.v=new D,this.d=new D}set(t,e,n,i,s){const a=this.now,o=this.old,l=(dn-1)*3,h=Math.hypot(a[0]-t.x,a[1]-t.y,a[2]-t.z)>4||Math.hypot(a[l]-e.x,a[l+1]-e.y,a[l+2]-e.z)>4;if(!this.ready||h){for(let c=0;c<dn;c++){const d=c/(dn-1);for(const[f,p]of["x","y","z"].entries())a[c*3+f]=o[c*3+f]=t[p]+(e[p]-t[p])*d}this.ready=!0}this.slack+=(n-this.slack)*Math.min(1,s*5);const u=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)*(1.001+this.slack)/(dn-1);for(this.carry=Math.min(this.carry+s,mr*4);this.carry>=mr;){this.carry-=mr;for(let c=1;c<dn-1;c++)for(let d=0;d<3;d++){const f=c*3+d,p=(a[f]-o[f])*.985;o[f]=a[f],a[f]+=p+i[d]*mr*mr}for(let c=0;c<7;c++){a[0]=t.x,a[1]=t.y,a[2]=t.z,a[l]=e.x,a[l+1]=e.y,a[l+2]=e.z;for(let d=0;d<dn-1;d++){const f=d*3,p=a[f+3]-a[f],v=a[f+4]-a[f+1],g=a[f+5]-a[f+2],m=Math.hypot(p,v,g)||1e-6;if(m<=u)continue;const x=(m-u)/m*.5;a[f]+=p*x,a[f+1]+=v*x,a[f+2]+=g*x,a[f+3]-=p*x,a[f+4]-=v*x,a[f+5]-=g*x}}}a[0]=t.x,a[1]=t.y,a[2]=t.z,a[l]=e.x,a[l+1]=e.y,a[l+2]=e.z,this.#t()}#t(){const t=this.now,e=this.position.array,n=this.normal.array,{u:i,v:s,d:a}=this;for(let o=0;o<dn;o++){const l=Math.max(0,o-1)*3,h=Math.min(dn-1,o+1)*3;a.set(t[h]-t[l],t[h+1]-t[l+1],t[h+2]-t[l+2]).normalize(),i.set(0,1,0),Math.abs(a.y)>.95&&i.set(1,0,0),i.addScaledVector(a,-i.dot(a)).normalize(),s.crossVectors(a,i);for(let u=0;u<xn;u++){const c=u/xn*Math.PI*2,d=Math.cos(c),f=Math.sin(c),p=(o*xn+u)*3,v=i.x*d+s.x*f,g=i.y*d+s.y*f,m=i.z*d+s.z*f;n[p]=v,n[p+1]=g,n[p+2]=m,e[p]=t[o*3]+v*this.r,e[p+1]=t[o*3+1]+g*this.r,e[p+2]=t[o*3+2]+m*this.r}}this.position.needsUpdate=this.normal.needsUpdate=!0}}const vw=[.1,.27,.44,.61,.77,.9],_l=new Map;function md(r){const t=JSON.stringify(r);if(!_l.has(t)){const e=vp(r);e.userData.shared=!0,_l.set(t,e)}return _l.get(t)}function vp({color:r,text:t,ink:e,accent:n,reefs:i,battens:s,radial:a,mirror:o,relief:l,width:h=1024}){const u=document.createElement("canvas"),c=512,d=1024,f=h/512;u.width=h,u.height=h*2;const p=u.getContext("2d"),v=Ci(a?5:3);p.scale(f,f);const g=w=>d*(1-w),m=new Mt(r),x=w=>`#${m.clone().multiplyScalar(w).getHexString()}`;p.fillStyle=l?"#808080":r,p.fillRect(0,0,c,d);const y=(w,b,T)=>{p.beginPath(),w.forEach(([M,S],C)=>C?p.lineTo(M,S):p.moveTo(M,S)),p.lineWidth=b,p.strokeStyle=T,p.stroke()},_=(w,b,T=24)=>Array.from({length:T+1},(M,S)=>[c*S/T,g(w)-Math.sin(Math.PI*S/T)*b]);if(a){const w=(b,T,M,S,C,I)=>{for(let U=0;U<C;U++){const B=M+(S-M)*U/C,z=M+(S-M)*(U+1)/C,F=W=>[b+Math.cos(W)*I,g(T)-Math.sin(W)*I];l||(p.beginPath(),p.moveTo(b,g(T)),p.lineTo(...F(B)),p.lineTo(...F(z)),p.fillStyle=n&&U%4===1?n:x(.94+.1*v()),p.fill()),y([[b,g(T)],F(B)],l?2.6:1.3,l?"rgba(255,255,255,.35)":"rgba(30,20,15,.30)")}};p.save(),p.beginPath(),p.rect(0,g(.46),c,d),p.clip(),w(0,0,.02,Math.PI/2,11,560),p.restore(),p.save(),p.beginPath(),p.moveTo(c,g(0)),p.lineTo(c,g(.46)),p.lineTo(c*.5,g(.46)),p.lineTo(c*.5,g(.22)),p.lineTo(0,g(0)),p.clip(),w(c,0,Math.PI/2,Math.PI-.02,11,620),p.restore(),p.save(),p.beginPath(),p.rect(0,0,c,g(.46)),p.clip();for(let b=0;b<12;b++){const T=c*b/12,M=c*(b+1)/12;l||(p.fillStyle=n&&b%4===2?n:x(.95+.09*v()),p.fillRect(T,0,M-T,g(.46))),y([[T,0],[T,g(.46)]],l?2.6:1.3,l?"rgba(255,255,255,.35)":"rgba(30,20,15,.30)")}p.restore(),y(_(.46,0),l?3:1.6,l?"rgba(255,255,255,.4)":"rgba(30,20,15,.35)")}else{if(!l){for(let b=0;b<11;b++)p.fillStyle=`rgba(${b%2?"120,128,132":"255,255,250"},${.05+v()*.05})`,p.fillRect(0,g((b+1)/11),c,d/11);const w=[[0,0],[c,0],[c*.5,1]];for(let b=0;b<210;b++){const[T,M]=[w[b%3],w[(b+1)%3]],S=v(),C=(v()-.5)*120,I=T[0]+(v()-.5)*26,U=M[0]+(v()-.5)*26;p.beginPath(),p.moveTo(I,g(T[1])),p.quadraticCurveTo((I+U)/2+C+(S-.5)*260,g((T[1]+M[1])/2+(S-.5)*.5),U,g(M[1])),p.lineWidth=.5+v()*.5,p.strokeStyle=`rgba(46,54,60,${.04+v()*.07})`,p.stroke()}}n&&!l&&(p.fillStyle=n,p.beginPath(),p.moveTo(0,0),p.lineTo(c,0),p.lineTo(c,120),p.quadraticCurveTo(c*.5,150,0,215),p.fill(),p.globalAlpha=.5,p.beginPath(),p.moveTo(0,232),p.quadraticCurveTo(c*.5,165,c,134),p.lineTo(c,142),p.quadraticCurveTo(c*.5,176,0,246),p.fill(),p.globalAlpha=1);for(let w=1;w<11;w++)y(_(w/11,14),l?5:2.6,l?"rgba(255,255,255,.30)":"rgba(60,70,78,.16)"),l||(y(_(w/11+.0016,14),.5,"rgba(60,70,78,.38)"),y(_(w/11-.0016,14),.5,"rgba(60,70,78,.38)"));for(const[w,b,T]of[[0,0,1],[c,0,-1],[0,1,1],[c,1,-1]])for(let M=0;M<6;M++){const S=30+M*21;p.beginPath(),p.moveTo(w,g(b)),p.lineTo(w+T*S,g(b)),p.quadraticCurveTo(w+T*S*.82,g(b)+(b?1:-1)*S*1.2,w,g(b)+(b?1:-1)*S*1.7),p.closePath(),p.fillStyle=l?"rgba(255,255,255,.07)":"rgba(70,78,82,.055)",p.fill(),p.lineWidth=.7,p.strokeStyle=l?"rgba(255,255,255,.18)":"rgba(50,60,66,.30)",p.stroke()}if(s)for(const w of vw)y(_(w,0),l?9:8,l?"rgba(255,255,255,.55)":"rgba(235,238,238,.55)"),l||(y(_(w+.0042,0),.7,"rgba(40,50,58,.5)"),y(_(w-.0042,0),.7,"rgba(40,50,58,.5)"));if(!l)for(const w of s?[.35,.56,.76]:[.28,.52,.74])y(_(w,0),3,"rgba(22,30,38,.72)");l||(y([[c-2,0],[c-2,d]],4,"rgba(60,70,76,.35)"),y([[2,0],[2,d]],5,"rgba(60,70,76,.45)"),y([[0,d-2],[c,d-2]],4,"rgba(60,70,76,.3)"))}if(i)for(const w of i.slice(1)){y(_(w,0),l?6:5,l?"rgba(255,255,255,.2)":"rgba(96,104,108,.28)");for(const b of[10,c-10])p.beginPath(),p.arc(b,g(w),7,0,7),p.fillStyle=l?"#c0c0c0":"#3a4248",p.fill(),l||(p.beginPath(),p.arc(b,g(w),3.6,0,7),p.fillStyle="#c8cdd0",p.fill());for(let b=1;b<6;b++)p.beginPath(),p.arc(c*b/6,g(w),2.4,0,7),p.fillStyle=l?"#b0b0b0":"rgba(40,48,54,.8)",p.fill()}if(l)for(let w=0;w<46;w++){const b=v()<.5,T=b?0:c,M=v(),S=70+v()*190,C=(v()-.5)*120,I=p.createLinearGradient(T,0,T+(b?S:-S),0);I.addColorStop(0,`rgba(${v()<.5?"255,255,255":"0,0,0"},.13)`),I.addColorStop(1,"rgba(128,128,128,0)"),p.beginPath(),p.moveTo(T,g(M)),p.lineTo(T+(b?S:-S),g(M)+C),p.lineWidth=5+v()*13,p.strokeStyle=I,p.stroke()}if(t&&!l){p.save(),p.translate(256,462),o&&p.scale(-1,1),p.fillStyle=e,p.textAlign="center",p.textBaseline="middle",p.font='700 108px "Barlow Condensed", Arial, sans-serif';const[w,b]=t.split(" ");p.fillText(w,0,-52),p.fillText(b,0,56),p.restore()}const A=new Ji(u);return l||(A.colorSpace=Ae),A.anisotropy=8,A}class yl{constructor(t,e,n,i,s=.58,a=.34){this.rows=e,this.cols=n;const o=(e+1)*(n+1),l=new Float32Array(o*2),h=[];for(let u=0,c=0;u<=e;u++)for(let d=0;d<=n;d++,c++)l[c*2]=d/n,l[c*2+1]=u/e;for(let u=0;u<e;u++)for(let c=0;c<n;c++){const d=u*(n+1)+c,f=d+n+1;h.push(d,d+1,f,d+1,f+1,f)}this.geometry=new _e,this.position=new ge(new Float32Array(o*3),3).setUsage(qn),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("uv",new ge(l,2)),this.geometry.setIndex(h),this.group=new Qe,this.materials=[Xn,Xe].map((u,c)=>PM(new tn({map:i[c],bumpMap:i[2],bumpScale:c?-2.2:2.2,side:u,roughness:s,metalness:0,shadowSide:Be}),a)),this.materials.forEach((u,c)=>{const d=new re(this.geometry,u);d.castShadow=c===0,d.receiveShadow=!0,d.frustumCulled=!1,this.group.add(d)}),t.add(this.group)}write(t,{lee:e,luffing:n,time:i,v0:s=0,limit:a,flutter:o=0}){const l=this.position.array,h=this.geometry.attributes.uv.array;let u=0;for(let c=0;c<=this.rows;c++){const d=c/this.rows,f=t(d),p=Math.cos(f.angle),v=Math.sin(f.angle);for(let g=0;g<=this.cols;g++,u++){const m=g/this.cols,x=Math.sin(Math.PI*Math.pow(m,.78))*f.depth*f.chord*(1-n*.85),y=n*Math.sin(i*15-m*9+d*6)*.085*f.chord*Math.pow(m,.6)+Math.sin(i*4.2+d*5-m*4)*.008*f.chord*m+o*Math.sin(i*27+d*23-m*15)*.011*f.chord*m**5,_=x+y,A=m*f.chord;l[u*3]=f.x+v*A+e*p*_,l[u*3+1]=f.y+(f.rise??0)*m;const w=f.z-p*A+e*v*_;l[u*3+2]=a?a(l[u*3]*Math.sign(e),w):w,h[u*2+1]=Pe(s,1,d)}}this.position.needsUpdate=!0,s!==this.v0&&(this.v0=s,this.geometry.attributes.uv.needsUpdate=!0),this.#t()}#t(){const{rows:t,cols:e}=this,n=this.position.array,i=e+1,s=this.geometry.attributes.normal??this.geometry.setAttribute("normal",new ge(new Float32Array(n.length),3).setUsage(qn)).attributes.normal,a=s.array;for(let o=0,l=0;o<=t;o++)for(let h=0;h<=e;h++,l+=3){const u=h<e?l+3:l,c=h>0?l-3:l,d=o<t?l+i*3:l,f=o>0?l-i*3:l,p=n[u]-n[c],v=n[u+1]-n[c+1],g=n[u+2]-n[c+2],m=n[d]-n[f],x=n[d+1]-n[f+1],y=n[d+2]-n[f+2],_=v*y-g*x,A=g*m-p*y,w=p*x-v*m,b=1/(Math.hypot(_,A,w)||1);a[l]=_*b,a[l+1]=A*b,a[l+2]=w*b}s.needsUpdate=!0}point(t,e,n){const i=(t*(this.cols+1)+e)*3,s=this.position.array;return n.set(s[i],s[i+1],s[i+2])}dispose(){this.geometry.dispose(),this.materials.forEach(t=>{t.map.userData.shared||t.map.dispose(),t.dispose()})}}const xw=({from:r,sweep:t,tip:e})=>(n,i)=>{const s=r-t*n+Math.max(0,n-e)*1.6,a=i-s;return n<0||a<-.15?i:s-.15*Math.exp(-Math.max(0,a+.15)/.15)};class _w{constructor(t,e,n,{color:i="#e8743b",number:s="ITA 40",detail:a=!0}={}){this.boom=e,this.look=n,this.plan=n.spec.sails,this.rest=xw(n.spreaders);const{cloth:o}=n;this.group=new Qe,t.add(this.group);const l=a?1:.45,h=(v,g)=>[Math.round(v*l),Math.round(g*l)],u=a?1024:512,c=({color:v,accent:g,text:m,ink:x,...y})=>{const _=A=>(m||g?vp:md)({color:v,accent:g,text:m,ink:x,...y,width:u,mirror:A});return[_(!1),_(!0),md({...y,color:"#808080",width:512,relief:!0})]},d=`#${new Mt(i).lerp(new Mt(16777215),.82).getHexString()}`;this.main=new yl(this.group,...h(30,18),c({color:o.main,text:s,ink:o.ink,accent:i,reefs:this.plan.cut,battens:!0}),.58,o.through),this.head=new yl(this.group,...h(28,16),c({color:o.head}),.58,o.through),this.kite=new yl(this.group,...h(28,24),c({color:i,accent:d,radial:!0}),.66,.62),this.furled=new re(new Ki(.05,.085,1,8),new tn({color:14211798,roughness:.8}));const f=new D(...n.heads.solent.tack),p=new D(...n.heads.solent.head);this.furled.position.addVectors(f,p).multiplyScalar(.5),this.furled.quaternion.setFromUnitVectors(new D(0,1,0),p.clone().sub(f).normalize()),this.furled.scale.y=f.distanceTo(p),this.furled.castShadow=!0,this.group.add(this.furled),this.mainLine=new ka(this.group,14179124),this.headLine=new ka(this.group,15262415),this.kiteLine=new ka(this.group,4165560),a&&(this.lazyLine=new ka(this.group,15262415)),this.lee=1,this.luffMain=0,this.luffHead=0,this.swing=null,this.swingRate=0,this.mainLee=1,this.gust=0,this.force=[0,-9.8,0],this.tmp=[new D,new D,new D],a&&this.#t()}#t(){this.telltales=[];for(const t of[.2,.45,.7])for(const e of[1,-1]){const n=new _e().setAttribute("position",new ge(new Float32Array(21),3)),i=new vo(n,new Qr({color:e>0?13639712:1089616}));i.frustumCulled=!1,this.group.add(i),this.telltales.push({line:i,v:t,side:e})}}update(t,e,n){const i=Math.sign(t.awa||1);this.lee+=(i-this.lee)*Math.min(1,n*2.4);const s=this.lee,a=(F,W)=>Y((F-W-4)/18,0,1),o=Math.abs(t.awa)<16?1:0,l=Math.min(1,n*4);this.luffMain+=(Math.max(o,a(t.mainSheet,t.idealMain))-this.luffMain)*l,this.luffHead+=(Math.max(o,a(t.headSheet,t.idealHead))-this.luffHead)*l;const h=Math.min(t.mainSheet,Math.max(2,Math.abs(t.awa)-2)),u=Math.min(t.headSheet,Math.max(5,Math.abs(t.awa)-2)),{main:c,heads:d}=this.look,f=this.plan.cut,p=f[t.reef],v=f[t.reefTarget>t.reef?t.reef+1:Math.max(0,t.reef-1)],g=t.reefTimer>0?1-t.reefTimer/this.look.spec.handling.reefTime:0,m=Pe(p,v,t.reef===t.reefTarget?0:g),x=qt(Math.min(h,66)),y=this.#e(t,x,n),_=Math.min(qt(c.twist+h*.06+this.gust*5),qt(74)-x);this.main.write(F=>{const W=Pe(m,1,F);return{x:0,y:c.tack[1]+(W-m)*c.luff,z:c.tack[2],chord:Ja(c.chord,W),angle:y+_*F*this.mainLee,depth:c.depth*(.8+.5*F)*(1+this.gust*.12),rise:0}},{lee:this.mainLee,luffing:this.luffMain,time:e,v0:m,limit:this.rest,flutter:this.gust}),this.boom.rotation.y=-y;const A=!!this.plan.heads[t.headsail].flying,w=t.headsail==="gennaker",b=A?this.kite:this.head,T=d[t.headsail],M=t.headAvailable;this.kite.group.visible=this.kiteLine.mesh.visible=A&&M>.03,this.head.group.visible=this.headLine.mesh.visible=!A&&M>.03,this.furled.visible=!!this.look.furls&&(t.headsail!=="solent"||M<.6);const S=qt(u),C=qt(T.twist);this.kiteLee??=i,!A||M<.5?this.kiteLee=i:this.kiteLee!==i&&(this.round||Math.abs(t.awa)>90)&&(this.round=!0,this.kiteLee=Y(i,this.kiteLee-n*.8,this.kiteLee+n*.8)),this.kiteLee===i&&(this.round=!1);const I=A&&this.round,U=I?Math.abs(this.kiteLee):1,B=I?this.kiteLee<0?-1:1:s,z=I?U*U*(3-2*U):1;M>.03&&b.write(F=>{const W=F*M,O=T.bow*Math.sin(Math.PI*Math.min(1,W*1.05));return{x:Pe(T.tack[0],T.head[0],W)-B*z*O*.55,y:Pe(T.tack[1],T.head[1],W),z:Pe(T.tack[2],T.head[2],W)+O*(.35+.4*z),chord:Ja(T.chord,F)*(.35+.65*M)*(.5+.5*z),angle:Pe(Math.PI,S+(C+this.gust*.08)*F,z)*B,depth:T.depth*(w?1-F*.25:1)*(1+this.gust*(w?.16:.1)),rise:w?.5*(1-F):.12*(1-F)}},{lee:B*z,luffing:Math.max(this.luffHead,(1-z)*.7),time:e,flutter:this.gust*(w?1.8:1)}),this.#n(t,b,A,I?this.kiteLee:s,y,e,n),this.#i(t,e,s,A||M<.9)}#e(t,e,n){const i=Math.sign(t.awa||1);this.swing===null&&(this.swing=e*i,this.mainLee=i,this.aws=t.aws);const s=Math.max(1,Math.ceil(n/.012)),a=n/s;for(let l=0;l<s;l++){const h=i*(1.5+(t.aws*.17)**2*.55)*(Math.abs(t.awa)<10?Math.abs(t.awa)/10:1),u=Math.sin(qt(t.heel))*3.2;if(this.swingRate+=(h+u-this.swingRate*1.1)*a,this.swing+=this.swingRate*a,Math.abs(this.swing)>e){const c=Math.abs(this.swingRate),d=Math.sign(this.swing);this.swingRate*d>0&&(this.swingRate*=c>.7?-.24:0);const f=Math.abs(this.swing)-e;this.swing-=d*Math.min(f,Math.max(f*9*a,a*.9)),c>1.1&&(this.snatch=Math.max(this.snatch??0,Math.min(1,c/4)))}}const o=Math.abs(this.swing)>.1||Math.abs(t.awa)>25?i:Math.sin(i*1.2);return this.mainLee+=(o-this.mainLee)*Math.min(1,n*5.5),this.aws+=(t.aws-this.aws)*Math.min(1,n/6),this.gust+=(Y((t.aws-this.aws)/Math.max(4,this.aws*.16),0,1)-this.gust)*Math.min(1,n*3),this.swing}#n(t,e,n,i,s,a,o){const[l,h]=this.tmp,u=qt(t.heel),c=qt(t.awa),d=(t.aws*.5144)**2*.055,f=d*(1+.45*Math.sin(a*7.3)+.3*Math.sin(a*12.1+1)),p=this.force;p[0]=Math.sin(u)*9.8+Math.sin(c)*f,p[1]=-Math.cos(u)*9.8+Math.sin(a*9)*d*.3,p[2]=-Math.cos(c)*f;const{boom:v,car:g,jib:m,kite:x,lazy:y}=this.look.lines3;l.set(Math.sin(s)*v[0],v[1],v[2]-Math.cos(s)*v[0]),h.set(Y(l.x,-g[0],g[0]),g[1],g[2]);const _=Y((qt(Math.min(t.mainSheet,66))-Math.abs(this.swing))*.5,0,.35);this.mainLine.set(l,h,_+this.luffMain*.05,p,o),e.point(0,e.cols,l),n?h.set(i*x[0],x[1],x[2]):h.set(i*m[0],m[1],Math.min(m[2],l.z-m[3])),(n?this.kiteLine:this.headLine).set(l,h,this.luffHead*.12+Math.max(0,1-Math.abs(i))*.25,p,o),this.lazyLine&&(this.lazyLine.mesh.visible=!n&&t.headAvailable>.5,this.lazyLine.mesh.visible&&(h.set(-i*y[0],y[1],y[2]),this.lazyLine.set(l,h,.1,p,o)))}#i(t,e,n,i){if(!this.telltales)return;const s=t.headSheet-t.idealHead,[a,o,l]=this.tmp,h=this.head;for(const{line:u,v:c,side:d}of this.telltales){if(u.visible=!i,i)continue;const f=Math.round(c*h.rows);h.point(f,1,a),h.point(f,3,o),o.sub(a).normalize(),l.set(o.z,0,-o.x).normalize(),Math.sign(l.x)!==d&&l.negate();const p=d!==Math.sign(n),v=Y(p?(s-4)/10:(-s-8)/16,0,1),g=u.geometry.attributes.position;for(let m=0;m<7;m++){const x=m*.07,y=v*Math.sin(e*19-m*1.3+c*9)*.16*m/6;g.setXYZ(m,a.x+o.x*x*(1-v*.55)+l.x*.035,a.y+y+v*x*.75,a.z+o.z*x*(1-v*.55)+l.z*.035)}g.needsUpdate=!0}}dispose(){[this.main,this.head,this.kite].forEach(t=>t.dispose())}}const yw={class40:pw,tp52:mw};async function Mw(r){if(r.startsWith("data:"))return Uint8Array.from(atob(r.slice(r.indexOf(",")+1)),e=>e.charCodeAt(0)).buffer;const t=await fetch(r);if(!t.ok)throw new Error(`Modello 3D non trovato (HTTP ${t.status}).`);return t.arrayBuffer()}async function ww({spec:r,size:t,nodes:e}){const i=(await new IM().parseAsync(await Mw(yw[r.id]),"")).scene,s=e.filter(o=>!i.getObjectByName(o));if(s.length)throw new Error(`Modello 3D incompleto: mancano ${s.join(", ")}.`);const a=new Yn().setFromObject(i.getObjectByName("BASE_HULL")).getSize(new D);if(Math.abs(a.z-t.z)>.1||a.x>t.x)throw new Error(`Scafo fuori misura: ${a.z.toFixed(2)} × ${a.x.toFixed(2)} m.`);return i.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0,o.material.userData.shared||Nh(o.material),o.geometry.userData.shared=o.material.userData.shared=!0,(o.material.name==="wire"||o.material.name==="glass")&&(o.receiveShadow=!1))}),i}function Sw({color:r,name:t,number:e,livery:n,width:i=2048}){const s=document.createElement("canvas");s.width=i,s.height=i/2;const a=s.getContext("2d"),o=i/2048,l=512,h=new Mt(r),u=d=>`#${d.getHexString()}`;a.scale(o,o);for(const d of[!0,!1]){a.save(),a.translate(0,d?0:l),a.beginPath(),a.rect(0,0,2048,l),a.clip();const f=v=>l-(v+.5)/2*l;if(n==="onda"){a.fillStyle=u(h.clone().lerp(new Mt(725528),.28)),a.fillRect(0,0,2048,l);const v=(g,m,x)=>{a.fillStyle=x,a.beginPath(),a.moveTo(0,f(g[0])),a.bezierCurveTo(700,f(g[0]),1250,f(g[1]),2048,f(g[2])),a.lineTo(2048,f(m[2])),a.bezierCurveTo(1250,f(m[1]),700,f(m[0]),0,f(m[0])),a.fill()};v([.16,.16,.95],[.34,.3,1.5],u(h)),v([.16,.12,.7],[.22,.2,.9],"#eef0ee"),a.fillStyle="#12181d",a.fillRect(0,0,2048,f(1.42))}else a.fillStyle="#f1f1ed",a.fillRect(0,0,2048,l),a.fillStyle=u(h),a.beginPath(),a.moveTo(0,f(.2)),a.lineTo(0,f(1.6)),a.lineTo(560,f(1.6)),a.lineTo(900,f(.2)),a.fill(),a.globalAlpha=.45,a.beginPath(),a.moveTo(930,f(.2)),a.lineTo(590,f(1.6)),a.lineTo(640,f(1.6)),a.lineTo(980,f(.2)),a.fill(),a.globalAlpha=1,a.fillStyle=u(h.clone().multiplyScalar(.55)),a.fillRect(1900,0,148,l);a.fillStyle="#20262c",a.fillRect(0,f(.16),2048,f(.1)-f(.16)),a.fillStyle="#39424a",a.fillRect(0,f(.1),2048,l);const p=(v,g,m,x,y)=>{a.save(),a.translate(g,f(.72)),d&&a.scale(-1,1),a.fillStyle=x,a.textAlign="center",a.textBaseline="middle",a.font=`700 ${m}px "Barlow Condensed", Arial, sans-serif`,"letterSpacing"in a&&(a.letterSpacing=y),a.fillText(v,0,0),a.restore()};p(t.toUpperCase(),n==="onda"?1010:1330,n==="onda"?132:108,n==="onda"?"#f4f5f2":"#1b242c","10px"),p(e,330,n==="onda"?96:120,"#ffffff","4px"),a.restore()}const c=new Ji(s);return c.colorSpace=Ae,c.anisotropy=8,c.flipY=!1,c}class mc{constructor(t,{size:e,at:n,z:i}){this.canvas=document.createElement("canvas"),this.canvas.width=768,this.canvas.height=160,this.texture=new Ji(this.canvas),this.texture.colorSpace=Ae,this.texture.anisotropy=4,this.panels=new Qe,this.timer=0;for(let s=0;s<3;s++){const a=new Pi(...e),o=a.attributes.uv;for(let h=0;h<4;h++)o.setX(h,(s+o.getX(h))/3);const l=new re(a,mc.material(this.texture));l.position.set(...n[s],i),l.rotation.y=Math.PI,this.panels.add(l)}t.add(this.panels)}static material(t){return new tn({color:329480,emissive:16777215,emissiveMap:t,roughness:.12})}update(t,e,n){if(this.panels.children.forEach(o=>{o.material.emissiveIntensity=n?.22:1.1}),(this.timer-=e)>0)return;this.timer=.5;const i=this.canvas.getContext("2d"),s=(o,l)=>o.toFixed(l).replace(".",",");i.fillStyle="#05080a",i.fillRect(0,0,768,160),i.textAlign="center";const a=t.steady??t;[["SOG",s(a.sog??t.sog,1),"#f2f6f7"],["TWA",`${Math.round(Math.abs(a.twa??t.twa))}°`,t.twa>0?"#4be08a":"#ff6b5c"],["TWS",s(a.tws??t.tws??0,1),"#ffd479"]].forEach(([o,l,h],u)=>{i.fillStyle="#8fa3ae",i.font='600 30px "Barlow Condensed", Arial, sans-serif',i.fillText(o,128+u*256,34),i.fillStyle=h,i.font='700 116px "Barlow Condensed", Arial, sans-serif',i.fillText(l,128+u*256,140)}),this.texture.needsUpdate=!0}dispose(){this.texture.dispose()}}class Lr{constructor(t,e,n,{color:i=15234107,name:s="Ocean Master",sail:a="ITA 40",player:o=!1,detail:l=null}={}){this.player=o,this.look=n,this.root=new Qe,this.root.rotation.order="YXZ",this.model=e.clone(!0),this.water=o&&l?new gw(l,n.deck):null;const h=new Map;this.airs=[],this.root.add(this.model);const u=Sw({color:i,name:s,number:a,livery:n.livery,width:o?2048:1024});this.model.traverse(c=>{if(!c.isMesh)return;const d=c.material.name,f=this.water&&["BASE","DETAIL"].includes(c.parent?.name)&&d!=="wire"&&d!=="glass";if(f&&!["hull","accent","suit"].includes(d)){if(!h.has(d)){const p=Nh(c.material.clone(),this.water.uniforms);p.userData.shared=!1,h.set(d,p)}c.material=h.get(d)}if(d==="hull"||d==="accent"||d==="suit"){if(c.material=Nh(c.material.clone(),f?this.water.uniforms:null),d==="accent"){const{air:p}=c.material.userData;p.uVane.value.set(...n.vane),this.airs.push(p.uAir.value)}c.material.userData.shared=!1,d==="hull"?(c.material.map=u,c.material.color.set(16777215)):c.material.color.set(d==="suit"?o?14239787:3108751:i)}!o&&c.parent?.name==="DETAIL"&&(c.castShadow=!1)}),this.texture=u,this.detail=this.model.getObjectByName("DETAIL"),this.rudders=n.rudders.map(c=>this.model.getObjectByName(c)),this.rudderRest=this.rudders.map(c=>c.quaternion.clone()),this.sails=new _w(this.root,this.model.getObjectByName("BOOM"),n,{color:`#${new Mt(i).getHexString()}`,number:a,detail:o}),this.helmsman=this.model.getObjectByName("HELM"),this.mate=this.model.getObjectByName("CREW"),o&&(this.displays=new mc(this.model.getObjectByName("DISPLAY"),n.displays)),n.crew?this.#i(n):this.hands=[this.helmsman,this.mate],this.helmSide=1,this.bodies=[{a:0,b:0,va:0,vb:0,k:34},{a:0,b:0,va:0,vb:0,k:22}],this.dip=0,this.dipRate=0,this.seen={heel:0,pitch:0,speed:0},this.#t(),this.root.traverse(c=>{c.parent!==this.detail&&c.layers.enable(wo)}),t.add(this.root),this.scene=t}#t(){const t=Lr.glow??=(()=>{const o=document.createElement("canvas");o.width=o.height=64;const l=o.getContext("2d"),h=l.createRadialGradient(32,32,1,32,32,31);return h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.25,"rgba(255,255,255,.55)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(0,0,64,64),new Ji(o)})();this.lights=new Qe;const e=(o,l,h,u,c)=>{const d=new _0(new Rf({map:t,color:o,blending:to,depthWrite:!1,transparent:!0}));d.position.set(l,h,u),d.scale.setScalar(c),this.lights.add(d)},{bow:n,stern:i,cockpit:s,mast:a}=this.look.lamps;if(e(16724e3,...n,.9),e(2162544,-n[0],n[1],n[2],.9),e(16777215,...i,.9),this.player){const o=new Ph(16756848,1.6,7,1.8);o.position.set(...s),this.lights.add(o);const l=new Ph(14674175,3.5,14,1.6);l.position.set(...a),this.lights.add(l)}this.lights.visible=!1,this.root.add(this.lights)}setNight(t){this.lights.visible=t}#e(t,e,n){if(n<=0)return;const{seen:i}=this,s=t.heelRate??0,a=qt(e.pitch-i.pitch)/n,o=Y((t.speed-i.speed)/n,-12,12),l=t.sea?.heaveRate??0,h=Y((l-(i.lift??l))/n,-14,14);Object.assign(i,{pitch:e.pitch,speed:t.speed,lift:l});for(const u of this.bodies){const c=Math.min(n,.04);u.va+=(-u.a*u.k-u.va*5.5+Y(a,-2,2)*5-o*.35-Y(h,-6,6)*.12)*c,u.vb+=(-u.b*u.k-u.vb*5.5-Y(s,-2,2)*6)*c,u.a=Y(u.a+u.va*c,-.32,.32),u.b=Y(u.b+u.vb*c,-.32,.32)}this.dipRate+=(-this.dip*90-this.dipRate*13+Y(h,0,10)*.9)*Math.min(n,.04),this.dip=Y(this.dip+this.dipRate*Math.min(n,.04),0,.12)}knock(t){for(const e of this.bodies)e.va+=t*2.2,e.vb+=(Math.random()-.5)*t*3;this.dipRate+=t*.6}#n(t,{s:e,one:n,two:i,upright:s,sway:a},o){const l=this.sails.gust*.1*e,h=t.rudder*.16;this.helmsman.position.set(e*(1.5+this.sails.gust*.06),1.17+(1-Math.abs(e))*-.45-this.dip*.2,-5.05),this.helmsman.rotation.set(a+n.a,-e*.28-h,s+n.b-l),this.helmsman.scale.x=e<0?-1:1;const u=Math.sin(o*8.5)*this.grind;this.mate.position.set(e*1.02,.61-this.dip-Math.abs(u)*.02,-3.45),this.mate.rotation.set(a+i.a+Math.cos(o*8.5)*.06*this.grind,e*.95+u*.16,s+i.b),this.mate.scale.x=e<0?-1:1}#i({crew:t}){this.grinders=t.grind.map((s,a)=>{const o=a?this.mate.clone(!0):this.mate;return a&&this.mate.parent.add(o),o.userData.post=s,o});const e=t.rail.length,n=this.model.getObjectByName("RAIL");this.rail=[];const i=[];n.traverse(s=>{s.isMesh&&i.push(s)});for(const s of i){const a=new Lf(s.geometry,s.material,e);a.castShadow=this.player,a.receiveShadow=!0,a.boundingSphere=new In(new D(0,1.2,-3.35),4.5),a.instanceMatrix.setUsage(qn),n.add(a),s.removeFromParent(),this.rail.push(a)}this.hikers=t.rail.map((s,a)=>({z:s,at:a%2?1:-1,wait:0,phase:a*1.7,size:.96+a*37%9/100})),this.hands=[this.helmsman,...this.grinders,...this.rail],this.dummy=new Se}#r(t,{s:e,one:n,two:i,upright:s,sway:a},o,l){const{crew:h,deck:u}=this.look,{hikers:c,dummy:d}=this,f=c.length,[p,v,g]=h.helm;this.helmsman.position.set(e*p,v-this.dip,g),this.helmsman.rotation.set(a+n.a,-t.rudder*.12,s+n.b),this.helmsman.scale.x=e<0?-1:1;const m=o*8.5;this.grinders.forEach((y,_)=>{const[A,w,b,T]=y.userData.post,M=this.grind*(_===2?.5:1);y.position.set(A,w-this.dip-Math.abs(Math.sin(m+_))*.03*M,b),y.rotation.set((T?-1:1)*(a+i.a)+Math.cos(m)*.09*M*(T?-1:1),T+Math.sin(m)*.1*M,(T?-1:1)*(s+i.b))});const x=Math.round(f*(1-Y(t.ballast,-1,1))/2);c.forEach((y,_)=>{const A=(_%2?_>>1:f-1-(_>>1))<x?1:-1;l===0&&!this.rode&&(y.at=A),y.at+=Y(A-y.at,-l*1.5,l*1.5);const w=y.at>=0?1:-1,b=1-Math.abs(y.at),T=Y(1-b*3.5,0,1),M=u.contour.halfBeam(y.z)-.4,S=y.at*M,C=(u.floorAt(S,y.z)??1.15)+.01;d.position.set(S,Math.max(C,.7+T*.45)+(1-T)*(.28+Math.abs(Math.sin(o*9+y.phase))*.05)-this.dip*.2,y.z);const I=b>0&&A!==w?A:w,U=Math.sin(o*.8+y.phase)*.025;d.rotation.set(T*(Y(qt(t.heel)*-w*.15,-.1,.1)+U+this.sails.gust*.1+n.b*-w*.4),I*Math.PI/2+a*.6*I+Math.sin(y.phase)*.1,i.a*.4*I),d.rotation.order="YXZ",d.scale.setScalar(y.size),d.updateMatrix();for(const B of this.rail)B.setMatrixAt(_,d.matrix)}),this.rode=!0;for(const y of this.rail)y.instanceMatrix.needsUpdate=!0}#s(t,e,n,i){const{wheels:s,runners:a}=this.look;if(s){this.wheels??=s.map(o=>this.model.getObjectByName(o));for(const o of this.wheels)o.rotation.z=e*5}if(a){this.runners??=a.map((o,l)=>({node:this.model.getObjectByName(o),side:l?-1:1,slack:0}));for(const o of this.runners)o.slack+=((o.side===n?0:1)-o.slack)*(i?Math.min(1,i*1.8):1),o.node.rotation.x=-.335*o.slack,o.node.scale.y=1-.065*o.slack}}update(t,e,n,i,s,a){this.root.position.set(t.x-Gt.x,e.heave,t.z-Gt.z),this.root.rotation.set(-qt(e.pitch),Math.PI-qt(t.heading),-qt(t.heel));const o=t.rudder*qt(24),l=Lr.axis??=new D(0,1,0),h=Lr.q??=new jn;this.rudders.forEach((x,y)=>x.quaternion.copy(this.rudderRest[y]).multiply(h.setFromAxisAngle(l,o))),this.range=a,this.detail.visible=a<(this.player?110:75)*this.look.scale;const u=a<(this.player?260:150);for(const x of this.hands)x.visible=u;const c=-Math.sign(t.awa||1);this.helmSide+=(c-this.helmSide)*Math.min(1,i*1.6);const d=this.helmSide;this.#e(t,e,i);const[f,p]=this.bodies,v=Y(qt(t.heel)*.55,-.5,.5),g=Math.sin(n*.9)*.02+Y(qt(e.pitch)*.6,-.12,.12),m=i>0?Math.abs(t.mainSheet+t.headSheet-(this.sheets??t.mainSheet+t.headSheet))/i:0;this.sheets=t.mainSheet+t.headSheet,this.grind=(this.grind??0)+(Y(m/5,0,1)-(this.grind??0))*Math.min(1,i*2.5),this.look.crew?(u||!i)&&this.#r(t,{s:d,one:f,two:p,upright:v,sway:g},n,i):this.#n(t,{s:d,one:f,two:p,upright:v,sway:g},n),this.#s(t,o,c,i),this.displays?.update(t,i,s.night>0),this.rest=(this.rest??0)+i,this.turn3=((this.turn3??Math.floor(Math.random()*3))+1)%3,(a<160||this.turn3===0||i===0)&&(this.sails.update(t,n,this.rest),this.rest=0);for(const x of this.airs)x.set(-qt(t.awaSteady),t.aws*.5144,n%1e3)}dispose(){this.scene.remove(this.root),this.sails.dispose(),this.texture.dispose(),this.displays?.dispose(),this.water?.dispose(),this.root.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose();for(const e of[].concat(t.material??[]))e.userData.shared||e.dispose()})}}const Gi={bassa:{name:"Bassa",ratio:1,shadows:!1,bloom:0,mirror:0,filter:1},media:{name:"Media",ratio:1.5,shadows:!0,bloom:0,mirror:384,filter:2},alta:{name:"Alta",ratio:2,shadows:!0,bloom:.16,mirror:640,filter:4},ultra:{name:"Ultra",ratio:3,shadows:!0,bloom:.2,mirror:1024,filter:8}};function bw(){const r=matchMedia("(pointer: coarse)").matches,t=navigator.hardwareConcurrency??4,e=navigator.deviceMemory??8;return r||t<=4||e<=4?"media":"alta"}class Tw{constructor(t){this.mount=t,this.renderer=new wy({antialias:!0,powerPreference:matchMedia("(pointer: coarse)").matches?"default":"high-performance"}),this.renderer.toneMapping=Wh,this.renderer.toneMappingExposure=.92,this.renderer.shadowMap.type=Kd,t.appendChild(this.renderer.domElement),this.scene=new so,this.camera=new Ge(40,1,.3,12e3),this.rig=new by(this.camera,this.renderer.domElement),this.detail=Gy(),this.sky=new eM(this.scene,this.renderer,this.detail),this.spray=new hM(this.scene),this.wisps=new cM(this.scene),this.foam=new mM(this.renderer,this.detail),this.mirror=new Zy(this.renderer),this.models={},this.yachts=[],this.poses=[],this.windVec=new it,this.focus=new D,this.pacer=new DM,this.turn=0,this.fps=60,this.quality="media"}load(t){return this.models[t]??=ww(Ih[t]).then(e=>{this.models[t].ready=e}).catch(e=>{throw delete this.models[t],e})}setWorld(t){const{ship:e}=t,n=Ih[e.id],i=this.models[e.id]?.ready;if(this.world=t,this.yachts.forEach(s=>s.dispose()),this.yachts=[],!i){this.load(e.id).then(()=>{this.world===t&&this.setWorld(t)}).catch(s=>this.onFail?.(s));return}this.course?.dispose(),this.gust?.dispose(),this.gust=Wy(t.wind.grid),this.ocean||(this.ocean=new AM(this.scene,this.sky,this.detail,this.gust,this.foam)),this.ocean.uniforms.uGust.value=this.gust,this.ocean.setQuality(this.quality,!Gi[this.quality].bloom),this.yachts=t.race.entries.map(s=>new Lr(this.scene,i,n,{color:s.color,name:s.name==="Tu"?"Ocean Master":s.name,sail:s.sail,player:!!s.player,detail:this.detail})),this.foam.setBoats(t.race.entries.length,e),this.ocean.setHull(n),this.sky.setReach(13*n.scale),this.rig.size=n.scale,this.rig.helm=n.camera.helm,this.#t(),this.poses=t.race.entries.map(()=>({heave:0,pitch:0})),this.course=new MM(this.scene,t.race),this.rig.snap=!0,this.setNight()}setSky(t,e){this.sky.set(t,e),this.setNight()}setNight(){const t=this.sky.light.night>0;this.yachts.forEach(e=>e.setNight(t))}setQuality(t){this.quality=t;const e=Gi[t];if(this.renderer.shadowMap.enabled=e.shadows,this.sky.sun.castShadow=e.shadows,this.scene.traverse(n=>{n.material&&[].concat(n.material).forEach(i=>{i.needsUpdate=!0})}),this.ocean?.setQuality(t,!e.bloom),this.foam.setQuality(t),this.sky.setQuality(t),this.mirror.setSize(e.mirror,!e.bloom),this.detail.anisotropy=e.filter,this.detail.needsUpdate=!0,this.composer?.dispose(),this.composer=null,e.bloom){const n=new qe(4,4,{type:on,samples:4});this.composer=new sM(this.renderer,n),this.composer.addPass(new aM(this.scene,this.camera)),this.composer.addPass(new $s(new it(4,4),e.bloom,.5,.92)),this.composer.addPass(new rM)}this.resize()}resize(){const t=this.mount.clientWidth||innerWidth,e=this.mount.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,Gi[this.quality].ratio)*this.pacer.scale*(this.saving?.92:1);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.camera.aspect=t/e,this.camera.setViewOffset(t,e,0,this.sailing&&e>t?e*.03:0,t,e),this.height=e*n,this.#t()}#t(){this.rig.lift=((this.mount.clientHeight||innerHeight)<500?4.6:8.2)*this.rig.size}#e(t){if(!this.watching||document.hidden)return;const e=this.pacer.judge(t,this.fps);e==="scala"&&this.resize();const n=Object.keys(Gi),i=n.indexOf(this.quality);e==="meno"&&this.adaptive&&i>0&&(this.pacer.level=1,this.pacer.reset(),this.setQuality(n[i-1]),this.onQuality?.(n[i-1]))}render(t,e,n=!0,i=t){const{world:s}=this;if(!this.yachts.length)return;const{player:a}=s;this.#e(i);const o=Gt.x,l=Gt.z;Sy(a.x,a.z);const h=o!==Gt.x||l!==Gt.z,u=h||this.fps<=30||!this.turn;this.turn++,Vy(s.sea,Gt);const c=s.playerEnv,[d,f]=Ot(c.twd+180);this.windVec.set(d*c.tws*oe,f*c.tws*oe),s.race.entries.forEach(({boat:g},m)=>{this.poses[m].heave=g.heave,this.poses[m].pitch=g.pitch}),this.focus.set(a.x-Gt.x,4*this.rig.size,a.z-Gt.z),this.rig.update(a,this.poses[0],t,(g,m)=>s.sea.heightAt(g,m));const p=n?t:0;pc.value=2*Math.tan(this.camera.fov*Math.PI/360)/Math.max(1,this.height),s.race.entries.forEach(({boat:g},m)=>{const x=this.camera.position.distanceTo(this.yachts[m].root.position);this.yachts[m].update(g,this.poses[m],s.time,p,this.sky.light,x)});const v=this.yachts[0].water;v?.update(Math.min(p,.05),a,this.yachts[0].root,s.sea,Gt,this.sky.cover>.85),this.spray.update(a,this.poses[0].heave,this.windVec,p,this.sky.light,this.height,this.sky.shared.uSunDir.value,v),v&&p&&this.spray.rail(v.rail,a,p),this.wisps.update(s,p,this.sky.light),this.course.update(s,e,c.twd,s.time),this.sky.update(p,this.camera,this.focus,this.windVec),this.foam.update(s.race.entries,s.time,p,a,s.race.floats,h||this.turn%(this.fps<=30?2:4)===1),this.ocean.update(s,this.focus,this.windVec,this.camera,this.height,this.yachts),Gi[this.quality].mirror?(u||this.turn%2===1)&&this.mirror.update(this.scene,this.camera,this.poses[0].heave,this.ocean.uniforms):this.ocean.uniforms.uHasMirror.value=0,this.composer?this.composer.render(t):this.renderer.render(this.scene,this.camera)}slam(t,e){this.spray.burst(t,t.heave,e),this.foam.slam(0,e),this.yachts[0]?.water?.wash(e),this.rig.jolt(e*.55);const[n,i]=Ot(t.heading);this.foam.ripple(t.x+n*t.spec.length*.37,t.z+i*t.spec.length*.37,e*.8,1.4)}impact(t,e,n,i){this.spray.splash(t,this.world.sea.heightAt(t,e),e,n),this.foam.ripple(t,e,.35+n,.8);for(const s of i)this.yachts[s]?.knock(n);i.includes(0)&&this.rig.jolt(.25+n*.75)}sideOf(t,e){const n=this.camera.getWorldDirection(this.tmp2??=new D),i=t-Gt.x-this.camera.position.x,s=e-Gt.z-this.camera.position.z;return n.x*s-n.z*i}project(t,e,n){const i=(this.tmp??=new D).set(t-Gt.x,e,n-Gt.z).project(this.camera);return i.z>1?null:{x:(i.x*.5+.5)*this.mount.clientWidth,y:(-i.y*.5+.5)*this.mount.clientHeight}}}const xp="class40-ocean-master",Ba={version:2,courseId:"bastone",wind:14,swell:.6,swellFrom:"traverso",current:.3,currentFrom:"traverso",level:"medio",rivals:10,countdown:300,boat:"class40",daytime:"giorno",quality:null,fps:null,sound:!0,trim:!0,crew:!0,seenHelp:!1,hud:"auto",name:"",mode:"solo",records:{}};function Ew(r=_p()){try{const t=JSON.parse(r?.getItem(xp)??"{}");return t&&t.version!==Ba.version&&(delete t.rivals,t.version=Ba.version),{...Ba,...t&&typeof t=="object"?t:{},records:{...t?.records??{}}}}catch{return{...Ba,records:{}}}}function gc(r,t=_p()){try{return t?.setItem(xp,JSON.stringify(r)),!0}catch{return!1}}function _p(){try{return globalThis.localStorage??null}catch{return null}}const Fh=r=>r<10?"leggero":r<18?"medio":r<26?"forte":"burrasca",yp=(r,t,e="class40")=>`${e==="class40"?"":`${e}:`}${r}/${Fh(t)}`;function Aw(r,t,e,n,i){const s=yp(t,e,i),a=r.records[s];return a!==void 0&&a<=n?!1:(r.records[s]=Math.round(n*10)/10,!0)}const Ml=9.81,Rw=1025,Cw=42;class Pw{constructor(t={}){Object.assign(this,{x:0,z:0,heading:0,speed:0,yawRate:0,irons:!1,rudder:0,rudderCmd:0,heel:0,heelRate:0,pitch:0,heave:0,leeway:0,pushX:0,pushZ:0,mainSheet:20,headSheet:20,reef:0,reefTarget:0,headsail:"solent",headsailTarget:"solent",headAvailable:1,reefTimer:0,headTimer:0,ballast:0,ballastTarget:0,damage:0,kiteStress:0,lost:{},skill:1,surfing:!1,tws:0,twd:0,twa:0,aws:0,awa:0,sog:0,cog:0,vt:0,polar:0,power:0,mainEff:0,headEff:0,idealMain:0,idealHead:0,distanceSailed:0,steady:null,spec:$i},t),this.cog=this.heading,this.events=[],this.sea=new Xp(this.spec.hull,!t.light)}get awaSteady(){return this.steady?.awa??this.awa}get heelSteady(){return this.steady?.heel??this.heel}emit(t,e={}){this.events.push({type:t,...e})}drainEvents(){return this.events.splice(0)}setReef(t){this.reefTarget=Y(Math.round(t),0,this.spec.sails.reefs)}setHeadsail(t){return!this.spec.sails.heads[t]||this.lost[t]?!1:(this.headsailTarget=t,!0)}setBallast(t){this.ballastTarget=Y(t,-1,1)}get manoeuvring(){return this.reefTimer>0||this.headTimer>0}#t(t){const{handling:e,sails:{heads:n},trimWeight:i}=this.spec;if(this.reefTimer>0?(this.reefTimer-=t,this.reefTimer<=0&&(this.reef+=Math.sign(this.reefTarget-this.reef),this.emit("reef",{reef:this.reef}))):this.reef!==this.reefTarget&&(this.reefTimer=e.reefTime),this.headTimer>0){const s=this.headTimer,a=e.headsailTime/2;this.headTimer-=t,s>a&&this.headTimer<=a&&(this.headsail=this.headsailTarget,this.headSheet=Y(this.headSheet,n[this.headsail].min,n[this.headsail].max),this.emit("headsail",{headsail:this.headsail})),this.headAvailable=Y(Math.abs(this.headTimer-a)/a,0,1),this.headTimer<=0&&(this.headTimer=0,this.headAvailable=1)}else this.headsail!==this.headsailTarget&&(this.headTimer=e.headsailTime);this.ballast=Za(this.ballast,this.ballastTarget,t/i.time)}step(t,e){const{tws:n,twd:i,currentSpeed:s=0,currentDir:a=0,sea:o=null,base:l=null}=e;this.#t(t),this.tws=n,this.twd=i,o&&(this.sea.step(t,this,o),this.heave=this.sea.heave,this.pitch=Fn(this.sea.pitch),this.sea.slam>.18&&this.speed>4&&(this.speed*=1-.07*this.sea.slam,this.emit("slam",{force:this.sea.slam})));const[h,u]=Ot(i+180),[c,d]=Ot(a),f=h*n-c*s,p=u*n-d*s,v=Math.hypot(f,p),g=this.twa;this.twa=Ht(Fn(Math.atan2(-f,p)),this.heading);const m=Math.sign(this.twa)||1,[x,y]=Ot(this.heading+this.leeway),[_,A]=Ot(this.heading),w=this.heelRate*this.spec.handling.sailHeight*Math.cos(qt(this.heel))/oe,b=o?this.sea.pitchRate*this.spec.handling.sailHeight/oe:0,T=f-x*this.speed-A*w+_*b,M=p-y*this.speed+_*w+A*b;this.aws=Math.hypot(T,M),this.awa=this.aws>.05?Ht(Fn(Math.atan2(-T,M)),this.heading):this.twa,this.#s(g,n);const S={reef:this.reef,headsail:this.headsail,mainSheet:this.mainSheet,headSheet:this.headSheet,headAvailable:this.headAvailable,awa:this.awa},{hull:C,trimWeight:I}=this.spec,U=C.mass+(I.adds?Math.abs(this.ballast)*I.max:0),B=this.#e(t,S,U,Math.sign(this.awa)||m),z=Math.abs(this.heel);this.#n(t,{plan:S,mass:U,twsWater:v,rx:f,rz:p,heelAbs:z,sea:o,base:l}),this.#i(t,m,z,o);const F=-m*Y((this.spec.handling.leeway??2.3)*Math.abs(B)/1e3/Math.max(this.speed,2.6)**2,0,12)*qi(.2,1.5,this.speed);this.leeway+=(F-this.leeway)*Math.min(1,t*1.5);const[W,O]=Ot(this.heading+this.leeway),K=W*this.speed+c*s,rt=O*this.speed+d*s;this.x+=(K*oe+this.pushX)*t,this.z+=(rt*oe+this.pushZ)*t;const ut=Math.exp(-t*1.4);this.pushX*=ut,this.pushZ*=ut,this.sog=Math.hypot(K,rt),this.distanceSailed+=this.sog*oe*t,this.sog>.15&&(this.cog=$t(Fn(Math.atan2(K,-rt)))),this.#r(t),this.#a(t,z)}#e(t,e,n,i){const s=qt(this.heel),{hull:a,sails:o,trimWeight:l}=this.spec,h=o.heeling({...e,aws:this.aws})*Math.cos(s)**2*i*(1-this.damage*.4),u=this.ballast*l.max*Ml*l.arm*Math.cos(s),c=n*Ml*a.righting(this.heel-Fn(this.sea.across)*.75);return this.heelRate+=(h-u-c-this.heelRate*a.rollDamping)/a.rollInertia*t,this.heel=Y(this.heel+Fn(this.heelRate)*t,-85,85),h}#n(t,{plan:e,mass:n,twsWater:i,rx:s,rz:a,heelAbs:o,sea:l,base:h}){const{polar:u,hull:c,sails:d}=this.spec;this.polar=u.speed(i,this.twa);const f=d.power({...e,tws:i});Object.assign(this,{power:f.factor,mainEff:f.mainEff,headEff:f.headEff,idealMain:f.ideal.main,idealHead:f.ideal.head});const p=Math.abs(this.twa),v=this.polar*this.skill,[g,m]=Ot(this.heading),x=Math.hypot(s-g*v,a-m*v),y=Y((this.aws/Math.max(1,x))**2,.2,3.2),_=pn([[0,1],[22,1],[28,.9],[35,.68],[45,.36],[60,.12]],o);let A=c.resistance(v,n)*f.factor*_*Pe(1,y,qi(65,125,p))*(this.reefTimer>0?.82:1)*(1-this.damage*.5);this.vt=v*f.factor*_,A-=.5*1.225*(this.aws*oe)**2*6*(1-qi(u.noGo-3,38,p))*Math.min(1,this.speed);let w=c.resistance(this.speed-this.sea.orbital,n);if(w+=.5*Rw*.9*(this.speed*oe)**2*.07*this.rudder**2,l&&h){const M=S=>Math.max(0,Math.cos(qt(Ht(this.heading,S))));w+=Ac(l.hs,l.tp,h.hs,h.tp,M(l.from)),l.swell&&(w+=Ac(l.swell.hs,l.swell.tp,0,5,M(l.swell.from)))}const b=-n*Ml*Math.sin(this.sea.along);this.speed=Y(this.speed+(A-w+b)/(n*1.06)/oe*t,0,32);const T=this.speed>Math.max(11,this.polar*1.18)&&this.sea.along<-.02;T&&!this.surfing&&this.emit("surf",{speed:this.speed}),this.surfing=T||this.surfing&&this.speed>Math.max(10,this.polar*1.06)}#i(t,e,n,i){this.rudder=Za(this.rudder,Y(this.rudderCmd,-1,1),t*2.6);const s=pn([[0,1],[27,1],[38,.6],[50,.2]],n);let a=this.rudder*Math.min(this.spec.handling.turnMax,1.2+this.speed*this.spec.handling.turn)*s;a+=e*Math.max(0,n-18)*.17*Y(this.speed/8,0,1.4),i&&(a-=Y(Fn(this.sea.twist)*.16,-4,4)),Math.abs(this.twa)<Cw&&this.speed<1.6&&(a-=e*2.6),Math.abs(this.twa)<32&&this.speed<1.1?this.irons=!0:Math.abs(this.twa)>50&&this.speed>Math.min(5.8,this.vt*.75)&&(this.irons=!1),this.yawRate+=(a-this.yawRate)*Math.min(1,t*1.8),this.heading=$t(this.heading+this.yawRate*t)}#r(t){const e=this.steady??={tws:this.tws,twd:this.twd,twa:this.twa,awa:this.awa,aws:this.aws,sog:this.sog,cog:this.cog,heel:this.heel,speed:this.speed},n=Math.min(1,t/1.8),i=Math.min(1,t/3.5);e.tws+=(this.tws-e.tws)*i,e.twd=$t(e.twd+Ht(this.twd,e.twd)*i),e.awa+=Ht(this.awa,e.awa)*n,Math.abs(e.awa)>180&&(e.awa-=Math.sign(e.awa)*360),e.cog=$t(e.cog+Ht(this.cog,e.cog)*n);for(const s of["aws","sog","heel","speed"])e[s]+=(this[s]-e[s])*n;e.twa=Ht(e.twd,this.heading)}#s(t,e){if(!t||Math.sign(t)===Math.sign(this.twa))return;if(Math.abs(this.twa)<90){this.emit("tack");return}const n=this.mainSheet>42&&e>17;n&&(this.damage=Y(this.damage+(e-15)*.008,0,.6),this.heelRate+=Math.sign(this.twa)*.5),this.emit("gybe",{violent:n})}#a(t,e){const n=this.spec.sails.heads[this.headsail];if(n.flying&&this.headAvailable>.5){const i=Math.max(0,this.aws-n.burst)/8+(Math.abs(this.awa)<45&&this.headsail==="gennaker"?Math.max(0,this.aws-14)/14:0);this.kiteStress=Y(this.kiteStress+(i>0?i*.06:-.02)*t,0,1),this.kiteStress>=1&&(this.emit("sailLost",{headsail:this.headsail}),this.lost[this.headsail]=!0,this.kiteStress=0,this.headsail=this.headsailTarget="solent",this.headTimer=this.spec.handling.headsailTime/2)}else this.kiteStress=0;e>42?(this.damage=Y(this.damage+t*.004,0,.6),this.broached||(this.broached=!0,this.emit("broach"))):e<28&&(this.broached=!1)}}const Yr=r=>(r.spec??$i).contour,Oh=r=>Yr(r).place(r);function Mp(r,t,e){let n=-1/0,i=0,s=0,a=1/0,o=0,l=0;for(let h=0;h<r.length;h++){const u=r[h],c=r[(h+1)%r.length],d=c[0]-u[0],f=c[1]-u[1],p=Math.hypot(d,f)||1e-9,v=f/p,g=-d/p,m=(t-u[0])*v+(e-u[1])*g;m>n&&(n=m,i=v,s=g);const x=Y(((t-u[0])*d+(e-u[1])*f)/(p*p),0,1),y=u[0]+d*x,_=u[1]+f*x,A=Math.hypot(t-y,e-_);A<a&&(a=A,o=y,l=_)}return n<=0?{d:n,nx:i,nz:s}:{d:a,nx:(t-o)/(a||1),nz:(e-l)/(a||1)}}function Lw(r,t){if(Math.hypot(r.x-t.x,r.z-t.z)>Yr(r).reach+Yr(t).reach)return null;const e=Oh(r),n=Oh(t);let i=null;for(const[l,h,u]of[[e,n,1],[n,e,-1]])for(let c=0;c<l.length;c++){const d=l[c],f=l[(c+1)%l.length],p=Math.hypot(f[0]-d[0],f[1]-d[1]);if(p<1e-6)continue;const v=(f[1]-d[1])/p,g=-(f[0]-d[0])/p;let m=1/0;for(const x of h)m=Math.min(m,(x[0]-d[0])*v+(x[1]-d[1])*g);if(m>=0)return null;(!i||m>i.low)&&(i={low:m,nx:v*u,nz:g*u})}let s=0,a=0,o=0;for(const[l,h]of[[e,n],[n,e]])for(const u of h)Mp(l,u[0],u[1]).d<.02&&(s+=u[0],a+=u[1],o++);return o||(s=(r.x+t.x)/2,a=(r.z+t.z)/2,o=1),{x:s/o,z:a/o,nx:i.nx,nz:i.nz,depth:-i.low}}const gd=.085;function kh(r){const{push:t,length:e}=Yr(r),[n,i]=Ot(r.heading+r.leeway),s=r.speed*oe;return{x:r.x,z:r.z,im:1/t,ii:1/(t*e**2*gd),vx:n*s+r.pushX,vz:i*s+r.pushZ,w:qt(r.yawRate),apply(a,o,l){const[h,u]=Ot(r.heading),c=(a*h+o*u)/t,d=a/t-h*c,f=o/t-u*c;r.speed=Math.max(0,r.speed+c/oe),r.pushX+=d,r.pushZ+=f,r.yawRate=Y(r.yawRate+Fn(l/(t*e**2*gd)),-35,35),r.heelRate+=Y(-(d*-u+f*h)*.35,-.6,.6)},move(a,o){r.x+=a,r.z+=o}}}function wp(r,t,e,n,i){const s=e.x-r.x,a=e.z-r.z,o=e.x-t.x,l=e.z-t.z,h=t.vx-t.w*l-r.vx+r.w*a,u=t.vz+t.w*o-r.vz-r.w*s,c=(w,b)=>{const T=s*b-a*w,M=o*b-l*w;return r.im+t.im+T*T*r.ii+M*M*t.ii},d=h*e.nx+u*e.nz,f=r.im+t.im,p=Math.max(0,e.depth-.01)*.7;if(r.move(-e.nx*p*(r.im/f),-e.nz*p*(r.im/f)),t.move(e.nx*p*(t.im/f),e.nz*p*(t.im/f)),d>=0)return 0;const v=-(1+(d<-.4?n:0))*d/c(e.nx,e.nz),g=-e.nz,m=e.nx,x=h*g+u*m,y=Y(-x/c(g,m),-i*v,i*v),_=e.nx*v+g*y,A=e.nz*v+m*y;return r.apply(-_,-A,-(s*A-a*_)),t.apply(_,A,o*A-l*_),v}function Dw(r,t){const e=Lw(r,t);return e&&{...e,impulse:wp(kh(r),kh(t),e,.12,.18)}}class wl{constructor(t,{radius:e=1.4,mass:n=520,slack:i=1.2,heavy:s=!1,mark:a=null}={}){Object.assign(this,{anchor:{x:t.x,z:t.z},x:t.x,z:t.z,radius:e,mass:n,slack:i,heavy:s,mark:a}),this.vx=this.vz=0,this.w=0,this.yaw=0,this.y=0,this.vy=0,this.tiltX=this.tiltZ=0,this.rateX=this.rateZ=0,this.knock=0,this.lastHit=-1e9,this.water={y:0,ux:0,uz:0}}step(t,e,n,i){const{water:s}=this,[a,o]=Ot(n.dir),[l,h]=Ot(i.twd+180);e.particle(this.x,this.z,s);const u=e.heightAt(this.x,this.z),c=this.radius,d=this.heavy?.5:2.2,f=.004*i.tws**2*oe,p=this.x-this.anchor.x,v=this.z-this.anchor.z,g=Math.hypot(p,v),m=g>this.slack?(g-this.slack)*(this.heavy?.9:1.6)/g:0,x=s.ux+a*n.speed*oe,y=s.uz+o*n.speed*oe;if(this.vx+=((x-this.vx)*d+l*f*.4-p*m)*t,this.vz+=((y-this.vz)*d+h*f*.4-v*m)*t,g>this.slack){const S=(this.vx*p+this.vz*v)/g;if(S>0){const C=Math.min(1,t*1.5)*S/g;this.vx-=p*C,this.vz-=v*C}}this.x+=this.vx*t,this.z+=this.vz*t,this.vy+=((u-this.y)*(this.heavy?14:34)-this.vy*(this.heavy?4:5))*t,this.y+=this.vy*t;const _=(e.heightAt(this.x+c,this.z)-e.heightAt(this.x-c,this.z))/(2*c),A=(e.heightAt(this.x,this.z+c)-e.heightAt(this.x,this.z-c))/(2*c),w=this.heavy?5:11,b=this.heavy?1.6:1.5,T=-_*.8+l*f*.05+p*m*.12,M=-A*.8+h*f*.05+v*m*.12;this.rateX+=((T-this.tiltX)*w-this.rateX*b)*t,this.rateZ+=((M-this.tiltZ)*w-this.rateZ*b)*t,this.tiltX=Y(this.tiltX+this.rateX*t,-1.2,1.2),this.tiltZ=Y(this.tiltZ+this.rateZ*t,-1.2,1.2),this.w*=Math.exp(-t*(this.heavy?1.2:.5)),this.yaw+=this.w*t,this.knock*=Math.exp(-t*1.1)}collide(t){if(Math.hypot(t.x-this.x,t.z-this.z)>Yr(t).reach+this.radius)return null;const e=Mp(Oh(t),this.x,this.z);if(e.d>this.radius)return null;const n={x:this.x-e.nx*Math.min(this.radius,Math.max(e.d,0)),z:this.z-e.nz*Math.min(this.radius,Math.max(e.d,0)),nx:e.nx,nz:e.nz,depth:this.radius-e.d},i=this,s={x:this.x,z:this.z,im:1/this.mass,ii:1/(.5*this.mass*this.radius**2),vx:this.vx,vz:this.vz,w:this.w,apply(o,l,h){i.vx+=o/i.mass,i.vz+=l/i.mass,i.w+=h/(.5*i.mass*i.radius**2);const u=i.heavy?.12:.55;i.rateX-=o/i.mass*u,i.rateZ-=l/i.mass*u},move(o,l){i.x+=o,i.z+=l}},a=wp(kh(t),s,n,this.heavy?.1:.45,.25);return this.knock=Math.min(1,this.knock+a/2500),{...n,impulse:a}}}const Ei={bastone:{name:"Bastone",detail:"Bolina e poppa, arrivo sulla linea",legs:[[0,850,"Bolina"]]},doppio:{name:"Doppio bastone",detail:"Due giri, tre boe",legs:[[0,1e3,"Bolina"],[180,120,"Poppa"],[0,1e3,"Bolina"]]},triangolo:{name:"Triangolo",detail:"Bolina, due laschi, bolina e poppa",legs:[[0,1e3,"Bolina"],[-62,560,"Lasco"],[180,120,"Poppa"],[0,1e3,"Bolina"]]},altura:{name:"Altura 12 miglia",detail:"Quattro boe su tutte le andature",legs:[[14,5200,"Nord"],[72,6900,"Est"],[118,4300,"Sud"],[-100,2600,"Ovest"]]},libera:{name:"Uscita libera",detail:"Nessuna regata: scegli tu dove andare",legs:[]}},Iw=r=>r>6?130:95,vd=1.4,Nw=(r,t)=>{const[e,n]=Ot(r);return{x:e*t,z:n*t}};function Sp(r,t,e=5,n=1){const i=Ei[r],[s,a]=Ot(t+90),o=Iw(e)*n,l={committee:{x:s*o,z:a*o},pin:{x:-s*o,z:-a*o},x:0,z:0,up:t,half:o},h=i.legs.map(([c,d,f],p)=>({...Nw(t+c,d),name:`Boa ${p+1}`,label:f,index:p})),u={x:0,z:0};return h.forEach((c,d)=>{const f=d?h[d-1]:u,p=h[d+1]??{x:0,z:0},v=(c.x-f.x)/en(f.x,f.z,c.x,c.z),g=(c.z-f.z)/en(f.x,f.z,c.x,c.z),m=en(c.x,c.z,p.x,p.z),x=(p.x-c.x)/m,y=(p.z-c.z)/m,_=Ht(Wn(c.x,c.z,p.x,p.z),Wn(f.x,f.z,c.x,c.z));c.side=Math.abs(_)>165||_<0?"port":"starboard";let A=v-x,w=g-y;const b=Math.hypot(A,w)||1;c.gate={x:A/b,z:w/b},c.prev=f}),{id:r,name:i.name,twd:t,line:l,marks:h,length:Uw(h)}}function Uw(r){let t=0,e=0,n=0;for(const i of r)t+=en(e,n,i.x,i.z),e=i.x,n=i.z;return t+en(e,n,0,0)}function ui(r,t,e){const[n,i]=Ot(r.line.up);return t*n+e*i}const bp=(r,t,e)=>{const[n,i]=Ot(r.line.up+90);return t*n+e*i};function xd(r,t,e){const n=ui(r,t.x,t.z),i=ui(r,e.x,e.z);if(n<0==i<0)return 0;const s=n/(n-i),a=bp(r,t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s);return Math.abs(a)>r.line.half?0:i>=0?1:-1}function zw(r,t,e,n=900){const i=r.gate,s=t.x-r.x,a=t.z-r.z,o=e.x-r.x,l=e.z-r.z,h=i.x*a-i.z*s,u=i.x*l-i.z*o;if(h<0==u<0)return!1;const c=h/(h-u),d=(s+(o-s)*c)*i.x+(a+(l-a)*c)*i.z;if(d<=0||d>n)return!1;const f=u>h;return r.side==="starboard"?f:!f}function _d(r,t,e=22){const n=r.side==="port"?1:-1,i=r.gate,s=Wn(r.prev.x,r.prev.z,r.x,r.z),[a,o]=Ot(s+90*n);return t===0?{x:r.x+a*e,z:r.z+o*e}:{x:r.x+i.x*e-a*e*.9,z:r.z+i.z*e-o*e*.9}}function yd(r,t,e,n=6){if(!r)return{tws:t.tws,twd:t.twd};const i=Math.min(1,e/n);return r.tws+=(t.tws-r.tws)*i,r.twd=$t(r.twd+Ht(t.twd,r.twd)*i),r}function Dr(r,t,e=.055){const n=r.irons?$t(r.twd-(Math.sign(r.twa)||1)*62):t,i=Ht(n,r.heading);return Y(i*e-r.yawRate*.11,-1,1)}function Fw(r,t,e,n){const i=Math.sin(qt(Ht(n.dir,r)))*n.speed;return-e-Fn(Math.asin(Y(i/Math.max(2,t),-.6,.6)))}class Tp{constructor({minHold:t=40,overstand:e=2}={}){this.minHold=t,this.overstand=e,this.reset()}reset(){this.tack=0,this.held=1e9,this.meanTwd=null}plan(t,e,{twd:n,tws:i,current:s={speed:0,dir:0}},a=0){this.held+=a,this.meanTwd=this.meanTwd===null?n:$t(this.meanTwd+Ht(n,this.meanTwd)*Math.min(1,a/150));const o=Wn(t.x,t.z,e.x,e.z),l=en(t.x,t.z,e.x,e.z),h=Ht(n,o),{polar:u}=t.spec,c=u.targets(i),d=Math.min(5,Math.abs(t.leeway)),f=c.up.twa+d,p=c.down.twa;let v="reach",g,m;if(Math.abs(h)<f||Math.abs(h)>p){v=Math.abs(h)<90?"up":"down";const _=v==="up"?c.up.twa:p,A=v==="up"?f:p;(!this.tack||this.mode!==v)&&(this.tack=this.#e(t,h,v));const w=v==="up"?this.tack*h<=-(A-1)+(l<60?12:0):this.tack*h<0&&Math.abs(h)<=A+1,b=Ht(n,this.meanTwd)*this.tack,T=v==="up"?b<-6:b>7;this.held>6&&(w||T&&this.held>this.minHold&&l>250)&&this.#t(-this.tack),g=$t(n-this.tack*_),m=v==="up"?c.up.vmg:c.down.vmg}else{this.tack=Math.sign(h)||1;const _=u.speed(i,h);g=$t(o+Fw(o,_,t.leeway,s)),m=_}this.mode=v;const x=Math.cos(qt(Ht(s.dir,o)))*s.speed,y=Math.max(.2,m+x);return{heading:g,mode:v,bearing:o,range:l,vmg:y,eta:l/(y*oe),tack:this.tack,twa:Ht(n,g)}}escape(){this.tack&&this.#t(-this.tack)}#t(t){this.tack=t,this.held=0}#e(t,e,n){return this.held=0,Math.abs(e)>(n==="up"?8:0)&&(n==="up"||180-Math.abs(e)>6)?Math.sign(e):Math.sign(t.twa)||1}}function Ow(r,t,e,n){const i=n.targets(t),s=e==="up"?i.up.twa:i.down.twa;return[$t(r-s+180),$t(r+s+180)]}const Sl=["off","heading","wind","route"];class kw{constructor(){this.giving=!1,this.navigator=new Tp,this.mode="off",this.target=0,this.manoeuvre=null,this.course=null}set(t,e){if(this.mode=t,this.manoeuvre=null,this.course=null,this.plan=null,this.stay=null,t==="heading"&&(this.target=Math.round(e.heading)%360),t==="wind"){const n=e.steady?.twa??e.twa;this.target=Math.sign(n||1)*Y(Math.round(Math.abs(n)),34,172)}t==="route"&&this.navigator.reset()}turn(t){const e=t.steady?.twa??t.twa,n=Math.abs(e)<90,i=t.spec.polar.targets(t.steady?.tws??t.tws),s=n?Math.max(Math.abs(e),i.up.twa):Math.min(Math.abs(e),i.down.twa);return this.manoeuvre={type:n?"tack":"gybe",twa:-Math.sign(e||1)*Math.round(s),time:0,asked:!0},this.manoeuvre.type}adjust(t){if(this.mode==="heading")this.target=$t(this.target+t);else if(this.mode==="wind"){const e=Math.sign(this.target||1);this.target=e*Y(e*(this.target-t),34,172)}}get steering(){return this.mode!=="off"||!!this.manoeuvre}update(t,e,n,i,s=null){const a=this.#e(t,e,n,i,s);return a===null&&(this.course=null),(this.mode!=="route"||a===null)&&(this.giving=!1),a}follow(t,{heading:e,urgent:n}){return this.plan=null,this.#t(t,e,n?.08:.05)}#t(t,e,n){return this.course=e,Dr(t,e,n)}#e(t,e,n,i,s){if(this.manoeuvre)return this.#n(t,e,i);if(this.mode==="heading")return this.#t(t,this.target);if(this.mode==="wind")return this.#t(t,$t(i.twd-this.target),.05);if(this.mode==="route"&&n){if(this.plan=this.navigator.plan(t,n,i,e),this.stay&&(this.stay.left-=e)>0)return this.plan.heading=$t(i.twd-this.stay.twa),this.#t(t,this.plan.heading);this.stay=null;const a=Ht(i.twd,this.plan.heading),o=s?.(this.plan.heading)??null;return this.giving=o!==null,this.giving?this.#t(t,o,.08):(Math.sign(a)!==Math.sign(t.twa)&&Math.abs(a)>25&&Math.abs(a)<172&&this.plan.mode!=="reach"&&(this.manoeuvre={type:this.plan.mode==="up"?"tack":"gybe",twa:a,time:0}),this.#t(t,this.plan.heading))}return null}#n(t,e,n){const i=this.manoeuvre,s=$t(n.twd-i.twa);i.time+=e,this.course=s,i.type==="gybe"&&Math.sign(t.twa)!==Math.sign(i.twa)&&(t.mainSheet=Math.max(12,t.mainSheet-34*e));const a=Math.sign(t.twa)===Math.sign(i.twa);if(Math.abs(Ht(t.heading,s))<5&&a||i.time>45)return this.manoeuvre=null,this.mode==="wind"&&(this.target=i.twa),this.mode==="heading"&&(this.target=Math.round(s)%360),this.mode==="route"&&(this.navigator.tack=Math.sign(i.twa),this.navigator.held=0,i.asked&&(this.stay={twa:i.twa,left:30})),0;if(a)return Dr(t,s,.07);if(t.irons)return Dr(t,0);const o=Math.sign(t.twa)||1,l=i.type==="gybe"&&t.mainSheet>38&&Math.abs(t.twa)>168?.1:1;return(i.type==="tack"?o:-o)*.9*l}}const Ir=15;let Ke=3.8,Is=2.3;const Md=130,Bw=[7,-7,14,-14,22,-22,32,-32,45,-45,62,-62,85,-85,110,-110,140,-140],Hw=4;function vc(r,t,e,n,i,s=new Float32Array((Ir+1)*5)){let{x:a,z:o,heading:l,speed:h}=r,u=r.yawRate;const c=r.sog>1?Ht(r.cog,r.heading):0,d=t===null||r.irons;for(let f=0,p=0;f<=Ir;f++,p+=5){const[v,g]=Ot(l),m=Ht(i,l);if(s[p]=a,s[p+1]=o,s[p+2]=v,s[p+3]=g,s[p+4]=m,d)u=f<2?u:0;else{const w=1.2+1.15*h,b=Ht(t,l);u=Y(b*.6,-w,w)}const x=e||r.irons?0:r.spec.polar.speed(n,m)*r.skill;h=Math.max(0,h+(x>h?.011:.0085)*(x*x-h*h));const[y,_]=Ot(l+u/2+c),A=(h+(r.sog-r.speed)*.5)*oe;a+=y*A,o+=_*A,l=$t(l+u)}return s}const Sr=(r,t,e,n,i,s)=>{const a=Y((r-e)*i+(t-n)*s,-Ke,Ke);return Math.hypot(r-e-i*a,t-n-s*a)};function Ep(r,t,e){const n=r[e],i=r[e+1],s=r[e+2],a=r[e+3],o=t[e],l=t[e+1],h=t[e+2],u=t[e+3],c=o-n,d=l-i,f=Math.hypot(c,d);if(f>2*(Ke+Is)+18)return f-2*(Ke+Is);const p=s*u-a*h;if(Math.abs(p)>.001){const g=(c*u-d*h)/p,m=(c*a-d*s)/p;if(Math.abs(g)<=Ke&&Math.abs(m)<=Ke)return 0}const v=Math.min(Sr(n+s*Ke,i+a*Ke,o,l,h,u),Sr(n-s*Ke,i-a*Ke,o,l,h,u),Sr(o+h*Ke,l+u*Ke,n,i,s,a),Sr(o-h*Ke,l-u*Ke,n,i,s,a));return Math.max(0,v-2*Is)}function Vw(r,t,e){const n=r.foreseen;if(n&&t.clock-n.at<.2&&t.clock>=n.at)return n.path;const i=vc(r.boat,r.intent??null,!!r.easing,e.tws,e.twd,n?.path);return r.foreseen={at:t.clock,path:i},i}function Gw({boat:r},t){if(r.speed>2.6)return null;for(const{path:e,other:n,yields:i}of t){if(n.speed>2.6||Ep(e,vc(r,null,!0,0,0),0)>1.2)continue;const s=Math.abs(Ht(Wn(r.x,r.z,n.x,n.z),r.heading)),a=Math.abs(Ht(Wn(n.x,n.z,r.x,r.z),n.heading));return(s<70&&a<70?i:s<a)?"spinge":"libera"}return null}function Ww(r,t,e,n,{luff:i=!1,last:s=null}={}){const{boat:a}=r,o=[],l=-t.clock,{ship:h,nose:u}=t;Is=h.contour.widest+.07,Ke=u-Is;for(const M of t.entries){if(M===r||Math.abs(M.boat.x-a.x)>Md||Math.abs(M.boat.z-a.z)>Md)continue;const S=t.umpire.duty(r,M).entry===r||M.finished,C=!!M.human;o.push({other:M.boat,path:Vw(M,t,e),yields:S,human:C})}const c=t.floats.filter(M=>Math.hypot(M.x-a.x,M.z-a.z)<90),d={heading:n,luff:i,urgent:!1,risk:0};if(!o.length&&!c.length&&(l<=0||l>60))return d;const f=Gw(r,o);if(f)return f==="spinge"?{heading:$t(e.twd-(Math.sign(a.twa)||1)*80),luff:!0,urgent:!0,risk:999}:{...d,luff:!1};const p=Math.abs(a.twa)<36&&Math.abs(Ht(e.twd,n))>30,v=Math.sign(p?Ht(e.twd,n):a.twa)||1,g=new Float32Array((Ir+1)*5),m=Ht(e.twd,n),x=(M,S,C)=>{vc(a,M,S,e.tws,e.twd,g);const I=Math.sign(Ht(e.twd,M))!==v;let U=0;for(const B of o){const z=B.yields||I||p,F=(I?11:z?7:2.5)+(B.human?3:0);for(let W=1,O=5;W<=Ir;W++,O+=5){let K=Ep(g,B.path,O);if(K>F+8)continue;if(z&&K>0){const ut=g[O]-B.path[O],Nt=g[O+1]-B.path[O+1],Wt=ut*B.path[O+2]+Nt*B.path[O+3],ee=Math.abs(ut*-B.path[O+3]+Nt*B.path[O+2]);Wt>5&&ee<11&&(K=Math.max(.1,K-7))}if(K>=F)continue;const rt=z||W<=Hw?1:.15;if(U+=(K<.4?260:60*(1-K/F)**2)*(1-W/22)*rt,U>C)return U}}for(const B of c)for(let z=5;z<g.length;z+=5){const F=Sr(B.x,B.z,g[z],g[z+1],g[z+2],g[z+3])-Is-B.radius,W=B.heavy?6:3.5;F<W&&(U+=(F<.5?200:40*(1-F/W)**2)*(1-z/110))}for(let B=1,z=5;B<=Ir&&B<l-.3;B++,z+=5)ui(t.course,g[z]+g[z+2]*u,g[z+1]+g[z+3]*u)>-1.5&&(U+=30);return U},y=x(n,i,1/0);if(y<1)return d;let _={...d,risk:y,cost:y};const A=(M,S,C)=>{if(C>=_.cost)return;const I=x(M,S,_.cost+5-C),U=I+C-(s&&s.luff===S&&Math.abs(Ht(s.heading,M))<6?5:0);U<_.cost&&(_={heading:M,luff:S,urgent:!0,risk:I,cost:U})},w=p?90:o.some(M=>M.yields)?28:60,b=M=>{const S=Ht(e.twd,M),C=Math.abs(Ht(M,n)),I=Math.sign(S)!==v;return Math.abs(S)<34?60+C:!I&&Math.sign(m)!==v?14+Math.abs(Ht(M,a.heading))*.4:C*.45+(I&&Math.sign(m)===v?w:0)},T=$t(Math.abs(a.twa)<36?e.twd-v*42:a.heading);A(T,i,b(T));for(const M of Bw){const S=$t(n+M);A(S,i,b(S))}if(Math.sign(m)!==v)for(const M of[12,-12,24,-24,40,-40]){const S=$t(T+M);A(S,i,b(S))}if(!i&&!p)for(const M of[n,T,$t(T+15),$t(T-15)])A(M,!0,16+b(M));return _}function Ap(r,t,e){const{boat:n}=r,i=n.steady?.twa??n.twa,s=r.started&&Number.isFinite(r.intent)?Math.abs(Ht(e,r.intent)):0,a=Math.abs(i)>72&&s>Math.abs(i)+8?(Math.sign(i)||1)*s:i,o=r.started&&!r.finished?t.course.marks[r.leg]:null;if(o&&Math.abs(Ht(e,Wn(o.prev.x,o.prev.z,o.x,o.z)))<50)return(Math.sign(a)||1)*Math.min(Math.abs(a),60);if(!o||en(n.x,n.z,o.x,o.z)>Math.max(70,n.speed*oe*(n.spec.handling.headsailTime+9)))return a;const l=t.course.marks[r.leg+1]??{x:0,z:0},h=Math.max(40,Math.abs(Ht(e,Wn(o.x,o.z,l.x,l.z))));return Math.abs(a)>h?Math.sign(a||1)*h:a}const wd=.2,bl=55;class Kr{constructor({slot:t=0,startDelay:e=2,minHold:n=45,patrol:i=50,turn:s=0}={}){this.think=-s*wd,this.slot=t,this.startDelay=e,this.patrol=i,this.reach=t>0?-1:1,this.phase="attesa",this.nav=new Tp({minHold:n}),this.crew=new jd,this.twsSmooth=null,this.avoid=0,this.luff=!1}static destination(t,e){if(!t.started)return Kr.startPoint(t.boat,e);const n=e.marks[t.leg];if(!n)return{x:0,z:0};const{boat:i}=t,s=en(n.prev.x,n.prev.z,n.x,n.z),a=(n.x-n.prev.x)/s,o=(n.z-n.prev.z)/s,l=n.side==="port"?1:-1,h=i.x-n.x,u=i.z-n.z,c=h*a+u*o,d=(-h*o+u*a)*l;return Math.hypot(h,u)>130||c<-10?_d(n,0):d>3||h*n.gate.x+u*n.gate.z>6&&c>8?_d(n,1):{x:n.x-a*45-o*40*l,z:n.z-o*45+a*40*l}}static startPoint(t,e){const n=-ui(e,t.x,t.z),[i,s]=Ot(e.line.up),[a,o]=Ot(e.line.up+90),l=t.x*a+t.z*o,{half:h}=e.line,u=Math.abs(l)<h-7+Math.max(0,n)*.5;return n>-4&&u?{x:i*25+a*Y(l,-h*.6,h*.6),z:s*25+o*Y(l,-h*.6,h*.6)}:{x:-i*90+a*Y(l,-h*.4,h*.4),z:-s*90+o*Y(l,-h*.4,h*.4)}}update(t,e,n,i){const{boat:s}=e;this.twsSmooth=this.twsSmooth===null?i.tws:this.twsSmooth+(i.tws-this.twsSmooth)*Math.min(1,t/20);const a=n.clock>=0;this.crew.update(t,s,this.twsSmooth,Ap(e,n,i.twd),{allowFlying:a,ballast:n.clock>-40?null:0});const{heading:o,urgent:l}=this.#n(t,e,n,i,n.clock<0);e.intent=o,e.easing=this.luff,s.rudderCmd=Dr(s,o,l?.08:.05),this.trim(t,s)}trim(t,e){$d(e,t),this.luff&&(e.mainSheet=Math.min(85,e.mainSheet+50*t),e.headSheet=Math.min(80,e.headSheet+50*t)),Math.abs(e.twa)>165&&(e.mainSheet=Math.max(20,e.mainSheet-40*t))}#t(t,e,n,i){const{boat:s}=e,{course:a}=n,{up:o,half:l}=a.line;this.luff=!1;const{spec:h}=s,u=h.polar.targets(i.tws).up,c=Math.max(.6,u.vmg*oe*pn([[8,.9],[18,.86],[30,.72]],i.tws)),d=Math.tan(u.twa*Math.PI/180),f=-n.clock+this.startDelay,p=-ui(a,s.x,s.z),v=bp(a,s.x,s.z),g=(l-h.length)*this.slot,m=c*bl+8,x={across:g+m*d,below:m},y=Math.hypot(v-x.across,p-x.below),_=Math.max(2.2,u.speed*oe*.8);if(this.phase==="attesa"&&f<bl+60+y/_&&(this.phase="ritorno",this.nav.reset()),this.phase==="ritorno"&&(y<22||f<bl||p<x.below&&Math.abs(v-g-p*d)<14||(p-6)/c+4>f)&&(this.phase="lancio"),this.phase==="lancio"){const T=(v-p*d)/(l-h.length);(this.slot-T)*l>6?this.slot=Y(T+4/l,-.85,.95):(T-this.slot)*l>25&&(this.slot=Y(T,-.85,.95))}if(this.phase==="attesa")return this.#e(s,i,o,v-x.across+30,p-x.below-this.patrol);if(this.phase==="ritorno"){const[T,M]=Ot(o+90),[S,C]=Ot(o);return this.nav.plan(s,{x:T*x.across-S*x.below,z:M*x.across-C*x.below},{...i,current:n.current},t).heading}const A=(p-6)/c,w=Y(1-s.speed/u.speed,0,1)*14;this.luff=A+w<f-.8&&s.speed>u.speed*.4||p<13&&f>3.5;const b=Y((v-g-p*d)*-.3,-22,3);return $t(i.twd-u.twa+b)}#e(t,e,n,i,s){i*this.reach>65&&(this.reach=-this.reach,this.swing=s>10&&t.speed>4.5?"vira":"stramba");const a=$t(n+90*this.reach-Y(s*.5,-28,32)*this.reach),o=Ht(a,t.heading);if(this.swing&&Math.abs(o)<70&&(this.swing=null),!this.swing)return a;const l=Math.sign(t.twa)||1;return Math.sign(Ht(e.twd,a))===Math.sign(t.twa)?a:$t(t.heading+(this.swing==="vira"?l:-l)*60)}start(t,e,n,i){return this.#n(t,e,n,i,!0)}#n(t,e,n,i,s){if(this.think+=t,this.choice&&this.think<wd)return this.luff=this.choice.luff,this.choice;const a=Math.max(0,this.think),o=s?this.#t(a,e,n,i):this.#i(a,e,n,i);return this.think=0,this.choice=this.clear(e,n,i,o,this.luff),this.luff=this.choice.luff,this.choice}clear(t,e,n,i,s=!1){return Ww(t,e,n,i,{luff:s,last:this.choice})}#i(t,e,n,i){this.luff=!1;const s=Kr.destination(e,n.course),a=e.started?e.leg:ui(n.course,e.boat.x,e.boat.z)>4?"back":"start";return a!==this.legKey&&(this.legKey=a,this.nav.reset()),this.covered=i.shade&&this.nav.mode==="up"?(this.covered??0)+t:0,this.covered>14&&this.nav.held>30&&n.remaining(e)>400&&(this.nav.escape(),this.covered=0),this.plan=this.nav.plan(e.boat,s,{...i,current:n.current},t),this.plan.heading}}const Xw=3,Bh=r=>(r.spec??$i).length,qw=37,$w=3,jw=4,Ns=r=>Math.sign(r.twa)||1;function Zr(r,t){const[e,n]=Ot(t.heading);return(r.x-t.x)*e+(r.z-t.z)*n+Bh(r)/2*Math.abs(Math.cos(Ht(r.heading,t.heading)*Math.PI/180))<-Bh(t)/2}const Yw=(r,t)=>!Zr(r,t)&&!Zr(t,r);function Kw(r,t){const[e,n]=Ot(t.heading),i=(r.x-t.x)*-n+(r.z-t.z)*e;return Math.sign(i)!==Ns(t)}function Zw(r,t){if(!!r.tacking!=!!t.tacking)return{boat:r.tacking?r:t,rule:"stava virando"};const e=Ns(r),n=Ns(t);return e!==n?{boat:e<0?r:t,rule:"mure a sinistra"}:Zr(r,t)?{boat:r,rule:"libera dalla poppa"}:Zr(t,r)?{boat:t,rule:"libera dalla poppa"}:{boat:Kw(r,t)?t:r,rule:"sopravento"}}function Jw(r,t,e=25){const n=p=>{const v=p.cog*Math.PI/180,g=p.sog*oe;return[Math.sin(v)*g,-Math.cos(v)*g]},[i,s]=n(r),[a,o]=n(t),l=t.x-r.x,h=t.z-r.z,u=a-i,c=o-s,d=u*u+c*c,f=d<1e-4?0:Math.max(0,Math.min(e,-(l*u+h*c)/d));return{time:f,range:Math.hypot(l+u*f,h+c*f)}}class Qw{constructor(t){this.race=t,this.zone=Xw*t.ship.length,this.room=new Map,this.clock=0}step(t){for(const e of this.race.entries)this.#t(e,t);if(!((this.clock+=t)<.25)){this.clock=0;for(const e of this.race.entries)this.#e(e)}}#t(t,e){const n=t.boat,i=Ns(n),s=t.log??={side:i,past:[],wait:0,tacked:99};s.tacked+=e,i!==s.side&&(s.side=i,Math.abs(n.twa)<90&&(n.tacking=!0),s.tacked=0),n.tacking&&(Math.abs(n.twa)>=qw||s.tacked>12)&&(n.tacking=!1,s.tacked=0),!((s.wait-=e)>0)&&(s.wait=.5,s.past.push({x:n.x,z:n.z,heading:n.heading,cog:n.cog,sog:n.sog,twa:n.twa,tacking:n.tacking}),s.past.length>jw*2&&s.past.shift())}#e(t){const e=this.#n(t);if(!(e&&Math.hypot(t.boat.x-e.x,t.boat.z-e.z)<this.zone)){if(t.zone&&!(t.zone.mark===this.race.course.marks[t.leg-1]&&Math.hypot(t.boat.x-t.zone.mark.x,t.boat.z-t.zone.mark.z)<this.zone)){for(const i of this.room.keys())i.includes(`|${t.id}|`)&&this.room.delete(i);t.zone=null}return}if(t.zone?.mark!==e){t.zone={mark:e};for(const i of this.race.entries){if(i===t||i.finished||this.#n(i)!==e||this.room.has(this.#i(t,i))||Math.hypot(i.boat.x-t.boat.x,i.boat.z-t.boat.z)>90+this.zone-36)continue;const s=e.side==="port"?1:-1;if(Math.abs(t.boat.twa)<70&&Ns(t.boat)!==Ns(i.boat))continue;let o=t;if(Yw(t.boat,i.boat)){const[l,h]=Ot(t.boat.heading);o=((i.boat.x-t.boat.x)*-h+(i.boat.z-t.boat.z)*l)*s>0?t:i}else Zr(t.boat,i.boat)&&(o=i);this.room.set(this.#i(t,i),o)}}}#n(t){return t.started&&!t.finished?this.race.course.marks[t.leg]:null}#i(t,e){return t.id<e.id?`|${t.id}|${e.id}|`:`|${e.id}|${t.id}|`}duty(t,e){const n=this.room.get(this.#i(t,e));if(n&&!t.boat.tacking&&!e.boat.tacking)return{entry:n===t?e:t,rule:"spazio alla boa"};const{boat:i,rule:s}=Zw(t.boat,e.boat);return{entry:i===t.boat?t:e,rule:s}}judge(t,e){const{entry:n,rule:i}=this.duty(t,e),s=n===t?e:t,a=s.log;if(!a)return{entry:n,rule:i};if(a.tacked<$w&&Math.abs(s.boat.twa)<90&&i!=="spazio alla boa")return{entry:s,rule:"ha virato troppo vicino"};const o=a.past[0],l=n.log?.past[0];return o&&l&&a.past.length===n.log.past.length&&Math.abs(Ht(s.boat.heading,o.heading))>18&&Math.abs(Ht(n.boat.heading,l.heading))<12&&Jw(o,l,8).range>Bh(n.boat)*1.2?{entry:s,rule:"cambio di rotta improvviso"}:{entry:n,rule:i}}}const Rp={60:"1 min",120:"2 min",180:"3 min",300:"5 min",600:"10 min"},So=r=>Rp[r]?+r:300,xc=r=>r%60?`${r} secondi`:r===60?"un minuto":`${{2:"due",3:"tre",4:"quattro",5:"cinque",10:"dieci"}[r/60]??r/60} minuti`;function tS(r){const[t,e,n]=r>=300?[300,240,60]:r===180?[180,120,60]:r===120?[120,90,30]:[60,45,15],i=(s,a)=>`${xc(s).replace(/^./,o=>o.toUpperCase())}: ${a}`;return[{at:t,name:"avviso",text:i(t,"bandiera di classe")},{at:e,name:"preparatorio",text:i(e,"bandiera P, da ora sei in regata")},{at:n,name:n===60?"ultimo minuto":"ultimi secondi",text:i(n,"la bandiera P scende")}]}const We=11,_c={facile:{name:"Facile",skill:[.84,.9]},medio:{name:"Medio",skill:[.91,.965]},esperto:{name:"Esperto",skill:[.97,1]}},co=[{name:"Maestrale",sail:"ITA 112",color:2060171},{name:"Vent Debout",sail:"FRA 87",color:13124911},{name:"Black Swan",sail:"SUI 163",color:2237996},{name:"Nordlicht",sail:"GER 154",color:4161359},{name:"Cabo Norte",sail:"ESP 131",color:14262811},{name:"Grey Heron",sail:"GBR 168",color:5922680},{name:"Aurora",sail:"NOR 144",color:6271968},{name:"Saudade",sail:"POR 118",color:14049172},{name:"Libeccio",sail:"ITA 127",color:8011663},{name:"Oranje Wind",sail:"NED 151",color:10207034}],eS={sail:"ITA 40",color:15234107},Cp=r=>r?{sail:co[We-1-r].sail,color:co[We-1-r].color}:eS,Ha={contact:30,mark:15,early:20},nS=2,Sd=.9,bd=3200;class iS{constructor({courseId:t="bastone",twd:e=0,tws:n=14,level:i="medio",rivals:s=4,seed:a=11,current:o={speed:0,dir:0},crew:l=[{id:"io",name:"Tu"}],me:h=l[0].id,countdown:u=300,ship:c=$i}={}){this.ship=c,this.nose=c.length/2;const d=c.length/12.19;this.free=t==="libera";const f=this.free?0:Math.max(0,Math.min(s,co.length,We-l.length));this.course=Sp(t,e,l.length+f,d),this.referee=!0,this.umpire=new Qw(this),this.calls=[],this.countdown=So(u),this.signals=this.free?[]:tS(this.countdown),this.clock=this.free?0:-this.countdown,this.current=o,this.events=[];const p=Ci(a),{pin:v,committee:g}=this.course.line;this.floats=this.free?[]:[...this.course.marks.map(O=>new wl(O,{radius:vd,mark:O})),new wl(v,{radius:vd*.8,mass:300,mark:{...v,name:"Boa di partenza"}}),new wl(g,{radius:2.6,mass:7e3,slack:2.5,heavy:!0,mark:{...g,name:"Barca comitato"}})];const{reef:m,headsail:x}=c.sails.recommend(n,45),y={reef:m,reefTarget:m,headsail:x,headsailTarget:x,mainSheet:14,headSheet:12,heel:12,ballast:0},[_,A]=_c[i].skill,w=c.polar.targets(n);this.pace=Math.max(1.5,w.up.vmg*oe),this.entries=[];const b=l.length+f,[T,M]=Ot(e+90),[S,C]=Ot(e),I=O=>{const K=Array.from({length:O},(rt,ut)=>ut);for(let rt=O-1;rt>0;rt--){const ut=Math.floor(p()*(rt+1));[K[rt],K[ut]]=[K[ut],K[rt]]}return K},U=O=>b>1?-.74+1.66*B[O]/(b-1):.3,B=I(b),z=I(b),F=O=>{if(this.free)return{x:T*O*45*d,z:M*O*45*d,heading:$t(e-70),speed:5,twa:70};if(this.countdown<=60){const ee=this.pace*this.countdown*.8+8,Kt=(this.course.line.half-this.ship.length)*U(O)+ee*Math.tan(w.up.twa*Math.PI/180);return{x:T*Kt-S*ee,z:M*Kt-C*ee,heading:$t(e-w.up.twa),speed:w.up.speed*.6,twa:w.up.twa}}const K=z[O]%3,rt=Math.floor(z[O]/3),ut=K%2?1:-1,Nt=(rt-Math.floor((b-1)/3)/2)*78*d+K*22-22,Wt=130+K*62*d;return{x:T*Nt-S*Wt,z:M*Nt-C*Wt,heading:$t(e+90*ut),speed:w.up.speed*.6,twa:-90*ut}},W=(O,K,rt,ut,Nt)=>{const Wt=U(O);this.entries.push({...K,slot:Wt,boat:new Pw({spec:c,light:ut,...F(O),...y,skill:rt}),skipper:new Kr({slot:Wt,startDelay:Nt,minHold:35+p()*50,patrol:10+p()*60,turn:O/b}),leg:0,started:this.free,ocs:!1,finished:!1,time:null,penalty:0,splits:[],lastContact:-1e9,lastMark:-1e9,remote:!1,fresh:!1})};l.forEach((O,K)=>W(K,{id:O.id,name:O.name,human:!0,player:O.id===h,...Cp(K)},1,O.id!==h,3)),co.slice(0,f).forEach((O,K)=>W(l.length+K,{id:`pc${K}`,player:h===`pc${K}`,...O},_+(A-_)*p(),h!==`pc${K}`,2+p()*(i==="esperto"?2:i==="medio"?5:11))),this.entries.sort((O,K)=>(K.player?1:0)-(O.player?1:0))}get player(){return this.entries[0]}emit(t,e,n={}){this.events.push({type:t,entry:e,...n})}drainEvents(){return this.events.splice(0)}step(t,e){const n=this.clock;if(this.clock+=t,!this.free){n<0&&this.clock>=0&&this.#t();for(const i of this.signals)n<-i.at+1e-6&&this.clock>=-i.at+1e-6&&this.emit("signal",null,{signal:i});this.entries.forEach((i,s)=>{!i.finished&&!(i.remote&&i.fresh)&&this.#e(i,e[s])}),this.umpire.step(t),this.#n()}}#t(){for(const t of this.entries){if(t.remote&&t.fresh)continue;const[e,n]=Ot(t.boat.heading),i=ui(this.course,t.boat.x+e*this.nose,t.boat.z+n*this.nose);if(i<=0)continue;const s=Math.max(1,Math.round(i/this.pace)),a=Ha.early+nS*s;Object.assign(t,{ocs:!0,started:!0,startTime:0}),t.penalty+=a,this.emit("ocs",t,{early:s,seconds:a})}this.emit("gun",null)}#e(t,e){const n=t.boat;if(this.clock<0)return;if(!t.started){xd(this.course,e,n)===1&&(t.started=!0,t.startTime=this.clock,this.emit("started",t));return}const i=this.course.marks[t.leg];i?zw(i,e,n)&&(t.leg++,t.splits.push(this.clock),this.emit("mark",t,{mark:i})):xd(this.course,e,n)===-1&&(t.finished=!0,t.time=this.clock+t.penalty,this.emit("finish",t))}#n(){const t=this.entries;for(let e=0;e<t.length;e++){for(const n of this.floats)this.#i(t[e],n);for(let n=e+1;n<t.length;n++){const i=t[e],s=t[n];if(!this.referee&&e)break;const a=Dw(i.boat,s.boat);if(!a)continue;if(i.boat.speed<3&&s.boat.speed<3)for(const[h,u]of[[i,-Sd],[s,Sd]])h.remote&&h.fresh||(h.boat.pushX+=(a.nx*u-h.boat.pushX)*.2,h.boat.pushZ+=(a.nz*u-h.boat.pushZ)*.2);a.impulse>60&&this.emit("hit",i,{other:s,impulse:a.impulse,x:a.x,z:a.z});for(const h of[i,s])a.impulse>bd&&!(h.remote&&h.fresh)&&(h.boat.damage=Math.min(.6,h.boat.damage+(a.impulse-bd)/9e4));if(!this.referee||i.finished||s.finished||this.clock-Math.max(i.lastContact,s.lastContact)<15)continue;i.lastContact=s.lastContact=this.clock;const{entry:o,rule:l}=this.umpire.judge(i,s);this.sentence(o,o===i?s:i,l,this.clock>=0?Ha.contact:0)}}}sentence(t,e,n,i,s=null){t.remote&&t.fresh||(t.penalty+=i),(this.referee||s)&&(this.calls.push({n:s??(this.calls.at(-1)?.n??0)+1,who:t.id,other:e.id,rule:n,seconds:i}),this.calls.length>6&&this.calls.shift()),this.emit("contact",t,{other:e,rule:n,seconds:i})}#i(t,e){const n=e.collide(t.boat);n&&(n.impulse>30&&this.emit("hit",t,{float:e,impulse:n.impulse,x:n.x,z:n.z}),!(t.finished||this.clock<0||this.clock-t.lastMark<20||t.remote&&t.fresh)&&(t.lastMark=this.clock,t.penalty+=Ha.mark,this.emit("touch",t,{mark:e.mark,seconds:Ha.mark})))}toLine(t){const e=t.boat,[n,i]=Ot(e.heading),[s,a]=Ot(e.cog),o=-ui(this.course,e.x+n*this.nose,e.z+i*this.nose),l=ui(this.course,s,a)*e.sog*oe;return{gap:o,time:o<=0?0:l>.25?o/l:null}}remaining(t){if(t.finished)return 0;let{x:e,z:n}=t.boat,i=0;for(const s of this.course.marks.slice(t.leg))i+=en(e,n,s.x,s.z),e=s.x,n=s.z;return i+en(e,n,0,0)+(t.started?0:1)}standings(){return[...this.entries].sort((t,e)=>t.finished&&e.finished?t.time-e.time:t.finished!==e.finished?t.finished?-1:1:this.remaining(t)+t.penalty*3-(this.remaining(e)+e.penalty*3)).map((t,e)=>({entry:t,place:e+1}))}}const gr=1/60,Tl={trim:.02,crew:.01,route:.01};class Td{constructor({conditions:t,courseId:e,level:n,rivals:i,seed:s=11,crew:a,me:o,countdown:l,boat:h="class40"}){this.ship=Hn[h]??Hn.class40,this.conditions={...t};const u=this.conditions;this.wind=new By({...u,seed:s}),this.current={speed:u.currentSpeed??0,dir:u.currentDir??0},this.sea=new Fy({...this.#t(),seed:s}),this.base=Ps(u.tws),this.race=new iS({courseId:e,twd:u.twd,tws:u.tws,level:n,rivals:i,seed:s,current:this.current,crew:a,me:o,countdown:l,ship:this.ship}),this.pilot=new kw,this.assist={trim:!0,crew:!1},this.helm=0,this.steered=!1,this.route=[],this.twsSmooth=u.tws,this.crew=new jd,this.shade=null,this.accumulator=0,this.time=0,this.playerEnv=this.wind.at(this.player.x,this.player.z)}get waypoint(){return this.route[0]??null}set waypoint(t){this.route=t?[t]:[]}get player(){return this.race.player.boat}#t(){const t=this.conditions,e=Ps(t.tws,t.fetch);return{hs:t.hs??e.hs,tp:t.tp??e.tp,from:t.waveFrom??t.twd,swell:t.swell?.hs>.05?t.swell:null,current:this.current}}setConditions(t,e=!0){const n=Object.assign(this.conditions,t);this.wind.set(n,this.player),this.base=Ps(n.tws),this.current.speed=n.currentSpeed??0,this.current.dir=n.currentDir??0,e&&this.sea.transitionTo(this.#t())}windFor(t){const{x:e,z:n}=t.boat,i=this.wind.at(e,n);let s=1,a=null,o=1;for(const l of this.race.entries){if(l===t||Math.abs(l.boat.x-e)>200||Math.abs(l.boat.z-n)>200)continue;const h=Hy(e,n,l.boat);o*=h,h<s&&(s=h,a=l)}return i.tws*=Math.max(.45,o),i.shade=s<.9?a:null,i}nextGust(t=25){const{wind:e,player:n}=this,i=e.gust-e.tws;if(i<1.2)return null;const[s,a]=Ot(n.cog),[o,l]=e.axis,h=n.sog*oe,u=e.tws*oe*.8,c=f=>e.gustAt(n.x+(s*h-o*u)*f,n.z+(a*h-l*u)*f),d=f=>Math.round(e.tws+Math.max(0,f)*i);if(c(0)>.34)return{in:0,tws:d(c(0))};for(let f=1;f<=t;f++)if(c(f)>.42)return{in:f,tws:d(Math.max(c(f),c(f+2),c(f+4)))};return null}destination(){if(this.waypoint)return this.waypoint;const{race:t}=this,e=t.player;return t.free||e.finished?null:Kr.destination(e,t.course)}advance(t,e=1){this.accumulator+=Math.min(t,.1)*e;let n=0;for(;this.accumulator>=gr&&n++<120;)this.tick(gr),this.accumulator-=gr;n>=120&&(this.accumulator=0)}advanceTo(t){const e=t-this.time;e>120&&this.skip(e-1);for(let n=0;this.time+gr<=t&&n<900;n++)this.tick(gr)}skip(t){this.time+=t,this.wind.advance(t),this.sea.advance(t);const e=this.race.entries.map(({boat:n})=>({x:n.x,z:n.z}));this.race.step(t,e)}tick(t){this.time+=t,this.wind.advance(t),this.sea.advance(t);const e=this.race.entries.map(({boat:i})=>({x:i.x,z:i.z}));this.count=(this.count??0)+1,this.race.entries.forEach((i,s)=>{if(i.player)this.#r(t,i);else{const{boat:a,ahead:o}=i;if((this.count+s)%2){this.#e(t,i);return}let l=t;o&&(a.x-=o.x,a.z-=o.z,a.heading=$t(a.heading-o.h),l+=o.dt,i.ahead=null);const h=this.windFor(i);i.air=yd(i.air,h,l),i.finished&&!(i.remote&&i.fresh)?this.#i(a,l):i.remote&&i.fresh?this.#n(l,i):i.skipper.update(l,i,this.race,{...i.air,shade:h.shade}),a.step(l,this.#a(h))}});for(const i of this.race.floats)i.step(t,this.sea,this.current,this.wind.at(i.x,i.z));this.race.step(t,e);const n=this.waypoint;n&&Math.hypot(this.player.x-n.x,this.player.z-n.z)<25&&(this.route.shift(),this.race.emit("waypoint",this.race.player,{left:this.route.length}))}#e(t,e){const{boat:n}=e,[i,s]=Ot(n.cog),a=n.sog*oe*t;e.ahead={x:i*a,z:s*a,h:n.yawRate*t,dt:t},n.x+=e.ahead.x,n.z+=e.ahead.z,n.heading=$t(n.heading+e.ahead.h)}#n(t,{boat:e,fix:n}){if(!n)return;const i=Math.min(1,t/.35);e.x+=n.x*i,e.z+=n.z*i,e.heading=$t(e.heading+n.h*i),n.x-=n.x*i,n.z-=n.z*i,n.h-=n.h*i}#i(t,e){t.setHeadsail("solent"),t.rudderCmd=Dr(t,$t(t.twd-(Math.sign(t.twa)||1)*75)),$d(t,e),Math.abs(t.twa)<95&&(t.mainSheet=Math.min(85,t.mainSheet+40*e),t.headSheet=Math.min(80,t.headSheet+40*e))}#r(t,e){const{boat:n}=e,i=this.playerEnv=this.windFor(e);if(this.air=yd(this.air,i,t),this.shade=i.shade,this.twsSmooth+=(i.tws-this.twsSmooth)*Math.min(1,t/20),this.assist.crew){const o=this.pilot.manoeuvre,h=this.race.free||this.race.clock>-40?o?.type==="tack"&&n.ballastTarget?Math.sign(o.twa):null:0;this.crew.update(t,n,this.twsSmooth,Ap(e,this.race,this.air.twd),{ballast:h,allowFlying:this.race.free||this.race.clock>=0})}this.helm?(this.steered=!0,this.pilot.manoeuvre=null):this.steered&&(this.steered=!1,this.pilot.mode!=="off"&&this.pilot.set(this.pilot.mode==="route"?"wind":this.pilot.mode,n));const{skipper:s}=e;s.luff=!1,this.starting=this.pilot.mode==="route"&&!this.waypoint&&!this.race.free&&this.race.clock<0;const a=this.helm?null:this.starting&&!this.pilot.manoeuvre?this.pilot.follow(n,s.start(t,e,this.race,this.air)):this.pilot.update(n,t,this.destination(),{...this.air,current:this.current},this.race.free?null:o=>this.#s(t,e,o));e.intent=this.pilot.course,e.easing=s.luff,n.rudderCmd=a??this.helm,n.skill=1-(this.assist.trim?Tl.trim:0)-(this.assist.crew?Tl.crew:0)-(this.pilot.mode==="route"?Tl.route:0),this.assist.trim&&this.pilot.manoeuvre?.type!=="gybe"&&s.trim(t,n),n.step(t,this.#a(i))}#s(t,e,n){if((this.looked=(this.looked??1)+t)>=.2){this.looked=0;const i=e.skipper.choice=e.skipper.clear(e,this.race,this.air,n);this.safe=i.urgent?i.heading:null,e.skipper.luff=i.luff}return this.safe??null}#a(t){return{tws:t.tws,twd:t.twd,currentSpeed:this.current.speed,currentDir:this.current.dir,sea:this.sea,base:this.base}}}function sS(r,t){const{race:e,air:n}=r,i=-e.clock;if(i>70){const l=n?Ht(n.twd,e.course.line.up):0;return Math.abs(l)>3?`Vento girato di ${Math.round(Math.abs(l))}°: conviene partire ${l>0?"vicino al comitato":"vicino alla boa"}`:null}const{gap:s,time:a}=e.toLine(t);if(s<0)return"Sei oltre la linea: rientra prima del via o prendi penalità";if(r.starting&&r.helm===0)return null;if(a===null)return i<35?"Punta la linea: il via è vicino":null;const o=Math.round(i-a);return o>8&&s<120?`In anticipo di ${o} s: lasca o allontanati`:o<-8?`In ritardo di ${-o} s: cazza e punta la linea`:null}function rS(r){const{race:t,player:e,assist:n}=r,i=t.player,{sails:s,trimWeight:a}=e.spec,{heads:o}=s,l=Math.abs(e.heelSteady),h=Math.abs(e.steady?.twa??e.twa);if(e.irons&&e.speed<2)return"Sei fermo nel vento: poggia per riprendere velocità";if(l>36)return n.trim?"Sbandamento eccessivo: riduci tela o poggia":"Sbandamento eccessivo: lasca la randa";if(e.kiteStress>.45)return`${o[e.headsail].call[0]} sta per rompersi: ammaina`;if(h>172&&e.tws>12)return"Rischio di strambata: orza un poco";if(r.shade&&(t.free||t.clock>5))return`Sei nella coperta di ${r.shade.name}: cerca aria pulita`;if(!t.free&&t.clock<0&&t.clock>-130){const c=sS(r,i);if(c)return c}if(e.manoeuvring||r.pilot.manoeuvre)return null;if(!n.trim){const c=e.mainSheet-e.idealMain,d=e.headSheet-e.idealHead;if(c>10)return"La randa fileggia: cazza";if(d>10)return`${o[e.headsail].call[0]} fileggia: cazza`;if(c<-18)return"La randa è troppo cazzata: lasca";if(d<-18)return`${o[e.headsail].call[0]} è troppo ${o[e.headsail].call[1]}: lasca`}if(!n.crew&&t.clock>5){const c=s.recommend(r.twsSmooth,e.twa,{reef:e.reefTarget,headsail:e.headsailTarget});if(c.reef>e.reefTarget&&l>25)return"Troppa tela: prendi una mano di terzaroli";if(c.reef<e.reefTarget)return"Puoi togliere una mano di terzaroli";if(o[c.headsail].flying&&e.headsailTarget!==c.headsail&&!e.lost[c.headsail])return`Angolo buono per il ${o[c.headsail].name.toLowerCase()}`;if(!o[c.headsail].flying&&o[e.headsailTarget].flying)return`Troppo stretto o troppo vento per il ${o[e.headsailTarget].name.toLowerCase()}`;if(l>20&&c.ballast&&e.ballastTarget!==c.ballast)return a.kind==="acqua"?"Riempi la zavorra sopravento":"Manda l’equipaggio in falchetta sopravento"}return Math.abs(Ht(e.cog,e.heading))>160?"La corrente ti porta indietro":null}const L=r=>document.getElementById(r),ke=(r,t=1)=>r.toFixed(t).replace(".",",");function St(r,t){r.textContent!==t&&(r.textContent=t)}function an(r,t,e){const n=L(r);n.setAttribute("role","radiogroup"),n.replaceChildren(...(Array.isArray(t)?t:Object.entries(t)).map(([a,o])=>{const l=document.createElement("label"),h=document.createElement("input"),u=document.createElement("span");return Object.assign(h,{type:"radio",name:`seg-${r}`,value:a}),u.textContent=o,h.addEventListener("change",()=>e(a)),h.addEventListener("click",c=>{c.detail&&h.blur()}),l.append(h,u),l}));const i=[...n.querySelectorAll("input")],s=a=>i.forEach(o=>{o.checked=o.value===String(a)});return s.input=a=>i.find(o=>o.value===String(a)),s}const aS={off:"A mano",heading:"Prua",wind:"Vento",route:"Rotta"},oS=[["A D / ← →","Timone"],["W S","Cazza e lasca la randa"],["E Q","Cazza e lasca la vela di prua"],["T","Vira o stramba"],["P","Cambia modo del pilota"],[", .","Pilota: 1° a sinistra o a dritta (10° con Maiusc)"],["R","Prendi una mano"],["Maiusc R","Molla una mano"],["G","Issa o ammaina la vela volante adatta"],["Z","Peso sopravento o al centro: zavorra o equipaggio"],["C","Cambia vista"],["X","Velocità del tempo"],["M","Audio"],["F","Schermo intero"],["V","Carta"],["B","Pannello delle vele"],["Spazio","Pausa"]];class lS{constructor(t){this.game=t,this.keys=new Set,this.pad=0,this.#t(),this.#e(),this.#n(),L("turn").onclick=()=>this.turn(),this.pilotSeg=an("pilotMode",aS,e=>this.setPilot(e)),L("nudge").onclick=e=>{const n=+e.target.dataset?.d;n&&this.nudge(n)},L("openSails").onclick=()=>this.toggleSails(),L("pilotChip").onclick=()=>this.togglePilot(),L("closeSails").onclick=()=>document.body.classList.remove("sails-open")}toggleSails(t=!document.body.classList.contains("sails-open")){document.body.classList.toggle("sails-open",t),t&&this.togglePilot(!1)}togglePilot(t=L("pilot").hidden){L("pilot").hidden=!t,L("pilotChip").setAttribute("aria-expanded",String(t)),t&&innerWidth<800&&document.body.classList.remove("sails-open")}get busy(){return!L("pilot").hidden||document.body.classList.contains("sails-open")||!!this.pad}get boat(){return this.game.world.player}readHelm(){if(this.pad)return this.pad;const t=this.keys;return(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0)}release(){this.keys.clear(),this.pad=0}#t(){const t=e=>e?.closest?.("input:not([type=range]):not([type=checkbox]):not([type=radio]), select, textarea, dialog");addEventListener("keydown",e=>{if(!this.game.active||this.game.chart.open&&!["KeyV","Escape"].includes(e.code)||e.ctrlKey||e.metaKey||e.altKey||t(e.target)||e.target.matches?.("input[type=range], input[type=radio]")&&e.code.startsWith("Arrow"))return;if(["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","ArrowLeft","ArrowRight"].includes(e.code)){this.keys.add(e.code),e.preventDefault();return}if(e.repeat)return;const{boat:s,game:a}=this,l={Space:()=>a.pause(),KeyT:()=>this.turn(),KeyP:()=>this.setPilot(Sl[(Sl.indexOf(a.world.pilot.mode)+1)%Sl.length]),Comma:()=>this.nudge(e.shiftKey?-10:-1),Period:()=>this.nudge(e.shiftKey?10:1),KeyC:()=>a.nextView(),KeyX:()=>a.nextWarp(),KeyM:()=>a.toggleSound(),KeyF:()=>a.fullscreen(),Escape:()=>a.chart.open?a.chart.hide():a.pause(),KeyV:()=>a.chart.open?a.chart.hide():a.chart.show(),KeyB:()=>this.toggleSails(),KeyR:()=>this.setReef(s.reefTarget+(e.shiftKey?-1:1)),KeyG:()=>this.setHeadsail(s.spec.sails.heads[s.headsailTarget].flying?"solent":Math.abs(s.twa)<108||s.lost.gennaker?"code0":"gennaker"),KeyZ:()=>this.setBallast(s.ballastTarget?0:Math.sign(s.twa)||1)}[e.code];l&&(e.preventDefault(),l())}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.release())}#e(){const t=L("pad");let e=null;const n=s=>{const a=t.getBoundingClientRect(),o=Y((s.clientX-(a.left+a.width/2))/(a.width/2-24),-1,1);this.pad=Math.abs(o)<.05?1e-4:Math.sign(o)*Math.abs(o)**1.35};t.addEventListener("pointerdown",s=>{e=s.pointerId,t.setPointerCapture(e),n(s)}),t.addEventListener("pointermove",s=>{s.pointerId===e&&n(s)});const i=s=>{s.pointerId===e&&(e=null,this.pad=0)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}#n(){const t=()=>{this.game.world.assist.trim&&(this.setAssist("trim",!1),this.game.say("Scotte in manuale"))},e=n=>n.addEventListener("pointerup",()=>setTimeout(()=>n.blur()));L("main").addEventListener("input",n=>{t(),this.boat.mainSheet=+n.target.value}),L("head").addEventListener("input",n=>{t(),this.boat.headSheet=+n.target.value});for(const n of["main","head","windNow"])e(L(n));L("trim").onchange=n=>this.setAssist("trim",n.target.checked),L("crew").onchange=n=>this.setAssist("crew",n.target.checked)}fit({sails:t,trimWeight:e}){this.heads=t.heads,this.reefs=Array.from({length:t.reefs+1},(i,s)=>s),this.reefSeg=an("reef",Object.fromEntries(this.reefs.map(i=>[i,i?`${i}ª`:"Piena"])),i=>this.setReef(+i)),this.headSeg=an("headsail",Gn.map(i=>[i,t.heads[i].short]),i=>this.setHeadsail(i));const n=e.kind==="acqua";this.ballastSeg=an("ballast",[[-1,"Sinistra"],[0,n?"Vuota":"Al centro"],[1,"Dritta"]],i=>this.setBallast(+i)),St(L("ballastLabel"),n?"Zavorra":"Equipaggio"),St(L("sailsTitle"),n?"Vele e zavorra":"Vele ed equipaggio")}#i(){this.game.world.assist.crew&&(this.setAssist("crew",!1),this.game.say("Manovre in manuale"))}setAssist(t,e){this.game.world.assist[t]=e,L(t).checked=e,this.game.settings[t]=e,this.game.save()}setReef(t){t<0||t>this.boat.spec.sails.reefs||(this.#i(),this.boat.setReef(t))}setHeadsail(t){this.#i(),this.boat.setHeadsail(t)||this.game.say(`${this.heads[t].name} rotto: non si può più issare`,!0)}setBallast(t){this.#i(),this.boat.setBallast(t)}turn(){const{world:t}=this.game;if(!t.pilot.manoeuvre){if(t.player.irons&&t.player.speed<2.5){this.game.say("Barca ferma: prima poggia e riprendi velocità",!0);return}this.game.say(t.pilot.turn(t.player)==="tack"?"Si vira":"Si stramba")}}setPilot(t){const{world:e,sound:n}=this.game,{pilot:i,player:s}=e,a=i.steering;i.set(t,s),t==="off"?(n.beep(520,.18),this.game.say("Pilota staccato: timoni tu")):(n.beep(a?880:660,.09),a||setTimeout(()=>n.beep(990,.12),110),this.game.say(t==="route"&&!e.destination()?"Apri la carta e posa un punto per dire al pilota dove andare":"Pilota inserito"))}nudge(t){const{world:e,sound:n}=this.game,{pilot:i,player:s}=e;i.mode!=="heading"&&i.mode!=="wind"&&this.setPilot("heading"),i.adjust(t),n.beep(740,.05)}pilotStatus(){const{world:t}=this.game,{pilot:e,player:n}=t,i=t.helm!==0,s=o=>`${Math.round(Math.abs(o))}° al vento, mure a ${o>0?"dritta":"sinistra"}`;if(e.manoeuvre&&!i)return["turn",e.manoeuvre.type==="tack"?"Il pilota vira":"Il pilota stramba",`Nuova prua ${Es(n.twd-e.manoeuvre.twa)}°`];if(e.mode==="off")return["off","Timoni tu","Pilota staccato"];if(i)return["hand","Timoni tu","Se lasci, riprende il pilota"];if(e.mode==="heading")return["on","Pilota attivo",`Tiene prua ${Es(e.target)}°`];if(e.mode==="wind")return["on","Pilota attivo",`Tiene ${s(e.target)}`];if(t.starting){const{phase:o,luff:l}=t.race.player.skipper;return["on","Pilota attivo",l?"Rallenta: è in anticipo":{attesa:"Aspetta dietro la linea",ritorno:"Va a prendere posto",lancio:"Lancio verso la linea"}[o]]}return!e.plan||!t.destination()?["wait","Pilota in attesa","Posa un punto sulla carta"]:e.giving&&!t.waypoint?["on","Pilota attivo","Dà acqua a un’altra barca"]:["on","Pilota attivo",`${{up:"In bolina",down:"In poppa",reach:"Diretto"}[e.plan.mode]}, verso ${this.game.goal()?.name??"la meta"}`]}update(t){const e=this.keys,n=this.boat,i=26*t,s=(e.has("KeyS")?1:0)-(e.has("KeyW")?1:0),a=(e.has("KeyQ")?1:0)-(e.has("KeyE")?1:0);if(s||a){this.game.world.assist.trim&&this.setAssist("trim",!1),n.mainSheet=Y(n.mainSheet+s*i,0,85);const o=this.heads[n.headsail];n.headSheet=Y(n.headSheet+a*i,o.min,o.max)}}refresh(){const t=this.boat,{world:e}=this.game,n=L("pad"),i=(d,f,p)=>{const v=L(d);(document.activeElement!==v||e.assist.trim)&&(v.value=f),St(L(`${d}Out`),`${Math.round(f)}°`),L(`${d}Ideal`).style.setProperty("--p",`${Y((p-v.min)/(v.max-v.min)*100,0,100).toFixed(1)}%`)};i("main",t.mainSheet,t.idealMain),L("head").min=this.heads[t.headsail].min,i("head",t.headSheet,t.idealHead),St(L("headLabel"),this.heads[t.headsail].name),this.reefSeg(t.reefTarget),this.headSeg(t.headsailTarget),this.ballastSeg(Math.sign(t.ballastTarget));for(const d of Gn)this.headSeg.input(d).disabled=!!t.lost[d];const s=(d,f,p)=>d.input(f).parentElement.classList.toggle("busy",p);for(const d of this.reefs)s(this.reefSeg,d,d===t.reefTarget&&t.reef!==t.reefTarget);for(const d of Gn)s(this.headSeg,d,d===t.headsailTarget&&(t.headsail!==d||t.headTimer>0));for(const d of[-1,0,1])s(this.ballastSeg,d,d===t.ballastTarget&&Math.abs(t.ballast-t.ballastTarget)>.02);const{trimWeight:a}=t.spec,o=a.kind==="acqua"?Math.round(Math.abs(t.ballast)*a.max/10)*10:0;St(L("wear"),[o?`Zavorra ${o} l a ${t.ballast<0?"sinistra":"dritta"}`:"",t.damage>.01?`Attrezzatura danneggiata ${Math.round(t.damage*100)}%`:"",...Object.keys(t.lost).map(d=>`${this.heads[d].name} rotto`)].filter(Boolean).join(" · ")),n.style.setProperty("--x",`${(t.rudder*(n.clientWidth/2-27)).toFixed(1)}px`),n.setAttribute("aria-valuenow",Math.round(t.rudder*100)),St(L("turn"),Math.abs(t.twa)<90?"Vira":"Stramba");const[l,h,u]=this.pilotStatus();L("pilotChip").dataset.state=l,St(L("pilotTitle"),h),St(L("pilotInfo"),u),this.pilotSeg(e.pilot.mode),L("nudge").hidden=e.pilot.mode==="route"||e.pilot.mode==="off";const c=l==="on"||l==="turn";this.auto=c,L("pilot").classList.toggle("auto",c),n.classList.toggle("auto",c),St(L("rudder"),c?"Pilota":"Tu")}}const hS=new TextEncoder,cS=new TextDecoder,Va=r=>{const t=hS.encode(r);return[t.length>>8,t.length&255,...t]};function El(r,...t){const e=t.reduce((o,l)=>o+l.length,0),n=[];let i=e;do n.push(i%128|(i>127?128:0)),i=Math.floor(i/128);while(i);const s=new Uint8Array(1+n.length+e);s[0]=r,s.set(n,1);let a=1+n.length;for(const o of t)s.set(o,a),a+=o.length;return s}const uS=30,dS=12e3,fS=26e3,pS=65536;class mS{constructor(t,{Socket:e=globalThis.WebSocket}={}){Object.assign(this,{url:t,Socket:e,topics:new Set,up:!1,tries:0}),this.onUp=this.onDown=this.onMessage=()=>{}}connect(){if(clearTimeout(this.retry),this.closed||this.socket)return;let t;try{t=this.socket=new this.Socket(this.url,"mqtt")}catch{this.#e();return}t.binaryType="arraybuffer",this.rest=new Uint8Array(0),this.heard=Date.now(),this.limit=setTimeout(()=>{this.up||this.#t(t)},8e3),t.onopen=()=>t.send(El(16,Va("MQTT"),[4,2,0,uS],Va(`c40${Math.random().toString(36).slice(2,14)}`))),t.onmessage=({data:e})=>{this.socket===t&&this.#n(new Uint8Array(e))},t.onclose=t.onerror=()=>this.#t(t)}#t(t){if(this.socket!==t)return;clearTimeout(this.limit),this.socket=null,t.onclose=t.onerror=t.onmessage=t.onopen=null;try{t.close()}catch{}const e=this.up;this.up=!1,e&&this.onDown(),this.#e()}#e(){this.closed||(clearTimeout(this.retry),this.retry=setTimeout(()=>this.connect(),Math.min(12e3,500*2**this.tries++)))}#n(t){this.heard=Date.now();let e=t;this.rest.length&&(e=new Uint8Array(this.rest.length+t.length),e.set(this.rest),e.set(t,this.rest.length));for(let n=0;;){let i=0,s=0,a=n+1,o=!0;for(;o&&a<e.length;)i+=(e[a]&127)*2**s,s+=7,o=e[a++]>127;if(o||a+i>e.length){this.rest=e.slice(n),this.rest.length>pS&&this.#t(this.socket);return}if(this.#i(e[n],e.subarray(a,a+i)),n=a+i,!this.socket)return}}#i(t,e){const n=t>>4;if(n===2){if(e[1]){this.#t(this.socket);return}clearTimeout(this.limit),this.up=!0,this.tries=0,this.topics.size&&this.#s([...this.topics]),this.onUp()}else if(n===3){const i=e[0]<<8|e[1],s=2+i+(t&6?2:0);this.onMessage(cS.decode(e.subarray(2,2+i)),e.slice(s))}}#r(t){try{this.socket.send(t)}catch{this.#t(this.socket)}}#s(t){this.#r(El(130,[0,1],...t.map(e=>[...Va(e),0])))}subscribe(t){this.topics.has(t)||(this.topics.add(t),this.up&&this.#s([t]))}publish(t,e){this.up&&!(this.socket.bufferedAmount>2e5)&&this.#r(El(48,Va(t),e))}tend(){if(!this.socket)return;const t=Date.now()-this.heard;this.up&&t>fS?this.#t(this.socket):this.up&&t>dS&&this.#r(new Uint8Array([192,0]))}wake(){this.tries=0,this.socket?this.tend():this.connect()}close(){this.closed=!0,clearTimeout(this.retry),clearTimeout(this.limit);const t=this.socket;if(this.socket=null,!!t){t.onclose=t.onerror=t.onmessage=t.onopen=null;try{this.up&&t.send(new Uint8Array([224,0])),t.close()}catch{}this.up=!1}}}let An=null,gS=0;const uo=new Map;function vS(){if(An===null)try{const r=URL.createObjectURL(new Blob(["const t={};onmessage=({data:[id,ms]})=>{clearInterval(t[id]);delete t[id];if(ms)t[id]=setInterval(()=>postMessage(id),ms)}"],{type:"text/javascript"}));An=new Worker(r),An.onmessage=({data:t})=>uo.get(t)?.run(),An.onerror=()=>{An=!1;for(const t of uo.values())t.plain()}}catch{An=!1}}function yc(r,t){const e=++gS,n={run:t,plain(){n.timer=setInterval(t,r),n.timer.unref?.()}};return typeof Worker=="function"&&typeof document=="object"?vS():An=!1,uo.set(e,n),An?An.postMessage([e,r]):n.plain(),()=>{uo.delete(e),clearInterval(n.timer),An&&An.postMessage([e,0])}}const xS={},br="class40om4",Ed="ABCDEFGHJKMNPQRSTUVWXYZ23456789",fo=5,En={ventotene:"Ventotene",ponza:"Ponza",capri:"Capri",ischia:"Ischia"},_S=(r=Math.random)=>Array.from({length:fo},()=>Ed[Math.floor(r()*Ed.length)]).join(""),Ad=r=>String(r??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,fo),yS=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],Hh=(r,t)=>{for(const[e,n]of Object.entries(t))e!=="__proto__"&&(n===null?delete r[e]:r[e]=n);return r},Ka=r=>r&&typeof r=="object"&&!Array.isArray(r),Pp=r=>new Promise(t=>{setTimeout(t,r)}),MS={network:"Non riesco a raggiungere il servizio di gioco online. Controlla la connessione: su reti aziendali o scolastiche può essere bloccato.",secure:"Le sale private funzionano solo dalla pagina web del gioco."},Us=(r,t)=>Object.assign(new Error(t??MS[r]??"Il collegamento con la sala non riesce."),{type:r});class Lp{constructor(){this.onState=this.onLeave=this.onDown=this.onUp=this.onTaken=()=>{},this.mine={}}wake(){}}const wS=2500,SS=9e3,bS=new Set(["s","b","t","echo","ping"]),Al=new TextEncoder,Rd=new TextDecoder;class TS extends Lp{settle=1600;constructor({pid:t=`g${Math.random().toString(36).slice(2,12)}`,urls:e=yS,Socket:n}={}){super(),this.pid=t,this.boot=Date.now(),this.n=0,this.peers=new Map,this.down=!0,this.chain=Promise.resolve(),this.lines=e.map((i,s)=>{const a=new mS(i,n&&{Socket:n});return a.bit=1<<s,a.onUp=()=>{this.#e(a),this.#n()},a.onDown=()=>this.#n(),a.onMessage=(o,l)=>this.#l(o,l),a})}get links(){return this.lines.reduce((t,e)=>t|(e.up?e.bit:0),0)}async#t(){for(const t of this.lines)t.connect();this.stop=yc(1e3,()=>this.#i());for(const t=Date.now();!this.links;await Pp(60)){if(this.closed)throw Us("closed","");if(Date.now()-t>14e3)throw this.close(),Us("network")}}async open(t){if(this.code=t,t in En)this.topic=`${br}/${t}`;else{const{subtle:e}=globalThis.crypto??{};if(!e)throw Us("secure");const n=async i=>new Uint8Array(await e.digest("SHA-256",Al.encode(`${i}:${t}`)));this.topic=`${br}/p/${[...(await n("canale")).slice(0,12)].map(i=>i.toString(16).padStart(2,"0")).join("")}`,this.key=await e.importKey("raw",await n("chiave"),"AES-GCM",!1,["encrypt","decrypt"])}this.port=`${br}/porti`;for(const e of this.lines)e.subscribe(this.topic),t in En&&e.subscribe(this.port);await this.#t()}#e(t){if(!this.topic){this.#o({k:"q"}),this.#c();return}this.#a("q",null,[t])}#n(){const t=!!this.links;if(t&&this.topic&&this.#s(),t&&this.down){for(const e of this.peers.values())e.at=Date.now();clearTimeout(this.falling),this.down=!1,this.told&&(this.told=!1,this.onUp())}!t&&!this.down&&(this.down=!0,clearTimeout(this.falling),this.falling=setTimeout(()=>{!this.closed&&this.down&&(this.told=!0,this.onDown())},2500))}#i(){const t=Date.now(),e=t-(this.tended??t)>4e3;this.tended=t;for(const n of this.lines)n.tend();if(e)for(const n of this.peers.values())n.at=t;this.topic&&t-(this.sent??0)>=wS-200&&this.#s();for(const[n,i]of this.peers)t-i.at>SS&&!this.down&&(this.peers.delete(n),this.onLeave(n));this.info&&t-(this.announced??0)>=4e3&&this.#u(),this.menu&&t-(this.greeted??0)>=4e3&&this.#c(),this.look?.()}#r(){let t=this.links;for(const e of this.peers.values())t&=e.links;return t?[this.lines.find(e=>t&e.bit)]:this.lines}#s(){this.sent=Date.now(),this.#a("f",this.mine)}publish(t){Hh(this.mine,t),this.topic&&!this.closed&&this.#a("p",t,Object.keys(t).every(e=>bS.has(e))?this.#r():this.lines)}#a(t,e,n=this.lines){const i=Al.encode(JSON.stringify([this.pid,this.boot,++this.n,t,this.links,e])),{topic:s,key:a}=this;if(!a){for(const o of n)o.publish(s,i);return}this.chain=this.chain.then(async()=>{const o=crypto.getRandomValues(new Uint8Array(12)),l=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:o},a,i)),h=new Uint8Array(12+l.length);h.set(o),h.set(l,12);for(const u of n)u.publish(s,h)}).catch(()=>{})}#l(t,e){if(!this.closed){if(t===this.port){this.#d(e);return}if(t===this.topic){if(!this.key){this.#h(e);return}this.arrivals=(this.arrivals??Promise.resolve()).then(async()=>this.#h(new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:e.slice(0,12)},this.key,e.slice(12))))).catch(()=>{})}}}#h(t){let e;try{e=JSON.parse(Rd.decode(t))}catch{return}if(this.closed||!Array.isArray(e))return;const[n,i,s,a,o,l]=e;if(typeof n!="string"||n.length>24||!Number.isFinite(i+s))return;if(n===this.pid){i>this.boot&&this.onTaken();return}let h=this.peers.get(n);if(!(h&&(i<h.boot||i===h.boot&&s<=h.n))&&!(a==="q"&&(Date.now()-(this.replied??0)>250&&(this.replied=Date.now(),this.#s()),!h))){if(!h||i!==h.boot){if(a!=="f"||!Ka(l)){a==="p"&&Date.now()-(this.asked??0)>700&&(this.asked=Date.now(),this.#a("q",null));return}this.peers.set(n,h={boot:i})}Object.assign(h,{n:s,at:Date.now(),links:+o||0}),Ka(l)&&(h.state=a==="f"?l:Hh({...h.state},l),this.onState(n,h.state))}}#o(t){const e=Al.encode(JSON.stringify({...t,id:this.pid}));for(const n of this.lines)n.publish(this.port,e)}#u(){this.announced=Date.now(),this.#o({k:"s",code:this.code,...this.info})}#c(){this.greeted=Date.now(),this.menu&&this.#o({k:"m",name:this.menu})}announce(t){const e=JSON.stringify(this.info??null);this.info=t,JSON.stringify(t)!==e&&(t?this.#u():this.port&&this.#o({k:"s",code:this.code,n:0}))}#d(t){let e;try{e=JSON.parse(Rd.decode(t))}catch{return}!Ka(e)||e.id===this.pid||(e.k==="q"?(this.info&&this.#u(),this.menu&&this.#c()):this.hear?.(e))}async browse(t,e,n=""){this.port=`${br}/porti`,this.menu=n;const i=new Map,s=new Map;let a=0,o="";this.hear=l=>{const h=Date.now();l.k==="s"&&t.includes(l.code)&&i.set(l.code,{...l,at:h}),l.k==="m"&&(typeof l.name!="string"||!l.name?s.delete(l.id):s.size<60&&s.set(l.id,{name:l.name,at:h})),this.look()},this.look=()=>{if(this.down||!a){o!=="giù"&&this.down&&a&&(o="giù",e(null));return}const l=Date.now(),h=l-a>1500;for(const[d,f]of s)l-f.at>1e4&&s.delete(d);const u={rooms:Object.fromEntries(t.map(d=>{const f=i.get(d);return[d,f&&f.n&&l-f.at<11e3?f:h?null:void 0]})),people:[...s.values()].map(d=>d.name)},c=JSON.stringify(u,(d,f)=>d==="at"?void 0:f===void 0?0:f);c!==o&&(o=c,e(u))};for(const l of this.lines)l.subscribe(this.port);await this.#t(),a=Date.now(),setTimeout(()=>this.look?.(),1600)}greet(t){t!==this.menu&&(t||this.#o({k:"m",name:""}),this.menu=t,this.#c())}wake(){for(const t of this.lines)t.wake();this.links&&this.topic&&(this.#s(),this.#a("q",null))}close(){if(this.closed)return;this.info&&this.announce(null),this.menu&&this.#o({k:"m",name:""}),this.closed=!0,this.look=this.hear=null,clearTimeout(this.falling),this.stop?.();const{lines:t}=this;this.chain.finally(()=>{for(const e of t)e.close()})}}class ES extends Lp{settle=2600;constructor(t=globalThis.claude){super(),this.claude=t}async#t(){if(this.hall)return this.hall;const t=await Promise.race([this.claude.use("room"),Pp(9e3)]);if(!t)throw Us("closed-room","Qui il gioco online non è disponibile. Tu e i tuoi amici dovete aprire il gioco con un account Claude, oppure usare la pagina web.");return this.hall=t}async open(t){this.room=await(await this.#t()).join(`${br}-${t.toLowerCase()}`),this.code=t,this.stop=this.room.onPeers(e=>this.#e(e),()=>{this.closed||this.onDown()}),this.stopLine=this.room.onConnection(e=>{if(e===this.on)return;const n=this.on===void 0;this.on=e,n||(e?this.onUp:this.onDown)()}),this.publish(this.mine)}#e({joined:t,updated:e,left:n}){for(const i of[...t,...e])!i.sameTab&&i.kind!=="agent"&&this.onState(i.peer,i.presence);for(const i of n)this.onLeave(i.peer)}announce(t){const e=JSON.stringify(t??null);e!==this.told&&(this.told=e,this.hall?.presence({sala:t?{code:this.code,...t}:null}).catch(()=>{}))}publish(t){Hh(this.mine,t),this.room?.presence(t).catch(()=>{})}close(){this.closed||(this.told&&this.announce(null),this.menu&&this.hall?.presence({chi:null}).catch(()=>{}),this.closed=!0,this.stop?.(),this.stopLine?.(),this.room?.leave().catch(()=>{}))}async browse(t,e,n=""){const i=await this.#t();let s=!1;this.refresh=()=>{const a=i.peers().filter(l=>!l.sameTab),o=a.map(l=>l.presence?.sala).filter(Ka);e({rooms:Object.fromEntries(t.map(l=>[l,o.find(h=>h.code===l)??(s?null:void 0)])),people:a.map(l=>l.presence?.chi).filter(l=>typeof l=="string")})},this.greet(n),this.stop=i.onPeers(()=>{this.closed||this.refresh()}),setTimeout(()=>{s=!0,this.closed||this.refresh()},2e3)}greet(t){t!==this.menu&&(this.menu=t,this.hall?.presence({chi:t||null}).catch(()=>{}))}}function AS(r){if(globalThis.claude?.use)return new ES;const t=xS?.VITE_BROKERS;return new TS({pid:r,...t&&{urls:t.split(",")}})}const Tr=r=>r<1e3?`${Math.round(r/10)*10} m`:`${ke(r/Gd,r<18520?2:1)} mg`;class RS{constructor(){this.until=0,this.touched=performance.now();const t=()=>{this.touched=performance.now()};for(const e of["pointerdown","pointermove","keydown","wheel"])addEventListener(e,t,{capture:!0,passive:!0});L("moreDials").onclick=()=>{const e=document.querySelector("#dials .more");e.hidden=!e.hidden,L("moreDials").setAttribute("aria-expanded",String(!e.hidden))}}presence(t,e,n,i){const s=i-this.touched,a=t==="sempre"||n?"on":t==="mare"?s>2500?"clean":"on":e&&s>8e3?"idle":"on";document.body.dataset.hud!==a&&(document.body.dataset.hud=a)}gust(t){const e=L("puff"),n=e.querySelector("span");e.classList.toggle("show",!!t),L("tws").classList.toggle("puff",t?.in===0),t&&(e.classList.toggle("now",t.in===0),e.style.setProperty("--f",t.in===0?1:(1-t.in/25).toFixed(2)),St(n,t.in===0?`Raffica ${t.tws} kn`:`Raffica ${t.tws} kn fra ${t.in} s`))}say(t,e=!1,n=3){const i=L("hint");St(i,t),i.classList.add("show"),i.classList.toggle("alert",e),this.until=performance.now()+n*1e3,this.alerting=e}advise(t,e){const n=L("hint");if(e<this.until)return;t!==this.tip&&(this.tip=t,this.tipSince=e);const i=!!t&&e-this.tipSince>1200;i&&(St(n,t),n.classList.remove("alert")),n.classList.toggle("show",i)}instruments(t){const e=t.steady??t;St(L("sog"),ke(e.sog));const n=(s,a)=>{const o=L(s);St(o,`${Math.round(Math.abs(a))}°`),o.className=a<0?"p":"s"};n("twa",e.twa),n("awa",e.awa),St(L("tws"),ke(e.tws,e.tws<9.95?1:0)),St(L("aws"),ke(e.aws,0)),St(L("hdg"),Es(t.heading)),St(L("cog"),Es(e.cog)),St(L("vmg"),ke(Math.abs(e.sog*Math.cos(qt(Ht(e.twd,e.cog)))))),St(L("perf"),t.polar>.5?`${Math.min(199,Math.round(e.speed/t.polar*100))}`:"–");const i=Math.abs(e.heel);St(L("heel"),`${Math.round(i)}°`),L("heel").className=i>27?"warn":"",St(L("lee"),`${Math.round(Math.abs(t.leeway))}°`)}race(t,e){const{race:n}=t,i=n.player,s=t.player,a=!n.free&&n.clock<0;if(St(L("clock"),n.free?Ts(n.clock):Ts(a?Math.ceil(-n.clock):i.finished?i.time:n.clock)),document.querySelector(".clock").classList.toggle("soon",a&&n.clock>-11),St(L("phase"),n.free?"in mare":a?n.signals.findLast(o=>n.clock>=-o.at-.01)?.name??"attesa":i.finished?"arrivato":i.started?n.course.name:"taglia la linea"),a&&!t.waypoint){const{gap:o,time:l}=n.toLine(i);St(L("goalName"),o<0?"Oltre la linea":"Linea"),St(L("goalInfo"),o<0?Tr(-o):`${Tr(o)}${l!==null&&l<600?`, ${Math.round(l)} s`:""}`)}else e?(St(L("goalName"),e.name),St(L("goalInfo"),`${Es(Wn(s.x,s.z,e.x,e.z))}° ${Tr(en(s.x,s.z,e.x,e.z))}`)):(St(L("goalName"),n.free?"Nessuna rotta":""),St(L("goalInfo"),""));if(n.free)St(L("placing"),""),St(L("penalty"),"");else{const o=n.standings().find(l=>l.entry===i).place;St(L("placing"),a?"":`${o}ª di ${n.entries.length}`),St(L("penalty"),i.penalty?`Penalità +${i.penalty} s`:"")}}names(t,e){const n=L("names"),i=e.race.entries.filter(s=>s.human&&!s.player);for(;n.children.length<i.length;)n.append(document.createElement("span"));[...n.children].forEach((s,a)=>{const o=i[a],l=o?.boat,h=o&&en(e.player.x,e.player.z,l.x,l.z)<1500?t.project(l.x,l.heave+20.5,l.z):null;s.hidden=!h||h.x<-40||h.x>innerWidth+40||h.y<50,!s.hidden&&(St(s,o.fresh?o.name:`${o.name} (pilota)`),s.style.setProperty("--c",`#${o.color.toString(16).padStart(6,"0")}`),s.style.transform=`translate(-50%, -100%) translate(${h.x.toFixed(1)}px, ${h.y.toFixed(1)}px)`)})}marker(t,e,n){const i=L("marker");if(i.hidden=!e,!e)return;St(i.lastElementChild,`${e.name} ${Tr(en(n.player.x,n.player.z,e.x,e.z))}`);const s=t.project(e.x,n.sea.heightAt(e.x,e.z)+7,e.z),a=i.offsetWidth/2+8,o=s&&s.x>a&&s.x<innerWidth-a&&s.y>60&&s.y<innerHeight-150;if(i.classList.toggle("edge",!o),o){const u=performance.now();u-this.boxAt<700||(this.boxAt=u,this.boxes=["dials","chart"].map(d=>L(d).getBoundingClientRect()));let{y:c}=s;for(const d of this.boxes)d.width&&s.x+a>d.left&&s.x-a<d.right&&c-i.offsetHeight<d.bottom+6&&(c=d.bottom+8+i.offsetHeight);i.style.transform=`translate(-50%, -100%) translate(${s.x.toFixed(1)}px, ${c.toFixed(1)}px)`;return}const l=t.sideOf(e.x,e.z),h=s&&s.y>60&&s.y<innerHeight-150?s.x>innerWidth/2:l>0;i.style.setProperty("--a",h?"0deg":"180deg"),i.style.flexDirection=h?"row-reverse":"row",i.style.transform=`translate(${h?`calc(${innerWidth-8}px - 100%)`:"8px"}, ${Math.round(innerHeight*.42)}px)`}}const CS=30,PS=56;function Cd(r,t,e){const{tws:n,twd:i}=r.playerEnv,s=en(t.x,t.z,e.x,e.z),a=Wn(t.x,t.z,e.x,e.z),o=Ht(i,a),l=Math.abs(o),{polar:h}=r.ship,u=h.targets(n),c=l<u.up.twa?u.up.vmg/Math.max(.5,Math.cos(l*Math.PI/180)):l>u.down.twa?Math.abs(u.down.vmg)/Math.max(.5,-Math.cos(l*Math.PI/180)):h.speed(n,l);return{d:s,brg:a,twa:o,tack:l<u.up.twa,seconds:s/Math.max(.3,c*oe)}}const Pd=r=>r<90?`${Math.round(r/10)*10} s`:r<5400?`${Math.round(r/60)} min`:`${Math.floor(r/3600)} h ${String(Math.round(r%3600/60)).padStart(2,"0")}`;class LS{constructor(t,e){this.game=t,this.plot=e,this.pin=null,this.open=!1,this.pointers=new Map;const n=e.canvas;n.addEventListener("pointerdown",i=>this.#n(i)),n.addEventListener("pointermove",i=>this.#i(i));for(const i of["pointerup","pointercancel"])n.addEventListener(i,s=>this.#r(s,i==="pointerup"));n.addEventListener("wheel",i=>{i.preventDefault(),this.zoomAt(Math.exp(-i.deltaY*.0014),i.offsetX,i.offsetY)},{passive:!1}),n.addEventListener("keydown",i=>this.#s(i)),L("zoomIn").onclick=()=>this.zoomAt(1.6),L("zoomOut").onclick=()=>this.zoomAt(1/1.6),L("centerChart").onclick=()=>{this.plot.view=null},L("closeChart").onclick=()=>this.hide(),L("goPin").onclick=()=>this.#a(!1),L("addPin").onclick=()=>this.#a(!0),L("dropPin").onclick=()=>{this.pin=null,this.refresh()},L("clearWp").onclick=()=>{t.world.route=[],t.say("Rotta tolta"),this.refresh()},L("chartMode").onclick=()=>{const i=e.mode==="carta";e.mode=i?"polare":"carta",this.refresh()}}show(){this.open=!0,this.pin=null,this.plot.view=null,this.plot.mode="carta",L("bigchart").hidden=!1,this.refresh(),this.plot.canvas.focus({preventScroll:!0})}hide(){this.open=!1,this.pin=null,this.pointers.clear(),this.drag=null,L("bigchart").hidden=!0,this.plot.canvas.blur()}#t(){const t=this.plot;return t.view??={x:t.center.x,z:t.center.z,scale:t.scale}}zoomAt(t,e=this.plot.w/2,n=this.plot.h/2){const i=this.plot,s=this.#t(),a=i.toWorld(e,n),o=Y(s.scale*t,.0015,6);s.x=a.x-(e-i.w/2)/o,s.z=a.z-(n-i.h/2)/o,s.scale=o,Object.assign(i.center,{x:s.x,z:s.z}),i.scale=o}#e(t,e){const n=i=>{const[s,a]=this.plot.toScreen(i.x,i.z);return Math.hypot(s-t,a-e)<CS};return this.pin&&n(this.pin)?this.pin:this.game.world.route.find(n)??null}#n(t){if(this.plot.mode!=="carta")return;if(this.plot.canvas.setPointerCapture(t.pointerId),this.plot.canvas.focus({preventScroll:!0}),this.pointers.set(t.pointerId,[t.offsetX,t.offsetY]),this.pointers.size>1){this.drag={kind:"pinch"};return}const e=this.#e(t.offsetX,t.offsetY);if(e){const[n,i]=this.plot.toScreen(e.x,e.z);this.drag={kind:"point",point:e,dx:n-t.offsetX,dy:i-t.offsetY,lift:t.pointerType==="mouse"?0:PS,moved:0}}else this.drag={kind:"pan",moved:0};this.active=e}#i(t){const e=this.plot.canvas,n=this.pointers.get(t.pointerId);if(!n){e.classList.toggle("grab",!!this.#e(t.offsetX,t.offsetY));return}const i=this.plot,s=this.drag,a=[t.offsetX,t.offsetY],o=a[0]-n[0],l=a[1]-n[1];if(s?.kind==="pinch"){const h=[...this.pointers].find(([u])=>u!==t.pointerId)?.[1];if(h){const u=Math.hypot(n[0]-h[0],n[1]-h[1]),c=Math.hypot(a[0]-h[0],a[1]-h[1]),d=this.#t();d.x-=o/2/d.scale,d.z-=l/2/d.scale,Object.assign(i.center,{x:d.x,z:d.z}),u>8&&c>8&&this.zoomAt(c/u,(a[0]+h[0])/2,(a[1]+h[1])/2)}}else if(s&&(s.moved+=Math.hypot(o,l),s.moved>5))if(s.kind==="pan"){s.on||(s.on=!0,this.#t());const h=this.#t();h.x-=o/h.scale,h.z-=l/h.scale,Object.assign(i.center,{x:h.x,z:h.z}),e.classList.add("moving")}else{s.up=Math.min(1,(s.up??0)+.12),this.#t();const h=i.toWorld(a[0]+s.dx*(1-s.up),a[1]+s.dy*(1-s.up)-s.lift*s.up);s.point.x=h.x,s.point.z=h.z}this.pointers.set(t.pointerId,a),this.refresh()}#r(t,e){const n=this.drag;this.pointers.delete(t.pointerId),this.plot.canvas.classList.remove("moving"),!this.pointers.size&&(this.drag=null,e&&n?.kind==="pan"&&n.moved<=5&&this.plot.mode==="carta"&&(this.#t(),this.pin=this.plot.toWorld(t.offsetX,t.offsetY),this.active=this.pin),this.refresh())}#s(t){const e=t.key,n=(t.shiftKey?20:2)/this.plot.scale,i={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e];if(i){const s=this.pin??(this.game.world.route.includes(this.active)?this.active:null);if(s)this.#t(),s.x+=i[0]*n,s.z+=i[1]*n;else{const a=this.#t();a.x+=i[0]*40/a.scale,a.z+=i[1]*40/a.scale}}else if(e==="+"||e==="=")this.zoomAt(1.4);else if(e==="-")this.zoomAt(1/1.4);else if(e==="Enter"&&this.pin)this.#a(!1);else if(e==="Delete"||e==="Backspace")this.pin=null;else return;t.preventDefault(),t.stopPropagation(),this.refresh()}#a(t){this.pin&&(this.game.setWaypoint({...this.pin},t),this.pin=null,this.active=null,t?this.refresh():this.hide())}refresh(){if(!this.open)return;const{world:t}=this.game,e=t.player,{pin:n,plot:i}=this,s=t.route.length>0,a=i.mode==="polare",[o,l,h]=this.game.controls.pilotStatus();St(L("chartInfo"),`${l}. ${h}`),L("chartInfo").dataset.state=o,St(L("chartMode"),a?"Carta":"Polare");for(const c of["zoomIn","zoomOut","centerChart"])L(c).hidden=a;L("goPin").hidden=L("dropPin").hidden=!n,L("addPin").hidden=!n||!s,L("clearWp").hidden=!!n||!s,document.querySelector(".chart-foot").hidden=a;const u=(c,d)=>{const f=Cd(t,c,d);return`${Es(f.brg)}°, ${Tr(f.d)}, circa ${Pd(f.seconds)}${f.tack?", bordeggiando":`, ${Math.round(Math.abs(f.twa))}° al vento`}`};if(n)St(L("pinInfo"),`Punto a ${u(e,n)}. Trascinalo per spostarlo.`);else if(s){let c=0,d=e;for(const f of t.route)c+=Cd(t,d,f).seconds,d=f;St(L("pinInfo"),t.route.length>1?`${t.route.length} tappe, circa ${Pd(c)}. Prima tappa a ${u(e,t.route[0])}.`:`In rotta: ${u(e,t.route[0])}.`)}else St(L("pinInfo"),"Tocca la carta per posare il punto. Trascina per spostarti.");i.pin=n,i.holding=this.drag?.kind==="point"&&this.drag.moved>5?this.drag.point:null}}const Ms=r=>Math.round(r*10)/10,Bi=r=>Math.round(r*100)/100,Dp=1,Ip=2,Np=4,Up=8,zp=16,Fp=32,Ld=[[0,1e6],[-2e5,2e5],[-2e5,2e5],[0,360],[0,32],[-85,85],[-40,40],[-15,15],[-1,1],[0,85],[0,85],[0,3],[0,3],[0,Gn.length-1],[0,Gn.length-1],[-1,1],[-1,1],[0,.6],[0,63],[0,12],[0,9999],[-1,1e6],[-1,1e6]];function Rl(r,t){const e=r.boat,n=(r.started?Dp:0)|(r.ocs?Ip:0)|(r.finished?Np:0)|(e.irons?Up:0)|(e.lost.code0?zp:0)|(e.lost.gennaker?Fp:0);return[Bi(t),Bi(e.x),Bi(e.z),Ms(e.heading),Bi(e.speed),Ms(e.heel),Ms(e.yawRate),Ms(e.leeway),Bi(e.rudderCmd),Math.round(e.mainSheet),Math.round(e.headSheet),e.reef,e.reefTarget,Gn.indexOf(e.headsail),Gn.indexOf(e.headsailTarget),Bi(e.ballast),e.ballastTarget,Bi(e.damage),n,r.leg,r.penalty,Ms(r.time??-1),Ms(r.startTime??-1)]}function Cl(r){return!Array.isArray(r)||r.length!==Ld.length||!r.every(Number.isFinite)?null:r.map((t,e)=>Y(t,...Ld[e]))}function Pl(r,t,e,n,i=!1){const s=r.boat,[a,o,l,h,u,c,d,f,p,v,g,m,x,y,_,A,w,b,T,M,S,C,I]=t,U=Y(e-a,0,1.5),[B,z]=Ot(h+f),F=u*oe*U,W={x:o+B*F-s.x,z:l+z*F-s.z,h:Ht($t(h+d*U),s.heading)};i||!r.fix||Math.hypot(W.x,W.z)>25||Math.abs(W.h)>70?(s.x+=W.x,s.z+=W.z,s.heading=$t(s.heading+W.h),s.pushX=s.pushZ=0,Object.assign(s,{speed:u,heel:c,yawRate:d,leeway:f,mainSheet:v,headSheet:g,ballast:A}),r.fix={x:0,z:0,h:0}):(r.fix=W,s.speed+=(u-s.speed)*.5,s.heel+=(c-s.heel)*.3,s.yawRate+=(d-s.yawRate)*.5,s.leeway=f,s.ballast+=(A-s.ballast)*.3,s.mainSheet+=(v-s.mainSheet)*.5,s.headSheet+=(g-s.headSheet)*.5),s.rudderCmd=p,s.damage=b,s.irons=!!(T&Up),s.lost={...T&zp&&{code0:!0},...T&Fp&&{gennaker:!0}},s.reefTarget=Math.round(x),s.headsailTarget=Gn[Math.round(_)],s.ballastTarget=w,s.reefTimer<=0&&m===x&&(s.reef=Math.round(m)),s.headTimer<=0&&y===_&&s.headsail!==Gn[y]&&(s.headsail=Gn[Math.round(y)]),r.started=!!(T&Dp),r.ocs=!!(T&Ip),r.finished=!!(T&Np),r.leg=Math.min(Math.round(M),n),r.penalty=S,r.time=C>=0?C:null,I>=0&&(r.startTime=I)}const DS=.1,IS=.22,NS=.25,US=1,Dd=140,Id=3,Nd=7,zS=16,FS=14,OS=2.5,kS=180,BS=600,HS=14,Ze=(r,t="Ospite")=>String(r??"").replace(/[\p{C}<>]/gu,"").replace(/\s+/g," ").trim().slice(0,HS)||t,fn=(r,t,e,n)=>Number.isFinite(r)?Math.min(e,Math.max(t,r)):n,Wi=r=>Number.isFinite(r)?Math.round(r*1e3)/1e3:void 0,VS=r=>new Promise(t=>{setTimeout(t,r)});function Vh(r={}){const t=fn(r.tws,4,45,14),e={tws:t,twd:fn(r.twd,0,360,0),gust:fn(r.gust,t,70,t*1.25),shift:fn(r.shift,0,20,6)};for(const[n,i,s]of[["hs",0,12],["tp",1,20],["waveFrom",-360,720],["fetch",1,2e3],["currentSpeed",0,5],["currentDir",-360,720],["cover",0,1]])Number.isFinite(r[n])&&(e[n]=fn(r[n],i,s));Number.isFinite(r.swell?.hs)&&(e.swell={hs:fn(r.swell.hs,0,8),tp:fn(r.swell.tp,3,22,8),from:fn(r.swell.from,-360,720,0)});for(const n of Object.keys(e))n!=="swell"&&(e[n]=Wi(e[n]));if(e.swell)for(const n of Object.keys(e.swell))e.swell[n]=Wi(e.swell[n]);return e}function Ll(r){if(!r||!Ei[r.courseId]||!Array.isArray(r.crew)||!r.crew.length)return null;const t=r.crew.slice(0,We).map(n=>({id:String(n?.id??"").slice(0,24),name:Ze(n?.name)})),e={};for(const[n,i]of Object.entries(r.seats??{}).slice(0,We))/^pc\d$/.test(i?.id)&&(e[String(n).slice(0,24)]={id:i.id,name:Ze(i.name)});return{no:fn(r.no,1,1e15,1),seed:Math.round(fn(r.seed,1,1e7,1)),courseId:r.courseId,level:_c[r.level]?r.level:"medio",rivals:Math.round(fn(r.rivals,0,We,0)),daytime:String(r.daytime??"giorno").slice(0,12),conditions:Vh(r.conditions),countdown:So(r.countdown),boat:Ur(r.boat),crew:t,seats:e}}class GS{constructor(t,{pid:e,name:n,open:i=!1,now:s=()=>Date.now()/1e3}){Object.assign(this,{transport:t,pid:e,now:s,open:i,order:[],blocked:new Set,name:Ze(n),hosting:!1,term:0,owner:null,phase:"lobby",crew:[],cfg:null,race:null,world:null,people:new Map,down:0}),this.onChange=this.onRace=this.onLobby=this.onNotice=this.onEnd=this.onWait=this.onLead=()=>{},t.onState=(a,o)=>this.#u(a,o),t.onLeave=a=>this.#c(a),t.onDown=()=>{this.down=this.now(),this.onNotice("Linea caduta: provo a rientrare",!0),this.onChange()},t.onUp=()=>{this.down=0,this.upAt=this.now(),this.onNotice("Di nuovo in linea"),this.onChange()},t.onTaken=()=>this.#a("","taken")}async enter(t,{lead:e=this.open,owner:n=null,saved:i=null}={}){this.code=t,this.saved=i,this.lastNo=i?.lastNo,this.order=Array.isArray(i?.order)?i.order.slice(0,We):[],this.transport.publish({pid:this.pid,name:this.name}),await this.transport.open(t);const s=this.now(),a=(this.transport.settle??0)/1e3;for(let o=!1;!this.boss;await VS(80)){if(this.ended)throw Us("closed","");const l=this.now()-s;if(l<a)continue;const h=![...this.people.values()].some(u=>u.state.pid<this.pid);if(e&&(h||l>a+3)){this.#t({owner:this.open?null:n??this.pid,saved:i});break}if(!e&&!o&&(o=!0,this.onWait()),l>BS)throw this.close(),Us("timeout","La sala è rimasta vuota.")}return this.code}get boss(){const t=this.hosting?null:this.people.get(this.bossId);return t&&!t.away?t.state:null}get hostName(){return this.crew[0]?.name??""}get present(){return this.crew.filter(t=>!t.away).length}#t({owner:t=this.owner,saved:e=null}={}){const n=this.world?this.time:null,i=this.crew.map(o=>o.id);this.hosting=!0,this.term++,this.bossId=null,this.owner=t,n!==null&&(this.zero=this.now()-n),i.length&&(this.order=[...i.filter(o=>o!==this.pid)]);const s=n===null&&this.#s(e),a=this.phase==="race"&&this.race;this.crew=[],this.transport.publish({host:this.term,owner:t,pid:this.pid,name:this.name,phase:this.phase,give:null,cfg:null,...a&&{race:this.race,t:Wi(this.time),calls:this.world?.race.calls.slice(-6)??e?.calls??null}}),this.world&&(this.world.race.referee=!0,this.sent.host=-1),this.#i(),this.onLead(this.cfg),this.cfg&&this.setConfig(this.cfg),this.tend(),s&&this.onRace(this.#l(this.race)),this.onChange()}#e(t){this.hosting=!1,this.seen=null,this.offset=void 0,this.bossId=t,this.hostNews=this.now(),this.transport.announce(null),this.world&&this.zero!==void 0&&(this.offset=-this.zero),this.transport.publish({host:null,owner:null,give:null,crew:null,cfg:null,phase:null,race:null,t:null,b:null,calls:null,echo:null,out:null})}#n(){if(this.hosting||this.ended||this.down||!this.bossId||this.late||!this.crew.length)return;const t=this.now(),e=t-(this.looked??t)>2.5;if(this.looked=t,e){this.upAt=t,this.lostAt=0;return}const n=this.people.get(this.bossId),i=this.phase==="race"&&this.world,s=i?t-Math.max(this.hostNews??0,this.upAt??0)>(this.time<20?zS:Nd):!1,a=!n||n.away||n.state.bye;if(!s&&!a){this.lostAt=0;return}this.lostAt||=t;const o=!n||n.state.bye,l=o||i||this.open?0:FS,h=this.crew.slice(1).filter(d=>d.id===this.pid||[...this.people.values()].some(f=>f.state.pid===d.id&&!f.away&&!f.state.bye)),u=Math.max(0,h.findIndex(d=>d.id===this.pid));if(t-this.lostAt<l+u*OS)return;const c=this.hostName;this.lostAt=0,this.term=Math.max(this.term,this.bossTerm??0),this.#t(),this.onNotice(`${c||"Chi guidava"} ha lasciato la guida: ora tocca a te`,!0)}#i(){const t=[{id:this.pid,name:this.name}],e=[...this.people.values()].filter(n=>n.state.pid&&!n.state.bye&&!this.blocked.has(n.state.pid));for(const n of e)this.order.includes(n.state.pid)||this.order.push(n.state.pid);for(const n of this.order){const i=e.filter(a=>a.state.pid===n),s=i.find(a=>!a.away)??i[0];s&&n!==this.pid&&t.length<We&&t.push({id:n,name:Ze(s.state.name),...s.away&&{away:1}})}JSON.stringify(t)!==JSON.stringify(this.crew)&&(this.crew=t,this.transport.publish({crew:t}),this.onChange())}tend(){if(this.ended)return;const t=this.now();if(!this.hosting){this.#n(),this.#r(t);return}for(const[e,n]of this.people)n.away&&t-n.away>kS&&(this.people.delete(e),this.#i());if(this.phase==="race"&&this.world&&this.#h(),this.owner&&this.owner!==this.pid&&this.phase==="lobby"&&!this.blocked.has(this.owner)){const e=[...this.people.values()].some(n=>n.state.pid===this.owner&&!n.away&&!n.state.bye);e!==!!this.giving&&(this.giving=e,this.transport.publish({give:e?this.owner:null}))}this.open&&this.transport.announce({n:this.present,names:this.crew.filter(e=>!e.away).map(e=>e.name),race:this.phase==="race"?1:0,tws:Wi((this.race??this.cfg)?.conditions.tws),course:(this.race??this.cfg)?.courseId,boat:(this.race??this.cfg)?.boat})}#r(t){this.boss&&this.crew.length>=We&&!this.crew.some(n=>n.id===this.pid)?t-(this.fullAt||=t)>4&&this.#a("La sala è piena.","full"):this.fullAt=0}remove(t){this.blocked.add(t),this.transport.publish({out:[...this.blocked].slice(-20)});for(const[e,n]of this.people)n.state.pid===t&&this.people.delete(e);this.#i()}save(){const{world:t,race:e}=this,n={lastNo:this.lastNo,order:this.crew.map(i=>i.id),at:Date.now()};return t&&e&&this.phase==="race"&&Object.assign(n,{race:e,zero:this.hosting?this.zero:-(this.offset??0),t:t.time,b:Object.fromEntries(t.race.entries.map(i=>[i.id,Rl(i,t.time)])),calls:t.race.calls}),n}#s(t){const e=t?.race&&Ll(t.race);return!e||!Number.isFinite(t.zero)||!t.b||Date.now()-(t.at??0)>20*6e4?!1:(Object.assign(this,{race:e,phase:"race",zero:t.zero,saved:t,racing:e.no,lastNo:e.no}),!!this.#l(e).me)}setConfig(t){this.cfg=t,this.hosting&&this.phase==="lobby"&&this.transport.publish({cfg:{...t,conditions:Vh(t.conditions)}})}start(t){const e=Ll({...t,seats:{},no:this.lastNo=Math.max(Date.now(),(this.lastNo??0)+1),crew:this.crew});this.phase="race",this.race=e,this.racing=e.no,this.zero=this.now(),this.transport.publish({phase:"race",race:e,cfg:null,t:0,b:null,calls:null}),this.onRace(this.#l(e))}backToLobby(){this.phase="lobby",this.race=null,this.world=null,this.transport.publish({phase:"lobby",race:null,t:null,b:null,calls:null,s:null}),this.cfg&&this.setConfig(this.cfg),this.onLobby()}close(){this.ended||(this.ended=!0,this.transport.publish({bye:1,host:this.hosting?this.term:null}),setTimeout(()=>this.transport.close(),250))}#a(t,e="lost"){this.ended||(this.ended=!0,e!=="taken"&&this.transport.publish({bye:1}),setTimeout(()=>this.transport.close(),250),this.onEnd(t,e))}#l(t){const e=t.crew.some(n=>n.id===this.pid)?this.pid:t.seats[this.pid]?.id;return{...t,me:e}}#h(){const{race:t,world:e}=this;let n=t.seats;for(const i of this.people.values()){const{pid:s}=i.state;if(!s||i.away||i.state.bye||this.blocked.has(s)||n[s]||t.crew.some(o=>o.id===s))continue;const a=e.race.standings().map(o=>o.entry).filter(o=>!o.human&&!o.finished).at(-1);if(!a)break;n={...n,[s]:{id:a.id,name:Ze(i.state.name)}},this.race={...this.race,seats:n},this.#o(),this.onNotice(`${n[s].name} entra in regata al posto di una barca del computer`)}n!==t.seats&&this.transport.publish({race:this.race})}#o(){for(const[t,{id:e,name:n}]of Object.entries(this.race?.seats??{})){const i=this.world?.race.entries.find(s=>s.id===e);i&&(Object.assign(i,{id:t,human:!0,name:n}),i.boat.skill=1)}}#u(t,e){if(this.ended||!e||typeof e!="object")return;const n=this.people.get(t),i=n??{news:-1e9};if(!(this.hosting&&this.blocked.has(e.pid))&&!(e.bye&&!n)){if(i.state=e,i.at=this.now(),this.people.set(t,i),i.away&&(i.away=0,this.hosting&&this.#i()),e.ping!==i.ping&&(i.ping=e.ping,i.pingAt=i.at),e.bye){this.#c(t);return}if(Number.isFinite(e.host)){const s=this.boss,a=(o,l)=>e.host>o||e.host===o&&e.pid<l;if(this.hosting)a(this.term,this.pid)&&(this.#e(t),this.onNotice(`Ora guida ${Ze(e.name)}`));else if(t!==this.bossId&&(!s||!Number.isFinite(s.host)||a(s.host,s.pid))){const o=Ze(e.name),l=this.bossId&&this.crew.length;this.bossId=t,this.lostAt=0,l&&this.onNotice(`Ora guida ${o}`)}!this.hosting&&t===this.bossId&&this.#d(t,e,i)}else t===this.bossId&&(this.bossId=null);if(this.hosting&&e.pid&&(!n||i.pid!==e.pid||i.name!==e.name)){i.pid=e.pid,i.name=e.name;for(const[s,a]of this.people)s!==t&&a.away&&a.state.pid===e.pid&&this.people.delete(s);this.#i()}this.world&&this.#f(e.pid,e.s,i)}}#c(t){const e=this.people.get(t);if(!e||e.away)return;const{pid:n,bye:i}=e.state,s=Ze(e.state.name),a=[...this.people].some(([o,l])=>o!==t&&l.state.pid===n&&!l.away);if(!i&&!a&&n?e.away=this.now():(t!==this.bossId||a)&&this.people.delete(t),!this.hosting){t===this.bossId&&(this.#n(),this.onChange());return}this.#i(),!a&&n&&!this.blocked.has(n)&&this.onNotice(this.phase==="race"?`${s} ${i?"ha lasciato la regata":"ha perso la linea"}: la sua barca va col pilota`:i?`${s} ha lasciato la sala`:`${s} è lontano dal gioco: il posto resta suo`)}#d(t,e,n){if(this.bossTerm=e.host,this.term=Math.max(this.term,e.host),this.owner=typeof e.owner=="string"?e.owner:null,Array.isArray(e.out)&&e.out.includes(this.pid)){this.#a(`${this.hostName||"Chi guida"} ti ha tolto dalla sala.`,"out");return}if(e.give===this.pid&&this.phase==="lobby"){this.#t(),this.onNotice("La sala è di nuovo tua");return}if(Number.isFinite(e.t)&&(e.t!==this.lastT||t!==this.lastFrom)){this.lastT=e.t,this.lastFrom=t,this.hostNews=n.at;const o=e.echo?.[this.pid];if(Array.isArray(o)&&o[0]!==this.lastEcho&&Number.isFinite(o[0]+o[1])){this.lastEcho=o[0];const u=n.at-o[0]-o[1];u>=0&&u<5&&(this.rtt=u,this.best=Math.min(u,(this.best??u)+.004))}const l=e.t+(this.rtt??.08)/2-n.at,h=l-(this.offset??1e9);Math.abs(h)>.6?this.offset=l:this.offset+=h*((this.rtt??1)<(this.best??0)*1.5+.01?.15:.03)}const i=Array.isArray(e.crew)?e.crew:[],s=JSON.stringify([t,i,e.cfg,e.phase,e.race?.no,e.race?.seats]);if(s!==this.seen){this.seen=s,i.length&&(this.crew=i.slice(0,We).map(l=>({id:String(l?.id??""),name:Ze(l?.name),...l?.away&&{away:1}}))),e.cfg&&Ei[e.cfg.courseId]&&(this.cfg={courseId:e.cfg.courseId,boat:Ur(e.cfg.boat),rivals:fn(e.cfg.rivals,0,We,0),countdown:So(e.cfg.countdown),conditions:Vh(e.cfg.conditions)});const o=e.phase==="race"?Ll(e.race):null;if(o&&Number.isFinite(e.t)&&o.no>=(this.racing??0)){this.lastNo=Math.max(this.lastNo??0,o.no),this.race=o,this.#o();const l=this.#l(o);this.late=!l.me,l.me&&(o.no!==this.racing||!this.world)&&(this.racing=o.no,this.phase="race",this.lastCall=e.t<5?0:e.calls?.at?.(-1)?.n??0,this.onRace(l))}else if(!o&&this.race&&e.phase==="lobby"){const l=this.phase==="race";this.race=null,this.phase="lobby",this.late=!1,this.world=null,this.transport.publish({s:null}),l&&this.onLobby()}this.onChange()}const{world:a}=this;if(!(!a||!e.b||typeof e.b!="object")){for(const o of a.race.entries)!o.player&&(!o.owner||this.now()-o.owner>Id)&&this.#p(o,e.b[o.id],!1);for(const o of Array.isArray(e.calls)?e.calls:[]){if(!(o?.n>this.lastCall))continue;this.lastCall=o.n;const l=a.race.entries.find(u=>u.id===o.who),h=a.race.entries.find(u=>u.id===o.other);l&&h&&l!==h&&a.race.sentence(l,h,String(o.rule??"").slice(0,40),fn(o.seconds,0,60,0),o.n)}}}#f(t,e,n){const i=t&&this.world.race.entries.find(s=>s.id===t);i&&!i.player&&e&&this.#p(i,e,!0)&&(n.news=this.now())}#p(t,e,n){const i=t.lastSnap??-1;if(!e||e[0]===i)return!1;const s=Cl(e);return!s||s[0]<i&&i-s[0]<5?!1:(Pl(t,s,this.time,this.world.race.course.marks.length,!t.heard),t.lastSnap=s[0],t.heard=this.now(),t.remote=t.fresh=!0,n&&(t.owner=t.heard),!0)}get time(){return Math.max(0,this.hosting?this.now()-this.zero:this.now()+(this.offset??0))}bind(t){this.world=t,this.sent={mine:-1,host:-1,ping:-1},this.#o(),t.race.referee=this.hosting;const{saved:e}=this,n=t.race.course.marks.length,i=e?.race?.no===this.race?.no?e:null;this.saved=null;let s=!1;if(this.hosting&&i?.b){t.skip(Math.max(0,i.t-t.time));for(const a of t.race.entries){const o=Cl(i.b[a.id]);o&&(Pl(a,o,i.t,n,!0),a.fix=null)}Array.isArray(i.calls)&&(t.race.calls=i.calls.slice(-6)),s=!0}else if(!this.hosting&&this.time>8){const a=this.boss?.b,[o]=[a?.[this.pid],a?.[this.race?.seats[this.pid]?.id],i?.b?.[this.pid]].map(Cl).filter(Boolean).sort((l,h)=>h[0]-l[0]);t.skip(Math.max(0,this.time-t.time)),o&&(Pl(t.race.player,o,this.time,n,!0),t.race.player.fix=null,s=!0)}for(const a of this.people.values())this.#f(a.state.pid,a.state.s,a);return s}step(){const{world:t,transport:e}=this;if(!t||this.ended)return;const n=this.now(),{race:i}=t;for(const l of i.entries)l.player||(l.fresh=l.remote&&n-(l.heard??-1e9)<Id);this.hosting||(i.referee=n-(this.hostNews??n)>Nd),t.advanceTo(this.time);const s={},{boat:a}=i.player,o=i.entries.some(l=>l.human&&!l.player&&l.fresh&&Math.abs(l.boat.x-a.x)<Dd&&Math.abs(l.boat.z-a.z)<Dd);if(n-this.sent.mine>=(o?DS:IS)&&(this.sent.mine=n,s.s=Rl(i.player,t.time)),!this.hosting&&n-this.sent.ping>=US&&(this.sent.ping=n,s.ping=Wi(n)),this.hosting&&n-this.sent.host>=NS){this.sent.host=n,s.t=Wi(this.time),s.b=Object.fromEntries(i.entries.filter(h=>!h.player&&!h.fresh).map(h=>[h.id,Rl(h,t.time)])),s.echo=Object.fromEntries([...this.people.values()].filter(h=>Number.isFinite(h.ping)&&n-h.pingAt<5).map(h=>[h.state.pid,[h.ping,Wi(n-h.pingAt)]]));const l=i.calls.at(-1)?.n??0;l!==this.told&&(this.told=l,s.calls=i.calls)}Object.keys(s).length&&e.publish(s)}}const ws="class40-sala:",vr="class40-pid",WS=6*36e5,Nr=(r,t)=>{try{return JSON.parse(r()?.getItem(t)??"null")}catch{return null}},zs=(r,t,e)=>{try{e?r().setItem(t,JSON.stringify(e)):r().removeItem(t)}catch{}},bi=()=>localStorage,Dl=()=>sessionStorage,Ud=r=>r.length<2?r.join(""):`${r.slice(0,-1).join(", ")} e ${r.at(-1)}`,zd=r=>En[r]??r;async function XS(){const r=i=>new Promise(s=>{if(!navigator.locks){s(Date.now()-(Nr(bi,ws+i)?.beat??0)>6e3);return}navigator.locks.request(`class40-${i}`,{ifAvailable:!0},a=>(s(!!a),a?new Promise(()=>{}):void 0)).catch(()=>s(!0))}),t=Nr(Dl,vr),e=Nr(bi,vr);for(const i of[t,t,e])if(typeof i=="string"){if(await r(i))return zs(Dl,vr,i),i;await new Promise(s=>{setTimeout(s,250)})}const n=`g${Math.random().toString(36).slice(2,12)}`;return await r(n),zs(Dl,vr,n),e||zs(bi,vr,n),n}class qS{constructor(t,{onRace:e,onLobby:n,onEnd:i,onNotice:s,onChange:a,onLead:o,onOpen:l,transport:h=AS}){Object.assign(this,{settings:t,onRace:e,onLobby:n,onEnd:i,onNotice:s,onChange:a,onLead:o,onOpen:l,transport:h,session:null,opening:null}),L("myName").value=t.name,L("myName").oninput=()=>{t.name=L("myName").value,this.watcher?.greet(Ze(t.name,""))},L("openRoom").onclick=()=>this.open(),L("joinRoom").onclick=()=>this.enter(L("roomCode").value),L("roomCode").oninput=()=>{L("roomCode").value=L("roomCode").value.toUpperCase()};for(const u of["myName","roomCode"])L(u).addEventListener("keydown",c=>{c.key==="Enter"&&(c.preventDefault(),u==="roomCode"?this.enter(L("roomCode").value):c.target.blur())});L("leaveRoom").onclick=()=>this.leave(),L("cancelJoin").onclick=()=>this.leave(),L("invite").onclick=()=>this.invite(),L("back").onclick=()=>this.#i(this.last),L("harbours").replaceChildren(...Object.entries(En).map(([u,c])=>{const d=document.createElement("li"),f=document.createElement("span"),p=document.createElement("small"),v=document.createElement("button");return f.textContent=c,p.id=`port-${u}`,p.textContent="Guardo chi c’è…",v.type="button",v.className="btn",v.textContent="Entra",v.setAttribute("aria-label",`Entra nella sala ${c}`),v.onclick=()=>this.harbour(u),d.append(f,p,v),d})),yc(1e3,()=>this.#h())}async resume(){const t=Ad(/sala=([A-Za-z0-9]+)/.exec(location.hash)?.[1]);this.pid=await XS();try{for(const n of Object.keys(localStorage))(n==="class40-sala"||n.startsWith(ws)&&Date.now()-(Nr(bi,n)?.at??0)>WS)&&localStorage.removeItem(n)}catch{}this.last=Nr(bi,ws+this.pid);const{last:e}=this;t&&t!==e?.code?(L("roomCode").value=t,this.onOpen(),Ze(this.settings.name,"")?this.enter(t):(this.status("Scrivi il tuo nome e premi Entra."),L("myName").focus())):e&&(!e.left||t)&&(this.onOpen(),this.#i(e,!0)),this.refresh()}get active(){return!!this.session}get hosting(){return!!this.session?.hosting}status(t){St(L("netStatus"),t)}#t(t){const e=new GS(this.transport(this.pid),{pid:this.pid,name:this.settings.name,open:t});return e.onChange=()=>{this.session===e&&this.refresh()},e.onRace=n=>{this.session=e,this.opening=null,this.onRace(n,e),this.refresh()},e.onLobby=()=>{this.refresh(),this.onLobby()},e.onNotice=(n,i)=>{this.session===e&&(this.status(n),this.onNotice(n,i))},e.onWait=()=>{this.opening===e&&this.status(`Nella sala ${e.code} per ora non c’è nessuno. Entro appena arriva qualcuno. Intanto controlla il codice.`)},e.onLead=n=>{(this.session===e||this.opening===e)&&(this.session=e,this.onLead(n))},e.onEnd=(n,i)=>this.#e(e,n,i),e}#e(t,e,n){this.session!==t&&this.opening!==t||(this.session=this.opening=null,n==="out"||n==="taken"?this.#a():this.#s(),this.onEnd(e,n),this.status(n==="taken"?"Sei entrato da un’altra scheda o da un altro dispositivo.":e),this.refresh())}async#n(t,{lead:e,owner:n=null,saved:i=null,again:s=!1}={}){if(this.opening||this.session||!this.pid)return;const a=Ze(this.settings.name,"");if(!a){this.status("Scrivi prima il tuo nome."),L("myName").focus();return}this.settings.name=a,L("myName").value=a,gc(this.settings),this.status(s?"Rientro nella sala…":e&&!(t in En)?"Apro la sala…":"Entro nella sala…");const o=this.opening=this.#t(t in En);this.refresh();try{if(await o.enter(t,{lead:e,owner:n,saved:i}),this.opening!==o&&this.session!==o){o.close();return}this.opening=null,this.session=o,this.status(""),this.#r()}catch(l){(this.opening===o||this.session===o)&&(this.opening=this.session=null,this.status(l.type==="closed"?"":l.message)),o.close()}this.refresh()}open(){return this.#n(_S(),{lead:!0})}harbour(t){const{last:e}=this;return this.#n(t,{lead:!0,saved:e?.code===t?e.saved:null})}enter(t){const e=Ad(t);if(e.length!==fo){this.status(`Il codice ha ${fo} caratteri.`),L("roomCode").focus();return}return this.#n(e,{lead:this.last?.code===e&&this.last.role==="host",owner:this.last?.code===e?this.last.owner:null})}#i(t,e=!0){return t&&this.#n(t.code,{lead:t.code in En||t.role==="host",owner:t.owner,saved:t.saved,again:e})}leave(){const t=this.session??this.opening,e=!!this.session;e&&this.#r(),this.session=this.opening=null,t?.close(),e&&this.#s(),this.status(""),this.refresh()}#r(){const t=this.session;t?.code&&(this.last={code:t.code,role:t.hosting?"host":"guest",owner:t.owner,at:Date.now(),beat:Date.now(),saved:t.save()},zs(bi,ws+this.pid,this.last))}#s(){this.last&&(this.last={...this.last,left:1},zs(bi,ws+this.pid,this.last)),this.#l()}#a(){this.last=null,zs(bi,ws+this.pid,null),this.#l()}#l(){if(/sala=/.test(location.hash))try{history.replaceState(null,"",location.pathname+location.search)}catch{}L("roomCode").value=""}#h(){const{session:t}=this;t&&(t.tend(),this.session===t&&((this.turn=(this.turn??0)+1)%3===0||document.hidden)&&this.#r());const e=!t&&!this.opening&&this.pid&&this.settings.mode==="online"&&!L("menu").hidden&&!document.hidden;e&&!this.watcher?this.#o():!e&&this.watcher&&(this.watcher.close(),this.watcher=null)}wake(){this.session?.transport.wake(),this.session?.tend(),this.watcher?.wake()}sleep(){this.session&&this.#r()}#o(){const t=this.watcher=this.transport(this.pid),e=Object.keys(En),n=i=>{for(const s of e)St(L(`port-${s}`),i);St(L("people"),"")};t.browse(e,i=>{if(this.watcher!==t)return;if(!i){n("Linea caduta, riprovo…");return}const s=i.people.map(a=>Ze(a,"")).filter(Boolean).map(a=>`${a} (nel menu)`);for(const a of e){const o=i.rooms[a],l=L(`port-${a}`),h=Math.min(We,Math.max(0,Math.round(+o?.n||0))),u=(Array.isArray(o?.names)?o.names.slice(0,We):[]).map(c=>Ze(c));s.push(...u.map(c=>`${c} (${En[a]})`)),St(l,o===void 0?"Guardo chi c’è…":h?`${u.length?Ud(u):`${h} ${h===1?"giocatore":"giocatori"}`}, ${o.race?"in regata":"in attesa"}${Ei[o.course]?`. ${Hn[Ur(o.boat)].name}, ${Ei[o.course].name.toLowerCase()}`:""}${Number.isFinite(o.tws)?`, ${Math.round(o.tws)} nodi`:""}`:"Vuota: entra e guida tu"),l.classList.toggle("busy",!!h)}St(L("people"),s.length?`Online adesso: ${Ud(s.slice(0,14))}${s.length>14?` e altri ${s.length-14}`:""}.`:"Online adesso ci sei solo tu.")},Ze(this.settings.name,"")).catch(i=>{i.type!=="closed"&&(n("Non riesco a vedere chi c’è"),this.session||this.status(i.message),this.watcher===t&&setTimeout(()=>{this.watcher===t&&(this.watcher=null)},15e3))})}async invite(){const{code:t,open:e}=this.session,n=En[t],i=!window.claude?.use&&/^https?:$/.test(location.protocol)?`${location.origin}${location.pathname}`:null,s=i&&(e?i:`${i}#sala=${t}`),a=e?`Regata su Class40 Ocean Master: scegli "Con gli amici" ed entra nella sala pubblica ${n}`:s?`Regata su Class40 Ocean Master. Codice della sala: ${t}`:`Regata su Class40 Ocean Master: apri il gioco, scegli "Con gli amici" e scrivi il codice ${t}`;try{navigator.share&&matchMedia("(pointer: coarse)").matches?await navigator.share(s?{text:a,url:s}:{text:a}):(await navigator.clipboard.writeText(s?`${a}
${s}`:a),this.status("Invito copiato: incollalo in un messaggio."))}catch(o){o.name!=="AbortError"&&this.status(s?`Manda agli amici questo link: ${s}`:`Dai agli amici il codice ${t}.`)}}refresh(){const t=this.session,e=t&&!t.hosting;if(L("doorway").hidden=!!t||!!this.opening,L("room").hidden=!t,L("cancelJoin").hidden=!this.opening,L("back").hidden=!this.last||!!t||!!this.opening,this.last&&St(L("back"),`${this.last.saved?.race?"Rientra in regata":"Rientra in sala"}: ${zd(this.last.code)}`),this.onChange?.(),!t)return;St(L("codeLabel"),t.open?"Sala pubblica":"Codice della sala"),St(L("codeOut"),zd(t.code)??""),L("codeOut").classList.toggle("name",t.open),St(L("crewCount"),t.down?"Linea caduta, riprovo…":t.present===1?"In sala ci sei solo tu":`In sala siete in ${t.present}`),L("crewList").replaceChildren(...t.crew.map((s,a)=>{const o=document.createElement("li"),l=document.createElement("i"),h=document.createElement("span"),u=document.createElement("small");if(l.style.background=`#${Cp(a).color.toString(16).padStart(6,"0")}`,o.classList.toggle("away",!!s.away),h.textContent=s.name,u.textContent=[a===0&&"comitato",s.id===t.pid&&"tu",s.away&&"lontano dal gioco"].filter(Boolean).join(", "),o.append(l,h,u),t.hosting&&a){const c=document.createElement("button");c.type="button",c.textContent="Togli",c.setAttribute("aria-label",`Togli ${s.name} dalla sala`),c.onclick=()=>t.remove(s.id),o.append(c)}return o}));const{cfg:n}=t,i=n?Math.min(n.rivals,We-t.crew.length):0;St(L("raceCard"),t.late?"C’è una regata in corso senza barche libere: entri alla prossima.":e&&n?`${Hn[n.boat].name}, ${Ei[n.courseId].name.toLowerCase()}, vento ${Math.round(n.conditions.tws)} nodi${Ei[n.courseId].legs.length?`, partenza dopo ${xc(n.countdown)}${i?`, più ${i} ${i===1?"barca":"barche"} del computer`:""}`:""}.`:t.hosting?t.crew.length>1?"Guidi tu: scegli percorso, vento e attesa qui sotto, poi dai il via.":t.open?"Guidi tu: scegli percorso e vento. Chi entra lo vedi qui.":"Manda il codice agli amici. Puoi uscire dal gioco e tornare: la sala resta tua.":"")}}const Fd=[{name:"Ventotene",lat:40.75,lon:13.35},{name:"Golfo di Gaeta",lat:41.1,lon:13.6},{name:"Bocche di Bonifacio",lat:41.3,lon:9.1},{name:"Canale di Sicilia",lat:37.2,lon:11.6},{name:"Golfo del Leone",lat:42.6,lon:4.2},{name:"Golfo di Biscaglia",lat:45.5,lon:-5.5},{name:"Nord Atlantico",lat:45,lon:-35}],$S={kn:1,"km/h":.539957,"m/s":1.943844,"mp/h":.868976,mph:.868976},yi=r=>r==null||r===""||!Number.isFinite(Number(r))?null:Number(r),jS=r=>Date.parse(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(r??"")?r:`${r}Z`),Il=(r,t)=>r===null?null:r*($S[t]??1);function Od(r,t,e){const n=yi(typeof r=="string"?r.replace(",","."):r);if(n===null||Math.abs(n)>t)throw new RangeError(`${e} non valida: deve essere tra -${t} e ${t}.`);return n}async function kd(r,t,e,n){const i=await e(r,{headers:{Accept:"application/json"},signal:n});if(!i?.ok)throw new Error(`${t}: il servizio ha risposto con errore ${i?.status??"sconosciuto"}.`);const s=await i.json();if(s?.error)throw new Error(`${t}: ${s.reason||"dati non disponibili"}.`);return s}async function YS(r,t,{fetchImpl:e=globalThis.fetch,now:n=Date.now(),hours:i=36,timeout:s=15e3}={}){const a=Od(r,90,"Latitudine"),o=Od(t,180,"Longitudine");if(typeof e!="function")throw new Error("Connessione non disponibile in questo browser.");const l=`latitude=${a}&longitude=${o}&timezone=UTC&forecast_days=3`,h=`https://api.open-meteo.com/v1/forecast?${l}&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m,cloud_cover&wind_speed_unit=kn`,u=`https://marine-api.open-meteo.com/v1/marine?${l}&cell_selection=sea&hourly=wave_height,wave_direction,wave_period,ocean_current_velocity,ocean_current_direction,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period`,c=new AbortController,d=setTimeout(()=>c.abort(),s);let f,p;try{[f,p]=await Promise.all([kd(h,"Vento",e,c.signal),kd(u,"Mare",e,c.signal).catch(w=>{if(w.name==="AbortError")throw w;return null})])}catch(w){throw w?.name==="AbortError"?new Error("Il servizio meteo non ha risposto in tempo. Riprova."):w instanceof TypeError?new Error("Servizio meteo non raggiungibile. Controlla la connessione."):w}finally{clearTimeout(d)}const v=new Map((p?.hourly?.time??[]).map((w,b)=>[w,b])),g=f.hourly??{},m=p?.hourly??{},x=f.hourly_units?.wind_speed_10m??"kn",y=p?.hourly_units?.ocean_current_velocity??"km/h";let _=0;const A=[];for(let w=0;w<(g.time?.length??0)&&A.length<i;w++){const b=jS(g.time[w]),T=Il(yi(g.wind_speed_10m?.[w]),x),M=yi(g.wind_direction_10m?.[w]);if(!Number.isFinite(b)||b<n-36e5||T===null||M===null)continue;const S=v.get(g.time[w]),C=W=>S===void 0?null:yi(m[W]?.[S]),I=Ps(T,120),U=C("wave_height"),B=C("wind_wave_height"),z=C("swell_wave_height");U===null&&_++;const F=B!==null&&z!==null;A.push({time:b,tws:T,twd:$t(M),gust:Math.max(T,Il(yi(g.wind_gusts_10m?.[w]),x)??T*1.25),cover:(yi(g.cloud_cover?.[w])??30)/100,total:U??I.hs,hs:Math.max(.03,F?B:U??I.hs),tp:Math.max(1.2,C(F?"wind_wave_period":"wave_period")??I.tp),waveFrom:$t(C(F?"wind_wave_direction":"wave_direction")??M),swell:{hs:F?z:0,tp:Math.max(4,C("swell_wave_period")??9),from:$t(C("swell_wave_direction")??C("wave_direction")??M)},currentSpeed:Math.max(0,Il(C("ocean_current_velocity"),y)??0),currentDir:$t(C("ocean_current_direction")??0)})}if(!A.length)throw new Error("Nessuna previsione del vento per questo punto.");return{lat:yi(f.latitude)??a,lon:yi(f.longitude)??o,rows:A,seaEstimated:_>A.length/2,fetchedAt:n}}function KS(r,t){const e=r.length-1;if(t<=r[0].time)return{...r[0]};if(t>=r[e].time)return{...r[e]};let n=0;for(;r[n+1].time<t;)n++;const i=r[n],s=r[n+1],a=(t-i.time)/(s.time-i.time),o={time:t};for(const l of["tws","gust","cover","total","hs","tp","currentSpeed"])o[l]=Pe(i[l],s[l],a);for(const l of["twd","waveFrom","currentDir"])o[l]=$t(i[l]+Ht(s[l],i[l])*a);return o.swell={hs:Pe(i.swell.hs,s.swell.hs,a),tp:Pe(i.swell.tp,s.swell.tp,a),from:$t(i.swell.from+Ht(s.swell.from,i.swell.from)*a)},o}const ce={grid:"rgba(214,232,240,.10)",text:"#b4c6cf",white:"#f2f5f4",accent:"#f07a3a",gold:"#ffd27a",wind:"#8fd0ff",current:"#5fe0c4",port:"#ff5a4d",stbd:"#35cf7b"};class Bd{constructor(t,e=!1){this.big=e,this.view=null,this.pin=null,this.holding=null,this.canvas=t,this.ctx=t.getContext("2d"),this.mode="carta",this.zoom=1,this.scale=.1,this.center={x:0,z:0},this.trail=[],this.lastTrail=-1e9}reset(){this.trail.length=0,this.lastTrail=-1e9,this.zoom=1,this.scale=null,this.view=null,this.gustAt=-1e9}toScreen(t,e){return[this.w/2+(t-this.center.x)*this.scale,this.h/2+(e-this.center.z)*this.scale]}toWorld(t,e){return{x:this.center.x+(t-this.w/2)/this.scale,z:this.center.z+(e-this.h/2)/this.scale}}#t(){const t=Math.min(devicePixelRatio||1,3),e=this.canvas.clientWidth,n=this.canvas.clientHeight;return!e||!n?!1:((this.canvas.width!==Math.round(e*t)||this.canvas.height!==Math.round(n*t))&&(this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t)),this.w=e,this.h=n,this.ctx.setTransform(t,0,0,t,0,0),this.ctx.clearRect(0,0,e,n),!0)}track(t,e){e-this.lastTrail<2||(this.lastTrail=e,this.trail.push([t.x,t.z]),this.trail.length>2400&&this.trail.splice(0,this.trail.length,...this.trail.filter((n,i)=>i%2===0)))}draw(t,e){this.#t()&&(this.mode==="carta"?this.#i(t,e):this.#o(t.player))}#e(t){const{wind:e}=t,n=this.big?84:40,i=Math.max(8,Math.round(n*this.h/this.w)),s=this.layer??=document.createElement("canvas"),a=s.getContext("2d");(s.width!==n||s.height!==i)&&(s.width=n,s.height=i);const o=a.createImageData(n,i),l=Y((e.gust-e.tws)/4,.25,1);for(let h=0,u=0;h<i;h++)for(let c=0;c<n;c++,u+=4){const d=this.toWorld((c+.5)/n*this.w,(h+.5)/i*this.h),f=e.gustAt(d.x,d.z),p=Math.hypot(d.x-t.player.x,d.z-t.player.z);o.data.set([143,208,255,255*.5*l*Y((f-.12)/.6,0,1)*Y((1500-p)/500,0,1)],u)}a.putImageData(o,0,0),this.ctx.imageSmoothingEnabled=!0,this.ctx.drawImage(s,0,0,this.w,this.h)}#n(t,e){const n=t.player;if(this.view){this.scale=this.view.scale,this.center.x=this.view.x,this.center.z=this.view.z;return}const i=e??{x:n.x,z:n.z},s=Math.abs(i.x-n.x),a=Math.abs(i.z-n.z),o=Math.min(this.w,this.h)*.34,l=Y(Math.min((this.w-o)/Math.max(s,1),(this.h-o)/Math.max(a,1)),.004,.42)*this.zoom;this.scale=this.scale===null?l:this.scale+(l-this.scale)*.12,this.center.x=(n.x+i.x)/2,this.center.z=(n.z+i.z)/2,this.zoom>1.3&&(this.center.x=n.x,this.center.z=n.z)}#i(t,e){const n=this.ctx,{race:i}=t,s=t.player;this.#n(t,e),this.scale>.012&&this.#e(t);const o=[50,100,200,500,926,1852,3704,9260].find(g=>g*this.scale>34)??18520;n.strokeStyle=ce.grid,n.lineWidth=1,n.beginPath();const l=this.toWorld(0,0),h=this.toWorld(this.w,this.h);for(let g=Math.ceil(l.x/o)*o;g<h.x;g+=o){const[m]=this.toScreen(g,0);n.moveTo(m,0),n.lineTo(m,this.h)}for(let g=Math.ceil(l.z/o)*o;g<h.z;g+=o){const[,m]=this.toScreen(0,g);n.moveTo(0,m),n.lineTo(this.w,m)}if(n.stroke(),e&&this.#a(t,e),!i.free){const{pin:g,committee:m}=i.course.line;n.strokeStyle=ce.gold,n.lineWidth=2,n.beginPath(),n.moveTo(...this.toScreen(g.x,g.z)),n.lineTo(...this.toScreen(m.x,m.z)),n.stroke(),i.course.marks.forEach((x,y)=>{const[_,A]=this.toScreen(x.x,x.z),w=y<i.player.leg;n.globalAlpha=w?.35:1,n.fillStyle=ce.accent,n.beginPath(),n.arc(_,A,4.5,0,7),n.fill(),n.fillStyle=ce.white,n.font="600 12px Barlow, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText(String(y+1),_+8,A),n.globalAlpha=1})}this.trail.length>1&&(n.strokeStyle="rgba(242,245,244,.45)",n.lineWidth=1.2,n.beginPath(),this.trail.forEach(([g,m],x)=>{const y=this.toScreen(g,m);x?n.lineTo(...y):n.moveTo(...y)}),n.lineTo(...this.toScreen(s.x,s.z)),n.stroke());for(const g of i.entries.slice(1))this.#l(g.boat,`#${g.color.toString(16).padStart(6,"0")}`,5);if(this.#r(t),t.pilot.course!==null&&t.pilot.course!==void 0){const[g,m]=this.toScreen(s.x,s.z),[x,y]=Ot(t.pilot.course);n.strokeStyle=n.fillStyle=ce.stbd,n.lineWidth=2.5,n.beginPath(),n.moveTo(g,m),n.lineTo(g+x*46,m+y*46),n.stroke(),n.beginPath(),n.arc(g+x*46,m+y*46,3.5,0,7),n.fill()}this.#l(s,ce.white,this.big?11:7),this.pin&&this.#s(this.pin,ce.accent,this.holding===this.pin);const{twd:u,tws:c}=t.playerEnv,d=this.big?this.h*.5-60:18,f=this.big?26:16;this.#h(f,d,u+180,ce.wind,this.big||this.h>130?`${Math.round(c)} kn`:""),t.current.speed>.05&&(this.big||this.h>130)&&this.#h(f,d+34,t.current.dir,ce.current,`${t.current.speed.toFixed(1).replace(".",",")} kn`);const p=o*this.scale;if(!this.big){n.fillStyle=ce.text,n.font="11px Barlow, sans-serif",n.textAlign="right",n.textBaseline="top",n.fillText("N",this.w-7,5);return}const v=this.h-150;n.strokeStyle=ce.text,n.lineWidth=1.5,n.beginPath(),n.moveTo(14,v-5),n.lineTo(14,v),n.lineTo(14+p,v),n.lineTo(14+p,v-5),n.stroke(),n.fillStyle=ce.text,n.font="12px Barlow, sans-serif",n.textAlign="left",n.textBaseline="bottom",n.fillText(o<926?`${o} m`:`${o/1852} mg`.replace(".",","),18,v-4)}#r(t){const e=this.ctx,{route:n}=t;if(n.length){e.strokeStyle=ce.gold,e.lineWidth=1.6,e.setLineDash([7,5]),e.beginPath(),e.moveTo(...this.toScreen(t.player.x,t.player.z));for(const i of n)e.lineTo(...this.toScreen(i.x,i.z));e.stroke(),e.setLineDash([]),n.forEach((i,s)=>this.#s(i,ce.gold,this.holding===i,n.length>1?String(s+1):""))}}#s(t,e,n,i=""){const s=this.ctx,[a,o]=this.toScreen(t.x,t.z),l=this.big?13:5,h=this.big?9:3;s.strokeStyle=e,s.lineWidth=this.big?2.2:1.8,s.beginPath(),s.arc(a,o,l,0,7);for(const[u,c]of[[1,0],[-1,0],[0,1],[0,-1]])s.moveTo(a+u*(l-h*.4),o+c*(l-h*.4)),s.lineTo(a+u*(l+h),o+c*(l+h));s.stroke(),s.fillStyle=e,s.beginPath(),s.arc(a,o,1.8,0,7),s.fill(),n&&(s.globalAlpha=.5,s.lineWidth=1,s.beginPath(),s.moveTo(0,o),s.lineTo(a-l-h-4,o),s.moveTo(a+l+h+4,o),s.lineTo(this.w,o),s.moveTo(a,0),s.lineTo(a,o-l-h-4),s.moveTo(a,o+l+h+4),s.lineTo(a,this.h),s.stroke(),s.globalAlpha=1),i&&this.big&&(s.font="600 15px Barlow, sans-serif",s.textAlign="left",s.textBaseline="bottom",s.fillText(i,a+l+4,o-l*.5))}#a(t,e){const n=this.ctx,i=t.player,{twd:s,tws:a}=t.playerEnv,o=Math.abs((Math.atan2(e.x-i.x,i.z-e.z)*180/Math.PI-s+540)%360-180),{polar:l}=t.ship,h=l.targets(a),u=o<h.up.twa+6?"up":o>h.down.twa-6?"down":null,[c,d]=this.toScreen(e.x,e.z);n.setLineDash([4,4]),n.lineWidth=1.3,u?Ow(s,a,u,l).forEach((m,x)=>{const[y,_]=Ot(m);n.strokeStyle=x?ce.port:ce.stbd,n.beginPath(),n.moveTo(c,d),n.lineTo(c+y*600,d+_*600),n.stroke()}):(n.strokeStyle=ce.gold,n.beginPath(),n.moveTo(...this.toScreen(i.x,i.z)),n.lineTo(c,d),n.stroke()),n.setLineDash([]);const[f,p]=this.toScreen(i.x,i.z),[v,g]=Ot(i.cog);n.strokeStyle="rgba(242,245,244,.6)",n.beginPath(),n.moveTo(f,p),n.lineTo(f+v*34,p+g*34),n.stroke()}#l(t,e,n){const i=this.ctx,[s,a]=this.toScreen(t.x,t.z);i.save(),i.translate(s,a),i.rotate(qt(t.heading)),i.fillStyle=e,i.strokeStyle="rgba(11,30,43,.9)",i.lineWidth=1,i.beginPath(),i.moveTo(0,-n*1.35),i.quadraticCurveTo(n*.8,-n*.2,n*.6,n),i.lineTo(-n*.6,n),i.quadraticCurveTo(-n*.8,-n*.2,0,-n*1.35),i.fill(),i.stroke(),i.restore()}#h(t,e,n,i,s){const a=this.ctx;a.save(),a.translate(t,e),a.rotate(qt(n)),a.strokeStyle=a.fillStyle=i,a.lineWidth=2.2,a.beginPath(),a.moveTo(0,11),a.lineTo(0,-5),a.stroke(),a.beginPath(),a.moveTo(0,-12),a.lineTo(5,-3),a.lineTo(-5,-3),a.fill(),a.restore(),a.fillStyle=i,a.font="600 13px Barlow, sans-serif",a.textAlign="left",a.textBaseline="middle",a.fillText(s,t+17,e)}#o(t){const e=this.ctx,n=Math.sign(t.twa)||1,i=Math.min(this.w-46,(this.h-(this.big?150:0))/2-12,420),s=this.big?this.w/2-n*Math.min(i*.55,this.w/2-16):n>0?16:this.w-16,a=this.h*.47,{polar:o}=t.spec,l=o.targets(t.tws);let h=4;for(let p=30;p<=180;p+=10)h=Math.max(h,o.speed(t.tws,p));h=Math.max(h,t.speed)*1.05;const u=(p,v)=>[s+n*Math.sin(qt(p))*(v/h)*i*1.2,a-Math.cos(qt(p))*(v/h)*i*1.02];e.lineWidth=1,e.strokeStyle=ce.grid,e.fillStyle=ce.text,e.font="11px Barlow, sans-serif",e.textAlign="center",e.textBaseline="middle";const c=h>12?5:2;for(let p=c;p<h;p+=c){e.beginPath();for(let v=0;v<=180;v+=6){const g=u(v,p);v?e.lineTo(...g):e.moveTo(...g)}e.stroke(),e.fillText(String(p),...u(90,p))}((p,v,g)=>{e.strokeStyle=p,e.lineWidth=g,e.beginPath();for(let m=28;m<=180;m+=2){const x=u(m,o.speed(v,m));m>28?e.lineTo(...x):e.moveTo(...x)}e.stroke()})(ce.wind,t.tws,2),e.setLineDash([3,3]),e.strokeStyle=ce.gold;for(const p of[l.up,l.down])e.beginPath(),e.moveTo(s,a),e.lineTo(...u(p.twa,p.speed)),e.stroke();e.setLineDash([]),e.fillStyle=ce.accent,e.beginPath(),e.arc(...u(Math.abs(t.twa),t.speed),5,0,7),e.fill(),e.fillStyle=ce.gold,e.textAlign=n>0?"right":"left",e.font="600 13px Barlow, sans-serif";const f=this.big?Y(s+n*(i*1.2+110),8,this.w-8):n>0?this.w-8:8;e.fillText(`Bolina ${Math.round(l.up.twa)}°`,f,a-40),e.fillText(`Poppa ${Math.round(l.down.twa)}°`,f,a-18)}}function ZS(r,t,e){const n=Math.min(devicePixelRatio||1,3),i=r.clientWidth,s=r.clientHeight;if(!i)return;r.width=i*n,r.height=s*n;const a=r.getContext("2d");a.scale(n,n);const o=26,l=28,h=22,u=20,c=t.length-1,d=Math.max(10,...t.map(x=>x.gust))*1.08,f=Math.max(1,...t.map(x=>x.total))*1.5,p=x=>o+x/c*(i-o-l),v=x=>s-u-x/d*(s-h-u),g=x=>s-u-x/f*(s-h-u);a.font="12px Barlow, sans-serif",a.textBaseline="middle",a.lineWidth=1;for(let x=0;x<=d;x+=d>30?10:5)a.strokeStyle=ce.grid,a.beginPath(),a.moveTo(o,v(x)),a.lineTo(i-l,v(x)),a.stroke(),a.fillStyle=ce.text,a.textAlign="right",a.fillText(String(x),o-5,v(x));a.fillStyle="rgba(95,224,196,.22)",a.beginPath(),a.moveTo(p(0),s-u),t.forEach((x,y)=>a.lineTo(p(y),g(x.total))),a.lineTo(p(c),s-u),a.fill();const m=(x,y,_)=>{a.setLineDash(_),a.strokeStyle=y,a.lineWidth=2,a.beginPath(),t.forEach((A,w)=>w?a.lineTo(p(w),v(A[x])):a.moveTo(p(w),v(A[x]))),a.stroke(),a.setLineDash([])};m("gust",ce.accent,[4,4]),m("tws",ce.wind,[]),a.textAlign="center",a.fillStyle=ce.text,t.forEach((x,y)=>{const _=new Date(x.time);_.getHours()%6===0&&a.fillText(`${_.getHours()}:00`,Y(p(y),o+14,i-l-10),s-9)}),a.strokeStyle=ce.white,a.lineWidth=1.5,a.beginPath(),a.moveTo(p(e),h-4),a.lineTo(p(e),s-u),a.stroke(),a.textAlign="left",a.font="600 13px Barlow, sans-serif",a.fillStyle=ce.wind,a.fillText("Vento kn",o,10),a.fillStyle=ce.accent,a.fillText("Raffica",o+62,10),a.fillStyle=ce.current,a.textAlign="right",a.fillText(`Onda max ${Math.max(...t.map(x=>x.total)).toFixed(1).replace(".",",")} m`,i-6,10)}const Hd={altura:250,libera:120};class JS{constructor(t,e){this.settings=t,this.forecast=null,this.source="locale",this.#t(),L("setWind").value=t.wind,L("setWind").oninput=()=>{t.wind=+L("setWind").value,this.refresh()};for(const[i,s]of[["setSwell","swell"],["setCurrent","current"]])L(i).value=t[s],L(i).oninput=()=>{t[s]=+L(i).value,this.refresh()};const n={swellFrom:{vento:"Come il vento",traverso:"Di traverso",contro:"Contro vento"},currentFrom:{vento:"Col vento",traverso:"Di traverso",contro:"Contro vento"}};for(const[i,s]of Object.entries(n))an(i,s,a=>{t[i]=a,this.refresh()})(t[i]);this.daytimes=an("daytimes",Object.fromEntries(Object.entries(lo).map(([i,s])=>[i,s.name])),i=>{t.daytime=i,this.onLook?.()}),this.levels=an("levels",{nessuno:"Nessuno",...Object.fromEntries(Object.entries(_c).map(([i,s])=>[i,s.name]))},i=>{t.level=i,this.refresh()}),t.boat=Ur(t.boat),this.boats=an("boats",Object.fromEntries(Object.values(Hn).map(i=>[i.id,i.name])),i=>{t.boat=i,this.refresh(),this.onBoat?.()}),this.boats(t.boat),t.countdown=So(t.countdown),this.timer=an("countdown",Rp,i=>{t.countdown=+i,this.refresh()}),this.timer(t.countdown),L("setRivals").value=t.rivals,L("setRivals").oninput=()=>{t.rivals=+L("setRivals").value,this.refresh()},this.mode=an("mode",{solo:"Contro il computer",online:"Con gli amici"},i=>{t.mode=i,this.refresh()}),this.mode(t.mode),this.daytimes(t.daytime),this.levels(t.level);for(const[i,s]of[["setTrim","trim"],["setCrew","crew"]])L(i).checked=t[s],L(i).onchange=a=>{t[s]=a.target.checked};L("source").onchange=i=>{this.source=i.target.value,L("local").hidden=this.source!=="locale",L("live").hidden=this.source!=="reale",this.refresh()},this.#e(),L("setup").onsubmit=i=>{i.preventDefault(),this.#i(e)},this.refresh()}#t(){L("courses").replaceChildren(...Object.entries(Ei).map(([t,e])=>{const n=document.createElement("label"),i=document.createElement("input"),s=document.createElement("span"),a=document.createElement("b"),o=document.createElement("small");return Object.assign(i,{type:"radio",name:"course",value:t,checked:t===this.settings.courseId}),a.textContent=e.name,o.textContent=e.detail,s.append(a,o),n.append(i,s),i.onchange=()=>{this.settings.courseId=t,this.refresh()},n}))}#e(){L("place").replaceChildren(...Fd.map((e,n)=>new Option(e.name,n)),new Option("Altro punto","x"));const t=()=>{const e=Fd[L("place").value];e&&(L("lat").value=ke(e.lat,2),L("lon").value=ke(e.lon,2))};L("place").onchange=t,t(),L("lat").oninput=L("lon").oninput=()=>{L("place").value="x"},L("loadWx").onclick=()=>this.loadForecast(),L("wxHour").oninput=()=>this.#n(),addEventListener("resize",()=>{this.forecast&&this.source==="reale"&&!L("menu").hidden&&this.#n()})}async loadForecast(){const t=L("loadWx"),e=L("wxStatus");t.disabled=!0,e.textContent="Scarico le previsioni…";try{this.forecast=await YS(L("lat").value,L("lon").value),L("wxHour").max=Math.min(24,this.forecast.rows.length-1),L("wxHour").value=0,L("wxResult").hidden=!1,this.#n()}catch(n){this.forecast=null,L("wxResult").hidden=!0,e.textContent=window.claude&&/raggiungibile/.test(n.message)?"In questa versione online le previsioni reali sono bloccate. Funzionano nella versione scaricata.":n.message}finally{t.disabled=!1,this.refresh()}}#n(){const t=+L("wxHour").value,e=this.forecast.rows[t];L("wxHourOut").textContent=new Date(e.time).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"}),ZS(L("wxChart"),this.forecast.rows,t),L("wxStatus").textContent=`Vento ${Math.round(e.tws)} kn da ${Math.round(e.twd)}°, raffiche ${Math.round(e.gust)} kn. Onda ${ke(e.total)} m${e.swell.hs>.1?` (mare vivo ${ke(e.hs)}, onda lunga ${ke(e.swell.hs)} da ${Math.round(e.swell.from)}°)`:` da ${Math.round(e.waveFrom)}°`}. Corrente ${ke(e.currentSpeed)} kn.${this.forecast.seaEstimated?" Dati del mare assenti: onda stimata dal vento.":""}`,this.refresh()}conditions(){if(this.source==="reale")return this.forecast&&{...this.forecast.rows[+L("wxHour").value]};const{wind:t,swell:e,swellFrom:n,current:i,currentFrom:s,courseId:a}=this.settings,o=this.twd??=Math.round(Math.random()*35)*10,l=Hd[a]??60,h=Ps(t,l);return{tws:t,twd:o,gust:t*(t>25?1.35:1.25),shift:6,fetch:l,...h,waveFrom:o,swell:{hs:e,tp:7+e*1.6,from:o+{vento:15,traverso:75,contro:170}[n]},currentSpeed:i,currentDir:(o+{vento:180,traverso:90,contro:0}[s])%360,cover:t<12?.12:t<22?.35:t<29?.7:.95}}adopt({courseId:t,boat:e,rivals:n,countdown:i,conditions:s}){const a=this.settings;Object.assign(a,{courseId:t,countdown:i,boat:Ur(e),wind:Math.round(Math.min(38,Math.max(6,s.tws))),current:s.currentSpeed??a.current,swell:Math.min(4,s.swell?.hs??a.swell)}),n&&(a.rivals=n),this.source!=="locale"&&(this.source="locale",L("source").querySelector("[value=locale]").checked=!0,L("local").hidden=!1,L("live").hidden=!0),this.twd=s.twd,L("setWind").value=a.wind,L("setSwell").value=a.swell,L("setCurrent").value=a.current,this.timer(i),this.boats(a.boat);for(const o of L("courses").querySelectorAll("input"))o.checked=o.value===t;this.refresh()}refresh(){const{settings:t,lobby:e}=this,n=t.courseId==="libera",i=t.mode==="online",s=i&&e?.active&&!e.hosting;L("online").hidden=!i;for(const p of L("mode").querySelectorAll("input"))p.disabled=!!e?.active;St(L("boatNote"),Hn[t.boat].note);for(const p of["boatBox","courseBox","windBox"])L(p).hidden=s;L("levelBox").hidden=L("timerBox").hidden=n||s,L("rivalsRow").hidden=t.level==="nessuno";const a=i&&e?.active?e.session.present:1;L("setRivals").max=We-a,L("setRivals").value=t.rivals,L("setRivalsOut").textContent=String(Math.min(t.rivals,We-a));const o=Ps(t.wind,Hd[t.courseId]??60),l=Math.hypot(o.hs,t.swell),h=Iy(l);L("setSwellOut").textContent=`${ke(t.swell)} m`,L("setCurrentOut").textContent=`${ke(t.current)} kn`,L("setWindOut").textContent=`${t.wind} kn`,L("seaNote").textContent=`Mare ${Ny[h]}, onda significativa ${ke(l)} m${t.swell>0?`, di cui ${ke(t.swell)} m di onda lunga`:""}`;const u=this.conditions(),c=u?.tws??t.wind,d=t.records[yp(t.courseId,c,t.boat)],f=n?0:Sp(t.courseId,0).length/Gd;L("record").textContent=n?"Posa un punto sulla carta per scegliere la meta. Il vento si può cambiare in mare.":`${ke(f)} miglia di percorso. ${d?`Il tuo primato in ${Hn[t.boat].name} con vento ${Fh(c)}: ${Ts(d)}`:`Nessun primato in ${Hn[t.boat].name} con vento ${Fh(c)}`}`,L("start").disabled=!u||s||i&&!e?.active,L("start").textContent=s?`Aspetta il via di ${e.session.hostName}`:u?i?e?.active?a>1?`Dai il via a ${a} giocatori`:"Salpa, chi manca resta fuori":"Scegli prima una sala":"Salpa":"Scarica prima le previsioni",L("start").classList.toggle("long",L("start").textContent.length>12),u&&i&&e?.hosting&&e.session.setConfig({courseId:t.courseId,boat:t.boat,countdown:t.countdown,rivals:t.level==="nessuno"?0:t.rivals,conditions:u})}#i(t){const e=this.conditions();if(!e)return;if(e.tws<6&&this.settings.courseId!=="libera"){L("wxStatus").textContent=`Solo ${ke(e.tws)} kn: troppo poco per dare la partenza. Scegli un’altra ora o l’uscita libera.`,L("wxStatus").scrollIntoView({block:"center"});return}if(this.settings.mode==="online"&&!this.lobby?.hosting)return;gc(this.settings),this.twd=void 0;const n=this.source==="reale"?this.forecast.rows:null;t({conditions:e,evolve:n&&(i=>KS(n,e.time+i*1e3))})}}class QS{constructor(){this.enabled=!0,this.ctx=null}unlock(){if(this.enabled){if(!this.ctx){const t=globalThis.AudioContext??globalThis.webkitAudioContext;if(!t)return;try{this.#t(new t)}catch{this.ctx=null;return}}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}#t(t){this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);const e=t.createBuffer(1,t.sampleRate*4,t.sampleRate),n=e.getChannelData(0);for(let s=0,a=0;s<n.length;s++)a=a*.97+(Math.random()*2-1)*.18,n[s]=a;this.noise=e;const i=(s,a,o)=>{const l=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();return l.buffer=e,l.loop=!0,l.loopStart=Math.random(),h.type=s,h.frequency.value=a,h.Q.value=o,u.gain.value=0,l.connect(h).connect(u).connect(this.master),l.start(),{filter:h,gain:u}};this.wind=i("bandpass",420,1.1),this.rig=i("bandpass",1500,9),this.water=i("lowpass",700,.4),this.flap=i("bandpass",190,1.6)}set(t){this.enabled=t,t?this.unlock():this.master?.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}update(t,{active:e,luffing:n}){if(!this.ctx)return;const i=this.ctx.currentTime,s=(l,h,u=.25)=>l.setTargetAtTime(h,i,u);s(this.master.gain,this.enabled&&e?.8:0,.15);const a=Y(t.aws/40,0,1.2),o=Y(t.speed/18,0,1.2);s(this.wind.gain.gain,a**1.5*1.1),s(this.wind.filter.frequency,260+a*560),s(this.rig.gain.gain,Math.max(0,a-.4)*.5),s(this.rig.filter.frequency,1100+a*900),s(this.water.gain.gain,o*.9),s(this.water.filter.frequency,420+o*1500),s(this.flap.gain.gain,n*a*(1.4+1.2*Math.sin(i*34)),.02)}thud(t,e){this.#e(e?70:210,e?.35:.22,.4+t*.8,"lowpass"),e||this.#e(900,.5,t*.35,"bandpass")}slam(t){this.#e(130,.5,t*.9,"lowpass")}#e(t,e,n,i){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.createBufferSource(),o=s.createBiquadFilter(),l=s.createGain();a.buffer=this.noise,o.type=i,o.frequency.value=t*3,l.gain.setValueAtTime(n*2.2,s.currentTime),l.gain.exponentialRampToValueAtTime(.001,s.currentTime+e),a.connect(o).connect(l).connect(this.master),a.start(0,Math.random()*3,e+.1)}horn(t=1.1){if(!this.ctx||!this.enabled)return;const e=this.ctx,n=e.createGain();n.gain.setValueAtTime(1e-4,e.currentTime),n.gain.exponentialRampToValueAtTime(.14,e.currentTime+.04),n.gain.setValueAtTime(.14,e.currentTime+t-.1),n.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+t),n.connect(this.master);for(const i of[233,294,349]){const s=e.createOscillator();s.type="sawtooth",s.frequency.value=i,s.connect(n),s.start(),s.stop(e.currentTime+t)}}beep(t=880,e=.12){if(!this.ctx||!this.enabled)return;const n=this.ctx,i=n.createOscillator(),s=n.createGain();i.frequency.value=t,s.gain.setValueAtTime(.16,n.currentTime),s.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+e),i.connect(s).connect(this.master),i.start(),i.stop(n.currentTime+e)}}const Vd=r=>En[r]??r,Nl=[1,2,4,8];class tb{constructor(){this.settings=Ew(),this.state="boot",this.warp=1,this.last=performance.now(),this.tickUi=0}get active(){return this.state==="sail"}get online(){return this.session?.world===this.world?this.session:null}save(){gc(this.settings)}say(t,e,n){this.hud.say(t,e,n)}async boot(){L("bootRetry").hidden=!0,St(L("bootText"),"Preparo la barca…");try{this.stage??=new Tw(L("scene"))}catch{St(L("bootText"),"Questo browser non riesce ad aprire la grafica 3D (WebGL 2). Aggiornalo o attiva l’accelerazione hardware.");return}try{await document.fonts?.load('600 40px "Barlow Condensed"').catch(()=>{}),await this.stage.load(this.settings.boat),this.#t(),this.#n(),this.#e(this.settings.quality??bw(),!1),this.openMenu(),L("boot").classList.add("gone"),setTimeout(()=>{L("boot").hidden=!0},600),requestAnimationFrame(t=>this.#f(t)),this.lobby.resume(),setTimeout(()=>{for(const t of Object.keys(Hn))this.stage.load(t).catch(()=>{})},2500)}catch(t){console.error(t),St(L("bootText"),`Avvio non riuscito. ${t.message}`),L("bootRetry").hidden=!1,L("bootRetry").onclick=()=>this.boot()}}#t(){if(this.hud)return;this.hud=new RS,this.sound=new QS,this.sound.enabled=this.settings.sound,this.plotter=new Bd(L("plotter"));const t=new Bd(L("bigplot"),!0);t.trail=this.plotter.trail,this.chart=new LS(this,t),L("chart").onclick=()=>this.chart.show(),this.menu=new JS(this.settings,e=>this.sail(e)),this.menu.onBoat=()=>{this.state==="menu"&&this.#n()},this.stage.onFail=()=>this.say("Non riesco a scaricare la barca. Controlla la connessione",!0,8),this.menu.onLook=()=>this.stage.setSky(this.settings.daytime,.25),this.lobby=this.menu.lobby=new qS(this.settings,{onRace:(e,n)=>this.sailTogether(e,n),onLobby:()=>{this.session=null,this.shared=!1,L("results").close(),L("paused").close(),this.openMenu()},onEnd:e=>this.#i(e||"Sala chiusa."),onNotice:(e,n)=>{this.state!=="menu"&&this.say(e,n,4)},onChange:()=>this.menu.refresh(),onOpen:()=>{this.settings.mode="online",this.menu.mode("online"),this.menu.refresh()},onLead:e=>{e&&this.menu.adopt(e),this.state!=="menu"&&this.#s()}}),this.menu.refresh(),this.controls=new lS(this),this.stage.onQuality=e=>{this.qualitySeg(e),this.say(`Grafica ridotta a ${Gi[e].name.toLowerCase()} per restare fluidi`)},this.qualitySeg=an("quality",Object.fromEntries(Object.entries(Gi).map(([e,n])=>[e,n.name])),e=>this.#e(e,!0)),this.lightSeg=an("light",Object.fromEntries(Object.entries(lo).map(([e,n])=>[e,n.name])),e=>{this.settings.daytime=e,this.menu.daytimes(e),this.save(),this.stage.setSky(e,this.cover)}),L("keys").replaceChildren(...oS.map(([e,n])=>{const i=document.createElement("li"),s=document.createElement("b");return s.textContent=e,i.append(n,s),i})),this.settings.fps??=matchMedia("(pointer: coarse)").matches?30:60,this.stage.saving=this.settings.fps<=30,an("fpsMode",{30:"Risparmio",60:"Più fluido"},e=>{this.settings.fps=+e,this.stage.saving=+e<=30,this.stage.pacer.reset(),this.stage.resize(),this.save()})(String(this.settings.fps)),this.hudSeg=an("hudMode",{auto:"Dinamici",sempre:"Sempre",mare:"Solo mare"},e=>{this.settings.hud=e,this.save()}),this.hudSeg(this.settings.hud),L("pause").onclick=()=>this.pause(),L("view").onclick=()=>this.nextView(),L("sound").onchange=()=>this.toggleSound(),L("warp").onclick=()=>this.nextWarp(),L("windNow").oninput=e=>{const n=+e.target.value;this.world.setConditions({tws:n,gust:n*1.25,hs:void 0,tp:void 0}),St(L("windNowOut"),`${n} kn`)},L("resume").onclick=()=>this.resume(),L("restart").onclick=()=>{L("paused").close(),this.sail(this.options)},L("toMenu").onclick=()=>{L("paused").close(),this.#r(),this.openMenu()},L("paused").addEventListener("cancel",e=>{e.preventDefault(),this.resume()}),L("paused").addEventListener("keydown",e=>{e.code==="Space"&&!e.target.closest("button, input, summary")&&(e.preventDefault(),this.resume())}),L("resultMenu").onclick=()=>{L("results").close(),this.#r(),this.openMenu()},L("resultAgain").onclick=()=>{L("results").close(),this.online?this.session.hosting&&this.session.backToLobby():this.sail(this.options)},L("resultStay").onclick=()=>L("results").close(),this.#h(),addEventListener("resize",()=>this.stage.resize()),addEventListener("visibilitychange",()=>{document.hidden&&(this.controls.release(),this.active&&!this.online&&this.pause())}),yc(250,()=>{document.hidden&&this.online&&(this.world.helm=0,this.session.step(),this.#o())}),addEventListener("pagehide",()=>this.lobby.sleep());for(const e of["visibilitychange","pageshow","online","focus"])addEventListener(e,()=>{document.hidden||(this.lobby.wake(),this.active&&this.#l())});this.stage.renderer.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.active&&!this.online&&this.pause(),this.say("Grafica interrotta dal sistema: riprendo appena possibile",!0,6)})}#e(t,e){this.stage.setQuality(t),this.qualitySeg(t),this.stage.adaptive=!e&&!this.settings.quality,e&&(this.settings.quality=t,this.save())}#n(){this.world=new Td({conditions:{tws:13,twd:320,gust:15,shift:5,swell:{hs:.8,tp:8,from:250}},courseId:"libera",level:"medio",rivals:0,seed:5,boat:this.settings.boat}),this.world.assist={trim:!0,crew:!0},this.world.player.setHeadsail("gennaker"),Object.assign(this.world.player,{headsail:"gennaker",heading:205,speed:11,twa:115}),this.world.pilot.set("wind",this.world.player),this.world.pilot.target=115,this.stage.setWorld(this.world),this.cover=.25,this.stage.setSky(this.settings.daytime,this.cover),this.stage.rig.set("segui")}openMenu(){this.state!=="boot"&&this.#n(),this.awake?.release().catch(()=>{}),this.awake=null,this.state="menu",this.warp=1,this.chart.hide(),this.controls.togglePilot(!1),this.stage.sailing=!1,this.stage.resize(),L("menu").hidden=!1,L("hud").hidden=!0,document.body.dataset.view="menu",document.body.classList.remove("sails-open"),this.menu.refresh()}sail(t){this.options=t;const e=this.settings,n=e.level==="nessuno"?0:e.rivals,{evolve:i,conditions:s}=t,a={conditions:s,courseId:e.courseId,level:e.level==="nessuno"?"medio":e.level,rivals:n,countdown:e.countdown,boat:e.boat,seed:1+Math.floor(Math.random()*1e6)};if(this.lobby.hosting){this.lobby.session.start(a);return}this.session=null,this.shared=!1,this.#a(a,i)}sailTogether(t,e){this.session=e,this.shared=!0,this.#a(t),e.bind(this.world)&&this.say("Sei rientrato in regata",!1,4)}#i(t){if(this.session){this.session=null;for(const e of this.world.race.entries)e.remote=e.fresh=!1;this.world.race.referee=!0,this.state!=="menu"&&(this.#s(),this.say(`${t} Continui contro il computer`,!0,6))}}#r(){this.shared=!1,this.session&&(this.session=null,this.lobby.leave())}#s(){const{online:t}=this,e=t?.hosting;L("warp").hidden=L("restart").hidden=!!t||!!this.shared,L("resultAgain").hidden=!!t&&!e||!t&&!!this.shared,St(L("resultAgain"),e?"Torna in sala con tutti":"Altra regata"),St(L("toMenu"),t?"Esci dalla regata":"Torna al menu"),St(L("resultMenu"),t?"Esci dalla sala":"Torna al menu"),St(L("pausedTitle"),t?"Regata in corso":"Pausa"),L("pausedNote").hidden=!t,St(L("pausedNote"),t?e?`Sala ${Vd(t.code)}. La regata non si ferma. Se esci la guida passa a un altro.`:`Sala ${Vd(t.code)}. La regata non si ferma mentre leggi.`:""),St(L("resume"),t?"Torna a bordo":"Riprendi"),L("libero").hidden=!(this.world.race.free&&!this.evolve&&!t)}#a(t,e=null){const n=this.settings,{conditions:i}=t;this.world=new Td(t),this.session&&(this.session.world=this.world),this.evolve=e,this.evolveAt=0,this.controls.fit(this.world.ship),this.world.assist={trim:n.trim,crew:n.crew},L("trim").checked=n.trim,L("crew").checked=n.crew,this.world.pilot.set(this.world.race.free?"wind":"route",this.world.player),this.cover=i.cover??.2,this.stage.setWorld(this.world),this.stage.setSky(n.daytime,this.cover),this.surf=null,this.lightSeg(n.daytime),this.stage.rig.set("segui"),this.plotter.reset(),this.chart.hide(),this.controls.release(),this.controls.togglePilot(!1),this.hud.touched=performance.now()+9e3,this.hitAt=-1e9,this.warp=1,this.beeped=99,this.resultsShown=!1,L("menu").hidden=!0,L("hud").hidden=!1,document.body.dataset.view="sail",document.body.classList.remove("sails-open"),this.#s(),L("windNow").value=Math.round(i.tws),St(L("windNowOut"),`${Math.round(i.tws)} kn`),this.state="sail",this.stage.sailing=!0,this.stage.resize(),this.stage.pacer.reset(),this.launched=performance.now(),this.#l(),this.sound.unlock(),document.activeElement?.blur?.();const s=matchMedia("(pointer: coarse)").matches;n.seenHelp?!this.world.race.free&&!this.shared&&this.say(`${xc(this.world.race.countdown).replace(/^./,a=>a.toUpperCase())} al via. ${s?"×1 in alto":"Il tasto X"} accelera l’attesa`,!1,6):(this.say(s?"Il pilota è inserito. Per timonare tu, trascina la barra in basso":"Il pilota è inserito. Per timonare tu, usa A e D",!1,8),n.seenHelp=!0,this.save())}pause(){!this.active||L("paused").open||(this.online||(this.state="pause"),this.controls.release(),L("paused").showModal())}resume(){L("paused").close(),this.state="sail",this.sound.unlock()}async#l(){try{this.awake??=await navigator.wakeLock?.request("screen"),this.awake?.addEventListener("release",()=>{this.awake=null})}catch{}}nextView(){this.say(uc[this.stage.rig.mode]&&this.stage.rig.next(),!1,1.2)}nextWarp(){this.online||this.shared||(this.warp=Nl[(Nl.indexOf(this.warp)+1)%Nl.length])}toggleSound(){this.settings.sound=!this.settings.sound,this.sound.set(this.settings.sound),this.save(),this.#h()}#h(){L("sound").checked=this.settings.sound}fullscreen(){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})}setWaypoint(t,e=!1){const{world:n}=this,{pilot:i,player:s}=n;e?n.route.push({...t,name:"Tappa"}):n.route=[{...t,name:"Punto"}],i.mode!=="off"&&i.mode!=="route"&&i.set("route",s),this.say(e?`Tappa ${n.route.length} aggiunta`:i.mode==="off"?"Punto messo. Timoni tu":"Punto messo: il pilota va lì")}goal(){const{race:t,waypoint:e}=this.world,n=t.player;return e||(t.free||n.finished?null:n.started?t.course.marks[n.leg]??{x:0,z:0,name:"Arrivo"}:{x:0,z:0,name:"Partenza"})}#o(){const{world:t}=this,e=t.player;for(const i of e.drainEvents())i.type==="slam"&&(this.sound.slam(i.force),this.stage.slam(e,i.force),this.state==="sail"&&this.#u(i.force*40)),this.state!=="menu"&&(i.type==="gybe"&&i.violent&&(this.say("Strambata violenta: attrezzatura danneggiata",!0),this.sound.slam(1)),i.type==="broach"&&this.say("Straorzata!",!0),i.type==="sailLost"&&this.say(`${e.spec.sails.heads[i.headsail].name} esploso`,!0,4),i.type==="surf"&&(this.surf={peak:i.speed}),i.type==="headsail"&&this.say(`${e.spec.sails.heads[i.headsail].name} a riva`,!1,1.8),i.type==="reef"&&this.say(i.reef?`${i.reef}ª mano presa`:"Randa piena",!1,1.8));this.surf&&(this.surf.peak=Math.max(this.surf.peak,e.speed),e.surfing||(this.surf.peak>13&&this.say(`Surfata a ${this.surf.peak.toFixed(1).replace(".",",")} nodi`,!1,2.2),this.surf=null));const n=this.stage.yachts[0].sails;if(n.snatch&&(this.state==="sail"&&(this.sound.slam(n.snatch*.6),this.stage.rig.jolt(n.snatch*.3)),n.snatch=0),this.state==="menu"){t.race.drainEvents();return}for(const i of t.race.drainEvents()){const s=i.entry?.player;if(i.type==="hit"){const a=Y(i.impulse/(i.float&&!i.float.heavy?2600:9e3),.05,1),o=[i.entry,i.other].filter(Boolean).map(l=>t.race.entries.indexOf(l));i.impulse>260&&t.time-this.hitAt>.35&&(this.hitAt=t.time,this.stage.impact(i.x,i.z,a,o),o.includes(0)&&(this.sound.thud(a,!!i.float&&!i.float.heavy),this.#u(60+a*120)));continue}i.type==="signal"&&(this.sound.horn(.5),i.signal.at<t.race.countdown&&this.say(i.signal.text,!1,4)),i.type==="gun"&&(this.sound.horn(),t.race.player.ocs||this.say("Partiti!")),i.type==="ocs"&&s&&this.say(`Partenza anticipata di ${i.early} s: ${i.seconds} secondi di penalità`,!0,6),i.type==="mark"&&s&&(this.sound.beep(660,.2),this.say(`${i.mark.name} girata`)),i.type==="touch"&&s&&this.say(`${i.mark.name} toccata: ${i.seconds} secondi di penalità`,!0),i.type==="contact"&&(s||i.other.player)&&(this.sound.slam(1),this.say(s?`Contatto, dovevi tenerti discosto (${i.rule})${i.seconds?`: ${i.seconds} secondi di penalità`:""}`:`Contatto: ${i.entry.name} doveva tenersi discosta`,s,4)),i.type==="waypoint"&&(this.sound.beep(660,.2),this.say(i.left?`Tappa raggiunta, ne restano ${i.left}`:"Punto raggiunto"),!i.left&&t.race.free&&t.pilot.mode==="route"&&t.pilot.set("wind",e)),i.type==="finish"&&s&&(this.sound.horn(.6),this.#c(i.entry))}}#u(t){this.settings.sound&&navigator.vibrate?.(Math.round(t))}#c(t){this.warp=Math.min(this.warp,2),this.newRecord=Aw(this.settings,this.settings.courseId,this.world.conditions.tws,t.time,this.world.ship.id),this.save(),setTimeout(()=>{this.active&&this.world.race.player===t&&(this.#d(),L("results").showModal(),this.controls.release())},1400)}#d(){const{race:t}=this.world,e=t.player,n=t.standings(),i=n.find(a=>a.entry===e).place,{online:s}=this;St(L("resultTitle"),t.entries.length>1?`${i}ª su ${t.entries.length}`:"Arrivo"),St(L("resultNote"),`${t.course.name} in ${Ts(e.time)}${this.newRecord?". Nuovo primato personale":""}${s&&!s.hosting?`. Aspetta che ${s.hostName} riporti tutti in sala`:""}`),L("resultRows").replaceChildren(...n.map(({entry:a,place:o})=>{const l=document.createElement("tr");a===e&&(l.className="me");for(const h of[`${o}ª`,s&&a===e?`${a.name} (tu)`:a.name,a.finished?Ts(a.time):"in regata",a.penalty?`+${a.penalty} s`:"–"]){const u=document.createElement("td");u.textContent=h,l.append(u)}return l}))}#f(t){requestAnimationFrame(i=>this.#f(i));const{pacer:e}=this.stage,n=e.due(t,this.fps());n&&this.step(Math.min(n,.1),t,n)}fps(){if(document.hidden)return 0;const t=matchMedia("(pointer: coarse)").matches,{lobby:e}=this;return this.state==="pause"?2:this.state==="menu"?e.active||e.opening?10:t?15:30:L("results").open||L("paused").open?15:this.settings.fps}step(t,e=performance.now(),n=t){const{world:i,stage:s}=this,a=this.active,o=a||this.state==="menu";if(a){const c=L("results").open?0:this.controls.readHelm();i.helm=c,this.controls.update(t);const d=this.goal();this.warp>2&&d&&i.race.clock>=0&&en(i.player.x,i.player.z,d.x,d.z)<160&&(this.warp=1,this.say("Boa vicina: tempo reale",!1,2));const{race:p}=i;if(this.warp>1&&!p.free&&p.clock<0&&p.clock>-63&&(this.warp=1,this.say("Un minuto al via: tempo reale",!1,3)),this.online?this.session.step():i.advance(t,this.warp),this.evolve&&i.time>this.evolveAt){this.evolveAt=i.time+60;const v=this.evolve(i.time),{sea:g}=i;i.setConditions(v,Math.hypot(v.hs-g.hs,v.swell.hs-(g.swell?.hs??0))>.25)}this.#p()}else this.state==="menu"&&(i.advance(t),s.rig.yaw+=t*1.6);o&&this.#o();const l=a||this.state==="pause"?this.goal():null;s.fps=this.settings.fps,s.watching=a&&!L("results").open&&!L("paused").open&&e-this.launched>4e3,s.render(t,l,o,n);const h=Y((i.player.mainSheet-i.player.idealMain-6)/18,0,1);if(this.sound.update(i.player,{active:a,luffing:h}),!a||(this.hud.marker(s,l,i),this.hud.names(s,i),this.plotter.track(i.player,i.time),e-this.tickUi<90))return;this.tickUi=e,this.hud.instruments(i.player),this.hud.race(i,l),this.hud.advise(rS(i),e),this.hud.gust(i.nextGust()),this.controls.refresh(),this.chart.open?(this.chart.refresh(),this.chart.plot.draw(i,l)):document.body.dataset.hud!=="clean"&&e-(this.tickMap??0)>240&&(this.tickMap=e,this.plotter.draw(i,l));const u=!i.race.free&&i.race.clock<0&&i.race.clock>-30;this.hud.presence(this.settings.hud,this.controls.auto,this.controls.busy||this.chart.open||u,e),St(L("warp"),`×${this.warp}`),L("results").open&&this.#d()}#p(){const{race:t}=this.world;if(t.free||t.clock>=0)return;const e=Math.ceil(-t.clock);e!==this.beeped&&(e===30||e===20||e<=10)&&this.sound.beep(e<=5?990:740),this.beeped=e}}const eb=new tb;eb.boot();
