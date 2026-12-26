(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Ta="180",bf=0,ic=1,Sf=2,bl=1,Ef=2,Dn=3,jn=0,ke=1,Te=2,qn=0,Ki=1,Lo=2,rc=3,sc=4,Tf=5,li=100,Af=101,wf=102,Rf=103,Cf=104,Pf=200,Lf=201,If=202,Df=203,Io=204,Do=205,Uf=206,Nf=207,Ff=208,Of=209,Bf=210,zf=211,kf=212,Hf=213,Vf=214,Uo=0,No=1,Fo=2,$i=3,Oo=4,Bo=5,zo=6,ko=7,Sl=0,Gf=1,Wf=2,Yn=0,Xf=1,qf=2,Yf=3,jf=4,Jf=5,Kf=6,Zf=7,El=300,Qi=301,tr=302,Ho=303,Vo=304,Os=306,er=1e3,ui=1001,Go=1002,Qe=1003,$f=1004,qr=1005,Ke=1006,Ws=1007,un=1008,Qf=1008,bn=1009,Tl=1010,Al=1011,Ir=1012,Aa=1013,Jn=1014,vn=1015,zn=1016,wa=1017,Ra=1018,Dr=1020,wl=35902,Rl=35899,Cl=1021,Pl=1022,Ze=1023,Ur=1026,Nr=1027,Ca=1028,Pa=1029,Ll=1030,La=1031,Ia=1033,ws=33776,Rs=33777,Cs=33778,Ps=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,jo=36196,Jo=37492,Ko=37496,Zo=37808,$o=37809,Qo=37810,ta=37811,ea=37812,na=37813,ia=37814,ra=37815,sa=37816,oa=37817,aa=37818,ca=37819,la=37820,fa=37821,ua=36492,ha=36494,da=36495,pa=36283,ma=36284,ga=36285,xa=36286,tu=3200,eu=3201,Il=0,nu=1,Nn="",Me="srgb",nr="srgb-linear",Is="linear",ae="srgb",bi=7680,oc=519,iu=512,ru=513,su=514,Dl=515,ou=516,au=517,cu=518,lu=519,va=35044,ac="300 es",_n=2e3,Ds=2001;class or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cc=1234567;const wr=Math.PI/180,Fr=180/Math.PI;function yn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Da(i,t){return(i%t+t)%t}function fu(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function uu(i,t,e){return i!==t?(e-i)/(t-i):0}function Rr(i,t,e){return(1-e)*i+e*t}function hu(i,t,e,n){return Rr(i,t,1-Math.exp(-e*n))}function du(i,t=1){return t-Math.abs(Da(i,t*2)-t)}function pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xu(i,t){return i+Math.random()*(t-i)}function vu(i){return i*(.5-Math.random())}function _u(i){i!==void 0&&(cc=i);let t=cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mu(i){return i*wr}function yu(i){return i*Fr}function bu(i){return(i&i-1)===0&&i!==0}function Su(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tu(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),p=o((t-n)/2),m=s((n-t)/2),_=o((n-t)/2);switch(r){case"XYX":i.set(a*u,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ir={DEG2RAD:wr,RAD2DEG:Fr,generateUUID:yn,clamp:Zt,euclideanModulo:Da,mapLinear:fu,inverseLerp:uu,lerp:Rr,damp:hu,pingpong:du,smoothstep:pu,smootherstep:mu,randInt:gu,randFloat:xu,randFloatSpread:vu,seededRandom:_u,degToRad:Mu,radToDeg:yu,isPowerOfTwo:bu,ceilPowerOfTwo:Su,floorPowerOfTwo:Eu,setQuaternionFromProperEuler:Tu,normalize:se,denormalize:fn};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sn{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3];const p=s[o+0],m=s[o+1],_=s[o+2],S=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=S;return}if(f!==S||l!==p||c!==m||u!==_){let x=1-a;const d=l*p+c*m+u*_+f*S,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const v=Math.sqrt(M),g=Math.atan2(v,d*y);x=Math.sin(x*g)/v,a=Math.sin(a*g)/v}const h=a*y;if(l=l*x+p*h,c=c*x+m*h,u=u*x+_*h,f=f*x+S*h,x===1-a){const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],p=s[o+1],m=s[o+2],_=s[o+3];return t[e]=a*_+u*f+l*m-c*p,t[e+1]=l*_+u*p+c*f-a*m,t[e+2]=c*_+u*m+a*p-l*f,t[e+3]=u*_-a*f-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),p=l(n/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*m*_,this._y=c*m*f-p*u*_,this._z=c*u*_+p*m*f,this._w=c*u*f-p*m*_;break;case"YXZ":this._x=p*u*f+c*m*_,this._y=c*m*f-p*u*_,this._z=c*u*_-p*m*f,this._w=c*u*f+p*m*_;break;case"ZXY":this._x=p*u*f-c*m*_,this._y=c*m*f+p*u*_,this._z=c*u*_+p*m*f,this._w=c*u*f-p*m*_;break;case"ZYX":this._x=p*u*f-c*m*_,this._y=c*m*f+p*u*_,this._z=c*u*_-p*m*f,this._w=c*u*f+p*m*_;break;case"YZX":this._x=p*u*f+c*m*_,this._y=c*m*f+p*u*_,this._z=c*u*_-p*m*f,this._w=c*u*f-p*m*_;break;case"XZY":this._x=p*u*f-c*m*_,this._y=c*m*f-p*u*_,this._z=c*u*_+p*m*f,this._w=c*u*f+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(t=0,e=0,n=0){K.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xs.copy(this).projectOnVector(t),this.sub(Xs)}reflect(t){return this.sub(Xs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xs=new K,lc=new Sn;class Yt{constructor(t,e,n,r,s,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],m=n[5],_=n[8],S=r[0],x=r[3],d=r[6],y=r[1],M=r[4],h=r[7],v=r[2],g=r[5],b=r[8];return s[0]=o*S+a*y+l*v,s[3]=o*x+a*M+l*g,s[6]=o*d+a*h+l*b,s[1]=c*S+u*y+f*v,s[4]=c*x+u*M+f*g,s[7]=c*d+u*h+f*b,s[2]=p*S+m*y+_*v,s[5]=p*x+m*M+_*g,s[8]=p*d+m*h+_*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*s,m=c*s-o*l,_=e*f+n*p+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return t[0]=f*S,t[1]=(r*c-u*n)*S,t[2]=(a*n-r*o)*S,t[3]=p*S,t[4]=(u*e-r*l)*S,t[5]=(r*s-a*e)*S,t[6]=m*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*s)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qs.makeScale(t,e)),this}rotate(t){return this.premultiply(qs.makeRotation(-t)),this}translate(t,e){return this.premultiply(qs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qs=new Yt;function Ul(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){const i=Or("canvas");return i.style.display="block",i}const fc={};function Br(i){i in fc||(fc[i]=!0,console.warn(i))}function wu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const uc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ru(){const i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ae&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nn?Is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:uc,fromXYZ:hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:uc,fromXYZ:hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}const ee=Ru();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Si;class Cu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Si===void 0&&(Si=Or("canvas")),Si.width=t.width,Si.height=t.height;const r=Si.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Bn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pu=0;class Ua{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ys(r[o].image)):s.push(Ys(r[o]))}else s=Ys(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ys(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lu=0;const js=new K;class Ie extends or{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=ui,r=ui,s=Ke,o=un,a=Ze,l=bn,c=Ie.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=yn(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(js).x}get height(){return this.source.getSize(js).y}get depth(){return this.source.getSize(js).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=El;Ie.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,r=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],m=l[5],_=l[9],S=l[2],x=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-S)<.01&&Math.abs(_-x)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+S)<.1&&Math.abs(_+x)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,h=(m+1)/2,v=(d+1)/2,g=(u+p)/4,b=(f+S)/4,A=(_+x)/4;return M>h&&M>v?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=g/n,s=b/n):h>v?h<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(h),n=g/r,s=A/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=b/s,r=A/s),this.set(n,r,s,e),this}let y=Math.sqrt((x-_)*(x-_)+(f-S)*(f-S)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(x-_)/y,this.y=(f-S)/y,this.z=(p-u)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends or{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ie(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ua(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nl extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fl extends Ie{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),jr.subVectors(this.max,hr),Ei.subVectors(t.a,hr),Ti.subVectors(t.b,hr),Ai.subVectors(t.c,hr),kn.subVectors(Ti,Ei),Hn.subVectors(Ai,Ti),$n.subVectors(Ei,Ai);let e=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-$n.z,$n.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,$n.z,0,-$n.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-$n.y,$n.x,0];return!Js(e,Ei,Ti,Ai,jr)||(e=[1,0,0,0,1,0,0,0,1],!Js(e,Ei,Ti,Ai,jr))?!1:(Jr.crossVectors(kn,Hn),e=[Jr.x,Jr.y,Jr.z],Js(e,Ei,Ti,Ai,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new K,new K,new K,new K,new K,new K,new K,new K],an=new K,Yr=new _i,Ei=new K,Ti=new K,Ai=new K,kn=new K,Hn=new K,$n=new K,hr=new K,jr=new K,Jr=new K,Qn=new K;function Js(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Qn.fromArray(i,s);const a=r.x*Math.abs(Qn.x)+r.y*Math.abs(Qn.y)+r.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),u=n.dot(Qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Du=new _i,dr=new K,Ks=new K;class Vr{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Du.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);const e=dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(dr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ks.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Ks)),this.expandByPoint(dr.copy(t.center).sub(Ks))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Cn=new K,Zs=new K,Kr=new K,Vn=new K,$s=new K,Zr=new K,Qs=new K;class Uu{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Zs.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Zs);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=Vn.dot(this.direction),l=-Vn.dot(Kr),c=Vn.lengthSq(),u=Math.abs(1-o*o);let f,p,m,_;if(u>0)if(f=o*l-a,p=o*a-l,_=s*u,f>=0)if(p>=-_)if(p<=_){const S=1/u;f*=S,p*=S,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-_?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+p*(p+2*l)+c):p<=_?(f=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Zs).addScaledVector(Kr,p),m}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),r=Cn.dot(Cn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),u>=0?(s=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,r,s){$s.subVectors(e,t),Zr.subVectors(n,t),Qs.crossVectors($s,Zr);let o=this.direction.dot(Qs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Zr.crossVectors(Vn,Zr));if(l<0)return null;const c=a*this.direction.dot($s.cross(Vn));if(c<0||l+c>o)return null;const u=-a*Vn.dot(Qs);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,r,s,o,a,l,c,u,f,p,m,_,S,x){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,f,p,m,_,S,x)}set(t,e,n,r,s,o,a,l,c,u,f,p,m,_,S,x){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=m,d[7]=_,d[11]=S,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/wi.setFromMatrixColumn(t,0).length(),s=1/wi.setFromMatrixColumn(t,1).length(),o=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const p=o*u,m=o*f,_=a*u,S=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=p-S*c,e[9]=-a*l,e[2]=S-p*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*u,m=l*f,_=c*u,S=c*f;e[0]=p+S*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=m*a-_,e[6]=S+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*u,m=l*f,_=c*u,S=c*f;e[0]=p-S*a,e[4]=-o*f,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*u,e[9]=S-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*u,m=o*f,_=a*u,S=a*f;e[0]=l*u,e[4]=_*c-m,e[8]=p*c+S,e[1]=l*f,e[5]=S*c+p,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,m=o*c,_=a*l,S=a*c;e[0]=l*u,e[4]=S-p*f,e[8]=_*f+m,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*f+_,e[10]=p-S*f}else if(t.order==="XZY"){const p=o*l,m=o*c,_=a*l,S=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+S,e[5]=o*u,e[9]=m*f-_,e[2]=_*f-m,e[6]=a*u,e[10]=S*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nu,t,Fu)}lookAt(t,e,n){const r=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Gn.crossVectors(n,Ye),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Gn.crossVectors(n,Ye)),Gn.normalize(),$r.crossVectors(Ye,Gn),r[0]=Gn.x,r[4]=$r.x,r[8]=Ye.x,r[1]=Gn.y,r[5]=$r.y,r[9]=Ye.y,r[2]=Gn.z,r[6]=$r.z,r[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],m=n[13],_=n[2],S=n[6],x=n[10],d=n[14],y=n[3],M=n[7],h=n[11],v=n[15],g=r[0],b=r[4],A=r[8],E=r[12],w=r[1],F=r[5],P=r[9],D=r[13],U=r[2],O=r[6],I=r[10],T=r[14],L=r[3],C=r[7],R=r[11],B=r[15];return s[0]=o*g+a*w+l*U+c*L,s[4]=o*b+a*F+l*O+c*C,s[8]=o*A+a*P+l*I+c*R,s[12]=o*E+a*D+l*T+c*B,s[1]=u*g+f*w+p*U+m*L,s[5]=u*b+f*F+p*O+m*C,s[9]=u*A+f*P+p*I+m*R,s[13]=u*E+f*D+p*T+m*B,s[2]=_*g+S*w+x*U+d*L,s[6]=_*b+S*F+x*O+d*C,s[10]=_*A+S*P+x*I+d*R,s[14]=_*E+S*D+x*T+d*B,s[3]=y*g+M*w+h*U+v*L,s[7]=y*b+M*F+h*O+v*C,s[11]=y*A+M*P+h*I+v*R,s[15]=y*E+M*D+h*T+v*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],m=t[14],_=t[3],S=t[7],x=t[11],d=t[15];return _*(+s*l*f-r*c*f-s*a*p+n*c*p+r*a*m-n*l*m)+S*(+e*l*m-e*c*p+s*o*p-r*o*m+r*c*u-s*l*u)+x*(+e*c*f-e*a*m-s*o*f+n*o*m+s*a*u-n*c*u)+d*(-r*a*u-e*l*f+e*a*p+r*o*f-n*o*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],m=t[11],_=t[12],S=t[13],x=t[14],d=t[15],y=f*x*c-S*p*c+S*l*m-a*x*m-f*l*d+a*p*d,M=_*p*c-u*x*c-_*l*m+o*x*m+u*l*d-o*p*d,h=u*S*c-_*f*c+_*a*m-o*S*m-u*a*d+o*f*d,v=_*f*l-u*S*l-_*a*p+o*S*p+u*a*x-o*f*x,g=e*y+n*M+r*h+s*v;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/g;return t[0]=y*b,t[1]=(S*p*s-f*x*s-S*r*m+n*x*m+f*r*d-n*p*d)*b,t[2]=(a*x*s-S*l*s+S*r*c-n*x*c-a*r*d+n*l*d)*b,t[3]=(f*l*s-a*p*s-f*r*c+n*p*c+a*r*m-n*l*m)*b,t[4]=M*b,t[5]=(u*x*s-_*p*s+_*r*m-e*x*m-u*r*d+e*p*d)*b,t[6]=(_*l*s-o*x*s-_*r*c+e*x*c+o*r*d-e*l*d)*b,t[7]=(o*p*s-u*l*s+u*r*c-e*p*c-o*r*m+e*l*m)*b,t[8]=h*b,t[9]=(_*f*s-u*S*s-_*n*m+e*S*m+u*n*d-e*f*d)*b,t[10]=(o*S*s-_*a*s+_*n*c-e*S*c-o*n*d+e*a*d)*b,t[11]=(u*a*s-o*f*s-u*n*c+e*f*c+o*n*m-e*a*m)*b,t[12]=v*b,t[13]=(u*S*r-_*f*r+_*n*p-e*S*p-u*n*x+e*f*x)*b,t[14]=(_*a*r-o*S*r-_*n*l+e*S*l+o*n*x-e*a*x)*b,t[15]=(o*f*r-u*a*r+u*n*l-e*f*l-o*n*p+e*a*p)*b,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,p=s*c,m=s*u,_=s*f,S=o*u,x=o*f,d=a*f,y=l*c,M=l*u,h=l*f,v=n.x,g=n.y,b=n.z;return r[0]=(1-(S+d))*v,r[1]=(m+h)*v,r[2]=(_-M)*v,r[3]=0,r[4]=(m-h)*g,r[5]=(1-(p+d))*g,r[6]=(x+y)*g,r[7]=0,r[8]=(_+M)*b,r[9]=(x-y)*b,r[10]=(1-(p+S))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=wi.set(r[0],r[1],r[2]).length();const o=wi.set(r[4],r[5],r[6]).length(),a=wi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],cn.copy(this);const c=1/s,u=1/o,f=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,e.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=_n,l=!1){const c=this.elements,u=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),m=(n+r)/(n-r);let _,S;if(l)_=s/(o-s),S=o*s/(o-s);else if(a===_n)_=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===Ds)_=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=_n,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),m=-(n+r)/(n-r);let _,S;if(l)_=1/(o-s),S=o/(o-s);else if(a===_n)_=-2/(o-s),S=-(o+s)/(o-s);else if(a===Ds)_=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new K,cn=new Qt,Nu=new K(0,0,0),Fu=new K(1,1,1),Gn=new K,$r=new K,Ye=new K,dc=new Qt,pc=new Sn;class We{constructor(t=0,e=0,n=0,r=We.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}We.DEFAULT_ORDER="XYZ";class Ol{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ou=0;const mc=new K,Ri=new Sn,Pn=new Qt,Qr=new K,pr=new K,Bu=new K,zu=new Sn,gc=new K(1,0,0),xc=new K(0,1,0),vc=new K(0,0,1),_c={type:"added"},ku={type:"removed"},Ci={type:"childadded",child:null},to={type:"childremoved",child:null};class Pe extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new K,e=new We,n=new Sn,r=new K(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Yt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(pr,Qr,this.up):Pn.lookAt(Qr,pr,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),Ri.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),to.child=t,this.dispatchEvent(to),to.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Pe.DEFAULT_UP=new K(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new K,Ln=new K,eo=new K,In=new K,Pi=new K,Li=new K,Mc=new K,no=new K,io=new K,ro=new K,so=new ye,oo=new ye,ao=new ye;class sn{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ln.subVectors(t,e),r.cross(ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ln.subVectors(r,e),Ln.subVectors(n,e),eo.subVectors(t,e);const o=ln.dot(ln),a=ln.dot(Ln),l=ln.dot(eo),c=Ln.dot(Ln),u=Ln.dot(eo),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const p=1/f,m=(c*l-a*u)*p,_=(o*u-a*l)*p;return s.set(1-m-_,_,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return so.setScalar(0),oo.setScalar(0),ao.setScalar(0),so.fromBufferAttribute(t,e),oo.fromBufferAttribute(t,n),ao.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(so,s.x),o.addScaledVector(oo,s.y),o.addScaledVector(ao,s.z),o}static isFrontFacing(t,e,n,r){return ln.subVectors(n,e),Ln.subVectors(t,e),ln.cross(Ln).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),ln.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Pi.subVectors(r,n),Li.subVectors(s,n),no.subVectors(t,n);const l=Pi.dot(no),c=Li.dot(no);if(l<=0&&c<=0)return e.copy(n);io.subVectors(t,r);const u=Pi.dot(io),f=Li.dot(io);if(u>=0&&f<=u)return e.copy(r);const p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Pi,o);ro.subVectors(t,s);const m=Pi.dot(ro),_=Li.dot(ro);if(_>=0&&m<=_)return e.copy(s);const S=m*c-l*_;if(S<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Li,a);const x=u*_-m*f;if(x<=0&&f-u>=0&&m-_>=0)return Mc.subVectors(s,r),a=(f-u)/(f-u+(m-_)),e.copy(r).addScaledVector(Mc,a);const d=1/(x+S+p);return o=S*d,a=p*d,e.copy(n).addScaledVector(Pi,o).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ee.workingColorSpace){if(t=Da(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=co(o,s,t+1/3),this.g=co(o,s,t),this.b=co(o,s,t-1/3)}return ee.colorSpaceToWorking(this,r),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=Bl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ee.workingToColorSpace(Ue.copy(this),t),Math.round(Zt(Ue.r*255,0,255))*65536+Math.round(Zt(Ue.g*255,0,255))*256+Math.round(Zt(Ue.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ue.copy(this),e);const n=Ue.r,r=Ue.g,s=Ue.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Me){ee.workingToColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,r=Ue.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(ts);const n=Rr(Wn.h,ts.h,e),r=Rr(Wn.s,ts.s,e),s=Rr(Wn.l,ts.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new qt;qt.NAMES=Bl;let Hu=0;class ar extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Ki,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Do,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Do&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ee extends ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fn=Vu();function Vu(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Gu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Zt(i,-65504,65504),Fn.floatView[0]=i;const t=Fn.uint32View[0],e=t>>23&511;return Fn.baseTable[e]+((t&8388607)>>Fn.shiftTable[e])}function Wu(i){const t=i>>10;return Fn.uint32View[0]=Fn.mantissaTable[Fn.offsetTable[t]+(i&1023)]+Fn.exponentTable[t],Fn.floatView[0]}class hi{static toHalfFloat(t){return Gu(t)}static fromHalfFloat(t){return Wu(t)}}const be=new K,es=new Mt;let Xu=0;class on{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)es.fromBufferAttribute(this,e),es.applyMatrix3(t),this.setXY(e,es.x,es.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==va&&(t.usage=this.usage),t}}class zl extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kl extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Vt extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qu=0;const nn=new Qt,lo=new Pe,Ii=new K,je=new _i,mr=new _i,Re=new K;class pe extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ul(t)?kl:zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return lo.lookAt(t),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];je.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(je.min,mr.min),je.expandByPoint(Re),Re.addVectors(je.max,mr.max),je.expandByPoint(Re)):(je.expandByPoint(mr.min),je.expandByPoint(mr.max))}je.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Re.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Re));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Re.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),Re.add(Ii)),r=Math.max(r,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new K,l[A]=new K;const c=new K,u=new K,f=new K,p=new Mt,m=new Mt,_=new Mt,S=new K,x=new K;function d(A,E,w){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,w),p.fromBufferAttribute(s,A),m.fromBufferAttribute(s,E),_.fromBufferAttribute(s,w),u.sub(c),f.sub(c),m.sub(p),_.sub(p);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(S.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(F),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(F),a[A].add(S),a[E].add(S),a[w].add(S),l[A].add(x),l[E].add(x),l[w].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){const w=y[A],F=w.start,P=w.count;for(let D=F,U=F+P;D<U;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new K,h=new K,v=new K,g=new K;function b(A){v.fromBufferAttribute(r,A),g.copy(v);const E=a[A];M.copy(E),M.sub(v.multiplyScalar(v.dot(E))).normalize(),h.crossVectors(g,E);const F=h.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,F)}for(let A=0,E=y.length;A<E;++A){const w=y[A],F=w.start,P=w.count;for(let D=F,U=F+P;D<U;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const r=new K,s=new K,o=new K,a=new K,l=new K,c=new K,u=new K,f=new K;if(t)for(let p=0,m=t.count;p<m;p+=3){const _=t.getX(p+0),S=t.getX(p+1),x=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,S),o.fromBufferAttribute(e,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u);let m=0,_=0;for(let S=0,x=l.length;S<x;S++){a.isInterleavedBufferAttribute?m=l[S]*a.data.stride+a.offset:m=l[S]*u;for(let d=0;d<u;d++)p[_++]=c[m++]}return new on(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pe,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const p=c[u],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){const m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],f=s[c];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yc=new Qt,ti=new Uu,ns=new Vr,bc=new K,is=new K,rs=new K,ss=new K,fo=new K,os=new K,Sc=new K,as=new K;class ue extends Pe{constructor(t=new pe,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(fo.fromBufferAttribute(f,t),o?os.addScaledVector(fo,u):os.addScaledVector(fo.sub(e),u))}e.add(os)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(s),ti.copy(t.ray).recast(t.near),!(ns.containsPoint(ti.origin)===!1&&(ti.intersectSphere(ns,bc)===null||ti.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(yc.copy(s).invert(),ti.copy(t.ray).applyMatrix4(yc),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=p.length;_<S;_++){const x=p[_],d=o[x.materialIndex],y=Math.max(x.start,m.start),M=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let h=y,v=M;h<v;h+=3){const g=a.getX(h),b=a.getX(h+1),A=a.getX(h+2);r=cs(this,d,t,n,c,u,f,g,b,A),r&&(r.faceIndex=Math.floor(h/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),S=Math.min(a.count,m.start+m.count);for(let x=_,d=S;x<d;x+=3){const y=a.getX(x),M=a.getX(x+1),h=a.getX(x+2);r=cs(this,o,t,n,c,u,f,y,M,h),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,S=p.length;_<S;_++){const x=p[_],d=o[x.materialIndex],y=Math.max(x.start,m.start),M=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let h=y,v=M;h<v;h+=3){const g=h,b=h+1,A=h+2;r=cs(this,d,t,n,c,u,f,g,b,A),r&&(r.faceIndex=Math.floor(h/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let x=_,d=S;x<d;x+=3){const y=x,M=x+1,h=x+2;r=cs(this,o,t,n,c,u,f,y,M,h),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}}function Yu(i,t,e,n,r,s,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===jn,a),l===null)return null;as.copy(a),as.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(as);return c<e.near||c>e.far?null:{distance:c,point:as.clone(),object:i}}function cs(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,is),i.getVertexPosition(l,rs),i.getVertexPosition(c,ss);const u=Yu(i,t,e,n,is,rs,ss,Sc);if(u){const f=new K;sn.getBarycoord(Sc,is,rs,ss,f),r&&(u.uv=sn.getInterpolatedAttribute(r,a,l,c,f,new Mt)),s&&(u.uv1=sn.getInterpolatedAttribute(s,a,l,c,f,new Mt)),o&&(u.normal=sn.getInterpolatedAttribute(o,a,l,c,f,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new K,materialIndex:0};sn.getNormal(is,rs,ss,p.normal),u.face=p,u.barycoord=f}return u}class Tn extends pe{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let p=0,m=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function _(S,x,d,y,M,h,v,g,b,A,E){const w=h/b,F=v/A,P=h/2,D=v/2,U=g/2,O=b+1,I=A+1;let T=0,L=0;const C=new K;for(let R=0;R<I;R++){const B=R*F-D;for(let z=0;z<O;z++){const G=z*w-P;C[S]=G*y,C[x]=B*M,C[d]=U,c.push(C.x,C.y,C.z),C[S]=0,C[x]=0,C[d]=g>0?1:-1,u.push(C.x,C.y,C.z),f.push(z/b),f.push(1-R/A),T+=1}}for(let R=0;R<A;R++)for(let B=0;B<b;B++){const z=p+B+O*R,G=p+B+O*(R+1),J=p+(B+1)+O*(R+1),Z=p+(B+1)+O*R;l.push(z,G,Z),l.push(G,J,Z),L+=6}a.addGroup(m,L,E),m+=L,p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const r in n)t[r]=n[r]}return t}function ju(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Ju={clone:rr,merge:ze};var Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=ju(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vl extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new K,Ec=new Mt,Tc=new Mt;class Je extends Vl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Ec,Tc),e.subVectors(Tc,Ec)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Di=-90,Ui=1;class Gl extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Je(Di,Ui,t,e);r.layers=this.layers,this.add(r);const s=new Je(Di,Ui,t,e);s.layers=this.layers,this.add(s);const o=new Je(Di,Ui,t,e);o.layers=this.layers,this.add(o);const a=new Je(Di,Ui,t,e);a.layers=this.layers,this.add(a);const l=new Je(Di,Ui,t,e);l.layers=this.layers,this.add(l);const c=new Je(Di,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,p,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Wl extends Ie{constructor(t=[],e=Qi,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xl extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Wl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tn(5,5,5),s=new Fe({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:qn});s.uniforms.tEquirect.value=e;const o=new ue(r,s),a=e.minFilter;return e.minFilter===un&&(e.minFilter=Ke),new Gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class $e extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $u={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const S of t.hand.values()){const x=e.getJointPose(S,n),d=this._getHandJoint(c,S);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($u)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Na{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new Na(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qu extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class t0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=va,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new K;class Us{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),r=se(r,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new on(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Us(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ql extends ar{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ni;const gr=new K,Fi=new K,Oi=new K,Bi=new Mt,xr=new Mt,Yl=new Qt,ls=new K,vr=new K,fs=new K,Ac=new Mt,ho=new Mt,wc=new Mt;class e0 extends Pe{constructor(t=new ql){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new t0(e,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new Us(n,3,0,!1)),Ni.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=Ni,this.material=t,this.center=new Mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fi.setFromMatrixScale(this.matrixWorld),Yl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Oi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fi.multiplyScalar(-Oi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;us(ls.set(-.5,-.5,0),Oi,o,Fi,r,s),us(vr.set(.5,-.5,0),Oi,o,Fi,r,s),us(fs.set(.5,.5,0),Oi,o,Fi,r,s),Ac.set(0,0),ho.set(1,0),wc.set(1,1);let a=t.ray.intersectTriangle(ls,vr,fs,!1,gr);if(a===null&&(us(vr.set(-.5,.5,0),Oi,o,Fi,r,s),ho.set(0,1),a=t.ray.intersectTriangle(ls,fs,vr,!1,gr),a===null))return;const l=t.ray.origin.distanceTo(gr);l<t.near||l>t.far||e.push({distance:l,point:gr.clone(),uv:sn.getInterpolation(gr,ls,vr,fs,Ac,ho,wc,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function us(i,t,e,n,r,s){Bi.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(xr.x=s*Bi.x-r*Bi.y,xr.y=r*Bi.x+s*Bi.y):xr.copy(Bi),i.copy(t),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(Yl)}class Fa extends Ie{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Qe,u=Qe,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rc extends on{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zi=new Qt,Cc=new Qt,hs=[],Pc=new _i,n0=new Qt,_r=new ue,Mr=new Vr;class i0 extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,n0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),Pc.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(Pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),Mr.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zi),Cc.multiplyMatrices(n,zi),_r.matrixWorld=Cc,_r.raycast(t,hs);for(let o=0,a=hs.length;o<a;o++){const l=hs[o];l.instanceId=s,l.object=this,e.push(l)}hs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(r*this.count),r,this.count,Ca,vn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const po=new K,r0=new K,s0=new Yt;class ai{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=po.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(po),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||s0.getNormalMatrix(t),r=this.coplanarPoint(po).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new Vr,o0=new Mt(.5,.5),ds=new K;class Oa{constructor(t=new ai,e=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],m=s[7],_=s[8],S=s[9],x=s[10],d=s[11],y=s[12],M=s[13],h=s[14],v=s[15];if(r[0].setComponents(c-o,m-u,d-_,v-y).normalize(),r[1].setComponents(c+o,m+u,d+_,v+y).normalize(),r[2].setComponents(c+a,m+f,d+S,v+M).normalize(),r[3].setComponents(c-a,m-f,d-S,v-M).normalize(),n)r[4].setComponents(l,p,x,h).normalize(),r[5].setComponents(c-l,m-p,d-x,v-h).normalize();else if(r[4].setComponents(c-l,m-p,d-x,v-h).normalize(),e===_n)r[5].setComponents(c+l,m+p,d+x,v+h).normalize();else if(e===Ds)r[5].setComponents(l,p,x,h).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);const e=o0.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(ds.x=r.normal.x>0?t.max.x:t.min.x,ds.y=r.normal.y>0?t.max.y:t.min.y,ds.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ds)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hn extends Ie{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ba extends Ie{constructor(t,e,n=Jn,r,s,o,a=Qe,l=Qe,c,u=Ur,f=1){if(u!==Ur&&u!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jl extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mi extends pe{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],p=[],m=[];let _=0;const S=[],x=n/2;let d=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(m,2));function y(){const h=new K,v=new K;let g=0;const b=(e-t)/n;for(let A=0;A<=s;A++){const E=[],w=A/s,F=w*(e-t)+t;for(let P=0;P<=r;P++){const D=P/r,U=D*l+a,O=Math.sin(U),I=Math.cos(U);v.x=F*O,v.y=-w*n+x,v.z=F*I,f.push(v.x,v.y,v.z),h.set(O,b,I).normalize(),p.push(h.x,h.y,h.z),m.push(D,1-w),E.push(_++)}S.push(E)}for(let A=0;A<r;A++)for(let E=0;E<s;E++){const w=S[E][A],F=S[E+1][A],P=S[E+1][A+1],D=S[E][A+1];(t>0||E!==0)&&(u.push(w,F,D),g+=3),(e>0||E!==s-1)&&(u.push(F,P,D),g+=3)}c.addGroup(d,g,0),d+=g}function M(h){const v=_,g=new Mt,b=new K;let A=0;const E=h===!0?t:e,w=h===!0?1:-1;for(let P=1;P<=r;P++)f.push(0,x*w,0),p.push(0,w,0),m.push(.5,.5),_++;const F=_;for(let P=0;P<=r;P++){const U=P/r*l+a,O=Math.cos(U),I=Math.sin(U);b.x=E*I,b.y=x*w,b.z=E*O,f.push(b.x,b.y,b.z),p.push(0,w,0),g.x=O*.5+.5,g.y=I*.5*w+.5,m.push(g.x,g.y),_++}for(let P=0;P<r;P++){const D=v+P,U=F+P;h===!0?u.push(U,U+1,D):u.push(U+1,U,D),A+=3}c.addGroup(d,A,h===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class za extends pe{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(s.slice(),3)),this.setAttribute("uv",new Vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new K,h=new K,v=new K;for(let g=0;g<e.length;g+=3)m(e[g+0],M),m(e[g+1],h),m(e[g+2],v),l(M,h,v,y)}function l(y,M,h,v){const g=v+1,b=[];for(let A=0;A<=g;A++){b[A]=[];const E=y.clone().lerp(h,A/g),w=M.clone().lerp(h,A/g),F=g-A;for(let P=0;P<=F;P++)P===0&&A===g?b[A][P]=E:b[A][P]=E.clone().lerp(w,P/F)}for(let A=0;A<g;A++)for(let E=0;E<2*(g-A)-1;E++){const w=Math.floor(E/2);E%2===0?(p(b[A][w+1]),p(b[A+1][w]),p(b[A][w])):(p(b[A][w+1]),p(b[A+1][w+1]),p(b[A+1][w]))}}function c(y){const M=new K;for(let h=0;h<s.length;h+=3)M.x=s[h+0],M.y=s[h+1],M.z=s[h+2],M.normalize().multiplyScalar(y),s[h+0]=M.x,s[h+1]=M.y,s[h+2]=M.z}function u(){const y=new K;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const h=x(y)/2/Math.PI+.5,v=d(y)/Math.PI+.5;o.push(h,1-v)}_(),f()}function f(){for(let y=0;y<o.length;y+=6){const M=o[y+0],h=o[y+2],v=o[y+4],g=Math.max(M,h,v),b=Math.min(M,h,v);g>.9&&b<.1&&(M<.2&&(o[y+0]+=1),h<.2&&(o[y+2]+=1),v<.2&&(o[y+4]+=1))}}function p(y){s.push(y.x,y.y,y.z)}function m(y,M){const h=y*3;M.x=t[h+0],M.y=t[h+1],M.z=t[h+2]}function _(){const y=new K,M=new K,h=new K,v=new K,g=new Mt,b=new Mt,A=new Mt;for(let E=0,w=0;E<s.length;E+=9,w+=6){y.set(s[E+0],s[E+1],s[E+2]),M.set(s[E+3],s[E+4],s[E+5]),h.set(s[E+6],s[E+7],s[E+8]),g.set(o[w+0],o[w+1]),b.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),v.copy(y).add(M).add(h).divideScalar(3);const F=x(v);S(g,w+0,y,F),S(b,w+2,M,F),S(A,w+4,h,F)}}function S(y,M,h,v){v<0&&y.x===1&&(o[M]=y.x-1),h.x===0&&h.z===0&&(o[M]=v/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.vertices,t.indices,t.radius,t.details)}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],p=n[r+1]-u,m=(o-u)/p;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Mt:new K);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new K,r=[],s=[],o=[],a=new K,l=new Qt;for(let m=0;m<=t;m++){const _=m/t;r[m]=this.getTangentAt(_,new K)}s[0]=new K,o[0]=new K;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Zt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(Zt(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(m=-m);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],m*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ka extends An{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*f+this.aX,c=p*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class a0 extends ka{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ha(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,m*=u,r(o,a,p,m)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const ps=new K,mo=new Ha,go=new Ha,xo=new Ha;class Jl extends An{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new K){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ps.subVectors(r[0],r[1]).add(r[0]),c=ps);const f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ps.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ps),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),m),S=Math.pow(f.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(u),m);S<1e-4&&(S=1),_<1e-4&&(_=S),x<1e-4&&(x=S),mo.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,_,S,x),go.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,_,S,x),xo.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,_,S,x)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),go.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),xo.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(mo.calc(l),go.calc(l),xo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new K().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lc(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function c0(i,t){const e=1-i;return e*e*t}function l0(i,t){return 2*(1-i)*i*t}function f0(i,t){return i*i*t}function Cr(i,t,e,n){return c0(i,t)+l0(i,e)+f0(i,n)}function u0(i,t){const e=1-i;return e*e*e*t}function h0(i,t){const e=1-i;return 3*e*e*i*t}function d0(i,t){return 3*(1-i)*i*i*t}function p0(i,t){return i*i*i*t}function Pr(i,t,e,n,r){return u0(i,t)+h0(i,e)+d0(i,n)+p0(i,r)}class Kl extends An{constructor(t=new Mt,e=new Mt,n=new Mt,r=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Mt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,r.x,s.x,o.x,a.x),Pr(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class m0 extends An{constructor(t=new K,e=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new K){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,r.x,s.x,o.x,a.x),Pr(t,r.y,s.y,o.y,a.y),Pr(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zl extends An{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g0 extends An{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends An{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Cr(t,r.x,s.x,o.x),Cr(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ql extends An{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Cr(t,r.x,s.x,o.x),Cr(t,r.y,s.y,o.y),Cr(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Lc(a,l.x,c.x,u.x,f.x),Lc(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new Mt().fromArray(r))}return this}}var Ns=Object.freeze({__proto__:null,ArcCurve:a0,CatmullRomCurve3:Jl,CubicBezierCurve:Kl,CubicBezierCurve3:m0,EllipseCurve:ka,LineCurve:Zl,LineCurve3:g0,QuadraticBezierCurve:$l,QuadraticBezierCurve3:Ql,SplineCurve:tf});class x0 extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ns[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ns[r.type]().fromJSON(r))}return this}}class Ic extends x0{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zl(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new $l(this.currentPoint.clone(),new Mt(t,e),new Mt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Kl(this.currentPoint.clone(),new Mt(t,e),new Mt(n,r),new Mt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new tf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,r,s,o,a,l),this}absellipse(t,e,n,r,s,o,a,l){const c=new ka(t,e,n,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Va extends Ic{constructor(t){super(t),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Ic().fromJSON(r))}return this}}function v0(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=ef(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=S0(i,t,s,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let p=e;p<r;p+=e){const m=i[p],_=i[p+1];m<a&&(a=m),_<l&&(l=_),m>u&&(u=m),_>f&&(f=_)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return zr(s,o,e,a,l,c,0),o}function ef(i,t,e,n,r){let s;if(r===U0(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Dc(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Dc(o/n|0,i[o],i[o+1],s);return s&&sr(s,s.next)&&(Hr(s),s=s.next),s}function xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||ve(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zr(i,t,e,n,r,s,o){if(!i)return;!o&&s&&R0(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?M0(i,n,r,s):_0(i)){t.push(l.i,i.i,c.i),Hr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=y0(xi(i),t),zr(i,t,e,n,r,s,2)):o===2&&b0(i,t,e,n,r,s):zr(xi(i),t,e,n,r,s,1);break}}}function _0(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),p=Math.max(r,s,o),m=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=u&&_.x<=p&&_.y>=f&&_.y<=m&&Er(r,a,s,l,o,c,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function M0(i,t,e,n){const r=i.prev,s=i,o=i.next;if(ve(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,p=o.y,m=Math.min(a,l,c),_=Math.min(u,f,p),S=Math.max(a,l,c),x=Math.max(u,f,p),d=_a(m,_,t,e,n),y=_a(S,x,t,e,n);let M=i.prevZ,h=i.nextZ;for(;M&&M.z>=d&&h&&h.z<=y;){if(M.x>=m&&M.x<=S&&M.y>=_&&M.y<=x&&M!==r&&M!==o&&Er(a,u,l,f,c,p,M.x,M.y)&&ve(M.prev,M,M.next)>=0||(M=M.prevZ,h.x>=m&&h.x<=S&&h.y>=_&&h.y<=x&&h!==r&&h!==o&&Er(a,u,l,f,c,p,h.x,h.y)&&ve(h.prev,h,h.next)>=0))return!1;h=h.nextZ}for(;M&&M.z>=d;){if(M.x>=m&&M.x<=S&&M.y>=_&&M.y<=x&&M!==r&&M!==o&&Er(a,u,l,f,c,p,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;h&&h.z<=y;){if(h.x>=m&&h.x<=S&&h.y>=_&&h.y<=x&&h!==r&&h!==o&&Er(a,u,l,f,c,p,h.x,h.y)&&ve(h.prev,h,h.next)>=0)return!1;h=h.nextZ}return!0}function y0(i,t){let e=i;do{const n=e.prev,r=e.next.next;!sr(n,r)&&rf(n,e,e.next,r)&&kr(n,r)&&kr(r,n)&&(t.push(n.i,e.i,r.i),Hr(e),Hr(e.next),e=i=r),e=e.next}while(e!==i);return xi(e)}function b0(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&L0(o,a)){let l=sf(o,a);o=xi(o,o.next),l=xi(l,l.next),zr(o,t,e,n,r,s,0),zr(l,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function S0(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,l=s<o-1?t[s+1]*n:i.length,c=ef(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(P0(c))}r.sort(E0);for(let s=0;s<r.length;s++)e=T0(r[s],e);return e}function E0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function T0(i,t){const e=A0(i,t);if(!e)return t;const n=sf(e,i);return xi(n,n.next),xi(e,e.next)}function A0(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nf(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){const f=Math.abs(r-e.y)/(n-e.x);kr(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&w0(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function w0(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function R0(i,t,e,n){let r=i;do r.z===0&&(r.z=_a(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,C0(r)}function C0(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function _a(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nf(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Er(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&nf(i,t,e,n,r,s,o,a)}function L0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I0(i,t)&&(kr(i,t)&&kr(t,i)&&D0(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||sr(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function rf(i,t,e,n){const r=gs(ve(i,t,e)),s=gs(ve(i,t,n)),o=gs(ve(e,n,i)),a=gs(ve(e,n,t));return!!(r!==s&&o!==a||r===0&&ms(i,e,t)||s===0&&ms(i,n,t)||o===0&&ms(e,i,n)||a===0&&ms(e,t,n))}function ms(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gs(i){return i>0?1:i<0?-1:0}function I0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function kr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function D0(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sf(i,t){const e=Ma(i.i,i.x,i.y),n=Ma(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Dc(i,t,e,n){const r=Ma(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ma(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U0(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class N0{static triangulate(t,e,n=2){return v0(t,e,n)}}class qi{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return qi.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Uc(t),Nc(n,t);let o=t.length;e.forEach(Uc);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Nc(n,e[l]);const a=N0.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Uc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Bs extends pe{constructor(t=new Va([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Vt(r,3)),this.setAttribute("uv",new Vt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:F0;let M,h=!1,v,g,b,A;d&&(M=d.getSpacedPoints(u),h=!0,p=!1,v=d.computeFrenetFrames(u,!1),g=new K,b=new K,A=new K),p||(x=0,m=0,_=0,S=0);const E=a.extractPoints(c);let w=E.shape;const F=E.holes;if(!qi.isClockWise(w)){w=w.reverse();for(let tt=0,it=F.length;tt<it;tt++){const ot=F[tt];qi.isClockWise(ot)&&(F[tt]=ot.reverse())}}function D(tt){const ot=10000000000000001e-36;let at=tt[0];for(let ft=1;ft<=tt.length;ft++){const lt=ft%tt.length,ht=tt[lt],xt=ht.x-at.x,Lt=ht.y-at.y,W=xt*xt+Lt*Lt,N=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(at.x),Math.abs(at.y)),nt=ot*N*N;if(W<=nt){tt.splice(lt,1),ft--;continue}at=ht}}D(w),F.forEach(D);const U=F.length,O=w;for(let tt=0;tt<U;tt++){const it=F[tt];w=w.concat(it)}function I(tt,it,ot){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(it,ot)}const T=w.length;function L(tt,it,ot){let at,ft,lt;const ht=tt.x-it.x,xt=tt.y-it.y,Lt=ot.x-tt.x,W=ot.y-tt.y,N=ht*ht+xt*xt,nt=ht*W-xt*Lt;if(Math.abs(nt)>Number.EPSILON){const ct=Math.sqrt(N),mt=Math.sqrt(Lt*Lt+W*W),pt=it.x-xt/ct,Et=it.y+ht/ct,St=ot.x-W/mt,Dt=ot.y+Lt/mt,Rt=((St-pt)*W-(Dt-Et)*Lt)/(ht*W-xt*Lt);at=pt+ht*Rt-tt.x,ft=Et+xt*Rt-tt.y;const vt=at*at+ft*ft;if(vt<=2)return new Mt(at,ft);lt=Math.sqrt(vt/2)}else{let ct=!1;ht>Number.EPSILON?Lt>Number.EPSILON&&(ct=!0):ht<-Number.EPSILON?Lt<-Number.EPSILON&&(ct=!0):Math.sign(xt)===Math.sign(W)&&(ct=!0),ct?(at=-xt,ft=ht,lt=Math.sqrt(N)):(at=ht,ft=xt,lt=Math.sqrt(N/2))}return new Mt(at/lt,ft/lt)}const C=[];for(let tt=0,it=O.length,ot=it-1,at=tt+1;tt<it;tt++,ot++,at++)ot===it&&(ot=0),at===it&&(at=0),C[tt]=L(O[tt],O[ot],O[at]);const R=[];let B,z=C.concat();for(let tt=0,it=U;tt<it;tt++){const ot=F[tt];B=[];for(let at=0,ft=ot.length,lt=ft-1,ht=at+1;at<ft;at++,lt++,ht++)lt===ft&&(lt=0),ht===ft&&(ht=0),B[at]=L(ot[at],ot[lt],ot[ht]);R.push(B),z=z.concat(B)}let G;if(x===0)G=qi.triangulateShape(O,F);else{const tt=[],it=[];for(let ot=0;ot<x;ot++){const at=ot/x,ft=m*Math.cos(at*Math.PI/2),lt=_*Math.sin(at*Math.PI/2)+S;for(let ht=0,xt=O.length;ht<xt;ht++){const Lt=I(O[ht],C[ht],lt);X(Lt.x,Lt.y,-ft),at===0&&tt.push(Lt)}for(let ht=0,xt=U;ht<xt;ht++){const Lt=F[ht];B=R[ht];const W=[];for(let N=0,nt=Lt.length;N<nt;N++){const ct=I(Lt[N],B[N],lt);X(ct.x,ct.y,-ft),at===0&&W.push(ct)}at===0&&it.push(W)}}G=qi.triangulateShape(tt,it)}const J=G.length,Z=_+S;for(let tt=0;tt<T;tt++){const it=p?I(w[tt],z[tt],Z):w[tt];h?(b.copy(v.normals[0]).multiplyScalar(it.x),g.copy(v.binormals[0]).multiplyScalar(it.y),A.copy(M[0]).add(b).add(g),X(A.x,A.y,A.z)):X(it.x,it.y,0)}for(let tt=1;tt<=u;tt++)for(let it=0;it<T;it++){const ot=p?I(w[it],z[it],Z):w[it];h?(b.copy(v.normals[tt]).multiplyScalar(ot.x),g.copy(v.binormals[tt]).multiplyScalar(ot.y),A.copy(M[tt]).add(b).add(g),X(A.x,A.y,A.z)):X(ot.x,ot.y,f/u*tt)}for(let tt=x-1;tt>=0;tt--){const it=tt/x,ot=m*Math.cos(it*Math.PI/2),at=_*Math.sin(it*Math.PI/2)+S;for(let ft=0,lt=O.length;ft<lt;ft++){const ht=I(O[ft],C[ft],at);X(ht.x,ht.y,f+ot)}for(let ft=0,lt=F.length;ft<lt;ft++){const ht=F[ft];B=R[ft];for(let xt=0,Lt=ht.length;xt<Lt;xt++){const W=I(ht[xt],B[xt],at);h?X(W.x,W.y+M[u-1].y,M[u-1].x+ot):X(W.x,W.y,f+ot)}}}Y(),q();function Y(){const tt=r.length/3;if(p){let it=0,ot=T*it;for(let at=0;at<J;at++){const ft=G[at];j(ft[2]+ot,ft[1]+ot,ft[0]+ot)}it=u+x*2,ot=T*it;for(let at=0;at<J;at++){const ft=G[at];j(ft[0]+ot,ft[1]+ot,ft[2]+ot)}}else{for(let it=0;it<J;it++){const ot=G[it];j(ot[2],ot[1],ot[0])}for(let it=0;it<J;it++){const ot=G[it];j(ot[0]+T*u,ot[1]+T*u,ot[2]+T*u)}}n.addGroup(tt,r.length/3-tt,0)}function q(){const tt=r.length/3;let it=0;V(O,it),it+=O.length;for(let ot=0,at=F.length;ot<at;ot++){const ft=F[ot];V(ft,it),it+=ft.length}n.addGroup(tt,r.length/3-tt,1)}function V(tt,it){let ot=tt.length;for(;--ot>=0;){const at=ot;let ft=ot-1;ft<0&&(ft=tt.length-1);for(let lt=0,ht=u+x*2;lt<ht;lt++){const xt=T*lt,Lt=T*(lt+1),W=it+at+xt,N=it+ft+xt,nt=it+ft+Lt,ct=it+at+Lt;$(W,N,nt,ct)}}}function X(tt,it,ot){l.push(tt),l.push(it),l.push(ot)}function j(tt,it,ot){Q(tt),Q(it),Q(ot);const at=r.length/3,ft=y.generateTopUV(n,r,at-3,at-2,at-1);k(ft[0]),k(ft[1]),k(ft[2])}function $(tt,it,ot,at){Q(tt),Q(it),Q(at),Q(it),Q(ot),Q(at);const ft=r.length/3,lt=y.generateSideWallUV(n,r,ft-6,ft-3,ft-2,ft-1);k(lt[0]),k(lt[1]),k(lt[3]),k(lt[1]),k(lt[2]),k(lt[3])}function Q(tt){r.push(l[tt*3+0]),r.push(l[tt*3+1]),r.push(l[tt*3+2])}function k(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return O0(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ns[r.type]().fromJSON(r)),new Bs(n,t.options)}}const F0={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[r*3],u=t[r*3+1];return[new Mt(s,o),new Mt(a,l),new Mt(c,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[r*3],m=t[r*3+1],_=t[r*3+2],S=t[s*3],x=t[s*3+1],d=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-f),new Mt(p,1-_),new Mt(S,1-d)]:[new Mt(a,1-l),new Mt(u,1-f),new Mt(m,1-_),new Mt(x,1-d)]}};function O0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ga extends za{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ga(t.radius,t.detail)}}class Wa extends pe{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Zt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/e,f=new K,p=new Mt,m=new K,_=new K,S=new K;let x=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-x,m.z=d*0,S.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(S.x,S.y,S.z);break;default:x=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-x,m.z=d*0,_.copy(m),m.x+=S.x,m.y+=S.y,m.z+=S.z,m.normalize(),l.push(m.x,m.y,m.z),S.copy(_)}for(let y=0;y<=e;y++){const M=n+y*u*r,h=Math.sin(M),v=Math.cos(M);for(let g=0;g<=t.length-1;g++){f.x=t[g].x*h,f.y=t[g].y,f.z=t[g].x*v,o.push(f.x,f.y,f.z),p.x=y/e,p.y=g/(t.length-1),a.push(p.x,p.y);const b=l[3*g+0]*h,A=l[3*g+1],E=l[3*g+0]*v;c.push(b,A,E)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const h=M+y*t.length,v=h,g=h+t.length,b=h+t.length+1,A=h+1;s.push(v,g,A),s.push(b,A,g)}this.setIndex(s),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.points,t.segments,t.phiStart,t.phiLength)}}class He extends pe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=t/a,p=e/l,m=[],_=[],S=[],x=[];for(let d=0;d<u;d++){const y=d*p-o;for(let M=0;M<c;M++){const h=M*f-s;_.push(h,-y,0),S.push(0,0,1),x.push(M/a),x.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){const M=y+c*d,h=y+c*(d+1),v=y+1+c*(d+1),g=y+1+c*d;m.push(M,h,g),m.push(h,v,g)}this.setIndex(m),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}class cr extends pe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new K,p=new K,m=[],_=[],S=[],x=[];for(let d=0;d<=n;d++){const y=[],M=d/n;let h=0;d===0&&o===0?h=.5/e:d===n&&l===Math.PI&&(h=-.5/e);for(let v=0;v<=e;v++){const g=v/e;f.x=-t*Math.cos(r+g*s)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(r+g*s)*Math.sin(o+M*a),_.push(f.x,f.y,f.z),p.copy(f).normalize(),S.push(p.x,p.y,p.z),x.push(g+h,1-M),y.push(c++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){const M=u[d][y+1],h=u[d][y],v=u[d+1][y],g=u[d+1][y+1];(d!==0||o>0)&&m.push(M,h,g),(d!==n-1||l<Math.PI)&&m.push(h,v,g)}this.setIndex(m),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xa extends pe{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new K,f=new K,p=new K;for(let m=0;m<=n;m++)for(let _=0;_<=r;_++){const S=_/r*s,x=m/n*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(S),f.y=(t+e*Math.cos(x))*Math.sin(S),f.z=e*Math.sin(x),a.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(_/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=r;_++){const S=(r+1)*m+_-1,x=(r+1)*(m-1)+_-1,d=(r+1)*(m-1)+_,y=(r+1)*m+_;o.push(S,x,y),o.push(x,d,y)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qa extends pe{constructor(t=new Ql(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new K,l=new K,c=new Mt;let u=new K;const f=[],p=[],m=[],_=[];S(),this.setIndex(_),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(m,2));function S(){for(let M=0;M<e;M++)x(M);x(s===!1?e:0),y(),d()}function x(M){u=t.getPointAt(M/e,u);const h=o.normals[M],v=o.binormals[M];for(let g=0;g<=r;g++){const b=g/r*Math.PI*2,A=Math.sin(b),E=-Math.cos(b);l.x=E*h.x+A*v.x,l.y=E*h.y+A*v.y,l.z=E*h.z+A*v.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let h=1;h<=r;h++){const v=(r+1)*(M-1)+(h-1),g=(r+1)*M+(h-1),b=(r+1)*M+h,A=(r+1)*(M-1)+h;_.push(v,g,A),_.push(g,b,A)}}function y(){for(let M=0;M<=e;M++)for(let h=0;h<=r;h++)c.x=M/e,c.y=h/r,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qa(new Ns[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ne extends ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class B0 extends ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z0 extends ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class k0{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){const m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const H0=new k0;class Ya{constructor(t){this.manager=t!==void 0?t:H0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";const ki=new WeakMap;class V0 extends Ya{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=vo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=ki.get(o);f===void 0&&(f=[],ki.set(o,f)),f.push({onLoad:e,onError:r})}return o}const a=Or("img");function l(){u(),e&&e(this);const f=ki.get(this)||[];for(let p=0;p<f.length;p++){const m=f[p];m.onLoad&&m.onLoad(this)}ki.delete(this),s.manager.itemEnd(t)}function c(f){u(),r&&r(f),vo.remove(`image:${t}`);const p=ki.get(this)||[];for(let m=0;m<p.length;m++){const _=p[m];_.onError&&_.onError(f)}ki.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vo.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class G0 extends Ya{constructor(t){super(t)}load(t,e,n,r){const s=new Ie,o=new V0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class of extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class W0 extends of{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _o=new Qt,Fc=new K,Oc=new K;class X0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oa,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zs extends Vl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class q0 extends X0{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Y0 extends of{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new q0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class j0 extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Bc(i,t,e,n){const r=J0(n);switch(e){case Cl:return i*t;case Ca:return i*t/r.components*r.byteLength;case Pa:return i*t/r.components*r.byteLength;case Ll:return i*t*2/r.components*r.byteLength;case La:return i*t*2/r.components*r.byteLength;case Pl:return i*t*3/r.components*r.byteLength;case Ze:return i*t*4/r.components*r.byteLength;case Ia:return i*t*4/r.components*r.byteLength;case ws:case Rs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cs:case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(t,8)/2;case jo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ua:case ha:case da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pa:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J0(i){switch(i){case bn:case Tl:return{byteLength:1,components:1};case Ir:case Al:case zn:return{byteLength:2,components:1};case wa:case Ra:return{byteLength:2,components:4};case Jn:case Aa:case vn:return{byteLength:4,components:1};case wl:case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ta}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ta);function af(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function K0(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<f.length;m++){const _=f[p],S=f[m];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++p,f[p]=S)}f.length=p+1;for(let m=0,_=f.length;m<_;m++){const S=f[m];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ih=`#ifdef USE_AOMAP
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
#endif`,rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sh=`#ifdef USE_BATCHING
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
#endif`,oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ah=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ch=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fh=`#ifdef USE_IRIDESCENCE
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
#endif`,uh=`#ifdef USE_BUMPMAP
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
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_h=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mh=`#define PI 3.141592653589793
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
} // validated`,yh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bh=`vec3 transformedNormal = objectNormal;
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
#endif`,Sh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Th=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ah=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ch=`#ifdef USE_ENVMAP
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
#endif`,Ph=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lh=`#ifdef USE_ENVMAP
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
#endif`,Ih=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bh=`#ifdef USE_GRADIENTMAP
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
}`,zh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vh=`uniform bool receiveShadow;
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
#endif`,Gh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jh=`PhysicalMaterial material;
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
#endif`,Jh=`struct PhysicalMaterial {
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
}`,Kh=`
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
#endif`,Zh=`#if defined( RE_IndirectDiffuse )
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
#endif`,$h=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,id=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,od=`#if defined( USE_POINTS_UV )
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
#endif`,ad=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`#ifdef USE_MORPHTARGETS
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
#endif`,dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_d=`#ifdef USE_NORMALMAP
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
#endif`,Md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ed=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Td=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nd=`float getShadowMask() {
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
}`,Fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Od=`#ifdef USE_SKINNING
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
#endif`,Bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zd=`#ifdef USE_SKINNING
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
#endif`,kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wd=`#ifdef USE_TRANSMISSION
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
#endif`,Xd=`#ifdef USE_TRANSMISSION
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zd=`uniform sampler2D t2D;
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`#include <common>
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
}`,ip=`#if DEPTH_PACKING == 3200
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
}`,rp=`#define DISTANCE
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
}`,sp=`#define DISTANCE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`uniform float scale;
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
}`,lp=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,hp=`#define LAMBERT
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
}`,dp=`#define LAMBERT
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
}`,pp=`#define MATCAP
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
}`,mp=`#define MATCAP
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
}`,gp=`#define NORMAL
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
}`,xp=`#define NORMAL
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
}`,vp=`#define PHONG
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
}`,_p=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,yp=`#define STANDARD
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
}`,bp=`#define TOON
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
}`,Sp=`#define TOON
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
}`,Ep=`uniform float size;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,wp=`uniform vec3 color;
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
}`,Rp=`uniform float rotation;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Z0,alphahash_pars_fragment:$0,alphamap_fragment:Q0,alphamap_pars_fragment:th,alphatest_fragment:eh,alphatest_pars_fragment:nh,aomap_fragment:ih,aomap_pars_fragment:rh,batching_pars_vertex:sh,batching_vertex:oh,begin_vertex:ah,beginnormal_vertex:ch,bsdfs:lh,iridescence_fragment:fh,bumpmap_pars_fragment:uh,clipping_planes_fragment:hh,clipping_planes_pars_fragment:dh,clipping_planes_pars_vertex:ph,clipping_planes_vertex:mh,color_fragment:gh,color_pars_fragment:xh,color_pars_vertex:vh,color_vertex:_h,common:Mh,cube_uv_reflection_fragment:yh,defaultnormal_vertex:bh,displacementmap_pars_vertex:Sh,displacementmap_vertex:Eh,emissivemap_fragment:Th,emissivemap_pars_fragment:Ah,colorspace_fragment:wh,colorspace_pars_fragment:Rh,envmap_fragment:Ch,envmap_common_pars_fragment:Ph,envmap_pars_fragment:Lh,envmap_pars_vertex:Ih,envmap_physical_pars_fragment:Gh,envmap_vertex:Dh,fog_vertex:Uh,fog_pars_vertex:Nh,fog_fragment:Fh,fog_pars_fragment:Oh,gradientmap_pars_fragment:Bh,lightmap_pars_fragment:zh,lights_lambert_fragment:kh,lights_lambert_pars_fragment:Hh,lights_pars_begin:Vh,lights_toon_fragment:Wh,lights_toon_pars_fragment:Xh,lights_phong_fragment:qh,lights_phong_pars_fragment:Yh,lights_physical_fragment:jh,lights_physical_pars_fragment:Jh,lights_fragment_begin:Kh,lights_fragment_maps:Zh,lights_fragment_end:$h,logdepthbuf_fragment:Qh,logdepthbuf_pars_fragment:td,logdepthbuf_pars_vertex:ed,logdepthbuf_vertex:nd,map_fragment:id,map_pars_fragment:rd,map_particle_fragment:sd,map_particle_pars_fragment:od,metalnessmap_fragment:ad,metalnessmap_pars_fragment:cd,morphinstance_vertex:ld,morphcolor_vertex:fd,morphnormal_vertex:ud,morphtarget_pars_vertex:hd,morphtarget_vertex:dd,normal_fragment_begin:pd,normal_fragment_maps:md,normal_pars_fragment:gd,normal_pars_vertex:xd,normal_vertex:vd,normalmap_pars_fragment:_d,clearcoat_normal_fragment_begin:Md,clearcoat_normal_fragment_maps:yd,clearcoat_pars_fragment:bd,iridescence_pars_fragment:Sd,opaque_fragment:Ed,packing:Td,premultiplied_alpha_fragment:Ad,project_vertex:wd,dithering_fragment:Rd,dithering_pars_fragment:Cd,roughnessmap_fragment:Pd,roughnessmap_pars_fragment:Ld,shadowmap_pars_fragment:Id,shadowmap_pars_vertex:Dd,shadowmap_vertex:Ud,shadowmask_pars_fragment:Nd,skinbase_vertex:Fd,skinning_pars_vertex:Od,skinning_vertex:Bd,skinnormal_vertex:zd,specularmap_fragment:kd,specularmap_pars_fragment:Hd,tonemapping_fragment:Vd,tonemapping_pars_fragment:Gd,transmission_fragment:Wd,transmission_pars_fragment:Xd,uv_pars_fragment:qd,uv_pars_vertex:Yd,uv_vertex:jd,worldpos_vertex:Jd,background_vert:Kd,background_frag:Zd,backgroundCube_vert:$d,backgroundCube_frag:Qd,cube_vert:tp,cube_frag:ep,depth_vert:np,depth_frag:ip,distanceRGBA_vert:rp,distanceRGBA_frag:sp,equirect_vert:op,equirect_frag:ap,linedashed_vert:cp,linedashed_frag:lp,meshbasic_vert:fp,meshbasic_frag:up,meshlambert_vert:hp,meshlambert_frag:dp,meshmatcap_vert:pp,meshmatcap_frag:mp,meshnormal_vert:gp,meshnormal_frag:xp,meshphong_vert:vp,meshphong_frag:_p,meshphysical_vert:Mp,meshphysical_frag:yp,meshtoon_vert:bp,meshtoon_frag:Sp,points_vert:Ep,points_frag:Tp,shadow_vert:Ap,shadow_frag:wp,sprite_vert:Rp,sprite_frag:Cp},Ct={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},pn={basic:{uniforms:ze([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ze([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ze([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ze([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ze([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ze([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ze([Ct.points,Ct.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ze([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ze([Ct.common,Ct.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ze([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ze([Ct.sprite,Ct.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:ze([Ct.common,Ct.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:ze([Ct.lights,Ct.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};pn.physical={uniforms:ze([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const xs={r:0,b:0,g:0},ni=new We,Pp=new Qt;function Lp(i,t,e,n,r,s,o){const a=new qt(0);let l=s===!0?0:1,c,u,f=null,p=0,m=null;function _(M){let h=M.isScene===!0?M.background:null;return h&&h.isTexture&&(h=(M.backgroundBlurriness>0?e:t).get(h)),h}function S(M){let h=!1;const v=_(M);v===null?d(a,l):v&&v.isColor&&(d(v,1),h=!0);const g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,o):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||h)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,h){const v=_(h);v&&(v.isCubeTexture||v.mapping===Os)?(u===void 0&&(u=new ue(new Tn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:rr(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(g,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ni.copy(h.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(ni)),u.material.toneMapped=ee.getTransfer(v.colorSpace)!==ae,(f!==v||p!==v.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,p=v.version,m=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ue(new He(2,2),new Fe({name:"BackgroundMaterial",uniforms:rr(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.toneMapped=ee.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,h){M.getRGB(xs,Hl(i)),n.buffers.color.setClear(xs.r,xs.g,xs.b,h,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,h=1){a.set(M),l=h,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:S,addToRenderList:x,dispose:y}}function Ip(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,o=!1;function a(w,F,P,D,U){let O=!1;const I=f(D,P,F);s!==I&&(s=I,c(s.object)),O=m(w,D,P,U),O&&_(w,D,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,h(w,F,P,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,F,P){const D=P.wireframe===!0;let U=n[w.id];U===void 0&&(U={},n[w.id]=U);let O=U[F.id];O===void 0&&(O={},U[F.id]=O);let I=O[D];return I===void 0&&(I=p(l()),O[D]=I),I}function p(w){const F=[],P=[],D=[];for(let U=0;U<e;U++)F[U]=0,P[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:D,object:w,attributes:{},index:null}}function m(w,F,P,D){const U=s.attributes,O=F.attributes;let I=0;const T=P.getAttributes();for(const L in T)if(T[L].location>=0){const R=U[L];let B=O[L];if(B===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),R===void 0||R.attribute!==B||B&&R.data!==B.data)return!0;I++}return s.attributesNum!==I||s.index!==D}function _(w,F,P,D){const U={},O=F.attributes;let I=0;const T=P.getAttributes();for(const L in T)if(T[L].location>=0){let R=O[L];R===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(R=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(R=w.instanceColor));const B={};B.attribute=R,R&&R.data&&(B.data=R.data),U[L]=B,I++}s.attributes=U,s.attributesNum=I,s.index=D}function S(){const w=s.newAttributes;for(let F=0,P=w.length;F<P;F++)w[F]=0}function x(w){d(w,0)}function d(w,F){const P=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;P[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),U[w]!==F&&(i.vertexAttribDivisor(w,F),U[w]=F)}function y(){const w=s.newAttributes,F=s.enabledAttributes;for(let P=0,D=F.length;P<D;P++)F[P]!==w[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function M(w,F,P,D,U,O,I){I===!0?i.vertexAttribIPointer(w,F,P,U,O):i.vertexAttribPointer(w,F,P,D,U,O)}function h(w,F,P,D){S();const U=D.attributes,O=P.getAttributes(),I=F.defaultAttributeValues;for(const T in O){const L=O[T];if(L.location>=0){let C=U[T];if(C===void 0&&(T==="instanceMatrix"&&w.instanceMatrix&&(C=w.instanceMatrix),T==="instanceColor"&&w.instanceColor&&(C=w.instanceColor)),C!==void 0){const R=C.normalized,B=C.itemSize,z=t.get(C);if(z===void 0)continue;const G=z.buffer,J=z.type,Z=z.bytesPerElement,Y=J===i.INT||J===i.UNSIGNED_INT||C.gpuType===Aa;if(C.isInterleavedBufferAttribute){const q=C.data,V=q.stride,X=C.offset;if(q.isInstancedInterleavedBuffer){for(let j=0;j<L.locationSize;j++)d(L.location+j,q.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<L.locationSize;j++)x(L.location+j);i.bindBuffer(i.ARRAY_BUFFER,G);for(let j=0;j<L.locationSize;j++)M(L.location+j,B/L.locationSize,J,R,V*Z,(X+B/L.locationSize*j)*Z,Y)}else{if(C.isInstancedBufferAttribute){for(let q=0;q<L.locationSize;q++)d(L.location+q,C.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let q=0;q<L.locationSize;q++)x(L.location+q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let q=0;q<L.locationSize;q++)M(L.location+q,B/L.locationSize,J,R,B*Z,B/L.locationSize*q*Z,Y)}}else if(I!==void 0){const R=I[T];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(L.location,R);break;case 3:i.vertexAttrib3fv(L.location,R);break;case 4:i.vertexAttrib4fv(L.location,R);break;default:i.vertexAttrib1fv(L.location,R)}}}}y()}function v(){A();for(const w in n){const F=n[w];for(const P in F){const D=F[P];for(const U in D)u(D[U].object),delete D[U];delete F[P]}delete n[w]}}function g(w){if(n[w.id]===void 0)return;const F=n[w.id];for(const P in F){const D=F[P];for(const U in D)u(D[U].object),delete D[U];delete F[P]}delete n[w.id]}function b(w){for(const F in n){const P=n[F];if(P[w.id]===void 0)continue;const D=P[w.id];for(const U in D)u(D[U].object),delete D[U];delete P[w.id]}}function A(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:g,releaseStatesOfProgram:b,initAttributes:S,enableAttribute:x,disableUnusedAttributes:y}}function Dp(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];e.update(m,n,1)}function l(c,u,f,p){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],u[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let _=0;for(let S=0;S<f;S++)_+=u[S]*p[S];e.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Up(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Ze&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==bn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==vn&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),h=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=_>0,g=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:h,vertexTextures:v,maxSamples:g}}function Np(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new ai,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||r;return r=p,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,m){const _=f.clippingPlanes,S=f.clipIntersection,x=f.clipShadows,d=i.get(f);if(!r||_===null||_.length===0||s&&!x)s?u(null):c();else{const y=s?0:n,M=y*4;let h=d.clippingState||null;l.value=h,h=u(_,p,M,m);for(let v=0;v!==M;++v)h[v]=e[v];d.clippingState=h,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,m,_){const S=f!==null?f.length:0;let x=null;if(S!==0){if(x=l.value,_!==!0||x===null){const d=m+S*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<d)&&(x=new Float32Array(d));for(let M=0,h=m;M!==S;++M,h+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(x,h),x[h+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}function Fp(i){let t=new WeakMap;function e(o,a){return a===Ho?o.mapping=Qi:a===Vo&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ho||a===Vo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Xl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Yi=4,zc=[.125,.215,.35,.446,.526,.582],fi=20,Mo=new zs,kc=new qt;let yo=null,bo=0,So=0,Eo=!1;const ci=(1+Math.sqrt(5))/2,Hi=1/ci,Hc=[new K(-ci,Hi,0),new K(ci,Hi,0),new K(-Hi,0,ci),new K(Hi,0,ci),new K(0,ci,-Hi),new K(0,ci,Hi),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Op=new K;class ya{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=Op}=s;yo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yo,bo,So),this._renderer.xr.enabled=Eo,t.scissorTest=!1,vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:zn,format:Ze,colorSpace:nr,depthBuffer:!1},r=Vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(s)),this._blurMaterial=zp(s,t,e)}return r}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,n,r,s){const l=new Je(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(kc),f.toneMapping=Yn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const S=new Ee({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),x=new ue(new Tn,S);let d=!1;const y=t.background;y?y.isColor&&(S.color.copy(y),t.background=null,d=!0):(S.color.copy(kc),d=!0);for(let M=0;M<6;M++){const h=M%3;h===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):h===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const v=this._cubeSize;vs(r,h*v,M>2?v:0,v,v),f.setRenderTarget(r),d&&f.render(x,l),f.render(t,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Qi||t.mapping===tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;vs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hc[(r-s-1)%Hc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ue(this._lodPlanes[r],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*fi-1),S=s/_,x=isFinite(s)?1+Math.floor(u*S):fi;x>fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${fi}`);const d=[];let y=0;for(let b=0;b<fi;++b){const A=b/S,E=Math.exp(-A*A/2);d.push(E),b===0?y+=E:b<x&&(y+=2*E)}for(let b=0;b<d.length;b++)d[b]=d[b]/y;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=_,p.mipInt.value=M-n;const h=this._sizeLods[r],v=3*h*(r>M-Yi?r-M+Yi:0),g=4*(this._cubeSize-h);vs(e,v,g,3*h,2*h),l.setRenderTarget(e),l.render(f,Mo)}}function Bp(i){const t=[],e=[],n=[];let r=i;const s=i-Yi+1+zc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-Yi?l=zc[o-i+Yi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,_=6,S=3,x=2,d=1,y=new Float32Array(S*_*m),M=new Float32Array(x*_*m),h=new Float32Array(d*_*m);for(let g=0;g<m;g++){const b=g%3*2/3-1,A=g>2?0:-1,E=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];y.set(E,S*_*g),M.set(p,x*_*g);const w=[g,g,g,g,g,g];h.set(w,d*_*g)}const v=new pe;v.setAttribute("position",new on(y,S)),v.setAttribute("uv",new on(M,x)),v.setAttribute("faceIndex",new on(h,d)),t.push(v),r>Yi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vc(i,t,e){const n=new En(i,t,e);return n.texture.mapping=Os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function zp(i,t,e){const n=new Float32Array(fi),r=new K(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ja(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Gc(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Wc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function kp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ho||l===Vo,u=l===Qi||l===tr;if(c||u){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new ya(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new ya(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Hp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Vp(i,t,e,n){const r={},s=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete r[p.id];const m=s.get(p);m&&(t.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function l(f){const p=f.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER)}function c(f){const p=[],m=f.index,_=f.attributes.position;let S=0;if(m!==null){const y=m.array;S=m.version;for(let M=0,h=y.length;M<h;M+=3){const v=y[M+0],g=y[M+1],b=y[M+2];p.push(v,g,g,b,b,v)}}else if(_!==void 0){const y=_.array;S=_.version;for(let M=0,h=y.length/3-1;M<h;M+=3){const v=M+0,g=M+1,b=M+2;p.push(v,g,g,b,b,v)}}else return;const x=new(Ul(p)?kl:zl)(p,1);x.version=S;const d=s.get(f);d&&t.remove(d),s.set(f,x)}function u(f){const p=s.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Gp(i,t,e){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,s,p*o),e.update(m,n,1)}function c(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,s,p*o,_),e.update(m,n,_))}function u(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,p,0,_);let x=0;for(let d=0;d<_;d++)x+=m[d];e.update(x,n,1)}function f(p,m,_,S){if(_===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<p.length;d++)c(p[d]/o,m[d],S[d]);else{x.multiDrawElementsInstancedWEBGL(n,m,0,s,p,0,S,0,_);let d=0;for(let y=0;y<_;y++)d+=m[y]*S[y];e.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Wp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Xp(i,t,e){const n=new WeakMap,r=new ye;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var m=w;p!==void 0&&p.texture.dispose();const _=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let h=0;_===!0&&(h=1),S===!0&&(h=2),x===!0&&(h=3);let v=a.attributes.position.count*h,g=1;v>t.maxTextureSize&&(g=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*g*4*f),A=new Nl(b,v,g,f);A.type=vn,A.needsUpdate=!0;const E=h*4;for(let F=0;F<f;F++){const P=d[F],D=y[F],U=M[F],O=v*g*4*F;for(let I=0;I<P.count;I++){const T=I*E;_===!0&&(r.fromBufferAttribute(P,I),b[O+T+0]=r.x,b[O+T+1]=r.y,b[O+T+2]=r.z,b[O+T+3]=0),S===!0&&(r.fromBufferAttribute(D,I),b[O+T+4]=r.x,b[O+T+5]=r.y,b[O+T+6]=r.z,b[O+T+7]=0),x===!0&&(r.fromBufferAttribute(U,I),b[O+T+8]=r.x,b[O+T+9]=r.y,b[O+T+10]=r.z,b[O+T+11]=U.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new Mt(v,g)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];const S=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function qp(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const cf=new Ie,Xc=new Ba(1,1),lf=new Nl,ff=new Fl,uf=new Wl,qc=[],Yc=[],jc=new Float32Array(16),Jc=new Float32Array(9),Kc=new Float32Array(4);function lr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=qc[r];if(s===void 0&&(s=new Float32Array(r),qc[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ks(i,t){let e=Yc[t];e===void 0&&(e=new Int32Array(t),Yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function Zp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Ae(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),we(e,n)}}function $p(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Ae(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),we(e,n)}}function Qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Ae(e,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),we(e,n)}}function t1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function i1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function r1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function o1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function c1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Xc.compareFunction=Dl,s=Xc):s=cf,e.setTexture2D(t||s,r)}function l1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ff,r)}function f1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||uf,r)}function u1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||lf,r)}function h1(i){switch(i){case 5126:return Yp;case 35664:return jp;case 35665:return Jp;case 35666:return Kp;case 35674:return Zp;case 35675:return $p;case 35676:return Qp;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return s1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(i,t){i.uniform1fv(this.addr,t)}function p1(i,t){const e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function m1(i,t){const e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function g1(i,t){const e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function x1(i,t){const e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v1(i,t){const e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _1(i,t){const e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M1(i,t){i.uniform1iv(this.addr,t)}function y1(i,t){i.uniform2iv(this.addr,t)}function b1(i,t){i.uniform3iv(this.addr,t)}function S1(i,t){i.uniform4iv(this.addr,t)}function E1(i,t){i.uniform1uiv(this.addr,t)}function T1(i,t){i.uniform2uiv(this.addr,t)}function A1(i,t){i.uniform3uiv(this.addr,t)}function w1(i,t){i.uniform4uiv(this.addr,t)}function R1(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||cf,s[o])}function C1(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ff,s[o])}function P1(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||uf,s[o])}function L1(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),we(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||lf,s[o])}function I1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return S1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}class D1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}}class U1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I1(e.type)}}class N1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function Zc(i,t){i.seq.push(t),i.map[t.id]=t}function F1(i,t,e){const n=i.name,r=n.length;for(To.lastIndex=0;;){const s=To.exec(n),o=To.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Zc(e,c===void 0?new D1(a,i,t):new U1(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new N1(a),Zc(e,f)),e=f}}}class Ls{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);F1(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function $c(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const O1=37297;let B1=0;function z1(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Qc=new Yt;function k1(i){ee._getMatrix(Qc,ee.workingColorSpace,i);const t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+z1(i.getShaderSource(t),a)}else return s}function H1(i,t){const e=k1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V1(i,t){let e;switch(t){case Xf:e="Linear";break;case qf:e="Reinhard";break;case Yf:e="Cineon";break;case jf:e="ACESFilmic";break;case Kf:e="AgX";break;case Zf:e="Neutral";break;case Jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _s=new K;function G1(){ee.getLuminanceCoefficients(_s);const i=_s.x.toFixed(4),t=_s.y.toFixed(4),e=_s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function X1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function el(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ba(i){return i.replace(Y1,J1)}const j1=new Map;function J1(i,t){let e=Kt[t];if(e===void 0){const n=j1.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ba(e)}const K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(i){return i.replace(K1,Z1)}function Z1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ef?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function Q1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case tr:t="ENVMAP_TYPE_CUBE";break;case Os:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function em(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Gf:t="ENVMAP_BLENDING_MIX";break;case Wf:t="ENVMAP_BLENDING_ADD";break}return t}function nm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function im(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=$1(e),c=Q1(e),u=tm(e),f=em(e),p=nm(e),m=W1(e),_=X1(s),S=r.createProgram();let x,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Tr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Tr).join(`
`),d.length>0&&(d+=`
`)):(x=[rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),d=[rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?V1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,H1("linearToOutputTexel",e.outputColorSpace),G1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=ba(o),o=el(o,e),o=nl(o,e),a=ba(a),a=el(a,e),a=nl(a,e),o=il(o),a=il(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=y+x+o,h=y+d+a,v=$c(r,r.VERTEX_SHADER,M),g=$c(r,r.FRAGMENT_SHADER,h);r.attachShader(S,v),r.attachShader(S,g),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function b(F){if(i.debug.checkShaderErrors){const P=r.getProgramInfoLog(S)||"",D=r.getShaderInfoLog(v)||"",U=r.getShaderInfoLog(g)||"",O=P.trim(),I=D.trim(),T=U.trim();let L=!0,C=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,v,g);else{const R=tl(r,v,"vertex"),B=tl(r,g,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+O+`
`+R+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(I===""||T==="")&&(C=!1);C&&(F.diagnostics={runnable:L,programLog:O,vertexShader:{log:I,prefix:x},fragmentShader:{log:T,prefix:d}})}r.deleteShader(v),r.deleteShader(g),A=new Ls(r,S),E=q1(r,S)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(S,O1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B1++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=v,this.fragmentShader=g,this}let rm=0;class sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new om(t),e.set(t,n)),n}}class om{constructor(t){this.id=rm++,this.code=t,this.usedTimes=0}}function am(i,t,e,n,r,s,o){const a=new Ol,l=new sm,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(E){return c.add(E),E===0?"uv":`uv${E}`}function x(E,w,F,P,D){const U=P.fog,O=D.geometry,I=E.isMeshStandardMaterial?P.environment:null,T=(E.isMeshStandardMaterial?e:t).get(E.envMap||I),L=T&&T.mapping===Os?T.image.height:null,C=_[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const R=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,B=R!==void 0?R.length:0;let z=0;O.morphAttributes.position!==void 0&&(z=1),O.morphAttributes.normal!==void 0&&(z=2),O.morphAttributes.color!==void 0&&(z=3);let G,J,Z,Y;if(C){const ie=pn[C];G=ie.vertexShader,J=ie.fragmentShader}else G=E.vertexShader,J=E.fragmentShader,l.update(E),Z=l.getVertexShaderID(E),Y=l.getFragmentShaderID(E);const q=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,j=D.isBatchedMesh===!0,$=!!E.map,Q=!!E.matcap,k=!!T,tt=!!E.aoMap,it=!!E.lightMap,ot=!!E.bumpMap,at=!!E.normalMap,ft=!!E.displacementMap,lt=!!E.emissiveMap,ht=!!E.metalnessMap,xt=!!E.roughnessMap,Lt=E.anisotropy>0,W=E.clearcoat>0,N=E.dispersion>0,nt=E.iridescence>0,ct=E.sheen>0,mt=E.transmission>0,pt=Lt&&!!E.anisotropyMap,Et=W&&!!E.clearcoatMap,St=W&&!!E.clearcoatNormalMap,Dt=W&&!!E.clearcoatRoughnessMap,Rt=nt&&!!E.iridescenceMap,vt=nt&&!!E.iridescenceThicknessMap,Tt=ct&&!!E.sheenColorMap,kt=ct&&!!E.sheenRoughnessMap,Ot=!!E.specularMap,wt=!!E.specularColorMap,jt=!!E.specularIntensityMap,et=mt&&!!E.transmissionMap,_t=mt&&!!E.thicknessMap,At=!!E.gradientMap,Ft=!!E.alphaMap,yt=E.alphaTest>0,gt=!!E.alphaHash,zt=!!E.extensions;let Jt=Yn;E.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const he={shaderID:C,shaderType:E.type,shaderName:E.name,vertexShader:G,fragmentShader:J,defines:E.defines,customVertexShaderID:Z,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:j,batchingColor:j&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:nr,alphaToCoverage:!!E.alphaToCoverage,map:$,matcap:Q,envMap:k,envMapMode:k&&T.mapping,envMapCubeUVHeight:L,aoMap:tt,lightMap:it,bumpMap:ot,normalMap:at,displacementMap:p&&ft,emissiveMap:lt,normalMapObjectSpace:at&&E.normalMapType===nu,normalMapTangentSpace:at&&E.normalMapType===Il,metalnessMap:ht,roughnessMap:xt,anisotropy:Lt,anisotropyMap:pt,clearcoat:W,clearcoatMap:Et,clearcoatNormalMap:St,clearcoatRoughnessMap:Dt,dispersion:N,iridescence:nt,iridescenceMap:Rt,iridescenceThicknessMap:vt,sheen:ct,sheenColorMap:Tt,sheenRoughnessMap:kt,specularMap:Ot,specularColorMap:wt,specularIntensityMap:jt,transmission:mt,transmissionMap:et,thicknessMap:_t,gradientMap:At,opaque:E.transparent===!1&&E.blending===Ki&&E.alphaToCoverage===!1,alphaMap:Ft,alphaTest:yt,alphaHash:gt,combine:E.combine,mapUv:$&&S(E.map.channel),aoMapUv:tt&&S(E.aoMap.channel),lightMapUv:it&&S(E.lightMap.channel),bumpMapUv:ot&&S(E.bumpMap.channel),normalMapUv:at&&S(E.normalMap.channel),displacementMapUv:ft&&S(E.displacementMap.channel),emissiveMapUv:lt&&S(E.emissiveMap.channel),metalnessMapUv:ht&&S(E.metalnessMap.channel),roughnessMapUv:xt&&S(E.roughnessMap.channel),anisotropyMapUv:pt&&S(E.anisotropyMap.channel),clearcoatMapUv:Et&&S(E.clearcoatMap.channel),clearcoatNormalMapUv:St&&S(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&S(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&S(E.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&S(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&S(E.sheenColorMap.channel),sheenRoughnessMapUv:kt&&S(E.sheenRoughnessMap.channel),specularMapUv:Ot&&S(E.specularMap.channel),specularColorMapUv:wt&&S(E.specularColorMap.channel),specularIntensityMapUv:jt&&S(E.specularIntensityMap.channel),transmissionMapUv:et&&S(E.transmissionMap.channel),thicknessMapUv:_t&&S(E.thicknessMap.channel),alphaMapUv:Ft&&S(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(at||Lt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&($||Ft),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:z,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:$&&E.map.isVideoTexture===!0&&ee.getTransfer(E.map.colorSpace)===ae,decodeVideoTextureEmissive:lt&&E.emissiveMap.isVideoTexture===!0&&ee.getTransfer(E.emissiveMap.colorSpace)===ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Te,flipSided:E.side===ke,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:zt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&E.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function d(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)w.push(F),w.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(y(w,E),M(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function y(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function M(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function h(E){const w=_[E.type];let F;if(w){const P=pn[w];F=Ju.clone(P.uniforms)}else F=E.uniforms;return F}function v(E,w){let F;for(let P=0,D=u.length;P<D;P++){const U=u[P];if(U.cacheKey===w){F=U,++F.usedTimes;break}}return F===void 0&&(F=new im(i,w,E,s),u.push(F)),F}function g(E){if(--E.usedTimes===0){const w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function b(E){l.remove(E)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:h,acquireProgram:v,releaseProgram:g,releaseShaderCache:b,programs:u,dispose:A}}function cm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ol(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,p,m,_,S,x){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:m,groupOrder:_,renderOrder:f.renderOrder,z:S,group:x},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=m,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=S,d.group=x),t++,d}function a(f,p,m,_,S,x){const d=o(f,p,m,_,S,x);m.transmission>0?n.push(d):m.transparent===!0?r.push(d):e.push(d)}function l(f,p,m,_,S,x){const d=o(f,p,m,_,S,x);m.transmission>0?n.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||lm),n.length>1&&n.sort(p||sl),r.length>1&&r.sort(p||sl)}function u(){for(let f=t,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function fm(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new ol,i.set(n,[o])):r>=s.length?(o=new ol,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function um(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new qt};break;case"SpotLight":e={position:new K,direction:new K,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function hm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dm=0;function pm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mm(i){const t=new um,e=hm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);const r=new K,s=new Qt,o=new Qt;function a(c){let u=0,f=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,_=0,S=0,x=0,d=0,y=0,M=0,h=0,v=0,g=0,b=0;c.sort(pm);for(let E=0,w=c.length;E<w;E++){const F=c[E],P=F.color,D=F.intensity,U=F.distance,O=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=P.r*D,f+=P.g*D,p+=P.b*D;else if(F.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(F.sh.coefficients[I],D);b++}else if(F.isDirectionalLight){const I=t.get(F);if(I.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const T=F.shadow,L=e.get(F);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,n.directionalShadow[m]=L,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=F.shadow.matrix,y++}n.directional[m]=I,m++}else if(F.isSpotLight){const I=t.get(F);I.position.setFromMatrixPosition(F.matrixWorld),I.color.copy(P).multiplyScalar(D),I.distance=U,I.coneCos=Math.cos(F.angle),I.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),I.decay=F.decay,n.spot[S]=I;const T=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,T.updateMatrices(F),F.castShadow&&g++),n.spotLightMatrix[S]=T.matrix,F.castShadow){const L=e.get(F);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,n.spotShadow[S]=L,n.spotShadowMap[S]=O,h++}S++}else if(F.isRectAreaLight){const I=t.get(F);I.color.copy(P).multiplyScalar(D),I.halfWidth.set(F.width*.5,0,0),I.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=I,x++}else if(F.isPointLight){const I=t.get(F);if(I.color.copy(F.color).multiplyScalar(F.intensity),I.distance=F.distance,I.decay=F.decay,F.castShadow){const T=F.shadow,L=e.get(F);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,L.shadowCameraNear=T.camera.near,L.shadowCameraFar=T.camera.far,n.pointShadow[_]=L,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=F.shadow.matrix,M++}n.point[_]=I,_++}else if(F.isHemisphereLight){const I=t.get(F);I.skyColor.copy(F.color).multiplyScalar(D),I.groundColor.copy(F.groundColor).multiplyScalar(D),n.hemi[d]=I,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const A=n.hash;(A.directionalLength!==m||A.pointLength!==_||A.spotLength!==S||A.rectAreaLength!==x||A.hemiLength!==d||A.numDirectionalShadows!==y||A.numPointShadows!==M||A.numSpotShadows!==h||A.numSpotMaps!==v||A.numLightProbes!==b)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=x,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=h,n.spotShadowMap.length=h,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=h+v-g,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=g,n.numLightProbes=b,A.directionalLength=m,A.pointLength=_,A.spotLength=S,A.rectAreaLength=x,A.hemiLength=d,A.numDirectionalShadows=y,A.numPointShadows=M,A.numSpotShadows=h,A.numSpotMaps=v,A.numLightProbes=b,n.version=dm++)}function l(c,u){let f=0,p=0,m=0,_=0,S=0;const x=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const M=c[d];if(M.isDirectionalLight){const h=n.directional[f];h.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),h.direction.sub(r),h.direction.transformDirection(x),f++}else if(M.isSpotLight){const h=n.spot[m];h.position.setFromMatrixPosition(M.matrixWorld),h.position.applyMatrix4(x),h.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),h.direction.sub(r),h.direction.transformDirection(x),m++}else if(M.isRectAreaLight){const h=n.rectArea[_];h.position.setFromMatrixPosition(M.matrixWorld),h.position.applyMatrix4(x),o.identity(),s.copy(M.matrixWorld),s.premultiply(x),o.extractRotation(s),h.halfWidth.set(M.width*.5,0,0),h.halfHeight.set(0,M.height*.5,0),h.halfWidth.applyMatrix4(o),h.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const h=n.point[p];h.position.setFromMatrixPosition(M.matrixWorld),h.position.applyMatrix4(x),p++}else if(M.isHemisphereLight){const h=n.hemi[S];h.direction.setFromMatrixPosition(M.matrixWorld),h.direction.transformDirection(x),S++}}}return{setup:a,setupView:l,state:n}}function al(i){const t=new mm(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function gm(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new al(i),t.set(r,[a])):s>=o.length?(a=new al(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vm=`uniform sampler2D shadow_pass;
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
}`;function _m(i,t,e){let n=new Oa;const r=new Mt,s=new Mt,o=new ye,a=new B0({depthPacking:eu}),l=new z0,c={},u=e.maxTextureSize,f={[jn]:ke,[ke]:jn,[Te]:Te},p=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:xm,fragmentShader:vm}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new pe;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ue(_,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let d=this.type;this.render=function(g,b,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||g.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),P=i.state;P.setBlending(qn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const D=d!==Dn&&this.type===Dn,U=d===Dn&&this.type!==Dn;for(let O=0,I=g.length;O<I;O++){const T=g[O],L=T.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const C=L.getFrameExtents();if(r.multiply(C),s.copy(L.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/C.x),r.x=s.x*C.x,L.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/C.y),r.y=s.y*C.y,L.mapSize.y=s.y)),L.map===null||D===!0||U===!0){const B=this.type!==Dn?{minFilter:Qe,magFilter:Qe}:{};L.map!==null&&L.map.dispose(),L.map=new En(r.x,r.y,B),L.map.texture.name=T.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const R=L.getViewportCount();for(let B=0;B<R;B++){const z=L.getViewport(B);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),P.viewport(o),L.updateMatrices(T,B),n=L.getFrustum(),h(b,A,L.camera,T,this.type)}L.isPointLightShadow!==!0&&this.type===Dn&&y(L,A),L.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(E,w,F)};function y(g,b){const A=t.update(S);p.defines.VSM_SAMPLES!==g.blurSamples&&(p.defines.VSM_SAMPLES=g.blurSamples,m.defines.VSM_SAMPLES=g.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),g.mapPass===null&&(g.mapPass=new En(r.x,r.y)),p.uniforms.shadow_pass.value=g.map.texture,p.uniforms.resolution.value=g.mapSize,p.uniforms.radius.value=g.radius,i.setRenderTarget(g.mapPass),i.clear(),i.renderBufferDirect(b,null,A,p,S,null),m.uniforms.shadow_pass.value=g.mapPass.texture,m.uniforms.resolution.value=g.mapSize,m.uniforms.radius.value=g.radius,i.setRenderTarget(g.map),i.clear(),i.renderBufferDirect(b,null,A,m,S,null)}function M(g,b,A,E){let w=null;const F=A.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(F!==void 0)w=F;else if(w=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const P=w.uuid,D=b.uuid;let U=c[P];U===void 0&&(U={},c[P]=U);let O=U[D];O===void 0&&(O=w.clone(),U[D]=O,b.addEventListener("dispose",v)),w=O}if(w.visible=b.visible,w.wireframe=b.wireframe,E===Dn?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:f[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const P=i.properties.get(w);P.light=A}return w}function h(g,b,A,E,w){if(g.visible===!1)return;if(g.layers.test(b.layers)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&w===Dn)&&(!g.frustumCulled||n.intersectsObject(g))){g.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,g.matrixWorld);const D=t.update(g),U=g.material;if(Array.isArray(U)){const O=D.groups;for(let I=0,T=O.length;I<T;I++){const L=O[I],C=U[L.materialIndex];if(C&&C.visible){const R=M(g,C,E,w);g.onBeforeShadow(i,g,b,A,D,R,L),i.renderBufferDirect(A,null,D,R,g,L),g.onAfterShadow(i,g,b,A,D,R,L)}}}else if(U.visible){const O=M(g,U,E,w);g.onBeforeShadow(i,g,b,A,D,O,null),i.renderBufferDirect(A,null,D,O,g,null),g.onAfterShadow(i,g,b,A,D,O,null)}}const P=g.children;for(let D=0,U=P.length;D<U;D++)h(P[D],b,A,E,w)}function v(g){g.target.removeEventListener("dispose",v);for(const A in c){const E=c[A],w=g.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Mm={[Uo]:No,[Fo]:zo,[Oo]:ko,[$i]:Bo,[No]:Uo,[zo]:Fo,[ko]:Oo,[Bo]:$i};function ym(i,t){function e(){let et=!1;const _t=new ye;let At=null;const Ft=new ye(0,0,0,0);return{setMask:function(yt){At!==yt&&!et&&(i.colorMask(yt,yt,yt,yt),At=yt)},setLocked:function(yt){et=yt},setClear:function(yt,gt,zt,Jt,he){he===!0&&(yt*=Jt,gt*=Jt,zt*=Jt),_t.set(yt,gt,zt,Jt),Ft.equals(_t)===!1&&(i.clearColor(yt,gt,zt,Jt),Ft.copy(_t))},reset:function(){et=!1,At=null,Ft.set(-1,0,0,0)}}}function n(){let et=!1,_t=!1,At=null,Ft=null,yt=null;return{setReversed:function(gt){if(_t!==gt){const zt=t.get("EXT_clip_control");gt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),_t=gt;const Jt=yt;yt=null,this.setClear(Jt)}},getReversed:function(){return _t},setTest:function(gt){gt?q(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(gt){At!==gt&&!et&&(i.depthMask(gt),At=gt)},setFunc:function(gt){if(_t&&(gt=Mm[gt]),Ft!==gt){switch(gt){case Uo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=gt}},setLocked:function(gt){et=gt},setClear:function(gt){yt!==gt&&(_t&&(gt=1-gt),i.clearDepth(gt),yt=gt)},reset:function(){et=!1,At=null,Ft=null,yt=null,_t=!1}}}function r(){let et=!1,_t=null,At=null,Ft=null,yt=null,gt=null,zt=null,Jt=null,he=null;return{setTest:function(ie){et||(ie?q(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(ie){_t!==ie&&!et&&(i.stencilMask(ie),_t=ie)},setFunc:function(ie,wn,dn){(At!==ie||Ft!==wn||yt!==dn)&&(i.stencilFunc(ie,wn,dn),At=ie,Ft=wn,yt=dn)},setOp:function(ie,wn,dn){(gt!==ie||zt!==wn||Jt!==dn)&&(i.stencilOp(ie,wn,dn),gt=ie,zt=wn,Jt=dn)},setLocked:function(ie){et=ie},setClear:function(ie){he!==ie&&(i.clearStencil(ie),he=ie)},reset:function(){et=!1,_t=null,At=null,Ft=null,yt=null,gt=null,zt=null,Jt=null,he=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},p=new WeakMap,m=[],_=null,S=!1,x=null,d=null,y=null,M=null,h=null,v=null,g=null,b=new qt(0,0,0),A=0,E=!1,w=null,F=null,P=null,D=null,U=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,T=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(L)[1]),I=T>=1):L.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),I=T>=2);let C=null,R={};const B=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),G=new ye().fromArray(B),J=new ye().fromArray(z);function Z(et,_t,At,Ft){const yt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(et,gt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<At;zt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(_t+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return gt}const Y={};Y[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc($i),ot(!1),at(ic),q(i.CULL_FACE),tt(qn);function q(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function V(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function X(et,_t){return f[et]!==_t?(i.bindFramebuffer(et,_t),f[et]=_t,et===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_t),et===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function j(et,_t){let At=m,Ft=!1;if(et){At=p.get(_t),At===void 0&&(At=[],p.set(_t,At));const yt=et.textures;if(At.length!==yt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,zt=yt.length;gt<zt;gt++)At[gt]=i.COLOR_ATTACHMENT0+gt;At.length=yt.length,Ft=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(At)}function $(et){return _!==et?(i.useProgram(et),_=et,!0):!1}const Q={[li]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};Q[Rf]=i.MIN,Q[Cf]=i.MAX;const k={[Pf]:i.ZERO,[Lf]:i.ONE,[If]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[Bf]:i.SRC_ALPHA_SATURATE,[Ff]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[Vf]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(et,_t,At,Ft,yt,gt,zt,Jt,he,ie){if(et===qn){S===!0&&(V(i.BLEND),S=!1);return}if(S===!1&&(q(i.BLEND),S=!0),et!==Tf){if(et!==x||ie!==E){if((d!==li||h!==li)&&(i.blendEquation(i.FUNC_ADD),d=li,h=li),ie)switch(et){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}y=null,M=null,v=null,g=null,b.set(0,0,0),A=0,x=et,E=ie}return}yt=yt||_t,gt=gt||At,zt=zt||Ft,(_t!==d||yt!==h)&&(i.blendEquationSeparate(Q[_t],Q[yt]),d=_t,h=yt),(At!==y||Ft!==M||gt!==v||zt!==g)&&(i.blendFuncSeparate(k[At],k[Ft],k[gt],k[zt]),y=At,M=Ft,v=gt,g=zt),(Jt.equals(b)===!1||he!==A)&&(i.blendColor(Jt.r,Jt.g,Jt.b,he),b.copy(Jt),A=he),x=et,E=!1}function it(et,_t){et.side===Te?V(i.CULL_FACE):q(i.CULL_FACE);let At=et.side===ke;_t&&(At=!At),ot(At),et.blending===Ki&&et.transparent===!1?tt(qn):tt(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),s.setMask(et.colorWrite);const Ft=et.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),lt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(et){w!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),w=et)}function at(et){et!==bf?(q(i.CULL_FACE),et!==F&&(et===ic?i.cullFace(i.BACK):et===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),F=et}function ft(et){et!==P&&(I&&i.lineWidth(et),P=et)}function lt(et,_t,At){et?(q(i.POLYGON_OFFSET_FILL),(D!==_t||U!==At)&&(i.polygonOffset(_t,At),D=_t,U=At)):V(i.POLYGON_OFFSET_FILL)}function ht(et){et?q(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function xt(et){et===void 0&&(et=i.TEXTURE0+O-1),C!==et&&(i.activeTexture(et),C=et)}function Lt(et,_t,At){At===void 0&&(C===null?At=i.TEXTURE0+O-1:At=C);let Ft=R[At];Ft===void 0&&(Ft={type:void 0,texture:void 0},R[At]=Ft),(Ft.type!==et||Ft.texture!==_t)&&(C!==At&&(i.activeTexture(At),C=At),i.bindTexture(et,_t||Y[et]),Ft.type=et,Ft.texture=_t)}function W(){const et=R[C];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function N(){try{i.compressedTexImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ct(){try{i.texSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function mt(){try{i.texSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function St(){try{i.texStorage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Dt(){try{i.texStorage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Rt(){try{i.texImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function vt(){try{i.texImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Tt(et){G.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),G.copy(et))}function kt(et){J.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),J.copy(et))}function Ot(et,_t){let At=c.get(_t);At===void 0&&(At=new WeakMap,c.set(_t,At));let Ft=At.get(et);Ft===void 0&&(Ft=i.getUniformBlockIndex(_t,et.name),At.set(et,Ft))}function wt(et,_t){const Ft=c.get(_t).get(et);l.get(_t)!==Ft&&(i.uniformBlockBinding(_t,Ft,et.__bindingPointIndex),l.set(_t,Ft))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},C=null,R={},f={},p=new WeakMap,m=[],_=null,S=!1,x=null,d=null,y=null,M=null,h=null,v=null,g=null,b=new qt(0,0,0),A=0,E=!1,w=null,F=null,P=null,D=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:V,bindFramebuffer:X,drawBuffers:j,useProgram:$,setBlending:tt,setMaterial:it,setFlipSided:ot,setCullFace:at,setLineWidth:ft,setPolygonOffset:lt,setScissorTest:ht,activeTexture:xt,bindTexture:Lt,unbindTexture:W,compressedTexImage2D:N,compressedTexImage3D:nt,texImage2D:Rt,texImage3D:vt,updateUBOMapping:Ot,uniformBlockBinding:wt,texStorage2D:St,texStorage3D:Dt,texSubImage2D:ct,texSubImage3D:mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Et,scissor:Tt,viewport:kt,reset:jt}}function bm(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,u=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(W,N){return m?new OffscreenCanvas(W,N):Or("canvas")}function S(W,N,nt){let ct=1;const mt=Lt(W);if((mt.width>nt||mt.height>nt)&&(ct=nt/Math.max(mt.width,mt.height)),ct<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){const pt=Math.floor(ct*mt.width),Et=Math.floor(ct*mt.height);f===void 0&&(f=_(pt,Et));const St=N?_(pt,Et):f;return St.width=pt,St.height=Et,St.getContext("2d").drawImage(W,0,0,pt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+pt+"x"+Et+")."),St}else return"data"in W&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),W;return W}function x(W){return W.generateMipmaps}function d(W){i.generateMipmap(W)}function y(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(W,N,nt,ct,mt=!1){if(W!==null){if(i[W]!==void 0)return i[W];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let pt=N;if(N===i.RED&&(nt===i.FLOAT&&(pt=i.R32F),nt===i.HALF_FLOAT&&(pt=i.R16F),nt===i.UNSIGNED_BYTE&&(pt=i.R8)),N===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(pt=i.R8UI),nt===i.UNSIGNED_SHORT&&(pt=i.R16UI),nt===i.UNSIGNED_INT&&(pt=i.R32UI),nt===i.BYTE&&(pt=i.R8I),nt===i.SHORT&&(pt=i.R16I),nt===i.INT&&(pt=i.R32I)),N===i.RG&&(nt===i.FLOAT&&(pt=i.RG32F),nt===i.HALF_FLOAT&&(pt=i.RG16F),nt===i.UNSIGNED_BYTE&&(pt=i.RG8)),N===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(pt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(pt=i.RG16UI),nt===i.UNSIGNED_INT&&(pt=i.RG32UI),nt===i.BYTE&&(pt=i.RG8I),nt===i.SHORT&&(pt=i.RG16I),nt===i.INT&&(pt=i.RG32I)),N===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),nt===i.UNSIGNED_INT&&(pt=i.RGB32UI),nt===i.BYTE&&(pt=i.RGB8I),nt===i.SHORT&&(pt=i.RGB16I),nt===i.INT&&(pt=i.RGB32I)),N===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(pt=i.RGBA32UI),nt===i.BYTE&&(pt=i.RGBA8I),nt===i.SHORT&&(pt=i.RGBA16I),nt===i.INT&&(pt=i.RGBA32I)),N===i.RGB&&(nt===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),N===i.RGBA){const Et=mt?Is:ee.getTransfer(ct);nt===i.FLOAT&&(pt=i.RGBA32F),nt===i.HALF_FLOAT&&(pt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(pt=Et===ae?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function h(W,N){let nt;return W?N===null||N===Jn||N===Dr?nt=i.DEPTH24_STENCIL8:N===vn?nt=i.DEPTH32F_STENCIL8:N===Ir&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Jn||N===Dr?nt=i.DEPTH_COMPONENT24:N===vn?nt=i.DEPTH_COMPONENT32F:N===Ir&&(nt=i.DEPTH_COMPONENT16),nt}function v(W,N){return x(W)===!0||W.isFramebufferTexture&&W.minFilter!==Qe&&W.minFilter!==Ke?Math.log2(Math.max(N.width,N.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?N.mipmaps.length:1}function g(W){const N=W.target;N.removeEventListener("dispose",g),A(N),N.isVideoTexture&&u.delete(N)}function b(W){const N=W.target;N.removeEventListener("dispose",b),w(N)}function A(W){const N=n.get(W);if(N.__webglInit===void 0)return;const nt=W.source,ct=p.get(nt);if(ct){const mt=ct[N.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&E(W),Object.keys(ct).length===0&&p.delete(nt)}n.remove(W)}function E(W){const N=n.get(W);i.deleteTexture(N.__webglTexture);const nt=W.source,ct=p.get(nt);delete ct[N.__cacheKey],o.memory.textures--}function w(W){const N=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(N.__webglFramebuffer[ct]))for(let mt=0;mt<N.__webglFramebuffer[ct].length;mt++)i.deleteFramebuffer(N.__webglFramebuffer[ct][mt]);else i.deleteFramebuffer(N.__webglFramebuffer[ct]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[ct])}else{if(Array.isArray(N.__webglFramebuffer))for(let ct=0;ct<N.__webglFramebuffer.length;ct++)i.deleteFramebuffer(N.__webglFramebuffer[ct]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ct=0;ct<N.__webglColorRenderbuffer.length;ct++)N.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[ct]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const nt=W.textures;for(let ct=0,mt=nt.length;ct<mt;ct++){const pt=n.get(nt[ct]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(nt[ct])}n.remove(W)}let F=0;function P(){F=0}function D(){const W=F;return W>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+r.maxTextures),F+=1,W}function U(W){const N=[];return N.push(W.wrapS),N.push(W.wrapT),N.push(W.wrapR||0),N.push(W.magFilter),N.push(W.minFilter),N.push(W.anisotropy),N.push(W.internalFormat),N.push(W.format),N.push(W.type),N.push(W.generateMipmaps),N.push(W.premultiplyAlpha),N.push(W.flipY),N.push(W.unpackAlignment),N.push(W.colorSpace),N.join()}function O(W,N){const nt=n.get(W);if(W.isVideoTexture&&ht(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&nt.__version!==W.version){const ct=W.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(nt,W,N);return}}else W.isExternalTexture&&(nt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+N)}function I(W,N){const nt=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&nt.__version!==W.version){Y(nt,W,N);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+N)}function T(W,N){const nt=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&nt.__version!==W.version){Y(nt,W,N);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+N)}function L(W,N){const nt=n.get(W);if(W.version>0&&nt.__version!==W.version){q(nt,W,N);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+N)}const C={[er]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},R={[Qe]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Ws]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},B={[iu]:i.NEVER,[lu]:i.ALWAYS,[ru]:i.LESS,[Dl]:i.LEQUAL,[su]:i.EQUAL,[cu]:i.GEQUAL,[ou]:i.GREATER,[au]:i.NOTEQUAL};function z(W,N){if(N.type===vn&&t.has("OES_texture_float_linear")===!1&&(N.magFilter===Ke||N.magFilter===Ws||N.magFilter===qr||N.magFilter===un||N.minFilter===Ke||N.minFilter===Ws||N.minFilter===qr||N.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(W,i.TEXTURE_WRAP_S,C[N.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,C[N.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,C[N.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,R[N.magFilter]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,R[N.minFilter]),N.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,B[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Qe||N.minFilter!==qr&&N.minFilter!==un||N.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,r.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function G(W,N){let nt=!1;W.__webglInit===void 0&&(W.__webglInit=!0,N.addEventListener("dispose",g));const ct=N.source;let mt=p.get(ct);mt===void 0&&(mt={},p.set(ct,mt));const pt=U(N);if(pt!==W.__cacheKey){mt[pt]===void 0&&(mt[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),mt[pt].usedTimes++;const Et=mt[W.__cacheKey];Et!==void 0&&(mt[W.__cacheKey].usedTimes--,Et.usedTimes===0&&E(N)),W.__cacheKey=pt,W.__webglTexture=mt[pt].texture}return nt}function J(W,N,nt){return Math.floor(Math.floor(W/nt)/N)}function Z(W,N,nt,ct){const pt=W.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,nt,ct,N.data);else{pt.sort((vt,Tt)=>vt.start-Tt.start);let Et=0;for(let vt=1;vt<pt.length;vt++){const Tt=pt[Et],kt=pt[vt],Ot=Tt.start+Tt.count,wt=J(kt.start,N.width,4),jt=J(Tt.start,N.width,4);kt.start<=Ot+1&&wt===jt&&J(kt.start+kt.count-1,N.width,4)===wt?Tt.count=Math.max(Tt.count,kt.start+kt.count-Tt.start):(++Et,pt[Et]=kt)}pt.length=Et+1;const St=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let vt=0,Tt=pt.length;vt<Tt;vt++){const kt=pt[vt],Ot=Math.floor(kt.start/4),wt=Math.ceil(kt.count/4),jt=Ot%N.width,et=Math.floor(Ot/N.width),_t=wt,At=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,et),e.texSubImage2D(i.TEXTURE_2D,0,jt,et,_t,At,nt,ct,N.data)}W.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,St),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function Y(W,N,nt){let ct=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ct=i.TEXTURE_3D);const mt=G(W,N),pt=N.source;e.bindTexture(ct,W.__webglTexture,i.TEXTURE0+nt);const Et=n.get(pt);if(pt.version!==Et.__version||mt===!0){e.activeTexture(i.TEXTURE0+nt);const St=ee.getPrimaries(ee.workingColorSpace),Dt=N.colorSpace===Nn?null:ee.getPrimaries(N.colorSpace),Rt=N.colorSpace===Nn||St===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let vt=S(N.image,!1,r.maxTextureSize);vt=xt(N,vt);const Tt=s.convert(N.format,N.colorSpace),kt=s.convert(N.type);let Ot=M(N.internalFormat,Tt,kt,N.colorSpace,N.isVideoTexture);z(ct,N);let wt;const jt=N.mipmaps,et=N.isVideoTexture!==!0,_t=Et.__version===void 0||mt===!0,At=pt.dataReady,Ft=v(N,vt);if(N.isDepthTexture)Ot=h(N.format===Nr,N.type),_t&&(et?e.texStorage2D(i.TEXTURE_2D,1,Ot,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,vt.width,vt.height,0,Tt,kt,null));else if(N.isDataTexture)if(jt.length>0){et&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Ot,jt[0].width,jt[0].height);for(let yt=0,gt=jt.length;yt<gt;yt++)wt=jt[yt],et?At&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,wt.width,wt.height,Tt,kt,wt.data):e.texImage2D(i.TEXTURE_2D,yt,Ot,wt.width,wt.height,0,Tt,kt,wt.data);N.generateMipmaps=!1}else et?(_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Ot,vt.width,vt.height),At&&Z(N,vt,Tt,kt)):e.texImage2D(i.TEXTURE_2D,0,Ot,vt.width,vt.height,0,Tt,kt,vt.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){et&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Ot,jt[0].width,jt[0].height,vt.depth);for(let yt=0,gt=jt.length;yt<gt;yt++)if(wt=jt[yt],N.format!==Ze)if(Tt!==null)if(et){if(At)if(N.layerUpdates.size>0){const zt=Bc(wt.width,wt.height,N.format,N.type);for(const Jt of N.layerUpdates){const he=wt.data.subarray(Jt*zt/wt.data.BYTES_PER_ELEMENT,(Jt+1)*zt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Jt,wt.width,wt.height,1,Tt,he)}N.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,wt.width,wt.height,vt.depth,Tt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Ot,wt.width,wt.height,vt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,wt.width,wt.height,vt.depth,Tt,kt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Ot,wt.width,wt.height,vt.depth,0,Tt,kt,wt.data)}else{et&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Ot,jt[0].width,jt[0].height);for(let yt=0,gt=jt.length;yt<gt;yt++)wt=jt[yt],N.format!==Ze?Tt!==null?et?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,wt.width,wt.height,Tt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Ot,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?At&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,wt.width,wt.height,Tt,kt,wt.data):e.texImage2D(i.TEXTURE_2D,yt,Ot,wt.width,wt.height,0,Tt,kt,wt.data)}else if(N.isDataArrayTexture)if(et){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Ot,vt.width,vt.height,vt.depth),At)if(N.layerUpdates.size>0){const yt=Bc(vt.width,vt.height,N.format,N.type);for(const gt of N.layerUpdates){const zt=vt.data.subarray(gt*yt/vt.data.BYTES_PER_ELEMENT,(gt+1)*yt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,vt.width,vt.height,1,Tt,kt,zt)}N.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Tt,kt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,vt.width,vt.height,vt.depth,0,Tt,kt,vt.data);else if(N.isData3DTexture)et?(_t&&e.texStorage3D(i.TEXTURE_3D,Ft,Ot,vt.width,vt.height,vt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Tt,kt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,vt.width,vt.height,vt.depth,0,Tt,kt,vt.data);else if(N.isFramebufferTexture){if(_t)if(et)e.texStorage2D(i.TEXTURE_2D,Ft,Ot,vt.width,vt.height);else{let yt=vt.width,gt=vt.height;for(let zt=0;zt<Ft;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ot,yt,gt,0,Tt,kt,null),yt>>=1,gt>>=1}}else if(jt.length>0){if(et&&_t){const yt=Lt(jt[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Ot,yt.width,yt.height)}for(let yt=0,gt=jt.length;yt<gt;yt++)wt=jt[yt],et?At&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt,kt,wt):e.texImage2D(i.TEXTURE_2D,yt,Ot,Tt,kt,wt);N.generateMipmaps=!1}else if(et){if(_t){const yt=Lt(vt);e.texStorage2D(i.TEXTURE_2D,Ft,Ot,yt.width,yt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Tt,kt,vt);x(N)&&d(ct),Et.__version=pt.version,N.onUpdate&&N.onUpdate(N)}W.__version=N.version}function q(W,N,nt){if(N.image.length!==6)return;const ct=G(W,N),mt=N.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+nt);const pt=n.get(mt);if(mt.version!==pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+nt);const Et=ee.getPrimaries(ee.workingColorSpace),St=N.colorSpace===Nn?null:ee.getPrimaries(N.colorSpace),Dt=N.colorSpace===Nn||Et===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Rt=N.isCompressedTexture||N.image[0].isCompressedTexture,vt=N.image[0]&&N.image[0].isDataTexture,Tt=[];for(let gt=0;gt<6;gt++)!Rt&&!vt?Tt[gt]=S(N.image[gt],!0,r.maxCubemapSize):Tt[gt]=vt?N.image[gt].image:N.image[gt],Tt[gt]=xt(N,Tt[gt]);const kt=Tt[0],Ot=s.convert(N.format,N.colorSpace),wt=s.convert(N.type),jt=M(N.internalFormat,Ot,wt,N.colorSpace),et=N.isVideoTexture!==!0,_t=pt.__version===void 0||ct===!0,At=mt.dataReady;let Ft=v(N,kt);z(i.TEXTURE_CUBE_MAP,N);let yt;if(Rt){et&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,jt,kt.width,kt.height);for(let gt=0;gt<6;gt++){yt=Tt[gt].mipmaps;for(let zt=0;zt<yt.length;zt++){const Jt=yt[zt];N.format!==Ze?Ot!==null?et?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,0,0,Jt.width,Jt.height,Ot,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,jt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,0,0,Jt.width,Jt.height,Ot,wt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt,jt,Jt.width,Jt.height,0,Ot,wt,Jt.data)}}}else{if(yt=N.mipmaps,et&&_t){yt.length>0&&Ft++;const gt=Lt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,jt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(vt){et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Tt[gt].width,Tt[gt].height,Ot,wt,Tt[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,jt,Tt[gt].width,Tt[gt].height,0,Ot,wt,Tt[gt].data);for(let zt=0;zt<yt.length;zt++){const he=yt[zt].image[gt].image;et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,0,0,he.width,he.height,Ot,wt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,jt,he.width,he.height,0,Ot,wt,he.data)}}else{et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ot,wt,Tt[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,jt,Ot,wt,Tt[gt]);for(let zt=0;zt<yt.length;zt++){const Jt=yt[zt];et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,0,0,Ot,wt,Jt.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,zt+1,jt,Ot,wt,Jt.image[gt])}}}x(N)&&d(i.TEXTURE_CUBE_MAP),pt.__version=mt.version,N.onUpdate&&N.onUpdate(N)}W.__version=N.version}function V(W,N,nt,ct,mt,pt){const Et=s.convert(nt.format,nt.colorSpace),St=s.convert(nt.type),Dt=M(nt.internalFormat,Et,St,nt.colorSpace),Rt=n.get(N),vt=n.get(nt);if(vt.__renderTarget=N,!Rt.__hasExternalTextures){const Tt=Math.max(1,N.width>>pt),kt=Math.max(1,N.height>>pt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,pt,Dt,Tt,kt,N.depth,0,Et,St,null):e.texImage2D(mt,pt,Dt,Tt,kt,0,Et,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),lt(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,mt,vt.__webglTexture,0,ft(N)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,mt,vt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(W,N,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,W),N.depthBuffer){const ct=N.depthTexture,mt=ct&&ct.isDepthTexture?ct.type:null,pt=h(N.stencilBuffer,mt),Et=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ft(N);lt(N)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,pt,N.width,N.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,pt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,pt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,W)}else{const ct=N.textures;for(let mt=0;mt<ct.length;mt++){const pt=ct[mt],Et=s.convert(pt.format,pt.colorSpace),St=s.convert(pt.type),Dt=M(pt.internalFormat,Et,St,pt.colorSpace),Rt=ft(N);nt&&lt(N)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Dt,N.width,N.height):lt(N)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Dt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(W,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(N.depthTexture);ct.__renderTarget=N,(!ct.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),O(N.depthTexture,0);const mt=ct.__webglTexture,pt=ft(N);if(N.depthTexture.format===Ur)lt(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(N.depthTexture.format===Nr)lt(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function $(W){const N=n.get(W),nt=W.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==W.depthTexture){const ct=W.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),ct){const mt=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,ct.removeEventListener("dispose",mt)};ct.addEventListener("dispose",mt),N.__depthDisposeCallback=mt}N.__boundDepthTexture=ct}if(W.depthTexture&&!N.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const ct=W.texture.mipmaps;ct&&ct.length>0?j(N.__webglFramebuffer[0],W):j(N.__webglFramebuffer,W)}else if(nt){N.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[ct]),N.__webglDepthbuffer[ct]===void 0)N.__webglDepthbuffer[ct]=i.createRenderbuffer(),X(N.__webglDepthbuffer[ct],W,!1);else{const mt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=N.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,pt)}}else{const ct=W.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),X(N.__webglDepthbuffer,W,!1);else{const mt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,pt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(W,N,nt){const ct=n.get(W);N!==void 0&&V(ct.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&$(W)}function k(W){const N=W.texture,nt=n.get(W),ct=n.get(N);W.addEventListener("dispose",b);const mt=W.textures,pt=W.isWebGLCubeRenderTarget===!0,Et=mt.length>1;if(Et||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=N.version,o.memory.textures++),pt){nt.__webglFramebuffer=[];for(let St=0;St<6;St++)if(N.mipmaps&&N.mipmaps.length>0){nt.__webglFramebuffer[St]=[];for(let Dt=0;Dt<N.mipmaps.length;Dt++)nt.__webglFramebuffer[St][Dt]=i.createFramebuffer()}else nt.__webglFramebuffer[St]=i.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){nt.__webglFramebuffer=[];for(let St=0;St<N.mipmaps.length;St++)nt.__webglFramebuffer[St]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Et)for(let St=0,Dt=mt.length;St<Dt;St++){const Rt=n.get(mt[St]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(W.samples>0&&lt(W)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let St=0;St<mt.length;St++){const Dt=mt[St];nt.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[St]);const Rt=s.convert(Dt.format,Dt.colorSpace),vt=s.convert(Dt.type),Tt=M(Dt.internalFormat,Rt,vt,Dt.colorSpace,W.isXRRenderTarget===!0),kt=ft(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Tt,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,nt.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),X(nt.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),z(i.TEXTURE_CUBE_MAP,N);for(let St=0;St<6;St++)if(N.mipmaps&&N.mipmaps.length>0)for(let Dt=0;Dt<N.mipmaps.length;Dt++)V(nt.__webglFramebuffer[St][Dt],W,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Dt);else V(nt.__webglFramebuffer[St],W,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);x(N)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let St=0,Dt=mt.length;St<Dt;St++){const Rt=mt[St],vt=n.get(Rt);let Tt=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Tt=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,vt.__webglTexture),z(Tt,Rt),V(nt.__webglFramebuffer,W,Rt,i.COLOR_ATTACHMENT0+St,Tt,0),x(Rt)&&d(Tt)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(St=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),z(St,N),N.mipmaps&&N.mipmaps.length>0)for(let Dt=0;Dt<N.mipmaps.length;Dt++)V(nt.__webglFramebuffer[Dt],W,N,i.COLOR_ATTACHMENT0,St,Dt);else V(nt.__webglFramebuffer,W,N,i.COLOR_ATTACHMENT0,St,0);x(N)&&d(St),e.unbindTexture()}W.depthBuffer&&$(W)}function tt(W){const N=W.textures;for(let nt=0,ct=N.length;nt<ct;nt++){const mt=N[nt];if(x(mt)){const pt=y(W),Et=n.get(mt).__webglTexture;e.bindTexture(pt,Et),d(pt),e.unbindTexture()}}}const it=[],ot=[];function at(W){if(W.samples>0){if(lt(W)===!1){const N=W.textures,nt=W.width,ct=W.height;let mt=i.COLOR_BUFFER_BIT;const pt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(W),St=N.length>1;if(St)for(let Rt=0;Rt<N.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const Dt=W.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Rt=0;Rt<N.length;Rt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Rt]);const vt=n.get(N[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,nt,ct,0,0,nt,ct,mt,i.NEAREST),l===!0&&(it.length=0,ot.length=0,it.push(i.COLOR_ATTACHMENT0+Rt),W.depthBuffer&&W.resolveDepthBuffer===!1&&(it.push(pt),ot.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Rt=0;Rt<N.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Rt]);const vt=n.get(N[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.resolveDepthBuffer===!1&&l){const N=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function ft(W){return Math.min(r.maxSamples,W.samples)}function lt(W){const N=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function ht(W){const N=o.render.frame;u.get(W)!==N&&(u.set(W,N),W.update())}function xt(W,N){const nt=W.colorSpace,ct=W.format,mt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||nt!==nr&&nt!==Nn&&(ee.getTransfer(nt)===ae?(ct!==Ze||mt!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),N}function Lt(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=I,this.setTexture3D=T,this.setTextureCube=L,this.rebindTextures=Q,this.setupRenderTarget=k,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=V,this.useMultisampledRTT=lt}function Sm(i,t){function e(n,r=Nn){let s;const o=ee.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===Al)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Pl)return i.RGB;if(n===Ze)return i.RGBA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===Ca)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===Ll)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===ws||n===Rs||n===Cs||n===Ps)if(o===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ws)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ws)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Jo||n===Ko)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jo||n===Jo)return o===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ko)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===$o||n===Qo||n===ta||n===ea||n===na||n===ia||n===ra||n===sa||n===oa||n===aa||n===ca||n===la||n===fa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zo)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ta)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ra)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ca)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===ha||n===da)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ua)return o===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pa||n===ma||n===ga||n===xa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tm=`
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

}`;class Am{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new jl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:Em,fragmentShader:Tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wm extends or{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,m=null,_=null;const S=typeof XRWebGLBinding<"u",x=new Am,d={},y=e.getContextAttributes();let M=null,h=null;const v=[],g=[],b=new Mt;let A=null;const E=new Je;E.viewport=new ye;const w=new Je;w.viewport=new ye;const F=[E,w],P=new j0;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let q=v[Y];return q===void 0&&(q=new uo,v[Y]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Y){let q=v[Y];return q===void 0&&(q=new uo,v[Y]=q),q.getGripSpace()},this.getHand=function(Y){let q=v[Y];return q===void 0&&(q=new uo,v[Y]=q),q.getHandSpace()};function O(Y){const q=g.indexOf(Y.inputSource);if(q===-1)return;const V=v[q];V!==void 0&&(V.update(Y.inputSource,Y.frame,c||o),V.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",T);for(let Y=0;Y<v.length;Y++){const q=g[Y];q!==null&&(g[Y]=null,v[Y].disconnect(q))}D=null,U=null,x.reset();for(const Y in d)delete d[Y];t.setRenderTarget(M),m=null,p=null,f=null,r=null,h=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",I),r.addEventListener("inputsourceschange",T),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(b),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,X=null,j=null;y.depth&&(j=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=y.stencil?Nr:Ur,X=y.stencil?Dr:Jn);const $={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer($),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),h=new En(p.textureWidth,p.textureHeight,{format:Ze,type:bn,depthTexture:new Ba(p.textureWidth,p.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const V={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,V),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),h=new En(m.framebufferWidth,m.framebufferHeight,{format:Ze,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}h.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Z.setContext(r),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function T(Y){for(let q=0;q<Y.removed.length;q++){const V=Y.removed[q],X=g.indexOf(V);X>=0&&(g[X]=null,v[X].disconnect(V))}for(let q=0;q<Y.added.length;q++){const V=Y.added[q];let X=g.indexOf(V);if(X===-1){for(let $=0;$<v.length;$++)if($>=g.length){g.push(V),X=$;break}else if(g[$]===null){g[$]=V,X=$;break}if(X===-1)break}const j=v[X];j&&j.connect(V)}}const L=new K,C=new K;function R(Y,q,V){L.setFromMatrixPosition(q.matrixWorld),C.setFromMatrixPosition(V.matrixWorld);const X=L.distanceTo(C),j=q.projectionMatrix.elements,$=V.projectionMatrix.elements,Q=j[14]/(j[10]-1),k=j[14]/(j[10]+1),tt=(j[9]+1)/j[5],it=(j[9]-1)/j[5],ot=(j[8]-1)/j[0],at=($[8]+1)/$[0],ft=Q*ot,lt=Q*at,ht=X/(-ot+at),xt=ht*-ot;if(q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xt),Y.translateZ(ht),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),j[10]===-1)Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Lt=Q+ht,W=k+ht,N=ft-xt,nt=lt+(X-xt),ct=tt*k/W*Lt,mt=it*k/W*Lt;Y.projectionMatrix.makePerspective(N,nt,ct,mt,Lt,W),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function B(Y,q){q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let q=Y.near,V=Y.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(V=x.depthFar)),P.near=w.near=E.near=q,P.far=w.far=E.far=V,(D!==P.near||U!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,U=P.far),P.layers.mask=Y.layers.mask|6,E.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;const X=Y.parent,j=P.cameras;B(P,X);for(let $=0;$<j.length;$++)B(j[$],X);j.length===2?R(P,E,w):P.projectionMatrix.copy(E.projectionMatrix),z(Y,P,X)};function z(Y,q,V){V===null?Y.matrix.copy(q.matrixWorld):(Y.matrix.copy(V.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(Y){return d[Y]};let G=null;function J(Y,q){if(u=q.getViewerPose(c||o),_=q,u!==null){const V=u.views;m!==null&&(t.setRenderTargetFramebuffer(h,m.framebuffer),t.setRenderTarget(h));let X=!1;V.length!==P.cameras.length&&(P.cameras.length=0,X=!0);for(let k=0;k<V.length;k++){const tt=V[k];let it=null;if(m!==null)it=m.getViewport(tt);else{const at=f.getViewSubImage(p,tt);it=at.viewport,k===0&&(t.setRenderTargetTextures(h,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(h))}let ot=F[k];ot===void 0&&(ot=new Je,ot.layers.enable(k),ot.viewport=new ye,F[k]=ot),ot.matrix.fromArray(tt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(tt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(it.x,it.y,it.width,it.height),k===0&&(P.matrix.copy(ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),X===!0&&P.cameras.push(ot)}const j=r.enabledFeatures;if(j&&j.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){f=n.getBinding();const k=f.getDepthInformation(V[0]);k&&k.isValid&&k.texture&&x.init(k,r.renderState)}if(j&&j.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let k=0;k<V.length;k++){const tt=V[k].camera;if(tt){let it=d[tt];it||(it=new jl,d[tt]=it);const ot=f.getCameraImage(tt);it.sourceTexture=ot}}}}for(let V=0;V<v.length;V++){const X=g[V],j=v[V];X!==null&&j!==void 0&&j.update(X,q,c||o)}G&&G(Y,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),_=null}const Z=new af;Z.setAnimationLoop(J),this.setAnimationLoop=function(Y){G=Y},this.dispose=function(){}}}const ii=new We,Rm=new Qt;function Cm(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,Hl(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function r(x,d,y,M,h){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(x,d):d.isMeshToonMaterial?(s(x,d),f(x,d)):d.isMeshPhongMaterial?(s(x,d),u(x,d)):d.isMeshStandardMaterial?(s(x,d),p(x,d),d.isMeshPhysicalMaterial&&m(x,d,h)):d.isMeshMatcapMaterial?(s(x,d),_(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),S(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?l(x,d,y,M):d.isSpriteMaterial?c(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===ke&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===ke&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);const y=t.get(d),M=y.envMap,h=y.envMapRotation;M&&(x.envMap.value=M,ii.copy(h),ii.x*=-1,ii.y*=-1,ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),x.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(ii)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function l(x,d,y,M){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*y,x.scale.value=M*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function c(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function f(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function p(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function m(x,d,y){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ke&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,d){d.matcap&&(x.matcap.value=d.matcap)}function S(x,d){const y=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Pm(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const h=M.program;n.uniformBlockBinding(y,h)}function c(y,M){let h=r[y.id];h===void 0&&(_(y),h=u(y),r[y.id]=h,y.addEventListener("dispose",x));const v=M.program;n.updateUBOMapping(y,v);const g=t.render.frame;s[y.id]!==g&&(p(y),s[y.id]=g)}function u(y){const M=f();y.__bindingPointIndex=M;const h=i.createBuffer(),v=y.__size,g=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,h),i.bufferData(i.UNIFORM_BUFFER,v,g),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,h),h}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=r[y.id],h=y.uniforms,v=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let g=0,b=h.length;g<b;g++){const A=Array.isArray(h[g])?h[g]:[h[g]];for(let E=0,w=A.length;E<w;E++){const F=A[E];if(m(F,g,E,v)===!0){const P=F.__offset,D=Array.isArray(F.value)?F.value:[F.value];let U=0;for(let O=0;O<D.length;O++){const I=D[O],T=S(I);typeof I=="number"||typeof I=="boolean"?(F.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,P+U,F.__data)):I.isMatrix3?(F.__data[0]=I.elements[0],F.__data[1]=I.elements[1],F.__data[2]=I.elements[2],F.__data[3]=0,F.__data[4]=I.elements[3],F.__data[5]=I.elements[4],F.__data[6]=I.elements[5],F.__data[7]=0,F.__data[8]=I.elements[6],F.__data[9]=I.elements[7],F.__data[10]=I.elements[8],F.__data[11]=0):(I.toArray(F.__data,U),U+=T.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,h,v){const g=y.value,b=M+"_"+h;if(v[b]===void 0)return typeof g=="number"||typeof g=="boolean"?v[b]=g:v[b]=g.clone(),!0;{const A=v[b];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return v[b]=g,!0}else if(A.equals(g)===!1)return A.copy(g),!0}return!1}function _(y){const M=y.uniforms;let h=0;const v=16;for(let b=0,A=M.length;b<A;b++){const E=Array.isArray(M[b])?M[b]:[M[b]];for(let w=0,F=E.length;w<F;w++){const P=E[w],D=Array.isArray(P.value)?P.value:[P.value];for(let U=0,O=D.length;U<O;U++){const I=D[U],T=S(I),L=h%v,C=L%T.boundary,R=L+C;h+=C,R!==0&&v-R<T.storage&&(h+=v-R),P.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=h,h+=T.storage}}}const g=h%v;return g>0&&(h+=v-g),y.__size=h,y.__cache={},this}function S(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function x(y){const M=y.target;M.removeEventListener("dispose",x);const h=o.indexOf(M.__bindingPointIndex);o.splice(h,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}class Lm{constructor(t={}){const{canvas:e=Au(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),S=new Int32Array(4);let x=null,d=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const h=this;let v=!1;this._outputColorSpace=Me;let g=0,b=0,A=null,E=-1,w=null;const F=new ye,P=new ye;let D=null;const U=new qt(0);let O=0,I=e.width,T=e.height,L=1,C=null,R=null;const B=new ye(0,0,I,T),z=new ye(0,0,I,T);let G=!1;const J=new Oa;let Z=!1,Y=!1;const q=new Qt,V=new K,X=new ye,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function Q(){return A===null?L:1}let k=n;function tt(H,rt){return e.getContext(H,rt)}try{const H={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ta}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",yt,!1),k===null){const rt="webgl2";if(k=tt(rt,H),k===null)throw tt(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let it,ot,at,ft,lt,ht,xt,Lt,W,N,nt,ct,mt,pt,Et,St,Dt,Rt,vt,Tt,kt,Ot,wt,jt;function et(){it=new Hp(k),it.init(),Ot=new Sm(k,it),ot=new Up(k,it,t,Ot),at=new ym(k,it),ot.reversedDepthBuffer&&p&&at.buffers.depth.setReversed(!0),ft=new Wp(k),lt=new cm,ht=new bm(k,it,at,lt,ot,Ot,ft),xt=new Fp(h),Lt=new kp(h),W=new K0(k),wt=new Ip(k,W),N=new Vp(k,W,ft,wt),nt=new qp(k,N,W,ft),vt=new Xp(k,ot,ht),St=new Np(lt),ct=new am(h,xt,Lt,it,ot,wt,St),mt=new Cm(h,lt),pt=new fm,Et=new gm(it),Rt=new Lp(h,xt,Lt,at,nt,m,l),Dt=new _m(h,nt,ot),jt=new Pm(k,ft,ot,at),Tt=new Dp(k,it,ft),kt=new Gp(k,it,ft),ft.programs=ct.programs,h.capabilities=ot,h.extensions=it,h.properties=lt,h.renderLists=pt,h.shadowMap=Dt,h.state=at,h.info=ft}et();const _t=new wm(h,k);this.xr=_t,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const H=it.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){const H=it.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(H){H!==void 0&&(L=H,this.setSize(I,T,!1))},this.getSize=function(H){return H.set(I,T)},this.setSize=function(H,rt,ut=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=H,T=rt,e.width=Math.floor(H*L),e.height=Math.floor(rt*L),ut===!0&&(e.style.width=H+"px",e.style.height=rt+"px"),this.setViewport(0,0,H,rt)},this.getDrawingBufferSize=function(H){return H.set(I*L,T*L).floor()},this.setDrawingBufferSize=function(H,rt,ut){I=H,T=rt,L=ut,e.width=Math.floor(H*ut),e.height=Math.floor(rt*ut),this.setViewport(0,0,H,rt)},this.getCurrentViewport=function(H){return H.copy(F)},this.getViewport=function(H){return H.copy(B)},this.setViewport=function(H,rt,ut,dt){H.isVector4?B.set(H.x,H.y,H.z,H.w):B.set(H,rt,ut,dt),at.viewport(F.copy(B).multiplyScalar(L).round())},this.getScissor=function(H){return H.copy(z)},this.setScissor=function(H,rt,ut,dt){H.isVector4?z.set(H.x,H.y,H.z,H.w):z.set(H,rt,ut,dt),at.scissor(P.copy(z).multiplyScalar(L).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(H){at.setScissorTest(G=H)},this.setOpaqueSort=function(H){C=H},this.setTransparentSort=function(H){R=H},this.getClearColor=function(H){return H.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(H=!0,rt=!0,ut=!0){let dt=0;if(H){let st=!1;if(A!==null){const bt=A.texture.format;st=bt===Ia||bt===La||bt===Pa}if(st){const bt=A.texture.type,Pt=bt===bn||bt===Jn||bt===Ir||bt===Dr||bt===wa||bt===Ra,Bt=Rt.getClearColor(),Ut=Rt.getClearAlpha(),Wt=Bt.r,Xt=Bt.g,Ht=Bt.b;Pt?(_[0]=Wt,_[1]=Xt,_[2]=Ht,_[3]=Ut,k.clearBufferuiv(k.COLOR,0,_)):(S[0]=Wt,S[1]=Xt,S[2]=Ht,S[3]=Ut,k.clearBufferiv(k.COLOR,0,S))}else dt|=k.COLOR_BUFFER_BIT}rt&&(dt|=k.DEPTH_BUFFER_BIT),ut&&(dt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Rt.dispose(),pt.dispose(),Et.dispose(),lt.dispose(),xt.dispose(),Lt.dispose(),nt.dispose(),wt.dispose(),jt.dispose(),ct.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",dn),_t.removeEventListener("sessionend",Za),Kn.stop()};function At(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const H=ft.autoReset,rt=Dt.enabled,ut=Dt.autoUpdate,dt=Dt.needsUpdate,st=Dt.type;et(),ft.autoReset=H,Dt.enabled=rt,Dt.autoUpdate=ut,Dt.needsUpdate=dt,Dt.type=st}function yt(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function gt(H){const rt=H.target;rt.removeEventListener("dispose",gt),zt(rt)}function zt(H){Jt(H),lt.remove(H)}function Jt(H){const rt=lt.get(H).programs;rt!==void 0&&(rt.forEach(function(ut){ct.releaseProgram(ut)}),H.isShaderMaterial&&ct.releaseShaderCache(H))}this.renderBufferDirect=function(H,rt,ut,dt,st,bt){rt===null&&(rt=j);const Pt=st.isMesh&&st.matrixWorld.determinant()<0,Bt=gf(H,rt,ut,dt,st);at.setMaterial(dt,Pt);let Ut=ut.index,Wt=1;if(dt.wireframe===!0){if(Ut=N.getWireframeAttribute(ut),Ut===void 0)return;Wt=2}const Xt=ut.drawRange,Ht=ut.attributes.position;let $t=Xt.start*Wt,oe=(Xt.start+Xt.count)*Wt;bt!==null&&($t=Math.max($t,bt.start*Wt),oe=Math.min(oe,(bt.start+bt.count)*Wt)),Ut!==null?($t=Math.max($t,0),oe=Math.min(oe,Ut.count)):Ht!=null&&($t=Math.max($t,0),oe=Math.min(oe,Ht.count));const _e=oe-$t;if(_e<0||_e===1/0)return;wt.setup(st,dt,Bt,ut,Ut);let me,ce=Tt;if(Ut!==null&&(me=W.get(Ut),ce=kt,ce.setIndex(me)),st.isMesh)dt.wireframe===!0?(at.setLineWidth(dt.wireframeLinewidth*Q()),ce.setMode(k.LINES)):ce.setMode(k.TRIANGLES);else if(st.isLine){let Gt=dt.linewidth;Gt===void 0&&(Gt=1),at.setLineWidth(Gt*Q()),st.isLineSegments?ce.setMode(k.LINES):st.isLineLoop?ce.setMode(k.LINE_LOOP):ce.setMode(k.LINE_STRIP)}else st.isPoints?ce.setMode(k.POINTS):st.isSprite&&ce.setMode(k.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ce.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const Gt=st._multiDrawStarts,ge=st._multiDrawCounts,te=st._multiDrawCount,Xe=Ut?W.get(Ut).bytesPerElement:1,yi=lt.get(dt).currentProgram.getUniforms();for(let qe=0;qe<te;qe++)yi.setValue(k,"_gl_DrawID",qe),ce.render(Gt[qe]/Xe,ge[qe])}else if(st.isInstancedMesh)ce.renderInstances($t,_e,st.count);else if(ut.isInstancedBufferGeometry){const Gt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,ge=Math.min(ut.instanceCount,Gt);ce.renderInstances($t,_e,ge)}else ce.render($t,_e)};function he(H,rt,ut){H.transparent===!0&&H.side===Te&&H.forceSinglePass===!1?(H.side=ke,H.needsUpdate=!0,Xr(H,rt,ut),H.side=jn,H.needsUpdate=!0,Xr(H,rt,ut),H.side=Te):Xr(H,rt,ut)}this.compile=function(H,rt,ut=null){ut===null&&(ut=H),d=Et.get(ut),d.init(rt),M.push(d),ut.traverseVisible(function(st){st.isLight&&st.layers.test(rt.layers)&&(d.pushLight(st),st.castShadow&&d.pushShadow(st))}),H!==ut&&H.traverseVisible(function(st){st.isLight&&st.layers.test(rt.layers)&&(d.pushLight(st),st.castShadow&&d.pushShadow(st))}),d.setupLights();const dt=new Set;return H.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const bt=st.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){const Bt=bt[Pt];he(Bt,ut,st),dt.add(Bt)}else he(bt,ut,st),dt.add(bt)}),d=M.pop(),dt},this.compileAsync=function(H,rt,ut=null){const dt=this.compile(H,rt,ut);return new Promise(st=>{function bt(){if(dt.forEach(function(Pt){lt.get(Pt).currentProgram.isReady()&&dt.delete(Pt)}),dt.size===0){st(H);return}setTimeout(bt,10)}it.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ie=null;function wn(H){ie&&ie(H)}function dn(){Kn.stop()}function Za(){Kn.start()}const Kn=new af;Kn.setAnimationLoop(wn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(H){ie=H,_t.setAnimationLoop(H),H===null?Kn.stop():Kn.start()},_t.addEventListener("sessionstart",dn),_t.addEventListener("sessionend",Za),this.render=function(H,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(rt),rt=_t.getCamera()),H.isScene===!0&&H.onBeforeRender(h,H,rt,A),d=Et.get(H,M.length),d.init(rt),M.push(d),q.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),J.setFromProjectionMatrix(q,_n,rt.reversedDepth),Y=this.localClippingEnabled,Z=St.init(this.clippingPlanes,Y),x=pt.get(H,y.length),x.init(),y.push(x),_t.enabled===!0&&_t.isPresenting===!0){const bt=h.xr.getDepthSensingMesh();bt!==null&&Vs(bt,rt,-1/0,h.sortObjects)}Vs(H,rt,0,h.sortObjects),x.finish(),h.sortObjects===!0&&x.sort(C,R),$=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,$&&Rt.addToRenderList(x,H),this.info.render.frame++,Z===!0&&St.beginShadows();const ut=d.state.shadowsArray;Dt.render(ut,H,rt),Z===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=x.opaque,st=x.transmissive;if(d.setupLights(),rt.isArrayCamera){const bt=rt.cameras;if(st.length>0)for(let Pt=0,Bt=bt.length;Pt<Bt;Pt++){const Ut=bt[Pt];Qa(dt,st,H,Ut)}$&&Rt.render(H);for(let Pt=0,Bt=bt.length;Pt<Bt;Pt++){const Ut=bt[Pt];$a(x,H,Ut,Ut.viewport)}}else st.length>0&&Qa(dt,st,H,rt),$&&Rt.render(H),$a(x,H,rt);A!==null&&b===0&&(ht.updateMultisampleRenderTarget(A),ht.updateRenderTargetMipmap(A)),H.isScene===!0&&H.onAfterRender(h,H,rt),wt.resetDefaultState(),E=-1,w=null,M.pop(),M.length>0?(d=M[M.length-1],Z===!0&&St.setGlobalState(h.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function Vs(H,rt,ut,dt){if(H.visible===!1)return;if(H.layers.test(rt.layers)){if(H.isGroup)ut=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(rt);else if(H.isLight)d.pushLight(H),H.castShadow&&d.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||J.intersectsSprite(H)){dt&&X.setFromMatrixPosition(H.matrixWorld).applyMatrix4(q);const Pt=nt.update(H),Bt=H.material;Bt.visible&&x.push(H,Pt,Bt,ut,X.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||J.intersectsObject(H))){const Pt=nt.update(H),Bt=H.material;if(dt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),X.copy(H.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),X.copy(Pt.boundingSphere.center)),X.applyMatrix4(H.matrixWorld).applyMatrix4(q)),Array.isArray(Bt)){const Ut=Pt.groups;for(let Wt=0,Xt=Ut.length;Wt<Xt;Wt++){const Ht=Ut[Wt],$t=Bt[Ht.materialIndex];$t&&$t.visible&&x.push(H,Pt,$t,ut,X.z,Ht)}}else Bt.visible&&x.push(H,Pt,Bt,ut,X.z,null)}}const bt=H.children;for(let Pt=0,Bt=bt.length;Pt<Bt;Pt++)Vs(bt[Pt],rt,ut,dt)}function $a(H,rt,ut,dt){const st=H.opaque,bt=H.transmissive,Pt=H.transparent;d.setupLightsView(ut),Z===!0&&St.setGlobalState(h.clippingPlanes,ut),dt&&at.viewport(F.copy(dt)),st.length>0&&Wr(st,rt,ut),bt.length>0&&Wr(bt,rt,ut),Pt.length>0&&Wr(Pt,rt,ut),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Qa(H,rt,ut,dt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[dt.id]===void 0&&(d.state.transmissionRenderTarget[dt.id]=new En(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?zn:bn,minFilter:un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const bt=d.state.transmissionRenderTarget[dt.id],Pt=dt.viewport||F;bt.setSize(Pt.z*h.transmissionResolutionScale,Pt.w*h.transmissionResolutionScale);const Bt=h.getRenderTarget(),Ut=h.getActiveCubeFace(),Wt=h.getActiveMipmapLevel();h.setRenderTarget(bt),h.getClearColor(U),O=h.getClearAlpha(),O<1&&h.setClearColor(16777215,.5),h.clear(),$&&Rt.render(ut);const Xt=h.toneMapping;h.toneMapping=Yn;const Ht=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),d.setupLightsView(dt),Z===!0&&St.setGlobalState(h.clippingPlanes,dt),Wr(H,ut,dt),ht.updateMultisampleRenderTarget(bt),ht.updateRenderTargetMipmap(bt),it.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let oe=0,_e=rt.length;oe<_e;oe++){const me=rt[oe],ce=me.object,Gt=me.geometry,ge=me.material,te=me.group;if(ge.side===Te&&ce.layers.test(dt.layers)){const Xe=ge.side;ge.side=ke,ge.needsUpdate=!0,tc(ce,ut,dt,Gt,ge,te),ge.side=Xe,ge.needsUpdate=!0,$t=!0}}$t===!0&&(ht.updateMultisampleRenderTarget(bt),ht.updateRenderTargetMipmap(bt))}h.setRenderTarget(Bt,Ut,Wt),h.setClearColor(U,O),Ht!==void 0&&(dt.viewport=Ht),h.toneMapping=Xt}function Wr(H,rt,ut){const dt=rt.isScene===!0?rt.overrideMaterial:null;for(let st=0,bt=H.length;st<bt;st++){const Pt=H[st],Bt=Pt.object,Ut=Pt.geometry,Wt=Pt.group;let Xt=Pt.material;Xt.allowOverride===!0&&dt!==null&&(Xt=dt),Bt.layers.test(ut.layers)&&tc(Bt,rt,ut,Ut,Xt,Wt)}}function tc(H,rt,ut,dt,st,bt){H.onBeforeRender(h,rt,ut,dt,st,bt),H.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),st.onBeforeRender(h,rt,ut,dt,H,bt),st.transparent===!0&&st.side===Te&&st.forceSinglePass===!1?(st.side=ke,st.needsUpdate=!0,h.renderBufferDirect(ut,rt,dt,st,H,bt),st.side=jn,st.needsUpdate=!0,h.renderBufferDirect(ut,rt,dt,st,H,bt),st.side=Te):h.renderBufferDirect(ut,rt,dt,st,H,bt),H.onAfterRender(h,rt,ut,dt,st,bt)}function Xr(H,rt,ut){rt.isScene!==!0&&(rt=j);const dt=lt.get(H),st=d.state.lights,bt=d.state.shadowsArray,Pt=st.state.version,Bt=ct.getParameters(H,st.state,bt,rt,ut),Ut=ct.getProgramCacheKey(Bt);let Wt=dt.programs;dt.environment=H.isMeshStandardMaterial?rt.environment:null,dt.fog=rt.fog,dt.envMap=(H.isMeshStandardMaterial?Lt:xt).get(H.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&H.envMap===null?rt.environmentRotation:H.envMapRotation,Wt===void 0&&(H.addEventListener("dispose",gt),Wt=new Map,dt.programs=Wt);let Xt=Wt.get(Ut);if(Xt!==void 0){if(dt.currentProgram===Xt&&dt.lightsStateVersion===Pt)return nc(H,Bt),Xt}else Bt.uniforms=ct.getUniforms(H),H.onBeforeCompile(Bt,h),Xt=ct.acquireProgram(Bt,Ut),Wt.set(Ut,Xt),dt.uniforms=Bt.uniforms;const Ht=dt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Ht.clippingPlanes=St.uniform),nc(H,Bt),dt.needsLights=vf(H),dt.lightsStateVersion=Pt,dt.needsLights&&(Ht.ambientLightColor.value=st.state.ambient,Ht.lightProbe.value=st.state.probe,Ht.directionalLights.value=st.state.directional,Ht.directionalLightShadows.value=st.state.directionalShadow,Ht.spotLights.value=st.state.spot,Ht.spotLightShadows.value=st.state.spotShadow,Ht.rectAreaLights.value=st.state.rectArea,Ht.ltc_1.value=st.state.rectAreaLTC1,Ht.ltc_2.value=st.state.rectAreaLTC2,Ht.pointLights.value=st.state.point,Ht.pointLightShadows.value=st.state.pointShadow,Ht.hemisphereLights.value=st.state.hemi,Ht.directionalShadowMap.value=st.state.directionalShadowMap,Ht.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Ht.spotShadowMap.value=st.state.spotShadowMap,Ht.spotLightMatrix.value=st.state.spotLightMatrix,Ht.spotLightMap.value=st.state.spotLightMap,Ht.pointShadowMap.value=st.state.pointShadowMap,Ht.pointShadowMatrix.value=st.state.pointShadowMatrix),dt.currentProgram=Xt,dt.uniformsList=null,Xt}function ec(H){if(H.uniformsList===null){const rt=H.currentProgram.getUniforms();H.uniformsList=Ls.seqWithValue(rt.seq,H.uniforms)}return H.uniformsList}function nc(H,rt){const ut=lt.get(H);ut.outputColorSpace=rt.outputColorSpace,ut.batching=rt.batching,ut.batchingColor=rt.batchingColor,ut.instancing=rt.instancing,ut.instancingColor=rt.instancingColor,ut.instancingMorph=rt.instancingMorph,ut.skinning=rt.skinning,ut.morphTargets=rt.morphTargets,ut.morphNormals=rt.morphNormals,ut.morphColors=rt.morphColors,ut.morphTargetsCount=rt.morphTargetsCount,ut.numClippingPlanes=rt.numClippingPlanes,ut.numIntersection=rt.numClipIntersection,ut.vertexAlphas=rt.vertexAlphas,ut.vertexTangents=rt.vertexTangents,ut.toneMapping=rt.toneMapping}function gf(H,rt,ut,dt,st){rt.isScene!==!0&&(rt=j),ht.resetTextureUnits();const bt=rt.fog,Pt=dt.isMeshStandardMaterial?rt.environment:null,Bt=A===null?h.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nr,Ut=(dt.isMeshStandardMaterial?Lt:xt).get(dt.envMap||Pt),Wt=dt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Xt=!!ut.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Ht=!!ut.morphAttributes.position,$t=!!ut.morphAttributes.normal,oe=!!ut.morphAttributes.color;let _e=Yn;dt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_e=h.toneMapping);const me=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ce=me!==void 0?me.length:0,Gt=lt.get(dt),ge=d.state.lights;if(Z===!0&&(Y===!0||H!==w)){const Oe=H===w&&dt.id===E;St.setState(dt,H,Oe)}let te=!1;dt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ge.state.version||Gt.outputColorSpace!==Bt||st.isBatchedMesh&&Gt.batching===!1||!st.isBatchedMesh&&Gt.batching===!0||st.isBatchedMesh&&Gt.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&Gt.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&Gt.instancing===!1||!st.isInstancedMesh&&Gt.instancing===!0||st.isSkinnedMesh&&Gt.skinning===!1||!st.isSkinnedMesh&&Gt.skinning===!0||st.isInstancedMesh&&Gt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Gt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Gt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Gt.instancingMorph===!1&&st.morphTexture!==null||Gt.envMap!==Ut||dt.fog===!0&&Gt.fog!==bt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==St.numPlanes||Gt.numIntersection!==St.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Xt||Gt.morphTargets!==Ht||Gt.morphNormals!==$t||Gt.morphColors!==oe||Gt.toneMapping!==_e||Gt.morphTargetsCount!==ce)&&(te=!0):(te=!0,Gt.__version=dt.version);let Xe=Gt.currentProgram;te===!0&&(Xe=Xr(dt,rt,st));let yi=!1,qe=!1,ur=!1;const xe=Xe.getUniforms(),tn=Gt.uniforms;if(at.useProgram(Xe.program)&&(yi=!0,qe=!0,ur=!0),dt.id!==E&&(E=dt.id,qe=!0),yi||w!==H){at.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),xe.setValue(k,"projectionMatrix",H.projectionMatrix),xe.setValue(k,"viewMatrix",H.matrixWorldInverse);const Ve=xe.map.cameraPosition;Ve!==void 0&&Ve.setValue(k,V.setFromMatrixPosition(H.matrixWorld)),ot.logarithmicDepthBuffer&&xe.setValue(k,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&xe.setValue(k,"isOrthographic",H.isOrthographicCamera===!0),w!==H&&(w=H,qe=!0,ur=!0)}if(st.isSkinnedMesh){xe.setOptional(k,st,"bindMatrix"),xe.setOptional(k,st,"bindMatrixInverse");const Oe=st.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),xe.setValue(k,"boneTexture",Oe.boneTexture,ht))}st.isBatchedMesh&&(xe.setOptional(k,st,"batchingTexture"),xe.setValue(k,"batchingTexture",st._matricesTexture,ht),xe.setOptional(k,st,"batchingIdTexture"),xe.setValue(k,"batchingIdTexture",st._indirectTexture,ht),xe.setOptional(k,st,"batchingColorTexture"),st._colorsTexture!==null&&xe.setValue(k,"batchingColorTexture",st._colorsTexture,ht));const en=ut.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&vt.update(st,ut,Xe),(qe||Gt.receiveShadow!==st.receiveShadow)&&(Gt.receiveShadow=st.receiveShadow,xe.setValue(k,"receiveShadow",st.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(tn.envMap.value=Ut,tn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&rt.environment!==null&&(tn.envMapIntensity.value=rt.environmentIntensity),qe&&(xe.setValue(k,"toneMappingExposure",h.toneMappingExposure),Gt.needsLights&&xf(tn,ur),bt&&dt.fog===!0&&mt.refreshFogUniforms(tn,bt),mt.refreshMaterialUniforms(tn,dt,L,T,d.state.transmissionRenderTarget[H.id]),Ls.upload(k,ec(Gt),tn,ht)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Ls.upload(k,ec(Gt),tn,ht),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&xe.setValue(k,"center",st.center),xe.setValue(k,"modelViewMatrix",st.modelViewMatrix),xe.setValue(k,"normalMatrix",st.normalMatrix),xe.setValue(k,"modelMatrix",st.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const Oe=dt.uniformsGroups;for(let Ve=0,Gs=Oe.length;Ve<Gs;Ve++){const Zn=Oe[Ve];jt.update(Zn,Xe),jt.bind(Zn,Xe)}}return Xe}function xf(H,rt){H.ambientLightColor.needsUpdate=rt,H.lightProbe.needsUpdate=rt,H.directionalLights.needsUpdate=rt,H.directionalLightShadows.needsUpdate=rt,H.pointLights.needsUpdate=rt,H.pointLightShadows.needsUpdate=rt,H.spotLights.needsUpdate=rt,H.spotLightShadows.needsUpdate=rt,H.rectAreaLights.needsUpdate=rt,H.hemisphereLights.needsUpdate=rt}function vf(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(H,rt,ut){const dt=lt.get(H);dt.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),lt.get(H.texture).__webglTexture=rt,lt.get(H.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ut,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,rt){const ut=lt.get(H);ut.__webglFramebuffer=rt,ut.__useDefaultFramebuffer=rt===void 0};const _f=k.createFramebuffer();this.setRenderTarget=function(H,rt=0,ut=0){A=H,g=rt,b=ut;let dt=!0,st=null,bt=!1,Pt=!1;if(H){const Ut=lt.get(H);if(Ut.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(k.FRAMEBUFFER,null),dt=!1;else if(Ut.__webglFramebuffer===void 0)ht.setupRenderTarget(H);else if(Ut.__hasExternalTextures)ht.rebindTextures(H,lt.get(H.texture).__webglTexture,lt.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){const Ht=H.depthTexture;if(Ut.__boundDepthTexture!==Ht){if(Ht!==null&&lt.has(Ht)&&(H.width!==Ht.image.width||H.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(H)}}const Wt=H.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Pt=!0);const Xt=lt.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(Xt[rt])?st=Xt[rt][ut]:st=Xt[rt],bt=!0):H.samples>0&&ht.useMultisampledRTT(H)===!1?st=lt.get(H).__webglMultisampledFramebuffer:Array.isArray(Xt)?st=Xt[ut]:st=Xt,F.copy(H.viewport),P.copy(H.scissor),D=H.scissorTest}else F.copy(B).multiplyScalar(L).floor(),P.copy(z).multiplyScalar(L).floor(),D=G;if(ut!==0&&(st=_f),at.bindFramebuffer(k.FRAMEBUFFER,st)&&dt&&at.drawBuffers(H,st),at.viewport(F),at.scissor(P),at.setScissorTest(D),bt){const Ut=lt.get(H.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ut.__webglTexture,ut)}else if(Pt){const Ut=rt;for(let Wt=0;Wt<H.textures.length;Wt++){const Xt=lt.get(H.textures[Wt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,ut,Ut)}}else if(H!==null&&ut!==0){const Ut=lt.get(H.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,ut)}E=-1},this.readRenderTargetPixels=function(H,rt,ut,dt,st,bt,Pt,Bt=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=lt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut){at.bindFramebuffer(k.FRAMEBUFFER,Ut);try{const Wt=H.textures[Bt],Xt=Wt.format,Ht=Wt.type;if(!ot.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=H.width-dt&&ut>=0&&ut<=H.height-st&&(H.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Bt),k.readPixels(rt,ut,dt,st,Ot.convert(Xt),Ot.convert(Ht),bt))}finally{const Wt=A!==null?lt.get(A).__webglFramebuffer:null;at.bindFramebuffer(k.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(H,rt,ut,dt,st,bt,Pt,Bt=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=lt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ut=Ut[Pt]),Ut)if(rt>=0&&rt<=H.width-dt&&ut>=0&&ut<=H.height-st){at.bindFramebuffer(k.FRAMEBUFFER,Ut);const Wt=H.textures[Bt],Xt=Wt.format,Ht=Wt.type;if(!ot.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,$t),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),H.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Bt),k.readPixels(rt,ut,dt,st,Ot.convert(Xt),Ot.convert(Ht),0);const oe=A!==null?lt.get(A).__webglFramebuffer:null;at.bindFramebuffer(k.FRAMEBUFFER,oe);const _e=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wu(k,_e,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,$t),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.deleteBuffer($t),k.deleteSync(_e),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,rt=null,ut=0){const dt=Math.pow(2,-ut),st=Math.floor(H.image.width*dt),bt=Math.floor(H.image.height*dt),Pt=rt!==null?rt.x:0,Bt=rt!==null?rt.y:0;ht.setTexture2D(H,0),k.copyTexSubImage2D(k.TEXTURE_2D,ut,0,0,Pt,Bt,st,bt),at.unbindTexture()};const Mf=k.createFramebuffer(),yf=k.createFramebuffer();this.copyTextureToTexture=function(H,rt,ut=null,dt=null,st=0,bt=null){bt===null&&(st!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=st,st=0):bt=0);let Pt,Bt,Ut,Wt,Xt,Ht,$t,oe,_e;const me=H.isCompressedTexture?H.mipmaps[bt]:H.image;if(ut!==null)Pt=ut.max.x-ut.min.x,Bt=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,Wt=ut.min.x,Xt=ut.min.y,Ht=ut.isBox3?ut.min.z:0;else{const en=Math.pow(2,-st);Pt=Math.floor(me.width*en),Bt=Math.floor(me.height*en),H.isDataArrayTexture?Ut=me.depth:H.isData3DTexture?Ut=Math.floor(me.depth*en):Ut=1,Wt=0,Xt=0,Ht=0}dt!==null?($t=dt.x,oe=dt.y,_e=dt.z):($t=0,oe=0,_e=0);const ce=Ot.convert(rt.format),Gt=Ot.convert(rt.type);let ge;rt.isData3DTexture?(ht.setTexture3D(rt,0),ge=k.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(ht.setTexture2DArray(rt,0),ge=k.TEXTURE_2D_ARRAY):(ht.setTexture2D(rt,0),ge=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,rt.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,rt.unpackAlignment);const te=k.getParameter(k.UNPACK_ROW_LENGTH),Xe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),yi=k.getParameter(k.UNPACK_SKIP_PIXELS),qe=k.getParameter(k.UNPACK_SKIP_ROWS),ur=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,me.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Wt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ht);const xe=H.isDataArrayTexture||H.isData3DTexture,tn=rt.isDataArrayTexture||rt.isData3DTexture;if(H.isDepthTexture){const en=lt.get(H),Oe=lt.get(rt),Ve=lt.get(en.__renderTarget),Gs=lt.get(Oe.__renderTarget);at.bindFramebuffer(k.READ_FRAMEBUFFER,Ve.__webglFramebuffer),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,Gs.__webglFramebuffer);for(let Zn=0;Zn<Ut;Zn++)xe&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.get(H).__webglTexture,st,Ht+Zn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.get(rt).__webglTexture,bt,_e+Zn)),k.blitFramebuffer(Wt,Xt,Pt,Bt,$t,oe,Pt,Bt,k.DEPTH_BUFFER_BIT,k.NEAREST);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(st!==0||H.isRenderTargetTexture||lt.has(H)){const en=lt.get(H),Oe=lt.get(rt);at.bindFramebuffer(k.READ_FRAMEBUFFER,Mf),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,yf);for(let Ve=0;Ve<Ut;Ve++)xe?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,en.__webglTexture,st,Ht+Ve):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,en.__webglTexture,st),tn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.__webglTexture,bt,_e+Ve):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oe.__webglTexture,bt),st!==0?k.blitFramebuffer(Wt,Xt,Pt,Bt,$t,oe,Pt,Bt,k.COLOR_BUFFER_BIT,k.NEAREST):tn?k.copyTexSubImage3D(ge,bt,$t,oe,_e+Ve,Wt,Xt,Pt,Bt):k.copyTexSubImage2D(ge,bt,$t,oe,Wt,Xt,Pt,Bt);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else tn?H.isDataTexture||H.isData3DTexture?k.texSubImage3D(ge,bt,$t,oe,_e,Pt,Bt,Ut,ce,Gt,me.data):rt.isCompressedArrayTexture?k.compressedTexSubImage3D(ge,bt,$t,oe,_e,Pt,Bt,Ut,ce,me.data):k.texSubImage3D(ge,bt,$t,oe,_e,Pt,Bt,Ut,ce,Gt,me):H.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,$t,oe,Pt,Bt,ce,Gt,me.data):H.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,$t,oe,me.width,me.height,ce,me.data):k.texSubImage2D(k.TEXTURE_2D,bt,$t,oe,Pt,Bt,ce,Gt,me);k.pixelStorei(k.UNPACK_ROW_LENGTH,te),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,yi),k.pixelStorei(k.UNPACK_SKIP_ROWS,qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ur),bt===0&&rt.generateMipmaps&&k.generateMipmap(ge),at.unbindTexture()},this.initRenderTarget=function(H){lt.get(H).__webglFramebuffer===void 0&&ht.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?ht.setTextureCube(H,0):H.isData3DTexture?ht.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?ht.setTexture2DArray(H,0):ht.setTexture2D(H,0),at.unbindTexture()},this.resetState=function(){g=0,b=0,A=null,at.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}function Im(){const i=[],t=[.54,.51,.46];function e(f,p,m,_,S,x,d,y,M=[0,0,0]){i.push({x:f,y:p,z:m,nx:_,ny:S,nz:x,A:d,albedo:y,flux:M,total:M.slice()})}for(let f=-9;f<=9;f+=2){for(let p=-9;p<0;p+=2)e(f,3.09,p,0,-1,0,.46,null,[10.6,9.13,7.5]),e(f,.112,p,0,1,0,4,[.49,.445,.352]),Math.abs(f)===9&&e(f*1.096,1.55,p,-Math.sign(f),0,0,5.7,t);e(f,1.52,-9.8,0,0,1,5.55,t,[.46,.51,.58]),e(f,3.73,1.24,0,0,1,1.5,null,[.52,1.67,3.35]),e(f,3.18,.86,0,-1,0,1.1,t,[1.02,1.18,1.32]),e(f,.116,.9,0,1,0,3.6,[.34,.33,.32]);for(let p=2.8;p<=11;p+=2)e(f,.02,p,0,1,0,4,[.095,.088,.081])}for(const f of[-9.22,-8.12])e(f,1.25,1.1,0,0,1,1.02,null,[2.1,2.85,3.79]);for(const f of[-15.3,13.8])e(f,6.24,13.8,0,-1,0,.56,null,[31,15.1,6.25]);e(12.08,6.24,3.23,0,-1,0,.65,null,[38,19.8,7.1]);for(const f of[-1,1])e(-12.4,5.65,8.8+f*.18,0,0,f,3.1,null,[.79,1.55,2.84]);for(const[f,p]of[[-5.4,1],[8.1,-1]]){for(const m of[-1,1])e(f+.5*m,.67,4.7+p*1.72,0,-.18,p*.984,.082,null,[14,12.57,9.82]),e(f+.56*m,.92,4.7-p*1.72,0,0,-p,.074,null,[8,.144,.021]),e(f+.76*m,.81,4.7,m,0,0,3.4,f>0?[.235,.03,.013]:[.45,.46,.435]);e(f,1.56,4.7,0,1,0,3.2,[.24,.22,.205])}for(let f=-8;f<0;f+=2)e(9.03,1.21,f,-1,0,0,2.65,null,[.39,.51,.67]);for(let f=-8.2;f<-4.9;f+=1.55)e(-9.03,1.21,f,1,0,0,2.45,null,[.36,.48,.62]);for(const f of[-6.15,-1.87])e(-6.88,1.4,f,1,0,0,.57,null,[1.82,.83,.22]);function n(f,p,m){const _=p.x-f.x,S=p.y-f.y,x=p.z-f.z,d=_*_+S*S+x*x;if(d>380)return 0;const y=f.nx*_+f.ny*S+f.nz*x;if(y<=0)return 0;const M=m?-(p.nx*_+p.ny*S+p.nz*x):1;if(M<=0)return 0;let h=1;if(f.z<0!=p.z<0){const v=-f.z/x;if(Math.abs(f.x+v*_)>9.85||f.y+v*S>3.12||p.z<-10)return 0;h=.67}return f.A*h*y*M/((Math.PI*d+f.A)*(m?d:Math.sqrt(d+.04)))}for(let f=0;f<2;f++){for(const p of i){const m=p.next=[0,0,0];if(p.albedo)for(const _ of i){const S=n(_,p,!0);if(S)for(let x=0;x<3;x++)m[x]+=_.flux[x]*S*p.albedo[x]}}for(const p of i){p.flux=p.next;for(let m=0;m<3;m++)p.total[m]+=p.flux[m]}}const r=81,s=13,o=69,a={x:0,y:0,z:0},l=new Uint16Array(r*s*o*4);let c=0;for(let f=0;f<o;f++)for(let p=0;p<s;p++)for(let m=0;m<r;m++){a.x=m*.5-20,a.y=p*.5+.085,a.z=f*.5-11.75;let _=0,S=0,x=0;for(const d of i){const y=n(d,a,!1);y&&(_+=d.total[0]*y,S+=d.total[1]*y,x+=d.total[2]*y)}l[c++]=hi.toHalfFloat(_),l[c++]=hi.toHalfFloat(S),l[c++]=hi.toHalfFloat(x),l[c++]=hi.toHalfFloat(1)}const u=new Fl(l,r,s,o);return u.type=zn,u.minFilter=u.magFilter=Ke,u.needsUpdate=!0,u}const Hs=`
 uniform highp sampler3D bounceMap;
 vec3 irradianceGrid(vec3 p){
   vec3 t=(p-vec3(-20.25,-.165,-12.))/vec3(40.5,6.5,34.5);
   vec3 v=texture(bounceMap,clamp(t,0.,1.)).rgb;
   float w=1.-smoothstep(.86,1.,max(max(abs(t.x*2.-1.),abs(t.z*2.-1.)),t.y));
   return v*w;
 }`;function Dm(i,t){const e=new Set;i.traverse(n=>{if(n.material)for(const r of[n.material].flat()){if(!(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)||e.has(r))continue;e.add(r);const s=r.onBeforeCompile,o=r.customProgramCacheKey();r.customProgramCacheKey=()=>o+"bounce-v1",r.onBeforeCompile=(a,l)=>{s.call(r,a,l),a.uniforms.bounceMap={value:t},a.vertexShader=`varying vec3 vProbe;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
       vProbe=cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz;`),a.fragmentShader=Hs+`
varying vec3 vProbe;
`+a.fragmentShader.replace("#include <lights_fragment_maps>",`
       #include <lights_fragment_maps>
       vec3 wN=transpose(mat3(viewMatrix))*geometryNormal;
       vec3 pl=irradianceGrid(vProbe+.15*wN);
       float interior=step(abs(vProbe.x),10.)*step(vProbe.y,3.26)*(1.-smoothstep(-1.3,.13,vProbe.z))*smoothstep(-10.2,-9.65,vProbe.z);
       irradiance*=1.-interior*.73;
       iblIrradiance*=1.-interior*.79;
       irradiance+=pl*mix(.72+.28*max(.0,-wN.z),.93+.25*wN.y,interior);
    `)}}})}function Um(i){i.add(new W0(11981311,7169906,1.08));const t=new Y0(16757652,.65);t.position.set(-12,4.5,2),i.add(t),i.fog=new Na(7958150,.0092)}function Nm(i,t,e){const n=new Xl(256,{type:zn,generateMipmaps:!0,minFilter:un}),r=new Gl(.12,6e3,n);r.position.set(1.5,1.67,7.3),r.update(i,t);const s=new ya(i),o=s.fromCubemap(n.texture);t.environment=o.texture,t.environmentIntensity=.51,r.position.set(-.08,1.55,-4.88),r.update(i,t);const a=s.fromCubemap(n.texture);return e.traverse(l=>{l.material?.isMeshStandardMaterial&&(l.material.envMap=a.texture,l.material.envMapIntensity*=.85,l.material.needsUpdate=!0)}),s.dispose(),n.dispose(),{outdoor:o,indoor:a}}function Fm(i,t,e){const n=new Set;i.traverse(r=>{if(!r.name.startsWith("FUJI MART / ")||n.has(r.material))return;const s=r.material,o=r.name.endsWith("glass");!o&&!r.name.endsWith("inside")&&!r.name.endsWith("print")||(n.add(s),s.customProgramCacheKey=()=>o?"window-drips":s.map?"paper-lit":"fixtures-lit",s.onBeforeCompile=a=>{a.uniforms.bounceMap={value:t},a.uniforms.gritMap={value:e},a.vertexShader=`varying vec3 pointWS;
`+a.vertexShader.replace("#include <project_vertex>",`
       #include <project_vertex>
       pointWS=(modelMatrix*vec4(transformed,1.)).xyz;
     `);const l=o?"":Hs;a.fragmentShader=l+`
varying vec3 pointWS;
uniform sampler2D gritMap;
`+a.fragmentShader.replace("#include <opaque_fragment>",(o?`
       vec3 eye=normalize(cameraPosition-pointWS);
       vec2 g=pointWS.xy;
       float stain=texture2D(gritMap,g*vec2(.084,.0033)).x;
       float bead=texture2D(gritMap,g*vec2(.27,.11)).z;
       float wet=step(-.2,pointWS.z)*(1.-smoothstep(.1,1.74,g.y))*(.5+stain);
       float grazing=pow(1.-abs(eye.z),2.);
       diffuseColor.a=clamp(.135+.34*grazing+.043*wet+.019*stain,0.,.62);
       outgoingLight+=vec3(.07,.082,.12)*wet*(.63+3.*smoothstep(.84,1.,bead));
     `:`
       vec3 p=pointWS;
       float onInside=step(p.z,.03)*step(abs(p.x),9.93)*step(p.y,3.14);
       vec3 bounce=irradianceGrid(p);
       vec3 surface=.637+.229*clamp(bounce,vec3(.04),vec3(2.14));
       surface*=mix(.71,1.,smoothstep(.15,1.35,p.y));
       outgoingLight*=mix(vec3(1.),surface,onInside);
       // Broad linear reflections from overhead battens on semi-gloss vinyl tile.
       if(onInside>0. && abs(p.y-.111)<.0015){
         vec3 v=normalize(p-cameraPosition);
         vec2 hit=p.xz+v.xz*2.91/max(.01,-v.y);
         vec2 q=abs(mod(hit,2.)-1.);
         float room=step(abs(hit.x),9.6)*step(-9.9,hit.y)*step(hit.y,-.3);
         float spec=exp(-q.x*q.x*19.)*(1.-smoothstep(.56,1.,q.y));
         outgoingLight+=vec3(1.,.941,.84)*room*spec*(.083+.18*pow(1.+v.y,3.));
       }
     `)+`
       #include <opaque_fragment>
     `)})})}function Om(){const i=new Uint8Array(1048576);let t=2289;for(let n=0;n<i.length;n++)i[n]=(t=Math.imul(1664525,t)+1013904223|0)>>>24;const e=new Fa(i,512,512,Ze);return e.magFilter=Ke,e.minFilter=Qf,e.generateMipmaps=!0,e.wrapS=e.wrapT=er,e.needsUpdate=!0,e}async function Bm(i,t,e){const n=Om(),r=new ue(new cr(4900,56,32),new Fe({name:"薄暮  •  天光",side:ke,depthWrite:!1,uniforms:{noise:{value:n},clock:{value:0}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 q=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
        gl_Position=q.xyww;
      }`,fragmentShader:`
      uniform sampler2D noise;
      uniform float clock;
      varying vec3 ray;
      float nf(vec2 p){return texture2D(noise,p/512.).r;}
      float cloud(vec2 x){
        mat2 spin=mat2(1.55,1.29,-1.29,1.55);
        vec4 a=texture2D(noise,x/512.);
        float f=.48*a.r;
        for(int i=0;i<5;i++){
          x=spin*x+vec2(21.1,13.7);
          f+=nf(x)*(.246*exp2(-float(i)*.94));
        }
        return f;
      }
      void main(){
        vec3 d=normalize(ray);
        float h=max(0.,d.y), west=pow(max(0.,dot(d,normalize(vec3(-.82,.07,-.57)))),3.);
        float sun=pow(max(0.,dot(d,normalize(vec3(-.77,.024,-.64)))),16.);
        float edge=smoothstep(.08,.61,h);
        float warm=clamp(.24+west*.83-.12*d.z,0.,1.);
        vec3 low=mix(vec3(.46,.268,.36),vec3(1.85,.54,.165),warm);
        low+=vec3(1.1,.53,.14)*sun;
        vec3 mid=mix(vec3(.103,.126,.255),vec3(.42,.167,.206),west);
        vec3 blue=mix(vec3(.023,.068,.176),vec3(.012,.038,.115),smoothstep(.32,.85,h));
        vec3 sky=mix(low,mid,smoothstep(.006,.33,h));
        sky=mix(sky,blue,smoothstep(.112,.515,h));
        // Cloud bases converge at the horizon. Band-limited noise keeps them still in motion.
        vec2 uv=d.xz/(.105+h)*vec2(2.85,6.)+vec2(44.9,104.5);
        uv.x+=clock*.0023;
        float mass=cloud(uv+vec2(.7*nf(uv*1.4),0.));
        float cloudiness=smoothstep(.019,.11,h)*(1.-smoothstep(.37,.8,h)*.8);
        float body=smoothstep(.50,.70,mass)*cloudiness;
        float lip=smoothstep(.50,.62,mass)*(1.-smoothstep(.56,.68,mass));
        float dust=cloud(uv*vec2(1.8,4.9)+vec2(28.6,51.8));
        vec3 shade=mix(vec3(.134,.12,.216),vec3(.032,.063,.147),edge);
        shade+=low*.24*(1.-edge)+vec3(.45,.105,.048)*lip*(.28+west)*(1.-edge);
        sky=mix(sky,shade,body*.84);
        sky+=vec3(1.,.335,.219)*cloudiness*(1.-edge*.89)*(.047+.42*west)*smoothstep(.535,.75,dust);
        sky+=vec3(.28,.075,.051)*smoothstep(.33,.7,dust)*lip*cloudiness;
        sky=mix(sky,vec3(.054,.069,.107),1.-smoothstep(-.055,.015,d.y));
        gl_FragColor=vec4(sky,1.);
      }`}));r.name="雨雲と残照",r.frustumCulled=!1,r.renderOrder=900,i.add(r);const[s,o]=await Promise.all([e("fuji.png"),fetch(t("fuji.bin")).then(d=>d.arrayBuffer())]);s.anisotropy=12;const a=new Uint16Array(o),l=a[0],c=a[1],u=(d,y,M)=>Array.from({length:d},(h,v)=>v).filter(h=>h===0||h===d-1||h%(h>=y&&h<=M?1:h>=y-97&&h<M+98?2:4)===0),f=u(l,245,350),p=u(c,186,242),m=new He(1,1,f.length-1,p.length-1),_=m.attributes.position,S=m.attributes.uv;for(let d=0;d<f.length*p.length;d++){const y=f[d%f.length],M=p[Math.floor(d/f.length)],h=y/(l-1),v=M/(c-1),g=(1187-h*2304)*7.792,b=(918-v*1280)*7.792,A=1-ir.smoothstep(Math.abs(g),5700,8450),E=(a[2+y+M*l]*.1-925)*A-1250*(1-A)-1400*(1-ir.smoothstep(v,0,.19));_.setXYZ(d,g*.281+144,(E-Math.max(0,E-2625)*.396)*.269,-2100+b*.144),S.setXY(d,h,v)}m.computeBoundingSphere();const x=new ue(m,new Fe({name:"富士  •  風雪",side:Te,uniforms:{relief:{value:s},noise:{value:n}},vertexShader:`
      varying vec2 tex;
      varying vec3 wp;
      void main(){
        tex=uv;wp=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:`
      varying vec2 tex;
      varying vec3 wp;
      uniform sampler2D relief;
      uniform sampler2D noise;
      void main(){
        vec3 ray=normalize(wp-cameraPosition);
        float h=wp.y/742.;
        vec3 f=texture2D(relief,tex).rgb;
        vec3 detail=texture2D(noise,tex*vec2(6.,4.)).xyz-.5;
        float snow=smoothstep(.014,.73,f.r+detail.x*.28);
        float skyOccl=clamp(.34+f.b*1.25+detail.y*.068,.15,1.33);
        vec3 basalt=vec3(.018,.024,.046)*skyOccl;
        vec3 ice=vec3(.19,.248,.394)*skyOccl*skyOccl;
        vec3 m=mix(basalt,ice,snow);
        vec3 ember=vec3(1.69,.27,.092);
        m+=ember*(.098+.902*snow)*f.g*skyOccl;
        m+=vec3(.27,.047,.015)*smoothstep(.77,1.05,h)*snow;
        float horizon=smoothstep(.026,.27,ray.y);
        float bands=texture2D(noise,wp.xy*vec2(.00004,.00032)).g;
        float haze=clamp(.10+.58*(1.-horizon)+.16*(1.-smoothstep(.04,.5,h))+(bands-.5)*.16*(1.-horizon),.04,.88);
        vec3 air=mix(vec3(.29,.191,.243),vec3(.065,.091,.184),smoothstep(.025,.21,ray.y));
        float mist=texture2D(noise,wp.xy*vec2(.000012,.000097)).b*.62+texture2D(noise,wp.xy*vec2(.000051,.00031)).g*.24+.14*bands;
        float veil=(1.-smoothstep(.118,.20,ray.y))*.20*smoothstep(.45,.79,mist);
        m=mix(m,air,haze)+vec3(.32,.22,.22)*veil;
        gl_FragColor=vec4(m,1.);
      }`}));x.name="富士山 • 国土地理院 DEM10B",i.add(x);for(let d=0;d<4;d++){const y=new He(1,1,1152,1),M=y.attributes.position,h=910-d*180;let v=0,g=d*19+735;for(let A=0;A<=1152;A++){const E=2*Math.PI*A/1152,w=()=>((g=Math.imul(1664525,g)+1013904223|0)>>>0)/4294967296-.5;v=.59*v+.01*w();const F=(.108-.019*d+.032*Math.sin(E*7+d*3)+.017*Math.sin(E*18+d*d)+.008*Math.cos(E*51+3*d)+.003*Math.cos(E*117)+v+.011*w())*(1-.42*Math.max(0,Math.cos(E)));for(let P=0;P<=1;P++)M.setXYZ(A+P*1153,h*Math.sin(E),P===0?F*h:-35,-h*Math.cos(E))}const b=new ue(y,new Ee({color:[11570589,8613767,5263980,3028813][d],side:Te,fog:!1}));b.name="遠山",i.add(b)}return{sky:r,mountain:x,noise:n,tick:d=>r.material.uniforms.clock.value=d}}function zm(i,t){const e=new zs(-40,40,28,-28,.1,3.48);e.position.set(0,3.52,6),e.up.set(0,0,-1),e.lookAt(0,0,6);const n=new En(2048,1440,{generateMipmaps:!0,minFilter:un}),r=new Ee({color:16777215,side:Te,fog:!1}),s=[];t.traverse(l=>{l.visible&&(l.isSprite||l.material?.transparent||l.name.includes("富士山")||l.name==="遠山"||l.material?.alphaTest>0)&&(l.visible=!1,s.push(l))});const o=i.getClearColor(new qt),a=i.getClearAlpha();i.setClearColor(0,1),t.overrideMaterial=r,i.setRenderTarget(n),i.render(t,e),i.setRenderTarget(null),i.setClearColor(o,a),t.overrideMaterial=null,r.dispose();for(const l of s)l.visible=!0;return n}function km(i,t){const e=i.getObjectByName("FUJI MART / tiles"),n=e.material,r=new Fe({name:"店内・磨かれた床",uniforms:{tilePrint:{value:n.map},...t},vertexShader:`
    uniform mat4 mirrorVP;
    varying vec3 pos;
    varying vec2 st;
    varying vec4 clip;
    void main(){
      st=uv;
      pos=(modelMatrix*vec4(position,1.)).xyz;
      clip=mirrorVP*vec4(pos,1.);
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,fragmentShader:Hs+`
   uniform sampler2D tilePrint,noise,reflected;
   varying vec3 pos;
   varying vec2 st;
   varying vec4 clip;
   void main(){
     vec3 v=normalize(cameraPosition-pos);
     vec2 p=pos.xz;
     vec2 grid=fract(p*2.+.0045);
     vec2 seam=min(grid,1.-grid);
     vec3 base=texture2D(tilePrint,st).rgb;
     vec3 gi=irradianceGrid(pos+vec3(0.,.21,0.));
     vec3 rough=texture2D(noise,p*.043).rgb-.5;
     vec3 sand=texture2D(noise,p*.37).rgb-.5;
     float score=texture2D(noise,p*vec2(.006,.31)+rough.yx*.001).x;
     float polish=.52+rough.b*.63+sand.b*.27+.25*score;
     float fillet=smoothstep(0.,.011,min(seam.x,seam.y));
     vec2 q=clip.xy/clip.w*.5+.5;
     vec2 ripple=(rough.xy*.006+sand.xy*.008)+(grid-.5)*.003;
     q=clamp(q+ripple,.006,.994);
     float lod=clamp(log2(float(textureSize(reflected,0).x)/105.)+.94-polish,1.9,5.1);
     vec2 stretch=vec2(.0009,.012)*(.6+polish);
     vec3 radiance=textureLod(reflected,q,lod).rgb*.4;
     radiance+=.2*(textureLod(reflected,q+stretch,lod).rgb+textureLod(reflected,q-stretch,lod).rgb);
     radiance+=.1*(textureLod(reflected,q+2.25*stretch,lod+.7).rgb+textureLod(reflected,q-2.25*stretch,lod+.7).rgb);
     float f=.149+pow(1.-clamp(v.y,0.,1.),3.)*.46;
     float gloss=.54+polish*.82;
     vec3 diffuse=base*(.46+.19*clamp(gi,vec3(.04),vec3(1.8)));
     diffuse*=vec3(.85,.89,.98)*(.95+.04*fillet+.045*sand.x+.036*rough.z+.03*score);
     vec3 finish=mix(diffuse,radiance,clamp(f*gloss*(.22+.78*fillet),0.,.56));
     // Occlusion under the window counter, caster plates and the foot rail.
     if(p.x>3.1 && p.x<8.94 && p.y> -2.45){
       float dx=abs(p.x-6.04);
       float bar=smoothstep(-1.64,-.36,p.y)*(1.-smoothstep(2.04,2.67,dx));
       float seat=length(vec2(mod(p.x-6.04+.48,.96)-.48,p.y+1.158));
       float falloff=(1.-smoothstep(2.1,2.4,dx))*(1.-smoothstep(.118,.405,seat));
       finish*=1.-.24*bar-.374*falloff;
     }
     gl_FragColor=vec4(finish,1.);
   }`});return e.material=r,n.dispose(),e}async function Hm(i,t,e,n,r){const[s,o]=await Promise.all([n("pavement.jpg"),n("pavement-detail.jpg")]);o.wrapS=o.wrapT=er,s.anisotropy=o.anisotropy=8;const a=new En(768,432,{type:zn,generateMipmaps:!0,minFilter:un}),l=new Je,c=new Qt,u=new K,f=new Fe({name:"雨後の路面",uniforms:{ao:{value:r},road:{value:s},aggregate:{value:o},noise:{value:e},bounceMap:{value:t},reflected:{value:a.texture},mirrorVP:{value:c},clock:{value:0}},vertexShader:`
   varying vec3 wp;
   varying vec4 projected;
   uniform mat4 mirrorVP;
   void main(){
    wp=(modelMatrix*vec4(position,1.)).xyz;
    projected=mirrorVP*vec4(wp,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,fragmentShader:Hs+`
   uniform sampler2D ao,reflected,road,aggregate,noise;
   uniform float clock;
   varying vec3 wp;
   varying vec4 projected;
   float sq(float x){return x*x;}
   vec3 headlights(vec2 p){
      vec2 a=vec2(min(abs(p.x+5.4),abs(p.x-8.1)),p.x<0.?p.y-6.4:3.0-p.y);
      float beam=exp(-sq((a.x-.5)/(.24+.29*max(a.y,0.)))-sq(a.y*.215))*smoothstep(-.04,.57,a.y);
      float tail=exp(-sq((a.x-.56)/.54)-sq((a.y+3.7)/.89));
      return vec3(8.8,7.88,6.13)*beam+vec3(2.47,.032,.006)*tail;
   }
   void main(){
     vec2 p=wp.xz;
     vec3 v=normalize(cameraPosition-wp);
     float dist=length(cameraPosition-wp);
     vec3 atlas=texture2D(road,clamp((p+vec2(40.,15.))/vec2(80.,40.),0.,1.)).rgb;
     vec3 fine=texture2D(aggregate,p/3.).rgb;
     vec3 grain=texture2D(aggregate,vec2(-p.y,p.x)*.68).rgb;
     vec4 wav=texture2D(noise,p*.011)-.5;
     vec4 broad=texture2D(noise,p*.0013)-.5;
     float damp=clamp(atlas.g+wav.r*.059+(fine.b-.5)*.14,.0,1.);
     float pond=smoothstep(.719,.811,damp);
     float wet=smoothstep(.236,.758,damp);
     float tarmac=step(13.,p.y)*step(p.y,20.6);
     float curb=step(20.61,p.y);
     float limit=1.-smoothstep(36.,39.9,abs(p.x));
     float lines=mix(tarmac*(1.-smoothstep(.06,.11,abs(abs(p.y-16.8)-3.25))),atlas.b,limit);
     lines=clamp((lines-.042)*1.17,0.,1.)*smoothstep(.23,.45,fine.b*.68+grain.b*.32);
     float center=1.-smoothstep(.135,.23,abs(p.y-16.8));
     float tone=atlas.r*2.*(.24+fine.b*1.52)*(.67+.66*grain.b);
     vec3 asphalt=mix(vec3(.094,.091,.098),vec3(.051,.055,.065),tarmac);
     asphalt*=1.+curb*.41;
     vec3 paint=mix(vec3(.69,.68,.625),vec3(.94,.365,.043),center);
     vec3 diffuse=mix(asphalt,paint,lines)*tone;
     diffuse*=1.-wet*.52-pond*.21;
     vec3 gi=irradianceGrid(wp+vec3(0.,.18,0.));
     vec2 perturb=(fine.rg-.5)*.68+(grain.rg-.5)*.36+wav.rg*.082;
     perturb=mix(perturb,perturb*.094+wav.ba*.021+broad.ra*.018,pond);
     vec3 n=normalize(vec3(perturb.x,1.,perturb.y));
     float fresnel=.028+.945*pow(1.-clamp(dot(v,n),0.,1.),5.);
     vec3 light=vec3(.192,.26,.395)+gi*.91+headlights(p);
     light+=vec3(.27,.127,.068)*max(0.,dot(n,normalize(vec3(-1.,.27,.17))));
     float underStore=smoothstep(1.7,2.56,p.y)+smoothstep(10.,12.,abs(p.x));
     vec2 projectedAO=vec2(.5+p.x/80.,.5-(p.y-6.)/56.);
     float nearAO=textureLod(ao,projectedAO,2.45).r;
     float midAO=textureLod(ao,projectedAO,4.57).r;
     float farAO=textureLod(ao,projectedAO,6.01).r;
     float occ=(.63+.37*clamp(underStore,.0,1.))*(1.-.50*nearAO-.26*midAO-.21*farAO);
     occ*=1.-.83*exp(-sq(abs(p.x+12.4)/.57)-sq(abs(p.y-8.8)/.46));
     float shadeX=min(abs(p.x+5.4),abs(p.x-8.1));
     occ*=1.-.4*exp(-pow(shadeX/1.,4.)-pow(abs(p.y-4.7)/1.95,4.));
     vec3 outColor=diffuse*light*(.86+.14*fine.b*2.);
     vec2 uv=projected.xy/projected.w*.5+.5;
     float roughness=mix(.86,.18,wet)*(1.-.94*pond);
     float lod=clamp(roughness*5.+.12,.0,4.8);
     vec2 offset=perturb*vec2(.063,.69)*(.53+roughness*.8);
     vec2 centerUV=clamp(uv+offset,.004,.996);
     vec2 smear=vec2(.00058,.049)*roughness;
     vec3 spec=textureLod(reflected,centerUV,lod).rgb*.38;
     spec+=.21*(textureLod(reflected,centerUV+smear,lod).rgb+textureLod(reflected,centerUV-smear,lod).rgb);
     spec+=.10*(textureLod(reflected,centerUV+smear*2.5,lod+.65).rgb+textureLod(reflected,centerUV-smear*2.5,lod+.65).rgb);
     float amount=(.052+.948*wet)*mix(.72,1.,pond);
     amount*=1.-.56*lines*(1.-pond);
     vec3 reflectedLight=(.052*wet+fresnel*.93)*spec*amount;
     outColor=(outColor+reflectedLight)*occ;
     outColor=mix(outColor,vec3(.17,.16,.225),1.-exp(-sq(.0092*dist)));
     gl_FragColor=vec4(outColor,1.);
   }`}),p=new ue(new He(560,560),f);p.rotation.x=-Math.PI/2,p.name="雨上がり",i.add(p);const{noise:m,bounceMap:_,reflected:S,mirrorVP:x}=f.uniforms,d=km(i,{noise:m,bounceMap:_,reflected:S,mirrorVP:x}),y=i.getObjectByName("FUJI MART / base"),M=new Qt;let h=-10,v=0;return{resize(g,b){h=-10,a.setSize(Math.round(g*.68),Math.round(b*.68))},reflect(g,b,A){const E=b.matrixWorld.elements,w=M.elements;if(A-h<.067&&v===b.fov&&E.every((P,D)=>Math.abs(P-w[D])<12e-5))return;M.copy(b.matrixWorld),v=b.fov,h=A,f.uniforms.clock.value=A,b.getWorldDirection(u),u.y*=-1,l.position.copy(b.position),l.position.y*=-1;const F=Math.min(-b.position.z+1.25,10-Math.abs(b.position.x),b.position.z+10);l.position.y+=.222*ir.smoothstep(F,0,.98),l.up.set(0,1,0).applyQuaternion(b.quaternion),l.up.x*=-1,l.up.z*=-1,l.lookAt(u.add(l.position)),l.updateMatrixWorld(),l.projectionMatrix.copy(b.projectionMatrix),l.projectionMatrix.elements[0]*=.9,l.projectionMatrix.elements[5]*=.9,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),c.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),p.visible=d.visible=y.visible=!1,g.setRenderTarget(a),g.render(i,l),g.setRenderTarget(null),p.visible=d.visible=y.visible=!0}}}const yr=new K;function rn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;yr.copy(t),yr[n]=0,yr.normalize();const c=.5*o/(o+a),u=1-yr.angleTo(i)/l;return Math.sign(yr[e])===1?u*c:a/(o+a)+c+c*(1-u)}class fr extends Tn{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new K,c=new K,u=new K(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,_=f.length/6,S=new K,x=.5/o;for(let d=0,y=0;d<f.length;d+=3,y+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[d+0]=u.x*Math.sign(l.x)+c.x*s,f[d+1]=u.y*Math.sign(l.y)+c.y*s,f[d+2]=u.z*Math.sign(l.z)+c.z*s,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/_)){case 0:S.set(1,0,0),m[y+0]=rn(S,c,"z","y",s,n),m[y+1]=1-rn(S,c,"y","z",s,e);break;case 1:S.set(-1,0,0),m[y+0]=1-rn(S,c,"z","y",s,n),m[y+1]=1-rn(S,c,"y","z",s,e);break;case 2:S.set(0,1,0),m[y+0]=1-rn(S,c,"x","z",s,t),m[y+1]=rn(S,c,"z","x",s,n);break;case 3:S.set(0,-1,0),m[y+0]=1-rn(S,c,"x","z",s,t),m[y+1]=1-rn(S,c,"z","x",s,n);break;case 4:S.set(0,0,1),m[y+0]=1-rn(S,c,"x","y",s,t),m[y+1]=1-rn(S,c,"y","x",s,e);break;case 5:S.set(0,0,-1),m[y+0]=rn(S,c,"x","y",s,t),m[y+1]=1-rn(S,c,"y","x",s,e);break}}static fromJSON(t){return new fr(t.width,t.height,t.depth,t.segments,t.radius)}}function Vm(i,t){const r=document.createElement("canvas");r.width=3072,r.height=2048;const s=r.getContext("2d",{alpha:!1}),o=[];function a(q,V,X){const j=[];return o.push({a:q,b:V,paint:X,uv:j}),j}function l(){let q=6,V=6,X=0;for(const{a:$,b:Q,paint:k,uv:tt}of o.sort((it,ot)=>ot.b-it.b)){if(q+$+6>3072&&(q=6,V+=X+12,X=0),V+Q+6>2048)throw Error("商店印刷图集空间不足 "+(V+Q));X=Math.max(X,Q),tt.push((q+.5)/3072,1-(V+Q-.5)/2048,(q+$-.5)/3072,1-(V+.5)/2048),s.save(),s.translate(q,V),s.beginPath(),s.rect(0,0,$,Q),s.clip(),k($,Q),s.restore(),s.drawImage(r,q,V,1,Q,q-6,V,6,Q),s.drawImage(r,q+$-1,V,1,Q,q+$,V,6,Q),s.drawImage(r,q-6,V,$+12,1,q-6,V-6,$+12,6),s.drawImage(r,q-6,V+Q-1,$+12,1,q-6,V+Q,$+12,6),q+=$+12}const j=new hn(r);return j.colorSpace=Me,j.anisotropy=4,j.name="藤の店・印刷物",j}function c(q,V,X,j,$){s.fillStyle=$,s.fillRect(q,V,X,j)}function u(q,V,X,j,$,Q=0){s.fillStyle=$,s.beginPath(),s.ellipse(q,V,X,j,Q,0,Math.PI*2),s.fill()}function f(q,...V){s.fillStyle=q,s.beginPath();for(let X=0;X<V.length;X+=2)s.lineTo(V[X],V[X+1]);s.fill()}function p(q,V,X,j,...$){const Q=s.createLinearGradient(q,V,X,j);return $.forEach((k,tt)=>Q.addColorStop(tt/($.length-1),k)),Q}function m(q,V,X,j,$="#fff",Q=2e3,k=800,tt='Arial, "Yu Gothic", "Noto Sans JP", sans-serif'){s.fillStyle=$,s.font=k+" "+j+"px "+tt,s.textAlign="center",s.textBaseline="middle",s.fillText(q,V,X,Q)}function _(q,V,X,j=1){for(let $=0;$<X;$++)c(i()*q,i()*V,j*(.4+i()*1.8),j*(.45+i()),i()<.55?"#392a2418":"#fffffa19")}function S(q,V,X,j,$,Q){s.save(),s.translate(q,V),s.scale(X,j);const k=s.createRadialGradient(0,0,.02,0,0,1);k.addColorStop(0,$),k.addColorStop(1,Q),c(-1,-1,2,2,k),s.restore()}function x(q,V,X){s.save(),s.translate(q,V),s.scale(X,X),u(91,23,19,19,"#ff5827"),f("#fafaff",0,78,19,68,48,26,75,26,103,66,129,78,86,78,66,47,56,47,36,78),f("#fff",48,78,59,58,66,58,79,78),s.restore()}function d(q,V){c(0,0,q,V,p(0,0,0,V,"#063294","#005bcb","#0068d1","#005bc6","#003770")),c(0,7,q,11,"#50b7f9"),c(0,V-51,q,48,"#ebf3ff"),c(0,V-50,q,13,"#ff4110"),c(0,V-5,q,5,"#9fb6e1");for(let X=0;X<q;X+=21)c(X,0,20,V,i()<.5?"#06001a04":"#ffffff05")}const y=a(1472,256,(q,V)=>{d(q,V),x(92,18,2.12),s.save(),s.transform(1,0,-.1,1,10,0),m("FUJI MART",873,115,197,"#f8fcff",1016,900,"Arial Black, Arial, sans-serif"),s.restore()}),M=a(128,256,d),h=a(620,490,(q,V)=>{c(0,0,q,V,p(0,0,0,V,"#053680","#0761d0","#0550b8","#002777")),x(115,12,3),m("FUJI MART",310,318,95,"#fff",535,900,"Arial Black, Arial"),c(0,385,q,105,"#eeeef5"),c(0,386,q,15,"#ff4919"),m("フ ジ マ ー ト",310,445,56,"#081d62",535);for(let X=1;X<5;X++)S(q*X/5,221,80,190,"#8fdbff11","#6cbbff00")}),v=(q,V,X="#fffded",j=46)=>a(288,64,($,Q)=>{c(0,0,$,Q,V),m(q,$/2,Q/2+1,j,X,$-19),c(0,0,$,2,"#ffffff55"),c(0,61,$,3,"#17061444")}),g={hours:v("24 H   お酒   たばこ","#d2dbee","#112865"),bank:v("銀行 ATM","#e6261d"),parking:v("P   ➜","#0b4aa6"),entry:v("いらっしゃいませ","#0b4089"),auto:v("◀   自 動   ▶","#ebeff2","#132d51",36),snack:v("お  菓  子","#c42a1e"),food:v("カップ麺","#f79b23","#331b11"),book:v("雑 誌  ・  新 聞","#3b5164"),chill:v("冷たい飲み物","#05518d"),beer:v("お酒  ・  ビール","#096657"),deli:v("お弁当・おにぎり","#be582d"),fresh:v("パン  ・  サンド","#884326"),counter:v("レ ジ   1   •   2","#0b519b"),hot:v("揚げたて！","#c92a12","#ffef89"),coffee:v("FUJI  CAFE","#392723","#f1cba3"),bottle:v("びん・缶","#0b578a"),paper:v("燃えるごみ","#ad3a25"),pet:v("ペットボトル","#087542"),free:v("Wi-Fi   FREE","#1f4466"),water:v("FUJI   WATER","#133996"),cola:v("Sparkle!","#b50d1a"),coffee2:v("珈琲  ・  お茶","#0c2549"),limited:v("今週の新商品","#c01425","#fff2a4"),pay:v("クレジット・電子マネー","#e3e5e3","#255263",36)};function b(q,V,X){s.save(),s.translate(q,V),s.scale(X,X),u(8,81,69,12,"#32180477"),f(p(-65,0,65,0,"#8e4a18","#efd7a7","#fcebd1","#b79564","#663816"),-64,-64,64,-64,49,72,42,82,-43,82,-49,73),c(-65,-66,130,9,"#faf7e9"),u(0,-64,65,23,"#d6bf9a"),u(0,-66,63,23,"#faf8e7"),u(0,-65,58,20,"#4f250d"),u(0,-62,54,16,"#b06526");for(let j=0;j<160;j++){const $=i()*6.28;u(51*Math.cos($),-62+14*Math.sin($),i()*3,1,"#fff2c77f")}u(0,-60,47,12,"#37200f"),u(12,-64,27,3,"#ffdaa13f",.04),u(0,14,31,32,"#573927"),m("FUJI",0,9,18),m("C A F E",0,24,11),s.restore()}function A(q,V,X){s.save(),s.translate(q,V),s.scale(X,X),u(2,42,92,33,"#3f2a0e74"),u(0,30,91,32,"#e0c08d"),u(0,23,91,32,"#fff4d8");for(let j=0;j<8;j++){let $=(j%3-1)*42+i()*21-10,Q=25-Math.floor(j/3)*28;u($,Q,29,19,p($,Q-18,$,Q+16,"#fcc46c","#bf540b","#78300a"),-.25);for(let k=0;k<86;k++){const tt=i()*6.28,it=i();u($+Math.cos(tt)*26*it,Q+Math.sin(tt)*19*it,i()*4.5+1,i()*4+.4,["#fdb53a9b","#8735048c","#ffda6784","#a0390290"][k%4])}}s.restore()}function E(q,V,X){s.save(),s.translate(q,V),s.scale(X,X),s.rotate(-.175),u(1,64,95,16,"#40261477"),f("#d7c8a8",-82,50,-17,-67,9,-74,29,-63,89,45,86,64,-75,69);for(let j=0;j<980;j++){let $=i(),Q=(i()*2-1)*($*72+9);u(Q,$*128-68,5,3,["#efe4d5","#fffefa","#faf2e5","#dacbb4"][j%4],i()*3.1)}f(p(-36,0,34,0,"#131e0c","#3b3827","#171d0c"),-38,-4,35,-4,41,67,-33,70);for(let j=0;j<180;j++)c(i()*70-34,i()*70-4,i()*3,i()*5,"#fff6ab18");s.restore()}const w=[b,A,E],F=["挽きたて珈琲","からあげ","おにぎり"],P=["#47221a","#cc1f0b","#175388"],D=w.map((q,V)=>a(318,444,(X,j)=>{const $=P[V];if(c(0,0,X,j,p(0,0,X,j,$,V===0?"#ac6130":V===1?"#ff7711":"#53b4ce",$)),S(177,201,221,155,"#fff7bbcf","#ffebb300"),V===1)for(let Q=0;Q<21;Q++)s.save(),s.translate(144,238),s.rotate(Q*.3),f("#ffee9d27",0,0,350,0,350,37),s.restore();m(["一杯ずつ、丁寧に。","店内仕込み","ふっくら国産米"][V],159,32,22,"#ffedbc"),m(F[V],159,82,56,"#fff",294),q(158,218,V===0?1.16:1.36),u(254,290,51,51,"#ffdc4d"),m("新発売",254,290,27,"#991b0b",92),c(0,342,X,102,"#fff3d5"),m(["ブレンド S","ごろっと 5 個","紅しゃけ"][V],79,365,21,"#51160e",147),m("税込",129,399,17,"#5d271c"),m(["120","238","160"][V],213,381,62,"#c41c0b"),m("円",285,391,28,"#c41c0b"),c(0,417,X,27,$),m("FUJI  MART     ・     期間限定",159,430,15),_(X,j,2250)})),U=w.map((q,V)=>a(168,528,(X,j)=>{c(0,0,X,j,[P[0],"#dc2b13","#0753a9"][V]),c(0,0,X,46,V===2?"#faf7eb":"#fae183"),m("フジマート",84,24,26,"#52211a");for(let k=0;k<4;k++)m(["こだわり","あつあつ","手づくり"][V][k],139,80+32*k,28,"#ffe58c");const $=["珈琲","唐揚げ","おむすび"][V],Q=Math.min(116,298/$.length);for(let k=0;k<$.length;k++)m($[k],69,65+Q*(k+.5),Q,"#fffadf",103);q(81,434,.8),c(0,518,X,10,"#fcdf96");for(let k=0;k<34;k++)c(i()*X,0,1,j,"#fff5e911");_(X,j,1600)})),O=["#0f5748","#e9b62d","#f1f1ef","#ae1814","#184faf","#c8600e","#5a261b","#d36d91","#289340","#eee0aa","#334275","#bb273b"],I=[],T=["抹茶","カレー","塩味","辛口","ソルト","ポテト","チョコ","苺ミルク","のり","クッキー","バター","梅味"],L=["緑茶","レモン","水","Cola","AQUA","珈琲","BLACK","もも","茶","麦茶","SODA","ぶどう"];for(let q=0;q<48;q++)I.push(a(66,102,(V,X)=>{const j=q%12,$=q>=24,Q=[1,2,9].includes(j),k=Q?"#211a16":"#fff9e6",tt=O[j];if(c(0,0,V,X,tt),$)c(0,0,V,8,"#c5c4ba"),c(0,8,V,8,"#11111d3a"),c(0,93,V,9,"#b8b8bd"),q>=36&&(f("#f5f7f1ae",0,26,V,6,V,72,0,89),c(0,32,V,37,tt)),[0,2,8,9].includes(j)?Array.from(L[j]).forEach((it,ot)=>m(it,33,35+30*ot,30,k)):m(L[j],33,43,25,k,62),m("FUJI",33,80,11,k);else{for(let it=0;it<7;it++)c(2,it*2,V-4,1,"#48150533");f(q>=12?"#fae9b262":"#ffc77739",0,31,V,9,V,41,0,55),m("マート",33,15,10,k),m(T[j],33,38,23,k,63);for(let it=0;it<6;it++){let ot=12+i()*42,at=55+i()*27;u(ot,at,11,7,"#602004",it*.2),u(ot-2,at-2,11,7,j===6?"#733627":"#efb254",it*.2),u(ot-3,at-4,7,3,"#fff3c57d",it*.2)}c(2,92,V-4,8,"#17182348")}c(0,0,V,X,p(0,0,V,0,"#05020293","#ffffff77","#ffffff08","#0000001e","#02010895")),c(0,0,V,X,p(0,0,0,X,"#0e0b1d59","#fff9ed00","#fff7d912","#211a2435"))}));const C=Array.from({length:12},(q,V)=>a(88,126,(X,j)=>{c(0,0,X,j,V%2?O[V]:"#eee4d5"),V%3===0?(f("#496da8",-15,94,41,42,94,93),f("#eff4ff",25,57,41,42,60,60,49,57,43,65,40,56),c(0,90,X,36,"#274954")):V%3===1?(u(46,112,32,42,O[(V+2)%12]),u(46,60,22,33,"#2b2018"),u(46,62,17,22,"#f4cead"),u(40,61,2,1,"#3a2019"),u(53,61,2,1,"#3a2019"),u(46,74,4,1,"#b86558"),u(42,42,18,9,"#2b2018",-.45)):A(44,71,.4),m(["旅の友","Rin","料理","YAMA","mode","美味","山と空","flora","暮らし","TRIP","June","CAFE"][V],44,18,29,V%2?"#fff":"#b31813",83);for(let $=0;$<4;$++)m(["特集","東京","週末","休日"][$],$%2?74:13,45+$*17,10,$%2?"#eff1cc":"#ec5838");c(0,100,X,13,V%2?"#dd6924":"#2a3e5c"),m("富士山のある町",44,106,10),m("FUJI  MAGAZINE",44,120,7)})),R=a(420,38,(q,V)=>{c(0,0,q,V,"#d4c7a4");for(let X=0;X<5;X++){let j=84*X;c(j,0,78,36,X===1?"#fff082":"#faf8ee"),m(["特価","本日限定","新発売","おすすめ","お買得"][X],j+39,7,11,"#181518"),m([178,98,138,158,198][X]+"円",j+39,24,20,X%2?"#d51c14":"#211e20")}}),B=a(144,104,(q,V)=>{c(0,0,q,V,"#adc5cd"),c(0,0,q,19,"#114593"),m("FUJI MART　会計",72,10,11);for(let X=0;X<5;X++)for(let j=0;j<4;j++)c(6+27*X,25+j*19,24,16,O[(X+j)%12])}),z=a(192,192,(q,V)=>{c(0,0,q,V,"#a9a895"),u(96,96,92,92,"#262728");for(let X=0;X<4;X++)s.save(),s.translate(96,96),s.rotate(X*Math.PI/2),u(15,44,22,41,"#434746",.3),s.restore();s.lineWidth=2,s.strokeStyle="#9c9c92";for(let X=20;X<96;X+=6)s.beginPath(),s.arc(96,96,X,0,Math.PI*2),s.stroke();for(let X=0;X<5;X++)s.save(),s.translate(96,96),s.rotate(X*Math.PI/5),c(-1,-91,2,182,"#b0b0a4"),s.restore();u(96,96,17,17,"#acaa9f"),_(q,V,1500)}),G=a(536,736,(q,V)=>{c(0,0,q,V,p(0,0,0,V,"#625d59","#c1c1b8","#c9c8c1","#c4c1bb","#a6a294","#756e68"));for(let X=0;X<620;X++){const j=i()*q,$=i()>.74?368:0,Q=30+i()**2*320;c(j,$,i()*4,Q,p(0,$,0,$+Q,"#3e2c2218","#2d251e00"))}for(let X=0;X<4;X++){const j=134*X;c(j,0,15,V,p(j,0,j+15,0,"#392c1e50","#5e514200")),c(j,0,2,V,"#484035"),c(j+2,0,1,V,"#d9d9c8");for(let $=26;$<V;$+=167)u(j+8,$,1.5,1.5,"#54463f"),c(j+6,$,5,64,p(j,$,j,$+64,"#6a433024","#6a433000"))}c(0,365,q,3,"#665f55"),c(0,369,q,1,"#ddddcd"),_(q,V,18400,1.2)}),J=a(1910,160,(q,V)=>{c(0,0,q,V,p(0,0,0,V,"#726357","#bfad96","#a59382","#89817d"));for(let X=0;X<90;X++)S(i()*q,i()*V,20+i()*120,10+i()*60,"#392c2227","#46332a00");for(let X=0;X<24;X++){const j=X*q/24;c(j,0,1.2,V,"#5e584f"),c(j+1.4,0,1,V,"#decfbb")}for(let X=0;X<6;X++)c(0,148+X*2,q,1,"#60594c");_(q,V,41e3);for(let X=0;X<11;X++)S((X+1)*q/12,65,100,123,"#ffeecf53","#ffeabd00")}),Z=a(1120,560,(q,V)=>{c(0,0,q,V,"#d9d0bb");for(let X=0;X<40;X++)for(let j=0;j<20;j++){let $=X*28,Q=j*28;c($,Q,28,28,i()<.45?"#ad906d16":"#ffffff0f"),c($,Q,28,.65,"#998b7a91"),c($,Q,.65,28,"#88796c91")}_(q,V,26e3);for(let X=0;X<10;X++)for(let j=0;j<5;j++)S(51+X*112,57+j*112,88,89,"#fffbd874","#fff6dd00");for(const[X,j,$,Q]of t){let k=(X+10-$/2)*56,tt=(j+10-Q/2)*56;for(let it=0;it<9;it++)c(k-it*1.2,tt-it*1.2,$*56+it*2.4,Q*56+it*2.4,"#37291717")}}),Y=a(764,382,(q,V)=>{c(0,0,q,V,"#aba597");for(let X=0;X<=32;X++)c(X*q/32,0,.75,V,"#736e62");for(let X=0;X<=16;X++)c(0,X*V/16,q,.75,"#736e62");for(let X=0;X<10;X++)for(let j=0;j<5;j++)S(38+X*76,38+j*76,35,55,"#fff8daec","#fff4d800");_(q,V,12e3)});return{map:l(),fascia:y,end:M,pole:h,labels:g,flags:U,posters:D,goods:I,magazines:C,price:R,pos:B,grille:z,steel:G,concrete:J,floor:Z,ceiling:Y}}function cl(i,t){const e=new Map,n=new Tn,r=new He,s=new Mi(.5,.5,1,16),o=new Qt,a=new Yt,l=new K,c=new K,u=new qt,f=new Sn,p=new We,m=new K;let _=0,S=0,x=0,d=1,y=0;function M(w=0,F=0,P=0){_=w,S=F,x=P,d=Math.cos(P),y=Math.sin(P)}function h(w,F,P,D,U,O,I,T,L,C,R=0,B=0,z=null,G=!1){let J=e.get(F);J||e.set(F,J={xyz:[],rgb:[],normal:[],st:[],idx:[]});const{xyz:Z,rgb:Y,normal:q,st:V,idx:X}=J,j=Z.length/3;o.compose(l.set(_+P*d+U*y,D,S+U*d-P*y),f.setFromEuler(p.set(B,x+R,0,"YXZ")),m.set(O,I,T)),a.getNormalMatrix(o),u.set(L).multiplyScalar(C);for(let $=0;$<w.attributes.position.count;$++){l.fromBufferAttribute(w.attributes.position,$).applyMatrix4(o),c.fromBufferAttribute(w.attributes.normal,$).applyNormalMatrix(a),Z.push(l.x,l.y,l.z),q.push(c.x,c.y,c.z);const Q=G?(.597+.325*c.y+.07*c.z-.04*c.x)*(.59+.52*Math.min(1,Math.max(0,l.y-.12))):1;if(Y.push(u.r*Q,u.g*Q,u.b*Q),z){const k=w.attributes.uv.getX($),tt=w.attributes.uv.getY($);V.push(z[0]+k*(z[2]-z[0]),z[1]+tt*(z[3]-z[1]))}}if(w.index)for(const $ of w.index.array)X.push(j+$);else for(let $=0;$<w.attributes.position.count;$++)X.push(j+$)}function v(w,F,P,D,U,O,I,T=1,L="inside",C=0,R=0){h(n,L,w,F,P,D,U,O,I,T,C,R,null,L==="inside")}function g(w,F,P,D,U,O,I,T=.02,L=1,C="coat"){h(new fr(D,U,O,1,T),C,w,F,P,1,1,1,I,L,0,0,null,C==="inside")}function b(w,F,P,D,U,O,I=1,T="metal",L=0){h(s,T,w,F,P,D*2,U,D*2,O,I,0,L,null,T==="inside")}function A(w,F,P,D,U,O,I=1,T=0,L=0,C="print",R=16777215){h(r,C,F,P,D,U,O,1,R,I,T,L,w)}function E(){for(const[w,{xyz:F,rgb:P,normal:D,st:U,idx:O}]of e){const I=new pe;I.setAttribute("position",new Vt(F,3)),I.setAttribute("color",new Vt(P,3)),I.setAttribute("normal",new Vt(D,3)),U.length&&I.setAttribute("uv",new Vt(U,2)),I.setIndex(O);const T=new ue(I,t[w]);T.name="FUJI MART / "+w,T.receiveShadow=w==="coat"||w==="outside",i.add(T)}e.clear()}return{at:M,box:v,round:g,cyl:b,pic:A,pack:E}}function Gm(i,t,e){let n=18812;const r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,s=Math.PI,o=s/2,a=16774106,l=4805989,c=1645862,u=new $e;u.name="富士山麓・フジマート",i.add(u);const p=[...[-4.32,-1.59,1.44,4.14,6.84].map(T=>[T,-4.91,.94,4.8]),[0,-9.47,19.8,.94],[-9.45,-4.65,.9,8.4],[-7.25,-3.98,1.04,5.55],[9.44,-5.13,.9,7.82],[6.04,-.5,4.83,.68],[-3.56,-.48,2.82,.59],[-1.42,-.5,.5,.58],[9.39,-.68,.8,.94]];p.forEach(T=>t(...T));const m=Vm(r,p),_=m.labels,S={tiles:new Ee({map:m.map,vertexColors:!0}),base:new Ne({vertexColors:!0,roughness:.68}),inside:new Ee({vertexColors:!0}),print:new Ee({map:m.map,vertexColors:!0}),metal:new Ne({vertexColors:!0,roughness:.32,metalness:.66}),coat:new Ne({vertexColors:!0,roughness:.62,metalness:.08}),outside:new Ne({vertexColors:!0,map:m.map,roughness:.77}),glass:new Ne({vertexColors:!0,transparent:!0,opacity:.177,depthWrite:!1,roughness:.065,metalness:.66,envMapIntensity:1.72,side:Te}),lamp:new Ee({vertexColors:!0})},{box:x,at:d,pic:y,pack:M,cyl:h,round:v}=cl(u,S),g=(T,L,C,R,B,z,G,J=1)=>x(T,L,C,R,B,z,G,J,"coat"),b=(T,L,C,R,B,z,G,J=1)=>x(T,L,C,R,B,z,G,J,"metal"),A=(T,L,C,R,B,z,G=a,J=3.2)=>x(T,L,C,R,B,z,G,J,"lamp"),E=(T,L,C,R,B)=>y(null,T,L,C,R,B,1,0,0,"glass",10336206);function w(T,L,C,R,B=.115,z=.55){for(let G=4;G>=0;G--)x(T,B+55e-5*(4-G),L,C+G*.032,.001,R+G*.024,8941404,z*(.52+G*.15))}t(0,-9.91,20,.22);for(const T of[-1,1])t(T*9.91,-4.99,.2,10.04),t(T*5.48,0,9.04,.16);x(0,.055,-4.98,20,.11,10.04,8550512,1,"base"),y(m.floor,0,.111,-5,20,10,.81,0,-o,"tiles"),g(0,.055,.9,21.6,.11,1.8,9866629),y(m.concrete,0,.111,.9,21.6,1.8,.86,0,-o),g(0,.078,1.79,21.58,.036,.04,11577242);for(let T=0;T<23;T++)g(-9.9+T*.9,.057,1.805,.008,.106,.005,6511703);for(let T=0;T<3;T++){T<2?d(T===0?-9.9:9.9,-5,T===0?-o:o):d(0,-9.9,s);const L=T===2?20:10,C=T===2?6:3;g(0,1.995,0,L,3.99,.196,11511454),x(0,1.605,-.103,L,3.05,.014,14208443,1.16);for(let R=0;R<C;R++)y(m.steel,(R-(C-1)/2)*L/C,2,.1,L/C,4,.98,0,0,"outside");g(0,.17,.107,L,.32,.044,9602681),b(0,3.946,.128,L,.09,.092,9209989);for(const R of[-L*.42,L*.432]){h(R,1.985,.191,.047,3.97,11051415,1,"coat");for(let B=0;B<4;B++)h(R,.26+B*1.04,.191,.057,.038,10853775)}}d(),g(0,3.565,-4.93,20.17,.915,10.31,8421756),b(0,4.02,-4.92,20.29,.074,10.43,10920350),y(m.ceiling,0,3.106,-5,19.84,10.02,.83,0,o);for(const T of[-1,1])g(T*9.18,1.62,.018,1.632,3.18,.18,12367269),y(m.steel,T*9.18,1.614,.111,1.63,3.03,1.25,0,0,"outside"),b(T*8.408,1.59,.115,.092,3.14,.091,10263444);for(let T=0;T<10;T++)for(let L=0;L<5;L++){const C=-9+T*2,R=-1-L*2;x(C,3.071,R,.261,.065,1.62,14999768,1.1),A(C,3.021,R,.221,.042,1.54,L%2===0?16773070:16775146,4.71+.91*r()),x(C,2.999,R,.009,.006,1.54,13024428,1.5);for(const B of[-1,1])x(C,3.02,R+B*.783,.25,.049,.032,12630701)}for(const T of[-6,0,6])for(const L of[-2,-6]){x(T,3.072,L,.834,.06,.83,15196888),x(T,3.035,L,.766,.018,.77,7697516),x(T,3.022,L,.63,.022,.625,15394522);for(let C=-6;C<=6;C++)x(T+C*.038,3.007,L,.016,.012,.48,12433322)}g(0,3.248,.521,20.55,.225,1.47,12433582),x(0,3.128,.661,20.53,.013,1.18,14602936,1.48);for(let T=-5;T<=5;T++){const L=T*1.89;x(L,3.113,.684,1.18,.029,.166,11972006),A(L,3.085,.684,1.114,.035,.143,16772555,3.9),T%2===0&&e(L,3.055,.721,16766115,1.34,.12)}g(0,3.78,1.111,20.62,1.048,.252,2246011);const F=5.788;y(m.fascia,0,3.78,1.24,F,1.005,2.62);for(const T of[-1,1]){d();const L=(20.57-F)/2;y(m.end,T*(L+F)/2,3.78,1.24,L,1.005,2.62),d(T*10.218,-4.433,T*o),g(0,3.78,0,11.32,1.05,.184,2312577),y(m.end,0,3.78,.095,11.32,1.005,1.72),b(0,4.286,0,11.34,.069,.223,11250604),b(0,3.269,0,11.34,.058,.216,10461863);for(let C=1;C<6;C++)b(-5.656+C*1.886,3.777,.098,.014,1.014,.012,6978440)}d();for(const T of[3.266,4.292])b(0,T,1.112,20.68,.059,.326,11118504);for(const T of[-1,1])for(let L=0;L<5;L++)b(T*(F*.5+1.847*L),3.773,1.244,.014,1.016,.015,9675951);for(const T of[-1,1]){E(T*4.688,1.68,.001,7.451,2.935);for(let L=0;L<=5;L++){const C=T*(.96+1.49*L);b(C,1.657,0,.064,3.031,.116,l),b(C+.021,1.657,.061,.009,3.016,.008,14275267),b(C-.036,1.657,.03,.012,3.016,.053,c)}for(const L of[.208,2.61,3.044])b(T*4.688,L,0,7.495,.076,.125,l);g(T*4.688,.15,0,7.5,.072,.14,9864569);for(let L=0;L<4;L++){const C=T*(3.195+1.49*L);A(C,1.06,.025,1.42,.024,.005,1730995,.95),A(C,1.035,.026,1.42,.008,.005,15553567,.9)}}for(const[T,L,C]of[[-6.174,1.72,1],[-3.19,1.65,2],[3.19,1.65,0],[7.663,1.81,2]]){y(m.posters[C],T,L,.029,.54,.761,1.08);for(const R of[-1,1])A(T+R*.219,L+.356,.03,.067,.027,.009,16771250,.7)}y(_.bank,-6.2,2.797,.022,1.108,.262,1.73),y(_.hours,6.655,2.779,.023,1.853,.309,1.69),y(_.free,-2.972,2.774,.023,.791,.182,1.39),E(0,2.831,0,1.936,.467),b(0,2.547,.012,2.162,.172,.167,6712693),b(0,2.449,.027,2.054,.033,.09,c),y(_.entry,0,2.548,.099,.756,.15,1.3),v(0,2.677,.126,.245,.073,.095,c,.019),b(0,.121,0,2.036,.021,.182,11184549),x(0,.117,-.855,2.05,.011,1.13,3754583,.62);for(let T=0;T<28;T++)x(0,.123,-.339-T*.038,1.984,.004,.011,6054242,.45);const P=[];for(const T of[-1,1]){const L=new $e;L.name="自動ドア",u.add(L);const C=cl(L,S);C.pic(null,0,1.32,.107,.954,2.269,1,0,0,"glass",10468818);for(const R of[-1,1])C.box(R*.461,1.297,.113,.04,2.335,.061,7370114,1,"metal");for(const R of[.192,2.366])C.box(0,R,.108,.961,.121,.087,l,1,"metal");C.box(0,1.073,.116,.9,.064,.014,1270974,1.31),C.box(0,1.039,.116,.9,.019,.014,15623709,1.41),C.pic(_.auto,0,1.315,.125,.267,.068,1.28),C.pic(_.pay,T*.167,.649,.124,.396,.112,1.1),C.pack(),L.position.x=.48*T,P.push(L)}d();for(const[T,L]of[-9.238,-8.113].entries()){d(L,.561),t(L,.579,1.054,.936),w(0,0,1.05,.86);const C=T?13901844:15330541;x(0,.197,0,.913,.147,.706,2436147),v(0,1.143,0,1.067,1.817,.833,C,.048,1.24,"coat"),v(0,1.127,.422,1.013,1.725,.042,C,.013,1.18,"inside"),x(0,1.535,.45,.949,.827,.041,3422010,1.1),A(0,1.535,.475,.912,.795,.013,13692409,1.94);for(let R=0;R<3;R++){const B=1.19+R*.259;A(0,B,.5,.916,.065,.055,R===0?16770491:12774908,2.41);for(let z=0;z<10;z++){const G=(z-4.5)*.088,J=.148+r()*.028,Z=24+(T*13+R*7+Math.floor(z*.665))%24;x(G,B+.032+J/2,.499,.063,J,.039,10791842),y(m.goods[Z],G,B+.032+J/2,.519,.065,J,2.264),x(G,B+.037+J,.502,.028,.019,.027,15130310,1.29),v(G,B-.011,.537,.059,.024,.016,4474443,.006,1,"inside"),A(G,B-.009,.548,.037,.009,.005,R===0?16726552:1190897,1.71)}y(m.price,0,B+.023,.53,.874,.023,1.29)}E(0,1.536,.557,.943,.812);for(const R of[-.466,.466])b(R,1.536,.503,.022,.831,.101,10922921);A(0,1.949,.524,.914,.013,.047,15989247,3.7),y(T?_.cola:_.water,-.16,.871,.45,.563,.17,1.91),v(.302,.884,.477,.276,.372,.079,3356734,.016,1,"inside"),y(m.pos,.302,.966,.518,.225,.131,1.592),A(.264,.843,.518,.101,.036,.023,6866717,1.34),h(.37,.813,.517,.039,.033,12304060,1,"metal",o),b(.295,.747,.519,.163,.011,.015,13353657),v(-.087,.526,.456,.715,.201,.071,c,.025,1,"inside"),v(-.087,.54,.49,.651,.123,.013,3422788,.005,1,"inside"),x(-.087,.596,.498,.596,.007,.006,8554898);for(let R=0;R<5;R++)x(0,.291+R*.018,.445,.851,.007,.005,2171692);e(L,1.551,1.174,11854335,1.79,.13)}for(let T=0;T<3;T++){const L=8.629+T*.489;d(L,.565),w(0,0,.476,.554),v(0,.528,0,.469,.814,.521,14341578,.027,1.07,"coat"),v(0,1.008,0,.488,.244,.541,11974315,.043,1.23,"coat"),h(0,1.007,.275,.088,.029,2237994,.67,"inside",o),y([_.paper,_.bottle,_.pet][T],0,.792,.263,.405,.089,.963),g(0,.204,.251,.453,.048,.048,7104867)}t(9.119,.579,1.491,.557),d();for(let T=0;T<3;T++){const L=-1.36-1.27*T;d(10.421,L,o);for(const C of[-.339,.339])g(C,.06,0,.124,.12,.646,8551796);for(let C=0;C<2;C++){const R=.52+C*.812;v(0,R,0,1.089,.782,.514,12039592,.025),y(m.grille,-.145,R,.26,.705,.705,1,0,0,"outside"),g(.327,R,.259,.015,.746,.009,6313547),y(_.water,.398,R+.275,.262,.196,.045,.415);for(let B=0;B<4;B++)b(.414,R-.16+B*.017,.264,.118,.006,.011,5791073)}h(.58,.906,-.129,.039,1.788,12564388,1,"coat"),t(10.388,L,.791,1.208)}d(-12.4,8.8,.36),t(-12.4,8.8,.673,.67),v(0,.17,0,.618,.34,.618,10131081,.032),b(0,.366,0,.416,.047,.413,6645096);for(const T of[-.152,.152])for(const L of[-.153,.153])h(T,.401,L,.024,.071,10855844);h(0,2.812,0,.152,4.95,9542056),h(0,.806,0,.174,.863,4541268,1,"coat");for(const T of[1.215,2.644,3.036,3.764])h(0,T,0,.164,.046,13749708);g(0,5.644,0,2.414,1.907,.319,11710629);for(const T of[-1,1])y(m.pole,0,5.644,T*.161,2.338,1.834,2.14,T<0?s:0),b(T*1.193,5.644,0,.036,1.925,.338,10066845);for(const[T,L,C,R]of[[_.hours,4.361,2.19,.464],[_.bank,3.808,1.506,.45],[_.parking,3.265,1.506,.443]])b(0,L,0,C+.063,R+.056,.386,9015185),y(T,0,L,.196,C,R,1.83),y(T,0,L,-.196,C,R,1.83,s);e(-12.23,5.641,9.163,3245823,4.1,.114);const D=[],U=new Ee({map:m.map,side:Te,vertexColors:!0});for(const[T,L,C,R]of[[-7.39,1.48,.11,1],[-2.68,1.461,-.16,2],[2.694,1.453,.29,0],[7.773,1.471,-.12,1]]){d(T,L,C),t(T,L,.388,.371),w(0,0,.328,.331),v(0,.183,0,.364,.137,.358,13223340,.044),h(0,.252,0,.069,.163,9277579,1,"coat"),h(0,1.489,0,.014,2.349,15854041,1,"coat"),h(0,2.657,0,.03,.056,15522713),g(.308,2.593,0,.676,.018,.018,14933961);for(let q=0;q<5;q++)g(.025,2.436-q*.393,0,.082,.041,.019,15195339);for(let q=0;q<3;q++)g(.116+q*.212,2.566,0,.035,.067,.012,15195339);const B=new He(.548,1.797,14,17),z=B.attributes.position,G=B.attributes.uv,J=m.flags[R],Z=[];for(let q=0;q<z.count;q++){const V=G.getY(q),X=G.getX(q);G.setXY(q,J[0]+(J[2]-J[0])*X,J[1]+(J[3]-J[1])*V);const j=.917+.095*Math.sin(X*17+V*3+T)-.18*(1-V);Z.push(j,j*.923,j*.841)}B.setAttribute("color",new Vt(Z,3));const Y=new ue(B,U);Y.name="のぼり",u.add(Y),Y.rotation.y=C,Y.position.set(T+.323*Math.cos(C),1.632,L-.323*Math.sin(C)),D.push({a:z,seed:T,rest:z.array.slice()})}M();let O=null,I=0;return function(L,C){const R=O===null?.05:Math.min(.14,Math.max(.001,L-O));O=L;const B=Math.abs(C.position.x)<1.63&&Math.abs(C.position.z)<2.23;I=ir.clamp(I+R*(B?2.9:-1.45),0,1);const z=.48+.958*I*I*(3-2*I);P[0].position.x=-z,P[1].position.x=z;for(const{a:G,seed:J,rest:Z}of D){for(let Y=0;Y<G.count;Y++){const q=Z[3*Y],V=Z[3*Y+1],X=q+.274,j=X*(.908-V),$=L*2.76+J+X*14-V*2.27;G.setXYZ(Y,q-.015*j,V+.013*j*Math.cos($),j*(.068*Math.sin($)+.038*Math.sin($*1.78)))}G.needsUpdate=!0}}}const Ge=Math.PI,mi=2*Ge,Vi=(i,t,e)=>new K(i,t,e),de=4277066,re=11449522,fe=1185049,Se=2369323,Wm=14935258,br=15034145,ne=7830656,Un=(i,t)=>new qt(i).multiplyScalar(t);function Xm(i,t,e){const n=new Map,r=new Map,s=new Ne({roughness:.81,metalness:.04}),o=new Ne({metalness:.79,roughness:.23}),a=new Ne({metalness:.41,roughness:.42}),l=new Ne({metalness:.32,roughness:.21}),c=new Ne({color:13821678,metalness:.57,roughness:.09,opacity:.6,transparent:!0,depthWrite:!1,envMapIntensity:1.15}),u=new Ee,f=new qt,p=Vi(),m=new Yt,_=new Qt;let S=new Qt;function x(O,I,T,L,C){const R=S;S=R.clone().multiply(new Qt().makeRotationY(L).setPosition(O,I,T)),C(),S=R}function d(O,I){return r.has(O)||r.set(O,I()),r.get(O)}function y(O,I,T,L=0,C=0,R=0,B=null,z=1,G=1,J=1){n.has(I)||n.set(I,{pos:[],nor:[],col:[],uv:[],idx:[]});const Z=n.get(I),Y=Z.pos.length/3;_.identity(),B&&(B.isQuaternion?_.makeRotationFromQuaternion(B):_.makeRotationFromEuler(new We(...B))),_.scale(p.set(z,G,J)).setPosition(L,C,R).premultiply(S),m.getNormalMatrix(_),f.set(T);const{position:q,normal:V,uv:X,shade:j}=O.attributes,$=O.index?.array;for(let Q=0;Q<q.count;Q++){p.fromBufferAttribute(q,Q).applyMatrix4(_),Z.pos.push(p.x,p.y,p.z),p.fromBufferAttribute(V,Q).applyNormalMatrix(m),Z.nor.push(p.x,p.y,p.z);const k=j?.getX(Q)??1;Z.col.push(f.r*k,f.g*k,f.b*k),I.map&&Z.uv.push(X.getX(Q),X.getY(Q))}for(let Q=0;Q<($?.length??q.count);Q++)Z.idx.push(Y+($?$[Q]:Q))}function M(){const O=new $e;O.name="街道・車輌・架線";let I=0;for(const[T,L]of n){const C=new pe;for(const[B,z]of[["position",L.pos],["normal",L.nor],["color",L.col],["uv",L.uv]])z.length&&C.setAttribute(B,new Vt(z,B==="uv"?2:3));C.setIndex(L.idx),T.vertexColors=!0;const R=new ue(C,T);R.name="街道 "+ ++I,R.receiveShadow=!T.transparent,R.castShadow=!T.transparent&&!T.isMeshBasicMaterial,O.add(R)}i.add(O),n.clear(),r.clear()}function h(O,I,T,L,C,R,B,z,G=0,J=null){G<.012?y(d("cube",()=>new Tn),O,I,T,L,C,J,R,B,z):y(d("box_"+[R,B,z,G],()=>new fr(R,B,z,G>.069?2:1,G)),O,I,T,L,C,J)}function v(O,I,T,L,C,R=C,B=8){const z=Vi(...L).sub(Vi(...T)),G=z.length();if(G<1e-5)return;const J=z.clone().multiplyScalar(.5).add(Vi(...T)),Z=new Sn().setFromUnitVectors(Vi(0,1,0),z.normalize()),Y=C<.025&&G>3*C;C<.014&&(B=Math.min(5,B)),y(d("cyl_"+[B,R/C,Y],()=>new Mi(R/C,1,1,B,1,Y)),O,I,...J,Z,C,G,C)}function g(O,I,T,L,C,R,B,z=null,G=24,J=4){y(d("ring_"+[R,B,G,J],()=>new Xa(R,B,J,G)),O,I,T,L,C,z)}function b(O,I,T,L,C,R,B,z,G=null){const J=R>.26?32:R>.1?14:R>.04?10:6;y(d("bulb"+J,()=>new cr(1,J,Math.max(4,J/2))),O,I,T,L,C,G,R,B,z)}function A(O,I,T,L,C=12,R=5){y(new qa(new Jl(T.map(B=>Vi(...B))),C,L,R,!1),O,I)}function E(O,I){const T=new pe,L=O.flat(2),C=[],R=O[0].length;for(let B=0;B<O.length-1;B++)for(let z=0;z<R-1;z++){const G=B*R+z,J=G+R;C.push(G,J,G+1,G+1,J,J+1)}return T.setAttribute("position",new Vt(L,3)),I&&T.setAttribute("shade",new Vt(I,1)),T.setIndex(C),T.computeVertexNormals(),T}function w(O,I,T,L=!1){const C=document.createElement("canvas");C.width=O,C.height=I,T(C.getContext("2d"),O,I);const R=new hn(C);return R.colorSpace=Me,R.anisotropy=4,L?new Ee({map:R}):new Ne({map:R,roughness:.4,emissiveMap:R,emissive:16777215,emissiveIntensity:.23,alphaTest:.45})}const F=w(128,128,O=>{const I=O.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"#000000e0"),I.addColorStop(.48,"#000000b4"),I.addColorStop(1,"#00000000"),O.fillStyle=I,O.fillRect(0,0,128,128)},!0);F.transparent=!0,F.depthWrite=!1;function P(O,I,T,L){y(d("shadow",()=>new He),F,16777215,O,.009,I,[-Ge/2,0,0],T,L,1)}function D(O,I,T,L,C,R,B,z=0){y(d("label",()=>new He),O,I,T,L,C,[0,z,0],R,B,1)}function U(O,I,T,L,C,R){p.set(O,I,T).applyMatrix4(S),e(p.x,p.y,p.z,L,C,R)}return{local:x,add:y,finish:M,box:h,rod:v,ring:g,oval:b,cord:A,surface:E,printed:w,disc:D,shadow:P,halo:U,block:t,flat:s,chrome:o,metal:a,paint:l,windowGlass:c,emit:u}}function ll(i,t,e,n,r,s=78){const o=[];for(let a=0;a<4;a++){const l=a===0||a===3?t-r:-t+r,c=a<2?n-r:e+r;for(let p=0;p<=6;p++){const m=(a+p/6)*Ge/2;o.push([l+r*Math.cos(m),i,c+r*Math.sin(m)])}const u=a%2===1,f=u?s:4;for(let p=1;p<f;p++){const m=a<2?1-p/f:p/f;o.push(u?[a===1?-t:t,i,e+r+(n-e-2*r)*m]:[(2*m-1)*(t-r),i,a===0?n:e])}}return o.push(o[0]),o}function fl(i,t,e,n){const{add:r,local:s,block:o,box:a,rod:l,ring:c,oval:u,cord:f,surface:p,disc:m,printed:_,shadow:S,halo:x,flat:d,chrome:y,metal:M,paint:h,windowGlass:v,emit:g}=i,b=n?9313060:15000019,A=n?2829620:b,E=n?1.783:1.625,w=E-.111,F=1.15;o(t,e,1.57,3.43),s(t,0,e,n?Ge:0,()=>{S(0,0,2.7,5.25);for(let C=-1;C<2;C++)S(0,C*.98,2.02,2.38);a(d,fe,0,.273,0,1.15,.21,3.1),a(d,de,0,.485,0,1.07,.33,2.91);const P=(C,R,B)=>r(p(B.map(z=>ll(...z,6))),C,R),D=[[.173,.683,-1.63,1.613,.235,.4],[.202,.722,-1.677,1.673,.195,.72],[.25,.731,-1.688,1.691,.184,.91],[.445,.741,-1.69,1.69,.175,.95],[.476,.741,-1.685,1.682,.174,.95],[.488,.734,-1.677,1.669,.181,.8],[.5,.733,-1.673,1.663,.184,.94],[.732,.733,-1.666,1.639,.19,1],[.815,.729,-1.66,1.571,.199,1],[.862,.718,-1.65,1.439,.188,1],[.915,.709,-1.64,1.213,.19,1],[.945,.696,-1.628,1.12,.19,1]],U=[],O=D.map(([C,R,B,z,G,J])=>ll(C,R,B,z,G).map(([Z,Y,q])=>{const V=Math.abs(Math.abs(q)-F);let X=V<.329?Math.sqrt(.329**2-V**2):0;const j=V<.329?.281+X:.173,$=V<.375?.008:0;return Y<.72&&(Y=j+(Y-.173)/(.72-.173)*(.72-j)),U.push(J*(Y<.22?.83:1)),[Z+Math.sign(Z)*$,Y,q]}));r(p(O,U),h,b),a(d,Se,0,.891,-.14,1.34,.098,2.84,.04),a(h,b,0,.893,1.079,1.315,.095,.41,.044,[-.09,0,0]),P(h,A,[[.939,.697,-1.627,1.119,.19],[.974,.689,-1.615,1.081,.194]]),P(M,fe,[[.973,.691,-1.616,1.082,.194],[1.001,.683,-1.607,1.056,.19]]);const I=-1.467,T=n?.723:.639;P(v,4544104,[[1,.683,-1.607,1.056,.19],[w,.619,I,T,.17]]),P(M,fe,[[w-.006,.621,I-.002,T+.004,.17],[w+.021,.618,I+.006,T-.008,.174]]),P(h,A,[[w+.017,.621,I+.003,T-.005,.174],[w+.05,.614,I+.014,T-.034,.178],[w+.088,.551,I+.055,T-.09,.192],[E,.404,I+.151,T-.209,.21]]),a(h,A,0,E-.016,(I+T)/2-.026,.864,.032,T-I-.315,.015);for(const C of[-1,1]){for(const R of[.139,-.866]){const B=.34*C;a(d,2697514,B,.669,R+.12,.493,.2,.49,.084),a(d,3157809,B,.904,R-.08,.501,.582,.153,.065,[-.143,0,0]);for(const z of[-1,1])l(y,ne,[B+z*.064,1.13,R-.111],[B+z*.064,1.257,R-.13],.009);a(d,2697514,B,1.282,R-.125,.246,.187,.114,.047);for(const z of[-1,1])a(d,2434345,B+z*.199,.92,R-.039,.085,.441,.147,.038,[-.134,0,0])}a(d,Se,.63*C,.709,-.16,.081,.45,2.29,.026),a(d,de,.586*C,.765,-.096,.085,.046,.213,.016)}a(d,Se,0,.891,.874,1.25,.16,.334,.052),a(d,de,-.325,.978,.82,.344,.113,.18,.054),l(d,Se,[-.33,.857,.848],[-.33,.988,.604],.037),c(d,fe,-.33,.988,.604,.155,.017,[.346,0,0]),a(d,Se,-.33,1,.604,.27,.04,.055,.015),a(y,ne,0,w-.082,T-.18,.215,.065,.025,.01),l(d,Se,[0,w-.082,T-.18],[0,w+.04,T-.168],.012);for(const C of[-1,1]){const R=C,B=(z,G,J,Z,Y,q,V)=>l(z,G,[R*J,.98,Z],[R*Y,w+.037,q],V,V*.93,10);B(M,fe,.602,1.024,.548,T-.024,.047),B(h,A,.628,1.004,.566,T-.03,.037),B(M,fe,.679,-.131,.618,-.199,.047),B(M,Se,.678,-.069,.618,-.141,.027),B(M,fe,.679,-.995,.618,-.995,.036),B(M,fe,.658,-1.485,.61,I+.099,.073),B(h,A,.644,-1.534,.584,I+.047,.074),B(h,A,.582,-1.574,.552,I+.021,.054),l(h,A,[R*.586,w+.063,I+.178],[R*.586,w+.063,T-.194],.017),a(y,re,R*.692,.977,-.277,.016,.018,2.245,.005);for(const z of[-1.007,-.105,.828]){const G=z===.828?.744:z===-1.007?-.75:z;f(M,de,[[R*.694,.973,z],[R*.729,.819,z],[R*.737,.531,G],[R*.742,.246,G]],.004,9)}for(const z of[-.004,-.843])u(d,de,R*.739,.816,z,.011,.036,.089),a(y,re,R*.754,.824,z,.032,.031,.152,.014);a(d,Se,R*.745,.778,-1.23,.008,.016,.531),a(h,b,R*.735,.21,0,.042,.074,1.6,.013),a(y,ne,R*.757,.219,0,.008,.013,1.58),u(d,fe,R*.69,1.017,.841,.033,.067,.091),l(d,Se,[R*.662,.987,.848],[R*.847,1.09,.813],.024,.03),u(h,b,R*.846,1.09,.816,.126,.069,.065,[0,R*.22,0]),u(M,fe,R*.846,1.09,.777,.116,.061,.034,[0,R*.22,0]),u(y,re,R*.846,1.09,.761,.107,.054,.028,[0,R*.22,0]);for(const z of[-F,F]){const G=[[R*.738,.182,z+.335],[R*.744,.278,z+.335]];for(let Z=1;Z<=14;Z++){const Y=Ge*Z/14;G.push([R*.744,.28+.335*Math.sin(Y),z+.335*Math.cos(Y)])}G.push([R*.738,.182,z-.335]),f(d,Se,G,.011,22),f(h,b,G.map(([Z,Y,q])=>[Z,Y+.012,q]),.007,22),S(R*.632,z,.41,.59);const J=qm();r(J,d,1645341,R*.635,.281,z,[0,0,Ge/2]),l(M,3356217,[R*.601,.281,z],[R*.713,.281,z],.179,.179,24),c(y,re,R*.716,.281,z,.177,.011,[0,Ge/2,0],28),c(d,Se,R*.72,.281,z,.218,.004,[0,Ge/2,0],28);for(let Z=0;Z<9;Z++){const Y=mi*Z/9;a(y,n?ne:re,R*.723,.281+.11*Math.cos(Y),z+.11*Math.sin(Y),.018,.133,.033,0,[Y,0,0])}l(y,re,[R*.705,.281,z],[R*.738,.281,z],.068,.056,14);for(let Z=0;Z<4;Z++){const Y=mi*Z/4;u(M,de,R*.738,.281+.045*Math.cos(Y),z+.045*Math.sin(Y),.006,.008,.008)}}}const L=_(512,256,(C,R,B)=>{C.fillStyle="#fac435",C.fillRect(0,0,R,B),C.fillStyle="#161f20",C.textAlign="center",C.font='bold 63px "Yu Gothic","MS Gothic",sans-serif',C.fillText(n?"富士山 ５８２":"山 梨 ５８０",R/2,72),C.font="bold 143px Arial",C.fillText(n?"43-18":"87-55",R*.576,209),C.font='bold 70px "Yu Gothic",sans-serif',C.fillText(n?"ま":"ぬ",52,195);for(const z of[48,464])C.beginPath(),C.arc(z,30,11,0,mi),C.fillStyle="#706e5d",C.fill()});for(const C of[-1,1]){const R=C>0?1.706:-1.699,B=C>0?.38:.616;a(d,1843233,0,B,R,.356,.19,.022,.01),m(L,16777215,0,B,R+C*.013,.327,.164,C>0?0:Ge);for(const z of[-.089,.089])a(y,re,z,B+.093,R+C*.015,.025,.011,.021)}a(M,fe,0,.339,1.68,.962,.212,.047,.021);for(let C=0;C<5;C++)a(M,de,0,.27+C*.033,1.71,.847,.011,.009);a(y,re,0,.485,1.68,1.058,.024,.029,.01),a(M,fe,0,.658,1.653,.62,.132,.056,.024);for(let C=0;C<3;C++)a(y,re,0,.621+C*.039,1.685,.583,.016,.019,.006);u(M,de,0,.661,1.69,.063,.045,.012),c(y,re,0,.661,1.701,.034,.007),l(y,re,[-.027,.675,1.704],[.026,.653,1.704],.005);for(const C of[-1,1]){const R=C*.49,B=1.645;u(d,fe,R,.699,B,.152,.141,.048),c(y,re,R,.7,B+.026,.127,.013,null,28),u(y,13687517,R,.7,B+.027,.113,.112,.027),c(g,Un(16772556,2.6),R,.7,B+.046,.096,.009,null,28),u(g,Un(16774372,5.7),R,.7,B+.059,.067,.058,.011);for(let G=-2;G<=2;G++)a(g,Un(16774888,3.2),R,.7+G*.016,1.718,.129,.004,.004);u(M,14053920,C*.647,.688,1.591,.036,.064,.027,[0,C*.39,0]),x(R,.7,1.752,16772304,1.13,.47),x(R,.7,1.746,16775392,.43,.7),u(d,fe,C*.592,.354,1.672,.088,.08,.021),c(y,ne,C*.592,.354,1.683,.057,.008,null,16),u(y,re,C*.592,.354,1.692,.043,.043,.015),u(g,Un(15984326,1.6),C*.592,.354,1.71,.037,.027,.006),f(M,Se,[[C*.38,.966,1.129],[C*.127,1.008,1.064],[C*.036,1.034,1.044]],.008,7),l(d,fe,[C*.48,1.042,1.038],[C*.025,1.018,1.056],.009);const z=C*.59;a(d,fe,z,.88,-1.626,.146,.421,.112,.044),a(h,7998220,z,.886,-1.667,.119,.397,.05,.022),a(y,re,z,.839,-1.69,.105,.068,.012,.004),a(M,14186778,z,.77,-1.689,.096,.046,.017,.004),a(g,Un(16717582,3.4),z,.977,-1.698,.097,.167,.017,.007);for(let G=0;G<5;G++)a(g,Un(16741200,3.1),z,.911+G*.032,-1.708,.089,.008,.005);if(a(g,Un(16721174,2.1),z,.714,-1.695,.091,.036,.015,.006),n){const G=[[z,1.019,-1.662],[z,1.137,-1.609],[C*.559,w-.036,-1.473]];f(M,fe,G,.055,9,10),f(h,7998734,G.map(([J,Z,Y])=>[J,Z,Y-.018]),.048,9,10),f(g,Un(16715785,2.7),G.map(([J,Z,Y])=>[J,Z,Y-.061]),.014,9,7)}x(z,.975,-1.751,16721424,.914,.48),x(z,.971,-1.755,16726301,.386,.49),a(h,10359825,C*.551,.348,-1.691,.132,.039,.017,.007),f(M,de,[[C*.526,.948,-1.64],[C*.541,.751,-1.666],[C*.533,.501,-1.677],[C*.407,.469,-1.689]],.005,7)}a(y,re,0,.765,-1.668,1.014,.035,.033,.008),a(d,fe,0,.734,-1.672,.235,.03,.03,.009),u(y,re,0,.864,-1.661,.049,.039,.012);for(let C=0;C<9;C++){const R=.088+C*.093;l(d,4339765,[-.477,1+R*(w-1),-1.61+.141*R],[.477,1+R*(w-1),-1.61+.141*R],.00125,.00125,4)}a(h,A,0,w+.047,-1.405,1.101,.052,.211,.024),a(h,6950929,0,w+.041,-1.513,.32,.026,.012,.005),l(d,fe,[.22,.942,-1.646],[-.105,1.064,-1.629],.009),l(d,fe,[.115,1.052,-1.634],[-.419,1.066,-1.632],.011),l(y,ne,[.415,.17,-1.27],[.415,.158,-1.648],.044,.043,12),l(d,fe,[.415,.159,-1.64],[.415,.158,-1.653],.035,.035,12),l(d,Se,[.353,E-.004,-1.068],[.353,E+.193,-1.246],.009,.004)})}let Ao;function qm(){if(!Ao){const i=[[.167,-.058],[.179,-.079],[.233,-.086],[.276,-.069],[.282,-.052],[.282,-.012],[.273,0],[.282,.012],[.282,.052],[.276,.069],[.233,.086],[.179,.079],[.167,.058],[.167,-.058]];Ao=new Wa(i.map(t=>new Mt(...t)),26)}return Ao}function Ym(i){const{add:t,shadow:e,rod:n,box:r,flat:s,metal:o,surface:a}=i;for(let l=-4;l<=4;l++)if(l)for(const c of[-1,1]){const u=l*2.7+c*.635,f=3.21,p=[],m=[];for(const[S,x,d,y]of[[.001,.287,.092,.47],[.023,.287,.092,.72],[.087,.273,.064,.94],[.112,.249,.04,1]]){p.push([[x+u,S,d+f],[-x+u,S,d+f],[-x+u,S,f-d],[x+u,S,f-d],[x+u,S,d+f]]);for(let M=0;M<5;M++)m.push(y*(.89+.09*Math.sin(M+c+l)))}const _=a(p,m).toNonIndexed();_.computeVertexNormals(),t(_,s,12171699),r(s,12303541,u,.108,f,.498,.008,.08);for(const S of[-1,1])n(o,6052951,[u+S*.177,.112,f],[u+S*.177,.114,f],.019),n(s,8881531,[u+S*.177,.114,f],[u+S*.177,.118,f],.012),r(s,14266952,u+S*.186,.072,f+.075,.066,.023,.005,0,[-.391,0,0]);e(u,f,.914,.352)}}function jm(i){const{local:t,add:e,block:n,box:r,rod:s,ring:o,cord:a,printed:l,disc:c,shadow:u,halo:f,flat:p,metal:m,emit:_}=i,S=l(192,384,d=>{d.fillStyle="#eeeeeb",d.fillRect(0,0,192,384),d.fillStyle="#17568b",d.fillRect(4,4,184,376),d.fillStyle="#efefdf",d.textAlign="center",d.font='bold 41px "Yu Gothic",sans-serif',d.fillText("船 津",96,60),d.fillRect(18,85,156,3),d.font="bold 76px Arial",d.fillText("31",96,168),d.font="bold 60px Arial",d.fillText("146",96,248),d.fillRect(18,273,156,3),d.font='bold 36px "Yu Gothic",sans-serif',d.fillText("東 電",96,342)});function x(d,y,M,h){Math.abs(d)<27&&n(d,y,.42,.42),t(d,0,y,h<0?Ge:0,()=>{const v=A=>.184-A*.008,g=new Mi(v(11.15),v(0),11.15,M?12:7,M?29:1),b=[];for(let A=0;A<g.attributes.position.count;A++){const E=g.attributes.position,w=E.getY(A)+5.575,F=Math.atan2(E.getZ(A),E.getX(A));b.push(.817+.104*Math.cos(F*3+.06*w)+.052*Math.cos(F*7+.69*w)+.077*Math.sin(A*55.6)-.4*Math.exp(-1.7*w))}g.setAttribute("shade",new Vt(b,1)),e(g,p,9144446,0,5.575,0),r(m,de,0,10.51,0,.129,.099,2.017),r(m,de,0,9.47,.093,.099,.089,1.55),r(m,de,0,7.36,0,.085,.072,1.17);for(const A of[-.916,0,.916]){s(m,ne,[0,10.555,A],[0,10.93,A],.024);for(let E=0;E<(M?4:1);E++)s(p,11251368,[0,10.641+.069*E,A],[0,10.692+.069*E,A],.084,.06)}if(M){u(0,0,.981,.851);for(const A of[.156,1.15,1.938,3.98,5.42,6.77,7.39,8.171,8.719,9.364,10.413,11.13])s(m,A<.35?5655615:de,[0,A-.024,0],[0,A+.024,0],v(A)+.012,v(A)+.012,14);s(p,2698023,[0,.241,0],[0,1.134,0],.193,.186,16);for(let A=0;A<5;A++)s(p,14003256,[0,.294+A*.164,0],[0,.372+A*.164,0],.194,.194,16);for(let A=0;A<15;A++){const E=A%2?.292:-.292,w=2.3+.352*A;s(m,ne,[0,w,0],[E,w,0],.012),s(m,ne,[E,w-.012,0],[E,w+.041,0],.012)}s(p,de,[.138,.134,.085],[.138,7.117,.085],.026),s(p,6644567,[-.138,.086,-.092],[-.138,7.2,-.092],.019);for(const A of[1.328,1.714])s(m,re,[0,A-.009,0],[0,A+.009,0],v(A)+.003,v(A)+.003,14),r(m,Se,.009,A,.172,.171,.015,.035);c(S,16777215,0,1.522,.19,.202,.423);for(const A of[-1,1]){s(m,ne,[0,9.79,0],[0,10.482,A*.725],.028),s(m,ne,[0,8.728,0],[0,9.424,A*.602],.025),s(m,ne,[0,9.482,A*.638],[0,9.714,A*.638],.021);for(let F=0;F<3;F++)s(p,11449002,[0,9.511+F*.061,A*.638],[0,9.548+F*.061,A*.638],.062,.041);r(m,de,A*.378,8.058,0,.803,.071,.12),s(m,de,[0,7.449,0],[A*.596,8.058,0],.027);const E=A*.466,w=A*.149;r(m,de,E,8.099,w,.198,.121,.435),s(m,8750977,[E,8.138,w],[E,8.985,w],.261,.275,16);for(const F of[8.143,8.201,8.75,8.932,8.992]){const P=F>8.89?.294:.277;s(m,5330256,[E,F,w],[E,F+.03,w],P,P,16)}for(const F of[-.157,.108]){const P=w+F;s(p,Se,[E,9.024,P],[E,9.271,P],.041,.034);for(let D=0;D<3;D++)s(p,4469806,[E,9.057+D*.058,P],[E,9.093+D*.058,P],.066,.059);a(p,2368035,[[E,9.258,P],[E+.089,9.579,P],[A*.18,9.89,A*.47],[.04,9.721,A*.638]],.012,8)}a(p,1513498,[[E,8.43,w+.237],[E+.084*A,8.19,w+.362],[E*.8,7.79,.33],[E*.39,7.421,.384],[0,7.43,.416]],.017,10),a(p,1842717,[[0,10.93,A*.916],[A*.103,10.279,A*.991],[A*.217,9.916,A*.784],[.058,9.713,A*.638]],.012,8)}r(p,Se,.214,7.179,.231,.23,.315,.371,.02);for(const A of[-.421,.415]){r(m,de,0,7.406,A,.273,.121,.12,.01),r(p,2171172,.276,6.875,A,.48,.098,.114,.013),s(m,de,[0,6.778,0],[0,6.9,A],.026);for(let E=0;E<2;E++)o(p,Se,.47,6.958,A+E*.032,.233,.015,null,19,4);a(p,fe,[[.147,7.423,A],[.591,7.326,A],[.778,6.937,A],[.566,6.849,A],[.32,6.871,A]],.012)}h>0&&(s(m,ne,[0,5.558,.09],[0,6.248,1.022],.033),a(m,re,[[0,5.341,.154],[0,5.862,.229],[0,6.236,.581],[0,6.391,1.129]],.051,9,8),r(m,7962234,0,6.405,1.218,.311,.156,.592,.05),r(m,Se,0,6.35,1.218,.316,.037,.585,.015),r(_,Un(16768938,4.2),0,6.309,1.223,.268,.067,.473,.027),f(0,6.241,1.221,16764543,2.31,.52),f(0,6.273,1.221,16772552,.894,.58))}})}for(const[d,y,M]of[[12.58,1,[-91,-65,-40,-15.3,13.8,39,64,89]],[21,-1,[-83,-58,-32,-13.8,17.7,44,69]]]){M.forEach(h=>x(h,d,Math.abs(h)<21,y));for(let h=0;h<M.length-1;h++){const v=M[h],g=M[h+1],b=Math.abs(v)<45&&Math.abs(g)<45,A=[[10.935,-.916,.746,.012],[10.935,.916,.768,.012],[10.935,0,.68,.013],[9.72,-.638,.875,.016],[9.72,.638,.912,.015],[7.425,-.418,.698,.024],[7.425,.418,.731,.019],[6.89,-.421,.673,.025],[6.89,.415,.681,.012]];for(const[E,w,F,P]of A){if(!b&&w<0)continue;const D=[];for(let U=0;U<=6;U++){const O=U/6;D.push([v+(g-v)*O,E-4*O*(1-O)*F,d+y*w])}a(p,2236709,D,P,b?15:7,3)}}}x(12.08,2.01,!0,1);for(const[d,y]of[[10.93,-.916],[10.93,.916],[7.41,.412],[6.89,-.422]])a(p,1448223,[[13.8,d,12.58+y],[13.29,d-.29,9.1+y],[12.65,d-.32,5.41+y],[12.08,d,2.01+y]],.016,13,5),a(p,1644835,[[12.08,d,2.01+y],[20,d-1.21,-.2+y],[33,d-1.5,-3.2+y],[44,d,-6.1+y]],.016,16,5);for(const d of[0,.09])a(p,2237219,[[13.8,7.41+d,12.156],[13.049,5.794+d,9.463],[11.381,4.19+d,4.616],[9.885,3.966+d,-.596]],.016,18,5)}function Jm(i){const{local:t,block:e,box:n,rod:r,surface:s,add:o,flat:a,metal:l,shadow:c}=i,u=15131608;for(const f of[-1,1])for(const p of[!1,!0]){const _=p?12.32:12.81,S=p?12.79:20.865;e(f*(_+49/2),S,49,.201),t(f*_,0,S,f<0?Ge:0,()=>{const x=p?f:-f,d=[[.416,.099],[.448,.104],[.518,.157],[.575,.126],[.644,.159],[.704,.115],[.733,.101]];for(const y of[1,-1]){const M=d.map(([v,g])=>y*x>0?[[49,v,x*g],[0,v,x*g]]:[[0,v,x*g],[49,v,x*g]]),h=s(M,[.53,.53,.73,.73,.94,.94,.66,.66,1,1,.96,.96,.81,.81]).toNonIndexed();h.computeVertexNormals(),o(h,a,u)}for(let y=0;y<21;y++){const M=.218+y*2.424;if(r(a,11973287,[M,.003,0],[M,.76,0],.074,.067,8),r(l,5395796,[M,.753,0],[M,.762,0],.068,.064,8),n(a,re,M,.59,.088*x,.114,.217,.076),y<9){c(M,0,.468,.483);for(const h of[.48,.661])r(l,ne,[M,h,.128*x],[M,h,.163*x],.018,.014,6);n(a,10263186,M,.577,.16*x,.009,.3,.009)}y%2===0&&y<=10&&(r(l,re,[M,.716,0],[M,.916,0],.016),r(a,de,[M-.025,.907,0],[M+.025,.907,0],.065,.065,10),r(a,15047713,[M-.028,.907,0],[M+.028,.907,0],.052,.052,10))}n(a,u,.05,.575,x*.125,.13,.327,.132,.047),n(a,15375640,.034,.58,x*.199,.062,.188,.012,.004)})}}function Km(i){const{local:t,block:e,box:n,rod:r,ring:s,oval:o,printed:a,disc:l,shadow:c,flat:u,metal:f,chrome:p}=i;function m(h,v,g,b,A,E=re,w=.042){e(h,v,.212,.212),t(h,0,v,b,()=>{c(0,0,.583,.507),r(u,7960431,[0,0,0],[0,.085,0],.117,.096,12),r(f,E,[0,.068,0],[0,g,0],w,w*.92,12),r(f,de,[0,g,0],[0,g+.011,0],w,w),A()})}function _(h,v){r(f,ne,[0,h-.021,0],[0,h+.021,0],.064,.064,10),n(f,ne,0,h,.063,v,.028,.039);for(const g of[-.045,.045])n(f,6908777,g,h,.04,.014,.046,.037)}const S=a(384,384,(h,v)=>{function g(b,A){h.beginPath(),h.arc(v/2,v/2,A,0,mi),h.fillStyle=b,h.fill()}g("#fdf9ef",191),g("#db1d1b",182),g("#f3f4ea",149),h.textAlign="center",h.fillStyle="#163675",h.font="bold 193px Arial",h.fillText("40",192,259)}),x=a(256,256,h=>{for(const[v,g]of[[127,"#eee8d9"],[122,"#d81c1a"],[101,"#1040a6"]])h.fillStyle=g,h.beginPath(),h.arc(128,128,v,0,mi),h.fill();h.lineWidth=22,h.strokeStyle="#d81c1a",h.beginPath(),h.moveTo(53,53),h.lineTo(203,203),h.stroke()}),d=a(384,384,h=>{const v=(g,...b)=>{h.fillStyle=g,h.beginPath(),h.moveTo(...b[0]);for(const A of b.slice(1))h.lineTo(...A);h.closePath(),h.fill()};v("#f6f3ed",[18,360],[18,154],[192,20],[366,154],[366,360]),v("#10429d",[28,349],[28,159],[192,32],[356,159],[356,349]),h.fillStyle="#f9f8ed",h.beginPath(),h.arc(167,109,26,0,mi),h.fill(),v("#f9f8ed",[159,136],[186,134],[222,163],[245,201],[232,208],[203,178],[207,217],[250,270],[233,280],[184,231],[132,280],[117,268],[164,214],[170,172],[146,197],[112,201],[110,185],[135,181]);for(let g=0;g<5;g++){const b=78+g*49;v("#f9f8ed",[b,288],[b+31,288],[b+21,319],[b-14,319])}});m(-8.93,12.55,3.107,1.019,()=>{for(const[h,v]of[[2.959,S],[2.303,x]])_(h-.119,.435),_(h+.119,.435),r(f,re,[0,h,.084],[0,h,.113],.309,.31,30),l(v,16777215,0,h,.116,.627,.627)}),m(-9.02,21.08,2.845,-2.087,()=>{for(const h of[2.457,2.716])_(h,.585);n(f,ne,0,2.57,.097,.677,.421,.024);for(const h of[-1,1])n(f,ne,h*.164,2.911,.097,.41,.024,.025,0,[0,0,-h*.647]);l(d,16777215,0,2.687,.112,.779,.779)});const y=a(128,512,h=>{h.fillStyle="#f6f3ed",h.fillRect(0,0,128,512),h.fillStyle="#cb221c",h.textAlign="center",h.font='bold 91px "Yu Gothic",sans-serif',h.fillText("注",64,337),h.fillText("意",64,449),h.strokeStyle="#c42b20",h.lineWidth=10,h.beginPath(),h.moveTo(64,20),h.lineTo(13,207),h.lineTo(115,207),h.closePath(),h.stroke(),h.fillStyle="#191c1d",h.font="bold 138px Arial",h.fillText("!",64,186)});m(10.255,12.433,2.944,-.87,()=>{for(const h of[1.261,1.729])_(h,.157);n(u,Wm,0,1.498,.087,.187,.737,.022),l(y,16777215,0,1.498,.102,.181,.732);for(const h of[2.386,2.681])r(f,br,[0,h,0],[-.336,2.603,.069],.039);o(i.paint,br,-.338,2.618,.071,.418,.418,.131),s(f,br,-.338,2.618,.133,.409,.036,null,38,6),s(u,Se,-.338,2.618,.154,.386,.012,null,38,4),o(p,14148586,-.338,2.618,.134,.394,.394,.121);for(let h=-4;h<=4;h++){const v=h*.205;n(f,br,-.338+.422*Math.sin(v),2.618+.422*Math.cos(v),.179,.092,.018,.146,0,[0,0,-v])}},br,.057);const M=a(512,512,h=>{h.fillStyle="#f3f5ea",h.beginPath(),h.roundRect(0,0,512,512,58),h.fill(),h.fillStyle="#1350a6",h.beginPath(),h.roundRect(9,9,494,494,53),h.fill(),h.textAlign="center",h.fillStyle="#f3f5ea",h.font='bold 76px "Yu Gothic",sans-serif',h.fillText("国 道",256,103),h.font="bold 197px Arial",h.fillText("139",256,328),h.font="bold 67px Arial",h.fillText("ROUTE",256,432)});m(18.931,12.343,2.915,-1.008,()=>{_(2.449,.597),_(2.786,.597),n(f,ne,0,2.622,.091,.702,.702,.026,.011),l(M,16777215,0,2.622,.108,.72,.72)})}function Zm(i){const{local:t,block:e,box:n,rod:r,ring:s,cord:o,oval:a,shadow:l,printed:c,disc:u,metal:f,paint:p,flat:m,chrome:_}=i;e(12.765,-.338,2.71,2.2);const S=c(512,256,x=>{x.fillStyle="#154b7d",x.fillRect(0,0,512,256),x.fillStyle="#f5f5ef",x.textAlign="center",x.font='bold 106px "Yu Gothic",sans-serif',x.fillText("駐 輪 場",256,136),x.font="bold 41px Arial",x.fillText("BICYCLE PARKING",256,207)});for(const x of[11.52,13.97])l(x,-1.356,.522,.518),r(f,re,[x,0,-1.356],[x,.973,-1.356],.034),r(m,Se,[x,.969,-1.356],[x,.985,-1.356],.035);r(f,re,[11.52,.925,-1.356],[13.97,.925,-1.356],.031),n(f,ne,12.745,.96,-1.322,.636,.317,.026),u(S,16777215,12.745,.96,-1.305,.64,.32);for(let x=0;x<4;x++){const d=11.714+x*.68;for(const y of[-1,1])o(f,ne,[[d+.069*y,.025,-.558],[d+.069*y,.131,-.882],[d+.069*y,.245,-1.16],[d+.069*y,.06,-1.211]],.016,8);n(f,ne,d,.026,-1.154,.351,.047,.122,.016),n(f,ne,d,.025,-.552,.351,.041,.121,.013),x!==2&&t(d,0,-.29,x===3?-.102:.046,()=>{const y=[9938592,6765623,1316905,2766910][x],M=.309;for(const h of[-.52,.56]){l(0,h,.192,.924),s(m,fe,0,.331,h,M,.021,[0,Ge/2,0],28,5),s(_,re,0,.331,h,.285,.011,[0,Ge/2,0],24,4),r(f,ne,[-.05,.331,h],[.05,.331,h],.031);for(let g=0;g<16;g++){const b=mi*g/16;r(f,ne,[g%2?.029:-.029,.331,h],[0,.331+.28*Math.cos(b),h+.28*Math.sin(b)],.0018,.0018,3)}const v=[];for(let g=-4;g<=4;g++){const b=(g+(h<0?-1:1))*.338;v.push([0,.331+.358*Math.cos(b),h+.358*Math.sin(b)])}o(f,ne,v,.022,13,5)}for(const h of[-1,1])r(p,y,[h*.044,.331,-.52],[h*.021,.774,-.376],.011),r(p,y,[h*.049,.331,.56],[h*.019,.816,.273],.012),r(p,y,[h*.049,.331,.56],[h*.019,.332,.11],.013),r(f,ne,[h*.051,.335,.56],[h*.074,.737,.681],.007),r(f,ne,[h*.051,.335,.56],[h*.074,.737,.356],.007),r(f,ne,[h*.074,.737,.683],[h*.074,.737,.308],.009),r(f,ne,[h*.052,.328,.093],[h*.058,.328+h*.142,.094],.01),n(m,fe,h*.099,.328+h*.144,.094,.106,.022,.051);r(p,y,[0,.307,.09],[0,.859,.268],.019),r(p,y,[0,.627,-.407],[0,.917,-.338],.026),x===1&&r(p,y,[0,.885,-.34],[0,.79,.247],.017),o(p,y,[[0,.854,-.357],[0,.591,-.26],[0,.389,-.08],[0,.337,.121]],.023,8),s(f,ne,.049,.332,.091,.103,.012,[0,Ge/2,0],16,4),n(f,re,.064,.379,.352,.032,.091,.548,.015,[-.08,0,0]),r(_,re,[0,.759,.229],[0,.946,.295],.014),a(m,2695974,0,.934,.256,.104,.044,.148),r(_,re,[0,.811,-.367],[0,1.026,-.332],.017),o(_,re,[[-.261,1.108,-.228],[-.119,1.046,-.346],[.119,1.046,-.346],[.261,1.108,-.228]],.014,9);for(const h of[-1,1])r(m,fe,[h*.192,1.077,-.309],[h*.266,1.111,-.217],.021),o(m,fe,[[h*.182,1.084,-.293],[h*.094,.896,-.483],[0,.711,-.386]],.004,7);if(r(m,fe,[-.048,.331,.56],[-.124,.019,.713],.009),n(m,12461855,0,.654,.741,.087,.041,.038,.009),a(_,re,0,.663,-.702,.046,.046,.065),x!==1){n(m,de,0,.748,-.543,.291,.016,.212);for(const h of[-1,1]){for(let v=0;v<=5;v++){const g=v/5-.5;r(f,de,[h*.14,.746,-.543+g*.21],[h*.185,.974,-.543+g*.281],.004,.004,4),r(f,de,[g*.28,.746,-.543+h*.105],[g*.37,.974,-.543+h*.14],.004,.004,4)}for(let v=0;v<=3;v++){const g=.746+v*.076,b=.14+.015*v,A=.105+.012*v;r(f,de,[h*b,g,-.543-A],[h*b,g,-.543+A],.005,.005,4),r(f,de,[-b,g,-.543+h*A],[b,g,-.543+h*A],.005,.005,4)}}}})}}function $m(i,t,e){const n=Xm(i,t,e);fl(n,-5.4,4.7,!1),fl(n,8.1,4.7,!0),Ym(n),jm(n),Jm(n),Km(n),Zm(n),n.finish()}const mn=2*Math.PI,Ms=i=>Math.max(0,Math.min(1,i));function Qm(i){return()=>(i=Math.imul(i^i>>>15,2246822519),i=Math.imul(i^i>>>13,3266489917),((i^i>>>16)>>>0)/4294967296)}function t2(i){const n=new Uint8Array(786432),s=[4,9,19,47,93,194].map(a=>{const l=Float32Array.from({length:3*a*a},()=>i()-.5);return(c,u)=>{const f=c*a/256,p=u*a/256,m=Math.floor(f),_=Math.floor(p),S=(m+1)%(3*a),x=3*a*_,d=3*a*((_+1)%a);return((1+m-f)*l[x+m]+(f-m)*l[x+S])*(1+_-p)+((1+m-f)*l[d+m]+(f-m)*l[d+S])*(p-_)}});for(let a=0;a<256;++a){const l=Math.abs(2*a/256-1);for(let c=0;c<768;++c){const u=(c+a*768)*4,f=s[0](c,a)+s[1](c,a)+s[2](c,a),p=s[3](c,a)+s[4](c,a)+s[5](c,a),m=Ms((l-.41)*1.5+.59*f+.2*p),_=p>.81?.22:0,S=.8-m*.22+f*.083+p*.16+(i()-.5)*.19-_;n[u]=255*Ms(S+m*.018),n[u+1]=255*Ms(S-m*.014),n[u+2]=255*Ms(S-m*.076),n[u+3]=255}}const o=new Fa(n,768,256,Ze);return o.colorSpace=Me,o.wrapS=o.wrapT=er,o.minFilter=un,o.magFilter=Ke,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}function e2(i){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.translate(256,256),e.fillStyle="#2e2c29",e.fillRect(-256,-256,512,512),e.lineJoin=e.lineCap="round",e.strokeStyle="#89867d",e.fillStyle="#78756b";function n(a,l){e.beginPath(),e.arc(0,0,a,0,mn),e.lineWidth=l,e.stroke()}n(247,12),n(234,3),n(179,8),n(162,4);for(let a=0;a<24;a++){e.save(),e.rotate(a*mn/24),e.translate(0,-205);for(let l=0;l<5;l++)e.rotate(mn/5),e.beginPath(),e.ellipse(0,-11,4.5,8.5,0,0,mn),e.fill();e.restore()}e.save(),e.beginPath(),e.arc(0,0,156,0,mn),e.clip(),e.lineWidth=6;for(let a=-3;a<=3;a++)e.beginPath(),e.moveTo(-161,a*17-45),e.lineTo(161,a*17-45),e.stroke();e.beginPath(),e.moveTo(-169,22),e.bezierCurveTo(-108,1,-58,-42,-27,-103),e.lineTo(27,-103),e.bezierCurveTo(68,-38,96,-13,166,22),e.closePath(),e.fillStyle="#3b3833",e.fill(),e.lineWidth=9,e.stroke(),e.beginPath();for(let a=-4;a<=4;++a)e.lineTo(a*14,-58+(a%2?15:0));e.stroke(),e.lineWidth=5;for(let a=0;a<4;a++)for(let l=-3;l<=3;l++)e.beginPath(),e.arc(l*56+28*(a%2),a*16+60,26,Math.PI,mn),e.stroke();e.restore(),e.fillStyle="#9b988b",e.textAlign="center",e.font='bold 32px "Yu Gothic",sans-serif',e.fillText("富士",0,-113),e.fillText("うすい",0,133);const r=e.getImageData(0,0,512,512),s=r.data;for(let a=0;a<s.length;a+=4){const l=35*(i()-.5);s[a]+=l,s[a+1]+=l,s[a+2]+=l}e.putImageData(r,0,0);const o=new hn(t);return o.colorSpace=Me,o.anisotropy=8,o}function ys(i,t,e){const n=[],r=[],s=[],o=[],a=new qt;function l(m,_,S,x,d){n.push(m,_,S),r.push(a.r,a.g,a.b),s.push(x,d)}function c(m,_,S,x,d,y=0,M=1,h=0,v=1){const g=n.length/3;a.set(m),l(..._,y,h),l(...S,y,v),l(...x,M,v),l(...d,M,h),o.push(g,g+1,g+2,g,g+2,g+3)}function u(m,_,S,x,d,y,M=0,h=1){const v=_-d/2,g=_+d/2,b=S+y/2,A=S-y/2;c(m,[v,x,A],[v,x,b],[g,x,b],[g,x,A],M,h,1,0)}function f(m,_,S,x,d,y=40,M=0){const h=n.length/3;a.set(m),l(_,x,S,.5,.5);for(let v=0;v<y;v++){const g=v*mn/y,b=Math.sin(g),A=Math.cos(g);l(_+d*A,x,S+d*b,.5+.5*Math.cos(g+M),.5-.5*Math.sin(g+M)),o.push(h,h+1+(v+1)%y,h+1+v)}}function p(){const m=new pe;m.setAttribute("position",new Vt(n,3)),m.setAttribute("color",new Vt(r,3)),e.map&&m.setAttribute("uv",new Vt(s,2)),m.setIndex(o),m.computeVertexNormals();const _=new Ne({vertexColors:!0,...e}),S=new ue(m,_);S.name=t,S.receiveShadow=!0,i.add(S)}return{quad:c,plate:u,circle:f,finish:p}}function n2(i,t,e){const n=Qm(34682),r=M=>M[Math.floor(n()*M.length)],s=new $e;s.name="雨上がり・側溝";const o=t2(n),a=e2(n),l=ys(s,"側溝の蓋",{map:o,bumpMap:o,bumpScale:.0011,roughness:.83}),c=ys(s,"格子・鋳鉄",{metalness:.56,roughness:.36}),u=ys(s,"富士の雨水蓋",{map:a,bumpMap:a,bumpScale:.0035,roughness:.38,metalness:.48}),f=ys(s,"路肩の砂・落葉",{roughness:.81,side:Te}),p=M=>new qt(M,M*.983,M*.933),m=3289136,_=5128245;function S(M,h){c.plate(_,M,h,.005,.59,.305),c.plate(1251097,M,h,.006,.555,.284);for(const v of[-1,1]){c.plate(7368040,M,h+.143*v,.011,.577,.009),c.plate(6908009,M+.282*v,h,.01,.009,.28),c.plate(5262925,M,h+.054*v,.008,.55,.008);for(const g of[-1,1])c.circle(8750469,M+.265*v,h+.12*g,.012,.011,6)}for(let v=-10;v<=10;v++){const g=M+v*.025,b=r([7895414,6776677,7563869,8552828]);c.plate(b,g,h,.01,.006,.28),c.quad(4671043,[g+.003,.01,h-.14],[g+.003,.01,h+.14],[g+.004,.006,h+.14],[g+.004,.006,h-.14])}}function x(M,h,v,g){const b=n()*mn,A=Math.cos(b)*v,E=Math.sin(b)*v,w=r([6641225,10258283,5985868,7890770,9996654,4406066]),F=[M-A,g,h-E],P=[M-.58*E,g+.23*v,h+.58*A],D=[M+.7*A,g,h+.7*E],U=[M+.48*E,g,h-.48*A];f.quad(w,F,P,D,U)}function d(M,h,v){const g=mn*n(),b=.047+.067*n(),A=Math.sin(g)*b,E=Math.cos(g)*b,w=new qt(r([9986609,9003814,6768429,5392172,9860919])),F=(D,U,O)=>[M+E*D-A*U,v+b*O,h+A*D+E*U],P=[[-.54,.009,.028],[-.21,.157,.03],[.1,.19,.006],[.53,.009,.123]];for(let D=0;D<P.length-1;++D){const[U,O,I]=P[D],[T,L,C]=P[D+1];f.quad(w,F(U,0,I),F(U,O,I+.042),F(T,L,C+.041),F(T,0,C)),f.quad(w.clone().multiplyScalar(.76),F(U,-O,I+.01),F(U,0,I),F(T,0,C),F(T,-L,C+.072))}f.quad(6048048,F(-.74,0,0),F(-.74,.014,0),F(-.4,.016,.039),F(-.4,0,.039))}function y(M,h){c.plate(m,0,M,.0018,82.8,.337);for(let v=-69;v<69;++v){const g=.6*v+.3,b=n(),A=(v+(h?3:6))%9===0;if(A)S(g,M);else{const E=.31+.19*n(),w=.59-n()*.006;l.plate(p(E),g,M,.005,w,.32,b,b+.68);for(const F of[-1,1]){const P=g+F*.276;c.plate(2697252,P,M,.0065,.037,.102),c.plate(1381911,P+.003*F,M,.007,.031,.079)}}if(h&&(g<-9||g>-5)){const E=.031+.005*n(),w=g-.295,F=g+.295,P=M+.175;l.quad(p(.29),[w,0,P],[w,E,P+.027],[F,E,P+.027],[F,0,P],b,b+.68),l.plate(p(.58),g,P+.087,E,.59,.12,b,b+.68),l.quad(p(.35),[w,E,P+.147],[w,0,P+.157],[F,0,P+.157],[F,E,P+.147],b,b+.68)}if(!(Math.abs(g)>25)){for(let E=0;E<14;++E){const w=(n()<.5?-1:1)*(.127+.115*n()**2);h&&w>.171||x(g+(n()-.5)*.58,M+w,.003+.012*n()**2,Math.abs(w)>.163?.0017:A?.0104:.0054)}if(n()<.36){const E=(h?-1:1)*(.24+.19*n());d(g+(n()-.5)*.54,M+E,.0019)}}}}y(12.835,!1),y(20.765,!0);for(const[M,h,v]of[[-2.35,10.21,.322],[6.83,8.38,.188],[-12.8,17.55,.338],[3.15,18.03,.323],[15.4,17.61,.326],[-4.32,21.83,.172],[10.6,2.92,.175],[-10.62,1.98,.15]])c.circle(m,M,h,.0019,v+.029),c.circle(5919048,M,h,.0031,v+.018),c.circle(2104859,M,h,.0043,v+.008),u.circle(15789542,M,h,.0059,v,52,n()*mn);for(let M=0;M<500;++M){const h=(n()-.5)*21.5;x(h,1.81+n()**3*.29,.002+.009*n(),.0011)}for(let M=0;M<31;++M){const h=(n()-.5)*28,v=2.1+n()*9.95;Math.abs(h)>1.4&&d(h,v,.0015)}l.finish(),c.finish(),u.finish(),f.finish(),i.add(s)}function i2(i){const t=document.createElement("canvas");t.width=1536,t.height=1024;const e=t.getContext("2d",{alpha:!1}),n=(c,u,f,p,m)=>{e.fillStyle=m,e.fillRect(c,u,f,p)};function r(c,u,f,p,...m){const _=e.createLinearGradient(c,u,f,p);return m.forEach((S,x)=>_.addColorStop(x/(m.length-1),S)),_}function s(c,u=1.3){for(let f=0;f<c;f++)n(512*i(),256*i(),u*(.35+i()),u*(.45+i()),i()<.55?"#130f0d13":"#fffce917")}const o=[];function a(c){let u=o.length,f=u%3*512,p=Math.floor(u/3)*256;e.save(),e.translate(f,p),e.beginPath(),e.rect(0,0,512,256),e.clip(),c(),e.restore(),o.push([(f+2)/1536,1-(p+254)/1024,(f+510)/1536,1-(p+2)/1024])}for(let c=0;c<2;c++)a(()=>{n(0,0,512,256,r(0,0,0,256,"#666464","#c1bdb8","#dfdcdb","#efebe7","#aeaca5"));for(let u=0;u<790;u++){let f=i()*512,p=18+i()*204;n(f,0,i()*4,p,r(0,0,0,p,"#270e001e","#38221500"))}if(c)for(let u=64;u<512;u+=64)n(u,0,1.25,256,"#100d0d48"),n(u+1,0,1,256,"#ffffff35");else for(let u=12;u<256;u+=11)n(0,u,512,1.3,"#090a1343"),n(0,u+1,512,.8,"#ffffff5c"),n(120+i()*391,u,1,11,"#28201c4c");s(16749)});a(()=>{n(0,0,512,256,"#585961");for(let c=0;c<256;c+=17)for(let u=-1;u<512;u+=14)n(u,c,14,15.3,r(u,0,u+14,0,"#68696c","#868889","#bfc2c7","#b5b6b6","#696b6c")),n(u,c,14,15,i()<.43?"#1316271c":"#ffffff14"),n(u,c+13,14,2,"#e1e6f62a"),n(u,c,14,4,"#080b1428");s(11268)}),a(()=>{n(0,0,512,256,r(0,0,0,256,"#b3b3bf","#96979f","#a3a6a8"));for(let c=0;c<512;c+=22)n(c,0,1.3,256,"#d4d7d6"),n(c+2,0,2,256,"#3a4549"),n(c+4,0,3.1,256,"#61717b"),n(c+8,0,10,256,i()<.43?"#29201a1b":"#ffffff08");s(3432)}),a(()=>{n(0,0,512,256,"#454544");for(let c=0;c<256;c+=51)for(let u=c%2?-21:0;u<520;u+=42)if(n(u+1,c+1,40,49,i()<.5?"#c4c3b9":"#b6b5ad"),!c&&u%3!==0)for(let f=0;f<2;f++)n(u+4+18*f,10,14,31,"#534f4b");for(let c=0;c<729;c++){const u=i()*512,f=i()*100;n(u,0,i()*4,f,r(0,0,0,f,"#150f0b43","#1b151200"))}n(0,0,512,256,r(0,0,0,256,"#372c1c46","#49352600","#27241891")),s(20216)});for(let c=0;c<4;c++)a(()=>{if(n(0,0,512,256,c===0?r(0,0,0,256,"#576984","#716169","#28343d","#131c24"):r(0,0,0,256,"#6d3820","#ffdf9b","#ffd28e","#9e6139")),c===1||c===3){const u=c===1?207:113;for(let f=0;f<2;f++){e.save(),f&&(e.translate(512,0),e.scale(-1,1));for(let p=0;p<u;p+=17){const m=c===1?0:1-p/(u*1.5),_=r(p,0,p+17,0,"#754621","#ffd38e","#af6c33");n(p,14,18,247,_),m>0&&n(p,16,18,250,"#130f0a62")}e.restore()}}if(c===0)for(let u=0;u<512;u+=22)n(u,23,15,225,"#18212b38");if(c===2){for(let u=0;u<512;u+=47)n(u,5,5,246,"#41200d9e");for(let u=0;u<256;u+=36)n(5,u,503,4,"#41231196")}c===3&&(n(332,157,161,84,"#3d2921"),n(317,145,92,12,"#543021"),n(282,96,36,120,"#663822"));for(const u of[0,242,500])n(u,0,u===242?20:12,256,"#231d1c");for(const u of[0,244,165])n(0,u,512,u===165?5:12,"#211d1a");n(18,11,479,6,"#282019b8"),s(3416)});a(()=>{n(0,0,512,256,"#392418");for(let c=0;c<2;c++){n(23+c*241,12,221,186,r(0,0,0,256,"#d09857","#9c744b","#33251b"));for(let u=23;u<244;u+=14)n(u+c*241,5,8,192,"#37251b");n(231+c*51,109,6,34,"#979193")}n(0,199,512,8,"#211008"),s(4486)}),a(()=>{n(0,0,512,256,"#a19d92");for(let c=0;c<256;c+=7)n(0,c,512,6,r(0,c,0,c+6,"#55575a","#a7a498","#b4ae9c"));for(const c of[0,239,490])n(c,0,20,256,"#494342");s(6196)}),a(()=>n(0,0,512,256,"#fff")),o[11]=[.81,.13,.81,.13];const l=new hn(t);return l.anisotropy=4,l.colorSpace=Me,{map:l,rects:o}}function r2(i,t,e){let n=167368;const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=P=>P[Math.floor(r()*P.length)],{map:o,rects:a}=i2(r),l=7829110,c=5062711,u=3618875,f=5855317,p=16777215,m=Array.from({length:2},()=>({xyz:[],uv:[],idx:[],rgb:[]}));let _,S,x,d;const y=new qt;function M(P,D,U){_=P,S=D,x=Math.cos(U),d=Math.sin(U)}function h([P,D,U]){return[_+x*P+d*U,D,S+x*U-d*P]}function v(P,D,U,O,I,T=11,L=0,C=0){const{xyz:R,uv:B,idx:z,rgb:G}=m[L?1:0],J=R.length/3;y.set(I).multiplyScalar(L||1);for(const j of[P,D,U,O])R.push(...h(j)),G.push(y.r,y.g,y.b);const[Z,Y,q,V]=a[T],X=(q-Z)*C;B.push(Z,Y,q,Y,q-X,V,Z+X,V),z.push(J,J+1,J+2,J,J+2,J+3)}function g(P,D,U,O,I,T,L,C=0){const R=P-O*.5,B=P+O*.5,z=D-I*.5,G=D+I*.5,J=U-T*.5,Z=U+T*.5,Y=[R,z,Z],q=[B,z,Z],V=[B,G,Z],X=[R,G,Z],j=[R,z,J],$=[B,z,J],Q=[B,G,J],k=[R,G,J];v(Y,q,V,X,L,11,C),v($,j,k,Q,L,11,C),v(q,$,Q,V,L,11,C),v(j,Y,X,k,L,11,C),v(X,V,Q,k,L,11,C),v(j,$,q,Y,L,11,C)}function b(P,D,U,O){const I=new K(...P),T=new K(...D),L=T.clone().sub(I).normalize(),C=new K(Math.abs(L.y)>.93?1:0,1,0).cross(L).normalize().multiplyScalar(.5*U),R=L.clone().cross(C),B=J=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([Z,Y])=>J.clone().addScaledVector(C,Z).addScaledVector(R,Y).toArray()),z=B(I),G=B(T);for(let J=0;J<4;J++)v(z[J],z[(J+1)%4],G[(J+1)%4],G[J],O)}function A(P,D,U,O,I,T,L=11,C=0){v([P-O/2,D-I/2,U],[P+O/2,D-I/2,U],[P+O/2,D+I/2,U],[P-O/2,D+I/2,U],T,L,C)}function E(P,D,U,O,I,T,L,C){const R=P*.5+.54,B=D*.5+.61,z=U+O,G=[-R,U,B],J=[R,U,B],Z=[R,U,-B],Y=[-R,U,-B],q=R-(I?Math.min(R*.68,B*.87):.011),V=[-q,z,0],X=[q,z,0];if(v(G,J,X,V,T,L,0,.5-q/(2*R)),v(Z,Y,V,X,T,L,0,.5-q/(2*R)),I)v(J,Z,X,X,T,L,0,.5),v(Y,G,V,V,T,L,0,.5);else{const j=R-.54;for(const $ of[1,-1]){const Q=$*j;v([Q,U,B-.61],[Q,U,-B+.61],[Q,z,0],[Q,z-.001,0],9273970,0),C&&g(Q,z-.38,0,.154,.201,.779,4408131)}}g(0,z+.033,0,2*q+.22,.18,.205,4473931),g(0,U-.066,0,2*R,.129,2*B,3880247);for(const j of[-1,1])g(0,U-.124,j*B,2*R+.083,.116,.072,u),C&&g(0,U-.059,j*(B+.022),2*R,.051,.081,7498857);for(const[j,$]of[[G,V],[J,X],[Z,X],[Y,V]])b(j,$,.152,I?4604746:7300959);if(!I&&C)for(const j of[-1,1]){b([j*(R-.24),U,.01],[j*(R-.24),z-.01,.01],.11,c);for(const $ of[-1,1])b([j*R,U-.113,$*B],[j*R,z-.113,0],.115,4864307)}}function w(P,D,U,O,I,T,L){const C=s([12696493,9871005,11510932,12104868,10260609,7826277,12168093]),R=r()<.58?0:1,B=s([5858675,4211015,4277067,6702648,4672337,4213331]),z=r()<.67?2:3,G=r()<.47,J=r()<.65,Z=I===2&&J?.68:0,Y=2.65+r()*.29,q=U-Z*1.4,V=O-Z,X=r()<.5?-1:1;M(P,D,T),L&&t(P,D,U,O),g(0,.16,0,U+.084,.32,O+.077,l);const j=h([0,0,-Z*.5]);for(let ft=0;ft<I;ft++){const lt=ft?q:U,ht=ft?V:O,xt=.31+Y*ft,Lt=ft?j[0]:P,W=ft?j[2]:D;M(Lt,W,T),ft&&Z&&g(0,xt-.044,Z*.5,U+.15,.1,O+.151,c);const N=ft?C:r()<.263?6969676:C;for(let nt=0;nt<4;nt++){const ct=!nt,mt=nt%2,pt=mt?ht:lt,Et=(mt?lt:ht)/2;if(M(Lt,W,T+nt*Math.PI/2),A(0,xt+Y/2,Et,pt,Y+.018,N,R),L&&nt!==2&&(g(0,xt+.014,Et+.012,pt+.084,.082,.097,c),g(pt/2-.019,xt+Y/2,Et,.097,Y,.11,c),g(pt/2-.177,xt+Y/2,Et+.045,.079,Y,.081,u)),nt===2)continue;const St=ct?3:2;for(let Dt=0;Dt<St;Dt++){const Rt=pt*((Dt+.5)/St-.5),vt=ct&&Dt===1&&!ft;if(!ct&&r()<.3)continue;if(vt){A(Rt,xt+1.051,Et+.011,1.44,2.117,5655881),A(Rt,xt+1.051,Et+.017,1.331,2.078,p,9,r()<.55?.44:0),L&&(g(Rt,xt+2.255,Et+.369,1.99,.141,.853,6182737),g(Rt,.188,Et+.36,1.694,.286,.852,l),g(Rt,.077,Et+.835,1.813,.151,.278,l),g(Rt-.827,xt+1.76,Et+.103,.141,.261,.124,16764047,1.78),g(Rt+.757,xt+1.431,Et+.052,.113,.238,.042,3354151));continue}const Tt=Math.min(pt/St*.714,ct?1.88:1.59),kt=ct?ft&&J?1.857:1.345:r()<.54?.753:1.207,Ot=xt+2.183-kt/2,wt=r()<(ct?.395:.263),jt=.32+r()*.68,et=wt?s([6,7,8]):r()>.73?10:5;if(L&&A(Rt,Ot,Et+.008,Tt+.146,kt+.121,3880240),A(Rt,Ot,Et+.012,Tt,kt,wt?s([16772312,16775650,16776685]):12896199,et,wt?jt:0),L&&(g(Rt,Ot-kt/2-.054,Et+.076,Tt+.195,.084,.237,f),g(Rt,Ot+kt/2+.104,Et+.106,Tt+.249,.081,.323,u),ct&&ft&&J)){g(Rt,xt+.09,Et+.355,Tt+.43,.156,.779,6905430),g(Rt,xt+.97,Et+.754,Tt+.437,.056,.057,f),g(Rt,xt+.368,Et+.743,Tt+.439,.393,.069,8748660);for(let _t=-4;_t<=4;_t++)g(Rt+_t*Tt*.139,xt+.752,Et+.751,.038,.405,.037,f)}}}}M(j[0],j[2],T);const $=.31+Y*I;if(E(q,V,$,1.054+r()*.674,G,B,z,L),M(P,D,T),L&&I===2){const ft=U/2+.367,lt=O/2+1.047,ht=Y+.187;v([-ft,ht,lt],[ft,ht,lt],[ft,ht+.474,lt-1.57],[-ft,ht+.474,lt-1.57],B,z),g(0,ht-.042,lt,2*ft+.066,.114,.126,u);for(const xt of[-1,1])b([xt*ft,ht,lt],[xt*ft,ht+.471,lt-1.57],.091,u)}if(L&&r()<.637){const ft=X*U*.213,lt=$+2.714+r(),ht=-Z/2;g(ft,lt-1.439,ht,.039,2.88,.043,f),g(ft,lt,ht,1.29,.041,.037,f);for(let xt=-3;xt<=3;xt++)g(ft+xt*.202,lt+.028,ht,.021,.021,.637+xt*.068,f);for(let xt of[-1,1])b([ft,lt-.591,ht],[ft+.568*xt,$+.99,ht-.514*xt],.015,f)}if(!L)return;const Q=O*.5+2.231,k=.943,tt=U/2+.566,it=.967+r()*.294;for(const ft of[-1,1]){const lt=ft*(k+tt)/2,ht=tt-k;g(lt,it/2,Q,ht,it,.142,l),A(lt,it/2,Q+.073,ht,it,10130832,4),g(lt,it,Q,ht+.074,.077,.194,6972767),g(ft*k,it*.596,Q,.207,it*1.192,.224,7893869),g(ft*k,it*1.192,Q,.266,.069,.263,5656394),ft<0&&g(ft*k,it*.938,Q+.139,.159,.213,.081,4800053);const xt=h([lt,0,Q]);t(xt[0],xt[2],ht,.271)}const ot=U*.5-.61,at=O*.5;g(ot,1.27,at+.108,.384,.524,.186,8944748),g(ot,1.353,at+.203,.257,.109,.026,3355955),g(-ot,.327,at+.305,.797,.649,.512,11710371);for(let ft=0;ft<7;ft++)A(-ot,ft*.074+.081,at+.57,.696,.032,4541005)}const F=Math.PI;for(const P of[-1,1]){w(P*23.96,4.26,7.03,6.74,P<0?1:2,.073*P,!0),w(P*35.74,3.63,8.35,6.24,2,-.087*P,!0),w(P*23.52,-8.34,7.59,6.89,1,.143*P,!0),w(P*38.22,-11.44,9.05,6.98,2,-.072*P,!1);for(let D=0;D<3;D++)w(P*(47+12*D),4.73+r()*2,8.45,6.82,r()<.5?1:2,.08*P,!1),w(P*(48+12*D),30.94+r()*2,8.18,6.76,r()<.6?2:1,F-.09*P,!1)}for(let P=-3;P<=3;P++)w(P*11.92+r()*1.75,-24.61-r()*2.5,7.18+r()*1.45,6.16+r()*.95,P===0||P===-2||P===1?1:2,(r()-.5)*.23,Math.abs(P)<3),w(P*11.73-.96+r()*1.08,31.52+r()*1.96,7.06+r()*1.29,6.68+r()*.87,P===0||P===3||P===-2?1:2,F+(r()-.5)*.16,!0);for(let P=-5;P<6;P+=1)w(P*11.47,-41+r()*3,8.08,6.841,r()<.71?2:1,r()*.2,!1),P%2===0&&w(P*10.83,46.93+r()*2,8.07,6.79,2,F-r()*.34,!1);m.forEach(({xyz:P,uv:D,idx:U,rgb:O},I)=>{const T=new pe;T.setAttribute("position",new Vt(P,3)),T.setAttribute("uv",new Vt(D,2)),T.setAttribute("color",new Vt(O,3)),T.setIndex(U);const L={map:o,vertexColors:!0,side:Te};I||T.computeVertexNormals();const C=I?new Ee(L):new Ne({...L,roughness:.873}),R=new ue(T,C);R.name=I?"船津・窓明かり":"船津・住宅街",R.receiveShadow=!I,i.add(R)})}function s2(i){const t=document.createElement("canvas");t.width=2048,t.height=512;const e=t.getContext("2d");function n(a,l,c,u,f,p){e.beginPath(),e.moveTo(a,l),e.lineTo(c,u),e.lineWidth=f,e.strokeStyle=p,e.stroke()}const r=(a,l,c,u,f)=>{const p=.72+i()*.34;e.fillStyle="rgb("+[f*.85*p,f*p,f*.68*p].join(",")+")",e.beginPath(),e.ellipse(a,l,c,c*.44,u,0,Math.PI*2),e.fill()};function s(a,l,c,u,f,p,m){const _=c+(i()-.5)*.2,S=a+u*Math.cos(_),x=l+u*Math.sin(_);if(n(a,l,S,x,f,"#49413a"),p)for(let d=0;d<3;d++){const y=.58+.42*i(),M=d===0?-.7:d===1?.61:0;s(a+(S-a)*y,l+(x-l)*y,_+M+(i()-.5)*.53,u*(.52+.24*i()),f*.63,p-1,m+.06)}else{const d=8+i()*19,y=(.5+i()*.67)*m;for(let M=0;M<76;M++){const h=i()*6.283,v=d*Math.sqrt(i()),g=Math.sin(h)*v;r(S+Math.cos(h)*v,x+g*.79,2+i()*6,h,(114+i()*78-g*2.5)*y)}}}for(let a=0;a<4;a++){if(e.save(),e.translate(a*512,0),e.beginPath(),e.rect(3,4,506,504),e.clip(),a===0)for(let l=-2;l<=2;l++)s(254,507,-1.57+l*.38,145-Math.abs(l)*17,11,4,.65);else if(a===1){n(260,509,245,23,9,"#302e28");for(let l=0;l<94;l++){const c=479-l*4.74,u=i()<.5?-1:1,f=(11+c*.43)*(.43+.57*i()),p=244+c*.032,m=.32+i()*.68;for(let _=0;_<f;_+=2){const S=c+_*.21-23*Math.pow(_/f,5);n(p+_*u,S,p+(_+3)*u,S-.5,5,"#464942");const x=(1-_/f)*13+2+c*.023;for(let d=0;d<10;d++){const y=(i()-.57)*x*2;r(p+u*(_+i()*7),S+y,4+i()*7,-.6*u,(108+i()*64-y*1.54)*m)}}}}else if(a===2)for(let l=0;l<210;l++){const c=i()*6.28,u=Math.sqrt(i()),f=256+200*u*Math.cos(c),p=270+190*u*Math.sin(c),m=i()*.42+.39+(250-p)*9e-4;for(let _=0;_<97;_++){const S=i()*6.283,x=27*Math.sqrt(i());r(f+Math.cos(S)*x,p+Math.sin(S)*x,4+i()*7,S,(154+i()*100-72*Math.sin(S))*m)}}else for(let l=0;l<168;l++){const c=90+i()*332,u=500-i()*24,f=45+i()**2*369,p=(i()-.5)*175,m=93+i()*104;e.fillStyle="rgb("+[m*.9,m*.91,m*.53].join(",")+")",e.beginPath(),e.moveTo(c,u),e.quadraticCurveTo(c+p*.12,u-f*.63,c+p,u-f),e.quadraticCurveTo(c+p*.23,u-f*.57,c+5+i()*5,u),e.fill()}e.restore()}const o=new hn(t);return o.colorSpace=Me,o.anisotropy=4,o}function o2(i,t){let e=1365;const n=()=>((e=Math.imul(1664525,e)+1013904223|0)>>>0)/4294967296,r=s2(n),s=[],o=[],a=[],l=[],c=[];function u(h,v,g){Math.abs(h)<40&&v>-23&&v<36&&c.push([h,v,g])}function f(h,v,g,b,A,E,w,F,P=0,D=0){const U=s.length/3,O=Math.cos(E)*b*.5,I=Math.sin(E)*b*.5,T=F*.25+.001,L=T+.248,C=new qt(w);for(let R=0;R<2;R++)for(const B of[-1,1]){s.push(h+R*P+B*O,v+A*R,g+R*D+B*I),o.push(B===1?L:T,.006+R*.988);const z=(.34+.69*R)*(.88+n()*.23);a.push(C.r*z,C.g*z,C.b*z)}l.push(U,U+1,U+2,U+2,U+1,U+3)}function p(h,v,g,b=!1){u(h,v,g*.77);const A=g*(b?.36+n()*.32:.68+n()*.37),E=n()*3.14,w=b?5662829:[6912374,6846053,8421742,7893862,6707788][Math.floor(n()*5)],F=(n()-.5)*g*.092;if(b)for(let P=0;P<3;P++)f(h,-.07,v,A,g,E+P*1.047,w,1,F,0);else for(let P=0;P<5;P++){const D=E+P*2.4,U=P===0?.01:A*(.16+n()*.18);f(h,-.16,v,A*(.69+n()*.21),g*(.87+n()*.42),D+.41,w,0,Math.cos(D)*U+F,Math.sin(D)*U)}Math.abs(h)<16.5&&v<24.5&&v>-11&&t(h,v,.42,.42)}function m(h,v,g,b){u(h,v,g*1.52);for(let A=0;A<4;A++){const E=A*.78+n()*.4;f(h-g*.23*Math.sin(E*2),-.25,v+g*.21*Math.cos(E*2),g,b*(1+n()*.19),E,A===0?6515015:5595996,2)}}for(const h of[-1,1]){for(let v=0;v<9;v++)p(h*(13+n()*6),-10-n()*9,3.4+n()*6.5,v%5===1),p(h*(17.7+n()*1.8),-7+n()*16,2.3+n()*4.7,v%8===2);for(let v=0;v<13;v++){const g=-8+v*1.5;m(h*(17.3+n()*.5),g,2.1,1.12+n()*.8)}for(let v=0;v<12;v++){const g=h*(17.8+v*5.88);p(g,8.3+n()*1.9,2+n()*5,v%3===0),p(g,25.3+n()*1.3,2.1+n()*5,v%4===0),m(g-1,9.8,2,1.4)}}for(let h=-3;h<=3;h++){let v=h*11.73;p(v+5.64,29.47+n(),4.2+n()*4.85,h%2===1),p(v-5.32,28.24,2.8+n()*2.6),m(v-3.1,27.88,1.68,1.72),m(v+3.5,28.22,1.72,1.82);for(let g=0;g<4;g++){const b=v+4+n()*3;p(b,-16-n()*5,4.5+n()*(Math.abs(b)<10?.5:4.25),g===1)}}for(let h=0;h<185;h++){const v=(n()-.5)*167,g=(h%2?41:-28)+(h%2?1:-1)*n()*28;p(v,g,3.5+n()*6,h%4===1)}for(let h=0;h<250;h++){const v=n()<.5?-1:1,g=(12.55+Math.pow(n(),1.6)*27)*v,b=n()<.5?12.59:21.02,A=.09+n()*.31;f(g,-.018,b+n()*.26,A*1.58,A,n()*3.14,10067305,3)}const _=new pe;for(const[h,v,g]of[["position",s,3],["uv",o,2],["color",a,3]])_.setAttribute(h,new Vt(v,g));_.setIndex(l);const S=new ue(_,new Ee({map:r,alphaTest:.31,vertexColors:!0,side:Te}));S.name="庭木と杉林",i.add(S);const x=document.createElement("canvas");x.width=x.height=96;const d=x.getContext("2d"),y=d.createRadialGradient(48,48,0,48,48,48);y.addColorStop(0,"rgba(7,8,16,.95)"),y.addColorStop(.31,"rgba(6,8,15,.68)"),y.addColorStop(1,"rgba(6,8,15,0)"),d.fillStyle=y,d.fillRect(0,0,96,96);const M=new i0(new He(1,1).rotateX(-Math.PI/2),new Ee({map:new hn(x),transparent:!0,depthWrite:!1}),c.length);c.forEach(([h,v,g],b)=>M.setMatrixAt(b,new Qt().makeScale(g,1,g*.81).setPosition(h,.014,v))),M.name="樹影",i.add(M)}const a2=new zs(-1,1,1,-1,0,1);class c2 extends pe{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const l2=new c2;class f2{constructor(t){this._mesh=new ue(l2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,a2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const u2=`
 varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`,h2=`
 varying vec2 st;
 const vec3 luma=vec3(.2126,.7152,.0722);
`;function d2(i){const t=(m=1,_=1,S=!1)=>new En(m,_,{type:zn,depthBuffer:S}),e=t(1,1,!0),n=Array.from({length:5},()=>t()),r=[t(),t()];e.samples=Math.min(4,i.capabilities.maxSamples),e.depthTexture=new Ba(1,1,Jn);const s=new f2,o=(m,_)=>new Fe({vertexShader:u2,fragmentShader:h2+_,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(m).map(([S,x])=>[S,{value:x}]))}),a=o({img:null,stepSize:new Mt},`
  uniform sampler2D img;
  uniform vec2 stepSize;
  void main(){
    vec2 d=stepSize;
    vec3 a=texture2D(img,st-d).rgb+texture2D(img,st+d).rgb;
    d.x=-d.x;
    a+=texture2D(img,st+d).rgb+texture2D(img,st-d).rgb;
    gl_FragColor=vec4(a*.25,1.);
  }`),l=o({avg:n[4].texture,previous:null,dt:0},`
  uniform sampler2D avg,previous;
  uniform float dt;
  void main(){
    float sum=0.,w=0.;
    for(int j=0;j<8;j++)for(int i=0;i<12;i++){
       vec2 p=(vec2(float(i),float(j))+.5)/vec2(12.,8.);
       vec2 q=p-.5;
       float f=.11+exp(-12.*dot(q,q));
       float L=dot(textureLod(avg,p,0.).rgb,luma);
       sum+=f*log2(clamp(L,.014,3.5));w+=f;
    }
    float old=texture2D(previous,vec2(.5)).r;
    float target=clamp(pow(.148/exp2(sum/w),.42),.535,1.62);
    float factor=dt<0.?1.:1.-exp(-dt*(target>old?1.31:2.43));
    gl_FragColor=vec4(mix(old,target,factor),target,exp2(sum/w),1.);
  }`),c=o({image:e.texture,depthMap:e.depthTexture,medium:n[1].texture,soft:n[2].texture,broad:n[4].texture,exposure:null,px:new Mt,rays:new Mt,closeup:0,interior:0,time:0,grit:1},`
 uniform sampler2D image,depthMap,medium,soft,broad,exposure;
 uniform vec2 px;
 uniform float time,grit,interior,closeup;
 uniform vec2 rays;
 float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 vec3 response(vec3 x){
   x=max(x,vec3(.0));
   // Shoulder and toe for negative film, with restrained highlight desaturation.
   vec3 y=(x*(2.12*x+.079))/(x*(2.21*x+.662)+.163);
   return clamp(y,0.,1.);
 }
 float viewDepth(vec2 uv){
   float z=textureLod(depthMap,uv,0.).r;
   return .043/max(1.00000716-z,.000001);
 }
 // Opposite screen derivatives reject silhouette discontinuities. Nearby
 // occluders above that tangent plane darken creases between individual packs.
 vec3 pointAt(vec2 u){return vec3((u*2.-1.)*rays,-1.)*viewDepth(u);}
 vec3 shorter(vec3 a,vec3 b){return abs(a.z)<abs(b.z)?a:b;}
 float localAO(vec2 uv,float z){
   vec3 p=vec3((uv*2.-1.)*rays,-1.)*z;
   vec2 h=vec2(px.x,0.),v=vec2(0.,px.y);
   vec3 dx=shorter(pointAt(uv+h)-p,p-pointAt(uv-h));
   vec3 dy=shorter(pointAt(uv+v)-p,p-pointAt(uv-v));
   vec3 n=normalize(cross(dx,dy));
   float a=6.2831853*grain(gl_FragCoord.xy);
   vec2 dir=vec2(cos(a),sin(a));
   float occ=0.;
   float mpp=2.*px.y*rays.y*z;
   float radius=clamp(.29/mpp,3.,94.);
   for(int i=0;i<20;i++){
     float k=(.42+float(i))*.05;
     vec2 loc=round(dir*(1.48+radius*k*k))*px;
     dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
     vec3 d=pointAt(uv+loc)-p;
     float dd=dot(d,d)+.00000005;
     float above=max(0.,(dot(d,n)-.00031-.17*mpp)*inversesqrt(dd)-.076);
     occ+=above/(1.+22.*dd);
   }
   return max(.35,1.-occ*.109);
 }
 float contact(vec2 uv){
   float z=viewDepth(uv);
   if(z>42.)return 1.;
   if(interior>.005&&z<19.)return mix(1.,localAO(uv,z),interior);
   vec2 span=px*clamp(74./z,2.,17.);
   float ao=0.;
   for(int i=0;i<4;i++){
     float a=float(i)*.785398;
     vec2 offset=vec2(cos(a),sin(a))*span;
     float pa=z-viewDepth(uv+offset);
     float pb=z-viewDepth(uv-offset);
     float delta=max(0.,min(.24,pa)+min(.24,pb)-.012);
     ao+=min(delta*6.,1.)*(1.-smoothstep(.27,.85,max(abs(pa),abs(pb))));
   }
   return 1.-ao*.071;
 }
 void main(){
   vec2 q=st-.5;
   float r=dot(q,q);
   vec2 uv=.5+q*(1.-.064*r*grit);
   vec2 fringe=q*grit*r*.0033;
   vec3 c=texture2D(image,uv).rgb;
   c.r=mix(c.r,texture2D(image,uv+fringe).r,.65);
   c.b=mix(c.b,texture2D(image,uv-fringe).b,.65);
   // Close focus. Estimate CoC from the difference in inverse depth to
   // the central subject. Nearer boundaries keep a sharp silhouette.
   if(closeup>.01){
     float focus=viewDepth(vec2(.5));
     float z=viewDepth(uv);
     float coc=min(6.1,abs(1./max(.26,z)-1./max(.26,focus))*7.)*closeup;
     if(coc>.46){
       vec2 a=vec2(1.,0.);
       vec3 dof=c;float w=1.;
       for(int i=0;i<18;i++){
         vec2 tap=uv+a*sqrt((float(i)+.75)/18.)*px*coc;
         float d=viewDepth(tap);
         float weight=smoothstep(.65,.95,d/z);
         dof+=texture2D(image,tap).rgb*weight;w+=weight;
         a=mat2(-.737369,.67549,-.67549,-.737369)*a;
       }
       c=dof/w;
     }
   }
   vec3 low=texture2D(medium,uv).rgb;
   c=max(vec3(.0),c+.106*interior*clamp(c-low,-.21,.25));
   c*=contact(uv);
   vec3 light=texture2D(medium,uv).rgb*.052+texture2D(soft,uv).rgb*.082+texture2D(broad,uv).rgb*.141;
   c+=max(vec3(0.),light-.055)*vec3(1.08,.943,.864);
   c*=texture2D(exposure,vec2(.5)).r;
   c*=1.-smoothstep(.08,.61,r)*.37*grit;
   c=response(c);
   c=mix(c,vec3(dot(c,luma)),.039);
   c=pow(c,vec3(1.02,1.008,.995));
   c=mix(12.92*c,1.055*pow(c,vec3(.416667))-.055,step(.0031308,c));
   float rnd=grain(gl_FragCoord.xy+fract(time*12.7)*197.)+grain(gl_FragCoord.yx+time*12.)-1.;
   c+=.029*grit*rnd*(1.-.67*dot(c,luma));
   gl_FragColor=vec4(c,1.);
 }`);let u=!0,f=0;function p(m,_){s.material=m,i.setRenderTarget(_),s.render(i)}return{source:e,get meter(){return r[f]},setGrit(m,_){c.uniforms.grit.value=+m,c.uniforms.closeup.value=_},size(m,_){e.setSize(m,_);for(const S of n)m=Math.max(1,m>>1),_=Math.max(1,_>>1),S.setSize(m,_);c.uniforms.px.value.set(1/e.width,1/e.height)},draw(m,_,S,x){i.setRenderTarget(e),i.render(m,_);let d=e;for(let h=0;h<n.length;h++){const v=n[h];a.uniforms.img.value=d.texture,a.uniforms.stepSize.value.set(.65/d.width,.65/d.height),p(a,v),d=v}l.uniforms.previous.value=r[f].texture,l.uniforms.dt.value=u?-1:x,u=!1,f^=1,p(l,r[f]);const y=_.projectionMatrix.elements,M=_.position;c.uniforms.rays.value.set(1/y[0],1/y[5]),c.uniforms.interior.value=ir.smoothstep(Math.min(10.6-Math.abs(M.x),M.z+10.6,.97-M.z),.04,.98),c.uniforms.time.value=S,c.uniforms.exposure.value=r[f].texture,p(c,null)}}}const p2={chips:["厚切りポテト","POTATO CHIPS","うすしお|のり塩|激辛|海老せん|枝豆|チーズ|醤油せんべい|ミックスナッツ|チョコ|抹茶|いちご|レモン","d52b19|187b37|ed7b12|b72129|95ba31|ffa706|6a2816|a4250f|462920|348041|eb5556|ffcf15",174,160,218,"bag"],rice:["匠のせんべい","国産米100%","熟成醤油|雪しお|特選のり|黒ごま|海老揚げ|焦がし醤油|炭火焼|大判柿の種","7c3017|19389c|143923|412f31|bd191e|d45517|292630|a81819",206,155,205,"bag"],cup:["麺の旅","ご当地ラーメン","醤油|味噌|豚骨|辛麺|海老塩|鶏白湯|カレー|焼そば","bb2616|e57613|40332b|ce1814|287cc1|1b7043|efa008|23222b",235,114,121,"cup"],sticks:["Chocco","BISCUIT STICKS","深いカカオ|いちご|抹茶|ミルク|ダブルチョコ|アーモンド|極細ビター|ほうじ茶","b81427|ff82a7|689d35|2341a8|492528|c98936|352329|ac6244",181,93,168,"box"],gummy:["つぶグミ","FRUIT JEWELS","果汁ぶどう|檸檬|温州みかん|いちご|青りんご|白桃|ソーダ|マスカット","67106b|f7cf0e|fa7213|ce1a42|4fb61f|fa91aa|0076bf|9aca1d",151,112,163,"hang"],cookies:["バターサブレ","BUTTER BISCUITS","発酵バター|北海道牛乳|メープル|チョコチップ|宇治抹茶|いちごミルク|濃厚カカオ|焦がしキャラメル","fab42c|175db8|cf4121|663122|386030|e55577|301821|993822",226,135,188,"box"],coffee:["山麓珈琲","MOUNTAIN ROAST","深煎り|モカブレンド|有機珈琲|朝の一杯|マイルド|芳醇な香り|プレミアム|カフェラテ","2c2426|91312a|1d544d|de8c29|46618e|622d42|151c32|d39958",474,138,200,"bag"],curry:["ごちそうカレー","CURRY KITCHEN","ビーフ 中辛|野菜 甘口|ポーク 辛口|バターチキン|シーフード|欧風ビーフ|スパイス|キーマカレー","862219|246444|252832|ba590a|274679|532524|b4151d|da8420",318,142,178,"box"],tea:["花日和","お茶の時間","宇治抹茶|和紅茶|アールグレイ|ほうじ茶|香る玄米茶|有機緑茶|生姜湯|ジャスミン","35793f|922431|243976|9b4f27|696c2c|163c2e|bd7b24|83973e",394,125,170,"box"],nuts:["素焼きナッツ","ROASTED NUTS","アーモンド|くるみ|香るカカオ|ミックス|やさしい塩|ビターココア|香ばし醤油|スモーク","843615|ddb154|362827|33806d|1f567f|61241b|b06816|351f19",210,112,160,"hang"]},Gi=Math.PI*2,ri="#ffd169",le="#fff3d2",Ce="#31160f";function m2(i){let t=487323;const e=()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296,n=document.createElement("canvas"),r=n.width=3584,s=n.height=2304,o=n.getContext("2d",{alpha:!1}),a=[],l=(R,B,z,G,J)=>{o.fillStyle=J,o.fillRect(R,B,z,G)};function c(R,B,z){const G=[];return a.push({w:R,h:B,paint:z,uv:G}),G}function u(R,B,z,G,...J){const Z=o.createLinearGradient(R,B,z,G);return J.forEach((Y,q)=>Z.addColorStop(q/(J.length-1),Y)),Z}function f(R,B,z,...G){const J=o.createRadialGradient(R,B,.05,R,B,z);return G.forEach((Z,Y)=>J.addColorStop(Y/(G.length-1),Z)),J}function p(R,B,z,G,J,Z=0){o.fillStyle=J,o.beginPath(),o.ellipse(R,B,z,G,Z,0,Gi),o.fill()}function m(R,B,z,G,J,Z){o.beginPath(),o.moveTo(R,B),o.lineTo(z,G),o.lineWidth=J,o.strokeStyle=Z,o.stroke()}function _(R,...B){o.fillStyle=R,o.beginPath();for(let z=0;z<B.length;z+=2)o.lineTo(B[z],B[z+1]);o.closePath(),o.fill()}const S='"Yu Gothic","MS PGothic",Arial,sans-serif',x='"Yu Mincho","Noto Serif SC",serif';function d(R,B,z,G,J,Z,Y="",q=0,V=S){o.font="900 "+G+"px "+V,o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",Y&&(o.strokeStyle=Y,o.lineWidth=q,o.strokeText(R,B,z,Z)),o.fillStyle=J,o.fillText(R,B,z,Z)}function y(R,B,z,G,J){o.save(),o.translate(R,B),o.rotate(z),o.scale(G,G),J(),o.restore()}function M(R,B,z,G){l(R,B,z,G,"#fcf8eb");for(let J=R+3;J<R+z-3;){let Z=.65+e()*1.36;l(J,B+1,Z,G-3,"#252326"),J+=Z+.48+e()*1.57}}function h(R,B,z,G,J){y(R,B,e()*.8-.4,z,()=>{const Z=G==="cookies"&&J===6,Y=G==="rice",q=Z?"#a96645":Y?"#f2a94c":"#ffcf75";p(2,8,34,23,"#3513079e"),p(0,4,34,23,Z?"#461c0b":"#a4450c"),p(0,0,34,23,f(-6,-7,39,Z?"#e59861":le,q,Z?"#632715":"#bd4600"));for(let V=0;V<68;V++){const X=e()*Gi,j=Math.sqrt(e());p(30*j*Math.cos(X),20*j*Math.sin(X),.64+e()*2,.45+e()*1.36,V%4===1?"#ffedb796":Y?"#8833098e":"#b64d065d",X)}if(Y&&J%3===2&&l(-13,-23,24,49,u(-13,0,11,0,"#151b0e","#42442e","#141b18")),!Y&&J%3===0)for(let V=-11;V<=11;V+=11)for(let X=-19;X<=19;X+=9.5)p(X,V,1.9,1.2,"#904511");if(!Y&&J%3!==0)for(let V=0;V<10;V++)p((e()-.5)*46,(e()-.5)*30,e()*3+1,e()*2+1,"#5c230f",e()*2)})}function v(R){p(0,17,79,29,"#33120282"),p(0,7,79,32,"#e2b985"),p(0,-2,81,34,le),p(0,-4,74,27,R===3?"#b22507":"#97411a");for(let B=0;B<33;B++){const z=(e()-.5)*90,G=(e()-.5)*31-4;o.beginPath(),o.moveTo(z-18,G),o.bezierCurveTo(z-3,G-24,z-5,G+16,z+17,G-4),o.strokeStyle=B%2?"#ffc463":"#ffdf90",o.lineWidth=2,o.stroke()}for(let B=0;B<3;B++)p(-44+B*12,1-B*7,22,11,"#f4b384",-.22),p(-44+B*12,-B*7,16,9,"#cf7542",-.23);p(29,4,21,12,"#fff9e0",.42),p(29,4,10,8,"#ff8b07",.33);for(let B=0;B<20;B++)p((e()-.5)*44,(e()-.5)*23,4,2,B%2?"#418c20":"#adc927",e()*3)}function g(R,B,z){if(p(0,37,93,17,f(2,39,90,"#2f0b098c","#340c0800")),R==="cup")v(B);else if(R==="cookies"||R==="rice"||R==="chips"){for(let G=0;G<4;G++)h(-48+G*25,17-G*9,1.03,R,B);h(48,19,1.2,R,B)}else if(R==="sticks")for(let G=0;G<6;G++)y(15+G*4,56,-.88+.127*G,1,()=>{m(4,4,4,-145,11,"#310d0964"),m(0,0,0,-140,7,"#ffcd7e"),m(0,-31,0,-141,10,u(-5,0,5,0,"#451609",["#b97451","#ffbad4","#c2e765","#fff6d1"][B]||"#cb7852","#5c190b","#371111"))});else if(R==="gummy")for(let G=0;G<16;G++){let J=(G%5-2)*31+e()*13,Z=22-Math.floor(G/5)*22+e()*13;p(J+3,Z+6,22,14,"#3d0a085e"),p(J,Z,20,18,f(J-5,Z-5,25,le,z,"#4b0910"),G),p(J-7,Z-10,6,3,"#ffffffb8",-.63)}else if(R==="coffee"||R==="nuts"){for(let G=0;G<44;G++)y((e()-.5)*125,(e()-.5)*50,e()*Gi,.72+e()*.5,()=>{p(2,3,13,8,"#331506a9"),p(0,0,13,8,f(-3,-3,16,R==="nuts"?"#ffdd92":"#b56435","#782909","#220c08")),m(-10,1,9,-1,1.49,R==="nuts"?"#efd593":"#210b04")});R==="coffee"&&(p(37,16,53,19,"#f1dcb5"),p(75,-2,16,14,le),p(75,-2,10,8,"#4c1d0c"),p(35,-6,39,27,u(-3,0,79,0,"#dab79a","#fffdf0","#fef9e9","#a06f42")),p(35,-19,40,14,le),p(35,-18,34,10,"#8e461e"),p(35,-18,30,9,"#230b04"))}else if(R==="curry"){p(0,7,82,36,"#f6e5bf"),p(0,4,75,32,le),p(16,4,55,28,"#7f3611");for(let G=0;G<74;G++)p(e()*54-60,e()*28-9,4,2,G%2?"#fffdf7":"#efe1c0");for(let G=0;G<17;G++)p(e()*56-9,e()*32-15,6+e()*6,6,f(0,0,38,"#ee9635","#bf4c12","#632307"),e()*3)}else{for(let G=0;G<18;G++){const J=G*Gi/18;p(Math.cos(J)*43,Math.sin(J)*25,29,8,G%2?"#78a735":"#41662e",J)}p(0,5,34,30,le),p(0,-5,34,19,"#dfcf9a"),p(0,-4,31,16,"#76a329")}}function b(R,B,z,G,J,Z,Y){const q=["rice","nuts","coffee","tea","curry"].includes(R),V=R==="gummy",X=R==="cup",j=R==="sticks";if(l(0,0,192,256,z),R==="chips"&&i)i(o,B,0,0,192,256);else{if(!q&&!X)for(let tt=0;tt<20;tt++){const it=tt*Gi/20;_("#fffbca22",99,167,99+Math.cos(it)*209,167+Math.sin(it)*209,99+Math.cos(it+.148)*209,167+Math.sin(it+.148)*209)}else if(q){l(7,6,178,244,u(0,0,178,244,ri,"#f8ecb6","#c18c35",le)),l(9,8,174,240,z);for(let tt=0;tt<32;tt++)l(11+e()*171,12,.44,226,e()>.5?"#fff9bb2c":"#10091c22")}if(V)for(let tt=0;tt<27;tt++)p(e()*192,45+e()*159,e()*8,e()*9,"#ffffff47");(X||R==="cookies"||R==="nuts")&&(_(le,-9,34,199,21,196,154,-11,172),_(ri,0,27,192,15,192,22,0,37));const $=X||R==="cookies"||R==="nuts",Q=$?Ce:le,k=q||X?x:S;(V||R==="nuts")&&p(96,16,5,5,Ce),d(J,96,Y==="hang"?38:22,X?17:12,le,158,"#231822",1.83,"Arial Black, Arial"),X?(l(6,46,34,34,"#a91818"),d("極",23,64,27,le,33,"",0,k),d(G,116,61,38,Q,136,"",0,k),d(Z,95,117,60,z,149,Ce,1.7,k),y(96,190,-.04,.98,()=>g(R,B,z)),d("熱湯 3分",96,239,18,le,134)):(j&&y(93,156,-.11,1,()=>g(R,B,z)),y(96,Y==="hang"?74:64,j?-.164:q?.016:-.078,1,()=>{d(G,2,4,V?54:42,Ce,173,Ce,q?1:5,k),d(G,0,0,j?58:V?54:42,Q,173,$?le:Ce,q?2:4,k)}),j?d(Z,96,220,18,le,131,Ce,2):(d(Z,96,115,22,$?z:ri,152,$?"#ffffff":Ce,1.9,k),y(96,176,-.05,1,()=>g(R,B,z))),!V&&!j&&d(B%2?"こだわりの逸品":"おいしさ、届けます",96,232,11,le,161,Ce,1.8))}if(Y==="bag"||Y==="hang")for(let $=0;$<9;$++){const Q=$%2?"#f9ebbb3c":"#1b170d56";l(0,$,192,1,Q),l(0,255-$,192,1,Q)}l(0,0,192,256,u(0,0,192,0,"#02020c36","#ffffff18","#ffffff01","#9f7b4506","#17041022"))}function A(R,B,z,G,J){return c(R,B,()=>{o.scale(R/192,B/256),b(z,G,J.bg,J.label,J.en,J.flavour,J.shape)})}const E={};for(const[R,[B,z,G,J,Z,Y,q,V]]of Object.entries(p2))E[R]=G.split("|").map((X,j)=>{const $="#"+J.split("|")[j],Q=Z+([0,3,7].includes(j)?0:j%3*7),k={type:R,label:B,en:z,flavour:X,bg:$,value:Q,width:Y*.001,height:q*.001,shape:V};return k.face=R==="chips"?A(256,350,R,j,k):A(180,230,R,j,k),k.side=c(59,165,()=>{l(0,0,59,165,$),l(5,27,49,96,"#fffbef");for(let tt=0;tt<19;tt++){const it=tt*4.8+30;l(8,it,17+e()*24,1.76,tt%4?"#412b1f9d":"#281c16"),tt%4||l(6,it-1.4,47,.66,"#270e0b")}M(7,129,45,18),d("原材料",29,17,13,le,48,Ce,1)}),k.price=c(134,56,()=>{const tt=j===4||j===7;l(0,0,134,56,tt?"#ffeb82":"#faf9f2"),l(2,2,6,51,tt?"#c91808":"#c1af93"),d(X+"  "+B,70,12,13,"#1b1b20",115),d(Q,43,37,28,tt?"#be1007":"#180f0c",57,"",0,"Arial Black, Arial"),d("円",78,41,15,Ce,17),d("税込",110,30,11,Ce,37),d(Math.floor(Q*1.08)+"円",110,44,11,Ce,38)}),V==="cup"&&(k.top=c(160,160,()=>{l(0,0,160,160,$),p(80,80,76,76,u(0,0,160,160,le,"#d8a15d",le)),p(80,80,72,72,$),y(80,103,-.2,.7,()=>v(j)),d(B,80,44,26,le,99,Ce,2,x),d(X,80,73,28,ri,119,Ce,2,x),l(64,127,32,18,"#b6150c"),d("あけ口",80,136,9,le,30)})),k});const w=["今週のおすすめ","地域限定","新発売","まとめ買い","人気の味","新商品"].map((R,B)=>c(186,129,()=>{l(0,0,186,129,B%2?"#efb30e":"#b10412");for(let z=0;z<20;z++){let G=z*Gi/20;_(B%2?"#ffdb2f":"#ef3329",88,87,88+Math.cos(G)*137,87+Math.sin(G)*137,88+Math.cos(G+.126)*137,87+Math.sin(G+.126)*137)}l(4,3,178,27,Ce),d("ＦＵＪＩ  ＭＡＲＴ",93,17,16,le,140),y(93,67,-.09,1,()=>d(R,0,0,46,B%2?"#bd170a":le,170,B%2?le:Ce,4)),l(4,103,178,22,le),d(B%2?"ぜひお試しください！":"数量限定・お早めに！",93,114,15,Ce,168)})),F=["おすすめ","期間限定","新発売","新商品","人気 No.1"].map((R,B)=>c(168,53,()=>{l(0,0,168,53,B%2?"#f7d12d":"#d9101b"),d(R,84,27,30,B%2?"#972110":"#fff9ce",148)})),D=["お菓子","ご当地ラーメン","今週の新商品","珈琲と紅茶","カレー特集","米菓・おつまみ","いつもの味","チョコレート","季節のおすすめ","お茶の時間"].map((R,B)=>c(616,133,()=>{const z=["#7d2715","#bf160e","#d7290a","#453325","#913a10","#7b3f12","#1a4468","#533028","#135243","#477948"][B];l(0,0,616,133,u(0,0,593,133,z,"#12171e",z)),l(0,4,616,2,ri),l(0,127,616,2,ri);for(let J=0;J<45;J++)l(e()*616,12,e()*3,109,"#ffe4aa0b");const G=["cookies","cup","chips","coffee","curry","rice","cup","sticks","nuts","tea"];y(82,69,-.197,.784,()=>g(G[B],B,z)),d(R,353,78,60,le,386,"#230804",2,x),d(["SWEETS","JAPAN NOODLES","NEW ARRIVALS","CAFE","SPICE","SNACKS","INSTANT NOODLES","CHOCOLATE","SELECTION","TEA TIME"][B],355,24,17,ri,387,"",0,"Arial Black, Arial"),l(570,14,31,99,"#ae190b"),[..."おすすめ"].forEach((J,Z)=>d(J,585,29+Z*22,19,le,25))})),U=c(252,300,()=>{l(0,0,252,300,"#d1c6b6");for(let R=5;R<252;R+=9)for(let B=4;B<300;B+=9)p(R,B+1,1.72,1.72,"#fffae7"),p(R,B,1.45,1.45,"#453631")}),O=c(14,14,()=>l(0,0,14,14,"#ffffff"));let I=4,T=4,L=0;for(const{w:R,h:B,paint:z,uv:G}of a.sort((J,Z)=>Z.h-J.h)){if(I+R+4>=r&&(I=4,T+=L+8,L=0),T+B+4>=s)throw Error("货架标签图集空间不足");L=Math.max(L,B),G.push((I+.5)/r,1-(T+B-.5)/s,(I+R-.5)/r,1-(T+.5)/s),o.save(),o.translate(I,T),o.beginPath(),o.rect(0,0,R,B),o.clip(),z(),o.restore(),o.drawImage(n,I,T,1,B,I-4,T,4,B),o.drawImage(n,I+R-1,T,1,B,I+R,T,4,B),o.drawImage(n,I-4,T,R+8,1,I-4,T-4,R+8,4),o.drawImage(n,I-4,T+B-1,R+8,1,I-4,T+B,R+8,4),I+=R+8}const C=new hn(n);return C.name="中島・商品ラベル",C.anisotropy=8,C.colorSpace=Me,{map:C,stock:E,promo:w,badge:F,header:D,peg:U,white:O}}function g2(i){const t=new Ee({map:i,vertexColors:!0,side:Te});return t.onBeforeCompile=e=>{e.vertexShader=`attribute float shine;varying vec4 film;varying vec3 point;
`+e.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     film=vec4(normal,shine);point=position;
   `),e.fragmentShader=`varying vec4 film;varying vec3 point;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 eye=normalize(cameraPosition-point);
     vec3 n=normalize(film.xyz);
     vec3 l=reflect(-eye,n);
     float edge=1.-abs(dot(n,eye));
     vec2 coord=point.xz+(3.04-point.y)*l.xz/max(.1,l.y);
     vec2 strip=abs(mod(coord,2.)-1.);
     float glint=exp(-strip.x*strip.x*34.)*(1.-smoothstep(.68,.95,strip.y))*smoothstep(.0,.36,l.y);
     float coating=film.a*(.064*edge*edge+.224*glint+.044*pow(abs(l.y),7.));
     // Reduce the diffuse fill under deep shelf lips; the thin hot spot
     // above remains visible on the crinkles and lacquered paper.
     float side=abs(n.x);
     vec2 depth2d=point.xz;
     float period=abs(mod(depth2d.y+4.91,2.0)-1.);
     outgoingLight*=.97+.049*period-.049*side;
     outgoingLight+=vec3(1.,.954,.841)*coating;
     #include <opaque_fragment>
   `)},t}function x2(i,t,e,n,r){const s=[],o=[],a=[],l=[],c=[],u=e.white,f=new qt,p=new Map;let m=r,_=-4.91,S=1,x=0;function d(F,P,D){m=F,_=P,S=Math.cos(D),x=Math.sin(D)}function y(F,P,D,U,O,I,T,L){let C=p.get(I);return C===void 0&&(f.set(I),C=[f.r,f.g,f.b],p.set(I,C)),s.push(m+F*S+D*x,P,_+D*S-F*x),a.push(U,O),o.push(T*C[0],T*C[1]*.966,T*C[2]*.915),c.push(L),c.length-1}function M(F,P,D,U){l.push(F,P,D,F,D,U)}function h(F,P,D,U,O,I,T=u,L=0,C=I){const[R,B,z,G]=T,J=y(F[0],F[1],F[2],R,B,O,I,L);y(P[0],P[1],P[2],z,B,O,I,L),y(D[0],D[1],D[2],z,G,O,C,L),y(U[0],U[1],U[2],R,G,O,C,L),M(J,J+1,J+2,J+3)}function v(F,P,D,U,O,I,T=1,L=1,C=.06){h([F-U/2,P-O/2,D],[F+U/2,P-O/2,D],[F+U/2,P+O/2,D],[F-U/2,P+O/2,D],16777215,T*L,I,C,T)}function g(F,P,D,U,O,I,T,L=1,C=.1){const R=F-U/2,B=F+U/2,z=P-O/2,G=P+O/2,J=D-I/2,Z=D+I/2,Y=[R,z,Z],q=[B,z,Z],V=[B,G,Z],X=[R,G,Z],j=[R,z,J],$=[B,z,J],Q=[B,G,J],k=[R,G,J];h(Y,q,V,X,T,L*.91,u,C,L),h(q,$,Q,V,T,L*.74,u,C),h(j,Y,X,k,T,L*.69,u,C),h($,j,k,Q,T,L*.67,u,C),h(X,V,Q,k,T,L*1.12,u,C),h(Y,j,$,q,T,L*.53,u,C)}function b(F,P,D,U,O,I,T,L){const C=F-U/2,R=F+U/2,B=D+I/2,z=D-I/2,G=P+O,J=[C,P,B],Z=[R,P,B],Y=[R,G,B],q=[C,G,B],V=[C,P,z],X=[R,P,z],j=[R,G,z],$=[C,G,z];h(J,Z,Y,q,16777215,L*.61,T.face,.31,L),h(Z,X,j,Y,16777215,L*.31,T.side,.1,L*.73),h(V,J,q,$,16777215,L*.26,T.side,.1,L*.63),h(q,Y,j,$,T.bg,L*.96,u,.25),h(X,V,$,j,T.bg,L*.42,u,.1);const Q=G-.004;h([C,Q,B+2e-4],[R,Q,B+2e-4],[R,G,B+2e-4],[C,G,B+2e-4],T.bg,L*.78,u,.08,L*1.13)}function A(F,P,D,U,O,I,T,L,C,R=!1){const[B,z,G,J]=T.face,Z=R?[0,.16,.8,1]:[0,.044,.195,.47,.8,.95,1],Y=R?4:7,q=(C()-.5)*U*.157,V=(C()-.5)*.013,X=C()*6.28,j=[],$=[];for(let Q=0;Q<Z.length;Q++){const k=Z[Q],tt=R?[0,.88,.97,0][Q]:[0,.06,.87,1,.83,.028,0][Q];for(let it=0;it<=Y;it++){const ot=it/Y,at=2*ot-1,ft=1-Math.pow(at,4),lt=(8e-4+.003*(1-tt))*Math.cos(11*at+X+k*3),ht=F+U*.5*at*(.994-.067*tt)+V*k,xt=P+O*k+(k>.87?Math.sin(ot*18.7+X)*.0015+at*q*.165:0),Lt=D+at*q+.49*I*tt*ft+lt-.012*k,W=L*(.79+.23*ft)*(.54+.47*Math.min(1,k*3.2))*(.87+.155*C()+.082*Math.sin(ot*24+k*9)),N=y(ht,xt,Lt,B+(G-B)*ot,z+(J-z)*k,16777215,W,.87);it&&Q&&M(N-Y-2,N-Y-1,N,N-1),it===0&&j.push([ht,xt,Lt]),it===Y&&$.push([ht,xt,Lt])}}for(let Q=0;Q<Z.length-1;Q++){const k=[F,P+Z[Q]*O,D-.011-I*.45*Math.sin(Z[Q]*Math.PI)],tt=[F,P+Z[Q+1]*O,D-.011-I*.45*Math.sin(Z[Q+1]*Math.PI)];h(j[Q],j[Q+1],tt,k,T.bg,L*.36,u,.14),h(k,tt,$[Q+1],$[Q],T.bg,L*.42,u,.14)}}function E(F,P,D,U,O,I,T,L,C=!1){const R=U*.487,B=C?8:14,z=(L()-.5)*.43,G=I.bg,J=Q=>(Q-.5)*Math.PI*2;function Z(Q,k,tt,it,ot,at=!1){const ft=c.length;for(let lt=0;lt<=B;lt++){const ht=lt/B,xt=J(ht)+z,Lt=Math.sin(xt),W=Math.cos(xt),N=at?.5+.497*Lt:Math.max(.002,Math.min(.998,.5+(ht-.5)*2.26)),nt=at?.5-.497*W:Q;y(F+Lt*k*R,P+Q*O,D+W*k*R,tt[0]+(tt[2]-tt[0])*N,tt[1]+(tt[3]-tt[1])*nt,16777215,it*(at?1:.72+.28*Math.max(0,W)+.1*Lt),ot)}return ft}function Y(Q,k){for(let tt=0;tt<B;tt++)M(Q+tt,Q+tt+1,k+tt+1,k+tt)}const q=Z(.036,.76,I.face,T*.67,.22),V=Z(.937,.957,I.face,T*1.17,.24);if(Y(q,V),!C){const Q=Z(0,.776,u,T*.41,.06),k=Z(.056,.773,u,T*.73,.14);Y(Q,k)}const X=Z(.915,1.007,u,.87*T,.35),j=Z(1,1.01,u,T*1.15,.39);Y(X,j);const $=Z(1.001,1.005,I.top,T*.99,.87,!0);for(let Q=1;Q<B-1;Q++)l.push($,$+Q,$+Q+1);if(!C){const Q=D+R;h([F-.013,P+O,Q+.006],[F+.013,P+O,Q+.006],[F+.014,P+O,Q-.006],[F-.014,P+O,Q-.006],G,T,u,.9)}}function w(){const F=new pe;for(const[D,U,O]of[["position",s,3],["color",o,3],["uv",a,2],["shine",c,1]])F.setAttribute(D,new Vt(U,O));F.setIndex(l),F.computeVertexNormals(),F.computeBoundingSphere();const P=new ue(F,t);P.name="売場・中島 "+(n+1),i.add(P)}return{frame:d,quad:h,front:v,box:g,cardboard:b,bag:A,cup:E,finish:w}}const v2=[[["cookies","cookies","sticks","gummy"],["sticks","cookies","gummy","nuts"]],[["coffee","tea","cookies","rice"],["chips","chips","rice","nuts"]],[["cup","cup","cup","curry"],["gummy","nuts","sticks","cookies"]],[["coffee","coffee","tea","tea"],["tea","rice","coffee","tea"]],[["curry","cup","cup","curry"],["curry","rice","chips","rice"]]],_2=[["cookies","rice"],["cup","cup"],["chips","sticks"],["coffee","nuts"],["curry","tea"]],Sr=15393487,bs=10656401;function M2(i,t){let e=9873132;const n=()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296,r=m2(t),s=r.stock,o=g2(r.map),a=[-4.32,-1.59,1.44,4.14,6.84];for(let c=0;c<5;c++){let M=function(h,v,g,b,A,E){const w=s[b],F=w[0],P=F.shape==="hang",D=b==="cup",U=D?7:F.shape==="bag"?5:6,O=.299,I=(f-O)/U,T=Math.max(3,Math.floor((v-.02)/(F.width+.004))),L=(v-.02)/T,C=E?.32:.385,R=A*2+c*5+Math.floor(n()*3),B=h-v/2+.01,G=[9382172,12068112,13050639,5652016,8534295][c];m(h,.18+f*.5,g-C-.006,v-.02,f-.242,r.peg,.47,.53);for(let J=0;J<U;J++){const Z=O+J*I,Y=g-(J>1?.012*(J-1):0),q=P&&J>=2,V=C+Y-g,X=(.73+.32*J/(U-1))*(E?1.08:1);if(!q){_(h,Z-.01,Y-V*.5,v,.02,V,Sr,.84);for(const tt of[-1,1])_(h+tt*(v*.5-.021),Z-.028,Y-V*.52,.021,.031,V*.9,bs,.78)}const j=q?Z+I-.018:Z-.009;if(_(h,j,Y,v,.036,.021,E?G:13024425,.89),_(h,j+.017,Y+.01,v,.004,.012,16379868,1.06,.55),_(h,j-.017,Y+.009,v,.005,.014,bs,.69,.41),!q&&(_(h,Z+.025,Y-.014,v,.004,.005,15195597,1.02,.48),J>0&&J<U-1))for(const tt of[-1,1])_(h+tt*(v*.5-.011),Z+.014,Y-.014,.006,.028,.006,bs);let $=0,Q,k;for(let tt=0;tt<T;tt++){const it=$===0;it?(k=(R+J*3+Math.floor(tt*.63)+Math.floor(n()*2))%w.length,b==="chips"&&c===1&&A===0&&(k=(k+5)%12),Q=w[k],$=n()>.81?2:1):$--;const ot=B+L*(tt+.5),at=Math.min(Q.width,L*.937),ft=Math.min(I-(q?.051:.037),F.height*(.94+n()*.086)),lt=Y-.021,ht=n()>.907?.049:n()*.018,xt=X*(.92+n()*.12),Lt=!E&&tt>0&&tt<T-1&&n()<.032;if((it||n()<.28)&&m(ot,j,Y+.0109,Math.min(.087,L*.89),.0303,Q.price,.94,.8,.28),D){const N=at*.5;Lt||d(ot,Z+5e-4,lt-N-ht,at,ft,Q,xt,n),d(ot,Z+5e-4,lt-N-.13-ht,at,ft,Q,xt*.68,n,!0)}else if(Q.shape==="box"){const N=b==="sticks"?.04:.074;Lt||S(ot,Z,lt-ht-N/2,at,ft,N,Q,xt),S(ot,Z,lt-ht-N*1.5-.005,at,ft,N,Q,xt*.69),b==="sticks"&&S(ot,Z,lt-ht-N*2.5-.011,at,ft,N,Q,xt*.54)}else{const N=P?.04:.077,nt=ft,ct=q?j-nt-.01:Z+4e-4,mt=lt-N*.52-ht;Lt||x(ot,ct,mt,at,nt,N,Q,xt,n),x(ot,ct,mt-N-.012,at,nt,N,Q,xt*.59,n,!0),q&&(_(ot,j-.021,Y-V*.5-.011,.006,.005,V,8616815,.87,.52),_(ot,j-.009,Y-.013,.006,.033,.006,10392967,.88,.6))}}if(J>0&&(J===2&&E||n()<.24)){const tt=h+(n()-.5)*v*.62,it=n()<.39,ot=it?.071:.038,at=it?.094:.043,ft=it?.142:.128;_(tt,j-.011,Y+.021,.044,.036,.013,15459541,.94,.47),_(tt,j-ot,Y+.022,ft+.005,at+.005,.002,Sr,.89);const lt=it?r.promo:r.badge;m(tt,j-ot,Y+.024,ft,at,lt[Math.floor(n()*lt.length)],1.08,.91,.33)}}P||_(h,f-.005,g-C+.024,v,.013,.073,bs,.84)};var l=M;const u=a[c],f=[1.66,1.7,1.68,1.62,1.69][c],{frame:p,front:m,box:_,cardboard:S,bag:x,cup:d,finish:y}=x2(i,o,r,c,u);_(0,.167,-.002,.861,.112,4.706,4275e3,.7),_(0,.227,0,.938,.065,4.795,Sr,.81),_(0,.267,0,.938,.018,4.795,7629153,.64),_(0,f*.5+.125,0,.054,f-.251,4.044,11640969),_(0,f+.017,0,.114,.037,4.096,Sr,1.05);for(const h of[-1,1]){p(u,-4.91,h*Math.PI/2);for(let v=0;v<=4;v++){const g=(v-2)*1.008;_(g,.129+f*.5,.056,.029,f-.248,.056,12299670,.83);for(let b=0;b<25;b++)m(g,.32+b*.052,.085,.009,.028,r.white,.059,.53)}for(let v=0;v<4;v++){const g=(v-1.5)*1.008*h;M(g,1.005,.45,v2[c][h===1?1:0][v],v,!1)}p(u,-4.91,h>0?0:Math.PI),_(0,.13+f*.5,2.04,.89,f-.25,.034,10062191);for(const v of[-1,1])_(v*.443,f*.5+.126,2.194,.017,f-.252,.338,Sr,.82),_(v*.443,f*.5+.126,2.365,.021,f-.252,.018,10261641,.94,.53);M(0,.866,2.368,_2[c][h>0?0:1],1,!0),_(0,f+.015,2.205,.927,.036,.396,14998474,.97),_(0,f+.107,2.335,.928,.183,.029,11773583,1,.43),m(0,f+.107,2.352,.909,.168,r.header[c+(h>0?0:5)],1.16,.89)}y()}}const y2=[["ビール・チューハイ","BEER  &  SOUR","#163653","#ebbe64"],["珈琲・紅茶","COFFEE  &  TEA","#442318","#cf945a"],["緑茶・麦茶","JAPANESE TEA","#0b5445","#bcde61"],["天然水・スポーツ","WATER  &  SPORTS","#005492","#72e4f5"],["炭酸飲料","SPARKLING","#0a4087","#f54e46"],["果汁飲料","FRUIT JUICE","#a73926","#ffb937"],["牛乳・乳飲料","MILK  &  DAIRY","#005984","#eeffdb"],["栄養ドリンク","HEALTH  &  ENERGY","#153246","#ec8736"]],b2=[["金の麦","富士生","黒麦","淡麗の森","柚子酎ハイ","檸檬サワー"],["BOLD","琥珀","BLACK","カフェラテ","ミルクティー","極み無糖"],["深蒸し","新緑","香る麦茶","綾ほうじ","烏龍茶","抹茶入"],["富士の水","天然水","AQUA","ION+","白桃水","純水"],["Cola","Zero","Ginger","ラムネ","SODA","レモン"],["温州みかん","りんご","朝の野菜","もも","ぶどう","パイン"],["高原牛乳","牧場ミルク","いちご","珈琲牛乳","のむヨーグルト","豆乳"],["VITA","C1000","強炭酸","元気","BOOST","黒酢"]],hf=[["e5ae48","eae9dd","1c2633","49a368","c4dc8c","f5f6ec"],["b48855","48311e","12151c","efd6aa","b8563e","14426e"],["2e7a2b","a8cc43","f6e2a8","e99e46","712822","145843"],["effcfc","ddf3ff","217ddd","153aac","f1d6ed","f3f5ed"],["c21621","101524","106238","1faecc","2458b3","f2eb4f"],["f18120","fff6dc","a21d14","fbc7ba","693775","f8df42"],["e7f5f8","217cc1","f195ae","deb98a","ecfffc","f0e7c4"],["cc3124","fccc23","202d38","efd0a5","1e2629","531933"]],df=[[!1,!1,!0,!0,!1,!1],[!1,!0,!0,!1,!0,!0],[!0,!1,!1,!1,!0,!0],[!1,!1,!0,!0,!1,!1],[!0,!0,!0,!0,!0,!1],[!0,!1,!0,!1,!0,!1],[!1,!0,!1,!1,!1,!1],[!0,!1,!0,!1,!0,!0]],di=[];for(let i=0;i<8;i++)for(let t=0;t<6;t++){const e=["can",t<3?"can":"pet","tea","water","pet",t%3?"pet":"carton","carton","can"][i],n=i===6||i===1&&t>=3,r=[11761441,5384725,[13084212,10726458,11102243,13072181,6892567,9344796][t],13103100,[3283480,2431003,10118424,10542316,10018030,16051568][t],[16493855,15519356,11353631,15974818,8602469,15910194][t],16710374,12019991][i],s=[218,138,128,118,152,168,178,198][i]+[0,20,10,0,-10,20][t],o="#"+hf[i][t],a=i===2?[155689,7447852,2180523,15190667,8468264,1337129][t]:i===3?[15466495,2780602,15856895,15597567,16303318,3835535][t]:i===4?[14954270,1513502,15905586,546477,2525134,16770620][t]:15920867;di.push({name:b2[i][t],family:i,j:t,color:o,kind:e,liquid:n?15648150:r,cap:a,price:s,dark:df[i][t]})}function S2(){const e=document.createElement("canvas");e.width=3072,e.height=2048;const n=e.getContext("2d",{alpha:!1}),r="#fffce8",s="#102038",o="#d0261b";let a=73673;const l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c='"Yu Gothic","Noto Sans JP","Microsoft YaHei",sans-serif',u='"Yu Mincho","MS Mincho","SimSun",serif',f=(P,D,U,O,I)=>{n.fillStyle=I,n.fillRect(P,D,U,O)},p=(P,D,U,O,I,T=0)=>{n.fillStyle=I,n.beginPath(),n.ellipse(P,D,U,O,T,0,Math.PI*2),n.fill()},m=(P,...D)=>{n.fillStyle=P,n.beginPath();for(let U=0;U<D.length;U+=2)n.lineTo(D[U],D[U+1]);n.fill()};function _(P,D,U,O,...I){const T=n.createLinearGradient(P,D,U,O);return I.forEach((L,C)=>T.addColorStop(C/(I.length-1),L)),T}function S(P,D,U,O,I,T=1024,L=800,C=c){n.fillStyle=I,n.font=L+" "+O+"px "+C,n.textAlign="center",n.textBaseline="middle",n.fillText(P,D,U,T)}function x(P,D,U,O,I,T=u,L=53){const C=O/P.length;for(let R=0;R<P.length;R++)S(P[R],D,U+C*(R+.5),Math.min(C+3,L),I,L,800,T)}function d(P,D,U,O,I){n.save(),n.translate(P,D),n.beginPath(),n.rect(0,0,U,O),n.clip(),I(U,O),n.restore();const T=3;return n.drawImage(e,P,D,U,1,P,D-T,U,T),n.drawImage(e,P,D+O-1,U,1,P,D+O,U,T),n.drawImage(e,P,D-T,1,O+2*T,P-T,D-T,T,O+2*T),n.drawImage(e,P+U-1,D-T,1,O+2*T,P+U,D-T,T,O+2*T),[(P+.5)/3072,1-(D+O-.5)/2048,(P+U-.5)/3072,1-(D+.5)/2048]}function y(P,D,U,O){const I=["#ff9921","#ce382b","#ef461f","#f88a7b","#864596","#edc61d"][O];if(p(P,D,U,U*.91,_(P-U,D-U*.54,P+U,D+U,r,I,"#6d1e14")),p(P-U*.29,D-U*.38,U*.31,U*.18,"#ffffefa2",-.46),O===0||O===5){p(P,D,U*.88,U*.8,"#fff6b3");for(let T=0;T<8;T++){const L=T*.7854;n.save(),n.translate(P,D),n.rotate(L),m(I,2,0,U*.77,-U*.27,U*.81,0,U*.77,U*.27),n.restore()}}p(P+U*.5,D-U*.93,.48*U,.167*U,"#22653e",-.62)}function M(P,D,U,O){n.save(),n.translate(P,D),n.rotate(O),n.fillStyle=_(0,-U*.36,0,U*.36,"#cbef56","#55a026","#0c572f"),n.beginPath(),n.moveTo(-U,0),n.quadraticCurveTo(-U*.1,-U*.74,U,0),n.quadraticCurveTo(-U*.1,U*.74,-U,0),n.fill(),f(-U,0,1.95*U,1,"#d3eb77");for(let I=-3;I<=3;I++)m("#ffffff44",I*U*.19,0,I*U*.19+2,0,(I+1.2)*U*.19,-U*.24);n.restore()}function h(P,D,U,O){n.save(),n.translate(P,D),n.scale(U,U),m(O,-1,0,-.56,-.15,-.14,-.56,.12,-.56,.51,-.18,1,0),m("#fffaf1",-.47,-.248,-.14,-.56,.12,-.56,.41,-.27,.15,-.35,.092,-.24,-.08,-.39,-.19,-.29,-.21,-.36),n.restore()}function v(P,D,U){const{color:O,name:I,family:T,j:L,dark:C}=P,R=C?r:"#112b40",B=C?"#f9d473":"#16345c";if(f(0,0,D,U,O),T===0){f(0,0,D,U,_(0,0,D,U,O,"#ffffff4e","#331a071e",O));for(let z=99;z>=77;z-=6)n.strokeStyle=B,n.lineWidth=1.1,n.beginPath(),n.arc(124,109,z,0,6.29),n.stroke();p(124,108,77,77,C?"#172631":r),h(124,86,59,"#20334d"),S(I,124,119,43,R,168,900,u),S(L<4?"MALT  •  LAGER":"FRUIT  SOUR",124,153,13,R,153),f(0,192,D,33,"#1e3147"),S(L<4?"生ビール     5%":"果実のお酒    4%",124,209,19,"#f4df9a",187),L>=4&&y(193,159,26,5)}else if(T===1){f(0,10,D,4,"#cead6a"),f(0,U-25,D,4,"#c1a067");for(let z=0;z<21;z++)f(z*12,0,1.3,U,"#ffffff12");for(let z=0;z<3;z++)p(104+z*23,51+Math.sin(z*3)*4,10,16,"#d2af70",.48),p(103+z*23,50,2,12,"#492419",.48);S("FUJI  ROASTERS",124,86,18,R,173,600,u),S(I,124,129,52,R,188,900,u),S("香り、深まる。",124,168,18,B,175),S(L<3?"焙煎珈琲  185g":"低温抽出  500ml",124,199,13,R,130)}else if(T===2){for(let z=0;z<45;z++){const G=l()*D,J=l()*U;p(G,J,12+l()*45,2+l()*8,"#fffdd515",-.6)}f(0,0,D,11,"#d6bd63"),f(0,U-17,D,6,"#e2c471"),f(83,11,82,U-28,C?"#fbf3d8":L===1?"#1b6229":"#f8f3d1"),f(86,12,1.7,U-29,"#b19d55"),f(160,12,2,U-29,"#b19d55");for(let z=0;z<7;z++)M(z%2?40:210,33+z*31%202,36+l()*18,-.7+z*.37);x(I,124,22,173,L===1?r:"#113623",u,61),x("国産茶葉",179,27,81,R,c,17),f(60,91,20,46,"#b02919"),x("特選",70,94,39,"#ffeabc",u,16),S("FUJI  CHA",125,210,12,L===1?r:"#82561a",80)}else if(T===3){for(let z=0;z<5;z++){const G=101+z*15;m("#4abde154",0,G+15,122,G-20,183,G-38,D,G-35,D,U,0,U)}h(124,183,156,C?"#80bfe6":"#1986bd"),f(0,183,D,55,_(0,181,0,229,"#23aae0","#125ab5")),S(L===2||L===3?"SPORTS  DRINK":"富士山麓の恵み",124,30,16,R,160),S(I,124,75,51,R,188,900,L<2?u:c),S("NATURAL   MINERAL   WATER",124,204,13,"#fff",194),S("500 ml",124,222,10,"#e5fbff")}else if(T===4){for(let z=0;z<65;z++){const G=l()*5;p(l()*D,l()*U,G,G,"#ffffff52")}m("#fffdeb",-5,171,71,165,139,152,224,121,266,119,205,139,132,174,48,186,-5,180),n.save(),n.translate(125,114),n.rotate(-.2),n.transform(1,0,-.14,1,0,0),S(I,0,0,74,R,190,900,L<3?u:c),n.restore(),S("SPARKLING",125,51,17,R,145),S("強炭酸   爽快な刺激",126,209,15,R,156),L===5&&y(169,167,30,5)}else if(T===5){p(128,183,126,78,"#fffed98f");for(let z=0;z<4;z++)y(z*52+36,172+Math.sin(z*4)*14,37+z*2,L);S("果実の時間",124,29,18,R,152,700,u),S(I,124,71,51,R,193,900,u),S("果汁 100%",124,112,20,R,145),f(0,U-19,D,19,"#073e2b"),S("フジマートの自信作",124,U-9,13,r)}else T===6?(p(117,230,194,134,"#067fbf39"),h(124,185,152,"#2176ba"),p(69,218,127,46,"#4c9339"),p(199,226,132,51,"#7fba47"),S("富士高原",124,27,16,R,128),S(I,124,79,62,R,231,900,u),S("生乳使用",124,115,16,R,126),S("500 ml",124,211,17,r),L===2&&y(183,187,30,3)):(m("#fff7cd9e",173,11,79,113,116,119,89,180,192,73,145,72),S(I,124,121,62,R,190,900,c),f(0,173,D,32,o),S("ENERGY+",124,189,22,r));for(let z=0;z<1e3;z++)f(l()*D,l()*U,l()*2,1,z%2?"#210f0d18":"#ffffee2b");f(0,0,D,2,"#0009"),f(0,U-2,D,2,"#0008")}const g=[],b=[],A=[],E=[];for(let P=0;P<di.length;P++){const D=di[P],U=P%12*256+4,O=Math.floor(P/12)*320+4;g.push(d(U,O,248,236,(I,T)=>v(D,I,T))),b.push(d(U,O+244,248,68,(I,T)=>{const L=P%5===1;f(0,0,I,T,L?"#fff19b":"#f8f7eb"),f(0,0,I,4,L?o:"#19668f"),S("フジ  "+D.name,56,19,15,s,106,500),S(D.price+"円",176,29,36,L?o:"#13191d",119),S("税込 "+Math.floor(D.price*(D.family===0?1.1:1.08))+"円",188,55,15,s,99,500);for(let C=0;C<41;C++)f(9+C*2.5,34,1+l()*1.48,20,"#191a1c");S("4  84"+(7222013451+P),59,60,7.5,s,102)}))}for(let P=0;P<8;P++){const[D,U,O,I]=y2[P];A.push(d(4+1536*(P%2),1284+Math.floor(P/2)*127,1528,119,(T,L)=>{f(0,0,T,L,_(0,0,0,L,O,O,"#0e2840")),f(0,0,T,5,I),f(0,L-8,T,4,I);for(let C=0;C<12;C++)f(1+C*128,5,1,L-12,"#ffffff0a");for(let C=0;C<30;C++){const R=2+l()*15;p(1123+l()*407,l()*L,R,R,"#ffffff26")}if(S("0"+(P+1),77,53,59,"#fff",103,800),S("FUJI MART",77,92,14,I,91),f(156,22,2,75,"#ffffff6b"),S(D,676,48,56,"#ffffff",759),S(U.split("").join(" "),676,91,17,I,690,600),P===2)for(let C=0;C<9;C++)M(1165+C*38,64+Math.sin(C*5)*17,56,Math.sin(C*2));else if(P===5||P===4)for(let C=0;C<5;C++)y(1165+C*75,72+Math.sin(C*4)*27,44,C);else if(P===1)for(let C=0;C<16;C++){const R=1158+l()*345,B=l()*121,z=l()*6;p(R,B,17,29,"#8e5537",z),p(R,B,2,23,"#d19b60",z)}else if(P===3||P===6)h(1292,136,232,"#43a1ca");else for(let C=0;C<4;C++){const R=1175+81*C,B=22+Math.cos(C*2)*20;f(R,B,62,111,_(R,0,R+62,0,"#89918c","#fffceb","#888b88")),f(R+2,B+5,58,100,hf[P][C].replace(/^/,"#")),S(di[P*6+C].name,R+31,B+54,17,df[P][C]?r:s,53)}f(0,0,T,119,_(0,0,0,119,"#00000042","#ffffff06","#00000021"))})),E.push(d(4+384*P,1792,376,249,(T,L)=>{const C=["今夜の一杯","深いコク","新茶入荷","富士の天然水","爽快！","果実の恵み","産地直送","元気チャージ"][P];f(0,0,T,L,r),f(4,4,T-8,L-8,o),f(11,11,T-22,L-22,"#ffe15e"),f(10,10,T-20,74,o),S(C,T/2,46,51,r,T-42),S("お 買 得",187,111,29,s,309),S(di[P*6+1].price+"円",166,180,89,o,262,900),x("税別",324,144,73,o,c,25),m("#ed2c19",11,159,35,180,11,201)}))}f(3065,1802,7,11,"#fff");const w=[3068/3072,1-1807/2048,3068/3072,1-1807/2048],F=new hn(e);return F.name="飲料  •  商品と棚札",F.colorSpace=Me,F.anisotropy=8,{map:F,labels:g,tickets:b,headers:A,pops:E,white:w}}function E2(i){const t=S2(),e=t.white,n=new $e;n.name="フジマート • 冷蔵飲料",i.add(n);let r=111733;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=Math.PI,a=new Fe({name:"冷蔵棚の照明",uniforms:{labels:{value:t.map}},vertexShader:`
     attribute vec4 tint;
     varying vec3 c;
     varying vec2 st;
     varying vec3 n,eye;
     varying float gloss;
     void main(){
       st=uv;c=tint.rgb; gloss=tint.a;
       vec4 p=modelMatrix*vec4(position,1.);
       eye=cameraPosition-p.xyz;
       n=mat3(modelMatrix)*normal;
       gl_Position=projectionMatrix*viewMatrix*p;
     }`,fragmentShader:`
     uniform sampler2D labels;
     varying vec3 c;
     varying vec2 st;
     varying vec3 n,eye;
     varying float gloss;
     void main(){
       vec3 N=normalize(n),V=normalize(eye);
       vec3 lit=texture2D(labels,st).rgb*c;
       // Cool linear LED strips reflected in the packaging.
       vec3 R=reflect(-V,N);
       float p=dot(R.xz,vec2(.7071));
       float q=exp(-64.*p*p)+.43*exp(-39.*(p-.68)*(p-.68));
       float rim=pow(max(.0,1.-abs(dot(N,V))),2.);
       lit+=gloss*(.4*q+.11*rim)*vec3(.79,.96,1.);
       gl_FragColor=vec4(lit,1.);
     }`}),l=new Fe({name:"防曇ガラス",transparent:!0,depthWrite:!1,vertexShader:`
    varying vec2 st;
    varying vec3 ray,p;
    void main(){
     st=uv;
     vec4 w=modelMatrix*vec4(position,1.);
     p=w.xyz;ray=transpose(mat3(modelMatrix))*(cameraPosition-p);
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:`
    varying vec2 st;
    varying vec3 ray,p;
    float hash(vec2 w){return fract(43758.543*sin(dot(w,vec2(12.937,78.72))));}
    void main(){
      vec3 d=normalize(ray);
      vec2 edge=min(st,1.-st);
      float fog=pow(1.-smoothstep(0.,.097,min(edge.x,edge.y*2.)),2.);
      vec2 t=st*vec2(143.,298.);
      float seed=hash(floor(t));
      float dew=step(.76,seed)*(1.-smoothstep(.024,.21,length(fract(t)-vec2(.4,seed*.65))));
      float grazing=pow(1.-max(.0,d.z),3.);
      float frost=(.052+.21*fog+.27*grazing)+dew*(.058+.48*fog);
      float down=max(.04,-d.y);
      vec2 xy=vec2(p.x+p.z,0.)+(3.1-p.y)*vec2(-d.x,d.z)/down;
      vec2 delta=abs(mod(xy,2.)-1.);
      float stripe=exp(-54.*delta.x*delta.x)*(1.-smoothstep(.52,.89,delta.y))*smoothstep(.09,.28,-d.y);
      // The window across the aisle and narrow upright LEDs at the door seals.
      float rail=exp(-820.*pow(abs(fract(st.x*.84-d.x*.27)-.16),2.));
      float band=exp(-512.*pow(abs(st.y-.43-.45*d.y),2.))*smoothstep(.11,.57,abs(d.x));
      vec3 rim=vec3(.94,.84,.73)*band+vec3(.71,.82,1.)*rail;
      gl_FragColor=vec4(mix(vec3(.135,.231,.304),vec3(2.56,2.43,2.21),stripe)+rim,frost+stripe*.061);
    }`}),c=new Map;function u(d){return c.has(d)||c.set(d,new qt(d)),c.get(d)}function f(){const d=[],y=[],M=[],h=[],v=[];function g(P,D,U,O,I,T,L=1,C=0,R=0,B=0,z=1){d.push(P,D,U),y.push(O,I),h.push(R,B,z);const G=u(T);M.push(G.r*L,G.g*L,G.b*L,C)}function b(P,D,U,O,I,T=1,L=e,C=0,R=1){const B=d.length/3;g(...P,L[0],L[1],I,T*R,C),g(...D,L[2],L[1],I,T*R,C),g(...U,L[2],L[3],I,T,C),g(...O,L[0],L[3],I,T,C),v.push(B,B+1,B+2,B,B+2,B+3)}function A(P,D,U,O,I,T=e,L=1,C=16777215,R=1,B=0){const z=P-O/2,G=P+O/2,J=D-I/2,Z=D+I/2;b([z,J,U],[G,J,U],[G,Z,U],[z,Z,U],C,L,T,B,R)}function E(P,D,U,O,I,T,L,C=1,R=0){const B=P-O/2,z=P+O/2,G=D-I/2,J=D+I/2,Z=U+T/2,Y=U-T/2;A(P,D,Z,O,I,e,C,L,.84,R),b([B,J,Z],[z,J,Z],[z,J,Y],[B,J,Y],L,C*1.3),b([B,G,Y],[z,G,Y],[z,G,Z],[B,G,Z],L,C*.48),b([z,G,Z],[z,G,Y],[z,J,Y],[z,J,Z],L,C*.63),b([B,G,Y],[B,G,Z],[B,J,Z],[B,J,Y],L,C*.75)}function w(P,D,U,O,I,T,L){const C=di[T],R=O*.5,B=(s()-.5)*.31;if(C.kind==="carton"){E(P,D+.41*I,U,O,.82*I,O,C.color,.58),A(P,D+.41*I,U+R+5e-4,O,.82*I,t.labels[T],L,16777215,.61,.12),b([P-R,D+I*.82,U+R],[P+R,D+I*.82,U+R],[P+R,D+I*.97,U],[P-R,D+I*.97,U],C.color,1.1),E(P,D+.982*I,U,O,.035*I,.006,16775651,L);return}const z=9,G=[],J=[];for(let X=0;X<=z;X++){const j=(X/z-.5)*o*2+B;G.push(Math.sin(j)),J.push(Math.cos(j))}function Z(X,j,$,Q,k=e){let tt=d.length/3;for(let it=0;it<X.length;it++){const[ot,at,ft,lt]=X[it];for(let ht=0;ht<=z;ht++){const xt=G[ht],Lt=J[ht],W=Math.min(1,Math.max(0,(ht/z-.5)*1.74+.5)),N=.43+.57*Math.max(0,Lt)+.097*Math.sin(ht*4.3);if(g(P+R*at*xt,D+I*ot,U+R*at*Lt,k[0]+W*(k[2]-k[0]),k[1]+lt*(k[3]-k[1]),j,$*ft*N,Q,xt,0,Lt),it&&ht){const nt=tt+(z+1)*it+ht;v.push(nt-z-2,nt-z-1,nt,nt-z-2,nt,nt-1)}}}}function Y(X,j,$){const Q=d.length/3;for(let k=0;k<z;k++)g(P+R*X*G[k],D+I*j,U+R*X*J[k],...e.slice(0,2),$,.91);for(let k=1;k<z-1;k++)v.push(Q,Q+k,Q+k+1)}if(C.kind==="can"){Z([[0,.87,.45,0],[.042,1,.95,.04],[.891,1,1.18,.91],[.954,.86,1,.99]],16777215,L,.48,t.labels[T]),Z([[.947,.86,.5,0],[.961,.916,1.79,0],[1,.91,1.35,0]],14082529,L,.72),Y(.91,1,12107201);return}const q=C.kind==="water"?.235:.095,V=C.kind==="water"?.682:.755;Z([[.001,.82,.2,0],[.044,1,.8,0],[q,.965,.88,0]],C.liquid,L,.77),Z([[q,.98,.73,0],[V,.98,1.13,1]],16777215,L,.32,t.labels[T]),Z([[V,.97,.72,0],[V+.043,1,1.32,0],[.878,.45,.88,0],[.908,.41,1.45,0]],C.liquid,L,.82),Z([[.902,.49,.41,0],[.917,.515,1.22,0],[.99,.496,.92,0]],C.cap,L,.23),Y(.496,.99,C.cap)}function F(P,D,U){const O=new pe;for(const[T,L,C]of[["position",d,3],["uv",y,2],["normal",h,3],["tint",M,4]])O.setAttribute(T,new Vt(L,C));O.setIndex(v),O.computeBoundingSphere();const I=new ue(O,D);return I.name=U,P.add(I),I}return{box:E,plane:A,bottle:w,finish:F}}const p=[],m=15002610,_=2173239,S=10201525;function x(d,y,M,h,v){const g=new $e;g.position.set(d,0,y),g.rotation.y=M,n.add(g);const b=f(),A=f(),{box:E,plane:w}=b,F=v.reduce((D,U)=>D+U[1],0)*h;E(0,1.29,.249,F,2.36,.474,2371644,.76),E(0,2.346,.588,F,.288,.373,5726828,1.15),E(0,.225,.538,F,.21,.45,3291203,.98),E(0,.132,.572,F,.042,.332,1119256,.7);let P=-F*.5;for(const[D,U]of v){const O=h*U,I=P+O*.5,T=f(),L=f();w(I,2.345,.778,O-.014,.239,t.headers[D],1.71),E(I,2.472,.779,O,.021,.013,m,.93,.3),E(I,2.215,.775,O,.027,.046,S,.98,.15),E(I,2.187,.696,O-.042,.022,.034,14680063,3.29),E(P,2.344,.782,.022,.272,.024,7700619,.81);for(let z=0;z<U;z++){const G=P+(z+.5)*h,J=h-.079,Z=z%2===0?-1:1,Y=G+Z*(h*.5-.072);w(G,1.278,.488,h-.021,1.857,e,.67,3887204),E(G,.259,.743,h-.022,.143,.053,12108746,1.04),w(G,.259,.772,J-.045,.104,e,.87,2568252);for(let V=0;V<7;V++)E(G,.211+V*.0154,.776,J-.062,.006,.013,S,1.19,.15);for(let V=-2;V<=2;V++)E(G+V*.171,.258,.774,.005,.108,.005,8623266,.98);E(G,.343,.746,h,.043,.067,2897729,.66,.04);for(const V of[-1,1]){const X=G+V*(h*.5-.016);E(X,1.273,.637,.032,1.841,.289,m,.93),E(X,1.277,.781,.033,1.85,.021,_,1),E(X-V*.019,1.277,.758,.009,1.793,.012,14218495,3.24),E(X,1.276,.795,.015,1.849,.008,S,1.21,.27),E(X-V*.008,1.276,.797,.002,1.849,.006,m,1.12)}for(const V of[.364,2.177])E(G,V,.78,h-.037,.034,.027,_,1.2);E(Y,1.262,.834,.034,.615,.034,2634297,1,.22),E(Y-Z*.009,1.262,.852,.006,.606,.003,S,.97,.18);for(const V of[-1,1])E(Y,1.262+V*.295,.799,.036,.035,.062,3424585,.83,.11),E(Y,1.262+V*.288,.847,.037,.016,.011,10332075,.87,.13),E(G-Z*(h*.5-.028),1.267+V*.781,.802,.032,.077,.023,4673888,.76);A.plane(G,1.267,.779,h-.062,1.795,[0,0,1,1]);const q=.257;for(let V=0;V<7;V++){const X=.394+V*q;E(G,X-.014,.611,J,.024,.252,m,.93),E(G,X-.016,.739,J,.042,.013,5399922,1.1),E(G,X+.003,.744,J,.004,.013,13095124,1.32),E(G,X+.034,.735,J,.004,.005,11846351,.9,.18),E(G,X-.039,.698,J-.052,.008,.009,12184319,1.98);const j=D===6?10:D===0||D===7?12:11,$=(J-.016)/j;let Q=0,k,tt;for(let it=0;it<j;it++){if(it===Q){const mt=(z+2*V+Math.floor(s()*5))%6;k=D*6+mt;const pt=Math.min(2+Math.floor(s()*3),j-it);Q=it+pt;const Et=G+(it+.5*pt-j*.5)*$;w(Et,X-.015,.748,Math.min(.119,pt*$-.006),.034,t.tickets[k],1.28),tt=.91+.079*s()}const ot=di[k],at=G+(it+.5-j*.5)*$+(s()-.5)*.0027,ft=(.9+.23*s())*(V===0?.78:1),lt=$*(ot.kind==="carton"?.441:.41),ht=(ot.kind==="can"?ot.family===0?.171:.152:ot.kind==="carton"?.212:.229)*tt,xt=ot.kind==="can"?14278620:ot.cap,Lt=.674-s()*.014,W=s()<.039,N=ot.kind==="water"?.235:ot.kind==="can"?0:.095,nt=ot.kind==="water"?.682:ot.kind==="can"?.963:ot.kind==="carton"?.82:.755,ct=X-.002;w(at,ct+(N+nt)*ht*.5,.531,lt*1.83,ht*(nt-N),t.labels[k],.29,16777215,.72),w(at,ct+ht*.856,.527,lt*.88,ht*.24,e,.31,xt),!W&&(T.bottle(at,ct,Lt,lt*2,ht,k,ft),L.plane(at,ct+(N+nt)*ht*.5,Lt+lt,lt*2,ht*(nt-N),t.labels[k],ft*.98,16777215,.68),ot.kind!=="can"&&(L.plane(at,ct+ht*.802,Lt+lt*.6,lt*1.49,ht*.163,e,ft*.8,ot.liquid),L.plane(at,ct+ht*.94,Lt+lt*.44,lt*.97,ht*.119,e,ft*.81,xt),L.plane(at,ct+ht*N*.5,Lt+lt*.71,lt*1.86,ht*N,e,ft*.61,ot.liquid)))}}if(z===D%U){const V=G-Z*.212,X=.933+D%3*.257;w(V,X,.766,.188,.123,t.pops[D],1.18),E(V,X+.063,.767,.193,.006,.009,16245162,1.1);for(const j of[-1,1])E(V+j*.064,X+.066,.769,.012,.02,.006,m,.87)}}const C=T.finish(g,a,"冷蔵 • "+D+" • 立体"),R=L.finish(g,a,"冷蔵 • "+D+" • 遠景");C.visible=!1;const B=new K(I,1.34,.72).applyAxisAngle(new K(0,1,0),M).add(g.position);p.push({near:C,distant:R,target:B}),P+=O}b.finish(g,a,"冷蔵ショーケース"),A.finish(g,l,"保冷ガラス").renderOrder=1}return x(0,-9.72,0,1.05,[[0,3],[1,3],[2,3],[3,3],[4,3],[5,3]]),x(-9.78,-6.75,o/2,1.02,[[6,2],[7,2]]),(d,y)=>{for(const M of p){const h=y.position.distanceToSquared(M.target);M.near.visible=h<(M.near.visible?47:44),M.distant.visible=!M.near.visible}}}function T2(i){const t=[],e={},s=document.createElement("canvas");s.width=3072,s.height=2048;const o=s.getContext("2d",{alpha:!1}),a=(v,g,b,A)=>t.push({name:v,w:g,h:b,draw:A}),l=(v,g,b,A,E)=>{o.fillStyle=E,o.fillRect(v,g,b,A)},c=(v,g,b,A,E,w=0)=>{o.fillStyle=E,o.beginPath(),o.ellipse(v,g,b,A,w,0,Math.PI*2),o.fill()},u=(v,g,b,A,...E)=>{const w=o.createLinearGradient(v,g,b,A);return E.forEach((F,P)=>w.addColorStop(P/(E.length-1),F)),w},f=(v,g,b,A,E="#fff",w=2e3,F="center",P=800,D='Arial,"Yu Gothic","Meiryo",sans-serif')=>{o.fillStyle=E,o.font=P+" "+A+"px "+D,o.textAlign=F,o.textBaseline="middle",o.fillText(v,g,b,w)};function p(v,g,b,A,E,w=7){o.fillStyle=E,o.beginPath(),o.roundRect(v,g,b,A,w),o.fill()}const m=(v,g,b,A=1)=>{for(let E=0;E<b;E++)l(i()*v,i()*g,.4+A*i(),.4+A*i(),i()<.5?"#4b301624":"#fffbeb27")};function _(v,g,b){o.save(),o.translate(v,g),o.scale(b,b),c(63,8,13,13,"#ed5f24"),o.beginPath(),[0,43,16,33,34,6,52,6,74,35,95,43,62,43,48,22,39,22,27,43].forEach((A,E,w)=>{E%2||o.lineTo(A,w[E+1])}),o.fillStyle="white",o.fill(),o.restore()}a("counter",1536,176,(v,g)=>{l(0,0,v,g,u(0,0,0,g,"#082e79","#0457a7","#0050ad","#032362")),l(0,9,v,3,"#59b7eb"),l(0,g-19,v,13,"#fff"),l(0,g-21,v,7,"#ef5d27"),_(72,47,1.32),f("FUJI MART",363,77,63,"#fff",279,"center",900,"Arial Black,Arial"),l(555,32,3,87,"#40b9ef"),f("お 会 計",752,73,78,"#fff",312),f("CHECKOUT",1113,75,48,"#e2f5ff",297),f("レジ",1395,77,72,"#fff",169)});for(let v=1;v<=2;v++)a("no"+v,192,192,(g,b)=>{l(0,0,g,b,"#fffdf1"),l(6,6,g-12,b-12,v===1?"#0a7d6e":"#12569e"),f("レ ジ",96,34,34,"#fff",121),f(String(v),96,118,137)}),a("screen"+v,576,352,(g,b)=>{l(0,0,g,b,"#eff0e9"),l(0,0,g,52,"#044887"),f("FUJI MART",20,26,24,"#fff",142,"left",900,"Arial Black, Arial"),f("富士河口湖店",281,27,21,"#bee8ff",136),f("レジ  0"+v,g-14,27,23,"#fff",128,"right"),v===1?([["天然水　富士のしずく","108"],["手巻 紅しゃけ","178"],["炭火焼きとり　もも","148"]].forEach(([E,w],F)=>{l(11,62+F*49,g-22,44,F%2?"#e6ebe7":"#fff"),f(E,25,85+F*49,24,"#162d40",296,"left",600),f("1 個",375,85+F*49,20,"#506677",64),f(w+" 円",g-28,85+F*49,26,"#162d40",145,"right")}),l(11,214,g-22,87,"#064775"),f("合 計   税込",24,259,31,"#f5faff",185,"left"),f("434 円",g-29,261,60,"#fff170",243,"right"),f("お支払い方法をお選びください",g/2,323,21,"#0a558e")):(l(12,65,552,196,u(0,62,0,262,"#0f64b4","#84c4ce")),c(424,120,51,51,"#fdd88c"),o.beginPath(),o.moveTo(12,258),o.bezierCurveTo(153,251,318,222,376,122),o.lineTo(414,122),o.quadraticCurveTo(489,222,564,239),o.lineTo(564,261),o.lineTo(12,261),o.fillStyle="#204e85",o.fill(),f("いらっしゃいませ",34,123,35,"#fff",318,"left"),f("ようこそ  フジマートへ",35,171,22,"#ecf4ff",297,"left"),f("ポイントカードをお持ちですか？",g/2,307,27,"#014a7e"));for(let A=0;A<b;A+=4)l(0,A,g,1,"#13345611");l(0,0,g,b,u(0,0,g*.48,b,"#ffffff21","#ffffff00","#ffffff09"))});a("payment",288,400,(v,g)=>{l(0,0,v,g,"#f1f6f7"),l(0,0,v,56,"#044983"),f("お支払い方法",v/2,29,29),["現金","クレジット","電子マネー","コード決済"].forEach((b,A)=>{const E=A*79+70,w=["#00685e","#125596","#e76511","#9c3975"][A];p(12,E,264,66,w),f(b,158,E+36,26,"#fff",172),o.strokeStyle="white",o.lineWidth=4,o.strokeRect(27,E+21,36,24),l(29,E+27,33,4,"#fff")})}),a("tender",512,128,(v,g)=>{l(0,0,v,g,"#f8f6e8"),f("こちらの決済方法をご利用いただけます",v/2,25,22,"#194258",461),["Cash","CARD","IC","Pay","QR"].forEach((b,A)=>{p(10+A*100,52,90,59,["#197c56","#1b4399","#0c7288","#dc3430","#544798"][A],6),f(b,55+A*100,83,25,"#fff",76)})}),a("receipt",140,256,(v,g)=>{l(0,0,v,g,"#f2f2ed"),f("FUJI MART",70,22,21,"#101929",123);for(let b=0;b<12;b++){const A=44+b*12;l(11,A,i()*48+28,4,"#544d46"),l(92,A,29,4,"#4a4642")}for(let b=14;b<125;b+=2+i()*2)l(b,201,i()*2+.5,33,"#252429")}),a("pad",224,304,(v,g)=>{l(0,0,v,g,"#191b23"),l(11,12,202,81,"#acd4ca"),f("カードをタッチ",112,56,22,"#20322c",189);for(let b=0;b<12;b++){const A=15+b%3*66,E=107+Math.floor(b/3)*48;p(A,E,60,39,b===9?"#ac3828":b===11?"#029673":"#494e56",4),f(b<9?b+1:["C","0","確定"][b-9],A+30,E+20,24,"#fff",54)}}),a("hot",1024,144,(v,g)=>{l(0,0,v,g,u(0,0,v,0,"#9b2911","#d83912","#c02410"));for(let b=0;b<22;b++)l(b*48,6,24,6,"#ffd869");f("揚げたて",197,77,74,"#fff49b",323),l(391,33,3,79,"#ffee7f"),f("ホットスナック",711,74,79,"#fff8de",566),l(0,133,v,6,"#ffbf42")}),a("steam",640,104,(v,g)=>{l(0,0,v,g,u(0,0,v,0,"#7c120b","#bd2a10","#95140c")),f("ほかほか",149,53,48,"#ffc645",203),f("中 華 ま ん",435,54,58,"#fff8da",303)}),[["骨なしチキン",238],["炭火もも串",148],["ジャンボフランク",188],["牛肉コロッケ",118],["とろり肉まん",168],["ピザまん",178],["こしあんまん",158],["カレーまん",168]].forEach(([v,g],b)=>a("price"+b,328,90,(A,E)=>{l(0,0,A,E,"#fffdef"),l(0,0,9,E,"#d12d16"),l(0,E-6,A,6,"#f19718"),f(v,16,32,29,"#292322",168,"left"),f("税込",16,64,17,"#70534a",48,"left"),f(g,237,46,50,"#c32513",100),f("円",297,53,25,"#91220f")}));function x(v,g,b,A=6,E=10){o.save(),o.translate(v,g),o.rotate(b),c(0,0,A,E,u(-A,0,A,0,"#27120a","#7c4328","#2d1209")),c(-.6,.5,A*.18,E*.91,"#24150d",.18),c(A*.49,0,A*.12,E*.73,"#ce906463",.07),o.restore()}a("coffee",1280,290,(v,g)=>{l(0,0,v,g,u(0,0,v,g,"#180e0c","#532517","#25130c"));for(let b=0;b<87;b++)x(i()*478-14,i()*g,i()*6,11+i()*9,22+i()*7);c(255,155,153,109,"#070403ac"),c(245,143,143,110,"#f8efe0"),c(245,144,128,101,"#baa68d"),c(358,142,54,27,"#efe5d9"),c(358,142,40,15,"#8b7662"),c(241,131,103,85,"#f4f2e9"),c(241,131,93,76,u(158,30,310,209,"#a7571e","#271008","#4d230d"));for(let b=0;b<190;b++){const A=i()*6.283,E=i();c(241+Math.cos(A)*(87-E*9),131+Math.sin(A)*(71-E*7),i()*2+1,1.6,"#d8954f9a")}f("FUJI CAFÉ",857,105,115,"#fff4dc",710,"center",900,"Georgia,serif"),l(515,184,688,2,"#c98c46"),f("挽きたての香り、富士の麓で。",862,232,35,"#eed4a0",635)}),a("coffeeMenu",446,594,(v,g)=>{l(0,0,v,g,"#39251b"),l(6,6,v-12,g-12,"#efdbb6"),l(8,8,v-16,g-16,"#3b2419"),f("FUJI CAFÉ",223,64,57,"#fff3df",381,"center",700,"Georgia,serif"),f("香 り 高 い 一 杯",223,122,24,"#ffcb87",368),[["ホットコーヒー",130],["アイスコーヒー",140],["カフェラテ",190],["アイスラテ",210]].forEach(([b,A],E)=>{const w=198+E*81;l(31,w-40,v-62,1,"#d5ac71"),f(b,29,w,29,"#f9eddb",220,"left",500),f(A+" 円",410,w,32,"#ffd48e",140,"right")}),f("レジでカップをお求めください",223,537,21,"#ecdcbc",401)}),a("beans",466,199,(v,g)=>{l(0,0,v,g,"#271a12");for(let b=0;b<853;b++)x(i()*v,i()*g,i()*6,5+i()*4,10+i()*5);l(0,0,v,g,u(0,0,0,g,"#120701ba","#33231320","#04020374"))}),a("drinkMenu",358,204,(v,g)=>{l(0,0,v,g,"#17222a"),["HOT","ICE"].forEach((b,A)=>{const E=11+A*173,w=A?"#145689":"#b24a22";p(E,9,160,42,w,5),f(b,E+80,31,24);for(let F=0;F<2;F++)p(E,60+F*70,160,64,"#fef6e8",4),f(F?"ラテ":"コーヒー",E+80,94+F*70,23,w,145)})}),a("oven",128,380,(v,g)=>{l(0,0,v,g,"#e3ded3"),l(7,8,v-14,51,"#071a18"),f("0 00",65,33,32,"#4ddfb3",91);for(let b=0;b<12;b++){const A=8+b%2*59,E=73+Math.floor(b/2)*42;p(A,E,52,35,"#59626b",3),f(b+1,A+26,E+18,21)}p(10,328,v-20,39,"#ba391c"),f("スタート",64,348,19)}),a("mesh",480,244,(v,g)=>{l(0,0,v,g,"#141414");for(let b=0;b<85;b++)for(let A=0;A<38;A++)c(b*6,A*7,1.9,1.9,"#50514d");l(0,0,v,g,u(0,0,v,g,"#abceff31","#addaff16","#ffffff00","#a28e891d"))}),a("queue",416,256,(v,g)=>{l(0,0,v,g,"#136082"),l(7,7,v-14,g-14,"#f8f1dc"),l(12,12,v-24,g-24,"#145f86");for(const b of[-1,1])c(v/2+b*37,67,23,39,"#eef0ee",b*-.17),c(v/2+b*43,127,16,18,"#eef0ee");f("こちらでお待ちください",208,201,33,"#fff7ed",356),m(v,g,3200,3)}),a("oak",512,512,(v,g)=>{l(0,0,v,g,u(0,0,0,g,"#8d5428","#c69159","#ad7444","#82502c"));for(let b=0;b<900;b++){const A=v*i(),E=g*i();l(A,E,i()**2*5+.5,i()*695-315,i()>.55?"#4a160f24":"#ffe3c011")}m(v,g,12330)}),a("worktop",512,256,(v,g)=>{l(0,0,v,g,u(0,0,0,g,"#a5a096","#e6e2d7","#ece8db")),m(v,g,15200,1.25)}),a("hotOffer",470,406,(v,g)=>{l(0,0,v,g,u(0,0,0,g,"#cb3416","#f99825","#cf2912"));for(let b=0;b<43;b++)c(240+i()*250,180+i()*190,7,4,"#ffeb86a4",i()*6);o.save(),o.translate(236,185),o.rotate(-.32);for(let b=0;b<2460;b++){const A=i()*Math.PI*2,E=Math.sqrt(i()),w=Math.cos(A)*143*E,F=Math.sin(A)*78*E;c(w,F,4+i()*10,4+i()*7,["#893216","#d06019","#bb4e11","#efa22e","#ffd060"][Math.floor(i()*4.12+.82-.61*E)],A)}o.restore(),f("サクッと ジューシー",236,41,42,"#fff8ca",439),l(0,292,v,114,"#ffefc1"),f("フジチキ",129,345,51,"#672313",203),f("238",336,344,69,"#cd2610",151),f("円",425,365,26,"#ba2810")});for(const[v,g]of["MINT","爽 快","苺","のど飴","檸 檬","珈琲"].entries())a("mint"+v,212,122,(b,A)=>{l(0,0,b,A,["#06568f","#117451","#ad2351","#965139","#e7a700","#352018"][v]),l(4,7,b-8,3,"#d3eeed"),c(178,86,21,21,v===4?"#ffdc60":"#ffefdb"),c(158,88,18,18,"#e6dfd0"),f(g,95,58,45,"#fff",147),f(v%2?"すっきり":"SUGAR FREE",79,98,16,"#fff",111),l(0,0,b,A,u(0,0,b,0,"#05103049","#f7fdf923","#24364324"))});a("offer",420,146,(v,g)=>{l(0,0,v,g,"#ffdf35"),l(0,0,103,g,"#c42a11"),f("お得",51,72,41,"#fff",96),f("２個で",185,71,43,"#712719",130),f("30",302,66,74,"#cf3319",100),f("円引",380,79,31,"#bf2011",74)}),a("foil",450,60,(v,g)=>{l(0,0,v,g,"#fff7ea"),f("おすすめ",76,32,24,"#a53721",126),f("各種",183,32,24,"#563831"),f("128円〜",332,31,41,"#ba1b14")});let d=5,y=5,M=0;for(const{name:v,w:g,h:b,draw:A}of t.sort((E,w)=>w.h-E.h)){if(d+g+6>3072&&(d=5,y+=M+10,M=0),y+b+5>2048)throw Error("收银区图集容量不足 "+v);M=Math.max(M,b),e[v]=[(d+.5)/3072,1-(y+b-.5)/2048,(d+g-.5)/3072,1-(y+.5)/2048],o.save(),o.translate(d,y),o.beginPath(),o.rect(0,0,g,b),o.clip(),A(g,b),o.restore(),o.drawImage(s,d,y,1,b,d-5,y,5,b),o.drawImage(s,d+g-1,y,1,b,d+g,y,5,b),o.drawImage(s,d-5,y,g+10,1,d-5,y-5,g+10,5),o.drawImage(s,d-5,y+b-1,g+10,1,d-5,y+b,g+10,5),d+=g+10}const h=new hn(s);return h.name="フジマート・カウンター",h.colorSpace=Me,h.anisotropy=6,{pages:e,map:h}}function A2(i,t){const e=new $e;e.name="レジ・カウンター",e.position.set(-7.25,0,-3.98),e.rotation.y=Math.PI/2,i.add(e);const n=(D,U)=>new Ne({roughness:D,metalness:U,vertexColors:!0}),r={enamel:n(.39,.11),steel:n(.275,.64),flat:new Ee({vertexColors:!0}),food:new Ee({vertexColors:!0}),lamp:new Ee({vertexColors:!0}),print:new Ee({map:t.map,vertexColors:!0}),glass:new Ne({vertexColors:!0,transparent:!0,opacity:.136,roughness:.083,metalness:.63,depthWrite:!1,side:Te,envMapIntensity:1.2})};r.food.onBeforeCompile=D=>{D.vertexShader=`varying vec3 crumbPoint;
`+D.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      crumbPoint=position;
    `),D.fragmentShader=`
      varying vec3 crumbPoint;
      float speck(vec3 p){
        p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float chips(vec3 p){
        vec3 k=floor(p),v=fract(p);v=v*v*(3.-2.*v);
        float l=mix(mix(speck(k),speck(k+vec3(1.,0.,0.)),v.x),mix(speck(k+vec3(0.,1.,0.)),speck(k+vec3(1.,1.,0.)),v.x),v.y);
        k.z+=1.;
        float r=mix(mix(speck(k),speck(k+vec3(1.,0.,0.)),v.x),mix(speck(k+vec3(0.,1.,0.)),speck(k+vec3(1.,1.,0.)),v.x),v.y);
        return mix(l,r,v.z);
      }
    `+D.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 p=crumbPoint;
      float detail=1.-smoothstep(.002,.014,length(fwidth(p)));
      float batter=.51*chips(p*151.)+.31*chips(p*318.)+.18*speck(floor(p*625.));
      float toast=mix(.46,batter,detail);
      outgoingLight*=vec3(.94,.77,.55)*(.17+1.62*toast);
      outgoingLight+=vec3(.83,.51,.20)*smoothstep(.59,.81,toast)*.62;
      #include <opaque_fragment>
    `)};const s=new Tn,o=new He,a=new cr(1,10,6),l=new Map,c=new Map,u=(D,U)=>(c.has(D)||c.set(D,U()),c.get(D)),f=new K,p=new K,m=new qt,_=new Qt,S=new K,x=new Sn,d=new We,y=new Yt;function M(D,U,O,I,T,L,C,R,B,z,G=1,J){l.has(U)||l.set(U,{p:[],n:[],c:[],uv:[],idx:[]});const{p:Z,n:Y,c:q,uv:V,idx:X}=l.get(U),j=Z.length/3;z?.isQuaternion?x.copy(z):z?x.setFromEuler(d.set(z[0]||0,z[1]||0,z[2]||0,"YXZ")):x.identity(),_.compose(f.set(I,T,L),x,S.set(C,R,B)),y.getNormalMatrix(_),m.set(O).multiplyScalar(G);const $=D.attributes.position,Q=D.attributes.normal,k=D.attributes.uv;for(let tt=0;tt<$.count;tt++){f.fromBufferAttribute($,tt).applyMatrix4(_),p.fromBufferAttribute(Q,tt).applyNormalMatrix(y),Z.push(f.x,f.y,f.z),Y.push(p.x,p.y,p.z);let it=1;if(U==="food"){const ot=h(Math.sin(f.x*809+f.y*227+f.z*1823)*7234);it=(.77+.51*p.y+.072*p.z+.11*p.x)*(.69+.7*ot)}else(U==="flat"||U==="steel"||U==="enamel")&&(it=(.78+.25*p.y+.045*p.z-.03*p.x)*(.52+.48*Math.min(1,f.y*.99)),U!=="flat"&&(it*=1.24));q.push(m.r*it,m.g*it,m.b*it),J&&V.push(J[0]+k.getX(tt)*(J[2]-J[0]),J[1]+k.getY(tt)*(J[3]-J[1]))}if(D.index)for(const tt of D.index.array)X.push(tt+j);else for(let tt=0;tt<$.count;tt++)X.push(tt+j)}const h=D=>D-Math.floor(D),v=(D,U,O,I,T,L,C,R,B=null,z=1)=>M(s,D,U,O,I,T,L,C,R,B,z),g=(D,U,O,I,T,L,C,R,B=.01,z=null,G=1)=>{const J=u([L,C,R,B].join(":"),()=>new fr(L,C,R,1,B));M(J,D,U,O,I,T,1,1,1,z,G)},b=(D,U,O,I,T,L,C,R,B=null,z=1)=>M(a,D,U,O,I,T,L,C,R,B,z),A=(D,U,O,I,T,L,C,R=null,B=1,z=1,G=12)=>{const J=u("c"+B+"-"+G,()=>new Mi(1,B,1,G));M(J,D,U,O,I,T,L,C,L,R,z)};function E(D,U,O,I,T,L=1){const C=new K(...O),R=new K(...I),B=R.clone().sub(C),z=R.add(C).multiplyScalar(.5),G=new Sn().setFromUnitVectors(new K(0,1,0),B.clone().normalize());A(D,U,z.x,z.y,z.z,T,B.length(),G,1,L,8)}function w(D,U,O,I,T,L,C=1,R=null){if(!t.pages[D])throw Error("缺少收银标签 "+D);M(o,"print",16777215,U,O,I,T,L,1,R,C,t.pages[D])}const F=(D,U,O,I,T,L,C=11126736)=>M(o,"glass",C,D,U,O,I,T,1,L);function P(){for(const[D,{p:U,n:O,c:I,uv:T,idx:L}]of l){const C=new pe;C.setAttribute("position",new Vt(U,3)),C.setAttribute("normal",new Vt(O,3)),C.setAttribute("color",new Vt(I,3)),T.length&&C.setAttribute("uv",new Vt(T,2)),C.setIndex(L);const R=new ue(C,r[D]);R.name="レジ / "+D,e.add(R)}l.clear()}return{root:e,stamp:M,box:v,round:g,egg:b,cylinder:A,rod:E,label:w,pane:F,flush:P}}const On=Math.PI,ul=[-On/2,0,0],Fs=[On/2,0,0],pf=[0,-On/2,0],ji=2369842,gn=16775657,Le=10987944,pi=1053722,hl=4541011;function w2(i){const{box:t,round:e,cylinder:n,label:r,rod:s}=i;t("flat",3483941,0,.178,0,5.42,.134,.853),t("flat",6900534,0,.604,0,5.482,.727,.929);for(let o=-4;o<=4;o++){const a=o*.607;t("flat",12158810,a,.605,.463,.603,.702,.012),r("oak",a,.605,.4701,.6,.695,.79+o%3*.043),t("enamel",8480333,a,.604,-.468,.601,.689,.018),t("steel",Le,a,.874,-.49,.167,.024,.027)}for(const o of[-1,1])r("oak",o*2.743,.601,0,.909,.704,.72,[0,o*On/2,0]),t("steel",Le,o*2.738,.591,.467,.019,.748,.02);t("steel",9866626,0,.258,.464,5.482,.022,.027),t("steel",6707273,0,.943,.469,5.48,.062,.023),t("lamp",16767136,0,.945,.484,5.438,.009,.011,null,1.56),e("flat",15328728,0,1.008,0,5.548,.096,1.025,.016),t("steel",Le,0,.986,.512,5.512,.013,.003);for(let o=-2;o<=2;o++)r("worktop",o*1.1,1.0566,0,1.1,.998,1,ul);for(const[o,a]of[[-.955,1],[.917,2]]){t("flat",7828334,o,1.057+.001,-.089,.612,.003,.401),e("enamel",4080970,o,1.113,-.089,.593,.108,.391,.018),t("steel",9147029,o,1.153,.112,.56,.018,.021),t("flat",pi,o,1.12,.111,.438,.008,.011),n("steel",Le,o-.163,1.122,.122,.012,.008,Fs),t("enamel",3422530,o,1.271,-.128,.114,.289,.119),s("steel",Le,[o-.095,1.19,-.124],[o+.095,1.19,-.124],.032),e("enamel",ji,o,1.466,-.071,.485,.328,.09,.018),t("flat",pi,o,1.465,-.025,.455,.291,.006),r("screen"+a,o,1.468,-.0205,.438,.266,1.45),r("screen"+a,o,1.468,-.119,.425,.256,1.11,[0,On,0]),t("lamp",5692806,o+.204,1.315,-.023,.015,.004,.002,null,1.9),n("steel",Le,o-.29,1.592,-.339,.014,1.069),e("enamel",14013129,o-.29,2.071,-.339,.209,.21,.065,.009),r("no"+a,o-.29,2.071,-.305,.193,.193,2.15),r("no"+a,o-.29,2.071,-.373,.193,.193,1.37,[0,On,0]);const c=o+.319;e("enamel",4408137,c,1.145,.013,.172,.176,.188,.009),t("flat",pi,c,1.234,.016,.165,.008,.123),t("flat",gn,c,1.236,.051,.101,.006,.012),r("receipt",c,1.279,.038,.089,.086,.95,[-.32,0,0]),e("enamel",3424330,c,1.186,.277,.171,.267,.122,.014,[-.25,0,0]),r("payment",c,1.208,.338,.147,.204,1.65,[-.25,0,0]),t("lamp",3196898,c,1.327,.3,.063,.006,.013,null,2.7),e("enamel",ji,o+.096,1.105,.283,.161,.068,.211,.012,[-.2,0,0]),r("pad",o+.096,1.141,.274,.146,.194,1.15,[-1.77,0,0]),e("enamel",2908813,o-.2,1.075,.312,.286,.036,.174,.011),t("flat",1390416,o-.2,1.094,.312,.253,.002,.143),e("enamel",ji,o-.32,1.125,-.082,.128,.134,.172,.01),s("flat",ji,[o-.348,1.161,-.085],[o-.28,1.305,-.055],.024),e("enamel",3488840,o-.265,1.323,-.052,.117,.061,.124,.015,[-.23,-.25,.08]),t("lamp",12396575,o-.28,1.333,.009,.06,.01,.006,[-.23,-.25,0],1.45),t("enamel",3159354,o,.739,.475,.716,.21,.021),r("tender",o,.739,.489,.69,.181,.96),r("queue",o,.113,1.366,.637,.392,.57,ul)}for(const o of[-1.243,1.243])n("steel",Le,o,2.92,-.087,.012,.372),n("steel",7107705,o,3.075,-.087,.036,.061);e("enamel",11776167,0,2.581,-.088,3.053,.367,.153,.017),r("counter",0,2.581,-.009,3.014,.335,1.87),r("counter",0,2.581,-.167,3.014,.335,1.43,[0,On,0]),t("lamp",gn,0,2.395,-.084,2.996,.012,.097,null,2.42);for(const o of[-1,1])t("steel",10789019,o*1.499,2.58,-.081,.014,.368,.184),n("enamel",7960435,o*1.476,2.452,-.006,.009,.009,Fs)}function R2(i){const{box:t,label:e,round:n}=i,r=0;t("flat",5720382,r,1.195,-.167,.687,.275,.054);for(const s of[-1,1])t("enamel",15262159,s*.341,1.18,.105,.015,.241,.503);for(let s=0;s<3;s++){const o=1.071+s*.104,a=.394-s*.16;t("flat",14079689,r,o,a-.115,.681,.021,.228);for(let l=0;l<6;l++){const c=(l-2.5)*.108,u=(Math.floor(l/2)+s*2)%6;for(let f=0;f<2;f++)l===3&&s===0&&f===0||(t("flat",[473454,1405267,11746134,11033651,16299805,4731433][u],c,o+.052,a-.043-f*.057,.102,.071,.051,[-.155,0,0]),e("mint"+u,c,o+.057,a-.016-f*.057,.099,.063,1.01,[-.155,0,0]))}t("enamel",15065042,r,o+.019,a-.002,.678,.019,.019),t("steel",Le,r,o+.038,a+.009,.675,.005,.008)}t("flat",7620405,r,1.448,-.175,.572,.185,.016),e("offer",r,1.448,-.165,.56,.174,1.16),n("enamel",3355958,0,1.039,.494,.71,.078,.049,.008),e("foil",0,1.039,.521,.689,.066,1.13),e("hotOffer",-2.125,.593,.476,.634,.546,.94),e("hotOffer",-2.746,.614,0,.704,.571,.79,pf)}function C2(i,t){const{box:e,round:n,egg:r,cylinder:s,rod:o,label:a,pane:l,stamp:c}=i,u=[];for(let m=0;m<6;m++){const _=new Ga(1,m<3?3:2),S=_.attributes.position;for(let x=0;x<S.count;x++){const d=S.getX(x),y=S.getY(x),M=S.getZ(x),h=1+.123*Math.sin(25*d-18*M+12*y+m*31);S.setXYZ(x,d*h,y*h,M*h)}_.computeVertexNormals(),u.push(_)}function f(m,_,S,x,d){const y=(t()-.5)*.24,M=[13327129,15108130,13921564,13848340,14781740][x%5];c(u[x%6],"food",M,m,_,S,d?.067:.058,.032+t()*.005,d?.085:.078,[.08,y,.09],1.64);for(let h=0;h<9;h++){const v=(h+x)*1.618;c(u[3+h%3],"food",h%2?16759365:15169566,m+.041*Math.cos(v),_+.013+t()*.014,S+.054*Math.sin(v),.009+t()*.008,.012,.018,[.19,v,.3],1.32)}}function p(m,_,S,x){const d=[16772548,16758638,16641766,15977073][x];s("flat",14196581,m,_+.002,S,.069,.004,null,1,1.3,16),r("flat",d,m,_+.043,S,.073,.049,.072,null,1.46);for(let y=0;y<6;y++){const M=y*On/3;r("flat",d,m+Math.cos(M)*.023,_+.071,S-Math.sin(M)*.023,.033,.026,.021,[0,M+.26,-.38],1.16+y%2*.28)}r("flat",16769966,m,_+.097,S,.015,.012,.016,null,1.12)}for(const m of[!1,!0]){const _=m?2.145:-2.151,S=m?1.006:1.123,x=S/2,d=m?1.96:1.922;n("steel",10063745,_,1.105,.068,S,.097,.706,.021),e("flat",6703420,_,1.094,.424,S-.082,.044,.013);for(let M=-14;M<=14;M++)e("steel",8748409,_+M*.029,1.094,.433,.011,.042,.003);n("enamel",13025974,_,d-.075,.034,S,.147,.616,.021),e("flat",7551267,_,1.472,-.251,S-.042,.724,.042);for(const M of[-1,1]){const h=_+M*(x-.021);e("steel",Le,h,1.482,-.254,.043,.775,.064),n("flat",gn,h,1.476,.385,.047,.792,.062,.012,[-.127,0,0],1.15),e("steel",Le,h,1.476,.399,.048,.791,.009,[-.127,0,0]),l(h,1.473,.04,.568,.709,[0,M*On/2,0]),s("steel",5656908,h,1.109,.427,.009,.013,Fs)}l(_,1.478,.402,S-.048,.68,[-.127,0,0],m?14870767:16767919);const y=m?"steam":"hot";a(y,_,d-.075,.344,S-.047,.131,1.98),a(y,_-x-.002,d-.075,.027,.572,.117,1.54,pf);for(let M=0;M<3;M++){const h=1.153+M*.216,v=.414-M*.027;e("steel",9864052,_,h,.071,S-.055,.026,.524),e("flat",13343594,_,h+.016,.071,S-.098,.009,.496,null,1.3);for(let g=-10;g<=10;g++)e("steel",12564388,_+g*(S-.121)/21,h+.024,.069,.008,.01,.498);e("lamp",16768137,_,h+.197,.127,S-.074,.012,.039,null,3.9),e("flat",16768923,_,h+.197,.089,S-.071,.015,.032,null,1.84),e("enamel",gn,_,h+.032,v-.025,S-.04,.049,.054),e("steel",Le,_,h+.051,v,S-.052,.01,.021);for(const g of[-1,1]){const b=M===0?g<0?2:1:M===1?3:0,A=m?4+(M===2?g<0?2:3:M):b;a("price"+A,_+g*S*.242,h+.024,v+.014,.206,.04,1.3,[-.087,0,0])}if(m)for(let g=0;g<5;g++)for(let b=0;b<2;b++)g===1&&M===2&&b===0||p(_+(g-2)*.17,h+.029,.225-b*.213,M===2?g<3?2:3:M);else if(M===0)for(let g=0;g<8;g++){const b=_-.443+g*.126;if(g<4)for(let A=0;A<2;A++){const E=b+A*.052;r("flat",14113057,E,h+.062,.125,.028,.031,.13,[.04,-.058,0],1.49),o("flat",16765565,[E,h+.06,-.132],[E,h+.064,.097],.0055);for(let w=0;w<5;w++)e("flat",8203275,E,h+.091,.032+w*.037,.032,.003,.004,[0,-.24,0])}else{o("flat",15711081,[b,h+.056,-.158],[b,h+.066,.282],.005);for(let A=0;A<4;A++)c(u[(g+A)%6],"food",A&1?13921052:12210712,b,h+.067,A*.073,.046,.038,.042,[0,.55*A,.09],1.67)}}else for(let g=0;g<2;g++)for(let b=0;b<7;b++)M===2&&g===1&&b===2||f(_+(b-3)*.136,h+.069,.209-.203*g,b+g+M,M===1)}e("enamel",ji,_+x-.096,1.106,.434,.109,.056,.021),e("lamp",16729626,_+x-.109,1.107,.446,.043,.016,.003,null,1.88),s("lamp",4379286,_+x-.06,1.107,.447,.004,.005,Fs,1,2.18,8)}}function P2(i){const{box:t,round:e,cylinder:n,label:r,rod:s,pane:o}=i,a=-1.531,l=-2.156;t("flat",4802633,a,.165,l,3.726,.108,.634),t("steel",10066328,a,.588,l,3.785,.773,.721),e("steel",13422021,a,.991,l+.006,3.822,.069,.785,.012);for(let c=0;c<5;c++){const u=a+(c-2)*.747;t("enamel",12304313,u,.583,-1.793,.731,.723,.026),t("steel",hl,u,.844,-1.776,.448,.073,.019),t("steel",14078918,u,.86,-1.754,.435,.026,.036);for(let f=0;f<5;f++)t("flat",5395025,u,.268+f*.024,-1.777,.611,.009,.009)}t("steel",9145739,a,1.888,-2.519,3.832,1.767,.033);for(let c=0;c<116;c++)t("steel",c%2?12433835:9474187,a-1.889+c*.0328,1.872,-2.497,.009,1.65,.018);e("flat",5125671,-2.379,2.359,-2.327,1.987,.511,.254,.023),r("coffee",-2.379,2.359,-2.197,1.945,.457,1.59),t("lamp",gn,-2.379,2.101,-2.247,1.92,.013,.071,null,2.35);for(const c of[-3.061,-2.486]){e("enamel",hl,c,1.446,-2.135,.526,.839,.633,.027),e("enamel",ji,c,1.958,-2.173,.415,.196,.377,.02),r("beans",c,1.958,-1.981,.404,.155,.96),o(c,1.956,-1.978,.41,.167),e("enamel",pi,c,2.057,-2.173,.431,.036,.395,.011),t("flat",1251100,c,1.448,-1.806,.458,.749,.036),r("drinkMenu",c,1.669,-1.784,.389,.202,1.48),t("steel",12105131,c,1.536,-1.786,.47,.062,.116);const u=-1.719;for(const f of[-1,1]){const p=c+f*.211;t("steel",Le,p,1.343,-1.761,.024,.354,.13),n("steel",Le,c+f*.043,1.473,-1.743,.023,.081),n("flat",pi,c+f*.043,1.426,-1.743,.017,.026),t("lamp",16766107,p-f*.023,1.353,-1.758,.008,.261,.011,null,2.78)}t("enamel",pi,c,1.15,-1.77,.463,.068,.182);for(let f=-7;f<=7;f++)t("steel",Le,c+f*.027,1.187,-1.759,.014,.009,.142);o(c,1.344,u+.032,.401,.325),c<-3&&(n("flat",gn,c,1.25,-1.749,.052,.12,null,.73,1.16,20),n("flat",8869685,c,1.256,-1.749,.05,.064,null,.92),n("flat",gn,c,1.311,-1.749,.055,.006,null,1,1.3,20),n("flat",5384979,c,1.315,-1.749,.052,.001,null,1,1,20))}t("flat",5125157,-1.792,1.097,-2.152,.647,.139,.55);for(let c=0;c<3;c++){const u=-2.002+c*.209,f=9+c*3;n("flat",gn,u,1.206+f*.006,-2.209,.079,.142+f*.012,null,.77,1.06,16);for(let p=0;p<f;p++)n("flat",p%2?15656406:gn,u,1.259+p*.012,-2.209,.083,.007,null,1,1.05,16);n("flat",5850673,u,1.206,-2.209,.072,.057)}for(let c=0;c<4;c++)t("flat",6967873,-2.072+c*.184,1.149,-1.935,.018,.17,.19);for(let c=0;c<12;c++)s("flat",15516823,[-2.013+c*.008,1.138,-1.915],[-2.029+c*.012,1.33+c%3*.01,-1.922],.0044);for(let c=0;c<8;c++)t("flat",c%2?15062721:gn,-1.78,1.177,-1.862-c*.015,.127,.113,.011,[.06,0,0]);e("flat",4271136,-1.788,1.77,-2.43,.622,.621,.06),r("coffeeMenu",-1.789,1.773,-2.396,.567,.576,1.17);for(const c of[-1.011,-.32])for(let u=0;u<2;u++){const f=1.252+u*.46;for(const p of[-1,1])t("flat",pi,c+p*.236,f-.21,-2.108,.073,.034,.392);e("enamel",13027783,c,f,-2.131,.661,.406,.619,.015),t("steel",5001298,c-.073,f,-1.806,.473,.302,.046),r("mesh",c-.073,f,-1.78,.451,.283,.74),r("oven",c+.248,f,-1.816,.122,.377,1.14),s("steel",Le,[c+.134,f-.156,-1.74],[c+.134,f+.156,-1.74],.017);for(const p of[-1,1])s("steel",Le,[c+.134,f+p*.136,-1.79],[c+.134,f+p*.136,-1.74],.016);for(let p=0;p<10;p++)t("flat",3554110,c-.256+.041*p,f-.176,-1.819,.025,.008,.011)}t("steel",Le,-.578,2.021,-2.105,1.608,.062,.738);for(let c=0;c<7;c++)t("flat",13221289,-.736,2.062+c*.035,-2.106,.519,.028,.309);e("flat",5254688,-.29,2.435,-2.452,.74,.587,.059,.013),r("hotOffer",-.29,2.435,-2.42,.699,.555,1.16)}function L2(i){const t={time:{value:0}},e=new Fe({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 st;
      uniform float time;
      void main(){
        vec2 p=st*vec2(5.,3.);
        float rise=fract(p.y);
        float lifted=st.y*21.-time*1.28;
        float plume=p.x+.12*sin(lifted+p.x*2.4)+.039*sin(lifted*2.21+p.x*5.);
        float breath=pow(max(0.,.5-.5*cos(plume*6.283)),2.);
        float haze=breath*smoothstep(.37,.78,rise)*(1.-smoothstep(.81,1.,rise));
        float edge=pow(abs(st.x*2.-1.),6.);
        float fog=.045*edge+.013*(.5+.5*sin(p.x*9.+p.y));
        gl_FragColor=vec4(1.23,1.066,.883,fog+.115*haze);
      }
    `}),n=new ue(new He(.944,.645),e);return n.name="一筋の湯気",n.position.set(2.145,1.493,.388),n.rotation.x=-.127,i.add(n),r=>{t.time.value=r}}function I2(i){let t=51921;const e=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296,n=T2(e),r=A2(i,n);return w2(r),R2(r),C2(r,e),P2(r),r.flush(),L2(r.root)}const D2=new Tn,U2=new He,N2=new cr(1,10,6),F2=new We,dl=new Sn,O2=new K,B2=new Qt,pl=new Yt,Xi=new K,si=new K,Ss=new qt,wo=new Map;function ml(i,t){return wo.has(i)||wo.set(i,t()),wo.get(i)}function gl(i,t,e,n,r,s,o){const a=o||[0,0,0];return dl.setFromEuler(F2.set(a[0]||0,a[1]||0,a[2]||0,"YXZ")),B2.compose(O2.set(i,t,e),dl,Xi.set(n,r,s))}function Ja(i,t,e){const n=new Map;let r=new Qt;function s(m,_,S,x,d){const y=r;r=r.clone().multiply(gl(m,_,S,1,1,1,x)),d(),r=y}function o(m,_,S,x,d,y,M=1,h=1,v=1,g=null,b=1,A=null){n.has(_)||n.set(_,{pos:[],nor:[],rgb:[],uvs:[],idx:[]});const{pos:E,nor:w,rgb:F,uvs:P,idx:D}=n.get(_),U=E.length/3,O=gl(x,d,y,M,h,v,g).premultiply(r);pl.getNormalMatrix(O),Ss.set(S).multiplyScalar(b);const I=m.attributes.position,T=m.attributes.normal,L=m.attributes.uv;for(let C=0;C<I.count;C++){Xi.fromBufferAttribute(I,C).applyMatrix4(O),si.fromBufferAttribute(T,C).applyNormalMatrix(pl),E.push(Xi.x,Xi.y,Xi.z),w.push(si.x,si.y,si.z);const R=_==="lamp"||_==="metal"||_==="film"||_==="plastic"?1:(.815+.155*si.y+.065*si.z+.045*si.x)*(.74+.26*Math.min(1,Math.max(0,Xi.y-.11)*.96));F.push(Ss.r*R,Ss.g*R,Ss.b*R),A&&P.push(A[0]+(A[2]-A[0])*L.getX(C),A[1]+(A[3]-A[1])*L.getY(C))}if(m.index)for(const C of m.index.array)D.push(U+C);else for(let C=0;C<I.count;C++)D.push(C+U)}return{local:s,part:o,box:(m,_,S,x,d,y,M,h="body",v=1,g=null)=>o(D2,h,M,m,_,S,x,d,y,g,v),round:(m,_,S,x,d,y,M,h=.01,v="body",g=1,b=null)=>o(ml([x,d,y,h].join("_"),()=>new fr(x,d,y,1,h)),v,M,m,_,S,1,1,1,b,g),tube:(m,_,S,x,d,y,M="body",h=null,v=1,g=10,b=1)=>o(ml("tube"+g+"_"+v,()=>new Mi(1,v,1,g)),M,y,m,_,S,x,d,x,h,b),oval:(m,_,S,x,d,y,M,h="body",v=1)=>o(N2,h,M,m,_,S,x,d,y,null,v),pic:(m,_,S,x,d,y,M=1,h=null,v=16777215)=>o(U2,"art",v,_,S,x,d,y,1,h,M,m),finish:()=>{for(const[m,_]of n){const S=new pe;for(const[y,M,h]of[["position",_.pos,3],["normal",_.nor,3],["color",_.rgb,3],["uv",_.uvs,2]])M.length&&S.setAttribute(y,new Vt(M,h));S.setIndex(_.idx),S.computeBoundingSphere();let x;m==="metal"||m==="plastic"||m==="film"?x=new Ne({vertexColors:!0,roughness:m==="film"?.08:m==="metal"?.3:.36,metalness:m==="metal"?.56:m==="film"?.47:.11,transparent:m==="film",opacity:m==="film"?.128:1,depthWrite:m!=="film",envMapIntensity:m==="film"?1.61:1.05}):x=new Ee({vertexColors:!0,map:m==="art"?t:null});const d=new ue(S,x);d.name=e+" / "+m,m==="film"&&(d.renderOrder=1),i.add(d)}n.clear()}}}function Ka(i=2048,t=2048){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{alpha:!1});n.fillStyle="#282722",n.fillRect(0,0,i,t);let r=6,s=6,o=0;const a=new hn(e);a.colorSpace=Me,a.anisotropy=8;function l(c,u,f){if(r+c+6>i&&(s+=o+12,r=6,o=0),s+u+6>t)throw Error("印刷图集超出容量 "+[r,s,c,u]);o=Math.max(o,u);const p=[(r+.5)/i,1-(s+u-.5)/t,(r+c-.5)/i,1-(s+.5)/t];return n.save(),n.translate(r,s),n.beginPath(),n.rect(0,0,c,u),n.clip(),f(n,c,u),n.restore(),n.drawImage(e,r,s,1,u,r-5,s,5,u),n.drawImage(e,r+c-1,s,1,u,r+c,s,5,u),n.drawImage(e,r-5,s,c+10,1,r-5,s-5,c+10,5),n.drawImage(e,r-5,s+u-1,c+10,1,r-5,s+u,c+10,5),r+=c+12,p}return{paper:l,texture:a}}const Nt=(i,t,e,n,r,s)=>{i.fillStyle=s,i.fillRect(t,e,n,r)};function It(i,t,e,n,r,s="#fff",o=2e3,a=700,l='Arial, "Yu Gothic", "Microsoft YaHei", sans-serif'){i.fillStyle=s,i.textAlign="center",i.textBaseline="middle",i.font=a+" "+r+"px "+l,i.fillText(t,e,n,o)}function z2(i,t,e){return(n,r,s,o,a,l,c=.009)=>{const u=i.naturalWidth/t,f=i.naturalHeight/e;n.drawImage(i,u*(r%t+c),f*(Math.floor(r/t)+c),u*(1-c*2),f*(1-c*2),s,o,a,l)}}function Gr(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}function Sa(i,t,e,n,r,s){const o=Gr(s);Nt(i,t,e,n,r,"#fefefa");for(let a=0;a<49;){const l=o()>.7?2:1;Nt(i,t+n*a/50,e,n*l/50,r,"#171b20"),a+=l+(o()<.55?1:2)}}const xl=[["紅しゃけ","#c74928",178],["辛子明太子","#97303a",185],["ツナマヨ","#1282af",158],["紀州南高梅","#a02d65",149],["日高昆布","#19694b",148],["塩むすび","#365981",118],["海老マヨ","#d55c35",187],["鶏五目","#984716",169]],Ro=[["鮭と玉子の幕の内",598],["若鶏の唐揚げ弁当",538],["炭火焼うな重",898],["ロースカツカレー",598],["特製ハンバーグ",645],["彩り三色そぼろ",475],["にぎり盛り合せ",698],["海老天重",619],["ソース焼そば",398]],k2=[["苺のショートケーキ",348],["チョコムース",298],["宇治抹茶パフェ",325],["窯焼きプリン",218]],vl=[["たまごサンド",268],["ハム＆レタス",309],["ミックスサンド",328],["ツナきゅうり",278]],Es=["#ad4721","#824a2b","#275646","#a22e45"],Co=16315879,_l=11910081,Ml=15328988,Wi=Math.PI/2;function H2(i){const{paper:t,texture:e}=Ka(3072,2048),n=[[0,"こだわり弁当","毎日の食卓に、ひと手間を。","BENTO  /  お弁当"],[9,"揚げたての味","おいしさ、ここにぎゅっと。","DELI  /  お惣菜"],[10,"おむすび","ふっくら炊き上げた国産米。","ONIGIRI  /  ごはん"],[11,"ごほうびスイーツ","今日だけの、甘いひととき。","DESSERT  /  洋菓子"]].map(([x,d,y,M],h)=>t(748,188,(v,g,b)=>{Nt(v,0,0,g,b,Es[h]),i(v,x,388,0,376,b);const A=v.createLinearGradient(388,0,472,0);A.addColorStop(0,Es[h]),A.addColorStop(1,Es[h]+"00"),Nt(v,388,0,85,b,A),Nt(v,0,0,8,b,"#e2bf74"),It(v,M,208,29,22,"#ffdf9f"),It(v,d,212,95,60,"#fffaf2",363,800),It(v,y,203,155,20,"#fff7e1")})),r=Ro.map((x,d)=>t(444,222,(y,M,h)=>i(y,d,0,0,M,h))),s=t(480,228,(x,d,y)=>{const M=Gr(9238);Nt(x,0,0,d,y,"#1a2321");for(let h=0;h<23e3;h++)x.fillStyle=["#464c365e","#162121ba","#060f06ca","#75774755","#73838147"][h%5],x.fillRect(M()*d,M()*y,1+M()*4,.22+M()*2.6);for(let h=0;h<36;h++)x.fillStyle="#fafaff16",x.save(),x.translate(M()*d,M()*y),x.rotate(M()-.5),x.fillRect(0,0,1+M()*2,M()*69),x.restore()}),o=t(64,98,(x,d,y)=>{Nt(x,0,0,d,y,"#c42014"),It(x,"1",32,32,45),It(x,"▼",32,76,31)}),a=[2,3].map(x=>t(70,56,(d,y,M)=>{Nt(d,0,0,y,M,"#fff8d9"),It(d,x===2?"◀2":"3▶",35,30,31,"#232627",66)})),l=xl.map(([x,d,y])=>t(196,184,(M,h,v)=>{Nt(M,0,0,h,v,"#f7f4e7"),Nt(M,0,0,h,52,d),It(M,"手巻  おむすび",h/2,28,25),It(M,x,h/2,92,46,"#171b20",185,900),It(M,"国産米使用",h/2,131,18,"#774832",123),It(M,y+" 円",h/2,160,25,"#131315"),Nt(M,0,179,h,5,d)})),c=Ro.map(([x,d],y)=>t(224,161,(M,h,v)=>{Nt(M,0,0,h,v,"#fffef6"),Nt(M,0,0,h,30,"#181f32"),It(M,"FUJI MART    こだわりの味",112,16,16,"#fff",h-12),It(M,x,112,55,30,"#212125",h-14,800),It(M,"消費期限  12.24   23時",112,85,16,"#19191c",h-16),Sa(M,11,107,85,41,701+y),It(M,d,147,129,46,"#191516",82,800),It(M,"円",199,141,17,"#222")})),u=[...Ro,...xl.map(([x,d,y])=>[x,y]),...k2,...vl].map(([x,d],y)=>t(242,94,(M,h,v)=>{Nt(M,0,0,h,v,"#fffef0"),Nt(M,0,0,h,8,y%4===2?"#ee7729":"#244469"),It(M,x,121,29,25,"#111524",226,600),It(M,"税込",31,64,18,"#5b5455"),It(M,d+"円",121,67,40,y%4===2?"#af2124":"#101723",132,900),Sa(M,182,54,51,28,11383+y)})),f=vl.map(([x,d],y)=>t(212,100,(M,h,v)=>{Nt(M,0,0,h,v,"#fff8dc"),Nt(M,0,0,h,26,Es[y]),It(M,"FUJI   サンド",106,14,18),It(M,x,106,51,27,"#21181b",198),It(M,d+"円",106,82,24,"#82251e")})),p=t(355,177,(x,d,y)=>{Nt(x,0,0,d,y,"#ffdd37"),Nt(x,4,4,d-8,y-8,"#c4291f"),It(x,"期間限定  お買い得",177,37,35),It(x,"30円引き",174,111,79,"#fff896",309,900)}),m=t(188,78,(x,d,y)=>{Nt(x,0,0,d,y,"#ffe02c"),It(x,"20% 引",d/2,42,54,"#c61e11",d-8,900)}),_=t(120,58,(x,d,y)=>{Nt(x,0,0,d,y,"#15191d"),It(x,"3.8 °C",59,30,33,"#91ed95")}),S=t(360,224,(x,d,y)=>{Nt(x,0,0,d,y,"#c0c7ca");for(let M=4;M<y;M+=8)for(let h=4;h<d;h+=8)Nt(x,h,M,4,3,"#727273"),Nt(x,h,M+3,4,1,"#f5fbfb")});return{poster:n,photos:r,nori:s,rip:o,ear:a,onigiri:l,trayStickers:c,signs:u,sandwichArt:f,offer:p,sale:m,temp:_,perforation:S,texture:e}}function V2(){const i=new Va;i.moveTo(-.048,0),i.lineTo(.048,0),i.quadraticCurveTo(.065,0,.056,.018),i.lineTo(.009,.102),i.quadraticCurveTo(0,.117,-.009,.102),i.lineTo(-.056,.018),i.quadraticCurveTo(-.065,0,-.048,0);const t=new Bs(i,{depth:.038,bevelEnabled:!0,bevelThickness:.0036,bevelSize:.0034,bevelSegments:1,curveSegments:2});t.translate(0,.0034,-.019);const e=t.attributes.position,n=t.attributes.uv;for(let r=0;r<e.count;r++)n.setXY(r,.5+e.getX(r)/.129,e.getY(r)/.121);return t}function G2(i,t){const e=new $e;e.position.set(9.76,0,-5.06),e.rotation.y=-Wi,e.name="東壁  •  お弁当とおむすび",i.add(e);const n=H2(t),r=Gr(5503),{local:s,part:o,box:a,round:l,tube:c,oval:u,pic:f,finish:p}=Ja(e,n.texture,"鮮食"),m=V2();function _(h,v,g){const b=[3417126,4076582,7414305,2828594,2561563][h%5];if(l(0,.024,0,.225,.045,.148,b,.009,"plastic"),a(0,.044,0,.23,.008,.149,1511187),f(n.photos[h],0,.0485,0,.223,.144,1.32,[-Wi,0,0]),a(0,.058,0,.228,.022,.148,14741495,"film"),g)for(const A of[-1,1]){a(0,.058,.073*A,.226,.02,.003,15065309,"film"),a(A*.112,.058,0,.003,.021,.145,15526885,"film");for(let E=-4;E<=4;E++)a(E*.023,.057,.0745*A,.002,.018,.002,12830139,"film")}if(f(n.trayStickers[h],.066,.0695,-.033,.079,.057,1.32,[-Wi,0,0]),v&&f(n.sale,-.069,.0696,.045,.068,.026,1.36,[-Wi,0,-.14]),g){for(const A of[-1,1])a(0,.069,.072*A,.226,.002,.002,12106675,"metal"),a(.112*A,.069,0,.002,.002,.144,13421506,"metal");for(let A=-4;A<=4;A++)a(A*.022,.026,.074,.003,.023,.002,7365473,"plastic")}}function S(h,v){if(o(m,"art",16777215,0,0,0,1,1,1,null,1.49,n.nori),v){o(m,"film",12243168,0,0,0,1.012,1.016,1.031),a(0,.057,.0237,.005,.102,.001,11048566);for(const g of[-1,1])a(g*.035,.055,.0241,.002,.107,.001,10922150,"metal",1,[0,0,g*.512])}if(f(n.onigiri[h],0,.039,.0245,.053,.047,1.47),a(0,.108,.0233,.015,.016,.002,13972002),v){f(n.rip,0,.106,.0247,.014,.021,1.61);for(const g of[-1,1])f(n.ear[g>0?1:0],g*.043,.013,.0248,.018,.013,1.4)}}function x(h){const v=[14855012,4203808,6651446,15048770][h];c(0,.042,0,.052,.081,v,"body",null,.77,12,1.26);for(const g of[.03,.066])c(0,g,0,.046+g*.107,.012,h===2?12575382:16772559,"body",null,.96,12,1.28);if(c(0,.096,0,.052,.03,16773328,"body",null,1,12,1.33),c(0,.111,0,.057,.005,14869727,"plastic",null,1,12),c(0,.132,0,.051,.045,15331327,"film",null,1.12,12),h!==3){for(let g=0;g<4;g++)u(.024*Math.cos(g*Wi),.113,.024*Math.sin(g*Wi),.016,.022,.016,h===1?6374196:16776422,"body",1.42);u(0,.128,0,.017,.026,.017,[13313309,4796453,8426291][h],"plastic")}else c(0,.116,0,.048,.008,9784343,"plastic")}const d=new Va;d.moveTo(-.077,.001),d.lineTo(.077,.001),d.lineTo(-.077,.143),d.closePath();const y=new Bs(d,{bevelEnabled:!1,depth:1});function M(h){for(const v of[-1,1]){for(const g of[-1,1])o(y,"body",16773589,.001*v,.001,.04*v+g*.021-.009,1,1,.018,null,1.38);o(y,"body",[15839785,15111825,14246968,14855541][h],0,.002,.04*v-.012,.978,.954,.024,null,1.4);for(let g=0;g<4;g++)a(.058-g*.039,.019+g*.035,.04*v,.041,.009,.027,h===0?16773019:8562751,"body",1.37,[0,0,-.71])}o(y,"film",15202303,0,0,-.073,1.03,1.03,.146),f(n.sandwichArt[h],-.032,.042,.074,.074,.036,1.34),a(-.075,.073,.075,.003,.137,.002,Co)}for(let h=0;h<4;h++)s((h-1.5)*1.855,0,0,null,()=>{a(0,1.281,.172,1.85,2.296,.321,Ml);for(let g=-1;g<=1;g++)f(n.perforation,.615*g,1.142,.336,.615,1.583,.68);a(0,.167,.389,1.85,.113,.644,3421491),l(0,.291,.44,1.85,.157,.649,12370627,.02,"plastic");for(let g=0;g<5;g++)a(0,.252+g*.019,.766,1.754,.01,.006,5396309);f(n.temp,.791,.289,.776,.118,.053,1.26),a(0,2.139,.44,1.85,.445,.648,14077121),f(n.poster[h],0,2.142,.765,1.826,.418,1.52),a(0,1.915,.504,1.811,.026,.501,Co,"lamp",1.94);for(const g of[2.36,1.923])a(0,g,.76,1.85,.016,.014,_l,"metal");for(const g of[-1,1])a(.909*g,1.141,.372,.028,1.555,.069,7436157),a(.914*g,1.143,.541,.012,1.56,.387,13362151,"film"),a(.914*g,1.143,.728,.012,1.56,.012,13494527,"metal");for(let g=0;g<6;g++){const b=h===0||h===1&&g<=3?"meal":h===2||h===1?"rice":g<3?"sand":"sweet",A={meal:7,rice:12,sand:9,sweet:12}[b],E=b==="meal"?.158:b==="sand"?.155:b==="rice"?.055:.123,w=b==="meal"?.187:.047,F=.773-g*.014,P=.402+g*.246;s(0,P,F,[w,0,0],()=>{const D=F-.345;a(0,-.013,-D*.5,1.796,.026,D,Ml,"body",1.32),a(0,-.026,-.043,1.78,.012,.019,15267583,"lamp",2.68),a(0,-.011,.004,1.81,.053,.017,12239302,"metal"),a(0,-.011,.015,1.79,.044,.008,16316140,"body",1.15),a(0,.013,.011,1.78,.004,.008,2112624,"body",1.25);const U=1.762/A;for(let O=0;O<A;O++){const I=(O-(A-1)*.5)*U,T=b==="meal"?(h*4+g*2+Math.floor(O/2))%9:b==="rice"?(2*g+Math.floor(O/3))%8:(g+Math.floor(O/3))%4,L={meal:0,rice:9,sweet:17,sand:21}[b]+T;(O%2===0||b==="meal")&&f(n.signs[L],I,-.009,.0195,.101,.039,1.35),b==="rice"&&a(I-U/2,.016,-.174,.002,.03,.32,15855335);const C=r()<.095?1:0,R=b==="rice"?3:2;for(let B=C;B<R;B++){const z=B===C,G=-.011-E*(B+.51)-.004*r();s(I,.002,G,[0,(r()-.5)*.064,0],()=>{b==="meal"?_(T,z&&r()<.1,z):b==="rice"?S(T,z):b==="sand"?M(T):z?x(T):c(0,.055,0,.048,.102,14404520,"body",null,.86,8,1.13)})}}g===3&&h%2===0&&(a(.244,-.049,.032,.228,.113,.006,Co),f(n.offer,.244,-.049,.036,.226,.11,1.33),a(.244,.01,.034,.059,.017,.005,_l,"metal"))})}});p(),m.dispose()}function W2(i){const{paper:t,texture:e}=Ka(1024,1024),n=t(862,194,(y,M,h)=>{Nt(y,0,0,M,h,"#b00f17"),Nt(y,0,0,M,12,"#ec9f59"),It(y,"銀行",167,105,98,"#fff9e6"),It(y,"ATM",497,108,172,"#ffffff",352,900),It(y,"24",766,87,84),It(y,"時間",765,155,34)}),r=t(548,355,(y,M,h)=>{Nt(y,0,0,M,h,"#fafcfe"),Nt(y,0,0,M,65,"#a91121"),It(y,"フジ銀行    ／    ATM",152,35,26),It(y,"16:52",488,36,23),It(y,"いらっしゃいませ",271,102,32,"#18283d",469);for(const[v,g]of["お引出し","お預入れ","残高照会","お振込み"].entries()){const b=20+v%2*260,A=144+Math.floor(v/2)*80;Nt(y,b,A,246,70,["#216295","#036957","#5e5673","#285573"][v]),It(y,g,b+120,A+37,32)}It(y,"日本語      English      中文      한국어",274,324,19,"#304562")}),s=t(323,376,(y,M,h)=>{Nt(y,0,0,M,h,"#fffefb"),Nt(y,0,0,M,60,"#e7311c"),It(y,"お 知 ら せ",M*.5,30,30),It(y,"ご利用可能なカード",M*.5,102,24,"#1c1b26");for(let v=0;v<12;v++){const g=v%3*99+17,b=143+50*Math.floor(v/3);Nt(y,g,b,91,43,["#2262a3","#efb725","#0b8077","#20265f","#b53843"][v%5]),It(y,["BANK","CARD","IC","PAY"][v%4],g+45,b+23,20)}}),o=t(332,75,(y,M,h)=>{Nt(y,0,0,M,h,"#092c4a"),It(y,"カード  ／  CARD",M*.5,38,35)}),a=t(338,78,(y,M,h)=>{Nt(y,0,0,M,h,"#971723"),It(y,"紙幣  ／  CASH",M*.5,39,36)}),{box:l,pic:c,tube:u,local:f,round:p,finish:m}=Ja(i,e,"銀行・案内"),_=11933480,S=11841708,x=1646891,d=15921643;f(9.753,0,-.678,[0,-Math.PI/2,0],()=>{l(0,1.142,.116,.92,2.06,.214,9314086),p(0,2.081,.415,.953,.231,.445,_,.023,"plastic"),c(n,0,2.085,.638,.937,.21,1.94),l(0,1.959,.435,.856,.016,.298,d,"lamp",2.91);for(const y of[-1,1])p(y*.441,1.047,.389,.046,1.868,.58,_,.012,"plastic"),l(y*.428,1.551,.428,.027,.75,.357,16312793);l(0,.168,.414,.854,.114,.568,x),p(0,.607,.471,.838,.776,.624,d,.033,"plastic"),l(0,.579,.784,.777,.635,.014,12696498),l(0,.581,.792,.754,.618,.012,15788251);for(let y=0;y<7;y++)l(0,.337+y*.017,.799,.691,.006,.006,7564133);p(0,1.39,.339,.84,.798,.242,14540506,.032),c(s,-.219,1.553,.464,.251,.293,1.33),c(o,.212,1.644,.467,.257,.059,1.3),p(.218,1.549,.477,.262,.093,.064,x,.011),l(.218,1.556,.513,.201,.01,.01,7863964,"lamp",2.9);for(const y of[.146,.196,.246,.296])l(y,1.475,.466,.029,.011,.01,16760621,"lamp",1.62);l(0,1.314,.472,.784,.038,.026,_),f(-.089,1.151,.595,[-.82,0,0],()=>{p(0,0,0,.616,.415,.115,5000529,.026),p(0,0,.057,.553,.376,.017,x,.008),c(r,0,0,.0663,.502,.318,1.91)}),f(.303,1.164,.596,[-.82,0,0],()=>{l(0,0,0,.158,.4,.115,5327945);for(let y=0;y<4;y++)for(let M=-1;M<=1;M++)p(M*.042,.093-y*.058,.076,.039,.041,.049,y===3&&M===1?3310672:d,.005)}),l(0,.996,.781,.794,.094,.082,S,"metal"),c(a,.192,.995,.823,.202,.045,1.15),l(-.155,.996,.823,.351,.043,.014,x),l(-.155,1.004,.831,.303,.006,.008,3664803,"lamp",1.7),u(0,1.844,.245,.047,.044,x,"plastic",[Math.PI/2,0,0])}),m()}const Mn=Math.PI/2,xn=15723230,gi=9144193,Lr=2172458,X2=996701,Ji=13081446,q2=["#a32523","#08696a","#cc5220","#424e8e","#854338","#754337"],Y2=[["チョコ・グミ","CANDY  &  CHOCOLATE"],["お菓子","SNACKS"],["カップ麺","CUP NOODLES"],["コーヒー・紅茶","COFFEE  &  TEA"],["レトルト食品","READY MEALS"],["雑誌・書籍","BOOKS  &  MAGAZINES"]];function j2([i,t,e]){const{texture:n,paper:r}=Ka(3072,2304),s=Gr(118),o=Array.from({length:12},(h,v)=>r(231,394,(g,b,A)=>t(g,v,0,0,b,A,.004))),a=Y2.map(([h,v],g)=>r(485,139,(b,A,E)=>{const w=b.createLinearGradient(0,0,0,E);w.addColorStop(0,"#113567"),w.addColorStop(1,"#0c244a"),Nt(b,0,0,A,E,w),Nt(b,0,0,122,E,q2[g]),Nt(b,120,14,2,E-28,"#e7cd9b"),It(b,"0"+(g+1),61,69,74,"#fff"),It(b,h,301,52,53,"#fffdf5",327,800),It(b,v,301,105,21,"#f7c77e",317,700),Nt(b,0,E-6,A,6,"#ef8043")})),l=[[10,"手巻おむすび","毎日、炊きたて。","#164c43","#f1c578","2 個で 30 円引き"],[11,"苺のごほうび","とっておきの、ひとくち。","#962a42","#ffe8d5","期間限定   348 円"],[9,"からあげ","サクッと、ジューシー！","#992716","#ffe076","揚げたて   238 円"],[0,"幕の内弁当","彩り豊かな、和のおいしさ。","#2b3e52","#f8ca74","数量限定   598 円"]].map(([h,v,g,b,A,E])=>r(706,289,(w,F,P)=>{Nt(w,0,0,F,P,b),i(w,h,275,-5,549,P+10,.03);const D=w.createLinearGradient(277,0,428,0);D.addColorStop(0,b),D.addColorStop(1,b+"00"),Nt(w,274,0,155,P,D),It(w,g,165,55,27,A,280,600),It(w,v,177,131,64,"#fffff3",312,900,'"Yu Mincho",serif'),Nt(w,30,195,274,56,A),It(w,E,167,224,31,b,256,900),Nt(w,0,0,F,5,A),Nt(w,0,P-6,F,6,A)})),c=[0,1,2,3].map(h=>r(494,635,(v,g,b)=>{const A=["#c52621","#133e7b","#296457","#a42649"][h];if(Nt(v,0,0,g,b,A),It(v,"F U J I   M A R T   ／   おすすめ",g*.5,45,24,"#fff3b9",401),It(v,["新 発 売","おむすび","週末のお供に","旬 の 苺"][h],g*.5,121,74,"#fffcf6",442,900,'"Yu Mincho",serif'),h===2){Nt(v,0,186,g,289,"#f9e9c4");for(let E=0;E<3;E++)v.save(),v.translate(88+156*E,338),v.rotate((E-1)*.045),e(v,[1,2,6][E],-75,-109,151,209),v.restore()}else i(v,[9,10,0,11][h],-20,186,g+40,289);It(v,["揚げたて  チキン","手巻  2 個で 30 円引き","今だけの特別価格！","ショートケーキ"][h],g*.5,521,35,"#fff4c0",433,800),It(v,["税込 238 円","国産米使用","2 袋で 30 円引き","税込 348 円"][h],g*.5,582,52,"#fff",414,900),v.strokeStyle="#f6d483",v.lineWidth=3,v.strokeRect(11,11,g-22,b-22)})),u=r(834,635,(h,v,g)=>{Nt(h,0,0,v,g,"#d2a273");for(let b=0;b<4e3;b++){const A=s()*v,E=s()*g;h.fillStyle=b%5?"#74360d13":"#fbe7bc42",h.fillRect(A,E,(s()-.5)*580,.5+s()*1.75)}for(let b=1;b<5;b++)Nt(h,0,g*b/5,v,2,"#6b412837")}),f=r(588,162,(h,v,g)=>{Nt(h,0,0,v,g,"#493127"),It(h,"イートイン",162,85,52,"#fffaf1",270),Nt(h,320,26,2,113,"#bb905d"),It(h,"FUJI CAFÉ",450,59,33,"#ffdfa7"),It(h,"7:00 — 21:00",450,111,28,"#ffdeb5")}),p=r(537,160,(h,v,g)=>{Nt(h,0,0,v,g,"#fcfff8"),Nt(h,8,8,v-16,g-16,"#067554"),It(h,"出  口",284,85,79,"#fbffef",218),It(h,"EXIT",449,85,43),Nt(h,20,20,129,120,"#f7fff4"),Nt(h,51,30,67,109,"#067554"),h.fillStyle="#fff",h.beginPath(),h.arc(102,51,11,0,Math.PI*2),h.fill(),h.lineCap="round",h.lineWidth=11,h.strokeStyle="#fff",h.beginPath(),h.moveTo(65,79),h.lineTo(81,65),h.lineTo(96,67),h.lineTo(79,96),h.lineTo(64,119),h.lineTo(49,119),h.moveTo(84,86),h.lineTo(103,98),h.lineTo(111,124),h.moveTo(91,69),h.lineTo(107,80),h.lineTo(125,80),h.stroke()}),m=r(171,305,(h,v,g)=>{Nt(h,0,0,v,g,"#f6f2e9"),It(h,"FUJI MART",86,25,24,"#123456");for(let b=0;b<7;b++)It(h,["富士河口湖店","12/24   16:52","ホット珈琲     158","おにぎり        178","合計          ¥336","お預り       ¥500","お釣り       ¥164"][b],85,55+25*b,14,"#292824",149);Sa(h,19,232,132,45,742)}),_=r(274,176,(h,v,g)=>{Nt(h,0,0,v,g,"#5b3024"),It(h,"FUJI",137,53,78,"#fffcf3"),It(h,"C A F É",137,125,46,"#f8d391")}),S=r(626,78,(h,v,g)=>{Nt(h,0,0,v,g,"#173454"),It(h,"本日発売       |       新 刊       |       NEW   RELEASES",313,42,24,"#fceace",583)}),x=r(366,96,(h,v,g)=>{Nt(h,0,0,v,g,"#fff8df"),It(h,"FUJI MART",181,50,55,"#115a9d",333,900)}),d=r(382,204,(h,v,g)=>{Nt(h,0,0,v,g,"#174877"),Nt(h,0,0,v,11,"#ee6834"),It(h,"↑     レ ジ     ↑",v/2,53,38,"#fff",350,800),It(h,"こちらでお待ちください",v/2,120,32,"#fff5cc",351,800),It(h,"P L E A S E    W A I T    H E R E",v/2,171,15)}),M=["暮らしの手帖","山の記憶","東京散歩","街角の灯り","旅と鉄道","くらしの図鑑","月を待つ","春のかたち","珈琲時間","海辺の猫","夜明けの森","雨の日の詩","おいしい朝","料理ノート","一人の休日","北の町から","別冊富士山","花のある家"].map((h,v)=>r(47,365,(g,b,A)=>{const E=["#254068","#c93930","#1f6659","#e58443","#44576f","#9e3158","#39302e","#5e4783","#387e99"][v%9],w=v%3!==1?E:"#fff9dc";Nt(g,0,0,b,A,v%3!==1?"#f4eedc":E),Nt(g,0,0,b,55,E),Nt(g,0,52,b,3,"#ead49d"),It(g,String(1+v%8),23,29,27,"#ffffff"),[...h].forEach((F,P)=>It(g,F,23,83+33*P,28,w,40,800,'"Yu Mincho",serif')),Nt(g,0,298,b,67,E),It(g,"山",23,319,21),It(g,"文庫",23,346,16),Nt(g,0,0,6,A,"#41261926")}));return{texture:n,books:o,spines:M,guides:a,ads:l,codes:c,oak:u,eat:f,exit:p,ticket:m,cafe:_,band:S,basket:x,queue:d}}function J2(i,t,e){const{box:n,local:r,pic:s,tube:o}=i;r(-3.56,0,-.48,[0,Math.PI,0],()=>{n(0,.176,0,2.73,.13,.502,Lr),n(0,.736,0,2.765,1.001,.065,8411973);for(const l of[-1.362,0,1.362])n(l,.717,0,.036,1.187,.555,Ji),n(l,.728,.275,.028,1.15,.019,gi,"metal");n(0,1.29,0,2.757,.062,.285,Ji);for(const l of[-1,1])s(t.oak,l*.689,1.3212,0,1.377,.284,1.15,[-Mn,0,0]),s(t.oak,l*1.3804,.717,0,.55,1.18,.94,[0,l*Mn,0]);const a=[11876392,14174593,542258,2580636,15163980,1585477,938630,15971366,8085574,8661027,11572922,5844256];for(const l of[-1,1])r(0,0,0,[0,l>0?0:Math.PI,0],()=>{for(let c=0;c<3;c++){const u=.242+c*.321,f=.275-.044*c;n(0,u-.015,f*.5,2.71,.03,f,15390385),n(0,u-.021,f,2.708,.049,.009,12031345),o(0,u+.061,f,.005,2.73,gi,"metal",[0,0,Mn]);for(const p of[-1.35,-.68,0,.68,1.35])o(p,u+.036,f,.005,.077,gi,"metal");for(const p of[-.68,.68])s(t.band,p,u-.018,f+.006,.367,.044,1.01);for(const p of[-.679,.679]){const m=c===1?17:7;for(let _=0;_<m;_++){const S=1.306/m,x=p+(_-(m-1)/2)*S,d=(_+(p<0?0:7)+(l===1?0:5)+c*3)%12;if(c===1&&_<14){const v=2+_%3;for(let g=0;g<v;g++){const b=(S-.002)/v,A=.208+e()*.042,E=a[(d+g)%12],w=x+(g-(v-1)/2)*b;n(w,u+A*.5,f-.118,b-.002,A,.162,e()<.54?xn:E),n(w,u+A*.5,f-.035,b-.002,A,.009,E),s(t.spines[(d*3+_+g+(p>0?3:0))%t.spines.length],w,u+A*.5,f-.0303,b-.002,A,1.34)}continue}if(c===1&&_!==15)continue;const y=.273+.027*e(),M=c===1?.163:.165+.011*e(),h=.016+.018*e();r(x,u+.006,f-.034,[-.21-.132*e(),(e()-.5)*.052,(e()-.5)*.035],()=>{n(0,y*.5,-h*.5-.015,M,y,h,15062726),n(0,y*.5,-.007,M+.002,y,.014,16248795);for(let v=0;v<3;v++)n(0,y+4e-4,-.005-v*.007,M,.001,.001,10919305);n(-M*.5,y*.5,-.008,.003,y,.014,a[d]),s(t.books[d],0,y*.5,3e-4,M,y,1.49)})}}}s(t.guides[5],0,1.391,.033,.617,.175,1.47),n(0,1.39,0,.631,.18,.053,X2)})})}function K2(i,t){const{local:e,box:n,round:r,pic:s,tube:o}=i;e(-1.42,0,-.5,null,()=>{for(const l of[-.179,.179])for(const c of[-.12,.12])o(l,.145,c,.034,.022,Lr,"body",[0,0,Mn]),n(l,.176,c,.039,.035,.034,gi,"metal");r(0,.21,0,.48,.044,.362,9738648,.012,"metal");const a=1003917;for(let l=0;l<11;l++){const c=.233+l*.044;for(const u of[-1,1])n(0,c+.19,u*.16,.464,.028,.015,a,"plastic"),n(.224*u,c+.19,0,.016,.028,.313,a,"plastic"),n(0,c+.207,u*.143,.416,.011,.012,2439240),n(u*.202,c+.207,0,.011,.011,.297,2439240);if(l===0){n(0,c+.101,0,.408,.196,.265,799319);for(const u of[-1,1]){for(let f=-8;f<=8;f++)n(f*.024,c+.096,.136*u,.009,.174,.009,a,"plastic");for(let f=-5;f<=5;f++)n(.208*u,c+.096,f*.024,.009,.174,.009,a,"plastic");for(let f=0;f<4;f++)n(0,c+.014+.042*f,.139*u,.42,.006,.009,a,"plastic"),n(.211*u,c+.014+.042*f,0,.009,.006,.284,a,"plastic")}}if(l===10){n(0,c+.002,0,.389,.015,.245,a);for(const u of[-1,1]){for(let f=-9;f<=9;f++)n(f*.022,c+.112,.135*u,.009,.171,.009,a,"plastic",1,[u*.2,0,0]);for(let f=-5;f<=5;f++)n(u*.204,c+.116,f*.024,.009,.17,.01,a,"plastic",1,[0,0,-u*.16]);for(let f=0;f<3;f++)n(0,c+.047+f*.044,u*(.124+f*.01),.403+f*.01,.008,.012,a),n((.195+f*.007)*u,c+.047+f*.044,0,.009,.008,.253+f*.02,a)}}}n(0,.67,-.17,.251,.074,.011,xn),s(t.basket,0,.67,-.176,.245,.065,1.28,[0,Math.PI,0])})}function Z2(i,t,e,n){const{box:r,tube:s,local:o,pic:a,round:l,oval:c}=i;o(6.04,0,-.474,[0,Math.PI,0],()=>{l(0,1.056,0,4.76,.074,.643,Ji,.015);for(let u=-2;u<=2;u++)a(t.oak,u*.95,1.0933,0,.95,.629,1.25,[-Mn,0,0]);r(0,1.001,0,4.72,.052,.61,6043169),s(0,.319,.244,.021,4.69,8026746,"metal",[0,0,Mn],1,12);for(const u of[-1,0,1]){r(u*2.322,.543,0,.062,.865,.617,Ji);for(const f of[-1,1])a(t.oak,2.322*u+.0312*f,.55,0,.612,.846,1,[0,f*Mn,0])}for(const u of[-1.9,-.96,.07,.946,1.93]){const f=.644+e()*.073;n(6.04-u,-.474-f,.426,.429),o(u,0,f,[0,.78*(e()-.5),0],()=>{s(0,.124,0,.186,.025,4670276,"plastic",null,1,24),s(0,.143,0,.076,.015,11843256,"metal",null,2.38,24),s(0,.455,0,.038,.619,10066327,"metal",null,1.06,12),s(0,.752,0,.147,.04,Lr,"metal",null,.69,22),l(0,.79,0,.391,.048,.369,9658948,.023,"plastic"),l(0,.823,0,.386,.047,.359,7685688,.021);for(const p of[-1,1])r(p*.147,.925,.174,.022,.291,.021,gi,"metal",1,[.152,0,0]);l(0,1.048,.197,.386,.121,.041,Ji,.018)})}for(const u of[-1.33,.14,1.637]){r(u,1.158,-.228,.24,.13,.077,6902075),r(u,1.153,-.183,.208,.103,.02,14802643);for(const f of[-1,1]){r(u+f*.05,1.154,-.171,.079,.076,.007,xn);for(const p of[-1,1])r(u+f*.05+.013*p,1.154,-.166,.006,.029,.003,Lr)}}for(const u of[-2.15,1.677]){l(u,1.154,-.057,.198,.118,.086,5063227,.007);for(let f=-4;f<=4;f++)r(u,1.215,-.057+f*.006,.162,.056+e()*.016,.005,xn,"body",1.12);a(t.cafe,u,1.156,-.012,.122,.078,1.28)}o(-.89,1.093,.045,[0,-.21,0],()=>{s(0,.065,0,.048,.13,16513e3,"body",null,.69,24,1.25),s(0,.064,0,.045,.067,6960930,"body",null,.829,24),a(t.cafe,0,.065,.044,.038,.028,1.35),s(0,.132,0,.052,.008,Lr,"plastic",null,1,24),s(0,.139,0,.046,.011,3420464,"plastic",null,1.056,24),c(.008,.144,.03,.009,.002,.005,1315856),a(t.ticket,.13,.0011,.05,.068,.123,1.31,[-Mn,.57,0]),r(-.148,.005,.009,.152,.008,.127,16315365,"body",1.22,[0,.17,0]);for(let u=0;u<4;u++)c(-.12+e()*.034,.011,.005+e()*.036,.002,.002,.004,Ji)}),r(0,2.354,-.284,1.026,.283,.037,3352093),a(t.eat,0,2.354,-.264,1.017,.279,1.44),a(t.eat,0,2.354,-.304,1.017,.279,1.2,[0,Math.PI,0]);for(const u of[-.424,.424])s(u,2.799,-.284,.005,.616,gi,"metal")})}function $2(i,t){const{local:e,box:n,tube:r,pic:s,oval:o}=i,a=[-4.32,-1.59,1.44,4.14,6.84];for(let l=0;l<5;l++){e(a[l],2.512,-5.404,[0,[.08,.063,-.067,-.075,-.04][l],0],()=>{n(0,0,0,1.213,.355,.048,12630963,"metal");for(const c of[-1,1])r(.487*c,.396,0,.005,.438,6577235,"metal"),r(.487*c,.597,0,.023,.045,xn),s(t.guides[l],0,0,c*.0245,1.195,.342,1.49,[0,c===1?0:Math.PI,0])});for(let c of[-1,1]){const u=[1.66,1.7,1.68,1.62,1.69][l]+.107;s(t.ads[(l+(c<0?2:0))%4],a[l],u,-4.91+c*2.32,.898,.172,1.14,[0,c===1?Math.PI:0,0])}}for(const[l,c,u]of[[0,-4.1,1],[1,-3.8,2],[2,-3.817,0],[3,-6.15,3],[4,-3.89,1]]){const f=[1.66,1.7,1.68,1.62,1.69][l];e(a[l],f,c,[0,l<2?.44:-.45,0],()=>{n(0,.036,0,.104,.037,.055,7103318,"metal"),r(0,.087,0,.006,.087,9668988,"metal");for(const p of[.131,.487])n(0,p,0,.289,.012,.022,xn);for(const p of[-1,1])s(t.codes[u],0,.309,.002*p,.277,.353,1.33,[0,p>0?0:Math.PI,0])})}n(0,2.831,-.154,.742,.242,.111,xn),s(t.exit,0,2.831,-.21,.71,.214,2.34,[0,Math.PI,0]);for(const l of[-1,1])r(.279*l,3.006,-.154,.015,.192,gi,"metal");for(const[l,c,u]of[[-6.174,1.72,0],[-3.19,1.65,1],[3.19,1.65,3],[7.663,1.81,2]]){s(t.codes[u],l,c,-.011,.54,.726,.92,[0,Math.PI,0]);for(const f of[-1,1])n(l+f*.191,c+.361,-.013,.099,.022,.002,15456693,"film")}for(const l of[-8,-4,0,4,8])for(const c of[-3.92,-7.95]){r(l,3.097,c,.094,.016,xn,"body",null,1,20),r(l,3.083,c,.072,.018,9537402,"body",null,.79,20),r(l,3.068,c,.058,.014,xn,"body",null,.92,20);for(let u=-3;u<=3;u++)n(l+.011*u,3.06,c,.003,.002,.067,7234387);o(l+.039,3.06,c,.004,.002,.004,12987162,"lamp",1.38)}for(const[l,c]of[[-5.89,-1.37],[1.782,-1.155],[7.86,-7.72]])r(l,3.062,c,.113,.079,xn,"body",null,.87,20),o(l,3.022,c,.093,.091,.093,3356745,"plastic"),o(l,2.986,c-.069,.025,.027,.023,1514019,"plastic"),o(l-.066,3.042,c-.08,.005,.005,.005,8125841,"lamp",2.2);for(const l of[-3.025,-4.897])s(t.queue,-5.94,.112,l,.508,.269,1.14,[-Mn,Mn,0])}function Q2(i,t,e){const n=j2(t),r=Gr(7218),s=Ja(i,n.texture,"新刊・窓際・吊り看板");J2(s,n,r),K2(s,n),Z2(s,n,r,e),$2(s,n),s.finish()}const tg=[[-3.61,22.18,-.012,.046,52.5],[-4.02,15.91,-.196,.079,57],[3.8,10.9,.418,.032,62],[-6.99,3.15,.546,-.07,66],[0,2.55,0,-.05,65],[1.35,9.9,3.36,.003,60],[-.08,-2.13,-.009,-.108,65],[-.32,-7.55,.49,-.22,69],[-5.12,-3.08,1.21,-.091,67],[7.61,-3.98,-1.11,-.228,71],[-3.55,-2.14,3.14,-.44,61],[.44,-3.48,1.02,-.32,64],[-.52,-3.38,-1.14,-.34,63],[7.75,-7.12,-1.31,-.38,58],[4.28,-2.15,-2.289,-.247,68],[-5.628,-1.492,1.082,-.082,64]];function eg(i,t,e,n){const r=new Set,s=new Map;let o,a,l,c,u,f=0,p=0,m=0,_=0,S=0,x=0,d=0,y=0,M=null;const h=matchMedia("(prefers-reduced-motion: reduce)"),v=ir.clamp;let g=!0,b=0,A=0;function E(T=6){[o,a,l,c,u]=tg[T],p=m=x=_=S=0,f=Math.abs(o)<10.8&&a<1.79?.11:0,w()}function w(){t.aspect=innerWidth/innerHeight;const T=Math.min(87,u+Math.max(0,1.43-t.aspect)*31);t.fov=T*(1-.494*A),t.updateProjectionMatrix()}E();function F(T,L){l-=T*.00295*t.fov/56,c=v(c-L*.00295*t.fov/56,-1.3,1.32)}function P(){r.clear(),s.clear(),d=y=0,M=null,p=m=0}window.addEventListener("blur",P),document.addEventListener("visibilitychange",P),window.addEventListener("keydown",T=>{if(T.ctrlKey||T.metaKey||T.altKey||(T.code.startsWith("Arrow")&&T.preventDefault(),r.add(T.code),T.repeat))return;/^Digit[0-9]$/.test(T.code)&&E((Number(T.code.at(-1))||10)-1);const L=["KeyM","KeyB","KeyN","KeyK","KeyJ","KeyT"].indexOf(T.code);L!==-1&&E(10+L),(T.code==="KeyR"||T.code==="Home")&&E(),T.code==="KeyF"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()?.catch(()=>{})),T.code==="KeyG"&&(g=!g),n(T.code)}),window.addEventListener("keyup",T=>r.delete(T.code)),i.addEventListener("dblclick",()=>{!document.pointerLockElement&&i.requestPointerLock&&i.requestPointerLock()?.catch(()=>{})}),i.addEventListener("pointerdown",T=>{i.focus({preventScroll:!0}),n("pointer"),!document.pointerLockElement&&(i.setPointerCapture(T.pointerId),s.set(T.pointerId,{x:T.clientX,y:T.clientY}),T.pointerType==="touch"&&T.clientX<innerWidth*.43&&M===null&&(M=T.pointerId))});function D(T){s.delete(T.pointerId),T.pointerId===M&&(M=null,d=y=0)}for(const T of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(T,D);window.addEventListener("mousemove",T=>{document.pointerLockElement===i&&F(T.movementX,T.movementY)}),i.addEventListener("pointermove",T=>{if(document.pointerLockElement)return;const L=s.get(T.pointerId);if(L)if(T.pointerId===M)d=v((T.clientX-L.x)/55,-1,1),y=v((L.y-T.clientY)/55,-1,1);else{const C=T.pointerType==="touch"?1.9:1;F((T.clientX-L.x)*C,(T.clientY-L.y)*C),L.x=T.clientX,L.y=T.clientY}}),i.addEventListener("wheel",T=>{T.preventDefault(),u=v(u+T.deltaY*.046,34,80),w(),n("wheel")},{passive:!1});function U(T,L){o=v(o+T,-16.45,16.45),a=v(a+L,-10.95,24.25);for(const[C,R,B,z]of e){const G=o-v(o,C-B/2,C+B/2),J=a-v(a,R-z/2,R+z/2),Z=G*G+J*J;if(Z<.214*.214&&Z>1e-9){const Y=.214/Math.sqrt(Z)-1;o+=G*Y,a+=J*Y}}}const O=T=>+r.has(T);function I(T){const L=O("ShiftLeft")||O("ShiftRight"),C=O("KeyW")-O("KeyS")+y,R=O("KeyD")-O("KeyA")+d;l+=T*1.32*(O("ArrowLeft")-O("ArrowRight")),c=v(c+T*(O("ArrowUp")-O("ArrowDown")),-1.3,1.32);const B=(O("KeyC")?.87:L?3.42:1.83)/Math.max(1,Math.hypot(C,R)),z=1-Math.exp(-T*12),G=Math.sin(l),J=Math.cos(l);p+=((R*J-C*G)*B-p)*z,m+=((-C*J-R*G)*B-m)*z;const Z=o,Y=a;for(let Q=0;Q<3;Q++)U(p*T/3,m*T/3);const q=Math.hypot(o-Z,a-Y);_+=q*4.33,S+=(v(q/Math.max(1e-4,T)/1.83,0,1.42)-S)*z,x+=(-R*.009-x)*z,f+=((Math.abs(o)<10.79&&a<1.79&&a>-10?.11:0)-f)*z;const V=g&&!h.matches?1:0,X=V*S*Math.cos(_)*.017;let j=0;if(a>3.02&&a<3.39&&Math.abs(o)<12&&Math.abs(o)>1.36){const Q=Math.abs(o-Math.round(o/2.7)*2.7);j=v(1-Math.abs(Q-.635)/.4,0,1)*.054}const $=O("KeyQ");A!==$&&(A=h.matches||Math.abs(A-$)<.001?$:A+($-A)*z,w()),b+=(O("KeyC")*.54-b)*z,t.position.set(o+J*X,1.625+f+j-b+Math.sin(2*_)*.023*S*V,a-G*X),t.rotation.set(c+Math.sin(2*_-.4)*.0028*S*V,l+X*.12,X*.35+x*V,"YXZ"),t.updateMatrixWorld()}return{resize:w,preset:E,step:I,get gritty(){return g},get focus(){return A},state:()=>({zoom:A,x:o,z:a,yaw:l,pitch:c,fov:u,pace:S,eye:t.position.y})}}const vi=i=>document.querySelector(i),mf=vi("#loading"),ng=vi("#state"),ig=vi("#keys"),rg=vi("#credit"),oi=vi("#scene"),Ts=new URLSearchParams(location.search),Ea=i=>window.__ASSETS?.[i]||new URL("./"+i,location.href).href,sg=new G0;async function yl(i){const t=await sg.loadAsync(Ea(i));return t.flipY=!1,t.colorSpace=Nn,t}function Ar(i){ng.textContent=i,mf.classList.remove("hidden")}function Po(i,t=!1){ig.classList.toggle("hidden",!i),rg.classList.toggle("hidden",!t)}const As=()=>new Promise(i=>requestAnimationFrame(i));function og(i){const t=document.createElement("canvas");t.width=t.height=96;const e=t.getContext("2d"),n=e.createRadialGradient(48,48,0,48,48,48);for(const[s,o]of[[0,.98],[.06,.89],[.17,.5],[.36,.18],[.66,.036],[1,0]])n.addColorStop(s,"rgba(255,255,255,"+o+")");e.fillStyle=n,e.fillRect(0,0,96,96);const r=new hn(t);return(s,o,a,l,c,u)=>{const f=new ql({color:l,map:r,opacity:u,blending:Lo,transparent:!0,depthWrite:!1}),p=new e0(f);p.position.set(s,o,a),p.scale.set(c,c,1),p.renderOrder=5,i.add(p)}}async function ag(){const i=oi.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i||!i.getExtension("EXT_color_buffer_float"))throw new Error("当前浏览器无法启用浮点渲染，请打开硬件加速后刷新。");const t=new Lm({canvas:oi,context:i,alpha:!1,antialias:!1});t.info.autoReset=!1,oi.addEventListener("webglcontextlost",I=>{I.preventDefault(),Ar("正在等待显卡恢复")}),oi.addEventListener("webglcontextrestored",()=>location.reload());const e=new Qu,n=new Je(50,1,.043,6e3);Um(e);const r=[],s=(...I)=>r.push(I),o=og(e),[a,...l]=await Promise.all([Bm(e,Ea,yl),...[["lunch.png",3,4],["press.png",4,3],["snacks.png",4,3]].map(async([I,T,L])=>{const C=new Image;return C.src=Ea(I),await C.decode(),z2(C,T,L)})]);Ar("正在点亮街灯"),await As();const c=Gm(e,s,o);Ar("正在陈列鲜食和饮料"),await As();const u=new $e;u.name="フジマート ・ 店内",e.add(u),M2(u,l[2]);const f=E2(u),p=I2(u);G2(u,l[0]),Q2(u,l,s),W2(u),$m(e,s,o),n2(e),r2(e,s),o2(e,s);const m=Im();Fm(e,m,a.noise),Dm(e,m),Ar("正在计算光线反射"),await As(),Nm(t,e,u);const _=zm(t,e),S=await Hm(e,m,a.noise,yl,_.texture),x=d2(t);let d=!1,y;const M=vi("#desktop").innerHTML,h=eg(oi,n,r,I=>{clearTimeout(y),d=I==="KeyH"?!d:!1,vi("#desktop").innerHTML=M+(d?"<br><span>1 – 6 店外</span><span>7 主通道</span><span>8 饮料</span><span>9 收银</span><span>0 鲜食</span><span>M 杂志</span><span>B 零食</span><span>N 泡面</span><span>K 便当</span><span>J 窗边</span><span>T 热食</span><br><span>方向键环视</span><span>Shift 快走</span><span>滚轮变焦</span><span>R 回到店内</span><span>G 切换手持效果</span><span>F 全屏</span><span>Esc 释放鼠标</span>":""),Po(d,d)}),v=Ts.get("view")==="0"?10:Number(Ts.get("view"));v>=1&&v<=16&&h.preset(v-1);let g=1;function b(){h.resize();const I=Math.min(devicePixelRatio,1.65,Math.sqrt(2211840/(innerWidth*innerHeight)))*g,T=Math.round(innerWidth*I),L=Math.round(innerHeight*I);t.setSize(T,L,!1),S.resize(T,L),x.size(T,L)}b(),window.addEventListener("resize",b);let A=0,E=0,w=0,F=0,P=0,D=0;const U=new K;h.step(.016);function O(I){if(i.isContextLost())return;const T=E?Math.min(.1,(I-E)*.001):.016;E=I,A+=T,h.step(T),a.tick(A),c(A,n),f(A,n),p(A),x.setGrit(h.gritty,h.focus),n.getWorldDirection(U),a.mountain.visible=U.z<.83||Math.abs(U.y)>.68,t.info.reset(),S.reflect(t,n,A),x.draw(e,n,A,T),w++,w>12&&!document.hidden&&(P+=T,D++,P>2&&(F=D/P,!Ts.has("quality")&&F<32&&g>.66&&(g=Math.max(.66,g-.12),b()),P=D=0)),requestAnimationFrame(O)}window.__fuji={state(){const I=new Uint16Array(4);return t.readRenderTargetPixels(x.meter,0,0,1,1,I),{...h.state(),exposure:hi.fromHalfFloat(I[0]),target:hi.fromHalfFloat(I[1]),avg:hi.fromHalfFloat(I[2]),frames:w,fps:F,scale:g,w:oi.width,h:oi.height,calls:t.info.render.calls,triangles:t.info.render.triangles}},preset:I=>{Number.isInteger(I)&&I>=0&&I<=16&&h.preset((I||10)-1)},get ready(){return w>2}},O(performance.now()),await As(),mf.classList.add("hidden"),Ts.has("clean")||(Po(!0),y=setTimeout(()=>Po(!1),7200))}ag().catch(i=>{console.error(i),Ar("加载遇到问题。"+i.message)});
