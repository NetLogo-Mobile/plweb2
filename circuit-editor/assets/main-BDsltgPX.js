/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ac="169",$i={ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kd=0,yl=1,Zd=2,ph=1,mh=2,Ln=3,kn=0,Be=1,Ne=2,ei=0,_i=1,jr=2,Ml=3,Sl=4,Jd=5,fi=100,Qd=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,Ta=204,Aa=205,cf=206,lf=207,uf=208,hf=209,df=210,ff=211,pf=212,mf=213,gf=214,Ra=0,Ca=1,Pa=2,ts=3,Ia=4,La=5,Da=6,Na=7,gh=0,_f=1,vf=2,ni=0,xf=1,yf=2,Mf=3,Rc=4,Sf=5,Ef=6,bf=7,El="attached",wf="detached",_h=300,es=301,ns=302,Ua=303,Oa=304,ho=306,is=1e3,Qn=1001,qr=1002,Ue=1003,vh=1004,Ps=1005,Ze=1006,Fr=1007,Fn=1008,zn=1009,xh=1010,yh=1011,zs=1012,Cc=1013,xi=1014,pn=1015,qs=1016,Pc=1017,Ic=1018,ss=1020,Mh=35902,Sh=1021,Eh=1022,on=1023,bh=1024,wh=1025,Ki=1026,rs=1027,Lc=1028,Dc=1029,Th=1030,Nc=1031,Uc=1033,Br=33776,kr=33777,zr=33778,Hr=33779,Fa=35840,Ba=35841,ka=35842,za=35843,Ha=36196,Va=37492,Ga=37496,Wa=37808,Xa=37809,Ya=37810,ja=37811,qa=37812,$a=37813,Ka=37814,Za=37815,Ja=37816,Qa=37817,tc=37818,ec=37819,nc=37820,ic=37821,Vr=36492,sc=36494,rc=36495,Ah=36283,oc=36284,ac=36285,cc=36286,Hs=2300,Vs=2301,To=2302,bl=2400,wl=2401,Tl=2402,Tf=2500,Af=0,Rh=1,lc=2,Rf=3200,Cf=3201,Ch=0,Pf=1,Jn="",ce="srgb",we="srgb-linear",Oc="display-p3",fo="display-p3-linear",$r="linear",oe="srgb",Kr="rec709",Zr="p3",Ti=7680,Al=519,If=512,Lf=513,Df=514,Ph=515,Nf=516,Uf=517,Of=518,Ff=519,uc=35044,Rl="300 es",Bn=2e3,Jr=2001;class Si{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cl=1234567;const Ns=Math.PI/180,os=180/Math.PI;function mn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function Fc(s,t){return(s%t+t)%t}function Bf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function kf(s,t,e){return s!==t?(e-s)/(t-s):0}function Us(s,t,e){return(1-e)*s+e*t}function zf(s,t,e,n){return Us(s,t,1-Math.exp(-e*n))}function Hf(s,t=1){return t-Math.abs(Fc(s,t*2)-t)}function Vf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Gf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Wf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Xf(s,t){return s+Math.random()*(t-s)}function Yf(s){return s*(.5-Math.random())}function jf(s){s!==void 0&&(Cl=s);let t=Cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qf(s){return s*Ns}function $f(s){return s*os}function Kf(s){return(s&s-1)===0&&s!==0}function Zf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qf(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*u,c*d,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Zt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Qr={DEG2RAD:Ns,RAD2DEG:os,generateUUID:mn,clamp:pe,euclideanModulo:Fc,mapLinear:Bf,inverseLerp:kf,lerp:Us,damp:zf,pingpong:Hf,smoothstep:Vf,smootherstep:Gf,randInt:Wf,randFloat:Xf,randFloatSpread:Yf,seededRandom:jf,degToRad:qf,radToDeg:$f,isPowerOfTwo:Kf,ceilPowerOfTwo:Zf,floorPowerOfTwo:Jf,setQuaternionFromProperEuler:Qf,normalize:Zt,denormalize:fn};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,i,r,o,a,c,l){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],M=i[1],x=i[4],y=i[7],C=i[2],A=i[5],w=i[8];return r[0]=o*_+a*M+c*C,r[3]=o*g+a*x+c*A,r[6]=o*p+a*y+c*w,r[1]=l*_+u*M+d*C,r[4]=l*g+u*x+d*A,r[7]=l*p+u*y+d*w,r[2]=h*_+f*M+m*C,r[5]=h*g+f*x+m*A,r[8]=h*p+f*y+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,m=e*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(i*l-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=h*_,t[4]=(u*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ao=new Nt;function Ih(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Gs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tp(){const s=Gs("canvas");return s.style.display="block",s}const Pl={};function Gr(s){s in Pl||(Pl[s]=!0,console.warn(s))}function ep(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function np(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ip(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Il=new Nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ll=new Nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),gs={[we]:{transfer:$r,primaries:Kr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[ce]:{transfer:oe,primaries:Kr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[fo]:{transfer:$r,primaries:Zr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Ll),fromReference:s=>s.applyMatrix3(Il)},[Oc]:{transfer:oe,primaries:Zr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ll),fromReference:s=>s.applyMatrix3(Il).convertLinearToSRGB()}},sp=new Set([we,fo]),Gt={enabled:!0,_workingColorSpace:we,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!sp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=gs[t].toReference,i=gs[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return gs[s].primaries},getTransfer:function(s){return s===Jn?$r:gs[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(gs[t].luminanceCoefficients)}};function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ro(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ai;class rp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Gs("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let op=0;class Lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Co(i[o].image)):r.push(Co(i[o]))}else r=Co(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Co(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ap=0;class _e extends Si{constructor(t=_e.DEFAULT_IMAGE,e=_e.DEFAULT_MAPPING,n=Qn,i=Qn,r=Ze,o=Fn,a=on,c=zn,l=_e.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=mn(),this.name="",this.source=new Lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_e.DEFAULT_IMAGE=null;_e.DEFAULT_MAPPING=_h;_e.DEFAULT_ANISOTROPY=1;class Yt{constructor(t=0,e=0,n=0,i=1){Yt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(f+1)/2,C=(p+1)/2,A=(u+h)/4,w=(d+_)/4,I=(m+g)/4;return x>y&&x>C?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=A/n,r=w/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=I/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=w/r,i=I/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cp extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new _e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Lh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends cp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dh extends _e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lp extends _e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _n{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3];const h=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==h||l!==f||u!==m){let g=1-a;const p=c*h+l*f+u*m+d*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),A=Math.atan2(C,p*M);g=Math.sin(g*A)/C,a=Math.sin(a*A)/C}const y=a*M;if(c=c*g+h*y,l=l*g+f*y,u=u*g+m*y,d=d*g+_*y,g===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=C,l*=C,u*=C,d*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*d+c*f-l*h,t[e+1]=c*m+u*h+l*d-a*f,t[e+2]=l*m+u*f+a*h-c*d,t[e+3]=u*m-a*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(r/2),h=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=i+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new R,Dl=new _n;class Pe{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),er.subVectors(this.max,_s),Ri.subVectors(t.a,_s),Ci.subVectors(t.b,_s),Pi.subVectors(t.c,_s),Gn.subVectors(Ci,Ri),Wn.subVectors(Pi,Ci),ri.subVectors(Ri,Pi);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ri.z,ri.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ri.z,0,-ri.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ri.y,ri.x,0];return!Io(e,Ri,Ci,Pi,er)||(e=[1,0,0,0,1,0,0,0,1],!Io(e,Ri,Ci,Pi,er))?!1:(nr.crossVectors(Gn,Wn),e=[nr.x,nr.y,nr.z],Io(e,Ri,Ci,Pi,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wn=[new R,new R,new R,new R,new R,new R,new R,new R],un=new R,tr=new Pe,Ri=new R,Ci=new R,Pi=new R,Gn=new R,Wn=new R,ri=new R,_s=new R,er=new R,nr=new R,oi=new R;function Io(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){oi.fromArray(s,r);const a=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),c=t.dot(oi),l=e.dot(oi),u=n.dot(oi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const up=new Pe,vs=new R,Lo=new R;class yn{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Lo)),this.expandByPoint(vs.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new R,Do=new R,ir=new R,Xn=new R,No=new R,sr=new R,Uo=new R;class hs{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Do.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Do);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ir),a=Xn.dot(this.direction),c=-Xn.dot(ir),l=Xn.lengthSq(),u=Math.abs(1-o*o);let d,h,f,m;if(u>0)if(d=o*c-a,h=o*a-c,m=r*u,d>=0)if(h>=-m)if(h<=m){const _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Do).addScaledVector(ir,h),f}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,i,r){No.subVectors(e,t),sr.subVectors(n,t),Uo.crossVectors(No,sr);let o=this.direction.dot(Uo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const c=a*this.direction.dot(sr.crossVectors(Xn,sr));if(c<0)return null;const l=a*this.direction.dot(No.cross(Xn));if(l<0||c+l>o)return null;const u=-a*Xn.dot(Uo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(t,e,n,i,r,o,a,c,l,u,d,h,f,m,_,g){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,u,d,h,f,m,_,g)}set(t,e,n,i,r,o,a,c,l,u,d,h,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=o*u,f=o*d,m=a*u,_=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,f=c*d,m=l*u,_=l*d;e[0]=h+_*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,f=c*d,m=l*u,_=l*d;e[0]=h-_*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,f=o*d,m=a*u,_=a*d;e[0]=c*u,e[4]=m*l-f,e[8]=h*l+_,e[1]=c*d,e[5]=_*l+h,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*u,e[4]=_-h*d,e[8]=m*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*d+m,e[10]=h-_*d}else if(t.order==="XZY"){const h=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+_,e[5]=o*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,dp)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Yn.crossVectors(n,je),Yn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Yn.crossVectors(n,je)),Yn.normalize(),rr.crossVectors(je,Yn),i[0]=Yn.x,i[4]=rr.x,i[8]=je.x,i[1]=Yn.y,i[5]=rr.y,i[9]=je.y,i[2]=Yn.z,i[6]=rr.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],x=n[7],y=n[11],C=n[15],A=i[0],w=i[4],I=i[8],z=i[12],v=i[1],b=i[5],B=i[9],k=i[13],W=i[2],$=i[6],H=i[10],K=i[14],G=i[3],ct=i[7],lt=i[11],_t=i[15];return r[0]=o*A+a*v+c*W+l*G,r[4]=o*w+a*b+c*$+l*ct,r[8]=o*I+a*B+c*H+l*lt,r[12]=o*z+a*k+c*K+l*_t,r[1]=u*A+d*v+h*W+f*G,r[5]=u*w+d*b+h*$+f*ct,r[9]=u*I+d*B+h*H+f*lt,r[13]=u*z+d*k+h*K+f*_t,r[2]=m*A+_*v+g*W+p*G,r[6]=m*w+_*b+g*$+p*ct,r[10]=m*I+_*B+g*H+p*lt,r[14]=m*z+_*k+g*K+p*_t,r[3]=M*A+x*v+y*W+C*G,r[7]=M*w+x*b+y*$+C*ct,r[11]=M*I+x*B+y*H+C*lt,r[15]=M*z+x*k+y*K+C*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*d-i*l*d-r*a*h+n*l*h+i*a*f-n*c*f)+_*(+e*c*f-e*l*h+r*o*h-i*o*f+i*l*u-r*c*u)+g*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*u-n*l*u)+p*(-i*a*u-e*c*d+e*a*h+i*o*d-n*o*h+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=d*g*l-_*h*l+_*c*f-a*g*f-d*c*p+a*h*p,x=m*h*l-u*g*l-m*c*f+o*g*f+u*c*p-o*h*p,y=u*_*l-m*d*l+m*a*f-o*_*f-u*a*p+o*d*p,C=m*d*c-u*_*c-m*a*h+o*_*h+u*a*g-o*d*g,A=e*M+n*x+i*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=M*w,t[1]=(_*h*r-d*g*r-_*i*f+n*g*f+d*i*p-n*h*p)*w,t[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*p+n*c*p)*w,t[3]=(d*c*r-a*h*r-d*i*l+n*h*l+a*i*f-n*c*f)*w,t[4]=x*w,t[5]=(u*g*r-m*h*r+m*i*f-e*g*f-u*i*p+e*h*p)*w,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*w,t[7]=(o*h*r-u*c*r+u*i*l-e*h*l-o*i*f+e*c*f)*w,t[8]=y*w,t[9]=(m*d*r-u*_*r-m*n*f+e*_*f+u*n*p-e*d*p)*w,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*f-e*a*f)*w,t[12]=C*w,t[13]=(u*_*i-m*d*i+m*n*h-e*_*h-u*n*g+e*d*g)*w,t[14]=(m*a*i-o*_*i-m*n*c+e*_*c+o*n*g-e*a*g)*w,t[15]=(o*d*i-u*a*i+u*n*c-e*d*c-o*n*h+e*a*h)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,m=r*d,_=o*u,g=o*d,p=a*d,M=c*l,x=c*u,y=c*d,C=n.x,A=n.y,w=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+y)*C,i[2]=(m-x)*C,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(h+p))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(m+x)*w,i[9]=(g-M)*w,i[10]=(1-(h+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ii.set(i[0],i[1],i[2]).length();const o=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);const l=1/r,u=1/o,d=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Bn){const c=this.elements,l=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i);let f,m;if(a===Bn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Jr)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Bn){const c=this.elements,l=1/(e-t),u=1/(n-i),d=1/(o-r),h=(e+t)*l,f=(n+i)*u;let m,_;if(a===Bn)m=(o+r)*d,_=-2*d;else if(a===Jr)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new R,hn=new Ct,hp=new R(0,0,0),dp=new R(1,1,1),Yn=new R,rr=new R,je=new R,Nl=new Ct,Ul=new _n;class xn{constructor(t=0,e=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Bc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fp=0;const Ol=new R,Li=new _n,An=new Ct,or=new R,xs=new R,pp=new R,mp=new _n,Fl=new R(1,0,0),Bl=new R(0,1,0),kl=new R(0,0,1),zl={type:"added"},gp={type:"removed"},Di={type:"childadded",child:null},Oo={type:"childremoved",child:null};class ae extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ae.DEFAULT_UP.clone();const t=new R,e=new xn,n=new _n,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Nt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Ol.copy(t).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(xs,or,this.up):An.lookAt(or,xs,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(An),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ae.DEFAULT_UP=new R(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new R,Rn=new R,Fo=new R,Cn=new R,Ni=new R,Ui=new R,Hl=new R,Bo=new R,ko=new R,zo=new R,Ho=new Yt,Vo=new Yt,Go=new Yt;class rn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){dn.subVectors(i,e),Rn.subVectors(n,e),Fo.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Rn),c=dn.dot(Fo),l=Rn.dot(Rn),u=Rn.dot(Fo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-a*u)*h,m=(o*u-a*c)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cn.x),c.addScaledVector(o,Cn.y),c.addScaledVector(a,Cn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Go.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ho,r.x),o.addScaledVector(Vo,r.y),o.addScaledVector(Go,r.z),o}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Rn.subVectors(t,e),dn.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),dn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ni.subVectors(i,n),Ui.subVectors(r,n),Bo.subVectors(t,n);const c=Ni.dot(Bo),l=Ui.dot(Bo);if(c<=0&&l<=0)return e.copy(n);ko.subVectors(t,i);const u=Ni.dot(ko),d=Ui.dot(ko);if(u>=0&&d<=u)return e.copy(i);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ni,o);zo.subVectors(t,r);const f=Ni.dot(zo),m=Ui.dot(zo);if(m>=0&&f<=m)return e.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ui,a);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Hl.subVectors(r,i),a=(d-u)/(d-u+(f-m)),e.copy(i).addScaledVector(Hl,a);const p=1/(g+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Ni,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Wo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Gt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Gt.workingColorSpace){if(t=Fc(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wo(o,r,t+1/3),this.g=Wo(o,r,t),this.b=Wo(o,r,t-1/3)}return Gt.toWorkingColorSpace(this,i),this}setStyle(t,e=ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ce){const n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ce){return Gt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(pe(Ae.r*255,0,255))*65536+Math.round(pe(Ae.g*255,0,255))*256+Math.round(pe(Ae.b*255,0,255))}getHexString(t=ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,i=Ae.g,r=Ae.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=ce){Gt.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,i=Ae.b;return t!==ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(ar);const n=Us(jn.h,ar.h,e),i=Us(jn.s,ar.s,e),r=Us(jn.l,ar.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Mt;Mt.NAMES=Nh;let _p=0;class gn extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=_i,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Aa,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Se extends gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new R,cr=new et;class Ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}}class Uh extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oh extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let vp=0;const tn=new Ct,Xo=new ae,Oi=new R,qe=new Pe,ys=new Pe,Me=new R;class ye extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ih(t)?Oh:Uh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(qe.min,ys.min),qe.expandByPoint(Me),Me.addVectors(qe.max,ys.max),qe.expandByPoint(Me)):(qe.expandByPoint(ys.min),qe.expandByPoint(ys.max))}qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Me.fromBufferAttribute(a,l),c&&(Oi.fromBufferAttribute(t,l),Me.add(Oi)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new R,c[I]=new R;const l=new R,u=new R,d=new R,h=new et,f=new et,m=new et,_=new R,g=new R;function p(I,z,v){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,z),d.fromBufferAttribute(n,v),h.fromBufferAttribute(r,I),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,v),u.sub(l),d.sub(l),f.sub(h),m.sub(h);const b=1/(f.x*m.y-m.x*f.y);isFinite(b)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(b),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(b),a[I].add(_),a[z].add(_),a[v].add(_),c[I].add(g),c[z].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,z=M.length;I<z;++I){const v=M[I],b=v.start,B=v.count;for(let k=b,W=b+B;k<W;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new R,y=new R,C=new R,A=new R;function w(I){C.fromBufferAttribute(i,I),A.copy(C);const z=a[I];x.copy(z),x.sub(C.multiplyScalar(C.dot(z))).normalize(),y.crossVectors(A,z);const b=y.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,b)}for(let I=0,z=M.length;I<z;++I){const v=M[I],b=v.start,B=v.count;for(let k=b,W=b+B;k<W;k+=3)w(t.getX(k+0)),w(t.getX(k+1)),w(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new R,r=new R,o=new R,a=new R,c=new R,l=new R,u=new R,d=new R;if(t)for(let h=0,f=t.count;h<f;h+=3){const m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)h[m++]=l[f++]}return new Ce(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new Ct,ai=new hs,lr=new yn,Gl=new R,ur=new R,hr=new R,dr=new R,Yo=new R,fr=new R,Wl=new R,pr=new R;class Lt extends ae{constructor(t=new ye,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(Yo.fromBufferAttribute(d,t),o?fr.addScaledVector(Yo,u):fr.addScaledVector(Yo.sub(e),u))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(lr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(lr,Gl)===null||ai.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),ai.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,C=x;y<C;y+=3){const A=a.getX(y),w=a.getX(y+1),I=a.getX(y+2);i=mr(this,p,t,n,l,u,d,A,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);i=mr(this,o,t,n,l,u,d,M,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,C=x;y<C;y+=3){const A=y,w=y+1,I=y+2;i=mr(this,p,t,n,l,u,d,A,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=g,x=g+1,y=g+2;i=mr(this,o,t,n,l,u,d,M,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function xp(s,t,e,n,i,r,o,a){let c;if(t.side===Be?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===kn,a),c===null)return null;pr.copy(a),pr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:s}}function mr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,ur),s.getVertexPosition(c,hr),s.getVertexPosition(l,dr);const u=xp(s,t,e,n,ur,hr,dr,Wl);if(u){const d=new R;rn.getBarycoord(Wl,ur,hr,dr,d),i&&(u.uv=rn.getInterpolatedAttribute(i,a,c,l,d,new et)),r&&(u.uv1=rn.getInterpolatedAttribute(r,a,c,l,d,new et)),o&&(u.normal=rn.getInterpolatedAttribute(o,a,c,l,d,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new R,materialIndex:0};rn.getNormal(ur,hr,dr,h.normal),u.face=h,u.barycoord=d}return u}class Ei extends ye{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function m(_,g,p,M,x,y,C,A,w,I,z){const v=y/w,b=C/I,B=y/2,k=C/2,W=A/2,$=w+1,H=I+1;let K=0,G=0;const ct=new R;for(let lt=0;lt<H;lt++){const _t=lt*b-k;for(let Wt=0;Wt<$;Wt++){const $t=Wt*v-B;ct[_]=$t*M,ct[g]=_t*x,ct[p]=W,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[g]=0,ct[p]=A>0?1:-1,u.push(ct.x,ct.y,ct.z),d.push(Wt/w),d.push(1-lt/I),K+=1}}for(let lt=0;lt<I;lt++)for(let _t=0;_t<w;_t++){const Wt=h+_t+$*lt,$t=h+_t+$*(lt+1),X=h+(_t+1)+$*(lt+1),J=h+(_t+1)+$*lt;c.push(Wt,$t,J),c.push($t,X,J),G+=6}a.addGroup(f,G,z),f+=G,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Le(s){const t={};for(let e=0;e<s.length;e++){const n=as(s[e]);for(const i in n)t[i]=n[i]}return t}function yp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}const Mp={clone:as,merge:Le};var Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bh extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new R,Xl=new et,Yl=new et;class Re extends Bh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,Yl),e.subVectors(Yl,Xl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Bi=1;class bp extends ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Re(Fi,Bi,t,e);i.layers=this.layers,this.add(i);const r=new Re(Fi,Bi,t,e);r.layers=this.layers,this.add(r);const o=new Re(Fi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new Re(Fi,Bi,t,e);a.layers=this.layers,this.add(a);const c=new Re(Fi,Bi,t,e);c.layers=this.layers,this.add(c);const l=new Re(Fi,Bi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class kh extends _e{constructor(t,e,n,i,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wp extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new kh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ei(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:ei});r.uniforms.tEquirect.value=e;const o=new Lt(i,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ze),new bp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const jo=new R,Tp=new R,Ap=new Nt;class Un{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=jo.subVectors(n,e).cross(Tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ap.getNormalMatrix(t),i=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new yn,gr=new R;class kc{constructor(t=new Un,e=new Un,n=new Un,i=new Un,r=new Un,o=new Un){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],d=i[6],h=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],M=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,h-l,g-f,y-p).normalize(),n[1].setComponents(c+r,h+l,g+f,y+p).normalize(),n[2].setComponents(c+o,h+u,g+m,y+M).normalize(),n[3].setComponents(c-o,h-u,g-m,y-M).normalize(),n[4].setComponents(c-a,h-d,g-_,y-x).normalize(),e===Bn)n[5].setComponents(c+a,h+d,g+_,y+x).normalize();else if(e===Jr)n[5].setComponents(a,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(gr.x=i.normal.x>0?t.max.x:t.min.x,gr.y=i.normal.y>0?t.max.y:t.min.y,gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Rp(s){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const u=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class Mn extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=t/a,h=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const M=p*h-o;for(let x=0;x<l;x++){const y=x*d-r;m.push(y,-M,0),_.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const x=M+l*p,y=M+l*(p+1),C=M+1+l*(p+1),A=M+1+l*p;f.push(x,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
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
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,Am=`struct PhysicalMaterial {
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
}`,Rm=`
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Og=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,t0=`#define TOON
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
}`,e0=`#define TOON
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
}`,n0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,a0=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Cp,alphahash_pars_fragment:Pp,alphamap_fragment:Ip,alphamap_pars_fragment:Lp,alphatest_fragment:Dp,alphatest_pars_fragment:Np,aomap_fragment:Up,aomap_pars_fragment:Op,batching_pars_vertex:Fp,batching_vertex:Bp,begin_vertex:kp,beginnormal_vertex:zp,bsdfs:Hp,iridescence_fragment:Vp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:jp,color_fragment:qp,color_pars_fragment:$p,color_pars_vertex:Kp,color_vertex:Zp,common:Jp,cube_uv_reflection_fragment:Qp,defaultnormal_vertex:tm,displacementmap_pars_vertex:em,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:sm,colorspace_fragment:rm,colorspace_pars_fragment:om,envmap_fragment:am,envmap_common_pars_fragment:cm,envmap_pars_fragment:lm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Mm,envmap_vertex:hm,fog_vertex:dm,fog_pars_vertex:fm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:xm,lights_pars_begin:ym,lights_toon_fragment:Sm,lights_toon_pars_fragment:Em,lights_phong_fragment:bm,lights_phong_pars_fragment:wm,lights_physical_fragment:Tm,lights_physical_pars_fragment:Am,lights_fragment_begin:Rm,lights_fragment_maps:Cm,lights_fragment_end:Pm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Lm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Nm,map_fragment:Um,map_pars_fragment:Om,map_particle_fragment:Fm,map_particle_pars_fragment:Bm,metalnessmap_fragment:km,metalnessmap_pars_fragment:zm,morphinstance_vertex:Hm,morphcolor_vertex:Vm,morphnormal_vertex:Gm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:Ym,normal_fragment_maps:jm,normal_pars_fragment:qm,normal_pars_vertex:$m,normal_vertex:Km,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:tg,iridescence_pars_fragment:eg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:cg,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:hg,shadowmap_vertex:dg,shadowmask_pars_fragment:fg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:_g,specularmap_fragment:vg,specularmap_pars_fragment:xg,tonemapping_fragment:yg,tonemapping_pars_fragment:Mg,transmission_fragment:Sg,transmission_pars_fragment:Eg,uv_pars_fragment:bg,uv_pars_vertex:wg,uv_vertex:Tg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Pg,backgroundCube_frag:Ig,cube_vert:Lg,cube_frag:Dg,depth_vert:Ng,depth_frag:Ug,distanceRGBA_vert:Og,distanceRGBA_frag:Fg,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:zg,linedashed_frag:Hg,meshbasic_vert:Vg,meshbasic_frag:Gg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:Yg,meshmatcap_frag:jg,meshnormal_vert:qg,meshnormal_frag:$g,meshphong_vert:Kg,meshphong_frag:Zg,meshphysical_vert:Jg,meshphysical_frag:Qg,meshtoon_vert:t0,meshtoon_frag:e0,points_vert:n0,points_frag:i0,shadow_vert:s0,shadow_frag:r0,sprite_vert:o0,sprite_frag:a0},nt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},vn={basic:{uniforms:Le([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Le([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Le([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Le([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Le([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Le([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Le([nt.points,nt.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Le([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Le([nt.common,nt.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Le([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Le([nt.sprite,nt.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:Le([nt.common,nt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:Le([nt.lights,nt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};vn.physical={uniforms:Le([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const _r={r:0,b:0,g:0},li=new xn,c0=new Ct;function l0(s,t,e,n,i,r,o){const a=new Mt(0);let c=r===!0?0:1,l,u,d=null,h=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const y=m(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,x){const y=m(x);y&&(y.isCubeTexture||y.mapping===ho)?(u===void 0&&(u=new Lt(new Ei(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:as(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),li.copy(x.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(li)),u.material.toneMapped=Gt.getTransfer(y.colorSpace)!==oe,(d!==y||h!==y.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=y,h=y.version,f=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Lt(new Mn(2,2),new ii({name:"BackgroundMaterial",uniforms:as(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||h!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=y,h=y.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(_r,Fh(s)),n.buffers.color.setClear(_r.r,_r.g,_r.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g}}function u0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(v,b,B,k,W){let $=!1;const H=d(k,B,b);r!==H&&(r=H,l(r.object)),$=f(v,k,B,W),$&&m(v,k,B,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(v,b,B,k),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function u(v){return s.deleteVertexArray(v)}function d(v,b,B){const k=B.wireframe===!0;let W=n[v.id];W===void 0&&(W={},n[v.id]=W);let $=W[b.id];$===void 0&&($={},W[b.id]=$);let H=$[k];return H===void 0&&(H=h(c()),$[k]=H),H}function h(v){const b=[],B=[],k=[];for(let W=0;W<e;W++)b[W]=0,B[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:B,attributeDivisors:k,object:v,attributes:{},index:null}}function f(v,b,B,k){const W=r.attributes,$=b.attributes;let H=0;const K=B.getAttributes();for(const G in K)if(K[G].location>=0){const lt=W[G];let _t=$[G];if(_t===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(_t=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(_t=v.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function m(v,b,B,k){const W={},$=b.attributes;let H=0;const K=B.getAttributes();for(const G in K)if(K[G].location>=0){let lt=$[G];lt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor));const _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),W[G]=_t,H++}r.attributes=W,r.attributesNum=H,r.index=k}function _(){const v=r.newAttributes;for(let b=0,B=v.length;b<B;b++)v[b]=0}function g(v){p(v,0)}function p(v,b){const B=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;B[v]=1,k[v]===0&&(s.enableVertexAttribArray(v),k[v]=1),W[v]!==b&&(s.vertexAttribDivisor(v,b),W[v]=b)}function M(){const v=r.newAttributes,b=r.enabledAttributes;for(let B=0,k=b.length;B<k;B++)b[B]!==v[B]&&(s.disableVertexAttribArray(B),b[B]=0)}function x(v,b,B,k,W,$,H){H===!0?s.vertexAttribIPointer(v,b,B,W,$):s.vertexAttribPointer(v,b,B,k,W,$)}function y(v,b,B,k){_();const W=k.attributes,$=B.getAttributes(),H=b.defaultAttributeValues;for(const K in $){const G=$[K];if(G.location>=0){let ct=W[K];if(ct===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),ct!==void 0){const lt=ct.normalized,_t=ct.itemSize,Wt=t.get(ct);if(Wt===void 0)continue;const $t=Wt.buffer,X=Wt.type,J=Wt.bytesPerElement,mt=X===s.INT||X===s.UNSIGNED_INT||ct.gpuType===Cc;if(ct.isInterleavedBufferAttribute){const ut=ct.data,Pt=ut.stride,Et=ct.offset;if(ut.isInstancedInterleavedBuffer){for(let Bt=0;Bt<G.locationSize;Bt++)p(G.location+Bt,ut.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)g(G.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let Bt=0;Bt<G.locationSize;Bt++)x(G.location+Bt,_t/G.locationSize,X,lt,Pt*J,(Et+_t/G.locationSize*Bt)*J,mt)}else{if(ct.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)p(G.location+ut,ct.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let ut=0;ut<G.locationSize;ut++)x(G.location+ut,_t/G.locationSize,X,lt,_t*J,_t/G.locationSize*ut*J,mt)}}else if(H!==void 0){const lt=H[K];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(G.location,lt);break;case 3:s.vertexAttrib3fv(G.location,lt);break;case 4:s.vertexAttrib4fv(G.location,lt);break;default:s.vertexAttrib1fv(G.location,lt)}}}}M()}function C(){I();for(const v in n){const b=n[v];for(const B in b){const k=b[B];for(const W in k)u(k[W].object),delete k[W];delete b[B]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const b=n[v.id];for(const B in b){const k=b[B];for(const W in k)u(k[W].object),delete k[W];delete b[B]}delete n[v.id]}function w(v){for(const b in n){const B=n[b];if(B[v.id]===void 0)continue;const k=B[v.id];for(const W in k)u(k[W].object),delete k[W];delete B[v.id]}}function I(){z(),o=!0,r!==i&&(r=i,l(r.object))}function z(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:z,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function h0(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];e.update(f,n,1)}function c(l,u,d,h){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];for(let _=0;_<h.length;_++)e.update(m,n,h[_])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function d0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==on&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const I=w===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==zn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==pn&&!I)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function f0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Un,a=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const M=r?0:n,x=M*4;let y=p.clippingState||null;c.value=y,y=u(m,h,x,f);for(let C=0;C!==x;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(d[x]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function p0(s){let t=new WeakMap;function e(o,a){return a===Ua?o.mapping=es:a===Oa&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ua||a===Oa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new wp(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class zc extends Bh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qi=4,jl=[.125,.215,.35,.446,.526,.582],pi=20,qo=new zc,ql=new Mt;let $o=null,Ko=0,Zo=0,Jo=!1;const di=(1+Math.sqrt(5))/2,ki=1/di,$l=[new R(-di,ki,0),new R(di,ki,0),new R(-ki,0,di),new R(ki,0,di),new R(0,di,-ki),new R(0,di,ki),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){$o=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($o,Ko,Zo),this._renderer.xr.enabled=Jo,t.scissorTest=!1,vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$o=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:qs,format:on,colorSpace:we,depthBuffer:!1},i=Kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m0(r)),this._blurMaterial=g0(r,t,e)}return i}_compileMaterial(t){const e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,qo)}_sceneToCubeUV(t,e,n,i){const a=new Re(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(ql),u.toneMapping=ni,u.autoClear=!1;const f=new Se({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new Lt(new Ei,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(ql),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;vr(i,M*x,p>2?x:0,x,x),u.setRenderTarget(i),_&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===es||t.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$l[(i-r-1)%$l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Lt(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*pi-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):pi;g>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${pi}`);const p=[];let M=0;for(let w=0;w<pi;++w){const I=w/_,z=Math.exp(-I*I/2);p.push(z),w===0?M+=z:w<g&&(M+=2*z)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=m,h.mipInt.value=x-n;const y=this._sizeLods[i],C=3*y*(i>x-qi?i-x+qi:0),A=4*(this._cubeSize-y);vr(e,C,A,3*y,2*y),c.setRenderTarget(e),c.render(d,qo)}}function m0(s){const t=[],e=[],n=[];let i=s;const r=s-qi+1+jl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-qi?c=jl[o-s+qi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),x=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let A=0;A<f;A++){const w=A%3*2/3-1,I=A>2?0:-1,z=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];M.set(z,_*m*A),x.set(h,g*m*A);const v=[A,A,A,A,A,A];y.set(v,p*m*A)}const C=new ye;C.setAttribute("position",new Ce(M,_)),C.setAttribute("uv",new Ce(x,g)),C.setAttribute("faceIndex",new Ce(y,p)),t.push(C),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kl(s,t,e){const n=new yi(s,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function g0(s,t,e){const n=new Float32Array(pi),i=new R(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Zl(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Jl(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function _0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ua||c===Oa,u=c===es||c===ns;if(l||u){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new hc(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new hc(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function v0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function x0(s,t,e,n){const i={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);for(const m in h.morphAttributes){const _=h.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}h.removeEventListener("dispose",o),delete i[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function c(d){const h=d.attributes;for(const m in h)t.update(h[m],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function l(d){const h=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,y=M.length;x<y;x+=3){const C=M[x+0],A=M[x+1],w=M[x+2];h.push(C,A,A,w,w,C)}}else if(m!==void 0){const M=m.array;_=m.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const C=x+0,A=x+1,w=x+2;h.push(C,A,A,w,w,C)}}else return;const g=new(Ih(h)?Oh:Uh)(h,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function y0(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){s.drawElements(n,f,r,h*o),e.update(f,n,1)}function l(h,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,h*o,m),e.update(f,n,m))}function u(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(h,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M];for(let M=0;M<_.length;M++)e.update(p,n,_[M])}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function M0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function S0(s,t,e){const n=new WeakMap,i=new Yt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let C=a.attributes.position.count*y,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const w=new Float32Array(C*A*4*d),I=new Dh(w,C,A,d);I.type=pn,I.needsUpdate=!0;const z=y*4;for(let b=0;b<d;b++){const B=p[b],k=M[b],W=x[b],$=C*A*4*b;for(let H=0;H<B.count;H++){const K=H*z;m===!0&&(i.fromBufferAttribute(B,H),w[$+K+0]=i.x,w[$+K+1]=i.y,w[$+K+2]=i.z,w[$+K+3]=0),_===!0&&(i.fromBufferAttribute(k,H),w[$+K+4]=i.x,w[$+K+5]=i.y,w[$+K+6]=i.z,w[$+K+7]=0),g===!0&&(i.fromBufferAttribute(W,H),w[$+K+8]=i.x,w[$+K+9]=i.y,w[$+K+10]=i.z,w[$+K+11]=W.itemSize===4?i.w:1)}}h={count:d,texture:I,size:new et(C,A)},n.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function E0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,d=t.get(c,u);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Hh extends _e{constructor(t,e,n,i,r,o,a,c,l,u=Ki){if(u!==Ki&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ki&&(n=xi),n===void 0&&u===rs&&(n=ss),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ue,this.minFilter=c!==void 0?c:Ue,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Vh=new _e,Ql=new Hh(1,1),Gh=new Dh,Wh=new lp,Xh=new kh,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function ds(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=tu[i];if(r===void 0&&(r=new Float32Array(i),tu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ve(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function po(s,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function b0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function w0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2fv(this.addr,t),xe(e,t)}}function T0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;s.uniform3fv(this.addr,t),xe(e,t)}}function A0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4fv(this.addr,t),xe(e,t)}}function R0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;su.set(n),s.uniformMatrix2fv(this.addr,!1,su),xe(e,n)}}function C0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;iu.set(n),s.uniformMatrix3fv(this.addr,!1,iu),xe(e,n)}}function P0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(ve(e,n))return;nu.set(n),s.uniformMatrix4fv(this.addr,!1,nu),xe(e,n)}}function I0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2iv(this.addr,t),xe(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3iv(this.addr,t),xe(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4iv(this.addr,t),xe(e,t)}}function U0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2uiv(this.addr,t),xe(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3uiv(this.addr,t),xe(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4uiv(this.addr,t),xe(e,t)}}function k0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ql.compareFunction=Ph,r=Ql):r=Vh,e.setTexture2D(t||r,i)}function z0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wh,i)}function H0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Xh,i)}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gh,i)}function G0(s){switch(s){case 5126:return b0;case 35664:return w0;case 35665:return T0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return O0;case 36295:return F0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(s,t){s.uniform1fv(this.addr,t)}function X0(s,t){const e=ds(t,this.size,2);s.uniform2fv(this.addr,e)}function Y0(s,t){const e=ds(t,this.size,3);s.uniform3fv(this.addr,e)}function j0(s,t){const e=ds(t,this.size,4);s.uniform4fv(this.addr,e)}function q0(s,t){const e=ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $0(s,t){const e=ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function K0(s,t){const e=ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Z0(s,t){s.uniform1iv(this.addr,t)}function J0(s,t){s.uniform2iv(this.addr,t)}function Q0(s,t){s.uniform3iv(this.addr,t)}function t_(s,t){s.uniform4iv(this.addr,t)}function e_(s,t){s.uniform1uiv(this.addr,t)}function n_(s,t){s.uniform2uiv(this.addr,t)}function i_(s,t){s.uniform3uiv(this.addr,t)}function s_(s,t){s.uniform4uiv(this.addr,t)}function r_(s,t,e){const n=this.cache,i=t.length,r=po(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Vh,r[o])}function o_(s,t,e){const n=this.cache,i=t.length,r=po(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Wh,r[o])}function a_(s,t,e){const n=this.cache,i=t.length,r=po(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Xh,r[o])}function c_(s,t,e){const n=this.cache,i=t.length,r=po(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Gh,r[o])}function l_(s){switch(s){case 5126:return W0;case 35664:return X0;case 35665:return Y0;case 35666:return j0;case 35674:return q0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return Q0;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return c_}}class u_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}}class h_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l_(e.type)}}class d_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function ru(s,t){s.seq.push(t),s.map[t.id]=t}function f_(s,t,e){const n=s.name,i=n.length;for(Qo.lastIndex=0;;){const r=Qo.exec(n),o=Qo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ru(e,l===void 0?new u_(a,s,t):new h_(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new d_(a),ru(e,d)),e=d}}}class Wr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);f_(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ou(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const p_=37297;let m_=0;function g_(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function __(s){const t=Gt.getPrimaries(Gt.workingColorSpace),e=Gt.getPrimaries(s);let n;switch(t===e?n="":t===Zr&&e===Kr?n="LinearDisplayP3ToLinearSRGB":t===Kr&&e===Zr&&(n="LinearSRGBToLinearDisplayP3"),s){case we:case fo:return[n,"LinearTransferOETF"];case ce:case Oc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function au(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+g_(s.getShaderSource(t),o)}else return i}function v_(s,t){const e=__(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function x_(s,t){let e;switch(t){case xf:e="Linear";break;case yf:e="Reinhard";break;case Mf:e="Cineon";break;case Rc:e="ACESFilmic";break;case Ef:e="AgX";break;case bf:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new R;function y_(){Gt.getLuminanceCoefficients(xr);const s=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function S_(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Is(s){return s!==""}function cu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(s){return s.replace(b_,T_)}const w_=new Map;function T_(s,t){let e=Dt[t];if(e===void 0){const n=w_.get(t);if(n!==void 0)e=Dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dc(e)}const A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(s){return s.replace(A_,R_)}function R_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function P_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function L_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case gh:t="ENVMAP_BLENDING_MULTIPLY";break;case _f:t="ENVMAP_BLENDING_MIX";break;case vf:t="ENVMAP_BLENDING_ADD";break}return t}function D_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function N_(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=C_(e),l=P_(e),u=I_(e),d=L_(e),h=D_(e),f=M_(e),m=S_(r),_=i.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Is).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(g=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Dt.tonemapping_pars_fragment:"",e.toneMapping!==ni?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,v_("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=dc(o),o=cu(o,e),o=lu(o,e),a=dc(a),a=cu(a,e),a=lu(a,e),o=uu(o),a=uu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+g+o,y=M+p+a,C=ou(i,i.VERTEX_SHADER,x),A=ou(i,i.FRAGMENT_SHADER,y);i.attachShader(_,C),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(b){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(C).trim(),W=i.getShaderInfoLog(A).trim();let $=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,A);else{const K=au(i,C,"vertex"),G=au(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+K+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||W==="")&&(H=!1);H&&(b.diagnostics={runnable:$,programLog:B,vertexShader:{log:k,prefix:g},fragmentShader:{log:W,prefix:p}})}i.deleteShader(C),i.deleteShader(A),I=new Wr(i,_),z=E_(i,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let z;this.getAttributes=function(){return z===void 0&&w(this),z};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,p_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}let U_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new F_(t),e.set(t,n)),n}}class F_{constructor(t){this.id=U_++,this.code=t,this.usedTimes=0}}function B_(s,t,e,n,i,r,o){const a=new Bc,c=new O_,l=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.reverseDepthBuffer,f=i.vertexTextures;let m=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,B,k,W){const $=k.fog,H=W.geometry,K=v.isMeshStandardMaterial?k.environment:null,G=(v.isMeshStandardMaterial?e:t).get(v.envMap||K),ct=G&&G.mapping===ho?G.image.height:null,lt=_[v.type];v.precision!==null&&(m=i.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const _t=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Wt=_t!==void 0?_t.length:0;let $t=0;H.morphAttributes.position!==void 0&&($t=1),H.morphAttributes.normal!==void 0&&($t=2),H.morphAttributes.color!==void 0&&($t=3);let X,J,mt,ut;if(lt){const He=vn[lt];X=He.vertexShader,J=He.fragmentShader}else X=v.vertexShader,J=v.fragmentShader,c.update(v),mt=c.getVertexShaderID(v),ut=c.getFragmentShaderID(v);const Pt=s.getRenderTarget(),Et=W.isInstancedMesh===!0,Bt=W.isBatchedMesh===!0,te=!!v.map,kt=!!v.matcap,P=!!G,We=!!v.aoMap,Ot=!!v.lightMap,Ht=!!v.bumpMap,wt=!!v.normalMap,se=!!v.displacementMap,Rt=!!v.emissiveMap,T=!!v.metalnessMap,S=!!v.roughnessMap,U=v.anisotropy>0,j=v.clearcoat>0,Z=v.dispersion>0,Y=v.iridescence>0,vt=v.sheen>0,it=v.transmission>0,ht=U&&!!v.anisotropyMap,Vt=j&&!!v.clearcoatMap,Q=j&&!!v.clearcoatNormalMap,dt=j&&!!v.clearcoatRoughnessMap,Tt=Y&&!!v.iridescenceMap,At=Y&&!!v.iridescenceThicknessMap,ft=vt&&!!v.sheenColorMap,Ft=vt&&!!v.sheenRoughnessMap,It=!!v.specularMap,ne=!!v.specularColorMap,L=!!v.specularIntensityMap,ot=it&&!!v.transmissionMap,V=it&&!!v.thicknessMap,q=!!v.gradientMap,st=!!v.alphaMap,at=v.alphaTest>0,zt=!!v.alphaHash,de=!!v.extensions;let ze=ni;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ze=s.toneMapping);const Xt={shaderID:lt,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:J,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:ut,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Bt,batchingColor:Bt&&W._colorsTexture!==null,instancing:Et,instancingColor:Et&&W.instanceColor!==null,instancingMorph:Et&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:we,alphaToCoverage:!!v.alphaToCoverage,map:te,matcap:kt,envMap:P,envMapMode:P&&G.mapping,envMapCubeUVHeight:ct,aoMap:We,lightMap:Ot,bumpMap:Ht,normalMap:wt,displacementMap:f&&se,emissiveMap:Rt,normalMapObjectSpace:wt&&v.normalMapType===Pf,normalMapTangentSpace:wt&&v.normalMapType===Ch,metalnessMap:T,roughnessMap:S,anisotropy:U,anisotropyMap:ht,clearcoat:j,clearcoatMap:Vt,clearcoatNormalMap:Q,clearcoatRoughnessMap:dt,dispersion:Z,iridescence:Y,iridescenceMap:Tt,iridescenceThicknessMap:At,sheen:vt,sheenColorMap:ft,sheenRoughnessMap:Ft,specularMap:It,specularColorMap:ne,specularIntensityMap:L,transmission:it,transmissionMap:ot,thicknessMap:V,gradientMap:q,opaque:v.transparent===!1&&v.blending===_i&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:at,alphaHash:zt,combine:v.combine,mapUv:te&&g(v.map.channel),aoMapUv:We&&g(v.aoMap.channel),lightMapUv:Ot&&g(v.lightMap.channel),bumpMapUv:Ht&&g(v.bumpMap.channel),normalMapUv:wt&&g(v.normalMap.channel),displacementMapUv:se&&g(v.displacementMap.channel),emissiveMapUv:Rt&&g(v.emissiveMap.channel),metalnessMapUv:T&&g(v.metalnessMap.channel),roughnessMapUv:S&&g(v.roughnessMap.channel),anisotropyMapUv:ht&&g(v.anisotropyMap.channel),clearcoatMapUv:Vt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Q&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(v.sheenRoughnessMap.channel),specularMapUv:It&&g(v.specularMap.channel),specularColorMapUv:ne&&g(v.specularColorMap.channel),specularIntensityMapUv:L&&g(v.specularIntensityMap.channel),transmissionMapUv:ot&&g(v.transmissionMap.channel),thicknessMapUv:V&&g(v.thicknessMap.channel),alphaMapUv:st&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(wt||U),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!H.attributes.uv&&(te||st),fog:!!$,useFog:v.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:W.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:$t,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:te&&v.map.isVideoTexture===!0&&Gt.getTransfer(v.map.colorSpace)===oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ne,flipSided:v.side===Be,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function M(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const B in v.defines)b.push(B),b.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(b,v),y(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function x(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),v.push(a.mask)}function C(v){const b=_[v.type];let B;if(b){const k=vn[b];B=Mp.clone(k.uniforms)}else B=v.uniforms;return B}function A(v,b){let B;for(let k=0,W=u.length;k<W;k++){const $=u[k];if($.cacheKey===b){B=$,++B.usedTimes;break}}return B===void 0&&(B=new N_(s,b,v,r),u.push(B)),B}function w(v){if(--v.usedTimes===0){const b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),v.destroy()}}function I(v){c.remove(v)}function z(){c.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:C,acquireProgram:A,releaseProgram:w,releaseShaderCache:I,programs:u,dispose:z}}function k_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function z_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function du(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,h,f,m,_,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function a(d,h,f,m,_,g){const p=o(d,h,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,h,f,m,_,g){const p=o(d,h,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||z_),n.length>1&&n.sort(h||du),i.length>1&&i.sort(h||du)}function u(){for(let d=t,h=s.length;d<h;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function H_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new fu,s.set(n,[o])):i>=r.length?(o=new fu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function V_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Mt};break;case"SpotLight":e={position:new R,direction:new R,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function G_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let W_=0;function X_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Y_(s){const t=new V_,e=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const i=new R,r=new Ct,o=new Ct;function a(l){let u=0,d=0,h=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,x=0,y=0,C=0,A=0,w=0;l.sort(X_);for(let z=0,v=l.length;z<v;z++){const b=l[z],B=b.color,k=b.intensity,W=b.distance,$=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=B.r*k,d+=B.g*k,h+=B.b*k;else if(b.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(b.sh.coefficients[H],k);w++}else if(b.isDirectionalLight){const H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const K=b.shadow,G=e.get(b);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=b.shadow.matrix,M++}n.directional[f]=H,f++}else if(b.isSpotLight){const H=t.get(b);H.position.setFromMatrixPosition(b.matrixWorld),H.color.copy(B).multiplyScalar(k),H.distance=W,H.coneCos=Math.cos(b.angle),H.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),H.decay=b.decay,n.spot[_]=H;const K=b.shadow;if(b.map&&(n.spotLightMap[C]=b.map,C++,K.updateMatrices(b),b.castShadow&&A++),n.spotLightMatrix[_]=K.matrix,b.castShadow){const G=e.get(b);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=$,y++}_++}else if(b.isRectAreaLight){const H=t.get(b);H.color.copy(B).multiplyScalar(k),H.halfWidth.set(b.width*.5,0,0),H.halfHeight.set(0,b.height*.5,0),n.rectArea[g]=H,g++}else if(b.isPointLight){const H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),H.distance=b.distance,H.decay=b.decay,b.castShadow){const K=b.shadow,G=e.get(b);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=b.shadow.matrix,x++}n.point[m]=H,m++}else if(b.isHemisphereLight){const H=t.get(b);H.skyColor.copy(b.color).multiplyScalar(k),H.groundColor.copy(b.groundColor).multiplyScalar(k),n.hemi[p]=H,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==x||I.numSpotShadows!==y||I.numSpotMaps!==C||I.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=C,I.numLightProbes=w,n.version=W_++)}function c(l,u){let d=0,h=0,f=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const x=l[p];if(x.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function pu(s){const t=new Y_(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function j_(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new pu(s),t.set(i,[a])):r>=o.length?(a=new pu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class q_ extends gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $_ extends gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(s,t,e){let n=new kc;const i=new et,r=new et,o=new Yt,a=new q_({depthPacking:Cf}),c=new $_,l={},u=e.maxTextureSize,d={[kn]:Be,[Be]:kn,[Ne]:Ne},h=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:K_,fragmentShader:Z_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new ye;m.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let p=this.type;this.render=function(A,w,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const z=s.getRenderTarget(),v=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),B=s.state;B.setBlending(ei),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==Ln&&this.type===Ln,W=p===Ln&&this.type!==Ln;for(let $=0,H=A.length;$<H;$++){const K=A[$],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ct=G.getFrameExtents();if(i.multiply(ct),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ct.x),i.x=r.x*ct.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ct.y),i.y=r.y*ct.y,G.mapSize.y=r.y)),G.map===null||k===!0||W===!0){const _t=this.type!==Ln?{minFilter:Ue,magFilter:Ue}:{};G.map!==null&&G.map.dispose(),G.map=new yi(i.x,i.y,_t),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const lt=G.getViewportCount();for(let _t=0;_t<lt;_t++){const Wt=G.getViewport(_t);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),B.viewport(o),G.updateMatrices(K,_t),n=G.getFrustum(),y(w,I,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Ln&&M(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(z,v,b)};function M(A,w){const I=t.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new yi(i.x,i.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(w,null,I,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(w,null,I,f,_,null)}function x(A,w,I,z){let v=null;const b=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)v=b;else if(v=I.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=v.uuid,k=w.uuid;let W=l[B];W===void 0&&(W={},l[B]=W);let $=W[k];$===void 0&&($=v.clone(),W[k]=$,w.addEventListener("dispose",C)),v=$}if(v.visible=w.visible,v.wireframe=w.wireframe,z===Ln?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:d[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const B=s.properties.get(v);B.light=I}return v}function y(A,w,I,z,v){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Ln)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const k=t.update(A),W=A.material;if(Array.isArray(W)){const $=k.groups;for(let H=0,K=$.length;H<K;H++){const G=$[H],ct=W[G.materialIndex];if(ct&&ct.visible){const lt=x(A,ct,z,v);A.onBeforeShadow(s,A,w,I,k,lt,G),s.renderBufferDirect(I,null,k,lt,A,G),A.onAfterShadow(s,A,w,I,k,lt,G)}}}else if(W.visible){const $=x(A,W,z,v);A.onBeforeShadow(s,A,w,I,k,$,null),s.renderBufferDirect(I,null,k,$,A,null),A.onAfterShadow(s,A,w,I,k,$,null)}}const B=A.children;for(let k=0,W=B.length;k<W;k++)y(B[k],w,I,z,v)}function C(A){A.target.removeEventListener("dispose",C);for(const I in l){const z=l[I],v=A.target.uuid;v in z&&(z[v].dispose(),delete z[v])}}}const Q_={[Ra]:Ca,[Pa]:Da,[Ia]:Na,[ts]:La,[Ca]:Ra,[Da]:Pa,[Na]:Ia,[La]:ts};function tv(s){function t(){let L=!1;const ot=new Yt;let V=null;const q=new Yt(0,0,0,0);return{setMask:function(st){V!==st&&!L&&(s.colorMask(st,st,st,st),V=st)},setLocked:function(st){L=st},setClear:function(st,at,zt,de,ze){ze===!0&&(st*=de,at*=de,zt*=de),ot.set(st,at,zt,de),q.equals(ot)===!1&&(s.clearColor(st,at,zt,de),q.copy(ot))},reset:function(){L=!1,V=null,q.set(-1,0,0,0)}}}function e(){let L=!1,ot=!1,V=null,q=null,st=null;return{setReversed:function(at){ot=at},setTest:function(at){at?mt(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(at){V!==at&&!L&&(s.depthMask(at),V=at)},setFunc:function(at){if(ot&&(at=Q_[at]),q!==at){switch(at){case Ra:s.depthFunc(s.NEVER);break;case Ca:s.depthFunc(s.ALWAYS);break;case Pa:s.depthFunc(s.LESS);break;case ts:s.depthFunc(s.LEQUAL);break;case Ia:s.depthFunc(s.EQUAL);break;case La:s.depthFunc(s.GEQUAL);break;case Da:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}q=at}},setLocked:function(at){L=at},setClear:function(at){st!==at&&(s.clearDepth(at),st=at)},reset:function(){L=!1,V=null,q=null,st=null}}}function n(){let L=!1,ot=null,V=null,q=null,st=null,at=null,zt=null,de=null,ze=null;return{setTest:function(Xt){L||(Xt?mt(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(Xt){ot!==Xt&&!L&&(s.stencilMask(Xt),ot=Xt)},setFunc:function(Xt,He,bn){(V!==Xt||q!==He||st!==bn)&&(s.stencilFunc(Xt,He,bn),V=Xt,q=He,st=bn)},setOp:function(Xt,He,bn){(at!==Xt||zt!==He||de!==bn)&&(s.stencilOp(Xt,He,bn),at=Xt,zt=He,de=bn)},setLocked:function(Xt){L=Xt},setClear:function(Xt){ze!==Xt&&(s.clearStencil(Xt),ze=Xt)},reset:function(){L=!1,ot=null,V=null,q=null,st=null,at=null,zt=null,de=null,ze=null}}}const i=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},u={},d=new WeakMap,h=[],f=null,m=!1,_=null,g=null,p=null,M=null,x=null,y=null,C=null,A=new Mt(0,0,0),w=0,I=!1,z=null,v=null,b=null,B=null,k=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,H=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=H>=1):K.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=H>=2);let G=null,ct={};const lt=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),Wt=new Yt().fromArray(lt),$t=new Yt().fromArray(_t);function X(L,ot,V,q){const st=new Uint8Array(4),at=s.createTexture();s.bindTexture(L,at),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<V;zt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,q,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(ot+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return at}const J={};J[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),r.setFunc(ts),Ot(!1),Ht(yl),mt(s.CULL_FACE),P(ei);function mt(L){l[L]!==!0&&(s.enable(L),l[L]=!0)}function ut(L){l[L]!==!1&&(s.disable(L),l[L]=!1)}function Pt(L,ot){return u[L]!==ot?(s.bindFramebuffer(L,ot),u[L]=ot,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ot),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function Et(L,ot){let V=h,q=!1;if(L){V=d.get(ot),V===void 0&&(V=[],d.set(ot,V));const st=L.textures;if(V.length!==st.length||V[0]!==s.COLOR_ATTACHMENT0){for(let at=0,zt=st.length;at<zt;at++)V[at]=s.COLOR_ATTACHMENT0+at;V.length=st.length,q=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,q=!0);q&&s.drawBuffers(V)}function Bt(L){return f!==L?(s.useProgram(L),f=L,!0):!1}const te={[fi]:s.FUNC_ADD,[Qd]:s.FUNC_SUBTRACT,[tf]:s.FUNC_REVERSE_SUBTRACT};te[ef]=s.MIN,te[nf]=s.MAX;const kt={[sf]:s.ZERO,[rf]:s.ONE,[of]:s.SRC_COLOR,[Ta]:s.SRC_ALPHA,[df]:s.SRC_ALPHA_SATURATE,[uf]:s.DST_COLOR,[cf]:s.DST_ALPHA,[af]:s.ONE_MINUS_SRC_COLOR,[Aa]:s.ONE_MINUS_SRC_ALPHA,[hf]:s.ONE_MINUS_DST_COLOR,[lf]:s.ONE_MINUS_DST_ALPHA,[ff]:s.CONSTANT_COLOR,[pf]:s.ONE_MINUS_CONSTANT_COLOR,[mf]:s.CONSTANT_ALPHA,[gf]:s.ONE_MINUS_CONSTANT_ALPHA};function P(L,ot,V,q,st,at,zt,de,ze,Xt){if(L===ei){m===!0&&(ut(s.BLEND),m=!1);return}if(m===!1&&(mt(s.BLEND),m=!0),L!==Jd){if(L!==_||Xt!==I){if((g!==fi||x!==fi)&&(s.blendEquation(s.FUNC_ADD),g=fi,x=fi),Xt)switch(L){case _i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jr:s.blendFunc(s.ONE,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case _i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}p=null,M=null,y=null,C=null,A.set(0,0,0),w=0,_=L,I=Xt}return}st=st||ot,at=at||V,zt=zt||q,(ot!==g||st!==x)&&(s.blendEquationSeparate(te[ot],te[st]),g=ot,x=st),(V!==p||q!==M||at!==y||zt!==C)&&(s.blendFuncSeparate(kt[V],kt[q],kt[at],kt[zt]),p=V,M=q,y=at,C=zt),(de.equals(A)===!1||ze!==w)&&(s.blendColor(de.r,de.g,de.b,ze),A.copy(de),w=ze),_=L,I=!1}function We(L,ot){L.side===Ne?ut(s.CULL_FACE):mt(s.CULL_FACE);let V=L.side===Be;ot&&(V=!V),Ot(V),L.blending===_i&&L.transparent===!1?P(ei):P(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),i.setMask(L.colorWrite);const q=L.stencilWrite;o.setTest(q),q&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(L){z!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),z=L)}function Ht(L){L!==Kd?(mt(s.CULL_FACE),L!==v&&(L===yl?s.cullFace(s.BACK):L===Zd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),v=L}function wt(L){L!==b&&($&&s.lineWidth(L),b=L)}function se(L,ot,V){L?(mt(s.POLYGON_OFFSET_FILL),(B!==ot||k!==V)&&(s.polygonOffset(ot,V),B=ot,k=V)):ut(s.POLYGON_OFFSET_FILL)}function Rt(L){L?mt(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function T(L){L===void 0&&(L=s.TEXTURE0+W-1),G!==L&&(s.activeTexture(L),G=L)}function S(L,ot,V){V===void 0&&(G===null?V=s.TEXTURE0+W-1:V=G);let q=ct[V];q===void 0&&(q={type:void 0,texture:void 0},ct[V]=q),(q.type!==L||q.texture!==ot)&&(G!==V&&(s.activeTexture(V),G=V),s.bindTexture(L,ot||J[L]),q.type=L,q.texture=ot)}function U(){const L=ct[G];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Vt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(L){Wt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Wt.copy(L))}function ft(L){$t.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),$t.copy(L))}function Ft(L,ot){let V=c.get(ot);V===void 0&&(V=new WeakMap,c.set(ot,V));let q=V.get(L);q===void 0&&(q=s.getUniformBlockIndex(ot,L.name),V.set(L,q))}function It(L,ot){const q=c.get(ot).get(L);a.get(ot)!==q&&(s.uniformBlockBinding(ot,q,L.__bindingPointIndex),a.set(ot,q))}function ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},G=null,ct={},u={},d=new WeakMap,h=[],f=null,m=!1,_=null,g=null,p=null,M=null,x=null,y=null,C=null,A=new Mt(0,0,0),w=0,I=!1,z=null,v=null,b=null,B=null,k=null,Wt.set(0,0,s.canvas.width,s.canvas.height),$t.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:mt,disable:ut,bindFramebuffer:Pt,drawBuffers:Et,useProgram:Bt,setBlending:P,setMaterial:We,setFlipSided:Ot,setCullFace:Ht,setLineWidth:wt,setPolygonOffset:se,setScissorTest:Rt,activeTexture:T,bindTexture:S,unbindTexture:U,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:dt,texImage3D:Tt,updateUBOMapping:Ft,uniformBlockBinding:It,texStorage2D:Vt,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:vt,compressedTexSubImage2D:it,compressedTexSubImage3D:ht,scissor:At,viewport:ft,reset:ne}}function mu(s,t,e,n){const i=ev(n);switch(e){case Sh:return s*t;case bh:return s*t;case wh:return s*t*2;case Lc:return s*t/i.components*i.byteLength;case Dc:return s*t/i.components*i.byteLength;case Th:return s*t*2/i.components*i.byteLength;case Nc:return s*t*2/i.components*i.byteLength;case Eh:return s*t*3/i.components*i.byteLength;case on:return s*t*4/i.components*i.byteLength;case Uc:return s*t*4/i.components*i.byteLength;case Br:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zr:case Hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:case za:return Math.max(s,16)*Math.max(t,8)/4;case Fa:case ka:return Math.max(s,8)*Math.max(t,8)/2;case Ha:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vr:case sc:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ah:case oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ac:case cc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ev(s){switch(s){case zn:case xh:return{byteLength:1,components:1};case zs:case yh:case qs:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case xi:case Cc:case pn:return{byteLength:4,components:1};case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function nv(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return f?new OffscreenCanvas(T,S):Gs("canvas")}function _(T,S,U){let j=1;const Z=Rt(T);if((Z.width>U||Z.height>U)&&(j=U/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(j*Z.width),vt=Math.floor(j*Z.height);d===void 0&&(d=m(Y,vt));const it=S?m(Y,vt):d;return it.width=Y,it.height=vt,it.getContext("2d").drawImage(T,0,0,Y,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+vt+")."),it}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function g(T){return T.generateMipmaps&&T.minFilter!==Ue&&T.minFilter!==Ze}function p(T){s.generateMipmap(T)}function M(T,S,U,j,Z=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=S;if(S===s.RED&&(U===s.FLOAT&&(Y=s.R32F),U===s.HALF_FLOAT&&(Y=s.R16F),U===s.UNSIGNED_BYTE&&(Y=s.R8)),S===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.R8UI),U===s.UNSIGNED_SHORT&&(Y=s.R16UI),U===s.UNSIGNED_INT&&(Y=s.R32UI),U===s.BYTE&&(Y=s.R8I),U===s.SHORT&&(Y=s.R16I),U===s.INT&&(Y=s.R32I)),S===s.RG&&(U===s.FLOAT&&(Y=s.RG32F),U===s.HALF_FLOAT&&(Y=s.RG16F),U===s.UNSIGNED_BYTE&&(Y=s.RG8)),S===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.RG8UI),U===s.UNSIGNED_SHORT&&(Y=s.RG16UI),U===s.UNSIGNED_INT&&(Y=s.RG32UI),U===s.BYTE&&(Y=s.RG8I),U===s.SHORT&&(Y=s.RG16I),U===s.INT&&(Y=s.RG32I)),S===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),U===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),U===s.UNSIGNED_INT&&(Y=s.RGB32UI),U===s.BYTE&&(Y=s.RGB8I),U===s.SHORT&&(Y=s.RGB16I),U===s.INT&&(Y=s.RGB32I)),S===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),U===s.UNSIGNED_INT&&(Y=s.RGBA32UI),U===s.BYTE&&(Y=s.RGBA8I),U===s.SHORT&&(Y=s.RGBA16I),U===s.INT&&(Y=s.RGBA32I)),S===s.RGB&&U===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),S===s.RGBA){const vt=Z?$r:Gt.getTransfer(j);U===s.FLOAT&&(Y=s.RGBA32F),U===s.HALF_FLOAT&&(Y=s.RGBA16F),U===s.UNSIGNED_BYTE&&(Y=vt===oe?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(T,S){let U;return T?S===null||S===xi||S===ss?U=s.DEPTH24_STENCIL8:S===pn?U=s.DEPTH32F_STENCIL8:S===zs&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===ss?U=s.DEPTH_COMPONENT24:S===pn?U=s.DEPTH_COMPONENT32F:S===zs&&(U=s.DEPTH_COMPONENT16),U}function y(T,S){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ue&&T.minFilter!==Ze?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){const S=T.target;S.removeEventListener("dispose",C),w(S),S.isVideoTexture&&u.delete(S)}function A(T){const S=T.target;S.removeEventListener("dispose",A),z(S)}function w(T){const S=n.get(T);if(S.__webglInit===void 0)return;const U=T.source,j=h.get(U);if(j){const Z=j[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&I(T),Object.keys(j).length===0&&h.delete(U)}n.remove(T)}function I(T){const S=n.get(T);s.deleteTexture(S.__webglTexture);const U=T.source,j=h.get(U);delete j[S.__cacheKey],o.memory.textures--}function z(T){const S=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let Z=0;Z<S.__webglFramebuffer[j].length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[j][Z]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const U=T.textures;for(let j=0,Z=U.length;j<Z;j++){const Y=n.get(U[j]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(U[j])}n.remove(T)}let v=0;function b(){v=0}function B(){const T=v;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),v+=1,T}function k(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function W(T,S){const U=n.get(T);if(T.isVideoTexture&&wt(T),T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$t(U,T,S);return}}e.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+S)}function $(T,S){const U=n.get(T);if(T.version>0&&U.__version!==T.version){$t(U,T,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+S)}function H(T,S){const U=n.get(T);if(T.version>0&&U.__version!==T.version){$t(U,T,S);return}e.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+S)}function K(T,S){const U=n.get(T);if(T.version>0&&U.__version!==T.version){X(U,T,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+S)}const G={[is]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[qr]:s.MIRRORED_REPEAT},ct={[Ue]:s.NEAREST,[vh]:s.NEAREST_MIPMAP_NEAREST,[Ps]:s.NEAREST_MIPMAP_LINEAR,[Ze]:s.LINEAR,[Fr]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},lt={[If]:s.NEVER,[Ff]:s.ALWAYS,[Lf]:s.LESS,[Ph]:s.LEQUAL,[Df]:s.EQUAL,[Of]:s.GEQUAL,[Nf]:s.GREATER,[Uf]:s.NOTEQUAL};function _t(T,S){if(S.type===pn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ze||S.magFilter===Fr||S.magFilter===Ps||S.magFilter===Fn||S.minFilter===Ze||S.minFilter===Fr||S.minFilter===Ps||S.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,G[S.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,G[S.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,G[S.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ct[S.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==Ps&&S.minFilter!==Fn||S.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(T,S){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",C));const j=S.source;let Z=h.get(j);Z===void 0&&(Z={},h.set(j,Z));const Y=k(S);if(Y!==T.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Z[Y].usedTimes++;const vt=Z[T.__cacheKey];vt!==void 0&&(Z[T.__cacheKey].usedTimes--,vt.usedTimes===0&&I(S)),T.__cacheKey=Y,T.__webglTexture=Z[Y].texture}return U}function $t(T,S,U){let j=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=s.TEXTURE_3D);const Z=Wt(T,S),Y=S.source;e.bindTexture(j,T.__webglTexture,s.TEXTURE0+U);const vt=n.get(Y);if(Y.version!==vt.__version||Z===!0){e.activeTexture(s.TEXTURE0+U);const it=Gt.getPrimaries(Gt.workingColorSpace),ht=S.colorSpace===Jn?null:Gt.getPrimaries(S.colorSpace),Vt=S.colorSpace===Jn||it===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Q=_(S.image,!1,i.maxTextureSize);Q=se(S,Q);const dt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type);let At=M(S.internalFormat,dt,Tt,S.colorSpace,S.isVideoTexture);_t(j,S);let ft;const Ft=S.mipmaps,It=S.isVideoTexture!==!0,ne=vt.__version===void 0||Z===!0,L=Y.dataReady,ot=y(S,Q);if(S.isDepthTexture)At=x(S.format===rs,S.type),ne&&(It?e.texStorage2D(s.TEXTURE_2D,1,At,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,At,Q.width,Q.height,0,dt,Tt,null));else if(S.isDataTexture)if(Ft.length>0){It&&ne&&e.texStorage2D(s.TEXTURE_2D,ot,At,Ft[0].width,Ft[0].height);for(let V=0,q=Ft.length;V<q;V++)ft=Ft[V],It?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(s.TEXTURE_2D,V,At,ft.width,ft.height,0,dt,Tt,ft.data);S.generateMipmaps=!1}else It?(ne&&e.texStorage2D(s.TEXTURE_2D,ot,At,Q.width,Q.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,dt,Tt,Q.data)):e.texImage2D(s.TEXTURE_2D,0,At,Q.width,Q.height,0,dt,Tt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){It&&ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,At,Ft[0].width,Ft[0].height,Q.depth);for(let V=0,q=Ft.length;V<q;V++)if(ft=Ft[V],S.format!==on)if(dt!==null)if(It){if(L)if(S.layerUpdates.size>0){const st=mu(ft.width,ft.height,S.format,S.type);for(const at of S.layerUpdates){const zt=ft.data.subarray(at*st/ft.data.BYTES_PER_ELEMENT,(at+1)*st/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,at,ft.width,ft.height,1,dt,zt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,ft.width,ft.height,Q.depth,dt,ft.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,At,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,ft.width,ft.height,Q.depth,dt,Tt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,At,ft.width,ft.height,Q.depth,0,dt,Tt,ft.data)}else{It&&ne&&e.texStorage2D(s.TEXTURE_2D,ot,At,Ft[0].width,Ft[0].height);for(let V=0,q=Ft.length;V<q;V++)ft=Ft[V],S.format!==on?dt!==null?It?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,V,At,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(s.TEXTURE_2D,V,At,ft.width,ft.height,0,dt,Tt,ft.data)}else if(S.isDataArrayTexture)if(It){if(ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,At,Q.width,Q.height,Q.depth),L)if(S.layerUpdates.size>0){const V=mu(Q.width,Q.height,S.format,S.type);for(const q of S.layerUpdates){const st=Q.data.subarray(q*V/Q.data.BYTES_PER_ELEMENT,(q+1)*V/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,q,Q.width,Q.height,1,dt,Tt,st)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,At,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(S.isData3DTexture)It?(ne&&e.texStorage3D(s.TEXTURE_3D,ot,At,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,At,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(S.isFramebufferTexture){if(ne)if(It)e.texStorage2D(s.TEXTURE_2D,ot,At,Q.width,Q.height);else{let V=Q.width,q=Q.height;for(let st=0;st<ot;st++)e.texImage2D(s.TEXTURE_2D,st,At,V,q,0,dt,Tt,null),V>>=1,q>>=1}}else if(Ft.length>0){if(It&&ne){const V=Rt(Ft[0]);e.texStorage2D(s.TEXTURE_2D,ot,At,V.width,V.height)}for(let V=0,q=Ft.length;V<q;V++)ft=Ft[V],It?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,dt,Tt,ft):e.texImage2D(s.TEXTURE_2D,V,At,dt,Tt,ft);S.generateMipmaps=!1}else if(It){if(ne){const V=Rt(Q);e.texStorage2D(s.TEXTURE_2D,ot,At,V.width,V.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Tt,Q)}else e.texImage2D(s.TEXTURE_2D,0,At,dt,Tt,Q);g(S)&&p(j),vt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function X(T,S,U){if(S.image.length!==6)return;const j=Wt(T,S),Z=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+U);const Y=n.get(Z);if(Z.version!==Y.__version||j===!0){e.activeTexture(s.TEXTURE0+U);const vt=Gt.getPrimaries(Gt.workingColorSpace),it=S.colorSpace===Jn?null:Gt.getPrimaries(S.colorSpace),ht=S.colorSpace===Jn||vt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Vt=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let q=0;q<6;q++)!Vt&&!Q?dt[q]=_(S.image[q],!0,i.maxCubemapSize):dt[q]=Q?S.image[q].image:S.image[q],dt[q]=se(S,dt[q]);const Tt=dt[0],At=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),Ft=M(S.internalFormat,At,ft,S.colorSpace),It=S.isVideoTexture!==!0,ne=Y.__version===void 0||j===!0,L=Z.dataReady;let ot=y(S,Tt);_t(s.TEXTURE_CUBE_MAP,S);let V;if(Vt){It&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ft,Tt.width,Tt.height);for(let q=0;q<6;q++){V=dt[q].mipmaps;for(let st=0;st<V.length;st++){const at=V[st];S.format!==on?At!==null?It?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,0,0,at.width,at.height,At,at.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,Ft,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,0,0,at.width,at.height,At,ft,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st,Ft,at.width,at.height,0,At,ft,at.data)}}}else{if(V=S.mipmaps,It&&ne){V.length>0&&ot++;const q=Rt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ft,q.width,q.height)}for(let q=0;q<6;q++)if(Q){It?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,dt[q].width,dt[q].height,At,ft,dt[q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ft,dt[q].width,dt[q].height,0,At,ft,dt[q].data);for(let st=0;st<V.length;st++){const zt=V[st].image[q].image;It?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,0,0,zt.width,zt.height,At,ft,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,Ft,zt.width,zt.height,0,At,ft,zt.data)}}else{It?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,At,ft,dt[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ft,At,ft,dt[q]);for(let st=0;st<V.length;st++){const at=V[st];It?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,0,0,At,ft,at.image[q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,st+1,Ft,At,ft,at.image[q])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),Y.__version=Z.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function J(T,S,U,j,Z,Y){const vt=r.convert(U.format,U.colorSpace),it=r.convert(U.type),ht=M(U.internalFormat,vt,it,U.colorSpace);if(!n.get(S).__hasExternalTextures){const Q=Math.max(1,S.width>>Y),dt=Math.max(1,S.height>>Y);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,Y,ht,Q,dt,S.depth,0,vt,it,null):e.texImage2D(Z,Y,ht,Q,dt,0,vt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Ht(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,n.get(U).__webglTexture,0,Ot(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,n.get(U).__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(T,S,U){if(s.bindRenderbuffer(s.RENDERBUFFER,T),S.depthBuffer){const j=S.depthTexture,Z=j&&j.isDepthTexture?j.type:null,Y=x(S.stencilBuffer,Z),vt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=Ot(S);Ht(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,Y,S.width,S.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Y,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Y,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,T)}else{const j=S.textures;for(let Z=0;Z<j.length;Z++){const Y=j[Z],vt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),ht=M(Y.internalFormat,vt,it,Y.colorSpace),Vt=Ot(S);U&&Ht(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,ht,S.width,S.height):Ht(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt,ht,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ht,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const j=n.get(S.depthTexture).__webglTexture,Z=Ot(S);if(S.depthTexture.format===Ki)Ht(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(S.depthTexture.format===rs)Ht(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Pt(T){const S=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=j}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");ut(S.__webglFramebuffer,T)}else if(U){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=s.createRenderbuffer(),mt(S.__webglDepthbuffer[j],T,!1);else{const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),mt(S.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(T,S,U){const j=n.get(T);S!==void 0&&J(j.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&Pt(T)}function Bt(T){const S=T.texture,U=n.get(T),j=n.get(S);T.addEventListener("dispose",A);const Z=T.textures,Y=T.isWebGLCubeRenderTarget===!0,vt=Z.length>1;if(vt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=S.version,o.memory.textures++),Y){U.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer[it]=[];for(let ht=0;ht<S.mipmaps.length;ht++)U.__webglFramebuffer[it][ht]=s.createFramebuffer()}else U.__webglFramebuffer[it]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)U.__webglFramebuffer[it]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(vt)for(let it=0,ht=Z.length;it<ht;it++){const Vt=n.get(Z[it]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&Ht(T)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let it=0;it<Z.length;it++){const ht=Z[it];U.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[it]);const Vt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),dt=M(ht.internalFormat,Vt,Q,ht.colorSpace,T.isXRRenderTarget===!0),Tt=Ot(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,U.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(U.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),_t(s.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps&&S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)J(U.__webglFramebuffer[it][ht],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht);else J(U.__webglFramebuffer[it],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);g(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let it=0,ht=Z.length;it<ht;it++){const Vt=Z[it],Q=n.get(Vt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),_t(s.TEXTURE_2D,Vt),J(U.__webglFramebuffer,T,Vt,s.COLOR_ATTACHMENT0+it,s.TEXTURE_2D,0),g(Vt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(it=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,j.__webglTexture),_t(it,S),S.mipmaps&&S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)J(U.__webglFramebuffer[ht],T,S,s.COLOR_ATTACHMENT0,it,ht);else J(U.__webglFramebuffer,T,S,s.COLOR_ATTACHMENT0,it,0);g(S)&&p(it),e.unbindTexture()}T.depthBuffer&&Pt(T)}function te(T){const S=T.textures;for(let U=0,j=S.length;U<j;U++){const Z=S[U];if(g(Z)){const Y=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,vt=n.get(Z).__webglTexture;e.bindTexture(Y,vt),p(Y),e.unbindTexture()}}}const kt=[],P=[];function We(T){if(T.samples>0){if(Ht(T)===!1){const S=T.textures,U=T.width,j=T.height;let Z=s.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(T),it=S.length>1;if(it)for(let ht=0;ht<S.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ht=0;ht<S.length;ht++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);const Vt=n.get(S[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,U,j,0,0,U,j,Z,s.NEAREST),c===!0&&(kt.length=0,P.length=0,kt.push(s.COLOR_ATTACHMENT0+ht),T.depthBuffer&&T.resolveDepthBuffer===!1&&(kt.push(Y),P.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let ht=0;ht<S.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,vt.__webglColorRenderbuffer[ht]);const Vt=n.get(S[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const S=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ot(T){return Math.min(i.maxSamples,T.samples)}function Ht(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(T){const S=o.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function se(T,S){const U=T.colorSpace,j=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==we&&U!==Jn&&(Gt.getTransfer(U)===oe?(j!==on||Z!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),S}function Rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=b,this.setTexture2D=W,this.setTexture2DArray=$,this.setTexture3D=H,this.setTextureCube=K,this.rebindTextures=Et,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ht}function iv(s,t){function e(n,i=Jn){let r;const o=Gt.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return s.BYTE;if(n===yh)return s.SHORT;if(n===zs)return s.UNSIGNED_SHORT;if(n===Cc)return s.INT;if(n===xi)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===qs)return s.HALF_FLOAT;if(n===Sh)return s.ALPHA;if(n===Eh)return s.RGB;if(n===on)return s.RGBA;if(n===bh)return s.LUMINANCE;if(n===wh)return s.LUMINANCE_ALPHA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===rs)return s.DEPTH_STENCIL;if(n===Lc)return s.RED;if(n===Dc)return s.RED_INTEGER;if(n===Th)return s.RG;if(n===Nc)return s.RG_INTEGER;if(n===Uc)return s.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Hr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Ba||n===ka||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===Ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Va)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wa||n===Xa||n===Ya||n===ja||n===qa||n===$a||n===Ka||n===Za||n===Ja||n===Qa||n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vr||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vr)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===oc||n===ac||n===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class sv extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Oe extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rv={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`;class cv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new _e,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ii({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lv extends Si{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,m=null;const _=new cv,g=e.getContextAttributes();let p=null,M=null;const x=[],y=[],C=new et;let A=null;const w=new Re;w.layers.enable(1),w.viewport=new Yt;const I=new Re;I.layers.enable(2),I.viewport=new Yt;const z=[w,I],v=new sv;v.layers.enable(1),v.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=x[X];return J===void 0&&(J=new ta,x[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=x[X];return J===void 0&&(J=new ta,x[X]=J),J.getGripSpace()},this.getHand=function(X){let J=x[X];return J===void 0&&(J=new ta,x[X]=J),J.getHandSpace()};function k(X){const J=y.indexOf(X.inputSource);if(J===-1)return;const mt=x[J];mt!==void 0&&(mt.update(X.inputSource,X.frame,l||o),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",$);for(let X=0;X<x.length;X++){const J=y[X];J!==null&&(y[X]=null,x[X].disconnect(J))}b=null,B=null,_.reset(),t.setRenderTarget(p),f=null,h=null,d=null,i=null,M=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",W),i.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new yi(f.framebufferWidth,f.framebufferHeight,{format:on,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,mt=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?rs:Ki,mt=g.stencil?ss:xi);const Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(Pt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new yi(h.textureWidth,h.textureHeight,{format:on,type:zn,depthTexture:new Hh(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(X){for(let J=0;J<X.removed.length;J++){const mt=X.removed[J],ut=y.indexOf(mt);ut>=0&&(y[ut]=null,x[ut].disconnect(mt))}for(let J=0;J<X.added.length;J++){const mt=X.added[J];let ut=y.indexOf(mt);if(ut===-1){for(let Et=0;Et<x.length;Et++)if(Et>=y.length){y.push(mt),ut=Et;break}else if(y[Et]===null){y[Et]=mt,ut=Et;break}if(ut===-1)break}const Pt=x[ut];Pt&&Pt.connect(mt)}}const H=new R,K=new R;function G(X,J,mt){H.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(mt.matrixWorld);const ut=H.distanceTo(K),Pt=J.projectionMatrix.elements,Et=mt.projectionMatrix.elements,Bt=Pt[14]/(Pt[10]-1),te=Pt[14]/(Pt[10]+1),kt=(Pt[9]+1)/Pt[5],P=(Pt[9]-1)/Pt[5],We=(Pt[8]-1)/Pt[0],Ot=(Et[8]+1)/Et[0],Ht=Bt*We,wt=Bt*Ot,se=ut/(-We+Ot),Rt=se*-We;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Rt),X.translateZ(se),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Pt[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const T=Bt+se,S=te+se,U=Ht-Rt,j=wt+(ut-Rt),Z=kt*te/S*T,Y=P*te/S*T;X.projectionMatrix.makePerspective(U,j,Z,Y,T,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ct(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let J=X.near,mt=X.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),v.near=I.near=w.near=J,v.far=I.far=w.far=mt,(b!==v.near||B!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,B=v.far);const ut=X.parent,Pt=v.cameras;ct(v,ut);for(let Et=0;Et<Pt.length;Et++)ct(Pt[Et],ut);Pt.length===2?G(v,w,I):v.projectionMatrix.copy(w.projectionMatrix),lt(X,v,ut)};function lt(X,J,mt){mt===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=os*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let _t=null;function Wt(X,J){if(u=J.getViewerPose(l||o),m=J,u!==null){const mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,ut=!0);for(let Et=0;Et<mt.length;Et++){const Bt=mt[Et];let te=null;if(f!==null)te=f.getViewport(Bt);else{const P=d.getViewSubImage(h,Bt);te=P.viewport,Et===0&&(t.setRenderTargetTextures(M,P.colorTexture,h.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let kt=z[Et];kt===void 0&&(kt=new Re,kt.layers.enable(Et),kt.viewport=new Yt,z[Et]=kt),kt.matrix.fromArray(Bt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Bt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(te.x,te.y,te.width,te.height),Et===0&&(v.matrix.copy(kt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ut===!0&&v.cameras.push(kt)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Et=d.getDepthInformation(mt[0]);Et&&Et.isValid&&Et.texture&&_.init(t,Et,i.renderState)}}for(let mt=0;mt<x.length;mt++){const ut=y[mt],Pt=x[mt];ut!==null&&Pt!==void 0&&Pt.update(ut,J,l||o)}_t&&_t(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const $t=new zh;$t.setAnimationLoop(Wt),this.setAnimationLoop=function(X){_t=X},this.dispose=function(){}}}const ui=new xn,uv=new Ct;function hv(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Fh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Be&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Be&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,y=M.envMapRotation;x&&(g.envMap.value=x,ui.copy(y),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),g.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(ui)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dv(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const y=x.program;n.uniformBlockBinding(M,y)}function l(M,x){let y=i[M.id];y===void 0&&(m(M),y=u(M),i[M.id]=y,M.addEventListener("dispose",g));const C=x.program;n.updateUBOMapping(M,C);const A=t.render.frame;r[M.id]!==A&&(h(M),r[M.id]=A)}function u(M){const x=d();M.__bindingPointIndex=x;const y=s.createBuffer(),C=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const x=i[M.id],y=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let A=0,w=y.length;A<w;A++){const I=Array.isArray(y[A])?y[A]:[y[A]];for(let z=0,v=I.length;z<v;z++){const b=I[z];if(f(b,A,z,C)===!0){const B=b.__offset,k=Array.isArray(b.value)?b.value:[b.value];let W=0;for(let $=0;$<k.length;$++){const H=k[$],K=_(H);typeof H=="number"||typeof H=="boolean"?(b.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,B+W,b.__data)):H.isMatrix3?(b.__data[0]=H.elements[0],b.__data[1]=H.elements[1],b.__data[2]=H.elements[2],b.__data[3]=0,b.__data[4]=H.elements[3],b.__data[5]=H.elements[4],b.__data[6]=H.elements[5],b.__data[7]=0,b.__data[8]=H.elements[6],b.__data[9]=H.elements[7],b.__data[10]=H.elements[8],b.__data[11]=0):(H.toArray(b.__data,W),W+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,x,y,C){const A=M.value,w=x+"_"+y;if(C[w]===void 0)return typeof A=="number"||typeof A=="boolean"?C[w]=A:C[w]=A.clone(),!0;{const I=C[w];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return C[w]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function m(M){const x=M.uniforms;let y=0;const C=16;for(let w=0,I=x.length;w<I;w++){const z=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,b=z.length;v<b;v++){const B=z[v],k=Array.isArray(B.value)?B.value:[B.value];for(let W=0,$=k.length;W<$;W++){const H=k[W],K=_(H),G=y%C,ct=G%K.boundary,lt=G+ct;y+=ct,lt!==0&&C-lt<K.storage&&(y+=C-lt),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=K.storage}}}const A=y%C;return A>0&&(y+=C-A),M.__size=y,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Yh{constructor(t={}){const{canvas:e=tp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const f=new Uint32Array(4),m=new Int32Array(4);let _=null,g=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ce,this.toneMapping=ni,this.toneMappingExposure=1;const x=this;let y=!1,C=0,A=0,w=null,I=-1,z=null;const v=new Yt,b=new Yt;let B=null;const k=new Mt(0);let W=0,$=e.width,H=e.height,K=1,G=null,ct=null;const lt=new Yt(0,0,$,H),_t=new Yt(0,0,$,H);let Wt=!1;const $t=new kc;let X=!1,J=!1;const mt=new Ct,ut=new Ct,Pt=new R,Et=new Yt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function kt(){return w===null?K:1}let P=n;function We(E,D){return e.getContext(E,D)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ac}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",at,!1),P===null){const D="webgl2";if(P=We(D,E),P===null)throw We(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ot,Ht,wt,se,Rt,T,S,U,j,Z,Y,vt,it,ht,Vt,Q,dt,Tt,At,ft,Ft,It,ne,L;function ot(){Ot=new v0(P),Ot.init(),It=new iv(P,Ot),Ht=new d0(P,Ot,t,It),wt=new tv(P),Ht.reverseDepthBuffer&&wt.buffers.depth.setReversed(!0),se=new M0(P),Rt=new k_,T=new nv(P,Ot,wt,Rt,Ht,It,se),S=new p0(x),U=new _0(x),j=new Rp(P),ne=new u0(P,j),Z=new x0(P,j,se,ne),Y=new E0(P,Z,j,se),At=new S0(P,Ht,T),Q=new f0(Rt),vt=new B_(x,S,U,Ot,Ht,ne,Q),it=new hv(x,Rt),ht=new H_,Vt=new j_(Ot),Tt=new l0(x,S,U,wt,Y,h,c),dt=new J_(x,Y,Ht),L=new dv(P,se,Ht,wt),ft=new h0(P,Ot,se),Ft=new y0(P,Ot,se),se.programs=vt.programs,x.capabilities=Ht,x.extensions=Ot,x.properties=Rt,x.renderLists=ht,x.shadowMap=dt,x.state=wt,x.info=se}ot();const V=new lv(x,P);this.xr=V,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize($,H,!1))},this.getSize=function(E){return E.set($,H)},this.setSize=function(E,D,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,H=D,e.width=Math.floor(E*K),e.height=Math.floor(D*K),O===!0&&(e.style.width=E+"px",e.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set($*K,H*K).floor()},this.setDrawingBufferSize=function(E,D,O){$=E,H=D,K=O,e.width=Math.floor(E*O),e.height=Math.floor(D*O),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(v)},this.getViewport=function(E){return E.copy(lt)},this.setViewport=function(E,D,O,F){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,D,O,F),wt.viewport(v.copy(lt).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(_t)},this.setScissor=function(E,D,O,F){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,D,O,F),wt.scissor(b.copy(_t).multiplyScalar(K).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){wt.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){G=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(E=!0,D=!0,O=!0){let F=0;if(E){let N=!1;if(w!==null){const tt=w.texture.format;N=tt===Uc||tt===Nc||tt===Dc}if(N){const tt=w.texture.type,rt=tt===zn||tt===xi||tt===zs||tt===ss||tt===Pc||tt===Ic,pt=Tt.getClearColor(),gt=Tt.getClearAlpha(),St=pt.r,bt=pt.g,xt=pt.b;rt?(f[0]=St,f[1]=bt,f[2]=xt,f[3]=gt,P.clearBufferuiv(P.COLOR,0,f)):(m[0]=St,m[1]=bt,m[2]=xt,m[3]=gt,P.clearBufferiv(P.COLOR,0,m))}else F|=P.COLOR_BUFFER_BIT}D&&(F|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),O&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Vt.dispose(),Rt.dispose(),S.dispose(),U.dispose(),Y.dispose(),ne.dispose(),L.dispose(),vt.dispose(),V.dispose(),V.removeEventListener("sessionstart",dl),V.removeEventListener("sessionend",fl),si.stop()};function q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const E=se.autoReset,D=dt.enabled,O=dt.autoUpdate,F=dt.needsUpdate,N=dt.type;ot(),se.autoReset=E,dt.enabled=D,dt.autoUpdate=O,dt.needsUpdate=F,dt.type=N}function at(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function zt(E){const D=E.target;D.removeEventListener("dispose",zt),de(D)}function de(E){ze(E),Rt.remove(E)}function ze(E){const D=Rt.get(E).programs;D!==void 0&&(D.forEach(function(O){vt.releaseProgram(O)}),E.isShaderMaterial&&vt.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,O,F,N,tt){D===null&&(D=Bt);const rt=N.isMesh&&N.matrixWorld.determinant()<0,pt=Yd(E,D,O,F,N);wt.setMaterial(F,rt);let gt=O.index,St=1;if(F.wireframe===!0){if(gt=Z.getWireframeAttribute(O),gt===void 0)return;St=2}const bt=O.drawRange,xt=O.attributes.position;let Kt=bt.start*St,re=(bt.start+bt.count)*St;tt!==null&&(Kt=Math.max(Kt,tt.start*St),re=Math.min(re,(tt.start+tt.count)*St)),gt!==null?(Kt=Math.max(Kt,0),re=Math.min(re,gt.count)):xt!=null&&(Kt=Math.max(Kt,0),re=Math.min(re,xt.count));const le=re-Kt;if(le<0||le===1/0)return;ne.setup(N,F,pt,O,gt);let Xe,jt=ft;if(gt!==null&&(Xe=j.get(gt),jt=Ft,jt.setIndex(Xe)),N.isMesh)F.wireframe===!0?(wt.setLineWidth(F.wireframeLinewidth*kt()),jt.setMode(P.LINES)):jt.setMode(P.TRIANGLES);else if(N.isLine){let yt=F.linewidth;yt===void 0&&(yt=1),wt.setLineWidth(yt*kt()),N.isLineSegments?jt.setMode(P.LINES):N.isLineLoop?jt.setMode(P.LINE_LOOP):jt.setMode(P.LINE_STRIP)}else N.isPoints?jt.setMode(P.POINTS):N.isSprite&&jt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const yt=N._multiDrawStarts,Ee=N._multiDrawCounts,qt=N._multiDrawCount,ln=gt?j.get(gt).bytesPerElement:1,wi=Rt.get(F).currentProgram.getUniforms();for(let Ye=0;Ye<qt;Ye++)wi.setValue(P,"_gl_DrawID",Ye),jt.render(yt[Ye]/ln,Ee[Ye])}else if(N.isInstancedMesh)jt.renderInstances(Kt,le,N.count);else if(O.isInstancedBufferGeometry){const yt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ee=Math.min(O.instanceCount,yt);jt.renderInstances(Kt,le,Ee)}else jt.render(Kt,le)};function Xt(E,D,O){E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=Be,E.needsUpdate=!0,Qs(E,D,O),E.side=kn,E.needsUpdate=!0,Qs(E,D,O),E.side=Ne):Qs(E,D,O)}this.compile=function(E,D,O=null){O===null&&(O=E),g=Vt.get(O),g.init(D),M.push(g),O.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),E!==O&&E.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(g.pushLight(N),N.castShadow&&g.pushShadow(N))}),g.setupLights();const F=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let rt=0;rt<tt.length;rt++){const pt=tt[rt];Xt(pt,O,N),F.add(pt)}else Xt(tt,O,N),F.add(tt)}),M.pop(),g=null,F},this.compileAsync=function(E,D,O=null){const F=this.compile(E,D,O);return new Promise(N=>{function tt(){if(F.forEach(function(rt){Rt.get(rt).currentProgram.isReady()&&F.delete(rt)}),F.size===0){N(E);return}setTimeout(tt,10)}Ot.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let He=null;function bn(E){He&&He(E)}function dl(){si.stop()}function fl(){si.start()}const si=new zh;si.setAnimationLoop(bn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){He=E,V.setAnimationLoop(E),E===null?si.stop():si.start()},V.addEventListener("sessionstart",dl),V.addEventListener("sessionend",fl),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(D),D=V.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,D,w),g=Vt.get(E,M.length),g.init(D),M.push(g),ut.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),$t.setFromProjectionMatrix(ut),J=this.localClippingEnabled,X=Q.init(this.clippingPlanes,J),_=ht.get(E,p.length),_.init(),p.push(_),V.enabled===!0&&V.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&So(tt,D,-1/0,x.sortObjects)}So(E,D,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(G,ct),te=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,te&&Tt.addToRenderList(_,E),this.info.render.frame++,X===!0&&Q.beginShadows();const O=g.state.shadowsArray;dt.render(O,E,D),X===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=_.opaque,N=_.transmissive;if(g.setupLights(),D.isArrayCamera){const tt=D.cameras;if(N.length>0)for(let rt=0,pt=tt.length;rt<pt;rt++){const gt=tt[rt];ml(F,N,E,gt)}te&&Tt.render(E);for(let rt=0,pt=tt.length;rt<pt;rt++){const gt=tt[rt];pl(_,E,gt,gt.viewport)}}else N.length>0&&ml(F,N,E,D),te&&Tt.render(E),pl(_,E,D);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(x,E,D),ne.resetDefaultState(),I=-1,z=null,M.pop(),M.length>0?(g=M[M.length-1],X===!0&&Q.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function So(E,D,O,F){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)O=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$t.intersectsSprite(E)){F&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ut);const rt=Y.update(E),pt=E.material;pt.visible&&_.push(E,rt,pt,O,Et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$t.intersectsObject(E))){const rt=Y.update(E),pt=E.material;if(F&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Et.copy(rt.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(ut)),Array.isArray(pt)){const gt=rt.groups;for(let St=0,bt=gt.length;St<bt;St++){const xt=gt[St],Kt=pt[xt.materialIndex];Kt&&Kt.visible&&_.push(E,rt,Kt,O,Et.z,xt)}}else pt.visible&&_.push(E,rt,pt,O,Et.z,null)}}const tt=E.children;for(let rt=0,pt=tt.length;rt<pt;rt++)So(tt[rt],D,O,F)}function pl(E,D,O,F){const N=E.opaque,tt=E.transmissive,rt=E.transparent;g.setupLightsView(O),X===!0&&Q.setGlobalState(x.clippingPlanes,O),F&&wt.viewport(v.copy(F)),N.length>0&&Js(N,D,O),tt.length>0&&Js(tt,D,O),rt.length>0&&Js(rt,D,O),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ml(E,D,O,F){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[F.id]===void 0&&(g.state.transmissionRenderTarget[F.id]=new yi(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?qs:zn,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));const tt=g.state.transmissionRenderTarget[F.id],rt=F.viewport||v;tt.setSize(rt.z,rt.w);const pt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(k),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),te&&Tt.render(O);const gt=x.toneMapping;x.toneMapping=ni;const St=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),g.setupLightsView(F),X===!0&&Q.setGlobalState(x.clippingPlanes,F),Js(E,O,F),T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let xt=0,Kt=D.length;xt<Kt;xt++){const re=D[xt],le=re.object,Xe=re.geometry,jt=re.material,yt=re.group;if(jt.side===Ne&&le.layers.test(F.layers)){const Ee=jt.side;jt.side=Be,jt.needsUpdate=!0,gl(le,O,F,Xe,jt,yt),jt.side=Ee,jt.needsUpdate=!0,bt=!0}}bt===!0&&(T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt))}x.setRenderTarget(pt),x.setClearColor(k,W),St!==void 0&&(F.viewport=St),x.toneMapping=gt}function Js(E,D,O){const F=D.isScene===!0?D.overrideMaterial:null;for(let N=0,tt=E.length;N<tt;N++){const rt=E[N],pt=rt.object,gt=rt.geometry,St=F===null?rt.material:F,bt=rt.group;pt.layers.test(O.layers)&&gl(pt,D,O,gt,St,bt)}}function gl(E,D,O,F,N,tt){E.onBeforeRender(x,D,O,F,N,tt),E.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(x,D,O,F,E,tt),N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=Be,N.needsUpdate=!0,x.renderBufferDirect(O,D,F,N,E,tt),N.side=kn,N.needsUpdate=!0,x.renderBufferDirect(O,D,F,N,E,tt),N.side=Ne):x.renderBufferDirect(O,D,F,N,E,tt),E.onAfterRender(x,D,O,F,N,tt)}function Qs(E,D,O){D.isScene!==!0&&(D=Bt);const F=Rt.get(E),N=g.state.lights,tt=g.state.shadowsArray,rt=N.state.version,pt=vt.getParameters(E,N.state,tt,D,O),gt=vt.getProgramCacheKey(pt);let St=F.programs;F.environment=E.isMeshStandardMaterial?D.environment:null,F.fog=D.fog,F.envMap=(E.isMeshStandardMaterial?U:S).get(E.envMap||F.environment),F.envMapRotation=F.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,St===void 0&&(E.addEventListener("dispose",zt),St=new Map,F.programs=St);let bt=St.get(gt);if(bt!==void 0){if(F.currentProgram===bt&&F.lightsStateVersion===rt)return vl(E,pt),bt}else pt.uniforms=vt.getUniforms(E),E.onBeforeCompile(pt,x),bt=vt.acquireProgram(pt,gt),St.set(gt,bt),F.uniforms=pt.uniforms;const xt=F.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(xt.clippingPlanes=Q.uniform),vl(E,pt),F.needsLights=qd(E),F.lightsStateVersion=rt,F.needsLights&&(xt.ambientLightColor.value=N.state.ambient,xt.lightProbe.value=N.state.probe,xt.directionalLights.value=N.state.directional,xt.directionalLightShadows.value=N.state.directionalShadow,xt.spotLights.value=N.state.spot,xt.spotLightShadows.value=N.state.spotShadow,xt.rectAreaLights.value=N.state.rectArea,xt.ltc_1.value=N.state.rectAreaLTC1,xt.ltc_2.value=N.state.rectAreaLTC2,xt.pointLights.value=N.state.point,xt.pointLightShadows.value=N.state.pointShadow,xt.hemisphereLights.value=N.state.hemi,xt.directionalShadowMap.value=N.state.directionalShadowMap,xt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xt.spotShadowMap.value=N.state.spotShadowMap,xt.spotLightMatrix.value=N.state.spotLightMatrix,xt.spotLightMap.value=N.state.spotLightMap,xt.pointShadowMap.value=N.state.pointShadowMap,xt.pointShadowMatrix.value=N.state.pointShadowMatrix),F.currentProgram=bt,F.uniformsList=null,bt}function _l(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=Wr.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function vl(E,D){const O=Rt.get(E);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function Yd(E,D,O,F,N){D.isScene!==!0&&(D=Bt),T.resetTextureUnits();const tt=D.fog,rt=F.isMeshStandardMaterial?D.environment:null,pt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:we,gt=(F.isMeshStandardMaterial?U:S).get(F.envMap||rt),St=F.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,bt=!!O.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),xt=!!O.morphAttributes.position,Kt=!!O.morphAttributes.normal,re=!!O.morphAttributes.color;let le=ni;F.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(le=x.toneMapping);const Xe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,jt=Xe!==void 0?Xe.length:0,yt=Rt.get(F),Ee=g.state.lights;if(X===!0&&(J===!0||E!==z)){const Qe=E===z&&F.id===I;Q.setState(F,E,Qe)}let qt=!1;F.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==Ee.state.version||yt.outputColorSpace!==pt||N.isBatchedMesh&&yt.batching===!1||!N.isBatchedMesh&&yt.batching===!0||N.isBatchedMesh&&yt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&yt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&yt.instancing===!1||!N.isInstancedMesh&&yt.instancing===!0||N.isSkinnedMesh&&yt.skinning===!1||!N.isSkinnedMesh&&yt.skinning===!0||N.isInstancedMesh&&yt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&yt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&yt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&yt.instancingMorph===!1&&N.morphTexture!==null||yt.envMap!==gt||F.fog===!0&&yt.fog!==tt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Q.numPlanes||yt.numIntersection!==Q.numIntersection)||yt.vertexAlphas!==St||yt.vertexTangents!==bt||yt.morphTargets!==xt||yt.morphNormals!==Kt||yt.morphColors!==re||yt.toneMapping!==le||yt.morphTargetsCount!==jt)&&(qt=!0):(qt=!0,yt.__version=F.version);let ln=yt.currentProgram;qt===!0&&(ln=Qs(F,D,N));let wi=!1,Ye=!1,Eo=!1;const he=ln.getUniforms(),Vn=yt.uniforms;if(wt.useProgram(ln.program)&&(wi=!0,Ye=!0,Eo=!0),F.id!==I&&(I=F.id,Ye=!0),wi||z!==E){Ht.reverseDepthBuffer?(mt.copy(E.projectionMatrix),np(mt),ip(mt),he.setValue(P,"projectionMatrix",mt)):he.setValue(P,"projectionMatrix",E.projectionMatrix),he.setValue(P,"viewMatrix",E.matrixWorldInverse);const Qe=he.map.cameraPosition;Qe!==void 0&&Qe.setValue(P,Pt.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&he.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&he.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Ye=!0,Eo=!0)}if(N.isSkinnedMesh){he.setOptional(P,N,"bindMatrix"),he.setOptional(P,N,"bindMatrixInverse");const Qe=N.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),he.setValue(P,"boneTexture",Qe.boneTexture,T))}N.isBatchedMesh&&(he.setOptional(P,N,"batchingTexture"),he.setValue(P,"batchingTexture",N._matricesTexture,T),he.setOptional(P,N,"batchingIdTexture"),he.setValue(P,"batchingIdTexture",N._indirectTexture,T),he.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(P,"batchingColorTexture",N._colorsTexture,T));const bo=O.morphAttributes;if((bo.position!==void 0||bo.normal!==void 0||bo.color!==void 0)&&At.update(N,O,ln),(Ye||yt.receiveShadow!==N.receiveShadow)&&(yt.receiveShadow=N.receiveShadow,he.setValue(P,"receiveShadow",N.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Vn.envMap.value=gt,Vn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&D.environment!==null&&(Vn.envMapIntensity.value=D.environmentIntensity),Ye&&(he.setValue(P,"toneMappingExposure",x.toneMappingExposure),yt.needsLights&&jd(Vn,Eo),tt&&F.fog===!0&&it.refreshFogUniforms(Vn,tt),it.refreshMaterialUniforms(Vn,F,K,H,g.state.transmissionRenderTarget[E.id]),Wr.upload(P,_l(yt),Vn,T)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Wr.upload(P,_l(yt),Vn,T),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&he.setValue(P,"center",N.center),he.setValue(P,"modelViewMatrix",N.modelViewMatrix),he.setValue(P,"normalMatrix",N.normalMatrix),he.setValue(P,"modelMatrix",N.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Qe=F.uniformsGroups;for(let wo=0,$d=Qe.length;wo<$d;wo++){const xl=Qe[wo];L.update(xl,ln),L.bind(xl,ln)}}return ln}function jd(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function qd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,D,O){Rt.get(E.texture).__webglTexture=D,Rt.get(E.depthTexture).__webglTexture=O;const F=Rt.get(E);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=O===void 0,F.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,D){const O=Rt.get(E);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,O=0){w=E,C=D,A=O;let F=!0,N=null,tt=!1,rt=!1;if(E){const gt=Rt.get(E);if(gt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(P.FRAMEBUFFER,null),F=!1;else if(gt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(gt.__hasExternalTextures)T.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const xt=E.depthTexture;if(gt.__boundDepthTexture!==xt){if(xt!==null&&Rt.has(xt)&&(E.width!==xt.image.width||E.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(rt=!0);const bt=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(bt[D])?N=bt[D][O]:N=bt[D],tt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?N=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(bt)?N=bt[O]:N=bt,v.copy(E.viewport),b.copy(E.scissor),B=E.scissorTest}else v.copy(lt).multiplyScalar(K).floor(),b.copy(_t).multiplyScalar(K).floor(),B=Wt;if(wt.bindFramebuffer(P.FRAMEBUFFER,N)&&F&&wt.drawBuffers(E,N),wt.viewport(v),wt.scissor(b),wt.setScissorTest(B),tt){const gt=Rt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,gt.__webglTexture,O)}else if(rt){const gt=Rt.get(E.texture),St=D||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.__webglTexture,O||0,St)}I=-1},this.readRenderTargetPixels=function(E,D,O,F,N,tt,rt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&rt!==void 0&&(pt=pt[rt]),pt){wt.bindFramebuffer(P.FRAMEBUFFER,pt);try{const gt=E.texture,St=gt.format,bt=gt.type;if(!Ht.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-F&&O>=0&&O<=E.height-N&&P.readPixels(D,O,F,N,It.convert(St),It.convert(bt),tt)}finally{const gt=w!==null?Rt.get(w).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(E,D,O,F,N,tt,rt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&rt!==void 0&&(pt=pt[rt]),pt){const gt=E.texture,St=gt.format,bt=gt.type;if(!Ht.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=E.width-F&&O>=0&&O<=E.height-N){wt.bindFramebuffer(P.FRAMEBUFFER,pt);const xt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,xt),P.bufferData(P.PIXEL_PACK_BUFFER,tt.byteLength,P.STREAM_READ),P.readPixels(D,O,F,N,It.convert(St),It.convert(bt),0);const Kt=w!==null?Rt.get(w).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,Kt);const re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ep(P,re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,xt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,tt),P.deleteBuffer(xt),P.deleteSync(re),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,D=null,O=0){E.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,E=arguments[1]);const F=Math.pow(2,-O),N=Math.floor(E.image.width*F),tt=Math.floor(E.image.height*F),rt=D!==null?D.x:0,pt=D!==null?D.y:0;T.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,O,0,0,rt,pt,N,tt),wt.unbindTexture()},this.copyTextureToTexture=function(E,D,O=null,F=null,N=0){E.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1],D=arguments[2],N=arguments[3]||0,O=null);let tt,rt,pt,gt,St,bt;O!==null?(tt=O.max.x-O.min.x,rt=O.max.y-O.min.y,pt=O.min.x,gt=O.min.y):(tt=E.image.width,rt=E.image.height,pt=0,gt=0),F!==null?(St=F.x,bt=F.y):(St=0,bt=0);const xt=It.convert(D.format),Kt=It.convert(D.type);T.setTexture2D(D,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);const re=P.getParameter(P.UNPACK_ROW_LENGTH),le=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xe=P.getParameter(P.UNPACK_SKIP_PIXELS),jt=P.getParameter(P.UNPACK_SKIP_ROWS),yt=P.getParameter(P.UNPACK_SKIP_IMAGES),Ee=E.isCompressedTexture?E.mipmaps[N]:E.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ee.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,gt),E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,N,St,bt,tt,rt,xt,Kt,Ee.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,N,St,bt,Ee.width,Ee.height,xt,Ee.data):P.texSubImage2D(P.TEXTURE_2D,N,St,bt,tt,rt,xt,Kt,Ee),P.pixelStorei(P.UNPACK_ROW_LENGTH,re),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,le),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),P.pixelStorei(P.UNPACK_SKIP_ROWS,jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,yt),N===0&&D.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,D,O=null,F=null,N=0){E.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,F=arguments[1]||null,E=arguments[2],D=arguments[3],N=arguments[4]||0);let tt,rt,pt,gt,St,bt,xt,Kt,re;const le=E.isCompressedTexture?E.mipmaps[N]:E.image;O!==null?(tt=O.max.x-O.min.x,rt=O.max.y-O.min.y,pt=O.max.z-O.min.z,gt=O.min.x,St=O.min.y,bt=O.min.z):(tt=le.width,rt=le.height,pt=le.depth,gt=0,St=0,bt=0),F!==null?(xt=F.x,Kt=F.y,re=F.z):(xt=0,Kt=0,re=0);const Xe=It.convert(D.format),jt=It.convert(D.type);let yt;if(D.isData3DTexture)T.setTexture3D(D,0),yt=P.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)T.setTexture2DArray(D,0),yt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);const Ee=P.getParameter(P.UNPACK_ROW_LENGTH),qt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ln=P.getParameter(P.UNPACK_SKIP_PIXELS),wi=P.getParameter(P.UNPACK_SKIP_ROWS),Ye=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,le.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,le.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,St),P.pixelStorei(P.UNPACK_SKIP_IMAGES,bt),E.isDataTexture||E.isData3DTexture?P.texSubImage3D(yt,N,xt,Kt,re,tt,rt,pt,Xe,jt,le.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(yt,N,xt,Kt,re,tt,rt,pt,Xe,le.data):P.texSubImage3D(yt,N,xt,Kt,re,tt,rt,pt,Xe,jt,le),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ln),P.pixelStorei(P.UNPACK_SKIP_ROWS,wi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ye),N===0&&D.generateMipmaps&&P.generateMipmap(yt),wt.unbindTexture()},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){C=0,A=0,w=null,wt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Oc?"display-p3":"srgb",e.unpackColorSpace=Gt.workingColorSpace===fo?"display-p3":"srgb"}}class Vc extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new R;class Ws{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ws(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mo extends gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const Ms=new R,Hi=new R,Vi=new R,Gi=new et,Ss=new et,qh=new Ct,yr=new R,Es=new R,Mr=new R,gu=new et,ea=new et,_u=new et;class Gc extends ae{constructor(t=new mo){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jh(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Ws(n,3,0,!1)),zi.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),qh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Vi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Sr(yr.set(-.5,-.5,0),Vi,o,Hi,i,r),Sr(Es.set(.5,-.5,0),Vi,o,Hi,i,r),Sr(Mr.set(.5,.5,0),Vi,o,Hi,i,r),gu.set(0,0),ea.set(1,0),_u.set(1,1);let a=t.ray.intersectTriangle(yr,Es,Mr,!1,Ms);if(a===null&&(Sr(Es.set(-.5,.5,0),Vi,o,Hi,i,r),ea.set(0,1),a=t.ray.intersectTriangle(yr,Mr,Es,!1,Ms),a===null))return;const c=t.ray.origin.distanceTo(Ms);c<t.near||c>t.far||e.push({distance:c,point:Ms.clone(),uv:rn.getInterpolation(Ms,yr,Es,Mr,gu,ea,_u,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sr(s,t,e,n,i,r){Gi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ss.x=r*Gi.x-i*Gi.y,Ss.y=i*Gi.x+r*Gi.y):Ss.copy(Gi),s.copy(t),s.x+=Ss.x,s.y+=Ss.y,s.applyMatrix4(qh)}const vu=new R,xu=new Yt,yu=new Yt,fv=new R,Mu=new Ct,Er=new R,na=new yn,Su=new Ct,ia=new hs;class pv extends Lt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=El,this.bindMatrix=new Ct,this.bindMatrixInverse=new Ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pe),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Er),this.boundingBox.expandByPoint(Er)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Er),this.boundingSphere.expandByPoint(Er)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),t.ray.intersectsSphere(na)!==!1&&(Su.copy(i).invert(),ia.copy(t.ray).applyMatrix4(Su),!(this.boundingBox!==null&&ia.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ia)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Yt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===El?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;xu.fromBufferAttribute(i.attributes.skinIndex,t),yu.fromBufferAttribute(i.attributes.skinWeight,t),vu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=yu.getComponent(r);if(o!==0){const a=xu.getComponent(r);Mu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(fv.copy(vu).applyMatrix4(Mu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class $h extends ae{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Kh extends _e{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Ue,u=Ue,d,h){super(null,o,a,c,l,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Eu=new Ct,mv=new Ct;class Wc{constructor(t=[],e=[]){this.uuid=mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ct)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ct;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:mv;Eu.multiplyMatrices(a,e[r]),Eu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Wc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Kh(e,t,t,on,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new $h),this.bones.push(o),this.boneInverses.push(new Ct().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class fc extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new Ct,bu=new Ct,br=[],wu=new Pe,gv=new Ct,bs=new Lt,ws=new yn;class _v extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),wu.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(wu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),ws.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wi),bu.multiplyMatrices(n,Wi),bs.matrixWorld=bu,bs.raycast(t,br);for(let o=0,a=br.length;o<a;o++){const c=br[o];c.instanceId=r,c.object=this,e.push(c)}br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kh(new Float32Array(i*this.count),i,this.count,Lc,pn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xc extends gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const to=new R,eo=new R,Tu=new Ct,Ts=new hs,wr=new yn,sa=new R,Au=new R;class Yc extends ae{constructor(t=new ye,e=new Xc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)to.fromBufferAttribute(e,i-1),eo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=to.distanceTo(eo);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;Tu.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(Tu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=u.getX(_),M=u.getX(_+1),x=Tr(this,t,Ts,c,p,M);x&&e.push(x)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(f),p=Tr(this,t,Ts,c,_,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=Tr(this,t,Ts,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Tr(this,t,Ts,c,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(to.fromBufferAttribute(o,i),eo.fromBufferAttribute(o,r),e.distanceSqToSegment(to,eo,sa,Au)>n)return;sa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(sa);if(!(c<t.near||c>t.far))return{distance:c,point:Au.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Ru=new R,Cu=new R;class Zh extends Yc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ru.fromBufferAttribute(e,i),Cu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ru.distanceTo(Cu);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vv extends Yc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Jh extends gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Pu=new Ct,pc=new hs,Ar=new yn,Rr=new R;class xv extends ae{constructor(t=new ye,e=new Jh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;Pu.copy(i).invert(),pc.copy(t.ray).applyMatrix4(Pu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=h,_=f;m<_;m++){const g=l.getX(m);Rr.fromBufferAttribute(d,g),Iu(Rr,g,c,i,t,e,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,_=f;m<_;m++)Rr.fromBufferAttribute(d,m),Iu(Rr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Iu(s,t,e,n,i,r,o){const a=pc.distanceSqToPoint(s);if(a<e){const c=new R;pc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class bi extends _e{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new et:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,i=[],r=[],o=[],a=new R,c=new Ct;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(pe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(pe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qh extends Hn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yv extends Qh{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Cr=new R,ra=new jc,oa=new jc,aa=new jc;class td extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Cr.subVectors(i[0],i[1]).add(i[0]),l=Cr);const d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Cr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Cr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ra.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,m,_,g),oa.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,m,_,g),aa.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(ra.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),oa.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),aa.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(ra.calc(c),oa.calc(c),aa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lu(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Mv(s,t){const e=1-s;return e*e*t}function Sv(s,t){return 2*(1-s)*s*t}function Ev(s,t){return s*s*t}function Os(s,t,e,n){return Mv(s,t)+Sv(s,e)+Ev(s,n)}function bv(s,t){const e=1-s;return e*e*e*t}function wv(s,t){const e=1-s;return 3*e*e*s*t}function Tv(s,t){return 3*(1-s)*s*s*t}function Av(s,t){return s*s*s*t}function Fs(s,t,e,n,i){return bv(s,t)+wv(s,e)+Tv(s,n)+Av(s,i)}class Rv extends Hn{constructor(t=new et,e=new et,n=new et,i=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new et){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,i.x,r.x,o.x,a.x),Fs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cv extends Hn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,i.x,r.x,o.x,a.x),Fs(t,i.y,r.y,o.y,a.y),Fs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pv extends Hn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iv extends Hn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lv extends Hn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,i.x,r.x,o.x),Os(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends Hn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,i.x,r.x,o.x),Os(t,i.y,r.y,o.y),Os(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dv extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Lu(a,c.x,l.x,u.x,d.x),Lu(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new et().fromArray(i))}return this}}var Nv=Object.freeze({__proto__:null,ArcCurve:yv,CatmullRomCurve3:td,CubicBezierCurve:Rv,CubicBezierCurve3:Cv,EllipseCurve:Qh,LineCurve:Pv,LineCurve3:Iv,QuadraticBezierCurve:Lv,QuadraticBezierCurve3:ed,SplineCurve:Dv});class qc extends ye{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=pe(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,d=new R,h=new et,f=new R,m=new R,_=new R;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=e;M++){const x=n+M*u*i,y=Math.sin(x),C=Math.cos(x);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*y,d.y=t[A].y,d.z=t[A].x*C,o.push(d.x,d.y,d.z),h.x=M/e,h.y=A/(t.length-1),a.push(h.x,h.y);const w=c[3*A+0]*y,I=c[3*A+1],z=c[3*A+0]*C;l.push(w,I,z)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const y=x+M*t.length,C=y,A=y+t.length,w=y+t.length+1,I=y+1;r.push(C,A,I),r.push(w,I,A)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qc(t.points,t.segments,t.phiStart,t.phiLength)}}class go extends ye{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],d=[],h=[],f=[];let m=0;const _=[],g=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function M(){const y=new R,C=new R;let A=0;const w=(e-t)/n;for(let I=0;I<=r;I++){const z=[],v=I/r,b=v*(e-t)+t;for(let B=0;B<=i;B++){const k=B/i,W=k*c+a,$=Math.sin(W),H=Math.cos(W);C.x=b*$,C.y=-v*n+g,C.z=b*H,d.push(C.x,C.y,C.z),y.set($,w,H).normalize(),h.push(y.x,y.y,y.z),f.push(k,1-v),z.push(m++)}_.push(z)}for(let I=0;I<i;I++)for(let z=0;z<r;z++){const v=_[z][I],b=_[z+1][I],B=_[z+1][I+1],k=_[z][I+1];t>0&&(u.push(v,b,k),A+=3),e>0&&(u.push(b,B,k),A+=3)}l.addGroup(p,A,0),p+=A}function x(y){const C=m,A=new et,w=new R;let I=0;const z=y===!0?t:e,v=y===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,g*v,0),h.push(0,v,0),f.push(.5,.5),m++;const b=m;for(let B=0;B<=i;B++){const W=B/i*c+a,$=Math.cos(W),H=Math.sin(W);w.x=z*H,w.y=g*v,w.z=z*$,d.push(w.x,w.y,w.z),h.push(0,v,0),A.x=$*.5+.5,A.y=H*.5*v+.5,f.push(A.x,A.y),m++}for(let B=0;B<i;B++){const k=C+B,W=b+B;y===!0?u.push(W,W+1,k):u.push(W+1,W,k),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $c extends ye{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let d=t;const h=(e-t)/i,f=new R,m=new et;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}d+=h}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const M=p+g,x=M,y=M+n+1,C=M+n+2,A=M+1;a.push(x,y,A),a.push(y,C,A)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _o extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new R,h=new R,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){const A=C/e;d.x=-t*Math.cos(i+A*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(i+A*r)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(A+y,1-x),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=u[p][M+1],y=u[p][M],C=u[p+1][M],A=u[p+1][M+1];(p!==0||o>0)&&f.push(x,y,A),(p!==n-1||c<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kc extends ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new R,d=new R,h=new R;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const _=m/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,M=(i+1)*f+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class no extends ye{constructor(t=new ed(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,c=new R,l=new et;let u=new R;const d=[],h=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function _(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),M(),p()}function g(x){u=t.getPointAt(x/e,u);const y=o.normals[x],C=o.binormals[x];for(let A=0;A<=i;A++){const w=A/i*Math.PI*2,I=Math.sin(w),z=-Math.cos(w);c.x=z*y.x+I*C.x,c.y=z*y.y+I*C.y,c.z=z*y.z+I*C.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){const C=(i+1)*(x-1)+(y-1),A=(i+1)*x+(y-1),w=(i+1)*x+y,I=(i+1)*(x-1)+y;m.push(C,A,I),m.push(A,w,I)}}function M(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)l.x=x/e,l.y=y/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new no(new Nv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ke extends gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sn extends ke{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Pr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Uv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ov(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Du(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function nd(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class $s{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Fv extends $s{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=t,a=2*e-n;break;case Tl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=t,c=2*n-e;break;case Tl:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-h*g+2*h*_-h*m,M=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*m+1,x=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+M*o[l+C]+x*o[c+C]+y*o[d+C];return r}}class Bv extends $s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}}class kv extends $s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class En{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fv(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case Vs:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Uv(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===To,r=t.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{const d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){const _=e[d+m];if(_!==e[h+m]||_!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Vs;class fs extends En{constructor(t,e,n){super(t,e,n)}}fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Hs;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;class id extends En{}id.prototype.ValueTypeName="color";class cs extends En{}cs.prototype.ValueTypeName="number";class zv extends $s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let u=l+a;l!==u;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,c);return r}}class ls extends En{InterpolantFactoryMethodLinear(t){return new zv(this.times,this.values,this.getValueSize(),t)}}ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;class ps extends En{constructor(t,e,n){super(t,e,n)}}ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Hs;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends En{}us.prototype.ValueTypeName="vector";class Hv{constructor(t="",e=-1,n=[],i=Tf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Gv(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Ov(c);c=Du(c,1,u),l=Du(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new cs(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],u=l.name.match(r);if(u&&u.length>1){const d=u[1];let h=i[d];h||(i[d]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,h,f,m,_){if(f.length!==0){const g=[],p=[];nd(f,g,p,m),g.length!==0&&_.push(new d(h,g,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let d=0;d<l.length;d++){const h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let m;for(m=0;m<h.length;m++)if(h[m].morphTargets)for(let _=0;_<h[m].morphTargets.length;_++)f[h[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let M=0;M!==h[m].morphTargets.length;++M){const x=h[m];g.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new cs(".morphTargetInfluence["+_+"]",g,p))}c=f.length*o}else{const f=".bones["+e[d].name+"]";n(us,f+".position",h,"pos",i),n(ls,f+".quaternion",h,"rot",i),n(us,f+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Vv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return id;case"quaternion":return ls;case"bool":case"boolean":return fs;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Gv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Vv(s.type);if(s.times===void 0){const e=[],n=[];nd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const ti={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Wv{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}}const Xv=new Wv;class ms{constructor(t){this.manager=t!==void 0?t:Xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pn={};class Yv extends Error{constructor(t,e){super(t),this.response=e}}class sd extends ms{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=ti.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Pn[t]!==void 0){Pn[t].push({onLoad:e,onProgress:n,onError:i});return}Pn[t]=[],Pn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Pn[t],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){M();function M(){d.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;const C=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let A=0,w=u.length;A<w;A++){const I=u[A];I.onProgress&&I.onProgress(C)}p.enqueue(y),M()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Yv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{ti.add(t,l);const u=Pn[t];delete Pn[t];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=Pn[t];if(u===void 0)throw this.manager.itemError(t),l;delete Pn[t];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class jv extends ms{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ti.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Gs("img");function c(){u(),ti.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),i&&i(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class qv extends ms{constructor(t){super(t)}load(t,e,n,i){const r=new _e,o=new jv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class vo extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rd extends vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ca=new Ct,Nu=new R,Uu=new R;class Zc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class $v extends Zc{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=os*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Kv extends vo{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $v}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ou=new Ct,As=new R,la=new R;class Zv extends Zc{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),la.copy(n.position),la.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(la),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),Ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou)}}class Xs extends vo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Jv extends Zc{constructor(){super(new zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class io extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new Jv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Qv extends ms{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ti.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ti.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),ti.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});ti.add(t,c),r.manager.itemStart(t)}}const Jc="\\[\\]\\.:\\/",tx=new RegExp("["+Jc+"]","g"),Qc="[^"+Jc+"]",ex="[^"+Jc.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",Qc),ix=/(WCOD+)?/.source.replace("WCOD",ex),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),ox=new RegExp("^"+nx+ix+sx+rx+"$"),ax=["material","materials","bones","map"];class cx{constructor(t,e,n){const i=n||Jt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Jt{constructor(t,e,n){this.path=e,this.parsedPath=n||Jt.parseTrackName(e),this.node=Jt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Jt.Composite(t,e,n):new Jt(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(t){const e=ox.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Jt.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Jt.Composite=cx;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Fu=new Ct;class lx{constructor(t,e,n=0,i=1/0){this.ray=new hs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(t,e=!0,n=[]){return mc(t,this,n,e),n.sort(Bu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)mc(t[i],this,n,e);return n.sort(Bu),n}}function Bu(s,t){return s.distance-t.distance}function mc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)mc(r[o],t,e,!0)}}class gc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ux extends Zh{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ye;r.setIndex(new Ce(n,1)),r.setAttribute("position",new Qt(i,3)),super(r,new Xc({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class hx extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);function ku(s,t){if(t===Af)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===lc||t===Rh){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===lc)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class od extends ms{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new gx(e)}),this.register(function(e){return new _x(e)}),this.register(function(e){return new Tx(e)}),this.register(function(e){return new Ax(e)}),this.register(function(e){return new Rx(e)}),this.register(function(e){return new xx(e)}),this.register(function(e){return new yx(e)}),this.register(function(e){return new Mx(e)}),this.register(function(e){return new Sx(e)}),this.register(function(e){return new mx(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new vx(e)}),this.register(function(e){return new wx(e)}),this.register(function(e){return new bx(e)}),this.register(function(e){return new fx(e)}),this.register(function(e){return new Cx(e)}),this.register(function(e){return new Px(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Bs.extractUrlBase(t);o=Bs.resolveURL(l,this.path)}else o=Bs.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new sd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(u){e(u),r.manager.itemEnd(t)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===ad){try{o[Ut.KHR_BINARY_GLTF]=new Ix(t)}catch(d){i&&i(d);return}r=JSON.parse(o[Ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Wx(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case Ut.KHR_MATERIALS_UNLIT:o[d]=new px;break;case Ut.KHR_DRACO_MESH_COMPRESSION:o[d]=new Lx(r,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:o[d]=new Dx;break;case Ut.KHR_MESH_QUANTIZATION:o[d]=new Nx;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function dx(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fx{constructor(t){this.parser=t,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const u=new Mt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],we);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new io(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xs(u),l.distance=d;break;case"spot":l=new Kv(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Dn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class px{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Se}extendParams(t,e,n){const i=[];t.color=new Mt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],we),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,ce))}return Promise.all(i)}}class mx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class gx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new et(a,a)}return Promise.all(r)}}class _x{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class vx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class xx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Mt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],we)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ce)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class yx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Mx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Mt().setRGB(a[0],a[1],a[2],we),Promise.all(r)}}class Sx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Ex{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Mt().setRGB(a[0],a[1],a[2],we),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ce)),Promise.all(r)}}class bx{constructor(t){this.parser=t,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class wx{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Tx{constructor(t){this.parser=t,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class Ax{constructor(t){this.parser=t,this.name=Ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Rx{constructor(t){this.parser=t,this.name=Ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Cx{constructor(t){this.name=Ut.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,i.mode,i.filter),f})})}else return null}}class Px{constructor(t){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==sn.TRIANGLES&&l.mode!==sn.TRIANGLE_STRIP&&l.mode!==sn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(const m of d){const _=new Ct,g=new R,p=new _n,M=new R(1,1,1),x=new _v(m.geometry,m.material,h);for(let y=0;y<h;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,_.compose(g,p,M));for(const y in c)if(y==="_COLOR_0"){const C=c[y];x.instanceColor=new fc(C.array,C.itemSize,C.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);ae.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const ad="glTF",Rs=12,zu={JSON:1313821514,BIN:5130562};class Ix{constructor(t){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Rs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ad)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Rs,r=new DataView(t,Rs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===zu.JSON){const l=new Uint8Array(t,Rs+o,a);this.content=n.decode(l)}else if(c===zu.BIN){const l=Rs+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Lx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const d=_c[u]||u.toLowerCase();a[d]=o[u]}for(const u in t.attributes){const d=_c[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[t.attributes[u]],f=Ji[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(f){for(const m in f.attributes){const _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}d(f)},a,l,we,h)})})}}class Dx{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Nx{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}}class cd extends $s{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-e,d=(n-e)/u,h=d*d,f=h*d,m=t*l,_=m-l,g=-2*f+3*h,p=f-h,M=1-g,x=p-h+d;for(let y=0;y!==a;y++){const C=o[_+y+a],A=o[_+y+c]*u,w=o[m+y+a],I=o[m+y]*u;r[y]=M*C+x*A+g*w+p*I}return r}}const Ux=new _n;class Ox extends cd{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return Ux.fromArray(r).normalize().toArray(r),r}}const sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hu={9728:Ue,9729:Ze,9984:vh,9985:Fr,9986:Ps,9987:Fn},Vu={33071:Qn,33648:qr,10497:is},ua={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_c={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$n={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fx={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Hs},ha={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ke({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),s.DefaultMaterial}function hi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Dn(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function kx(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,u=t.length;l<u;l++){const d=t[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=t.length;l<u;l++){const d=t[l];if(n){const h=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):s.attributes.position;o.push(h)}if(i){const h=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],d=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function zx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hx(s){let t;const e=s.extensions&&s.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+da(e.attributes):t=s.indices+":"+da(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+da(s.targets[n]);return t}function da(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function vc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const Gx=new Ct;class Wx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new dx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new qv(this.options.manager):this.textureLoader=new Qv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hi(r,a,i),Dn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Bs.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ua[i.type],a=Ji[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ce(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ua[i.type],l=Ji[i.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==d){const p=Math.floor(h/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=e.cache.get(M);x||(_=new l(a,p*f,i.count*f/u),x=new jh(_,f/u),e.cache.add(M,x)),g=new Ws(x,c,h%f/u,m)}else a===null?_=new l(i.count*c):_=new l(a,h,i.count*c),g=new Ce(_,c,m);if(i.sparse!==void 0){const p=ua.SCALAR,M=Ji[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,C=new M(o[1],x,i.sparse.count*p),A=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new Ce(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,I=C.length;w<I;w++){const z=C[w];if(g.setX(z,A[w*c]),c>=2&&g.setY(z,A[w*c+1]),c>=3&&g.setZ(z,A[w*c+2]),c>=4&&g.setW(z,A[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Hu[h.magFilter]||Ze,u.minFilter=Hu[h.minFilter]||Fn,u.wrapS=Vu[h.wrapS]||is,u.wrapT=Vu[h.wrapT]||is,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const h=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let m=h;e.isImageBitmapLoader===!0&&(m=function(_){const g=new _e(_);g.needsUpdate=!0,h(g)}),e.load(Bs.resolveURL(d,r.path),m,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Dn(d,o),d.userData.mimeType=o.mimeType||Vx(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ut.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Jh,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Xc,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ke}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},c=r.extensions||{},l=[];if(c[Ut.KHR_MATERIALS_UNLIT]){const d=i[Ut.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,e))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new Mt(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],we),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",d.baseColorTexture,ce)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ne);const u=r.alphaMode||ha.OPAQUE;if(u===ha.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ha.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Se&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new et(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Se&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Se){const d=r.emissiveFactor;a.emissive=new Mt().setRGB(d[0],d[1],d[2],we)}return r.emissiveTexture!==void 0&&o!==Se&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,ce)),Promise.all(l).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Dn(d,r),e.associations.set(d,{materials:t}),r.extensions&&hi(i,d,r),d})}createUniqueName(t){const e=Jt.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Gu(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],u=Hx(l),d=i[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[Ut.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Gu(new ye,l,e),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?Bx(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,m=u.length;f<m;f++){const _=u[f],g=o[f];let p;const M=l[f];if(g.mode===sn.TRIANGLES||g.mode===sn.TRIANGLE_STRIP||g.mode===sn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new pv(_,M):new Lt(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===sn.TRIANGLE_STRIP?p.geometry=ku(p.geometry,Rh):g.mode===sn.TRIANGLE_FAN&&(p.geometry=ku(p.geometry,lc));else if(g.mode===sn.LINES)p=new Zh(_,M);else if(g.mode===sn.LINE_STRIP)p=new Yc(_,M);else if(g.mode===sn.LINE_LOOP)p=new vv(_,M);else if(g.mode===sn.POINTS)p=new xv(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&zx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Dn(p,r),g.extensions&&hi(i,p,g),e.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return r.extensions&&hi(i,d[0],r),d[0];const h=new Oe;r.extensions&&hi(i,h,r),e.associations.set(h,{meshes:t});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Re(Qr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new zc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Dn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const d=o[l];if(d){a.push(d);const h=new Ct;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Wc(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){const f=i.channels[d],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],m=d[2],_=d[3],g=d[4],p=[];for(let M=0,x=h.length;M<x;M++){const y=h[M],C=f[M],A=m[M],w=_[M],I=g[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const z=n._createAnimationTracks(y,C,A,w,I);if(z)for(let v=0;v<z.length;v++)p.push(z[v])}return new Hv(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Gx)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new $h:l.length>1?u=new Oe:l.length===1?u=l[0]:u=new ae,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Dn(u,r),r.extensions&&hi(n,u,r),r.matrix!==void 0){const d=new Ct;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Oe;n.name&&(r.name=i.createUniqueName(n.name)),Dn(r,n),n.extensions&&hi(e,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);const l=u=>{const d=new Map;for(const[h,f]of i.associations)(h instanceof gn||h instanceof _e)&&d.set(h,f);return u.traverse(h=>{const f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,c=[];$n[r.path]===$n.weights?t.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch($n[r.path]){case $n.weights:l=cs;break;case $n.rotation:l=ls;break;case $n.position:case $n.scale:l=us;break;default:switch(n.itemSize){case 1:l=cs;break;case 2:case 3:default:l=us;break}break}const u=i.interpolation!==void 0?Fx[i.interpolation]:Vs,d=this._getArrayFromAccessor(n);for(let h=0,f=c.length;h<f;h++){const m=new l(c[h]+"."+$n[r.path],e.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=vc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ls?Ox:cd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Xx(s,t,e){const n=t.attributes,i=new Pe;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),a.normalized){const u=vc(Ji[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new R,c=new R;for(let l=0,u=r.length;l<u;l++){const d=r[l];if(d.POSITION!==void 0){const h=e.json.accessors[d.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){const _=vc(Ji[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new yn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Gu(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=_c[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return Gt.workingColorSpace!==we&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Gt.workingColorSpace}" not supported.`),Dn(s,t),Xx(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?kx(s,t.targets,e):s})}const Wu={type:"change"},tl={type:"start"},ld={type:"end"},Ir=new hs,Xu=new Un,Yx=Math.cos(70*Qr.DEG2RAD),me=new R,Ve=2*Math.PI,ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fa=1e-6;class jx extends hx{constructor(t,e=null){super(t,e),this.state=ee.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new _n,this._lastTargetPosition=new R,this._quat=new _n().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gc,this._sphericalDelta=new gc,this._scale=1,this._panOffset=new R,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new R,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$x.bind(this),this._onPointerDown=qx.bind(this),this._onPointerUp=Kx.bind(this),this._onContextMenu=iy.bind(this),this._onMouseWheel=Qx.bind(this),this._onKeyDown=ty.bind(this),this._onTouchStart=ey.bind(this),this._onTouchMove=ny.bind(this),this._onMouseDown=Zx.bind(this),this._onMouseMove=Jx.bind(this),this._interceptControlDown=sy.bind(this),this._interceptControlUp=ry.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=ee.NONE}update(t=null){const e=this.object.position;me.copy(e).sub(this.target),me.applyQuaternion(this._quat),this._spherical.setFromVector3(me),this.autoRotate&&this.state===ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ve:n>Math.PI&&(n-=Ve),i<-Math.PI?i+=Ve:i>Math.PI&&(i-=Ve),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(me.setFromSpherical(this._spherical),me.applyQuaternion(this._quatInverse),e.copy(this.target).add(me),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=me.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=me.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ir.origin.copy(this.object.position),Ir.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ir.direction))<Yx?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ir.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fa||this._lastTargetPosition.distanceToSquared(this.target)>fa?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ve/60*this.autoRotateSpeed*t:Ve/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){me.setFromMatrixColumn(e,0),me.multiplyScalar(-t),this._panOffset.add(me)}_panUp(t,e){this.screenSpacePanning===!0?me.setFromMatrixColumn(e,1):(me.setFromMatrixColumn(e,0),me.crossVectors(this.object.up,me)),me.multiplyScalar(t),this._panOffset.add(me)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;me.copy(i).sub(this.target);let r=me.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function qx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function $x(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Kx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ld),this.state=ee.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zx(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ee.DOLLY;break;case $i.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ee.ROTATE}break;case $i.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ee.PAN}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(tl)}function Jx(s){switch(this.state){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Qx(s){this.enabled===!1||this.enableZoom===!1||this.state!==ee.NONE||(s.preventDefault(),this.dispatchEvent(tl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ld))}function ty(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function ey(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ee.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ee.TOUCH_PAN;break;default:this.state=ee.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ee.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ee.TOUCH_DOLLY_ROTATE;break;default:this.state=ee.NONE}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(tl)}function ny(s){switch(this._trackPointer(s),this.state){case ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ee.NONE}}function iy(s){this.enabled!==!1&&s.preventDefault()}function sy(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ry(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class oy extends Vc{constructor(){super();const t=new Ei;t.deleteAttribute("uv");const e=new ke({side:Be}),n=new ke,i=new Xs(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Lt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Lt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Lt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Lt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const u=new Lt(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const d=new Lt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const h=new Lt(t,Xi(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new Lt(t,Xi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new Lt(t,Xi(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const _=new Lt(t,Xi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const g=new Lt(t,Xi(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new Lt(t,Xi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Xi(s){const t=new Se;return t.color.setScalar(s),t}const el="plweb2:phy-engine-web:v1",Ks=window.parent!==window&&new URLSearchParams(location.search).get("portal")==="1",so=new Map,ay=location.protocol==="file:"?"*":location.origin,cy=new Set(["bootstrap","catalog","scene","engine-js","wasm","editor-ready"]),ly=new Set(["component"]),ud=new Set(["loading","ready","failed"]);let uy=0,xo=0,cn=0,nl=!0,ge={scope:"startup",stage:"bootstrap",state:"loading",generation:cn,revision:xo},mi=null;function Je(s,t={}){Ks&&nl&&window.parent.postMessage({channel:el,type:s,...t},ay)}function hd(s){return Ks&&nl&&s.origin===location.origin&&s.source===window.parent}function hy(s,t){const e=s?.status??s?.statusCode??s?.response?.status,n=typeof e=="number"||typeof e=="string"&&/^\d{3}$/.test(e)?Number(e):NaN;if(Number.isInteger(n)&&n>=100&&n<=599)return n;const i=String(t||"").match(/\bHTTP(?:\/\d(?:\.\d)?)?(?:\s+status)?(?:\s+code)?\s+([45]\d{2})\b/i);return i?Number(i[1]):void 0}function dd(s){const t=s instanceof Error?s.message:String(s??""),e=hy(s,t);let n="unknown";return e!==void 0?n="http":/mime|content[- ]?type|module script|unsupported media/i.test(t)?n="mime":/json|parse|syntax|unexpected token/i.test(t)?n="parse":/network|fetch|load failed|failed to load|err_[a-z_]+/i.test(t)?n="network":/wasm|webassembly|compile|instantiate|abort/i.test(t)&&(n="runtime"),e===void 0?{category:n}:{category:n,status:e}}function dy(){return cn+=1,mi=null,ge={scope:"startup",stage:"bootstrap",state:"loading",generation:cn,revision:++xo},Je("editor:progress",ge),cn}function fy(){return cn}function an(s,t,e,n=cn){if(n!==cn||ge.state==="failed"||ge.stage==="editor-ready"&&ge.state==="ready")return null;const i=cy.has(s)?s:"bootstrap",r=ud.has(t)?t:"failed",o={scope:"startup",stage:i,state:r,generation:cn,revision:++xo};return r==="failed"&&(o.error=dd(e),o.error.category==="unknown"&&i==="editor-ready"&&(o.error.category="runtime")),ge=o,Je("editor:progress",o),o}function pa(s,t,e,n=cn){if(!ly.has(s)||n!==cn)return null;const i=ud.has(t)?t:"failed",r={scope:"resource",stage:s,state:i,generation:n,revision:++xo};return i==="failed"&&(r.error=dd(e)),mi=r,Je("editor:progress",r),r}function ro(s,t,e=cn){const n=an(s,"failed",t,e);if(!n)return null;const i=n.error.status===void 0?`Editor startup failed (${n.error.category}).`:`Editor startup failed (HTTP ${n.error.status}).`;return Je("editor:error",{scope:"startup",generation:n.generation,stage:n.stage,error:i,diagnostic:n.error,revision:n.revision}),n}function Yu(){return{...ge,error:ge.error?{...ge.error}:void 0}}function py(){const s={...ge,replay:!0};if(ge.error&&(s.error={...ge.error}),Je("editor:progress",s),ge.state==="failed"){const t=ge.error,e=t.status===void 0?`Editor startup failed (${t.category}).`:`Editor startup failed (HTTP ${t.status}).`;Je("editor:error",{scope:"startup",generation:ge.generation,stage:ge.stage,error:e,diagnostic:t,revision:ge.revision,replay:!0})}else ge.state==="ready"&&ge.stage==="editor-ready"&&Je("editor:ready",{replay:!0});if(mi&&mi.generation===cn){const t={...mi,replay:!0};mi.error&&(t.error={...mi.error}),Je("editor:progress",t)}}window.addEventListener("message",s=>{if(!hd(s))return;const t=s.data;t?.channel===el&&t.type==="portal:init"&&py()});window.addEventListener("pagehide",s=>{s.persisted||(nl=!1)});function gi(){return Ks}function Xr(s,t={}){Je(s,t)}function my(s,t){if(!Ks)throw new Error("The editor is not hosted by a portal");return new Promise((e,n)=>{const i=String(++uy),r=setTimeout(()=>{so.delete(i),n(new Error("Portal API request timed out"))},3e4);so.set(i,{resolve:e,reject:n,timer:r}),Je("api:request",{id:i,path:s,body:t})})}function gy(s){if(!Ks)return;let t=Promise.resolve();window.addEventListener("message",e=>{if(!hd(e))return;const n=e.data;if(!(!n||n.channel!==el)){if(n.type==="api:response"){const i=so.get(n.id);if(!i)return;so.delete(n.id),clearTimeout(i.timer),n.error?i.reject(new Error(n.error)):i.resolve(n.result);return}!n.id||!["editor:load","editor:snapshot"].includes(n.type)||(t=t.then(async()=>{try{if(n.type==="editor:load"){const i=n.document,r=i?.Experiment||i,o=typeof r?.StatusSave=="string"?JSON.parse(r.StatusSave):r?.StatusSave;if(Number(r?.Type)!==0||!Array.isArray(o?.Elements)||!Array.isArray(o?.Wires))throw new Error("The community item is not a circuit save file");await s.loadJson(i,n.meta),Je("editor:response",{id:n.id,result:{loaded:!0}})}else{const i={document:s.experiment.toPlsave(),thumbnail:null};if(n.includeThumbnail!==!1)try{const r=document.createElement("canvas");r.width=400,r.height=250;const o=r.getContext("2d");o&&(o.drawImage(s.canvas,0,0,r.width,r.height),i.thumbnail=r.toDataURL("image/jpeg",.6))}catch{}Je("editor:response",{id:n.id,result:i})}}catch(i){Je("editor:response",{id:n.id,error:i.message||String(i)})}}))}}),window.addEventListener("pagehide",e=>{e.persisted||s.engine.destroy()})}function Ys(s,t="https://phy-engine-web-models.pages.dev/assets/",e="./"){return`${(t?.trim()||`${e}assets`).replace(/\/+$/,"")}/${s}`}function _y(s){return typeof s!="string"||!/^[\w-]+\.glb$/.test(s)?null:s.slice(0,-4)+".webp"}function vy(s){const t=_y(s);return t?Ys(`thumbnails/${t}`):null}const De=.78;function xy(s){const t=new Yh({canvas:s,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=mh,t.outputColorSpace=ce,t.toneMapping=Rc,t.toneMappingExposure=1.1;const e=new Vc;e.background=yy();const n=new hc(t);e.environment=n.fromScene(new oy,.04).texture,e.environmentIntensity=.38;const i=new R(0,1.65,-.65),r=new R(0,.78,.1),o=new Re(40,window.innerWidth/window.innerHeight,.02,100);o.position.copy(i);const a=new jx(o,t.domElement);a.target.copy(r),a.enableDamping=!1,a.enableRotate=!1,a.enablePan=!1,a.enableZoom=!1,a.minDistance=.55,a.maxDistance=3.2,a.update(),e.add(new rd(12895183,9535082,.55));const c=new R(0,0,1).applyQuaternion(new _n(.17101005,.8137977,-.46984637,.29619813));c.x*=-1;const l=new io(16773309,.85);l.target.position.set(0,De,0),l.position.copy(l.target.position).addScaledVector(c,-2.4),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:1,far:4}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.001,l.shadow.bias=-15e-5,e.add(l,l.target);const u=new Xs(16773850,.48,1.65,2);u.position.set(0,De+.55,.02),e.add(u);const d=new Oe;return e.add(d),{renderer:t,scene:e,camera:o,controls:a,roomGroup:d,DEFAULT_CAM:i,DEFAULT_TARGET:r}}function yy(s){const t=document.createElement("canvas");t.width=4,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#c4ccd2"),n.addColorStop(.5,"#d6dbe0"),n.addColorStop(.82,"#e3e2dd"),n.addColorStop(1,"#d7d3c8"),e.fillStyle=n,e.fillRect(0,0,4,256);const i=new bi(t);return i.colorSpace=ce,i}async function My(s){an("scene","loading");const n=(await new od().loadAsync(Ys("room.glb"))).scene;return n.scale.x=-1,n.traverse(i=>{if(i.isMesh)if(i.castShadow=!0,i.receiveShadow=!0,i.material&&(i.material.side=Ne,i.material.map&&(i.material.map.colorSpace=ce)),i.material?.name==="table-0")i.material.roughness=.76,i.material.envMap=s.parent?.environment??null,i.material.envMapIntensity=.18,i.material.map&&(i.material.map.anisotropy=4);else if(i.material?.name==="floor-0")i.material.roughness=.82,i.material.metalness=.08,i.material.envMapIntensity=.4;else if(i.material?.name==="玻璃")i.material.transparent=!0,i.material.opacity=.1,i.material.color?.setHex(13490398),i.material.roughness=.05,i.material.metalness=0,i.material.envMapIntensity=1,i.castShadow=!1;else if(i.material?.name==="Persiana"){const r=/curtain/i.test(i.name||""),o=new ke({color:r?4868664:14275266,roughness:.98,metalness:0,side:Ne});i.material.dispose?.(),i.material=o}else i.material?.name==="door-0"?(i.material.roughness=.8,i.material.metalness=0,i.material.color?.setHex(9071176)):i.material?.name==="Windows"?(i.material.emissive?.setHex(0),i.material.roughness=.7,i.material.metalness=0):i.material?.name==="Room-0"&&(i.material.color?.setHex(10263170),i.material.roughness=.94,i.material.metalness=0,i.material.envMapIntensity=.3)}),s.add(n),Sy(s),an("scene","ready"),n}function Sy(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#cdd4d9"),n.addColorStop(.55,"#d8dce0"),n.addColorStop(.72,"#e2e1db"),n.addColorStop(.85,"#c9c6b8"),n.addColorStop(1,"#b3b1a2"),e.fillStyle=n,e.fillRect(0,0,256,256),e.globalAlpha=.22,e.fillStyle="#a7ac9c",e.fillRect(0,150,256,26),e.globalAlpha=1;const i=new bi(t);i.colorSpace=ce;const r=new Se({map:i,side:Ne,toneMapped:!1}),o=new Lt(new Mn(12,6),r);o.name="outdoor-sky",o.position.set(0,1.6,3.5),o.rotation.y=Math.PI,o.renderOrder=-1,s.add(o)}function Ey(){return new Un(new R(0,1,0),-De)}const ma=new Map,by=new Mn(.045,.018);function ju(s){if(ma.has(s))return ma.get(s);const t=document.createElement("canvas");t.width=400,t.height=160;const e=t.getContext("2d");e.fillStyle="#aaa397",e.fillRect(0,0,400,160),e.strokeStyle="#171614",e.lineWidth=10,e.lineCap="round";const n={H:"M6 4V54M6 68V118M66 4V54M66 68V118M12 61H60",I:"M36 4V54M36 68V118",G:"M13 4H60M6 12V54M6 68V110M13 118H59M66 110V67M38 61H60",L:"M6 4V54M6 68V110M13 118H60",O:"M13 4H59M6 12V54M6 68V110M13 118H59M66 110V68M66 54V12",W:"M4 4V54M4 68V116L36 74L68 116V68M68 54V4"},i=s==="HIGH"?96:112;e.translate(200-(s.length-1)*i/2-36,19);for(const a of s)e.stroke(new Path2D(n[a])),e.translate(i,0);const r=new bi(t);r.colorSpace=ce,r.anisotropy=4;const o=new Se({map:r,toneMapped:!1});return ma.set(s,o),o}function wy(s,t){const e=s.getObjectByName(t?"绿光":"红光"),n=s.getObjectByName("LED屏幕");e&&(e.rotation.z=-Math.PI/2,e.position.y=.0169,e.position.z=-Math.abs(e.position.z)),n&&(n.position.z=Math.abs(n.position.z))}const ga=new Map;function Ty(s){if(!ga.has(s)){const t=document.createElement("canvas");t.width=t.height=96;const e=t.getContext("2d"),n=e.createRadialGradient(48,48,0,48,48,48);n.addColorStop(0,"#ffffffcc"),n.addColorStop(.42,"#ffffff66"),n.addColorStop(1,"#ffffff00"),e.fillStyle=n,e.fillRect(0,0,96,96),ga.set(s,new mo({map:new bi(t),color:s?5960983:16728869,transparent:!0,depthWrite:!1,blending:jr,toneMapped:!1,opacity:.7}))}return new Gc(ga.get(s))}function Ay(s,t){const e=s.getObjectByName("LED屏幕");if(!e?.isMesh)return;const n=new Pe().setFromObject(e,!0),i=new Lt(by,ju("LOW"));i.name="Logic LCD",n.getCenter(i.position),i.position.y=n.max.y+12e-5,i.rotation.x=-Math.PI/2,i.rotateZ(Math.PI),s.add(i);const r=s.getObjectByName(t?"绿光":"红光"),o=Ty(t);r&&new Pe().setFromObject(r,!0).getCenter(o.position),o.scale.setScalar(.054),o.raycast=()=>{},o.visible=!1,s.add(o),s.userData.logicScreen={panel:i,halo:o,text:"LOW",set(a){this.text=a?"HIGH":"LOW",i.material=ju(this.text),o.visible=!!r&&a}}}const fd=new Set(["Half Adder","Full Adder","Half Subtractor","Full Subtractor","Multiplier","D Flipflop","JK Flipflop","T Flipflop","Real-T Flipflop","Counter","Random Generator","Comparator","Schmitt Trigger","555 Timer"]);function Ry(s){return fd.has(s)||s==="Logic Input"||s==="Logic Output"?0:Math.PI}const Cy=["Square Source","Logic Input","Logic Output","No Gate","And Gate","Or Gate","Nor Gate","Nand Gate","Xor Gate","Xnor Gate","Yes Gate","Imp Gate","Nimp Gate","Schmitt Trigger","Comparator","Half Adder","Full Adder","Half Subtractor","Full Subtractor","Multiplier","D Flipflop","JK Flipflop","Real-T Flipflop","T Flipflop","Counter","Random Generator","555 Timer"];function pd(s,t){if(!fd.has(s)||!t)return null;const{pins:e,inputs:n,outputs:i}=t;if(e.length!==n.length+i.length)return null;if(s==="Schmitt Trigger")return[{name:e[0],position:[.06,.02,0],isPositive:!0},{name:e[1],position:[-.06,.01999998,0],isPositive:!1}];const r=t.positiveCount??i.length;return e.map((o,a)=>{const c=a<r,l=c?a:a-r,u=c?r:e.length-r,d=u===1?0:-.07+.14*l/(u-1);return{name:o,position:[c?-.065:.065,.02,d],isPositive:c}})}const Py=new ke({color:11774599,metalness:.65,roughness:.4}),Iy=[2237219,10098449].map(s=>new ke({color:s,roughness:.42,metalness:.22})),Ly=new qc([[.007,0],[.007,.002],[.0052,.003],[.0052,.016],[.006,.017],[.006,.02],[.004,.021],[.003,.02],[.003,.009],[0,.009]].map(([s,t])=>new et(s,t)),16),Dy=new Kc(.0035,6e-4,8,16);function Ny(s,t,e){const n=document.createElement("canvas");n.width=512,n.height=Math.round(n.width*e.d/e.w);const i=n.getContext("2d");if(!i)return null;const r=l=>n.width*(.5-(l-e.cx)/e.w),o=l=>n.height*(.5-(l-e.cz)/e.d);i.textBaseline="middle",i.fillStyle="#eeeadb";for(const{name:l,position:[u,,d]}of t){i.textAlign=u>0?"left":"right",i.font=`bold ${l.length>3?24:31}px Georgia, serif`;const h=Math.abs(d)<.06?58:108;i.fillText(l,r(u-Math.sign(u)*.01),o(d),h)}i.textAlign="center",i.font='600 37px "Noto Sans CJK SC", "Microsoft YaHei", sans-serif',i.fillText(s,r(0),o(t.length?.045:.036),335);const a=new bi(n);a.colorSpace=ce,a.generateMipmaps=!0,a.anisotropy=4;const c=new Lt(new Mn(e.w,e.d),new Se({map:a,transparent:!0,depthWrite:!1,toneMapped:!1}));return c.rotation.x=-Math.PI/2,c.rotateZ(Math.PI),c.position.set(e.cx,e.top+4e-4,e.cz),c.name="Board silkscreen",c.raycast=()=>{},c}function Uy(s,t,e=null){const n=s.getObjectByName("Base_Renderer")??s.getObjectByName("Base Renderer");if(!n?.isMesh)return;const i=new Pe().setFromObject(n,!0),r=i.getSize(new R),o=i.getCenter(new R),a=Ny(t,e??[],{w:r.x,d:r.z,cx:o.x,cz:o.z,top:i.max.y});if(a&&s.add(a),!e)return;(s.getObjectByName("Pin_Template")??s.getObjectByName("Pin Template"))?.removeFromParent();for(const[l,u]of e.entries()){const d=new Oe;d.name=`Pin ${l+1} · ${u.name}`,d.position.set(...u.position),d.userData.pinIndex=l;const h=new Lt(Ly,Iy[Number(u.isPositive)]);h.castShadow=!0,h.name=`Pin ${l+1} socket`,d.add(h);const f=new Lt(Dy,Py);f.name=`Pin_${l+1}`,f.rotation.x=-Math.PI/2,f.position.y=.02,d.add(f),s.add(d)}}let Ls=null,xc=null;async function qu(s){const t=await fetch(s);if(!t.ok)throw Object.assign(new Error(`HTTP ${t.status} while loading ${s}`),{status:t.status});return t.json()}async function Oy(){if(Ls)return Ls;const[s,t]=await Promise.all([qu(Ys("catalog.json")),qu(Ys("chips.json"))]);return Ls=s,xc=t,Ls}function il(){return Ls||[]}function yo(s){return xc?xc[s]:null}function Mo(s){return il().find(t=>t.ModelID===s)||null}const Fy=["基础电路","仪器仪表","模拟电路","家庭电路","逻辑电路","传感器","演示元件"];function By(){return Fy.filter(s=>il().some(t=>(t.Categories||[]).includes(s)))}function ky(s){const t=il().filter(i=>(i.Categories||[]).includes(s));if(s!=="基础电路"&&s!=="逻辑电路")return t;const e=s==="逻辑电路"?Cy:["Battery Source","Student Source","Incandescent Lamp","Simple Switch","SPDT Switch","DPDT Switch","Slide Rheostat","Resistor"],n=i=>{const r=e.indexOf(i.ModelID);return r<0?e.length:r};return t.sort((i,r)=>n(i)-n(r))}const zy=new Set(["Ground Component","Resistor","Basic Capacitor","Basic Inductor","Battery Source","Simple Switch","Push Switch","Air Switch","Transformer","Mutual Inductor","Rectifier","Logic Input","Logic Output","8bit Input","8bit Display","Or Gate","And Gate","Nand Gate","Nor Gate","Xor Gate","Xnor Gate","Imp Gate","Nimp Gate","Yes Gate","No Gate","Schmitt Trigger","Comparator","JK Flipflop","T Flipflop","Real-T Flipflop","Multiplier","D Flipflop","Half Adder","Full Adder","Half Subtractor","Full Subtractor","Counter","Random Generator","Student Source","Spark Gap","Transistor","N-MOSFET","P-MOSFET","Simple Ammeter","Simple Voltmeter","Galvanometer","Microammeter","Electricity Meter","Multimeter","SPDT Switch","DPDT Switch","Slide Rheostat","Analog Joystick","Basic Diode","Light-Emitting Diode","Dual Light-Emitting Diode","Color Light-Emitting Diode","Photodiode","Buzzer","Electric Bell","Electric Fan","Musical Box","Incandescent Lamp","Fuse Component","Photoresistor","Resistance Box","Simple Instrument","Current Source"]);function oo(s){return zy.has(s)}function md(s){return s==="8bit Input"||s==="8bit Display"}function Hy(s){const t=Mo(s);if(!t)return[];const e=yo(s);if(md(s)){const c=t.pins?.length===8?t.pins:[],l=[-.07,-.023,.023,.07];return Array.from({length:8},(u,d)=>({name:e?.pins?.[d]??`b${d}`,position:c[d]?.position??[d<4?-.06:.06,.02,l[d%4]],isPositive:s==="8bit Input"}))}const n=pd(s,e);if(n)return n;if(t.pins&&t.pins.length)return t.pins.map((c,l)=>({name:c.name||`Pin ${l+1}`,position:c.position,isPositive:!!c.isPositive}));if(!e)return[];const i=e.outputs.length,r=e.inputs.length,o=[],a=(c,l)=>l<=1?0:-.07+.14*c/(l-1);for(let c=0;c<i;c++)o[e.outputs[c]]={name:e.pins[e.outputs[c]],position:[.065,.02,a(c,i)],isPositive:!0};for(let c=0;c<r;c++)o[e.inputs[c]]={name:e.pins[e.inputs[c]],position:[-.065,.02,a(c,r)],isPositive:!1};return o}const yc=[{name:"黑色导线",hex:2105376},{name:"蓝色导线",hex:32162},{name:"黄色导线",hex:11836160},{name:"红色导线",hex:13180699},{name:"绿色导线",hex:34937}];function Vy(s,t){const e=t?.name;if(!s||typeof e!="string"||!e.trim()||typeof s.getObjectByName!="function")return null;const n=e.replaceAll(" ","_"),i=n===e?[e]:[n,e];for(const r of i){const o=s.getObjectByName(r);if(o?.isMesh)return o}return null}const sl=new Set(["Simple Ammeter","Simple Voltmeter","Galvanometer","Microammeter","Electricity Meter","Multimeter"]);function Gy(s){return sl.has(s)}function Ds(s){return Number(s.properties?.理想模式)===1}const Wy={"Simple Ammeter":{ideal:{resistors:[{key:"R1",r:1e-6}],pinMap:{0:["R1","b"],1:["R1","a"],2:["R1","a"]},internal:[]},real:{resistors:[{key:"R1",r:1/72},{key:"R2",r:.1},{key:"R3",r:.025}],pinMap:{0:["R1","b"],1:["R1","a"],2:["R2","b"]},internal:[["R1","a","R2","a"],["R2","b","R3","a"],["R3","b","R1","b"]]}},"Simple Voltmeter":{ideal:{resistors:[{key:"R1",r:1e6}],pinMap:{0:["R1","b"],1:["R1","a"],2:["R1","a"]},internal:[]},real:{resistors:[{key:"R1",r:3e3},{key:"R2",r:12e3}],pinMap:{0:["R1","b"],1:["R1","a"],2:["R2","a"]},internal:[["R1","a","R2","b"]]}},Galvanometer:{real:{resistors:[{key:"R1",r:100},{key:"R2",r:2400}],pinMap:{0:["R1","b"],1:["R1","a"],2:["R2","a"]},internal:[["R1","a","R2","b"]]}},Microammeter:{real:{resistors:[{key:"R1",r:500},{key:"R2",r:2e3}],pinMap:{0:["R1","b"],1:["R1","a"],2:["R2","a"]},internal:[["R1","a","R2","b"]]}},"Electricity Meter":{real:{resistors:[{key:"RV",r:1e9},{key:"RC",r:.01},{key:"R2",r:.01}],pinMap:{0:["RV","a"],1:["RV","b"],2:["RC","b"],3:["R2","b"]},internal:[["RV","a","RC","a"],["RV","b","R2","a"]]}}};function rl(s){const t=Math.trunc(Number(s.properties?.状态)||0);return Math.max(0,Math.min(17,t))}function gd(s){const t=rl(s),e=t>=8&&t<=12;return{resistors:[{key:"R1",r:e?1:t>=3&&t<=7?1e-9:1e9}],sources:[{key:"SRC",v:e?-15:0}],pinMap:{0:["R1","a"],1:["SRC","b"]},internal:[["R1","b","SRC","a"]]}}const _d=[{label:"开关开路",angle:0},{label:"交流 750V",angle:15.2},{label:"交流 200V",angle:35},{label:"直流 0.0002A",angle:52},{label:"直流 0.002A",angle:72.5},{label:"直流 0.02A",angle:91},{label:"直流 0.2A",angle:108},{label:"直流 10A",angle:125.3},{label:"电阻 200Ω",angle:180},{label:"电阻 2000Ω",angle:198},{label:"电阻 20000Ω",angle:216},{label:"电阻 200000Ω",angle:231},{label:"电阻 2000000Ω",angle:250},{label:"直流 0.2V",angle:265.5},{label:"直流 2V",angle:284},{label:"直流 20V",angle:302},{label:"直流 200V",angle:318},{label:"直流 1000V",angle:337}];function be(s,t,e){const n=Math.abs(s);if(n>=t)return"OL";if(n<=e||!Number.isFinite(n))return"0.00";const i=(s<0?"-":"")+String(n);return i.length>=7?i.slice(0,7):i}function $e(s,t=0){const e=10**t,n=s*e,i=Math.floor(n);return n-i===.5&&i%2===0?i/e:Math.round(n)/e}function Mc(s,t){const e=rl(s),n=Number(t?.电压)||0,i=Number(t?.瞬间电流??0),r=Number(t?.瞬间电压)||0,o=15/i-1;switch(e){case 0:return"";case 1:return be($e(n,2),750,1);case 2:return be($e(n,2),250,.1);case 3:return be(i,2e-4,1e-8);case 4:return be(i,.002,1e-7);case 5:return be(i,.02,1e-6);case 6:return be(i,.2,1e-4);case 7:return be($e(i,2),10,.01);case 8:return be($e(o,1),200,1);case 9:return be($e(o),2e3,10);case 10:return be($e(o),2e4,100);case 11:return be($e(o),2e5,1e3);case 12:return be($e(o),2e6,1e4);case 13:return be($e(r,4),.2,.001);case 14:return be($e(r,3),2,.01);case 15:return be($e(r,3),20,.1);case 16:return be($e(r,2),200,1);case 17:return be($e(r,2),1e3,10)}return""}function Xy(s,t){const e=[],n=[],i=[];for(const a of s){if(!Gy(a.modelId)){e.push(a);continue}const c=a.modelId==="Multimeter",l=Wy[a.modelId],u=c?gd(a):Ds(a)&&l.ideal||l.real;for(const d of u.resistors){const h=a.broken&&!c&&d.key==="R1"?1e8:d.r;e.push({id:`${a.id}::${d.key}`,modelId:"Resistor",label:a.label,position:{...a.position},rotY:a.rotY||0,properties:{电阻:h},statistics:{},broken:!1})}for(const d of u.sources??[])e.push({id:`${a.id}::${d.key}`,modelId:"Battery Source",label:a.label,position:{...a.position},rotY:a.rotY||0,properties:{电压:d.v},statistics:{},broken:!1});i.push({el:a,net:u}),n.push({el:a})}const r=new Map(i.map(a=>[a.el.id,a.net])),o=t.map(a=>{const c={...a};for(const l of["source","target"]){const u=l==="source"?"sourcePin":"targetPin",d=r.get(c[l]);if(!d)continue;const h=d.pinMap[c[u]];h&&(c[l]=`${c[l]}::${h[0]}`,c[u]=h[1]==="a"?0:1)}return c});for(const{el:a,net:c}of i)for(const[l,u,d,h]of c.internal)o.push({source:`${a.id}::${l}`,sourcePin:u==="a"?0:1,target:`${a.id}::${d}`,targetPin:h==="a"?0:1,colorName:"黑色导线"});return{elements:e,wires:o,meters:n}}function Yi(s,t){return t>0?s/t:0}function Yy(s){const t={};for(const[e,n]of Object.entries(s))t[e]=Number.isFinite(n)?+n.toFixed(6):n;return t}function jy(s,t,e,n=0){const i=!!s.broken;let r,o=!1;switch(s.modelId){case"Simple Ammeter":{const a=i?1e8:Ds(s)?1e-6:.013888888888888888,c=t.R1?.电压||0,l=Yi(c,a),u=c*l,d=l===0?0:u/l,h=e[1]?.6:3,f=Ds(s)?l/h:d/.0075;r={电流:l,功率:u,电压:d,刻度:f,名义量程:h},r.名义电流=e[2]?f*3:f*h,o=i||f<-.38||f>1.05;break}case"Simple Voltmeter":{const a=i?1e8:Ds(s)?1e6:3e3,c=t.R1?.电压||0,l=Yi(c,a),u=c*l,d=l===0?0:u/l,h=e[1]?3:15,f=Ds(s)?d/h:l/.001;r={电流:l,功率:u,电压:d,刻度:f,名义量程:h},r.名义电压=e[2]?f*15:f*h,o=i||f<-.38||f>1.05;break}case"Galvanometer":{const a=i?1e8:100,c=t.R1?.电压||0,l=Yi(c,a),u=c*l,d=l===0?0:u/l,h=-l/3e-6;r={电流:l,功率:u,电压:d,刻度:h,量程:3e-6},o=i||h<-1.05||h>1.05;break}case"Microammeter":{const a=i?1e8:500,c=t.R1?.电压||0,l=Yi(c,a),u=c*l,d=l===0?0:u/l,h=d/.1;r={电流:l,功率:u,电压:d,刻度:h,量程:.1},o=i||h<-.38||h>1.05;break}case"Electricity Meter":{const a=Number(s.properties?.额定电流)||6,c=t.RV?.电压||0,l=t.RC?.电压||0,u=i?0:Yi(l,.01),d=i?0:c,h=u*d,m=(Number(s.properties?.示数)||0)+h*n/3600;s.properties=s.properties||{},s.properties.示数=+m.toFixed(6),r={电流:u,电压:d,功率:h,示数:+m.toFixed(6),额定电流:a},o=i||u<-a||u>a;break}case"Multimeter":{const c=gd(s).resistors[0].r,l=t.R1?.电压||0;let u=Yi(l,c);const d=Number(t.SRC?.电流)||0;u===0&&d!==0&&(u=d);const h=l*u;r={瞬间电流:u,瞬间电压:u===0?0:h/u,电压:Math.sqrt(Math.abs(h*c)),电流:Math.sqrt(Math.abs(h/c)),功率:h};break}default:return null}return o&&(r.烧毁=1),{statistics:Yy(r),broken:o}}const qy={"Simple Ammeter":{node:"指针",min:-1/3,max:1,value:s=>s.刻度},"Simple Voltmeter":{node:"指针",min:-1/3,max:1,value:s=>s.刻度},Galvanometer:{node:"指针",min:-1,max:1,value:s=>s.刻度},Microammeter:{node:"指针",min:0,max:1,value:s=>s.刻度}};function $y(s,t,e){const n=qy[s];if(!n||e)return null;const r=t&&Object.keys(t).length>0&&Number(t.刻度)||0;return(46+Math.max(0,Math.min(1,(r-n.min)/(n.max-n.min)))*-92)*Math.PI/180}const Ky=new od,_a=new Map;async function vd(s){if(_a.has(s))return _a.get(s);const t=fy();pa("component","loading",void 0,t);try{const e=Mo(s);if(!e)throw new Error("unknown model: "+s);const i=(await Ky.loadAsync(Ys(`components/${e.glb}`))).scene;i.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0,o.material&&o.material.map&&(o.material.map.colorSpace=ce),s==="Student Source"&&o.material?.name==="Electro06"&&o.material.emissive.setHex(0))});const r=e.pins?.length?null:pd(s,yo(s));return(r||s==="Schmitt Trigger")&&Uy(i,e.FriendlyName,r),(s==="Logic Input"||s==="Logic Output")&&wy(i,s==="Logic Input"),_a.set(s,i),pa("component","ready",void 0,t),i}catch(e){throw pa("component","failed",e,t),e}}function xd(s){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"#ffda32"),n.addColorStop(.48,"#ffd02c9a"),n.addColorStop(1,"#ffcf2200"),e.fillStyle=n,e.fillRect(0,0,64,64),new mo({map:new bi(t),opacity:s,depthWrite:!1,blending:_i,toneMapped:!1})}const yd=xd(.32),Zy=xd(.49),Sc=.0045,Ec=.022,Jy=new go(Sc,Sc*1.25,Ec,12),Qy=new _o(Sc*.9,10,8),tM=new ke({color:12729138,roughness:.5,metalness:.1}),eM=new ke({color:2894896,roughness:.5,metalness:.1}),nM=new ke({color:12107464,roughness:.35,metalness:.85}),iM=/^pin/i,sM=new $c(.0045,.009,24),rM=new Se({color:5898085,toneMapped:!1}),oM=new Se({color:16733229,toneMapped:!1});function aM(s,t,e,n){const i=new Lt(sM,n?oM:rM);return i.name=`Level ${e}`,i.userData.pinIndex=e,i.rotation.x=-Math.PI/2,i.position.copy(t),i.position.y+=.0024,i.visible=!1,i.raycast=()=>{},s.add(i),i}const ol=(s,t)=>new ke({color:s,emissive:t,emissiveIntensity:t?1.5:0,side:Ne,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),$u=ol(3162179,0),cM=ol(5898085,3407681),lM=ol(16733229,16725521);function uM(s,t){const e=[],n=s.userData.pinLocal.length===2?["Input","Output"]:["Input_2","Input_1","Output"];for(const[i,r]of n.entries()){const o=t.getObjectByName(r)??t.getObjectByName(r.replace("_"," "));if(!o?.isMesh)continue;const a=r==="Output";o.material=$u,e.push({mesh:o,pin:i,key:a?"状态":`输入${i}`,low:$u,high:a?lM:cM})}s.userData.gateLights=e}const hM=[-.0983,.4094,.0992,.0983,.4094,.0992,-.0983,.4094,-.0992,.0983,.4094,-.0992,0,.7507,0,0,-.0028,0],dM=[2,0,4,3,2,4,1,3,4,0,1,4,0,2,5,2,3,5,3,1,5,1,0,5],al=new ye;al.setAttribute("position",new Qt(hM,3));al.setIndex(dM);const fM=new Se({color:16711680,side:Ne});async function Ku(s,{pickable:t=!0}={}){const e=new Oe;e.name=s;const i=(await vd(s)).clone(!0),o=new Pe().setFromObject(i).getSize(new R);e.userData.size=o,e.add(i),(s==="Logic Input"||s==="Logic Output")&&Ay(e,s==="Logic Input");const a=Hy(s),c=yo(s),l=a.map((f,m)=>c?i.getObjectByName(`Pin_${m+1}`)??i.getObjectByName(`Pin ${m+1}`):Vy(i,f));for(const[f,m]of l.entries()){if(!m)continue;const _=new Pe().setFromObject(m,!0);if(_.isEmpty())continue;const g=_.getCenter(new R);g.y=_.max.y-Math.min(.002,(_.max.y-_.min.y)*.2),s==="Multimeter"&&(m.children.find(M=>/^Wire[ _]Position(?:_\d+)?$/.test(M.name))?.getWorldPosition(g),f===0&&(e.userData.meterProbe={socket:m,tip:m.worldToLocal(g.clone())})),a[f].position=e.worldToLocal(g).toArray()}s==="Multimeter"&&(e.userData.meterKnob=i.getObjectByName("SwitchKnob")??i.getObjectByName("对象055")),s==="Slide Rheostat"&&(e.userData.slider=i.getObjectByName("Slider")),e.userData.pinMarkers=[];const u=new Oe;u.name="pins",e.add(u);let d=l.some(Boolean);i.traverse(f=>{f.isMesh&&iM.test(f.name||"")&&(d=!0)});for(let f=0;f<a.length;f++){const[m,_,g]=a[f].position;if(!d){const M=a[f].isPositive?tM:eM,x=new Lt(Jy,M);x.position.set(m,_-Ec/4,g),x.castShadow=!0,x.userData.pinIndex=f,x.userData.pinName=a[f].name,x.userData.isPin=!0,u.add(x);const y=new Lt(Qy,nM);y.position.set(m,_+Ec/4,g),y.userData.pinIndex=f,y.userData.pinName=a[f].name,y.userData.isPin=!0,u.add(y)}const p=new Oe;for(const M of[0,-.008,-.016]){const x=new Gc(yd);x.position.y=M,x.scale.setScalar(.027),x.raycast=()=>{},p.add(x)}p.position.set(m,_,g),p.userData.pinIndex=f,p.userData.pinName=a[f].name,p.userData.isPin=!0,p.visible=!1,u.add(p),e.userData.pinMarkers.push(p)}e.userData.pinLocal=e.userData.pinMarkers.map(f=>f.position),e.userData.pinNames=a.map(f=>f.name),c&&!md(s)&&(e.userData.levelIndicators=e.userData.pinLocal.map((f,m)=>aM(e,f,m,c.outputs.includes(m)))),s.endsWith(" Gate")&&uM(e,i),e.userData.pickable=t;const h=new Lt(al,fM);return h.name="breakArrow",h.position.set(0,.07,0),h.visible=!1,h.raycast=()=>{},e.add(h),e.userData.arrow=h,e}function Zu(s,t){const e=t.userData;if(s.modelId==="Slide Rheostat"&&e.slider&&!s.broken){const c=Qr.clamp(Number(s.properties.滑块位置)||0,0,1);e.slider.position.x=-(.05-.1*c)}if(s.modelId!=="Multimeter")return!1;const n=rl(s);if(n===e.meterMode||(e.meterMode=n,e.meterKnob&&(e.meterKnob.rotation.y=Qr.degToRad(_d[n].angle)),!e.meterProbe))return!1;const{socket:i,tip:r}=e.meterProbe,o=n===7?.0325:.0455;if(i.position.x===-o)return!1;i.position.x=-o;const a=e.pinLocal[0];return t.worldToLocal(i.localToWorld(a.copy(r))),!0}function bc(s,t){const e=s.userData.pinLocal[t];return e?s.localToWorld(e.clone()):null}function Cs(s,t){for(const e of s.userData.pinMarkers)e.userData.show=t,e.visible=t||!!e.userData.hot}function Ju(s,t){s.userData.hot=t,s.visible=t||!!s.userData.show;for(const e of s.children)e.material=t?Zy:yd}let Lr=null;const va=new Map;function pM(){if(Lr)return Lr;const s=new Yh({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});s.setPixelRatio(1),s.outputColorSpace=ce,s.toneMapping=Rc,s.toneMappingExposure=1.1;const t=new Vc,e=new Re(32,1,.01,20);t.add(new rd(16777215,10134450,1.6));const n=new io(16777215,2.4);n.position.set(1.4,2.2,1.8),t.add(n);const i=new io(14477567,.9);return i.position.set(-1.6,1.1,-1.4),t.add(i),Lr={renderer:s,scene:t,cam:e},Lr}async function mM(s,t=240,e=160){if(s==="Square Source")return`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><circle cx="80" cy="58" r="46" fill="none" stroke="#154378" stroke-width="5"/><path d="M55 65V39h19v48h21V60h10" fill="none" stroke="#154378" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg>')}`;if(va.has(s))return va.get(s);const n=await vd(s),{renderer:i,scene:r,cam:o}=pM();i.setSize(t,e,!1),o.aspect=t/e,o.updateProjectionMatrix();const a=n.clone(!0),c=new Pe().setFromObject(a),l=c.getSize(new R),u=c.getCenter(new R);a.position.sub(u),r.add(a);let h=Math.max(l.x,l.y,l.z)||1;const f=[];for(const p of[-l.x/2,l.x/2])for(const M of[-l.y/2,l.y/2])for(const x of[-l.z/2,l.z/2])f.push(new R(p,M,x));const m=Mo(s)?.Categories?.includes("逻辑电路"),_=m?.96:.88;for(let p=0;p<20&&(o.position.set(h*(m?.48:.7),h*(m?.76:.6),h*(m?-.88:.88)),o.lookAt(0,0,0),o.updateMatrixWorld(!0),!f.every(x=>{const y=x.clone().project(o);return Math.abs(y.x)<=_&&Math.abs(y.y)<=_&&y.z<1}));p++)h*=1.12;i.render(r,o);const g=i.domElement.toDataURL("image/png");return r.remove(a),va.set(s,g),g}const Dr=.0025;function gM(s){const t=yc.find(e=>e.name===s);return t?t.hex:yc[1].hex}function _M(s,t,e,n,i){const r=e-s,o=n-t;let a=0,c=1;for(const l of["x","z"]){const u=l==="x"?i.hx:i.hz,d=i[l],h=l==="x"?s:t,f=l==="x"?r:o;if(Math.abs(f)<1e-9){if(h<d-u||h>d+u)return!1}else{let m=(d-u-h)/f,_=(d+u-h)/f;if(m>_&&([m,_]=[_,m]),a=Math.max(a,m),c=Math.min(c,_),a>c)return!1}}return!0}function Qu(s,t,e,n,i){for(const r of i)if(_M(s,t,e,n,r))return r;return null}function vM(s,t,e,n,i){const r=[{x:s,z:t}];let o=s,a=t;for(let c=0;c<64;c++){const l=Qu(o,a,e,n,i);if(!l)break;const u=.004,d=[{x:l.x-l.hx-u,z:l.z-l.hz-u},{x:l.x-l.hx-u,z:l.z+l.hz+u},{x:l.x+l.hx+u,z:l.z-l.hz-u},{x:l.x+l.hx+u,z:l.z+l.hz+u}];let h=-1,f=1/0;for(let m=0;m<4;m++){const _=d[m];if(r.some(p=>Math.abs(p.x-_.x)<1e-4&&Math.abs(p.z-_.z)<1e-4)||Qu(o,a,_.x,_.z,i))continue;const g=Math.hypot(_.x-o,_.z-a)+Math.hypot(_.x-e,_.z-n);g<f&&(f=g,h=m)}if(h<0)break;o=d[h].x,a=d[h].z,r.push(d[h])}return r.push({x:e,z:n}),r}function xM(s,t,e){const n=60/Math.log10(Math.max(s*100,2)),i=t*n,r=e*n;let o=-1,a=1,c;const l=u=>Math.log(u+Math.sqrt(u*u-1));return i>r?(c=r-Math.cosh(a),o=-l(Math.cosh(1)+(i-r))):i<r?(c=i-Math.cosh(o),a=l(Math.cosh(1)+(r-i))):c=i-Math.cosh(o),u=>(c+Math.cosh(o+(a-o)*u))/n}function yM(s,t,e){const n=vM(s.x,s.z,t.x,t.z,e);let i=0;const r=[];for(let u=1;u<n.length;u++){const d=Math.hypot(n[u].x-n[u-1].x,n[u].z-n[u-1].z);r.push(d),i+=d}const o=[],a=(u,d)=>new R(u.x,d,u.z);if(n.length===2){const u=Math.max(12,Math.min(40,Math.round(i*100)));for(let d=0;d<=u;d++)o.push({x:n[0].x+(n[1].x-n[0].x)*d/u,z:n[0].z+(n[1].z-n[0].z)*d/u})}else{const u=[n[0],...n,n[n.length-1]];for(let d=1;d<u.length-2;d++){const h=u[d-1],f=u[d],m=u[d+1],_=u[d+2],g=r[d-1],p=Math.max(3,Math.min(10,Math.round(g*g/.02)));for(let M=0;M<p;M++){const x=M/p,y=x*x,C=y*x,A=.5*(2*f.x+(-h.x+m.x)*x+(2*h.x-5*f.x+4*m.x-_.x)*y+(-h.x+3*f.x-3*m.x+_.x)*C),w=.5*(2*f.z+(-h.z+m.z)*x+(2*h.z-5*f.z+4*m.z-_.z)*y+(-h.z+3*f.z-3*m.z+_.z)*C);o.push({x:A,z:w})}}o.push({x:n[n.length-1].x,z:n[n.length-1].z})}const c=xM(i,s.y,t.y),l=o.map((u,d)=>a(u,c(d/(o.length-1))));return new td(l)}class MM{constructor(t){this.scene=t,this.group=new Oe,this.group.name="wires",t.add(this.group),this.views=new Map,this.previewGeometry=new go(Dr,Dr,1,6,1,!0)}colorOf(t){return gM(t.colorName)}sync(t,e){for(const[n,i]of this.views)t.includes(n)||(this.group.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.views.delete(n));for(const n of t){const i=e.get(n.source),r=e.get(n.target);if(!i||!r)continue;const o=bc(i,n.sourcePin),a=bc(r,n.targetPin);if(!o||!a)continue;const c=[];for(const[h,f]of e){if(h===n.source||h===n.target)continue;const m=f.userData.size||{};c.push({x:f.position.x,z:f.position.z,hx:(m.x||.1)/2+.008,hz:(m.z||.1)/2+.008})}const l=this.colorOf(n);let u=this.views.get(n);const d=yM(o,a,c);if(u)u.curve=d,u.mesh.geometry.dispose(),u.mesh.geometry=new no(d,24,Dr,6,!1),u.mesh.material.color.setHex(l);else{const h=new no(d,24,Dr,6,!1),f=new ke({color:l,roughness:.55,metalness:0}),m=new Lt(h,f);m.castShadow=!0,m.userData.wire=n,this.group.add(m),this.views.set(n,{mesh:m,curve:d})}}}}class SM{constructor(){this.panel=document.getElementById("chart-panel"),this.line=document.getElementById("chart-line"),document.getElementById("chart-close").onclick=()=>this.close(),this.samples=[]}open(t,e,n){this.element=t,this.key=e,this.unit=n,this.samples=[],this.elapsed=0,this.lastSample=-1/0;const i=`输出${e}`;document.getElementById("chart-title").textContent=`${i}-时间`,document.getElementById("chart-axis").textContent=i,document.getElementById("chart-legend").textContent=t.label,this.panel.classList.remove("hidden"),document.body.classList.add("chart-open"),this.update(performance.now(),0,!0)}close(){this.element=null,this.panel.classList.add("hidden"),document.body.classList.remove("chart-open")}update(t,e,n){if(!this.element||(n&&(this.elapsed+=e),t-this.lastSample<100||!n&&this.samples.length))return;this.lastSample=t;const i=Number(this.element.statistics?.[this.key])||0;this.samples.push({time:this.elapsed,value:i}),this.samples.length>200&&this.samples.shift();const r=this.samples.map(d=>d.value),o=Math.min(0,...r),a=Math.max(1,...r),c=Math.max(1,this.elapsed),l=Math.max(0,c-20),u=this.samples.filter(d=>d.time>=l).map((d,h)=>{const f=(d.time-l)/(c-l)*640,m=159-(d.value-o)/(a-o)*158;return`${h?"L":"M"}${f.toFixed(1)},${m.toFixed(1)}`});this.line.setAttribute("d",u.join(" ")),document.getElementById("chart-max").textContent=`${Number(a.toPrecision(3))}${this.unit}`,document.getElementById("chart-min").textContent=`${Number(o.toPrecision(3))}${this.unit}`,document.getElementById("chart-start").textContent=`${l.toFixed(1)}s`,document.getElementById("chart-end").textContent=`${c.toFixed(1)}s`}}const Md=new Set(["Simple Switch","Air Switch","Logic Input","Student Source"]),Zs=s=>s==="SPDT Switch"||s==="DPDT Switch",vi=s=>s==="Push Switch",Sd=s=>Number(s)===1?1:0,EM=s=>Math.max(0,Math.min(2,Math.floor(Number(s)||0))),Ed=s=>Sd(s.properties.默认开关??s.properties.开关??0);function Fe(s){if(vi(s.modelId)){const e=Ed(s);return s.switchPushed?1-e:e}const t=s.properties;return Zs(s.modelId)?EM(t.开关):s.modelId==="Student Source"&&t.开关==null?t.电压!=null&&t.直流电压==null&&t.交流电压==null?1:0:Sd(t.开关??0)}function xa(s){return Md.has(s.modelId)?[{action:"toggle",label:s.modelId==="Logic Input"?"切换高低电平":"切换开关",active:Fe(s)===1}]:Zs(s.modelId)?[{action:"left",label:"左侧开关",active:Fe(s)===1},{action:"right",label:"右侧开关",active:Fe(s)===2}]:vi(s.modelId)?[{action:"hold",label:"按住按钮",active:!!s.switchPushed}]:[]}function bM(s,t){if(!s||s.locked&&t!=="release")return!1;if(Md.has(s.modelId)&&["toggle","tap"].includes(t))return s.properties.开关=Fe(s)===0?1:0,!0;if(Zs(s.modelId)&&(t==="left"||t==="right")){const e=t==="left"?1:2;return s.properties.开关=Fe(s)===e?0:e,!0}if(vi(s.modelId)&&(t==="press"||t==="release")){const e=t==="press";return!!s.switchPushed===e?!1:(s.switchPushed=e,!0)}return!1}function wM(s){const t=Fe(s);return s.modelId==="Simple Switch"?t===0?Math.PI/4:0:s.modelId==="SPDT Switch"?[Math.PI/4,0,-Math.PI][t]:s.modelId==="DPDT Switch"?[Math.PI/4,-Math.PI,0][t]:null}function th(s,t=!1){if(!vi(s.modelId))return s.properties;const e=Ed(s);return{...s.properties,默认开关:e,开关:t?Fe(s):e}}function eh(s,t,e,n){if(!s)return!1;const i=[t,e].map(o=>s.getObjectByName(o)),r=o=>{if(!o)return!1;let a=!!o.isMesh;return o.traverse?.(c=>{c.isMesh&&(a=!0)}),a};return i.every(r)?(i[0].visible=!!n,i[1].visible=!n,!0):!1}function TM(s){return s?s.moved?"drag":"tap":null}const wc=(s,t)=>Math.hypot(t.clientX-s.px,t.clientY-s.py)>3;function AM(s,t){for(let e=s;e&&e!==t;e=e.parent)if(/^(Trigger|按钮-开|按钮-闭)$/.test(e.name||""))return!0;return!1}let nh=0;function RM(s){nh+=1;const t=Math.random().toString(16).slice(2,10);return`${s.replace(/\W/g,"")}-${Date.now().toString(36)}-${nh}-${t}`}const Mi=new Set(["Logic Input","Logic Output","8bit Input","8bit Display","Or Gate","And Gate","Nand Gate","Nor Gate","Xor Gate","Xnor Gate","Imp Gate","Nimp Gate","Yes Gate","No Gate","Schmitt Trigger","JK Flipflop","T Flipflop","Real-T Flipflop","Multiplier","D Flipflop","Half Adder","Full Adder","Half Subtractor","Full Subtractor","Counter","Random Generator"]),ya={反向耐压:6,击穿电压:0,前向压降:2.1024259,工作电流:.01,工作电压:3},ih={前向压降:.6,击穿电压:0,额定电流:1},Nr={额定电压:3,额定功率:.3},sh={Kp:.027,lambda:0,Vth:1.5},CM={Resistor:{电阻:10},"Resistance Box":{电阻:10},"Basic Capacitor":{电容:1e-6,内阻:5},"Basic Inductor":{电感:.05,内阻:1},"Battery Source":{电压:1.5,内阻:.5},"Student Source":{直流电压:3,交流电压:3,开关:0,频率:50},"Current Source":{电流:.01},"Spark Gap":{开关:0},Multimeter:{状态:0},"Electricity Meter":{额定电流:6},"Simple Switch":{开关:0},"Push Switch":{开关:0,默认开关:0},"Air Switch":{开关:0},"SPDT Switch":{开关:0},"DPDT Switch":{开关:0},"Fuse Component":{开关:1},Transformer:{输入电压:3,输出电压:36},"Mutual Inductor":{电感1:4,电感2:1,耦合系数:1},"Slide Rheostat":{额定电阻:10,滑块位置:0},"Analog Joystick":{额定电阻:1e4},"Logic Input":{开关:0},"Logic Output":{状态:0},"8bit Input":{十进制:0},"8bit Display":{状态:0},"Schmitt Trigger":{负向阈值:1.6666666667,正向阈值:3.3333333333,工作模式:0,低电准位:0,高电准位:5},"Basic Diode":ih,Photodiode:{...ih,响应系数:.1,响应时间:.03},"Light-Emitting Diode":ya,"Dual Light-Emitting Diode":ya,"Color Light-Emitting Diode":ya,"Incandescent Lamp":{额定电压:3,额定功率:.85},Buzzer:Nr,"Electric Bell":Nr,"Musical Box":Nr,"Simple Instrument":Nr,"Electric Fan":{额定电阻:1},Photoresistor:{暗电阻:1e6,亮电阻:1e4,响应系数:.6},Transistor:{Is:1e-14,N:1,BetaF:100,Temp:27,Area:1},"N-MOSFET":sh,"P-MOSFET":sh};function Qi(s){const t=CM[s];return s==="Comparator"||Mi.has(s)&&s!=="Schmitt Trigger"?{高电平:3,低电平:0,...t}:{...t}}class js{constructor(){this.elements=[],this.wires=[],this.webTableY=null}useWebTable(t){for(const e of this.elements)(this.webTableY===null||!Number.isFinite(e.position.y))&&(e.position.y=t);this.webTableY=t}clear(){this.elements=[],this.wires=[]}addElement({modelId:t,label:e,position:n,rotX:i=0,rotY:r=Ry(t),rotZ:o=0,properties:a={},statistics:c={},identifier:l=null,broken:u=!1,locked:d=!1}){const h={id:l||RM(t),modelId:t,label:e,position:{...n},rotX:i,rotY:r,rotZ:o,properties:a,statistics:{...c},broken:u,locked:d};return h.properties=th(h),this.elements.push(h),h}removeElement(t){this.elements=this.elements.filter(e=>e.id!==t),this.wires=this.wires.filter(e=>e.source!==t&&e.target!==t)}getElement(t){return this.elements.find(e=>e.id===t)||null}addWire(t,e,n,i,r){if(t===n||this.wires.find(c=>c.source===t&&c.sourcePin===e&&c.target===n&&c.targetPin===i))return null;const a={source:t,sourcePin:e,target:n,targetPin:i,colorName:r};return this.wires.push(a),a}removeWire(t){this.wires=this.wires.filter(e=>e!==t)}toPlsave(t={Mode:0,Distance:2.7,VisionCenter:"0,-0.45,1.08",TargetRotation:"50,0,0"},{includeTransient:e=!1}={}){const n=a=>+(a*180/Math.PI).toFixed(4),i=a=>{const c=th(a,e);return!e&&Object.hasOwn(c,"锁定")?{...c,锁定:a.locked?1:0}:c},r={SimulationSpeed:1,Elements:this.elements.map(a=>({ModelID:a.modelId,Identifier:a.id,Label:a.label,Position:`${a.position.x},${a.position.y},${a.position.z}`,Rotation:`${n(a.rotX||0)},${n(a.rotY||0)},${n(a.rotZ||0)}`,Properties:i(a),Statistics:a.statistics,IsBroken:a.broken,IsLocked:!!a.locked,DiagramCached:!1,DiagramPosition:{X:0,Y:0,Magnitude:0},DiagramRotation:0})),Wires:this.wires.map(a=>({Source:a.source,SourcePin:a.sourcePin,Target:a.target,TargetPin:a.targetPin,ColorName:a.colorName??"蓝色导线"}))};!e&&Number.isFinite(this.webTableY)&&this.elements.some(a=>Number.isFinite(a.position.y)&&a.position.y!==this.webTableY)&&(r.WebWorldYV1=this.webTableY);const o=Date.now();return{Type:0,Experiment:{ID:null,Type:0,Components:this.elements.length,Subject:null,StatusSave:JSON.stringify(r),CameraSave:JSON.stringify(t),Version:2404,CreationDate:o,Paused:!1,Summary:null,Plots:null},ID:null,Summary:{Type:0,ParentID:null,ParentName:null,ParentCategory:null,ContentID:null,Editor:null,Coauthors:[],Description:null,LocalizedDescription:null,Tags:["Type-0"],ModelID:null,ModelName:null,ModelTags:[],Version:0,Language:"Chinese",Visits:0,Stars:0,Supports:0,Remixes:0,Comments:0,Price:0,Popularity:0,CreationDate:o,UpdateDate:0,SortingDate:0,ID:null,Category:null,Subject:"",LocalizedSubject:null,Image:0,ImageRegion:0,User:{ID:null,Nickname:null,Signature:null,Avatar:0,AvatarRegion:0,Decoration:0,Verification:null},Visibility:0,Settings:{},Anonymous:!1,Multilingual:!1},CreationDate:0,Speed:1,SpeedMinimum:2e-4,SpeedMaximum:2,SpeedReal:0,Paused:!1,Version:0,CameraSnapshot:null,Plots:[],Widgets:[],WidgetGroups:[],Bookmarks:{},Interfaces:{"Play-Expanded":!1,"Chart-Expanded":!1}}}static fromPlsave(t){const e=new js;let i=(t.Experiment||t).StatusSave;typeof i=="string"&&(i=JSON.parse(i||"{}")),i=i||{},Number.isFinite(i.WebWorldYV1)&&(e.webTableY=i.WebWorldYV1);const r=Array.isArray(i.Elements)?i.Elements:Object.values(i.Elements||{});for(const o of r){const[a,c,l]=(o.Position||"0,0,0").split(",").map(Number),[u=0,d=0,h=0]=(o.Rotation||"").split(",").map(f=>{const m=Number(f)*(Math.PI/180);return Number.isFinite(m)?m:0});e.addElement({modelId:o.ModelID,label:o.Label||o.ModelID,position:{x:a,y:c,z:l},rotX:u,rotY:d,rotZ:h,properties:o.Properties||{},statistics:o.Statistics||{},identifier:o.Identifier,broken:!!o.IsBroken,locked:o.IsLocked===void 0?Number(o.Properties?.锁定)===1:!!o.IsLocked})}for(const o of i.Wires||[])e.wires.push({source:o.Source,sourcePin:o.SourcePin,target:o.Target,targetPin:o.TargetPin,colorName:o.ColorName||"蓝色导线"});return e}}function ao(s){const t=Number(s);return Number.isFinite(t)?Math.max(0,Math.min(255,Math.trunc(t))):0}const PM=["NUL","SOH","STX","ETX","EOT","ENQ","ACK","BEL","BS","HT","LF","VT","FF","CR","SO","SI","DLE","DC1","DC2","DC3","DC4","NAK","SYN","ETB","CAN","EM","SUB","ESC","FS","GS","RS","US","SP"];function bd(s){if(s?.十进制!=null)return ao(s.十进制);let t=0;for(let e=0;e<8;e++)Number(s?.[e])===1&&(t|=1<<e);return t}function co(s={}){const t=bd(s);return{decimal:String(t),binary:t.toString(2).padStart(8,"0"),hex:t.toString(16).toUpperCase().padStart(2,"0"),ascii:PM[t]??(t===127?"DEL":t>127?"?":String.fromCharCode(t))}}function wd(s){let t=0;for(let e=0;e<8;e++)t=t<<1|s>>e&1;return t}function IM(s,t){return{elements:s.map(n=>{if(n.modelId==="8bit Display")return{...n,statistics:{}};if(n.modelId!=="8bit Input")return n;const i=ao(n.properties?.十进制);return{...n,properties:{...n.properties,十进制:wd(i)},statistics:{}}}),wires:t}}function LM(s,t){const e=s.modelId==="8bit Input";if(!e&&s.modelId!=="8bit Display")return t||{};const n=e?ao(s.properties?.十进制):wd(ao(t?.十进制)),i={};let r=0;for(let o=0;o<8;o++){const a=!e&&t?.[o]!=null?Number(t[o])===1:n>>o&1;i[o]=Number(a),r|=i[o]<<o}return e||(i.十进制=r),i}function ks({modelId:s,properties:t,broken:e}){if(s==="Fuse Component")return{当前状态:e?"已熔断":"完好"};const n=t.低电平??t.低电平电压??t.低电准位??t.Ll,i=t.高电平??t.高电平电压??t.高电准位??t.Hl;if(!Mi.has(s)&&s!=="Comparator"&&(n==null||i==null))return t;if(s==="Schmitt Trigger"){const r=Qi(s);return{低电平:t.低电准位??n??r.低电准位,高电平:t.高电准位??i??r.高电准位}}return{低电平:n??0,高电平:i??3}}const Td=[["电压","V"],["电流","A"],["功率","W"]],DM=Td.map(([s,t])=>[`输出${s}`,s,t]),Ad=s=>s.flatMap((t,e)=>Td.map(([n,i])=>[`${n} (${t})`,`${n}${e+1}`,i])),NM=Ad(["绿色","红色"]),UM=Ad(["红色","绿色","蓝色"]);function Rd(s){return s==="8bit Input"||s==="8bit Display"?[]:s==="Dual Light-Emitting Diode"?NM:s==="Color Light-Emitting Diode"?UM:DM}function rh(s,t){return s==="Electricity Meter"?t==="示数":s==="Fuse Component"?t==="开关":s==="Basic Diode"||s==="Photodiode"?["前向压降","击穿电压","额定电流","响应时间"].includes(t):["Light-Emitting Diode","Dual Light-Emitting Diode","Color Light-Emitting Diode"].includes(s)?t==="反向耐压"||t==="击穿电压":!1}function lo(s,t){const e=Number(s);return s!=null&&s!==""&&Number.isFinite(e)?`${Number(e.toPrecision(5))} ${t}`:"--"}function Cd(s){return"电压"in s||"电流"in s||"电流1"in s||"电流2"in s||"电流3"in s||"状态"in s||"0"in s}const OM=new Intl.NumberFormat("en-US",{useGrouping:!1,maximumFractionDigits:2}),FM=new Intl.NumberFormat("en-US",{notation:"scientific",maximumSignificantDigits:3});function oh(s){const t=typeof s=="string"&&s.trim()?Number(s):s;if(!Number.isFinite(t))return String(s??"");if(t===0)return"0";const e=Math.abs(t);return e<.001||e>=1e7?FM.format(t).toLowerCase():e<1?String(Number(t.toPrecision(3))):OM.format(t)}class BM{constructor(){this.palette=document.getElementById("palette"),this.tabsEl=document.getElementById("palette-tabs"),this.cardsEl=document.getElementById("palette-cards"),this.inspector=document.getElementById("inspector"),this.inspTitle=document.getElementById("insp-title"),this.inspRows=document.getElementById("insp-rows"),this.wirebar=document.getElementById("wirebar"),this.swatches=document.getElementById("wire-swatches"),this.toastEl=document.getElementById("toast"),this.labelsEl=document.getElementById("labels"),this.fpsEl=document.getElementById("fps"),this.perfEl=document.getElementById("perf"),this.chart=new SM,this.componentSummary=document.getElementById("component-summary"),this.componentActions=document.getElementById("component-actions"),this.removePins=document.getElementById("wire-remove-pins"),document.getElementById("save-cancel").addEventListener("click",()=>this.closeSaveDialog()),document.getElementById("save-dialog").addEventListener("pointerdown",t=>{t.target.id==="save-dialog"&&this.closeSaveDialog()}),document.getElementById("save-form").addEventListener("submit",t=>{t.preventDefault(),this.onSave?.(document.getElementById("save-name").value.trim()),this.closeSaveDialog()}),document.getElementById("inspector-close").addEventListener("click",()=>{this.onInspectorClose?this.onInspectorClose():this.hideInspector()}),document.getElementById("save-dialog").addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),this.closeSaveDialog())}),this.componentSummary.addEventListener("pointerdown",t=>t.stopPropagation()),this._toastTimer=null,this.labels=new Map,this._paletteOpen=!0,this.vdialog=document.getElementById("value-dialog"),this.vdlgTitle=document.getElementById("vdlg-title"),this.vdlgRange=document.getElementById("vdlg-range"),this.vdlgInput=document.getElementById("vdlg-input"),this.vdlgUnit=document.getElementById("vdlg-unit"),this.vdlgMin=document.getElementById("vdlg-min"),this.vdlgCur=document.getElementById("vdlg-cur"),this.vdlgMax=document.getElementById("vdlg-max"),this.vdlgSliderWrap=document.getElementById("vdlg-slider-wrap"),this.vdlgKbWrap=document.getElementById("vdlg-kb-wrap"),this._vdialogCfg=null,this.experimentInfo=document.getElementById("experiment-info"),this.experimentInfoTitle=document.getElementById("experiment-info-title"),this.experimentInfoAuthor=document.getElementById("experiment-info-author"),this.experimentInfoStar=document.getElementById("experiment-info-star"),this.experimentInfoStars=document.getElementById("experiment-info-stars"),this.experimentDialog=document.getElementById("experiment-dialog"),this.experimentDialogTitle=document.getElementById("experiment-dialog-title"),this.experimentDialogMeta=document.getElementById("experiment-dialog-meta"),this.experimentDialogBody=document.getElementById("experiment-dialog-body"),this.arDialog=document.getElementById("ar-dialog"),this.experimentMeta=null,this.setPaletteOpen(!0),this.bindDrawerGesture(),this.bindValueDialog(),this.bindKeyboardAware(),document.getElementById("experiment-info-close")?.addEventListener("click",()=>this.hideExperimentInfo()),document.getElementById("experiment-dialog-close")?.addEventListener("click",()=>this.closeExperimentDialog()),document.getElementById("ar-dialog-close")?.addEventListener("click",()=>this.closeArDialog())}bindValueDialog(){const t=this.vdialog;if(!t)return;document.getElementById("vdlg-close")?.addEventListener("click",()=>this.closeValueDialog()),t.addEventListener("pointerdown",i=>{i.target===t&&this.closeValueDialog()}),t.addEventListener("keydown",i=>{if(i.key==="Escape")i.stopPropagation(),this.closeValueDialog();else if(i.key==="Tab"){const r=[...t.querySelectorAll("button, input")].filter(c=>c.getClientRects().length&&!c.disabled),o=r[0],a=r.at(-1);i.shiftKey&&document.activeElement===o?(i.preventDefault(),a.focus()):!i.shiftKey&&document.activeElement===a&&(i.preventDefault(),o.focus())}}),t.querySelectorAll(".vdlg-tab").forEach(i=>{i.addEventListener("click",()=>this.setValueDialogMode(i.dataset.mode))});const e=(i,r)=>this.vdlgInput.value.trim()!==""&&Number.isFinite(i)&&i>=r.min&&i<=r.max&&(!r.integer||Number.isInteger(i)),n=()=>{const i=this._vdialogCfg;if(!i?.keyboardOnly)return;const r=Number(this.vdlgInput.value),o=e(r,i);this.vdlgInput.setAttribute("aria-invalid",String(!o)),o&&(i.value=r,this.updateValueSlider(r),Object.is(r,i.lastAppliedValue)||(i.lastAppliedValue=r,i.onChange?.(r)))};this.vdlgRange?.addEventListener("input",()=>{const i=this._vdialogCfg;if(!i)return;const r=Number(this.vdlgRange.value)/1e3,o=i.min>0?i.min*(i.max/i.min)**r:i.min+(i.max-i.min)*r,a=i.step?Math.round(o/i.step)*i.step:o,c=Math.min(i.max,Math.max(i.min,Number(a.toPrecision(i.step?12:5))));i.value=c,i.lastAppliedValue=c,this.vdlgInput.value=String(c),this.updateValueSlider(c),i.onChange?.(c)}),this.vdlgInput?.addEventListener("input",()=>{const i=this._vdialogCfg,r=Number(this.vdlgInput.value),o=e(r,i);this.vdlgInput.setAttribute("aria-invalid",String(!o)),o&&(i.value=r,this.updateValueSlider(r),i.keyboardOnly||(i.lastAppliedValue=r,i.onChange?.(r)))}),this.vdlgInput?.addEventListener("change",n),this.vdlgInput?.addEventListener("keydown",i=>{i.key==="Enter"&&this._vdialogCfg?.keyboardOnly&&(i.preventDefault(),n())})}bindKeyboardAware(){const t=window.visualViewport;if(!t)return;const e=()=>{if(!this.vdialog||this.vdialog.classList.contains("hidden"))return;const n=Math.max(0,window.innerHeight-t.height-t.offsetTop);this.vdialog.style.paddingBottom=`${n+16}px`,this.vdialog.style.alignItems=n>40?"flex-end":"center"};t.addEventListener("resize",e),t.addEventListener("scroll",e),this.vdlgInput?.addEventListener("focus",()=>setTimeout(e,50)),this.vdlgInput?.addEventListener("blur",()=>setTimeout(e,50))}_fmtTick(t){const e=this._vdialogCfg?.unit||"",n=Number(t),i=String(Number(n.toPrecision(5)));return e?`${i}${e}`:i}setValueDialogMode(t){this.vdialog?.querySelectorAll(".vdlg-tab").forEach(n=>n.classList.toggle("active",n.dataset.mode===t));const e=t==="keyboard";this.vdlgSliderWrap?.classList.toggle("hidden",e),this.vdlgKbWrap?.classList.toggle("hidden",!e),e&&(this.vdlgInput&&this._vdialogCfg&&(this.vdlgInput.value=this._vdialogCfg.value),this.vdlgInput?.focus())}openValueDialog(t){this._dialogPreviousFocus=document.activeElement,this._vdialogCfg=t,t.lastAppliedValue=t.value,this.vdlgInput.setAttribute("aria-invalid","false"),this.vdlgInput.inputMode=t.min<0||t.keyboardOnly||t.step===0?"text":t.integer?"numeric":"decimal",this.vdialog.querySelector('.vdlg-tab[data-mode="slider"]')?.classList.toggle("hidden",!!t.keyboardOnly),this.vdlgTitle&&(this.vdlgTitle.textContent=t.title),this.vdlgUnit&&(this.vdlgUnit.textContent=t.unit||"");const e=this.vdlgRange;e&&(e.min="0",e.max="1000",e.step="1"),this.vdlgMin&&(this.vdlgMin.textContent=this._fmtTick(t.min)),this.vdlgMax&&(this.vdlgMax.textContent=this._fmtTick(t.max)),this.updateValueSlider(t.value),this.vdlgInput&&(this.vdlgInput.value=String(t.value)),this.vdialog?.classList.remove("hidden"),this.setValueDialogMode(t.keyboardOnly?"keyboard":"slider"),t.keyboardOnly||document.getElementById("vdlg-close").focus()}updateValueSlider(t){this.vdlgCur&&(this.vdlgCur.textContent=this._fmtTick(t));const{min:e,max:n}=this._vdialogCfg,i=e>0?Math.log(t/e)/Math.log(n/e):(t-e)/(n-e||1),r=`${Math.min(1,Math.max(0,i))*100}%`;this.vdlgRange.value=String(Math.round(i*1e3)),this.vdlgRange.style.setProperty("--progress",r),this.vdialog.querySelector(".vdlg-ticks").style.setProperty("--progress",r)}closeValueDialog(){this._vdialogCfg?.onClose?.(),this._vdialogCfg=null,this.vdialog?.classList.add("hidden"),this.vdlgInput&&this.vdlgInput.blur(),this.vdialog.style.paddingBottom="",this.vdialog.style.alignItems="",this._dialogPreviousFocus?.focus(),this._dialogPreviousFocus=null}bindDrawerGesture(){const t=this.tabsEl;let e=null,n=!1;t.addEventListener("touchstart",r=>{r.touches.length===1?(e=r.touches[0].clientY,n=!1):e=null},{passive:!0}),t.addEventListener("touchmove",r=>{if(e===null||n||r.touches.length!==1)return;const o=r.touches[0].clientY-e;Math.abs(o)>30&&(this.setPaletteOpen(o<0),n=!0)},{passive:!0});const i=()=>e=null;t.addEventListener("touchend",i,{passive:!0}),t.addEventListener("touchcancel",i,{passive:!0})}buildPalette(t,e){const n=By();this.tabsEl.innerHTML="";let i=n[0];const r=()=>{this.cardsEl.innerHTML="";for(const o of ky(i)){const a=document.createElement("button");a.type="button",a.className="pcard"+(oo(o.ModelID)?"":" unsupported"),a.title=o.ModelID+(oo(o.ModelID)?"":"（引擎暂不支持，仅摆放）");const c=document.createElement("img");c.className="thumb",c.alt="",c.loading="lazy",c.decoding="async";const l=vy(o.glb),u=()=>{c.style.visibility="hidden"};c.addEventListener("error",u,{once:!0}),l?c.src=l:u();const d=document.createElement("div");d.className="pname",d.textContent=o.FriendlyName||o.ModelID,a.append(c,d),c.draggable=!1,a.addEventListener("dragstart",h=>h.preventDefault()),a.addEventListener("click",()=>t(o)),e&&a.addEventListener("pointerdown",h=>e(o,h)),this.cardsEl.appendChild(a)}this.cardsEl.scrollLeft=0};this.tabsEl.setAttribute("role","tablist");for(const o of n){const a=document.createElement("button");a.type="button",a.setAttribute("role","tab"),a.setAttribute("aria-selected",String(o===i)),a.className="tab"+(o===i?" active":""),a.textContent=o,a.addEventListener("click",()=>{i=o,[...this.tabsEl.children].forEach(c=>{c.classList.toggle("active",c.textContent===o),c.setAttribute("aria-selected",String(c.textContent===o))}),r()}),this.tabsEl.appendChild(a)}r()}setPaletteOpen(t){this._paletteOpen=t,this.palette.classList.toggle("collapsed",!t),this.palette.inert=!t,document.getElementById("btn-add").setAttribute("aria-expanded",String(t)),document.body.classList.toggle("palette-open",t)}togglePalette(){this.setPaletteOpen(!this._paletteOpen)}buildWireBar(t,e){this.swatches.innerHTML="";for(const n of yc){const i=document.createElement("button");i.type="button",i.className="swatch",i.setAttribute("aria-pressed",String(n.name===e)),i.textContent=n.name,i.style.background="#"+n.hex.toString(16).padStart(6,"0"),i.title=n.name,i.addEventListener("click",()=>{for(const r of this.swatches.children)r.setAttribute("aria-pressed",String(r===i));t(n.name)}),this.swatches.appendChild(i)}}toggleWireBar(){this.wirebar.classList.toggle("hidden")}showWireBar(){this.wirebar.classList.remove("hidden")}hideWireBar(){this.wirebar.classList.add("hidden")}showComponentSummary(t,e,n){this.componentSummary.dataset.id=t.id,this.componentSummary.innerHTML="";const i=document.createElement("div");i.className="summary-title",i.textContent=t.label,i.title=t.label;const r=document.createElement("div");r.className="summary-head",r.append(i);for(const[a,c,l]of[["详细",'<path d="M11 22H3V2h20v11M6 6h14M6 10h7M6 14h5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m13 16 5 6 5-6z" fill="currentColor"/>',()=>this.onExpandSummary?.(t.id)],["删除",'<path d="M4 4h16v3H4ZM8 2h8v2H8ZM5 8h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="currentColor"/>',n]]){const u=document.createElement("button");u.type="button",u.setAttribute("aria-label",a),u.title=a,u.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${c}</svg>`,u.onclick=l,r.appendChild(u)}this.componentSummary.appendChild(r);const o=Object.entries(ks(t)).filter(([a])=>a!=="锁定"&&a!=="拔出"&&!(a==="开关"&&Zs(t.modelId))).slice(0,2);for(const[a,c]of o){const l=document.createElement("div");l.className="summary-row";const u=a==="低电平"||a==="高电平"?"V":e[a]||"",d=document.createElement("span");d.textContent=a,d.title=a;const h=document.createElement("strong");h.dataset.summaryProperty=a,h.textContent=oh(a==="开关"?Fe(t):c);const f=document.createElement("i");f.textContent=u,l.append(d,h,f),this.componentSummary.appendChild(l)}this.componentSummary.classList.remove("hidden"),this.componentActions.classList.remove("hidden")}openSaveDialog(t,e){this.onSave=e;const n=document.getElementById("save-dialog"),i=document.getElementById("save-name");i.value=t,n.classList.remove("hidden"),i.focus(),i.select()}closeSaveDialog(){document.getElementById("save-dialog").classList.add("hidden"),this.onSave=null}syncSidePanel(){const t=!this.inspector.classList.contains("hidden")||!document.getElementById("more-menu").classList.contains("hidden");document.body.classList.toggle("side-open",t)}showInspector(t,e,n,i){const r=this.inspector.scrollTop;this.inspTitle.textContent=t,this.inspRows.innerHTML="";const o=()=>{const l=document.createElementNS("http://www.w3.org/2000/svg","svg");return l.setAttribute("viewBox","0 0 24 24"),l.setAttribute("width","18"),l.setAttribute("height","18"),l.innerHTML='<path d="M4 18h16M6 16l4-5 3 3 5-7" fill="none" stroke="#2f7de1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',l};for(const l of e){if(l.type==="section"){const h=document.createElement("div");h.className="insp-section";const f=document.createElementNS("http://www.w3.org/2000/svg","svg");f.setAttribute("viewBox","0 0 24 24"),f.innerHTML=l.label==="空间位置"?'<path d="M12 22S4 13 4 8a8 8 0 1 1 16 0c0 5-8 14-8 14Z" fill="currentColor"/><circle cx="12" cy="8" r="2.5" fill="white"/>':'<path d="M8 18v3h8v-3M9 16c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z" fill="none" stroke="currentColor" stroke-width="1.5"/>',h.append(f,document.createTextNode(l.label)),this.inspRows.appendChild(h);continue}if(l.type==="position-lock"){const h=document.createElement("button");h.type="button",h.className="btn insp-position-lock",h.textContent=l.label,h.onclick=l.onClick,this.inspRows.appendChild(h);continue}if(l.type==="note"){const h=document.createElement("div");h.className="row insp-note";const f=document.createElement("span");f.className="row-label",f.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18"><path d="M13 4L6 14h5l-1 6 7-10h-5z" fill="none" stroke="#e0574a" stroke-width="1.6" stroke-linejoin="round"/></svg>',f.append(document.createTextNode(" "+l.label));const m=document.createElement("span");m.className="stat",m.style.color="var(--danger)",m.textContent=l.value||"",h.append(f,m),this.inspRows.appendChild(h);continue}const u=document.createElement("div");u.className="row",u.dataset.property=l.label;const d=document.createElement("span");if(d.className="row-label",d.append(document.createTextNode(l.label)),l.onChart){const h=document.createElement("button");h.className="stat-chart",h.setAttribute("aria-label",`${l.label}时间图表`),h.append(o()),h.onclick=l.onChart,d.append(h)}if(/^(位置|角度)/.test(l.label)&&u.classList.add("coordinate"),l.type==="stat"||l.type==="note-stat"){const h=document.createElement("span");h.className="stat",this.setStatistic(h,l.value),u.append(d,h)}else if(l.type==="value"){u.classList.add("editable");const h=document.createElement("span");h.className="stat",this.setStatistic(h,l.value),u.append(d,h),u.addEventListener("click",()=>l.onClick?.())}else if(l.type==="select"){const h=document.createElement("select");for(const[f,m]of l.options){const _=document.createElement("option");_.value=String(f),_.textContent=m,h.appendChild(_)}h.value=String(l.value),h.disabled=!!l.disabled,h.setAttribute("aria-label",l.label),h.addEventListener("change",()=>l.onChange(h.value)),u.append(d,h)}else{const h=document.createElement("input");h.value=l.value,h.addEventListener("change",()=>l.onChange(h.value)),u.append(d,h)}this.inspRows.appendChild(u)}const a=document.getElementById("btn-insp-del");a&&(a.hidden=!n,a.onclick=n||null);const c=this.inspector.querySelector(".insp-actions");if(c.innerHTML="",i){const l=document.createElement("button");l.className="btn",l.textContent="维修",l.onclick=i,c.appendChild(l)}if(n){const l=document.createElement("button");l.className="btn danger",l.textContent="删除",l.onclick=n,c.appendChild(l)}this.inspector.classList.remove("hidden"),this.inspector.scrollTop=r,this.syncSidePanel()}switchStateText(t){const e=Fe(t)===1;return t.modelId==="Logic Input"?e?"高电平":"低电平":e?"闭合":"断开"}updateSummaryValues(t){if(this.componentSummary.dataset.id!==t.id)return;const e=ks(t);for(const n of this.componentSummary.querySelectorAll("[data-summary-property]")){const i=n.dataset.summaryProperty,r=oh(i==="开关"?Fe(t):e[i]);n.textContent!==r&&(n.textContent=r)}}updateSwitchState(t){if(this.updateSummaryValues(t),this.inspector.classList.contains("hidden"))return;const e=this.inspRows.querySelector('[data-property="开关位置"] select');e&&(e.value=String(Fe(t)));const n=this.inspRows.querySelector('[data-property="当前状态"] .stat');n&&(n.textContent=this.switchStateText(t))}updateInspectorStats(t){if(!t||this.inspector.classList.contains("hidden"))return;const e=t.statistics||{},n={输出状态:Number(e.状态)===1?"H":"L"};for(const[c,l,u]of Rd(t.modelId))n[c]=lo(e[l],u);t.modelId==="Multimeter"&&(n.屏显读数=Mc(t,e)||"—"),t.modelId==="Electricity Meter"&&(n.示数=lo(t.properties?.示数??e.示数??0,"Wh")),t.modelId==="Fuse Component"&&(n.当前状态=ks(t).当前状态);const i=t.modelId==="8bit Input",r=i||t.modelId==="8bit Display";if(r){const c=co(i?t.properties:e);n.十进制显示值=c.decimal,n.二进制显示值=c.binary,n.十六进制显示值=c.hex,n.ASCII显示值=c.ascii}for(const c of this.inspRows.querySelectorAll(".row[data-property]:not(.editable)")){const l=n[c.dataset.property],u=c.querySelector(".stat");l!==void 0&&u&&u.textContent!==l&&(u.replaceChildren(),this.setStatistic(u,l))}const o=this.inspRows.querySelector(".insp-note .row-label"),a=r?"0"in e:Cd(e);o&&(o.lastChild.textContent=" "+(a?"已通电":"尚未通电"))}setStatistic(t,e){const n=String(e??"").match(/^(.*?)\s+(V|A|W|Wh|Ω|F|H|Hz|s|lx|°|°C|A\/V²|V⁻¹)$/);if(!n){t.textContent=e;return}const i=document.createElement("span");i.className="stat-unit",i.textContent=` ${n[2]}`,t.append(document.createTextNode(n[1]),i)}hideInspector(){this._vdialogCfg&&this.closeValueDialog(),this.inspector.classList.add("hidden"),this.inspRows.replaceChildren(),this.chart.close(),this.syncSidePanel()}toast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this.toastEl.classList.add("hidden"),2600)}setExperimentInfo(t){if(this.experimentMeta=t||null,!this.experimentInfo)return;const e=t?.Subject?.trim?.()||"",n=t?.User?.Nickname?.trim?.()||"",i=Number(t?.Stars)||0;if(!e&&!n){this.hideExperimentInfo();return}this.experimentInfoTitle.textContent=e||"未命名实验",this.experimentInfoAuthor.textContent=n?`by ${n}`:"",this.experimentInfoStars.textContent=i>0?String(i):"",this.experimentInfoStar?.setAttribute("aria-label",i>0?`${i} 人收藏`:"收藏"),this.experimentInfo.classList.remove("hidden")}hideExperimentInfo(){this.experimentInfo?.classList.add("hidden")}openExperimentInfo(){if(!this.experimentDialog)return;const t=this.experimentMeta||{},e=t.Subject?.trim?.()||"实验简介",n=t.User?.Nickname?.trim?.()||"",i=Number(t.Stars)||0;this.experimentDialogTitle.textContent=e,this.experimentDialogMeta.textContent=[n?`by ${n}`:"",i>0?`★ ${i}`:"",Number(t.Comments)>0?`${Number(t.Comments)} 条讨论`:""].filter(Boolean).join(" · ")||"社区实验",this.experimentDialogBody.replaceChildren();const r=t.Description,o=Array.isArray(r)?r:r?[r]:[];if(o.length)for(const a of o){const c=document.createElement("p");c.textContent=String(a),this.experimentDialogBody.appendChild(c)}else{const a=document.createElement("p");a.textContent="这个实验还没有简介。",this.experimentDialogBody.appendChild(a)}this.experimentDialog.open||this.experimentDialog.showModal()}closeExperimentDialog(){this.experimentDialog?.open&&this.experimentDialog.close()}openArInfo(){this.arDialog&&(this.arDialog.open||this.arDialog.showModal())}closeArDialog(){this.arDialog?.open&&this.arDialog.close()}setFps(t){this.fpsEl.textContent=`${t>=10?Math.round(t):t.toFixed(1)} fps`}setPerf(t){this.perfEl.textContent=t}updateLabels(t,e,n){const i=new Set,r=n.domElement.clientWidth,o=n.domElement.clientHeight,a=new e.position.constructor;for(const{id:c,world:l,text:u,kind:d}of t){i.add(c);let h=this.labels.get(c);h||(h=document.createElement("div"),h.className=`label ${d}`,h.dataset.componentId=c,this.labelsEl.appendChild(h),this.labels.set(c,h)),h.textContent!==u&&(h.textContent=u),a.copy(l).project(e);const f=a.z>=-1&&a.z<=1;h.style.display=f?"":"none",h.style.left=`${(a.x+1)/2*r}px`,h.style.top=`${(-a.y+1)/2*o}px`}for(const[c,l]of this.labels)i.has(c)||(l.remove(),this.labels.delete(c))}}const ah=[["DEC","decimal"],["BIN","binary"],["HEX","hex"],["ASCII","ascii"]],kM=new _o(.0037,12,8),zM=new Mn(.011,.013),HM=new Mn(.088,.031),VM=new Mn(.078,.029),Ma=[],Sa=new Map;function cl(s,t,e){let n;if(typeof document<"u")n=document.createElement("canvas"),n.width=s,n.height=t;else if(typeof OffscreenCanvas<"u")n=new OffscreenCanvas(s,t);else return null;const i=n.getContext("2d");if(!i)return null;e?.(i);const r=new bi(n);return r.colorSpace=ce,r.anisotropy=4,r}function GM(s){if(!Ma[s]){const t=cl(88,104,e=>{e.font="bold 86px sans-serif",e.textBaseline="middle",e.textAlign="center",e.fillStyle="#fff9e8",e.fillText(String(s+1),44,56)});Ma[s]=new Se({map:t,transparent:!0,depthWrite:!1,toneMapped:!1})}return Ma[s]}function Pd(s){if(!Sa.has(s)){const t=s?3602331:16757553,e=cl(64,64,n=>{const i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"#ffffffff"),i.addColorStop(.42,"#ffffff99"),i.addColorStop(1,"#ffffff00"),n.fillStyle=i,n.fillRect(0,0,64,64)});Sa.set(s,{off:new ke({color:s?1587241:4204819,roughness:.38}),on:new ke({color:t,emissive:t,emissiveIntensity:1.3}),glow:new mo({color:t,map:e,opacity:.7,transparent:!0,depthWrite:!1,blending:jr,toneMapped:!1})})}return Sa.get(s)}function Ur(s,t,e,n,i){return s.name=t,s.raycast=()=>{},s.position.set(e,n,i),s.geometry?.type==="PlaneGeometry"&&(s.rotation.x=-Math.PI/2),s}function WM(s,t){const e=new Oe;e.name="byteBoardOverlay";const n=cl(640,224),i=new Se({map:n,toneMapped:!1}),r=Ur(new Lt(t?VM:HM,i),"byteBoardReadout",0,t?.0202:.021,t?.046:0),o={overlay:e,input:t,leds:[],labels:[],readout:{mesh:r,texture:n}};e.add(r);const a=Pd(t);for(let c=0;c<8;c++){const l=s.userData.pinLocal?.[c],u=l?.x??(c<4?-.06:.06),d=l?.z??[-.07,-.023,.023,.07][c%4],h=Math.sign(u),f=u-h*.012,m=Ur(new Lt(kM,a.off),`byteBoardTerminalLed${c}`,f,.021,d),_=Ur(new Gc(a.glow),`byteBoardTerminalGlow${c}`,f,.024,d);_.scale.setScalar(.019);const g=Ur(new Lt(zM,GM(c)),`byteBoardBitLabel${c}`,u-h*.02,.0202,d);o.leds.push({bitIndex:c,mesh:m,glow:_}),o.labels.push({bitIndex:c,text:String(c+1),mesh:g}),e.add(m,_,g)}return s.add(e),s.userData.byteBoard=o,o.dispose=()=>{s.removeEventListener("removed",o.dispose),s.remove(e),n?.dispose(),i.dispose(),s.userData.byteBoard=null},s.addEventListener("removed",o.dispose),o}function XM({texture:s,text:t,mode:e},n){if(!s)return;const i=s.image.getContext("2d");i.fillStyle=n?"#102521":"#1b1811",i.fillRect(0,0,640,224),i.strokeStyle=i.fillStyle=n?"#67e4b4":"#ffc34d",i.lineWidth=7,i.strokeRect(4,4,632,216),i.textAlign="center",i.textBaseline="middle",i.font="bold 44px sans-serif",i.fillText(e,320,42),i.fillStyle=n?"#e4fff1":"#fff2c9",i.font=`bold ${t.length>4?114:144}px monospace`,i.fillText(t,320,146,595),s.needsUpdate=!0}function YM(s,t){const e=s?.modelId==="8bit Input";if(!t||!e&&s?.modelId!=="8bit Display")return null;const n=t.userData.byteBoard;n&&n.input!==e&&n.dispose();const i=t.userData.byteBoard??WM(t,e),r=e?s.properties:s.statistics,o=bd(r),[a,c]=ah[e?0:Number(s.properties?.状态)]??ah[0];if(i.value===o&&i.mode===a)return i;i.value=o,i.mode=a;const l=co(r);Object.assign(i.readout,{mode:a,value:o,format:l,text:l[c]}),XM(i.readout,e);const u=Pd(e);for(const d of i.leds)d.value=o>>d.bitIndex&1,d.on=d.value===1,d.mesh.material=d.on?u.on:u.off,d.glow.visible=d.on;return i}let ie=null;async function jM(){if(ie)return ie;const s=new URL("./wasm/phy_engine.js",document.baseURI).href;an("engine-js","loading");let t;try{t=await import(s),an("engine-js","ready")}catch(e){throw ro("engine-js",e),e}an("wasm","loading");try{return ie=await t.default({locateFile:e=>`./wasm/${e}`}),an("wasm","ready"),ie}catch(e){throw ro("wasm",e),e}}function Ea(s){const t=new TextEncoder().encode(s),e=ie._malloc(t.length+1);return ie.HEAPU8.set(t,e),ie.HEAPU8[e+t.length]=0,{ptr:e,len:t.length}}function Id(s){if(!s)return null;let t=s;for(;ie.HEAPU8[t]!==0;)t++;return new TextDecoder().decode(ie.HEAPU8.subarray(s,t))}function In(){return Id(ie._phy_engine_last_error())}class qM{constructor(){this.exp=0,this.circuit=0}load(t){this.destroy();const{ptr:e,len:n}=Ea(t),i=ie._pl_experiment_load_from_string(e,n);if(ie._free(e),!i)throw new Error("load failed: "+In());return this.exp=i,i}build(){if(!this.exp)throw new Error("no experiment");const t=ie._pl_pe_circuit_build(this.exp);if(!t)throw new Error("build failed: "+In());return this.circuit=t,t}analyze(t=0){if(!this.circuit)throw new Error("no circuit");if(ie._pl_pe_circuit_set_analyze_type(this.circuit,t)!==0)throw new Error("set_analyze_type failed: "+In());if(t===4&&ie._pl_pe_circuit_set_tr(this.circuit,1e-4,.01)!==0)throw new Error("set_tr failed: "+In());if(ie._pl_pe_circuit_analyze(this.circuit)!==0)throw new Error("analyze failed: "+In())}prepare(t,e,n){let i;const r=[];if(e){const o=t.elements.map(({id:a,modelId:c,properties:l})=>{if(c==="8bit Display")return[a,c];const u=c==="Logic Input"?"开关":c==="8bit Input"?"十进制":null;if(!u)return[a,c,l];const{[u]:d,...h}=l;return r.push([a,u,d]),[a,c,h]});i=JSON.stringify([o,t.wires.map(a=>[a.source,a.sourcePin,a.target,a.targetPin])])}if(this.circuit&&i&&i===this.digitalKey&&this.document===n){for(const[o,a,c]of r){const l=Ea(o),u=Ea(a);try{if(ie._pl_experiment_set_element_property_number(this.exp,l.ptr,l.len,u.ptr,u.len,c)!==0)throw new Error("input update failed: "+In())}finally{ie._free(l.ptr),ie._free(u.ptr)}}this.syncInputs();return}this.load(JSON.stringify(t.toPlsave(void 0,{includeTransient:!0}))),this.build(),this.analyze(0),this.digitalKey=i,this.document=n}digitalClk(){if(this.circuit&&ie._pl_pe_circuit_digital_clk(this.circuit)!==0)throw new Error("digital clock failed: "+In())}syncInputs(){if(this.circuit&&this.exp&&ie._pl_pe_circuit_sync_inputs_from_pl(this.circuit,this.exp)!==0)throw new Error("input sync failed: "+In())}writeBack(){if(!(!this.circuit||!this.exp)&&ie._pl_pe_circuit_write_back_to_pl_ex(this.circuit,this.exp,0,1,-1,-1)!==0)throw new Error("write_back failed: "+In())}dump(t=0){const e=ie._pl_experiment_dump(this.exp,t),n=Id(e);return e&&ie._free(e),n}destroy(){this.digitalKey=void 0,this.document=void 0,this.circuit&&ie?._pl_pe_circuit_destroy(this.circuit),this.exp&&ie?._pl_experiment_destroy(this.exp),this.circuit=0,this.exp=0}}function $M(s,t){const e=new Set,n=new Set(s.elements.map(r=>r.id));for(const r of s.wires)e.add(`${r.source}:${r.sourcePin}`),e.add(`${r.target}:${r.targetPin}`);const i=new Map;for(const r of s.elements.slice()){const o=r.modelId.endsWith(" Gate"),a=t(r.modelId);if(!o&&(!a||r.modelId.startsWith("8bit ")))continue;const c=o?["Yes Gate","No Gate"].includes(r.modelId)?2:3:a.pins.length;for(let l=0;l<c;l++){const u=o?l===c-1:a.outputs.includes(l);if(!u&&(r.modelId==="Comparator"||!e.has(`${r.id}:${l}`)))continue;let d=`${r.id}::level${l}`;for(;n.has(d);)d+="_";n.add(d),i.set(d,{owner:r.id,pin:l,gate:o,output:u,primary:o||l===a.outputs[0]}),s.elements.push({...r,id:d,modelId:"Logic Output",properties:{},statistics:{},broken:!1}),s.wires.push({source:r.id,sourcePin:l,target:d,targetPin:0})}}return i}function Ld(s){const t=s.Properties?.状态;return t===0||t===1?t:void 0}function KM(s,t,e){for(const n of e){const i=s.get(n.Identifier);if(!i)continue;const r=t.get(i.owner)?.statistics,o=Ld(n);!r||o===void 0||(r[i.pin]=o,i.output&&i.primary&&(r.状态=o),i.gate&&!i.output&&(r[`输入${i.pin}`]=o))}}const ZM={"N-MOSFET":[1,2,0],"P-MOSFET":[1,0,2]};function ch(s,t,e){const n=s.get(t)?.modelId,i=ZM[n];return i&&Number.isInteger(e)&&i[e]!==void 0?i[e]:e}function JM(s,t){const e=new Map(s.map(r=>[r.id,r]));let n=!1;const i=t.map(r=>{const o=ch(e,r.source,r.sourcePin),a=ch(e,r.target,r.targetPin);return o===r.sourcePin&&a===r.targetPin?r:(n=!0,{...r,sourcePin:o,targetPin:a})});return n?{elements:s,wires:i}:{elements:s,wires:t}}const QM=new Map([["Half Adder",[0,1,3,2]],["Half Subtractor",[0,1,3,2]],["Full Adder",[0,1,4,2,3]],["Full Subtractor",[0,1,4,2,3]],["Multiplier",[7,6,5,4,1,0,3,2]],["Comparator",[2,0,1]]]);function tS(s,t){const e=new Set(s.map(h=>h.id)),n=new Map,i=(h,f)=>{n.has(h)||n.set(h,new Set),n.get(h).add(f)};for(const h of t)i(h.source,h.sourcePin),i(h.target,h.targetPin);const r=[],o=[],a=new Map,c=([h,f],[m,_])=>{o.push({source:h,sourcePin:f,target:m,targetPin:_})};let l=0;for(const h of s){const{id:f,modelId:m,properties:_={}}=h,g=y=>n.get(f)?.has(y),p=(y,C={})=>{let A;do A=`__chip_${l++}`;while(e.has(A));return r.push({id:A,modelId:y,label:y,position:h.position,rotY:0,properties:C,statistics:{},broken:!1}),A},M=y=>[p("Logic Input",{开关:y}),0];if(m==="JK Flipflop"||m==="T Flipflop"||m==="Real-T Flipflop"){const y=m==="JK Flipflop";r.push(y?h:{...h,modelId:"T Flipflop"});const C=[f,y?3:2],A=[C,null,[f,0],[f,y?2:1]];if(y&&A.push([f,1]),g(1)){const w=p("No Gate");c(C,[w,0]),A[1]=[w,1]}m==="T Flipflop"&&(g(2)&&(A[2]=[p("Logic Output"),0]),c(M(1),[f,0])),a.set(f,A);continue}if(m==="Counter"&&g(5)){const y=p("Counter"),C=p("D Flipflop"),A=[];A[4]=[y,4],A[5]=[C,2],c(A[4],[C,3]);const w=p("Nimp Gate");c([C,0],[w,0]),c(A[4],[w,1]);let I;for(let z=3;z>=0;z--){const v=p("D Flipflop");c([y,z],[v,2]),c([w,2],[v,3]);const b=p(z===3?"Half Subtractor":"Full Subtractor");c([y,z],[b,z===3?3:4]),c([v,0],[b,2]),I&&c(I,[b,3]),I=[b,1];const B=p("Nimp Gate");c([b,0],[B,0]),c([C,0],[B,1]),A[z]=[B,2]}c(I,[p("Logic Output"),0]),a.set(f,A);continue}if(m==="Random Generator"){const y=Array.from({length:4},()=>p("D Flipflop")),C=y.map(z=>[z,0]),A=[y[0],3];C[4]=A;for(const z of y.slice(1))c(A,[z,3]);const w=Math.floor(Math.random()*16),I=g(5)?p("D Flipflop"):null;I&&(C[5]=[I,2],c(A,[I,3]));for(let z=0;z<4;z++)if(c(M(w>>3-z&1),[y[z],2]),I){const v=p("Nimp Gate");c(C[z],[v,0]),c([I,0],[v,1]),C[z]=[v,2]}a.set(f,C);continue}const x=QM.get(m);x&&a.set(f,x.map(y=>[f,y])),m==="Comparator"?r.push({...h,properties:{..._,Ll:_.低电平??_.Ll??0,Hl:_.高电平??_.Hl??3}}):r.push(h)}const u=(h,f)=>a.get(h)?.[f]??[h,f],d=t.map(h=>{const[f,m]=u(h.source,h.sourcePin),[_,g]=u(h.target,h.targetPin);return{...h,source:f,sourcePin:m,target:_,targetPin:g}});return{elements:r,wires:d.concat(o)}}function Ge(s,t){const e=typeof s=="string"&&s.trim()?Number(s):s;return Number.isFinite(e)?e:t}function Ke(s,t){const e=Ge(s,t);return e>0?e:t}const Yr=(s,t,e)=>Math.min(e,Math.max(t,s));function Dd(s){const t=s.properties??{},e=Qi(s.modelId);let n;switch(s.modelId){case"Resistor":n={电阻:s.broken?1e9:Ke(t.电阻,e.电阻)};break;case"Mutual Inductor":n={电感1:s.broken?1e-7:Ke(t.电感1,e.电感1),电感2:Ke(t.电感2,e.电感2),耦合系数:s.broken?1e-7:Yr(Ge(t.耦合系数,e.耦合系数),0,1)};break;case"Transformer":n={输入电压:Ke(t.输入电压,e.输入电压),输出电压:Ke(t.输出电压,e.输出电压)};break;case"N-MOSFET":case"P-MOSFET":n={Kp:s.broken?0:Ge(t.Kp??t.放大系数,e.Kp),lambda:Ge(t.lambda,e.lambda),Vth:Ge(t.Vth??t.阈值电压,e.Vth)};break;case"Transistor":n={BetaF:s.broken?0:Ge(t.BetaF??t.放大系数,e.BetaF)};break;default:return s}return{...s,properties:{...t,...n}}}function Nd(s){const t=s.properties??{},e=Qi(s.modelId);switch(s.modelId){case"Battery Source":{const n=s.broken||Number(t.拔出)===1;return{dc:n?0:Ge(t.电压,e.电压),DCR:n?1e8:Math.max(1e-9,Ge(t.内阻,e.内阻))}}case"Current Source":return{amps:s.broken?0:Ge(t.电流,e.电流),IDCR:Ke(t.内阻,1e9)};case"Student Source":{const n=!s.broken&&Fe({modelId:s.modelId,properties:t})===1;return{dc:n?Ge(t.直流电压??t.电压,e.直流电压):0,DCR:1e-9,ac:n?Ge(t.交流电压,e.交流电压)*Math.SQRT2:0,ACR:1e-9,frequency:Ke(t.频率,e.频率),phase:Ge(t.初始相位,0)}}case"Basic Capacitor":case"Basic Inductor":return{ideal:Number(t.理想模式)===1,RS:s.broken?1e8:Ke(t.内阻,e.内阻),RP:s.broken?.001:1e8,value:s.modelId==="Basic Capacitor"?{电容:Ke(t.电容,e.电容)}:{电感:Ke(t.电感,e.电感)}};case"Slide Rheostat":{const n=Ke(t.额定电阻,e.额定电阻),i=Yr(Ge(t.滑块位置,e.滑块位置),0,1);return{R1:s.broken?1e8:Math.max(1e-5,n*i),R2:s.broken?1e8:Math.max(1e-5,n*(1-i))}}case"Analog Joystick":{const n=Ke(t.额定电阻,e.额定电阻),i={};for(const r of["X","Y"]){const o=Yr(Ge(t[`位置${r}`],0),-1,1),a=Yr((o+1)/2,1e-4,.9999);i[r]=o,i[`${r}1`]=Math.max(1e-5,n*a),i[`${r}2`]=Math.max(1e-5,n*(1-a))}return i}case"Fuse Component":return{R:s.broken?1e9:.5};case"Resistance Box":return{R:s.broken?1e9:Ke(t.电阻,e.电阻)}}}function eS(s,t){const e=[],n=[],i=new Map;for(const l of s){const u=Nd(l);u&&i.set(l.id,{spec:u,pins:new Map})}for(const l of t)i.get(l.source)?.pins.set(Number(l.sourcePin),null),i.get(l.target)?.pins.set(Number(l.targetPin),null);function r([l,u],[d,h]){n.push({source:l,sourcePin:u,target:d,targetPin:h,colorName:"黑色导线"})}for(const l of s){let m=function(p,M,x={}){const y=`${l.id}::${p}`;return e.push({...l,id:y,modelId:M,properties:x,statistics:{},broken:!1}),[[y,0],[y,1]]},g=function(p,M,x,y,C){if(!f&&!(d.has(M)&&d.has(x)))return;const A=m(p,y,C),w=y==="Current Source"?1:0,[I,z]=_(`${p}R`);r(A[w],I),d.set(M,z),d.set(x,A[1-w])};var a=m,c=g;const u=i.get(l.id);if(!u){e.push(Dd(l));continue}const{pins:d,spec:h}=u,f=!d.size,_=p=>m(p,"Resistor",{电阻:h[p]});if(l.modelId==="Current Source")g("IDC",0,1,"Current Source",{电流:h.amps});else if(l.modelId==="Student Source"||l.modelId==="Battery Source")g("DC",0,1,"Battery Source",{电压:h.dc}),l.modelId==="Student Source"&&g("AC",3,2,"Sinewave Source",{电压峰值:h.ac,频率:h.frequency,相位:h.phase});else if(l.modelId==="Slide Rheostat"){const p=_("R1"),M=_("R2");d.set(0,p[0]),d.set(3,p[1]),d.set(1,M[0]),d.set(2,M[1]),r(p[1],M[1])}else if(l.modelId==="Analog Joystick")for(const[p,M]of[["X",0],["Y",3]]){if(!f&&[M,M+1,M+2].filter(C=>d.has(C)).length<2)continue;const x=_(`${p}1`),y=_(`${p}2`);r(x[1],y[0]),d.set(M,x[0]),d.set(M+1,x[1]),d.set(M+2,y[1])}else if(h.value){const p=l.modelId==="Basic Capacitor",[M,x]=m(p?"C":"L",l.modelId,h.value);if(d.set(0,M),d.set(1,x),!h.ideal){const y=_("RS");if(r(x,y[0]),d.set(1,y[1]),p){const C=_("RP");r(M,C[0]),r(y[1],C[1])}}}else{const[p,M]=_("R");d.set(0,p),d.set(1,M)}for(const[p,M]of d)M||d.set(p,m(`open${p}`,"Resistor",{电阻:1e8})[0])}if(!i.size)return{elements:e,wires:t};const o=t.map(l=>{const u={...l};for(const d of["source","target"]){const h=`${d}Pin`,f=i.get(l[d])?.pins.get(Number(l[h]));f&&([u[d],u[h]]=f)}return u});return{elements:e,wires:o.concat(n)}}function Or(s,t,e,n){const i=e*n;[e,n,i].every(Number.isFinite)&&(s[`瞬间电压${t}`]=e,s[`瞬间电流${t}`]=n,s[`瞬间功率${t}`]=i,s[`电压${t}`]=Math.abs(e),s[`电流${t}`]=Math.abs(n),s[`功率${t}`]=i)}function nS(s,t){if(s.modelId==="Resistor"){const o=s.statistics?.电压;if(Number.isFinite(o)){const a=o/Dd(s).properties.电阻;Object.assign(s.statistics,{电流:a,功率:o*a,瞬间电压:o,瞬间电流:a,瞬间功率:o*a})}return}const e=Nd(s);if(!e)return;const n=t.get(s.id),i=s.statistics={};if(!n)return;const r=o=>Number.isFinite(n[o]?.电压)?n[o].电压/e[o]:NaN;if(s.modelId==="Current Source"){const o=n.IDC?.电压,a=n.IDCR?.电压;if(!Number.isFinite(o)||!Number.isFinite(a))return;const c=-o-a;Object.assign(i,{电压:c,电流:e.amps,功率:c*e.amps})}else if(s.modelId==="Battery Source"||s.modelId==="Student Source")for(const[o,a]of[["DC",""],["AC","1"]]){if(o==="AC"&&s.modelId!=="Student Source")continue;const c=n[o];if(!Number.isFinite(c?.电压))continue;const l=Number.isFinite(c.电流)?-c.电流:r(`${o}R`);Or(i,a,c.电压,l)}else if(s.modelId==="Slide Rheostat")Or(i,"",n.R1?.电压,r("R1")),Or(i,"1",n.R2?.电压,r("R2"));else if(s.modelId==="Analog Joystick")for(const o of["X","Y"]){const a=`${o}1`,c=n[a]?.电压;Number.isFinite(c)&&(i[`位置${o}`]=e[o],i[`电压${o}`]=c,i[`电流${o}`]=r(a))}else if(e.value){const o=s.modelId==="Basic Capacitor",a=o?n.C:n.L;if(!Number.isFinite(a?.电压))return;const c=a.电压+(e.ideal||o?0:n.RS?.电压),l=e.ideal||!o?a.电流:r("RS");Number.isFinite(c)&&Number.isFinite(l)&&Object.assign(i,{电压:c,电流:l,功率:c*l})}else Or(i,"",n.R?.电压,r("R"))}const Tc=new Map([["Light-Emitting Diode",[[0,1]]],["Dual Light-Emitting Diode",[[0,1],[1,0]]],["Color Light-Emitting Diode",[[0,3],[1,3],[2,3]]],["Basic Diode",[[0,1]]],["Photodiode",[[0,1]]],["Incandescent Lamp",[[0,1]]]]);function Kn(s,t){const e=Number(s);return Number.isFinite(e)&&e>0?e:t}function Ud({modelId:s,properties:t={}}){if(s==="Incandescent Lamp")return t.额定电压==null&&t.额定功率==null&&Kn(t.电阻,0)?{resistance:Number(t.电阻)}:{resistance:Kn(t.额定电压,3)**2/Kn(t.额定功率,.85)};if(s==="Basic Diode")return{resistance:1e-6};if(s==="Photodiode"){const r=Number(t.响应系数??.1);return{resistance:100,photocurrent:Kn(t.亮度,0)*Kn(r,0)*1e-4}}const e=1380650524e-32*300.15/16021765314e-29,n=Kn(t.工作电流,.01),i=e*Math.log1p(n/2e-14);return{workingCurrent:n,offset:Math.max(0,Kn(t.前向压降,2.1024259)-i),resistance:Kn(t.工作电压,3)/n}}function iS(s,t){const e=[],n=[],i=new Map;for(const l of s)Tc.has(l.modelId)&&i.set(l.id,new Map);if(!i.size)return{elements:s,wires:t};for(const l of t)i.get(l.source)?.set(String(l.sourcePin),null),i.get(l.target)?.set(String(l.targetPin),null);function r(l,u){n.push({source:l.id,sourcePin:l.pin,target:u.id,targetPin:u.pin,colorName:"黑色导线"})}for(const l of s){let d=function(m,_,g={}){const p=`${l.id}::${m}`;return e.push({id:p,modelId:_,properties:g,statistics:{},broken:!1,label:l.label,position:l.position??{x:0,y:0,z:0},rotY:l.rotY??0}),[{id:p,pin:0},{id:p,pin:1}]},h=function(m,_){const g=u.get(String(m));g?r(g,_):u.set(String(m),_)};var a=d,c=h;const u=i.get(l.id);if(!u){e.push(l);continue}const f=Ud(l);for(const[m,[_,g]]of Tc.get(l.modelId).entries()){if(l.broken||!u.has(String(_))||!u.has(String(g)))continue;const p=m+1;if(l.modelId==="Incandescent Lamp"){const[w,I]=d("R1","Resistor",{电阻:f.resistance});h(_,w),h(g,I);continue}const[M,x]=d(`D${p}`,"Basic Diode");h(_,M);let y=x;if(f.workingCurrent){const[w,I]=d(`V${p}`,"Battery Source",{电压:f.offset});r(x,w),y=I}else if(l.modelId==="Photodiode"){const[w,I]=d("S1","Current Source",{电流:f.photocurrent}),[z,v]=d("RS1","Resistor",{电阻:1e8});r(x,w),r(M,I),r(M,z),r(x,v)}const[C,A]=d(`R${p}`,"Resistor",{电阻:f.resistance});r(y,C),h(g,A)}for(const[m,_]of u)_||u.set(m,d(`open_${m}`,"Resistor",{电阻:1e8})[0])}const o=t.map(l=>{const u={...l};for(const d of["source","target"]){const h=`${d}Pin`,f=i.get(u[d])?.get(String(u[h]));f&&(u[d]=f.id,u[h]=f.pin)}return u});return{elements:e,wires:o.concat(n)}}function sS(s,t){const e=Tc.get(s.modelId);if(!e)return;const n=s.statistics={},i=t.get(s.id);if(s.broken||!i)return;const{resistance:r,workingCurrent:o}=Ud(s);if(!(!Number.isFinite(r)||r<=0))for(let a=1;a<=e.length;a++){const c=i[`R${a}`]?.电压;if(!Number.isFinite(c))continue;const l=c/r;if(s.modelId==="Incandescent Lamp"){const _=c*l;Object.assign(n,{电压:c,电流:l,功率:_,电阻:r,瞬间电压:c,瞬间电流:l,瞬间功率:_});return}const u=i[`D${a}`]?.电压,d=o?i[`V${a}`]?.电压:0;if(!Number.isFinite(u)||!Number.isFinite(d))continue;const h=u+d,f=h*l;if(e.length===1&&Object.assign(n,{电压:h,电流:l,功率:f}),!o)return;n[`电压${a}`]=h,n[`电流${a}`]=l,n[`功率${a}`]=f;const m=u>0?Math.max(0,l/o):0;if(n[`亮度${a}`]=e.length===3?Math.min(1.5,m):m,e.length===1)n.亮度=m;else{const _=e.length===2&&a===2?-1:1;n.电流=(n.电流??0)+_*l,n.功率=(n.功率??0)+f,e.length===2&&a===1&&(n.电压=h+c)}}}const Od=new Set(["Buzzer","Electric Bell","Musical Box","Simple Instrument"]);function On(s,t){return Number.isFinite(s)&&s>0?s:t}function rS(s){for(const t of[s.properties?.环境亮度,s.statistics?.环境亮度])if(Number.isFinite(t)&&t>=0)return t}function oS(s,t){const e=On(s.暗电阻,1e6);if(t===void 0)return On(s.电阻,e);if(t<=1)return e;const n=On(s.亮电阻,1e4),i=t<=10?e*(n/e)**Math.log10(t):n/10**(On(s.响应系数,.6)*(Math.log10(t)-1));return On(i,e)}function Fd(s){const t=s.properties||{};if(Od.has(s.modelId)){const e=On(t.额定电压,3),n=On(t.额定功率,.3);return{resistance:s.broken?1e9:On(e**2/n,30),ratedVoltage:e,ratedPower:n}}if(s.modelId==="Electric Fan")return{resistance:s.broken?1e9:On(t.额定电阻,1)};if(s.modelId==="Photoresistor"){const e=rS(s);return{resistance:s.broken?.01:oS(t,e),lux:e}}return null}function aS(s,t){const e=new Map,n=s.map(r=>{if(r.modelId==="Spark Gap"&&r.properties?.开关==null)return{...r,properties:{...r.properties,开关:0}};const o=Fd(r);if(!o)return r;const a=`${r.id}::demoR`;return e.set(r.id,a),{...r,id:a,modelId:"Resistor",broken:!1,properties:{电阻:o.resistance},statistics:{}}}),i=t.map(r=>({...r,source:e.get(r.source)??r.source,target:e.get(r.target)??r.target}));return{elements:n,wires:i}}function cS(s,t,e,n){if(s.broken)return!1;const r=s.modelId==="Simple Instrument"&&Number(s.properties?.理想模式)===1?e/t.ratedVoltage:n/t.ratedPower;return s.modelId==="Buzzer"?e>0&&r+Number.EPSILON>=.2:r+Number.EPSILON>=.8}function lS(s,t){const e=t.get(s.id)?.demoR?.电压;if(!Number.isFinite(e))return;const n=Fd(s);if(!n)return;const i=e/n.resistance,r=e**2/n.resistance,o={...s.statistics,电压:e,电流:i,功率:r,瞬间电压:e,瞬间电流:i,瞬间功率:r};Od.has(s.modelId)&&(o.激活=Number(cS(s,n,e,r))),s.modelId==="Photoresistor"&&(o.电阻=n.resistance,n.lux!==void 0?o.环境亮度=n.lux:delete o.环境亮度),s.statistics=o}function lh(s){for(const t of s){const e=t.statistics?.环境亮度;t.statistics=t.modelId==="Photoresistor"&&Number.isFinite(e)?{环境亮度:e}:{}}}function uh(s){const t=new Map;function e(n,i){t.has(n)||t.set(n,Object.create(null));const r=t.get(n);r[i]=(r[i]||0)+1}for(const n of s)e(n.source,n.sourcePin),e(n.target,n.targetPin);return t}function uS(s,t,e){const n=new Map;function i(l){for(;n.has(l);){const u=n.get(l);n.has(u)&&n.set(l,n.get(u)),l=u}return l}for(const l of s.wires){const u=i(`${l.source}:${l.sourcePin}`),d=i(`${l.target}:${l.targetPin}`);u!==d&&n.set(u,d)}const r=new Set;for(const l of s.elements)if(l.modelId==="Comparator"&&r.add(i(`${l.id}:2`)),!!Mi.has(l.modelId))for(const u of Object.keys(t.get(l.id)||{}))r.add(i(`${l.id}:${u}`));let o;const a=new Set;for(const l of s.elements){if(a.add(l.id),Mi.has(l.modelId)||l.modelId==="Comparator")continue;const u=e.get(l.id)??e.get(l.id.slice(0,l.id.lastIndexOf("::"))),d=u?.modelId==="Battery Source"||u?.modelId==="Student Source",h=l.modelId==="Battery Source"||l.modelId==="Student Source";for(const f of Object.keys(t.get(l.id)||{})){if(r.has(i(`${l.id}:${f}`)))continue;const m=Number(f),_=d&&h&&m===1?0:e.has(l.id)?1:h?3:2;(!o||_<o.rank)&&(o={id:l.id,pin:m,rank:_})}}if(!o)return!1;let c="__ground__";for(;a.has(c)||e.has(c);)c+="_";return s.elements.push({id:c,modelId:"Ground Component",label:"Ground",position:{x:0,y:-10,z:0},rotY:0,properties:{},statistics:{},broken:!1}),s.wires.push({source:c,sourcePin:0,target:o.id,targetPin:o.pin,colorName:"黑色导线"}),!0}function hS(s,t){const e=s.elements.filter(h=>oo(h.modelId)),n=new Set(e.map(h=>h.id)),i=s.wires.filter(h=>n.has(h.source)&&n.has(h.target));if(!i.length)return null;const r=uh(i),o=e.filter(h=>r.has(h.id)),a=new Map(o.map(h=>[h.id,h])),c=Object.assign(new js,structuredClone({elements:o,wires:i}));for(const h of c.elements)h.properties??={},h.modelId==="Logic Output"&&delete h.properties.状态,h.modelId==="Logic Input"&&(h.properties.开关??=0);const l=$M(c,t);for(const h of[IM,JM,tS,eS,Xy,iS,aS]){const{elements:f,wires:m}=h(c.elements,c.wires);c.elements=f,c.wires=m}if(!c.elements.length||!c.wires.length)return null;const u=uh(c.wires),d=c.elements.every(h=>Mi.has(h.modelId));if(!d&&!c.elements.some(h=>h.modelId==="Ground Component")&&!uS(c,u,a))return{error:"无法安全选择模拟接地点：请给模拟支路添加独立接地，避免短接数字总线"};for(const h of c.elements)h.modelId!=="Battery Source"||Number(h.properties.拔出)!==1||(h.modelId="Resistor",h.properties={电阻:1e8});return{sub:c,digitalOnly:d,originals:a,external:r,solverPins:u,probes:l}}function dS(s,t,e,n){if(!t||s.modelId==="Multimeter"&&(!e[0]||!e[1]))return;const i=s.modelId==="Electricity Meter";if(i){if((!(e[0]||e[2])||!(e[1]||e[3])||!Number.isFinite(t.RV?.电压))&&delete t.RV,Number.isFinite(t.RC?.电压)||delete t.RC,!t.RV&&!t.RC)return}else if(!Number.isFinite(t.R1?.电压)){const o=t.SRC?.电流;s.modelId==="Multimeter"&&Number.isFinite(o)&&(s.statistics={瞬间电流:o,电流:Math.abs(o)});return}const r=jy(i?{...s,properties:{...s.properties}}:s,t,e,0);r&&(i&&(t.RV||delete r.statistics.电压,t.RC||delete r.statistics.电流,(!t.RV||!t.RC)&&delete r.statistics.功率),s.statistics=r.statistics,r.broken&&!s.broken&&(s.broken=!0,n(s)))}function fS({originals:s,external:t,solverPins:e,probes:n},i,r){const o=new Map;for(const a of i){const c=a.Identifier;if(n.has(c))continue;const l=s.get(c),u=a.Statistics||{};if(l?.modelId==="Logic Output"){const _=Ld(a);_!==void 0&&(l.statistics.状态=_);continue}if(l?.modelId==="8bit Input"||l?.modelId==="8bit Display"){if(l.modelId==="8bit Display"&&!Number.isFinite(u.十进制)&&!Object.keys(u).some(_=>/^[0-7]$/.test(_)&&Number.isFinite(u[_])))continue;l.statistics=LM(l,u);continue}if(l&&(Mi.has(l.modelId)||l.modelId==="Comparator"))continue;const d=e.get(c);if(!d?.[0]||!d[1])continue;if(l){if(!Number.isFinite(u.电压))continue;l.statistics=u;const _=Number(l.properties?.电阻);_>0&&(l.statistics.电流=+(u.电压/_).toFixed(6),l.statistics.功率=+(u.电压**2/_).toFixed(6));continue}const h=c.lastIndexOf("::");if(h<0)continue;const f=c.slice(0,h);if(!s.has(f))continue;const m={};Number.isFinite(u.电压)&&(m.电压=u.电压),Number.isFinite(u.电流)&&(m.电流=u.电流),!(m.电压===void 0&&m.电流===void 0)&&(o.has(f)||o.set(f,Object.create(null)),o.get(f)[c.slice(h+2)]=m)}KM(n,s,i);for(const a of s.values()){const c=t.get(a.id);Object.keys(c).length<2||(nS(a,o),sS(a,o),lS(a,o),sl.has(a.modelId)&&dS(a,o.get(a.id),c,r))}}const Bd=()=>document.getElementById("loading"),pS=()=>document.getElementById("loading-fill"),kd=()=>document.getElementById("loading-status");function uo(s,t){const e=pS();e&&s!=null&&(e.style.width=`${Math.max(0,Math.min(100,s))}%`);const n=kd();n&&t&&(n.textContent=t)}function mS(){const s=Bd();s&&(s.classList.add("hidden"),setTimeout(()=>s.remove(),400))}function gS(s){if(!Bd())return;const e=kd();e&&(e.textContent="加载失败："+s,e.classList.add("error"))}const zd="phyweb.autosave.v1",ll="phyweb.works.v1";function Hd(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function ul(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch(e){return console.warn("localStorage write failed",e),!1}}function _S(s){return ul(zd,{savedAt:Date.now(),doc:s})}function vS(){const s=Hd(zd,null);return!s||!s.doc?null:s}function hl(){const s=Hd(ll,[]);return Array.isArray(s)?s:[]}function xS(s,t,e=null){const n=hl(),r={id:`${Date.now().toString(36)}-${Math.random().toString(16).slice(2,6)}`,name:s||"未命名作品",savedAt:Date.now(),doc:t,thumbnail:e};n.unshift(r);const o=n.slice(0,30);return ul(ll,o)?r:null}function yS(s){const t=hl().filter(e=>e.id!==s);ul(ll,t)}const Vd="/community-api";let Nn=null;async function Gd(s,t){if(gi())return my(s,t);const e={"Content-Type":"application/json","x-API-Version":"2502"};Nn?.token&&(e["x-API-Token"]=Nn.token),Nn?.authCode&&(e["x-API-AuthCode"]=Nn.authCode);const n=await fetch(Vd+s,{method:"POST",headers:e,body:JSON.stringify(t)}),i=n.headers.get("x-api-token"),r=n.headers.get("x-api-authcode");if(Nn&&(i&&(Nn.token=i),r&&(Nn.authCode=r)),!n.ok)throw new Error(`HTTP ${n.status}`);const o=await n.json();if(o.Status!==200)throw new Error(o.Message||`Status ${o.Status}`);return o}async function Wd(){if(gi()||Nn)return;const s={"Content-Type":"application/json","x-API-Version":"2502"},t=await fetch(Vd+"/Users/Authenticate",{method:"POST",headers:s,body:JSON.stringify({Login:null,Password:null,Version:2411,Device:{Identifier:"0d1a760b44023875d2123f2cfcb56dad",Language:"Chinese"}})});if(!t.ok)throw new Error(`鉴权失败 HTTP ${t.status}`);const e=await t.json();if(e.Status!==200)throw new Error(e.Message||"鉴权失败");Nn={token:t.headers.get("x-api-token")||e.Token||null,authCode:t.headers.get("x-api-authcode")||e.AuthCode||null}}function MS(s){return s?s.$values||s:[]}async function SS({category:s="Experiment",take:t=18,sort:e=0,from:n=null}={}){await Wd();const i=await Gd("/Contents/QueryExperiments",{Query:{Category:s,Languages:[],ExcludeLanguages:[],Tags:null,ExcludeTags:null,ModelTags:null,ModelID:null,ParentID:null,UserID:null,Special:null,From:n,Skip:0,Take:t,Days:0,Sort:e,ShowAnnouncement:!1}});return MS(i.Data)}async function ES(s){await Wd();const e=(await Gd("/Contents/GetExperiment",{ContentID:s})).Data;if(!e)throw new Error("实验为空或不存在");let n=e.StatusSave;if(typeof n=="string")try{n=JSON.parse(n)}catch{n=null}if(!n||!Array.isArray(n.Elements))throw new Error("该作品不是电路实验或存档不可读");if(Number(e.Type)!==0)throw new Error("该作品不是电路实验（类型 "+e.Type+"）");return{meta:e,status:n}}function bS({meta:s,status:t}){return{Type:s.Type??0,Experiment:{ID:s.ID??null,Type:s.Type??0,Components:t.Elements.length,Subject:s.Subject??null,StatusSave:JSON.stringify(t),CameraSave:typeof s.CameraSave=="string"?s.CameraSave:JSON.stringify(s.CameraSave||{}),Version:s.Version??2404,CreationDate:s.CreationDate??Date.now(),Paused:!1,Summary:s.Summary??null,Plots:s.Plots??null},Summary:s.Summary??null,CreationDate:s.CreationDate??0,Speed:1,SpeedMinimum:2e-4,SpeedMaximum:2,SpeedReal:0,Paused:!1,Version:0,CameraSnapshot:null,Plots:[],Widgets:[],WidgetGroups:[],Bookmarks:{},Interfaces:{"Play-Expanded":!1,"Chart-Expanded":!1}}}const en=.74,nn=.7,Zn=s=>s,ue=(s,t,e)=>Math.min(e,Math.max(t,s)),hh=(s,t)=>t.pointerType==="touch"?Math.hypot(t.clientX-s.px,t.clientY-s.py)>8:wc(s,t),wS=[{label:"位置 X",axis:"x",min:-en,max:en},{label:"位置 Y",axis:"z",min:-nn,max:nn},{label:"位置 Z",axis:"y",offset:De,min:-De,max:De},{label:"角度 X",rotation:"rotX"},{label:"角度 Y",rotation:"rotZ"},{label:"角度 Z",rotation:"rotY"}];function dh(s,{axis:t,offset:e=0,rotation:n}){if(t)return Number((s.position[t]-e).toFixed(2));const i=(s[n]||0)*180/Math.PI%360;return Number((i<0?i+360:i).toFixed(2))%360}function fh(s,t){t.position.set(s.position.x,s.position.y,s.position.z),t.rotation.set(s.rotX||0,s.rotY||0,s.rotZ||0,"YXZ")}const ba={直流电压:"V",交流电压:"V",最大电压:"V",熔断电流:"A",示数:"Wh",亮电阻:"Ω",暗电阻:"Ω",最小电阻:"Ω",最大电阻:"Ω",响应时间:"s",环境亮度:"lx",Is:"A",Temp:"°C",Vth:"V",Kp:"A/V²",lambda:"V⁻¹",电压:"V",输出电压:"V",输入电压:"V",电压1:"V",电压2:"V",电压3:"V",电流:"A",电流1:"A",电流2:"A",电流3:"A",额定电流:"A",额定电压:"V",额定功率:"W",耐压:"V",反向耐压:"V",击穿电压:"V",前向压降:"V",工作电流:"A",最大电流:"A",工作电压:"V",正向阈值:"V",负向阈值:"V",低电平:"V",高电平:"V",低电准位:"V",高电准位:"V",Ll:"V",Hl:"V",电阻:"Ω",电阻1:"Ω",电阻2:"Ω",内阻:"Ω",电容:"F",电感:"H",电感1:"H",电感2:"H",功率:"W",最大功率:"W",频率:"Hz",额定电阻:"Ω",耦合系数:"",占空比:"",开关:"",状态:""},wa={电压:{min:.5,max:10,step:.1},输出电压:{min:.5,max:10,step:.1},输入电压:{min:.5,max:20,step:.1},电流:{min:0,max:5,step:.01},电阻:{min:0,max:1e3,step:1},额定电阻:{min:1,max:1e5,step:1},内阻:{min:0,max:10,step:.1},电容:{min:1e-12,max:1,step:0},电感:{min:1e-6,max:1e3,step:0},工作电流:{min:.001,max:.1,step:0},耦合系数:{min:0,max:1,step:.001}},Xd={Resistor:{电阻:{min:.1,max:1e6,step:0}},"Resistance Box":{电阻:{min:.1,max:1e4,step:0}},"Electricity Meter":{额定电流:{min:1,max:100,step:.01}},Transformer:{输入电压:{min:1,max:1e4,step:0},输出电压:{min:1,max:1e4,step:0},耦合系数:{min:0,max:1,step:1e-4}}};function TS(s,t,e){const n=Xd[e]?.[s];if(n)return n;const i=Number(t)||0;return e==="Transistor"&&s==="Is"?{min:i>0?Math.min(i/100,1e-20):1e-20,max:Math.max(i*100,1e-8),keyboardOnly:!0}:["N-MOSFET","P-MOSFET"].includes(e)&&s==="Kp"?{min:i>0?Math.min(i/100,1e-9):1e-9,max:Math.max(i*100,.1),keyboardOnly:!0}:s==="开关"&&["SPDT Switch","DPDT Switch"].includes(e)?{min:0,max:2,step:1}:s==="十进制"&&e==="8bit Input"?{min:0,max:255,step:1,integer:!0}:s==="电感1"||s==="电感2"?wa.电感:s==="滑块位置"&&e==="Slide Rheostat"?{min:0,max:1,step:.01}:wa[s]?wa[s]:{min:0,max:Math.max(i*4,10),step:i<1?.01:.1}}function AS(s,t,e,n){const i=Number(s);if(!Number.isFinite(i))return String(s);if(e==="Transistor"&&n==="Is"||Math.abs(i)<.1||n==="耦合系数"||e==="Electricity Meter"&&n==="额定电流"||t==="F"||t==="H"||["N-MOSFET","P-MOSFET"].includes(e)&&n==="Kp")return t?`${String(i)} ${t}`:String(i);const o=Math.abs(i),a=String(Number(i.toFixed(o>=100?0:o>=10?1:2)));return t?`${a} ${t}`:a}class RS{constructor(t){this.canvas=t,this.world=xy(t),this.ui=new BM,this.ui.onExpandSummary=e=>this.openComponentDetails(e),this.ui.onInspectorClose=()=>{this.ui.hideInspector();const e=this.experiment.getElement(this.rails.selection);e&&(this.showComponentSummary(e),this.ui.componentSummary.querySelector('[aria-label="详细"]')?.focus())},this.experiment=new js,this.experiment.useWebTable(De),this.engine=new qM,this.rails={mode:"idle",selection:null,placing:null,dragging:null,pendingWire:null},this.elementObjects=new Map,this.wireSystem=new MM(this.world.scene),this.raycaster=new lx,this.pointer=new et,this.plane=Ey(),this.hover=null,this.wireColor="蓝色导线",this.running=!0,this._selectBox3=new Pe,this._overlayPoint=new R,this._selectBox=new ux(this._selectBox3,3112417),this._selectBox.visible=!1,this.world.scene.add(this._selectBox),this._wirePreview=null,this._simTimer=null}async init(t){const e=performance.now();this._onReady=t,this.ui.buildPalette(n=>{performance.now()-(this._palSkipClick||0)<350||this.beginPlacing(n)},(n,i)=>this.beginPaletteDrag(n,i)),this.ui.buildWireBar(n=>{this.wireColor=n,this.ui.toast(`已选中 ${n}。`)},this.wireColor),this.bindUI(),this.bindPointer(),this.bindPaletteDrag(),window.addEventListener("resize",()=>this.onResize()),uo(40,"正在加载房间…"),await My(this.world.roomGroup),uo(70,"正在启动电路引擎…"),await jM(),an("editor-ready","loading"),this.firstFrameMs=performance.now()-e,this.ui.setPerf(`首屏 ${this.firstFrameMs.toFixed(0)} ms`),this.loop(),requestAnimationFrame(()=>requestAnimationFrame(async()=>{try{gi()||await this.restoreAutosave()}catch{}this._onReady?.()}))}bindUI(){const t=document.createElement("input");t.type="file",t.accept=".plsave,.sav,.json",t.addEventListener("change",()=>{const u=t.files[0];u&&u.text().then(d=>this.loadJson(JSON.parse(d)))});const e=document.getElementById("btn-add");e.onclick=()=>{c(!1),this.ui.hideInspector(),document.getElementById("speed-bar").classList.add("hidden"),this.ui.togglePalette(),e.classList.toggle("active",this.ui._paletteOpen)};const n=document.getElementById("btn-pause");n.onclick=()=>{this.hasSimulated?(this.running=!this.running,this.ui.toast(this.running?"已继续":"已暂停")):(this.running=!0,this.simulate(!0),this.ui.toast("仿真已启动 · 再按暂停")),this.syncSimulationButton()},this.syncSimulationButton(),this.speedRate=1,this._clockCostMs=.1;const i=document.getElementById("speed-label"),r=document.getElementById("speed-slider");this.syncSpeed=()=>{if(i&&(i.textContent=`${this.speedRate}轮/s`),r){r.value=String(this.speedRate);const u=Number(r.max);r.style.setProperty("--progress",`${(this.speedRate-1)/Math.max(1,u-1)*100}%`)}},document.getElementById("btn-speed").onclick=()=>{this.ui.setPaletteOpen(!1),document.getElementById("speed-bar").classList.toggle("hidden")},r?.addEventListener("input",()=>{this.speedRate=Number(r.value)||1,this.syncSpeed()}),this.syncSpeed();const o=document.getElementById("btn-more"),a=document.getElementById("more-menu"),c=u=>{a.classList.toggle("hidden",!u),o.classList.toggle("active",u),o.setAttribute("aria-expanded",String(u)),u&&(this.ui.hideInspector(),this.ui.componentSummary.classList.add("hidden"),this.ui.componentActions.classList.add("hidden"),this.ui.setPaletteOpen(!1)),u||document.getElementById("io-menu")?.classList.add("hidden"),this.ui.syncSidePanel()};document.getElementById("menu-close").onclick=()=>c(!1),o.onclick=u=>{u.stopPropagation(),c(a.classList.contains("hidden"))};const l=document.getElementById("io-menu");document.addEventListener("pointerdown",u=>{a.contains(u.target)||o.contains(u.target)||u.target.closest("#right-tools, #speed-bar")||l&&!l.classList.contains("hidden")&&l.contains(u.target)||(a.classList.contains("hidden")||c(!1),l?.classList.add("hidden"))}),a.querySelectorAll("[data-act]").forEach(u=>{u.onclick=()=>{const d=u.dataset.act;if(d==="io"){const h=u.getBoundingClientRect();l&&(l.style.top=`${Math.min(h.top,window.innerHeight-120)}px`,l.style.bottom="auto",l.classList.toggle("hidden"));return}c(!1),d==="share"?this.ui.toast("分享功能暂未开放"):d==="new"?this.reset():d==="community"?this.openCommunityPanel():d==="publish"?this.ui.toast("发布功能暂未开放（可先保存到本地）"):d==="save-work"?this.saveToLocal():d==="works"&&this.openWorksPanel()}}),l?.querySelectorAll("button").forEach(u=>{u.onclick=()=>{l.classList.add("hidden"),u.dataset.act==="export"?gi()?Xr("editor:export"):this.save():u.dataset.act==="import"&&t.click()}}),document.getElementById("works-close")?.addEventListener("click",()=>this.closeWorksPanel()),document.getElementById("works-more")?.addEventListener("click",()=>this.ui.toast("本地作品保存在此设备")),document.getElementById("community-close")?.addEventListener("click",()=>this.closeCommunityPanel()),document.getElementById("community-refresh")?.addEventListener("click",()=>this.loadCommunityList()),document.getElementById("community-sort")?.addEventListener("change",()=>this.loadCommunityList()),document.getElementById("btn-back").onclick=()=>{gi()?Xr("editor:back"):this.ui.toast("返回")},document.getElementById("btn-wire").onclick=()=>this.ui.toggleWireBar(),document.getElementById("btn-info").onclick=()=>this.ui.openExperimentInfo(),document.getElementById("btn-ar").onclick=()=>this.ui.openArInfo(),this.bindJoystick()}syncSimulationButton(){const t=document.getElementById("btn-pause");if(!t)return;const e=this.hasSimulated&&this.running,n=e?"暂停仿真":this.hasSimulated?"继续仿真":"开始仿真";t.dataset.running=String(e),t.title=n,t.setAttribute("aria-label",n)}applyJoystick(){const t=this._joy;if(!t)return;const{camera:e,controls:n}=this.world,i=e.position.clone().sub(n.target),r=new gc().setFromVector3(i);r.theta+=t.x*.04,r.phi=ue(r.phi+t.y*.03,Math.PI*.14,Math.PI*.46),e.position.copy(n.target).add(i.setFromSpherical(r)),this.clampCamera(),e.lookAt(n.target)}resetView(){const{camera:t,controls:e}=this.world;t.position.copy(this.world.DEFAULT_CAM),e.target.copy(this.world.DEFAULT_TARGET),e.update()}bindJoystick(){const t=document.getElementById("joystick"),e=38;let n=null,i=null;const r=()=>{clearTimeout(n),n=null,i=null,this._joy=null},o=a=>{if(!i||i.id!==a.pointerId)return;if(Math.hypot(a.clientX-i.x,a.clientY-i.y)>12){clearTimeout(n),n=null;const l=t.getBoundingClientRect();this._joy={x:ue((a.clientX-(l.left+l.width/2))/e,-1,1),y:ue((a.clientY-(l.top+l.height/2))/e,-1,1)}}};t.addEventListener("pointerdown",a=>{a.button!==0||i||(i={id:a.pointerId,x:a.clientX,y:a.clientY},t.setPointerCapture(a.pointerId),n=setTimeout(()=>{n=null,this.resetView(),this.ui.toast("已恢复默认视角")},600))}),t.addEventListener("pointermove",o),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),document.addEventListener("keydown",a=>{if(a.key==="Escape"){this.rails.pendingWire||this.rails.wireDeleteSelection?this.cancelWire():this.rails.placing&&this.cancelPlacing();return}if(a.key!=="Delete"&&a.key!=="Backspace")return;const c=document.activeElement?.tagName;c==="INPUT"||c==="TEXTAREA"||c==="SELECT"||this.rails.pendingWire||this.rails.wireDeleteSelection||this.rails.selection&&(this.deleteElement(this.rails.selection),a.preventDefault())})}panCamera(t,e){const{camera:n,controls:i}=this.world,r=i.target;n.updateMatrixWorld(!0);const o=n.position.distanceTo(r),a=n.fov*Math.PI/180,c=2*Math.tan(a/2)*o/this.canvas.clientHeight,l=new R().setFromMatrixColumn(n.matrixWorld,0);l.y=0,l.normalize();const u=new R().setFromMatrixColumn(n.matrixWorld,1);u.y=0,u.normalize();const d=new R().addScaledVector(l,-t*c).addScaledVector(u,e*c),h=r.clone().add(d);h.x=ue(h.x,-en-.2,en+.2),h.z=ue(h.z,-nn-.2,nn+.2),h.y=De;const f=h.clone().sub(r);r.copy(h),n.position.add(f),this.clampCamera(),n.lookAt(r)}dollyCamera(t){const{camera:e,controls:n}=this.world,i=n.target,r=e.position.clone().sub(i);let o=r.length()*t;o=ue(o,.55,2.6),r.setLength(o),e.position.copy(i).add(r),this.clampCamera(),e.lookAt(i)}clampCamera(){const{camera:t,controls:e}=this.world,n=t.position;n.x=ue(n.x,-2.5,2.5),n.z=ue(n.z,-2.5,2.6),n.y=ue(n.y,.95,2.55),n.y<e.target.y+.05&&(n.y=e.target.y+.05)}beginPaletteDrag(t,e){this._palDrag={item:t,x:e.clientX,y:e.clientY,started:!1,scrollMode:!1,scroll0:this.ui.cardsEl.scrollLeft,lastX:e.clientX,lastT:performance.now(),vx:0}}overCanvas(t,e){return document.elementFromPoint(t,e)===this.canvas}pointerInsideCanvas(t,e){const n=this.canvas.getBoundingClientRect();return t>=n.left&&t<=n.right&&e>=n.top&&e<=n.bottom}bindPaletteDrag(){window.addEventListener("pointermove",e=>{const n=this._palDrag;if(!n)return;const i=e.clientX-n.x,r=e.clientY-n.y;if(!n.started){const a=this.ui.palette.getBoundingClientRect().top,c=e.clientY<a-10;if(n.scrollMode)c&&(n.scrollMode=!1,this.rails.pendingWire&&this.cancelWire(),n.started=!0,this.beginPlacing(n.item,{toast:!1}));else if(c&&Math.hypot(i,r)>6)this.rails.pendingWire&&this.cancelWire(),n.started=!0,this.beginPlacing(n.item,{toast:!1});else if(Math.abs(i)>6&&Math.abs(i)>Math.abs(r))n.scrollMode=!0,n.scroll0=this.ui.cardsEl.scrollLeft,n.lastX=e.clientX,n.lastT=performance.now(),n.vx=0;else return}if(n.scrollMode){this.ui.cardsEl.scrollLeft=n.scroll0-i;const a=performance.now(),c=a-n.lastT;c>12&&(n.vx=(e.clientX-n.lastX)/c,n.lastX=e.clientX,n.lastT=a);return}this.setPointer(e);const o=this.planePoint();o&&this.rails.placing&&this.rails.placing.ghost.position.set(ue(Zn(o.x),-en,en),De,ue(Zn(o.z),-nn,nn))});const t=e=>{const n=this._palDrag;if(n){if(this._palDrag=null,n.scrollMode){this._palSkipClick=performance.now(),this.applyStripInertia(n.vx);return}if(!n.started){Math.hypot(e.clientX-n.x,e.clientY-n.y)>6&&(this._palSkipClick=performance.now());return}if(this.overCanvas(e.clientX,e.clientY)&&this.rails.placing){this.setPointer(e);const i=this.planePoint();if(i){this.commitPlacing(i);return}}this.ui.toast("放置：松手位置不在桌面上，点击桌面确认或按 Esc 取消")}};window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t)}applyStripInertia(t){const e=this.ui.cardsEl;let n=t*16;const i=()=>{e.scrollLeft-=n,n*=.9,Math.abs(n)>.4&&e.scrollLeft>0&&e.scrollLeft<e.scrollWidth-e.clientWidth&&requestAnimationFrame(i)};requestAnimationFrame(i)}bindPointer(){const t=this.canvas;this._activePtrs=new Set,t.addEventListener("pointerdown",i=>{if(i.pointerType==="mouse"){this.onPointerDown(i)?this._cameraDrag=null:this._cameraDrag={x:i.clientX,y:i.clientY};return}if(this._activePtrs.add(i.pointerId),this._activePtrs.size>=2){this.finishComponentPointer(null,!0),this.cancelWire(),this.releaseMomentary(),this._cameraDrag=null,this.world.controls.enabled=!0;return}this.onPointerDown(i)?this._cameraDrag=null:this._cameraDrag={x:i.clientX,y:i.clientY}});const e=i=>{this._activePtrs.delete(i.pointerId),this._cameraDrag=null,this._activePtrs.size===0&&(this.world.controls.enabled=!0),this.finishComponentPointer(i),this.finishWirePointer(i)};t.addEventListener("pointermove",i=>this.onPointerMove(i)),t.addEventListener("pointerup",e),t.addEventListener("pointercancel",i=>{this._activePtrs.delete(i.pointerId),this._cameraDrag=null,this.finishComponentPointer(i,!0),this.world.controls.enabled=!0,this.cancelWire()}),t.addEventListener("lostpointercapture",i=>{this.finishComponentPointer(i,!0),this._wirePress?.pointerId===i.pointerId&&(this._activePtrs.delete(i.pointerId),this.cancelWire())}),window.addEventListener("pointerup",i=>this.finishComponentPointer(i,!this.pointerInsideCanvas(i.clientX,i.clientY))),window.addEventListener("pointercancel",i=>this.finishComponentPointer(i,!0));const n=()=>{this.finishComponentPointer(null,!0),this.releaseMomentary(),this.cancelWire(),this._activePtrs.clear(),this._cameraDrag=null,this.world.controls.enabled=!0};window.addEventListener("blur",n),document.addEventListener("visibilitychange",()=>{document.hidden&&n()}),t.addEventListener("contextmenu",i=>i.preventDefault()),document.addEventListener("wheel",i=>{if(this.canvas.contains(i.target))if(i.preventDefault(),this.hover||this.rails.selection){i.stopImmediatePropagation();const r=this.hover?.userData.elementId||this.rails.selection,o=Math.sign(i.deltaY)*(Math.PI/6);this.rotateBy(r,o)}else this.dollyCamera(i.deltaY>0?1.08:.92)},{passive:!1,capture:!0}),this._pinchDist=null,t.addEventListener("touchmove",i=>{if(i.touches.length!==2)return;const[r,o]=i.touches,a=Math.hypot(r.clientX-o.clientX,r.clientY-o.clientY);if(this._pinchDist){const c=this._pinchDist/a;this.dollyCamera(c)}this._pinchDist=a},{passive:!0}),t.addEventListener("touchend",()=>{this._pinchDist=null},{passive:!0})}setPointer(t){const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.world.camera)}planePoint(t=De){const e=new R;return this.plane.constant=-t,this.raycaster.ray.intersectPlane(this.plane,e)?e:null}pick(){const t=[...this.elementObjects.values()],e=this.raycaster.intersectObjects(t,!0);for(const n of e){let i=n.object;for(;i&&!t.includes(i);)i=i.parent;if(i)return{group:i,hit:n,pin:n.object.userData.isPin?n.object:null}}return null}pickPin(t,e){const n=this.canvas.getBoundingClientRect(),i=this.world.renderer.domElement.clientWidth,r=this.world.renderer.domElement.clientHeight,a=34*(.15+.85*(1/this.world.camera.projectionMatrix.elements[5]));let c=null,l=a;const u=new R;for(const d of this.elementObjects.values())for(const h of d.userData.pinMarkers||[]){if(u.copy(h.position),d.localToWorld(u),u.project(this.world.camera),u.z<-1||u.z>=1)continue;const f=n.left+(u.x+1)/2*i,m=n.top+(-u.y+1)/2*r,_=Math.hypot(f-t,m-e);_<l&&(l=_,c={group:d,pin:h,screenDist:_})}return c}wireInFront(t){const[e]=this.raycaster.intersectObjects(this.wireSystem.group.children,!1);return!!e&&(!t||e.distance<t.hit.distance)}onPointerDown(t){if(t.button===2){this.setPointer(t);const o=this.pick();if(this.wireInFront(o))return this.select(null),!0;if(this.rails.pendingWire||this.rails.wireDeleteSelection)return this.cancelWire(),!0;const a=o?.group||this.rails.selection;return a&&this.rotate(typeof a=="object"?a.userData.elementId:a),!1}if(t.button!==0)return!1;if(this.rails.dragging||this._momentary||this._wirePress)return!0;if(this.setPointer(t),this.rails.placing){const o=this.planePoint();return o&&this.commitPlacing(o),!0}const e=this.pickPin(t.clientX,t.clientY);if(e){const o=e.pin.userData.pinIndex,a=this.rails.pendingWire;return a||this.beginWire(e.group,o),this._wirePress={pointerId:t.pointerId,px:t.clientX,py:t.clientY,pin:e.pin,moved:!1,first:!a,fromSource:!a||a.id===e.group.userData.elementId&&a.pinIndex===o},this.canvas.setPointerCapture(t.pointerId),!0}const n=this.pick(),i=this.wireInFront(n),r=!!this.rails.pendingWire;if(i||r)return i?this.select(null):this.cancelWire(),r;if(n){const o=n.group.userData.elementId;this.rails.selection!==o&&this.select(n.group);const a=this.experiment.getElement(o);return a&&!a.locked&&(vi(a.modelId)&&AM(n.hit.object,n.group)?this.startMomentary(o,t.pointerId,this.canvas):(this.rails.dragging={id:o,pointerId:t.pointerId,moved:!1},this._dragStart={px:t.clientX,py:t.clientY},this.canvas.setPointerCapture(t.pointerId))),!0}return this.rails.wireDeleteSelection?(this.cancelWire(),!1):(this.select(null),!1)}onPointerMove(t){if(this.setPointer(t),this._cameraDrag){const r=t.clientX-this._cameraDrag.x,o=t.clientY-this._cameraDrag.y;(r||o)&&(this._cameraDrag={x:t.clientX,y:t.clientY},this.panCamera(r,o));return}const e=this._wirePress;if(e){if(e.pointerId!==t.pointerId||!e.moved&&!hh(e,t))return;e.moved=!0}if(this._momentary)return;if(this.rails.dragging){const r=this.rails.dragging;if(t.pointerId!==r.pointerId)return;const o=this.experiment.getElement(r.id);if(o?.locked){this.finishComponentPointer(t,!0);return}const a=this.planePoint(o?.position.y);if(o&&a){if(!r.moved){if(!wc(this._dragStart,t))return;r.moved=!0,r.offset={x:o.position.x-a.x,z:o.position.z-a.z}}const c=ue(Zn(a.x+r.offset.x),-en,en),l=ue(Zn(a.z+r.offset.z),-nn,nn);o.position.x=c,o.position.z=l,this.elementObjects.get(o.id).position.set(c,o.position.y,l),this.syncWires()}return}if(this.rails.placing){const r=this.planePoint();r&&this.rails.placing.ghost.position.set(ue(Zn(r.x),-en,en),De,ue(Zn(r.z),-nn,nn));return}const n=this.pick(),i=n?n.group:null;i!==this.hover&&(this.hover&&Cs(this.hover,!!this.rails.pendingWire||this.hover.userData.elementId===this.rails.selection),this.hover=i,this.hover&&Cs(this.hover,!0)),this.rails.pendingWire&&this.updateWirePreview()}finishWirePointer(t){const e=this._wirePress;if(!e||e.pointerId!==t.pointerId)return;this._wirePress=null;const n=this.rails.pendingWire;if(!n)return;const i=e.moved||hh(e,t),r=i||e.first?this.pointerInsideCanvas(t.clientX,t.clientY):this.overCanvas(t.clientX,t.clientY),o=t.button===0&&!this._activePtrs.size&&r&&this.pickPin(t.clientX,t.clientY);if(!o||(i?!e.fromSource:o.pin!==e.pin)){this.cancelWire();return}if(e.first&&!i){const a=this.wiresAtPin(n.id,n.pinIndex);this.showWireDisconnect(a,{keepPending:!0});return}this.handlePin(o.group,o.pin.userData.pinIndex)}finishComponentPointer(t,e=!1){this._momentary&&(!t||this._momentary.pointerId===t.pointerId)&&this.releaseMomentary();const n=this.rails.dragging;if(!n||t&&n.pointerId!==t.pointerId)return;this.rails.dragging=null,this.canvas.hasPointerCapture(n.pointerId)&&this.canvas.releasePointerCapture(n.pointerId);const i=this.experiment.getElement(n.id);!i||i.locked||(t&&wc(this._dragStart,t)&&(n.moved=!0),n.moved&&(this.rails.selection===i.id&&!this.ui.inspector.classList.contains("hidden")&&this.showInspector(i),this.scheduleSimulate()),!(e||!t||!this.pointerInsideCanvas(t.clientX,t.clientY))&&TM(n)==="tap"&&this.toggleInteractive(n.id,"tap"))}startMomentary(t,e,n){return this._momentary||!this.toggleInteractive(t,"press")?!1:(this._momentary={id:t,pointerId:e,target:n},e!=null&&n.setPointerCapture(e),!0)}releaseMomentary(){const t=this._momentary;t&&(this._momentary=null,this.toggleInteractive(t.id,"release"),t.pointerId!=null&&t.target.hasPointerCapture(t.pointerId)&&t.target.releasePointerCapture(t.pointerId))}bindMomentaryButton(t,e){t.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),i.stopPropagation(),t.focus(),this.startMomentary(e,i.pointerId,t))});const n=i=>{this._momentary?.target===t&&this._momentary.pointerId===i.pointerId&&this.releaseMomentary()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n),t.addEventListener("blur",()=>{this._momentary?.target===t&&this.releaseMomentary()}),t.addEventListener("keydown",i=>{[" ","Enter"].includes(i.key)&&(i.preventDefault(),i.repeat||this.startMomentary(e,null,t))}),t.addEventListener("keyup",i=>{[" ","Enter"].includes(i.key)&&(i.preventDefault(),this._momentary?.target===t&&this.releaseMomentary())})}beginPlacing(t,{toast:e=!0}={}){this.rails.pendingWire&&this.cancelWire(),this.select(null),this.rails.placing&&this.cancelPlacing(!0);const n=new Oe,i=new Lt(new Ei(.13,.05,.13),new Se({color:3112417,transparent:!0,opacity:.35}));i.position.y=.025,n.add(i),n.position.set(0,De,0),this.world.scene.add(n),this.rails.placing={item:t,ghost:n},e&&this.ui.toast(`放置：${t.FriendlyName||t.ModelID}（点击桌面确认，Esc 取消）`)}cancelPlacing(t=!1){this.rails.placing&&(this.world.scene.remove(this.rails.placing.ghost),this.rails.placing=null,t||this.ui.toast("已取消放置"))}async commitPlacing(t){const{item:e,ghost:n}=this.rails.placing;this.world.scene.remove(n),this.rails.placing=null;const i={x:ue(Zn(t.x),-en,en),y:De,z:ue(Zn(t.z),-nn,nn)},r=this.experiment.addElement({modelId:e.ModelID,label:e.FriendlyName||e.ModelID,position:i,properties:Qi(e.ModelID)});await this.instantiate(r),this.select(r.id),this.scheduleSimulate()}async instantiate(t,e){const n=e||await Ku(t.modelId);return n.userData.elementId=t.id,fh(t,n),this.world.scene.add(n),Zu(t,n),n.updateWorldMatrix(!0,!0),this.elementObjects.set(t.id,n),this.syncBattery(t,n),this.syncPole(t,n),this.syncLED(t,n),n}syncMovingParts(t,e=this.elementObjects.get(t.id)){!e||!Zu(t,e)||(this.syncWires(),this.rails.pendingWire?.id===t.id&&this.updateWirePreview())}syncBattery(t,e=this.elementObjects.get(t.id)){if(t.modelId!=="Battery Source")return;const n=e?.getObjectByName("Battery");n&&(n.visible=Number(t.properties.拔出)!==1)}syncPole(t,e){const n=e||this.elementObjects.get(t.id);if(!n)return;const i=wM(t);if(i!==null){let a=n.userData.pole;a||n.traverse(c=>{c.isMesh&&/^(Pole|Switch[ _]Pole)(?:_\d+)?$/.test(c.name)&&(a=c)}),a&&(a.rotation.set(i,0,0),n.userData.pole=a)}const r=Fe(t)===1,o=t.modelId==="Air Switch"?["On","Off"]:t.modelId==="Push Switch"?["按钮-闭","按钮-开"]:null;o&&eh(n,o[0],o[1],r)}updateMeters(t){for(const e of this.experiment.elements){if(!sl.has(e.modelId))continue;const n=this.elementObjects.get(e.id);if(!n)continue;if(e.modelId==="Electricity Meter"){const r=Number((e.statistics||{}).功率)||0;if(this.running&&!e.broken&&r!==0){const o=Number(e.properties?.示数)||0;e.properties.示数=+(o+r*t/3600).toFixed(6),e.statistics={...e.statistics||{},示数:e.properties.示数}}continue}let i=n.userData.meterNeedle;if(i===void 0&&(i=null,n.traverse(r=>{i||!/^指针(_\d+)?$/.test(r.name||"")||r.isMesh&&(r.children||[]).length===0&&(i=r)}),n.userData.meterNeedle=i),i){const r=$y(e.modelId,e.statistics,e.broken);r!==null&&i.rotation.set(0,r,0)}}}updateEffects(t,e){for(const n of this.experiment.elements){const i=this.elementObjects.get(n.id);if(!i)continue;const r=Number((n.statistics||{}).功率)||0;if(n.modelId==="Incandescent Lamp"){const o=Number(n.properties?.额定功率)||.85,a=!n.broken&&Number.isFinite(r)&&o>0?r/o:0;this.lampGlow(i,ue(a,0,1))}else if(n.modelId==="Light-Emitting Diode"||n.modelId==="Dual Light-Emitting Diode"){const o=n.broken?null:n.statistics;this.ledGlow(i,"绿光",[.12156863,.49019608,0],o?.亮度1),n.modelId==="Dual Light-Emitting Diode"&&this.ledGlow(i,"红光",[.8,.13333334,0],o?.亮度2)}else if(n.modelId==="Color Light-Emitting Diode"){const o=n.broken?null:n.statistics,a=[o?.亮度1,o?.亮度2,o?.亮度3].map(u=>Number.isFinite(u)?ue(u,0,1.5):0),c=Math.max(...a,.01),l=a.map(u=>u/c);this.ledGlow(i,"彩光",l,(a[0]+a[1]+a[2])/3)}else if(n.modelId==="Electric Fan"){const o=i.getObjectByName("Fan_Blade");if(!o)continue;if(n.broken){o.userData.angularVelocity=0;continue}if(!this.running)continue;const a=n.properties||{},c=Number(n.statistics?.瞬间电流??n.statistics?.电流),l=a.马达常数>0?a.马达常数:.1,u=a.转动惯量>0?a.转动惯量:.01,d=a.粘性摩擦系数>0?a.粘性摩擦系数:.01,h=a.负荷扭矩>=0?a.负荷扭矩:.01,f=o.userData.angularVelocity??0,m=Math.sign(f),_=Number.isFinite(c)?l*c:0,g=f+(_-d*f-h*m)*t/u;o.userData.angularVelocity=Number.isFinite(g)&&m*g>=0?g:0,o.userData.angularVelocity&&o.rotateY(o.userData.angularVelocity*t)}else if(n.modelId==="Electric Bell"||n.modelId==="Buzzer"||n.modelId==="Musical Box"){const o=this.running&&!n.broken&&n.statistics?.激活===1,a=e/1e3;if(n.modelId==="Electric Bell"){const c=i.getObjectByName("对象001");if(!c)continue;c.userData.baseX??=c.position.x,c.position.x=c.userData.baseX+(o?4*Math.sin(a*44):0)}else if(n.modelId==="Buzzer"){const c=i.getObjectByName("蜂鸣器");if(!c)continue;c.userData.baseScale??=c.scale.clone(),c.scale.copy(c.userData.baseScale),o&&c.scale.multiplyScalar(1+.02*Math.sin(a*70))}else{const c=i.getObjectByName("音乐盒顶");if(!c)continue;c.userData.baseZ??=c.position.z,c.position.z=c.userData.baseZ+(o?3*(1+Math.sin(a*8)):0)}}}}lampGlow(t,e){const n=Number.isFinite(e)&&e>.01?e:0;if(n===t.userData.lampLevel)return;if(t.userData.lampLevel=n,!t.userData.lampParts){const a=[];for(const l of["对象034","对象038"])t.getObjectByName(l)?.traverse(u=>{u.isMesh&&a.push(u)});for(const l of a)if(l.material){l.material=Array.isArray(l.material)?l.material.map(u=>u.clone()):l.material.clone();for(const u of[].concat(l.material))u.userData={...u.userData||{},lampBaseOpacity:u.opacity,lampBaseTransparent:u.transparent},u.emissive&&u.emissive.setRGB(0,0,0),u.emissiveIntensity=0}const c=[["Point_Light",[1,.98039216,.3019608],.18],["Point_Light_2",[1,.9882353,.62352943],.06]];t.userData.lampLights=c.map(([l,u,d])=>{const h=t.getObjectByName(l),f=new Xs(new Mt(...u),0,d,2);return h&&(h.updateWorldMatrix(!0,!1),f.position.copy(h.getWorldPosition(new R)),t.worldToLocal(f.position)),f.visible=!1,t.add(f),f}),t.userData.lampParts=a}const i=new Mt(16758620);for(const a of t.userData.lampParts||[])for(const c of[].concat(a.material||[])){const l=c.userData||{};c.emissive&&(n>0?c.emissive.copy(i):c.emissive.setRGB(0,0,0),c.emissiveIntensity=n*1.6),l.lampBaseTransparent&&(c.opacity=Math.min(1,(l.lampBaseOpacity??.15)+n*.5),c.transparent=!0)}const r=n>0,o=t.userData.lampLights||[];o[0]&&(o[0].intensity=r?1+n*4:0,o[0].visible=r),o[1]&&(o[1].intensity=r?.5+n*1.5:0,o[1].visible=r)}ledGlow(t,e,n,i){const r=Number.isFinite(i)?Math.max(0,i):0;let o=t.userData.ledGlowNodes?.[e];if(o===void 0){t.userData.ledGlowNodes??={};const u=t.getObjectByName(e);if(!u){t.userData.ledGlowNodes[e]=null;return}const d=[],h=[];let f=null;u.isMesh&&d.push(u),u.traverse(p=>{!f&&/^Point_Light(?:_\d+)?$/.test(p.name||"")&&(f=p),p.isMesh&&/^Helix001(?:_\d+)?$/.test(p.name||"")&&h.push(p)}),d.length||u.traverse(p=>{!d.length&&p.isMesh&&!/^Helix001(?:_\d+)?$/.test(p.name||"")&&d.push(p)});const m=new Set([...d,...h]);for(const p of m)p.material&&(p.material=Array.isArray(p.material)?p.material.map(M=>M.clone()):p.material.clone());const _=new Xs(16777215,0,.05,2),g=f||u;g.updateWorldMatrix(!0,!1),_.position.copy(g.getWorldPosition(new R)),t.worldToLocal(_.position),t.add(_),o={node:u,mainMeshes:d,baseMeshes:h,light:_},t.userData.ledGlowNodes[e]=o}if(!o)return;const a=o.light.color;if(o.level===r&&a.r===n[0]&&a.g===n[1]&&a.b===n[2])return;o.level=r,a.setRGB(...n);const c=r>.01,l=Math.min(1,c?.6+r*.2:.6);for(const u of o.mainMeshes||[])for(const d of[].concat(u.material||[]))d.color?.copy(a),d.transparent=!0,d.opacity=l,d.emissive&&(c?d.emissive.copy(a):d.emissive.setRGB(0,0,0),d.emissiveIntensity=c?Math.min(r,.75):0);for(const u of o.baseMeshes||[])for(const d of[].concat(u.material||[]))d.color?.copy(a),d.opacity=1,d.emissive&&d.emissive.setRGB(0,0,0),d.emissiveIntensity=0;o.light.intensity=c?r*2:0,o.light.visible=c}syncLED(t,e){const n=e||this.elementObjects?.get(t.id);if(!n)return;const i=t.modelId,r=t.statistics??{},o=n.userData;if(i==="Multimeter"||i==="Slide Rheostat"){this.syncMovingParts(t,n);return}if(i==="8bit Input"||i==="8bit Display"){YM(t,n);return}if(o.levelIndicators){for(let f=0;f<o.levelIndicators.length;f++)o.levelIndicators[f].visible=Number(r[f])===1;return}if(o.gateLights){for(const{mesh:f,key:m,pin:_,high:g,low:p}of o.gateLights)f.material=Number(r[m]??r[_])===1?g:p;return}const a=i==="Logic Input";if(!a&&i!=="Logic Output")return;const c=a?Fe(t)===1:Number(r.状态)===1;if(o.logicHigh===c)return;o.logicHigh=c;const l=a?new Mt(.12156863,.49019608,0):new Mt(.8,.13333334,0),u=f=>{if(!f)return[];const m=[];return f.traverse(_=>_.isMesh&&m.push(_)),m},d=n.getObjectByName(a?"绿光":"红光"),h=n.getObjectByName("Helix001");for(const f of new Set([...u(d),...u(h)])){f.userData.ledOwned||(f.material=Array.isArray(f.material)?f.material.map(m=>m.clone()):f.material.clone(),f.userData.ledOwned=!0);for(const m of[].concat(f.material))m.color?.copy(l),m.emissive&&(m.emissive.copy(l),m.emissiveIntensity=c&&f!==h?.75:0)}a&&eh(n,"按钮-开","按钮-关",c),n.userData.logicScreen?.set(c)}async addPart(t,e,n,i){const r=Mo(t),o=this.experiment.addElement({modelId:t,label:r?.FriendlyName||t,position:{x:e,y:De,z:n},properties:i||Qi(t)});return await this.instantiate(o),o}_fitSelectBox(t){const e=this._selectBox3;e.makeEmpty(),t.updateWorldMatrix(!0,!0),t.traverse(n=>{!n.isMesh||!n.visible||n===t.userData?.arrow||e.expandByObject(n)}),this._selectBox.visible=!e.isEmpty()}select(t){const e=t&&typeof t=="object"?t.userData.elementId:t;this.rails.selection=e,this.cancelWire();for(const[r,o]of this.elementObjects)Cs(o,r===e||o===this.hover);if(!e){this._selectBox.visible=!1,this.ui.hideInspector(),this.ui.componentSummary.classList.add("hidden"),this.ui.componentActions.classList.add("hidden");return}const n=this.elementObjects.get(e),i=this.experiment.getElement(e);!n||!i||(this.ui.hideInspector(),this._fitSelectBox(n),this.showComponentSummary(i))}refreshInteractionView(t){if(this.rails.selection===t.id){for(const e of xa(t)){const n=Array.from(this.ui.componentActions.children).find(i=>i.dataset.interaction===e.action);n&&(n.setAttribute("aria-pressed",String(e.active)),n.disabled=!!t.locked)}this.ui.updateSwitchState(t)}}toggleInteractive(t,e="toggle"){const n=this.experiment.getElement(t);return bM(n,e)?(this.syncPole(n),this.syncLED(n),vi(n.modelId)?this.simulate(!1):this.scheduleSimulate(),this.refreshInteractionView(n),!0):!1}isSelectedElement(t){return this.rails.selection===t.id&&this.experiment.getElement(t.id)===t}setPositionLocked(t,e){if(!this.isSelectedElement(t)||!!t.locked===e)return;this._vdialog?.el===t&&this.closeValueDialog(),t.locked=e;const n=!this.ui.inspector.classList.contains("hidden");n&&this.showInspector(t),this.showComponentSummary(t),(n?this.ui.inspRows.querySelector(".insp-position-lock"):this.ui.componentActions.querySelector(".component-action-lock"))?.focus({preventScroll:!0}),this.ui.toast(e?"元件位置已固定":"元件位置已解锁"),this.autosave()}showComponentSummary(t){if(!this.elementObjects.get(t.id))return;this.ui.showComponentSummary(t,ba,()=>this.deleteElement(t.id)),this.ui.inspector&&!this.ui.inspector.classList.contains("hidden")&&this.ui.componentSummary.classList.add("hidden");const n=this.ui.componentActions;n.innerHTML="";const i=(l,u,d,h="")=>{const f=document.createElement("button");return f.type="button",f.className=h,f.title=l,f.setAttribute("aria-label",l),f.innerHTML=u,f.addEventListener("click",m=>{m.stopPropagation(),d()}),n.appendChild(f),f},r=!!t.locked,a=i(r?"解锁位置":"固定位置",r?'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="16" r="1.2" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 7-2.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="16" r="1.2" fill="currentColor"/></svg>',()=>this.setPositionLocked(t,!r),"component-action-lock");a.dataset.locked=String(r),i("翻转方向",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 2 19h7zM15 5l7 14h-7zM12 3v3m0 4v4m0 4v3" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"/></svg>',()=>this.rotateBy(t.id,Math.PI));const c=l=>l==="hold"?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>':`<svg viewBox="0 0 24 24" aria-hidden="true"><g ${l==="left"?'transform="translate(24 0) scale(-1 1)"':""} fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 17h20M6 14v3m12-3v3"/><path class="lever-open" d="m6 14 13-7"/><path class="lever-closed" d="M6 14h12"/></g></svg>`;for(const l of xa(t)){const u=i(l.label,c(l.action),()=>{l.action!=="hold"&&this.toggleInteractive(t.id,l.action)},"component-action-interact");u.dataset.interaction=l.action,u.setAttribute("aria-pressed",String(l.active)),u.disabled=r,l.action==="hold"&&this.bindMomentaryButton(u,t.id)}if(t.modelId==="Battery Source"||["Simple Ammeter","Simple Voltmeter"].includes(t.modelId)){const l=t.modelId==="Battery Source",u=l?"拔出":"理想模式",d=l?"拔出电池":"启用理想电表",h=l?c("toggle"):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM6 15a6 6 0 0 1 12 0M12 15l3-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',f=_=>{const g=Number(t.properties[u])===1;_.setAttribute("aria-pressed",String(g)),_.title=l?g?"装回电池":d:g?"切换至现实电表":d,_.setAttribute("aria-label",_.title)},m=i(d,h,()=>{t.properties[u]=Number(t.properties[u])===1?0:1,this.syncBattery(t),this.ui.updateSummaryValues(t),f(m),this.scheduleSimulate()},`component-action-interact${l?" component-action-battery":""}`);f(m)}n.classList.toggle("hidden",!this.ui.inspector.classList.contains("hidden")),this.updateComponentOverlays()}updateComponentOverlays(){const t=this.rails.selection;if(!t||this.ui.componentActions.classList.contains("hidden")||!this.elementObjects.get(t))return;const n=this._selectBox3;if(n.isEmpty())return;const i=this._overlayPoint,r=this.canvas.getBoundingClientRect(),o=p=>[n.min[p],n.max[p]];let a=1/0,c=-1/0,l=-1/0;const[u,d,h]=[o("x"),o("y"),o("z")];for(const p of u)for(const M of d)for(const x of h)i.set(p,M,x).project(this.world.camera),a=Math.min(a,i.x),c=Math.max(c,i.x),l=Math.max(l,1-i.y);const f=this.ui.componentActions,m=f.offsetWidth,_=r.left+(2+a+c)*r.width/4,g=r.top+l*r.height/2;f.style.left=`${Math.max(8,Math.min(_-m/2,r.right-m-8))}px`,f.style.top=`${Math.max(8,Math.min(g+8,r.bottom-f.offsetHeight-8))}px`}openComponentDetails(t){const e=this.experiment.getElement(t);!e||this.rails.selection!==t||(this.showInspector(e),document.getElementById("inspector-close").focus())}showInspector(t){if(!t)return;const e=[];document.getElementById("more-menu").classList.add("hidden"),this.ui.componentSummary.classList.add("hidden"),this.ui.componentActions.classList.add("hidden"),document.getElementById("speed-bar").classList.add("hidden"),this.ui.chart.element?.id!==t.id&&this.ui.chart.close();const n=oo(t.modelId),i=t.statistics||{},r=t.modelId==="8bit Input",o=r||t.modelId==="8bit Display",a=o?"0"in i:Cd(i);e.push({type:"note",label:a?"已通电":"尚未通电",value:""});for(const[h,f,m]of Rd(t.modelId))e.push({type:"stat",label:h,value:lo(i[f],m),onChart:()=>this.ui.chart.open(t,f,m)});const c=Mi.has(t.modelId)||t.modelId==="Comparator";if(c&&t.modelId!=="Logic Input"&&!o&&e.push({type:"stat",label:"输出状态",value:Number(i.状态)===1?"H":"L"}),t.modelId==="Multimeter"&&e.push({type:"stat",label:"屏显读数",value:Mc(t,i)||"—"}),o){const h=f=>{e.push({type:"stat",label:"二进制显示值",value:f.binary}),e.push({type:"stat",label:"十六进制显示值",value:f.hex}),e.push({type:"stat",label:"ASCII显示值",value:f.ascii})};if(r)h(co(t.properties));else{const f=co(i);e.push({type:"stat",label:"十进制显示值",value:f.decimal}),h(f)}}const l=[],u={...t.properties};if(t.modelId==="Electricity Meter"&&(u.额定电流??=Qi(t.modelId).额定电流,u.示数??=i.示数??0),t.modelId==="Fuse Component"&&(delete u.开关,l.push({type:"stat",label:"当前状态",value:ks(t).当前状态})),(t.modelId==="8bit Display"||t.modelId==="Multimeter")&&(u.状态??=0),t.modelId==="8bit Input"&&(u.十进制=ue(Math.trunc(Number(u.十进制)||0),0,255)),t.modelId==="Slide Rheostat"&&(u.滑块位置??=0),c){const h=ks(t);for(const f of["低电平","高电平","低电平电压","高电平电压","低电准位","高电准位","Ll","Hl"])delete u[f];if(t.modelId!=="8bit Display"&&delete u.状态,t.modelId==="Schmitt Trigger")u.低电准位=h.低电平,u.高电准位=h.高电平;else if(t.modelId==="Comparator")Object.assign(u,h);else for(const[f,m]of Object.entries(h))l.push({type:"stat",label:f,value:`${m} V`})}for(const[h,f]of Object.entries(u)){if(h==="锁定")continue;if(t.modelId==="8bit Display"&&h==="状态"){const _=Number(f);l.push({type:"select",label:"显示模式",value:[0,1,2,3].includes(_)?_:0,options:[[0,"DEC"],[1,"BIN"],[2,"HEX"],[3,"ASCII"]],onChange:g=>{t.properties.状态=Number(g),this.syncLED(t),this.autosave()}});continue}if(Zs(t.modelId)&&h==="开关"){l.push({type:"select",label:"开关位置",value:Fe(t),disabled:!!t.locked,options:[[0,"断开"],[1,"左侧接通"],[2,"右侧接通"]],onChange:_=>this.setSwitchProperty(t,h,Number(_))});continue}if(vi(t.modelId)&&h==="默认开关"){l.push({type:"select",label:h,value:f,disabled:!!t.locked,options:[[0,"断开"],[1,"闭合"]],onChange:_=>this.setSwitchProperty(t,h,Number(_))});continue}if(h==="开关"&&xa(t).length){l.push({type:"stat",label:"当前状态",value:this.ui.switchStateText(t)});continue}if(t.modelId==="Multimeter"&&h==="状态"){l.push({label:"档位",value:Math.max(0,Math.min(17,Math.round(Number(f)||0))),type:"select",options:_d.map((_,g)=>[g,_.label]),onChange:_=>{t.properties[h]=Number(_),t.statistics={},this.syncMovingParts(t),this.ui.updateInspectorStats(t),this.scheduleSimulate()}});continue}const m=ba[h]||"";if(rh(t.modelId,h)){l.push({type:"stat",label:h,value:lo(f,m)});continue}l.push({label:t.modelId==="Battery Source"&&h==="电压"?"输出电压":h,value:AS(f,m,t.modelId,h),type:"value",editable:!0,onClick:()=>this.openValueDialog(t,h,f)})}n||l.push({label:"提示",value:"引擎暂不支持，仅摆放",type:"stat"}),l.length&&(e.push({type:"section",label:"电学性质"}),e.push(...l));const d=!!t.locked;e.push({type:"section",label:"空间位置"}),e.push({type:"position-lock",label:d?"解锁位置":"固定位置后编辑",onClick:()=>this.setPositionLocked(t,!d)});for(const h of wS){const f=d||h.rotation==="rotY",m=dh(t,h);e.push({type:f?"value":"stat",label:h.label,value:h.rotation?`${m.toFixed(2).replace(/0$/,"")} °`:m.toFixed(2),onClick:f?()=>this.openPoseDialog(t,h):void 0})}this.ui.showInspector(t.label,e,()=>this.deleteElement(t.id),t.broken?()=>this.repair(t.id):null)}setSwitchProperty(t,e,n){t.locked||(t.properties[e]=n,e==="默认开关"&&(t.properties.开关=n),this.syncPole(t),this.syncLED(t),this.refreshInteractionView(t),this.scheduleSimulate())}openPoseDialog(t,e){const{label:n,axis:i,rotation:r,offset:o=0,min:a=0,max:c=359}=e,l=()=>this.isSelectedElement(t)&&(t.locked||r==="rotY");if(!l())return;const u={el:t,title:n,unit:r?"°":"",min:a,max:c,step:r?1:.01,value:ue(dh(t,e),a,c),onChange:d=>{this._vdialog!==u||!l()||!Number.isFinite(d)||d<a||d>c||(r?t[r]=d*Math.PI/180:t.position[i]=d+o,this.commitElementTransform(t))},onClose:()=>{this._vdialog===u&&(this._vdialog=null)}};this._vdialog=u,this.ui.openValueDialog(u)}openValueDialog(t,e,n=t.properties[e]){if(rh(t.modelId,e))return;const i=ba[e]||"",r=Number(n)||0,o=TS(e,r,t.modelId),a=o.min,l=o.integer||e==="耦合系数"||Xd[t.modelId]?.[e]?o.max:Math.max(o.max,r),u=ue(o.integer?Math.trunc(r):r,a,l),d=o.step,h=f=>{const m=Number(f);!Number.isFinite(m)||m<a||m>l||o.integer&&!Number.isInteger(m)||(t.properties[e]=m,e==="开关"&&(this.syncPole(t),this.syncLED(t)),t.modelId==="8bit Input"&&e==="十进制"&&this.syncLED(t),t.modelId==="Slide Rheostat"&&e==="滑块位置"&&this.syncMovingParts(t),t.modelId==="Battery Source"&&e==="拔出"&&this.syncBattery(t),this.scheduleSimulate(),this.showInspector(t))};this._vdialog={el:t,key:e,unit:i,min:a,max:l,step:d,apply:h},this.ui.openValueDialog({title:t.modelId==="Battery Source"&&e==="电压"?"输出电压":e,unit:i,value:u,min:a,max:l,step:d,integer:!!o.integer,keyboardOnly:!!o.keyboardOnly,onChange:h})}closeValueDialog(){this._vdialog=null,this.ui.closeValueDialog()}repair(t){const e=this.experiment.getElement(t);!e||!e.broken||(e.broken=!1,e.statistics={},this.rails.selection===t&&!this.ui.inspector.classList.contains("hidden")&&this.showInspector(e),this.scheduleSimulate(),this.ui.toast(`${e.label} 已维修`))}commitElementTransform(t){const e=this.elementObjects.get(t.id);e&&(fh(t,e),this.rails.selection===t.id?(this._fitSelectBox(e),this.updateComponentOverlays(),this.ui.inspector.classList.contains("hidden")||this.showInspector(t)):e.updateWorldMatrix(!0,!0),this.syncWires(),this.updateWireDeletePins(),this.rails.pendingWire?.id===t.id&&this.updateWirePreview()),this.autosave()}rotateBy(t,e){const n=this.experiment.getElement(t);n&&(n.rotY=(n.rotY||0)+e,this.commitElementTransform(n))}rotate(t){this.rotateBy(t,Math.PI/2)}deleteElement(t){(this.rails.pendingWire?.id===t||this.rails.wireDeleteSelection?.some(n=>n.source===t||n.target===t))&&this.cancelWire(),this._vdialog?.el.id===t&&this.closeValueDialog(),this._momentary?.id===t&&this.releaseMomentary();const e=this.elementObjects.get(t);e&&(this.world.scene.remove(e),e.traverse(n=>{n.isMesh&&n.geometry&&n.geometry.__component&&n.geometry.dispose()})),this.elementObjects.delete(t),this.experiment.removeElement(t),this.rails.selection===t&&this.select(null),this.syncWires(),this.scheduleSimulate()}clearDocument(){for(const t of[...this.elementObjects.keys()])this.deleteElement(t);this.experiment.clear(),this.select(null),clearTimeout(this._simTimer),this._simTimer=null,this.engine.destroy(),this.hasSimulated=!1,this.lastSimError=void 0,this._clkAcc=this._clockWindowMs=this._clockWindowSteps=0,this.syncSimulationButton()}reset(){this.clearDocument(),this.autosave(),this.ui.toast("已清空")}wiresAtPin(t,e){return this.experiment.wires.filter(n=>n.source===t&&n.sourcePin===e||n.target===t&&n.targetPin===e)}beginWire(t,e){this.cancelWire(),this.rails.pendingWire={id:t.userData.elementId,pinIndex:e};const n=t.userData.pinMarkers[e];for(const i of this.elementObjects.values())Cs(i,!0);Ju(n,!0),this.ui.showWireBar()}handlePin(t,e){const n=t.userData.elementId,i=this.rails.pendingWire;if(!i){this.beginWire(t,e);return}if(i.id===n&&i.pinIndex===e){this.cancelWire();return}const r=this.experiment.wires.find(a=>a.source===i.id&&a.sourcePin===i.pinIndex&&a.target===n&&a.targetPin===e||a.source===n&&a.sourcePin===e&&a.target===i.id&&a.targetPin===i.pinIndex);if(r){this.showWireDisconnect([r]);return}const o=this.experiment.addWire(i.id,i.pinIndex,n,e,this.wireColor);this.cancelWire(),o&&(this.syncWires(),this.scheduleSimulate())}showWireDisconnect(t,{keepPending:e=!1}={}){if(!t.length)return;e||this.cancelWire(),this.rails.wireDeleteSelection=t;const n=new Map;for(const i of t)for(const r of[`${i.source}:${i.sourcePin}`,`${i.target}:${i.targetPin}`])n.set(r,n.has(r)?null:i);this.ui.removePins.innerHTML="";for(const[i,r]of n){if(!r)continue;const o=document.createElement("button");o.type="button",o.className="wire-remove-pin",o.innerHTML=`<svg aria-hidden="true" viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="8" fill="#fffffff2"/>
        <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="#d51c12" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,o.setAttribute("aria-label","断开此导线"),o.dataset.pin=i;let a=!1;o.addEventListener("pointerdown",c=>{c.stopPropagation(),a=c.button===0}),o.addEventListener("pointercancel",()=>{a=!1}),o.addEventListener("click",c=>{c.stopPropagation(),!(c.detail>0&&!a)&&(a=!1,this.rails.wireDeleteSelection===t&&(this.experiment.removeWire(r),this.syncWires(),this.scheduleSimulate(),this.cancelWire()))}),this.ui.removePins.appendChild(o)}this.ui.removePins.classList.remove("hidden"),this.updateWireDeletePins()}updateWireDeletePins(){if(!this.rails.wireDeleteSelection)return;const t=this.canvas.getBoundingClientRect(),e=34;this.ui.removePins.style.setProperty("--cross-hit",`${e}px`);const n=[],i=new R;for(const[a,c]of this.elementObjects){c.updateWorldMatrix(!0,!1);for(const[l,u]of c.userData.pinLocal.entries())i.copy(u).applyMatrix4(c.matrixWorld).project(this.world.camera),!(Math.abs(i.z)>1||Math.abs(i.x)>1||Math.abs(i.y)>1)&&n.push({key:`${a}:${l}`,gap:e/2+12,x:t.left+(i.x+1)*t.width/2,y:t.top+(1-i.y)*t.height/2})}const r=[[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]],o=a=>{for(let c=a.gap+1;c<Math.max(t.width,t.height);c+=e/2+1)for(const[l,u]of r){const d=a.x+l*c,h=a.y+u*c;if(!(d<t.left+e/2||d>t.right-e/2||h<t.top+e/2||h>t.bottom-e/2)&&!n.some(f=>Math.abs(f.x-d)<f.gap&&Math.abs(f.y-h)<f.gap))return{x:d,y:h,gap:e+2}}return null};for(const a of this.ui.removePins.children){const c=a.dataset.pin,l=n.find(d=>d.key===c),u=l&&o(l);a.hidden=!u,u&&(n.push(u),a.style.left=`${u.x}px`,a.style.top=`${u.y}px`)}}unmarkPendingPin(){const t=this.rails.pendingWire;if(!t)return;const n=this.elementObjects.get(t.id)?.userData.pinMarkers[t.pinIndex];n&&Ju(n,!1);for(const[i,r]of this.elementObjects)Cs(r,i===this.rails.selection||r===this.hover)}cancelWire(){this._wirePress=null,this.rails.wireDeleteSelection=null,this.ui.removePins.classList.add("hidden"),this.unmarkPendingPin(),this.rails.pendingWire=null,this.clearWirePreview()}updateWirePreview(){const t=this.rails.pendingWire;if(!t)return;const e=this.elementObjects.get(t.id);if(!e)return;const n=bc(e,t.pinIndex),i=this.planePoint()||n;if(!this._wirePreview){const o=new Se({color:3112417});this._wirePreview=new Lt(this.wireSystem.previewGeometry,o),this.world.scene.add(this._wirePreview)}const r=this._wirePreview;r.scale.y=n.distanceTo(i),r.visible=r.scale.y>0,r.visible&&(r.position.lerpVectors(n,i,.5),r.quaternion.setFromUnitVectors(r.up,i.sub(n).normalize()))}clearWirePreview(){this._wirePreview&&(this.world.scene.remove(this._wirePreview),this._wirePreview.material.dispose(),this._wirePreview=null),this.ui.hideWireBar()}syncWires(){this.wireSystem.sync(this.experiment.wires,this.elementObjects)}scheduleSimulate(){clearTimeout(this._simTimer),this._simTimer=setTimeout(()=>{this.simulate(!1),this.autosave()},120)}simulate(t){this.hasSimulated||(this.hasSimulated=!0,this.syncSimulationButton()),this.lastSimError=void 0,lh(this.experiment.elements);try{const e=hS(this.experiment,yo);if(!e||e.error){this.engine.destroy(),this.lastSimError=e?.error,t&&this.ui.toast(this.lastSimError||"没有可仿真的元件");return}const n=performance.now();this.engine.prepare(e.sub,e.digitalOnly,this.experiment),this.engine.digitalClk(),this.engine.writeBack();const i=performance.now()-n,r=JSON.parse(this.engine.dump(0)),o=(r.Experiment||r).StatusSave,a=typeof o=="string"?JSON.parse(o):o;fS(e,a.Elements,c=>this.ui.toast(`${c.label} 超量程烧毁（Unity 同判定）`)),this.ui.setPerf(`首屏 ${this.firstFrameMs?.toFixed(0)||"-"} ms · analyze ${i.toFixed(1)} ms`),t&&this.ui.toast(`仿真完成（${i.toFixed(1)} ms）`)}catch(e){lh(this.experiment.elements),this.engine.destroy(),this.lastSimError=e.message||String(e),this.ui.toast("仿真失败："+this.lastSimError+"（检查电路是否闭合、是否接地）")}finally{for(const e of this.experiment.elements){const n=this.elementObjects?.get(e.id);n&&this.syncLED(e,n)}this.rails?.selection&&!this.ui.inspector.classList.contains("hidden")&&this.ui.updateInspectorStats(this.experiment.getElement(this.rails.selection))}}save(){const t=new Blob([JSON.stringify(this.experiment.toPlsave(),null,1)],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(t),e.download="circuit.plsave",e.click(),URL.revokeObjectURL(e.href),this.ui.toast("已导出 circuit.plsave")}autosave(){gi()||_S(this.experiment.toPlsave()),Xr("editor:changed")}async restoreAutosave(){const t=vS();if(!t?.doc)return!1;try{return await this.applyDoc(t.doc,{toast:!1}),this.ui.toast("已恢复上次编辑的电路"),!0}catch(e){return console.warn("restore autosave failed",e),!1}}saveToLocal(){const t="电路 "+new Date().toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});this.ui.openSaveDialog(t,e=>{if(!e)return;let n=null;try{const r=document.createElement("canvas");r.width=400,r.height=250,this.world.renderer.render(this.world.scene,this.world.camera),r.getContext("2d").drawImage(this.canvas,0,0,r.width,r.height),n=r.toDataURL("image/jpeg",.52)}catch{}xS(e,this.experiment.toPlsave(),n)?this.ui.toast(`已保存「${e}」`):this.ui.toast("保存失败：本地存储空间不足")})}openWorksPanel(){this.renderWorks(),document.getElementById("works-panel")?.classList.remove("hidden"),this.ui.setPaletteOpen(!0)}closeWorksPanel(){document.getElementById("works-panel")?.classList.add("hidden")}renderWorks(){const t=document.getElementById("works-list");if(!t)return;t.innerHTML="";const e=hl();if(!e.length){const n=document.createElement("div");n.className="works-empty",n.textContent="还没有本地作品，点右侧「+ → 保存到本地」即可",t.appendChild(n);return}for(const n of e){const i=document.createElement("div");i.className="work-row";const r=document.createElement("div");if(r.className="work-thumb",n.thumbnail){const m=document.createElement("img");m.src=n.thumbnail,m.alt=`${n.name}电路预览`,r.appendChild(m)}const a=(typeof n.doc?.Experiment?.StatusSave=="string"?JSON.parse(n.doc.Experiment.StatusSave):n.doc?.Experiment?.StatusSave)?.Elements?.[0]?.ModelID;!n.thumbnail&&a&&mM(a).then(m=>{const _=document.createElement("img");_.src=m,_.alt="电路预览元件",r.appendChild(_)}).catch(()=>{});const c=document.createElement("div");c.className="work-info";const l=document.createElement("div");l.className="work-name",l.textContent=n.name;const u=document.createElement("div");u.className="work-meta";const d=(()=>{try{return((typeof n.doc?.Experiment?.StatusSave=="string"?JSON.parse(n.doc.Experiment.StatusSave):n.doc?.Experiment?.StatusSave)?.Elements||[]).length||0}catch{return 0}})();u.textContent=`${d} 个元件 · ${new Date(n.savedAt).toLocaleDateString("zh-CN",{month:"2-digit",day:"2-digit"})}`,c.append(l,u);const h=document.createElement("button");h.className="btn work-load",h.textContent="加载",h.onclick=async()=>{await this.applyDoc(n.doc,{toast:!0}),this.closeWorksPanel()};const f=document.createElement("button");f.className="btn danger work-del",f.textContent="删除",f.onclick=()=>{yS(n.id),this.renderWorks()},i.append(r,c,h,f),i.addEventListener("click",async m=>{m.target.closest("button")||(await this.applyDoc(n.doc,{toast:!0}),this.closeWorksPanel())}),t.appendChild(i)}}async applyDoc(t,{toast:e=!0}={}){this.ui?.hideExperimentInfo?.();const n=js.fromPlsave(t),i=[];for(const r of n.elements)i.push(await Ku(r.modelId));n.useWebTable(De),this.clearDocument(),this.experiment=n;for(const[r,o]of n.elements.entries())await this.instantiate(o,i[r]);this.syncWires(),this.simulate(!1),this.autosave(),e&&this.ui.toast(`已加载 ${n.elements.length} 个元件`)}async loadJson(t,e){await this.applyDoc(t,{toast:!0}),this.ui?.setExperimentInfo?.(e)}openCommunityPanel(){document.getElementById("community-panel")?.classList.remove("hidden"),this.loadCommunityList()}closeCommunityPanel(){document.getElementById("community-panel")?.classList.add("hidden")}setCommunityStatus(t,e=!1){const n=document.getElementById("community-list");if(!n)return;n.innerHTML="";const i=document.createElement("div");i.className="works-empty"+(e?" error":""),i.textContent=t,n.appendChild(i)}async loadCommunityList(){const t=Number(document.getElementById("community-sort")?.value||0);this.setCommunityStatus("正在获取社区作品…");try{const e=await SS({category:"Experiment",take:18,sort:t}),n=document.getElementById("community-list");n.innerHTML="";const i=e.filter(r=>Number(r.Type)===0&&r.ContentID);if(!i.length){this.setCommunityStatus("暂时没有可加载的电路作品");return}for(const r of i)this.renderCommunityRow(n,r)}catch(e){this.setCommunityStatus("社区加载失败："+(e.message||e)+"（需经开发/预览代理访问）",!0)}}renderCommunityRow(t,e){const n=document.createElement("div");n.className="work-row";const i=document.createElement("div");i.className="work-info";const r=document.createElement("div");r.className="work-name",r.textContent=e.Subject||"（无标题）";const o=document.createElement("div");o.className="work-meta";const a=e.User?.Nickname||"匿名";o.textContent=`${a} · ★${e.Stars||0} · ${e.Comments||0}评`,i.append(r,o);const c=document.createElement("button");c.className="btn work-load",c.textContent="加载",c.onclick=()=>this.loadCommunityExperiment(e.ContentID,c,e),n.append(i,c),t.appendChild(n)}async loadCommunityExperiment(t,e,n){e&&(e.disabled=!0,e.textContent="加载中…");try{const i=await ES(t),r=bS(i);await this.applyDoc(r,{toast:!1}),this.ui?.setExperimentInfo?.(n),this.closeCommunityPanel(),this.ui.toast(`已载入社区作品 · ${i.status.Elements.length} 个元件`)}catch(i){this.ui.toast("载入失败："+(i.message||i))}finally{e&&(e.disabled=!1,e.textContent="加载")}}onResize(){const{camera:t,renderer:e}=this.world;t.aspect=window.innerWidth/window.innerHeight,t.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)}updateLabels(){const t=[];for(const e of this.experiment.elements){const n=this.elementObjects.get(e.id);if(!n)continue;this.syncLED(e,n);const i=e.statistics||{};let r,o,a;e.modelId==="Multimeter"&&(r=Mc(e,i),a="meter-screen"),r&&(o??=n.localToWorld(new R(0,(n.userData.size?.y||.05)+.025,0)),t.push({id:e.id,world:o,text:r,kind:a}))}this.ui.updateLabels(t,this.world.camera,this.world.renderer)}updateArrows(t){const e=t/1e3;for(const n of this.experiment.elements){const i=this.elementObjects.get(n.id)?.userData?.arrow;if(i)if(n.broken){const r=e%2;i.position.y=.07+(r<1?.03*r:.03*(2-r)),i.visible=!0}else i.visible&&(i.visible=!1)}}advanceSimulation(t){if(!this.running||!this.hasSimulated||!this.engine.circuit)return;this._clkAcc=Math.min(this.speedRate*2,this._clkAcc+t*this.speedRate),this._clockWindowMs+=t*1e3;const e=performance.now();let n=0;for(;this._clkAcc>=1&&n<8&&performance.now()-e<8;)this.simulate(!1),this._clkAcc-=1,n++;if(this._clockWindowSteps+=n,this._clockWindowMs<2e3)return;const i=Math.max(1,Math.floor(this._clockWindowSteps*1e3/this._clockWindowMs));if(this.speedRate>i*1.2){this.speedRate=i;const r=document.getElementById("speed-slider");r.max=String(i),document.querySelector(".speed-ticks span:last-child").textContent=`${i}轮/s`,this.syncSpeed(),this._clkAcc=0,this.ui.toast(`当前电路无法达到所设模拟速度，已自动降低上限至 ${i} 轮/s`)}this._clockWindowMs=0,this._clockWindowSteps=0}loop(){this._lastT=performance.now(),this._roundTime=this._lastT,this._clkAcc=0,this._clockWindowMs=0,this._clockWindowSteps=0;const t=()=>{const e=performance.now(),n=Math.min(.1,(e-this._lastT)/1e3);if(this._lastT=e,this.advanceSimulation((e-this._roundTime)/1e3),this._roundTime=e,this.world.controls.update(),this.applyJoystick(),this.updateWireDeletePins(),this.updateArrows(e),this.rails.selection){const i=this.elementObjects.get(this.rails.selection);i&&this._fitSelectBox(i)}this.updateComponentOverlays(),this.world.renderer.render(this.world.scene,this.world.camera),this.updateMeters(n),this.updateEffects(n,e),this.updateLabels(),this.ui.chart.update(e,n,this.running),this.frames=(this.frames||0)+1,this.fpsStart||(this.fpsStart=e),e-this.fpsStart>=1e3&&(this.ui.setFps(this.frames*1e3/(e-this.fpsStart)),this.frames=0,this.fpsStart=e),requestAnimationFrame(t)};t()}frameTick(){}}window.__plwebEmbedded=gi();async function CS(){dy();const s=document.getElementById("viewport");uo(8,"正在读取元件目录…"),an("catalog","loading");try{await Oy(),an("catalog","ready")}catch(e){throw ro("catalog",e),e}uo(20,"正在初始化场景…"),an("scene","loading");const t=new RS(s);window.__app=t,await t.init(()=>{an("editor-ready","ready"),mS(),gy(t),Xr("editor:ready")})}CS().catch(s=>{console.error(s),Yu().state!=="failed"&&ro(Yu().stage,s),gS(s.message||String(s));const t=document.getElementById("toast");t&&(t.textContent="初始化失败："+s.message,t.classList.remove("hidden"))});
