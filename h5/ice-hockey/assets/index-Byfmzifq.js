var lf=Object.defineProperty;var cf=(i,t,e)=>t in i?lf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Ct=(i,t,e)=>cf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const rn=11.4,$e=6.6,_i=2.05,an=8.4,Ie=1.65,Fn=1.35,gc=.16,sn=.36,Ia=24.5,hf=.86,uf=90,df=1.55,Tl=.7,mn={yutu:{label:"玉兔",tagline:"均衡好上手",maxSpeed:6.55,accel:13.8,glideDrag:.86,skidBrake:12.5,dashSpeed:10.6,dashDuration:.25,dashCooldown:1.2,mass:.95,radius:.62,stickLength:1.56,shotPower:13.2,swingDuration:.17,spinSpeed:11.4,standeeHeight:2.05},koi:{label:"锦鲤",tagline:"重炮慢步",maxSpeed:5.4,accel:11.2,glideDrag:.76,skidBrake:10.5,dashSpeed:11.8,dashDuration:.28,dashCooldown:2.6,mass:1.45,radius:.68,stickLength:1.66,shotPower:16.2,swingDuration:.2,spinSpeed:9.8,standeeHeight:1.78},magpie:{label:"小喜鹊",tagline:"极速灵动",maxSpeed:7.35,accel:15.8,glideDrag:.94,skidBrake:13.8,dashSpeed:11.5,dashDuration:.2,dashCooldown:.68,mass:.68,radius:.58,stickLength:1.52,shotPower:12,swingDuration:.155,spinSpeed:12.8,standeeHeight:1.88},capybara:{label:"柚子豚",tagline:"稳如泰山",maxSpeed:5.65,accel:11.8,glideDrag:.78,skidBrake:11.2,dashSpeed:10.8,dashDuration:.27,dashCooldown:1.9,mass:1.62,radius:.68,stickLength:1.62,shotPower:15.2,swingDuration:.195,spinSpeed:9.6,standeeHeight:1.85},silly_goose:{label:"呆鹅",tagline:"放空长竿",maxSpeed:6.85,accel:14.5,glideDrag:.9,skidBrake:11.6,dashSpeed:12.2,dashDuration:.23,dashCooldown:1.05,mass:1.05,radius:.61,stickLength:1.78,shotPower:14,swingDuration:.165,spinSpeed:12,standeeHeight:2.15}},ce={iceGroundHex:"#A7C8CF",iceShade:10142154,chalkWhite:16381680,chalkLine:16381680,chalkLineHex:"#F9F6F0",paleOak:14862758,signalOrange:15243624,signalCoral:15039086,signalCyan:6074034,signalGold:15714150,eyeDot:2498588,puckBody:3553856},ri={red:{primary:ce.signalCoral,hex:"#E57A6E",lightHex:"#FDF1EF",label:"珊瑚队"},blue:{primary:ce.signalCyan,hex:"#5CAEB2",lightHex:"#EDF7F7",label:"雾青队"}};function ff(...i){return jr.play(...i)}const jr={volume:.3,sampleRate:44100,audioContext:new AudioContext,play:function(...i){return this.playSamples([this.buildSamples(...i)])},playSamples:function(i,t=1,e=1,n=0,s=!1){const r=i.length,a=i[0].length,o=this.audioContext.createBuffer(r,a,this.sampleRate),l=this.audioContext.createBufferSource();i.forEach((h,d)=>o.getChannelData(d).set(h)),l.buffer=o,l.playbackRate.value=e,l.loop=s;const c=this.audioContext.createGain();c.gain.value=this.volume*t,c.connect(this.audioContext.destination),l.gainNode=c;const u=new StereoPannerNode(this.audioContext,{pan:n});return l.connect(u).connect(c),l.start(),l},buildSamples:function(i=1,t=.05,e=220,n=0,s=0,r=.1,a=0,o=1,l=0,c=0,u=0,h=0,d=0,f=0,p=0,v=0,g=0,m=1,x=0,y=0,M=0){let b=this.sampleRate,T=Math.PI*2,_=Math.abs,S=pt=>pt<0?-1:1,R=l*=500*T/b/b,A=e*=(1+t*2*Math.random()-t)*T/b,L=0,N=0,W=0,I=1,U,G,D=0,F=0,V=0,Z,$=2,ft=T*_(M)*2/b,It=Math.cos(ft),it=Math.sin(ft)/2/$,xt=1+it,wt=-2*It/xt,Ft=(1-it)/xt,mt=(1+S(M)*It)/2/xt,Pt=-(S(M)+It)/xt,fe=mt,Lt=0,Wt=0,Kt=0,st=0;for(n=n*b||9,x*=b,s*=b,r*=b,g*=b,c*=500*T/b**3,p*=T/b,u*=T/b,h*=b,d=d*b|0,U=n+x+s+r+g|0,G=new Float32Array(U>0?U:0);F<U;G[F++]=V*i)++W%(v*100|0)||(V=a?a>1?a>2?a>3?a>4?D/T%1<o/2?1:-1:Math.sin(D**3):Math.max(Math.min(Math.tan(D),1),-1):1-(2*D/T%2+2)%2:1-4*_(Math.round(D/T)-D/T):Math.sin(D),V=(d?1-y+y*Math.sin(T*F/d):1)*(a>4?V:S(V)*_(V)**o)*(F<n?F/n:F<n+x?1-(F-n)/x*(1-m):F<n+x+s?m:F<U-g?(U-F-g)/r*m:0),V=g?V/2+(g>F?0:(F<U-g?1:(U-F)/g)*G[F-g|0]/2/i):V,M&&(V=st=fe*Lt+Pt*(Lt=Wt)+mt*(Wt=V)-Ft*Kt-wt*(Kt=st))),Z=(e+=l+=c)*Math.cos(p*L++),D+=Z+Z*f*(F*F*T%2-1),I&&++I>h&&(e+=u,A+=u,I=0),d&&!(++N%d)&&(e=A,l=R,I||(I=1));return G},getNote:function(i=0,t=440){return t*2**(i/12)}};let Al=!0;function wu(){return Al}function Eu(i){Al=i}function Te(){try{jr.x&&jr.x.state==="suspended"&&jr.x.resume()}catch{}}function Ai(i){try{navigator.vibrate&&navigator.vibrate(i)}catch{}}function hn(i){if(Al)try{ff(...i)}catch{}}function pf(i){hn(i?[.45,.04,290,.01,.06,.14,1,1.4,-18,0,0,0,0,.25,0,0,0,.85,.02]:[.32,.06,420,.005,.04,.08,0,1.1,-12,0,0,0,0,.1,0,0,0,.8,.01])}function mf(){hn([.38,.02,860,.004,.09,.22,0,.7,0,0,120,.04,0,0,0,0,0,.65,.04])}function gf(i){const t=Math.min(.28,.08+i*.012);hn([t,.08,175,.005,.03,.06,0,1,-8])}function xf(){hn([.22,.05,520,.01,.05,.11,3,1.5,16,0,0,0,0,.15,0,0,0,.7,.02])}function xc(i){hn([i?.36:.22,.05,i?135:185,.005,.05,.1,0,1.3,-12])}function Da(){hn([.46,.04,125,.006,.07,.16,1,1.5,-18,0,0,0,0,.2,0,0,0,.85,.02]),setTimeout(()=>{hn([.2,.03,1180,.01,.06,.14,0,.9,6,0,180,.04,0,0,0,0,0,.7,.02])},75)}function _r(){hn([.22,.02,1680,.02,.12,.16,0,1,0,0,90,.03,0,0,12,0,0,.75,.03])}function _f(i){i?(hn([.35,.02,523.25,.02,.14,.22,1,1.1,0,0,131,.08,.04,0,0,0,0,.85,.05]),setTimeout(()=>{hn([.35,.02,659.25,.02,.14,.28,1,1,0,0,131,.1,.05,0,0,0,0,.85,.06])},110)):hn([.3,.02,310,.02,.16,.28,2,1.2,-4,0,-60,.09,0,0,0,0,0,.8,.05])}function vf(i){i?[523.25,659.25,783.99,1046.5].forEach((e,n)=>{setTimeout(()=>{hn([.3,.02,e,.01,.12,.24,0,1,0,0,0,0,0,0,0,0,0,.85,.04])},n*95)}):hn([.28,.02,392,.02,.16,.3,0,1.1,-6,0,-90,.12])}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rl="187",Mf=0,_c=1,Sf=2,Zs=1,yf=2,Ws=3,Fi=0,ln=1,Sn=2,ls=0,Ks=1,vc=2,Mc=3,Sc=4,wf=5,os=100,Ef=101,bf=102,Tf=103,Af=104,Rf=200,Cf=201,Pf=202,Lf=203,bu=204,Tu=205,If=206,Df=207,Nf=208,Uf=209,Ff=210,Of=211,zf=212,Bf=213,kf=214,Do=0,No=1,Uo=2,er=3,Fo=4,Oo=5,zo=6,Bo=7,Cl=0,Gf=1,Hf=2,ni=0,Au=1,Ru=2,Cu=3,Pl=4,Pu=5,Lu=6,Iu=7,Du=300,gs=301,nr=302,Na=303,Ua=304,ir=1e3,zn=1001,ko=1002,qe=1003,Vf=1004,vr=1005,cn=1006,Fa=1007,Mi=1008,gn=1009,Nu=1010,Uu=1011,sr=1012,Ll=1013,Hn=1014,Rn=1015,Vn=1016,Il=1017,Dl=1018,xs=1020,Fu=35902,Ou=35899,zu=1021,Bu=1022,Bn=1023,yi=1026,Si=1027,Nl=1028,Ul=1029,Oi=1030,Fl=1031,Ol=1033,ta=33776,ea=33777,na=33778,ia=33779,Go=35840,Ho=35841,Vo=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37488,Ko=37489,aa=37490,Jo=37491,$o=37808,Qo=37809,jo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,oa=36285,gl=36286,Wf=3200,la=0,Xf=1,vi="",Fe="srgb",ca="srgb-linear",ha="linear",ve="srgb",Oa=7680,qf=519,Yf=512,Zf=513,Kf=514,ku=515,Jf=516,$f=517,Gu=518,Hu=519,Vu=35044,yc="300 es",Cn=2e3,rr=2001;function Qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){const i=ua("canvas");return i.style.display="block",i}const wc={};function da(...i){const t="THREE."+i.shift();console.log(t,...i)}function Wu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Wu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=Wu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function cs(...i){const t=i.join(" ");t in wc||(wc[t]=!0,Vt(...i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ep={[Do]:Do,[Uo]:zo,[Fo]:Fo,[er]:Oo,[No]:No,[zo]:Uo,[Bo]:Bo,[Oo]:er};class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Js=Math.PI/180,ar=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function zl(i,t){return(i%t+t)%t}function np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ip(i,t,e){return i!==t?(e-i)/(t-i):0}function $s(i,t,e){return(1-e)*i+e*t}function sp(i,t,e,n){return $s(i,t,1-Math.exp(-e*n))}function rp(i,t=1){return t-Math.abs(zl(i,t*2)-t)}function ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cp(i,t){return i+Math.random()*(t-i)}function hp(i){return i*(.5-Math.random())}function up(i){i!==void 0&&(Ec=i);let t=Ec+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(i){return i*Js}function fp(i){return i*ar}function pp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bl(i,t){if(t.constructor===Float32Array)return i;const e=Sa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function kl(i,t){if(t.constructor===Float32Array)return i;const e=Sa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const bc={DEG2RAD:Js,RAD2DEG:ar,generateUUID:oi,clamp:ee,euclideanModulo:zl,mapLinear:np,inverseLerp:ip,lerp:$s,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:Xu,setQuaternionFromProperEuler:gp,normalize:kl,denormalize:Bl},ec=class ec{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;let nt=ec;class Ss{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const x=Math.acos(g),y=Math.sin(x);m=Math.sin(m*x)/y,o=Math.sin(o*x)/y,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nc=class nc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nc.prototype.isVector3=!0;let k=nc;const za=new k,Tc=new Ss,ic=class ic{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],y=s[4],M=s[7],b=s[2],T=s[5],_=s[8];return r[0]=a*v+o*x+l*b,r[3]=a*g+o*y+l*T,r[6]=a*m+o*M+l*_,r[1]=c*v+u*x+h*b,r[4]=c*g+u*y+h*T,r[7]=c*m+u*M+h*_,r[2]=d*v+f*x+p*b,r[5]=d*g+f*y+p*T,r[8]=d*m+f*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ic.prototype.isMatrix3=!0;let Yt=ic;const Ba=new Yt,Ac=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}const le=xp();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vi;class _p{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=ua("canvas")),Vi.width=t.width,Vi.height=t.height;const s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ua("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vp=0;class Gl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ka(s[a].image)):r.push(ka(s[a]))}else r=ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_p.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let Mp=0;const Ga=new k;class Qe extends Gi{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=zn,s=zn,r=cn,a=Mi,o=Bn,l=gn,c=Qe.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=oi(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Du;Qe.DEFAULT_ANISOTROPY=1;const sc=class sc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(f+1)/2,b=(m+1)/2,T=(u+d)/4,_=(h+v)/4,S=(p+g)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=_/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sc.prototype.isVector4=!0;let Pe=sc;class Sp extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends Sp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qu extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yp extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ma=class Ma{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,p,v,g)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d-v*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,f=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-v*h}else if(t.order==="XZY"){const d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Ep)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ui.crossVectors(n,dn),ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ui.crossVectors(n,dn)),ui.normalize(),Mr.crossVectors(dn,ui),s[0]=ui.x,s[4]=Mr.x,s[8]=dn.x,s[1]=ui.y,s[5]=Mr.y,s[9]=dn.y,s[2]=ui.z,s[6]=Mr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],y=n[7],M=n[11],b=n[15],T=s[0],_=s[4],S=s[8],R=s[12],A=s[1],L=s[5],N=s[9],W=s[13],I=s[2],U=s[6],G=s[10],D=s[14],F=s[3],V=s[7],Z=s[11],$=s[15];return r[0]=a*T+o*A+l*I+c*F,r[4]=a*_+o*L+l*U+c*V,r[8]=a*S+o*N+l*G+c*Z,r[12]=a*R+o*W+l*D+c*$,r[1]=u*T+h*A+d*I+f*F,r[5]=u*_+h*L+d*U+f*V,r[9]=u*S+h*N+d*G+f*Z,r[13]=u*R+h*W+d*D+f*$,r[2]=p*T+v*A+g*I+m*F,r[6]=p*_+v*L+g*U+m*V,r[10]=p*S+v*N+g*G+m*Z,r[14]=p*R+v*W+g*D+m*$,r[3]=x*T+y*A+M*I+b*F,r[7]=x*_+y*L+M*U+b*V,r[11]=x*S+y*N+M*G+b*Z,r[15]=x*R+y*W+M*D+b*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*f-c*d,y=o*f-c*h,M=o*d-l*h,b=a*f-c*u,T=a*d-l*u,_=a*h-o*u;return e*(v*x-g*y+m*M)-n*(p*x-g*b+m*T)+s*(p*y-v*b+m*_)-r*(p*M-v*T+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-n*a,y=e*l-s*a,M=e*c-r*a,b=n*l-s*o,T=n*c-r*o,_=s*c-r*l,S=u*v-h*p,R=u*g-d*p,A=u*m-f*p,L=h*g-d*v,N=h*m-f*v,W=d*m-f*g,I=x*W-y*N+M*L+b*A-T*R+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return t[0]=(o*W-l*N+c*L)*U,t[1]=(s*N-n*W-r*L)*U,t[2]=(v*_-g*T+m*b)*U,t[3]=(d*T-h*_-f*b)*U,t[4]=(l*A-a*W-c*R)*U,t[5]=(e*W-s*A+r*R)*U,t[6]=(g*M-p*_-m*y)*U,t[7]=(u*_-d*M+f*y)*U,t[8]=(a*N-o*A+c*S)*U,t[9]=(n*A-e*N-r*S)*U,t[10]=(p*T-v*M+m*x)*U,t[11]=(h*M-u*T-f*x)*U,t[12]=(o*R-a*L-l*S)*U,t[13]=(e*L-n*R+s*S)*U,t[14]=(v*y-p*b-g*x)*U,t[15]=(u*b-h*y+d*x)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,v=a*u,g=a*h,m=o*h,x=l*c,y=l*u,M=l*h,b=n.x,T=n.y,_=n.z;return s[0]=(1-(v+m))*b,s[1]=(f+M)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+m))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(p+y)*_,s[9]=(g-x)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length();const o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);const c=1/a,u=1/o,h=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Cn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Cn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===rr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Cn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===rr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ma.prototype.isMatrix4=!0;let Se=Ma;const Wi=new k,bn=new Se,wp=new k(0,0,0),Ep=new k(1,1,1),ui=new k,Mr=new k,dn=new k,Cc=new Se,Pc=new Ss;class ai{constructor(t=0,e=0,n=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Yu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bp=0;const Lc=new k,Xi=new Ss,Kn=new Se,Sr=new k,Cs=new k,Tp=new k,Ap=new Ss,Ic=new k(1,0,0),Dc=new k(0,1,0),Nc=new k(0,0,1),Uc={type:"added"},Rp={type:"removed"},qi={type:"childadded",child:null},Ha={type:"childremoved",child:null};class Oe extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new k,e=new ai,n=new Ss,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Yt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Cs,Sr,this.up):Kn.lookAt(Sr,Cs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Kn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),qi.child=t,this.dispatchEvent(qi),qi.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Oe.DEFAULT_UP=new k(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ht extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cp={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=zl(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wa(a,r,t+1/3),this.g=Wa(a,r,t),this.b=Wa(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=Zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return le.workingToColorSpace(Je.copy(this),t),Math.round(ee(Je.r*255,0,255))*65536+Math.round(ee(Je.g*255,0,255))*256+Math.round(ee(Je.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Fe){le.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(yr);const n=$s(di.h,yr.h,e),s=$s(di.s,yr.s,e),r=$s(di.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new $t;$t.NAMES=Zu;class Ku extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Tn=new k,Jn=new k,Xa=new k,$n=new k,Yi=new k,Zi=new k,Fc=new k,qa=new k,Ya=new k,Za=new k,Ka=new Pe,Ja=new Pe,$a=new Pe;class yn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Jn.subVectors(n,e),Xa.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot(Jn),l=Tn.dot(Xa),c=Jn.dot(Jn),u=Jn.dot(Xa),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ka.setScalar(0),Ja.setScalar(0),$a.setScalar(0),Ka.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ka,r.x),a.addScaledVector(Ja,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Jn.subVectors(t,e),Tn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Tn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Yi.subVectors(s,n),Zi.subVectors(r,n),qa.subVectors(t,n);const l=Yi.dot(qa),c=Zi.dot(qa);if(l<=0&&c<=0)return e.copy(n);Ya.subVectors(t,s);const u=Yi.dot(Ya),h=Zi.dot(Ya);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Yi,a);Za.subVectors(t,r);const f=Yi.dot(Za),p=Zi.dot(Za);if(p>=0&&f<=p)return e.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Zi,o);const g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Fc.subVectors(r,s),o=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(Fc,o);const m=1/(g+v+d);return a=v*m,o=d*m,e.copy(n).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Hi{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),Er.subVectors(this.max,Ps),Ki.subVectors(t.a,Ps),Ji.subVectors(t.b,Ps),$i.subVectors(t.c,Ps),fi.subVectors(Ji,Ki),pi.subVectors($i,Ji),Ri.subVectors(Ki,$i);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ri.z,Ri.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ri.z,0,-Ri.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ri.y,Ri.x,0];return!Qa(e,Ki,Ji,$i,Er)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Ki,Ji,$i,Er))?!1:(br.crossVectors(fi,pi),e=[br.x,br.y,br.z],Qa(e,Ki,Ji,$i,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qn=[new k,new k,new k,new k,new k,new k,new k,new k],An=new k,wr=new Hi,Ki=new k,Ji=new k,$i=new k,fi=new k,pi=new k,Ri=new k,Ps=new k,Er=new k,br=new k,Ci=new k;function Qa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);const o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),u=n.dot(Ci);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ue=new k,Tr=new nt;let Pp=0;class ze extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Sa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):kl(t,this.array)}}class Ju extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $u extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Lp=new Hi,Ls=new k,ja=new k;class dr{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);const e=Ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(ja)),this.expandByPoint(Ls.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ip=0;const vn=new Se,to=new Oe,Qi=new k,fn=new Hi,Is=new Hi,Ve=new k;class We extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?$u:Ju)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(fn.min,Is.min),fn.expandByPoint(Ve),Ve.addVectors(fn.max,Is.max),fn.expandByPoint(Ve)):(fn.expandByPoint(Is.min),fn.expandByPoint(Is.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ve.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),Ve.add(Qi)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new k,l[R]=new k;const u=new k,h=new k,d=new k,f=new nt,p=new nt,v=new nt,g=new k,m=new k;function x(R,A,L){c[R]=c[A]=c[L]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),h.sub(u),d.sub(u),p.sub(f),v.sub(f);const N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(N),o[R].add(g),o[A].add(g),o[L].add(g),l[R].add(m),l[A].add(m),l[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,A=y.length;R<A;++R){const L=y[R],N=L.start,W=L.count;for(let I=N,U=N+W;I<U;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new k,b=new k,T=new k,_=new k;function S(R){T.fromBufferAttribute(s,R),_.copy(T);const A=o[R];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(_,A);const N=b.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new ze(d,u,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new We,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vu,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Oc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Oc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Oc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const en=new k;class fa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):kl(t,this.data.array)}}const eo=new k,Np=new k,Up=new Yt;class xi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=eo.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(eo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Fp=0;class wi extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ks,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=Tu,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ya extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ji;const Ds=new k,ts=new k,es=new k,ns=new nt,Ns=new nt,Qu=new Se,Ar=new k,Us=new k,Rr=new k,zc=new nt,no=new nt,Bc=new nt;class Hl extends Oe{constructor(t=new ya){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new We;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dp(e,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new fa(n,3,0,!1)),ji.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=ji,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Qu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Cr(Ar.set(-.5,-.5,0),es,a,ts,s,r),Cr(Us.set(.5,-.5,0),es,a,ts,s,r),Cr(Rr.set(.5,.5,0),es,a,ts,s,r),zc.set(0,0),no.set(1,0),Bc.set(1,1);let o=t.ray.intersectTriangle(Ar,Us,Rr,!1,Ds);if(o===null&&(Cr(Us.set(-.5,.5,0),es,a,ts,s,r),no.set(0,1),o=t.ray.intersectTriangle(Ar,Rr,Us,!1,Ds),o===null))return;const l=t.ray.origin.distanceTo(Ds);l<t.near||l>t.far||e.push({distance:l,point:Ds.clone(),uv:yn.getInterpolation(Ds,Ar,Us,Rr,zc,no,Bc,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Cr(i,t,e,n,s,r){ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ns.x=r*ns.x-s*ns.y,Ns.y=s*ns.x+r*ns.y):Ns.copy(ns),i.copy(t),i.x+=Ns.x,i.y+=Ns.y,i.applyMatrix4(Qu)}const jn=new k,io=new k,Pr=new k,Lr=new k;class Op{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){io.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(io);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Pr),o=Lr.dot(this.direction),l=-Lr.dot(Pr),c=Lr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(io).addScaledVector(Pr,d),f}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(l),b=Math.abs(c),T=Math.abs(u);let _,S,R,A,L,N,W,I,U,G,D,F;if(M>=b&&M>=T?(R=l,N=h,U=p,F=m,l>=0?(_=c,S=u,A=d,L=f,W=v,I=g,G=x,D=y):(_=u,S=c,A=f,L=d,W=g,I=v,G=y,D=x)):b>=T?(R=c,N=d,U=v,F=x,c>=0?(_=u,S=l,A=f,L=h,W=g,I=p,G=y,D=m):(_=l,S=u,A=h,L=f,W=p,I=g,G=m,D=y)):(R=u,N=f,U=g,F=y,u>=0?(_=l,S=c,A=h,L=d,W=p,I=v,G=m,D=x):(_=c,S=l,A=d,L=h,W=v,I=p,G=x,D=m)),R===0)return null;const V=_/R,Z=S/R,$=1/R,ft=A-V*N,It=L-Z*N,it=W-V*U,xt=I-Z*U,wt=G-V*F,Ft=D-Z*F,mt=wt*xt-Ft*it,Pt=ft*Ft-It*wt,fe=it*It-xt*ft;if(s){if(mt<0||Pt<0||fe<0)return null}else if((mt<0||Pt<0||fe<0)&&(mt>0||Pt>0||fe>0))return null;const Lt=mt+Pt+fe;if(Lt===0)return null;const Wt=$*(mt*N+Pt*U+fe*F);return(Lt>0?Wt<0:Wt>0)?null:this.at(Wt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const kc=new Se,Pi=new Op,Ir=new dr,Gc=new k,Dr=new k,Nr=new k,Ur=new k,so=new k,Fr=new k,Hc=new k,Or=new k;class X extends Oe{constructor(t=new We,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(so.fromBufferAttribute(h,t),a?Fr.addScaledVector(so,u):Fr.addScaledVector(so.sub(e),u))}e.add(Fr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Ir.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ir,Gc)===null||Pi.origin.distanceToSquared(Gc)>(t.far-t.near)**2))&&(kc.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(kc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,b=y;M<b;M+=3){const T=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);s=zr(this,m,t,n,c,u,h,T,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=zr(this,a,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,b=y;M<b;M+=3){const T=M,_=M+1,S=M+2;s=zr(this,m,t,n,c,u,h,T,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=g,y=g+1,M=g+2;s=zr(this,a,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function zp(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:i}}function zr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Dr),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Ur);const u=zp(i,t,e,n,Dr,Nr,Ur,Hc);if(u){const h=new k;yn.getBarycoord(Hc,Dr,Nr,Ur,h),s&&(u.uv=yn.getInterpolatedAttribute(s,o,l,c,h,new nt)),r&&(u.uv1=yn.getInterpolatedAttribute(r,o,l,c,h,new nt)),a&&(u.normal=yn.getInterpolatedAttribute(a,o,l,c,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};yn.getNormal(Dr,Nr,Ur,d.normal),u.face=d,u.barycoord=h}return u}class ju extends Qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,u=qe,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vc extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const is=new Se,Wc=new Se,Br=[],Xc=new Hi,Bp=new Se,Fs=new X,Os=new dr;class kp extends X{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Xc.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Os.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),t.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),Wc.multiplyMatrices(n,is),Fs.matrixWorld=Wc,Fs.raycast(t,Br);for(let a=0,o=Br.length;a<o;a++){const l=Br[a];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ju(new Float32Array(s*this.count),s,this.count,Nl,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Li=new dr,Gp=new nt(.5,.5),kr=new k;class or{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,f-u,m-p,b-x).normalize(),s[1].setComponents(c+a,f+u,m+p,b+x).normalize(),s[2].setComponents(c+o,f+h,m+v,b+y).normalize(),s[3].setComponents(c-o,f-h,m-v,b-y).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,b-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-M).normalize(),e===Cn)s[5].setComponents(c+l,f+d,m+g,b+M).normalize();else if(e===rr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);const e=Gp.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qc=new Se;class Vl{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new or),n[s].setFromProjectionMatrix(qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new or),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Vl().copy(this)}}class td extends Qe{constructor(t=[],e=gs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zi extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s extends Qe{constructor(t,e,n=Hn,s,r,a,o=qe,l=qe,c,u=yi,h=1){if(u!==yi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ed extends _s{constructor(t,e=Hn,n=gs,s,r,a=qe,o=qe,l,c=yi){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class nd extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wn extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(h,2));function p(v,g,m,x,y,M,b,T,_,S,R){const A=M/_,L=b/S,N=M/2,W=b/2,I=T/2,U=_+1,G=S+1;let D=0,F=0;const V=new k;for(let Z=0;Z<G;Z++){const $=Z*L-W;for(let ft=0;ft<U;ft++){const It=ft*A-N;V[v]=It*x,V[g]=$*y,V[m]=I,c.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[m]=T>0?1:-1,u.push(V.x,V.y,V.z),h.push(ft/_),h.push(1-Z/S),D+=1}}for(let Z=0;Z<S;Z++)for(let $=0;$<_;$++){const ft=d+$+U*Z,It=d+$+U*(Z+1),it=d+($+1)+U*(Z+1),xt=d+($+1)+U*Z;l.push(ft,It,xt),l.push(It,it,xt),F+=6}o.addGroup(f,F,R),f+=F,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class xn extends We{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,p=n*2+r,v=s+1,g=new k,m=new k;for(let x=0;x<=p;x++){let y=0,M=0,b=0,T=0;if(x<=n){const R=x/n,A=R*Math.PI/2;M=-u-t*Math.cos(A),b=t*Math.sin(A),T=-t*Math.cos(A),y=R*h}else if(x<=n+r){const R=(x-n)/r;M=-u+R*e,b=t,T=0,y=h+R*d}else{const R=(x-n-r)/n,A=R*Math.PI/2;M=u+t*Math.sin(A),b=t*Math.cos(A),T=t*Math.sin(A),y=h+d+R*h}const _=Math.max(0,Math.min(1,y/f));let S=0;x===0?S=.5/s:x===p&&(S=-.5/s);for(let R=0;R<=s;R++){const A=R/s,L=A*Math.PI*2,N=Math.sin(L),W=Math.cos(L);m.x=-b*W,m.y=M,m.z=b*N,o.push(m.x,m.y,m.z),g.set(-b*W,T,b*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,_)}if(x>0){const R=(x-1)*v;for(let A=0;A<s;A++){const L=R+A,N=R+A+1,W=x*v+A,I=x*v+A+1;a.push(L,N,W),a.push(N,I,W)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class pa extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new k,u=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function x(){const M=new k,b=new k;let T=0;const _=(e-t)/n;for(let S=0;S<=r;S++){const R=[],A=S/r,L=A*(e-t)+t;for(let N=0;N<=s;N++){const W=N/s,I=W*l+o,U=Math.sin(I),G=Math.cos(I);b.x=L*U,b.y=-A*n+g,b.z=L*G,h.push(b.x,b.y,b.z),M.set(U,_,G).normalize(),d.push(M.x,M.y,M.z),f.push(W,1-A),R.push(p++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const A=v[R][S],L=v[R+1][S],N=v[R+1][S+1],W=v[R][S+1];(t>0||R!==0)&&(u.push(A,L,W),T+=3),(e>0||R!==r-1)&&(u.push(L,N,W),T+=3)}c.addGroup(m,T,0),m+=T}function y(M){const b=p,T=new nt,_=new k;let S=0;const R=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;const L=p;for(let N=0;N<=s;N++){const I=N/s*l+o,U=Math.cos(I),G=Math.sin(I);_.x=R*G,_.y=g*A,_.z=R*U,h.push(_.x,_.y,_.z),d.push(0,A,0),T.x=U*.5+.5,T.y=G*.5*A+.5,f.push(T.x,T.y),p++}for(let N=0;N<s;N++){const W=b+N,I=L+N;M===!0?u.push(I,I+1,W):u.push(I+1,I,W),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends ge{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wl extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new k,M=new k,b=new k;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],M),f(e[T+2],b),l(y,M,b,x)}function l(x,y,M,b){const T=b+1,_=[];for(let S=0;S<=T;S++){_[S]=[];const R=x.clone().lerp(M,S/T),A=y.clone().lerp(M,S/T),L=T-S;for(let N=0;N<=L;N++)N===0&&S===T?_[S][N]=R:_[S][N]=R.clone().lerp(A,N/L)}for(let S=0;S<T;S++)for(let R=0;R<2*(T-S)-1;R++){const A=Math.floor(R/2);R%2===0?(d(_[S][A+1]),d(_[S+1][A]),d(_[S][A])):(d(_[S][A+1]),d(_[S+1][A+1]),d(_[S+1][A]))}}function c(x){const y=new k;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const x=new k;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=g(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;a.push(M,1-b)}p(),h()}function h(){for(let x=0;x<a.length;x+=6){const y=a[x+0],M=a[x+2],b=a[x+4],T=Math.max(y,M,b),_=Math.min(y,M,b);T>.9&&_<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),b<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){const x=new k,y=new k,M=new k,b=new k,T=new nt,_=new nt,S=new nt;for(let R=0,A=0;R<r.length;R+=9,A+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),T.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),b.copy(x).add(y).add(M).divideScalar(3);const L=g(b);v(T,A+0,x,L),v(_,A+2,y,L),v(S,A+4,M,L)}}function v(x,y,M,b){b<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.vertices,t.indices,t.radius,t.detail)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new k,s=[],r=[],a=[],o=new k,l=new Se;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Xl extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hp extends Xl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ql(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Yc=new k,Zc=new k,ro=new ql,ao=new ql,oo=new ql;class Vp extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Zc.subVectors(s[0],s[1]).add(s[0]),c=Zc);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Yc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),ro.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,g),ao.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,g),oo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(ro.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ao.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),oo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ro.calc(l),ao.calc(l),oo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Kc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Wp(i,t){const e=1-i;return e*e*t}function Xp(i,t){return 2*(1-i)*i*t}function qp(i,t){return i*i*t}function Qs(i,t,e,n){return Wp(i,t)+Xp(i,e)+qp(i,n)}function Yp(i,t){const e=1-i;return e*e*e*t}function Zp(i,t){const e=1-i;return 3*e*e*i*t}function Kp(i,t){return 3*(1-i)*i*i*t}function Jp(i,t){return i*i*i*t}function js(i,t,e,n,s){return Yp(i,t)+Zp(i,e)+Kp(i,n)+Jp(i,s)}class id extends qn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $p extends qn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y),js(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sd extends qn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qp extends qn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends qn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jp extends qn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y),Qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Kc(o,l.x,c.x,u.x,h.x),Kc(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new nt().fromArray(s))}return this}}var xl=Object.freeze({__proto__:null,ArcCurve:Hp,CatmullRomCurve3:Vp,CubicBezierCurve:id,CubicBezierCurve3:$p,EllipseCurve:Xl,LineCurve:sd,LineCurve3:Qp,QuadraticBezierCurve:rd,QuadraticBezierCurve3:jp,SplineCurve:ad});class tm extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new xl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Jc extends tm{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sd(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rd(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new id(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ad(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Xl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yn extends Jc{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Jc().fromJSON(s))}return this}}function em(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=od(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=am(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let d=e;d<s;d+=e){const f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return lr(r,a,e,o,l,c,0),a}function od(i,t,e,n,s){let r;if(s===xm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$c(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$c(a/n|0,i[a],i[a+1],r);return r&&vs(r,r.next)&&(hr(r),r=r.next),r}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vs(e,e.next)||Le(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&um(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?im(i,n,s,r):nm(i)){t.push(l.i,i.i,c.i),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sm(Bi(i),t),lr(i,t,e,n,s,r,2)):a===2&&rm(i,t,e,n,s,r):lr(Bi(i),t,e,n,s,r,1);break}}}function nm(i){const t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Xs(s,o,r,l,a,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function im(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),v=Math.max(o,l,c),g=Math.max(u,h,d),m=_l(f,p,t,e,n),x=_l(v,g,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Xs(o,u,l,h,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Xs(o,u,l,h,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Xs(o,u,l,h,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Xs(o,u,l,h,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function sm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!vs(n,s)&&cd(n,e,e.next,s)&&cr(n,s)&&cr(s,n)&&(t.push(n.i,e.i,s.i),hr(e),hr(e.next),e=i=s),e=e.next}while(e!==i);return Bi(e)}function rm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pm(a,o)){let l=hd(a,o);a=Bi(a,a.next),l=Bi(l,l.next),lr(a,t,e,n,s,r,0),lr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function am(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=od(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fm(c))}s.sort(om);for(let r=0;r<s.length;r++)e=lm(s[r],e);return e}function om(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lm(i,t){const e=cm(i,t);if(!e)return t;const n=hd(e,i);return Bi(n,n.next),Bi(e,e.next)}function cm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(vs(i,e))return e;do{if(vs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ld(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);cr(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&hm(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function hm(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function um(i,t,e,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dm(s)}function dm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ld(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ld(i,t,e,n,s,r,a,o)}function pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mm(i,t)&&(cr(i,t)&&cr(t,i)&&gm(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||vs(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vs(i,t){return i.x===t.x&&i.y===t.y}function cd(i,t,e,n){const s=Hr(Le(i,t,e)),r=Hr(Le(i,t,n)),a=Hr(Le(e,n,i)),o=Hr(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&Gr(i,e,t)||r===0&&Gr(i,n,t)||a===0&&Gr(e,i,n)||o===0&&Gr(e,t,n))}function Gr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hr(i){return i>0?1:i<0?-1:0}function mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function gm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hd(i,t){const e=vl(i.i,i.x,i.y),n=vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $c(i,t,e,n){const s=vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class _m{static triangulate(t,e,n=2){return em(t,e,n)}}class ti{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ti.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Qc(t),jc(n,t);let a=t.length;e.forEach(Qc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,jc(n,e[l]);const o=_m.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Qc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Pn extends We{constructor(t=new Yn([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:vm;let y,M=!1,b,T,_,S;if(m){y=m.getSpacedPoints(u),M=!0,d=!1;const st=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,st),T=new k,_=new k,S=new k}d||(g=0,f=0,p=0,v=0);const R=o.extractPoints(c);let A=R.shape;const L=R.holes;if(!ti.isClockWise(A)){A=A.reverse();for(let st=0,ht=L.length;st<ht;st++){const pt=L[st];ti.isClockWise(pt)&&(L[st]=pt.reverse())}}function W(st){const pt=10000000000000001e-36;let bt=st[0];for(let _t=1;_t<=st.length;_t++){const Xt=_t%st.length,Dt=st[Xt],jt=Dt.x-bt.x,ne=Dt.y-bt.y,re=jt*jt+ne*ne,B=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(bt.x),Math.abs(bt.y)),Ae=pt*B*B;if(re<=Ae){st.splice(Xt,1),_t--;continue}bt=Dt}}W(A),L.forEach(W);const I=L.length,U=A;for(let st=0;st<I;st++){const ht=L[st];A=A.concat(ht)}function G(st,ht,pt){return ht||de("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ht,pt)}const D=A.length;function F(st,ht,pt){let bt,_t,Xt;const Dt=st.x-ht.x,jt=st.y-ht.y,ne=pt.x-st.x,re=pt.y-st.y,B=Dt*Dt+jt*jt,Ae=Dt*re-jt*ne;if(Math.abs(Ae)>Number.EPSILON){const qt=Math.sqrt(B),Gt=Math.sqrt(ne*ne+re*re),gt=ht.x-jt/qt,xe=ht.y+Dt/qt,zt=pt.x-re/Gt,Bt=pt.y+ne/Gt,P=((zt-gt)*re-(Bt-xe)*ne)/(Dt*re-jt*ne);bt=gt+Dt*P-st.x,_t=xe+jt*P-st.y;const w=bt*bt+_t*_t;if(w<=2)return new nt(bt,_t);Xt=Math.sqrt(w/2)}else{let qt=!1;Dt>Number.EPSILON?ne>Number.EPSILON&&(qt=!0):Dt<-Number.EPSILON?ne<-Number.EPSILON&&(qt=!0):Math.sign(jt)===Math.sign(re)&&(qt=!0),qt?(bt=-jt,_t=Dt,Xt=Math.sqrt(B)):(bt=Dt,_t=jt,Xt=Math.sqrt(B/2))}return new nt(bt/Xt,_t/Xt)}const V=[];for(let st=0,ht=U.length,pt=ht-1,bt=st+1;st<ht;st++,pt++,bt++)pt===ht&&(pt=0),bt===ht&&(bt=0),V[st]=F(U[st],U[pt],U[bt]);const Z=[];let $,ft=V.concat();for(let st=0,ht=I;st<ht;st++){const pt=L[st];$=[];for(let bt=0,_t=pt.length,Xt=_t-1,Dt=bt+1;bt<_t;bt++,Xt++,Dt++)Xt===_t&&(Xt=0),Dt===_t&&(Dt=0),$[bt]=F(pt[bt],pt[Xt],pt[Dt]);Z.push($),ft=ft.concat($)}let It;if(g===0)It=ti.triangulateShape(U,L);else{const st=[],ht=[];for(let pt=0;pt<g;pt++){const bt=pt/g,_t=f*Math.cos(bt*Math.PI/2),Xt=p*Math.sin(bt*Math.PI/2)+v;for(let Dt=0,jt=U.length;Dt<jt;Dt++){const ne=G(U[Dt],V[Dt],Xt);Pt(ne.x,ne.y,-_t),bt===0&&st.push(ne)}for(let Dt=0,jt=I;Dt<jt;Dt++){const ne=L[Dt];$=Z[Dt];const re=[];for(let B=0,Ae=ne.length;B<Ae;B++){const qt=G(ne[B],$[B],Xt);Pt(qt.x,qt.y,-_t),bt===0&&re.push(qt)}bt===0&&ht.push(re)}}It=ti.triangulateShape(st,ht)}const it=It.length,xt=p+v;for(let st=0;st<D;st++){const ht=d?G(A[st],ft[st],xt):A[st];M?(_.copy(b.normals[0]).multiplyScalar(ht.x),T.copy(b.binormals[0]).multiplyScalar(ht.y),S.copy(y[0]).add(_).add(T),Pt(S.x,S.y,S.z)):Pt(ht.x,ht.y,0)}for(let st=1;st<=u;st++)for(let ht=0;ht<D;ht++){const pt=d?G(A[ht],ft[ht],xt):A[ht];M?(_.copy(b.normals[st]).multiplyScalar(pt.x),T.copy(b.binormals[st]).multiplyScalar(pt.y),S.copy(y[st]).add(_).add(T),Pt(S.x,S.y,S.z)):Pt(pt.x,pt.y,h/u*st)}for(let st=g-1;st>=0;st--){const ht=st/g,pt=f*Math.cos(ht*Math.PI/2),bt=p*Math.sin(ht*Math.PI/2)+v;for(let _t=0,Xt=U.length;_t<Xt;_t++){const Dt=G(U[_t],V[_t],bt);Pt(Dt.x,Dt.y,h+pt)}for(let _t=0,Xt=L.length;_t<Xt;_t++){const Dt=L[_t];$=Z[_t];for(let jt=0,ne=Dt.length;jt<ne;jt++){const re=G(Dt[jt],$[jt],bt);M?Pt(re.x,re.y+y[u-1].y,y[u-1].x+pt):Pt(re.x,re.y,h+pt)}}}wt(),Ft();function wt(){const st=s.length/3;if(d){let ht=0,pt=D*ht;for(let bt=0;bt<it;bt++){const _t=It[bt];fe(_t[2]+pt,_t[1]+pt,_t[0]+pt)}ht=u+g*2,pt=D*ht;for(let bt=0;bt<it;bt++){const _t=It[bt];fe(_t[0]+pt,_t[1]+pt,_t[2]+pt)}}else{for(let ht=0;ht<it;ht++){const pt=It[ht];fe(pt[2],pt[1],pt[0])}for(let ht=0;ht<it;ht++){const pt=It[ht];fe(pt[0]+D*u,pt[1]+D*u,pt[2]+D*u)}}n.addGroup(st,s.length/3-st,0)}function Ft(){const st=s.length/3;let ht=0;mt(U,ht),ht+=U.length;for(let pt=0,bt=L.length;pt<bt;pt++){const _t=L[pt];mt(_t,ht),ht+=_t.length}n.addGroup(st,s.length/3-st,1)}function mt(st,ht){let pt=st.length;for(;--pt>=0;){const bt=pt;let _t=pt-1;_t<0&&(_t=st.length-1);for(let Xt=0,Dt=u+g*2;Xt<Dt;Xt++){const jt=D*Xt,ne=D*(Xt+1),re=ht+bt+jt,B=ht+_t+jt,Ae=ht+_t+ne,qt=ht+bt+ne;Lt(re,B,Ae,qt)}}}function Pt(st,ht,pt){l.push(st),l.push(ht),l.push(pt)}function fe(st,ht,pt){Wt(st),Wt(ht),Wt(pt);const bt=s.length/3,_t=x.generateTopUV(n,s,bt-3,bt-2,bt-1);Kt(_t[0]),Kt(_t[1]),Kt(_t[2])}function Lt(st,ht,pt,bt){Wt(st),Wt(ht),Wt(bt),Wt(ht),Wt(pt),Wt(bt);const _t=s.length/3,Xt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Kt(Xt[0]),Kt(Xt[1]),Kt(Xt[3]),Kt(Xt[1]),Kt(Xt[2]),Kt(Xt[3])}function Wt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Kt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xl[s.type]().fromJSON(s)),new Pn(n,t.options)}}const vm={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-h),new nt(d,1-p),new nt(v,1-m)]:[new nt(o,1-l),new nt(u,1-h),new nt(f,1-p),new nt(g,1-m)]}};function Mm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ys extends We{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,h=new k,d=new nt,f=new k,p=new k,v=new k;let g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=e;x++){const y=n+x*u*s,M=Math.sin(y),b=Math.cos(y);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*M,h.y=t[T].y,h.z=t[T].x*b,a.push(h.x,h.y,h.z),d.x=x/e,d.y=T/(t.length-1),o.push(d.x,d.y);const _=l[3*T+0]*M,S=l[3*T+1],R=l[3*T+0]*b;c.push(_,S,R)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const M=y+x*t.length,b=M,T=M+t.length,_=M+t.length+1,S=M+1;r.push(b,T,S),r.push(_,S,T)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.points,t.segments,t.phiStart,t.phiLength)}}class wa extends Wl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wa(t.radius,t.detail)}}class un extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const x=m*d-a;for(let y=0;y<c;y++){const M=y*h-r;p.push(M,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const y=x+c*m,M=x+c*(m+1),b=x+1+c*(m+1),T=x+1+c*m;f.push(y,M,T),f.push(M,b,T)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ni extends We{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new k,p=new nt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const m=r+g/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<s;v++){const g=v*(n+1);for(let m=0;m<n;m++){const x=m+g,y=x,M=x+n+1,b=x+n+2,T=x+1;o.push(y,M,T),o.push(M,b,T)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ea extends We{constructor(t=new Yn([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(a,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const p=d.holes;ti.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const x=p[g];ti.isClockWise(x)===!0&&(p[g]=x.reverse())}const v=ti.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){const x=f[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,m=v.length;g<m;g++){const x=v[g],y=x[0]+h,M=x[1]+h,b=x[2]+h;n.push(y,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Sm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Ea(n,t.curveSegments)}}function Sm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ot extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new k,d=new k,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],y=m/n,M=a+y*o,b=t*Math.cos(M),T=Math.sqrt(t*t-b*b);let _=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const R=S/e,A=s+R*r;h.x=-T*Math.cos(A),h.y=b,h.z=T*Math.sin(A),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(R+_,1-y),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=u[m][x+1],M=u[m][x],b=u[m+1][x],T=u[m+1][x+1];(m!==0||a>0)&&f.push(y,M,T),(m!==n-1||l<Math.PI)&&f.push(M,b,T)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ln extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new k,f=new k,p=new k;for(let v=0;v<=n;v++){const g=a+v/n*o;for(let m=0;m<=s;m++){const x=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,y=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(m,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class ym extends wi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(th(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(th(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ud(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Em={clone:Ms,merge:nn};var bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Am extends ki{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class he extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rm extends he{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Cm extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pm extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lm extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ba extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Im extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const lo=new Se,eh=new k,nh=new k;class dd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vr=new k,Wr=new Ss,Dn=new k;class fd extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vr,Wr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Wr,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Vr,Wr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Wr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new k,ih=new nt,sh=new nt;class Mn extends fd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Dm extends dd{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}}class Nm extends ba{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Yl extends fd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Um extends dd{constructor(){super(new Yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rh extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Um}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Fm extends ba{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const ss=-90,rs=1;class Ml extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(ss,rs,t,e);s.layers=this.layers,this.add(s);const r=new Mn(ss,rs,t,e);r.layers=this.layers,this.add(r);const a=new Mn(ss,rs,t,e);a.layers=this.layers,this.add(a);const o=new Mn(ss,rs,t,e);o.layers=this.layers,this.add(o);const l=new Mn(ss,rs,t,e);l.layers=this.layers,this.add(l);const c=new Mn(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Om extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function ah(i,t,e,n){const s=zm(n);switch(e){case zu:return i*t;case Nl:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case Bu:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Go:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:case Zo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case aa:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(i){switch(i){case gn:case Nu:return{byteLength:1,components:1};case sr:case Uu:case Vn:return{byteLength:2,components:1};case Il:case Dl:return{byteLength:2,components:4};case Hn:case Ll:case Rn:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bm(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,L0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,z0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,dx=`#define TOON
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
}`,fx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Km,begin_vertex:Jm,beginnormal_vertex:$m,bsdfs:Qm,iridescence_fragment:jm,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:_0,envmap_pars_fragment:v0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:y0,fog_pars_vertex:w0,fog_fragment:E0,fog_pars_fragment:b0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:I0,lights_toon_pars_fragment:D0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:z0,lights_fragment_maps:B0,lights_fragment_end:k0,lightprobes_pars_fragment:G0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:K0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:$0,morphinstance_vertex:Q0,morphcolor_vertex:j0,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:dg,opaque_fragment:fg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:vg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:yg,shadowmap_vertex:wg,shadowmask_pars_fragment:Eg,skinbase_vertex:bg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Ig,transmission_fragment:Dg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:zg,background_vert:Bg,background_frag:kg,backgroundCube_vert:Gg,backgroundCube_frag:Hg,cube_vert:Vg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Zg,equirect_vert:Kg,equirect_frag:Jg,linedashed_vert:$g,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:dx,points_vert:fx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:_x},yt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},On={basic:{uniforms:nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:nn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:nn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:nn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new $t(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:nn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:nn([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:nn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:nn([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:nn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:nn([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:nn([yt.common,yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:nn([yt.lights,yt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};On.physical={uniforms:nn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Xr={r:0,b:0,g:0},vx=new Se,md=new Yt;md.set(-1,0,0,0,1,0,0,0,1);function Mx(i,t,e,n,s,r){const a=new $t(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1;const M=f(x);M===null?g(a,o):M&&M.isColor&&(g(M,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,y){const M=f(y);M&&M.isCubeTexture?(c===void 0&&(c=new X(new Wn(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Ms(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=le.getTransfer(M.colorSpace)!==ve,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new X(new un(2,2),new ki({name:"BackgroundMaterial",uniforms:Ms(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,y){x.getRGB(Xr,ud(i)),e.buffers.color.setClear(Xr.r,Xr.g,Xr.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:v,dispose:m}}function Sx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(L,N,W,I,U){let G=!1;const D=h(L,I,W,N);r!==D&&(r=D,c(r.object)),G=f(L,I,W,U),G&&p(L,I,W,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(L,N,W,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,N,W,I){const U=I.wireframe===!0;let G=n[N.id];G===void 0&&(G={},n[N.id]=G);const D=L.isInstancedMesh===!0?L.id:0;let F=G[D];F===void 0&&(F={},G[D]=F);let V=F[W.id];V===void 0&&(V={},F[W.id]=V);let Z=V[U];return Z===void 0&&(Z=d(l()),V[U]=Z),Z}function d(L){const N=[],W=[],I=[];for(let U=0;U<e;U++)N[U]=0,W[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,N,W,I){const U=r.attributes,G=N.attributes;let D=0;const F=W.getAttributes();for(const V in F)if(F[V].location>=0){const $=U[V];let ft=G[V];if(ft===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor)),$===void 0||$.attribute!==ft||ft&&$.data!==ft.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function p(L,N,W,I){const U={},G=N.attributes;let D=0;const F=W.getAttributes();for(const V in F)if(F[V].location>=0){let $=G[V];$===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&($=L.instanceColor));const ft={};ft.attribute=$,$&&$.data&&(ft.data=$.data),U[V]=ft,D++}r.attributes=U,r.attributesNum=D,r.index=I}function v(){const L=r.newAttributes;for(let N=0,W=L.length;N<W;N++)L[N]=0}function g(L){m(L,0)}function m(L,N){const W=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;W[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),U[L]!==N&&(i.vertexAttribDivisor(L,N),U[L]=N)}function x(){const L=r.newAttributes,N=r.enabledAttributes;for(let W=0,I=N.length;W<I;W++)N[W]!==L[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function y(L,N,W,I,U,G,D){D===!0?i.vertexAttribIPointer(L,N,W,U,G):i.vertexAttribPointer(L,N,W,I,U,G)}function M(L,N,W,I){v();const U=I.attributes,G=W.getAttributes(),D=N.defaultAttributeValues;for(const F in G){const V=G[F];if(V.location>=0){let Z=U[F];if(Z===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){const $=Z.normalized,ft=Z.itemSize,It=t.get(Z);if(It===void 0)continue;const it=It.buffer,xt=It.type,wt=It.bytesPerElement,Ft=xt===i.INT||xt===i.UNSIGNED_INT||Z.gpuType===Ll;if(Z.isInterleavedBufferAttribute){const mt=Z.data,Pt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,fe=Z.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)g(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Lt=0;Lt<V.locationSize;Lt++)y(V.location+Lt,ft/V.locationSize,xt,$,Pt*wt,(fe+ft/V.locationSize*Lt)*wt,Ft)}else{if(Z.isInstancedBufferAttribute){for(let mt=0;mt<V.locationSize;mt++)m(V.location+mt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<V.locationSize;mt++)g(V.location+mt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let mt=0;mt<V.locationSize;mt++)y(V.location+mt,ft/V.locationSize,xt,$,ft*wt,ft/V.locationSize*mt*wt,Ft)}}else if(D!==void 0){const $=D[F];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(V.location,$);break;case 3:i.vertexAttrib3fv(V.location,$);break;case 4:i.vertexAttrib4fv(V.location,$);break;default:i.vertexAttrib1fv(V.location,$)}}}}x()}function b(){R();for(const L in n){const N=n[L];for(const W in N){const I=N[W];for(const U in I){const G=I[U];for(const D in G)u(G[D].object),delete G[D];delete I[U]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;const N=n[L.id];for(const W in N){const I=N[W];for(const U in I){const G=I[U];for(const D in G)u(G[D].object),delete G[D];delete I[U]}}delete n[L.id]}function _(L){for(const N in n){const W=n[N];for(const I in W){const U=W[I];if(U[L.id]===void 0)continue;const G=U[L.id];for(const D in G)u(G[D].object),delete G[D];delete U[L.id]}}}function S(L){for(const N in n){const W=n[N],I=L.isInstancedMesh===!0?L.id:0,U=W[I];if(U!==void 0){for(const G in U){const D=U[G];for(const F in D)u(D[F].object),delete D[F];delete U[G]}delete W[I],Object.keys(W).length===0&&delete n[N]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function yx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==gn&&_!==Rn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:T}}function Ex(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new xi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{const x=r?0:n,y=x*4;let M=m.clippingState||null;l.value=M,M=u(p,d,y,f);for(let b=0;b!==y;++b)M[b]=e[b];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=f;y!==v;++y,M+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class Zl extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new td(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ls});r.uniforms.tEquirect.value=e;const a=new X(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=cn),new Ml(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const oh=256,bx=3,Tx=20,gd=256,xd=16,Ax=3,Rx=new k,Cx=new $t;class ur{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ml(1,10,null),this._boxMesh=new X(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Rx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Cx));const g=new Ml(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(oh,Xu(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===nr?this._setSize(t.image.length===0?oh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=lh(t,!1,!1),n=Math.log2(t)-bx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gs||t.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ch()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Px(),this._integrationMaterial=Lx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xd);for(let a=0;a<=n;a++){const o=ur.lodToRoughness(a,n);if(a>n-Ax)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ix());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function lh(i,t,e){return new Zl(i,{minFilter:Mi,generateMipmaps:t,type:Vn,colorSpace:ca,depthBuffer:e})}function fr(i,t,e){return new ki({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:ln,blending:ls,depthTest:!1,depthWrite:!1})}function Px(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function Lx(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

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
	`)}function Ix(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tx}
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
	`)}function ch(){return fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hh(){return fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Na||f===Ua)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new Zl(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Na||f===Ua,v=f===gs||f===nr;if(p||v){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ur(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new ur(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Na?d.mapping=gs:f===Ua&&(d.mapping=nr),d}function l(d){let f=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Nx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ux(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){const v=p.attributes;for(const g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,y=g.count>=65535?$u:Ju,M=new y(Math.ceil(x/3)*6,1),b=M.array;if(v!==null){const _=v.array;m=v.version;for(let S=0,R=0;S<x;S+=3){const A=_[S+0],L=_[S+1],N=_[S+2];b[R++]=A,b[R++]=L,b[R++]=L,b[R++]=N,b[R++]=N,b[R++]=A}}else{m=g.version;for(let _=0,S=0;_<x;_+=3){const R=_+0,A=_+1,L=_+2;b[S++]=R,b[S++]=A,b[S++]=A,b[S++]=L,b[S++]=L,b[S++]=R}}M.version=m;const T=r.get(p);T&&t.remove(T),r.set(p,M)}function d(p){const v=r.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Fx(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ox(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,t,e){const n=new WeakMap,s=new Pe;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let A=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var f=A;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let b=o.attributes.position.count*M,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const _=new Float32Array(b*T*4*h),S=new qu(_,b,T,h);S.type=Rn,S.needsUpdate=!0;const R=M*4;for(let L=0;L<h;L++){const N=m[L],W=x[L],I=y[L],U=b*T*4*L;for(let G=0;G<N.count;G++){const D=G*R;p===!0&&(s.fromBufferAttribute(N,G),_[U+D+0]=s.x,_[U+D+1]=s.y,_[U+D+2]=s.z,_[U+D+3]=0),v===!0&&(s.fromBufferAttribute(W,G),_[U+D+4]=s.x,_[U+D+5]=s.y,_[U+D+6]=s.z,_[U+D+7]=0),g===!0&&(s.fromBufferAttribute(I,G),_[U+D+8]=s.x,_[U+D+9]=s.y,_[U+D+10]=s.z,_[U+D+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:S,size:new nt(b,T)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bx(i,t,e,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const kx={[Au]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Iu]:"NEUTRAL_TONE_MAPPING",[Pu]:"CUSTOM_TONE_MAPPING"};function Gx(i,t,e,n,s,r){const a=new kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new We;u.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new se([0,2,0,0,2,0],2));const h=new Am({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new X(u,h),f=new Yl(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,x=null,y=[],M=!1;this.setSize=function(b,T){a.setSize(b,T),o!==null&&o.setSize(b,T),l!==null&&l.setSize(b,T);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const T=a.width,_=a.height;y.length>0&&o===null&&(o=new kn(T,_,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new kn(T,_,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new _s(T,_),r===!0&&(c.format=Si,c.type=xs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const A=y[R];A.setSize&&A.setSize(T,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,T){if(g||b.toneMapping===ni&&y.length===0)return!1;if(x=T,T!==null){const _=T.width,S=T.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(b,T){b.toneMapping=m,g=!0;let _=a,S=o;for(let R=0;R<y.length;R++){const A=y[R];A.enabled!==!1&&(A.render(b,S,_,T),A.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,h.defines={},le.getTransfer(p)===ve&&(h.defines.SRGB_TRANSFER="");const R=kx[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const _d=new Qe,vd=new _s(1,1),Md=new ed(1),Sd=new qu,yd=new yp,wd=new td,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function ws(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ta(i,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function qx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),ke(e,n)}}function Yx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),ke(e,n)}}function Zx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),ke(e,n)}}function Kx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function $x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function jx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function e_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Aa(i){return i.version===0&&(i.compareFunction=Hu,i.needsUpdate=!0),i}function i_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Aa(vd):r=_d,e.setTexture2D(t||r,s)}function s_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function r_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Aa(Md):r=wd,e.setTextureCube(t||r,s)}function a_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function o_(i){switch(i){case 5126:return Hx;case 35664:return Vx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return Kx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return Qx;case 5125:return jx;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(i,t){i.uniform1fv(this.addr,t)}function c_(i,t){const e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function h_(i,t){const e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function u_(i,t){const e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function d_(i,t){const e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f_(i,t){const e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p_(i,t){const e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m_(i,t){i.uniform1iv(this.addr,t)}function g_(i,t){i.uniform2iv(this.addr,t)}function x_(i,t){i.uniform3iv(this.addr,t)}function __(i,t){i.uniform4iv(this.addr,t)}function v_(i,t){i.uniform1uiv(this.addr,t)}function M_(i,t){i.uniform2uiv(this.addr,t)}function S_(i,t){i.uniform3uiv(this.addr,t)}function y_(i,t){i.uniform4uiv(this.addr,t)}function w_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Aa(vd):a=_d;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function E_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yd,r[a])}function b_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Aa(Md):a=wd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function T_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function A_(i){switch(i){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return v_;case 36294:return M_;case 36295:return S_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return T_}}class R_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}}class C_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}}class P_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const co=/(\w+)(\])?(\[|\.)?/g;function gh(i,t){i.seq.push(t),i.map[t.id]=t}function L_(i,t,e){const n=i.name,s=n.length;for(co.lastIndex=0;;){const r=co.exec(n),a=co.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gh(e,c===void 0?new R_(o,i,t):new C_(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new P_(o),gh(e,h)),e=h}}}class sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);L_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function xh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const I_=37297;let D_=0;function N_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const _h=new Yt;function U_(i){le._getMatrix(_h,le.workingColorSpace,i);const t=`mat3( ${_h.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(t),o)}else return r}function F_(i,t){const e=U_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const O_={[Au]:"Linear",[Ru]:"Reinhard",[Cu]:"Cineon",[Pl]:"ACESFilmic",[Lu]:"AgX",[Iu]:"Neutral",[Pu]:"Custom"};function z_(i,t){const e=O_[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qr=new k;function B_(){le.getLuminanceCoefficients(qr);const i=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function G_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qs(i){return i!==""}function Mh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(V_,W_)}function W_(i,t){const e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sl(e)}const X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Y_={[Zs]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const K_={[nr]:"ENVMAP_MODE_REFRACTION"};function J_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $_={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function Q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function j_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=J_(e),h=Q_(e),d=k_(e),f=G_(r),p=s.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qs).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qs).join(`
`),g.length>0&&(g+=`
`)):(v=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),g=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?te.tonemapping_pars_fragment:"",e.toneMapping!==ni?z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),B_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=Sl(a),a=Mh(a,e),a=Sh(a,e),o=Sl(o),o=Mh(o,e),o=Sh(o,e),a=yh(a),o=yh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+v+a,y=m+g+o,M=xh(s,s.VERTEX_SHADER,x),b=xh(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(A){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(b)||"",I=L.trim(),U=N.trim(),G=W.trim();let D=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{const V=vh(s,M,"vertex"),Z=vh(s,b,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+V+`
`+Z)}else I!==""?Vt("WebGLProgram: Program Info Log:",I):(U===""||G==="")&&(F=!1);F&&(A.diagnostics={runnable:D,programLog:I,vertexShader:{log:U,prefix:v},fragmentShader:{log:G,prefix:g}})}s.deleteShader(M),s.deleteShader(b),_=new sa(s,p),S=H_(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,I_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let tv=0;class ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new nv(t),e.set(t,n)),n}}class nv{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}}function iv(i){return i===Oi||i===aa||i===oa}function sv(i,t,e,n,s,r){const a=new Yu,o=new ev,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,R,A,L,N){const W=A.fog,I=L.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||U,G),F=d[_.type];let V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=Z!==void 0?Z.length:0;let ft=0;I.morphAttributes.position!==void 0&&(ft=1),I.morphAttributes.normal!==void 0&&(ft=2),I.morphAttributes.color!==void 0&&(ft=3);let It,it,xt,wt;if(F){const St=On[F];It=St.vertexShader,it=St.fragmentShader}else{It=_.vertexShader,it=_.fragmentShader;const St=o.getVertexShaderStage(_),_e=o.getFragmentShaderStage(_);o.update(_,St,_e),xt=St.id,wt=_e.id}const Ft=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,fe=L.isBatchedMesh===!0,Lt=!!_.map,Wt=!!_.matcap,Kt=!!D,st=Kt&&D.isPMREMTexture===!0,ht=!!_.aoMap,pt=!!_.lightMap,bt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,Xt=!!_.displacementMap,Dt=!!_.emissiveMap,jt=!!_.metalnessMap,ne=!!_.roughnessMap,re=_.anisotropy>0,B=_.clearcoat>0,Ae=_.diffuseRoughness>0,qt=_.dispersion>0,Gt=_.retroreflectivity>0,gt=_.iridescence>0,xe=_.sheen>0,zt=_.transmission>0,Bt=re&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,w=B&&!!_.clearcoatNormalMap,O=B&&!!_.clearcoatRoughnessMap,et=Ae&&!!_.diffuseRoughnessMap,Q=gt&&!!_.iridescenceMap,rt=gt&&!!_.iridescenceThicknessMap,ot=xe&&!!_.sheenColorMap,K=xe&&!!_.sheenRoughnessMap,j=!!_.specularMap,lt=!!_.specularColorMap,C=!!_.specularIntensityMap,H=zt&&!!_.transmissionMap,J=zt&&!!_.thicknessMap,ct=!!_.gradientMap,at=!!_.alphaMap,ut=_.alphaTest>0,Nt=!!_.alphaHash,Jt=!!_.extensions;let dt=ni;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(dt=i.toneMapping);const kt=st?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Qt={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:it,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:fe,batchingColor:fe&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:Wt,envMap:Kt,envMapMode:Kt&&D.mapping,envMapPMREM:st,envMapMaxLod:st?kt.length-1:null,envMapSize:st?kt[0].width:null,aoMap:ht,lightMap:pt,bumpMap:bt,normalMap:_t,displacementMap:Xt,emissiveMap:Dt,normalMapObjectSpace:_t&&_.normalMapType===Xf,normalMapTangentSpace:_t&&_.normalMapType===la,packedNormalMap:_t&&_.normalMapType===la&&iv(_.normalMap.format),metalnessMap:jt,roughnessMap:ne,anisotropy:re,anisotropyMap:Bt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:O,diffuseRoughness:Ae,diffuseRoughnessMap:et,dispersion:qt,retroreflection:Gt,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:xe,sheenColorMap:ot,sheenRoughnessMap:K,specularMap:j,specularColorMap:lt,specularIntensityMap:C,transmission:zt,transmissionMap:H,thicknessMap:J,gradientMap:ct,opaque:_.transparent===!1&&_.blending===Ks&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:ut,alphaHash:Nt,combine:_.combine,mapUv:Lt&&f(_.map.channel),aoMapUv:ht&&f(_.aoMap.channel),lightMapUv:pt&&f(_.lightMap.channel),bumpMapUv:bt&&f(_.bumpMap.channel),normalMapUv:_t&&f(_.normalMap.channel),displacementMapUv:Xt&&f(_.displacementMap.channel),emissiveMapUv:Dt&&f(_.emissiveMap.channel),metalnessMapUv:jt&&f(_.metalnessMap.channel),roughnessMapUv:ne&&f(_.roughnessMap.channel),anisotropyMapUv:Bt&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:lt&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:H&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:at&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(_t||re),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Lt||at),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ft,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Sn,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const S=d[_.type];let R;if(S){const A=On[S];R=Em.clone(A.uniforms)}else R=_.uniforms;return R}function y(_,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new j_(i,S,_,s),c.push(R),u.set(S,R)),R}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:T}}function rv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function l(d,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);const y=o(d,f,p,v,g,m);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(d,f,p,v,g,m){const x=o(d,f,p,v,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,f){e.length>1&&e.sort(d||av),n.length>1&&n.sort(f||Eh),s.length>1&&s.sort(f||Eh)}function h(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function ov(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new bh,i.set(n,[a])):s>=r.length?(a=new bh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function cv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dv(i){const t=new lv,e=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new Se,a=new Se;function o(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,y=0,M=0,b=0,T=0,_=0,S=0,R=0,A=0;c.sort(uv);for(let N=0,W=c.length;N<W;N++){const I=c[N],U=I.color,G=I.intensity,D=I.distance;let F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Oi?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*G,h+=U.g*G,d+=U.b*G;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],G);A++}else if(I.isSunLight){const V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=F;const ft=Z.getViewportCount();for(let It=0;It<ft;It++)n.sunShadowMatrix[v+It]=Z.getMatrix(It),n.sunShadowCascade[v+It]=Z._cascadeData[It];v+=ft,p++}n.sun[f]=V,f++}else if(I.isDirectionalLight){const V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=I.shadow.matrix,b++}n.directional[g]=V,g++}else if(I.isSpotLight){const V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(U).multiplyScalar(G),V.distance=D,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[x]=V;const Z=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,Z.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[x]=Z.matrix,I.castShadow){const $=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=F,_++}x++}else if(I.isRectAreaLight){const V=t.get(I);V.color.copy(U).multiplyScalar(G),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=V,y++}else if(I.isPointLight){const V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){const Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=V,m++}else if(I.isHemisphereLight){const V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(G),V.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[M]=V,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==y||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=x,L.rectAreaLength=y,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=A,n.version=hv++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,g=0;const m=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const b=n.sun[h];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(M.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Th(i){const t=new dv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Th(i),t.set(s,[o])):r>=a.length?(o=new Th(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],xv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ah=new Se,zs=new k,ho=new k;function _v(i,t,e){let n=new or;const s=new nt,r=new nt,a=new Pe,o=new Pm,l=new Lm,c={},u=e.maxTextureSize,h={[Fi]:ln,[ln]:Fi,[Sn]:Sn},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new We;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new X(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let m=this.type;this.render=function(T,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===yf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ls),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const W=m!==this.type;W&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=T.length;I<U;I++){const G=T[I],D=G.shadow;if(D===void 0){Vt("WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const F=D.getFrameExtents();s.multiply(F),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,D.mapSize.y=r.y));const V=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=V,D.map===null||W===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ws){if(G.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new kn(s.x,s.y,{format:Oi,type:Vn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),D.map.texture.name=G.name+".shadowMap",D.map.depthTexture=new _s(s.x,s.y,Rn),D.map.depthTexture.name=G.name+".shadowMapDepth",D.map.depthTexture.format=yi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qe,D.map.depthTexture.magFilter=qe}else G.isPointLight?(D.map=new Zl(s.x),D.map.depthTexture=new ed(s.x,Hn)):(D.map=new kn(s.x,s.y),D.map.depthTexture=new _s(s.x,s.y,Hn)),D.map.depthTexture.name=G.name+".shadowMap",D.map.depthTexture.format=yi,this.type===Zs?(D.map.depthTexture.compareFunction=V?Gu:ku,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qe,D.map.depthTexture.magFilter=qe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);const Z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();G.isPointLight!==!0&&D.updateMatrices(G,S);const $=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let ft=0;ft<Z;ft++){const It=D.getCamera(ft);if(G.isPointLight){const it=D.camera,xt=D.matrix,wt=G.distance||it.far;wt!==it.far&&(it.far=wt,it.updateProjectionMatrix()),zs.setFromMatrixPosition(G.matrixWorld),it.position.copy(zs),ho.copy(it.position),ho.add(gv[ft]),it.up.copy(xv[ft]),it.lookAt(ho),it.updateMatrixWorld(),xt.makeTranslation(-zs.x,-zs.y,-zs.z),Ah.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Ah,it.coordinateSystem,it.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(D.map),i.clear());const it=D.getViewport(ft);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),N.viewport(a)}n=D.getFrustum(ft),M(_,S,It,G,$,this.type)}D.isPointLightShadow!==!0&&this.type===Ws&&x(D,S),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,L)};function x(T,_){const S=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new kn(s.x,s.y,{format:Oi,type:Vn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,S,f,v,null)}function y(T,_,S,R){let A=null;const L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=A.uuid,W=_.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let U=I[W];U===void 0&&(U=A.clone(),I[W]=U,_.addEventListener("dispose",b)),A=U}if(A.visible=_.visible,A.wireframe=_.wireframe,R===Ws?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:h[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=i.properties.get(A);N.light=S}return A}function M(T,_,S,R,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Ws)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const I=t.update(T),U=T.material;if(Array.isArray(U)){const G=I.groups;for(let D=0,F=G.length;D<F;D++){const V=G[D],Z=U[V.materialIndex];if(Z&&Z.visible){const $=y(T,Z,R,L);T.onBeforeShadow(i,T,_,S,I,$,V),i.renderBufferDirect(S,null,I,$,T,V),T.onAfterShadow(i,T,_,S,I,$,V)}}}else if(U.visible){const G=y(T,U,R,L);T.onBeforeShadow(i,T,_,S,I,G,null),i.renderBufferDirect(S,null,I,G,T,null),T.onAfterShadow(i,T,_,S,I,G,null)}}const W=T.children;for(let I=0,U=W.length;I<U;I++)M(W[I],_,S,R,A,L)}function b(T){T.target.removeEventListener("dispose",b);for(const S in c){const R=c[S],A=T.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function vv(i,t){function e(){let C=!1;const H=new Pe;let J=null;const ct=new Pe(0,0,0,0);return{setMask:function(at){J!==at&&!C&&(i.colorMask(at,at,at,at),J=at)},setLocked:function(at){C=at},setClear:function(at,ut,Nt,Jt,dt){dt===!0&&(at*=Jt,ut*=Jt,Nt*=Jt),H.set(at,ut,Nt,Jt),ct.equals(H)===!1&&(i.clearColor(at,ut,Nt,Jt),ct.copy(H))},reset:function(){C=!1,J=null,ct.set(-1,0,0,0)}}}function n(){let C=!1,H=!1,J=null,ct=null,at=null;return{setReversed:function(ut){if(H!==ut){const Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),H=ut;const Jt=at;at=null,this.setClear(Jt)}},getReversed:function(){return H},setTest:function(ut){ut?mt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(ut){J!==ut&&!C&&(i.depthMask(ut),J=ut)},setFunc:function(ut){if(H&&(ut=ep[ut]),ct!==ut){switch(ut){case Do:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=ut}},setLocked:function(ut){C=ut},setClear:function(ut){at!==ut&&(at=ut,H&&(ut=1-ut),i.clearDepth(ut))},reset:function(){C=!1,J=null,ct=null,at=null,H=!1}}}function s(){let C=!1,H=null,J=null,ct=null,at=null,ut=null,Nt=null,Jt=null,dt=null;return{setTest:function(kt){C||(kt?mt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(kt){H!==kt&&!C&&(i.stencilMask(kt),H=kt)},setFunc:function(kt,Qt,St){(J!==kt||ct!==Qt||at!==St)&&(i.stencilFunc(kt,Qt,St),J=kt,ct=Qt,at=St)},setOp:function(kt,Qt,St){(ut!==kt||Nt!==Qt||Jt!==St)&&(i.stencilOp(kt,Qt,St),ut=kt,Nt=Qt,Jt=St)},setLocked:function(kt){C=kt},setClear:function(kt){dt!==kt&&(i.clearStencil(kt),dt=kt)},reset:function(){C=!1,H=null,J=null,ct=null,at=null,ut=null,Nt=null,Jt=null,dt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,b=null,T=null,_=null,S=new $t(0,0,0),R=0,A=!1,L=null,N=null,W=null,I=null,U=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,F=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=F>=2);let Z=null,$={};const ft=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),it=new Pe().fromArray(ft),xt=new Pe().fromArray(It);function wt(C,H,J,ct){const at=new Uint8Array(4),ut=i.createTexture();i.bindTexture(C,ut),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<J;Nt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(H+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ut}const Ft={};Ft[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(er),bt(!1),_t(_c),mt(i.CULL_FACE),ht(ls);function mt(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Pt(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function fe(C,H){return d[C]!==H?(i.bindFramebuffer(C,H),d[C]=H,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=H),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=H),!0):!1}function Lt(C,H){let J=p,ct=!1;if(C){J=f.get(H),J===void 0&&(J=[],f.set(H,J));const at=C.textures;if(J.length!==at.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=at.length;ut<Nt;ut++)J[ut]=i.COLOR_ATTACHMENT0+ut;J.length=at.length,ct=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ct=!0);ct&&i.drawBuffers(J)}function Wt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}const Kt={[os]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};Kt[Tf]=i.MIN,Kt[Af]=i.MAX;const st={[Rf]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[bu]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[Tu]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(C,H,J,ct,at,ut,Nt,Jt,dt,kt){if(C===ls){g===!0&&(Pt(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),C!==wf){if(C!==m||kt!==A){if((x!==os||b!==os)&&(i.blendEquation(i.FUNC_ADD),x=os,b=os),kt)switch(C){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",C);break}else switch(C){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",C);break}y=null,M=null,T=null,_=null,S.set(0,0,0),R=0,m=C,A=kt}return}at=at||H,ut=ut||J,Nt=Nt||ct,(H!==x||at!==b)&&(i.blendEquationSeparate(Kt[H],Kt[at]),x=H,b=at),(J!==y||ct!==M||ut!==T||Nt!==_)&&(i.blendFuncSeparate(st[J],st[ct],st[ut],st[Nt]),y=J,M=ct,T=ut,_=Nt),(Jt.equals(S)===!1||dt!==R)&&(i.blendColor(Jt.r,Jt.g,Jt.b,dt),S.copy(Jt),R=dt),m=C,A=!1}function pt(C,H){C.side===Sn?Pt(i.CULL_FACE):mt(i.CULL_FACE);let J=C.side===ln;H&&(J=!J),bt(J),C.blending===Ks&&C.transparent===!1?ht(ls):ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const ct=C.stencilWrite;o.setTest(ct),ct&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Dt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function _t(C){C!==Mf?(mt(i.CULL_FACE),C!==N&&(C===_c?i.cullFace(i.BACK):C===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),N=C}function Xt(C){C!==W&&(D&&i.lineWidth(C),W=C)}function Dt(C,H,J){C?(mt(i.POLYGON_OFFSET_FILL),(I!==H||U!==J)&&(I=H,U=J,a.getReversed()&&(H=-H,J=-J),i.polygonOffset(H,J))):Pt(i.POLYGON_OFFSET_FILL)}function jt(C){C?mt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function ne(C){C===void 0&&(C=i.TEXTURE0+G-1),Z!==C&&(i.activeTexture(C),Z=C)}function re(C,H,J){J===void 0&&(Z===null?J=i.TEXTURE0+G-1:J=Z);let ct=$[J];ct===void 0&&(ct={type:void 0,texture:void 0},$[J]=ct),(ct.type!==C||ct.texture!==H)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(C,H||Ft[C]),ct.type=C,ct.texture=H)}function B(){const C=$[Z];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(C){de("WebGLState:",C)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(C){de("WebGLState:",C)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(C){de("WebGLState:",C)}}function gt(){try{i.texSubImage3D(...arguments)}catch(C){de("WebGLState:",C)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(C){de("WebGLState:",C)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){de("WebGLState:",C)}}function Bt(){try{i.texStorage2D(...arguments)}catch(C){de("WebGLState:",C)}}function P(){try{i.texStorage3D(...arguments)}catch(C){de("WebGLState:",C)}}function w(){try{i.texImage2D(...arguments)}catch(C){de("WebGLState:",C)}}function O(){try{i.texImage3D(...arguments)}catch(C){de("WebGLState:",C)}}function et(C){return h[C]!==void 0?h[C]:i.getParameter(C)}function Q(C,H){h[C]!==H&&(i.pixelStorei(C,H),h[C]=H)}function rt(C){it.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),it.copy(C))}function ot(C){xt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),xt.copy(C))}function K(C,H){let J=c.get(H);J===void 0&&(J=new WeakMap,c.set(H,J));let ct=J.get(C);ct===void 0&&(ct=i.getUniformBlockIndex(H,C.name),i.uniformBlockBinding(H,ct,ct),J.set(C,ct))}function j(C,H,J){const at=c.get(H).get(C);l[at]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,J),l[at]=J)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,$={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,b=null,T=null,_=null,S=new $t(0,0,0),R=0,A=!1,L=null,N=null,W=null,I=null,U=null,it.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Pt,bindFramebuffer:fe,drawBuffers:Lt,useProgram:Wt,setBlending:ht,setMaterial:pt,setFlipSided:bt,setCullFace:_t,setLineWidth:Xt,setPolygonOffset:Dt,setScissorTest:jt,activeTexture:ne,bindTexture:re,unbindTexture:B,compressedTexImage2D:Ae,compressedTexImage3D:qt,texImage2D:w,texImage3D:O,pixelStorei:Q,getParameter:et,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Bt,texStorage3D:P,texSubImage2D:Gt,texSubImage3D:gt,compressedTexSubImage2D:xe,compressedTexSubImage3D:zt,scissor:rt,viewport:ot,reset:lt}}function Mv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,h=new Set;let d;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return g?new OffscreenCanvas(P,w):ua("canvas")}function x(P,w,O){let et=1;const Q=Bt(P);if((Q.width>O||Q.height>O)&&(et=O/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const rt=Math.floor(et*Q.width),ot=Math.floor(et*Q.height);d===void 0&&(d=m(rt,ot));const K=w?m(rt,ot):d;return K.width=rt,K.height=ot,K.getContext("2d").drawImage(P,0,0,rt,ot),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+rt+"x"+ot+")."),K}else return"data"in P&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function y(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,w,O,et,Q,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot;et&&(ot=t.get("EXT_texture_norm16"),ot||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8),O===i.UNSIGNED_SHORT&&ot&&(K=ot.R16_EXT),O===i.SHORT&&ot&&(K=ot.R16_SNORM_EXT)),w===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),w===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8),O===i.UNSIGNED_SHORT&&ot&&(K=ot.RG16_EXT),O===i.SHORT&&ot&&(K=ot.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(O===i.UNSIGNED_SHORT&&ot&&(K=ot.RGB16_EXT),O===i.SHORT&&ot&&(K=ot.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){const j=rt?ha:le.getTransfer(Q);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=j===ve?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ot&&(K=ot.RGBA16_EXT),O===i.SHORT&&ot&&(K=ot.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,w){let O;return P?w===null||w===Hn||w===xs?O=i.DEPTH24_STENCIL8:w===Rn?O=i.DEPTH32F_STENCIL8:w===sr&&(O=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===xs?O=i.DEPTH_COMPONENT24:w===Rn?O=i.DEPTH_COMPONENT32F:w===sr&&(O=i.DEPTH_COMPONENT16),O}function S(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){const w=new WeakRef(P);n.get(P).__ref=w,p.add(w),v.register(P,w,w)}function A(P){const w=n.get(P).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function L(P){W(P.target)}function N(P){I(P.target)}function W(P){P.removeEventListener("dispose",L),A(P),G(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function I(P){P.removeEventListener("dispose",N),A(P),F(P)}function U(){for(const P of p){const w=P.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):W(w))}p.clear(),h.clear()}function G(P){const w=n.get(P);if(w.__webglInit===void 0)return;const O=P.source,et=f.get(O);if(et){const Q=et[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(P),Object.keys(et).length===0&&f.delete(O)}n.remove(P)}function D(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const O=P.source,et=f.get(O);delete et[w.__cacheKey],a.memory.textures--}function F(P){const w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();const O=P.depthTexture;if(O&&O.renderTarget===P&&W(O),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let rt=0;rt<w.__webglFramebuffer[Q].length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[Q][rt]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const et=P.textures;for(let Q=0,rt=et.length;Q<rt;Q++){const ot=n.get(et[Q]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(P)}let V=0;function Z(){V=0}function $(){return V}function ft(P){V=P}function It(){const P=V;return P>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function it(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function xt(P,w){const O=n.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){const et=P.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(O,P,w);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+w)}function wt(P,w){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){pt(O,P,w);return}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+w)}function Ft(P,w){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){pt(O,P,w);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+w)}function mt(P,w){const O=n.get(P);if(P.version>0&&O.__version!==P.version){bt(O,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+w)}const Pt={[ir]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},fe={[qe]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Lt={[Yf]:i.NEVER,[Hu]:i.ALWAYS,[Zf]:i.LESS,[ku]:i.LEQUAL,[Kf]:i.EQUAL,[Gu]:i.GEQUAL,[Jf]:i.GREATER,[$f]:i.NOTEQUAL};function Wt(P,w){if(w.type===Rn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===Fa||w.magFilter===vr||w.magFilter===Mi||w.minFilter===cn||w.minFilter===Fa||w.minFilter===vr||w.minFilter===Mi)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Pt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Pt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Pt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==vr&&w.minFilter!==Mi||w.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(P,w){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),R(w));const et=w.source;let Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));const rt=it(w);if(rt!==P.__cacheKey){Q[rt]===void 0&&(Q[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[rt].usedTimes++;const ot=Q[P.__cacheKey];ot!==void 0&&(Q[P.__cacheKey].usedTimes--,ot.usedTimes===0&&D(w)),P.__cacheKey=rt,P.__webglTexture=Q[rt].texture}return O}function st(P,w,O){return Math.floor(Math.floor(P/O)/w)}function ht(P,w,O,et){const rt=P.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,O,et,w.data);else{rt.sort((C,H)=>C.start-H.start);let ot=0;for(let C=1;C<rt.length;C++){const H=rt[ot],J=rt[C],ct=H.start+H.count,at=st(J.start,w.width,4),ut=st(H.start,w.width,4);J.start<=ct+1&&at===ut&&st(J.start+J.count-1,w.width,4)===at?H.count=Math.max(H.count,J.start+J.count-H.start):(++ot,rt[ot]=J)}rt.length=ot+1;const K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let C=0,H=rt.length;C<H;C++){const J=rt[C],ct=Math.floor(J.start/4),at=Math.ceil(J.count/4),ut=ct%w.width,Nt=Math.floor(ct/w.width),Jt=at,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,ut,Nt,Jt,dt,O,et,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function pt(P,w,O){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);const Q=Kt(P,w),rt=w.source;e.bindTexture(et,P.__webglTexture,i.TEXTURE0+O);const ot=n.get(rt);if(rt.version!==ot.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const dt=le.getPrimaries(le.workingColorSpace),kt=w.colorSpace===vi?null:le.getPrimaries(w.colorSpace),Qt=w.colorSpace===vi||dt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=x(w.image,!1,s.maxTextureSize);j=zt(w,j);const lt=r.convert(w.format,w.colorSpace),C=r.convert(w.type);let H=T(w.internalFormat,lt,C,w.normalized,w.colorSpace,w.isVideoTexture);Wt(et,w);let J;const ct=w.mipmaps,at=w.isVideoTexture!==!0,ut=ot.__version===void 0||Q===!0,Nt=rt.dataReady,Jt=S(w,j);if(w.isDepthTexture)H=_(w.format===Si,w.type),ut&&(at?e.texStorage2D(i.TEXTURE_2D,1,H,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,H,j.width,j.height,0,lt,C,null));else if(w.isDataTexture)if(ct.length>0){at&&ut&&e.texStorage2D(i.TEXTURE_2D,Jt,H,ct[0].width,ct[0].height);for(let dt=0,kt=ct.length;dt<kt;dt++)J=ct[dt],at?Nt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,J.width,J.height,lt,C,J.data):e.texImage2D(i.TEXTURE_2D,dt,H,J.width,J.height,0,lt,C,J.data);w.generateMipmaps=!1}else at?(ut&&e.texStorage2D(i.TEXTURE_2D,Jt,H,j.width,j.height),Nt&&ht(w,j,lt,C)):e.texImage2D(i.TEXTURE_2D,0,H,j.width,j.height,0,lt,C,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,H,ct[0].width,ct[0].height,j.depth);for(let dt=0,kt=ct.length;dt<kt;dt++)if(J=ct[dt],w.format!==Bn)if(lt!==null)if(at){if(Nt)if(w.layerUpdates.size>0){const Qt=ah(J.width,J.height,w.format,w.type);for(const St of w.layerUpdates){const _e=J.data.subarray(St*Qt/J.data.BYTES_PER_ELEMENT,(St+1)*Qt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,St,J.width,J.height,1,lt,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,J.width,J.height,j.depth,lt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,H,J.width,J.height,j.depth,0,J.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,J.width,J.height,j.depth,lt,C,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,H,J.width,J.height,j.depth,0,lt,C,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{at&&ut&&e.texStorage2D(i.TEXTURE_2D,Jt,H,ct[0].width,ct[0].height);for(let dt=0,kt=ct.length;dt<kt;dt++)J=ct[dt],w.format!==Bn?lt!==null?at?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,J.width,J.height,lt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,H,J.width,J.height,0,J.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Nt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,J.width,J.height,lt,C,J.data):e.texImage2D(i.TEXTURE_2D,dt,H,J.width,J.height,0,lt,C,J.data)}else if(w.isDataArrayTexture)if(at){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,H,j.width,j.height,j.depth),Nt)if(w.layerUpdates.size>0){const dt=ah(j.width,j.height,w.format,w.type);for(const kt of w.layerUpdates){const Qt=j.data.subarray(kt*dt/j.data.BYTES_PER_ELEMENT,(kt+1)*dt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,j.width,j.height,1,lt,C,Qt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,lt,C,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,j.width,j.height,j.depth,0,lt,C,j.data);else if(w.isData3DTexture)at?(ut&&e.texStorage3D(i.TEXTURE_3D,Jt,H,j.width,j.height,j.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,lt,C,j.data)):e.texImage3D(i.TEXTURE_3D,0,H,j.width,j.height,j.depth,0,lt,C,j.data);else if(w.isFramebufferTexture){if(ut)if(at)e.texStorage2D(i.TEXTURE_2D,Jt,H,j.width,j.height);else{let dt=j.width,kt=j.height;for(let Qt=0;Qt<Jt;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,H,dt,kt,0,lt,C,null),dt>>=1,kt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),j.parentNode!==dt){dt.appendChild(j),h.add(w),dt.onpaint=kt=>{const Qt=kt.changedElements;for(const St of h)Qt.includes(St.image)&&(St.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const Qt=i.RGBA,St=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,St,_e,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(at&&ut){const dt=Bt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Jt,H,dt.width,dt.height)}for(let dt=0,kt=ct.length;dt<kt;dt++)J=ct[dt],at?Nt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,lt,C,J):e.texImage2D(i.TEXTURE_2D,dt,H,lt,C,J);w.generateMipmaps=!1}else if(at){if(ut){const dt=Bt(j);e.texStorage2D(i.TEXTURE_2D,Jt,H,dt.width,dt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,C,j)}else e.texImage2D(i.TEXTURE_2D,0,H,lt,C,j);y(w)&&w.mipmapsAutoUpdate===!0&&M(et),ot.__version=rt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function bt(P,w,O){if(w.image.length!==6)return;const et=Kt(P,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+O);const rt=n.get(Q);if(Q.version!==rt.__version||et===!0){e.activeTexture(i.TEXTURE0+O);const ot=le.getPrimaries(le.workingColorSpace),K=w.colorSpace===vi?null:le.getPrimaries(w.colorSpace),j=w.colorSpace===vi||ot===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const lt=w.isCompressedTexture||w.image[0].isCompressedTexture,C=w.image[0]&&w.image[0].isDataTexture,H=[];for(let St=0;St<6;St++)!lt&&!C?H[St]=x(w.image[St],!0,s.maxCubemapSize):H[St]=C?w.image[St].image:w.image[St],H[St]=zt(w,H[St]);const J=H[0],ct=r.convert(w.format,w.colorSpace),at=r.convert(w.type);let ut=T(w.internalFormat,ct,at,w.normalized,w.colorSpace);const Nt=w.isVideoTexture!==!0,Jt=rt.__version===void 0||et===!0,dt=Q.dataReady;let kt=S(w,J);Wt(i.TEXTURE_CUBE_MAP,w);let Qt;if(w.isDepthTexture){if(ut=_(w.format===Si,w.type),Jt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,J.width,J.height,0,ct,at,null)}else if(lt){Nt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ut,J.width,J.height);for(let St=0;St<6;St++){Qt=H[St].mipmaps;for(let _e=0;_e<Qt.length;_e++){const Ge=Qt[_e];w.format!==Bn?ct!==null?Nt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e,0,0,Ge.width,Ge.height,ct,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e,ut,Ge.width,Ge.height,0,Ge.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e,0,0,Ge.width,Ge.height,ct,at,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e,ut,Ge.width,Ge.height,0,ct,at,Ge.data)}}}else{if(Qt=w.mipmaps,Nt&&Jt){Qt.length>0&&kt++;const St=Bt(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ut,St.width,St.height)}for(let St=0;St<6;St++)if(C){Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,H[St].width,H[St].height,ct,at,H[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,H[St].width,H[St].height,0,ct,at,H[St].data);for(let _e=0;_e<Qt.length;_e++){const ci=Qt[_e].image[St].image;Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e+1,0,0,ci.width,ci.height,ct,at,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e+1,ut,ci.width,ci.height,0,ct,at,ci.data)}}else{Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ct,at,H[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,ct,at,H[St]);for(let _e=0;_e<Qt.length;_e++){const Ge=Qt[_e];Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e+1,0,0,ct,at,Ge.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,_e+1,ut,ct,at,Ge.image[St])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),rt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function _t(P,w,O,et,Q,rt){const ot=r.convert(O.format,O.colorSpace),K=r.convert(O.type),j=T(O.internalFormat,ot,K,O.normalized,O.colorSpace),lt=n.get(w),C=n.get(O);if(C.__renderTarget=w,!lt.__hasExternalTextures){const H=Math.max(1,w.width>>rt),J=Math.max(1,w.height>>rt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,rt,j,H,J,w.depth,0,ot,K,null):e.texImage2D(Q,rt,j,H,J,0,ot,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,C.__webglTexture,0,Gt(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,C.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,w,O){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const et=w.depthTexture,Q=et&&et.isDepthTexture?et.type:null,rt=_(w.stencilBuffer,Q),ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(w),rt,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,P)}else{const et=w.textures;for(let Q=0;Q<et.length;Q++){const rt=et[Q],ot=r.convert(rt.format,rt.colorSpace),K=r.convert(rt.type),j=T(rt.internalFormat,ot,K,rt.normalized,rt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(w),j,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,w,O){const et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(w.depthTexture);Q.__renderTarget=w;const rt=et?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||rt.width!==w.width||rt.height!==w.height)&&(rt.width=w.width,rt.height=w.height,w.depthTexture.needsUpdate=!0),et?mt(w.depthTexture,0):xt(w.depthTexture,0);const ot=Q.__webglTexture,K=Gt(w),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,lt=w.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===yi)gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,j,ot,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,j,ot,0);else if(w.depthTexture.format===Si)gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,j,ot,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,j,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(P){const w=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const et=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=et}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(O)for(let et=0;et<6;et++)Dt(w.__webglFramebuffer[et],P,et);else P.texture.mipmaps.length>0?Dt(w.__webglFramebuffer[0],P,0):Dt(w.__webglFramebuffer,P,0);else if(O){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),Xt(w.__webglDepthbuffer[et],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Xt(w.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(P,w,O){const et=n.get(P);w!==void 0&&_t(et.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&jt(P)}function re(P){const w=P.texture,O=n.get(P),et=n.get(w);P.addEventListener("dispose",N),R(P);const Q=P.textures,rt=P.isWebGLCubeRenderTarget===!0,ot=Q.length>1;if(ot||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),rt){O.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){O.__webglFramebuffer[K]=[];for(let j=0;j<w.mipmaps.length;j++)O.__webglFramebuffer[K][j]=i.createFramebuffer()}else O.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){O.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)O.__webglFramebuffer[K]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ot)for(let K=0,j=Q.length;K<j;K++){const lt=n.get(Q[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){const j=Q[K];O.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[K]);const lt=r.convert(j.format,j.colorSpace),C=r.convert(j.type),H=T(j.internalFormat,lt,C,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=Gt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,H,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,O.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)_t(O.__webglFramebuffer[K][j],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else _t(O.__webglFramebuffer[K],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let K=0,j=Q.length;K<j;K++){const lt=Q[K],C=n.get(lt);let H=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,C.__webglTexture),Wt(H,lt),_t(O.__webglFramebuffer,P,lt,i.COLOR_ATTACHMENT0+K,H,0),y(lt)&&M(H)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),Wt(K,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)_t(O.__webglFramebuffer[j],P,w,i.COLOR_ATTACHMENT0,K,j);else _t(O.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,K,0);y(w)?M(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&jt(P)}function B(P){const w=P.textures;for(let O=0,et=w.length;O<et;O++){const Q=w[O];if(y(Q)&&Q.mipmapsAutoUpdate===!0){const rt=b(P),ot=n.get(Q).__webglTexture;e.bindTexture(rt,ot),M(rt),e.unbindTexture()}}}const Ae=[];function qt(P){if(P.samples>0){if(gt(P)===!1){const w=P.textures,O=P.width,et=P.height;let Q=i.COLOR_BUFFER_BIT;const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(P),K=w.length>1;if(K)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);const C=n.get(w[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,O,et,0,0,O,et,Q,i.NEAREST),l===!0&&(Ae.length=0,Ae.push(i.COLOR_ATTACHMENT0+lt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ae.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);const C=n.get(w[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Gt(P){return Math.min(s.maxSamples,P.samples)}function gt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xe(P){const w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function zt(P,w){const O=P.colorSpace,et=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==ca&&O!==vi&&(le.getTransfer(O)===ve?(et!==Bn||Q!==gn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",O)),w}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=ft,this.setTexture2D=xt,this.setTexture2DArray=wt,this.setTexture3D=Ft,this.setTextureCube=mt,this.rebindTextures=ne,this.setupRenderTarget=re,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=U}function Sv(i,t){function e(n,s=vi){let r;const a=le.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===zu)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Bn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Vo||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo||n===Zo||n===Ko||n===aa||n===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return r.COMPRESSED_R11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===oa||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new nd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ki({vertexShader:yv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new X(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bv extends Gi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Ev,m={},x=e.getContextAttributes();let y=null,M=null;const b=[],T=[],_=new nt;let S=null,R=null;const A=new Mn;A.viewport=new Pe;const L=new Mn;L.viewport=new Pe;const N=[A,L],W=new Om;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let xt=b[it];return xt===void 0&&(xt=new Va,b[it]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(it){let xt=b[it];return xt===void 0&&(xt=new Va,b[it]=xt),xt.getGripSpace()},this.getHand=function(it){let xt=b[it];return xt===void 0&&(xt=new Va,b[it]=xt),xt.getHandSpace()};function G(it){const xt=T.indexOf(it.inputSource);if(xt===-1)return;const wt=b[xt];wt!==void 0&&(wt.update(it.inputSource,it.frame,c||a),wt.dispatchEvent({type:it.type,data:it.inputSource}))}function D(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let it=0;it<b.length;it++){const xt=T[it];xt!==null&&(T[it]=null,b[it].disconnect(xt))}I=null,U=null,g.reset();for(const it in m)delete m[it];if(t.setRenderTarget(y),f=null,d=null,h=null,s=null,M=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),R!==null){const it=R.camera;it.fov=R.fov,it.zoom=R.zoom,it.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ft=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Si:yi,Ft=x.stencil?xs:Hn);const Pt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new kn(d.textureWidth,d.textureHeight,{format:Bn,type:gn,depthTexture:new _s(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new kn(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(it){for(let xt=0;xt<it.removed.length;xt++){const wt=it.removed[xt],Ft=T.indexOf(wt);Ft>=0&&(T[Ft]=null,b[Ft].disconnect(wt))}for(let xt=0;xt<it.added.length;xt++){const wt=it.added[xt];let Ft=T.indexOf(wt);if(Ft===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=T.length){T.push(wt),Ft=Pt;break}else if(T[Pt]===null){T[Pt]=wt,Ft=Pt;break}if(Ft===-1)break}const mt=b[Ft];mt&&mt.connect(wt)}}function V(it,xt){xt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(xt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let xt=it.near,wt=it.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),W.near=L.near=A.near=xt,W.far=L.far=A.far=wt,(I!==W.near||U!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),I=W.near,U=W.far),W.layers.mask=it.layers.mask|6,A.layers.mask=W.layers.mask&-5,L.layers.mask=W.layers.mask&-3;const Ft=it.parent,mt=W.cameras;V(W,Ft);for(let Pt=0;Pt<mt.length;Pt++)V(mt[Pt],Ft);W.projectionMatrix.copy(A.projectionMatrix),W.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&it.isPerspectiveCamera&&(R={camera:it,fov:it.fov,zoom:it.zoom}),Z(it,W,Ft)};function Z(it,xt,wt){wt===null?it.matrix.copy(xt.matrixWorld):(it.matrix.copy(wt.matrixWorld),it.matrix.invert(),it.matrix.multiply(xt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(xt.projectionMatrix),it.projectionMatrixInverse.copy(xt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=ar*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(it){return m[it]};let $=null;function ft(it,xt){if(u=xt.getViewerPose(c||a),p=xt,u!==null){const wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;wt.length!==W.cameras.length&&(W.cameras.length=0,Ft=!0);for(let Lt=0;Lt<wt.length;Lt++){const Wt=wt[Lt];let Kt=null;if(f!==null)Kt=f.getViewport(Wt);else{const ht=h.getViewSubImage(d,Wt);Kt=ht.viewport,Lt===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let st=N[Lt];st===void 0&&(st=new Mn,st.layers.enable(Lt),st.viewport=new Pe,N[Lt]=st),st.matrix.fromArray(Wt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Wt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Lt===0&&(W.matrix.copy(st.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ft===!0&&W.cameras.push(st)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const Lt=h.getDepthInformation(wt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let Lt=0;Lt<wt.length;Lt++){const Wt=wt[Lt].camera;if(Wt){let Kt=m[Wt];Kt||(Kt=new nd,m[Wt]=Kt);const st=h.getCameraImage(Wt);Kt.sourceTexture=st}}}}for(let wt=0;wt<b.length;wt++){const Ft=T[wt],mt=b[wt];Ft!==null&&mt!==void 0&&mt.update(Ft,xt,c||a)}$&&$(it,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}const It=new pd;It.setAnimationLoop(ft),this.setAnimationLoop=function(it){$=it},this.dispose=function(){}}}const Tv=new Se,Ed=new Yt;Ed.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ud(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ed),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={};function a(x,y){const M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));const b=y.program;n.updateUBOMapping(x,b);const T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){const y=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){const S=M[T];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)u(S[R],T,R,b);else u(S,T,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,M,b){if(d(x,y,M,b)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const A=_[R],L=v(A,!0);h(A,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function h(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function d(x,y,M,b){const T=x.value,_=y+"_"+M;if(Array.isArray(T)){b[_]===void 0&&(b[_]=[]);const S=b[_];let R=!1;for(let A=0;A<T.length;A++)f(T[A],S,A)===!0&&(R=!0);return R}return f(T,b,_)}function f(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const b=y[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let M=0;const b=16;for(let _=0,S=y.length;_<S;_++){const R=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,L=R.length;A<L;A++){const N=R[A],W=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(y[_])||Array.isArray(N.value);let U=M;for(let D=0,F=W.length;D<F;D++){const V=W[D],Z=v(V,I),$=M%b,ft=$%Z.boundary,It=$+ft;M+=ft,It!==0&&b-It<Z.storage&&(M+=b-It),D===0&&(U=M),M+=Z.storage}const G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((M-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}const T=M%b;return T>0&&(M+=b-T),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const y=x.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}const Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function Pv(){return Nn===null&&(Nn=new ju(Cv,16,16,Oi,Vn),Nn.name="DFG_LUT",Nn.minFilter=cn,Nn.magFilter=cn,Nn.wrapS=zn,Nn.wrapT=zn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class Lv{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=f,g=new Set([Ol,Fl,Ul]),m=new Set([gn,Hn,sr,xs,Il,Dl]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,T=null;const _=[],S=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,N=null,W=null,I=null,U=null;this._outputColorSpace=Fe;let G=0,D=0,F=null,V=-1,Z=null;const $=new Pe,ft=new Pe;let It=null;const it=new $t(0);let xt=0,wt=e.width,Ft=e.height,mt=1,Pt=null,fe=null;const Lt=new Pe(0,0,wt,Ft),Wt=new Pe(0,0,wt,Ft);let Kt=!1;const st=new or,ht=new Vl;let pt=!1,bt=!1;const _t=new Se,Xt=new k,Dt=new Pe,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function re(){return F===null?mt:1}let B=n;function Ae(E,z){return e.getContext(E,z)}let qt,Gt,gt,xe,zt,Bt,P,w,O,et,Q,rt,ot,K,j,lt,C,H,J,ct,at,ut,Nt;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",St,!1),B===null){const z="webgl2";if(B=Ae(z,E),B===null)throw Ae(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(E){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),de("WebGLRenderer: "+E.message),E}function Jt(){qt=new Nx(B),qt.init(),at=new Sv(B,qt),Gt=new wx(B,qt,t,at),gt=new vv(B,qt),Gt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),W=B.createFramebuffer(),I=B.createFramebuffer(),U=B.createFramebuffer(),xe=new Ox(B),zt=new rv,Bt=new Mv(B,qt,gt,zt,Gt,at,xe),P=new Dx(A),w=new Bm(B),ut=new Sx(B,w),O=new Ux(B,w,xe,ut),et=new Bx(B,O,w,ut,xe),H=new zx(B,Gt,Bt),j=new Ex(zt),Q=new sv(A,P,qt,Gt,ut,j),rt=new Av(A,zt),ot=new ov,K=new fv(qt),C=new Mx(A,P,gt,et,p,l),lt=new _v(A,et,Gt),Nt=new Rv(B,xe,Gt,gt),J=new yx(B,qt,xe),ct=new Fx(B,qt,xe),xe.programs=Q.programs,A.capabilities=Gt,A.extensions=qt,A.properties=zt,A.renderLists=ot,A.shadowMap=lt,A.state=gt,A.info=xe}v!==gn&&(R=new Gx(v,e.width,e.height,o,s,r));const dt=new bv(A,B);this.xr=dt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E!==void 0&&(mt=E,this.setSize(wt,Ft,!1))},this.getSize=function(E){return E.set(wt,Ft)},this.setSize=function(E,z,tt=!0){if(dt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Ft=z,e.width=Math.floor(E*mt),e.height=Math.floor(z*mt),tt===!0&&(e.style.width=E+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(wt*mt,Ft*mt).floor()},this.setDrawingBufferSize=function(E,z,tt){wt=E,Ft=z,mt=tt,e.width=Math.floor(E*tt),e.height=Math.floor(z*tt),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(v===gn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,z,tt,q){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,z,tt,q),gt.viewport($.copy(Lt).multiplyScalar(re()).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,z,tt,q){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,z,tt,q),gt.scissor(ft.copy(Wt).multiplyScalar(re()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){gt.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){Pt=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,tt=!0){let q=0;if(E){let Y=!1;if(F!==null){const Mt=F.texture.format;Y=g.has(Mt)}if(Y){const Mt=F.texture.type,Tt=m.has(Mt),vt=C.getClearColor(),Et=C.getClearAlpha(),Ut=vt.r,Zt=vt.g,ae=vt.b;Tt?(x[0]=Ut,x[1]=Zt,x[2]=ae,x[3]=Et,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=Ut,y[1]=Zt,y[2]=ae,y[3]=Et,B.clearBufferiv(B.COLOR,0,y))}else q|=B.COLOR_BUFFER_BIT}z&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C.dispose(),ot.dispose(),K.dispose(),Bt.dispose(),zt.dispose(),P.dispose(),et.dispose(),O.dispose(),ut.dispose(),Nt.dispose(),Q.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ac),dt.removeEventListener("sessionend",oc),Ei.stop()};function kt(E){E.preventDefault(),da("WebGLRenderer: Context Lost."),L=!0}function Qt(){da("WebGLRenderer: Context Restored."),L=!1;const E=xe.autoReset,z=lt.enabled,tt=lt.autoUpdate,q=lt.needsUpdate,Y=lt.type;Jt(),xe.autoReset=E,lt.enabled=z,lt.autoUpdate=tt,lt.needsUpdate=q,lt.type=Y}function St(E){de("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){const z=E.target;z.removeEventListener("dispose",_e),Ge(z)}function Ge(E){ci(E),zt.remove(E)}function ci(E){const z=zt.get(E).programs;z!==void 0&&(z.forEach(function(tt){Q.releaseProgram(tt)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,tt,q,Y,Mt){z===null&&(z=jt);const Tt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,vt=rf(E,z,tt,q,Y);gt.setMaterial(q,Tt);let Et=tt.index,Ut=1;if(q.wireframe===!0){if(Et=O.getWireframeAttribute(tt),Et===void 0)return;Ut=2}const Zt=tt.drawRange,ae=tt.attributes.position;let At=Zt.start*Ut,oe=(Zt.start+Zt.count)*Ut;Mt!==null&&(At=Math.max(At,Mt.start*Ut),oe=Math.min(oe,(Mt.start+Mt.count)*Ut)),Et!==null?(At=Math.max(At,0),oe=Math.min(oe,Et.count)):ae!=null&&(At=Math.max(At,0),oe=Math.min(oe,ae.count));const Ne=oe-At;if(Ne<0||Ne===1/0)return;ut.setup(Y,q,vt,tt,Et);let Ee,ye=J;if(Et!==null&&(Ee=w.get(Et),ye=ct,ye.setIndex(Ee)),Y.isMesh)q.wireframe===!0?(gt.setLineWidth(q.wireframeLinewidth*re()),ye.setMode(B.LINES)):ye.setMode(B.TRIANGLES);else if(Y.isLine){let Ye=q.linewidth;Ye===void 0&&(Ye=1),gt.setLineWidth(Ye*re()),Y.isLineSegments?ye.setMode(B.LINES):Y.isLineLoop?ye.setMode(B.LINE_LOOP):ye.setMode(B.LINE_STRIP)}else Y.isPoints?ye.setMode(B.POINTS):Y.isSprite&&ye.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))ye.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ye=Y._multiDrawStarts,Rt=Y._multiDrawCounts,tn=Y._multiDrawCount,pe=Et?w.get(Et).bytesPerElement:1,bi=zt.get(q).currentProgram.getUniforms();for(let Ze=0;Ze<tn;Ze++)bi.setValue(B,"_gl_DrawID",Ze),ye.render(Ye[Ze]/pe,Rt[Ze])}else if(Y.isInstancedMesh)ye.renderInstances(At,Ne,Y.count);else if(tt.isInstancedBufferGeometry){const Ye=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Rt=Math.min(tt.instanceCount,Ye);ye.renderInstances(At,Ne,Rt)}else ye.render(At,Ne)};function rc(E,z,tt,q){N!==null&&E.isNodeMaterial&&N.setObject(q,E),pt===!0&&j.setState(E,tt,!1),E.transparent===!0&&E.side===Sn&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,Rs(E,z,q),E.side=Fi,E.needsUpdate=!0,Rs(E,z,q),E.side=Sn):Rs(E,z,q)}this.compile=function(E,z,tt=null){tt===null&&(tt=E),N!==null&&N.renderStart(E,z,tt),T=K.get(tt),T.init(z),S.push(T),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),E!==tt&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),bt=this.localClippingEnabled,pt=j.init(this.clippingPlanes,bt),pt===!0&&j.setGlobalState(this.clippingPlanes,z),N!==null&&lt.render(T.state.shadowsArray,tt,z);const q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Tt=0;Tt<Mt.length;Tt++){const vt=Mt[Tt];rc(vt,tt,z,Y),q.add(vt)}else rc(Mt,tt,z,Y),q.add(Mt)}),T=S.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(E,z,tt=null){const q=this.compile(E,z,tt);return new Promise(Y=>{function Mt(){if(q.forEach(function(Tt){const Et=zt.get(Tt).currentProgram;(Et===void 0||Et.isReady())&&q.delete(Tt)}),q.size===0){Y(E);return}setTimeout(Mt,10)}qt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Pa=null;function nf(E){Pa&&Pa(E)}function ac(){Ei.stop()}function oc(){Ei.start()}const Ei=new pd;Ei.setAnimationLoop(nf),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(E){Pa=E,dt.setAnimationLoop(E),E===null?Ei.stop():Ei.start()},dt.addEventListener("sessionstart",ac),dt.addEventListener("sessionend",oc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,z);const tt=dt.enabled===!0&&dt.isPresenting===!0,q=R!==null&&(F===null||tt)&&R.begin(A,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,F),T=K.get(E,S.length),T.init(z),T.state.textureUnits=Bt.getTextureUnits(),S.push(T),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ht.setFromArrayCamera(z):st.setFromProjectionMatrix(_t,Cn,z.reversedDepth),bt=this.localClippingEnabled,pt=j.init(this.clippingPlanes,bt),b=ot.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){const Tt=A.xr.getDepthSensingMesh();Tt!==null&&La(Tt,z,-1/0,A.sortObjects)}La(E,z,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(T.state.lightsArray),A.sortObjects===!0&&b.sort(Pt,fe),ne=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ne&&C.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),pt===!0&&j.beginShadows();const Y=T.state.shadowsArray;if(lt.render(Y,E,z),pt===!0&&j.endShadows(),(q&&R.hasRenderPass())===!1){const Tt=b.opaque,vt=b.transmissive;if(T.setupLights(),z.isArrayCamera){const Et=z.cameras;if(vt.length>0)for(let Ut=0,Zt=Et.length;Ut<Zt;Ut++){const ae=Et[Ut];cc(Tt,vt,E,ae)}ne&&C.render(E);for(let Ut=0,Zt=Et.length;Ut<Zt;Ut++){const ae=Et[Ut];lc(b,E,ae,ae.viewport)}}else vt.length>0&&cc(Tt,vt,E,z),ne&&C.render(E),lc(b,E,z)}F!==null&&D===0&&(Bt.updateMultisampleRenderTarget(F),Bt.updateRenderTargetMipmap(F)),q&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),ut.resetDefaultState(),V=-1,Z=null,S.pop(),S.length>0?(T=S[S.length-1],Bt.setTextureUnits(T.state.textureUnits),pt===!0&&j.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,N!==null&&N.renderEnd()};function La(E,z,tt,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const Tt=z.isArrayCamera?ht:st;if(!E.frustumCulled||E.intersectsFrustum(Tt)){q&&Dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);const vt=et.update(E),Et=E.material;Et.visible&&b.push(E,vt,Et,tt,Dt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){const Tt=z.isArrayCamera?ht:st;if(!E.frustumCulled||E.intersectsFrustum(Tt)){const vt=et.update(E),Et=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Dt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Dt.copy(vt.boundingSphere.center)),Dt.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(Et)){const Ut=vt.groups;for(let Zt=0,ae=Ut.length;Zt<ae;Zt++){const At=Ut[Zt],oe=Et[At.materialIndex];oe&&oe.visible&&b.push(E,vt,oe,tt,Dt.z,At,z)}}else Et.visible&&b.push(E,vt,Et,tt,Dt.z,null,z)}}}const Mt=E.children;for(let Tt=0,vt=Mt.length;Tt<vt;Tt++)La(Mt[Tt],z,tt,q)}function lc(E,z,tt,q){const{opaque:Y,transmissive:Mt,transparent:Tt}=E;T.setupLightsView(tt),pt===!0&&j.setGlobalState(A.clippingPlanes,tt),q&&gt.viewport($.copy(q)),Y.length>0&&gr(Y,z,tt),Mt.length>0&&gr(Mt,z,tt),Tt.length>0&&gr(Tt,z,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function cc(E,z,tt,q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){const At=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new kn(1,1,{generateMipmaps:!0,type:At?Vn:gn,minFilter:Mi,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}const Mt=T.state.transmissionRenderTarget[q.id],Tt=q.viewport||$;Mt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);const vt=A.getRenderTarget(),Et=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(it),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),ne&&C.render(tt);const Zt=A.toneMapping;A.toneMapping=ni;const ae=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),pt===!0&&j.setGlobalState(A.clippingPlanes,q),gr(E,tt,q),Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let oe=0,Ne=z.length;oe<Ne;oe++){const Ee=z[oe],{object:ye,geometry:Ye,material:Rt,group:tn}=Ee;if(Rt.side===Sn&&ye.layers.test(q.layers)){const pe=Rt.side;Rt.side=ln,Rt.needsUpdate=!0,hc(ye,tt,q,Ye,Rt,tn),Rt.side=pe,Rt.needsUpdate=!0,At=!0}}At===!0&&(Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(vt,Et,Ut),A.setClearColor(it,xt),ae!==void 0&&(q.viewport=ae),A.toneMapping=Zt}function gr(E,z,tt){const q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Mt=E.length;Y<Mt;Y++){const Tt=E[Y],{object:vt,geometry:Et,group:Ut}=Tt;let Zt=Tt.material;Zt.allowOverride===!0&&q!==null&&(Zt=q),vt.layers.test(tt.layers)&&hc(vt,z,tt,Et,Zt,Ut)}}function hc(E,z,tt,q,Y,Mt){N!==null&&Y.isNodeMaterial&&N.setObject(E,Y),E.onBeforeRender(A,z,tt,q,Y,Mt),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,z,tt,q,E,Mt),Y.transparent===!0&&Y.side===Sn&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,A.renderBufferDirect(tt,z,q,Y,E,Mt),Y.side=Fi,Y.needsUpdate=!0,A.renderBufferDirect(tt,z,q,Y,E,Mt),Y.side=Sn):A.renderBufferDirect(tt,z,q,Y,E,Mt),E.onAfterRender(A,z,tt,q,Y,Mt)}function uc(E){let z=0;for(const tt of E)tt.texture!==null&&z++;return z}function Rs(E,z,tt){z.isScene!==!0&&(z=jt);const q=zt.get(E),Y=T.state.lights,Mt=T.state.shadowsArray,Tt=Y.state.version,vt=Q.getParameters(E,Y.state,Mt,z,tt,T.state.lightProbeGridArray),Et=Q.getProgramCacheKey(vt);let Ut=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;const Zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,Zt),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",_e),Ut=new Map,q.programs=Ut,q.programVariants=new Map);let ae=Ut.get(Et);if(ae!==void 0){if(q.currentProgram===ae&&q.lightsStateVersion===Tt)return fc(E,vt),ae}else vt.uniforms=Q.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,tt,vt),E.onBeforeCompile(vt,A),ae=Q.acquireProgram(vt,Et),Ut.set(Et,ae),q.uniforms=vt.uniforms;const At=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=j.uniform),fc(E,vt),q.needsLights=of(E),q.lightsStateVersion=Tt,q.needsLights&&(At.ambientLightColor.value=Y.state.ambient,At.lightProbe.value=Y.state.probe,At.sunLights.value=Y.state.sun,At.sunLightShadows.value=Y.state.sunShadow,At.directionalLights.value=Y.state.directional,At.directionalLightShadows.value=Y.state.directionalShadow,At.spotLights.value=Y.state.spot,At.spotLightShadows.value=Y.state.spotShadow,At.rectAreaLights.value=Y.state.rectArea,At.ltc_1.value=Y.state.rectAreaLTC1,At.ltc_2.value=Y.state.rectAreaLTC2,At.pointLights.value=Y.state.point,At.pointLightShadows.value=Y.state.pointShadow,At.hemisphereLights.value=Y.state.hemi,At.sunShadowMatrix.value=Y.state.sunShadowMatrix,At.sunShadowCascade.value=Y.state.sunShadowCascade,At.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,At.spotLightMatrix.value=Y.state.spotLightMatrix,At.spotLightMap.value=Y.state.spotLightMap,At.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=uc(T.state.lightProbeGridArray),q.currentProgram=ae,q.uniformsList=null,ae}function sf(E,z,tt,q,Y){const Mt=zt.get(E),Tt=Mt.currentProgram.id+","+q+","+Y;let vt=Mt.programVariants.get(Tt);return vt===void 0?(vt=Rs(E,z,tt),Mt.programVariants.set(Tt,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=q,Mt.toneMapping=Y),vt}function dc(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=sa.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function fc(E,z){const tt=zt.get(E);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function rf(E,z,tt,q,Y){z.isScene!==!0&&(z=jt),Bt.resetTextureUnits();const Mt=z.fog,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,vt=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:le.workingColorSpace,Et=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ut=P.get(q.envMap||Tt,Et),Zt=q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ae=!!tt.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),At=!!tt.morphAttributes.position,oe=!!tt.morphAttributes.normal,Ne=!!tt.morphAttributes.color;let Ee=ni;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ee=A.toneMapping);const ye=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ye=ye!==void 0?ye.length:0,Rt=zt.get(q),tn=T.state.lights;if(pt===!0&&(bt===!0||E!==Z)){const Ce=E===Z&&q.id===V;j.setState(q,E,Ce)}let pe=!1,bi=!1;q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==tn.state.version||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==Ut||q.fog===!0&&Rt.fog!==Mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==Zt||Rt.vertexTangents!==ae||Rt.morphTargets!==At||Rt.morphNormals!==oe||Rt.morphColors!==Ne||Rt.morphTargetsCount!==Ye||Rt.numLightProbeGrids!==uc(T.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==vt||Rt.toneMapping!==Ee)&&(bi=!0):(pe=!0,Rt.__version=q.version);let Ze=Rt.currentProgram;(pe===!0||bi===!0)&&(Ze=bi===!0?sf(q,z,Y,vt,Ee):Rs(q,z,Y),N&&q.isNodeMaterial&&N.onUpdateProgram(q,Ze,Rt));let xr=!1,hi=!1,Ti=!1;const ue=Ze.getUniforms(),Xe=Rt.uniforms;if(gt.useProgram(Ze.program)&&(xr=!0,hi=!0,Ti=!0),q.id!==V&&(V=q.id,hi=!0),xr||Z!==E){gt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(B,"projectionMatrix",E.projectionMatrix),ue.setValue(B,"viewMatrix",E.matrixWorldInverse);const He=ue.map.cameraPosition;He!==void 0&&He.setValue(B,Xt.setFromMatrixPosition(E.matrixWorld)),Gt.logarithmicDepthBuffer&&ue.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ue.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,hi=!0,Ti=!0)}if(Rt.needsLights&&(tn.state.sunShadowMap.length>0&&ue.setValue(B,"sunShadowMap",tn.state.sunShadowMap,Bt),tn.state.directionalShadowMap.length>0&&ue.setValue(B,"directionalShadowMap",tn.state.directionalShadowMap,Bt),tn.state.spotShadowMap.length>0&&ue.setValue(B,"spotShadowMap",tn.state.spotShadowMap,Bt),tn.state.pointShadowMap.length>0&&ue.setValue(B,"pointShadowMap",tn.state.pointShadowMap,Bt)),Y.isSkinnedMesh){ue.setOptional(B,Y,"bindMatrix"),ue.setOptional(B,Y,"bindMatrixInverse");const Ce=Y.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ue.setValue(B,"boneTexture",Ce.boneTexture,Bt))}Y.isBatchedMesh&&(ue.setOptional(B,Y,"batchingTexture"),ue.setValue(B,"batchingTexture",Y._matricesTexture,Bt),ue.setOptional(B,Y,"batchingIdTexture"),ue.setValue(B,"batchingIdTexture",Y._indirectTexture,Bt),ue.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(B,"batchingColorTexture",Y._colorsTexture,Bt));const En=tt.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&H.update(Y,tt,Ze),(hi||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,ue.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Xe.envMapIntensity.value=z.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Pv()),hi){if(ue.setValue(B,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&af(Xe,Ti),Mt&&q.fog===!0&&rt.refreshFogUniforms(Xe,Mt),rt.refreshMaterialUniforms(Xe,q,mt,Ft,T.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){const Ce=M;let He=0;for(const Zn of T.state.lightProbeGridArray)Zn.texture!==null&&(Ce.textures[He]=Zn.texture,Ce.min[He]=Zn.boundingBox.min,Ce.max[He]=Zn.boundingBox.max,Ce.resolution[He]=Zn.resolution,He++);for(const Zn in Ce)Ce[Zn].length=He;Xe.probesSH.value=Ce.textures,Xe.probesMin.value=Ce.min,Xe.probesMax.value=Ce.max,Xe.probesResolution.value=Ce.resolution}sa.upload(B,dc(Rt),Xe,Bt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(sa.upload(B,dc(Rt),Xe,Bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ue.setValue(B,"center",Y.center),ue.setValue(B,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(B,"normalMatrix",Y.normalMatrix),ue.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Ce=q.uniformsGroups;for(let He=0,Zn=Ce.length;He<Zn;He++){const mc=Ce[He];Nt.update(mc,Ze),Nt.bind(mc,Ze)}}return Ze}function af(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function of(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,z,tt){const q=zt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=z,zt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:tt,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const tt=zt.get(E);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,tt=0){F=E,G=z,D=tt;let q=null,Y=!1,Mt=!1;if(E){const vt=zt.get(E);if(vt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(B.FRAMEBUFFER,vt.__webglFramebuffer),$.copy(E.viewport),ft.copy(E.scissor),It=E.scissorTest,gt.viewport($),gt.scissor(ft),gt.setScissorTest(It),V=-1;return}else if(vt.__webglFramebuffer===void 0)Bt.setupRenderTarget(E);else if(vt.__hasExternalTextures)Bt.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Zt=E.depthTexture;if(vt.__boundDepthTexture!==Zt){if(Zt!==null&&zt.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(E)}}const Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Mt=!0);const Ut=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?q=Ut[z][tt]:q=Ut[z],Y=!0):E.samples>0&&Bt.useMultisampledRTT(E)===!1?q=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?q=Ut[tt]:q=Ut,$.copy(E.viewport),ft.copy(E.scissor),It=E.scissorTest}else $.copy(Lt).multiplyScalar(mt).floor(),ft.copy(Wt).multiplyScalar(mt).floor(),It=Kt;if(tt!==0&&(q=W),gt.bindFramebuffer(B.FRAMEBUFFER,q)&&gt.drawBuffers(E,q),gt.viewport($),gt.scissor(ft),gt.setScissorTest(It),Y){const vt=zt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,tt)}else if(Mt){const vt=z;for(let Et=0;Et<E.textures.length;Et++){const Ut=zt.get(E.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Ut.__webglTexture,tt,vt)}}else if(E!==null&&tt!==0){const vt=zt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,tt)}V=-1};function pc(E){const z=zt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Gt.textureFormatReadable(E.format),z.__typeReadable=Gt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,tt,q,Y,Mt,Tt,vt=0){if(!(E&&E.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Et=Et[Tt],Array.isArray(Et)&&(Et=Et[0])),Et){gt.bindFramebuffer(B.FRAMEBUFFER,Et);try{const Ut=E.textures[vt],Zt=Ut.format,ae=Ut.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);const At=pc(Ut);if(At.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&tt>=0&&tt<=E.height-Y&&B.readPixels(z,tt,q,Y,at.convert(Zt),at.convert(ae),Mt)}finally{const Ut=F!==null?zt.get(F).__webglFramebuffer:null;gt.bindFramebuffer(B.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,z,tt,q,Y,Mt,Tt,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Et=Et[Tt],Array.isArray(Et)&&(Et=Et[0])),Et)if(z>=0&&z<=E.width-q&&tt>=0&&tt<=E.height-Y){gt.bindFramebuffer(B.FRAMEBUFFER,Et);const Ut=E.textures[vt],Zt=Ut.format,ae=Ut.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);const At=pc(Ut);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(z,tt,q,Y,at.convert(Zt),at.convert(ae),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Ne=F!==null?zt.get(F).__webglFramebuffer:null;gt.bindFramebuffer(B.FRAMEBUFFER,Ne);const Ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await tp(B,Ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(oe),B.deleteSync(Ee),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,tt=0){const q=Math.pow(2,-tt),Y=Math.floor(E.image.width*q),Mt=Math.floor(E.image.height*q),Tt=z!==null?z.x:0,vt=z!==null?z.y:0;Bt.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,Tt,vt,Y,Mt),gt.unbindTexture()},this.copyTextureToTexture=function(E,z,tt=null,q=null,Y=0,Mt=0){let Tt,vt,Et,Ut,Zt,ae,At,oe,Ne;const Ee=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(tt!==null)Tt=tt.max.x-tt.min.x,vt=tt.max.y-tt.min.y,Et=tt.isBox3?tt.max.z-tt.min.z:1,Ut=tt.min.x,Zt=tt.min.y,ae=tt.isBox3?tt.min.z:0;else{const ue=Math.pow(2,-Y);Tt=Math.floor(Ee.width*ue),vt=Math.floor(Ee.height*ue),E.isDataArrayTexture?Et=Ee.depth:E.isData3DTexture?Et=Math.floor(Ee.depth*ue):Et=1,Ut=0,Zt=0,ae=0}q!==null?(At=q.x,oe=q.y,Ne=q.z):(At=0,oe=0,Ne=0);const ye=at.convert(z.format),Ye=at.convert(z.type);let Rt;z.isData3DTexture?(Bt.setTexture3D(z,0),Rt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Bt.setTexture2DArray(z,0),Rt=B.TEXTURE_2D_ARRAY):(Bt.setTexture2D(z,0),Rt=B.TEXTURE_2D),gt.activeTexture(B.TEXTURE0),gt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const tn=gt.getParameter(B.UNPACK_ROW_LENGTH),pe=gt.getParameter(B.UNPACK_IMAGE_HEIGHT),bi=gt.getParameter(B.UNPACK_SKIP_PIXELS),Ze=gt.getParameter(B.UNPACK_SKIP_ROWS),xr=gt.getParameter(B.UNPACK_SKIP_IMAGES);gt.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ut),gt.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,ae);const hi=E.isDataArrayTexture||E.isData3DTexture,Ti=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const ue=zt.get(E),Xe=zt.get(z),En=zt.get(ue.__renderTarget),Ce=zt.get(Xe.__renderTarget);gt.bindFramebuffer(B.READ_FRAMEBUFFER,En.__webglFramebuffer),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let He=0;He<Et;He++)hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,Y,ae+He),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(z).__webglTexture,Mt,Ne+He)),B.blitFramebuffer(Ut,Zt,Ut+Tt,Zt+vt,At,oe,At+Tt,oe+vt,B.DEPTH_BUFFER_BIT,B.NEAREST);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||zt.has(E)){const ue=zt.get(E),Xe=zt.get(z);gt.bindFramebuffer(B.READ_FRAMEBUFFER,I),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let En=0;En<Et;En++)hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ue.__webglTexture,Y,ae+En):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ue.__webglTexture,Y),Ti?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.__webglTexture,Mt,Ne+En):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,Mt),Y!==0?B.blitFramebuffer(Ut,Zt,Ut+Tt,Zt+vt,At,oe,At+Tt,oe+vt,B.COLOR_BUFFER_BIT,B.NEAREST):Ti?B.copyTexSubImage3D(Rt,Mt,At,oe,Ne+En,Ut,Zt,Tt,vt):B.copyTexSubImage2D(Rt,Mt,At,oe,Ut,Zt,Tt,vt);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ti?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Rt,Mt,At,oe,Ne,Tt,vt,Et,ye,Ye,Ee.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,Mt,At,oe,Ne,Tt,vt,Et,ye,Ee.data):B.texSubImage3D(Rt,Mt,At,oe,Ne,Tt,vt,Et,ye,Ye,Ee):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,At,oe,Tt,vt,ye,Ye,Ee.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,At,oe,Ee.width,Ee.height,ye,Ee.data):B.texSubImage2D(B.TEXTURE_2D,Mt,At,oe,Tt,vt,ye,Ye,Ee);gt.pixelStorei(B.UNPACK_ROW_LENGTH,tn),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,bi),gt.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,xr),Mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),gt.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&Bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Bt.setTextureCube(E,0):E.isData3DTexture?Bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Bt.setTexture2DArray(E,0):Bt.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){G=0,D=0,F=null,gt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class Iv extends Ku{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Wn;t.deleteAttribute("uv");const e=new he({side:ln}),n=new he,s=new Nm(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new X(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new kp(t,n,6),o=new Oe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new X(t,as(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new X(t,as(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new X(t,as(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new X(t,as(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new X(t,as(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new X(t,as(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function as(i){return new Cm({color:0,emissive:16777215,emissiveIntensity:i})}const Dv={easy:{speedMul:.78,swingRange:1.55,dashChance:.015},normal:{speedMul:.9,swingRange:1.72,dashChance:.032},hard:{speedMul:1,swingRange:1.85,dashChance:.05}};function Nv(i,t,e,n="normal"){const s=Dv[n],r=mn[t.petId],a=i.puck,o=t.team==="red"?1:-1,l=o*an,c=-o*an,u=a.x+a.vx*.16,h=a.z+a.vz*.16,d=Math.hypot(a.x-t.x,a.z-t.z),p=i.players.filter(S=>S.team===t.team&&S.id!==t.id).some(S=>Math.hypot(a.x-S.x,a.z-S.z)+1.4<d);let v=u,g=h,m=!1,x=!1;if(e==="defend"){const S=c+o*1.95,R=Math.max(-Ie*.92,Math.min(Ie*.92,h*.62));(a.x-c)*o<5.6&&d<4.5?(v=u-o*.75,g=h,d<r.stickLength+.35&&(m=!0),d>2.2&&d<4&&t.dashCooldown<=0&&(x=!0)):(v=S,g=R)}else if(p&&d>3.2){const S=a.z>0?-Math.min(3.4,$e*.5):Math.min(3.4,$e*.5);v=Math.max(-an+1.5,Math.min(an-1.5,a.x+o*2.4)),g=S}else{const S=l-u,R=-h,A=Math.hypot(S,R)||1,L=d>2?.9:.45;v=u-S/A*L,g=h-R/A*L,Math.abs(v)>an-.3&&Math.abs(g)<Ie+.5&&(g=g>=0?Ie+.95:-2.5999999999999996);const N=(a.x-t.x)*o>-.45;d<s.swingRange&&t.swingTimer<=0&&(N||d<1.15)&&(m=!0),d>3.6&&d<7.2&&t.dashCooldown<=0&&Math.random()<s.dashChance&&(x=!0)}const y=v-t.x,M=g-t.z,b=Math.hypot(y,M);let T=0,_=0;if(b>.25){const S=Math.min(1,b/1.4)*s.speedMul;T=y/b*S,_=M/b*S}return{moveX:T,moveZ:_,chargeHeld:!1,swingRelease:m,spinDir:0,dashPress:x}}function pn(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function ra(i,t,e){const n=pn(t-i);return pn(i+n*Math.min(1,Math.max(0,e)))}function Uv(i,t,e="base"){const n=t==="koi"?"koi":"yutu",s=n==="yutu"?"koi":"yutu",r=o=>o==="yutu"?"ski_goggles":"duck",a=o=>o==="yutu"?"rain_frog":"sailor";return i==="1v1"?[{id:"red-0",label:"P1",team:"red",petId:n,outfitId:e,control:"p1"},{id:"blue-0",label:"CPU",team:"blue",petId:s,outfitId:"base",control:"cpu"}]:i==="2p-vs"?[{id:"red-0",label:"P1",team:"red",petId:n,outfitId:e,control:"p1"},{id:"blue-0",label:"P2",team:"blue",petId:s,outfitId:"base",control:"p2"}]:i==="2p-coop"?[{id:"red-0",label:"P1",team:"red",petId:n,outfitId:e,control:"p1"},{id:"red-1",label:"P2",team:"red",petId:s,outfitId:"base",control:"p2"},{id:"blue-0",label:"CPU",team:"blue",petId:s,outfitId:r(s),control:"cpu"},{id:"blue-1",label:"CPU",team:"blue",petId:n,outfitId:a(n),control:"cpu"}]:[{id:"red-0",label:"P1",team:"red",petId:n,outfitId:e,control:"p1"},{id:"red-1",label:"CPU",team:"red",petId:s,outfitId:"base",control:"cpu"},{id:"blue-0",label:"CPU",team:"blue",petId:s,outfitId:r(s),control:"cpu"},{id:"blue-1",label:"CPU",team:"blue",petId:n,outfitId:a(n),control:"cpu"}]}function bd(i,t,e){const n=i==="red"?1:-1,s=i==="red"?0:Math.PI;return e===1?{x:-n*3.6,z:0,angle:s}:t===0?{x:-n*3.2,z:-1.45,angle:s}:{x:-n*5.2,z:1.55,angle:s}}function Yr(i,t,e="base",n){const s=Array.isArray(n)&&n.length?n:Uv(i,t,e),r=s.filter(u=>u.team==="red").length,a=s.filter(u=>u.team==="blue").length;let o=0,l=0;const c=s.map(u=>{const h=u.team==="red"?o++:l++,d=u.team==="red"?r:a,f=bd(u.team,h,d);return{id:u.id,label:u.label,team:u.team,petId:u.petId,outfitId:u.outfitId,control:u.control,x:f.x,z:f.z,vx:0,vz:0,facingAngle:f.angle,stickAngle:f.angle+(u.team==="red"?.55:-.55),stickOmega:0,swingTimer:0,swingDuration:mn[u.petId].swingDuration,swingStartAngle:f.angle,swingTargetAngle:f.angle,swingPowerMul:1,chargeRatio:0,charging:!1,puckHitCooldown:0,stickHitPlayerCooldown:0,dashTimer:0,dashCooldown:0,stunTimer:0,tumbleTimer:0,tumbleMax:.65,tumbleSpin:0,squashImpulse:0,skidding:!1,skidIntensity:0,scrapHeat:0,hypeTimer:0,penaltyTimer:0}});return{mode:i,phase:"faceoff",phaseTimer:Tl,timeLeft:uf,isOvertime:!1,score:{red:0,blue:0},cpuTactic:"attack",lastScoringTeam:null,fight:null,fightCooldown:0,players:c,puck:{x:0,z:0,prevX:0,prevZ:0,vx:0,vz:0,spin:0,lastTouchedTeam:null,lastTouchedId:null,hotTimer:0}}}function Rh(i,t=Tl){const e=i.players.filter(a=>a.team==="red").length,n=i.players.filter(a=>a.team==="blue").length;let s=0,r=0;for(const a of i.players){const o=a.team==="red"?s++:r++,l=a.team==="red"?e:n,c=bd(a.team,o,l);a.x=c.x,a.z=c.z,a.vx=0,a.vz=0,a.facingAngle=c.angle,a.stickAngle=c.angle+(a.team==="red"?.55:-.55),a.stickOmega=0,a.swingTimer=0,a.chargeRatio=0,a.charging=!1,a.dashTimer=0,a.dashCooldown=0,a.stunTimer=0,a.tumbleTimer=0,a.tumbleSpin=0,a.squashImpulse=0,a.puckHitCooldown=0,a.stickHitPlayerCooldown=0,a.skidding=!1,a.skidIntensity=0,a.scrapHeat=0,a.penaltyTimer=0}i.fight=null,i.puck.x=0,i.puck.z=0,i.puck.prevX=0,i.puck.prevZ=0,i.puck.vx=0,i.puck.vz=0,i.puck.spin=0,i.puck.hotTimer=0,i.phase="faceoff",i.phaseTimer=t}function yl(i,t,e,n,s,r){const a=e-i,o=n-t,l=a*a+o*o;let c=0;l>1e-8&&(c=((s-i)*a+(r-t)*o)/l,c=Math.max(0,Math.min(1,c)));const u=i+a*c,h=t+o*c,d=Math.hypot(s-u,r-h);return{cx:u,cz:h,t:c,dist:d}}function Ch(i,t,e){const n=rn-_i,s=$e-_i;let r=!1,a=0,o=i.x,l=i.z;const c=Math.abs(i.x)-n,u=Math.abs(i.z)-s;if(c>0&&u>0){const f=Math.hypot(c,u),p=_i-t;if(f>p&&f>1e-5){const v=i.x>=0?1:-1,g=i.z>=0?1:-1,m=c/f*v,x=u/f*g;i.x=v*n+m*p,i.z=g*s+x*p;const y=i.vx*m+i.vz*x;y>0&&(r=!0,a=y,o=i.x+m*t,l=i.z+x*t,i.vx-=(1+e)*y*m,i.vz-=(1+e)*y*x)}return{hit:r,hitSpeed:a,hx:o,hz:l}}const h=rn-t,d=$e-t;return i.x>h?(i.x=h,i.vx>0&&(r=!0,a=Math.max(a,i.vx),o=rn,l=i.z,i.vx=-i.vx*e)):i.x<-h&&(i.x=-h,i.vx<0&&(r=!0,a=Math.max(a,-i.vx),o=-rn,l=i.z,i.vx=-i.vx*e)),i.z>d?(i.z=d,i.vz>0&&(r=!0,a=Math.max(a,i.vz),o=i.x,l=$e,i.vz=-i.vz*e)):i.z<-d&&(i.z=-d,i.vz<0&&(r=!0,a=Math.max(a,-i.vz),o=i.x,l=-$e,i.vz=-i.vz*e)),{hit:r,hitSpeed:a,hx:o,hz:l}}function Zr(i,t,e,n,s,r,a){const{cx:o,cz:l,dist:c}=yl(e,n,s,r,i.x,i.z);if(c<t&&c>1e-6){const u=(i.x-o)/c,h=(i.z-l)/c,d=t-c;i.x+=u*d,i.z+=h*d;const f=i.vx*u+i.vz*h;if(f<0)return i.vx-=(1+a)*f*u,i.vz-=(1+a)*f*h,{hit:!0,speed:-f,cx:o,cz:l}}return{hit:!1,speed:0,cx:o,cz:l}}function Ph(i,t,e,n,s,r){const a=i.x-e,o=i.z-n,l=Math.hypot(a,o),c=t+s;if(l<c&&l>1e-6){const u=a/l,h=o/l;i.x=e+u*c,i.z=n+h*c;const d=i.vx*u+i.vz*h;if(d<0)return i.vx-=(1+r)*d*u,i.vz-=(1+r)*d*h,{hit:!0,speed:-d}}return{hit:!1,speed:0}}function uo(i,t,e,n,s){const r=[-1,1];for(const a of r){const o=a*an,l=a*(an+Fn),c=-Ie,u=Ie;Zr(i,t,o,c,l,c,e*.72),Zr(i,t,o,u,l,u,e*.72),Zr(i,t,l,c,l,u,e*.55),n||Zr(i,t,o,c,o,u,.25);const h=Ph(i,t,o,c,gc,e*.96),d=Ph(i,t,o,u,gc,e*.96);n&&h.hit&&h.speed>2.2&&s.push({type:"post-hit",x:o,z:c,speed:h.speed}),n&&d.hit&&d.speed>2.2&&s.push({type:"post-hit",x:o,z:u,speed:d.speed})}}function Kr(i,t,e,n,s,r,a){const o=Math.hypot(e,n)||1,l=e/o,c=n/o;i.vx=l*s,i.vz=c*s,i.tumbleMax=r,i.tumbleTimer=r,i.stunTimer=Math.max(i.stunTimer,r),i.tumbleSpin=(l>=0?1:-1)*(10+Math.random()*4),i.squashImpulse=1,i.charging=!1,i.chargeRatio=0,i.swingTimer=0,a.push({type:"knockout",victimId:i.id,attackerId:t,x:i.x,z:i.z,heavy:r>=.6})}function Fv(i,t,e){const n=mn[i.petId],s=Math.max(0,Math.min(1,e)),r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a),l=i.team==="red"?an:-an,c=Math.atan2(-i.z,l-i.x);let u=i.facingAngle;if(o<n.stickLength*1.9){const p=Math.atan2(a,r);u=ra(p,c,.24)}const d=pn(c-u)>=0?1:-1,f=1.42;i.swingStartAngle=pn(u-d*f),i.swingTargetAngle=pn(u+d*f),i.swingDuration=n.swingDuration,i.swingTimer=n.swingDuration,i.swingPowerMul=1+s*.65,i.stickAngle=i.swingStartAngle,i.charging=!1,i.chargeRatio=0,i.squashImpulse=Math.max(i.squashImpulse,.45+s*.4)}function Ov(i,t,e){const n=[],s=Math.min(.05,Math.max(0,e));if(s<=0||i.phase==="ended")return n;if(i.phase==="faceoff"||i.phase==="overtime-intro")return i.phaseTimer-=s,i.phaseTimer<=0&&(i.phase="playing",i.phaseTimer=0),n;if(i.phase==="goal"){i.phaseTimer-=s;const h=Math.exp(-3.2*s);if(i.puck.vx*=h,i.puck.vz*=h,i.puck.x+=i.puck.vx*s,i.puck.z+=i.puck.vz*s,uo(i.puck,sn,.3,!0,n),i.phaseTimer<=0)if(i.isOvertime){i.phase="ended";const d=i.score.red>=i.score.blue?"red":"blue";n.push({type:"match-end",winner:d})}else Rh(i,Tl);return n}if(!i.isOvertime&&(i.timeLeft=Math.max(0,i.timeLeft-s),i.timeLeft<=0))if(i.score.red!==i.score.blue){i.phase="ended";const h=i.score.red>i.score.blue?"red":"blue";return n.push({type:"match-end",winner:h}),n}else return i.isOvertime=!0,Rh(i,1.05),i.phase="overtime-intro",n.push({type:"overtime"}),n;i.fightCooldown=Math.max(0,i.fightCooldown-s);const r=i.fight,a=new Set;if(r){const h=i.players.find(f=>f.id===r.redId),d=i.players.find(f=>f.id===r.blueId);if(!h||!d)i.fight=null;else{a.add(h.id),a.add(d.id),r.timer=Math.max(0,r.timer-s);const f=t[h.id],p=t[d.id];h.control!=="cpu"?(f!=null&&f.fightMash||f!=null&&f.swingRelease)&&(r.meter+=.2):r.meter+=.38*s,d.control!=="cpu"?(p!=null&&p.fightMash||p!=null&&p.swingRelease)&&(r.meter-=.2):r.meter-=.42*s,r.meter=Math.max(-1,Math.min(1,r.meter));const v=(r.maxTime-r.timer)*11.5;if(h.x=r.x+Math.cos(v)*.34,h.z=r.z+Math.sin(v)*.34,h.vx=0,h.vz=0,h.tumbleTimer=.08,h.tumbleMax=.2,h.tumbleSpin=14,d.x=r.x-Math.cos(v)*.34,d.z=r.z-Math.sin(v)*.34,d.vx=0,d.vz=0,d.tumbleTimer=.08,d.tumbleMax=.2,d.tumbleSpin=-14,r.timer<=0||Math.abs(r.meter)>=1){const g=r.meter>=0,m=g?h:d,x=g?d:h;m.hypeTimer=5,m.tumbleTimer=0,m.stunTimer=0,m.squashImpulse=.7;const y=g?1:-1;x.penaltyTimer=4,x.tumbleTimer=1.05,x.tumbleMax=1.05,x.stunTimer=4,x.vx=y*6.8,x.vz=(x.z>=0?1:-1)*2.2,x.squashImpulse=1,i.fight=null,i.fightCooldown=18,n.push({type:"fight-end",winnerId:m.id,loserId:x.id,winnerTeam:m.team,x:r.x,z:r.z})}}}const o=i.puck;for(const h of i.players){if(a.has(h.id))continue;const d=mn[h.petId],f=t[h.id]||{moveX:0,moveZ:0,chargeHeld:!1,swingRelease:!1,spinDir:0,dashPress:!1};h.dashTimer=Math.max(0,h.dashTimer-s),h.dashCooldown=Math.max(0,h.dashCooldown-s),h.stunTimer=Math.max(0,h.stunTimer-s),h.tumbleTimer=Math.max(0,h.tumbleTimer-s),h.puckHitCooldown=Math.max(0,h.puckHitCooldown-s),h.stickHitPlayerCooldown=Math.max(0,h.stickHitPlayerCooldown-s),h.squashImpulse=Math.max(0,h.squashImpulse-s*4.2),h.scrapHeat=Math.max(0,h.scrapHeat-s/4),h.hypeTimer=Math.max(0,h.hypeTimer-s),h.penaltyTimer=Math.max(0,h.penaltyTimer-s);const p=h.stunTimer>0||h.tumbleTimer>0||h.penaltyTimer>0;if(f.dashPress&&h.dashCooldown<=0&&!p){let x=f.moveX,y=f.moveZ,M=Math.hypot(x,y);M<.1&&(x=Math.cos(h.facingAngle),y=Math.sin(h.facingAngle),M=1),x/=M,y/=M;const b=h.hypeTimer>0?1.15:1;h.vx=x*d.dashSpeed*b,h.vz=y*d.dashSpeed*b,h.facingAngle=Math.atan2(y,x),h.dashTimer=d.dashDuration,h.dashCooldown=d.dashCooldown,h.squashImpulse=.65,h.skidding=!1,h.skidIntensity=0,n.push({type:"dash",x:h.x,z:h.z,team:h.team,playerId:h.id})}const v=p?0:Math.min(1,Math.hypot(f.moveX,f.moveZ)),g=Math.hypot(h.vx,h.vz);if(h.skidding=!1,h.skidIntensity=0,h.tumbleTimer>0||h.penaltyTimer>0){const x=Math.exp(-1.15*s);h.vx*=x,h.vz*=x}else if(h.dashTimer>0){const x=Math.exp(-d.glideDrag*.65*s);h.vx*=x,h.vz*=x}else if(v>.12){const x=f.moveX/v,y=f.moveZ/v,M=g>.1?(h.vx*x+h.vz*y)/g:1,b=(h.charging?.72:1)*(h.hypeTimer>0?1.15:1);if(g>2.2&&M<-.25){h.skidding=!0,h.skidIntensity=Math.min(1,(-M-.25)/.75),h.vx+=x*d.skidBrake*v*s,h.vz+=y*d.skidBrake*v*s;const _=Math.max(0,1-d.glideDrag*2.4*s);h.vx*=_,h.vz*=_}else{h.vx+=x*d.accel*v*b*s,h.vz+=y*d.accel*v*b*s;const _=d.maxSpeed*b,S=Math.hypot(h.vx,h.vz);if(S>_){const R=S+(_-S)*Math.min(1,9*s);h.vx=h.vx/S*R,h.vz=h.vz/S*R}}const T=Math.atan2(y,x);h.facingAngle=ra(h.facingAngle,T,12*s)}else{const x=Math.exp(-d.glideDrag*s);h.vx*=x,h.vz*=x,Math.hypot(h.vx,h.vz)<.05&&(h.vx=0,h.vz=0)}h.x+=h.vx*s,h.z+=h.vz*s,Ch(h,d.radius,h.tumbleTimer>0?.72:.35),uo(h,d.radius,.3,!1,n);const m=h.stickAngle;if(h.tumbleTimer>0)h.stickAngle=pn(h.stickAngle+h.tumbleSpin*.45*s),h.stickOmega=0;else if(h.swingTimer>0){h.swingTimer=Math.max(0,h.swingTimer-s);const x=1-h.swingTimer/Math.max(.01,h.swingDuration),y=1-(1-x)*(1-x),M=pn(h.swingTargetAngle-h.swingStartAngle);h.stickAngle=pn(h.swingStartAngle+M*y),h.stickOmega=pn(h.stickAngle-m)/s}else if(f.spinDir!==0&&!p)h.charging=!1,h.chargeRatio=0,h.stickOmega=f.spinDir*d.spinSpeed,h.stickAngle=pn(h.stickAngle+h.stickOmega*s);else if(f.swingRelease&&!p)Fv(h,o,h.chargeRatio),h.stickOmega=pn(h.swingTargetAngle-h.swingStartAngle)/Math.max(.05,h.swingDuration);else if(f.chargeHeld&&!p){h.charging=!0,h.chargeRatio=Math.min(1,h.chargeRatio+s/.6);const x=pn(h.facingAngle-1.15*(h.team==="red"?1:-1));h.stickAngle=ra(h.stickAngle,x,14*s),h.stickOmega=0}else{h.charging=!1,h.chargeRatio=0;const x=pn(h.facingAngle+(h.team==="red"?.52:-.52));h.stickAngle=ra(h.stickAngle,x,9*s),h.stickOmega=0}}for(const h of i.players){if(h.swingTimer<=0||h.stickHitPlayerCooldown>0||h.tumbleTimer>0)continue;const d=mn[h.petId],f=h.x+Math.cos(h.stickAngle)*d.stickLength,p=h.z+Math.sin(h.stickAngle)*d.stickLength;for(const v of i.players){if(v.id===h.id||v.team===h.team||v.tumbleTimer>0)continue;const g=mn[v.petId];if(yl(h.x,h.z,f,p,v.x,v.z).dist<g.radius+.24){const x=v.x-h.x,y=v.z-h.z,M=h.swingPowerMul>=1.25;if(h.stickHitPlayerCooldown=.26,h.scrapHeat+=.65,v.scrapHeat+=.65,M)Kr(v,h.id,x,y,9.2,.65,n);else{const b=Math.hypot(x,y)||1;v.vx+=x/b*5.6,v.vz+=y/b*5.6,v.stunTimer=Math.max(v.stunTimer,.18),v.squashImpulse=.78,n.push({type:"body-bump",x:v.x,z:v.z,speed:5.8,heavy:!1})}break}}}for(let h=0;h<i.players.length;h++)for(let d=h+1;d<i.players.length;d++){const f=i.players[h],p=i.players[d];if(a.has(f.id)||a.has(p.id))continue;const v=mn[f.petId],g=mn[p.petId],m=p.x-f.x,x=p.z-f.z,y=Math.hypot(m,x),M=v.radius+g.radius;if(y<M&&y>1e-5){const b=m/y,T=x/y,_=M-y,S=v.mass+g.mass;f.x-=b*_*(g.mass/S),f.z-=T*_*(g.mass/S),p.x+=b*_*(v.mass/S),p.z+=T*_*(v.mass/S);const R=p.vx-f.vx,A=p.vz-f.vz,L=R*b+A*T;if(L<0){const N=-1.72*L/(1/v.mass+1/g.mass);f.vx-=N/v.mass*b,f.vz-=N/v.mass*T,p.vx+=N/g.mass*b,p.vz+=N/g.mass*T;const W=f.dashTimer>0&&f.team!==p.team&&p.tumbleTimer<=0,I=p.dashTimer>0&&p.team!==f.team&&f.tumbleTimer<=0;if(W)Kr(p,f.id,b,T,8.8*(v.mass/g.mass),.65,n),f.squashImpulse=.6,f.scrapHeat+=.6,p.scrapHeat+=.6;else if(I)Kr(f,p.id,-b,-T,8.8*(g.mass/v.mass),.65,n),p.squashImpulse=.6,f.scrapHeat+=.6,p.scrapHeat+=.6;else if(-L>2){f.squashImpulse=Math.max(f.squashImpulse,.5),p.squashImpulse=Math.max(p.squashImpulse,.5);const U=(f.x+p.x)*.5,G=(f.z+p.z)*.5;if(n.push({type:"body-bump",x:U,z:G,speed:-L,heavy:-L>6.5}),f.team!==p.team&&f.penaltyTimer<=0&&p.penaltyTimer<=0&&f.tumbleTimer<=0&&p.tumbleTimer<=0&&(f.scrapHeat+=.55,p.scrapHeat+=.55,!i.fight&&i.fightCooldown<=0&&f.scrapHeat+p.scrapHeat>=2)){const D=f.team==="red"?f:p,F=f.team==="blue"?f:p;D.scrapHeat=0,F.scrapHeat=0,D.charging=!1,F.charging=!1,D.swingTimer=0,F.swingTimer=0,i.fight={redId:D.id,blueId:F.id,x:U,z:G,timer:2.8,maxTime:2.8,meter:0};const V=o.x-U,Z=o.z-G;Math.hypot(V,Z)<1.3&&(o.vx+=(V>=0?1:-1)*3.2,o.vz+=(Z>=0?1:-1)*3.2),n.push({type:"fight-start",redId:D.id,blueId:F.id,x:U,z:G})}}}}}o.hotTimer=Math.max(0,o.hotTimer-s);const l=2,c=s/l;let u=null;for(let h=0;h<l;h++){o.prevX=o.x,o.prevZ=o.z;const d=Math.exp(-.34*c);o.vx*=d,o.vz*=d,o.x+=o.vx*c,o.z+=o.vz*c;for(const m of i.players){const x=mn[m.petId],y=m.x+Math.cos(m.stickAngle)*x.stickLength,M=m.z+Math.sin(m.stickAngle)*x.stickLength,b=yl(m.x,m.z,y,M,o.x,o.z),T=sn+.26,_=m.tumbleTimer<=0&&(m.swingTimer>0||Math.abs(m.stickOmega)>4.5);if(b.dist<T&&m.puckHitCooldown<=0&&m.tumbleTimer<=0){let N=o.x-b.cx,W=o.z-b.cz;const I=Math.hypot(N,W);if(I>1e-5?(N/=I,W/=I):(N=Math.cos(m.facingAngle),W=Math.sin(m.facingAngle)),_){const U=m.stickOmega>=0?1:-1,G=-Math.sin(m.stickAngle)*U,D=Math.cos(m.stickAngle)*U;let F=G*.62+Math.cos(m.facingAngle)*.38+N*.22,V=D*.62+Math.sin(m.facingAngle)*.38+W*.22;const Z=Math.hypot(F,V)||1;F/=Z,V/=Z;const $=m.swingTimer>0?m.swingPowerMul:.92,ft=x.shotPower*$+Math.hypot(m.vx,m.vz)*.35;o.vx=F*ft,o.vz=V*ft,o.spin=U*(8+$*6),o.lastTouchedTeam=m.team,o.lastTouchedId=m.id,o.hotTimer=$>1.25?.55:.22,m.puckHitCooldown=.14,m.squashImpulse=Math.max(m.squashImpulse,$>1.22?.8:.45),o.x=b.cx+N*(T+.04),o.z=b.cz+W*(T+.04),n.push({type:"stick-hit",x:o.x,z:o.z,power:ft,team:m.team,playerId:m.id,charged:$>1.22})}else{o.x=b.cx+N*T,o.z=b.cz+W*T;const U=o.vx-m.vx,G=o.vz-m.vz,D=U*N+G*W;D<0&&(o.vx-=1.28*D*N,o.vz-=1.28*D*W),o.vx+=m.vx*.14,o.vz+=m.vz*.14,o.lastTouchedTeam=m.team,o.lastTouchedId=m.id}}const S=o.x-m.x,R=o.z-m.z,A=Math.hypot(S,R),L=x.radius+sn;if(A<L&&A>1e-5){const N=S/A,W=R/A;Math.hypot(o.vx,o.vz)>15.5&&o.lastTouchedTeam&&o.lastTouchedTeam!==m.team&&m.tumbleTimer<=0&&Kr(m,o.lastTouchedId,o.vx,o.vz,7.2,.55,n),o.x=m.x+N*L,o.z=m.z+W*L;const U=o.vx-m.vx,G=o.vz-m.vz,D=U*N+G*W;D<0&&(o.vx-=1.45*D*N,o.vz-=1.45*D*W),o.lastTouchedTeam=m.team,o.lastTouchedId=m.id}}const f=Math.hypot(o.vx,o.vz);f>Ia&&(o.vx=o.vx/f*Ia,o.vz=o.vz/f*Ia);const p=Ch(o,sn,hf);p.hit&&p.hitSpeed>2.5&&n.push({type:"wall-hit",x:p.hx,z:p.hz,speed:p.hitSpeed}),uo(o,sn,.72,!0,n);const v=Math.abs(o.z)<Ie-sn*.25,g=an+sn*.4;if(v){if(o.vx>0&&o.prevX<=g&&o.x>g&&o.x<an+Fn){u="red";break}if(o.vx<0&&o.prevX>=-g&&o.x<-g&&o.x>-9.75){u="blue";break}}}return u&&(i.score[u]+=1,i.lastScoringTeam=u,i.phase="goal",i.phaseTimer=df,n.push({type:"goal",scoringTeam:u,scorerId:o.lastTouchedTeam===u?o.lastTouchedId:null,x:o.x,z:o.z})),n}let Jr=null;function Ii(i,t,e=1,n=1){const s=new zi(i);return s.wrapS=ir,s.wrapT=ir,s.repeat.set(e,n),s.colorSpace=Fe,s.anisotropy=4,s.needsUpdate=!0,s}const zv={cols:10,rows:5,vStart:.14,vEnd:.62};function Td(i,t){const{cols:e,rows:n,vStart:s,vEnd:r}=zv;if(t<s-.05||t>r+.05)return{pillow:0,groove:0,mask:0};const a=Math.max(0,Math.min(1,(r+.02-t)/.12)),o=Math.max(0,Math.min(1,(t-(s-.02))/.1)),l=a*o;if(l<=.001)return{pillow:0,groove:0,mask:0};const u=(r-t)/(r-s)*n,h=Math.floor(u),d=u-h,f=(h&1)*.5,p=((i*e-f)%e+e)%e,g=(p-Math.floor(p)-.5)*1.4,m=d*.92,x=Math.hypot(g,m),y=Math.max(0,1-Math.pow(Math.min(1,x/.9),2)),M=Math.exp(-Math.pow((x-.86)/.13,2));return{pillow:y*l,groove:M*l,mask:l}}function Bv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");return e.fillStyle="#f6f2e7",e.fillRect(0,0,256,256),t}function kv(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#f6f2e7",e.fillRect(0,0,512,512);const n=a=>(.5+a/(Math.PI*2))*512,s=a=>(.5-a/Math.PI)*512;for(const a of[-1,1]){const o=n(a*.435),l=s(.01),c=512*.052,u=512*.104;e.save(),e.translate(o,l),e.scale(1,u/c);const h=e.createRadialGradient(0,0,c*.45,0,0,c*1.18);h.addColorStop(0,"rgba(174, 158, 136, 0.28)"),h.addColorStop(.62,"rgba(182, 166, 144, 0.16)"),h.addColorStop(1,"rgba(188, 174, 152, 0.0)"),e.fillStyle=h,e.beginPath(),e.arc(0,0,c*1.18,0,Math.PI*2),e.fill(),e.restore()}{const a=n(0),o=s(-.2),l=512*.055,c=512*.095;e.save(),e.translate(a,o),e.scale(1,c/l);const u=e.createRadialGradient(0,0,l*.1,0,0,l);u.addColorStop(0,"rgba(255, 250, 240, 0.46)"),u.addColorStop(1,"rgba(255, 250, 240, 0.0)"),e.fillStyle=u,e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.fill(),e.restore()}{const a=n(0),o=s(-.185),l=s(-.255),c=s(-.315),u=512*.022;e.save(),e.strokeStyle="#627385",e.lineWidth=3,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(a,o),e.lineTo(a,l),e.stroke(),e.beginPath(),e.moveTo(a,l),e.bezierCurveTo(a-u*.18,c+2.5,a-u*.78,c+2.5,a-u,l-1.5),e.stroke(),e.beginPath(),e.moveTo(a,l),e.bezierCurveTo(a+u*.18,c+2.5,a+u*.78,c+2.5,a+u,l-1.5),e.stroke(),e.restore()}const r=(a,o,l,c,u,h)=>{const d=n(a*o),f=s(l),p=n(a*(o+c)),v=s(l+u),g=p-d,m=v-f,x=Math.hypot(g,m),y=-m/x,M=g/x,b=d+g*.62,T=f+m*.62;e.save(),e.fillStyle="#7b90a6",e.beginPath(),e.moveTo(d,f),e.quadraticCurveTo(b+y*h,T+M*h,p,v),e.quadraticCurveTo(b-y*h,T-M*h,d,f),e.closePath(),e.fill(),e.restore()};for(const a of[-1,1])r(a,.58,-.07,.25,.065,3.8),r(a,.6,-.155,.3,-.015,4.4),r(a,.57,-.24,.26,-.105,4);return t}function Gv(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d",{willReadFrequently:!0});e.fillStyle="#f6f2e7",e.fillRect(0,0,512,512);const n=e.getImageData(0,0,512,512),s=n.data;for(let r=0;r<512;r++){const a=1-r/512;for(let o=0;o<512;o++){const l=o/512,{pillow:c,groove:u,mask:h}=Td(l,a);if(h<=.001)continue;const d=(r*512+o)*4,f=1+c*.02-u*.075;s[d]=Math.max(0,Math.min(255,Math.round(s[d]*f))),s[d+1]=Math.max(0,Math.min(255,Math.round(s[d+1]*(f-u*.01)))),s[d+2]=Math.max(0,Math.min(255,Math.round(s[d+2]*(f-u*.025))))}}return e.putImageData(n,0,0),t}function Hv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#f6f2e7",e.fillRect(0,0,256,256),e.lineCap="round";for(let n=1;n<=5;n++){const s=n/6*256;e.strokeStyle="rgba(176, 160, 136, 0.34)",e.lineWidth=4,e.beginPath(),e.moveTo(256*.1,256*.5+(s-256*.5)*.34),e.lineTo(256*.84,s),e.stroke()}return t}function Vv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#b47d4d",e.fillRect(0,0,256,256),e.lineCap="round";for(let n=1;n<=5;n++){const s=n/6*256;e.strokeStyle="rgba(120, 74, 36, 0.36)",e.lineWidth=4.5,e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke()}return t}function Wv(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#24272c",e.fillRect(0,0,512,512);const n=512*.5,s=(r=0)=>{e.beginPath(),e.moveTo(n,512*(.48-r*.018)),e.bezierCurveTo(n+512*(.042+r*.01),512*(.295-r*.018),n+512*(.172+r*.014),512*(.315-r*.018),n+512*(.188+r*.014),512*.52),e.bezierCurveTo(n+512*(.192+r*.014),512*(.69+r*.018),n+512*(.11+r*.01),512*(.785+r*.018),n,512*(.795+r*.018)),e.bezierCurveTo(n-512*(.11+r*.01),512*(.785+r*.018),n-512*(.192+r*.014),512*(.69+r*.018),n-512*(.188+r*.014),512*.52),e.bezierCurveTo(n-512*(.172+r*.014),512*(.315-r*.018),n-512*(.042+r*.01),512*(.295-r*.018),n,512*(.48-r*.018)),e.closePath()};e.save(),e.filter="blur(2.5px)",s(.35),e.fillStyle="#c8baa0",e.fill(),e.restore(),e.save(),s(0),e.fillStyle="#efe2c7",e.fill(),e.clip();for(const r of[-1,1]){const a=n+r*512*.12,o=512*.65,l=512*.106,c=e.createRadialGradient(a,o,l*.1,a,o,l);c.addColorStop(0,"rgba(220, 108, 72, 0.84)"),c.addColorStop(.46,"rgba(224, 122, 88, 0.52)"),c.addColorStop(.8,"rgba(228, 140, 106, 0.16)"),c.addColorStop(1,"rgba(228, 140, 106, 0.0)"),e.fillStyle=c,e.beginPath(),e.arc(a,o,l,0,Math.PI*2),e.fill()}return e.restore(),t}function Xv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#262a30",e.fillRect(0,0,256,256);const n=32;e.strokeStyle="rgba(130, 142, 158, 0.64)",e.lineWidth=2.4;for(let s=16;s<256;s+=n)e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();e.strokeStyle="rgba(84, 92, 104, 0.34)",e.lineWidth=1.2;for(let s=0;s<=256;s+=n)e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();return t}function qv(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,52,64,64,60);return n.addColorStop(0,"rgba(90, 116, 128, 1.0)"),n.addColorStop(.76,"rgba(90, 116, 128, 1.0)"),n.addColorStop(1,"rgba(90, 116, 128, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128),t}function Yv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=256*.5,s=256*.5;e.fillStyle="#40454C",e.fillRect(0,0,256,256),e.strokeStyle="rgba(249, 246, 240, 0.22)",e.lineWidth=6,e.beginPath(),e.arc(n,s,256*.41,0,Math.PI*2),e.stroke();const r=5,a=256*.24,o=256*.115;e.fillStyle="#F9F6F0",e.beginPath();for(let l=0;l<r*2;l++){const c=l%2===0?a:o,u=l*Math.PI/r-Math.PI/2,h=n+Math.cos(u)*c,d=s+Math.sin(u)*c;l===0?e.moveTo(h,d):e.lineTo(h,d)}return e.closePath(),e.lineJoin="round",e.lineWidth=8,e.strokeStyle="#F9F6F0",e.stroke(),e.fill(),t}function Es(){if(Jr)return Jr;const i=new zi(qv());i.colorSpace=Fe,i.needsUpdate=!0;const t=new zi(Yv());t.colorSpace=Fe,t.anisotropy=4,t.needsUpdate=!0;const e=Ii(kv(),!0,1,1);return e.wrapT=zn,Jr={yutuAlbedo:Ii(Bv(),!0,1,1),yutuHeadAlbedo:e,koiBodyAlbedo:Ii(Gv(),!0,1,1),koiTailAlbedo:Ii(Hv(),!0,1,1),koiFinAlbedo:Ii(Vv(),!0,1,1),magpieHeadAlbedo:Ii(Wv(),!0,1,1),magpieWingAlbedo:Ii(Xv(),!0,1,1),contactShadow:i,puckTopAlbedo:t},Jr}const wl=["glasses-cat","tabby-cat","cream-pup","caramel-pup"];function be(i){return new he({color:i,roughness:.88,metalness:0,envMapIntensity:.04})}let $r=null;function Zv(){return $r||($r=[{symbol:"♥",bg:"#F6EFE4",fg:"#E57A6E"},{symbol:"★",bg:"#F6EFE4",fg:"#5CAEB2"},{symbol:"!",bg:"#F6EFE4",fg:"#E57A6E"},{symbol:"✦",bg:"#F6EFE4",fg:"#5CAEB2"}].map(({symbol:t,bg:e,fg:n})=>{const s=document.createElement("canvas");s.width=s.height=96;const r=s.getContext("2d");r.fillStyle=e,r.beginPath(),r.arc(48,48,36,0,Math.PI*2),r.fill(),r.fillStyle=n,r.font='600 44px "Fredoka", "Nunito", system-ui, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(t,48,50);const a=new zi(s);return a.colorSpace=Fe,a}),$r)}let fo=null,po=null,mo=null;function Bs(i,t,e,n,s=1,r=.38){fo||(fo=new he({color:16513266,roughness:.58,metalness:0,envMapIntensity:.05})),po||(po=new he({color:1446930,roughness:.34,metalness:0,envMapIntensity:.12})),mo||(mo=new me({color:16777215,toneMapped:!1}));const a=new Ot(.102*s,18,14),o=new Ot(.062*s,16,12),l=new Ot(.018*s,8,8);for(const c of[-1,1]){const u=new Ht;u.position.set(c*n,t,e),u.rotation.y=c*r,i.add(u);const h=new X(a,fo);h.scale.set(1,1.04,.28),u.add(h);const d=new X(o,po);d.scale.set(1,1.03,.26),d.position.set(-c*.012*s,-.004*s,.016*s),u.add(d);const f=new X(l,mo);f.position.set(-c*.012*s-.018*s,.017*s,.028*s),u.add(f)}}function ks(i,t,e){const n=be(t),s=new xn(.085,.22,6,10),r=new Ht;r.position.set(-.36,.68,0);const a=new X(s,n);a.position.set(-.04,-.1,0),a.rotation.z=-.24,r.add(a),i.add(r);const o=new Ht;o.position.set(.36,.68,0);const l=new X(s,n);l.position.set(.04,-.1,0),l.rotation.z=.24,o.add(l),i.add(o);const c=be(e),u=new ge(.085,.08,.24,12);for(const h of[-1,1]){const d=new X(u,c);d.position.set(h*.145,.14,0),i.add(d)}return{armL:r,armR:o}}function Ad(i,t,e=0){const n=new Ht,s=new X(new un(1.12,.86),new me({map:t,transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.set(0,.014,.04),n.add(s);const r=new Ht;n.add(r);let a,o,l=1.62;if(i==="glasses-cat"){const h=new X(new ge(.3,.34,.56,20),be(15039086));h.position.y=.52,r.add(h);const d=new X(new Ot(.38,22,18),be(5393997));d.scale.set(1.06,.92,.96),d.position.y=1.06,r.add(d);const f=new Gn(.15,.42,14);for(const x of[-1,1]){const y=new X(f,be(5393997));y.position.set(x*.21,1.46,-.02),y.rotation.z=-x*.1,r.add(y)}const p=new Ln(.138,.018,8,20),v=be(15039086);for(const x of[-1,1]){const y=new X(p,v);y.position.set(x*.155,1.07,.365),r.add(y)}Bs(r,1.07,.33,.155,.88,.36);const g=new X(new Ot(.028,10,8),be(5393997));g.position.set(0,.99,.365),r.add(g);const m=ks(r,15039086,5393997);a=m.armL,o=m.armR,l=1.88}else if(i==="tabby-cat"){const h=new X(new ge(.3,.36,.56,20),be(9352347));h.position.y=.52,r.add(h);const d=new X(new Ot(.37,22,18),be(11054771));d.scale.set(1.06,.94,.96),d.position.y=1.06,r.add(d);const f=new X(new Ot(.135,14,12),be(16184039));f.scale.set(1.15,.76,.78),f.position.set(0,.96,.31),r.add(f);const p=new Gn(.13,.28,12);for(const g of[-1,1]){const m=new X(p,be(11054771));m.position.set(g*.23,1.38,-.02),m.rotation.z=-g*.24,r.add(m)}Bs(r,1.09,.32,.155,.92,.38);const v=ks(r,9352347,16184039);a=v.armL,o=v.armR,l=1.72}else if(i==="cream-pup"){const h=new X(new ge(.28,.35,.56,20),be(10991751));h.position.y=.52,r.add(h);const d=new X(new Ot(.37,22,18),be(16184039));d.scale.set(1.04,.95,.96),d.position.y=1.06,r.add(d);const f=new xn(.09,.22,6,10);for(const g of[-1,1]){const m=new X(f,be(14202772));m.position.set(g*.36,1.02,0),m.rotation.z=g*.36,r.add(m)}Bs(r,1.09,.34,.155,1.14,.38);const p=new X(new Ot(.032,10,8),be(14202772));p.position.set(0,.99,.36),r.add(p);const v=ks(r,10991751,16184039);a=v.armL,o=v.armR,l=1.66}else if(i==="caramel-pup"){const h=new X(new ge(.33,.36,.58,20),be(11831652));h.position.y=.52,r.add(h);const d=new X(new ge(.35,.365,.24,20),be(15039086));d.position.y=.34,r.add(d);const f=new X(new Ot(.39,22,18),be(11831652));f.scale.set(1.08,.92,.96),f.position.y=1.08,r.add(f);const p=new X(new Ot(.14,14,12),be(16184039));p.scale.set(1.15,.82,.74),p.position.set(0,.99,.33),r.add(p);const v=new Ot(.125,14,12);for(const x of[-1,1]){const y=new X(v,be(11831652));y.position.set(x*.31,1.37,-.02),r.add(y)}Bs(r,1.12,.335,.16,.94,.38);const g=new X(new Ot(.032,10,8),be(11831652));g.position.set(0,1.02,.42),r.add(g);const m=ks(r,11831652,11831652);a=m.armL,o=m.armR,l=1.72}else{const h=new X(new xn(.35,.34,10,18),be(14851675));h.position.y=.56,r.add(h);const d=new X(new Gn(.25,.25,4),be(8015414));d.rotation.x=Math.PI,d.rotation.y=Math.PI/4,d.position.set(0,.77,.25),r.add(d);const f=new X(new Ot(.35,22,18),be(14851675));f.scale.set(1.04,.88,1.12),f.position.set(0,1.1,.04),r.add(f);const p=new X(new Ot(.165,14,12),be(8015414));p.scale.set(1.18,.78,.68),p.position.set(0,1.03,.39),r.add(p);const v=new xn(.06,.08,6,8);for(const m of[-1,1]){const x=new X(v,be(8015414));x.position.set(m*.22,1.38,-.08),x.rotation.z=-m*.18,r.add(x)}Bs(r,1.17,.375,.155,.88,.34);const g=ks(r,14851675,8015414);a=g.armL,o=g.armR,l=1.66}r.traverse(h=>{h instanceof X&&(h.castShadow=!1,h.receiveShadow=!1)});const c=Zv(),u=new Hl(new ya({map:c[e%c.length],transparent:!0,opacity:0,depthTest:!1,toneMapped:!1}));return u.scale.set(.46,.46,1),u.position.set(0,l+.16,0),u.renderOrder=25,n.add(u),{group:n,bodyRoot:r,armL:a,armR:o,cheerSprite:u,baseCheerY:l+.16}}function Gs(i,t,e){const n=new Yn;return n.moveTo(-i+e,-t),n.lineTo(i-e,-t),n.quadraticCurveTo(i,-t,i,-t+e),n.lineTo(i,t-e),n.quadraticCurveTo(i,t,i-e,t),n.lineTo(-i+e,t),n.quadraticCurveTo(-i,t,-i,t-e),n.lineTo(-i,-t+e),n.quadraticCurveTo(-i,-t,-i+e,-t),n}function Kv(){const e=document.createElement("canvas");e.width=1536,e.height=920;const n=e.getContext("2d");n.fillStyle=ce.iceGroundHex,n.fillRect(0,0,1536,920),n.fillStyle="rgba(255, 245, 228, 0.045)";for(let h=0;h<420;h++){const d=(h*733+19)%1536,f=(h*419+37)%920;n.fillRect(d,f,3,2)}const s=h=>(h+rn)/(rn*2)*1536,r=h=>(h+$e)/($e*2)*920,a=1536/(rn*2);n.strokeStyle=ce.chalkLineHex,n.lineCap="butt",n.lineJoin="round",n.lineWidth=24,n.beginPath(),n.moveTo(1536*.5,0),n.lineTo(1536*.5,920),n.stroke(),n.fillStyle=ce.iceGroundHex,n.beginPath(),n.arc(1536*.5,920*.5,1.95*a,0,Math.PI*2),n.fill(),n.lineWidth=24,n.stroke(),n.fillStyle=ce.chalkLineHex,n.beginPath(),n.arc(1536*.5,920*.5,13,0,Math.PI*2),n.fill(),n.lineWidth=20;const o=1.45*a,l=(Ie*2+.52)*a,c=r(0)-l*.5;n.strokeRect(s(-an),c,o,l),n.strokeRect(s(an)-o,c,o,l);const u=new zi(e);return u.colorSpace=Fe,u.anisotropy=8,u}function Lh(i,t){const e=i==="red"?-1:1,n=new Ht,s=ri[i].primary,r=new he({color:ce.chalkWhite,roughness:.78,metalness:0,envMapIntensity:.04}),a=new he({color:s,roughness:.72,metalness:0,envMapIntensity:.04}),o=new me({color:16051940,transparent:!0,opacity:.76,toneMapped:!1}),l=new me({color:ce.chalkWhite,transparent:!0,opacity:.22,side:Sn,depthWrite:!1,toneMapped:!1}),c=e*an,u=e*(an+Fn),h=1.42,d=Fn,f=new X(new un(Fn*1.38,Ie*2.28),new me({map:t,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.position.set((c+u)*.5,.011,.04),n.add(f);const p=.092,v=new ge(p,p,d,14);v.rotateZ(Math.PI/2);const g=new X(v,a);g.position.set((c+u)*.5,p,-Ie),n.add(g);const m=new X(v,a);m.position.set((c+u)*.5,p,Ie),n.add(m);const x=new ge(p,p,Ie*2,14);x.rotateX(Math.PI/2);const y=new X(x,a);y.position.set(u,p,0),n.add(y);const M=new Ot(p*1.02,12,10);for(const Z of[-1,1]){const $=new X(M,a);$.position.set(u,p,Z*Ie),n.add($)}const b=.12,T=new ge(b,b,h,16),_=new X(T,r);_.position.set(c,h*.5,-Ie),n.add(_);const S=new X(T,r);S.position.set(c,h*.5,Ie),n.add(S);const R=new ge(b,b,Ie*2,16);R.rotateX(Math.PI/2);const A=new X(R,r);A.position.set(c,h,0),n.add(A);const L=new Ot(b*1.03,14,12);for(const Z of[-1,1]){const $=new X(L,r);$.position.set(c,h,Z*Ie),n.add($)}const N=Math.hypot(Fn,h-p),W=new X(new un(Ie*2,N),l);W.position.set((c+u)*.5,(h+p)*.5,0),W.rotation.y=e>0?-Math.PI/2:Math.PI/2,W.rotation.x=Math.atan2(Fn,h-p),n.add(W);const I=new Yn;I.moveTo(0,p),I.lineTo(e*Fn,p),I.lineTo(0,h),I.closePath();const U=new Ea(I);for(const Z of[-1,1]){const $=new X(U,l);$.position.set(c,0,Z*Ie),n.add($)}const G=7,D=Math.hypot(Fn,h*.92),F=new ge(.02,.02,D,6);for(let Z=0;Z<=G;Z++){const $=-Ie+Z/G*Ie*2,ft=new X(F,o);ft.position.set((c+u)*.5,h*.53,$),ft.rotation.z=e*Math.atan2(Fn,h*.92),n.add(ft)}const V=new ge(.018,.018,Ie*2,6);V.rotateX(Math.PI/2);for(let Z=1;Z<=4;Z++){const $=Z/5,ft=c+(u-c)*$,It=h*(1-$*.84)+p*$,it=new X(V,o);it.position.set(ft,It,0),n.add(it)}return n.traverse(Z=>{Z instanceof X&&(Z.castShadow=!1,Z.receiveShadow=!1)}),n}function Jv(i,t=1){const e=new Ht,n=new X(new un(1.75,1.38),new me({map:i,transparent:!0,opacity:.24,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.set(0,.015,.08),e.add(n);const s=new he({color:14203538,roughness:.88,metalness:0}),r=new X(new ge(.14,.19,.55,12),s);r.position.y=.28,e.add(r);const a=new he({color:9943722,roughness:.88,metalness:0}),o=new he({color:11324089,roughness:.88,metalness:0}),l=new he({color:ce.chalkWhite,roughness:.82,metalness:0}),c=new X(new Gn(.82,1.05,18),a);c.position.y=.92,e.add(c);const u=new X(new Gn(.62,.92,18),o);u.position.y=1.48,e.add(u);const h=new X(new Gn(.32,.44,16),l);h.position.y=1.88,e.add(h);const d=new X(new Ot(.085,12,10),l);return d.position.y=2.08,e.add(d),e.scale.setScalar(t),e}function $v(i){const t=new Ht;i.add(t);const e=Es(),n=new X(new un(96,96),new me({color:ce.iceShade,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=-.15,t.add(n);const s=Kv(),r=Gs(rn,$e,_i),a=new Ea(r,18),o=a.attributes.position,l=new Float32Array(o.count*2);for(let O=0;O<o.count;O++){const et=o.getX(O),Q=o.getY(O);l[O*2]=(et+rn)/(rn*2),l[O*2+1]=(Q+$e)/($e*2)}a.setAttribute("uv",new ze(l,2)),a.rotateX(-Math.PI/2);const c=new X(a,new me({map:s,toneMapped:!1}));c.position.y=0,t.add(c);const u=.34,h=Gs(rn+u,$e+u,_i+u*.85),d=Gs(rn-.02,$e-.02,_i);h.holes.push(d);const f=new Pn(h,{depth:.08,bevelEnabled:!1,curveSegments:20});f.rotateX(Math.PI/2);const p=new X(f,new me({color:ce.chalkWhite,toneMapped:!1}));p.position.y=.06,t.add(p);const v=u-.02,g=.28,m=Gs(rn+v+g,$e+v+g,_i+(v+g)*.85),x=Gs(rn+v,$e+v,_i+v*.85);m.holes.push(x);const y=new Pn(m,{depth:.46,bevelEnabled:!0,bevelThickness:.028,bevelSize:.025,bevelSegments:3,curveSegments:20});y.rotateX(Math.PI/2);const M=new X(y,new he({color:ce.paleOak,roughness:.86,metalness:0}));M.position.y=.28,t.add(M);const b=new Pn(m,{depth:.075,bevelEnabled:!0,bevelThickness:.032,bevelSize:.035,bevelSegments:4,curveSegments:20});b.rotateX(Math.PI/2);const T=new X(b,new he({color:ce.chalkWhite,roughness:.78,metalness:0}));T.position.y=.37,t.add(T);const _=[[-10.8,-8.35,1.02],[-12.3,-7.55,.78],[11.2,-8.45,.96],[12.7,-7.35,.74]];for(const[O,et,Q]of _){const rt=Jv(e.contactShadow,Q);rt.position.set(O,-.14,et),t.add(rt)}const S=Lh("red",e.contactShadow),R=Lh("blue",e.contactShadow);t.add(S,R);const A=new Ht,L=new X(new ge(sn,sn*1.04,.21,24),new he({color:ce.puckBody,roughness:.62,metalness:.02}));L.position.y=.105,L.castShadow=!1,L.receiveShadow=!1,A.add(L);const N=new X(new pa(sn*.94,24),new me({map:e.puckTopAlbedo,toneMapped:!1}));N.rotation.x=-Math.PI/2,N.position.y=.212,A.add(N);const W=new X(new un(sn*2.5,sn*2),new me({map:e.contactShadow,transparent:!0,opacity:.26,depthWrite:!1,toneMapped:!1}));W.rotation.x=-Math.PI/2,W.position.set(0,.012,.03),A.add(W);const I=new X(new Ni(sn*1.15,sn*1.62,22),new me({color:ce.signalGold,transparent:!0,opacity:0,depthWrite:!1}));I.rotation.x=-Math.PI/2,I.position.y=.025,A.add(I),t.add(A);const U=7,G=[],D=[],F=new pa(sn*.85,14);F.rotateX(-Math.PI/2);for(let O=0;O<U;O++){const et=new me({color:ce.signalGold,transparent:!0,opacity:0,depthWrite:!1}),Q=new X(F,et);Q.position.y=.02,t.add(Q),G.push(Q)}const V=[],Z=new Wn(.16,.16,.16),$=[],ft=new Ni(.32,.5,24);ft.rotateX(-Math.PI/2);const It=(O,et,Q,rt,ot,K=4.2)=>{for(let j=0;j<ot;j++){const lt=new me({color:rt,transparent:!0,opacity:.95}),C=new X(Z,lt);C.position.set(O,et,Q);const H=Math.random()*Math.PI*2,J=K*(.45+Math.random()*.75);t.add(C),V.push({mesh:C,vx:Math.cos(H)*J,vy:1.8+Math.random()*2.8,vz:Math.sin(H)*J,life:.35+Math.random()*.28,maxLife:.55,gravity:9.8,spin:(Math.random()-.5)*12})}},it=(O,et,Q,rt=2.6)=>{const ot=new me({color:Q,transparent:!0,opacity:.9,side:Sn,depthWrite:!1}),K=new X(ft,ot);K.position.set(O,.05,et),K.scale.set(.35,1,.35),t.add(K),$.push({mesh:K,age:0,duration:.26,maxScale:rt})},xt=(O,et,Q)=>{const rt=Q==="red"?[ce.signalCoral,ce.signalGold,ce.chalkWhite,ce.signalOrange]:[ce.signalCyan,ce.signalGold,ce.chalkWhite,7788252];for(let ot=0;ot<32;ot++){const K=rt[ot%rt.length],j=new me({color:K,transparent:!0,opacity:1}),lt=new X(Z,j);lt.scale.set(1.25,.45,1.25),lt.position.set(O,.6,et);const C=Math.random()*Math.PI*2,H=3.2+Math.random()*6.8;t.add(lt),V.push({mesh:lt,vx:Math.cos(C)*H,vy:4.5+Math.random()*5.4,vz:Math.sin(C)*H,life:.85+Math.random()*.55,maxLife:1.35,gravity:8.6,spin:(Math.random()-.5)*16})}},wt={red:0,blue:0},Ft=[[-6.2,-7.85,.92],[6.4,-7.85,.92],[-2.4,-7.9,.9],[2.6,-7.9,.9],[-8.5,-7.75,.88],[8.7,-7.75,.88],[-4.3,-8.35,.88],[4.5,-8.35,.88],[0,-8.25,.94],[-12.9,-4.1,.9],[12.9,-4.1,.9],[-13,-.6,.88]],mt=[];let Pt=2,fe=6.5,Lt=0;Ft.forEach(([O,et,Q],rt)=>{const ot=wl[rt%wl.length],K=Ad(ot,e.contactShadow,rt),j=Math.abs(O)>11.5,lt=j?O+(O<0?-2.2:2.2):O,C=j?et:et-2.3,H=rt<Pt;K.group.scale.setScalar(Q),K.group.position.set(H?O:lt,-.14,H?et:C),K.group.visible=H,t.add(K.group),mt.push({rig:K,seatX:O,seatZ:et,startX:lt,startZ:C,walkProgress:H?1:0,scale:Q,phase:rt*1.37,active:H})});const Wt=O=>{Pt=Math.max(2,Math.min(mt.length,O)),mt.forEach((et,Q)=>{const rt=Q<Pt;rt&&!et.active?(et.active=!0,et.walkProgress=0,et.rig.group.position.set(et.startX,-.14,et.startZ),et.rig.group.visible=!0):rt||(et.active=!1,et.walkProgress=0,et.rig.group.visible=!1)})},Kt=(O=1)=>{Wt(Pt+O)},st=(O=1.8)=>{Lt=Math.max(Lt,O)},ht=new Ht;ht.visible=!1;const pt=new me({color:16381680,transparent:!0,opacity:.84,toneMapped:!1}),bt=new Ot(.52,14,12),_t=[];for(let O=0;O<6;O++){const et=new X(bt,pt),Q=O/6*Math.PI*2;et.position.set(Math.cos(Q)*.55,.52+O%2*.25,Math.sin(Q)*.55),ht.add(et),_t.push(et)}const Xt=new wa(.16,0),Dt=new me({color:16183268,transparent:!0,opacity:.72,toneMapped:!1}),jt=[];for(let O=0;O<4;O++){const et=new X(Xt,Dt);ht.add(et),jt.push(et)}const ne=new Ht,re=new ge(.05,.055,1.15,8);re.rotateZ(Math.PI/2);const B=new X(re,new he({color:ri.red.primary,roughness:.78}));B.position.set(-1.15,.06,.65),B.rotation.y=.55;const Ae=new X(re,new he({color:ri.blue.primary,roughness:.78}));Ae.position.set(1.18,.06,-.58),Ae.rotation.y=-.75,ne.add(B,Ae),ht.add(ne);const qt=document.createElement("canvas");qt.width=360,qt.height=96;const Gt=qt.getContext("2d"),gt=new zi(qt);gt.colorSpace=Fe;const xe=new Hl(new ya({map:gt,transparent:!0,depthTest:!1,toneMapped:!1}));xe.scale.set(2.9,.78,1),xe.position.set(0,2.35,0),xe.renderOrder=35,ht.add(xe);const zt=O=>{if(Gt.clearRect(0,0,qt.width,qt.height),!O){xe.visible=!1;return}xe.visible=!0,Gt.save(),Gt.shadowColor="rgba(74, 52, 30, 0.16)",Gt.shadowBlur=10,Gt.shadowOffsetY=4,Gt.fillStyle="#F6EFE4",Gt.beginPath(),Gt.roundRect(14,10,332,60,30),Gt.fill(),Gt.restore(),Gt.fillStyle="#F6EFE4",Gt.beginPath(),Gt.moveTo(168,68),Gt.lineTo(192,68),Gt.lineTo(180,86),Gt.closePath(),Gt.fill(),Gt.font='600 26px "Fredoka", "Nunito", ui-rounded, system-ui, sans-serif',Gt.textAlign="center",Gt.textBaseline="middle",Gt.fillStyle="#2C2F2C",Gt.fillText(O,180,41),gt.needsUpdate=!0};zt(""),t.add(ht);let Bt=0;return{root:t,puckGroup:A,puckHotRing:I,goalNets:{red:S,blue:R},goalShake:wt,particles:V,spawnBurst:It,spawnImpactRing:it,spawnGoalConfetti:xt,setSpectatorCount:Wt,addSpectator:Kt,cheerSpectators:st,setFightQuip:zt,updateFightCloud:(O,et,Q,rt)=>{ht.visible=O,O&&(Bt+=rt,ht.position.set(et,0,Q),_t.forEach((ot,K)=>{const j=Bt*5.4+K/_t.length*Math.PI*2;ot.position.set(Math.cos(j)*.56,.52+K%2*.25,Math.sin(j)*.56);const lt=.78+Math.sin(Bt*11+K*1.4)*.28;ot.scale.setScalar(lt)}),jt.forEach((ot,K)=>{const j=Bt*6.5+K*Math.PI/2;ot.position.set(Math.cos(j)*1.15,.95+Math.sin(Bt*9+K)*.3,Math.sin(j)*1.15),ot.rotation.y=Bt*8}),xe.position.y=2.3+Math.sin(Bt*8)*.08)},update:(O,et,Q,rt,ot=0,K=!1)=>{if(A.position.set(et,0,Q),I.material.opacity=rt>0?Math.min(.88,rt*2.1):0,rt>0){const C=1+Math.sin(performance.now()*.028)*.16;I.scale.set(C,C,1)}K&&Pt<mt.length&&(fe-=O,fe<=0&&(Kt(1),fe=7.5)),Lt=Math.max(0,Lt-O);const j=performance.now()*.001;for(const C of mt){if(!C.active)continue;const{rig:H}=C;if(C.walkProgress<1){C.walkProgress=Math.min(1,C.walkProgress+O*.85);const J=1-Math.pow(1-C.walkProgress,2),ct=C.startX+(C.seatX-C.startX)*J,at=C.startZ+(C.seatZ-C.startZ)*J;H.group.position.set(ct,-.14,at);const ut=Math.sin(j*14+C.phase);H.bodyRoot.position.y=Math.abs(ut)*.16,H.bodyRoot.rotation.z=ut*.14,H.bodyRoot.rotation.y=Math.atan2(C.seatX-C.startX,C.seatZ-C.startZ)}else{let ct=Math.atan2(et-C.seatX,Q-C.seatZ)-H.bodyRoot.rotation.y;for(;ct>Math.PI;)ct-=Math.PI*2;for(;ct<-Math.PI;)ct+=Math.PI*2;if(H.bodyRoot.rotation.y+=ct*Math.min(1,O*6),Lt>0){const at=(j*9.5+C.phase)%Math.PI,ut=Math.sin(at);H.bodyRoot.position.y=ut*.42;const Nt=ut>.2?1+(ut-.2)*.18:.86+ut*.7,Jt=1/Math.sqrt(Nt);H.bodyRoot.scale.set(Jt,Nt,Jt),H.bodyRoot.rotation.z=Math.sin(j*16+C.phase)*.16,H.armL.rotation.z=-1.7+Math.sin(j*20+C.phase)*.45,H.armR.rotation.z=1.7-Math.sin(j*20+C.phase)*.45,H.cheerSprite.material.opacity=Math.min(1,Lt*2),H.cheerSprite.position.y=H.baseCheerY+ut*.48+.18}else{const at=Math.sin(j*2.5+C.phase);H.bodyRoot.position.y=Math.max(0,at*.03),H.bodyRoot.scale.set(1,1+at*.025,1),H.bodyRoot.rotation.z=at*.03,H.armL.rotation.z=0,H.armR.rotation.z=0,H.cheerSprite.material.opacity=0}}}D.unshift({x:et,z:Q}),D.length>U&&D.pop();const lt=rt>0||ot>9.5;for(let C=0;C<U;C++){const H=G[C],J=D[C];if(!J||!lt){H.material.opacity=0;continue}const ct=1-C/U;H.position.set(J.x,.02,J.z);const at=.45+ct*.55;H.scale.set(at,1,at),H.material.color.setHex(rt>0?ce.signalGold:ce.chalkLine),H.material.opacity=ct*(rt>0?.48:.24)}for(let C=$.length-1;C>=0;C--){const H=$[C];if(H.age+=O,H.age>=H.duration){t.remove(H.mesh),H.mesh.material.dispose(),$.splice(C,1);continue}const J=H.age/H.duration,ct=1-(1-J)*(1-J),at=.35+(H.maxScale-.35)*ct;H.mesh.scale.set(at,1,at),H.mesh.material.opacity=(1-J)*.85}for(const C of["red","blue"])if(wt[C]>0){wt[C]=Math.max(0,wt[C]-O*2.5);const H=Math.sin(performance.now()*.05)*wt[C]*.22;(C==="red"?S:R).position.set(H,0,H*.4)}else(C==="red"?S:R).position.set(0,0,0);for(let C=V.length-1;C>=0;C--){const H=V[C];if(H.life-=O,H.life<=0){t.remove(H.mesh),H.mesh.material.dispose(),V.splice(C,1);continue}H.vy-=H.gravity*O,H.mesh.position.x+=H.vx*O,H.mesh.position.y=Math.max(.06,H.mesh.position.y+H.vy*O),H.mesh.position.z+=H.vz*O,H.mesh.rotation.x+=H.spin*O,H.mesh.rotation.y+=H.spin*.7*O;const J=Math.max(0,Math.min(1,H.life/H.maxLife));H.mesh.material.opacity=J}}}}function we(i){return new Rm({color:i.color??16777215,map:i.map??null,roughness:i.roughness??.9,metalness:0,sheen:i.sheen??.42,sheenColor:new $t(i.sheenColor??16774628),sheenRoughness:i.sheenRoughness??.88,envMapIntensity:i.envMapIntensity??.04,vertexColors:i.vertexColors??!1})}function bs(i,t=!1){i.traverse(e=>{if(!(e instanceof X))return;const n=t&&!e.userData.noCastShadow;e.castShadow=n,e.receiveShadow=n})}function li(i,t,e,n=.85){const r=.86+.14*Math.max(0,Math.min(1,e)),a=(1-r)*n;i[t*3]=Math.min(1,r+a*.05),i[t*3+1]=r,i[t*3+2]=Math.max(0,r-a*.12)}let go=null;function Qv(){if(go)return go;const i=[new nt(.01,.22),new nt(.26,.24),new nt(.41,.34),new nt(.485,.47),new nt(.498,.59),new nt(.472,.74),new nt(.415,.9),new nt(.355,1.02),new nt(.22,1.1),new nt(.01,1.13)],t=48,e=new ys(i,t,Math.PI,Math.PI*2),n=e.attributes.position;for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o);let u=n.getZ(o);if(c>.24&&c<1.04){const h=Math.sin((c-.24)/.8*Math.PI);u>0&&(u+=h*.035*Math.min(1,u/.38)),u*=.95,n.setZ(o,u)}n.setX(o,l*1.04)}e.computeVertexNormals();const s=e.attributes.normal,r=i.length;for(let o=0;o<r;o++){const l=o,c=t*r+o,u=(s.getX(l)+s.getX(c))*.5,h=(s.getY(l)+s.getY(c))*.5,d=(s.getZ(l)+s.getZ(c))*.5,f=Math.hypot(u,h,d)||1;s.setXYZ(l,u/f,h/f,d/f),s.setXYZ(c,u/f,h/f,d/f)}s.needsUpdate=!0;const a=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o),u=n.getZ(o),h=c>.86?1-.24*Math.min(1,(c-.86)/.18):1,d=c<.48?.73+.27*Math.max(0,(c-.22)/.26):1,f=Math.hypot(Math.abs(l)-.48,(c-.76)*.85,u),p=1-.16*Math.exp(-(f*f)/.032),v=Math.hypot(l,c-.39,u+.44),g=1-.16*Math.exp(-(v*v)/.035);li(a,o,h*d*p*g,1.12)}return e.setAttribute("color",new ze(a,3)),go=e,e}let xo=null;function jv(){if(xo)return xo;const i=new Ot(.49,48,36,-Math.PI/2,Math.PI*2),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=t.getZ(n);const o=r/.49,l=o<.08?1+.032*Math.cos((o+.18)/.9*Math.PI*.5):1;if(s*=1.035*l,r*=.945,a*=.95,a>.18&&r>-.22&&r<.08){const d=Math.sin((r+.22)/.3*Math.PI),f=Math.exp(-(s*s)/.08);a+=d*f*.015}t.setXYZ(n,s,r,a);const c=r<-.22?.78+.22*Math.max(0,(r+.46)/.24):1,u=Math.hypot(Math.abs(s)-.19,r-.005,a-.41),h=a>.2?1-.07*Math.exp(-(u*u)/.024):1;li(e,n,c*h,1.12)}return i.computeVertexNormals(),i.setAttribute("color",new ze(e,3)),xo=i,i}let _o=null;function tM(){if(_o)return _o;const i=new Yn;i.moveTo(0,-.024),i.quadraticCurveTo(.034,-.002,.036,.016),i.quadraticCurveTo(.035,.028,0,.026),i.quadraticCurveTo(-.035,.028,-.036,.016),i.quadraticCurveTo(-.034,-.002,0,-.024),i.closePath();const t=new Pn(i,{depth:.014,bevelEnabled:!0,bevelThickness:.016,bevelSize:.012,bevelSegments:5,curveSegments:14});return t.translate(0,0,-.007),t.computeVertexNormals(),_o=t,t}let vo=null;function eM(){if(vo)return vo;const i=[new nt(.01,0),new nt(.125,.04),new nt(.16,.18),new nt(.188,.38),new nt(.202,.58),new nt(.198,.74),new nt(.172,.84),new nt(.108,.9),new nt(.01,.93)],t=new ys(i,36),e=t.attributes.position,n=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){const r=e.getX(s),a=e.getY(s);let o=e.getZ(s),l=0;if(o>.01){const h=r/.13,d=(a-.46)/.35,f=h*h+d*d;if(f<1){const p=Math.min(1,o/.095);l=Math.pow(1-f,1.5)*p,o-=l*.125,e.setZ(s,o)}}const c=a<.18?.78+.22*Math.max(0,a/.18):1,u=1-.21*l;li(n,s,c*u,1.2)}return t.computeVertexNormals(),t.setAttribute("color",new ze(n,3)),vo=t,t}let Mo=null;function nM(){if(Mo)return Mo;const i=[new nt(.01,-.32),new nt(.095,-.3),new nt(.135,-.2),new nt(.14,-.04),new nt(.132,.12),new nt(.115,.24),new nt(.075,.3),new nt(.01,.32)],t=new ys(i,24);t.computeVertexNormals();const e=t.attributes.position,n=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){const r=e.getY(s),a=Math.max(0,Math.min(1,(r+.32)/.64)),o=1-.13*Math.pow(a,2)-.1*Math.pow(1-a,2.4);li(n,s,o,1.15)}return t.setAttribute("color",new ze(n,3)),Mo=t,t}let So=null;function iM(){if(So)return So;const i=new ge(.158,.146,.28,22,6),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){const s=t.getY(n),r=Math.max(0,Math.min(1,(s+.14)/.28)),a=1-.24*Math.pow(r,1.5),o=.88+.12*Math.min(1,r/.3);li(e,n,a*o,1.15)}return i.setAttribute("color",new ze(e,3)),So=i,i}let yo=null;function sM(){if(yo)return yo;const i=[new nt(.01,-.84),new nt(.18,-.78),new nt(.27,-.64),new nt(.38,-.46),new nt(.49,-.24),new nt(.56,-.02),new nt(.59,.18),new nt(.56,.38),new nt(.47,.54),new nt(.32,.65),new nt(.15,.71),new nt(.01,.73)],t=new ys(i,64);t.rotateX(Math.PI/2);const e=t.attributes.position,n=t.attributes.uv;for(let a=0;a<e.count;a++){let o=e.getX(a),l=e.getY(a);const c=e.getZ(a),u=Math.max(0,Math.min(1,(.25-c)/1.05));o*=.96-.18*u,l<0&&(l*=1.06-.14*u),e.setXYZ(a,o,l,c)}t.computeVertexNormals();const s=t.attributes.normal,r=new Float32Array(e.count*3);for(let a=0;a<e.count;a++){let o=e.getX(a),l=e.getY(a),c=e.getZ(a);const u=s.getX(a),h=s.getY(a),d=s.getZ(a),f=n?n.getX(a):0,p=n?n.getY(a):0,{pillow:v,groove:g,mask:m}=Td(f,p);if(m>.001){const L=v*.028-g*.012;o+=u*L,l+=h*L,c+=d*L,e.setXYZ(a,o,l,c)}const x=l<-.06?.68+.32*Math.max(0,(l+.62)/.56):1,y=c<-.54?.82+.18*Math.max(0,(c+.84)/.3):1,M=Math.hypot(Math.abs(o)-.51,l+.04,c-.12),b=1-.18*Math.exp(-(M*M)/.032),T=Math.hypot(o*1.6,l-.46,(c+.18)*.7),_=1-.16*Math.exp(-(T*T)/.035),S=Math.hypot(Math.abs(o)-.205,l-.06,c-.6),R=c>.34?1-.14*Math.exp(-(S*S)/.03):1,A=1-g*.09;li(r,a,x*y*b*_*R*A,1.15)}return t.computeVertexNormals(),t.setAttribute("color",new ze(r,3)),yo=t,t}function Kl(i,t,e,n){i.computeBoundingBox();const s=i.boundingBox,r=i.attributes.position,a=i.attributes.normal,o=i.attributes.uv,l=new Float32Array(r.count*3),c=Math.max(.001,s.max.x-s.min.x),u=Math.max(.001,s.max.y-s.min.y),h=Math.max(.001,s.max.z-s.min.z);for(let d=0;d<r.count;d++){const f=r.getX(d),p=r.getY(d),v=r.getZ(d);o&&(t==="x-out"?o.setXY(d,(f-s.min.x)/c,(p-s.min.y)/u):t==="z-back"&&a&&Math.abs(a.getX(d))<.48?o.setXY(d,.03+(f-s.min.x)/c*.04,(p-s.min.y)/u):o.setXY(d,(s.max.z-v)/h,(p-s.min.y)/u));let g=1;if(t==="y-up"){const m=(p-s.min.y)/u;g=.76+.24*Math.min(1,m/.42)}else if(t==="x-out"){const m=Math.abs(f-e)/n;g=.76+.24*Math.min(1,m/.42)}else{const m=Math.max(0,(e-v)/n);g=.8+.2*Math.min(1,m/.38)}li(l,d,g,1.15)}o&&(o.needsUpdate=!0),i.setAttribute("color",new ze(l,3))}let wo=null;function rM(){if(wo)return wo;const i=new Yn;i.moveTo(-.18,.2),i.quadraticCurveTo(.18,.44,.52,.48),i.quadraticCurveTo(.64,.46,.58,.22),i.quadraticCurveTo(.42,.06,.39,0),i.quadraticCurveTo(.42,-.06,.58,-.22),i.quadraticCurveTo(.64,-.46,.52,-.48),i.quadraticCurveTo(.18,-.44,-.18,-.2),i.closePath();const t=new Pn(i,{depth:.2,bevelEnabled:!0,bevelThickness:.105,bevelSize:.065,bevelSegments:5,curveSegments:16});return t.translate(0,0,-.1),t.rotateY(Math.PI/2),t.computeVertexNormals(),Kl(t,"z-back",.18,.78),wo=t,t}let Eo=null;function aM(){if(Eo)return Eo;const i=new Yn;i.moveTo(-.24,-.04),i.quadraticCurveTo(-.2,.38,.14,.42),i.quadraticCurveTo(.42,.36,.38,.06),i.lineTo(.24,-.06),i.closePath();const t=new Pn(i,{depth:.19,bevelEnabled:!0,bevelThickness:.088,bevelSize:.052,bevelSegments:5,curveSegments:14});return t.translate(0,0,-.095),t.rotateY(Math.PI/2),t.computeVertexNormals(),Kl(t,"y-up",0,.5),Eo=t,t}let bo=null;function oM(){if(bo)return bo;const i=new Yn;i.moveTo(-.04,-.1),i.quadraticCurveTo(.12,-.23,.26,-.18),i.quadraticCurveTo(.35,-.08,.35,.02),i.quadraticCurveTo(.33,.18,.18,.22),i.quadraticCurveTo(.04,.2,-.04,.1),i.closePath();const t=new Pn(i,{depth:.14,bevelEnabled:!0,bevelThickness:.075,bevelSize:.045,bevelSegments:5,curveSegments:14});return t.translate(0,0,-.07),t.computeVertexNormals(),Kl(t,"x-out",0,.4),bo=t,t}let To=null;function lM(){if(To)return To;const i=new Ot(.62,48,36,-Math.PI/2,Math.PI*2),t=i.attributes.position,e=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=t.getZ(n);const o=r/.62,l=a/.62;if(o<.12){const u=Math.cos((o+.12)/.96*Math.PI*.5);s*=1.03+.03*Math.max(0,u),r*=.9,a*=.98}else{const u=Math.max(0,Math.min(1,(o-.12)/.88)),h=1-.44*Math.pow(u,1.55);s*=Math.max(.22,h);const d=Math.max(0,Math.min(1,(-l+.15)/1.15)),f=Math.pow(u,1.25);a-=f*.14+Math.pow(d,1.35)*Math.pow(u,.85)*.28,r+=Math.pow(u,1.4)*.08+Math.pow(d,1.2)*Math.pow(u,.95)*.145,l>.15&&(a+=Math.pow(u,.75)*l*.08)}t.setXYZ(n,s,r,a);const c=r<-.26?.76+.24*Math.max(0,(r+.54)/.28):1;li(e,n,c,.65)}return i.computeVertexNormals(),i.setAttribute("color",new ze(e,3)),To=i,i}let Ao=null;function cM(){if(Ao)return Ao;const i=new Yn;i.moveTo(-.15,.22),i.lineTo(.18,.22),i.quadraticCurveTo(.28,-.02,.31,-.24),i.lineTo(-.24,-.24),i.quadraticCurveTo(-.22,-.02,-.15,.22),i.closePath();const t=new Pn(i,{depth:.055,bevelEnabled:!0,bevelThickness:.024,bevelSize:.018,bevelSegments:3,curveSegments:10});t.translate(0,0,-.0275),t.computeBoundingBox();const e=t.boundingBox,n=t.attributes.position,s=t.attributes.uv,r=Math.max(.001,e.max.x-e.min.x),a=Math.max(.001,e.max.y-e.min.y);for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o),u=n.getZ(o)+(1-Math.min(1,l*l/.1))*.04;n.setZ(o,u),s&&s.setXY(o,(l-e.min.x)/r*.65,(c-e.min.y)/a*.65)}return s&&(s.needsUpdate=!0),t.computeVertexNormals(),Ao=t,t}let Ro=null;function hM(){if(Ro)return Ro;const i=new Yn;i.moveTo(-.04,0),i.quadraticCurveTo(-.095,.28,-.072,.52),i.quadraticCurveTo(0,.62,.072,.52),i.quadraticCurveTo(.095,.28,.04,0),i.closePath();const t=new Pn(i,{depth:.042,bevelEnabled:!0,bevelThickness:.022,bevelSize:.016,bevelSegments:3,curveSegments:10});return t.translate(0,0,-.021),t.computeVertexNormals(),Ro=t,t}function uM(i,t,e){const n=document.createElement("canvas");n.width=200,n.height=96;const s=n.getContext("2d"),r=ri[t].hex,a=e?128:116,o=52,l=(n.width-a)*.5,c=10,u=o*.5;s.save(),s.shadowColor="rgba(74, 52, 30, 0.16)",s.shadowBlur=10,s.shadowOffsetY=4,s.fillStyle=e?"rgba(246, 239, 228, 0.96)":"rgba(246, 239, 228, 0.86)",s.beginPath(),s.roundRect(l,c,a,o,u),s.fill(),s.restore(),s.strokeStyle=e?"rgba(229, 122, 110, 0.35)":"rgba(164, 134, 98, 0.22)",e&&t==="blue"&&(s.strokeStyle="rgba(92, 174, 178, 0.42)"),s.lineWidth=2.5,s.beginPath(),s.roundRect(l+1,c+1,a-2,o-2,u-1),s.stroke(),s.font='600 30px "Fredoka", "Nunito", ui-rounded, system-ui, sans-serif',s.textBaseline="middle",e?(s.fillStyle=r,s.beginPath(),s.arc(l+30,c+o*.5,9,0,Math.PI*2),s.fill(),s.textAlign="left",s.fillStyle="#2C2F2C",s.fillText(i,l+48,c+o*.5+1)):(s.textAlign="center",s.fillStyle="#4A5154",s.fillText(i,n.width*.5,c+o*.5+1)),s.fillStyle=e?r:"rgba(246, 239, 228, 0.9)",s.beginPath(),s.moveTo(n.width*.5-9,c+o+3),s.lineTo(n.width*.5+9,c+o+3),s.lineTo(n.width*.5,c+o+15),s.closePath(),s.fill();const h=new zi(n);h.colorSpace=Fe;const d=new ya({map:h,transparent:!0,depthTest:!1,toneMapped:!1}),f=new Hl(d);return f.scale.set(1.28,.62,1),f.renderOrder=30,f}function dM(i,t){const e=new Ht,n=ri[i].primary,s=new he({color:n,roughness:.72,metalness:0,envMapIntensity:.04}),r=new he({color:ce.chalkWhite,roughness:.88,metalness:0,envMapIntensity:.04}),a=new he({color:n,roughness:.7,metalness:0,envMapIntensity:.04}),o=t*.82,l=new ge(.072,.082,o,14);l.rotateZ(-Math.PI/2);const c=new X(l,s);c.position.set(o*.5+.16,.24,0),c.castShadow=!1,c.receiveShadow=!1,e.add(c);const u=new ge(.086,.086,.28,14);u.rotateZ(-Math.PI/2);const h=new X(u,r);h.position.set(.3,.24,0),h.castShadow=!1,h.receiveShadow=!1,e.add(h);const d=new Wn(.44,.2,.12),f=new X(d,a);f.position.set(t-.06,.14,.16),f.rotation.y=-.62,f.castShadow=!1,f.receiveShadow=!1,e.add(f);const p=new Wn(.16,.21,.13),v=new X(p,r);return v.position.set(t-.1,.14,.12),v.rotation.y=-.62,v.castShadow=!1,v.receiveShadow=!1,e.add(v),e}function pr(){const i=new Ht,t=new wa(.13,0),e=new me({color:ce.signalGold,toneMapped:!1});for(let n=0;n<3;n++){const s=n/3*Math.PI*2,r=new X(t,e);r.position.set(Math.cos(s)*.56,0,Math.sin(s)*.56),i.add(r)}return i.visible=!1,i}function mr(i,t,e){const n=new Ht,s=new me({color:ce.eyeDot,toneMapped:!1}),r=new Wn(.22,.048,.04);for(const a of[-1,1]){const o=new X(r,s);o.position.set(a*e,t,i),o.rotation.z=.65;const l=new X(r,s);l.position.set(a*e,t,i),l.rotation.z=-.65,n.add(o,l)}return n.visible=!1,n}function Jl(){return new he({color:1446930,roughness:.34,metalness:0,envMapIntensity:.12})}function Ra(){return new he({color:16513266,roughness:.58,metalness:0,envMapIntensity:.05})}function Rd(i){const t=Es(),e=new Ht,n=we({map:t.yutuHeadAlbedo,roughness:.92,sheen:.45,sheenColor:16774628,sheenRoughness:.88,vertexColors:!0}),s=we({map:t.yutuAlbedo,roughness:.92,sheen:.45,sheenColor:16774628,sheenRoughness:.88,vertexColors:!0}),r=we({map:t.yutuAlbedo,roughness:.92,sheen:.42,sheenColor:16774628,sheenRoughness:.88}),a=Ra(),o=new he({color:1117708,roughness:.16,metalness:.02,envMapIntensity:.18}),l=new me({color:16777215,toneMapped:!1}),c=we({color:8099248,roughness:.84,sheen:.42,sheenColor:12768486,sheenRoughness:.8}),u=new X(Qv(),s);e.add(u);const h=L=>{const N=new Ht;N.position.set(L,.25,0);const W=new X(iM(),s);W.position.y=-.09;const I=new X(new Ot(.146,16,10),r);return I.scale.set(1,.34,1.06),I.position.y=-.2,N.add(W,I),e.add(N),N},d=h(-.195),f=h(.195),p=nM(),v=new X(p,s);v.position.set(-.485,.76,0),v.rotation.z=-.3,e.add(v);const g=new X(p,s);g.position.set(.485,.76,0),g.rotation.z=.3,e.add(g);const m=new X(new Ot(.145,22,16),r);m.position.set(0,.39,-.44),e.add(m);const x=new Ht;x.position.set(0,1.39,0),e.add(x);const y=new X(jv(),n);x.add(y);const M=new Ht;x.add(M);for(const L of[-1,1]){const N=new Ht;N.position.set(L*.196,.005,.415),N.rotation.y=L*.44,M.add(N);const W=new X(new Ot(.14,24,18),a);W.scale.set(1,1.04,.25),W.position.set(0,0,-.004),N.add(W);const I=new X(new Ot(.084,22,16),o);I.scale.set(1,1.03,.24),I.position.set(-L*.018,-.006,.02),N.add(I);const U=new X(new Ot(.023,10,10),l);U.position.set(-L*.018-.024,.022,.036),U.userData.noCastShadow=!0,N.add(U)}const b=mr(.49,.005,.196);x.add(b);const T=new X(tM(),c);T.scale.set(.82,.82,.82),T.position.set(0,-.068,.468),x.add(T);const _=new Ht;_.position.set(-.165,.3,-.025),x.add(_);const S=new Ht;S.position.set(.165,.3,-.025),x.add(S);const R=eM();for(const[L,N]of[[_,.145],[S,-.145]]){const W=new X(R,s);W.scale.set(1,1,.56),L.add(W),L.rotation.z=N}if(i==="ski_goggles"){const L=new X(new Ln(.38,.08,12,24),we({color:6202794}));L.rotation.x=Math.PI/2,L.position.y=1.08,e.add(L)}else if(i==="rain_frog"){const L=new X(new Ln(.38,.075,12,24),we({color:8959076}));L.rotation.x=Math.PI/2,L.position.y=1.08,e.add(L)}else if(i==="moyu_fisher"){const L=new X(new ge(.47,.52,.055,22),we({color:8165218}));L.position.y=.34,x.add(L)}const A=pr();return A.position.set(0,2.74,0),A.traverse(L=>{L.userData.noCastShadow=!0}),e.add(A),bs(e),{bodyRoot:e,headGroup:x,earL:_,earR:S,tail:m,footL:d,footR:f,armL:v,armR:g,normalEyes:M,dizzyEyes:b,dizzyStars:A}}function Cd(i){const t=Es(),e=new Ht,n=we({map:t.koiBodyAlbedo,roughness:.92,sheen:.42,sheenColor:16774627,sheenRoughness:.88,vertexColors:!0}),s=we({map:t.koiTailAlbedo,roughness:.92,sheen:.4,sheenColor:16774627,sheenRoughness:.88,vertexColors:!0}),r=we({map:t.yutuAlbedo,roughness:.92,sheen:.38,sheenColor:16774627,sheenRoughness:.88,vertexColors:!0}),a=we({map:t.koiFinAlbedo,roughness:.93,sheen:.36,sheenColor:14664094,sheenRoughness:.88,vertexColors:!0}),o=we({map:t.koiFinAlbedo,roughness:.93,sheen:.36,sheenColor:14664094,sheenRoughness:.88}),l=new he({color:13149268,roughness:.84,metalness:0,envMapIntensity:.06}),c=new he({color:10189880,roughness:.9,metalness:0,envMapIntensity:.04}),u=Ra(),h=Jl(),d=new me({color:16777215,toneMapped:!1}),f=new Ht;f.position.set(0,1,.14),e.add(f);const p=new X(sM(),n);f.add(p);const v=new ge(.142,.136,.28,18,4);{const G=v.attributes.position,D=new Float32Array(G.count*3);for(let F=0;F<G.count;F++){const V=Math.max(0,Math.min(1,(G.getY(F)+.14)/.28)),Z=1-.28*Math.pow(V,1.4),$=.86+.14*Math.min(1,V/.25);li(D,F,Z*$,1.15)}v.setAttribute("color",new ze(D,3))}const g=G=>{const D=new Ht;D.position.set(G,.42,.16);const F=new X(v,r);F.position.y=.08;const V=new X(new Ln(.174,.038,12,22),l);V.rotation.x=Math.PI/2,V.position.y=-.075;const Z=new X(new ge(.174,.194,.26,20),l);Z.position.y=-.21;const $=new X(new Ot(.196,18,12),l);$.scale.set(1.03,.66,1.26),$.position.set(0,-.31,.095);const ft=new X(new ge(.196,.202,.044,18),c);return ft.scale.set(1.03,1,1.24),ft.position.set(0,-.398,.055),D.add(F,V,Z,$,ft),e.add(D),D},m=g(-.22),x=g(.22),y=new Ht;f.add(y);const M=new he({color:12298640,roughness:.94,envMapIntensity:.04});for(const G of[-1,1]){const D=new X(new Ot(.194,18,14),M);D.scale.set(1,1.04,.44),D.position.set(G*.205,.06,.602),y.add(D);const F=new X(new Ot(.184,20,16),u);F.scale.set(1,1.04,.52),F.position.set(G*.205,.06,.622),y.add(F);const V=new X(new Ot(.102,18,14),h);V.scale.set(1,1.04,.45),V.position.set(G*.196,.062,.686),y.add(V);const Z=new X(new Ot(.032,8,8),d);Z.position.set(G*.196-.034,.106,.724),Z.userData.noCastShadow=!0,y.add(Z)}const b=new X(new Ln(.195,.022,8,18,Math.PI*.6),new he({color:1710102,roughness:.88,envMapIntensity:.04}));b.rotation.z=Math.PI+Math.PI*.2,b.position.set(0,.005,.695),y.add(b);const T=mr(.73,.06,.205);f.add(T);const _=new X(aM(),a);_.position.set(0,.43,-.22),f.add(_);const S=new X(new Ot(.18,16,12),o);S.scale.set(.56,.86,1.28),S.position.set(0,-.35,-.52),S.rotation.x=.46,f.add(S);const R=oM(),A=G=>{const D=new Ht;D.position.set(G*.51,-.05,.04),f.add(D);const F=new X(R,a);return G===-1&&F.scale.set(-1,1,1),F.rotation.y=G*.64,F.rotation.z=G*-.14,D.add(F),D},L=A(-1),N=A(1),W=new Ht;W.position.set(0,0,-.66),f.add(W);const I=new X(rM(),s);if(I.scale.set(.95,.9,.94),W.add(I),i==="sailor"||i==="duck"||i==="dino"){const G=i==="sailor"?ce.signalCoral:i==="duck"?16044894:8369772,D=new X(new Ln(.44,.075,12,22),we({color:G}));D.rotation.x=Math.PI/2,D.position.set(0,.5,.14),e.add(D)}const U=pr();return U.position.set(0,2.2,0),U.traverse(G=>{G.userData.noCastShadow=!0}),e.add(U),bs(e),{bodyRoot:e,headGroup:f,finL:L,finR:N,tail:W,footL:m,footR:x,normalEyes:y,dizzyEyes:T,dizzyStars:U}}function Pd(i){const t=Es(),e=new Ht,n=we({map:t.magpieHeadAlbedo,roughness:.92,sheen:.38,sheenColor:9344416,sheenRoughness:.88,vertexColors:!0}),s=we({color:2369324,roughness:.92,sheen:.36,sheenColor:7370886,sheenRoughness:.88}),r=we({map:t.magpieWingAlbedo,roughness:.9,sheen:.3,sheenColor:8029330,sheenRoughness:.88}),a=we({color:13392962,roughness:.92,sheen:.42,sheenColor:16032910,sheenRoughness:.88}),o=new he({color:15114626,roughness:.78,metalness:0,envMapIntensity:.06}),l=new he({color:7493186,roughness:.9,metalness:0,envMapIntensity:.04}),c=Ra(),u=Jl(),h=new me({color:16777215,toneMapped:!1}),d=new X(new Ot(.335,28,20),a);d.scale.set(.95,.98,.98),d.position.set(0,.58,.075),e.add(d);const f=U=>{const G=new Ht;G.position.set(U,.33,.01);const D=new X(new ge(.048,.056,.3,16),l);D.position.y=-.15,G.add(D);const F=new X(new Ot(.056,14,10),l);F.scale.set(1.12,.65,1.12),F.position.y=-.295,G.add(F);const V=new xn(.032,.16,6,10);for(const $ of[-.58,0,.58]){const ft=new X(V,l);ft.rotation.x=Math.PI/2,ft.rotation.z=$,ft.position.set(Math.sin($)*.11,-.3,.115),G.add(ft)}const Z=new X(new xn(.03,.12,6,8),l);return Z.rotation.x=Math.PI/2,Z.position.set(0,-.3,-.09),G.add(Z),e.add(G),G},p=f(-.115),v=f(.115),g=cM(),m=hM(),x=U=>{const G=new Ht;G.position.set(U*.255,.78,-.01),G.rotation.z=U*.14,e.add(G);const D=new X(g,r);D.scale.set(.84,.84,.84),D.position.set(U*.075,-.155,-.01),D.rotation.y=U*(Math.PI/2-.32),D.rotation.x=.08,D.rotation.z=U*.34,G.add(D);for(let F=0;F<3;F++){const V=new X(m,s);V.scale.set(.8,.48-F*.04,.76),V.rotation.x=Math.PI+.1,V.rotation.y=U*(Math.PI/2-.28),V.rotation.z=U*(.36-F*.1),V.position.set(U*(.135+F*.01),-.24+F*.02,-.07+F*.065),G.add(V)}return G},y=x(-1),M=x(1),b=new Ht;b.position.set(0,.48,-.22),e.add(b);const T=[[-.96,-1.55,.96],[-.64,-1.24,1.06],[-.32,-.96,1.14],[0,-.78,1.18],[.32,-.96,1.14],[.64,-1.24,1.06],[.96,-1.55,.96]];for(const[U,G,D]of T){const F=new Ht;F.rotation.z=U,F.rotation.x=G,F.rotation.y=U*.14;const V=new X(m,s);V.scale.set(1.24,D,1.12),F.add(V),b.add(F)}const _=new Ht;_.position.set(0,1.45,.03),e.add(_);const S=new X(lM(),n);_.add(S);const R=new Ht;_.add(R);const A=new he({color:12957082,roughness:.94,envMapIntensity:.04});for(const U of[-1,1]){const G=new X(new Ot(.214,18,14),A);G.scale.set(1,1.04,.42),G.position.set(U*.238,-.02,.495),R.add(G);const D=new X(new Ot(.206,22,16),c);D.scale.set(1,1.05,.5),D.position.set(U*.238,-.02,.516),R.add(D);const F=new X(new Ot(.072,18,14),u);F.scale.set(1,1.04,.44),F.position.set(U*.226,-.02,.602),R.add(F);const V=new X(new Ot(.022,8,8),h);V.position.set(U*.226-.022,.012,.628),V.userData.noCastShadow=!0,R.add(V)}const L=mr(.64,-.02,.238);_.add(L);const N=new Gn(.105,.23,4);N.rotateZ(Math.PI/4),N.rotateX(Math.PI/2);const W=new X(N,o);if(W.scale.set(1.12,.8,1),W.position.set(0,-.095,.655),_.add(W),i==="spool"){const U=new he({color:ce.signalCoral,roughness:.74}),G=new he({color:14464134,roughness:.78}),D=new Ht;D.position.set(.32,.42,.2),D.rotation.z=.4,D.add(new X(new ge(.11,.11,.18,12),U));const F=new X(new ge(.14,.14,.03,12),G);F.position.y=.095;const V=new X(new ge(.14,.14,.03,12),G);V.position.y=-.095,D.add(F,V),e.add(D)}else if(i==="scarf"){const U=new X(new Ln(.3,.075,12,22),we({color:ce.chalkWhite}));U.rotation.x=Math.PI/2,U.position.y=.86,e.add(U)}const I=pr();return I.position.set(0,2.48,0),I.traverse(U=>{U.userData.noCastShadow=!0}),e.add(I),bs(e),{bodyRoot:e,headGroup:_,finL:y,finR:M,tail:b,footL:p,footR:v,normalEyes:R,dizzyEyes:L,dizzyStars:I}}function Ld(i){const t=new Ht,e=we({color:12884594,roughness:.92,sheen:.35,sheenColor:16047812,sheenRoughness:.9}),n=we({color:10911322,roughness:.92,sheen:.28,sheenColor:15125424,sheenRoughness:.9}),s=new he({color:3877922,roughness:.72,metalness:0,envMapIntensity:.05}),r=we({color:15448392,roughness:.65,sheen:.25,sheenColor:16773822}),a=we({color:8103266,roughness:.78,sheen:.2}),o=new X(new Ot(.455,28,20),e);o.scale.set(1.06,.94,1.08),o.position.set(0,.64,-.02),t.add(o);const l=R=>{const A=new Ht;A.position.set(R,.28,.02);const L=new X(new xn(.115,.14,8,12),n);return L.rotation.x=Math.PI/2,L.position.set(0,-.14,.04),A.add(L),t.add(A),A},c=l(-.22),u=l(.22),h=new xn(.105,.22,8,12),d=new X(h,e);d.position.set(-.46,.7,.08),d.rotation.z=-.32,t.add(d);const f=new X(h,e);f.position.set(.46,.7,.08),f.rotation.z=.32,t.add(f);const p=new X(new Ot(.09,12,10),n);p.position.set(0,.42,-.48),t.add(p);const v=new Ht;v.position.set(0,1.24,.04),t.add(v);const g=new X(new Ot(.42,26,20),e);g.scale.set(1.06,.9,1.14),v.add(g);const m=new X(new Ot(.26,22,16),n);m.scale.set(1.05,.78,.85),m.position.set(0,-.05,.34),v.add(m);const x=new X(new xn(.022,.08,4,8),s);x.position.set(0,-.08,.545),v.add(x);for(const R of[-1,1]){const A=new X(new Ot(.026,10,8),s);A.position.set(R*.075,-.02,.54),v.add(A)}for(const R of[-1,1]){const A=new X(new Ot(.095,14,12),n);A.scale.set(.82,1,.65),A.position.set(R*.3,.32,-.08),v.add(A)}const y=new Ht;v.add(y);const M=new xn(.028,.085,6,10);for(const R of[-1,1]){const A=new X(M,s);A.rotation.z=Math.PI/2-R*.08,A.rotation.y=R*.32,A.position.set(R*.24,.1,.38),y.add(A)}const b=mr(.46,.1,.24);v.add(b);const T=new X(new Ot(.14,18,14),r);T.scale.set(1.06,.9,1.06),T.position.set(0,.46,.03),v.add(T);const _=new X(new Ot(.06,10,8),a);if(_.scale.set(1.4,.32,.72),_.position.set(.07,.57,.03),_.rotation.z=.35,v.add(_),i&&i!=="base"){const R=new X(new Ln(.4,.07,12,22),we({color:ce.chalkWhite}));R.rotation.x=Math.PI/2,R.position.set(0,.94,.02),t.add(R)}const S=pr();return S.position.set(0,2.38,0),S.traverse(R=>{R.userData.noCastShadow=!0}),t.add(S),bs(t),{bodyRoot:t,headGroup:v,footL:c,footR:u,armL:d,armR:f,tail:p,normalEyes:y,dizzyEyes:b,dizzyStars:S}}function Id(i){const t=new Ht,e=we({color:16249834,roughness:.9,sheen:.42,sheenColor:16776696,sheenRoughness:.88}),n=we({color:15591126,roughness:.92,sheen:.34}),s=new he({color:15242074,roughness:.72,metalness:0,envMapIntensity:.06}),r=we({color:5393997,roughness:.9}),a=Ra(),o=Jl(),l=new me({color:16777215,toneMapped:!1}),c=new X(new Ot(.41,26,20),e);c.scale.set(.95,1,1.18),c.position.set(0,.6,-.04),t.add(c);const u=new X(new Ot(.32,20,16),n);u.scale.set(.96,.95,.9),u.position.set(0,.56,.14),t.add(u);const h=new X(new Gn(.16,.34,14),e);h.rotation.x=-.82,h.position.set(0,.68,-.48),t.add(h);const d=R=>{const A=new Ht;A.position.set(R,.3,.02);const L=new X(new ge(.052,.058,.24,12),s);L.position.y=-.12,A.add(L);const N=new X(new Ot(.135,16,10),s);return N.scale.set(1.02,.26,1.38),N.position.set(0,-.25,.08),A.add(N),t.add(A),A},f=d(-.15),p=d(.15),v=R=>{const A=new Ht;A.position.set(R*.36,.72,-.02),A.rotation.z=R*.22;const L=new X(new Ot(.18,16,12),e);return L.scale.set(.45,1.28,1.08),L.position.set(R*.05,-.14,-.02),A.add(L),t.add(A),A},g=v(-1),m=v(1),x=new X(new ge(.155,.21,.56,20),e);x.position.set(0,1.14,.09),t.add(x);const y=new Ht;y.position.set(0,1.5,.11),t.add(y);const M=new X(new Ot(.285,24,18),e);M.scale.set(.98,1.06,1.02),y.add(M);for(const R of[-.26,.22]){const A=new X(new xn(.018,.09,4,8),r);A.position.set(R*.08,.31,-.02),A.rotation.z=R,y.add(A)}const b=new Ht;y.add(b);for(const R of[-1,1]){const A=new X(new Ot(.088,18,14),a);A.scale.set(1,1.04,.44),A.position.set(R*.125,.06,.25),b.add(A);const L=new X(new Ot(.036,12,10),o);L.scale.set(1,1,.5),L.position.set(R*.125,.06,.288),b.add(L);const N=new X(new Ot(.012,6,6),l);N.position.set(R*.125-.01,.072,.305),N.userData.noCastShadow=!0,b.add(N)}const T=mr(.3,.06,.125);y.add(T);const _=new X(new Ot(.165,20,14),s);if(_.scale.set(1.16,.44,1.32),_.position.set(0,-.06,.31),y.add(_),i&&i!=="base"){const R=new X(new Ln(.21,.055,10,20),we({color:ce.signalCoral}));R.rotation.x=Math.PI/2,R.position.set(0,.98,.09),t.add(R)}const S=pr();return S.position.set(0,2.52,.08),S.traverse(R=>{R.userData.noCastShadow=!0}),t.add(S),bs(t),{bodyRoot:t,headGroup:y,finL:g,finR:m,tail:h,footL:f,footR:p,normalEyes:b,dizzyEyes:T,dizzyStars:S}}function fM(i){const t=mn[i.petId],e=Es(),n=new Ht;n.position.set(i.x,0,i.z);const s=new un(t.radius*2.18,t.radius*1.66);s.rotateX(-Math.PI/2);const r=new me({map:e.contactShadow,transparent:!0,opacity:.26,depthWrite:!1,toneMapped:!1}),a=new X(s,r);a.position.set(0,.012,.04),n.add(a);const o=new Ni(t.radius*.94,t.radius*1.32,36);o.rotateX(-Math.PI/2);const l=new me({color:ri[i.team].primary,transparent:!0,opacity:i.control==="cpu"?.36:.54,depthWrite:!1,toneMapped:!1}),c=new X(o,l);c.position.y=.018,n.add(c);const u=new Ni(t.radius*1.3,t.radius*1.54,28);u.rotateX(-Math.PI/2);const h=new me({color:ce.signalGold,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),d=new X(u,h);d.position.y=.028,n.add(d);const f=dM(i.team,t.stickLength);f.rotation.y=-i.stickAngle,n.add(f);const p=new Ni(t.stickLength*.62,t.stickLength*1.08,20,1,-.78,1.56);p.rotateX(-Math.PI/2);const v=new me({color:ri[i.team].primary,transparent:!0,opacity:0,side:Sn,depthWrite:!1,toneMapped:!1}),g=new X(p,v);g.position.y=.16,f.add(g);let m,x,y=null,M=null,b=null,T=null,_=null,S,R,A=null,L=null,N,W,I,U=2.6;if(i.petId==="yutu"){const F=Rd(i.outfitId);m=F.bodyRoot,x=F.headGroup,y=F.earL,M=F.earR,_=F.tail,S=F.footL,R=F.footR,A=F.armL,L=F.armR,N=F.normalEyes,W=F.dizzyEyes,I=F.dizzyStars,U=2.9}else if(i.petId==="koi"){const F=Cd(i.outfitId);m=F.bodyRoot,x=F.headGroup,b=F.finL,T=F.finR,_=F.tail,S=F.footL,R=F.footR,N=F.normalEyes,W=F.dizzyEyes,I=F.dizzyStars,U=2.34}else if(i.petId==="capybara"){const F=Ld(i.outfitId);m=F.bodyRoot,x=F.headGroup,A=F.armL,L=F.armR,_=F.tail,S=F.footL,R=F.footR,N=F.normalEyes,W=F.dizzyEyes,I=F.dizzyStars,U=2.45}else if(i.petId==="silly_goose"){const F=Id(i.outfitId);m=F.bodyRoot,x=F.headGroup,b=F.finL,T=F.finR,_=F.tail,S=F.footL,R=F.footR,N=F.normalEyes,W=F.dizzyEyes,I=F.dizzyStars,U=2.72}else{const F=Pd(i.outfitId);m=F.bodyRoot,x=F.headGroup,b=F.finL,T=F.finR,_=F.tail,S=F.footL,R=F.footR,N=F.normalEyes,W=F.dizzyEyes,I=F.dizzyStars,U=2.6}n.add(m);const G=uM(i.label,i.team,i.control!=="cpu");G.position.set(0,U,0),n.add(G);const D=Math.PI/2-i.facingAngle;return m.rotation.y=D,{id:i.id,group:n,bodyRoot:m,headGroup:x,earL:y,earR:M,finL:b,finR:T,tail:_,footL:S,footR:R,armL:A,armR:L,normalEyes:N,dizzyEyes:W,dizzyStars:I,shadow:a,teamRing:c,chargeArc:d,stickPivot:f,slashArc:g,badge:G,yawVisual:D,stridePhase:Math.random()*Math.PI*2,earSpring:0,earVel:0,squashCur:0,happyTimer:0,tumbleRoll:0,prevVx:0,prevVz:0}}function Ih(i,t=.85){i.happyTimer=Math.max(i.happyTimer,t)}function Co(i,t,e,n){i.group.position.set(t.x,0,t.z),i.stickPivot.rotation.y=-t.stickAngle;const s=t.tumbleTimer<=0&&(t.swingTimer>0||Math.abs(t.stickOmega)>5);if(i.slashArc.material.opacity=s?.44:0,i.slashArc.scale.z=t.stickOmega<0?-1:1,t.charging&&t.chargeRatio>.04){i.chargeArc.material.opacity=.45+t.chargeRatio*.52;const m=.85+t.chargeRatio*.36;i.chargeArc.scale.set(m,m,1)}else i.chargeArc.material.opacity=0;let a=Math.PI/2-t.facingAngle-i.yawVisual;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;i.yawVisual+=a*Math.min(1,n*14);const o=Math.hypot(t.vx,t.vz),l=Math.hypot(t.vx-i.prevVx,t.vz-i.prevVz)/Math.max(.004,n);i.prevVx=t.vx,i.prevVz=t.vz;const c=Math.min(.85,o*.09+(t.dashTimer>0?.35:0)+(t.skidding?-.45:0)),u=72,h=8.5;i.earVel+=((c-i.earSpring)*u-i.earVel*h)*n,i.earSpring+=i.earVel*n;const d=t.charging?t.chargeRatio*.24:Math.max(0,t.squashImpulse*.28);i.squashCur+=(d-i.squashCur)*Math.min(1,n*18);const f=Math.max(.72,1-i.squashCur),p=1/Math.sqrt(f),v=t.tumbleTimer>0;if(i.normalEyes.visible=!v,i.dizzyEyes.visible=v,i.dizzyStars.visible=v,i.happyTimer=Math.max(0,i.happyTimer-n),i.stridePhase+=n*(5.2+o*2.1+(i.happyTimer>0?8:0)),v){const m=1-t.tumbleTimer/Math.max(.1,t.tumbleMax),x=Math.sin(m*Math.PI)*.72;i.tumbleRoll+=t.tumbleSpin*n,i.bodyRoot.position.set(0,x+.42,0),i.bodyRoot.rotation.set(Math.sin(i.tumbleRoll)*1.15,i.yawVisual,Math.cos(i.tumbleRoll)*1.35),i.bodyRoot.scale.set(p,f,p),i.stickPivot.position.y=x*.45,i.stickPivot.rotation.z=Math.sin(i.tumbleRoll*1.3)*.42,i.dizzyStars.rotation.y+=n*7.5,i.footL.rotation.x=Math.sin(i.stridePhase*2.6)*.9,i.footR.rotation.x=-Math.sin(i.stridePhase*2.6)*.9,i.armL&&i.armR&&(i.armL.rotation.z=-.78-Math.sin(i.stridePhase*2.6)*.55,i.armR.rotation.z=.78+Math.sin(i.stridePhase*2.6)*.55)}else{const m=o>.3?Math.sin(i.stridePhase):0,x=i.happyTimer>0?Math.abs(Math.sin(i.stridePhase))*.28:o>.3?Math.abs(m)*.11:Math.sin(i.stridePhase*.45)*.025,y=t.skidding?-.22:Math.min(.24,o*.03+(t.dashTimer>0?.18:0)),M=t.swingTimer>0?Math.sin(t.swingTimer/Math.max(.05,t.swingDuration)*Math.PI)*.55:0,b=m*(o>.3?.14:0);i.bodyRoot.position.set(0,x,0),i.bodyRoot.rotation.set(y,i.yawVisual+M,b),i.bodyRoot.scale.set(p,f,p),i.stickPivot.position.y=0,i.stickPivot.rotation.z=0,i.footL.rotation.x=m*.72,i.footR.rotation.x=-m*.72,i.armL&&i.armR&&(i.armL.rotation.z=-.25-Math.abs(m)*.2-(t.charging?.28:0),i.armR.rotation.z=.25+Math.abs(m)*.2+(t.swingTimer>0?.42:0))}if(i.earL&&i.earR){const m=-i.earSpring-Math.min(.25,l*.005);i.earL.rotation.x=m+Math.sin(i.stridePhase)*.08,i.earR.rotation.x=m-Math.sin(i.stridePhase)*.08}if(i.finL&&i.finR){const m=Math.sin(i.stridePhase*1.15)*(.24+o*.04);i.finL.rotation.y=-.18-i.earSpring*.55+m,i.finR.rotation.y=.18+i.earSpring*.55-m}i.tail&&(i.tail.rotation.y=Math.sin(i.stridePhase*1.4)*(.35+o*.05));const g=Math.max(.68,1-i.bodyRoot.position.y*.25);i.shadow.scale.set(g,1,g)}function pM(i){var t;(t=i.badge.material.map)==null||t.dispose(),i.badge.material.dispose()}function mM(i,t="base"){const e=i==="yutu"?Rd(t).bodyRoot:i==="koi"?Cd(t).bodyRoot:i==="capybara"?Ld(t).bodyRoot:i==="silly_goose"?Id(t).bodyRoot:Pd(t).bodyRoot;return bs(e,!0),e}function Dd(i){const t=String(i||"").split("?")[0];return`./media/${t.split("/").pop()||t}`}function Nd(){try{return new URLSearchParams(window.location.search).get("embed")==="1"||window.parent!==window}catch{return!1}}function Ud(){return{petId:(new URLSearchParams(window.location.search).get("pet")||"yutu")==="koi"?"koi":"yutu",equippedSetId:"base",starBalance:0,sfxOn:!0,isEmbedded:Nd()}}function gM(i,t,e,n){try{window.parent&&window.parent!==window&&window.parent.postMessage({type:"eggbabe:ice-hockey-complete",won:i,score:{red:t,blue:e}},"*")}catch{}return{baseStars:0,starsAwarded:0,firstPlayBonus:!1,expAwarded:0,starBalance:0}}function $l(){var i;try{const t=window.wx;if((i=t==null?void 0:t.miniProgram)!=null&&i.navigateBack){t.miniProgram.navigateBack();return}if(window.parent&&window.parent!==window){window.parent.postMessage({type:"eggbabe:ice-hockey-close"},"*");return}}catch{}window.history.length>1&&window.history.back()}const xM={"en-US":{pageTitle:"Ice Hockey · eggbabe",title:"Ice Hockey",backToRoom:"← Back to Room",soundLabel:"Toggle Sound",pauseLabel:"Pause",quickControls:"Quick Controls",joystickLabel:"Virtual Skating Joystick",tacticTitle:"Shortcut C",tacticAttack:"⚔️ Teammate: Attack (C)",tacticDefend:"🛡️ Teammate: Defend (C)",tacticAttackCompact:"⚔️ Attack",tacticDefendCompact:"🛡️ Defend",dashLabel:"Dash",dashAria:"Dash (Shift)",dashSkill:{yutu:"Hop",koi:"Ram",magpie:"Blink",capybara:"Bump",silly_goose:"Charge"},swingLabel:"Swing",swingSub:"Hold",swingAria:"Swing / Charge Shot (Space)",controls1P:"WASD Move · Space Swing · Shift Dash",rotateTitle:"Rotate to Landscape",rotateHint:"Turn your phone sideways to skate & shoot!",lobbyKicker:"EGGBABE · ICE PARTY",lobbyStepMode:"Choose Mode",lobbyStepSettings:"Match Settings",lobbyStepPets:"Choose Buddy",lobbySoloCardTitle:"Solo Play",lobbySoloCardSub:"With AI",lobbyOnlineCardTitle:"Friend Room",lobbyOnlineCardSub:"Online Play",lobbyBack:"← Back",lobbyNext:"Next →",onlineActionLabel:"Room Action",onlineCreateTab:"Create Room",onlineJoinTab:"Join Room",onlineOpen:"🌐 Friend Room",onlineTitle:"Friend Room",onlineBack:"← Solo",onlineMode2v2:"2v2 · Friend + AI",onlineMode1v1:"1v1 · Duel",onlineMode2v2Short:"2v2",onlineMode1v1Short:"1v1",createRoom:"Create Room",joinRoom:"Join Room",roomCodePlaceholder:"Room code",roomCodeLabel:"Room",copyInvite:"Copy Invite Link",copied:"Copied! Paste into WeChat ✓",startOnline:"🏒 Face Off",leaveRoom:"Leave",waitingFriend:"Waiting for friend…",waitingHost:"Waiting for host to start…",aiFillSlot:"AI Teammate",peerHost:"Host",peerGuest:"Friend",youTag:"YOU",connecting:"Connecting…",connectFail:"Cannot reach the room server. Please try again.",roomNotFound:"Room not found — double-check the code.",roomFull:"That room is already full.",peerLeft:"Your friend left the room.",hostLeft:"The host left the room.",inviteText:"🏒 Join my GumpGame Ice Hockey match! Room {code} → {url}",inviteTitle:"🏒 Ice Hockey · Room {code} — GumpGame",teamCoral:"Coral",teamSeafoam:"Seafoam",petLabel:"Choose Your Buddy",petYutu:"Yutu",petKoi:"Boon Koi",petMagpie:"Magpie",petCapybara:"Yuzu",petGoose:"Honk",statSpeed:"Speed",statPower:"Power",statWeight:"Sturdiness",statDash:"Dash Wait",statReach:"Stick Length",statSecSuffix:"s",modeLabel:"Match",mode2v2:"2v2 Team",mode2v2Sub:"With AI buddy",mode1v1:"1v1 Duel",mode1v1Sub:"Solo face-off",diffLabel:"Difficulty",diffEasy:"Chill",diffNormal:"Normal",diffHard:"Pro",startMatch:"🏒 Play Now",pauseTitle:"Match Paused",handLabel:"Joystick Side",handRight:"Right",handLeft:"Left",resume:"Resume",restart:"Restart Match",changeSetup:"Change Buddy / Match",returnRoom:"Back to Room",resultKicker:"MATCH FINISHED",resultWin:"🏆 Coral Team Wins!",resultLose:"❄️ Close Match! Try Again",firstPlayBonus:" (First Match 2x✦)",expLabel:"EXP",starBalancePrefix:"Star Balance ✦ ",playAgain:"Play Again",bannerFaceOff:"FACE OFF!",bannerGoalRed:"Coral Scores!",bannerGoalBlue:"Seafoam Scores!",bannerOvertime:"SUDDEN DEATH · OVERTIME!",fightPrompt:"🐾 MASH SWING!",fightWinRed:"💥 Coral Wins Scrap! Power Play!",fightWinBlue:"💥 Seafoam Wins Scrap!",fightTipBtn:"💢 Scrap",fightMashBtn:"🐾 MASH!",fightTipBanner:"Bump an opponent twice to start a Hockey Fight!",fightQuips:["Hey! My carrot!","Bonk!!","Watch the tail!","Fluff war!!","No biting!","My puck!!"]},"zh-CN":{pageTitle:"冰球对对碰 · 蛋宝宝",title:"冰球对对碰",backToRoom:"← 返回",soundLabel:"声音开关",pauseLabel:"暂停",quickControls:"快捷控制",joystickLabel:"冰面滑行虚拟滑杆",tacticTitle:"切换战术",tacticAttack:"⚔️ 队友：进攻",tacticDefend:"🛡️ 队友：守门",tacticAttackCompact:"⚔️ 进攻",tacticDefendCompact:"🛡️ 守门",dashLabel:"滑冲",dashAria:"滑冲",dashSkill:{yutu:"轻跃",koi:"重撞",magpie:"闪避",capybara:"敦实撞",silly_goose:"扑棱冲"},swingLabel:"挥杆",swingSub:"蓄力",swingAria:"挥杆抽射",controls1P:"方向键滑行 · 空格挥杆蓄力 · 按钮滑冲",rotateTitle:"请横屏游玩",rotateHint:"把手机横过来，冰面视野更大、滑行挥杆更爽！",lobbyKicker:"蛋宝宝 · 冰上派对",lobbyStepMode:"选择模式",lobbyStepSettings:"对局设置",lobbyStepPets:"选择伙伴",lobbySoloCardTitle:"单机游玩",lobbySoloCardSub:"人机对战",lobbyOnlineCardTitle:"好友开房",lobbyOnlineCardSub:"在线联机",lobbyBack:"← 返回",lobbyNext:"下一步 →",onlineActionLabel:"房间操作",onlineCreateTab:"创建房间",onlineJoinTab:"加入房间",onlineOpen:"🌐 好友联机",onlineTitle:"好友房间",onlineBack:"← 返回",onlineMode2v2:"2v2 好友+AI",onlineMode1v1:"1v1 单挑",onlineMode2v2Short:"2v2",onlineMode1v1Short:"1v1",createRoom:"创建房间",joinRoom:"加入房间",roomCodePlaceholder:"输入房间号",roomCodeLabel:"房间",copyInvite:"复制邀请链接",copied:"已复制，去微信粘贴给好友 ✓",startOnline:"🏒 立即开球",leaveRoom:"退出房间",waitingFriend:"等待好友加入…",waitingHost:"等待房主开球…",aiFillSlot:"AI 队友",peerHost:"房主",peerGuest:"好友",youTag:"我",connecting:"连接中…",connectFail:"连不上联机服务器，请稍后再试",roomNotFound:"没找到这个房间，请核对房间号",roomFull:"房间已满员啦",peerLeft:"好友离开了房间",hostLeft:"房主已离开房间",inviteText:"🏒 来 GumpGame 冰球对对碰跟我联机！房间号 {code} → {url}",inviteTitle:"房间 {code} · 冰球对对碰",teamCoral:"珊瑚队",teamSeafoam:"雾青队",petLabel:"选一只伙伴",petYutu:"玉兔",petKoi:"锦鲤",petMagpie:"小喜鹊",petCapybara:"柚子豚",petGoose:"呆鹅",statSpeed:"速度",statPower:"力气",statWeight:"抗撞",statDash:"冲刺间隔",statReach:"杆长",statSecSuffix:"秒",modeLabel:"玩法",mode2v2:"双人组队",mode2v2Sub:"搭配电脑队友",mode1v1:"单挑对决",mode1v1Sub:"一对一决胜",diffLabel:"难度",diffEasy:"轻松",diffNormal:"标准",diffHard:"冠军",startMatch:"🏒 立即开球",pauseTitle:"比赛暂停",handLabel:"操纵杆位置",handRight:"右手",handLeft:"左手",resume:"继续比赛",restart:"重新开球",changeSetup:"更换伙伴 / 玩法",returnRoom:"返回",resultKicker:"本局结束",resultWin:"🏆 珊瑚队胜利！",resultLose:"❄️ 惜败一局，再来！",firstPlayBonus:"",expLabel:"经验",starBalancePrefix:"",playAgain:"再来一局",bannerFaceOff:"开球！",bannerGoalRed:"珊瑚队破门！",bannerGoalBlue:"雾青队进球！",bannerOvertime:"金球加时！",fightPrompt:"🐾 狂点挥杆推倒对手！",fightWinRed:"💥 珊瑚队打赢乱斗！以多打少！",fightWinBlue:"💥 雾青队打赢乱斗！",fightTipBtn:"💢 撞人开打",fightMashBtn:"🐾 狂点!",fightTipBanner:"连续冲撞对手 2 次即可触发冰上乱斗！",fightQuips:["别碰我胡萝卜！","毛都炸了！","吃我一记肉垫！","裁判别看！","谁推的我！","球是我的！"]}};function Fd(){return"zh-CN"}let ma=Fd();function Ql(){return ma}function _M(){return ma=Fd(),ma}function Re(){return xM[ma]}class vM{constructor(t,e){Ct(this,"canvas");Ct(this,"renderer");Ct(this,"scene");Ct(this,"camera");Ct(this,"orthoCam",null);Ct(this,"rink");Ct(this,"visuals",new Map);Ct(this,"state");Ct(this,"mode","2v2");Ct(this,"p1Pet","yutu");Ct(this,"p1Outfit","base");Ct(this,"difficulty","normal");Ct(this,"inLobby",!0);Ct(this,"paused",!1);Ct(this,"lastTime",performance.now());Ct(this,"hitstopTimer",0);Ct(this,"cameraShake",0);Ct(this,"camTarget",new k(0,0,0));Ct(this,"fightTickTimer",0);Ct(this,"fightQuipSwapped",!1);Ct(this,"fightQuipIdx",-1);Ct(this,"keys",new Set);Ct(this,"p1ChargeHeld",!1);Ct(this,"p1SwingRelease",!1);Ct(this,"p1DashPress",!1);Ct(this,"p1FightMash",!1);Ct(this,"p2ChargeHeld",!1);Ct(this,"p2SwingRelease",!1);Ct(this,"p2DashPress",!1);Ct(this,"joyVec",{x:0,z:0});Ct(this,"joyPointerId",null);Ct(this,"joyOrigin",{x:0,y:0});Ct(this,"joyStickEl",null);Ct(this,"joyKnobEl",null);Ct(this,"swingBtnEl",null);Ct(this,"swingRingEl",null);Ct(this,"dashBtnEl",null);Ct(this,"dashRingEl",null);Ct(this,"callbacks");Ct(this,"onlineClient",null);Ct(this,"onlineRole",null);Ct(this,"netSeq",0);Ct(this,"lastNetSend",0);Ct(this,"pendingNetEvents",[]);Ct(this,"pendingGuestEvents",[]);Ct(this,"lastSnapSeq",-1);Ct(this,"lastGuestTimeInt",-1);Ct(this,"netTargets",new Map);Ct(this,"netPuckTarget",null);Ct(this,"remoteInput",{moveX:0,moveZ:0,chargeHeld:!1,swingRelease:!1,spinDir:0,dashPress:!1,fightMash:!1});Ct(this,"guestOut",{moveX:0,moveZ:0,chargeHeld:!1,swingRelease:!1,spinDir:0,dashPress:!1,fightMash:!1});Ct(this,"lastGuestSend",0);Ct(this,"lastGuestSentSig","");Ct(this,"qaMode",null);Ct(this,"qaDirtyFrames",3);this.canvas=t,this.callbacks=e;try{this.qaMode=new URLSearchParams(window.location.search).get("qa")}catch{this.qaMode=null}const n=Ud();this.p1Pet=n.petId,this.p1Outfit="base";const s=this.qaMode==="turntable"||this.qaMode==="citizens";this.renderer=new Lv({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Fe,this.renderer.toneMapping=Pl,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=this.qaMode==="turntable",this.renderer.shadowMap.type=Zs,this.scene=new Ku,this.scene.background=new $t(this.qaMode==="citizens"?16183783:this.qaMode==="turntable"?16316405:10142154);const r=new ur(this.renderer),a=r.fromScene(new Iv,.04).texture;this.scene.environment=a,this.scene.environmentIntensity=.16,r.dispose();const o=new Fm(16776696,this.qaMode==="turntable"?.42:.92);this.scene.add(o);const l=new Im(16777215,this.qaMode==="turntable"?14207670:15920352,this.qaMode==="turntable"?.95:1.28);this.scene.add(l);const c=new rh(16775662,this.qaMode==="turntable"?1.45:.72);if(this.qaMode==="turntable"?c.position.set(-7.2,18.5,9.5):c.position.set(-6.5,19,8.5),c.castShadow=this.qaMode==="turntable",this.qaMode==="turntable"){c.shadow.mapSize.set(1536,1536),c.shadow.bias=-5e-4,c.shadow.normalBias=.032,c.shadow.radius=5.2;const h=c.shadow.camera;h.left=-8.5,h.right=8.5,h.top=7.5,h.bottom=-7.5,h.near=2,h.far=38,h.updateProjectionMatrix()}this.scene.add(c);const u=new rh(16184039,this.qaMode==="turntable"?.42:.46);if(u.position.set(9,10,-10),this.scene.add(u),this.camera=new Mn(34,16/9,.5,120),s&&(this.orthoCam=new Yl(-7.5,7.5,5.4,-5.4,.5,60)),this.rink=$v(this.scene),this.state=Yr(this.mode,this.p1Pet,this.p1Outfit),this.qaMode==="turntable")this.rink.root.visible=!1,this.setupTurntableQaScene();else if(this.qaMode==="citizens")this.rink.root.visible=!1,this.setupCitizensQaScene();else if(this.rebuildSkaterVisuals(),this.qaMode==="rink"){this.inLobby=!1,this.rink.setSpectatorCount(8),this.rink.cheerSpectators(1.5);const h=[[-3.4,1.4,.7],[-.6,-1.3,1.1],[2.4,1.3,2.2],[4.6,-1.1,-.85]];this.state.players.forEach((d,f)=>{const p=h[f];p&&(d.x=p[0],d.z=p[1],d.facingAngle=p[2],d.stickAngle=p[2]+.55)})}this.bindInputs(),this.resize(),window.addEventListener("resize",()=>this.resize())}setupTurntableQaScene(){const t=["yutu","koi","magpie"],e=[0,-.82,-Math.PI/2,Math.PI],n=new ym({color:6970703,opacity:.19,transparent:!0,depthWrite:!1}),s=new me({color:14933717,toneMapped:!1});t.forEach((r,a)=>{const o=(1-a)*3.15-.95,l=new X(new un(13.2,1.55),n);l.rotation.x=-Math.PI/2,l.position.set(0,o+.004,-.22),l.receiveShadow=!0,this.scene.add(l);const c=new X(new un(12.4,.02),s);c.rotation.x=-Math.PI/2,c.position.set(0,o+.002,.44),this.scene.add(c),e.forEach((u,h)=>{const d=(h-1.5)*2.95,f=mM(r);f.position.set(d,o,0),f.rotation.y=u,this.scene.add(f)})})}setupCitizensQaScene(){const t=new me({color:14735304,toneMapped:!1});[{y:1.55,yaw:0,cheer:!1},{y:-3.55,yaw:-.72,cheer:!0}].forEach(({y:n,yaw:s,cheer:r})=>{const a=new X(new un(15.2,.025),t);a.rotation.x=-Math.PI/2,a.position.set(0,n+.002,.6),this.scene.add(a),wl.forEach((o,l)=>{const c=Ad(o,Es().contactShadow,l);c.group.scale.setScalar(1.8),c.group.position.set((l-2)*3.1,n,0),c.group.rotation.y=s,r&&(c.armL.rotation.z=-2.15,c.armR.rotation.z=2.15,c.cheerSprite.material.opacity=1,c.cheerSprite.position.y=c.baseCheerY+.14),this.scene.add(c.group)})})}getConfig(){return{mode:this.mode,p1Pet:this.p1Pet,p1Outfit:this.p1Outfit,difficulty:this.difficulty,cpuTactic:this.state.cpuTactic,inLobby:this.inLobby,paused:this.paused}}setMode(t){this.mode=t,this.rebuildMatchPreview()}setP1Pet(t){this.p1Pet=t,this.p1Outfit="base",this.rebuildMatchPreview()}setDifficulty(t){this.difficulty=t}toggleCpuTactic(){return this.state.cpuTactic=this.state.cpuTactic==="attack"?"defend":"attack",this.callbacks.onTacticChange(this.state.cpuTactic,this.hasRedCpuTeammate()),this.state.cpuTactic}setPaused(t){if(this.onlineRole){this.paused=!1;return}this.paused=t}isPaused(){return this.paused}isOnline(){return this.onlineRole!==null}getOnlineRole(){return this.onlineRole}startOnlineMatch(t,e,n,s){var l,c;Te(),this.onlineClient=t,this.onlineRole=e,this.netSeq=0,this.lastNetSend=0,this.pendingNetEvents=[],this.pendingGuestEvents=[],this.lastSnapSeq=-1,this.lastGuestTimeInt=-1,this.netTargets.clear(),this.netPuckTarget=null,this.lastGuestSentSig="",this.remoteInput={moveX:0,moveZ:0,chargeHeld:!1,swingRelease:!1,spinDir:0,dashPress:!1,fightMash:!1};const r=e==="host"?"red-0":"blue-0",a=n.map(u=>({...u,label:u.id===r?`▶ ${u.label}`:u.label})),o=a.find(u=>u.id===r);this.mode=s==="online-1v1"?"1v1":"2v2",this.p1Pet=o?o.petId:this.p1Pet,this.p1Outfit="base",this.inLobby=!1,this.paused=!1,this.state=Yr(this.mode,this.p1Pet,this.p1Outfit,a),this.rebuildSkaterVisuals(),this.rink.setSpectatorCount(2),this.rink.updateFightCloud(!1,0,0,0),this.rink.setFightQuip(""),(c=(l=this.callbacks).onFightUpdate)==null||c.call(l,!1,0),this.callbacks.onScoreChange(0,0),this.callbacks.onTimeChange(this.state.timeLeft,!1),this.callbacks.onTacticChange(this.state.cpuTactic,e==="host"&&this.hasRedCpuTeammate()),this.callbacks.onBanner(Re().bannerFaceOff,"neutral",900),_r()}stopOnline(){this.onlineClient=null,this.onlineRole=null,this.pendingNetEvents=[],this.pendingGuestEvents=[],this.netTargets.clear(),this.netPuckTarget=null,this.mode="2v2"}applyRemoteGuestInput(t){const e=this.remoteInput;e.moveX=t.moveX,e.moveZ=t.moveZ,e.chargeHeld=t.chargeHeld,e.spinDir=t.spinDir,e.swingRelease=e.swingRelease||t.swingRelease,e.dashPress=e.dashPress||t.dashPress,e.fightMash=!!(e.fightMash||t.fightMash)}consumeRemoteGuestInput(){const t={...this.remoteInput};return this.remoteInput.swingRelease=!1,this.remoteInput.dashPress=!1,this.remoteInput.fightMash=!1,t}applyRemoteSnapshot(t,e,n){if(this.onlineRole!=="guest"||t<this.lastSnapSeq)return;this.lastSnapSeq=t;const s=this.state;s.phase=e.phase,s.phaseTimer=e.phaseTimer,s.timeLeft=e.timeLeft,s.isOvertime=e.isOvertime,s.score={red:e.score.red,blue:e.score.blue},s.cpuTactic=e.cpuTactic,s.lastScoringTeam=e.lastScoringTeam,s.fight=e.fight?{...e.fight}:null,s.fightCooldown=e.fightCooldown;for(const l of e.players){const c=s.players.find(f=>f.id===l.id);if(!c)continue;const u=c.x,h=c.z,d=!this.netTargets.has(c.id);Object.assign(c,l),this.netTargets.set(c.id,{x:l.x,z:l.z}),d||(c.x=u,c.z=h)}const r=s.puck.x,a=s.puck.z,o=!this.netPuckTarget;Object.assign(s.puck,e.puck),this.netPuckTarget={x:e.puck.x,z:e.puck.z},o||(s.puck.x=r,s.puck.z=a),n.length&&this.pendingGuestEvents.push(...n)}stepGuestView(t){const e=Math.min(1,t*16);for(const a of this.state.players){const o=this.netTargets.get(a.id);o&&(Math.hypot(o.x-a.x,o.z-a.z)>3?(a.x=o.x,a.z=o.z):(a.x+=(o.x-a.x)*e,a.z+=(o.z-a.z)*e))}const n=this.netPuckTarget;if(n){const a=Math.min(1,t*22);Math.hypot(n.x-this.state.puck.x,n.z-this.state.puck.z)>3?(this.state.puck.x=n.x,this.state.puck.z=n.z):(this.state.puck.x+=(n.x-this.state.puck.x)*a,this.state.puck.z+=(n.z-this.state.puck.z)*a)}const s=Math.ceil(this.state.timeLeft);(s!==this.lastGuestTimeInt||this.state.isOvertime)&&(this.lastGuestTimeInt=s,this.callbacks.onTimeChange(this.state.timeLeft,this.state.isOvertime));const r=this.pendingGuestEvents;return this.pendingGuestEvents=[],r}pushGuestInput(t,e){var o;const n=this.guestOut;n.moveX=t.moveX,n.moveZ=t.moveZ,n.chargeHeld=t.chargeHeld,n.spinDir=t.spinDir,n.swingRelease=n.swingRelease||t.swingRelease,n.dashPress=n.dashPress||t.dashPress,n.fightMash=!!(n.fightMash||t.fightMash);const s=n.swingRelease||n.dashPress||n.fightMash,r=`${n.moveX.toFixed(2)}|${n.moveZ.toFixed(2)}|${n.chargeHeld?1:0}|${n.spinDir}`,a=e-this.lastGuestSend;(s||a>=33&&(r!==this.lastGuestSentSig||a>=250))&&((o=this.onlineClient)==null||o.sendGuestInput({...n}),n.swingRelease=!1,n.dashPress=!1,n.fightMash=!1,this.lastGuestSend=e,this.lastGuestSentSig=r)}buildSnapshot(){const t=this.state;return{phase:t.phase,phaseTimer:t.phaseTimer,timeLeft:t.timeLeft,isOvertime:t.isOvertime,score:{red:t.score.red,blue:t.score.blue},cpuTactic:t.cpuTactic,lastScoringTeam:t.lastScoringTeam,fight:t.fight?{...t.fight}:null,fightCooldown:t.fightCooldown,puck:{...t.puck},players:t.players.map(e=>({...e}))}}hostBroadcast(t,e){var s;t.length&&this.pendingNetEvents.push(...t),!(!t.some(r=>r.type==="match-end")&&e-this.lastNetSend<50)&&(this.lastNetSend=e,(s=this.onlineClient)==null||s.sendHostState(++this.netSeq,this.buildSnapshot(),this.pendingNetEvents),this.pendingNetEvents=[])}startMatch(){var t,e;Te(),this.inLobby=!1,this.paused=!1,this.state=Yr(this.mode,this.p1Pet,this.p1Outfit),this.rebuildSkaterVisuals(),this.rink.setSpectatorCount(2),this.rink.updateFightCloud(!1,0,0,0),this.rink.setFightQuip(""),(e=(t=this.callbacks).onFightUpdate)==null||e.call(t,!1,0),this.callbacks.onScoreChange(0,0),this.callbacks.onTimeChange(this.state.timeLeft,!1),this.callbacks.onTacticChange(this.state.cpuTactic,this.hasRedCpuTeammate()),this.callbacks.onBanner(Re().bannerFaceOff,"neutral",900),_r()}returnToLobby(){var t,e;this.inLobby=!0,this.paused=!1,this.rink.updateFightCloud(!1,0,0,0),this.rink.setFightQuip(""),(e=(t=this.callbacks).onFightUpdate)==null||e.call(t,!1,0),this.rebuildMatchPreview()}restartMatch(){this.startMatch()}triggerFightButton(){return Te(),this.state.fight?(this.p1FightMash=!0,!0):(this.callbacks.onBanner(Re().fightTipBanner,"neutral",2e3),!1)}hasRedCpuTeammate(){return this.state.players.some(t=>t.team==="red"&&t.control==="cpu")}rebuildMatchPreview(){this.state=Yr(this.mode,this.p1Pet,this.p1Outfit),this.rebuildSkaterVisuals(),this.rink.setSpectatorCount(2),this.callbacks.onScoreChange(0,0),this.callbacks.onTimeChange(this.state.timeLeft,!1),this.callbacks.onTacticChange(this.state.cpuTactic,this.hasRedCpuTeammate())}rebuildSkaterVisuals(){for(const t of this.visuals.values())this.scene.remove(t.group),pM(t);this.visuals.clear();for(const t of this.state.players){const e=fM(t);this.scene.add(e.group),this.visuals.set(t.id,e)}}resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer.setSize(t,e,!1);const n=t/e;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.orthoCam){const r=5.55*n;this.orthoCam.left=-r,this.orthoCam.right=r,this.orthoCam.top=5.55,this.orthoCam.bottom=-5.55,this.orthoCam.updateProjectionMatrix()}this.positionCamera(0,0),this.qaDirtyFrames=2}positionCamera(t,e){if((this.qaMode==="turntable"||this.qaMode==="citizens")&&this.orthoCam){this.orthoCam.position.set(0,2.35,22),this.orthoCam.lookAt(0,.2,0);return}const n=Math.max(.5,this.camera.aspect),s=bc.degToRad(this.camera.fov),r=2*Math.atan(Math.tan(s/2)*n),a=bc.degToRad(52),o=(rn+1.55)*2,c=($e+2.3)*2*Math.sin(a)+2.1*Math.cos(a),u=o*.5/Math.tan(r/2),h=c*.5/Math.tan(s/2),d=Math.max(u,h)*1.02,f=Math.sin(a)*d,p=Math.cos(a)*d,v=this.cameraShake>0?(Math.random()-.5)*this.cameraShake:0,g=this.cameraShake>0?(Math.random()-.5)*this.cameraShake:0;this.camera.position.set(t*.12+v,f,p+e*.08+g),this.camTarget.set(t*.1,.2,e*.06-.25),this.camera.lookAt(this.camTarget)}bindInputs(){if(this.joyStickEl=document.getElementById("hockey-stick"),this.joyKnobEl=document.getElementById("hockey-stick-knob"),this.swingBtnEl=document.getElementById("btn-swing"),this.swingRingEl=document.getElementById("swing-ring-progress"),this.dashBtnEl=document.getElementById("btn-dash"),this.dashRingEl=document.getElementById("dash-ring-progress"),window.addEventListener("keydown",t=>{const e=t.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&t.preventDefault(),t.repeat||(Te(),(e==="Space"||e==="KeyJ"||this.isTwoPlayerMode()&&e==="KeyF")&&(this.p1ChargeHeld=!0,this.state.fight&&(this.p1FightMash=!0)),(e==="ShiftLeft"||e==="KeyK"||this.isTwoPlayerMode()&&e==="KeyG")&&(!this.isTwoPlayerMode()||e!=="KeyK")&&(this.p1DashPress=!0),this.isTwoPlayerMode()&&((e==="Enter"||e==="KeyK"||e==="Numpad0")&&(this.p2ChargeHeld=!0),(e==="ShiftRight"||e==="KeyL"||e==="Slash")&&(this.p2DashPress=!0)),e==="KeyC"&&!this.inLobby&&!this.paused&&this.hasRedCpuTeammate()&&this.toggleCpuTactic()),this.keys.add(e)}),window.addEventListener("keyup",t=>{const e=t.code;this.keys.delete(e),(e==="Space"||e==="KeyJ"||this.isTwoPlayerMode()&&e==="KeyF")&&this.p1ChargeHeld&&(this.p1ChargeHeld=!1,this.p1SwingRelease=!0),this.isTwoPlayerMode()&&(e==="Enter"||e==="KeyK"||e==="Numpad0")&&this.p2ChargeHeld&&(this.p2ChargeHeld=!1,this.p2SwingRelease=!0)}),window.addEventListener("blur",()=>{this.keys.clear(),this.p1ChargeHeld=!1,this.p2ChargeHeld=!1,this.joyVec.x=0,this.joyVec.z=0,this.paintKnob(0,0)}),this.joyStickEl){this.joyStickEl.addEventListener("pointerdown",e=>{var s;e.preventDefault(),Te(),this.joyPointerId=e.pointerId,(s=this.joyStickEl)==null||s.setPointerCapture(e.pointerId);const n=this.joyStickEl.getBoundingClientRect();this.joyOrigin={x:n.left+n.width*.5,y:n.top+n.height*.5},this.updateJoyFromClient(e.clientX,e.clientY)}),this.joyStickEl.addEventListener("pointermove",e=>{e.pointerId===this.joyPointerId&&(e.preventDefault(),this.updateJoyFromClient(e.clientX,e.clientY))});const t=e=>{e.pointerId===this.joyPointerId&&(this.joyPointerId=null,this.joyVec.x=0,this.joyVec.z=0,this.paintKnob(0,0))};this.joyStickEl.addEventListener("pointerup",t),this.joyStickEl.addEventListener("pointercancel",t)}if(this.swingBtnEl){this.swingBtnEl.addEventListener("pointerdown",e=>{var n;e.preventDefault(),Te(),this.p1ChargeHeld=!0,this.state.fight&&(this.p1FightMash=!0),(n=this.swingBtnEl)==null||n.classList.add("is-pressed")});const t=e=>{var n;e.preventDefault(),this.p1ChargeHeld&&(this.p1ChargeHeld=!1,this.p1SwingRelease=!0),(n=this.swingBtnEl)==null||n.classList.remove("is-pressed")};this.swingBtnEl.addEventListener("pointerup",t),this.swingBtnEl.addEventListener("pointercancel",t),this.swingBtnEl.addEventListener("pointerleave",()=>{var e;this.p1ChargeHeld&&(this.p1ChargeHeld=!1,this.p1SwingRelease=!0,(e=this.swingBtnEl)==null||e.classList.remove("is-pressed"))})}if(this.dashBtnEl){this.dashBtnEl.addEventListener("pointerdown",e=>{var n;e.preventDefault(),Te(),this.p1DashPress=!0,(n=this.dashBtnEl)==null||n.classList.add("is-pressed")});const t=()=>{var e;return(e=this.dashBtnEl)==null?void 0:e.classList.remove("is-pressed")};this.dashBtnEl.addEventListener("pointerup",t),this.dashBtnEl.addEventListener("pointercancel",t)}}isTwoPlayerMode(){return this.mode==="2p-vs"||this.mode==="2p-coop"}updateJoyFromClient(t,e){const s=t-this.joyOrigin.x,r=e-this.joyOrigin.y,a=Math.hypot(s,r),o=Math.min(40,a),l=a>2?s/a*(o/40):0,c=a>2?r/a*(o/40):0;this.joyVec.x=l,this.joyVec.z=c,this.paintKnob(l,c)}paintKnob(t,e){if(!this.joyKnobEl)return;const n=t*28,s=e*28;this.joyKnobEl.style.transform=`translate(${n.toFixed(1)}px, ${s.toFixed(1)}px)`}sampleHumanInput(t){const e=this.isTwoPlayerMode();let n=0,s=0;if(t==="p1"){if((this.keys.has("KeyA")||!e&&this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||!e&&this.keys.has("ArrowRight"))&&(n+=1),(this.keys.has("KeyW")||!e&&this.keys.has("ArrowUp"))&&(s-=1),(this.keys.has("KeyS")||!e&&this.keys.has("ArrowDown"))&&(s+=1),Math.hypot(this.joyVec.x,this.joyVec.z)>.08)n=this.joyVec.x,s=this.joyVec.z;else{const c=Math.hypot(n,s);c>1&&(n/=c,s/=c),this.paintKnob(n,s)}let o=0;this.keys.has("KeyZ")||this.keys.has("KeyQ")?o=-1:(this.keys.has("KeyX")||this.keys.has("KeyE"))&&(o=1);const l={moveX:n,moveZ:s,chargeHeld:this.p1ChargeHeld,swingRelease:this.p1SwingRelease,spinDir:o,dashPress:this.p1DashPress,fightMash:this.p1FightMash};return this.p1SwingRelease=!1,this.p1DashPress=!1,this.p1FightMash=!1,l}this.keys.has("ArrowLeft")&&(n-=1),this.keys.has("ArrowRight")&&(n+=1),this.keys.has("ArrowUp")&&(s-=1),this.keys.has("ArrowDown")&&(s+=1);const r=Math.hypot(n,s);r>1&&(n/=r,s/=r);const a={moveX:n,moveZ:s,chargeHeld:this.p2ChargeHeld,swingRelease:this.p2SwingRelease,spinDir:0,dashPress:this.p2DashPress};return this.p2SwingRelease=!1,this.p2DashPress=!1,a}tick(){var o,l,c,u,h,d,f;const t=performance.now(),e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));if(this.lastTime=t,this.cameraShake>0&&(this.cameraShake=Math.max(0,this.cameraShake-e*2.8)),this.qaMode){if(this.qaDirtyFrames<=0)return;this.qaDirtyFrames-=1;const p=this.qaMode==="turntable"||this.qaMode==="citizens";if(!p){for(const v of this.state.players){const g=this.visuals.get(v.id);g&&Co(g,v,this.camera.position,.016)}this.rink.update(.016,this.state.puck.x,this.state.puck.z,0)}this.positionCamera(0,0),this.renderer.render(this.scene,p&&this.orthoCam?this.orthoCam:this.camera);return}if(this.inLobby||this.paused){for(const p of this.state.players){const v=this.visuals.get(p.id);v&&Co(v,p,this.camera.position,e)}this.rink.update(e,this.state.puck.x,this.state.puck.z,0),this.positionCamera(0,0),this.renderer.render(this.scene,this.camera);return}if(this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-e),this.renderer.render(this.scene,this.camera);return}let n={},s;if(this.onlineRole==="guest"){const p=this.sampleHumanInput("p1");n={"blue-0":p},this.pushGuestInput(p,t),s=this.stepGuestView(e)}else{let p=0;for(const m of this.state.players)if(m.control==="p1")n[m.id]=this.sampleHumanInput("p1");else if(m.control==="p2")n[m.id]=this.onlineRole==="host"?this.consumeRemoteGuestInput():this.sampleHumanInput("p2");else{let x="attack";m.team==="red"?x=this.state.cpuTactic:(x=p===1?"defend":"attack",p++),n[m.id]=Nv(this.state,m,x,this.difficulty)}const v=Math.ceil(this.state.timeLeft);s=Ov(this.state,n,e),(Math.ceil(this.state.timeLeft)!==v||this.state.isOvertime)&&this.callbacks.onTimeChange(this.state.timeLeft,this.state.isOvertime),this.onlineRole==="host"&&this.hostBroadcast(s,t)}for(const p of s)if(p.type==="stick-hit"){pf(p.charged),this.rink.spawnBurst(p.x,.25,p.z,p.charged?15906864:ri[p.team].primary,p.charged?12:6,p.charged?6:3.6),this.rink.spawnImpactRing(p.x,p.z,p.charged?15906864:ri[p.team].primary,p.charged?3:1.75);const v=this.visuals.get(p.playerId);v&&Ih(v,.45),p.charged?(this.hitstopTimer=.04,this.cameraShake=Math.max(this.cameraShake,.24),Ai(24)):(this.hitstopTimer=.018,Ai(10))}else if(p.type==="knockout")Da(),this.rink.spawnImpactRing(p.x,p.z,15906864,3.4),this.rink.spawnBurst(p.x,.45,p.z,15906864,12,5.8),this.rink.spawnBurst(p.x,.35,p.z,16774628,8,4.4),this.hitstopTimer=.055,this.cameraShake=Math.max(this.cameraShake,.32),Ai(34);else if(p.type==="post-hit")mf(),this.rink.spawnBurst(p.x,.5,p.z,16774628,7,4.2),this.cameraShake=Math.max(this.cameraShake,.14);else if(p.type==="wall-hit")gf(p.speed),this.rink.spawnBurst(p.x,.2,p.z,16774628,4,2.4);else if(p.type==="dash")xf(),this.rink.spawnBurst(p.x,.15,p.z,16774628,6,3);else if(p.type==="body-bump")xc(p.heavy),this.rink.spawnBurst(p.x,.35,p.z,16774628,p.heavy?9:5,3.8),this.rink.spawnImpactRing(p.x,p.z,16774628,p.heavy?2.4:1.65),p.heavy&&(this.hitstopTimer=.025,this.cameraShake=Math.max(this.cameraShake,.18),Ai(18));else if(p.type==="fight-start"){_r(),Da(),Ai(36),this.cameraShake=.28,this.rink.addSpectator(1),this.rink.cheerSpectators(3.2);const v=Re().fightQuips;this.fightQuipIdx=Math.floor(Math.random()*v.length),this.rink.setFightQuip(v[this.fightQuipIdx]??""),this.fightTickTimer=.35,this.fightQuipSwapped=!1,this.rink.spawnBurst(p.x,.5,p.z,16381680,14,4.8)}else if(p.type==="fight-end"){Da(),Ai(32),this.cameraShake=.24,this.rink.setFightQuip(""),this.rink.spawnImpactRing(p.x,p.z,15714150,3.2),this.rink.spawnBurst(p.x,.5,p.z,15714150,10,5.2);const v=Re();this.callbacks.onBanner(p.winnerTeam==="red"?v.fightWinRed:v.fightWinBlue,p.winnerTeam,1300)}else if(p.type==="goal"){const v=p.scoringTeam==="red";_f(v),Ai(40),this.cameraShake=.35;const g=v?"blue":"red";this.rink.goalShake[g]=1,this.rink.spawnGoalConfetti(p.x,p.z,p.scoringTeam),this.rink.addSpectator(1),this.rink.cheerSpectators(2.2),this.callbacks.onScoreChange(this.state.score.red,this.state.score.blue);const m=Re(),x=v?m.bannerGoalRed:m.bannerGoalBlue;this.callbacks.onGoalSplash?this.callbacks.onGoalSplash(p.scoringTeam,x):this.callbacks.onBanner(`GOAL!!!! ${x}`,v?"red":"blue",1450);for(const y of this.state.players)if(y.team===p.scoringTeam){const M=this.visuals.get(y.id);M&&Ih(M,1.5)}}else if(p.type==="overtime")_r(),this.callbacks.onTimeChange(0,!0),this.callbacks.onBanner(Re().bannerOvertime,"gold",1350);else if(p.type==="match-end"){const v=this.onlineRole==="guest"?p.winner==="blue":p.winner==="red";vf(v);const g=gM(v,this.state.score.red,this.state.score.blue,this.p1Pet);this.onlineRole==="host"&&((o=this.onlineClient)==null||o.sendMatchEnd(this.state.score.red,this.state.score.blue,p.winner)),this.callbacks.onMatchEnd(v,this.state.score.red,this.state.score.blue,g)}if(this.state.fight){if(this.fightTickTimer-=e,this.fightTickTimer<=0&&(this.fightTickTimer=.35,xc(!1),this.cameraShake=Math.max(this.cameraShake,.14)),!this.fightQuipSwapped&&this.state.fight.timer<1.35){this.fightQuipSwapped=!0;const p=Re().fightQuips,v=(this.fightQuipIdx+1+Math.floor(Math.random()*Math.max(1,p.length-1)))%p.length;this.fightQuipIdx=v,this.rink.setFightQuip(p[v]??"")}this.rink.updateFightCloud(!0,this.state.fight.x,this.state.fight.z,e),(c=(l=this.callbacks).onFightUpdate)==null||c.call(l,!0,this.state.fight.meter)}else this.rink.updateFightCloud(!1,0,0,e),(h=(u=this.callbacks).onFightUpdate)==null||h.call(u,!1,0);const r=this.onlineRole==="guest"?this.state.players.find(p=>p.id==="blue-0"):this.state.players.find(p=>p.control==="p1");if(r){const p=n[r.id];p&&(Math.abs(p.moveX)>.1||Math.abs(p.moveZ)>.1)&&((f=(d=this.callbacks).onPlayerMove)==null||f.call(d));const v=2*Math.PI*24;if(this.swingRingEl){const g=r.charging?r.chargeRatio:0;this.swingRingEl.style.strokeDashoffset=(v*(1-g)).toFixed(1)}if(this.swingBtnEl&&this.swingBtnEl.classList.toggle("is-charged",r.charging&&r.chargeRatio>=.92),this.dashRingEl&&this.dashBtnEl){const g=mn[r.petId].dashCooldown,m=Math.max(0,Math.min(1,1-r.dashCooldown/g));this.dashRingEl.style.strokeDashoffset=(v*(1-m)).toFixed(1),this.dashBtnEl.classList.toggle("is-cooling",r.dashCooldown>0)}}for(const p of this.state.players){const v=this.visuals.get(p.id);v&&Co(v,p,this.camera.position,e),p.skidding&&Math.random()<.35&&this.rink.spawnBurst(p.x,.08,p.z,15923450,1,1.4)}const a=Math.hypot(this.state.puck.vx,this.state.puck.vz);this.rink.update(e,this.state.puck.x,this.state.puck.z,this.state.puck.hotTimer,a,this.state.phase==="playing"),this.positionCamera(this.state.puck.x,this.state.puck.z),this.renderer.render(this.scene,this.camera)}}function MM(){try{const t=new URLSearchParams(window.location.search),e=t.get("ws")||t.get("hockeyWs");if(e)return e}catch{}const i=window.location.protocol==="https:"?"wss:":"ws:";if(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"){const t=window.location.port==="8789"?window.location.port:"8789";return`${i}//${window.location.hostname}:${t}/hockey-ws`}return`${i}//${window.location.host}/hockey-ws`}class SM{constructor(t){Ct(this,"ws",null);Ct(this,"connectPromise",null);Ct(this,"pingTimer",0);Ct(this,"inputSeq",0);Ct(this,"callbacks");Ct(this,"roomCode","");Ct(this,"role",null);this.callbacks=t}isOpen(){return!!(this.ws&&this.ws.readyState===WebSocket.OPEN)}connect(){return this.isOpen()?Promise.resolve():this.connectPromise?this.connectPromise:(this.connectPromise=new Promise((t,e)=>{const n=new WebSocket(MM());this.ws=n;let s=!1;const r=window.setTimeout(()=>{if(!s){s=!0,this.connectPromise=null;try{n.close()}catch{}e(new Error("Connection timed out"))}},1e4);n.addEventListener("open",()=>{var a,o;s||(s=!0,window.clearTimeout(r),this.connectPromise=null,(o=(a=this.callbacks).onStatus)==null||o.call(a,!0),this.startPingLoop(),t())}),n.addEventListener("message",a=>{try{const o=JSON.parse(String(a.data));this.handleMessage(o)}catch{}}),n.addEventListener("error",()=>{s||(s=!0,window.clearTimeout(r),this.connectPromise=null,e(new Error("WebSocket connection error")))}),n.addEventListener("close",()=>{var a,o;window.clearTimeout(r),this.stopPingLoop(),this.ws===n&&(this.ws=null),(o=(a=this.callbacks).onStatus)==null||o.call(a,!1),s||(s=!0,this.connectPromise=null,e(new Error("WebSocket closed")))})}),this.connectPromise)}startPingLoop(){this.stopPingLoop();const t=()=>this.send({type:"ping",clientTs:Date.now()});t(),this.pingTimer=window.setInterval(t,5e3)}stopPingLoop(){this.pingTimer&&(window.clearInterval(this.pingTimer),this.pingTimer=0)}send(t){if(!this.isOpen()||!this.ws)return!1;try{return this.ws.send(JSON.stringify(t)),!0}catch{return!1}}handleMessage(t){var e,n,s,r,a,o,l,c,u,h,d,f,p,v;if(!(!t||typeof t.type!="string"))switch(t.type){case"pong":typeof t.clientTs=="number"&&((n=(e=this.callbacks).onRtt)==null||n.call(e,Math.max(1,Date.now()-t.clientTs)));return;case"room_state":this.roomCode=String(t.roomCode||""),this.role=t.youRole||null,(r=(s=this.callbacks).onRoomState)==null||r.call(s,t);return;case"match_start":this.roomCode=String(t.roomCode||this.roomCode),this.role=t.role||this.role,(o=(a=this.callbacks).onMatchStart)==null||o.call(a,t);return;case"guest_input":(c=(l=this.callbacks).onGuestInput)==null||c.call(l,{moveX:Number(t.moveX||0),moveZ:Number(t.moveZ||0),chargeHeld:!!t.chargeHeld,swingRelease:!!t.swingRelease,spinDir:t.spinDir===-1?-1:t.spinDir===1?1:0,dashPress:!!t.dashPress,fightMash:!!t.fightMash},Number(t.seq||0));return;case"state_sync":t.state&&((h=(u=this.callbacks).onStateSync)==null||h.call(u,Number(t.seq||0),t.state,t.events||[]));return;case"peer_disconnected":(f=(d=this.callbacks).onPeerDisconnected)==null||f.call(d,t.role==="host"?"host":"guest",!!t.wasPlaying);return;case"error":(v=(p=this.callbacks).onError)==null||v.call(p,String(t.code||"ERROR"),String(t.message||"Server error"));return}}async createRoom(t,e,n){await this.connect(),this.send({type:"create_room",petId:t,name:e,mode:n})}async joinRoom(t,e,n){await this.connect(),this.send({type:"join_room",roomCode:t.trim().toUpperCase(),petId:e,name:n})}updateSetup(t){this.send({type:"update_setup",...t})}startMatch(){this.send({type:"start_match"})}sendGuestInput(t){this.send({type:"input",seq:++this.inputSeq,...t})}sendHostState(t,e,n){this.send({type:"state",seq:t,state:e,events:n})}sendMatchEnd(t,e,n){this.send({type:"match_end",red:t,blue:e,wonTeam:n})}leaveRoom(){this.send({type:"leave_room"}),this.roomCode="",this.role=null}disconnect(){if(this.stopPingLoop(),this.roomCode="",this.role=null,this.ws){try{this.ws.close()}catch{}this.ws=null}}}const Od="gumpgame_hockey_hand_v1",yM="gumpgump_hockey_hand_v1";function wM(){try{return(localStorage.getItem(Od)||localStorage.getItem(yM))==="left"?"left":"right"}catch{return"right"}}function EM(i){try{localStorage.setItem(Od,i)}catch{}}Nd()&&document.body.classList.add("is-embedded");const Ys=new URLSearchParams(window.location.search).get("qa");if(Ys){if(document.body.classList.add("is-embedded"),Ys==="turntable"||Ys==="citizens")document.querySelectorAll(".scoreboard, .fab-rail, .left-dock, .right-dock, .controls-hint, .rotate-hint, #lobby-modal").forEach(i=>{i.hidden=!0,i.style.display="none"});else if(Ys==="rink"){const i=document.getElementById("lobby-modal");i&&(i.hidden=!0)}}const ga={yutu:"assets/shared/png/thumbs/avatar_yutu.png?v=3",koi:"assets/shared/png/thumbs/avatar_koi.png?v=3",magpie:"assets/shared/png/thumbs/avatar_magpie.png?v=3",capybara:"assets/shared/png/thumbs/avatar_capybara.png?v=3",silly_goose:"assets/shared/png/thumbs/avatar_silly_goose.png?v=3"};document.querySelectorAll("[data-avatar]").forEach(i=>{const t=i.dataset.avatar;t&&ga[t]&&(i.src=Dd(ga[t]))});const zd=Ud();Eu(zd.sfxOn);const Dh=document.getElementById("standalone-star-pill");Dh&&(Dh.textContent=`✦ ${zd.starBalance}`);const Bd=document.getElementById("canvas");if(!Bd)throw new Error("#canvas missing");const Nh=document.getElementById("score-red"),Uh=document.getElementById("score-blue"),Po=document.getElementById("match-time"),gi=document.getElementById("match-banner"),Di=document.getElementById("goal-splash"),Fh=document.getElementById("goal-splash-sub"),Oh=document.getElementById("fight-hud"),zh=document.getElementById("fight-meter-red"),us=document.getElementById("btn-fight-tip"),ei=document.getElementById("btn-cpu-tactic"),Bh=document.getElementById("dash-btn-label"),Xn=document.getElementById("lobby-modal"),je=document.getElementById("pause-modal"),wn=document.getElementById("result-modal"),si=document.getElementById("controls-hint"),kh=document.getElementById("portrait-lock");let Gh=0,Hh=0,kd=0,El=!1,Gd=wM(),Lo=!1;function Ca(){try{const i=screen.orientation;i&&typeof i.lock=="function"&&i.lock("landscape").catch(()=>{})}catch{}}function Ts(){El=!1,window.clearTimeout(kd),si==null||si.classList.remove("is-faded")}function bM(){El||!si||(El=!0,kd=window.setTimeout(()=>{si.classList.add("is-faded")},6e3))}const Hd=document.querySelectorAll("[data-hand]");function Vd(i){Gd=i,document.body.classList.toggle("joystick-right",i==="right"),document.body.classList.toggle("joystick-left",i==="left"),Hd.forEach(t=>t.classList.toggle("is-active",t.dataset.hand===i))}Vd(Gd);Hd.forEach(i=>{i.addEventListener("click",()=>{Te();const t=i.dataset.hand==="left"?"left":"right";EM(t),Vd(t)})});function TM(){_M();const i=Ql(),t=Re();document.documentElement.lang=i,document.title=t.pageTitle,document.querySelectorAll("[data-i18n]").forEach(e=>{const n=e.dataset.i18n;n&&typeof t[n]=="string"&&(e.textContent=t[n])}),document.querySelectorAll("[data-i18n-placeholder]").forEach(e=>{const n=e.dataset.i18nPlaceholder;n&&typeof t[n]=="string"&&(e.placeholder=t[n])}),document.querySelectorAll("[data-i18n-aria]").forEach(e=>{const n=e.dataset.i18nAria;n&&typeof t[n]=="string"&&e.setAttribute("aria-label",t[n])}),ei&&(ei.title=t.tacticTitle),si&&(si.textContent=t.controls1P)}TM();function AM(i,t){if(t)return"OT";const e=Math.max(0,Math.ceil(i)),n=Math.floor(e/60),s=e%60;return`${n}:${s<10?"0":""}${s}`}let Wd="attack";function RM(){return typeof window>"u"?!1:window.matchMedia("(pointer: coarse)").matches||window.innerHeight<=520||window.innerWidth<=860}function jl(i,t){if(Wd=i,!ei)return;const e=Re();typeof t=="boolean"&&(ei.hidden=!t);const n=RM();ei.textContent=i==="attack"?n?e.tacticAttackCompact:e.tacticAttack:n?e.tacticDefendCompact:e.tacticDefend,ei.classList.toggle("is-defend",i==="defend")}window.addEventListener("resize",()=>{jl(Wd)});const ie=new vM(Bd,{onScoreChange(i,t){Nh&&(Nh.textContent=String(i)),Uh&&(Uh.textContent=String(t))},onTimeChange(i,t){Po&&(Po.textContent=AM(i,t),Po.classList.toggle("is-overtime",t))},onBanner(i,t,e=1200){gi&&(gi.textContent=i,gi.dataset.tone=t,gi.hidden=!1,gi.classList.remove("is-pop"),gi.offsetWidth,gi.classList.add("is-pop"),window.clearTimeout(Gh),Gh=window.setTimeout(()=>{gi.hidden=!0},e))},onGoalSplash(i,t){Di&&(Di.dataset.tone=i,Fh&&(Fh.textContent=t),Di.hidden=!1,Di.classList.remove("is-pop"),Di.offsetWidth,Di.classList.add("is-pop"),window.clearTimeout(Hh),Hh=window.setTimeout(()=>{Di.hidden=!0},1500))},onFightUpdate(i,t){if(Oh&&(Oh.hidden=!i,i&&zh)){const e=Math.max(6,Math.min(94,50+t*50));zh.style.width=`${e.toFixed(1)}%`}if(us){const e=Re();us.classList.toggle("is-fighting",i),us.textContent=i?e.fightMashBtn:e.fightTipBtn}},onTacticChange(i,t){jl(i,t)},onMatchEnd(i,t,e){const n=Re(),s=document.getElementById("result-title"),r=document.getElementById("result-score"),a=document.getElementById("result-stars"),o=document.getElementById("result-hint");s&&(s.textContent=i?n.resultWin:n.resultLose),r&&(r.textContent=`${t}  -  ${e}`),a&&(a.hidden=!0),o&&(o.hidden=!0),wn&&(wn.hidden=!1)},onPlayerMove(){bM()}});function tc(){if(Ys)return;const i=window.innerHeight>window.innerWidth&&window.innerWidth<=900;kh&&(kh.hidden=!i),i?(Ca(),!ie.getConfig().inLobby&&!ie.isPaused()&&(ie.setPaused(!0),Lo=!0)):Lo&&(Lo=!1,(!je||je.hidden)&&ie.setPaused(!1))}tc();window.addEventListener("resize",tc);window.addEventListener("orientationchange",tc);const Xd=document.querySelectorAll("[data-mode]"),qd=document.querySelectorAll("[data-pet]"),Yd=document.querySelectorAll("[data-diff]");function As(){const i=ie.getConfig(),t=Re(),e=t.dashSkill[i.p1Pet]||t.dashLabel;if(Xd.forEach(n=>n.classList.toggle("is-active",n.dataset.mode===i.mode)),qd.forEach(n=>n.classList.toggle("is-active",n.dataset.pet===i.p1Pet)),Yd.forEach(n=>n.classList.toggle("is-active",n.dataset.diff===i.difficulty)),jl(i.cpuTactic),Bh&&(Bh.textContent=e),si){const n=Ql()==="zh-CN";si.textContent=n?`WASD / 方向键 滑行 · Space 挥杆/蓄力 · Shift ${e}`:`WASD / Arrows Move · Space Swing · Shift ${e}`}}As();Xd.forEach(i=>{i.addEventListener("click",()=>{Te(),ie.setMode(i.dataset.mode),As()})});qd.forEach(i=>{i.addEventListener("click",()=>{Te();const t=i.dataset.pet;ie.setP1Pet(t),As(),Kd(t),Me&&Me.roomCode&&Me.updateSetup({petId:t})})});Yd.forEach(i=>{i.addEventListener("click",()=>{Te(),ie.setDifficulty(i.dataset.diff),As()})});const xa=document.getElementById("lobby-wizard-view"),Vh=document.getElementById("lobby-step-select"),Wh=document.getElementById("lobby-step-settings"),Xh=document.getElementById("lobby-step-pets"),qh=document.getElementById("settings-solo-col"),Yh=document.getElementById("settings-online-col"),Zh=document.getElementById("online-create-pane"),Kh=document.getElementById("online-join-pane"),ds=document.getElementById("tab-online-create"),fs=document.getElementById("tab-online-join"),tr=document.getElementById("btn-step3-confirm"),Jh=document.getElementById("online-settings-status"),$h=document.getElementById("online-pets-status"),_a=document.getElementById("online-lounge-view"),Qh=document.getElementById("lounge-room-code"),jh=document.getElementById("lounge-rtt-pill"),tu=document.getElementById("lounge-meta-readonly"),Qr=document.getElementById("lounge-slots-red"),Hs=document.getElementById("lounge-slots-blue"),eu=document.getElementById("lounge-waiting-tip"),bl=document.querySelectorAll("[data-lounge-pet]"),nu=document.getElementById("online-status"),In=document.getElementById("online-code-input"),Ui=document.getElementById("online-rtt"),ps=document.getElementById("btn-start-online"),CM={yutu:{en:"Yutu",zh:"玉兔"},koi:{en:"Boon Koi",zh:"锦鲤"},magpie:{en:"Magpie",zh:"小喜鹊"},capybara:{en:"Yuzu",zh:"柚子豚"},silly_goose:{en:"Honk",zh:"呆鹅"}};let on="solo",Me=null,Zd="online-2v2";const Un={maxSpeed:[5,7.6],shotPower:[11,17],mass:[.6,1.75],dashCooldown:[2.7,.6],stickLength:[1.45,1.85]};function Vs(i,t,e){const n=Math.max(.12,Math.min(1,(i-t)/(e-t)));return`${Math.round(n*100)}%`}function Kd(i){const t=mn[i]||mn.yutu,e=Re(),n=document.getElementById("stat-bar-speed"),s=document.getElementById("stat-bar-power"),r=document.getElementById("stat-bar-weight"),a=document.getElementById("stat-bar-dash"),o=document.getElementById("stat-bar-reach"),l=document.getElementById("stat-val-speed"),c=document.getElementById("stat-val-power"),u=document.getElementById("stat-val-weight"),h=document.getElementById("stat-val-dash"),d=document.getElementById("stat-val-reach");n&&(n.style.width=Vs(t.maxSpeed,Un.maxSpeed[0],Un.maxSpeed[1])),s&&(s.style.width=Vs(t.shotPower,Un.shotPower[0],Un.shotPower[1])),r&&(r.style.width=Vs(t.mass,Un.mass[0],Un.mass[1])),a&&(a.style.width=Vs(t.dashCooldown,Un.dashCooldown[0],Un.dashCooldown[1])),o&&(o.style.width=Vs(t.stickLength,Un.stickLength[0],Un.stickLength[1])),l&&(l.textContent=t.maxSpeed.toFixed(1)),c&&(c.textContent=t.shotPower.toFixed(1)),u&&(u.textContent=t.mass.toFixed(2)),h&&(h.textContent=`${t.dashCooldown.toFixed(2)}${e.statSecSuffix}`),d&&(d.textContent=t.stickLength.toFixed(2))}function PM(i){document.querySelectorAll("[data-step-dot]").forEach(t=>{const e=Number(t.dataset.stepDot);t.classList.toggle("is-active",e===i),t.classList.toggle("is-done",e<i)}),document.querySelectorAll("[data-step-line]").forEach(t=>{const e=Number(t.dataset.stepLine);t.classList.toggle("is-done",e<i)})}function _n(i){xa&&(xa.hidden=!1),_a&&(_a.hidden=!0),Vh&&(Vh.hidden=i!==1),Wh&&(Wh.hidden=i!==2),Xh&&(Xh.hidden=i!==3),PM(i);const t=on==="solo",e=on==="online-join";qh&&(qh.hidden=!t),Yh&&(Yh.hidden=t),ds&&(ds.classList.toggle("is-active",!e),ds.setAttribute("aria-selected",String(!e))),fs&&(fs.classList.toggle("is-active",e),fs.setAttribute("aria-selected",String(e))),Zh&&(Zh.hidden=e),Kh&&(Kh.hidden=!e);const n=Re();tr&&(tr.textContent=on==="solo"?n.startMatch:on==="online-create"?n.createRoom:n.joinRoom),i===3&&Kd(ie.getConfig().p1Pet)}function Jd(i){xa&&(xa.hidden=i),_a&&(_a.hidden=!i)}function LM(i){var t;return((t=CM[i])==null?void 0:t[Ql()==="zh-CN"?"zh":"en"])??i}function $d(){var i,t;try{const e=localStorage.getItem("gumpgame_cross_end_v1")||localStorage.getItem("gumpgump_cross_end_v1"),n=e?(t=(i=JSON.parse(e))==null?void 0:i.user)==null?void 0:t.nickname:"";if(n&&typeof n=="string")return n.slice(0,12)}catch{}return LM(ie.getConfig().p1Pet)}function De(i){nu&&(nu.textContent=i),Jh&&(Jh.textContent=i),$h&&($h.textContent=i)}function iu(i,t,e,n){const s=document.createElement("div");s.className=`lounge-slot${n?" is-me":""}`;const r=document.createElement("img");r.className="lounge-slot__avatar",r.src=Dd(ga[i]||ga.yutu),r.alt=i;const a=document.createElement("div");a.className="lounge-slot__info";const o=document.createElement("span");o.className="lounge-slot__name",o.textContent=t;const l=document.createElement("span");return l.className=`lounge-slot__badge${n?" lounge-slot__badge--me":""}`,l.textContent=e,a.append(o,l),s.append(r,a),s}function Io(i){const t=document.createElement("div");return t.className="lounge-slot is-empty",t.textContent=i,t}function IM(i){const t=Re();Jd(!0),Qh&&(Qh.textContent=i.roomCode),tu&&(tu.textContent=i.mode==="online-2v2"?t.onlineMode2v2:t.onlineMode1v1);const e=ie.getConfig().p1Pet;if(bl.forEach(s=>s.classList.toggle("is-active",s.dataset.loungePet===e)),Qr){if(Qr.innerHTML="",i.host){const s=i.youRole==="host"?`${t.peerHost} · ${t.youTag}`:t.peerHost;Qr.appendChild(iu(i.host.petId,i.host.name,s,i.youRole==="host"))}i.mode==="online-2v2"&&Qr.appendChild(Io(t.aiFillSlot))}if(Hs){if(Hs.innerHTML="",i.guest){const s=i.youRole==="guest"?`${t.peerGuest} · ${t.youTag}`:t.peerGuest;Hs.appendChild(iu(i.guest.petId,i.guest.name,s,i.youRole==="guest"))}else Hs.appendChild(Io(t.waitingFriend));i.mode==="online-2v2"&&Hs.appendChild(Io(t.aiFillSlot))}const n=i.youRole==="host";ps&&(ps.hidden=!n,ps.disabled=!i.guest),eu&&(eu.hidden=n),De(n?i.guest?"":t.waitingFriend:"")}function su(i){return`${window.location.origin}/h/${i}`}async function DM(i){try{return await navigator.clipboard.writeText(i),!0}catch{try{const t=document.createElement("textarea");t.value=i,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const e=document.execCommand("copy");return document.body.removeChild(t),e}catch{return!1}}}function NM(i){if(jh&&(jh.textContent=`${i}ms`),!Ui)return;const t=i<80?"🟢":i<160?"🟡":"🔴";Ui.textContent=`${t} ${i}ms`,Ui.hidden=!ie.isOnline()}function va(i){ie.stopOnline(),Ui&&(Ui.hidden=!0),wn&&(wn.hidden=!0),je&&(je.hidden=!0),Xn&&(Xn.hidden=!1),ie.returnToLobby(),Me&&Me.roomCode?Jd(!0):_n(2),i&&De(i)}function Qd(){return Me||(Me=new SM({onRoomState:i=>IM(i),onMatchStart:i=>{Ca(),Xn&&(Xn.hidden=!0),wn&&(wn.hidden=!0),je&&(je.hidden=!0),Ts(),Me&&ie.startOnlineMatch(Me,i.role,i.roster,i.mode),Ui&&(Ui.hidden=!1),As()},onGuestInput:i=>ie.applyRemoteGuestInput(i),onStateSync:(i,t,e)=>ie.applyRemoteSnapshot(i,t,e),onPeerDisconnected:(i,t)=>{const e=Re();i==="host"?(Me==null||Me.leaveRoom(),_n(1),t||ie.isOnline()?va(e.hostLeft):De(e.hostLeft)):t||ie.isOnline()?va(e.peerLeft):De(e.peerLeft)},onRtt:i=>NM(i),onError:(i,t)=>{const e=Re();De(i==="ROOM_NOT_FOUND"?e.roomNotFound:i==="ROOM_FULL"?e.roomFull:t)}}),Me)}async function UM(){Te();const i=Re();De(i.connecting);try{await Qd().createRoom(ie.getConfig().p1Pet,$d(),Zd)}catch{De(i.connectFail)}}async function jd(i){Te();const t=Re(),e=i.trim().toUpperCase();if(e.length<4){De(t.roomNotFound);return}De(t.connecting);try{await Qd().joinRoom(e,ie.getConfig().p1Pet,$d())}catch{De(t.connectFail)}}var ou;(ou=document.getElementById("btn-pick-solo"))==null||ou.addEventListener("click",()=>{Te(),on="solo",De(""),_n(2)});var lu;(lu=document.getElementById("btn-pick-online"))==null||lu.addEventListener("click",()=>{Te(),on="online-create",De(""),_n(2)});document.querySelectorAll("[data-go-step]").forEach(i=>{i.addEventListener("click",()=>{Te();const t=Number(i.dataset.goStep);(t===1||t===2||t===3)&&(De(""),_n(t))})});var cu;(cu=document.getElementById("btn-solo-next"))==null||cu.addEventListener("click",()=>{Te(),on="solo",_n(3)});ds==null||ds.addEventListener("click",()=>{Te(),on="online-create",De(""),_n(2)});fs==null||fs.addEventListener("click",()=>{Te(),on="online-join",De(""),_n(2)});var hu;(hu=document.getElementById("btn-online-create-next"))==null||hu.addEventListener("click",()=>{Te(),on="online-create",De(""),_n(3)});var uu;(uu=document.getElementById("btn-online-join-next"))==null||uu.addEventListener("click",()=>{if(Te(),((In==null?void 0:In.value)||"").trim().toUpperCase().length<4){De(Re().roomNotFound);return}on="online-join",De(""),_n(3)});In==null||In.addEventListener("keydown",i=>{var t;i.key==="Enter"&&((t=document.getElementById("btn-online-join-next"))==null||t.click())});document.querySelectorAll("[data-online-mode]").forEach(i=>{i.addEventListener("click",()=>{Zd=i.dataset.onlineMode==="online-1v1"?"online-1v1":"online-2v2",document.querySelectorAll("[data-online-mode]").forEach(t=>{t.classList.toggle("is-active",t===i)})})});tr==null||tr.addEventListener("click",()=>{Te(),on==="solo"?(Ca(),Xn&&(Xn.hidden=!0),wn&&(wn.hidden=!0),je&&(je.hidden=!0),Ts(),ie.startMatch()):on==="online-create"?UM():jd((In==null?void 0:In.value)||"")});bl.forEach(i=>{i.addEventListener("click",()=>{Te();const t=i.dataset.loungePet;t&&(ie.setP1Pet(t),As(),bl.forEach(e=>e.classList.toggle("is-active",e.dataset.loungePet===t)),Me&&Me.roomCode&&Me.updateSetup({petId:t}))})});var du;(du=document.getElementById("btn-copy-invite"))==null||du.addEventListener("click",async()=>{const i=Me==null?void 0:Me.roomCode;if(!i)return;const t=Re(),e=t.inviteText.replace("{code}",i).replace("{url}",su(i));De(await DM(e)?t.copied:su(i))});ps==null||ps.addEventListener("click",()=>{Ca(),Me==null||Me.startMatch()});var fu;(fu=document.getElementById("btn-leave-room"))==null||fu.addEventListener("click",()=>{Me==null||Me.leaveRoom(),De(""),_n(1)});_n(1);try{const i=new URLSearchParams(window.location.search).get("room");if(i&&/^[A-Za-z0-9]{4,8}$/.test(i)){const t=i.toUpperCase();document.title=Re().inviteTitle.replace("{code}",t),In&&(In.value=t),on="online-join",window.setTimeout(()=>void jd(t),300)}}catch{}ei==null||ei.addEventListener("click",()=>{Te(),ie.toggleCpuTactic()});us==null||us.addEventListener("click",()=>{ie.triggerFightButton()});const ms=document.getElementById("btn-sound"),ru=document.getElementById("icon-sound-on"),au=document.getElementById("icon-sound-off");function tf(){const i=wu();ms==null||ms.setAttribute("aria-pressed",String(i)),ru&&(ru.style.display=i?"block":"none"),au&&(au.style.display=i?"none":"block")}tf();ms==null||ms.addEventListener("click",()=>{Te(),Eu(!wu()),tf()});var pu;(pu=document.getElementById("btn-pause"))==null||pu.addEventListener("click",()=>{if(ie.getConfig().inLobby)return;const i=!ie.isPaused();ie.setPaused(i),je&&(je.hidden=!i)});var mu;(mu=document.getElementById("btn-resume"))==null||mu.addEventListener("click",()=>{ie.setPaused(!1),je&&(je.hidden=!0)});var gu;(gu=document.getElementById("btn-pause-restart"))==null||gu.addEventListener("click",()=>{je&&(je.hidden=!0),!ie.isOnline()&&(Ts(),ie.restartMatch())});var xu;(xu=document.getElementById("btn-pause-lobby"))==null||xu.addEventListener("click",()=>{if(ie.isOnline()){va();return}je&&(je.hidden=!0),Xn&&(Xn.hidden=!1),Ts(),ie.returnToLobby()});var _u;(_u=document.getElementById("btn-result-again"))==null||_u.addEventListener("click",()=>{if(ie.isOnline()){if(ie.getOnlineRole()==="host")Me==null||Me.startMatch();else{const i=document.getElementById("result-hint");i&&(i.textContent=Re().waitingHost)}return}wn&&(wn.hidden=!0),Ts(),ie.restartMatch()});var vu;(vu=document.getElementById("btn-result-lobby"))==null||vu.addEventListener("click",()=>{if(ie.isOnline()){va();return}wn&&(wn.hidden=!0),Xn&&(Xn.hidden=!1),Ts(),ie.returnToLobby()});var Mu;(Mu=document.getElementById("btn-standalone-back"))==null||Mu.addEventListener("click",i=>{i.preventDefault(),$l()});var Su;(Su=document.getElementById("btn-pause-room"))==null||Su.addEventListener("click",()=>$l());var yu;(yu=document.getElementById("btn-result-room"))==null||yu.addEventListener("click",()=>$l());on="solo";_n(2);function ef(){ie.tick(),requestAnimationFrame(ef)}ef();
