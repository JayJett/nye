(()=>{var xh=0,Cc=1,_h=2;var Zr=1,vh=2,Ys=3,Di=0,Qt=1,Ot=2,is=0,Zs=1,Bt=2,Pc=3,Ic=4,ko=5;var pi=100,yh=101,Mh=102,Sh=103,bh=104,$r=200,wh=201,Ah=202,Th=203,$s=204,Lc=205,Eh=206,Rh=207,Ch=208,Ph=209,Ih=210,Lh=211,Dh=212,Nh=213,Uh=214,ja=0,eo=1,to=2,Cs=3,no=4,io=5,so=6,ro=7,Jr=0,Fh=1,Oh=2,ei=0,Dc=1,Nc=2,Uc=3,Fc=4,Oc=5,Bc=6,zc=7;var kc=300,mi=301,Ni=302,Kr=303,Qr=304,Ri=1e3,Xn=1001,ao=1002,Ht=1003,Go=1004;var Gc=1005;var Wt=1006,Vo=1007;var Rn=1008;var vn=1009,Vc=1010,Hc=1011,Js=1012,Ho=1013,Fn=1014,gn=1015,On=1016,Wo=1017,Xo=1018,ss=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,Bn=1023,Zn=1026,ti=1027,qo=1028,Yo=1029,Ui=1030,Zo=1031;var $o=1033,jr=33776,ea=33777,ta=33778,na=33779,Jo=35840,Ko=35841,Qo=35842,jo=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,ia=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,ul=37812,hl=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,vl=37821,yl=36492,Ml=36494,Sl=36495,bl=36283,wl=36284,sa=36285,Al=36286;var yr=2300,oo=2301,Ja=2302,xc=2303,_c=2400,vc=2401,yc=2402;var Bh=3200;var ra=0,zh=1,gi="",bn="srgb",Yi="srgb-linear",Mr="linear",Ft="srgb";var Ka=7680;var kh=519,Gh=512,Vh=513,Hh=514,Zc=515,Wh=516,Xh=517,$c=518,Jc=519,qh=35044;var Kc="300 es",En=2e3,Ps=2001;function df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ff={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ff.Float16Array=Float16Array);function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){let i=Is("canvas");return i.style.display="block",i}var Lu={},Ls=null;function Qc(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function Zh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function mt(...i){i=Zh(i);let e="THREE."+i.shift();if(Ls)Ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Zh(i);let e="THREE."+i.shift();if(Ls)Ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qn(...i){let e=i.join(" ");e in Lu||(Lu[e]=!0,mt(...i))}function $h(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jh={[ja]:ja,[to]:so,[no]:no,[Cs]:io,[eo]:eo,[so]:to,[ro]:ro,[io]:Cs},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,lo=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function mf(i,e){return(i%e+e)%e}function Wl(i,e,t){return(1-t)*i+t*e}function Tl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ru=class ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var be=ru,fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-o*f,e[t+2]=c*p+u*f+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var F=au,Xl=new F,Du=new fn,ou=class ou{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],w=s[4],y=s[7],P=s[2],M=s[5],x=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*m+o*w+l*M,r[6]=a*g+o*y+l*x,r[1]=c*v+u*_+d*P,r[4]=c*m+u*w+d*M,r[7]=c*g+u*y+d*x,r[2]=h*v+f*_+p*P,r[5]=h*m+f*w+p*M,r[8]=h*g+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ou.prototype.isMatrix3=!0;var yt=ou,ql=new yt,Nu=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _f(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var It=_f();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Is("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vf=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var yf=0,Zl=new F,cn=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=Wt,a=Rn,o=Bn,l=vn,c=i.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ks(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=kc;cn.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,P=(g+1)/2,M=(u+h)/4,x=(d+v)/4,S=(p+m)/4;return w>y&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=x/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var zt=lu,uo=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zo=class zo{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,v,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;t[0]=h+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-v*d}else if(e.order==="XZY"){let h=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mf,e,Sf)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),wi.crossVectors(n,Mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),wi.crossVectors(n,Mn)),wi.normalize(),_a.crossVectors(Mn,wi),s[0]=wi.x,s[4]=_a.x,s[8]=Mn.x,s[1]=wi.y,s[5]=_a.y,s[9]=Mn.y,s[2]=wi.z,s[6]=_a.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],w=n[7],y=n[11],P=n[15],M=s[0],x=s[4],S=s[8],U=s[12],T=s[1],E=s[5],L=s[9],C=s[13],N=s[2],B=s[6],H=s[10],W=s[14],j=s[3],K=s[7],$=s[11],G=s[15];return r[0]=a*M+o*T+l*N+c*j,r[4]=a*x+o*E+l*B+c*K,r[8]=a*S+o*L+l*H+c*$,r[12]=a*U+o*C+l*W+c*G,r[1]=u*M+d*T+h*N+f*j,r[5]=u*x+d*E+h*B+f*K,r[9]=u*S+d*L+h*H+f*$,r[13]=u*U+d*C+h*W+f*G,r[2]=p*M+v*T+m*N+g*j,r[6]=p*x+v*E+m*B+g*K,r[10]=p*S+v*L+m*H+g*$,r[14]=p*U+v*C+m*W+g*G,r[3]=_*M+w*T+y*N+P*j,r[7]=_*x+w*E+y*B+P*K,r[11]=_*S+w*L+y*H+P*$,r[15]=_*U+w*C+y*W+P*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*f-c*h,w=o*f-c*d,y=o*h-l*d,P=a*f-c*u,M=a*h-l*u,x=a*d-o*u;return t*(v*_-m*w+g*y)-n*(p*_-m*P+g*M)+s*(p*w-v*P+g*x)-r*(p*y-v*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*o-n*a,w=t*l-s*a,y=t*c-r*a,P=n*l-s*o,M=n*c-r*o,x=s*c-r*l,S=u*v-d*p,U=u*m-h*p,T=u*g-f*p,E=d*m-h*v,L=d*g-f*v,C=h*g-f*m,N=_*C-w*L+y*E+P*T-M*U+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(o*C-l*L+c*E)*B,e[1]=(s*L-n*C-r*E)*B,e[2]=(v*x-m*M+g*P)*B,e[3]=(h*M-d*x-f*P)*B,e[4]=(l*T-a*C-c*U)*B,e[5]=(t*C-s*T+r*U)*B,e[6]=(m*y-p*x-g*w)*B,e[7]=(u*x-h*y+f*w)*B,e[8]=(a*L-o*T+c*S)*B,e[9]=(n*T-t*L-r*S)*B,e[10]=(p*M-v*y+g*_)*B,e[11]=(d*y-u*M-f*_)*B,e[12]=(o*U-a*E-l*S)*B,e[13]=(t*E-n*U+s*S)*B,e[14]=(v*w-p*P-m*_)*B,e[15]=(u*P-d*w+h*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,v=a*u,m=a*d,g=o*d,_=l*c,w=l*u,y=l*d,P=n.x,M=n.y,x=n.z;return s[0]=(1-(v+g))*P,s[1]=(f+y)*P,s[2]=(p-w)*P,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(h+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+w)*x,s[9]=(m-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,u=1/o,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=En,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===En)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ps)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===En)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ps)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};zo.prototype.isMatrix4=!0;var Et=zo,ps=new F,Pn=new Et,Mf=new F(0,0,0),Sf=new F(1,1,1),wi=new F,_a=new F,Mn=new F,Fu=new Et,Ou=new fn,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bf=0,Bu=new F,ms=new fn,ai=new Et,va=new F,ur=new F,wf=new F,Af=new fn,zu=new F(1,0,0),ku=new F(0,1,0),Gu=new F(0,0,1),Vu={type:"added"},Tf={type:"removed"},gs={type:"childadded",child:null},$l={type:"childremoved",child:null},Jl=!0,Kl=!0,tn=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Jn,n=new fn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new yt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Jl,this.matrixWorldAutoUpdate=Kl,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(ur,va,this.up):ai.lookAt(va,ur,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ai),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),gs.child=e,this.dispatchEvent(gs),gs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tf),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl=e}};tn.DEFAULT_UP=new F(0,1,0);var nn=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ef={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ef)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=It.workingColorSpace){if(e=mf(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=Kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return It.workingToColorSpace(ln.copy(this),e),Math.round(Ct(ln.r*255,0,255))*65536+Math.round(Ct(ln.g*255,0,255))*256+Math.round(Ct(ln.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=bn){It.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Vi),In.s===0&&(In.h=Vi.h),Vi.s===0&&(Vi.h=In.h);let n=Wl(In.h,Vi.h,t),s=Wl(In.s,Vi.s,t),r=Wl(In.l,Vi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new rt;rt.NAMES=Kh;var wr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sn=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new F,oi=new F,jl=new F,li=new F,xs=new F,_s=new F,Hu=new F,ec=new F,tc=new F,nc=new F,ic=new zt,sc=new zt,rc=new zt,Ar=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),oi.subVectors(n,t),jl.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(oi),l=Ln.dot(jl),c=oi.dot(oi),u=oi.dot(jl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),oi.subVectors(e,t),Ln.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Ln.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),_s.subVectors(r,n),ec.subVectors(e,n);let l=xs.dot(ec),c=_s.dot(ec);if(l<=0&&c<=0)return t.copy(n);tc.subVectors(e,s);let u=xs.dot(tc),d=_s.dot(tc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(xs,a);nc.subVectors(e,r);let f=xs.dot(nc),p=_s.dot(nc);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_s,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Hu.subVectors(r,s),o=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Hu,o);let g=1/(m+v+h);return a=v*g,o=h*g,t.copy(n).addScaledVector(xs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hr),Ma.subVectors(this.max,hr),vs.subVectors(e.a,hr),ys.subVectors(e.b,hr),Ms.subVectors(e.c,hr),!ac(Rf,vs,ys,Ms,Ma)))return!1;Ai.subVectors(ys,vs),Ti.subVectors(Ms,ys),Hi.subVectors(vs,Ms);let t=[0,-Ai.z,Ai.y,0,-Ti.z,Ti.y,0,-Hi.z,Hi.y,Ai.z,0,-Ai.x,Ti.z,0,-Ti.x,Hi.z,0,-Hi.x,-Ai.y,Ai.x,0,-Ti.y,Ti.x,0,-Hi.y,Hi.x,0];return ac(t,vs,ys,Ms,Ma)?(Sa.crossVectors(Ai,Ti),t=[Sa.x,Sa.y,Sa.z],ac(t,vs,ys,Ms,Ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new F,new F,new F,new F,new F,new F,new F,new F],Dn=new F,ya=new Kn,vs=new F,ys=new F,Ms=new F,Ai=new F,Ti=new F,Hi=new F,hr=new F,Ma=new F,Sa=new F,Wi=new F,Rf=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Kt=new F,ba=new be,Cf=0,ct=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.array)}};var Zi=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $i=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pf=new Kn,dr=new F,oc=new F,Qn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(oc)),this.expandByPoint(dr.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},If=0,Tn=new Et,lc=new tn,Ss=new F,Sn=new Kn,fr=new Kn,Hn=new F,wa=new F,Aa=new F,St=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?$i:Zi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,Sn.min),Aa.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(wa.addVectors(Sn.min,fr.min),Aa.addVectors(Sn.max,fr.max),Sn.expandByPoint(wa),Sn.expandByPoint(Aa)):(Sn.expandByPoint(fr.min),Sn.expandByPoint(fr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Hn.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(e,c),Hn.add(Ss)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new F,l[U]=new F;let u=new F,d=new F,h=new F,f=new be,p=new be,v=new be,m=new F,g=new F;function _(U,T,E){c[U]=c[T]=c[E]=1,u.fromBufferAttribute(n,U),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,E),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(L),o[U].add(m),o[T].add(m),o[E].add(m),l[U].add(g),l[T].add(g),l[E].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,T=w.length;U<T;++U){let E=w[U],L=E.start,C=E.count;for(let N=L,B=Math.min(e.count,L+C);N<B;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new F,P=new F,M=new F,x=new F;function S(U){M.fromBufferAttribute(s,U),x.copy(M);let T=o[U];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),P.crossVectors(x,T);let L=P.dot(l[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,L)}for(let U=0,T=n.count;U<T;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new ct(h,u,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new F,Lf=new F,Df=new yt,Nn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cc.subVectors(n,t).cross(Lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Df.getNormalMatrix(e),s=this.coplanarPoint(cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nf=0,Un=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Zs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$s,this.blendDst=Lc,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ui=new F,uc=new F,Ta=new F,Ea=new F,Us=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uc.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),o=Ea.dot(this.direction),l=-Ea.dot(Ta),c=Ea.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uc).addScaledVector(Ta,h),f}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,w=n.z-a.z,y=Math.abs(l),P=Math.abs(c),M=Math.abs(u),x,S,U,T,E,L,C,N,B,H,W,j;if(y>=P&&y>=M?(U=l,L=d,B=p,j=g,l>=0?(x=c,S=u,T=h,E=f,C=v,N=m,H=_,W=w):(x=u,S=c,T=f,E=h,C=m,N=v,H=w,W=_)):P>=M?(U=c,L=h,B=v,j=_,c>=0?(x=u,S=l,T=f,E=d,C=m,N=p,H=w,W=g):(x=l,S=u,T=d,E=f,C=p,N=m,H=g,W=w)):(U=u,L=f,B=m,j=w,u>=0?(x=l,S=c,T=d,E=h,C=p,N=v,H=g,W=_):(x=c,S=l,T=h,E=d,C=v,N=p,H=_,W=g)),U===0)return null;let K=x/U,$=S/U,G=1/U,me=T-K*L,Ve=E-$*L,te=C-K*B,we=N-$*B,Ae=H-K*j,He=W-$*j,Se=Ae*we-He*te,Xe=me*He-Ve*Ae,Pt=te*Ve-we*me;if(s){if(Se<0||Xe<0||Pt<0)return null}else if((Se<0||Xe<0||Pt<0)&&(Se>0||Xe>0||Pt>0))return null;let Ye=Se+Xe+Pt;if(Ye===0)return null;let ut=G*(Se*L+Xe*B+Pt*j);return(Ye>0?ut<0:ut>0)?null:this.at(ut/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Jr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wu=new Et,Xi=new Us,Ra=new Qn,Xu=new F,Ca=new F,Pa=new F,Ia=new F,qu=new F,Yu=new F,Zu=new F,La=new be,Da=new be,Na=new be,hc=new zt,Ua=new zt,$u=new F,Fa=new F,et=class extends tn{constructor(e=new St,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ua.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(hc.fromBufferAttribute(a[c],t),o?Ua.addScaledVector(hc,d):Ua.addScaledVector(hc.sub(n),d))}n.add(Ua)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Ra.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ra,Xu)===null||Xi.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,P=w;y<P;y+=3){let M=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=Oa(this,g,e,n,c,u,d,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=Oa(this,a,e,n,c,u,d,_,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,P=w;y<P;y+=3){let M=y,x=y+1,S=y+2;s=Oa(this,g,e,n,c,u,d,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,w=m+1,y=m+2;s=Oa(this,a,e,n,c,u,d,_,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Uf(i,e,t,n,s,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:i}}function Oa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ca),i.getVertexAttribute("position",l,Pa),i.getVertexAttribute("position",c,Ia);let u=Uf(i,e,t,n,Ca,Pa,Ia,$u);if(u){let d=new F;Ar.getBarycoord($u,Ca,Pa,Ia,d),s&&(i.getVertexAttribute("uv",o,La),i.getVertexAttribute("uv",l,Da),i.getVertexAttribute("uv",c,Na),u.uv=new be().addScaledVector(La,d.x).addScaledVector(Da,d.y).addScaledVector(Na,d.z)),r&&(i.getVertexAttribute("uv1",o,La),i.getVertexAttribute("uv1",l,Da),i.getVertexAttribute("uv1",c,Na),u.uv1=new be().addScaledVector(La,d.x).addScaledVector(Da,d.y).addScaledVector(Na,d.z)),a&&(i.getVertexAttribute("normal",o,qu),i.getVertexAttribute("normal",l,Yu),i.getVertexAttribute("normal",c,Zu),u.normal=new F().addScaledVector(qu,d.x).addScaledVector(Yu,d.y).addScaledVector(Zu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Ar.getNormal(Ca,Pa,Ia,h.normal),u.face=h,u.barycoord=d}return u}var Tr=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ht,u=Ht,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Et,Ju=new Et,Ba=[],Ku=new Kn,Ff=new Et,pr=new et,mr=new Qn,Er=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ff)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Ku.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),mr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Ju.multiplyMatrices(n,bs),pr.matrixWorld=Ju,pr.raycast(e,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(s*this.count),s,this.count,qo,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new Qn,Of=new be(.5,.5),za=new F,Ci=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],y=r[14],P=r[15];if(s[0].setComponents(c-a,f-u,g-p,P-_).normalize(),s[1].setComponents(c+a,f+u,g+p,P+_).normalize(),s[2].setComponents(c+o,f+d,g+v,P+w).normalize(),s[3].setComponents(c-o,f-d,g-v,P-w).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,f-h,g-m,P-y).normalize();else if(s[4].setComponents(c-l,f-h,g-m,P-y).normalize(),t===En)s[5].setComponents(c+l,f+h,g+m,P+y).normalize();else if(t===Ps)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Of.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new Et,fo=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var po=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mo=new F,go=new F,ju=new Et,gr=new Us,ka=new Qn,dc=new F,eh=new F,xo=class extends tn{constructor(e=new St,t=new po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)mo.fromBufferAttribute(t,s-1),go.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=mo.distanceTo(go);e.setAttribute("lineDistance",new vt(n,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;ju.copy(s).invert(),gr.copy(e.ray).applyMatrix4(ju);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),w=Ga(this,e,gr,l,g,_,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(f),g=Ga(this,e,gr,l,v,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=Ga(this,e,gr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Ga(this,e,gr,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ga(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(mo.fromBufferAttribute(o,s),go.fromBufferAttribute(o,r),t.distanceSqToSegment(mo,go,dc,eh)>n)return;dc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dc);if(!(c<e.near||c>e.far))return{distance:c,point:eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rr=class extends xo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_o=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},th=new Et,Mc=new Us,Va=new Qn,Ha=new F,mn=class extends tn{constructor(e=new St,t=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;th.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,v=f;p<v;p++){let m=c.getX(p);Ha.fromBufferAttribute(d,m),nh(Ha,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,v=f;p<v;p++)Ha.fromBufferAttribute(d,p),nh(Ha,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nh(i,e,t,n,s,r,a){let o=Mc.distanceSqToPoint(i);if(o<t){let l=new F;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Cr=class extends cn{constructor(e=[],t=mi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends cn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends cn{constructor(e,t,n=Fn,s,r,a,o=Ht,l=Ht,c,u=Zn,d=1){if(u!==Zn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends di{constructor(e,t=Fn,n=mi,s,r,a=Ht,o=Ht,l,c=Zn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function p(v,m,g,_,w,y,P,M,x,S,U){let T=y/x,E=P/S,L=y/2,C=P/2,N=M/2,B=x+1,H=S+1,W=0,j=0,K=new F;for(let $=0;$<H;$++){let G=$*E-C;for(let me=0;me<B;me++){let Ve=me*T-L;K[v]=Ve*_,K[m]=G*w,K[g]=N,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[g]=M>0?1:-1,u.push(K.x,K.y,K.z),d.push(me/x),d.push(1-$/S),W+=1}}for(let $=0;$<S;$++)for(let G=0;G<x;G++){let me=h+G+B*$,Ve=h+G+B*($+1),te=h+(G+1)+B*($+1),we=h+(G+1)+B*$;l.push(me,Ve,we),l.push(Ve,te,we),j+=6}o.addGroup(f,j,U),f+=j,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_n=class i extends St{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,p=n*2+r,v=s+1,m=new F,g=new F;for(let _=0;_<=p;_++){let w=0,y=0,P=0,M=0;if(_<=n){let U=_/n,T=U*Math.PI/2;y=-u-e*Math.cos(T),P=e*Math.sin(T),M=-e*Math.cos(T),w=U*d}else if(_<=n+r){let U=(_-n)/r;y=-u+U*t,P=e,M=0,w=d+U*h}else{let U=(_-n-r)/n,T=U*Math.PI/2;y=u+e*Math.sin(T),P=e*Math.cos(T),M=e*Math.sin(T),w=d+h+U*d}let x=Math.max(0,Math.min(1,w/f)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let U=0;U<=s;U++){let T=U/s,E=T*Math.PI*2,L=Math.sin(E),C=Math.cos(E);g.x=-P*C,g.y=y,g.z=P*L,o.push(g.x,g.y,g.z),m.set(-P*C,M,P*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,x)}if(_>0){let U=(_-1)*v;for(let T=0;T<s;T++){let E=U+T,L=U+T+1,C=_*v+T,N=_*v+T+1;a.push(E,L,C),a.push(L,N,C)}}}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bs=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,u=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function _(){let y=new F,P=new F,M=0,x=(t-e)/n;for(let S=0;S<=r;S++){let U=[],T=S/r,E=T*(t-e)+e;for(let L=0;L<=s;L++){let C=L/s,N=C*l+o,B=Math.sin(N),H=Math.cos(N);P.x=E*B,P.y=-T*n+m,P.z=E*H,d.push(P.x,P.y,P.z),y.set(B,x,H).normalize(),h.push(y.x,y.y,y.z),f.push(C,1-T),U.push(p++)}v.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let T=v[U][S],E=v[U+1][S],L=v[U+1][S+1],C=v[U][S+1];(e>0||U!==0)&&(u.push(T,E,C),M+=3),(t>0||U!==r-1)&&(u.push(E,L,C),M+=3)}c.addGroup(g,M,0),g+=M}function w(y){let P=p,M=new be,x=new F,S=0,U=y===!0?e:t,T=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),p++;let E=p;for(let L=0;L<=s;L++){let N=L/s*l+o,B=Math.cos(N),H=Math.sin(N);x.x=U*H,x.y=m*T,x.z=U*B,d.push(x.x,x.y,x.z),h.push(0,T,0),M.x=B*.5+.5,M.y=H*.5*T+.5,f.push(M.x,M.y),p++}for(let L=0;L<s;L++){let C=P+L,N=E+L;y===!0?u.push(N,N+1,C):u.push(N+1,N,C),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vo=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new F,y=new F,P=new F;for(let M=0;M<t.length;M+=3)f(t[M+0],w),f(t[M+1],y),f(t[M+2],P),l(w,y,P,_)}function l(_,w,y,P){let M=P+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let U=_.clone().lerp(y,S/M),T=w.clone().lerp(y,S/M),E=M-S;for(let L=0;L<=E;L++)L===0&&S===M?x[S][L]=U:x[S][L]=U.clone().lerp(T,L/E)}for(let S=0;S<M;S++)for(let U=0;U<2*(M-S)-1;U++){let T=Math.floor(U/2);U%2===0?(h(x[S][T+1]),h(x[S+1][T]),h(x[S][T])):(h(x[S][T+1]),h(x[S+1][T+1]),h(x[S+1][T]))}}function c(_){let w=new F;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function u(){let _=new F;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=m(_)/2/Math.PI+.5,P=g(_)/Math.PI+.5;a.push(y,1-P)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let w=a[_+0],y=a[_+2],P=a[_+4],M=Math.max(w,y,P),x=Math.min(w,y,P);M>.9&&x<.1&&(w<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,w){let y=_*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function p(){let _=new F,w=new F,y=new F,P=new F,M=new be,x=new be,S=new be;for(let U=0,T=0;U<r.length;U+=9,T+=6){_.set(r[U+0],r[U+1],r[U+2]),w.set(r[U+3],r[U+4],r[U+5]),y.set(r[U+6],r[U+7],r[U+8]),M.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),P.copy(_).add(w).add(y).divideScalar(3);let E=m(P);v(M,T+0,_,E),v(x,T+2,w,E),v(S,T+4,y,E)}}function v(_,w,y,P){P<0&&_.x===1&&(a[w]=_.x-1),y.x===0&&y.z===0&&(a[w]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Et;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends zs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ih=new F,sh=new F,fc=new eu,pc=new eu,mc=new eu,ks=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(sh.subVectors(s[0],s[1]).add(s[0]),c=sh);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ih.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ih),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),fc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,m),pc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,m),mc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),pc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),mc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(fc.calc(l),pc.calc(l),mc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Bf(i,e){let t=1-i;return t*t*e}function zf(i,e){return 2*(1-i)*i*e}function kf(i,e){return i*i*e}function _r(i,e,t,n){return Bf(i,e)+zf(i,t)+kf(i,n)}function Gf(i,e){let t=1-i;return t*t*t*e}function Vf(i,e){let t=1-i;return 3*t*t*i*e}function Hf(i,e){return 3*(1-i)*i*i*e}function Wf(i,e){return i*i*i*e}function vr(i,e,t,n,s){return Gf(i,e)+Vf(i,t)+Hf(i,n)+Wf(i,s)}var Lr=class extends wn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends wn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y),vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends wn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends wn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends wn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ji=class extends wn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y),_r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(rh(o,l.x,c.x,u.x,d.x),rh(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},bo=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:ks,CubicBezierCurve:Lr,CubicBezierCurve3:Mo,EllipseCurve:zs,LineCurve:Dr,LineCurve3:So,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:Ji,SplineCurve:Ur}),wo=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new bo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fr=class extends wo{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Nr(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Lr(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new zs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jn=class extends Fr{constructor(e){super(e),this.uuid=Ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fr().fromJSON(s))}return this}};function Xf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Or(r,a,t,o,l,c,0),a}function Qh(i,e,t,n,s){let r;if(s===op(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ah(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ah(a/n|0,i[a],i[a+1],r);return r&&Gs(r,r.next)&&(zr(r),r=r.next),r}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||Vt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,a){if(!i)return;!a&&r&&tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Yf(i,n,s,r):qf(i)){e.push(l.i,i.i,c.i),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zf(Ki(i),e),Or(i,e,t,n,s,r,2)):a===2&&$f(i,e,t,n,s,r):Or(Ki(i),e,t,n,s,r,1);break}}}function qf(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&xr(s,o,r,l,a,c,p.x,p.y)&&Vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Yf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),v=Math.max(o,l,c),m=Math.max(u,d,h),g=Sc(f,p,e,t,n),_=Sc(v,m,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=g&&y&&y.z<=_;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&xr(o,u,l,d,c,h,w.x,w.y)&&Vt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&xr(o,u,l,d,c,h,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&xr(o,u,l,d,c,h,w.x,w.y)&&Vt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&xr(o,u,l,d,c,h,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gs(n,s)&&ed(n,t,t.next,s)&&Br(n,s)&&Br(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return Ki(t)}function $f(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sp(a,o)){let l=td(a,o);a=Ki(a,a.next),l=Ki(l,l.next),Or(a,e,t,n,s,r,0),Or(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Qh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ip(c))}s.sort(Kf);for(let r=0;r<s.length;r++)t=Qf(s[r],t);return t}function Kf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qf(i,e){let t=jf(i,e);if(!t)return e;let n=td(t,i);return Ki(n,n.next),Ki(t,t.next)}function jf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Gs(i,t))return t;do{if(Gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&jh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Br(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&ep(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function ep(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function tp(i,e,t,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,np(s)}function np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ip(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function jh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function xr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&jh(i,e,t,n,s,r,a,o)}function sp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rp(i,e)&&(Br(i,e)&&Br(e,i)&&ap(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||Gs(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gs(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){let s=Xa(Vt(i,e,t)),r=Xa(Vt(i,e,n)),a=Xa(Vt(t,n,i)),o=Xa(Vt(t,n,e));return!!(s!==r&&a!==o||s===0&&Wa(i,t,e)||r===0&&Wa(i,n,e)||a===0&&Wa(t,i,n)||o===0&&Wa(t,e,n))}function Wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xa(i){return i>0?1:i<0?-1:0}function rp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){let t=bc(i.i,i.x,i.y),n=bc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ah(i,e,t,n){let s=bc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function op(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wc=class{static triangulate(e,t,n=2){return Xf(e,t,n)}},Yn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];oh(e),lh(n,e);let a=e.length;t.forEach(oh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,lh(n,t[l]);let o=wc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function oh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Vs=class i extends St{constructor(e=new jn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:lp,w,y=!1,P,M,x,S;if(g){w=g.getSpacedPoints(u),y=!0,h=!1;let re=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(u,re),M=new F,x=new F,S=new F}h||(m=0,f=0,p=0,v=0);let U=o.extractPoints(c),T=U.shape,E=U.holes;!Yn.isClockWise(T)&&(T=T.reverse());for(let re=0,Te=E.length;re<Te;re++){let Ee=E[re];Yn.isClockWise(Ee)&&(E[re]=Ee.reverse())}function C(re){let Ee=10000000000000001e-36,Fe=re[0];for(let xe=1;xe<=re.length;xe++){let ot=xe%re.length,pe=re[ot],q=pe.x-Fe.x,ie=pe.y-Fe.y,ge=q*q+ie*ie,O=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(Fe.x),Math.abs(Fe.y)),Ge=Ee*O*O;if(ge<=Ge){re.splice(ot,1),xe--;continue}Fe=pe}}C(T),E.forEach(C);let N=E.length,B=T;for(let re=0;re<N;re++){let Te=E[re];T=T.concat(Te)}function H(re,Te,Ee){return Te||pt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Te,Ee)}let W=T.length;function j(re,Te,Ee){let Fe,xe,ot,pe=re.x-Te.x,q=re.y-Te.y,ie=Ee.x-re.x,ge=Ee.y-re.y,O=pe*pe+q*q,Ge=pe*ge-q*ie;if(Math.abs(Ge)>Number.EPSILON){let qe=Math.sqrt(O),st=Math.sqrt(ie*ie+ge*ge),_e=Te.x-q/qe,gt=Te.y+pe/qe,$e=Ee.x-ge/st,Qe=Ee.y+ie/st,I=(($e-_e)*ge-(Qe-gt)*ie)/(pe*ge-q*ie);Fe=_e+pe*I-re.x,xe=gt+q*I-re.y;let b=Fe*Fe+xe*xe;if(b<=2)return new be(Fe,xe);ot=Math.sqrt(b/2)}else{let qe=!1;pe>Number.EPSILON?ie>Number.EPSILON&&(qe=!0):pe<-Number.EPSILON?ie<-Number.EPSILON&&(qe=!0):Math.sign(q)===Math.sign(ge)&&(qe=!0),qe?(Fe=-q,xe=pe,ot=Math.sqrt(O)):(Fe=pe,xe=q,ot=Math.sqrt(O/2))}return new be(Fe/ot,xe/ot)}let K=[];for(let re=0,Te=B.length,Ee=Te-1,Fe=re+1;re<Te;re++,Ee++,Fe++)Ee===Te&&(Ee=0),Fe===Te&&(Fe=0),K[re]=j(B[re],B[Ee],B[Fe]);let $=[],G,me=K.concat();for(let re=0,Te=N;re<Te;re++){let Ee=E[re];G=[];for(let Fe=0,xe=Ee.length,ot=xe-1,pe=Fe+1;Fe<xe;Fe++,ot++,pe++)ot===xe&&(ot=0),pe===xe&&(pe=0),G[Fe]=j(Ee[Fe],Ee[ot],Ee[pe]);$.push(G),me=me.concat(G)}let Ve;if(m===0)Ve=Yn.triangulateShape(B,E);else{let re=[],Te=[];for(let Ee=0;Ee<m;Ee++){let Fe=Ee/m,xe=f*Math.cos(Fe*Math.PI/2),ot=p*Math.sin(Fe*Math.PI/2)+v;for(let pe=0,q=B.length;pe<q;pe++){let ie=H(B[pe],K[pe],ot);Xe(ie.x,ie.y,-xe),Fe===0&&re.push(ie)}for(let pe=0,q=N;pe<q;pe++){let ie=E[pe];G=$[pe];let ge=[];for(let O=0,Ge=ie.length;O<Ge;O++){let qe=H(ie[O],G[O],ot);Xe(qe.x,qe.y,-xe),Fe===0&&ge.push(qe)}Fe===0&&Te.push(ge)}}Ve=Yn.triangulateShape(re,Te)}let te=Ve.length,we=p+v;for(let re=0;re<W;re++){let Te=h?H(T[re],me[re],we):T[re];y?(x.copy(P.normals[0]).multiplyScalar(Te.x),M.copy(P.binormals[0]).multiplyScalar(Te.y),S.copy(w[0]).add(x).add(M),Xe(S.x,S.y,S.z)):Xe(Te.x,Te.y,0)}for(let re=1;re<=u;re++)for(let Te=0;Te<W;Te++){let Ee=h?H(T[Te],me[Te],we):T[Te];y?(x.copy(P.normals[re]).multiplyScalar(Ee.x),M.copy(P.binormals[re]).multiplyScalar(Ee.y),S.copy(w[re]).add(x).add(M),Xe(S.x,S.y,S.z)):Xe(Ee.x,Ee.y,d/u*re)}for(let re=m-1;re>=0;re--){let Te=re/m,Ee=f*Math.cos(Te*Math.PI/2),Fe=p*Math.sin(Te*Math.PI/2)+v;for(let xe=0,ot=B.length;xe<ot;xe++){let pe=H(B[xe],K[xe],Fe);Xe(pe.x,pe.y,d+Ee)}for(let xe=0,ot=E.length;xe<ot;xe++){let pe=E[xe];G=$[xe];for(let q=0,ie=pe.length;q<ie;q++){let ge=H(pe[q],G[q],Fe);y?Xe(ge.x,ge.y+w[u-1].y,w[u-1].x+Ee):Xe(ge.x,ge.y,d+Ee)}}}Ae(),He();function Ae(){let re=s.length/3;if(h){let Te=0,Ee=W*Te;for(let Fe=0;Fe<te;Fe++){let xe=Ve[Fe];Pt(xe[2]+Ee,xe[1]+Ee,xe[0]+Ee)}Te=u+m*2,Ee=W*Te;for(let Fe=0;Fe<te;Fe++){let xe=Ve[Fe];Pt(xe[0]+Ee,xe[1]+Ee,xe[2]+Ee)}}else{for(let Te=0;Te<te;Te++){let Ee=Ve[Te];Pt(Ee[2],Ee[1],Ee[0])}for(let Te=0;Te<te;Te++){let Ee=Ve[Te];Pt(Ee[0]+W*u,Ee[1]+W*u,Ee[2]+W*u)}}n.addGroup(re,s.length/3-re,0)}function He(){let re=s.length/3,Te=0;Se(B,Te),Te+=B.length;for(let Ee=0,Fe=E.length;Ee<Fe;Ee++){let xe=E[Ee];Se(xe,Te),Te+=xe.length}n.addGroup(re,s.length/3-re,1)}function Se(re,Te){let Ee=re.length;for(;--Ee>=0;){let Fe=Ee,xe=Ee-1;xe<0&&(xe=re.length-1);for(let ot=0,pe=u+m*2;ot<pe;ot++){let q=W*ot,ie=W*(ot+1),ge=Te+Fe+q,O=Te+xe+q,Ge=Te+xe+ie,qe=Te+Fe+ie;Ye(ge,O,Ge,qe)}}}function Xe(re,Te,Ee){l.push(re),l.push(Te),l.push(Ee)}function Pt(re,Te,Ee){ut(re),ut(Te),ut(Ee);let Fe=s.length/3,xe=_.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);at(xe[0]),at(xe[1]),at(xe[2])}function Ye(re,Te,Ee,Fe){ut(re),ut(Te),ut(Fe),ut(Te),ut(Ee),ut(Fe);let xe=s.length/3,ot=_.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);at(ot[0]),at(ot[1]),at(ot[3]),at(ot[1]),at(ot[2]),at(ot[3])}function ut(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function at(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bo[s.type]().fromJSON(s)),new i(n,e.options)}},lp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-d),new be(h,1-p),new be(v,1-g)]:[new be(o,1-l),new be(u,1-d),new be(f,1-p),new be(m,1-g)]}};function cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qi=class i extends vo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kr=class i extends St{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new F,h=new be,f=new F,p=new F,v=new F,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){let w=n+_*u*s,y=Math.sin(w),P=Math.cos(w);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*y,d.y=e[M].y,d.z=e[M].x*P,a.push(d.x,d.y,d.z),h.x=_/t,h.y=M/(e.length-1),o.push(h.x,h.y);let x=l[3*M+0]*y,S=l[3*M+1],U=l[3*M+0]*P;c.push(x,S,U)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let y=w+_*e.length,P=y,M=y+e.length,x=y+e.length+1,S=y+1;r.push(P,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Dt=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*h-a;for(let w=0;w<c;w++){let y=w*d-r;p.push(y,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,y=_+c*(g+1),P=_+1+c*(g+1),M=_+1+c*g;f.push(w,y,M),f.push(y,P,M)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gr=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new F,p=new be;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,w=_,y=_+n+1,P=_+n+2,M=_+1;o.push(w,y,M),o.push(y,P,M)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hs=class i extends St{constructor(e=new jn([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(r,3)),this.setAttribute("uv",new vt(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,p=h.holes;Yn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Yn.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=Yn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],w=_[0]+d,y=_[1]+d,P=_[2]+d;n.push(w,y,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return up(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function up(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var un=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new F,h=new F,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],w=g/n,y=a+w*o,P=e*Math.cos(y),M=Math.sqrt(e*e-P*P),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let U=S/t,T=s+U*r;d.x=-M*Math.cos(T),d.y=P,d.z=M*Math.sin(T),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(U+x,1-w),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let w=u[g][_+1],y=u[g][_],P=u[g+1][_],M=u[g+1][_+1];(g!==0||a>0)&&f.push(w,y,M),(g!==n-1||l<Math.PI)&&f.push(y,P,M)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ji=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new F,f=new F,p=new F;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var es=class i extends St{constructor(e=new Ji(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new be,u=new F,d=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function v(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),_(),g()}function m(w){u=e.getPointAt(w/t,u);let y=a.normals[w],P=a.binormals[w];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),U=-Math.cos(x);l.x=U*y.x+S*P.x,l.y=U*y.y+S*P.y,l.z=U*y.z+S*P.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=t;w++)for(let y=1;y<=s;y++){let P=(s+1)*(w-1)+(y-1),M=(s+1)*w+(y-1),x=(s+1)*w+y,S=(s+1)*(w-1)+y;p.push(P,M,S),p.push(M,x,S)}}function _(){for(let w=0;w<=t;w++)for(let y=0;y<=s;y++)c.x=w/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ch(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ch(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function ch(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var nd={clone:rs,merge:hn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vr=class extends Un{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Jr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ut=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Jr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},To=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vc:r=e,o=2*t-n;break;case yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:a=e,l=2*n-t;break;case yc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let P=0;P!==o;++P)r[P]=g*a[u+P]+_*a[c+P]+w*a[l+P]+y*a[d+P];return r}},Co=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Po=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Io=class extends Pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*h+p*2,_=d[g],w=d[g+1],y=e*h+p*2,P=u[y],M=u[y+1],x=mp(n,t,_,P,s);r[p]=id(x,v,w,M,m)}return r}};function id(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=id(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qa(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break;case xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qa(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qa(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){pt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let v=t[d+p];if(v!==t[h+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=oo;var Ii=class extends An{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=yr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="color";var Do=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="number";var No=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends An{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=yr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="vector";var Qa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sd=new Fo,Ws=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=new WeakMap,Oo=class extends Ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=As.get(a);d===void 0&&(d=[],As.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Is("img");function l(){u(),t&&t(this);let d=As.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Qa.remove(`image:${e}`);let h=As.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Wr=class extends Ws{constructor(e){super(e)}load(e,t,n,s){let r=new cn,a=new Oo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Xs=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gc=new Et,fh=new F,ph=new F,qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ya=new F,Za=new fn,Wn=new F,ts=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ya,Za,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ya,Za,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new F,mh=new be,gh=new be,Zt=class extends ts{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ac=class extends qr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},ns=class extends Xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fi=class extends ts{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tc=class extends qr{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ts=-90,Es=1,qs=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ts,Es,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ts,Es,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Ts,Es,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Ts,Es,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Ts,Es,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Ts,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bo=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",gp=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",xp="[^"+nu.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",iu),vp=/(WCOD+)?/.source.replace("WCOD",xp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Sp=new RegExp("^"+_p+vp+yp+Mp+"$"),bp=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Ec=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gp,"")}static parseTrackName(e){let t=Sp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(n)||$a.includes(t.objectIndex)||$a.includes(s)||$a.includes(r)){pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Ec;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var cu=class cu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cu.prototype.isMatrix2=!0;var Rc=cu;function su(i,e,t,n){let s=wp(n);switch(t){case qc:return i*e;case qo:return i*e/s.components*s.byteLength;case Yo:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case Zo:return i*e*2/s.components*s.byteLength;case Yc:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case $o:return i*e*4/s.components*s.byteLength;case jr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case jo:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case ia:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sa:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wp(i){switch(i){case vn:case Vc:return{byteLength:1,components:1};case Js:case Hc:case On:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case Fn:case Ho:case gn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Td(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lp(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let v=h[f],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ANISOTROPY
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
}`,Im=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Dp,alphahash_pars_fragment:Np,alphamap_fragment:Up,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:kp,batching_pars_vertex:Gp,batching_vertex:Vp,begin_vertex:Hp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Kp,color_fragment:Qp,color_pars_fragment:jp,color_pars_vertex:em,color_vertex:tm,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:um,envmap_common_pars_fragment:hm,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:_m,gradientmap_pars_fragment:vm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:Am,lights_toon_pars_fragment:Tm,lights_phong_fragment:Em,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:km,map_particle_fragment:Gm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:$m,normal_fragment_begin:Jm,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:jm,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:ug,dithering_pars_fragment:hg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:_g,skinning_pars_vertex:vg,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:wg,tonemapping_pars_fragment:Ag,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:zg,distance_vert:kg,distance_frag:Gg,equirect_vert:Vg,equirect_frag:Hg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:$g,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:Qg,meshnormal_frag:jg,meshphong_vert:e0,meshphong_frag:t0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:u0,sprite_frag:h0},la=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:is});r.uniforms.tEquirect.value=t;let a=new et(s,r),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Wt),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qs(1,10,null),this._boxMesh=new et(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===mi||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pl(i,e,t){return new la(i,{minFilter:Rn,generateMipmaps:e,type:On,colorSpace:Yi,depthBuffer:t})}function js(i,e,t){return new lt({name:i,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:Qt,blending:is,depthTest:!1,depthWrite:!1})}function rd(i){return js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(i){return js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,od=256,f0=512,du=class{constructor(e){this._cubeMapGenerator=new Cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tl(6/r),16),d0),o=Math.min(2*a,od),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pl(a,!1,!1),n.texture.minFilter=Wt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=p0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===mi||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(s),od),f0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function p0(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},ii={basic:{uniforms:hn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:hn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:hn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:hn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:hn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new rt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:hn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:hn([We.points,We.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:hn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:hn([We.common,We.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:hn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:hn([We.sprite,We.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:hn([We.common,We.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:hn([We.lights,We.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};ii.physical={uniforms:hn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var El={r:0,b:0,g:0},m0=new Et,Ed=new yt;Ed.set(-1,0,0,0,1,0,0,0,1);function g0(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(P){let M=P.isScene===!0?P.background:null;if(M&&M.isTexture){let x=M.mapping;(x===mi||x===Ni||x===Kr||x===Qr)&&P.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(P):M=e.get(M)}return M}function m(P){let M=P.background,x=f.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(P,x));let S=P.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let U=M.image;if(!(U&&(M.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new du(i)),x.renderTarget=p.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(P){let M=!1,x=v(P);x===null?w(a,o):x&&x.isColor&&(w(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(P,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new et(new rn(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:rs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=It.getTransfer(x.colorSpace)!==Ft,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new et(new Dt(2,2),new lt({name:"BackgroundMaterial",uniforms:rs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=It.getTransfer(x.colorSpace)!==Ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function w(P,M){P.getRGB(El,tu(i)),t.buffers.color.setClear(El.r,El.g,El.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(P,M=1){a.set(P),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,w(a,o)},render:g,addToRenderList:_,dispose:y}}function x0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(E,L,C,N,B){let H=!1,W=d(E,N,C,L);r!==W&&(r=W,c(r.object)),H=f(E,N,C,B),H&&p(E,N,C,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(E,L,C,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function d(E,L,C,N){let B=N.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let W=E.isInstancedMesh===!0?E.id:0,j=H[W];j===void 0&&(j={},H[W]=j);let K=j[C.id];K===void 0&&(K={},j[C.id]=K);let $=K[B];return $===void 0&&($=h(l()),K[B]=$),$}function h(E){let L=[],C=[],N=[];for(let B=0;B<t;B++)L[B]=0,C[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:N,object:E,attributes:{},index:null}}function f(E,L,C,N){let B=r.attributes,H=L.attributes,W=0,j=C.getAttributes();for(let K in j)if(j[K].location>=0){let G=B[K],me=H[K];if(me===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(me=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(me=E.instanceColor)),G===void 0||G.attribute!==me||me&&G.data!==me.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function p(E,L,C,N){let B={},H=L.attributes,W=0,j=C.getAttributes();for(let K in j)if(j[K].location>=0){let G=H[K];G===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(G=E.instanceColor));let me={};me.attribute=G,G&&G.data&&(me.data=G.data),B[K]=me,W++}r.attributes=B,r.attributesNum=W,r.index=N}function v(){let E=r.newAttributes;for(let L=0,C=E.length;L<C;L++)E[L]=0}function m(E){g(E,0)}function g(E,L){let C=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;C[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),B[E]!==L&&(i.vertexAttribDivisor(E,L),B[E]=L)}function _(){let E=r.newAttributes,L=r.enabledAttributes;for(let C=0,N=L.length;C<N;C++)L[C]!==E[C]&&(i.disableVertexAttribArray(C),L[C]=0)}function w(E,L,C,N,B,H,W){W===!0?i.vertexAttribIPointer(E,L,C,B,H):i.vertexAttribPointer(E,L,C,N,B,H)}function y(E,L,C,N){v();let B=N.attributes,H=C.getAttributes(),W=L.defaultAttributeValues;for(let j in H){let K=H[j];if(K.location>=0){let $=B[j];if($===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&($=E.instanceColor)),$!==void 0){let G=$.normalized,me=$.itemSize,Ve=e.get($);if(Ve===void 0)continue;let te=Ve.buffer,we=Ve.type,Ae=Ve.bytesPerElement,He=we===i.INT||we===i.UNSIGNED_INT||$.gpuType===Ho;if($.isInterleavedBufferAttribute){let Se=$.data,Xe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Pt=$.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ye=0;Ye<K.locationSize;Ye++)g(K.location+Ye,Se.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ye=0;Ye<K.locationSize;Ye++)m(K.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ye=0;Ye<K.locationSize;Ye++)w(K.location+Ye,me/K.locationSize,we,G,Xe*Ae,(Pt+me/K.locationSize*Ye)*Ae,He)}else{if($.isInstancedBufferAttribute){for(let Se=0;Se<K.locationSize;Se++)g(K.location+Se,$.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Se=0;Se<K.locationSize;Se++)m(K.location+Se);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Se=0;Se<K.locationSize;Se++)w(K.location+Se,me/K.locationSize,we,G,me*Ae,me/K.locationSize*Se*Ae,He)}}else if(W!==void 0){let G=W[j];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(K.location,G);break;case 3:i.vertexAttrib3fv(K.location,G);break;case 4:i.vertexAttrib4fv(K.location,G);break;default:i.vertexAttrib1fv(K.location,G)}}}}_()}function P(){U();for(let E in n){let L=n[E];for(let C in L){let N=L[C];for(let B in N){let H=N[B];for(let W in H)u(H[W].object),delete H[W];delete N[B]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let C in L){let N=L[C];for(let B in N){let H=N[B];for(let W in H)u(H[W].object),delete H[W];delete N[B]}}delete n[E.id]}function x(E){for(let L in n){let C=n[L];for(let N in C){let B=C[N];if(B[E.id]===void 0)continue;let H=B[E.id];for(let W in H)u(H[W].object),delete H[W];delete B[E.id]}}}function S(E){for(let L in n){let C=n[L],N=E.isInstancedMesh===!0?E.id:0,B=C[N];if(B!==void 0){for(let H in B){let W=B[H];for(let j in W)u(W[j].object),delete W[j];delete B[H]}delete C[N],Object.keys(C).length===0&&delete n[L]}}}function U(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function _0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==vn&&x!==gn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(mt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:P,samples:M}}function y0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,w=_*4,y=g.clippingState||null;l.value=y,y=u(p,h,w,f);for(let P=0;P!==w;++P)y[P]=t[P];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,y=f;w!==v;++w,y+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var ld=256,M0=3,S0=20,Rd=256,Cd=16,b0=3,w0=new F,A0=new rt,Il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=w0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(A0));let m=new qs(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ld,Tl(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Ni?this._setSize(e.image.length===0?ld:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pl(e,!1,!1),n=Math.log2(e)-M0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=E0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Rd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function T0(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rd}u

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
	`)}function E0(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cd}},`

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
	`)}function R0(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S0}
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
	`)}function C0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Kr||f===Qr)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new la(p.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Kr||f===Qr,v=f===mi||f===Ni;if(p||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Il(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Il(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Kr?h.mapping=mi:f===Qr&&(h.mapping=Ni),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function P0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,w=m.count>=65535?$i:Zi,y=new w(Math.ceil(_/3)*6,1),P=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,U=0;S<_;S+=3){let T=x[S+0],E=x[S+1],L=x[S+2];P[U++]=T,P[U++]=E,P[U++]=E,P[U++]=L,P[U++]=L,P[U++]=T}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let U=x+0,T=x+1,E=x+2;P[S++]=U,P[S++]=T,P[S++]=T,P[S++]=E,P[S++]=E,P[S++]=U}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function L0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function D0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N0(i,e,t){let n=new WeakMap,s=new zt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let y=o.attributes.position.count*w,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*P*4*d),x=new Sr(M,y,P,d);x.type=gn,x.needsUpdate=!0;let S=w*4;for(let T=0;T<d;T++){let E=m[T],L=g[T],C=_[T],N=y*P*4*T;for(let B=0;B<E.count;B++){let H=B*S;f===!0&&(s.fromBufferAttribute(E,B),M[N+H+0]=s.x,M[N+H+1]=s.y,M[N+H+2]=s.z,M[N+H+3]=0),p===!0&&(s.fromBufferAttribute(L,B),M[N+H+4]=s.x,M[N+H+5]=s.y,M[N+H+6]=s.z,M[N+H+7]=0),v===!0&&(s.fromBufferAttribute(C,B),M[N+H+8]=s.x,M[N+H+9]=s.y,M[N+H+10]=s.z,M[N+H+11]=C.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new be(y,P)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function U0(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var F0={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function O0(i,e,t,n,s,r){let a=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new St;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let d=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(u,d),f=new fi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,w=[],y=!1,P=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<w.length;S++){let U=w[S];U.setSize&&U.setSize(M,x)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let x=a.width,S=a.height;w.length>0&&o===null&&(o=new $t(x,S,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new $t(x,S,{type:On,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&w.some(T=>T.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new di(x,S),r===!0&&(c.format=ti,c.type=ss)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let T=0;T<w.length;T++){let E=w[T];E.setSize&&E.setSize(x,S),U&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===ei&&w.length===0)return!1;if(_=x,x!==null){let S=x.width,U=x.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ei,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-P)/1e3;P=x;let U=a,T=o;for(let E=0;E<w.length;E++){let L=w[E];L.enabled!==!1&&(L.render(M,T,U,S),L.needsSwap!==!1&&(U=T,T=T===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,d.defines={},It.getTransfer(p)===Ft&&(d.defines.SRGB_TRANSFER="");let E=F0[v];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,M.setRenderTarget(_),M.render(h,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Pd=new cn,Id=new di(1,1),Ld=new Pr(1),Dd=new Sr,Nd=new ho,Ud=new Cr,cd=[],ud=[],hd=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dl(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function V0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),en(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),en(t,n)}}function W0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),en(t,n)}}function X0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function $0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Nl(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(Id):r=Pd,t.setTexture2D(e||r,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nd,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(Ld):r=Ud,t.setTextureCube(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function ix(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return G0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return J0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,e){i.uniform1fv(this.addr,e)}function rx(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function ax(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function ox(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function lx(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cx(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ux(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hx(i,e){i.uniform1iv(this.addr,e)}function dx(i,e){i.uniform2iv(this.addr,e)}function fx(i,e){i.uniform3iv(this.addr,e)}function px(i,e){i.uniform4iv(this.addr,e)}function mx(i,e){i.uniform1uiv(this.addr,e)}function gx(i,e){i.uniform2uiv(this.addr,e)}function xx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function vx(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nl(Id):a=Pd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yx(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nd,r[a])}function Mx(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nl(Ld):a=Ud;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dd,r[a])}function bx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ax;case 35666:return ox;case 35674:return lx;case 35675:return cx;case 35676:return ux;case 5124:case 35670:return hx;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ix(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bx(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function pd(i,e){i.seq.push(e),i.map[e.id]=e}function wx(i,e,t){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pd(t,c===void 0?new fu(o,i,e):new pu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new mu(o),pd(t,d)),t=d}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function md(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Tx=0;function Ex(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gd=new yt;function Rx(i){It._getMatrix(gd,It.workingColorSpace,i);let e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ex(i.getShaderSource(e),o)}else return r}function Cx(i,e){let t=Rx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function Ix(i,e){let t=Px[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new F;function Lx(){It.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function oa(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(Fx,Ox)}function Ox(i,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(Bx,zx)}function zx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var kx={[Zr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vx={[Ni]:"ENVMAP_MODE_REFRACTION"};function Hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[Jr]:"ENVMAP_BLENDING_MULTIPLY",[Fh]:"ENVMAP_BLENDING_MIX",[Oh]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Hx(t),d=Xx(t),h=Dx(t),f=Nx(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(v=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Rt.tonemapping_pars_fragment:"",t.toneMapping!==ei?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=gu(a),a=_d(a,t),a=vd(a,t),o=gu(o),o=_d(o,t),o=vd(o,t),a=yd(a),o=yd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,w=g+m+o,y=md(s,s.VERTEX_SHADER,_),P=md(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,P),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(P)||"",N=E.trim(),B=L.trim(),H=C.trim(),W=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,P);else{let K=xd(s,y,"vertex"),$=xd(s,P,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+K+`
`+$)}else N!==""?mt("WebGLProgram: Program Info Log:",N):(B===""||H==="")&&(j=!1);j&&(T.diagnostics={runnable:W,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(y),s.deleteShader(P),x=new Qs(s,p),S=Ux(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,Ax)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=P,this}var Yx=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=Yx++,this.code=e,this.usedTimes=0}};function Zx(i){return i===Ui||i===ia||i===sa}function $x(i,e,t,n,s,r){let a=new br,o=new xu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,U,T,E,L){let C=T.fog,N=E.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||B,H),j=h[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&mt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=$!==void 0?$.length:0,me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let Ve,te,we,Ae;if(j){let ze=ii[j];Ve=ze.vertexShader,te=ze.fragmentShader}else{Ve=x.vertexShader,te=x.fragmentShader;let ze=o.getVertexShaderStage(x),bt=o.getFragmentShaderStage(x);o.update(x,ze,bt),we=ze.id,Ae=bt.id}let He=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Xe=E.isInstancedMesh===!0,Pt=E.isBatchedMesh===!0,Ye=!!x.map,ut=!!x.matcap,at=!!W,re=at&&W.isPMREMTexture===!0,Te=!!x.aoMap,Ee=!!x.lightMap,Fe=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,ot=!!x.displacementMap,pe=!!x.emissiveMap,q=!!x.metalnessMap,ie=!!x.roughnessMap,ge=x.anisotropy>0,O=x.clearcoat>0,Ge=x.diffuseRoughness>0,qe=x.dispersion>0,st=x.retroreflectivity>0,_e=x.iridescence>0,gt=x.sheen>0,$e=x.transmission>0,Qe=ge&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,b=O&&!!x.clearcoatNormalMap,J=O&&!!x.clearcoatRoughnessMap,Me=Ge&&!!x.diffuseRoughnessMap,fe=_e&&!!x.iridescenceMap,Ie=_e&&!!x.iridescenceThicknessMap,Ue=gt&&!!x.sheenColorMap,oe=gt&&!!x.sheenRoughnessMap,ue=!!x.specularMap,De=!!x.specularColorMap,Je=!!x.specularIntensityMap,k=$e&&!!x.transmissionMap,ae=$e&&!!x.thicknessMap,he=!!x.gradientMap,Re=!!x.alphaMap,Le=x.alphaTest>0,Be=!!x.alphaHash,dt=!!x.extensions,ve=ei;x.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Mt=re?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,nt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ve,fragmentShader:te,defines:x.defines,customVertexShaderID:we,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Pt,batchingColor:Pt&&E._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&E.instanceColor!==null,instancingMorph:Xe&&E.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:ut,envMap:at,envMapMode:at&&W.mapping,envMapPMREM:re,envMapMaxLod:re?Mt.length-1:null,envMapSize:re?Mt[0].width:null,aoMap:Te,lightMap:Ee,bumpMap:Fe,normalMap:xe,displacementMap:ot,emissiveMap:pe,normalMapObjectSpace:xe&&x.normalMapType===zh,normalMapTangentSpace:xe&&x.normalMapType===ra,packedNormalMap:xe&&x.normalMapType===ra&&Zx(x.normalMap.format),metalnessMap:q,roughnessMap:ie,anisotropy:ge,anisotropyMap:Qe,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:Ge,diffuseRoughnessMap:Me,dispersion:qe,retroreflection:st,iridescence:_e,iridescenceMap:fe,iridescenceThicknessMap:Ie,sheen:gt,sheenColorMap:Ue,sheenRoughnessMap:oe,specularMap:ue,specularColorMap:De,specularIntensityMap:Je,transmission:$e,transmissionMap:k,thicknessMap:ae,gradientMap:he,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:Re,alphaTest:Le,alphaHash:Be,combine:x.combine,mapUv:Ye&&f(x.map.channel),aoMapUv:Te&&f(x.aoMap.channel),lightMapUv:Ee&&f(x.lightMap.channel),bumpMapUv:Fe&&f(x.bumpMap.channel),normalMapUv:xe&&f(x.normalMap.channel),displacementMapUv:ot&&f(x.displacementMap.channel),emissiveMapUv:pe&&f(x.emissiveMap.channel),metalnessMapUv:q&&f(x.metalnessMap.channel),roughnessMapUv:ie&&f(x.roughnessMap.channel),anisotropyMapUv:Qe&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(x.sheenRoughnessMap.channel),specularMapUv:ue&&f(x.specularMap.channel),specularColorMapUv:De&&f(x.specularColorMap.channel),specularIntensityMapUv:Je&&f(x.specularIntensityMap.channel),transmissionMapUv:k&&f(x.transmissionMap.channel),thicknessMapUv:ae&&f(x.thicknessMap.channel),alphaMapUv:Re&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xe||ge),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(Ye||Re),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&It.getTransfer(x.map.colorSpace)===Ft,decodeVideoTextureEmissive:pe&&x.emissiveMap.isVideoTexture===!0&&It.getTransfer(x.emissiveMap.colorSpace)===Ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ot,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)S.push(U),S.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=h[x.type],U;if(S){let T=ii[S];U=nd.clone(T.uniforms)}else U=x.uniforms;return U}function w(x,S){let U=u.get(S);return U!==void 0?++U.usedTimes:(U=new qx(i,S,x,s),c.push(U),u.set(S,U)),U}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:P,programs:c,dispose:M}}function Jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,m,g){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[e]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function l(h,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(h,f,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(h,f,p,v,m,g){let _=o(h,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,f){t.length>1&&t.sort(h||Kx),n.length>1&&n.sort(f||Sd),s.length>1&&s.sort(f||Sd)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Qx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bd,i.set(n,[a])):s>=r.length?(a=new bd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new rt};break;case"SpotLight":t={position:new F,direction:new F,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function e_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var t_=0;function n_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i_(i){let e=new jx,t=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Et,a=new Et;function o(c){let u=0,d=0,h=0,f=0,p=0,v=0,m=0,g=0,_=0,w=0,y=0,P=0,M=0,x=0,S=0,U=0;c.sort(n_);for(let E=0,L=c.length;E<L;E++){let C=c[E],N=C.color,B=C.intensity,H=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ui?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*B,d+=N.g*B,h+=N.b*B;else if(C.isSunLight){let j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,$=t.get(C);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=W;let G=K.getViewportCount();for(let me=0;me<G;me++)n.sunShadowMatrix[v+me]=K.getMatrix(me),n.sunShadowCascade[v+me]=K._cascadeData[me];v+=G,p++}n.sun[f]=j,f++}else if(C.isDirectionalLight){let j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,$=t.get(C);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=C.shadow.matrix,P++}n.directional[m]=j,m++}else if(C.isSpotLight){let j=e.get(C);j.position.setFromMatrixPosition(C.matrixWorld),j.color.copy(N).multiplyScalar(B),j.distance=H,j.coneCos=Math.cos(C.angle),j.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),j.decay=C.decay,n.spot[_]=j;let K=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,K.updateMatrices(C),C.castShadow&&U++),n.spotLightMatrix[_]=K.matrix,C.castShadow){let $=t.get(C);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=W,x++}_++}else if(C.isRectAreaLight){let j=e.get(C);j.color.copy(N).multiplyScalar(B),j.halfWidth.set(C.width*.5,0,0),j.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=j,w++}else if(C.isPointLight){let j=e.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),j.distance=C.distance,j.decay=C.decay,C.castShadow){let K=C.shadow,$=t.get(C);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=j,g++}else if(C.isHemisphereLight){let j=e.get(C);j.skyColor.copy(C.color).multiplyScalar(B),j.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[y]=j,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==w||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==P||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=w,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=P,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=S,n.version=t_++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),h++}else if(y.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(y.width*.5,0,0),P.halfHeight.set(0,y.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function wd(i){let e=new i_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new wd(i),e.set(s,[o])):r>=a.length?(o=new wd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`,o_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],l_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ad=new Et,aa=new F,hu=new F;function c_(i,e,t){let n=new Ci,s=new be,r=new be,a=new zt,o=new To,l=new Eo,c={},u=t.maxTextureSize,d={[Di]:Qt,[Qt]:Di,[Ot]:Ot},h=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===vh&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let U=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(is),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=M.length;N<B;N++){let H=M[N],W=H.shadow;if(W===void 0){mt("WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=K,W.map===null||C===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ys){if(H.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new $t(s.x,s.y,{format:Ui,type:On,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),W.map.texture.name=H.name+".shadowMap",W.map.depthTexture=new di(s.x,s.y,gn),W.map.depthTexture.name=H.name+".shadowMapDepth",W.map.depthTexture.format=Zn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht}else H.isPointLight?(W.map=new la(s.x),W.map.depthTexture=new Pr(s.x,Fn)):(W.map=new $t(s.x,s.y),W.map.depthTexture=new di(s.x,s.y,Fn)),W.map.depthTexture.name=H.name+".shadowMap",W.map.depthTexture.format=Zn,this.type===Zr?(W.map.depthTexture.compareFunction=K?$c:Zc,W.map.depthTexture.minFilter=Wt,W.map.depthTexture.magFilter=Wt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let $=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();H.isPointLight!==!0&&W.updateMatrices(H,S);let G=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let me=0;me<$;me++){let Ve=W.getCamera(me);if(H.isPointLight){let te=W.camera,we=W.matrix,Ae=H.distance||te.far;Ae!==te.far&&(te.far=Ae,te.updateProjectionMatrix()),aa.setFromMatrixPosition(H.matrixWorld),te.position.copy(aa),hu.copy(te.position),hu.add(o_[me]),te.up.copy(l_[me]),te.lookAt(hu),te.updateMatrixWorld(),we.makeTranslation(-aa.x,-aa.y,-aa.z),Ad.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Ad,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,me),i.clear();else{me===0&&(i.setRenderTarget(W.map),i.clear());let te=W.getViewport(me);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),L.viewport(a)}n=W.getFrustum(me),y(x,S,Ve,H,G,this.type)}W.isPointLightShadow!==!0&&this.type===Ys&&_(W,S),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(U,T,E)};function _(M,x){let S=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new $t(s.x,s.y,{format:Ui,type:On}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,f,v,null)}function w(M,x,S,U){let T=null,E=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)T=E;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=T.uuid,C=x.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let B=N[C];B===void 0&&(B=T.clone(),N[C]=B,x.addEventListener("dispose",P)),T=B}if(T.visible=x.visible,T.wireframe=x.wireframe,U===Ys?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=S}return T}function y(M,x,S,U,T,E){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Ys)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let N=e.update(M),B=M.material;if(Array.isArray(B)){let H=N.groups;for(let W=0,j=H.length;W<j;W++){let K=H[W],$=B[K.materialIndex];if($&&$.visible){let G=w(M,$,U,E);M.onBeforeShadow(i,M,x,S,N,G,K),i.renderBufferDirect(S,null,N,G,M,K),M.onAfterShadow(i,M,x,S,N,G,K)}}}else if(B.visible){let H=w(M,B,U,E);M.onBeforeShadow(i,M,x,S,N,H,null),i.renderBufferDirect(S,null,N,H,M,null),M.onAfterShadow(i,M,x,S,N,H,null)}}let C=M.children;for(let N=0,B=C.length;N<B;N++)y(C[N],x,S,U,T,E)}function P(M){M.target.removeEventListener("dispose",P);for(let S in c){let U=c[S],T=M.target.uuid;T in U&&(U[T].dispose(),delete U[T])}}}function u_(i,e){function t(){let k=!1,ae=new zt,he=null,Re=new zt(0,0,0,0);return{setMask:function(Le){he!==Le&&!k&&(i.colorMask(Le,Le,Le,Le),he=Le)},setLocked:function(Le){k=Le},setClear:function(Le,Be,dt,ve,Mt){Mt===!0&&(Le*=ve,Be*=ve,dt*=ve),ae.set(Le,Be,dt,ve),Re.equals(ae)===!1&&(i.clearColor(Le,Be,dt,ve),Re.copy(ae))},reset:function(){k=!1,he=null,Re.set(-1,0,0,0)}}}function n(){let k=!1,ae=!1,he=null,Re=null,Le=null;return{setReversed:function(Be){if(ae!==Be){let dt=e.get("EXT_clip_control");Be?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),ae=Be;let ve=Le;Le=null,this.setClear(ve)}},getReversed:function(){return ae},setTest:function(Be){Be?Se(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(Be){he!==Be&&!k&&(i.depthMask(Be),he=Be)},setFunc:function(Be){if(ae&&(Be=Jh[Be]),Re!==Be){switch(Be){case ja:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case to:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Be}},setLocked:function(Be){k=Be},setClear:function(Be){Le!==Be&&(Le=Be,ae&&(Be=1-Be),i.clearDepth(Be))},reset:function(){k=!1,he=null,Re=null,Le=null,ae=!1}}}function s(){let k=!1,ae=null,he=null,Re=null,Le=null,Be=null,dt=null,ve=null,Mt=null;return{setTest:function(nt){k||(nt?Se(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(nt){ae!==nt&&!k&&(i.stencilMask(nt),ae=nt)},setFunc:function(nt,ze,bt){(he!==nt||Re!==ze||Le!==bt)&&(i.stencilFunc(nt,ze,bt),he=nt,Re=ze,Le=bt)},setOp:function(nt,ze,bt){(Be!==nt||dt!==ze||ve!==bt)&&(i.stencilOp(nt,ze,bt),Be=nt,dt=ze,ve=bt)},setLocked:function(nt){k=nt},setClear:function(nt){Mt!==nt&&(i.clearStencil(nt),Mt=nt)},reset:function(){k=!1,ae=null,he=null,Re=null,Le=null,Be=null,dt=null,ve=null,Mt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,y=null,P=null,M=null,x=null,S=new rt(0,0,0),U=0,T=!1,E=null,L=null,C=null,N=null,B=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=j>=2);let $=null,G={},me=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),te=new zt().fromArray(me),we=new zt().fromArray(Ve);function Ae(k,ae,he,Re){let Le=new Uint8Array(4),Be=i.createTexture();i.bindTexture(k,Be),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<he;dt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ae+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Be}let He={};He[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(Cs),xe(!1),ot(Cc),Se(i.CULL_FACE),Ee(is);function Se(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Xe(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Pt(k,ae){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ae&&h[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),h[i.DRAW_FRAMEBUFFER]=ae,h[i.READ_FRAMEBUFFER]=ae,!0):h[k]===ae?!1:(i.bindFramebuffer(k,ae),h[k]=ae,!0)}function Ye(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function ut(k,ae){let he=p,Re=!1;if(k){he=f.get(ae),he===void 0&&(he=[],f.set(ae,he));let Le=k.textures;if(he.length!==Le.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,dt=Le.length;Be<dt;Be++)he[Be]=i.COLOR_ATTACHMENT0+Be;he.length=Le.length,Re=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Re=!0);Re&&i.drawBuffers(he)}function at(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let re={[pi]:i.FUNC_ADD,[yh]:i.FUNC_SUBTRACT,[Mh]:i.FUNC_REVERSE_SUBTRACT};re[Sh]=i.MIN,re[bh]=i.MAX;let Te={[$r]:i.ZERO,[wh]:i.ONE,[Ah]:i.SRC_COLOR,[$s]:i.SRC_ALPHA,[Ih]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[Eh]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Ph]:i.ONE_MINUS_DST_COLOR,[Rh]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Dh]:i.ONE_MINUS_CONSTANT_COLOR,[Nh]:i.CONSTANT_ALPHA,[Uh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(k,ae,he,Re,Le,Be,dt,ve,Mt,nt){if(k===is){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(Se(i.BLEND),m=!0),k!==ko){if(k!==g||nt!==T){if((_!==pi||P!==pi)&&(i.blendEquation(i.FUNC_ADD),_=pi,P=pi),nt)switch(k){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bt:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",k);break}else switch(k){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",k);break}w=null,y=null,M=null,x=null,S.set(0,0,0),U=0,g=k,T=nt}return}Le=Le||ae,Be=Be||he,dt=dt||Re,(ae!==_||Le!==P)&&(i.blendEquationSeparate(re[ae],re[Le]),_=ae,P=Le),(he!==w||Re!==y||Be!==M||dt!==x)&&(i.blendFuncSeparate(Te[he],Te[Re],Te[Be],Te[dt]),w=he,y=Re,M=Be,x=dt),(ve.equals(S)===!1||Mt!==U)&&(i.blendColor(ve.r,ve.g,ve.b,Mt),S.copy(ve),U=Mt),g=k,T=!1}function Fe(k,ae){k.side===Ot?Xe(i.CULL_FACE):Se(i.CULL_FACE);let he=k.side===Qt;ae&&(he=!he),xe(he),k.blending===Zs&&k.transparent===!1?Ee(is):Ee(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Re=k.stencilWrite;o.setTest(Re),Re&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),q(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(k){E!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),E=k)}function ot(k){k!==xh?(Se(i.CULL_FACE),k!==L&&(k===Cc?i.cullFace(i.BACK):k===_h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),L=k}function pe(k){k!==C&&(W&&i.lineWidth(k),C=k)}function q(k,ae,he){k?(Se(i.POLYGON_OFFSET_FILL),(N!==ae||B!==he)&&(N=ae,B=he,a.getReversed()&&(ae=-ae,he=-he),i.polygonOffset(ae,he))):Xe(i.POLYGON_OFFSET_FILL)}function ie(k){k?Se(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function ge(k){k===void 0&&(k=i.TEXTURE0+H-1),$!==k&&(i.activeTexture(k),$=k)}function O(k,ae,he){he===void 0&&($===null?he=i.TEXTURE0+H-1:he=$);let Re=G[he];Re===void 0&&(Re={type:void 0,texture:void 0},G[he]=Re),(Re.type!==k||Re.texture!==ae)&&($!==he&&(i.activeTexture(he),$=he),i.bindTexture(k,ae||He[k]),Re.type=k,Re.texture=ae)}function Ge(){let k=G[$];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(k){pt("WebGLState:",k)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(k){pt("WebGLState:",k)}}function _e(){try{i.texSubImage2D(...arguments)}catch(k){pt("WebGLState:",k)}}function gt(){try{i.texSubImage3D(...arguments)}catch(k){pt("WebGLState:",k)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(k){pt("WebGLState:",k)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){pt("WebGLState:",k)}}function I(){try{i.texStorage2D(...arguments)}catch(k){pt("WebGLState:",k)}}function b(){try{i.texStorage3D(...arguments)}catch(k){pt("WebGLState:",k)}}function J(){try{i.texImage2D(...arguments)}catch(k){pt("WebGLState:",k)}}function Me(){try{i.texImage3D(...arguments)}catch(k){pt("WebGLState:",k)}}function fe(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function Ie(k,ae){d[k]!==ae&&(i.pixelStorei(k,ae),d[k]=ae)}function Ue(k){te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function oe(k){we.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function ue(k,ae){let he=c.get(ae);he===void 0&&(he=new WeakMap,c.set(ae,he));let Re=he.get(k);Re===void 0&&(Re=i.getUniformBlockIndex(ae,k.name),i.uniformBlockBinding(ae,Re,Re),he.set(k,Re))}function De(k,ae,he){let Le=c.get(ae).get(k);l[Le]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,he),l[Le]=he)}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,G={},h={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,y=null,P=null,M=null,x=null,S=new rt(0,0,0),U=0,T=!1,E=null,L=null,C=null,N=null,B=null,te.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Xe,bindFramebuffer:Pt,getBoundFramebuffer:Ye,drawBuffers:ut,useProgram:at,setBlending:Ee,setMaterial:Fe,setFlipSided:xe,setCullFace:ot,setLineWidth:pe,setPolygonOffset:q,setScissorTest:ie,activeTexture:ge,bindTexture:O,unbindTexture:Ge,compressedTexImage2D:qe,compressedTexImage3D:st,texImage2D:J,texImage3D:Me,pixelStorei:Ie,getParameter:fe,updateUBOMapping:ue,uniformBlockBinding:De,texStorage2D:I,texStorage3D:b,texSubImage2D:_e,texSubImage3D:gt,compressedTexSubImage2D:$e,compressedTexSubImage3D:Qe,scissor:Ue,viewport:oe,reset:Je}}function h_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return m?new OffscreenCanvas(I,b):Is("canvas")}function _(I,b,J){let Me=1,fe=Qe(I);if((fe.width>J||fe.height>J)&&(Me=J/Math.max(fe.width,fe.height)),Me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ie=Math.floor(Me*fe.width),Ue=Math.floor(Me*fe.height);h===void 0&&(h=g(Ie,Ue));let oe=b?g(Ie,Ue):h;return oe.width=Ie,oe.height=Ue,oe.getContext("2d").drawImage(I,0,0,Ie,Ue),mt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ie+"x"+Ue+")."),oe}else return"data"in I&&mt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),I;return I}function w(I){return I.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,b,J,Me,fe,Ie=!1){if(I!==null){if(i[I]!==void 0)return i[I];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ue;Me&&(Ue=e.get("EXT_texture_norm16"),Ue||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=b;if(b===i.RED&&(J===i.FLOAT&&(oe=i.R32F),J===i.HALF_FLOAT&&(oe=i.R16F),J===i.UNSIGNED_BYTE&&(oe=i.R8),J===i.UNSIGNED_SHORT&&Ue&&(oe=Ue.R16_EXT),J===i.SHORT&&Ue&&(oe=Ue.R16_SNORM_EXT)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.R8UI),J===i.UNSIGNED_SHORT&&(oe=i.R16UI),J===i.UNSIGNED_INT&&(oe=i.R32UI),J===i.BYTE&&(oe=i.R8I),J===i.SHORT&&(oe=i.R16I),J===i.INT&&(oe=i.R32I)),b===i.RG&&(J===i.FLOAT&&(oe=i.RG32F),J===i.HALF_FLOAT&&(oe=i.RG16F),J===i.UNSIGNED_BYTE&&(oe=i.RG8),J===i.UNSIGNED_SHORT&&Ue&&(oe=Ue.RG16_EXT),J===i.SHORT&&Ue&&(oe=Ue.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RG8UI),J===i.UNSIGNED_SHORT&&(oe=i.RG16UI),J===i.UNSIGNED_INT&&(oe=i.RG32UI),J===i.BYTE&&(oe=i.RG8I),J===i.SHORT&&(oe=i.RG16I),J===i.INT&&(oe=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),J===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),J===i.UNSIGNED_INT&&(oe=i.RGB32UI),J===i.BYTE&&(oe=i.RGB8I),J===i.SHORT&&(oe=i.RGB16I),J===i.INT&&(oe=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),J===i.UNSIGNED_INT&&(oe=i.RGBA32UI),J===i.BYTE&&(oe=i.RGBA8I),J===i.SHORT&&(oe=i.RGBA16I),J===i.INT&&(oe=i.RGBA32I)),b===i.RGB&&(J===i.UNSIGNED_SHORT&&Ue&&(oe=Ue.RGB16_EXT),J===i.SHORT&&Ue&&(oe=Ue.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),b===i.RGBA){let ue=Ie?Mr:It.getTransfer(fe);J===i.FLOAT&&(oe=i.RGBA32F),J===i.HALF_FLOAT&&(oe=i.RGBA16F),J===i.UNSIGNED_BYTE&&(oe=ue===Ft?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ue&&(oe=Ue.RGBA16_EXT),J===i.SHORT&&Ue&&(oe=Ue.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(I,b){let J;return I?b===null||b===Fn||b===ss?J=i.DEPTH24_STENCIL8:b===gn?J=i.DEPTH32F_STENCIL8:b===Js&&(J=i.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fn||b===ss?J=i.DEPTH_COMPONENT24:b===gn?J=i.DEPTH_COMPONENT32F:b===Js&&(J=i.DEPTH_COMPONENT16),J}function S(I,b){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==Wt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function U(I){let b=new WeakRef(I);n.get(I).__ref=b,p.add(b),v.register(I,b,b)}function T(I){let b=n.get(I).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function E(I){C(I.target)}function L(I){N(I.target)}function C(I){I.removeEventListener("dispose",E),T(I),H(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function N(I){I.removeEventListener("dispose",L),T(I),j(I)}function B(){for(let I of p){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):C(b))}p.clear(),d.clear()}function H(I){let b=n.get(I);if(b.__webglInit===void 0)return;let J=I.source,Me=f.get(J);if(Me){let fe=Me[b.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&W(I),Object.keys(Me).length===0&&f.delete(J)}n.remove(I)}function W(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let J=I.source,Me=f.get(J);delete Me[b.__cacheKey],a.memory.textures--}function j(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=I.depthTexture;if(J&&J.renderTarget===I&&C(J),I.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(b.__webglFramebuffer[fe]))for(let Ie=0;Ie<b.__webglFramebuffer[fe].length;Ie++)i.deleteFramebuffer(b.__webglFramebuffer[fe][Ie]);else i.deleteFramebuffer(b.__webglFramebuffer[fe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[fe])}else{if(Array.isArray(b.__webglFramebuffer))for(let fe=0;fe<b.__webglFramebuffer.length;fe++)i.deleteFramebuffer(b.__webglFramebuffer[fe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let fe=0;fe<b.__webglColorRenderbuffer.length;fe++)b.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[fe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Me=I.textures;for(let fe=0,Ie=Me.length;fe<Ie;fe++){let Ue=n.get(Me[fe]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(Me[fe])}n.remove(I)}let K=0;function $(){K=0}function G(){return K}function me(I){K=I}function Ve(){let I=K;return I>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,I}function te(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function we(I,b){let J=n.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let Me=I.image;if(Me===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(J,I,b);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function Ae(I,b){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){Ee(J,I,b);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function He(I,b){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){Ee(J,I,b);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function Se(I,b){let J=n.get(I);if(I.version>0&&J.__version!==I.version){Fe(J,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}let Xe={[Ri]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Pt={[Ht]:i.NEAREST,[Go]:i.NEAREST_MIPMAP_NEAREST,[Gc]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Vo]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},Ye={[Gh]:i.NEVER,[Jc]:i.ALWAYS,[Vh]:i.LESS,[Zc]:i.LEQUAL,[Hh]:i.EQUAL,[$c]:i.GEQUAL,[Wh]:i.GREATER,[Xh]:i.NOTEQUAL};function ut(I,b){let J=b.magFilter,Me=b.minFilter;if(b.type===gn&&b.format!==Zn&&b.format!==ti&&e.has("OES_texture_float_linear")===!1&&((J!==Ht||Me!==Ht&&Me!==Go)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ht,Me=Me!==Ht&&Me!==Wt&&b.mipmaps.length>0?Go:Ht),i.texParameteri(I,i.TEXTURE_WRAP_S,Xe[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Xe[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Xe[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Pt[J]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Pt[Me]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ht||b.minFilter!==Gc&&b.minFilter!==Rn||b.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function at(I,b){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",E),U(b));let Me=b.source,fe=f.get(Me);fe===void 0&&(fe={},f.set(Me,fe));let Ie=te(b);if(Ie!==I.__cacheKey){fe[Ie]===void 0&&(fe[Ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),fe[Ie].usedTimes++;let Ue=fe[I.__cacheKey];Ue!==void 0&&(fe[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&W(b)),I.__cacheKey=Ie,I.__webglTexture=fe[Ie].texture}return J}function re(I,b,J){return Math.floor(Math.floor(I/J)/b)}function Te(I,b,J,Me){let Ie=I.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,J,Me,b.data);else{Ie.sort((Je,k)=>Je.start-k.start);let Ue=0;for(let Je=1;Je<Ie.length;Je++){let k=Ie[Ue],ae=Ie[Je],he=k.start+k.count,Re=re(ae.start,b.width,4),Le=re(k.start,b.width,4);ae.start<=he+1&&Re===Le&&re(ae.start+ae.count-1,b.width,4)===Re?k.count=Math.max(k.count,ae.start+ae.count-k.start):(++Ue,Ie[Ue]=ae)}Ie.length=Ue+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Je=0,k=Ie.length;Je<k;Je++){let ae=Ie[Je],he=Math.floor(ae.start/4),Re=Math.ceil(ae.count/4),Le=he%b.width,Be=Math.floor(he/b.width),dt=Re,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Le,Be,dt,ve,J,Me,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function Ee(I,b,J){let Me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=i.TEXTURE_3D);let fe=at(I,b),Ie=b.source;t.bindTexture(Me,I.__webglTexture,i.TEXTURE0+J);let Ue=n.get(Ie);if(Ie.version!==Ue.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ve=It.getPrimaries(It.workingColorSpace),Mt=b.colorSpace===gi?null:It.getPrimaries(b.colorSpace),nt=b.colorSpace===gi||ve===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ue=_(b.image,!1,s.maxTextureSize);ue=$e(b,ue);let De=r.convert(b.format,b.colorSpace),Je=r.convert(b.type),k=M(b.internalFormat,De,Je,b.normalized,b.colorSpace,b.isVideoTexture);ut(Me,b);let ae,he=b.mipmaps,Re=b.isVideoTexture!==!0,Le=Ue.__version===void 0||fe===!0,Be=Ie.dataReady,dt=S(b,ue);if(b.isDepthTexture)k=x(b.format===ti,b.type),Le&&(Re?t.texStorage2D(i.TEXTURE_2D,1,k,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,k,ue.width,ue.height,0,De,Je,null));else if(b.isDataTexture)if(he.length>0){Re&&Le&&t.texStorage2D(i.TEXTURE_2D,dt,k,he[0].width,he[0].height);for(let ve=0,Mt=he.length;ve<Mt;ve++)ae=he[ve],Re?Be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,De,Je,ae.data):t.texImage2D(i.TEXTURE_2D,ve,k,ae.width,ae.height,0,De,Je,ae.data);b.generateMipmaps=!1}else Re?(Le&&t.texStorage2D(i.TEXTURE_2D,dt,k,ue.width,ue.height),Be&&Te(b,ue,De,Je)):t.texImage2D(i.TEXTURE_2D,0,k,ue.width,ue.height,0,De,Je,ue.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,k,he[0].width,he[0].height,ue.depth);for(let ve=0,Mt=he.length;ve<Mt;ve++)if(ae=he[ve],b.format!==Bn)if(De!==null)if(Re){if(Be)if(b.layerUpdates.size>0){let nt=su(ae.width,ae.height,b.format,b.type);for(let ze of b.layerUpdates){let bt=ae.data.subarray(ze*nt/ae.data.BYTES_PER_ELEMENT,(ze+1)*nt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,ze,ae.width,ae.height,1,De,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,ue.depth,De,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,k,ae.width,ae.height,ue.depth,0,ae.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,ue.depth,De,Je,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,k,ae.width,ae.height,ue.depth,0,De,Je,ae.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Le&&t.texStorage2D(i.TEXTURE_2D,dt,k,he[0].width,he[0].height);for(let ve=0,Mt=he.length;ve<Mt;ve++)ae=he[ve],b.format!==Bn?De!==null?Re?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,De,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,k,ae.width,ae.height,0,ae.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,De,Je,ae.data):t.texImage2D(i.TEXTURE_2D,ve,k,ae.width,ae.height,0,De,Je,ae.data)}else if(b.isDataArrayTexture)if(Re){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,k,ue.width,ue.height,ue.depth),Be)if(b.layerUpdates.size>0){let ve=su(ue.width,ue.height,b.format,b.type);for(let Mt of b.layerUpdates){let nt=ue.data.subarray(Mt*ve/ue.data.BYTES_PER_ELEMENT,(Mt+1)*ve/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,ue.width,ue.height,1,De,Je,nt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,De,Je,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,ue.width,ue.height,ue.depth,0,De,Je,ue.data);else if(b.isData3DTexture)Re?(Le&&t.texStorage3D(i.TEXTURE_3D,dt,k,ue.width,ue.height,ue.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,De,Je,ue.data)):t.texImage3D(i.TEXTURE_3D,0,k,ue.width,ue.height,ue.depth,0,De,Je,ue.data);else if(b.isFramebufferTexture){if(Le)if(Re)t.texStorage2D(i.TEXTURE_2D,dt,k,ue.width,ue.height);else{let ve=ue.width,Mt=ue.height;for(let nt=0;nt<dt;nt++)t.texImage2D(i.TEXTURE_2D,nt,k,ve,Mt,0,De,Je,null),ve>>=1,Mt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==ve){ve.appendChild(ue),d.add(b),ve.onpaint=bt=>{let Yt=bt.changedElements;for(let yn of d)Yt.includes(yn.image)&&(yn.needsUpdate=!0)},ve.requestPaint();return}let Mt;try{Mt=ve.getElementImageDefaultSize(ue)}catch(bt){if(bt.name!=="InvalidStateError")throw bt;ve.requestPaint();return}let nt=Math.ceil(Mt.width),ze=Math.ceil(Mt.height);if(nt===0||ze===0)return;(Le||I.__width!==nt||I.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,nt,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=nt,I.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:nt,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(Re&&Le){let ve=Qe(he[0]);t.texStorage2D(i.TEXTURE_2D,dt,k,ve.width,ve.height)}for(let ve=0,Mt=he.length;ve<Mt;ve++)ae=he[ve],Re?Be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,De,Je,ae):t.texImage2D(i.TEXTURE_2D,ve,k,De,Je,ae);b.generateMipmaps=!1}else if(Re){if(Le){let ve=Qe(ue);t.texStorage2D(i.TEXTURE_2D,dt,k,ve.width,ve.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Je,ue)}else t.texImage2D(i.TEXTURE_2D,0,k,De,Je,ue);w(b)&&b.mipmapsAutoUpdate===!0&&y(Me),Ue.__version=Ie.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Fe(I,b,J){if(b.image.length!==6)return;let Me=at(I,b),fe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);let Ie=n.get(fe);if(fe.version!==Ie.__version||Me===!0){t.activeTexture(i.TEXTURE0+J);let Ue=It.getPrimaries(It.workingColorSpace),oe=b.colorSpace===gi?null:It.getPrimaries(b.colorSpace),ue=b.colorSpace===gi||Ue===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let De=b.isCompressedTexture||b.image[0].isCompressedTexture,Je=b.image[0]&&b.image[0].isDataTexture,k=[];for(let ze=0;ze<6;ze++)!De&&!Je?k[ze]=_(b.image[ze],!0,s.maxCubemapSize):k[ze]=Je?b.image[ze].image:b.image[ze],k[ze]=$e(b,k[ze]);let ae=k[0],he=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),Le=M(b.internalFormat,he,Re,b.normalized,b.colorSpace),Be=b.isVideoTexture!==!0,dt=Ie.__version===void 0||Me===!0,ve=fe.dataReady,Mt=S(b,ae);ut(i.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(Le=x(b.format===ti,b.type),dt)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,ae.width,ae.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,ae.width,ae.height,0,he,Re,null)}else if(De){Be&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Le,ae.width,ae.height);for(let ze=0;ze<6;ze++){nt=k[ze].mipmaps;for(let bt=0;bt<nt.length;bt++){let Yt=nt[bt];b.format!==Bn?he!==null?Be?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt,0,0,Yt.width,Yt.height,he,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt,Le,Yt.width,Yt.height,0,Yt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt,0,0,Yt.width,Yt.height,he,Re,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt,Le,Yt.width,Yt.height,0,he,Re,Yt.data)}}}else{if(nt=b.mipmaps,Be&&dt){nt.length>0&&Mt++;let ze=Qe(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Le,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Je){Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,k[ze].width,k[ze].height,he,Re,k[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,k[ze].width,k[ze].height,0,he,Re,k[ze].data);for(let bt=0;bt<nt.length;bt++){let yn=nt[bt].image[ze].image;Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt+1,0,0,yn.width,yn.height,he,Re,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt+1,Le,yn.width,yn.height,0,he,Re,yn.data)}}else{Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,he,Re,k[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,he,Re,k[ze]);for(let bt=0;bt<nt.length;bt++){let Yt=nt[bt];Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt+1,0,0,he,Re,Yt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,bt+1,Le,he,Re,Yt.image[ze])}}}w(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ie.__version=fe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function xe(I,b,J,Me,fe,Ie){let Ue=r.convert(J.format,J.colorSpace),oe=r.convert(J.type),ue=M(J.internalFormat,Ue,oe,J.normalized,J.colorSpace),De=n.get(b),Je=n.get(J);if(Je.__renderTarget=b,!De.__hasExternalTextures){let k=Math.max(1,b.width>>Ie),ae=Math.max(1,b.height>>Ie);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ie,ue,k,ae,b.depth,0,Ue,oe,null):t.texImage2D(fe,Ie,ue,k,ae,0,Ue,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,fe,Je.__webglTexture,0,st(b)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,fe,Je.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(I,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let Me=b.depthTexture,fe=Me&&Me.isDepthTexture?Me.type:null,Ie=x(b.stencilBuffer,fe),Ue=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(b),Ie,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(b),Ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,I)}else{let Me=b.textures;for(let fe=0;fe<Me.length;fe++){let Ie=Me[fe],Ue=r.convert(Ie.format,Ie.colorSpace),oe=r.convert(Ie.type),ue=M(Ie.internalFormat,Ue,oe,Ie.normalized,Ie.colorSpace);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(b),ue,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(b),ue,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ue,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(I,b,J){let Me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(b.depthTexture);fe.__renderTarget=b;let Ie=Me?b.depthTexture.image[0]:b.depthTexture.image;(!fe.__webglTexture||Ie.width!==b.width||Ie.height!==b.height)&&(Ie.width=b.width,Ie.height=b.height,b.depthTexture.needsUpdate=!0),Me?Se(b.depthTexture,0):we(b.depthTexture,0);let Ue=fe.__webglTexture,oe=st(b),ue=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,De=b.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zn)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ue,Ue,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,De,ue,Ue,0);else if(b.depthTexture.format===ti)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,ue,Ue,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,De,ue,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q(I){let b=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let Me=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Me){let fe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Me.removeEventListener("dispose",fe)};Me.addEventListener("dispose",fe),b.__depthDisposeCallback=fe}b.__boundDepthTexture=Me}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let Me=0;Me<6;Me++)pe(b.__webglFramebuffer[Me],I,Me);else I.texture.mipmaps.length>0?pe(b.__webglFramebuffer[0],I,0):pe(b.__webglFramebuffer,I,0);else if(J){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]===void 0)b.__webglDepthbuffer[Me]=i.createRenderbuffer(),ot(b.__webglDepthbuffer[Me],I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ie)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ot(b.__webglDepthbuffer,I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(I,b,J){let Me=n.get(I);b!==void 0&&xe(Me.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&q(I)}function ge(I){let b=I.texture,J=n.get(I),Me=n.get(b);I.addEventListener("dispose",L),U(I);let fe=I.textures,Ie=I.isWebGLCubeRenderTarget===!0,Ue=fe.length>1;if(Ue||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=b.version,a.memory.textures++),Ie){J.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0){J.__webglFramebuffer[oe]=[];for(let ue=0;ue<b.mipmaps.length;ue++)J.__webglFramebuffer[oe][ue]=i.createFramebuffer()}else J.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)J.__webglFramebuffer[oe]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let oe=0,ue=fe.length;oe<ue;oe++){let De=n.get(fe[oe]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&_e(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let oe=0;oe<fe.length;oe++){let ue=fe[oe];J.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[oe]);let De=r.convert(ue.format,ue.colorSpace),Je=r.convert(ue.type),k=M(ue.internalFormat,De,Je,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),ae=st(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,k,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,J.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),ut(i.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0)for(let ue=0;ue<b.mipmaps.length;ue++)xe(J.__webglFramebuffer[oe][ue],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else xe(J.__webglFramebuffer[oe],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);w(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let oe=0,ue=fe.length;oe<ue;oe++){let De=fe[oe],Je=n.get(De),k=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Je.__webglTexture),ut(k,De),xe(J.__webglFramebuffer,I,De,i.COLOR_ATTACHMENT0+oe,k,0),w(De)&&y(k)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Me.__webglTexture),ut(oe,b),b.mipmaps.length>0)for(let ue=0;ue<b.mipmaps.length;ue++)xe(J.__webglFramebuffer[ue],I,b,i.COLOR_ATTACHMENT0,oe,ue);else xe(J.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,oe,0);w(b)?y(oe):b.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&q(I)}function O(I){let b=I.textures;for(let J=0,Me=b.length;J<Me;J++){let fe=b[J];if(w(fe)&&fe.mipmapsAutoUpdate===!0){let Ie=P(I),Ue=n.get(fe).__webglTexture;t.bindTexture(Ie,Ue),y(Ie),t.unbindTexture()}}}let Ge=[];function qe(I){if(I.samples>0){if(_e(I)===!1){let b=I.textures,J=I.width,Me=I.height,fe=i.COLOR_BUFFER_BIT,Ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(I),oe=b.length>1;if(oe)for(let De=0;De<b.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<b.length;De++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let Je=n.get(b[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,J,Me,0,0,J,Me,fe,i.NEAREST),l===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+De),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ge.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let De=0;De<b.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let Je=n.get(b[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function st(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(I){let b=a.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function $e(I,b){let J=I.colorSpace,Me=I.format,fe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Yi&&J!==gi&&(It.getTransfer(J)===Ft?(Me!==Bn||fe!==vn)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",J)),b}function Qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=$,this.getTextureUnits=G,this.setTextureUnits=me,this.setTexture2D=we,this.setTexture2DArray=Ae,this.setTexture3D=He,this.setTextureCube=Se,this.rebindTextures=ie,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e,this.dispose=B}function d_(i,e){function t(n,s=gi){let r,a=It.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===Bn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===jr||n===ea||n===ta||n===na)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Ko||n===Qo||n===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===ia||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Ml||n===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===wl||n===sa||n===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new vu,g={},_=t.getContextAttributes(),w=null,y=null,P=[],M=[],x=new be,S=null,U=null,T=new Zt;T.viewport=new zt;let E=new Zt;E.viewport=new zt;let L=[T,E],C=new Bo,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=P[te];return we===void 0&&(we=new Ns,P[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=P[te];return we===void 0&&(we=new Ns,P[te]=we),we.getGripSpace()},this.getHand=function(te){let we=P[te];return we===void 0&&(we=new Ns,P[te]=we),we.getHandSpace()};function H(te){let we=M.indexOf(te.inputSource);if(we===-1)return;let Ae=P[we];Ae!==void 0&&(Ae.update(te.inputSource,te.frame,c||a),Ae.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let te=0;te<P.length;te++){let we=M[te];we!==null&&(M[te]=null,P[te].disconnect(we))}N=null,B=null,m.reset();for(let te in g)delete g[te];if(e.setRenderTarget(w),f=null,h=null,d=null,s=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),U!==null){let te=U.camera;te.fov=U.fov,te.zoom=U.zoom,te.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,He=null,Se=null;_.depth&&(Se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=_.stencil?ti:Zn,He=_.stencil?ss:Fn);let Xe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new $t(h.textureWidth,h.textureHeight,{format:Bn,type:vn,depthTexture:new di(h.textureWidth,h.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $t(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(te){for(let we=0;we<te.removed.length;we++){let Ae=te.removed[we],He=M.indexOf(Ae);He>=0&&(M[He]=null,P[He].disconnect(Ae))}for(let we=0;we<te.added.length;we++){let Ae=te.added[we],He=M.indexOf(Ae);if(He===-1){for(let Xe=0;Xe<P.length;Xe++)if(Xe>=M.length){M.push(Ae),He=Xe;break}else if(M[Xe]===null){M[Xe]=Ae,He=Xe;break}if(He===-1)break}let Se=P[He];Se&&Se.connect(Ae)}}function K(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let we=te.near,Ae=te.far;m.texture!==null&&(m.depthNear>0&&(we=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),C.near=E.near=T.near=we,C.far=E.far=T.far=Ae,(N!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,B=C.far),C.layers.mask=te.layers.mask|6,T.layers.mask=C.layers.mask&-5,E.layers.mask=C.layers.mask&-3;let He=te.parent,Se=C.cameras;K(C,He);for(let Xe=0;Xe<Se.length;Xe++)K(Se[Xe],He);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),U===null&&te.isPerspectiveCamera&&(U={camera:te,fov:te.fov,zoom:te.zoom}),$(te,C,He)};function $(te,we,Ae){Ae===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Ae.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=lo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(te){return g[te]};let G=null;function me(te,we){if(u=we.getViewerPose(c||a),p=we,u!==null){let Ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let He=!1;Ae.length!==C.cameras.length&&(C.cameras.length=0,He=!0);for(let Ye=0;Ye<Ae.length;Ye++){let ut=Ae[Ye],at=null;if(f!==null)at=f.getViewport(ut);else{let Te=d.getViewSubImage(h,ut);at=Te.viewport,Ye===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let re=L[Ye];re===void 0&&(re=new Zt,re.layers.enable(Ye),re.viewport=new zt,L[Ye]=re),re.matrix.fromArray(ut.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ut.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(at.x,at.y,at.width,at.height),Ye===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),He===!0&&C.cameras.push(re)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ye=d.getDepthInformation(Ae[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ye=0;Ye<Ae.length;Ye++){let ut=Ae[Ye].camera;if(ut){let at=g[ut];at||(at=new Ir,g[ut]=at);let re=d.getCameraImage(ut);at.sourceTexture=re}}}}for(let Ae=0;Ae<P.length;Ae++){let He=M[Ae],Se=P[Ae];He!==null&&Se!==void 0&&Se.update(He,we,c||a)}G&&G(te,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),p=null}let Ve=new Td;Ve.setAnimationLoop(me),this.setAnimationLoop=function(te){G=te},this.dispose=function(){}}},m_=new Et,Fd=new yt;Fd.set(-1,0,0,0,1,0,0,0,1);function g_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,tu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={};function a(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,w){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let P=w.program;n.updateUBOMapping(_,P);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=i.createBuffer(),y=_.__size,P=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,P),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let U=0,T=S.length;U<T;U++)u(S[U],M,U,P);else u(S,M,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,w,y,P){if(h(_,w,y,P)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let U=0;U<x.length;U++){let T=x[U],E=v(T,!0);d(T,_.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function d(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function h(_,w,y,P){let M=_.value,x=w+"_"+y;if(Array.isArray(M)){P[x]===void 0&&(P[x]=[]);let S=P[x],U=!1;for(let T=0;T<M.length;T++)f(M[T],S,T)===!0&&(U=!0);return U}return f(M,P,x)}function f(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let P=w[y];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function p(_){let w=_.uniforms,y=0,P=16;for(let x=0,S=w.length;x<S;x++){let U=Array.isArray(w[x])?w[x]:[w[x]];for(let T=0,E=U.length;T<E;T++){let L=U[T],C=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(w[x])||Array.isArray(L.value),B=y;for(let W=0,j=C.length;W<j;W++){let K=C[W],$=v(K,N),G=y%P,me=G%$.boundary,Ve=G+me;y+=me,Ve!==0&&P-Ve<$.storage&&(y+=P-Ve),W===0&&(B=y),y+=$.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((y-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let M=y%P;return M>0&&(y+=P-M),_.__size=y,_.__cache={},this}function v(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function v_(){return ni===null&&(ni=new Tr(__,16,16,Ui,On),ni.name="DFG_LUT",ni.minFilter=Wt,ni.magFilter=Wt,ni.wrapS=Xn,ni.wrapT=Xn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Ll=class{constructor(e={}){let{canvas:t=Yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([$o,Zo,Yo]),g=new Set([vn,Fn,Js,ss,Wo,Xo]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,M=null,x=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,L=null,C=null,N=null,B=null;this._outputColorSpace=bn;let H=0,W=0,j=null,K=-1,$=null,G=new zt,me=new zt,Ve=null,te=new rt(0),we=0,Ae=t.width,He=t.height,Se=1,Xe=null,Pt=null,Ye=new zt(0,0,Ae,He),ut=new zt(0,0,Ae,He),at=!1,re=new Ci,Te=new fo,Ee=!1,Fe=!1,xe=new Et,ot=new F,pe=new zt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ge(){return j===null?Se:1}let O=n;function Ge(A,V){return t.getContext(A,V)}let qe,st,_e,gt,$e,Qe,I,b,J,Me,fe,Ie,Ue,oe,ue,De,Je,k,ae,he,Re,Le,Be;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Mt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),O===null){let V="webgl2";if(O=Ge(V,A),O===null)throw Ge(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(A){throw t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),pt("WebGLRenderer: "+A.message),A}function dt(){qe=new P0(O),qe.init(),Re=new d_(O,qe),st=new v0(O,qe,e,Re),_e=new u_(O,qe),st.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),C=O.createFramebuffer(),N=O.createFramebuffer(),B=O.createFramebuffer(),gt=new D0(O),$e=new Jx,Qe=new h_(O,qe,_e,$e,st,Re,gt),I=new C0(T),b=new Lp(O),Le=new x0(O,b),J=new I0(O,b,gt,Le),Me=new U0(O,J,b,Le,gt),k=new N0(O,st,Qe),ue=new y0($e),fe=new $x(T,I,qe,st,Le,ue),Ie=new g_(T,$e),Ue=new Qx,oe=new s_(qe),Je=new g0(T,I,_e,Me,p,l),De=new c_(T,Me,st),Be=new x_(O,gt,st,_e),ae=new _0(O,qe,gt),he=new L0(O,qe,gt),gt.programs=fe.programs,T.capabilities=st,T.extensions=qe,T.properties=$e,T.renderLists=Ue,T.shadowMap=De,T.state=_e,T.info=gt}v!==vn&&(U=new O0(v,t.width,t.height,o,s,r));let ve=new yu(T,O);this.xr=ve,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A===void 0||A===Se||(Se=A,this.setSize(Ae,He,!1))},this.getSize=function(A){return A.set(Ae,He)},this.setSize=function(A,V,ne=!0){if(ve.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=A,He=V,t.width=Math.floor(A*Se),t.height=Math.floor(V*Se),ne===!0&&(t.style.width=A+"px",t.style.height=V+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Ae*Se,He*Se).floor()},this.setDrawingBufferSize=function(A,V,ne){Ae=A,He=V,Se=ne,t.width=Math.floor(A*ne),t.height=Math.floor(V*ne),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(v===vn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(Ye)},this.setViewport=function(A,V,ne,Q){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,V,ne,Q),_e.viewport(G.copy(Ye).multiplyScalar(ge()).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,V,ne,Q){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,V,ne,Q),_e.scissor(me.copy(ut).multiplyScalar(ge()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(A){_e.setScissorTest(at=A)},this.setOpaqueSort=function(A){Xe=A},this.setTransparentSort=function(A){Pt=A},this.getClearColor=function(A){return A.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ne=!0){let Q=0;if(A){let ee=!1;if(j!==null){let Ne=j.texture.format;ee=m.has(Ne)}if(ee){let Ne=j.texture.type,je=g.has(Ne),Oe=Je.getClearColor(),R=Je.getClearAlpha(),D=Oe.r,z=Oe.g,X=Oe.b;je?(_[0]=D,_[1]=z,_[2]=X,_[3]=R,O.clearBufferuiv(O.COLOR,0,_)):(w[0]=D,w[1]=z,w[2]=X,w[3]=R,O.clearBufferiv(O.COLOR,0,w))}else Q|=O.COLOR_BUFFER_BIT}V&&(Q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),U!==null&&U.dispose(),Je.dispose(),Ue.dispose(),oe.dispose(),Qe.dispose(),$e.dispose(),I.dispose(),Me.dispose(),J.dispose(),Le.dispose(),Be.dispose(),fe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Mi),ve.removeEventListener("sessionend",pa),Gn.stop()};function Mt(A){A.preventDefault(),Qc("WebGLRenderer: Context Lost."),E=!0}function nt(){Qc("WebGLRenderer: Context Restored."),E=!1;let A=gt.autoReset,V=De.enabled,ne=De.autoUpdate,Q=De.needsUpdate,ee=De.type;dt(),gt.autoReset=A,De.enabled=V,De.autoUpdate=ne,De.needsUpdate=Q,De.type=ee}function ze(A){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function bt(A){let V=A.target;V.removeEventListener("dispose",bt),Yt(V)}function Yt(A){yn(A),$e.remove(A)}function yn(A){let V=$e.get(A).programs;V!==void 0&&(V.forEach(function(ne){fe.releaseProgram(ne)}),(A.isShaderMaterial||A.isNodeMaterial)&&fe.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ne,Q,ee,Ne){V===null&&(V=q);let je=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Oe=hs(A,V,ne,Q,ee);_e.setMaterial(Q,je);let R=ne.index,D=1;if(Q.wireframe===!0){if(R=J.getWireframeAttribute(ne),R===void 0)return;D=2}let z=ne.drawRange,X=ne.attributes.position,Y=z.start*D,Z=(z.start+z.count)*D;Ne!==null&&(Y=Math.max(Y,Ne.start*D),Z=Math.min(Z,(Ne.start+Ne.count)*D)),R!==null?(Y=Math.max(Y,0),Z=Math.min(Z,R.count)):X!=null&&(Y=Math.max(Y,0),Z=Math.min(Z,X.count));let le=Z-Y;if(le<0||le===1/0)return;Le.setup(ee,Q,Oe,ne,R);let de,ce=ae;if(R!==null&&(de=b.get(R),ce=he,ce.setIndex(de)),ee.isMesh)Q.wireframe===!0?(_e.setLineWidth(Q.wireframeLinewidth*ge()),ce.setMode(O.LINES)):ce.setMode(O.TRIANGLES);else if(ee.isLine){let Ce=Q.linewidth;Ce===void 0&&(Ce=1),_e.setLineWidth(Ce*ge()),ee.isLineSegments?ce.setMode(O.LINES):ee.isLineLoop?ce.setMode(O.LINE_LOOP):ce.setMode(O.LINE_STRIP)}else ee.isPoints?ce.setMode(O.POINTS):ee.isSprite&&ce.setMode(O.TRIANGLES);if(ee.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))ce.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ce=ee._multiDrawStarts,se=ee._multiDrawCounts,Pe=ee._multiDrawCount,ye=R?b.get(R).bytesPerElement:1,it=$e.get(Q).currentProgram.getUniforms();for(let ke=0;ke<Pe;ke++)it.setValue(O,"_gl_DrawID",ke),ce.render(Ce[ke]/ye,se[ke])}else if(ee.isInstancedMesh)ce.renderInstances(Y,le,ee.count);else if(ne.isInstancedBufferGeometry){let Ce=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,se=Math.min(ne.instanceCount,Ce);ce.renderInstances(Y,le,se)}else ce.render(Y,le)};function or(A,V,ne,Q){L!==null&&A.isNodeMaterial&&L.setObject(Q,A),Ee===!0&&ue.setState(A,ne,!1),A.transparent===!0&&A.side===Ot&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,ri(A,V,Q),A.side=Di,A.needsUpdate=!0,ri(A,V,Q),A.side=Ot):ri(A,V,Q)}this.compile=function(A,V,ne=null){ne===null&&(ne=A),L!==null&&L.renderStart(A,V,ne),M=oe.get(ne),M.init(V),S.push(M),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),A!==ne&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),Fe=this.localClippingEnabled,Ee=ue.init(this.clippingPlanes,Fe),Ee===!0&&ue.setGlobalState(this.clippingPlanes,V),L!==null&&De.render(M.state.shadowsArray,ne,V);let Q=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ne=ee.material;if(Ne)if(Array.isArray(Ne))for(let je=0;je<Ne.length;je++){let Oe=Ne[je];or(Oe,ne,V,ee),Q.add(Oe)}else or(Ne,ne,V,ee),Q.add(Ne)}),M=S.pop(),L!==null&&L.renderEnd(),Q},this.compileAsync=function(A,V,ne=null){let Q=this.compile(A,V,ne);return new Promise(ee=>{function Ne(){if(Q.forEach(function(je){let R=$e.get(je).currentProgram;(R===void 0||R.isReady())&&Q.delete(je)}),Q.size===0){ee(A);return}setTimeout(Ne,10)}qe.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let cs=null;function fa(A){cs&&cs(A)}function Mi(){Gn.stop()}function pa(){Gn.start()}let Gn=new Td;Gn.setAnimationLoop(fa),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(A){cs=A,ve.setAnimationLoop(A),A===null?Gn.stop():Gn.start()},ve.addEventListener("sessionstart",Mi),ve.addEventListener("sessionend",pa),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;L!==null&&L.renderStart(A,V);let ne=ve.enabled===!0&&ve.isPresenting===!0,Q=U!==null&&(j===null||ne)&&U.begin(T,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(V),V=ve.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,V,j),M=oe.get(A,S.length),M.init(V),M.state.textureUnits=Qe.getTextureUnits(),S.push(M),xe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Te.setFromArrayCamera(V):re.setFromProjectionMatrix(xe,En,V.reversedDepth),Fe=this.localClippingEnabled,Ee=ue.init(this.clippingPlanes,Fe),P=Ue.get(A,x.length),P.init(),x.push(P),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let je=T.xr.getDepthSensingMesh();je!==null&&Vn(je,V,-1/0,T.sortObjects)}Vn(A,V,0,T.sortObjects),P.finish(),L!==null&&L.updateLights(M.state.lightsArray),T.sortObjects===!0&&P.sort(Xe,Pt),ie=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,ie&&Je.addToRenderList(P,A),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&ue.beginShadows();let ee=M.state.shadowsArray;if(De.render(ee,A,V),Ee===!0&&ue.endShadows(),(Q&&U.hasRenderPass())===!1){let je=P.opaque,Oe=P.transmissive;if(M.setupLights(),V.isArrayCamera){let R=V.cameras;if(Oe.length>0)for(let D=0,z=R.length;D<z;D++){let X=R[D];ma(je,Oe,A,X)}ie&&Je.render(A);for(let D=0,z=R.length;D<z;D++){let X=R[D];Si(P,A,X,X.viewport)}}else Oe.length>0&&ma(je,Oe,A,V),ie&&Je.render(A),Si(P,A,V)}j!==null&&W===0&&(Qe.updateMultisampleRenderTarget(j),Qe.updateRenderTargetMipmap(j)),Q&&U.end(T),A.isScene===!0&&A.onAfterRender(T,A,V),Le.resetDefaultState(),K=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],Qe.setTextureUnits(M.state.textureUnits),Ee===!0&&ue.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,L!==null&&L.renderEnd()};function Vn(A,V,ne,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let je=V.isArrayCamera?Te:re;if(!A.frustumCulled||A.intersectsFrustum(je)){Q&&pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xe);let Oe=Me.update(A),R=A.material;R.visible&&P.push(A,Oe,R,ne,pe.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let je=V.isArrayCamera?Te:re;if(!A.frustumCulled||A.intersectsFrustum(je)){let Oe=Me.update(A),R=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pe.copy(A.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),pe.copy(Oe.boundingSphere.center)),pe.applyMatrix4(A.matrixWorld).applyMatrix4(xe)),Array.isArray(R)){let D=Oe.groups;for(let z=0,X=D.length;z<X;z++){let Y=D[z],Z=R[Y.materialIndex];Z&&Z.visible&&P.push(A,Oe,Z,ne,pe.z,Y,V)}}else R.visible&&P.push(A,Oe,R,ne,pe.z,null,V)}}}let Ne=A.children;for(let je=0,Oe=Ne.length;je<Oe;je++)Vn(Ne[je],V,ne,Q)}function Si(A,V,ne,Q){let{opaque:ee,transmissive:Ne,transparent:je}=A;M.setupLightsView(ne),Ee===!0&&ue.setGlobalState(T.clippingPlanes,ne),Q&&_e.viewport(G.copy(Q)),ee.length>0&&zi(ee,V,ne),Ne.length>0&&zi(Ne,V,ne),je.length>0&&zi(je,V,ne),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ma(A,V,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Y=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new $t(1,1,{generateMipmaps:!0,type:Y?On:vn,minFilter:Rn,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Ne=M.state.transmissionRenderTarget[Q.id],je=Q.viewport||G;Ne.setSize(je.z*T.transmissionResolutionScale,je.w*T.transmissionResolutionScale);let Oe=T.getRenderTarget(),R=T.getActiveCubeFace(),D=T.getActiveMipmapLevel();T.setRenderTarget(Ne),T.getClearColor(te),we=T.getClearAlpha(),we<1&&T.setClearColor(16777215,.5),T.clear(),ie&&Je.render(ne);let z=T.toneMapping;T.toneMapping=ei;let X=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),Ee===!0&&ue.setGlobalState(T.clippingPlanes,Q),zi(A,ne,Q),Qe.updateMultisampleRenderTarget(Ne),Qe.updateRenderTargetMipmap(Ne),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Y=!1;for(let Z=0,le=V.length;Z<le;Z++){let de=V[Z],{object:ce,geometry:Ce,material:se,group:Pe}=de;if(se.side===Ot&&ce.layers.test(Q.layers)){let ye=se.side;se.side=Qt,se.needsUpdate=!0,lr(ce,ne,Q,Ce,se,Pe),se.side=ye,se.needsUpdate=!0,Y=!0}}Y===!0&&(Qe.updateMultisampleRenderTarget(Ne),Qe.updateRenderTargetMipmap(Ne))}T.setRenderTarget(Oe,R,D),T.setClearColor(te,we),X!==void 0&&(Q.viewport=X),T.toneMapping=z}function zi(A,V,ne){let Q=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,Ne=A.length;ee<Ne;ee++){let je=A[ee],{object:Oe,geometry:R,group:D}=je,z=je.material;z.allowOverride===!0&&Q!==null&&(z=Q),Oe.layers.test(ne.layers)&&lr(Oe,V,ne,R,z,D)}}function lr(A,V,ne,Q,ee,Ne){L!==null&&ee.isNodeMaterial&&L.setObject(A,ee),A.onBeforeRender(T,V,ne,Q,ee,Ne),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(T,V,ne,Q,A,Ne),ee.transparent===!0&&ee.side===Ot&&ee.forceSinglePass===!1?(ee.side=Qt,ee.needsUpdate=!0,T.renderBufferDirect(ne,V,Q,ee,A,Ne),ee.side=Di,ee.needsUpdate=!0,T.renderBufferDirect(ne,V,Q,ee,A,Ne),ee.side=Ot):T.renderBufferDirect(ne,V,Q,ee,A,Ne),A.onAfterRender(T,V,ne,Q,ee,Ne)}function Cn(A){let V=0;for(let ne of A)ne.texture!==null&&V++;return V}function ri(A,V,ne){V.isScene!==!0&&(V=q);let Q=$e.get(A),ee=M.state.lights,Ne=M.state.shadowsArray,je=ee.state.version,Oe=fe.getParameters(A,ee.state,Ne,V,ne,M.state.lightProbeGridArray),R=fe.getProgramCacheKey(Oe),D=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let z=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=I.get(A.envMap||Q.environment,z),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,D===void 0&&(A.addEventListener("dispose",bt),D=new Map,Q.programs=D,Q.programVariants=new Map);let X=D.get(R);if(X!==void 0){if(Q.currentProgram===X&&Q.lightsStateVersion===je)return us(A,Oe),X}else Oe.uniforms=fe.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,ne,Oe),A.onBeforeCompile(Oe,T),X=fe.acquireProgram(Oe,R),D.set(R,X),Q.uniforms=Oe.uniforms;let Y=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Y.clippingPlanes=ue.uniform),us(A,Oe),Q.needsLights=xa(A),Q.lightsStateVersion=je,Q.needsLights&&(Y.ambientLightColor.value=ee.state.ambient,Y.sunLights.value=ee.state.sun,Y.sunLightShadows.value=ee.state.sunShadow,Y.directionalLights.value=ee.state.directional,Y.directionalLightShadows.value=ee.state.directionalShadow,Y.spotLights.value=ee.state.spot,Y.spotLightShadows.value=ee.state.spotShadow,Y.rectAreaLights.value=ee.state.rectArea,Y.ltc_1.value=ee.state.rectAreaLTC1,Y.ltc_2.value=ee.state.rectAreaLTC2,Y.pointLights.value=ee.state.point,Y.pointLightShadows.value=ee.state.pointShadow,Y.hemisphereLights.value=ee.state.hemi,Y.sunShadowMatrix.value=ee.state.sunShadowMatrix,Y.sunShadowCascade.value=ee.state.sunShadowCascade,Y.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Y.spotLightMatrix.value=ee.state.spotLightMatrix,Y.spotLightMap.value=ee.state.spotLightMap,Y.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Cn(M.state.lightProbeGridArray),Q.currentProgram=X,Q.uniformsList=null,X}function Vl(A,V,ne,Q,ee){let Ne=$e.get(A),je=Ne.currentProgram.id+","+Q+","+ee,Oe=Ne.programVariants.get(je);return Oe===void 0?(Oe=ri(A,V,ne),Ne.programVariants.set(je,Oe)):(Ne.currentProgram=Oe,Ne.uniformsList=null,Ne.outputColorSpace=Q,Ne.toneMapping=ee),Oe}function ga(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Qs.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function us(A,V){let ne=$e.get(A);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function hs(A,V,ne,Q,ee){V.isScene!==!0&&(V=q),Qe.resetTextureUnits();let Ne=V.fog,je=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Oe=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:It.workingColorSpace,R=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,D=I.get(Q.envMap||je,R),z=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,X=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Y=!!ne.morphAttributes.position,Z=!!ne.morphAttributes.normal,le=!!ne.morphAttributes.color,de=ei;Q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=T.toneMapping);let ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ce=ce!==void 0?ce.length:0,se=$e.get(Q),Pe=M.state.lights;if(Ee===!0&&(Fe===!0||A!==$)){let Ke=A===$&&Q.id===K;ue.setState(Q,A,Ke)}let ye=!1,it=!1;Q.version===se.__version?se.needsLights&&se.lightsStateVersion!==Pe.state.version||ee.isBatchedMesh&&se.batching===!1||!ee.isBatchedMesh&&se.batching===!0||ee.isBatchedMesh&&se.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&se.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&se.instancing===!1||!ee.isInstancedMesh&&se.instancing===!0||ee.isSkinnedMesh&&se.skinning===!1||!ee.isSkinnedMesh&&se.skinning===!0||ee.isInstancedMesh&&se.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&se.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&se.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&se.instancingMorph===!1&&ee.morphTexture!==null||se.envMap!==D||Q.fog===!0&&se.fog!==Ne||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ue.numPlanes||se.numIntersection!==ue.numIntersection)||se.vertexAlphas!==z||se.vertexTangents!==X||se.morphTargets!==Y||se.morphNormals!==Z||se.morphColors!==le||se.morphTargetsCount!==Ce||se.numLightProbeGrids!==Cn(M.state.lightProbeGridArray)?ye=!0:(se.outputColorSpace!==Oe||se.toneMapping!==de)&&(it=!0):(ye=!0,se.__version=Q.version);let ke=se.currentProgram;(ye===!0||it===!0)&&(ke=it===!0?Vl(Q,V,ee,Oe,de):ri(Q,V,ee),L&&Q.isNodeMaterial&&L.onUpdateProgram(Q,ke,se));let ft=!1,wt=!1,ht=!1,tt=ke.getUniforms(),Lt=se.uniforms;if(_e.useProgram(ke.program)&&(ft=!0,wt=!0,ht=!0),Q.id!==K&&(K=Q.id,wt=!0),ft||$!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),tt.setValue(O,"projectionMatrix",A.projectionMatrix),tt.setValue(O,"viewMatrix",A.matrixWorldInverse);let kt=tt.map.cameraPosition;kt!==void 0&&kt.setValue(O,ot.setFromMatrixPosition(A.matrixWorld)),st.logarithmicDepthBuffer&&tt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&tt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,wt=!0,ht=!0)}if(se.needsLights&&(Pe.state.sunShadowMap.length>0&&tt.setValue(O,"sunShadowMap",Pe.state.sunShadowMap,Qe),Pe.state.directionalShadowMap.length>0&&tt.setValue(O,"directionalShadowMap",Pe.state.directionalShadowMap,Qe),Pe.state.spotShadowMap.length>0&&tt.setValue(O,"spotShadowMap",Pe.state.spotShadowMap,Qe),Pe.state.pointShadowMap.length>0&&tt.setValue(O,"pointShadowMap",Pe.state.pointShadowMap,Qe)),ee.isSkinnedMesh){tt.setOptional(O,ee,"bindMatrix"),tt.setOptional(O,ee,"bindMatrixInverse");let Ke=ee.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),tt.setValue(O,"boneTexture",Ke.boneTexture,Qe))}ee.isBatchedMesh&&(tt.setOptional(O,ee,"batchingTexture"),tt.setValue(O,"batchingTexture",ee._matricesTexture,Qe),tt.setOptional(O,ee,"batchingIdTexture"),tt.setValue(O,"batchingIdTexture",ee._indirectTexture,Qe),tt.setOptional(O,ee,"batchingColorTexture"),ee._colorsTexture!==null&&tt.setValue(O,"batchingColorTexture",ee._colorsTexture,Qe));let xt=ne.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&k.update(ee,ne,ke),(wt||se.receiveShadow!==ee.receiveShadow)&&(se.receiveShadow=ee.receiveShadow,tt.setValue(O,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Lt.envMapIntensity.value=V.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=v_()),wt){if(tt.setValue(O,"toneMappingExposure",T.toneMappingExposure),se.needsLights&&cr(Lt,ht),Ne&&Q.fog===!0&&Ie.refreshFogUniforms(Lt,Ne),Ie.refreshMaterialUniforms(Lt,Q,Se,He,M.state.transmissionRenderTarget[A.id]),se.needsLights&&se.numLightProbeGrids>0){let Ke=y,kt=0;for(let an of M.state.lightProbeGridArray)an.texture!==null&&(Ke.textures[kt]=an.texture,Ke.min[kt]=an.boundingBox.min,Ke.max[kt]=an.boundingBox.max,Ke.resolution[kt]=an.resolution,Ke.intensity[kt]=an.intensity,kt++);for(let an in Ke)Ke[an].length=kt;Lt.probesSH.value=Ke.textures,Lt.probesMin.value=Ke.min,Lt.probesMax.value=Ke.max,Lt.probesResolution.value=Ke.resolution,Lt.probesIntensity.value=Ke.intensity}Qs.upload(O,ga(se),Lt,Qe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Qs.upload(O,ga(se),Lt,Qe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&tt.setValue(O,"center",ee.center),tt.setValue(O,"modelViewMatrix",ee.modelViewMatrix),tt.setValue(O,"normalMatrix",ee.normalMatrix),tt.setValue(O,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Ke=Q.uniformsGroups;for(let kt=0,an=Ke.length;kt<an;kt++){let bi=Ke[kt];Be.update(bi,ke),Be.bind(bi,ke)}}return ke}function cr(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function xa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,V,ne){let Q=$e.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),$e.get(A.texture).__webglTexture=V,$e.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let ne=$e.get(A);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ne=0){j=A,H=V,W=ne;let Q=null,ee=!1,Ne=!1;if(A){let Oe=$e.get(A);if(Oe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,Oe.__webglFramebuffer),G.copy(A.viewport),me.copy(A.scissor),Ve=A.scissorTest,_e.viewport(G),_e.scissor(me),_e.setScissorTest(Ve),K=-1;return}else if(Oe.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(Oe.__hasExternalTextures)Qe.rebindTextures(A,$e.get(A.texture).__webglTexture,$e.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let z=A.depthTexture;if(Oe.__boundDepthTexture!==z){if(z!==null&&$e.has(z)&&(A.width!==z.image.width||A.height!==z.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}let R=A.texture;(R.isData3DTexture||R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ne=!0);let D=$e.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(D[V])?Q=D[V][ne]:Q=D[V],ee=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?Q=$e.get(A).__webglMultisampledFramebuffer:Array.isArray(D)?Q=D[ne]:Q=D,G.copy(A.viewport),me.copy(A.scissor),Ve=A.scissorTest}else G.copy(Ye).multiplyScalar(Se).round(),me.copy(ut).multiplyScalar(Se).round(),Ve=at;if(ne!==0&&(Q=C),_e.bindFramebuffer(O.FRAMEBUFFER,Q)&&_e.drawBuffers(A,Q),_e.viewport(G),_e.scissor(me),_e.setScissorTest(Ve),ee){let Oe=$e.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Oe.__webglTexture,ne)}else if(Ne){let Oe=V;for(let R=0;R<A.textures.length;R++){let D=$e.get(A.textures[R]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+R,D.__webglTexture,ne,Oe)}}else if(A!==null&&ne!==0){let Oe=$e.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Oe.__webglTexture,ne)}K=-1};function ds(A){let V=$e.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=st.textureFormatReadable(A.format),V.__typeReadable=st.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,ne,Q,ee,Ne,je,Oe=0){if(!(A&&A.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let R=$e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(R=R[je]),Array.isArray(R)&&(R=R[0]),R){let D=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,R);try{let z=A.textures[Oe],X=z.format,Y=z.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Oe);let Z=ds(z);if(Z.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Z.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&ne>=0&&ne<=A.height-ee&&O.readPixels(V,ne,Q,ee,Re.convert(X),Re.convert(Y),Ne)}finally{_e.bindFramebuffer(O.READ_FRAMEBUFFER,D)}}},this.readRenderTargetPixelsAsync=async function(A,V,ne,Q,ee,Ne,je,Oe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let R=$e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(R=R[je]),Array.isArray(R)&&(R=R[0]),R)if(V>=0&&V<=A.width-Q&&ne>=0&&ne<=A.height-ee){let D=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,R);let z=A.textures[Oe],X=z.format,Y=z.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Oe);let Z=ds(z);if(Z.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Z.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.bufferData(O.PIXEL_PACK_BUFFER,Ne.byteLength,O.STREAM_READ),O.readPixels(V,ne,Q,ee,Re.convert(X),Re.convert(Y),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(O.READ_FRAMEBUFFER,D);let de=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await $h(O,de,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ne),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(le),O.deleteSync(de),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,ne=0){let Q=Math.pow(2,-ne),ee=Math.floor(A.image.width*Q),Ne=Math.floor(A.image.height*Q),je=V!==null?V.x:0,Oe=V!==null?V.y:0;Qe.setTexture2D(A,0),_e.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,ne,0,0,je,Oe,ee,Ne),_e.unbindTexture()},this.copyTextureToTexture=function(A,V,ne=null,Q=null,ee=0,Ne=0){let je,Oe,R,D,z,X,Y,Z,le,de=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(ne!==null)je=ne.max.x-ne.min.x,Oe=ne.max.y-ne.min.y,R=ne.isBox3?ne.max.z-ne.min.z:1,D=ne.min.x,z=ne.min.y,X=ne.isBox3?ne.min.z:0;else{let tt=Math.pow(2,-ee);je=Math.floor(A.width*tt),Oe=Math.floor(A.height*tt),A.isDataArrayTexture?R=de.depth:A.isData3DTexture?R=Math.floor(de.depth*tt):R=1,D=0,z=0,X=0}Q!==null?(Y=Q.x,Z=Q.y,le=Q.z):(Y=0,Z=0,le=0);let ce=Re.convert(V.format),Ce=Re.convert(V.type),se;V.isData3DTexture?(Qe.setTexture3D(V,0),se=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Qe.setTexture2DArray(V,0),se=O.TEXTURE_2D_ARRAY):(Qe.setTexture2D(V,0),se=O.TEXTURE_2D),_e.activeTexture(O.TEXTURE0),_e.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),_e.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),_e.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);let Pe=_e.getParameter(O.UNPACK_ROW_LENGTH),ye=_e.getParameter(O.UNPACK_IMAGE_HEIGHT),it=_e.getParameter(O.UNPACK_SKIP_PIXELS),ke=_e.getParameter(O.UNPACK_SKIP_ROWS),ft=_e.getParameter(O.UNPACK_SKIP_IMAGES);_e.pixelStorei(O.UNPACK_ROW_LENGTH,de.width),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de.height),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,D),_e.pixelStorei(O.UNPACK_SKIP_ROWS,z),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,X);let wt=A.isDataArrayTexture||A.isData3DTexture,ht=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let tt=$e.get(A),Lt=$e.get(V),xt=$e.get(tt.__renderTarget),Ke=$e.get(Lt.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,xt.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let kt=0;kt<R;kt++)wt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(A).__webglTexture,ee,X+kt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(V).__webglTexture,Ne,le+kt)),O.blitFramebuffer(D,z,D+je,z+Oe,Y,Z,Y+je,Z+Oe,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||$e.has(A)){let tt=$e.get(A),Lt=$e.get(V);_e.bindFramebuffer(O.READ_FRAMEBUFFER,N),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let xt=0;xt<R;xt++)wt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tt.__webglTexture,ee,X+xt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tt.__webglTexture,ee),ht?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.__webglTexture,Ne,le+xt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,Ne),ee!==0?O.blitFramebuffer(D,z,D+je,z+Oe,Y,Z,Y+je,Z+Oe,O.COLOR_BUFFER_BIT,O.NEAREST):ht?O.copyTexSubImage3D(se,Ne,Y,Z,le+xt,D,z,je,Oe):O.copyTexSubImage2D(se,Ne,Y,Z,D,z,je,Oe);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ht?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(se,Ne,Y,Z,le,je,Oe,R,ce,Ce,de.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(se,Ne,Y,Z,le,de.width,de.height,R,ce,de.data):O.texSubImage3D(se,Ne,Y,Z,le,je,Oe,R,ce,Ce,de):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ne,Y,Z,je,Oe,ce,Ce,de.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ne,Y,Z,de.width,de.height,ce,de.data):O.texSubImage2D(O.TEXTURE_2D,Ne,Y,Z,je,Oe,ce,Ce,de);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Pe),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,it),_e.pixelStorei(O.UNPACK_SKIP_ROWS,ke),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,ft),Ne===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&O.generateMipmap(se),_e.unbindTexture()},this.initRenderTarget=function(A){$e.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){H=0,W=0,j=null,_e.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Tt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ze=(i,e,t)=>i+(e-i)*t,_t=(i,e,t)=>Tt((i-e)/(t-e)),Nt=i=>i*i*i*(i*(i*6-15)+10),Mu=i=>1-Math.pow(1-i,3),Bd=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function zn(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Xt=`
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+11.7;a*=.5;}return s;}
`,as=`
float n2s(vec2 x){vec2 d=fwidth(x);return mix(.5,n2(x),1.-smoothstep(.22,.75,max(d.x,d.y)));}
float fbm2s(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2s(p);p=p*2.03+17.1;a*=.5;}return s;}
`,Od=0,xn=async()=>{performance.now()-Od>6&&(await new Promise(e=>setTimeout(e)),Od=performance.now())};function ca(i,e,t={},n=1280){let s={value:null},r=new et(new un(i,24,16),new lt({side:Qt,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{tex:s},vertexShader:"varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:"varying vec3 d;uniform sampler2D tex;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void main(){vec3 n=normalize(d);vec3 c=texture2D(tex,vec2(atan(n.z,n.x)*.15915494+.5,asin(clamp(n.y,-1.,1.))*.31830989+.5)).rgb;gl_FragColor=vec4(c+(h2(gl_FragCoord.xy)-.5)*.005,1.);}"}));return r.frustumCulled=!1,r.renderOrder=-10,r.userData.bake=a=>{let o=new $t(n,n/2,{minFilter:Wt,magFilter:Wt,wrapS:Ri,depthBuffer:!1}),l=new et(new Dt(2,2),new lt({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`${Xt}varying vec2 u;${Object.keys(t).map(d=>`uniform vec3 ${d};`).join("")}void main(){vec2 q=(u-.5)*vec2(6.2831853,3.14159265);vec3 n=vec3(cos(q.x)*cos(q.y),sin(q.y),sin(q.x)*cos(q.y));vec3 col;${e}gl_FragColor=vec4(col,1.);}`})),c=new sn;l.frustumCulled=!1,c.add(l);let u=a.getRenderTarget();a.setRenderTarget(o),a.render(c,new ts),a.setRenderTarget(u),l.geometry.dispose(),l.material.dispose(),s.value=o.texture},r}var Ul=(i,e,t,n)=>ca(i,"float h=max(n.y,0.);col=mix(c,b0,smoothstep(0.,.22,h));col=mix(col,a0,smoothstep(.16,.75,h));float cl=fbm2(n.xz/(n.y+.22)*1.6);if(n.y>0.)col+=vec3(.10,.06,.13)*smoothstep(.48,.8,cl)*smoothstep(.03,.3,h)*(1.-h);",{a0:{value:new rt(e)},b0:{value:new rt(t)},c:{value:new rt(n)}});function Fi(i,e,t,n=!1){let s=zn(t),r=new Float32Array(i*3),a=new Float32Array(i*2);for(let c=0;c<i;c++){let u=s()*2-1;n&&(u=Math.abs(u)*.96+.04);let d=s()*6.2832,h=Math.sqrt(1-u*u);r.set([Math.cos(d)*h*e,u*e,Math.sin(d)*h*e],c*3),a[c*2]=Math.pow(s(),8)*2.6+1.15,a[c*2+1]=s()}let o=new St;o.setAttribute("position",new ct(r,3)),o.setAttribute("s",new ct(a,2));let l=new mn(o,new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:{uT:{value:0},uPx:{value:1},uA:{value:1}},vertexShader:`attribute vec2 s;uniform float uT,uPx;varying float a;varying float w;void main(){vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;
      a=(.45+.55*sin(uT*(.6+s.y*2.)+s.y*40.))*.5+.5;w=s.y;gl_PointSize=s.x*uPx*1.45;}`,fragmentShader:"varying float a,w;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;float k=pow(smoothstep(1.,.0,d),1.5)*1.25;gl_FragColor=vec4(mix(vec3(1.,.9,.74),vec3(.78,.86,1.),w)*k*a*uA,1.);}"}));return l.frustumCulled=!1,l.renderOrder=-9,l}function ua(i,e,t,n=110){let s=zn(t),r=6,a=i.length*n*r,o=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*4),d=0;for(let p of i)for(let v=0;v<n;v++){let m=s()*2-1,g=s()*6.2832,_=Math.sqrt(1-m*m),w=s()<.3?.35+s()*.3:.82+s()*.24,y=s(),P=s()<.2?[1,.95,.85]:p.col;for(let M=0;M<r;M++,d++)o.set(p.at,d*3),l.set([Math.cos(g)*_*w,m*w,Math.sin(g)*_*w],d*3),c.set(P,d*3),u.set([p.t,p.every,y,M/r],d*4)}let h=new St;h.setAttribute("position",new ct(o,3)),h.setAttribute("dir",new ct(l,3)),h.setAttribute("col",new ct(c,3)),h.setAttribute("k",new ct(u,4));let f=new mn(h,new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:{uT:{value:0},uPx:{value:1},uS:{value:e},uA:{value:1}},vertexShader:`attribute vec3 dir,col;attribute vec4 k;uniform float uT,uPx,uS;varying vec3 c;varying float a;void main(){
      float age=mod(uT-k.x,k.y);if(uT<k.x)age=99.;float L=1.8+k.z*.8;float f=clamp(1.-age/L,0.,1.);
      float g=max(age-k.w*(.10+age*.16),0.);
      vec3 p=position+dir*uS*(1.-exp(-g*2.3));p.y-=uS*.13*g*g;
      a=f*sqrt(f)*(1.-k.w*.85)*(.7+.3*sin(uT*17.+k.z*60.)*step(.9,age));c=mix(vec3(1.,.97,.9),col,smoothstep(0.,.30,age));
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(uPx*uS*46./-mv.z,2.*uPx,9.*uPx)*(.6+.6*f)*(1.-k.w*.45);if(a<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:"varying vec3 c;varying float a;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(1.,.0,d)*.7+smoothstep(.45,.0,d))*a*uA,1.);}"}));return f.frustumCulled=!1,f}var Oi=10,ha=.95,zd=1.75,y_=[-41.29,174.78],M_=(i,e)=>{let t=(e+180)*Math.PI/180,n=i*Math.PI/180;return new F(-Math.cos(t)*Math.cos(n),Math.sin(n),Math.sin(t)*Math.cos(n))},Su=(i,e)=>{let t=_t(i,e.lap[0],e.lap[1]);return Ze(Bd(t),t,.55)};function kd(i){let e=new sn,t=new Zt(45,1,.02,1600),n=Fi(3600,200,3);e.add(n);let s=ca(200,"float b=dot(n,normalize(vec3(.35,.8,-.25)));float band=exp(-b*b*9.);float c=fbm3(n*4.+3.);col=vec3(.028,.018,.062)+vec3(.15,.085,.24)*band*c*c*1.7+vec3(.16,.07,.08)*band*smoothstep(.5,.8,fbm3(n*7.))*.45;");e.add(s);let r={uT:{value:0},uA:{value:1}};e.add(new et(new un(zd,48,32),new lt({uniforms:r,vertexShader:"varying vec3 p,n,v;void main(){p=position;n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`${Xt}varying vec3 p,n,v;uniform float uT;void main(){float f=max(dot(n,v),0.);float a=fbm3(p*2.6+vec3(0.,uT*.18,0.));float b=fbm3(p*3.4+a*2.8-uT*.22);
      vec3 c=mix(vec3(1.,.55,.18),vec3(1.,.90,.66),pow(f,.62));c+=vec3(.10,.13,.14)*(b-.45)*1.3;c=mix(c,vec3(1.,.985,.93),smoothstep(.50,.80,b)*.6*f);c+=vec3(1.,.72,.38)*pow(1.-f,3.)*.45;gl_FragColor=vec4(c,1.);}`})));let a=new et(new Dt(34,34),new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:r,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Xt}varying vec2 u;uniform float uT,uA;void main(){float r=length(u)*17./${zd.toFixed(2)};float a=atan(u.y,u.x);
      vec2 cs=vec2(cos(a),sin(a));float ray=n3(vec3(cs*3.4,uT*.30))*n3(vec3(cs*9.,4.-uT*.22));ray=pow(ray,1.25)*1.7;
      float edge=smoothstep(1.,.2,length(u));float g=.85*exp(-(r-1.)*1.5)+.30/(1.+r*r*.32)+ray*.8*exp(-max(r-1.,0.)*.5);g*=smoothstep(.5,1.02,r)*.72+.28;
      vec3 c=mix(vec3(1.,.35,.12),vec3(1.,.82,.5),exp(-(r-1.)*.55));gl_FragColor=vec4(c*g*edge*uA,1.);}`}));e.add(a);let o={uP:{value:0},uT:{value:0},uPx:{value:1},uA:{value:1}},l=720,c=[],u=[],d=[];for(let $=0;$<=l;$++){let G=$/l;for(let me of[-.05,.05]){let Ve=G*Math.PI*2;c.push(Math.sin(Ve)*(Oi+me),0,Math.cos(Ve)*(Oi+me)),u.push(G)}if($<l){let me=$*2;d.push(me,me+1,me+2,me+1,me+3,me+2)}}let h=new St;h.setAttribute("position",new ct(new Float32Array(c),3)),h.setAttribute("a",new ct(new Float32Array(u),1)),h.setIndex(d),e.add(new et(h,new lt({transparent:!0,depthWrite:!1,blending:Bt,side:Ot,uniforms:o,vertexShader:"attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v;uniform float uP,uA;void main(){float d=uP-v;float on=step(0.,d);float b=on*(.42+1.6*exp(-d*9.))+.10*(1.-on);gl_FragColor=vec4(mix(vec3(1.,.55,.25),vec3(1.,.92,.7),exp(-d*7.)*on)*b*uA,1.);}"})));let f=zn(11),p=2400,v=new Float32Array(p*3),m=new Float32Array(p*4);for(let $=0;$<p;$++){let G=f(),me=f()*6.2832,Ve=f()*2-1,te=Math.sqrt(1-Ve*Ve);v.set([Math.cos(me)*te,Ve,Math.sin(me)*te],$*3),m.set([G,f(),f(),f()],$*4)}let g=new St;g.setAttribute("position",new ct(v,3)),g.setAttribute("r",new ct(m,4));let _=new mn(g,new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:o,vertexShader:`attribute vec4 r;uniform float uP,uT,uPx;varying float b;varying float q;void main(){float d=uP-r.x;float th=r.x*6.28318;vec3 c=vec3(sin(th),0.,cos(th))*${Oi.toFixed(1)};
      float sp=1.-exp(-max(d,0.)*16.);vec3 p=c+position*(.06+sp*.85*r.y);b=step(0.,d)*(exp(-d*13.)*1.3+exp(-d*2.4)*.34*r.z+.05);b*=.35+.65*step(.4,fract(sin(floor(uT*14.)+r.w*91.)*437.5));q=r.w;
      vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*(70.+150.*r.z)*(.45+exp(-d*10.)*1.3)/-m.z,1.2*uPx,18.*uPx);if(b<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`varying float b,q;uniform float uA;void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u);float k=smoothstep(1.,0.,d);k=k*k+.7*smoothstep(.16,0.,min(abs(u.x),abs(u.y)))*smoothstep(1.,.0,d)*step(.7,q);
      gl_FragColor=vec4(mix(vec3(1.,.62,.28),vec3(1.,.94,.8),q)*k*b*uA,1.);}`}));_.frustumCulled=!1,e.add(_);let w={uDay:{value:i.day},uNight:{value:i.night},uCl:{value:i.clouds},uNZ:{value:i.nz},uNL:{value:i.nzl},uSun:{value:new F(0,0,-1)},uT:{value:0},uNear:{value:0},uCam:{value:new F}},y=new nn;e.add(y);let P="varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",M=new et(new un(ha,160,112),new lt({uniforms:w,vertexShader:P,fragmentShader:`${Xt}varying vec2 u;varying vec3 n,w;uniform sampler2D uDay,uNight,uCl,uNZ,uNL;uniform vec3 uSun,uCam;uniform float uT,uNear;void main(){
      vec3 N=normalize(n),V=normalize(uCam-w);float s=dot(N,uSun);float day=smoothstep(-.10,.22,s);
      vec3 dc=texture2D(uDay,u).rgb;float li=texture2D(uNight,u).r;
      vec2 q=vec2(u.x*24.-23.,u.y*12.-2.8);
      float ins=smoothstep(0.,.12,q.x)*smoothstep(0.,.08,q.y)*smoothstep(1.,.92,q.y)*smoothstep(1.,.985,q.x);
      if(ins>0.){dc=mix(dc,texture2D(uNZ,q).rgb,ins);li=mix(li,texture2D(uNL,q).r*1.25,ins);}
      float cl=smoothstep(.12,.95,texture2D(uCl,u+vec2(uT*.0012,0.)).r);cl*=1.-ins*.90*uNear;
      float f=max(dot(N,V),0.);
      vec3 moon=vec3(.30,.335,.49);vec3 nd=mix(vec3(dot(dc,vec3(.3,.5,.2))),dc,.72);vec3 nb=nd*moon*(.55+1.25*uNear*pow(f,1.5))*1.35+vec3(.012,.012,.035);
      nb=mix(nb,vec3(.20,.21,.36)*(.35+.4*f),cl*.62);
      nb+=vec3(1.,.70,.34)*li*(1.25+uNear*.9)*(1.-cl*.55);
      vec3 db=mix(dc*1.18,vec3(.97),cl*.86)*(.12+1.05*max(s,0.));
      vec3 c=mix(nb,db,day);c+=vec3(1.,.42,.16)*exp(-pow((s-.02)/.11,2.))*.34*(.4+.6*cl);
      float rim=pow(1.-f,3.2);c+=mix(vec3(.16,.22,.62),vec3(.45,.72,1.),day)*rim*(.35+.75*smoothstep(-.5,.5,s));
      gl_FragColor=vec4(c,1.);}`}));y.add(M);let x=new et(new un(ha*1.055,96,64),new lt({side:Qt,transparent:!0,depthWrite:!1,blending:Bt,uniforms:w,vertexShader:P,fragmentShader:`varying vec3 n,w;uniform vec3 uSun,uCam;void main(){vec3 N=normalize(n),V=normalize(uCam-w);float e=clamp(-dot(N,V)/.33,0.,1.);float s=dot(N,uSun);
      float fw=pow(max(dot(-V,uSun),0.),6.);float k=e*e*(smoothstep(-.55,.5,s)*.9+.10);
      vec3 c=mix(vec3(.25,.42,1.),vec3(1.,.55,.28),smoothstep(.35,-.25,s)*.6+fw*.35);gl_FragColor=vec4(c*k*(.85+fw*.7),1.);}`}));y.add(x);let S=-.5,U=[];for(let[$,G,me,Ve,te,we,Ae]of[[96,-.055,1.5,"#3f6be0","#8fb4ff",0,0],[72,.075,1.35,"#7fd0d8","#c9f2f0",0,0],[48,-.115,2,"#c9a56a","#f3dcae",1,0],[30,.15,2.35,"#b9784e","#f2ddc0",2,0],[14.5,-.27,.55,"#a8472c","#e58a58",3,.53],[6.8,.3,.62,"#d9b27a","#fff0cf",0,1.63],[4.1,-.5,.34,"#8d8494","#d2cad6",3,4.15]]){let He={uA:{value:0},a:{value:new rt(Ve)},b:{value:new rt(te)},uSun:{value:new F},uCam:{value:new F}},Se=new et(new un(me,40,26),new lt({transparent:!0,uniforms:He,vertexShader:"varying vec3 n,w,o;void main(){o=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Xt}varying vec3 n,w,o;uniform vec3 a,b,uSun,uCam;uniform float uA;void main(){vec3 N=normalize(n),V=normalize(uCam-w);float s=dot(N,uSun),f=max(dot(N,V),0.);${we===2||we===1?`float wv=n3(o*4.)*.10;float k=.5+.5*sin((o.y+wv)*${we===2?"23.":"15."})*.8+(n2(vec2(atan(o.z,o.x)*5.,o.y*26.))-.5)*.5;`:we===3?"float k=fbm3(o*4.5+3.);":"float k=.35+.5*n3(o*vec3(2.,7.,2.));"}
        vec3 c=mix(a,b,clamp(k,0.,1.));${we===2?"vec2 sp=vec2((atan(o.z,o.x)-.9)*1.1,(o.y+.34)*3.2);c=mix(c,vec3(.78,.30,.18),smoothstep(.36,.18,length(sp)));":""}c*=smoothstep(-.12,.75,s)*1.15+.46;c+=mix(a,b,.6)*pow(1.-f,3.)*(.30+.9*smoothstep(-.3,.6,s));gl_FragColor=vec4(c,uA);}`})),Xe=new nn;if(Xe.add(Se),e.add(Xe),Se.rotation.z=we===1?.46:.12,we===1){let at=new Gr(me*1.28,me*2.25,96,1),re=new et(at,new lt({transparent:!0,depthWrite:!1,side:Ot,uniforms:He,vertexShader:`varying float r;void main(){r=length(position.xy)/${me.toFixed(2)};gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${Xt}varying float r;uniform float uA;void main(){float k=(.45+.55*n2(vec2(r*34.,1.)))*(.7+.3*n2(vec2(r*90.,4.)));k*=smoothstep(1.28,1.36,r)*smoothstep(2.25,2.17,r);k*=1.-.85*smoothstep(.035,.0,abs(r-1.95));gl_FragColor=vec4(mix(vec3(.80,.62,.44),vec3(1.,.93,.80),k)*1.1,k*.95*uA);}`}));re.rotation.x=Math.PI/2-.3,re.rotation.y=.4,Xe.add(re)}let Pt=[];for(let at=0;at<200;at++){let re=at/200*Math.PI*2;Pt.push(Math.sin(re)*$,0,Math.cos(re)*$)}let Ye=new St;Ye.setAttribute("position",new ct(new Float32Array(Pt),3));let ut={uA:{value:0}};e.add(new Rr(Ye,new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:ut,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uA;void main(){gl_FragColor=vec4(vec3(.62,.52,.86)*uA,1.);}"}))),U.push({g:Xe,u:He,lu:ut,r:$,a:S+G,laps:Ae,size:me,out:$>20})}let T=new F(0,.3,1).normalize(),E=new fn;{let $=M_(...y_),G=new F(0,1,0).addScaledVector($,-$.y).normalize(),me=new F().crossVectors(G,$),Ve=new F(0,1,0).addScaledVector(T,-T.y).normalize(),te=new F().crossVectors(Ve,T),we=new Et().makeBasis(me,G,$),Ae=new Et().makeBasis(te,Ve,T);E.setFromRotationMatrix(Ae.multiply(we.transpose()))}let L=new F(0,1,0),C=new fn,N=new F,B=new F,H=new F,W=new F,j=new F(0,0,Oi);function K($,G,me,Ve,te){t.aspect=me;let we=Su($,G),Ae=_t($,G.dive[0],G.dive[1]),He=Nt(Ae),Se=we*Math.PI*2;N.set(Math.sin(Se)*Oi,0,Math.cos(Se)*Oi),y.position.copy(N),w.uSun.value.copy(N).negate().normalize(),w.uT.value=$;let Xe=1-Mu(_t($,G.lap[0],G.dive[0]+(G.dive[1]-G.dive[0])*.72));C.setFromAxisAngle(L,-Xe*Math.PI*2*4),y.quaternion.copy(E).multiply(C),w.uNear.value=Nt(_t(Ae,.35,.85));let Pt=Math.atan(Math.tan(t.fov*Math.PI/360)*me),Ye=Math.max((Oi+2.5)/Math.tan(Pt),27),ut=Mu(_t($,0,G.lap[0]+1.5)),at=$<0?Math.pow(Tt($/G.solar),1.6):0,re=Math.exp(Ze(Math.log(9),Math.log(Ye),ut)+at*4.35),Te=Ze(.1,.8,Nt(_t($,0,G.lap[0]+2.2)))+at*.1,Ee=Ze(-.5,0,Nt(_t($,0,G.dive[0]+.4)));if(H.set(Math.sin(Ee)*Math.cos(Te),Math.sin(Te),Math.cos(Ee)*Math.cos(Te)),Ae<=0)t.position.copy(H).multiplyScalar(re),B.set(0,0,0);else{let xe=ha*1.075,ot=Nt(_t(Ae,0,.8));W.copy(H).lerp(T,ot).normalize();let pe=Math.exp(Ze(Math.log(Ye-Oi*.55),Math.log(xe),He<1?Math.pow(Ae,1.15)*.35+He*.65:1));B.set(0,0,0).lerp(j,Nt(_t(Ae,0,.42)));let q=Math.max(pe-ha,.06);t.position.copy(B).addScaledVector(W,ha*ot+q),Ae>.42&&B.copy(j)}t.up.set(0,1,0),t.lookAt(B),t.near=Ae>.5?.004:.05,t.updateProjectionMatrix(),t.updateMatrixWorld(),w.uCam.value.copy(t.position);let Fe=1-Nt(_t(Ae,.05,.35));for(let xe of U){let ot=xe.out?1-Nt(_t($,-.25,.7)):Fe,pe=xe.a+we*Math.PI*2*xe.laps;if(xe.g.visible=ot>.003,!xe.g.visible){xe.lu.uA.value=0;continue}xe.g.position.set(Math.sin(pe)*xe.r,0,Math.cos(pe)*xe.r),xe.g.rotation.y=$*.25,xe.u.uA.value=ot*_t(t.position.distanceTo(xe.g.position),xe.size*1.2,xe.size*2.2),xe.u.uSun.value.copy(xe.g.position).negate().normalize(),xe.u.uCam.value.copy(t.position),xe.lu.uA.value=ot*(xe.out?.5:.5-.28*_t($,0,1))}a.quaternion.copy(t.quaternion),r.uT.value=$,o.uP.value=we,o.uT.value=$,o.uPx.value=te/844*Ve,o.uA.value=($<0?.8:1)*_t($,G.solar,G.solar+1)*(1-Nt(_t(Ae,.15,.6))),n.material.uniforms.uT.value=$,n.material.uniforms.uPx.value=Ve}return{scene:e,cam:t,update:K,bake:$=>s.userData.bake($)}}var Hd=.235,Gd=.52,Vd=1.02,tr=new F(Math.cos(Vd)*Gd,0,Math.sin(Vd)*Gd),S_=`float armAt(float r,float a){float L=log(max(r,.03)/.12)/${Math.tan(Hd).toFixed(4)};float A=.5+.5*cos(2.*(a-L));float B=.5+.5*cos(4.*(a-L)+1.9);return pow(A,3.2)+.42*pow(B,6.);}`;function Wd(){let i=new sn,e=new Zt(42,1,5e-4,60),t=zn(77),n=ca(50,"float c=fbm3(n*2.2+7.);col=vec3(.020,.012,.046)+vec3(.050,.022,.085)*c*c*1.5+vec3(.05,.02,.03)*smoothstep(.55,.85,fbm3(n*3.4+2.));",{},768);i.add(n);let s=Fi(1500,50,21);i.add(s);let r={value:null},a={value:1},o={value:0},l={value:1},c={value:1},u=`${Xt}${S_}varying vec2 u;float rid(float x){return 1.-abs(2.*x-1.);}
    void main(){vec2 p=u*2.-1.;vec2 q=p+(vec2(fbm2(p*3.1+1.7),fbm2(p*3.1+9.2))-.5)*.13;q+=(vec2(fbm2(p*11.+4.),fbm2(p*11.+6.6))-.5)*.034;
      float r=length(q),a=atan(q.y,q.x),r0=length(p);float edge=1.-smoothstep(.66,.99,r0+(fbm2(p*5.)-.5)*.3);
      float arm=armAt(r,a),f1=fbm2(q*13.),f2=fbm2(q*31.+3.),f3=fbm2(q*70.+8.);
      float disc=exp(-r*3.1)*edge,in0=smoothstep(.07,.26,r);
      float light=disc*(.34+arm*in0*(1.0+1.5*(f1-.4)+1.1*(f2-.45)));
      vec3 c=mix(vec3(1.,.80,.56),vec3(.60,.66,1.),smoothstep(.06,.44,r))*light*1.85;
      c+=vec3(.42,.58,1.)*pow(max(arm,0.),1.6)*in0*disc*smoothstep(.42,.75,f2)*2.0;
      c+=vec3(1.,.30,.52)*pow(arm,2.)*in0*edge*exp(-r*2.)*smoothstep(.64,.80,fbm2(q*22.+5.))*1.9;
      // dust sits on the inner edge of each arm, and as threads all through the disc
      float L2=armAt(r*1.10,a);float dust=smoothstep(.30,1.15,L2)*(1.-smoothstep(.75,1.4,arm)*.45)*in0;
      float th=pow(rid(fbm2(q*9.+2.)),5.)*.75+pow(rid(fbm2(q*21.+11.)),6.)*.55;
      float k=clamp(dust*(.42+.75*f1)+th*smoothstep(.05,.2,r)*(1.-smoothstep(.5,.95,r))*.85,0.,.93);c*=mix(vec3(1.),vec3(.16,.09,.10),k);
      // bar and bulge
      float ba=.75;vec2 b=vec2(p.x*cos(ba)+p.y*sin(ba),-p.x*sin(ba)+p.y*cos(ba));float bar=exp(-pow(abs(b.x)/.17,2.4)-pow(abs(b.y)/.052,1.7));
      c+=vec3(1.,.77,.50)*bar*.55*(.72+.5*f1);c+=vec3(1.,.86,.66)*exp(-r0*r0*230.)*.95+vec3(1.,.66,.40)*exp(-r0*10.)*.34;
      float sp=h2(floor(u*1536.));c+=mix(vec3(.7,.8,1.),vec3(1.,.9,.75),h2(floor(u*1536.)+3.))*step(.9945-.010*arm*in0,sp)*edge*(.18+.9*disc*2.)*(1.-k);
      gl_FragColor=vec4(c,1.);}`,d=new et(new Dt(2,2),new lt({transparent:!0,depthWrite:!1,depthTest:!1,side:Ot,blending:Bt,uniforms:{tex:r,uA:a},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tex;uniform float uA;void main(){vec3 c=texture2D(tex,u).rgb;gl_FragColor=vec4(c*uA,1.);}"}));d.rotation.x=Math.PI/2,i.add(d);let h=(L,C,N)=>{let B=new et(new Dt(L,L),new lt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Bt,uniforms:N,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:C}));return i.add(B),B},f=h(1.1,"varying vec2 u;uniform float uA;void main(){float r=length(u*vec2(.86,1.25));float g=exp(-r*r*70.)*.55+exp(-r*8.5)*.26;gl_FragColor=vec4(mix(vec3(1.,.62,.36),vec3(1.,.90,.72),exp(-r*9.))*g*smoothstep(1.,.5,length(u))*uA,1.);}",{uA:a}),p=(L,C,N,B)=>{let H=new Float32Array(L*3),W=new Float32Array(L*4);for(let $=0;$<L;$++)C(H,W,$);let j=new St;j.setAttribute("position",new ct(H,3)),j.setAttribute("k",new ct(W,4));let K=new mn(j,new lt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Bt,uniforms:B,vertexShader:N,fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float s=smoothstep(1.,0.,d);gl_FragColor=vec4(c.rgb*(s*s*.8+smoothstep(.42,0.,d)*.6)*c.a,1.);}"}));return K.frustumCulled=!1,i.add(K),K},v=(L,C)=>{let N=Math.log(Math.max(L,.03)/.12)/Math.tan(Hd),B=.5+.5*Math.cos(2*(C-N));return Math.pow(B,3.2)};p(15e3,(L,C,N)=>{let B,H;for(let K=0;K<9&&(B=Math.min(.98,-Math.log(1-t()*.97)*.3),H=t()*6.2832,!(t()<.16+v(B,H)));K++);let W=.01+.075*Math.exp(-B*B*60),j=(t()+t()+t()-1.5)*W;L.set([Math.cos(H)*B,j,Math.sin(H)*B],N*3),C.set([Math.pow(t(),5),t(),Tt(B*2.4),0],N*4)},`attribute vec4 k;uniform float uA,uPx,uD;varying vec4 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float z=-m.z;float s=(.0026+.0085*k.x)*620./z;gl_PointSize=clamp(s,1.15,9.)*uPx;
    vec3 w=mix(vec3(1.,.78,.52),mix(vec3(.62,.74,1.),vec3(1.,.95,.88),k.y),k.z);if(k.y>.965)w=vec3(1.,.42,.55);c=vec4(w,(.20+.8*k.x)*uA*smoothstep(.002,.02,z));}`,{uA:a,uPx:l,uD:c});let m=p(3400,(L,C,N)=>{let B=(t()*2-1)*.8,H=t()*6.2832,W=Math.sqrt(1-B*B),j=Math.exp(Ze(Math.log(.0016),Math.log(.62),t())),K=.5+.5*Math.exp(-j*9);L.set([Math.cos(H)*W*j,B*j*K*.75,Math.sin(H)*W*j],N*3),C.set([Math.pow(t(),4),t(),j,0],N*4)},`attribute vec4 k;uniform float uA,uPx,uD;varying vec4 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float z=-m.z;gl_PointSize=clamp((.006+.030*k.x)*k.z*900./z,1.,13.)*uPx;
    c=vec4(mix(vec3(1.,.80,.58),vec3(.72,.82,1.),k.y),(.35+.65*k.x)*uA*smoothstep(0.,.35,z/k.z)*smoothstep(3.2,.9,uD/k.z*.45)*smoothstep(.012,.12,k.z/uD));}`,{uA:{value:0},uPx:l,uD:c});m.position.copy(tr);let g=[],_=[[1,.34,.52],[.36,.48,1],[.62,.34,.95],[1,.62,.4]];for(let L=0;L<15;L++){let C=Math.exp(Ze(Math.log(.006),Math.log(.34),(L+t()*.6)/15)),N=L*2.4+t(),B=(t()-.5)*.7,H=h(1,`${Xt}varying vec2 u;uniform float uA,uS;uniform vec3 uC;void main(){float r=length(u);float f=fbm2(u*1.7+uS)*.65+fbm2(u*4.3+uS*2.)*.35;float g=smoothstep(1.,.1,r+(f-.5)*.9)*smoothstep(.32,.78,f);gl_FragColor=vec4(uC*g*uA,1.);}`,{uA:{value:0},uS:{value:t()*60},uC:{value:new F(..._[L%4])}});H.position.set(tr.x+Math.cos(N)*C*.55,B*C,tr.z+Math.sin(N)*C*.55),H.scale.setScalar(C*1.5),g.push({m:H,e:C,r:t()*6})}let w=h(1,"varying vec2 u;uniform float uA;void main(){float r=length(u);float s=max(0.,1.-abs(u.x)*18.)*exp(-abs(u.y)*5.)+max(0.,1.-abs(u.y)*18.)*exp(-abs(u.x)*5.);float g=exp(-r*r*260.)*1.6+exp(-r*13.)*.9+exp(-r*4.5)*.20+s*.30;gl_FragColor=vec4(mix(vec3(1.,.55,.24),vec3(1.,.95,.84),exp(-r*9.))*g*smoothstep(1.,.35,r)*uA,1.);}",{uA:{value:0}});w.position.copy(tr);let y=h(1,"varying vec2 u;uniform float uA,uT;void main(){float r=length(u);float a=smoothstep(.024,.008,abs(r-.62))+smoothstep(.05,.0,abs(r-.62-fract(uT*.8)*.36))*(1.-fract(uT*.8))*.7;gl_FragColor=vec4(vec3(1.,.83,.48)*a*uA,1.);}",{uA:{value:0},uT:o});y.position.copy(tr);let P=new F,M=new F,x=new F,S=new F;function U(L,C,N,B){let H=C.galaxy,W=_t(L,H[0],H[1]),j=_t(L,C.zoom,H[1]+.12),K=j*j*(1.9-.9*j);e.aspect=N,e.updateProjectionMatrix();let $=N<.8?2.95:2.2,G=$*Ze(1.14,1,Nt(_t(L,H[0],C.zoom+.8))),me=Math.exp(Ze(Math.log(G),Math.log(.0052),K)),Ve=Ze(.35,1.62,Nt(W*.92))+j*.25,te=Ze(.62,.92,Nt(_t(L,H[0],C.zoom+.5)))-Nt(j)*.34;M.set(Math.cos(Ve)*Math.cos(te),Math.sin(te),Math.sin(Ve)*Math.cos(te)),P.copy(S).lerp(tr,Nt(_t(j,0,.46))),e.position.copy(P).addScaledVector(M,me);let we=Ze(-.3,0,Nt(W));x.set(Math.sin(we),Math.cos(we),0).applyQuaternion(e.quaternion.identity()),e.up.set(0,1,0),e.lookAt(P),e.rotateZ(we),e.near=me*.02,e.far=80,e.updateProjectionMatrix(),e.updateMatrixWorld();let Ae=Nt(_t(L,H[0]-.1,H[0]+1.1));o.value=L,l.value=B,c.value=me,a.value=Ae*Ze(1,0,_t(Math.log(me),Math.log(.5),Math.log(.035))),m.material.uniforms.uA.value=_t(Math.log(me),Math.log(1),Math.log(.22)),s.material.uniforms.uT.value=L,s.material.uniforms.uPx.value=B,s.material.uniforms.uA.value=Ae;for(let Se of g){let Xe=me/Se.e;Se.m.material.uniforms.uA.value=.42*T(Xe,.25,.9)*(1-T(Xe,2.6,7)),Se.m.visible=Se.m.material.uniforms.uA.value>.004,Se.m.quaternion.copy(e.quaternion),Se.m.rotateZ(Se.r)}f.quaternion.copy(e.quaternion),w.quaternion.copy(e.quaternion),y.quaternion.copy(e.quaternion);let He=_t(L,C.zoom-.9,C.zoom-.2);w.material.uniforms.uA.value=He,w.scale.setScalar(me*Ze(.16,.62,Nt(j))),y.scale.setScalar(me*Ze(.22,.15,Nt(He))),y.material.uniforms.uA.value=He*(1-_t(j,.22,.42))}let T=(L,C,N)=>{let B=Tt((L-C)/(N-C));return B*B*(3-2*B)};async function E(L){let B=new $t(1536,1536,{minFilter:Rn,magFilter:Wt,generateMipmaps:!1,depthBuffer:!1});B.texture.anisotropy=8;let H=new et(new Dt(2,2),new lt({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:u})),W=new sn;H.frustumCulled=!1,W.add(H);let j=new fi(-1,1,1,-1,0,1);B.scissorTest=!0;for(let K=0;K<16;K++){B.scissor.set(0,K*1536/16,1536,1536/16),B.texture.generateMipmaps=K===15;let $=L.getRenderTarget();L.setRenderTarget(B),L.render(W,j),L.setRenderTarget($),await new Promise(G=>setTimeout(G))}H.geometry.dispose(),H.material.dispose(),r.value=B.texture,n.userData.bake(L)}return{scene:i,cam:e,update:U,bake:E}}var dn=[174.6,-41.4,174.95,-41.18],nr=[-41.3045,174.7625],bu=83.64,wu=111.2,b_=1.55,xi=i=>(i-nr[1])*bu,_i=i=>-(i-nr[0])*wu,w_="#231643";async function Xd(i){let e=new sn,t=new Zt(45,1,.02,90),n=Ul(80,"#0a0716","#150e30","#2d1b55");e.add(n);let s=Fi(900,78,9,!0);e.add(s);let r=i.wlg.image,a=r.width,o=r.height,l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let u=c.getImageData(0,0,a,o).data,d=(pe,q,ie)=>{let ge=Tt((pe/bu+nr[1]-dn[0])/(dn[2]-dn[0]),0,.9999)*(a-1),O=Tt((dn[3]-(nr[0]-q/wu))/(dn[3]-dn[1]),0,.9999)*(o-1),Ge=ge|0,qe=O|0,st=ge-Ge,_e=O-qe,gt=($e,Qe)=>u[(Qe*a+$e)*4+ie];return(gt(Ge,qe)*(1-st)+gt(Ge+1,qe)*st)*(1-_e)+(gt(Ge,qe+1)*(1-st)+gt(Ge+1,qe+1)*st)*_e},h=(pe,q)=>d(pe,q,0)/255*.6*b_,f=(pe,q)=>(d(pe,q,1)-128)/12*.0572,p=(pe,q)=>d(pe,q,2)/255,v=xi(dn[0]),m=xi(dn[2]),g=_i(dn[3]),_=_i(dn[1]),w=256,y=214,P=new Float32Array((w+1)*(y+1)*3),M=new Float32Array((w+1)*(y+1)*2),x=[];for(let pe=0,q=0;pe<=y;pe++,await xn())for(let ie=0;ie<=w;ie++,q++){let ge=Ze(v,m,ie/w),O=Ze(g,_,pe/y);P.set([ge,h(ge,O),O],q*3),M.set([ie/w,1-pe/y],q*2),ie<w&&pe<y&&x.push(q,q+w+1,q+1,q+1,q+w+1,q+w+2)}let S=new St;S.setAttribute("position",new ct(P,3)),S.setAttribute("uv",new ct(M,2)),S.setIndex(x),S.computeVertexNormals(),await xn();let U={uMap:{value:i.wlg},uT:{value:0},uHaze:{value:new rt(w_)},uCam:{value:new F}},T="varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normal;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";e.add(new et(S,new lt({uniforms:U,vertexShader:T,fragmentShader:`${Xt}${as}varying vec2 u;varying vec3 n,w;uniform sampler2D uMap;uniform vec3 uHaze,uCam;void main(){vec3 m=texture2D(uMap,u).rgb;if(m.g<.502)discard;
      vec3 N=normalize(n);float l=max(dot(N,normalize(vec3(-.55,.62,-.45))),0.);float g=fbm2s(w.xz*6.);
      vec3 c=mix(vec3(.030,.024,.070),vec3(.150,.140,.270),pow(l,1.5))*(.72+.5*g);
      float U=m.b;c+=vec3(1.,.50,.22)*U*(.10+.34*g*g+.30*U*U*g);
      float D=length(uCam-w);c=mix(c,uHaze,1.-exp(-D*.030));gl_FragColor=vec4(c,1.);}`})));let E=new Dt(80,80,1,1);E.rotateX(-Math.PI/2);let L=new et(E,new lt({uniforms:U,vertexShader:T,fragmentShader:`${Xt}${as}varying vec3 w;uniform sampler2D uMap;uniform vec3 uHaze,uCam;uniform float uT;void main(){
      vec2 q=vec2((w.x/${bu.toFixed(2)}+${(nr[1]-dn[0]).toFixed(4)})/${(dn[2]-dn[0]).toFixed(4)},1.-(${(dn[3]-nr[0]).toFixed(4)}+w.z/${wu.toFixed(1)})/${(dn[3]-dn[1]).toFixed(4)});
      vec3 V=normalize(uCam-w);float D=length(uCam-w);
      float rip=n2s(w.xz*26.+vec2(uT*.7,0.))*.6+n2s(w.xz*61.-uT)*.4;vec2 k=normalize(-V.xz+1e-4);
      float gl=0.;for(int i=1;i<7;i++){float s=float(i);gl+=texture2D(uMap,q+k*vec2(1.,-1.2)*.0042*s+vec2(rip-.5)*.004*s).b*(1.-s*.13);}
      float inb=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
      vec3 c=vec3(.026,.046,.150)+vec3(.05,.08,.20)*rip*.42;c+=vec3(1.,.55,.26)*gl*inb*(.08+.34*rip);
      vec3 H=normalize(V+normalize(vec3(-.25,.55,-.8)));c+=vec3(.55,.6,.95)*pow(max(H.y,0.),90.)*(.12+.8*pow(rip,4.));
      c=mix(c,uHaze*.92,1.-exp(-D*.030));gl_FragColor=vec4(c,1.);}`}));L.position.y=0,e.add(L);let C=zn(21),N=[],B=[],H=[],W=[],j=[[1,.72,.38],[1,.8,.52],[1,.62,.26],[.95,.93,1],[.75,.86,1],[1,.45,.55]],K=(pe,q,ie,ge,O)=>{N.push(pe,q,ie),B.push(ge,C()),H.push(...O)};for(let pe=-190;pe<190;pe++,await xn())for(let q=-330;q<330;q++){let ge=q*.036+(C()-.5)*.034,O=pe*.062+Math.sin(q*.09+pe*1.7)*.02+(C()-.5)*(pe%3?.03:.006),Ge=Math.sin(O*.9+1)*.3+Math.sin(ge*.55)*.25,qe=Math.sin(ge*1.1)*.22+Math.sin(O*.7+2)*.3,st=(ge+Ge)*Math.cos(.62)-(O+qe)*Math.sin(.62)+2.2,_e=(ge+Ge)*Math.sin(.62)+(O+qe)*Math.cos(.62)-1.2;if(st<v||st>m||_e<g||_e>_)continue;let gt=p(st,_e);if(f(st,_e)<.02||C()>Math.pow(gt,1.15)*1.05)continue;let Qe=C(),I=j[Qe<.42?0:Qe<.66?1:Qe<.8?2:Qe<.91?3:Qe<.975?4:5];K(st,h(st,_e)+.008,_e,(pe%9===0?1.15:.55)+C()*C()*C()*2+gt*.35,I)}let $=.055;for(let pe=g;pe<_;pe+=$,await xn())for(let q=v;q<m;q+=$){let ie=f(q,pe);ie<.015||ie>.085||p(q,pe)>.06&&C()<.85&&K(q,h(q,pe)+.01,pe,1.5,j[C()<.75?0:3])}let G=[[-41.277,174.782],[-41.262,174.789],[-41.247,174.812],[-41.236,174.835],[-41.2275,174.858],[-41.224,174.872]];for(let pe=0;pe<G.length-1;pe++)for(let q=0;q<1;q+=.035){let ie=xi(Ze(G[pe][1],G[pe+1][1],q)),ge=_i(Ze(G[pe][0],G[pe+1][0],q));K(ie-.06,h(ie,ge)+.02,ge-.05,1.35,j[2])}let me=new St;me.setAttribute("position",new ct(new Float32Array(N),3)),me.setAttribute("s",new ct(new Float32Array(B),2)),me.setAttribute("c",new ct(new Float32Array(H),3));let Ve={uT:{value:0},uPx:{value:1},uGrow:{value:0}},te=new mn(me,new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:Ve,vertexShader:`attribute vec2 s;attribute vec3 c;uniform float uT,uPx,uGrow;varying vec3 k;varying float b;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float d=-m.z;
      float sz=uPx*s.x*(38./(d+1.6))*(1.+uGrow*2.);b=clamp(sz/(2.2*uPx),.55,1.)*1.25;gl_PointSize=clamp(sz,2.9*uPx,30.*uPx);k=c*(.82+.18*sin(uT*2.5+s.y*50.))*exp(-d*.018)*(1.-uGrow*.35);}`,fragmentShader:"varying vec3 k;varying float b;void main(){float d=length(gl_PointCoord-.5)*2.;float g=smoothstep(1.,0.,d);gl_FragColor=vec4((k*g*g*.85+vec3(1.,.96,.9)*k*smoothstep(.42,.05,d)*1.1)*b,1.);}"}));te.frustumCulled=!1,e.add(te);let we=xi(174.7452),Ae=_i(-41.3107),He=h(we,Ae),Se=new nn,Xe=new pn({color:"#a9a6cc"});Se.position.set(we,He,Ae);let Pt=new et(new Jt(.006,.011,.22,8),Xe);Pt.position.y=.11,Se.add(Pt);let Ye=new nn;Ye.position.set(0,.22,0);for(let pe=0;pe<3;pe++){let q=new et(new Jt(.0016,.0062,.13,5),Xe);q.position.y=.065;let ie=new nn;ie.add(q),ie.rotation.z=pe*2.0944,Ye.add(ie)}let ut=new nn;ut.position.copy(Ye.position),Ye.position.set(0,0,.012),ut.add(Ye),ut.rotation.y=1.15,Se.add(ut),e.add(Se);let at=h(0,0),re=new et(new Dt(.5,3.2),new lt({transparent:!0,depthWrite:!1,side:Ot,blending:Bt,uniforms:{uT:U.uT,uA:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT,uA;void main(){float x=abs(u.x-.5)*2.;float k=exp(-x*x*30.)*.22+exp(-x*x*900.)*.85;k*=pow(1.-u.y,2.2)*smoothstep(0.,.02,u.y)*(.85+.15*sin(uT*3.-u.y*18.));gl_FragColor=vec4(mix(vec3(1.,.62,.26),vec3(1.,.95,.82),exp(-x*x*300.))*k*uA,1.);}"}));re.position.set(0,at+1.6,0),e.add(re);let Te=new Dt(3.2,3.2);Te.rotateX(-Math.PI/2);let Ee=new et(Te,new lt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Bt,uniforms:re.material.uniforms,vertexShader:re.material.vertexShader,fragmentShader:"varying vec2 u;uniform float uT,uA;void main(){float r=length(u-.5)*2.;float k=0.;for(int i=0;i<2;i++){float q=fract(uT*.55+float(i)*.5);k+=smoothstep(.022,.0,abs(r-q))*(1.-q)*.7;}k+=exp(-r*r*60.)*.55;gl_FragColor=vec4(vec3(1.,.78,.42)*k*uA,1.);}"}));Ee.position.set(0,at+.06,0),e.add(Ee);let Fe=ua([{at:[xi(174.787),.75,_i(-41.284)],t:7,every:3.1,col:[1,.78,.36]},{at:[xi(174.792),.95,_i(-41.279)],t:7.7,every:3.4,col:[.55,.86,1]},{at:[xi(174.783),.62,_i(-41.288)],t:8.3,every:2.9,col:[1,.42,.36]},{at:[xi(174.797),.8,_i(-41.284)],t:8.8,every:3.3,col:[.78,.5,1]},{at:[xi(174.789),1,_i(-41.281)],t:9.5,every:3,col:[1,.86,.55]}],.42,5,120);e.add(Fe);let xe=new F;function ot(pe,q,ie,ge,O){t.aspect=ie;let Ge=_t(pe,q.city[0],q.city[1]+.35),qe=Ze(Math.pow(Ge,1.25),Nt(Ge),.6),st=Math.exp(Ze(Math.log(3.4),Math.log(.95),Math.pow(qe,1.3))),_e=Math.exp(Ze(Math.log(33),Math.log(.21),qe)),gt=Ze(-.12,1.86,Nt(_t(Ge,.16,1)));t.position.set(Math.sin(gt)*st,at+_e,Math.cos(gt)*st);let $e=1-Nt(_t(Ge,0,.5));xe.set(Ze(0,2.2,$e),at+.07+.1*Nt(_t(Ge,.5,1)),Ze(0,-2.2,$e)),t.up.set(0,1,0),t.lookAt(xe),t.updateProjectionMatrix(),t.updateMatrixWorld(),U.uCam.value.copy(t.position),U.uT.value=pe,Ve.uT.value=pe,Ve.uPx.value=ge*O/844,Ve.uGrow.value=Nt(_t(pe,q.city[1]-.35,q.city[1]+.4)),s.material.uniforms.uT.value=pe,s.material.uniforms.uPx.value=ge,Fe.material.uniforms.uT.value=pe,Fe.material.uniforms.uPx.value=ge,re.rotation.y=Math.atan2(t.position.x,t.position.z),re.material.uniforms.uA.value=_t(Ge,.12,.35)*(1-_t(Ge,.84,.97)),re.scale.x=Ze(3.4,.16,qe),Ee.scale.setScalar(Math.exp(Ze(Math.log(1.5),Math.log(.085),qe))),Ye.rotation.z=-pe*1.9}return{scene:e,cam:t,update:ot,bake:pe=>n.userData.bake(pe)}}function vi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new St;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=qd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);let p=qd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function qd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?gn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new ct(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let v=u.getComponent(h,p);o.setComponent(h+d,p,v)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var $d=new Float64Array(1),Yd=new Int32Array($d.buffer);function Au(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,u=new Float64Array(r*s),d=0;for(let M of n){let x=M.itemSize;for(let S=0;S<r;S++)for(let U=0;U<x;U++){let T=Math.trunc(M.getComponent(S,U)*l+c)+0;u[S*s+d+U]=T===T?T:.5}d+=x}let h=1;for(;h<r*2;)h<<=1;let f=h-1,p=new Uint32Array(h).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),_=0;for(let M=0;M<a;M++){let x=t?t.getX(M):M,S=v[x];if(S===4294967295){let U=x*s,T=-2128831035;for(let L=0;L<s;L++)$d[0]=u[U+L],T^=Yd[0]^Yd[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let E=T&f;for(;;){let L=p[E];if(L===4294967295){m[_]=x,S=_++,p[E]=x;break}let C=L*s,N=!0;for(let B=0;B<s;B++)if(u[C+B]!==u[U+B]){N=!1;break}if(N){S=v[L];break}E=E+1&f}v[x]=S}g[M]=S}let w=m.subarray(0,_),y=new Map,P=i.clone();for(let M in i.attributes)P.setAttribute(M,Zd(i.attributes[M],w,y));for(let M in i.morphAttributes)P.morphAttributes[M]=i.morphAttributes[M].map(x=>Zd(x,w,y));return P.setIndex(_>65535?new $i(g.buffer,1):new Zi(g,1)),P}function Zd(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var A_="#fbf5e8",ir="#35323c",Bi="#1b1728",Jd="#2b2440",sr="#d8d5e2",T_="#17141f",yi=[[1.915,.3,.42,.54,.58],[1.89,.52,.3,.62,.665],[1.8,.7,.23,.69,.745],[1.62,.795,.185,.755,.82],[1.36,.84,.17,.81,.885],[1,.858,.165,.86,.935],[.66,.865,.165,.895,.965],[.6,.865,.165,.9,.965],[.595,.865,.165,.9,0],[.2,.867,.165,.905,0],[-.3,.867,.165,.91,0],[-.8,.866,.165,.92,0],[-1.03,.864,.165,.925,0],[-1.035,.864,.165,.925,.965],[-1.35,.85,.175,.92,.955],[-1.62,.81,.2,.885,.915],[-1.79,.72,.26,.815,.84],[-1.88,.56,.35,.72,.745],[-1.91,.34,.45,.62,.64]],os=(()=>{let i=[],e=t=>yi[Tt(t,0,yi.length-1)];for(let t=0;t<yi.length-1;t++){i.push(yi[t]);let n=yi[t],s=yi[t+1];if(Math.abs(n[0]-s[0])<.02||!n[4]!=!s[4])continue;if(t<2||t>yi.length-4){i.push(n.map((l,c)=>Ze(l,s[c],.5)+(c===1?.012:c===3||c===4?.006:0)));continue}let r=!e(t-1)[4]==!n[4]?e(t-1):n,a=!e(t+2)[4]==!s[4]?e(t+2):s,o=Math.abs(n[0]-s[0])>.2?3:2;for(let l=1;l<o;l++){let c=l/o;i.push(n.map((u,d)=>d===4&&!u?0:d===0?Ze(u,s[d],c):.5*(2*u+(s[d]-r[d])*c+(2*r[d]-5*u+4*s[d]-a[d])*c*c+(3*u-r[d]-3*s[d]+a[d])*c*c*c)))}}return i.push(yi[yi.length-1]),i})();function Kd(){let i=[],e=[],t=new rt,n=(E,L)=>{t.set(L);let C=E.attributes.position.count,N=new Float32Array(C*3);for(let B=0;B<C;B++)N.set([t.r,t.g,t.b],B*3);if(E.setAttribute("color",new ct(N,3)),E.deleteAttribute("uv"),!E.index){let B=[];for(let H=0;H<C;H++)B.push(H);E.setIndex(B)}return E},s=(E,L,C=0,N=0,B=0,H=[0,0,0],W=[1,1,1],j)=>{E.scale(...W),E.rotateX(H[0]),E.rotateY(H[1]),E.rotateZ(H[2]),E.translate(C,N,B),(j||i).push(n(E,L))},r=E=>{E(1),E(-1)},a=([,E,L,C,N],B=Math.min(1,(C-L)/.42))=>N?[[.72*E,L],[.95*E,L+.035*B],[E,L+.16*B],[1.004*E,(L+C)/2+.06*B],[.988*E,C-.07*B],[.945*E,C-.012],[.86*E,Ze(C,N,.42)],[.62*E,Ze(C,N,.78)],[.32*E,Ze(C,N,.96)],[0,N]].map(H=>[...H,0]):[[.72*E,L],[.95*E,L+.035*B],[E,L+.16*B],[1.004*E,(L+C)/2+.06*B],[.988*E,C-.07*B],[.95*E,C],[.9*E,C+.006],[.865*E,C-.03],[.84*E,.46],[0,.42]].map((H,W)=>[...H,W>6?1:0]),o=[],l=[],c=[],u=[],d=[],h=os.map(E=>{let L=[[0,E[2],0],...a(E)];return[...L.map(([C,N,B])=>[C,N,B]),...L.slice(0,-1).reverse().map(([C,N,B])=>[-C,N,B])]}),f=h[0].length,p=new rt(A_),v=new rt(ir);h.forEach((E,L)=>E.forEach(([C,N,B])=>{o.push(os[L][0],N,C),u.push(B);let H=B?v:p,W=B?Ze(.45,1,Tt((N-.42)/.5)):Ze(.5,1,Tt((N-.16)/.42));l.push(H.r*W,H.g*W,H.b*W)}));for(let E=0;E<os.length-1;E++)for(let L=0;L<f-1;L++){let C=E*f+L,N=C+f;(u[C]&&u[C+1]&&u[N]&&u[N+1]?d:c).push(C,C+1,N,C+1,N+1,N)}for(let[E,L]of[[0,1],[os.length-1,-1]]){let C=o.length/3;o.push(os[E][0]+.012*L,(os[E][2]+os[E][4])/2,0),l.push(p.r,p.g,p.b);for(let N=0;N<f-1;N++)L>0?c.push(C,E*f+N+1,E*f+N):c.push(C,E*f+N,E*f+N+1)}let m=new St;m.setAttribute("position",new ct(new Float32Array(o),3)),m.setAttribute("color",new ct(new Float32Array(l),3)),m.setIndex(c.concat(d)),m.computeVertexNormals();let g=m.clone();g.setIndex(d),i.push(g),m.setIndex(c);let _=[[.205,-.09],[.285,-.1],[.306,-.085],[.316,-.05],[.316,.05],[.306,.085],[.285,.1],[.205,.09]].map(E=>new be(...E));for(let E of[1.22,-1.24])r(L=>{let C=L<0,N=.316,B=new Bs(.372,28);s(B,"#0e0b16",E,.335,L*.8705,[0,L>0?0:Math.PI,0]),s(new ji(.376,.011,3,C?30:12,Math.PI*1.06),"#d9d2c4",E,.335,L*.869,[0,0,-.09],[1,1,.7],e),s(new kr(_,C?36:16),T_,E,N,L*.8,[Math.PI/2,0,0]),s(new Bs(.212,C?28:12),"#242031",E,N,L*.868,[0,L>0?0:Math.PI,0]),s(new ji(.216,.013,C?5:3,C?34:14),sr,E,N,L*.898,[0,0,0],[1,1,1],e);for(let H=0;H<7;H++){let W=new Jt(.016,.027,.185,C?5:3,1,!0);W.scale(1,1,.55),W.translate(0,.118,0),W.rotateZ(H*Math.PI*2/7+(E>0?.2:.55)),s(W,sr,E,N,L*.892,[0,0,0],[1,1,1],e)}s(new un(.042,C?12:6,C?6:4),sr,E,N,L*.892,[0,0,0],[1,1,.5],e)});r(E=>{s(new _n(.036,.19,3,10),"#fffaf0",1.832,.592,E*.622,[Math.PI/2,-E*.47,0],[1.15,1,.8],e),s(new _n(.03,.2,3,10),"#d2303c",-1.822,.703,E*.634,[Math.PI/2,E*.51,0],[1.1,1,.8],e)}),s(new _n(.032,.44,4,12),Bi,1.893,.455,0,[Math.PI/2,0,0],[.9,1,1]);let w=E=>{let N=[.165,.2,.325,.5960000000000001,.837,.907],B=[.624,.823,.867,.8705,.857,.824],H=0;for(;H<4&&E>N[H+1];)H++;return Ze(B[H],B[H+1],Tt((E-N[H])/(N[H+1]-N[H])))+.0035};r(E=>{let L=[[.55,.885],[.565,.7],[.565,.5],[.55,.34],[.49,.285],[.3,.275],[-.1,.275],[-.44,.275],[-.55,.3],[-.6,.38],[-.615,.55],[-.615,.72],[-.6,.885]].map(([C,N])=>new F(C,N,w(N)*E));s(new es(new ks(L),30,.0048,3),"#8a7f74"),s(new _n(.013,.12,2,6),sr,-.45,.765,E*.872,[0,0,Math.PI/2],[1,1,.9],e),s(new un(1,12,8),"#fff6e2",.5,.995,E*.945,[0,-E*.15,0],[.052,.05,.082],e),s(new Jt(.013,.018,.09,6),Bi,.51,.945,E*.885,[E*.7,0,0])}),r(E=>s(new _n(.009,1.6,2,6),sr,-.21,.925,.8*E,[0,0,Math.PI/2],[1,1,1],e));let y=(E,L,C,N)=>{let B=new _n(.075,N,4,14);s(B,ir,E-.05,.64+N/2,L,[0,0,.2],[1.1,1,C/.15]),s(new _n(.05,.09,4,12),ir,E-.165,.825+N,L,[Math.PI/2,0,.1],[.9,1.35,1.35]),s(new rn(.46,.13,C),ir,E+.2,.52,L);for(let H of[-.05,.05])s(new Jt(.008,.008,.16,5),sr,E-.15,.755+N,L+H)};y(-.18,.36,.46,.34),y(-.18,-.36,.46,.34),s(new _n(.07,1.02,3,8),ir,-.9,.76,0,[Math.PI/2,0,-.15],[1.1,1,2.5]),s(new rn(.34,.12,1.16),ir,-.7,.56,0),s(new rn(.26,.2,1.44),Bi,.5,.82,0),s(new ji(.155,.014,4,20),Bi,.27,.94,.36,[0,Math.PI/2,-.38]),s(new _n(.085,1.16,4,12),Jd,-1.17,1,0,[Math.PI/2,0,0],[2.1,1,1]),s(new _n(.06,1.08,4,10),Jd,-1.1,1.075,0,[Math.PI/2,0,0],[2.2,1,1]);let P=(E,L,C,N)=>{let B=[L[0]-E[0],L[1]-E[1],L[2]-E[2]],H=Math.hypot(...B),W=new Jt(C,C,H,10),j=Math.atan2(-B[2],B[0]),K=Math.acos(Tt(B[1]/H,-1,1));W.rotateZ(-K),W.rotateY(j),s(W,N,(E[0]+L[0])/2,(E[1]+L[1])/2,(E[2]+L[2])/2)},M=[.66,.935,.7],x=[.17,1.335,.6];r(E=>P([M[0],M[1],M[2]*E],[x[0],x[1],x[2]*E],.021,Bi)),P([x[0],x[1],-x[2]],[x[0],x[1],x[2]],.021,Bi),P([M[0],M[1],-M[2]],[M[0],M[1],M[2]],.014,Bi),s(new rn(.015,.045,.17),Bi,.24,1.265,0);let S=new nn;S.add(new et(vi([m,...e]),E_())),S.add(new et(vi(i),new Ut({vertexColors:!0,emissive:"#0d0a14"})));let U=new St;U.setAttribute("position",new ct(new Float32Array([M[0],M[1],-M[2],M[0],M[1],M[2],x[0],x[1],x[2],x[0],x[1],-x[2]]),3)),U.setIndex([0,1,2,0,2,3]),S.add(new et(U,new pn({color:"#c9d2ff",transparent:!0,opacity:.13,side:Ot,depthWrite:!1})));let T=new et(new Dt(4.9,2.7),new lt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2.6,polygonOffsetUnits:-4,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){vec2 q=max(abs(u)-vec2(.62,.42),0.)/vec2(.38,.58);gl_FragColor=vec4(.03,.02,.06,.78*smoothstep(1.,.0,length(q)));}"}));return T.rotation.x=-Math.PI/2,T.position.y=.012,S.add(T),S}function E_(){let i=new Vr({vertexColors:!0,shininess:90,specular:"#7a6f80",emissive:"#565149"});return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=vColor.rgb*mix(.55,1.3,smoothstep(-.6,.9,normal.y));")},i}var Qd=Math.cos(Math.PI/6),jd=Math.sin(Math.PI/6),rr=(i,e)=>{let t=(i-1572)/8.35,n=(e-1304)/8.35;return[-Qd*t+jd*n,-jd*t-Qd*n]},si=i=>i.map(e=>rr(...e)),Fl=[{h:6.2,p:[[1166,797],[1257,850],[1201,1004],[1107,944]]},{h:6,p:[[1337,916],[1407,1004],[1306,1081],[1267,1021],[1330,979],[1306,951]]},{h:6,p:[[1257,1028],[1306,1119],[1215,1175],[1162,1102]]},{h:6,p:[[1120,1070],[1194,1175],[1138,1227],[1086,1144],[1113,1119]]},{h:5.9,fade:!0,p:[[1454,1088],[1475,1070],[1527,1150],[1495,1172],[1507,1192],[1470,1215],[1475,1230],[1412,1290],[1362,1200],[1427,1148],[1425,1132],[1460,1112]]},{h:6,fade:!0,p:[[1323,1241],[1383,1343],[1222,1427],[1169,1329]]},{h:6,p:[[1054,1238],[1086,1252],[1058,1329],[1019,1322]]},{h:6,p:[[1075,1301],[1127,1322],[1096,1441],[1051,1378]]},{h:6,p:[[1107,1413],[1148,1441],[1124,1511],[1082,1493]]},{h:6,p:[[1107,1528],[1257,1623],[1229,1714],[1124,1672],[1086,1609]]},{h:8.8,p:[[1470,1409],[1519,1497],[1274,1584],[1232,1493]]},{h:6,p:[[1732,1220],[1792,1308],[1743,1350],[1698,1259]]},{h:3.6,old:1,p:[[975,782],[1048,782],[1048,858],[975,858]]},{h:3.8,old:1,p:[[893,858],[985,858],[985,945],[893,945]]},{h:4.2,old:2,p:[[888,958],[985,958],[985,1040],[888,1040]]},{h:4.4,old:0,p:[[812,1100],[865,1100],[865,1185],[812,1185]]},{h:4,old:3,p:[[800,1258],[857,1258],[857,1358],[800,1358]]},{h:4.6,old:0,p:[[792,1410],[868,1410],[868,1510],[792,1510]]},{h:3.8,old:2,p:[[403,535],[480,535],[480,605],[403,605]]}].map(i=>({...i,p:si(i.p)})),Tu=si([[1290,800],[1370,880],[1440,955],[1500,1035],[1560,1130],[1578,1175],[1540,1200],[1470,1290],[1425,1330],[1470,1400],[1480,1440],[1230,1520],[1130,1505],[1100,1400],[1060,1230],[1130,1235],[1190,1180],[1310,1120],[1410,1005],[1335,915]]),ar=si([[768,200],[812,238],[858,292],[898,345],[915,400],[932,470],[956,545],[992,615],[1045,678],[1112,722],[1192,762],[1275,818],[1348,892],[1412,966],[1472,1040],[1520,1108],[1548,1165]]),ef=[7,7,7,8.4,9.6,10,10,9.4,8,7,7,7,7,7,7,7,7],kn=si([[757,-260],[757,150],[757,500],[760,900],[752,1200],[735,1400],[712,1560],[680,1760],[640,2100],[600,2500]]),Eu=si([[800,250],[834,262],[860,298],[867,345],[857,392],[862,432],[884,500],[909,570],[943,630],[983,690],[1028,722],[1075,729],[1130,754],[1200,792],[1272,838]]),Ru=[[882,418,0],[897,463,1],[912,507,1],[929,551,0],[947,594,1],[970,636,0]].map(([i,e,t],n,s)=>{let r=s[Math.max(0,n-1)],a=s[Math.min(s.length-1,n+1)],[o,l]=rr(r[0],r[1]),[c,u]=rr(a[0],a[1]),[d,h]=rr(i,e);return{x:d,z:h,yaw:Math.atan2(-(u-l),c-o),car:t}}),tf=[si([[728,150],[728,500],[731,900],[725,1155]]),si([[787,350],[787,500],[790,900],[783,1155]])],nf=[[785,372,"white"],[787,470,"blue"],[788,640,"red"],[790,968,"black"],[729,300,"navy"],[729,420,"cream"],[730,700,"white"],[730,972,"navy"],[726,1110,"red"],[733,1370,"white"]].map(([i,e,t])=>{let[n,s]=rr(i,e);return[n,s,t]}),sf=[[1258,1440,"black"],[1285,1425,"black"],[1312,1412,"navy"],[1342,1387,"white"],[1362,1377,"blue"],[1230,1238,"navy"],[1283,885,"cream"],[1569,1135,"white"]].map(([i,e,t])=>{let[n,s]=rr(i,e);return[n,s,t]}),rf=si([[790,300],[905,560],[1012,705],[1190,735],[1360,868],[1505,1052],[1300,1190],[1130,1290],[1440,1385],[1165,1470]]),af=si([[800,60],[800,270],[800,480],[803,690],[803,900],[796,1110],[785,1320],[765,1530]]),of=[...si([[812,262],[858,300],[868,350],[860,400],[872,445],[893,505],[918,572],[950,632],[990,692],[1034,726],[1080,734],[1135,760],[1204,799],[1278,848],[1345,915],[1408,978],[1470,1044],[1522,1112],[1546,1168],[1540,1210]]),[.7,9.7],[1.72,7.2],[1.72,5.9]],Cu=(i,e,t)=>{let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[a,o]=t[s],[l,c]=t[r];o>e!=c>e&&i<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n},ls=(i,e,t,n)=>{let s=1e9;for(let r=0;r<t.length-1;r++){let[a,o]=t[r],[l,c]=t[r+1],u=Math.min(1,Math.max(0,((i-a)*(l-a)+(e-o)*(c-o))/((l-a)**2+(c-o)**2)));s=Math.min(s,Math.hypot(i-a-(l-a)*u,e-o-(c-o)*u))}return s<n},Pu=(i,e)=>{let[t,n]=kn[0],[s,r]=kn[4],a=Math.hypot(s-t,r-n);return((i-t)*-(r-n)+(e-n)*(s-t))/a},Ol={house:{x:.8,z:-.5,d:45,a:0},bays:{x:22.5,z:119,d:62,a:.06},street:{x:51,z:107,d:88,a:.42},route:{x:27,z:69,d:272,a:.12}},Bl={house:[0,8.2,-2.5],bays:[22.6,1,102],street:[60.5,1,91]},da={x:[-14,86],z:[-10,142],d:[24,330]};var qt=5.3,zl=2.55,Iu=6.6,R_=[{x:-2*qt,z:7.4,l:5,r:5.55,clad:"black",yard:4.6,on:1},{x:-qt,z:3.1,l:5.45,r:6.05,clad:"dark",yard:4.6,on:0},{x:0,z:0,l:5.95,r:Iu,clad:"grey",yard:5.6,ours:!0},{x:qt,z:-.4,l:6.15,r:5.55,clad:"dark",yard:5.8,on:1},{x:2*qt,z:-.1,l:5.75,r:5.1,clad:"grey",yard:5,on:0}],kl=`vec3 pal(float t){t=mod(t,5.);vec3 a=vec3(1.,.62,.22),b=vec3(1.,.30,.36),c=vec3(.66,.34,1.),d=vec3(.24,.70,1.),e=vec3(1.,.36,.66);
  vec3 x=a,y=b;float f=smoothstep(.25,.95,fract(t));if(t>=4.){x=e;y=a;}else if(t>=3.){x=d;y=e;}else if(t>=2.){x=c;y=d;}else if(t>=1.){x=b;y=c;}return mix(x,y,f);}`,lf=[[1,.62,.22],[1,.3,.36],[.66,.34,1],[.24,.7,1],[1,.36,.66]],C_=(i,e)=>{i=(i%5+5)%5;let t=i|0,n=Tt((i-t-.25)/.7),s=n*n*(3-2*n),r=lf[t],a=lf[(t+1)%5];return e.setRGB(Ze(r[0],a[0],s),Ze(r[1],a[1],s),Ze(r[2],a[2],s))};function Gl(i,e,t,n,s){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new Os(r);return a.wrapS=a.wrapT=Ri,a.repeat.set(n,s),a.anisotropy=8,a}async function cf(){let i=new sn,e=new Zt(45,1,.1,900),t=zn(5);i.fog=new wr("#1a1236",60,330);let n=Ul(700,"#0a0617","#1b1140","#4a2a68");i.add(n);let s=Fi(1300,690,14,!0);i.add(s);let r=new Xr("#564cab","#150d22",1.15);i.add(r);let a=new Yr("#8f9dff",.62);a.position.set(-14,20,16),i.add(a);let o=new ns("#ff9a40",20,15,1.6);o.position.set(1,1.5,2.9),i.add(o);let l=new ns("#ffb45e",15,14,1.7);l.position.set(-1.2,3,3.6),i.add(l);let c=new ns("#ffb070",26,22,1.5);c.position.set(9.2,4.6,9),i.add(c);let u=(R,D,z)=>Gl(256,64,(X,Y,Z)=>{X.fillStyle=R,X.fillRect(0,0,Y,Z);for(let le=0;le<z;le++){let de=le*Y/z;X.fillStyle=`rgba(255,255,255,${t()*.05})`,X.fillRect(de,0,Y/z,Z),X.fillStyle=D,X.fillRect(de,0,2.4,Z),X.fillStyle="rgba(255,255,255,.10)",X.fillRect(de+2.4,0,1.4,Z)}},1,1),d=(R,D,z)=>Gl(512,256,(X,Y,Z)=>{X.fillStyle=R,X.fillRect(0,0,Y,Z);for(let le=0;le<8;le++){let de=le*Z/8;X.fillStyle=`rgba(${t()<.5?"255,250,245":"0,0,10"},${t()*.1})`,X.fillRect(0,de,Y,Z/8);for(let ce=0;ce<9;ce++)X.fillStyle=`rgba(${z},${.03+t()*.1})`,X.fillRect(t()*Y,de+t()*Z/9,40+t()*190,1+t()*3);X.fillStyle=D,X.fillRect(0,de,Y,4.5),X.fillStyle="rgba(255,255,255,.13)",X.fillRect(0,de+4.5,Y,2)}},1,1),h={grey:new Ut({map:d("#8f8692","#3a3541","225,215,215")}),dark:new Ut({map:d("#4b4757","#1c1926","190,180,190")}),black:new Ut({map:d("#3a3745","#14121c","150,140,150")}),steel:new Ut({map:u("#5a4a4c","#2b2126",6)}),panel:new Ut({map:u("#e9e2dc","#a49a9c",6)}),fascia:new Ut({color:"#4e4145"}),roof:new Ut({map:u("#a99aa0","#6d6070",7)}),trim:new Ut({color:"#17142a"}),slat:new Ut({color:"#a5968c"}),post:new Ut({color:"#8a7558"}),fence:new Ut({map:u("#7b5c47","#2c1d18",20)}),conc:new Ut({color:"#8b8494"}),leaf:new Ut({color:"#5f8a5a",side:Ot}),grass:new Ut({color:"#7fae55",side:Ot}),trunk:new Ut({color:"#4c3d3d"}),car:new Ut({color:"#3a3d5e"}),navy:new Ut({color:"#3f4a86"}),cream:new Ut({color:"#d8cdb8"}),white:new Ut({color:"#d5d3e6"}),red:new Ut({color:"#a8323c"}),blue:new Ut({color:"#4f79a8"}),ink:new Ut({color:"#2a2840"})},f={},p=(R,D)=>{(f[R]=f[R]||[]).push(D.index?D.toNonIndexed():D)},v=(R,D,z,X,Y,Z,le,de)=>{let ce=new rn(D,z,X),Ce=ce.attributes.uv,se=ce.attributes.normal;for(let Pe=0;Pe<Ce.count;Pe++){let ye=Math.abs(se.getX(Pe))>.5?X:D;Ce.setXY(Pe,Ce.getX(Pe)*ye/(de||2.6),Ce.getY(Pe)*z)}ce.translate(Y,Z,le),p(R,ce)},m=(R,D,z,X,Y,Z,le,de,ce,Ce)=>{let se=new jn;se.moveTo(-D/2,z),se.lineTo(D/2,z),se.lineTo(D/2,Y),se.lineTo(-D/2,X),se.closePath();let Pe=new Vs(se,{depth:Z,bevelEnabled:!1}),ye=Pe.attributes.uv,it=Pe.attributes.normal,ke=Pe.attributes.position;for(let ft=0;ft<ye.count;ft++)ye.setXY(ft,(Math.abs(it.getX(ft))>.5?ke.getZ(ft):ke.getX(ft))/(Ce||2.6),ke.getY(ft));Pe.translate(le,de,ce),p(R,Pe)},g=(R,D,z,X,Y,Z,le,de)=>{let ce=new rn(D,z,X);ce.applyMatrix4(new Et().makeRotationZ(de)),ce.translate(Y,Z,le),p(R,ce)},_={value:0},w={value:0},y=(R,D,z,X,Y,Z)=>{let le=new et(new Dt(R,D),new lt({uniforms:{uT:_,uBeat:w,uW:{value:R},uH:{value:D},uSeed:{value:Z.seed||0},uPeople:{value:Z.people||0},uParty:{value:Z.party||0},uWarm:{value:new rt(Z.warm||"#ffb866")},uA:{value:Z.a==null?1:Z.a},uBall:{value:Z.ball?1:0},uPanes:{value:Z.panes||1},uBlind:{value:Z.blind||0},uFloor:{value:Z.floor||0}},vertexShader:"varying vec2 u;varying vec3 v;void main(){u=uv;vec4 m=modelMatrix*vec4(position,1.);v=m.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*m;}",fragmentShader:`${Xt}${kl}varying vec2 u;varying vec3 v;uniform float uT,uBeat,uW,uH,uSeed,uPeople,uParty,uA,uBall,uPanes,uBlind,uFloor;uniform vec3 uWarm;
      float cap(vec2 p,vec2 a,vec2 b,float r){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
      float who(vec2 p,float h,float up,float sway){p.x-=sway*p.y*.10;float d=length((p-vec2(sway*.03,h-.11))*vec2(1.08,.95))-.105;
        d=min(d,cap(p,vec2(0.,.86),vec2(0.,h-.40),.155));d=min(d,cap(p,vec2(-.08,-.3),vec2(-.05,.85),.08));d=min(d,cap(p,vec2(.10,-.3),vec2(.05,.85),.08));
        vec2 e1=vec2(-.30,h-.52+.18*up),e2=vec2(.30,h-.52+.14*up);d=min(d,cap(p,vec2(-.14,h-.36),e1,.05));d=min(d,cap(p,e1,vec2(-.24-.06*sway,h-.52+.62*up),.042));
        d=min(d,cap(p,vec2(.14,h-.36),e2,.05));return min(d,cap(p,e2,vec2(.27+.08*sway,h-.60+.60*up),.042));}
      void main(){vec2 par=v.xy/max(-v.z,.5);vec2 p=vec2((u.x-.5)*uW,u.y*uH);
        vec2 b=p+par*2.6;b.x=clamp(b.x,-uW*.5-1.6,uW*.5+1.6);
        float t=uT*.42+uSeed;vec3 A=pal(t),B=pal(t+1.7);
        vec3 c=mix(uWarm*.95,mix(A,B,smoothstep(-uW*.6,uW*.6,b.x+sin(uT*.7+uSeed)*.8)),uParty*.72);
        c*=.50+.34*smoothstep(-.2,uH*1.1,b.y);
        c+=uParty*B*.50*exp(-dot(b-vec2(sin(uT*.9+uSeed)*uW*.4,uH*.7),b-vec2(sin(uT*.9+uSeed)*uW*.4,uH*.7))*1.6);
        c+=uParty*A*.42*exp(-dot(b-vec2(cos(uT*.63+uSeed)*uW*.45,uH*.45),b-vec2(cos(uT*.63+uSeed)*uW*.45,uH*.45))*1.3);
        c+=.18*uParty*uBeat*A;
        vec2 bc=vec2(0.,uH-.42);if(uBall>.5){vec2 q=(p+par*1.3-bc);
          vec2 g=vec2(atan(q.x,1.2)*5.4+uT*.42,q.y*3.1);vec2 f=fract(g)-.5;float dots=smoothstep(.20,.06,length(f))*step(.35,h2(floor(g)));c+=dots*vec3(1.,.95,.85)*.42*uParty;}
        c*=mix(1.,.78+.22*step(.5,fract(b.x*.9)),.25);
        float fl=smoothstep(.0,.5,b.y);c=mix(c*.55,c,fl);
        for(int i=0;i<7;i++){float k=float(i);if(k>=uPeople)break;float r=h1(k*7.1+uSeed*3.);float layer=step(3.5,k);vec2 q=p+par*mix(.7,1.7,layer);
          float slot=(mod(k,4.)+.5+(r-.5)*.7)/min(uPeople,4.)-.5;q.x-=slot*uW*1.02+layer*uW*.12;float bp=uT*3.2+r*6.28;q.y-=.05*abs(sin(bp))-.06-layer*.05-uFloor;
          float d=who(q*mix(1.,1.12,layer),1.56+r*.28,.25+.75*step(.45,h1(k+uSeed))*(.75+.25*sin(bp)),sin(bp*.5));
          float s=smoothstep(.02,-.02,d);vec3 dark=mix(vec3(.05,.025,.09),c*.45,layer*.6);c=mix(c,dark,s*.96);c+=(A*.5+.5)*smoothstep(.05,.0,abs(d+.0))*(1.-s)*.10;}
        if(uBall>.5){vec2 q=p+par*1.3-bc;float r=length(q);float s=smoothstep(.215,.20,r);vec2 g=floor(vec2(asin(clamp(q.x/.21,-1.,1.))*7.+uT*.8,asin(clamp(q.y/.21,-1.,1.))*7.));
          float gl=h2(g+floor(uT*1.5));c=mix(c,mix(vec3(.28,.26,.42),vec3(1.,.97,.92),pow(gl,3.))+A*.18,s);c+=smoothstep(.012,.0,abs(q.x))*step(0.,q.y)*step(.2,r)*.2;c+=vec3(1.,.95,.85)*.30*exp(-r*5.);}
        if(uBlind>0.){float s=step(1.-uBlind,u.y);c=mix(c,uWarm*(.62+.10*sin(p.y*85.)),s*.85);}
        vec2 e=min(u,1.-u)*vec2(uW,uH);float fr=smoothstep(.045,.06,min(e.x,e.y));if(uPanes>8.5){fr*=smoothstep(.035,.05,abs(u.x-.66)*uW);if(u.x>.66)fr*=smoothstep(.03,.045,abs(u.y-.5)*uH);}else{float px=fract(u.x*uPanes);fr*=smoothstep(.02,.03,min(px,1.-px)*uW/uPanes);}
        c*=uA;c=c/(1.+max(max(c.r,c.g),c.b)*.16)*1.12;c=mix(vec3(.05,.04,.09),c,fr);c+=vec3(.10,.10,.22)*pow(1.-u.y,2.)*.0+vec3(.5,.5,.9)*.05*smoothstep(.3,.0,abs(u.x*uW-u.y*uH*.5-uW*.35))*fr;gl_FragColor=vec4(c,1.);}`}));return le.position.set(z,X+D/2,Y),i.add(le),le},P=(R,D,z,X,Y)=>{v("trim",R+.09*2,.09,.16,z,X-.09/2,Y),v("trim",R+.09*2,.09,.16,z,X+D+.09/2,Y),v("trim",.09,D,.16,z-R/2-.09/2,X+D/2,Y),v("trim",.09,D,.16,z+R/2+.09/2,X+D/2,Y)},M=(R,D,z,X,Y,Z)=>(P(R,D,z,X,Y),y(R,D,z,X,Y+.03,Z)),x=[],S=(R,D,z,X,Y,Z,le)=>{let de=new et(new Dt(R*2.6,D*2.8),new lt({transparent:!0,depthWrite:!1,depthTest:!0,blending:Bt,uniforms:{uT:_,uBeat:w,uS:{value:Z},uK:{value:le},uD:{value:new be(R,D)},uP:{value:new be(R*2.6,D*2.8)}},vertexShader:"varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${kl}varying vec2 u;uniform float uT,uBeat,uS,uK;uniform vec2 uD,uP;void main(){vec2 p=u*uP;vec2 d=max(abs(p)-uD*.5,0.);float r=length(d);vec2 e=1.-smoothstep(.36,.5,abs(u));float g=(exp(-r*2.1)*.6+exp(-r*7.)*.5)*mix(.10,1.,step(.001,r));vec3 c=mix(pal(uT*.42+uS),pal(uT*.42+uS+1.7),smoothstep(-uD.x,uD.x,p.x));gl_FragColor=vec4(c*g*e.x*e.y*uK*(.85+.25*uBeat),1.);}`}));de.position.set(z,X+D/2,Y),de.renderOrder=3,i.add(de),x.push(de)},U=10,T=(R,D,z,X)=>{let Y=Math.round(X/.145);for(let Z=0;Z<Y;Z++)v("slat",D-R,.108,.04,(R+D)/2,.11+Z*.145,z);for(let Z=R+.06;Z<D+.01;Z+=Math.max(.6,(D-R-.12)/Math.max(1,Math.round((D-R)/1.7))))v("post",.09,X+.04,.09,Z,X/2,z-.07)},E=(R,D,z,X)=>{let Y=Math.round(X/.145);for(let Z=0;Z<Y;Z++)v("slat",.04,.108,z-D,R,.11+Z*.145,(D+z)/2)};for(let R of R_){await xn();let{x:D,z,l:X,r:Y}=R,Z=Math.atan2(Y-X,qt),le=Pe=>X+(Y-X)*(Pe/qt+.5);m("steel",qt-.02,0,X,Y,U-.3,D,0,z-U),m("panel",qt-.3,0,zl+.1,zl+.1,.3,D,0,z-.3,1.6),m(R.clad,qt-.26,zl,X,Y,.62,D,0,z-.3),v("trim",qt-.26,.05,.04,D,zl-.02,z+.3);for(let Pe of[-1,1])v("steel",.27,le(Pe*(qt/2-.13)),1.5,D+Pe*(qt/2-.02),le(Pe*(qt/2-.13))/2,z+.45,1.2);g("roof",qt/Math.cos(Z)+.24,.16,U+1.5,D,(X+Y)/2+.12,z-U/2+.68,Z),g("fascia",qt/Math.cos(Z)+.26,.36,.12,D,(X+Y)/2-.02,z+1.42,Z),g("fascia",qt/Math.cos(Z),.05,1.2,D,(X+Y)/2-.17,z+.8,Z);let de=D-1.72,ce=D+.92;R.ours?(M(2.45,2.18,ce,.1,z+.02,{party:1,people:7,ball:1,seed:0,panes:2,a:1.12}),M(2.55,1.5,ce,3.45,z+.34,{party:1,people:3,seed:2.2,panes:9,floor:.72}),S(2.45,2.18,ce,.1,z+.26,0,.46),S(2.55,1.5,ce,3.45,z+.52,2.2,.42),v("trim",1.02,2.42,.1,de,1.21,z+.02),y(.82,.34,de,2,z+.09,{a:1.15,party:.5,seed:1.1})):(M(2.35,2.1,ce,.1,z+.02,{a:R.on?1:.12,warm:"#ffb067",seed:R.x,panes:2}),M(2.45,1.45,ce,3.4,z+.34,{a:R.on?.1:.95,warm:"#ffb866",blind:.45,seed:R.x+1,panes:9}),v("trim",1.02,2.42,.1,de,1.21,z+.02));let Ce=z+R.yard,se=R.ours?D+1.72:D-1.05;if(R.ours){T(D-qt/2+.1,se-.5,Ce,1.05),T(se+.5,D+qt/2-.02,Ce,1.05);for(let Pe=0;Pe<=8;Pe++)v("trim",.022,.9,.022,se-.44+Pe*.11,.56,Ce);v("trim",.94,.035,.03,se,1.02,Ce),v("trim",.94,.035,.03,se,.12,Ce)}else T(D-qt/2+.1,D+qt/2-.1,Ce,1.05);E(D-qt/2,z+1.2,Ce,1.05),v("conc",1,.05,R.yard,R.ours?se:de,0,z+R.yard/2),v("conc",qt-.4,.06,1.3,D,0,z+.75)}E(2.5*qt,.5,4.2,1.05),v("trim",.42,.3,.24,.96,1.18,5.68),g("trim",.46,.03,.3,.96,1.35,5.68,0),v("trim",.06,1.05,.06,.96,.52,5.66);let L={value:0},C={uT:_,uBeat:w,uUp:L},N=new et(new Dt(420,420),new lt({uniforms:C,vertexShader:"varying vec3 w;void main(){vec4 m=modelMatrix*vec4(position,1.);w=m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}",fragmentShader:`${Xt}${as}${kl}varying vec3 w;uniform float uT,uBeat,uUp;void main(){float z=w.z;mat2 tw=mat2(.8,.6,-.6,.8);float g=n2s(tw*w.xz*3.7)*.6+n2s(w.xz*tw*14.)*.4;float D=length(w-cameraPosition);
      vec3 grass=vec3(.075,.115,.085)*(.55+.9*g);float lawn=step(-13.3,w.x)*step(w.x,13.3)*step(z,12.5);
      vec3 c=mix(vec3(.048,.088,.074)*(.6+.8*n2(w.xz*.7)),grass,lawn);
      vec3 A=pal(uT*.42),B=pal(uT*.42+1.7);float wd=1.9+max(z,0.)*.36;float s=exp(-pow((w.x-.95)/wd,2.))*exp(-max(z-1.,0.)*.13)*step(-.2,z);
      c+=mix(A,B,smoothstep(-2.,3.,w.x))*s*(.34+.30*g)*(.9+.12*uBeat)*mix(vec3(1.),vec3(.7,1.,.6),lawn*.5);
      c*=1.+uUp*1.1;c=mix(c,vec3(.085,.062,.175),smoothstep(90.+uUp*140.,330.+uUp*220.,D));gl_FragColor=vec4(c,1.);}`}));N.rotation.x=-Math.PI/2,N.position.set(30,-.05,40),i.add(N);let B=new lt({uniforms:C,side:Ot,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:N.material.vertexShader,fragmentShader:`${Xt}${as}${kl}varying vec3 w;uniform float uT,uBeat,uUp;void main(){float z=w.z;mat2 tw=mat2(.8,.6,-.6,.8);float g=n2s(tw*w.xz*3.7)*.6+n2s(w.xz*tw*14.)*.4;float D=length(w-cameraPosition);
      vec3 c=vec3(.112,.103,.185)*(.86+.28*g);
      if(z<42.&&abs(w.x)<24.){vec3 A=pal(uT*.42),B=pal(uT*.42+1.7);float wd=1.7+max(z,0.)*.34;float s=exp(-pow((w.x-.95)/wd,2.))*exp(-max(z-5.5,0.)*.15)*step(0.,z);
      float wet=.55+.9*pow(n2(vec2(w.x*2.2,z*.35)+3.),2.);c+=mix(A,B,smoothstep(-2.,3.,w.x))*s*.42*wet*(.9+.12*uBeat);
      vec2 q=vec2(atan(w.x-.95,z+1.)*9.+uT*.42,log(max(z,0.)+1.)*7.);float d=smoothstep(.24,.08,length(fract(q)-.5))*step(.5,h2(floor(q)));c+=d*vec3(1.,.93,.82)*s*.26;
      c+=vec3(1.,.62,.32)*exp(-dot(w.xz-vec2(9.2,9.),w.xz-vec2(9.2,9.))*.03)*.26*(.7+.5*g);}
      c*=1.+uUp*1.1;c=mix(c,vec3(.085,.062,.175),smoothstep(90.+uUp*140.,330.+uUp*220.,D));gl_FragColor=vec4(c,1.);}`}),H=(R,D,z)=>{let X=new jn;R.forEach(([le,de],ce)=>ce?X.lineTo(le,-de):X.moveTo(le,-de));let Y=new Hs(X);Y.rotateX(-Math.PI/2);let Z=new et(Y,z);return Z.position.y=D,i.add(Z),Z},W=(R,D,z,X,Y=0)=>{let Z=[],le=[],de=[],ce=0;R.forEach((Pe,ye)=>{let it=R[Math.min(ye+1,R.length-1)],ke=R[Math.max(ye-1,0)],ft=it[0]-ke[0],wt=it[1]-ke[1],ht=Math.hypot(ft,wt),tt=(Array.isArray(D)?D[ye]:D)/2,Lt=-wt/ht,xt=ft/ht;if(ye&&(ce+=Math.hypot(Pe[0]-R[ye-1][0],Pe[1]-R[ye-1][1])),Z.push(Pe[0]+Lt*(Y-tt),z,Pe[1]+xt*(Y-tt),Pe[0]+Lt*(Y+tt),z,Pe[1]+xt*(Y+tt)),le.push(ce,0,ce,1),ye){let Ke=ye*2;de.push(Ke-2,Ke-1,Ke,Ke-1,Ke+1,Ke)}});let Ce=new St;Ce.setAttribute("position",new ct(new Float32Array(Z),3)),Ce.setAttribute("uv",new ct(new Float32Array(le),2)),Ce.setIndex(de);let se=new et(Ce,X);return i.add(se),{m:se,len:ce}},j=(R,D=6)=>{let z=[];for(let X=0;X<R.length-1;X++){let Y=R[Math.max(0,X-1)],Z=R[X],le=R[X+1],de=R[Math.min(R.length-1,X+2)];for(let ce=0;ce<D;ce++){let Ce=ce/D,se=Ce*Ce,Pe=se*Ce;z.push([0,1].map(ye=>.5*(2*Z[ye]+(le[ye]-Y[ye])*Ce+(2*Y[ye]-5*Z[ye]+4*le[ye]-de[ye])*se+(3*Z[ye]-Y[ye]-3*le[ye]+de[ye])*Pe)))}}return z.push(R[R.length-1]),z},K=(R,D=6)=>{let z=[];for(let X=0;X<R.length-1;X++)for(let Y=0;Y<D;Y++)z.push(Ze(R[X],R[X+1],Y/D));return z.push(R[R.length-1]),z};H([[-13.4,12.2],[-7.95,12.1],[-7.95,8],[-2.65,7.8],[-2.65,5.75],[2.65,5.75],[2.65,5.55],[13.4,5.05],[18,4],[18,14],[6,22],[-3,26],[-13.4,26]],-.02,B),H(Tu,-.022,B),W(j(ar),K(ef),-.012,B),W(j(kn,4),8.6,-.03,B);let $=(R,D="1.,1.,1.")=>new lt({transparent:!0,depthWrite:!1,side:Ot,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,uniforms:{uA:{value:R}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Xt}${as}varying vec2 u;varying vec3 w;uniform float uA;void main(){gl_FragColor=vec4(${D},uA*(.55+.45*n2s(w.xz*7.)));}`}),G=$(.42),me=$(.42);me.fragmentShader=me.fragmentShader.replace("void main(){","void main(){if(fract(u.x/9.)>.36)discard;"),W(j(kn,4),.16,.004,me);for(let R of[-2.35,2.35])W(j(kn,4),.09,.004,$(.22),R);let Ve=new Ut({color:"#a29cb0"});W(j(Eu,4),1.7,.03,Ve),W(j(kn,4),1.4,.03,Ve,-5.3);let te={uT:_,uA:{value:0}},we=new lt({transparent:!0,depthWrite:!1,side:Ot,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:te,vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 w;uniform float uT,uA;void main(){vec2 e=min(u,1.-u)*vec2(5.7,2.4);float k=min(e.x,e.y);float g=.30+smoothstep(.20,.08,k)*.7+.25*exp(-k*2.6);g*=.86+.14*sin(uT*2.4+w.x*.6);gl_FragColor=vec4(mix(vec3(1.,.66,.20),vec3(1.,.90,.62),smoothstep(.20,.05,k)),min(g,1.)*uA);}"});for(let R of Ru){let D=new Dt(5.7,2.4);if(D.rotateX(-Math.PI/2),!R.car){let z=new et(D,we);z.position.set(R.x,.02,R.z),z.rotation.y=R.yaw,i.add(z)}for(let[z,X,Y,Z]of[[5.7,.1,0,-1.2],[.1,2.4,-2.85,0],[.1,2.4,2.85,0]]){let le=new Dt(z,X);le.rotateX(-Math.PI/2),le.translate(Y,0,Z);let de=new et(le,G);de.position.set(R.x,.008,R.z),de.rotation.y=R.yaw,i.add(de)}}let Ae=new lt({transparent:!0,depthWrite:!1,side:Ot,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:te,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT,uA;void main(){float e=min(u.y,1.-u.y)*2.3;float g=.28+smoothstep(.22,.08,e)*.7+.2*exp(-e*2.6);g*=.8+.45*smoothstep(.75,1.,sin(u.x*.16-uT*1.5)*.5+.5);gl_FragColor=vec4(mix(vec3(1.,.66,.20),vec3(1.,.90,.62),smoothstep(.22,.05,e)),min(g,1.)*uA);}"});for(let R of tf)W(j(R,5),2.3,.02,Ae);let He=new lt({transparent:!0,depthWrite:!1,side:Ot,polygonOffset:!0,polygonOffsetFactor:-9,polygonOffsetUnits:-9,uniforms:{...te,uL:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT,uA,uL;void main(){float f=fract(u.x/2.3-uT*.7);float d=smoothstep(.0,.08,f)*smoothstep(.56,.48,f);float e=smoothstep(.0,.25,u.y)*smoothstep(1.,.75,u.y);float run=.65+.75*smoothstep(.10,.0,abs(fract(uT*.16)-u.x/uL));gl_FragColor=vec4(1.,.95,.80,min(d*e*run,1.)*uA);}"}),Se=W(j(of,6),.62,.09,He);He.uniforms.uL.value=Se.len,Se.m.renderOrder=4,Se.m.visible=!1;{let R=Gl(512,192,(z,X,Y)=>{z.clearRect(0,0,X,Y),z.fillStyle="#fff",z.fillRect(10,78,330,36),z.beginPath(),z.moveTo(322,14),z.lineTo(502,96),z.lineTo(322,178),z.closePath(),z.fill(),z.globalCompositeOperation="destination-out";for(let Z=0;Z<900;Z++)z.fillStyle=`rgba(0,0,0,${t()*.8})`,z.fillRect(t()*X,t()*Y,1+t()*7,1+t()*2)},1,1),D=new et(new Dt(5.6,1.9),new pn({map:R,transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));D.rotation.set(-Math.PI/2,0,.34),D.position.set(3.4,0,9.6),i.add(D)}let Xe={value:0},Pt={value:0},Ye=[];for(let R of Fl){await xn();let D=R.p,z=[],X=[],Y=[],Z=D.length,le=D.reduce((ke,ft)=>ke+ft[0],0)/Z,de=0,ce=ke=>R.h+Tt((ke-le)*.05,-.5,.5);for(let ke=0;ke<Z;ke++){let ft=D[ke],wt=D[(ke+1)%Z],ht=Math.hypot(wt[0]-ft[0],wt[1]-ft[1]),tt=[ft[0],0,ft[1]],Lt=[wt[0],0,wt[1]],xt=[ft[0],ce(ft[0]),ft[1]],Ke=[wt[0],ce(wt[0]),wt[1]];z.push(...tt,...Lt,...xt,...Lt,...Ke,...xt),X.push(de,0,de+ht,0,de,xt[1],de+ht,0,de+ht,Ke[1],de,xt[1]);let kt=-(wt[1]-ft[1])/ht,an=(wt[0]-ft[0])/ht;for(let bi=0;bi<6;bi++)Y.push(kt,0,an);de+=Math.ceil(ht/2.65)*2.65}let Ce=new jn;D.forEach(([ke,ft],wt)=>wt?Ce.lineTo(ke,-ft):Ce.moveTo(ke,-ft));let se=new Hs(Ce).toNonIndexed(),Pe=se.attributes.position;for(let ke=0;ke<Pe.count;ke++){let ft=Pe.getX(ke),wt=-Pe.getY(ke);z.push(ft,ce(ft),wt),X.push(ft,wt),Y.push(0,1,0)}let ye=new St;ye.setAttribute("position",new ct(new Float32Array(z),3)),ye.setAttribute("uv",new ct(new Float32Array(X),2)),ye.setAttribute("normal",new ct(new Float32Array(Y),3));let it=new et(ye,new lt({side:Ot,uniforms:{uUp:L,uFade:R.fade?Xe:Pt,uS:{value:t()*90},uRoof:{value:new rt(R.old==null?"#332f4d":["#2a2740","#3a544c","#5c5a78","#4c2430"][R.old])}},vertexShader:"varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normal;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${Xt}varying vec2 u;varying vec3 n,w;uniform float uFade,uS,uUp;uniform vec3 uRoof;void main(){
        vec2 pw=max(fwidth(u),1e-4);float lines=1.-smoothstep(.10,.30,pw.x*1.0);vec2 e=pw/vec2(2.65,2.75)*.75;vec3 c;if(n.y>.5){float rib=mix(.93,smoothstep(.0,.10+pw.x*3.,abs(fract(u.x*2.2)-.5)*2.),lines);c=uRoof*(.82+.18*rib)*(1.+uUp*.75);}
        else{vec2 g=u/vec2(2.65,2.75);vec2 f=fract(g);vec2 id=floor(g);float r=h2(id+uS);float win=smoothstep(.2-e.x,.2+e.x,f.x)*smoothstep(.8+e.x,.8-e.x,f.x)*smoothstep(.22-e.y,.22+e.y,f.y)*smoothstep(.74+e.y,.74-e.y,f.y);float seam=smoothstep(.12,.0,abs(fract(u.x*2.4)-.5))*lines;
          c=mix(vec3(.105,.090,.135),vec3(.17,.155,.20),step(.6,h2(id*1.3+uS)))*(1.-.25*seam);c=mix(c,mix(vec3(.05,.045,.09),mix(vec3(1.,.66,.32),vec3(1.,.80,.56),h2(id+3.))*(.55+.4*f.y),step(.52,r)),win);}
        float D=length(w-cameraPosition);c=mix(c,vec3(.085,.062,.175),smoothstep(90.+uUp*140.,340.+uUp*220.,D));gl_FragColor=vec4(c,1.-uFade);}`}));if(i.add(it),R.fade){let ke=it.material.clone();ke.uniforms=it.material.uniforms,ke.colorWrite=!1,ke.transparent=!0;let ft=new et(ye,ke);ft.renderOrder=1,it.renderOrder=2,ke.forceSinglePass=it.material.forceSinglePass=!0,ft.visible=!1,i.add(ft),Ye.push([it,ft])}}let ut=()=>{let R=Xe.value,D=R>.002&&R<.998;for(let[z,X]of Ye)z.visible=R<.998,X.visible=D,z.material.transparent!==D&&(z.material.transparent=D)},at=Gl(256,256,(R,D,z)=>{R.fillStyle="#9a9a9a",R.fillRect(0,0,D,z);for(let X=0;X<1500;X++){let Y=t()<.5?40+t()*60:170+t()*85;R.fillStyle=`rgba(${Y},${Y},${Y},${.25+t()*.4})`,R.beginPath(),R.ellipse(t()*D,t()*z,3+t()*8,2+t()*4,t()*3,0,7),R.fill()}},4,3),re=(R,D)=>{let z=Tt((-D-13-Math.max(0,R-13)*.12)/62),X=Tt((-R-24+Tt(D,0,130)*.11)/60),Y=Tt((Pu(R,D)-8)/60);return 25*z*z*(3-2*z)+26*X*X*(3-2*X)+18*Y*Y*(3-2*Y)};{let R=new Dt(400,420,60,62);R.rotateX(-Math.PI/2);let D=R.attributes.position;for(let z=0;z<D.count;z++){let X=D.getX(z)+40,Y=D.getZ(z)+50;D.setXYZ(z,X,Math.max(re(X,Y),0)-.35,Y)}R.computeVertexNormals(),i.add(new et(R,N.material))}let Te={hS:{value:new F},hG:{value:new F},mC:{value:new F},mD:{value:a.position.clone().normalize()},fog:{value:new be(60,330)},map:{value:at}};at.anisotropy=1;let Ee=new lt({uniforms:Te,vertexShader:"uniform vec3 hS,hG,mC,mD;uniform vec2 fog;varying vec3 k;varying vec2 u;varying float f;void main(){vec4 w=instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);k=1.2*instanceColor*(mix(hG,hS,.5*n.y+.5)+mC*max(dot(n,mD),0.));u=uv*vec2(4.,3.);vec4 m=viewMatrix*w;f=smoothstep(fog.x,fog.y,-m.z);gl_Position=projectionMatrix*m;}",fragmentShader:"uniform sampler2D map;varying vec3 k;varying vec2 u;varying float f;void main(){gl_FragColor=vec4(mix(k*texture2D(map,u).r,vec3(.102,.071,.212),f),1.);}"}),Fe=R=>{let D=new Qi(1,R),z=D.attributes.position,X=D.attributes.normal,Y={},Z=new F;for(let le=0;le<z.count;le++){let de=[z.getX(le),z.getY(le),z.getZ(le)].map(Ce=>Ce.toFixed(3)).join(),ce=Y[de]||(Y[de]=(R?.78:.92)+t()*.42);z.setXYZ(le,z.getX(le)*ce,z.getY(le)*ce,z.getZ(le)*ce),Z.set(z.getX(le),z.getY(le)+.15,z.getZ(le)).normalize(),X.setXYZ(le,Z.x,Z.y,Z.z),D.attributes.uv.setXY(le,z.getX(le)*.32+z.getZ(le)*.2,z.getY(le)*.36-z.getZ(le)*.22)}return Au(D,.001)},xe=[];{let R={},D=new F,z=new tn,X=new rt,Y=Fe(1),Z=Fe(0),le=(()=>{let ce=[];for(let Ce=0;Ce<6;Ce++){let se=Fe(0),Pe=Ce*2.51,ye=Ce?.6:0,it=Ce?.5+t()*.16:.76;se.scale(it,it*.9,it),se.translate(Math.cos(Pe)*ye*(Ce%2?1:.8),Ce?(t()-.45)*.5:.22,Math.sin(Pe)*ye);let ke=se.attributes.position,ft=se.attributes.uv,wt=se.attributes.normal;for(let ht=0;ht<ke.count;ht++)ft.setXY(ht,ke.getX(ht)*.2+ke.getY(ht)*.24,ke.getZ(ht)*.27-ke.getY(ht)*.2),D.set(ke.getX(ht)*.5+wt.getX(ht)*.5,ke.getY(ht)*.5+wt.getY(ht)*.5+.12,ke.getZ(ht)*.5+wt.getZ(ht)*.5).normalize(),wt.setXYZ(ht,D.x,D.y,D.z);ce.push(se)}return Au(vi(ce),.001)})(),de=0;for(let ce=0;de<3500&&ce<4e4;ce++){ce%60||await xn();let Ce=t(),se=Ce<.24,Pe=Ce<.62,ye,it;if(se)ye=(t()-.5)*90,it=-12.5-t()*40;else if(Pe){let ht=t()<.55?ar:kn,tt=Math.floor(t()*(ht.length-1)),Lt=t(),xt=t()*6.28,Ke=7+t()*22;ye=Ze(ht[tt][0],ht[tt+1][0],Lt)+Math.cos(xt)*Ke,it=Ze(ht[tt][1],ht[tt+1][1],Lt)+Math.sin(xt)*Ke}else ye=-80+t()*240,it=-50+t()*250;let ke=se?1.3+t()*1.7:1.9+t()*2.7;if(Math.abs(ye)<14.5+ke&&it>-11.5-ke&&it<17||Cu(ye,it,Tu)||Fl.some(ht=>Cu(ye,it,ht.p))||ls(ye,it,ar,5.6+ke)||ls(ye,it,kn,6.4+ke)||ls(ye,it,Eu,1.2+ke)||Fl.some(ht=>Math.hypot(ht.p[0][0]-ye,ht.p[0][1]-it)<40&&ls(ye,it,[...ht.p,ht.p[0]],ke*1.25+.4))||it>8&&Math.abs(ye-2)<9&&it<44)continue;z.position.set(ye,Math.max(re(ye,it),0)+ke*.45,it),z.scale.set(ke*(.9+t()*.3),ke*(.85+t()*.5),ke*(.9+t()*.3)),z.rotation.set(t(),t()*6,t()),z.updateMatrix();let ft=se?it>-25?Y:Z:it>8&&(ls(ye,it,ar,17)||ls(ye,it,kn,18))?le:Z,wt=`${Math.floor(ye/40)},${Math.floor(it/40)},${ft.id},${it<-12&&it>-26&&Math.abs(ye)<12?"behind":""}`;(R[wt]=R[wt]||{fine:ft,m:[],c:[]}).m.push(z.matrix.clone()),R[wt].c.push(X.setHSL(.27+t()*.11,.3+t()*.2,.34+t()*.24).clone()),de++}for(let ce in R){let Ce=R[ce],se=new Er(Ce.fine,Ee,Ce.m.length);Ce.m.forEach((Pe,ye)=>{se.setMatrixAt(ye,Pe),se.setColorAt(ye,Ce.c[ye])}),se.computeBoundingSphere(),i.add(se),(ce.endsWith("behind")||se.boundingSphere.center.z>24)&&xe.push(se)}}{let R=[10.5,re(10.5,-44)-1,-44],D=(X,Y,Z,le)=>{let de=new Qi(Z,1),ce=de.attributes.position;for(let Pe=0;Pe<ce.count;Pe++){let ye=1+.22*Math.sin(ce.getX(Pe)*7.3+ce.getY(Pe)*5.1+X);ce.setXYZ(Pe,ce.getX(Pe)*ye,ce.getY(Pe)*le*ye,ce.getZ(Pe)*ye)}let Ce=de.attributes.normal,se=new F;for(let Pe=0;Pe<ce.count;Pe++)se.set(ce.getX(Pe),ce.getY(Pe)*1.6,ce.getZ(Pe)).normalize(),Ce.setXYZ(Pe,se.x,se.y,se.z);de.translate(R[0]+X,R[1]+Y,R[2]),p("pine",de)};h.pine=new Ut({color:"#5f7d6c",map:at});let z=new Jt(.35,.8,13,7);z.translate(R[0],R[1]+6,R[2]),p("trunk",z);for(let[X,Y,Z]of[[-.7,8,6],[.75,9,6.5],[-.35,11,5],[.4,12,5]]){let le=new Jt(.12,.3,Z,5);le.translate(0,Z/2,0),le.applyMatrix4(new Et().makeRotationZ(-X)),le.translate(R[0],R[1]+Y,R[2]),p("trunk",le)}for(let X of[[-5.2,13,2.9,.5],[-2.6,16,3.4,.5],[.8,18.2,3.6,.55],[4.2,16.2,3.3,.5],[6.6,13.6,2.7,.48],[-6.8,10.8,1.9,.5],[2.4,14,2.6,.45],[-1.2,13.4,2.4,.45],[7.8,11,1.8,.45]])D(...X)}let ot=(R,D,z,X,Y,Z,le,de)=>{let ce=[],se=[Math.cos(Z),Math.sin(Z)],Pe=0,ye=0,it=le,ke=[[0,0]];for(let tt=0;tt<5;tt++)Pe+=Math.cos(it)*X/5,ye+=Math.sin(it)*X/5,it-=de/5,ke.push([Pe,ye]);let ft=[-se[1],se[0]],wt=(tt,Lt)=>{let xt=ke[tt],Ke=Y*(1-tt/5)*(tt?1:.6);return[R+se[0]*xt[0]+ft[0]*Lt*Ke,D+xt[1],z+se[1]*xt[0]+ft[1]*Lt*Ke]};for(let tt=0;tt<5;tt++){let Lt=wt(tt,-1),xt=wt(tt,1),Ke=wt(tt+1,-1),kt=wt(tt+1,1);ce.push(...Lt,...xt,...Ke,...xt,...kt,...Ke)}let ht=new St;ht.setAttribute("position",new ct(new Float32Array(ce),3)),ht.computeVertexNormals(),ht.setAttribute("uv",new ct(new Float32Array(ce.length/3*2),2)),p("leaf",ht)},pe=(R,D,z,X,Y)=>{let Z=new Jt(.07,.13,X,7);Z.translate(R,D+X/2,z),p("trunk",Z);for(let[le,de,ce,Ce]of Y){let se=new Jt(.045,.06,Math.hypot(le,de,ce),6);se.translate(0,Math.hypot(le,de,ce)/2,0),se.applyMatrix4(new Et().lookAt(new F,new F(le,de,ce),new F(0,0,1)).multiply(new Et().makeRotationX(-Math.PI/2))),se.translate(R,D+X,z),p("trunk",se);for(let Pe=0;Pe<46;Pe++)ot(R+le,D+X+de,z+ce,Ce*(.8+t()*.35),.038,t()*6.2832,Ze(-.5,1.45,t()),.8+t()*.7)}},q=(R,D,z,X)=>{for(let Y=0;Y<22;Y++)ot(R+(t()-.5)*.3,D,z+(t()-.5)*.3,X*(.7+t()*.5),.05,t()*6.2832,.9+t()*.55,.5+t()*.8)};for(let R of[[3.1,.02,5.7,.95],[4,.02,5.4,.7],[8.3,0,5.2,.9],[-3,0,7.9,.9],[-6.8,0,8,.8]])q(...R);{h.hedge=new Ut({color:"#6b8f62",map:at});let R=(z,X,Y,Z)=>{let le=new Qi(Z,0),de=le.attributes.normal,ce=le.attributes.position;for(let Ce=0;Ce<ce.count;Ce++)de.setXYZ(Ce,ce.getX(Ce)/Z,ce.getY(Ce)/Z,ce.getZ(Ce)/Z);le.applyMatrix4(new Et().makeRotationY(t()*6)),le.translate(z,X,Y),p("hedge",le)},D=(z,X,Y,Z)=>{for(let le=0;le<(X-z)*Z*84;le++)R(Ze(z,X,t()),.15+Math.pow(t(),.8)*(Z-.2),Y+(t()-.5)*.7,.12+t()*.12)};D(2.95,7.6,4.45,1.5),D(-7.6,-5.4,7,1.2)}for(let R=0;R<620;R++){let D=(t()-.5)*4.9,z=1.5+t()*3.9;if(Math.abs(D-1.72)<.56)continue;let X=t()*6.28,Y=.07+t()*.13,Z=new St;Z.setAttribute("position",new ct(new Float32Array([D-.018,0,z,D+.018,0,z,D+Math.cos(X)*.05,Y,z+Math.sin(X)*.05]),3)),Z.setAttribute("uv",new ct(new Float32Array(6),2)),Z.setAttribute("normal",new ct(new Float32Array([0,.8,.6,0,.8,.6,0,.8,.6]),3)),p("grass",Z)}let ie=9.2,ge=8.2;{let R=new Jt(.05,.08,6,8);R.translate(ie,3,ge-1.2),p("trim",R);let D=new rn(.08,.08,1.3);D.translate(ie,6,ge-.6),p("trim",D)}let O=new et(new un(.13,12,8),new pn({color:"#ffe2b8",fog:!1}));O.position.set(ie,5.9,ge),i.add(O);{let R=Kd();R.position.set(-.6,.035,7.12),R.rotation.y=Math.PI+.12,i.add(R)}let Ge=(R,D,z,X)=>{let Y=new Et().makeRotationY(z).setPosition(R,0,D),Z=(de,ce)=>{ce.applyMatrix4(Y),p(de,ce)},le=(de,ce,Ce)=>{let se=new jn;de.forEach(([ye,it],ke)=>ke?se.lineTo(ye,it):se.moveTo(ye,it)),se.closePath();let Pe=new Vs(se,{depth:ce-.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:1});Pe.translate(0,0,-(ce-.16)/2),Z(Ce,Pe)};le([[-2,.34],[2.02,.34],[2.06,.62],[1.9,.8],[1,.92],[-1.75,.96],[-2.04,.82]],1.74,X==="black"?"ink":X),le([[-1.62,.94],[.98,.92],[.42,1.38],[-1.18,1.42]],1.5,"trim"),le([[-1.12,1.4],[.36,1.37],[.3,1.45],[-1.05,1.48]],1.42,X==="black"?"ink":X);for(let de of[-1.24,1.28]){let ce=new Jt(.33,.33,1.8,10);ce.rotateX(Math.PI/2),ce.translate(de,.33,0),Z("trim",ce)}for(let de of[-.62,.62]){let ce=new rn(.05,.13,.34);ce.translate(-2.11,.74,de),Z("tail",ce);let Ce=new rn(.05,.12,.32);Ce.translate(2.09,.66,de),Z("head",Ce)}};h.tail=new pn({color:"#7d1722"}),h.head=new pn({color:"#b9b6d2"});let qe=(R,D,z)=>{let X=1e9,Y=0;for(let Z=0;Z<z.length-1;Z++){let[le,de]=z[Z],[ce,Ce]=z[Z+1],se=Tt(((R-le)*(ce-le)+(D-de)*(Ce-de))/((ce-le)**2+(Ce-de)**2)),Pe=Math.hypot(R-le-(ce-le)*se,D-de-(Ce-de)*se);Pe<X&&(X=Pe,Y=Math.atan2(-(Ce-de),ce-le))}return Y};Ru.forEach((R,D)=>{R.car&&Ge(R.x,R.z,R.yaw,["red","red","white","navy","cream"][D])});for(let[R,D,z]of nf)Ge(R,D,qe(R,D,kn)+(Pu(R,D)>0?Math.PI:0),z);for(let[R,D,z]of sf)Ge(R,D,D<20&&R>15?.1:qe(R,D,ar),z);for(let R in f){let D=vi(f[R].map(z=>{for(let X of Object.keys(z.attributes))["position","normal","uv"].includes(X)||z.deleteAttribute(X);return z}));i.add(new et(D,h[R]))}let st=document.createElement("canvas");st.width=st.height=128;let _e=new Os(st),gt=new et(new Dt(.52,.52),new pn({map:_e,transparent:!0,blending:Bt,depthWrite:!1,fog:!1}));gt.position.set(-1.72,1.55,.1),gt.scale.setScalar(.8),i.add(gt);let $e=new et(gt.geometry,gt.material);$e.position.set(.96,1.18,5.83),$e.scale.setScalar(.52),i.add($e);let Qe=R=>{let D=st.getContext("2d");D.clearRect(0,0,128,128),D.fillStyle="#ffe0a8",D.shadowColor="#ff9a3c",D.shadowBlur=16,D.textAlign="center",D.textBaseline="middle",D.font=`800 ${String(R).length>2?54:88}px Bricolage, system-ui, sans-serif`,D.fillText(R,64,68),_e.needsUpdate=!0},I=[],b=[],J=[],Me=[],fe=(R,D,z,X,Y)=>{I.push(R,z,D),b.push(X,t()),J.push(1,.74,.42);let Z=new Dt(Y,Y);Z.rotateX(-Math.PI/2),Z.translate(R,.05,D),Me.push(Z);let le=new Jt(.05,.07,z,5);le.translate(R,z/2,D),Ie.push(le)},Ie=[];for(let[R,D]of rf)(Math.abs(R)>9||D>20)&&fe(R,D,4.6,1.9,19);for(let[R,D]of af)fe(R,D,7.5,2.7,27);i.add(new et(vi(Ie),h.trim));let Ue=new et(vi(Me),new lt({transparent:!0,depthWrite:!1,blending:Bt,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-7,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float r=dot(u,u);gl_FragColor=vec4(vec3(1.,.62,.32)*.34*exp(-r*4.2)*smoothstep(1.,.6,r),1.);}"}));i.add(Ue);for(let R=0;R<50;R++){let D=130+t()*60,z=90-t()*190;I.push(D,4+t()*14,z),b.push(1.2+t(),t()),J.push(...t()<.7?[1,.7,.36]:[.9,.9,1])}let oe=(R,D,z)=>{let X=new St;X.setAttribute("position",new ct(new Float32Array(R),3)),X.setAttribute("s",new ct(new Float32Array(D),2)),X.setAttribute("c",new ct(new Float32Array(z),3));let Y=new mn(X,new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:{uT:_,uPx:{value:1},uK:{value:1}},vertexShader:"attribute vec2 s;attribute vec3 c;uniform float uT,uPx,uK;varying vec3 k;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*s.x*uK*1020./-m.z,1.2*uPx,90.*uPx);k=c*(.85+.15*sin(uT*2.+s.y*40.));}",fragmentShader:"varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;float g=smoothstep(1.,0.,d);gl_FragColor=vec4(k*(g*g*g*.7+smoothstep(.26,.12,d)),1.);}"}));return Y.frustumCulled=!1,i.add(Y),Y},ue=oe(I,b,J),De=oe([ie,5.85,ge+.05],[2.6,.3],[1,.74,.42]),Je=[],k=new pn({color:"#0d0a18"}),ae=(R,D,z,X)=>{let Y=R.clone().add(D).multiplyScalar(.5);Y.y-=z*2;let Z=new Ji(R,Y,D);i.add(new et(new es(Z,24,.012,4),k));for(let le=0;le<X;le++){let de=Z.getPoint((le+.5)/X);de.y-=.09,Je.push(de)}},he=(R,D,z)=>new F(R,D,z),Re=3,Le=5.45;for(let R of[-2.5,2.5]){let D=new et(new Jt(.035,.045,Re+.1,8),h.trim);D.position.set(R,Re/2,Le),i.add(D)}ae(he(-2.5,Re,Le),he(2.5,Re,Le),.36,11),ae(he(-2.55,2.95,1.2),he(-2.5,Re,Le),.26,6),ae(he(2.55,2.95,1.2),he(2.5,Re,Le),.26,6),ae(he(-.6,2.62,.36),he(-2.5,Re,Le),.3,7),ae(he(-.6,2.62,.36),he(2.5,Re,Le),.3,7);let Be=Je.map((R,D)=>[D<11?Math.abs(D-5)+(D>5?.1:0):20+t()*20,R]).sort((R,D)=>R[0]-D[0]).map(R=>R[1]),dt=new St;dt.setAttribute("position",new ct(new Float32Array(Be.flatMap(R=>[R.x,R.y,R.z])),3)),dt.setAttribute("i",new ct(new Float32Array(Be.map((R,D)=>D)),1));let ve={uT:_,uPx:{value:1},uLit:{value:0},uMe:{value:-1},uPop:{value:0}},Mt=new mn(dt,new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:ve,vertexShader:`attribute float i;uniform float uT,uPx,uLit,uMe,uPop;varying vec3 k;varying float on;varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;on=clamp(uLit-i,0.,1.);float me=1.-step(.5,abs(i-uMe));
      f=me;gl_PointSize=clamp(uPx*(300.+on*430.+me*on*(260.+900.*uPop))/-m.z,2.,190.*uPx);k=mix(vec3(1.,.55,.24)*.42,vec3(1.,.80,.44)*(1.02+.08*sin(uT*1.7+i*2.)),on);}`,fragmentShader:"varying vec3 k;varying float on,f;void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u);float g=smoothstep(1.,0.,d);float st=smoothstep(.05,0.,min(abs(u.x),abs(u.y)))*g*g*on*(.35+.5*f);gl_FragColor=vec4(k*(g*g*g*.75+st)+vec3(1.,.93,.78)*smoothstep(mix(.24,.15,on),.06,d)*mix(.45,1.,on),1.);}"}));Mt.frustumCulled=!1,i.add(Mt);let nt=(R,D,z,X,Y)=>{let Z=new et(new Dt(X,X),new lt({transparent:!0,depthWrite:!1,blending:Bt,uniforms:{uT:_,uS:{value:Y}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy;gl_Position=projectionMatrix*m;}",fragmentShader:`${Xt}varying vec2 u;uniform float uT,uS;void main(){float r=length(u),a=atan(u.y,u.x)/6.28318+.5;float k=0.;
        for(int j=0;j<3;j++){float J=float(j);float fr=floor(uT*11.+J*.33)+uS+J*7.;float n=22.+J*7.;float id=floor(a*n);float q=h2(vec2(id,fr));float w=abs(fract(a*n)-.5)*2.*r*6.28/n;float L=.25+.7*q;float s=smoothstep(.018,.0,w)*step(r,L)*smoothstep(L-.45,L,r+.12);k+=s*(.4+q)*.55;}
        k+=exp(-r*13.)*1.6+exp(-r*3.6)*.30;gl_FragColor=vec4(mix(vec3(1.,.64,.28),vec3(1.,.96,.85),exp(-r*3.))*k*smoothstep(1.,.75,r),1.);}`}));return Z.position.set(R,D,z),Z.frustumCulled=!1,i.add(Z),Z},ze=new Ut({color:"#1c1433"}),bt=(R,D,z,X,Y)=>{let Z=[],le=(Ce,se)=>{let Pe=new un(Ce,8,6);Pe.translate(se.x,se.y,se.z),Z.push(Pe)},de=(Ce,se,Pe)=>{let ye=Pe.clone().sub(se),it=ye.length(),ke=new Jt(Ce,Ce,it,8),ft=new Et().makeRotationFromQuaternion(new fn().setFromUnitVectors(he(0,1,0),ye.normalize()));ke.applyMatrix4(ft),ke.translate(...se.clone().addScaledVector(ye,it/2).toArray()),Z.push(ke),le(Ce,Pe)};de(.068,he(-.09,0,0),he(-.08,X*.5,0)),de(.068,he(.09,0,0),he(.08,X*.5,0)),de(.135,he(0,X*.5,0),he(0,X*.775,0)),de(.05,he(Y*.17,X*.76,0),he(Y*.42,X*.8,.1)),de(.042,he(Y*.42,X*.8,.1),he(Y*.5,X*.99,.14)),de(.05,he(-Y*.17,X*.76,0),he(-Y*.27,X*.55,.05)),le(.112,he(0,X*.93,-.015));let ce=new et(vi(Z),ze);return ce.position.set(R,D,z),i.add(ce),ce},Yt=bt(-2,0,4,1.66,-1),yn=bt(-.52,0,4.1,1.72,1),or=nt(-2.5,1.8,4.16,1.4,0),cs=nt(-.02,1.88,4.26,1.4,40),fa=[{at:[-15,27,-58],t:12.4,every:7.3,col:[1,.78,.36]},{at:[13,31,-60],t:14.1,every:8.9,col:[.55,.86,1]},{at:[-4,36,-64],t:16,every:10.7,col:[1,.42,.36]},{at:[21,25,-58],t:18.3,every:9.7,col:[.78,.5,1]},{at:[-22,34,-62],t:20,every:11.9,col:[1,.5,.75]}],Mi=ua(fa,9,8,130);i.add(Mi);let pa=[[1,.78,.36],[.55,.86,1],[1,.42,.36],[.78,.5,1],[1,.5,.75]],Gn=Array.from({length:11},(R,D)=>({at:[(t()-.5)*46,24+t()*16,-56-t()*8],t:D*.37,every:2.9+t()*1.6,col:pa[D%5]})),Vn=ua(Gn,10,31,110);Vn.visible=!1,i.add(Vn);let Si=new et(new Dt(26,26),new lt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Bt,uniforms:{uT:_,uA:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT,uA;void main(){float r=length(u*vec2(1.,.82));float k=smoothstep(.03,.0,abs(r-.44))+.30*exp(-abs(r-.44)*18.);float q=fract(uT*.7);k+=smoothstep(.03,.0,abs(r-.44-q*.4))*(1.-q)*.6;gl_FragColor=vec4(vec3(1.,.80,.45)*k*uA,1.);}"}));Si.rotation.x=-Math.PI/2,Si.position.set(0,6.8,-2.6),i.add(Si);let ma=R=>Ze(.56,1.05,Tt(Math.log(R/28)/Math.log(190/28))),zi=new F,lr=new F,Cn=new F,ri=(R,D,z)=>R.value.set(D.r,D.g,D.b).multiplyScalar(z/Math.PI),Vl=(R,D)=>{Cn.set(R,D,.5).unproject(e).sub(e.position);let z=-e.position.y/Math.min(Cn.y,-.001);return[e.position.x+Cn.x*z,e.position.z+Cn.z*z]},ga=([R,D,z])=>(Cn.set(R,D,z).project(e),[Cn.x,Cn.y,Cn.z<1]),us=new F,hs=new F,cr=new F(15,112,104),xa=new rt,ds=!1,A=0,V=0,ne=0,Q=0,ee=.4,Ne=.84;function je(R,D,z,X,Y,Z){e.aspect=z;let le=Z.still?1:_t(R,D.street[0],D.street[1]),de=Ze(le*.1,1,Nt(Tt((le-.1)/.9))),ce=1-Math.pow(1-de,2),Ce=Tt((1-z)/.54),se=Z.still?0:Nt(_t(R,D.street[1]-.4,D.street[1]+1.5)),Pe=Z.still||R<D.street[1]?1:.06;ee+=(Z.roof-ee)*Pe,Ne+=(Z.ground-Ne)*Pe,e.fov=Ze(45,42,Ce);let ye=Math.tan(e.fov*Math.PI/360),it=Ze(2.4,2,Ce),ke=8.2,ft=Math.max(.2,Ne-ee)*2*ye,wt=15,ht=40;for(let ki=0;ki<14;ki++){let Gi=(wt+ht)/2;(Iu+.55-it)/Gi+it/(Gi-ke)>ft?wt=Gi:ht=Gi}let tt=ht;hs.set(Ze(2.3,1.7,Ce)+Math.sin(R*.16)*.35*se,Ze(2.4,2,Ce)+Math.sin(R*.11)*.12*se,tt),e.position.set(Ze(cr.x,hs.x,ce),Ze(cr.y,hs.y,1-Math.pow(1-de,2.15)),Ze(cr.z,hs.z,ce));let Lt=it+tt*Math.tan(Math.atan((Iu+.35-it)/tt)-Math.atan((1-2*ee)*ye));us.set(Ze(13,Ze(.1,-.72,Ce),Nt(Tt(de*1.5))),Ze(0,Lt,ce)+(Z.scroll||0)*1.5,Ze(14,0,Nt(Tt(de*1.4)))),Xe.value=Z.still?1:Nt(_t(de,.3,.62)),Si.material.uniforms.uA.value=Z.still?0:_t(le,.04,.16)*(1-_t(de,.3,.55));let xt=Z.tour,Ke=xt?xt.b:0;if(Ke>0){let ki=ma(xt.d),Gi=xt.d*Math.cos(ki);zi.set(xt.x-Math.sin(xt.a)*Gi,xt.d*Math.sin(ki),xt.z+Math.cos(xt.a)*Gi),lr.set(xt.x,0,xt.z),e.position.lerp(zi,Ke),us.lerp(lr,Ke),Xe.value=Ze(Xe.value,(1-_t(xt.d,46,74))*(1-_t(xt.z,14,34)),Ke)}ut();for(let ki of xe)ki.visible=Ke>0||!(Z.still||se>.5);L.value=Ke,te.uA.value=Ke*(xt?xt.glow:0),Se.m.visible=Ke>0,Ke>0&&(Si.material.uniforms.uA.value=.75*Ke*_t(xt.d,45,90)),r.intensity=1.15+Ke*1.5,a.intensity=.62+Ke*1,i.fog.near=60+Ke*160,i.fog.far=330+Ke*260,Te.fog.value.set(i.fog.near,i.fog.far),ri(Te.hS,r.color,r.intensity),ri(Te.hG,r.groundColor,r.intensity),ri(Te.mC,a.color,a.intensity),s.visible=n.visible=Ke<.97,Mt.visible=or.visible=cs.visible=Ke<1||xt.d<60,e.near=Ze(.1,3,Ke),e.up.set(0,1,0),e.lookAt(us),e.updateProjectionMatrix(),Ke>0&&(e.projectionMatrix.elements[9]=-xt.lift*Ke,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()),e.updateMatrixWorld(),_.value=R;let kt=(Math.sin(R*3.2)+1)/2;w.value=kt*kt,C_(R*.42,xa),o.color.copy(xa),o.intensity=17+3*w.value;let an=Y/844;De.material.uniforms.uPx.value=ue.material.uniforms.uPx.value=ve.uPx.value=X*an,s.material.uniforms.uPx.value=X,s.material.uniforms.uT.value=R,Mi.material.uniforms.uT.value=R,Mi.material.uniforms.uA.value=Ze(1,.5,_t(R,D.street[1]+.5,D.street[1]+3)),Mi.material.uniforms.uPx.value=X*an;let bi=Tt(R-Q,0,.1);Q=R,A+=(V-A)*Math.min(1,bi*3.2),Z.still&&(A=V),ne*=Math.pow(.12,bi),ve.uLit.value=A,ve.uPop.value=ne,Yt.rotation.z=Math.sin(R*1.5)*.035,yn.rotation.z=Math.sin(R*1.3+1)*.035,or.position.x=-2.5-Math.sin(R*1.5)*.06,cs.position.x=-.02-Math.sin(R*1.3+1)*.06,Mi.visible=!ds&&!Z.still&&Ke<.9,Vn.visible=!!Z.party&&!Z.still&&Ke<.9,Vn.material.uniforms.uT.value=R,Vn.material.uniforms.uA.value=.8,Vn.material.uniforms.uPx.value=X*an}return{scene:i,cam:e,update:je,setParty:R=>{let D=Math.min(R.lit||0,Be.length);D>V&&R.me&&(ne=1),V=D,ve.uMe.value=R.me?D-1:-1,R.number!=null&&Qe(R.number)},ground:Vl,spot:ga,far:fa,big:Gn,bake:R=>n.userData.bake(R),lite(R){ds=!!R;for(let D of x)D.visible=!ds}}}function uf({device:i=1,soft:e=!1}={}){let t=Math.min(i,e?2:2.5),n=Math.min(i,e?.7:1.25),s=[t,...[2,1.7,1.45,1.25,1,.85,.7].filter(g=>g<t-.05&&g>=n)],r=0,a=!1,o="front",l=0,c=[],u=0,d=0,h=0,f=-1e9,p=!1,v=()=>{if(o==="front")return 0;let g=s.findIndex(_=>_<=2);return g<0?0:g},m=()=>{l=0,c=[]};return r=v(),{steps:s,soft:e,get dpr(){return s[r]},get lite(){return a},get mode(){return o},enter(g){o=g,m(),u=d=0,p=!1,f=-1e9,g==="front"&&!e&&(a=!1,r--),r=Math.min(s.length-1,Math.max(v(),r))},hint(g){let _=s.findIndex(w=>w<=g+.01);_<0&&(_=s.length-1),r=Math.max(v(),_),m()},hush(g){h=Math.max(h,g),m()},frame(g,_){if(g>250||_<h)return m(),!1;if(c.push(g),l+=g,l<(e?500:1200)||c.length<8)return!1;let w=c.slice().sort((M,x)=>M-x),y=w[w.length>>1],P=w.filter(M=>M>42).length/w.length;return m(),y>37||P>(e?.2:.3)?(u=0,++d<(!e&&o==="front"&&y<60?2:1)?!1:(d=0,_-f<7e3&&(p=!0),r<s.length-1?(r=Math.min(s.length-1,r+(y>60?2:1)),!0):a?!1:(a=!0,!0))):(d=0,p||++u<(e?9:3)?!1:(u=0,a?(a=!1,f=_,!0):r>v()?(r--,f=_,!0):!1))}}}function hf(){try{let i=document.createElement("canvas").getContext("webgl2"),e=i.getExtension("WEBGL_debug_renderer_info"),t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER)),n=i.getExtension("WEBGL_lose_context");return n&&n.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(t)}catch{return!1}}var At={start:-8.4,galaxy:[-8.4,-3],zoom:-5.5,cutG:[-3.8,-3],solar:-3.8,lap:[.3,5.2],dive:[4.9,8.3],city:[7.9,11.7],street:[11.2,16.6],cutA:[7.75,8.6],cutB:[11.05,11.85],end:16.6};async function P_(i,e="",{still:t=!1}={}){It.enabled=!1;let n=hf(),s=new Ll({canvas:i,antialias:!n,alpha:!0,powerPreference:"high-performance"});s.outputColorSpace=Yi,s.setClearColor("#0a0614",1),s.info.autoReset=!0;let r=uf({device:window.devicePixelRatio||1,soft:n}),a=r.dpr,o=1,l=1,c=await cf(),u=null,d=null,h=null;c.bake(s);let f=new be;function p(){let q=i.getBoundingClientRect(),ie=Math.max(1,Math.round(q.width)),ge=Math.max(1,Math.round(q.height));ie===o&&ge===l&&s.getPixelRatio()===a||((ie!==o||ge!==l)&&r.hush(performance.now()+700),o=ie,l=ge,s.setPixelRatio(a),s.setSize(o,l,!1),v&&g())}let v=null,m=null,g=()=>{s.getDrawingBufferSize(f);let q=Math.min(1,(n?Math.max(.5*a,.9):1.6)/a),ie=Math.ceil(f.x*q),ge=Math.ceil(f.y*q);for(let O of[v,m])O.setSize(ie,ge);y.uniforms.uR.value.set(ie,ge)},_=new sn,w=new fi(-1,1,1,-1,0,1),y=new lt({depthTest:!1,depthWrite:!1,uniforms:{A:{value:null},B:{value:null},q:{value:0},uT:{value:0},uCloud:{value:1},uAsp:{value:1},uR:{value:new be(1,1)}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`${Xt}
#define N ${n?4:9}
varying vec2 u;uniform sampler2D A,B;uniform float q,uT,uCloud,uAsp;uniform vec2 uR;void main(){vec2 c=u-.5;
      float bl=sin(3.14159*q)*.30;float zA=1.+q*q*2.2,zB=1.-.0*q;zB=mix(.55,1.,smoothstep(0.,1.,q));vec3 a=vec3(0.),b=vec3(0.);
      // each step along the blur reads a copy already softened by the length of the step, so there is no speckle and no ghosting
      float far=length(c*uR)*bl/float(N),la=log2(max(1.,far/zA)),lb=log2(max(1.,far*zB*.6));
      for(int i=0;i<N;i++){float s=(float(i)+.5)/float(N);a+=textureLod(A,.5+c/(zA*(1.+bl*s)),la).rgb;b+=textureLod(B,.5+c*zB*(1.-bl*s*.6),lb).rgb;}
      a/=float(N);b/=float(N);float m=smoothstep(.30,.72,q+(length(c)-.35)*-.25);vec3 col=mix(a,b,m);
      if(uCloud>0.){vec2 p=c*vec2(uAsp,1.);float z=exp(-fract(q)*1.5);float d=fbm2(p*5.*z+3.+q*2.)*.62+fbm2(p*13.*z-q*3.)*.38;float k=smoothstep(.25,.75,d+sin(3.14159*q)*.62-.36)*smoothstep(0.,.22,q)*smoothstep(1.,.74,q);
        col=mix(col,mix(vec3(.17,.13,.32),vec3(.52,.47,.74),d*1.25-.1),k*.94*uCloud);}
      gl_FragColor=vec4(col,1.);}`}),P=new et(new Dt(2,2),y);P.frustumCulled=!1,_.add(P);let M=t?1:0,x=new sn,S=new lt({transparent:!0,depthTest:!1,depthWrite:!1,blending:ko,blendEquation:pi,blendSrc:$r,blendDst:$s,blendSrcAlpha:$r,blendDstAlpha:$s,vertexShader:"varying float y;void main(){y=uv.y;gl_Position=vec4(position.x,mix(-1.,-.68,uv.y),0.,1.);}",uniforms:{k:{value:1}},fragmentShader:"varying float y;uniform float k;void main(){gl_FragColor=vec4(0.,0.,0.,mix(1.,y,k));}"}),U=new et(new Dt(2,2),S);U.frustumCulled=!1,x.add(U);let T={still:t,melt:!1,scroll:0,roof:.4,ground:.84,party:!1},E=t?At.end+1.2:At.end,L=1,C=!1,N=!1,B=0,H=null,W=null,j=0,K=0,$=()=>Math.max(l,480),G={b:0,bTo:0,x:.6,z:3,d:31,a:0,lift:0,glow:0,vx:0,vz:0,trip:null,held:!1,onMove:null},me=q=>q*(o/l<.75?1:o/l<1.2?.86:.74)*(G.lift?Math.max(.95,.78/(1-G.lift)):1),Ve=()=>{G.x=Tt(G.x,...da.x),G.z=Tt(G.z,...da.z),G.d=Tt(G.d,...da.d)};function te(q){let ie=G.trip;G.trip=null,ie&&ie.done(q)}function we(q){G.b+=Tt(G.bTo-G.b,-q/1.9,q/1.5),G.glow=Tt(G.glow+(G.bTo?q*.9:-q*2));let ie=G.trip;if(ie){ie.t+=q;let ge=Nt(Tt(ie.t/ie.len));G.x=Ze(ie.a.x,ie.b.x,ge),G.z=Ze(ie.a.z,ie.b.z,ge),G.a=Ze(ie.a.a,ie.b.a,ge),G.d=Math.exp(Ze(Math.log(ie.a.d),Math.log(ie.b.d),ge)+ie.up*Math.pow(Math.sin(Math.PI*ge),2)),ie.t>=ie.len&&te(!0)}else if(!G.held&&(G.vx||G.vz)){G.x+=G.vx*q,G.z+=G.vz*q;let ge=Math.pow(.035,q);G.vx*=ge,G.vz*=ge,Ve(),Math.hypot(G.vx,G.vz)<.15&&(G.vx=G.vz=0)}if(G.b<=0&&!G.bTo&&(T.tour=null,j=24,r.enter("front"),He(),G.closed)){let ge=G.closed;G.closed=null,ge()}}function Ae(q){p();let ie=o/l,ge=$(),O=!!u&&q>At.cutG[0]&&q<At.cutG[1],Ge=q>At.cutA[0]&&q<At.cutA[1],qe=q>At.cutB[0]&&q<At.cutB[1];if(u&&q<At.cutG[1]&&u.update(q,At,ie,a,ge),d&&q>At.cutG[0]&&q<At.cutA[1]&&d.update(q,At,ie,a,ge),h&&q>At.cutA[0]&&q<At.cutB[1]&&h.update(q,At,ie,a,ge),q>At.cutB[0]&&c.update(q,At,ie,a,ge,T),O||Ge||qe){let _e=O?u:Ge?d:h,gt=O?d:Ge?h:c,$e=O?At.cutG:Ge?At.cutA:At.cutB,Qe=_t(q,$e[0],$e[1]);if(!v){let I={minFilter:n?Vo:Rn,magFilter:Wt,generateMipmaps:!0,samples:n?0:4};v=new $t(4,4,I),m=new $t(4,4,I),g(),y.uniforms.A.value=v.texture,y.uniforms.B.value=m.texture}Qe<.82&&(s.setRenderTarget(v),s.render(_e.scene,_e.cam)),Qe>.2&&(s.setRenderTarget(m),s.render(gt.scene,gt.cam)),s.setRenderTarget(null),y.uniforms.q.value=Qe,y.uniforms.uT.value=q,y.uniforms.uCloud.value=Ge?1:0,y.uniforms.uAsp.value=ie,s.render(_,w);return}let st=q<=At.cutG[0]?u:q<=At.cutA[0]?d:q<=At.cutB[0]?h:c;st&&s.render(st.scene,st.cam),t&&(M=T.melt&&!T.tour?1:0),M>.01&&(S.uniforms.k.value=M,s.autoClear=!1,s.render(x,w),s.autoClear=!0)}function He(){a=r.dpr,c.lite(r.lite)}let Se=()=>{let q=document.activeElement;return!!q&&/^(INPUT|TEXTAREA|SELECT)$/.test(q.tagName)};function Xe(q,ie){Se()?r.hush(ie+900):r.frame(q,ie)&&He()}function Pt(q){if(!N)return;K=requestAnimationFrame(Pt);let ie=q-B;if(ie<j)return;B=q;let ge=Math.min(ie,66)/1e3;Xe(ie,q),T.tour&&we(ge),M+=((T.melt&&!C&&!G.bTo?1:0)-M)*Math.min(1,ge*5),E+=ge*(C?L:1),C&&(L+=(1-L)*Math.min(1,ge*1.1));let O=E-ge*(C?L:1);if(Ae(E),W&&W(E,L),T.tour&&G.onMove&&G.onMove(),pe.onBoom&&!C&&!T.tour&&E>At.end)for(let Ge of T.party?c.far.concat(c.big):c.far)E>=Ge.t&&Math.floor((E-Ge.t)/Ge.every)>Math.floor((O-Ge.t)/Ge.every)&&pe.onBoom(Ge.at[0]/24,T.party);if(C&&E>=At.end){if(C=!1,W=null,H){let Ge=H;H=null,Ge()}Ye()}}function Ye(){j=24,r.enter("front"),n&&ot([At.end+1],29),He(),v&&(v.dispose(),m.dispose(),v=m=null)}let ut=new Uint8Array(4),at=s.getContext();async function re(q){let ie=E,ge=T.tour,O=new $t(48,96);T.tour=null;for(let Ge of q){if(C)break;let qe=Ge<At.cutG[0]?u:Ge<At.cutA[1]?d:Ge<At.cutB[1]?h:c;qe&&(qe.update(Ge,At,o/l,a,$(),T),s.setRenderTarget(O),s.render(qe.scene,qe.cam),s.setRenderTarget(null),await new Promise(st=>setTimeout(st,4)))}O.dispose(),T.tour=ge,!C&&!N&&(E=ie)}let Te=(q,ie=n?1:3)=>{let ge=1e9;Ae(q),at.readPixels(0,0,1,1,at.RGBA,at.UNSIGNED_BYTE,ut);for(let O=1;O<=ie;O++){let Ge=performance.now();Ae(q+.02*O),at.readPixels(0,0,1,1,at.RGBA,at.UNSIGNED_BYTE,ut),ge=Math.min(ge,performance.now()-Ge)}return ge},Ee=(q,ie=n?23:30)=>Math.sqrt(ie/Math.max(q,1)),Fe=null;async function xe(q){let ie=0;for(let ge of q){if(C||N){a=r.dpr;return}a=1,p(),ie=Math.max(ie,Te(ge)),a=r.dpr,await new Promise(O=>setTimeout(O))}Fe={W:o,H:l,d:Ee(ie)}}function ot(q,ie){a=1,p();let ge=0;for(let O of q)ge=Math.max(ge,Te(O));return r.hint(Ee(ge,ie)),a=r.dpr,ge}let pe={get pace(){return{dpr:a,lite:r.lite,soft:n,steps:r.steps,mode:r.mode}},clock:ot,TL:At,view:T,canvas:i,onBoom:null,async loadFlight(){if(d)return;let q=new Wr,ie=I=>q.loadAsync(window.JOURNEY_FILES&&window.JOURNEY_FILES[I]||e+I),[ge,O,Ge,qe,st,_e]=await Promise.all(["earth-day.webp","earth-night.webp","earth-clouds.webp","nz-day.webp","nz-lights.webp","wellington.webp"].map(ie));for(let I of[ge,O,Ge,qe,st])I.anisotropy=8,I.minFilter=Rn;_e.minFilter=Wt,_e.generateMipmaps=!1,ge.wrapS=O.wrapS=Ge.wrapS=1e3,await xn();let gt=await Xd({wlg:_e}),$e=kd({day:ge,night:O,clouds:Ge,nz:qe,nzl:st}),Qe=Wd();await xn(),await Qe.bake(s),await xn(),gt.bake(s),await xn(),$e.bake(s),p();for(let I of[Qe,$e,gt,c])s.compileAsync?await s.compileAsync(I.scene,I.cam):s.compile(I.scene,I.cam);u=Qe,h=gt,d=$e,C||(await re([-8,-4.2,-2.2,-1,1,4,6.6,9,10.6,11.9,12.6,14,15.6,At.end+1]),await xe([-6,-3.4,6.6,8.3,13]))},fly(q,ie){return W=q,r.enter("flight"),!ie&&Fe&&Fe.W===o&&Fe.H===l?r.hint(Fe.d):n&&ot(ie?[15]:[-6,-3.4,6.6,8.3,13]),He(),p(),E=ie?At.cutB[1]+.05:At.start,L=1,C=!0,j=0,pe.start(),new Promise(ge=>{H=ge})},hurry(){C&&(L=4.5)},land(){if(E<At.end&&(E=At.end),C=!1,W=null,H){let q=H;H=null,q()}Ye()},start(){if(T.still){Ae(E);return}N||(N=!0,B=performance.now(),r.hush(B+500),K=requestAnimationFrame(Pt))},stop(){N=!1,cancelAnimationFrame(K)},draw:Ae,setParty(q){c.setParty(q),T.still&&Ae(E)},lap:q=>Su(q,At),frameAt(q,ie){T.roof=q,T.ground=ie,T.still&&Ae(E)},celebrate(){T.party=!0},tour:{open(q=0){G.lift=q,Object.assign(G,{...Ol.house,d:me(Ol.house.d),vx:0,vz:0,held:!1,bTo:1}),E<At.end&&(E=At.end),T.tour=G,j=0,r.enter("tour"),He(),t?(G.b=G.glow=1,Ae(E)):pe.start()},close(q){return te(!1),G.bTo=0,G.vx=G.vz=0,G.held=!1,t||q?(t||(j=24),G.b=0,T.tour=null,Ae(E),Promise.resolve()):new Promise(ie=>{G.closed=ie})},to(q,ie){te(!1);let ge=Ol[q],O={x:ge.x,z:ge.z,a:ge.a,d:me(ge.d)},Ge={x:G.x,z:G.z,a:G.a,d:G.d},qe=Math.hypot(Ge.x-O.x,Ge.z-O.z);return G.vx=G.vz=0,t||ie===0?(Object.assign(G,O),ie===0&&(G.b=G.glow=1),Ae(E),G.onMove&&G.onMove(),Promise.resolve(!0)):new Promise(st=>{G.trip={a:Ge,b:O,t:0,len:ie||Tt(1.3+qe/48,1.4,4),up:Tt(qe/260,0,.5),done:st}})},grab(q,ie){te(!1),G.held=c.ground(q,ie),G.vx=G.vz=0,G.when=performance.now()},drag(q,ie){if(!G.held)return;let[ge,O]=c.ground(q,ie),Ge=Tt(G.held[0]-ge,-30,30),qe=Tt(G.held[1]-O,-30,30),st=performance.now(),_e=Math.max(8,st-G.when)/1e3;G.when=st,G.x+=Ge,G.z+=qe,Ve();let gt=Math.min(1,_e*14);G.vx+=(Ge/_e-G.vx)*gt,G.vz+=(qe/_e-G.vz)*gt,t?(Ae(E),G.onMove&&G.onMove()):c.update(E,At,o/l,a,$(),T)},push(q,ie){te(!1),t?(G.x+=q*G.d*.15,G.z+=ie*G.d*.15,Ve(),Ae(E),G.onMove&&G.onMove()):(G.vx+=q*G.d*.7,G.vz+=ie*G.d*.7)},release(){performance.now()-G.when>90&&(G.vx=G.vz=0);let q=Math.hypot(G.vx,G.vz),ie=G.d*1.6;q>ie&&(G.vx*=ie/q,G.vz*=ie/q),G.held=!1},zoom(q){te(!1),G.d=Tt(G.d*q,...da.d),t&&(Ae(E),G.onMove&&G.onMove())},spots(){let q={};for(let ie in Bl){let[ge,O,Ge]=c.spot(Bl[ie]);q[ie]=[(ge+1)/2*o,(1-O)/2*l,Ge]}return q},ear(){let q=c.cam.position,[ie]=c.spot(Bl.house);return[Math.hypot(q.x,q.y-3,q.z),Tt(ie,-1,1)*.7]},onMove(q){G.onMove=q},get on(){return!!T.tour},get at(){return G}},get flying(){return C},get time(){return E}};return t||(j=24,p(),await xn(),await re([12,At.end+1])),pe}window.Journey={create:P_,TL:At};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
