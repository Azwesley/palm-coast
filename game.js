(()=>{var Ui=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new E);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new E);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],u=n[5],d=n[6],f=n[7],m=n[8],x=i[0],p=i[1],g=i[2],_=i[3],S=i[4],w=i[5],A=i[6],I=i[7],b=i[8];return r[0]=o*x+a*_+c*A,r[1]=o*p+a*S+c*I,r[2]=o*g+a*w+c*b,r[3]=l*x+h*_+u*A,r[4]=l*p+h*S+u*I,r[5]=l*g+h*w+u*b,r[6]=d*x+f*_+m*A,r[7]=d*p+f*S+m*I,r[8]=d*g+f*w+m*b,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new E);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let c=3,l=c,h,u=4,d;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=u;do d=u-h,r[d+i*o]+=r[d+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=u;do d=u-h,r[d+i*a]=d<=o?0:r[d+i*a]-r[d+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=N0,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,u;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do u=h-l,i[u+n*r]+=i[u+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let d=i[r+n*o]/i[r+n*r];l=h;do u=h-l,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*d;while(--l)}}while(--a);r=2;do{o=r-1;do{let d=i[r+n*o]/i[r+n*r];l=n;do u=n-l,i[u+n*o]=i[u+n*o]-i[u+n*r]*d;while(--l)}while(o--)}while(--r);r=2;do{let d=1/i[r+n*r];l=n;do u=n-l,i[u+n*r]=i[u+n*r]*d;while(--l)}while(r--);r=2;do{o=2;do{if(u=i[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,u=e*c,d=n*a,f=n*c,m=i*c,x=r*o,p=r*a,g=r*c,_=this.elements;return _[0]=1-(d+m),_[1]=h-g,_[2]=u+p,_[3]=h+g,_[4]=1-(l+m),_[5]=f-x,_[6]=u-p,_[7]=f+x,_[8]=1-(l+d),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},N0=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],E=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ui([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=F0,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=U0;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(_d),_d.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);var F0=new E,U0=new E,_d=new E,fn=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new E,this.upperBound=new E,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,wd),l=wd),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Md,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Md,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(u,d)),m=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(u,d));return!(m<0||f>m)}},wd=new E,Md=[new E,new E,new E,new E,new E,new E,new E,new E],ua=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},da=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},en=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new E),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=k0,i=z0;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new E);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,u=l*i+c*n-o*r,d=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+u*-c-d*-a,e.y=u*l+f*-a+d*-o-h*-c,e.z=d*l+f*-c+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let u=o*o,d=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*d-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,u=t.w,d,f,m,x,p;return f=i*c+r*l+o*h+a*u,f<0&&(f=-f,c=-c,l=-l,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),m=Math.sin(d),x=Math.sin((1-e)*d)/m,p=Math.sin(e*d)/m):(x=1-e,p=e),n.x=x*i+p*c,n.y=x*r+p*l,n.z=x*o+p*h,n.w=x*a+p*u,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(r*u+o*h-a*l),i.y+=d*(o*u+a*c-r*h),i.z+=d*(a*u+r*l-o*c),i.w+=d*(-r*c-o*l-a*h),i}},k0=new E,z0=new E,O0={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},At=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};At.idCounter=0;At.types=O0;var ae=class s{constructor(t){t===void 0&&(t={}),this.position=new E,this.quaternion=new en,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),n.vsub(t,i),e.conjugate(bd),bd.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new E),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new E),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},bd=new en,Jl=class s extends At{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:At.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new E;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new E;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new E,o=new E;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new E,u=-1,d=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let x=h.dot(o);x>d&&(d=x,u=m)}let f=[];for(let m=0;m<n.faces[u].length;m++){let x=n.vertices[n.faces[u][m]],p=new E;p.copy(x),r.vmult(p,p),i.vadd(p,p),f.push(p)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new E,h=new E,u=new E,d=new E,f=new E,m=new E,x=Number.MAX_VALUE,p=this;if(p.uniqueAxes)for(let g=0;g!==p.uniqueAxes.length;g++){n.vmult(p.uniqueAxes[g],l);let _=p.testSepAxis(l,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(l))}else{let g=a?a.length:p.faces.length;for(let _=0;_<g;_++){let S=a?a[_]:_;l.copy(p.faceNormals[S]),n.vmult(l,l);let w=p.testSepAxis(l,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(l))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){r.vmult(t.uniqueAxes[g],h);let _=p.testSepAxis(h,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(h))}else{let g=c?c.length:t.faces.length;for(let _=0;_<g;_++){let S=c?c[_]:_;h.copy(t.faceNormals[S]),r.vmult(h,h);let w=p.testSepAxis(h,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(h))}}for(let g=0;g!==p.uniqueEdges.length;g++){n.vmult(p.uniqueEdges[g],d);for(let _=0;_!==t.uniqueEdges.length;_++)if(r.vmult(t.uniqueEdges[_],f),d.cross(f,m),!m.almostZero()){m.normalize();let S=p.testSepAxis(m,t,e,n,i,r);if(S===!1)return!1;S<x&&(x=S,o.copy(m))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,Xl),s.project(e,t,r,o,Yl);let c=Xl[0],l=Xl[1],h=Yl[0],u=Yl[1];if(c<u||h<l)return!1;let d=c-u,f=h-l;return d<f?d:f}calculateLocalInertia(t,e){let n=new E,i=new E;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new E,l=new E,h=new E,u=new E,d=new E,f=new E,m=new E,x=new E,p=this,g=[],_=i,S=g,w=-1,A=Number.MAX_VALUE;for(let y=0;y<p.faces.length;y++){c.copy(p.faceNormals[y]),n.vmult(c,c);let T=c.dot(t);T<A&&(A=T,w=y)}if(w<0)return;let I=p.faces[w];I.connectedFaces=[];for(let y=0;y<p.faces.length;y++)for(let T=0;T<p.faces[y].length;T++)I.indexOf(p.faces[y][T])!==-1&&y!==w&&I.connectedFaces.indexOf(y)===-1&&I.connectedFaces.push(y);let b=I.length;for(let y=0;y<b;y++){let T=p.vertices[I[y]],D=p.vertices[I[(y+1)%b]];T.vsub(D,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[w]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(T),n.vmult(f,f),e.vadd(f,f);let P=I.connectedFaces[y];m.copy(this.faceNormals[P]);let N=this.getPlaneConstantOfFace(P);x.copy(m),n.vmult(x,x);let F=N-x.dot(e);for(this.clipFaceAgainstPlane(_,S,x,F);_.length;)_.shift();for(;S.length;)_.push(S.shift())}m.copy(this.faceNormals[w]);let M=this.getPlaneConstantOfFace(w);x.copy(m),n.vmult(x,x);let v=M-x.dot(e);for(let y=0;y<_.length;y++){let T=x.dot(_[y])+v;if(T<=r&&(console.log(`clamped: depth=${T} to minDist=${r}`),T=r),T<=o){let D=_[y];if(T<=1e-6){let P={point:D,normal:x,depth:T};a.push(P)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let u=new E;u.copy(l),e.push(u)}else{let u=new E;c.lerp(l,r/(r-o),u),e.push(u)}else if(o<0){let u=new E;c.lerp(l,r/(r-o),u),e.push(u),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new E);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,u,d=new E;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(l===void 0||m.x>l)&&(l=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(c===void 0||m.z<c)&&(c=m.z),(u===void 0||m.z>u)&&(u=m.z)}n.set(o,a,c),i.set(l,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new E);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new E;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new E;t.vsub(l,h);let u=c.dot(h),d=new E;o.vsub(l,d);let f=c.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=H0,c=0,l=0,h=G0,u=t.vertices;h.setZero(),ae.vectorToLocalFrame(n,i,e,a),ae.pointToLocalFrame(n,i,h,h);let d=h.dot(a);l=c=u[0].dot(a);for(let f=1;f<o;f++){let m=u[f].dot(a);m>c&&(c=m),m<l&&(l=m)}if(l-=d,c-=d,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},Xl=[],Yl=[],V0=new E,H0=new E,G0=new E,js=class s extends At{constructor(t){super({type:At.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=E,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new Jl({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new E),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)Fi.set(r[o][0],r[o][1],r[o][2]),e.vmult(Fi,Fi),t.vadd(Fi,Fi),n(Fi.x,Fi.y,Fi.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Yn[0].set(r.x,r.y,r.z),Yn[1].set(-r.x,r.y,r.z),Yn[2].set(-r.x,-r.y,r.z),Yn[3].set(-r.x,-r.y,-r.z),Yn[4].set(r.x,-r.y,-r.z),Yn[5].set(r.x,r.y,-r.z),Yn[6].set(-r.x,r.y,-r.z),Yn[7].set(r.x,-r.y,r.z);let o=Yn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Yn[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,u=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),u>i.z&&(i.z=u),l<n.x&&(n.x=l),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Fi=new E,Yn=[new E,new E,new E,new E,new E,new E,new E,new E],ch={DYNAMIC:1,STATIC:2,KINEMATIC:4},lh={AWAKE:0,SLEEPY:1,SLEEPING:2},Xt=class s extends da{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new E,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new E,this.force=new E;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new en,this.initQuaternion=new en,this.previousQuaternion=new en,this.interpolatedQuaternion=new en,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new E,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new Ui,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new Ui,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new E(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new E(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new fn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new E),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new E),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new E,r=new en;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=W0,o=q0,a=this.quaternion,c=this.aabb,l=X0;for(let h=0;h!==i;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=Y0,i=j0;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=$0;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;let n=K0,i=J0;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=Q0;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=tm;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;let n=em,i=nm;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=im;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),js.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new E;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;let m=u.elements,x=this.angularFactor,p=c.x*x.x,g=c.y*x.y,_=c.z*x.z;r.x+=t*(m[0]*p+m[1]*g+m[2]*_),r.y+=t*(m[3]*p+m[4]*g+m[5]*_),r.z+=t*(m[6]*p+m[7]*g+m[8]*_),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Xt.idCounter=0;Xt.COLLIDE_EVENT_NAME="collide";Xt.DYNAMIC=ch.DYNAMIC;Xt.STATIC=ch.STATIC;Xt.KINEMATIC=ch.KINEMATIC;Xt.AWAKE=lh.AWAKE;Xt.SLEEPY=lh.SLEEPY;Xt.SLEEPING=lh.SLEEPING;Xt.wakeupEvent={type:"wakeup"};Xt.sleepyEvent={type:"sleepy"};Xt.sleepEvent={type:"sleep"};var W0=new E,q0=new en,X0=new fn,Y0=new Ui,j0=new Ui,Z0=new Ui,$0=new E,K0=new E,J0=new E,Q0=new E,tm=new E,em=new E,nm=new E,im=new E,fa=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Xt.STATIC)!==0||t.sleepState===Xt.SLEEPING)&&((e.type&Xt.STATIC)!==0||e.sleepState===Xt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=sm;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=rm,i=om,r=am,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new E;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},sm=new E;new E;new en;new E;var rm={keys:[]},om=[],am=[];new E;var iw=new E;new E;var Ql=class extends fa{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Zs=class{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},Nd,Fd,Ud,kd,zd,Od,Vd,hh={CLOSEST:1,ANY:2,ALL:4};Nd=At.types.SPHERE;Fd=At.types.PLANE;Ud=At.types.BOX;kd=At.types.CYLINDER;zd=At.types.CONVEXPOLYHEDRON;Od=At.types.HEIGHTFIELD;Vd=At.types.TRIMESH;var wn=class s{get[Nd](){return this._intersectSphere}get[Fd](){return this._intersectPlane}get[Ud](){return this._intersectBox}get[kd](){return this._intersectConvex}get[zd](){return this._intersectConvex}get[Od](){return this._intersectHeightfield}get[Vd](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new E),e===void 0&&(e=new E),this.from=t.clone(),this.to=e.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new Zs,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new Zs,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Sd),jl.length=0,t.broadphase.aabbQuery(t,Sd,jl),this.intersectBodies(jl),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=cm,r=lm;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(Am(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new E(0,0,1);e.vmult(l,l);let h=new E;o.vsub(n,h);let u=h.dot(l);a.vsub(n,h);let d=h.dot(l);if(u*d>0||o.distanceTo(a)<u)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let m=new E,x=new E,p=new E;o.vsub(n,m);let g=-l.dot(m)/f;c.scale(g,x),o.vadd(x,p),this.reportIntersection(l,p,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=hm;o.from.copy(this.from),o.to.copy(this.to),ae.pointToLocalFrame(n,e,o.from,o.from),ae.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=um,c,l,h,u;c=l=0,h=u=t.data.length-1;let d=new fn;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=c;f<h;f++)for(let m=l;m<u;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),ae.pointToWorldFrame(n,e,t.pillarOffset,oa),this._intersectConvex(t.pillarConvex,e,oa,i,r,Ad),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),ae.pointToWorldFrame(n,e,t.pillarOffset,oa),this._intersectConvex(t.pillarConvex,e,oa,i,r,Ad)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,d=h**2-4*l*u,f=dm,m=fm;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1);else{let x=(-h-Math.sqrt(d))/(2*l),p=(-h+Math.sqrt(d))/(2*l);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(o.lerp(a,p,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=pm,c=Td,l=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,m=this.from,x=this.to,p=m.distanceTo(x),g=l?l.length:h.length,_=this.result;for(let S=0;!_.shouldStop&&S<g;S++){let w=l?l[S]:S,A=h[w],I=d[w],b=e,M=n;c.copy(u[A[0]]),b.vmult(c,c),c.vadd(M,c),c.vsub(m,c),b.vmult(I,a);let v=f.dot(a);if(Math.abs(v)<this.precision)continue;let y=a.dot(c)/v;if(!(y<0)){f.scale(y,an),an.vadd(m,an),Nn.copy(u[A[0]]),b.vmult(Nn,Nn),M.vadd(Nn,Nn);for(let T=1;!_.shouldStop&&T<A.length-1;T++){jn.copy(u[A[T]]),Zn.copy(u[A[T+1]]),b.vmult(jn,jn),b.vmult(Zn,Zn),M.vadd(jn,jn),M.vadd(Zn,Zn);let D=an.distanceTo(m);!(s.pointInTriangle(an,Nn,jn,Zn)||s.pointInTriangle(an,jn,Nn,Zn))||D>p||this.reportIntersection(a,an,r,i,w)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=xm,c=bm,l=Sm,h=Td,u=vm,d=ym,f=_m,m=Mm,x=wm,p=t.indices;t.vertices;let g=this.from,_=this.to,S=this.direction;l.position.copy(n),l.quaternion.copy(e),ae.vectorToLocalFrame(n,e,S,u),ae.pointToLocalFrame(n,e,g,d),ae.pointToLocalFrame(n,e,_,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let w=d.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let A=0,I=c.length;!this.result.shouldStop&&A!==I;A++){let b=c[A];t.getNormal(b,a),t.getVertex(p[b*3],Nn),Nn.vsub(d,h);let M=u.dot(a),v=a.dot(h)/M;if(v<0)continue;u.scale(v,an),an.vadd(d,an),t.getVertex(p[b*3+1],jn),t.getVertex(p[b*3+2],Zn);let y=an.distanceSquared(d);!(s.pointInTriangle(an,jn,Nn,Zn)||s.pointInTriangle(an,Nn,jn,Zn))||y>w||(ae.vectorToWorldFrame(e,a,x),ae.pointToWorldFrame(n,e,an,m),this.reportIntersection(x,m,r,i,b))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,us),n.vsub(e,qr),t.vsub(e,Zl);let r=us.dot(us),o=us.dot(qr),a=us.dot(Zl),c=qr.dot(qr),l=qr.dot(Zl),h,u;return(h=c*a-o*l)>=0&&(u=r*l-o*a)>=0&&h+u<r*c-o*o}};wn.CLOSEST=hh.CLOSEST;wn.ANY=hh.ANY;wn.ALL=hh.ALL;var Sd=new fn,jl=[],qr=new E,Zl=new E,cm=new E,lm=new en,an=new E,Nn=new E,jn=new E,Zn=new E;new E;new Zs;var Ad={faceList:[0]},oa=new E,hm=new wn,um=[],dm=new E,fm=new E,pm=new E,mm=new E,gm=new E,Td=new E,xm=new E,vm=new E,ym=new E,_m=new E,wm=new E,Mm=new E;new fn;var bm=[],Sm=new ae,us=new E,aa=new E;function Am(s,t,e){e.vsub(s,us);let n=us.dot(t);return t.scale(n,aa),aa.vadd(s,aa),e.distanceTo(aa)}var pa=class s extends fa{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,c=i+o;return r-a<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let l=i[a];for(c=a+1;c<r;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!s.checkBounds(l,h,o))break;this.intersectionTest(l,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let m=a[f],x=m.position.x;t+=x,e+=x*x;let p=m.position.y;n+=p,i+=p*p;let g=m.position.z;r+=g,o+=g*g}let h=e-t*t*l,u=i-n*n*l,d=o-r*r*l;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}},ma=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},th=class s{constructor(t,e,n){n===void 0&&(n={}),n=ma.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};th.idCounter=0;var ga=class{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Zr=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new ga,this.jacobianElementB=new ga,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,Ed),a.scale(h,Cd),n.invInertiaWorldSolve.vmult(o,Rd),i.invInertiaWorldSolve.vmult(c,Id),t.multiplyVectors(Ed,Rd)+e.multiplyVectors(Cd,Id)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,ca),l+=ca.dot(t.rotational),c.vmult(e.rotational,ca),l+=ca.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=Tm;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Zr.idCounter=0;var Ed=new E,Cd=new E,Rd=new E,Id=new E,ca=new E,Tm=new E,eh=class extends Zr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=Em,l=Cm,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=Rm,x=this.jacobianElementA,p=this.jacobianElementB,g=this.ni;o.cross(g,c),a.cross(g,l),g.negate(x.spatial),c.negate(x.rotational),p.spatial.copy(g),p.rotational.copy(l),m.copy(r.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let _=g.dot(m),S=this.restitution+1,w=S*d.dot(g)-S*h.dot(g)+f.dot(l)-u.dot(c),A=this.computeGiMf();return-_*e-w*n-t*A}getImpactVelocityAlongNormal(){let t=Im,e=Pm,n=Lm,i=Bm,r=Dm;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},Em=new E,Cm=new E,Rm=new E,Im=new E,Pm=new E,Lm=new E,Bm=new E,Dm=new E;var sw=new E,rw=new E;var ow=new E,aw=new E;new E;new E;var cw=new E,lw=new E;var hw=new E,uw=new E,xa=class extends Zr{constructor(t,e,n){super(t,e,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=Nm,o=Fm,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},Nm=new E,Fm=new E,va=class s{constructor(t,e,n){n=ma.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};va.idCounter=0;var ya=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ya.idCounter=0;var dw=new E,fw=new E,pw=new E,mw=new E,gw=new E,xw=new E,vw=new E,yw=new E,_w=new E,ww=new E,Mw=new E;var bw=new E,Sw=new E;new E;new E;new E;var Aw=new E,Tw=new E,Ew=new E;new wn;new E;var Cw=new E,Rw=new E,Iw=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],Pw=new E;var Lw=new E,Bw=new E,Dw=new E;var Nw=new E,Fw=new E,Uw=new E,kw=new E;var zw=new E,Ow=new E,Vw=new E;var _a=class extends At{constructor(t){if(super({type:At.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new E);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let c=o[a];n[c]=t[c]-r,i[c]=t[c]+r}}};var Hw=new E,Gw=new E;var Ww=new E,qw=new E,Xw=new E,Yw=new E,jw=new E,Zw=new E,$w=new E;var Kw=new E;var Jw=new E,Qw=new E,tM=new E,eM=new E,nM=new E,iM=new E,sM=new E,rM=new E,oM=new E;var aM=new E,cM=new fn;var lM=new E,hM=new fn,uM=new E,dM=new E,fM=new E,pM=new E,mM=new E,gM=new E,xM=new E,vM=new fn,yM=new E,_M=new ae,wM=new fn,nh=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},ih=class extends nh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,u,d,f,m,x,p;if(a!==0)for(let w=0;w!==l;w++)c[w].updateSolveMassProperties();let g=km,_=zm,S=Um;g.length=a,_.length=a,S.length=a;for(let w=0;w!==a;w++){let A=o[w];S[w]=0,_[w]=A.computeB(h),g[w]=1/A.computeC()}if(a!==0){for(let I=0;I!==l;I++){let b=c[I],M=b.vlambda,v=b.wlambda;M.set(0,0,0),v.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let I=0;I!==a;I++){let b=o[I];u=_[I],d=g[I],p=S[I],x=b.computeGWlambda(),f=d*(u-x-b.eps*p),p+f<b.minForce?f=b.minForce-p:p+f>b.maxForce&&(f=b.maxForce-p),S[I]+=f,m+=f>0?f:-f,b.addToWlambda(f)}if(m*m<r)break}for(let I=0;I!==l;I++){let b=c[I],M=b.velocity,v=b.angularVelocity;b.vlambda.vmul(b.linearFactor,b.vlambda),M.vadd(b.vlambda,M),b.wlambda.vmul(b.angularFactor,b.wlambda),v.vadd(b.wlambda,v)}let w=o.length,A=1/h;for(;w--;)o[w].multiplier=S[w]*A}return n}},Um=[],km=[],zm=[];var MM=Xt.STATIC;var sh=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},rh=class extends sh{constructor(){super(...arguments),this.type=E}constructObject(){return new E}},ye={sphereSphere:At.types.SPHERE,spherePlane:At.types.SPHERE|At.types.PLANE,boxBox:At.types.BOX|At.types.BOX,sphereBox:At.types.SPHERE|At.types.BOX,planeBox:At.types.PLANE|At.types.BOX,convexConvex:At.types.CONVEXPOLYHEDRON,sphereConvex:At.types.SPHERE|At.types.CONVEXPOLYHEDRON,planeConvex:At.types.PLANE|At.types.CONVEXPOLYHEDRON,boxConvex:At.types.BOX|At.types.CONVEXPOLYHEDRON,sphereHeightfield:At.types.SPHERE|At.types.HEIGHTFIELD,boxHeightfield:At.types.BOX|At.types.HEIGHTFIELD,convexHeightfield:At.types.CONVEXPOLYHEDRON|At.types.HEIGHTFIELD,sphereParticle:At.types.PARTICLE|At.types.SPHERE,planeParticle:At.types.PLANE|At.types.PARTICLE,boxParticle:At.types.BOX|At.types.PARTICLE,convexParticle:At.types.PARTICLE|At.types.CONVEXPOLYHEDRON,cylinderCylinder:At.types.CYLINDER,sphereCylinder:At.types.SPHERE|At.types.CYLINDER,planeCylinder:At.types.PLANE|At.types.CYLINDER,boxCylinder:At.types.BOX|At.types.CYLINDER,convexCylinder:At.types.CONVEXPOLYHEDRON|At.types.CYLINDER,heightfieldCylinder:At.types.HEIGHTFIELD|At.types.CYLINDER,particleCylinder:At.types.PARTICLE|At.types.CYLINDER,sphereTrimesh:At.types.SPHERE|At.types.TRIMESH,planeTrimesh:At.types.PLANE|At.types.TRIMESH},oh=class{get[ye.sphereSphere](){return this.sphereSphere}get[ye.spherePlane](){return this.spherePlane}get[ye.boxBox](){return this.boxBox}get[ye.sphereBox](){return this.sphereBox}get[ye.planeBox](){return this.planeBox}get[ye.convexConvex](){return this.convexConvex}get[ye.sphereConvex](){return this.sphereConvex}get[ye.planeConvex](){return this.planeConvex}get[ye.boxConvex](){return this.boxConvex}get[ye.sphereHeightfield](){return this.sphereHeightfield}get[ye.boxHeightfield](){return this.boxHeightfield}get[ye.convexHeightfield](){return this.convexHeightfield}get[ye.sphereParticle](){return this.sphereParticle}get[ye.planeParticle](){return this.planeParticle}get[ye.boxParticle](){return this.boxParticle}get[ye.convexParticle](){return this.convexParticle}get[ye.cylinderCylinder](){return this.convexConvex}get[ye.sphereCylinder](){return this.sphereConvex}get[ye.planeCylinder](){return this.planeConvex}get[ye.boxCylinder](){return this.boxConvex}get[ye.convexCylinder](){return this.convexConvex}get[ye.heightfieldCylinder](){return this.heightfieldCylinder}get[ye.particleCylinder](){return this.particleCylinder}get[ye.sphereTrimesh](){return this.sphereTrimesh}get[ye.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new rh,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new eh(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(l=h.friction*u.friction),l>0){let d=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,x=m.length?m.pop():new xa(n,i,d*f),p=m.length?m.pop():new xa(n,i,d*f);return x.bi=p.bi=n,x.bj=p.bj=i,x.minForce=p.minForce=-d*f,x.maxForce=p.maxForce=d*f,x.ri.copy(t.ri),x.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(x.t,p.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),p.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),x.enabled=p.enabled=t.enabled,e.push(x,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];hs.setZero(),Xs.setZero(),Ys.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(hs.vadd(e.ni,hs),Xs.vadd(e.ri,Xs),Ys.vadd(e.rj,Ys)):(hs.vsub(e.ni,hs),Xs.vadd(e.rj,Xs),Ys.vadd(e.ri,Ys));let o=1/t;Xs.scale(o,n.ri),Ys.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),hs.normalize(),hs.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=Hm,l=Gm,h=Om,u=Vm;for(let d=0,f=t.length;d!==f;d++){let m=t[d],x=e[d],p=null;m.material&&x.material&&(p=n.getContactMaterial(m.material,x.material)||null);let g=m.type&Xt.KINEMATIC&&x.type&Xt.STATIC||m.type&Xt.STATIC&&x.type&Xt.KINEMATIC||m.type&Xt.KINEMATIC&&x.type&Xt.KINEMATIC;for(let _=0;_<m.shapes.length;_++){m.quaternion.mult(m.shapeOrientations[_],c),m.quaternion.vmult(m.shapeOffsets[_],h),h.vadd(m.position,h);let S=m.shapes[_];for(let w=0;w<x.shapes.length;w++){x.quaternion.mult(x.shapeOrientations[w],l),x.quaternion.vmult(x.shapeOffsets[w],u),u.vadd(x.position,u);let A=x.shapes[w];if(!(S.collisionFilterMask&A.collisionFilterGroup&&A.collisionFilterMask&S.collisionFilterGroup)||h.distanceTo(u)>S.boundingSphereRadius+A.boundingSphereRadius)continue;let I=null;S.material&&A.material&&(I=n.getContactMaterial(S.material,A.material)||null),this.currentContactMaterial=I||p||n.defaultContactMaterial;let b=S.type|A.type,M=this[b];if(M){let v=!1;S.type<A.type?v=M.call(this,S,A,h,u,c,l,m,x,S,A,g):v=M.call(this,A,S,u,h,l,c,x,m,S,A,g),v&&g&&(n.shapeOverlapKeeper.set(S.id,A.id),n.bodyOverlapKeeper.set(m.id,x.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(c.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,u){let d=this.createContactEquation(a,c,t,e,l,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,la),d.ni.scale(d.ni.dot(la),Pd),la.vsub(Pd,d.rj),-la.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,m=d.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(c.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}sphereBox(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool,f=mg;n.vsub(i,ha),e.getSideNormals(f,o);let m=t.radius,x=!1,p=xg,g=vg,_=yg,S=null,w=0,A=0,I=0,b=null;for(let B=0,q=f.length;B!==q&&x===!1;B++){let k=dg;k.copy(f[B]);let J=k.length();k.normalize();let ot=ha.dot(k);if(ot<J+m&&ot>0){let ut=fg,st=pg;ut.copy(f[(B+1)%3]),st.copy(f[(B+2)%3]);let Ft=ut.length(),et=st.length();ut.normalize(),st.normalize();let lt=ha.dot(ut),_t=ha.dot(st);if(lt<Ft&&lt>-Ft&&_t<et&&_t>-et){let dt=Math.abs(ot-J-m);if((b===null||dt<b)&&(b=dt,A=lt,I=_t,S=J,p.copy(k),g.copy(ut),_.copy(st),w++,u))return!0}}}if(w){x=!0;let B=this.createContactEquation(a,c,t,e,l,h);p.scale(-m,B.ri),B.ni.copy(p),B.ni.negate(B.ni),p.scale(S,p),g.scale(A,g),p.vadd(g,p),_.scale(I,_),p.vadd(_,B.rj),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.vadd(i,B.rj),B.rj.vsub(c.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}let M=d.get(),v=gg;for(let B=0;B!==2&&!x;B++)for(let q=0;q!==2&&!x;q++)for(let k=0;k!==2&&!x;k++)if(M.set(0,0,0),B?M.vadd(f[0],M):M.vsub(f[0],M),q?M.vadd(f[1],M):M.vsub(f[1],M),k?M.vadd(f[2],M):M.vsub(f[2],M),i.vadd(M,v),v.vsub(n,v),v.lengthSquared()<m*m){if(u)return!0;x=!0;let J=this.createContactEquation(a,c,t,e,l,h);J.ri.copy(v),J.ri.normalize(),J.ni.copy(J.ri),J.ri.scale(m,J.ri),J.rj.copy(M),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(c.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}d.release(M),M=null;let y=d.get(),T=d.get(),D=d.get(),P=d.get(),N=d.get(),F=f.length;for(let B=0;B!==F&&!x;B++)for(let q=0;q!==F&&!x;q++)if(B%3!==q%3){f[q].cross(f[B],y),y.normalize(),f[B].vadd(f[q],T),D.copy(n),D.vsub(T,D),D.vsub(i,D);let k=D.dot(y);y.scale(k,P);let J=0;for(;J===B%3||J===q%3;)J++;N.copy(n),N.vsub(P,N),N.vsub(T,N),N.vsub(i,N);let ot=Math.abs(k),ut=N.length();if(ot<f[J].length()&&ut<m){if(u)return!0;x=!0;let st=this.createContactEquation(a,c,t,e,l,h);T.vadd(P,st.rj),st.rj.copy(st.rj),N.negate(st.ni),st.ni.normalize(),st.ri.copy(st.rj),st.ri.vadd(i,st.ri),st.ri.vsub(n,st.ri),st.ri.normalize(),st.ri.scale(m,st.ri),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),st.rj.vadd(i,st.rj),st.rj.vsub(c.position,st.rj),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult)}}d.release(y,T,D,P,N)}planeBox(t,e,n,i,r,o,a,c,l,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}convexConvex(t,e,n,i,r,o,a,c,l,h,u,d,f){let m=Dg;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,m,d,f)){let x=[],p=Ng;t.clipAgainstHull(n,r,e,i,o,m,-100,100,x);let g=0;for(let _=0;_!==x.length;_++){if(u)return!0;let S=this.createContactEquation(a,c,t,e,l,h),w=S.ri,A=S.rj;m.negate(S.ni),x[_].normal.negate(p),p.scale(x[_].depth,p),x[_].point.vadd(p,w),A.copy(x[_].point),w.vsub(n,w),A.vsub(i,A),w.vadd(n,w),w.vsub(a.position,w),A.vadd(i,A),A.vsub(c.position,A),this.result.push(S),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(S,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool;n.vsub(i,_g);let f=e.faceNormals,m=e.faces,x=e.vertices,p=t.radius,g=!1;for(let _=0;_!==x.length;_++){let S=x[_],w=Sg;o.vmult(S,w),i.vadd(w,w);let A=bg;if(w.vsub(n,A),A.lengthSquared()<p*p){if(u)return!0;g=!0;let I=this.createContactEquation(a,c,t,e,l,h);I.ri.copy(A),I.ri.normalize(),I.ni.copy(I.ri),I.ri.scale(p,I.ri),w.vsub(i,I.rj),I.ri.vadd(n,I.ri),I.ri.vsub(a.position,I.ri),I.rj.vadd(i,I.rj),I.rj.vsub(c.position,I.rj),this.result.push(I),this.createFrictionEquationsFromContact(I,this.frictionResult);return}}for(let _=0,S=m.length;_!==S&&g===!1;_++){let w=f[_],A=m[_],I=Ag;o.vmult(w,I);let b=Tg;o.vmult(x[A[0]],b),b.vadd(i,b);let M=Eg;I.scale(-p,M),n.vadd(M,M);let v=Cg;M.vsub(b,v);let y=v.dot(I),T=Rg;if(n.vsub(b,T),y<0&&T.dot(I)>0){let D=[];for(let P=0,N=A.length;P!==N;P++){let F=d.get();o.vmult(x[A[P]],F),i.vadd(F,F),D.push(F)}if(ug(D,I,n)){if(u)return!0;g=!0;let P=this.createContactEquation(a,c,t,e,l,h);I.scale(-p,P.ri),I.negate(P.ni);let N=d.get();I.scale(-y,N);let F=d.get();I.scale(-p,F),n.vsub(i,P.rj),P.rj.vadd(F,P.rj),P.rj.vadd(N,P.rj),P.rj.vadd(i,P.rj),P.rj.vsub(c.position,P.rj),P.ri.vadd(n,P.ri),P.ri.vsub(a.position,P.ri),d.release(N),d.release(F),this.result.push(P),this.createFrictionEquationsFromContact(P,this.frictionResult);for(let B=0,q=D.length;B!==q;B++)d.release(D[B]);return}else for(let P=0;P!==A.length;P++){let N=d.get(),F=d.get();o.vmult(x[A[(P+1)%A.length]],N),o.vmult(x[A[(P+2)%A.length]],F),i.vadd(N,N),i.vadd(F,F);let B=wg;F.vsub(N,B);let q=Mg;B.unit(q);let k=d.get(),J=d.get();n.vsub(N,J);let ot=J.dot(q);q.scale(ot,k),k.vadd(N,k);let ut=d.get();if(k.vsub(n,ut),ot>0&&ot*ot<B.lengthSquared()&&ut.lengthSquared()<p*p){if(u)return!0;let st=this.createContactEquation(a,c,t,e,l,h);k.vsub(i,st.rj),k.vsub(n,st.ni),st.ni.normalize(),st.ni.scale(p,st.ri),st.rj.vadd(i,st.rj),st.rj.vsub(c.position,st.rj),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult);for(let Ft=0,et=D.length;Ft!==et;Ft++)d.release(D[Ft]);d.release(N),d.release(F),d.release(k),d.release(ut),d.release(J);return}d.release(N),d.release(F),d.release(k),d.release(ut),d.release(J)}for(let P=0,N=D.length;P!==N;P++)d.release(D[P])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,u){let d=Ig,f=Pg;f.set(0,0,1),r.vmult(f,f);let m=0,x=Lg;for(let p=0;p!==e.vertices.length;p++)if(d.copy(e.vertices[p]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,x),f.dot(x)<=0){if(u)return!0;let _=this.createContactEquation(a,c,t,e,l,h),S=Bg;f.scale(f.dot(x),S),d.vsub(S,S),S.vsub(n,_.ri),_.ni.copy(f),d.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(c.position,_.rj),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=t.radius,m=e.elementSize,x=Yg,p=Xg;ae.pointToLocalFrame(i,o,n,p);let g=Math.floor((p.x-f)/m)-1,_=Math.ceil((p.x+f)/m)+1,S=Math.floor((p.y-f)/m)-1,w=Math.ceil((p.y+f)/m)+1;if(_<0||w<0||g>d.length||S>d[0].length)return;g<0&&(g=0),_<0&&(_=0),S<0&&(S=0),w<0&&(w=0),g>=d.length&&(g=d.length-1),_>=d.length&&(_=d.length-1),w>=d[0].length&&(w=d[0].length-1),S>=d[0].length&&(S=d[0].length-1);let A=[];e.getRectMinMax(g,S,_,w,A);let I=A[0],b=A[1];if(p.z-f>b||p.z+f<I)return;let M=this.result;for(let v=g;v<_;v++)for(let y=S;y<w;y++){let T=M.length,D=!1;if(e.getConvexTrianglePillar(v,y,!1),ae.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&D||(e.getConvexTrianglePillar(v,y,!0),ae.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&D))return!0;if(M.length-T>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=e.elementSize,m=t.boundingSphereRadius,x=Wg,p=qg,g=Gg;ae.pointToLocalFrame(i,o,n,g);let _=Math.floor((g.x-m)/f)-1,S=Math.ceil((g.x+m)/f)+1,w=Math.floor((g.y-m)/f)-1,A=Math.ceil((g.y+m)/f)+1;if(S<0||A<0||_>d.length||w>d[0].length)return;_<0&&(_=0),S<0&&(S=0),w<0&&(w=0),A<0&&(A=0),_>=d.length&&(_=d.length-1),S>=d.length&&(S=d.length-1),A>=d[0].length&&(A=d[0].length-1),w>=d[0].length&&(w=d[0].length-1);let I=[];e.getRectMinMax(_,w,S,A,I);let b=I[0],M=I[1];if(!(g.z-m>M||g.z+m<b))for(let v=_;v<S;v++)for(let y=w;y<A;y++){let T=!1;if(e.getConvexTrianglePillar(v,y,!1),ae.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(T=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,p,null)),u&&T||(e.getConvexTrianglePillar(v,y,!0),ae.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(T=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,p,null)),u&&T))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,u){let d=zg;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let m=this.createContactEquation(c,a,e,t,l,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,u){let d=Fg;d.set(0,0,1),a.quaternion.vmult(d,d);let f=Ug;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let x=this.createContactEquation(c,a,e,t,l,h);x.ni.copy(d),x.ni.negate(x.ni),x.ri.set(0,0,0);let p=kg;d.scale(d.dot(i),p),i.vsub(p,p),x.rj.copy(p),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexParticle(t,e,n,i,r,o,a,c,l,h,u){let d=-1,f=Vg,m=Hg,x=null,p=Og;if(p.copy(i),p.vsub(n,p),r.conjugate(Ld),Ld.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let g=0,_=t.faces.length;g!==_;g++){let S=[t.worldVertices[t.faces[g][0]]],w=t.worldFaceNormals[g];i.vsub(S[0],Bd);let A=-w.dot(Bd);if(x===null||Math.abs(A)<Math.abs(x)){if(u)return!0;x=A,d=g,f.copy(w)}}if(d!==-1){let g=this.createContactEquation(c,a,e,t,l,h);f.scale(x,m),m.vadd(i,m),m.vsub(n,m),g.rj.copy(m),f.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,S=g.rj;_.vadd(i,_),_.vsub(c.position,_),S.vadd(n,S),S.vsub(a.position,S),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,u)}particleCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,u)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=Km,f=Jm,m=Qm,x=tg,p=eg,g=ng,_=og,S=$m,w=jm,A=ag;ae.pointToLocalFrame(i,o,n,p);let I=t.radius;_.lowerBound.set(p.x-I,p.y-I,p.z-I),_.upperBound.set(p.x+I,p.y+I,p.z+I),e.getTrianglesInAABB(_,A);let b=Zm,M=t.radius*t.radius;for(let P=0;P<A.length;P++)for(let N=0;N<3;N++)if(e.getVertex(e.indices[A[P]*3+N],b),b.vsub(p,w),w.lengthSquared()<=M){if(S.copy(b),ae.pointToWorldFrame(i,o,S,b),b.vsub(n,w),u)return!0;let F=this.createContactEquation(a,c,t,e,l,h);F.ni.copy(w),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.copy(b),F.rj.vsub(c.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let P=0;P<A.length;P++)for(let N=0;N<3;N++){e.getVertex(e.indices[A[P]*3+N],d),e.getVertex(e.indices[A[P]*3+(N+1)%3],f),f.vsub(d,m),p.vsub(f,g);let F=g.dot(m);p.vsub(d,g);let B=g.dot(m);if(B>0&&F<0&&(p.vsub(d,g),x.copy(m),x.normalize(),B=g.dot(x),x.scale(B,g),g.vadd(d,g),g.distanceTo(p)<t.radius)){if(u)return!0;let k=this.createContactEquation(a,c,t,e,l,h);g.vsub(p,k.ni),k.ni.normalize(),k.ni.scale(t.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),ae.pointToWorldFrame(i,o,g,g),g.vsub(c.position,k.rj),ae.vectorToWorldFrame(o,k.ni,k.ni),ae.vectorToWorldFrame(o,k.ri,k.ri),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}}let v=ig,y=sg,T=rg,D=Ym;for(let P=0,N=A.length;P!==N;P++){e.getTriangleVertices(A[P],v,y,T),e.getNormal(A[P],D),p.vsub(v,g);let F=g.dot(D);if(D.scale(F,g),p.vsub(g,g),F=g.distanceTo(p),wn.pointInTriangle(g,v,y,T)&&F<t.radius){if(u)return!0;let B=this.createContactEquation(a,c,t,e,l,h);g.vsub(p,B.ni),B.ni.normalize(),B.ni.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),ae.pointToWorldFrame(i,o,g,g),g.vsub(c.position,B.rj),ae.vectorToWorldFrame(o,B.ni,B.ni),ae.vectorToWorldFrame(o,B.ri,B.ri),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}}A.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=new E,f=Wm;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let x=new E;x.copy(d),ae.pointToWorldFrame(i,o,x,d);let p=qm;if(d.vsub(n,p),f.dot(p)<=0){if(u)return!0;let _=this.createContactEquation(a,c,t,e,l,h);_.ni.copy(f);let S=Xm;f.scale(p.dot(f),S),d.vsub(S,S),_.ri.copy(S),_.ri.vsub(a.position,_.ri),_.rj.copy(d),_.rj.vsub(c.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},hs=new E,Xs=new E,Ys=new E,Om=new E,Vm=new E,Hm=new en,Gm=new en,Wm=new E,qm=new E,Xm=new E,Ym=new E,jm=new E;new E;var Zm=new E,$m=new E,Km=new E,Jm=new E,Qm=new E,tg=new E,eg=new E,ng=new E,ig=new E,sg=new E,rg=new E,og=new fn,ag=[],la=new E,Pd=new E,cg=new E,lg=new E,hg=new E;function ug(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=cg;s[(r+1)%i].vsub(o,a);let c=lg;a.cross(t,c);let l=hg;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var ha=new E,dg=new E,fg=new E,pg=new E,mg=[new E,new E,new E,new E,new E,new E],gg=new E,xg=new E,vg=new E,yg=new E,_g=new E,wg=new E,Mg=new E,bg=new E,Sg=new E,Ag=new E,Tg=new E,Eg=new E,Cg=new E,Rg=new E;new E;new E;var Ig=new E,Pg=new E,Lg=new E,Bg=new E,Dg=new E,Ng=new E,Fg=new E,Ug=new E,kg=new E,zg=new E,Ld=new en,Og=new E;new E;var Vg=new E,Bd=new E,Hg=new E,Gg=new E,Wg=new E,qg=[0],Xg=new E,Yg=new E,wa=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||Dd(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||Dd(e,h)}}};function Dd(s,t){s.push((t&4294901760)>>16,t&65535)}var $l=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,ah=class{constructor(){this.data={keys:[]}}get(t,e){let n=$l(t,e);return this.data[n]}set(t,e,n){let i=$l(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=$l(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Ma=class extends da{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Ql,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new ih,this.constraints=[],this.narrowphase=new oh(this),this.collisionMatrix=new ua,this.collisionMatrixPrevious=new ua,this.bodyOverlapKeeper=new wa,this.shapeOverlapKeeper=new wa,this.contactmaterials=[],this.contactMaterialTable=new ah,this.defaultMaterial=new ya("default"),this.defaultContactMaterial=new va(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Zs?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=wn.ALL,n.from=t,n.to=e,n.callback=i,Kl.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=wn.ANY,n.from=t,n.to=e,n.result=i,Kl.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=wn.CLOSEST,n.from=t,n.to=e,n.result=i,Kl.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Xt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Be.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Be.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Be.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=Jg,i=Qg,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,u=Xt.DYNAMIC,d=-1/0,f=this.constraints,m=Kg;c.length();let x=c.x,p=c.y,g=c.z,_=0;for(l&&(d=Be.now()),_=0;_!==r;_++){let P=o[_];if(P.type===u){let N=P.force,F=P.mass;N.x+=F*x,N.y+=F*p,N.z+=F*g}}for(let P=0,N=this.subsystems.length;P!==N;P++)this.subsystems[P].update();l&&(d=Be.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Be.now()-d);let S=f.length;for(_=0;_!==S;_++){let P=f[_];if(!P.collideConnected)for(let N=n.length-1;N>=0;N-=1)(P.bodyA===n[N]&&P.bodyB===i[N]||P.bodyB===n[N]&&P.bodyA===i[N])&&(n.splice(N,1),i.splice(N,1))}this.collisionMatrixTick(),l&&(d=Be.now());let w=$g,A=e.length;for(_=0;_!==A;_++)w.push(e[_]);e.length=0;let I=this.frictionEquations.length;for(_=0;_!==I;_++)m.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,w,this.frictionEquations,m),l&&(h.narrowphase=Be.now()-d),l&&(d=Be.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let b=e.length;for(let P=0;P!==b;P++){let N=e[P],F=N.bi,B=N.bj,q=N.si,k=N.sj,J;if(F.material&&B.material?J=this.getContactMaterial(F.material,B.material)||this.defaultContactMaterial:J=this.defaultContactMaterial,J.friction,F.material&&B.material&&(F.material.friction>=0&&B.material.friction>=0&&F.material.friction*B.material.friction,F.material.restitution>=0&&B.material.restitution>=0&&(N.restitution=F.material.restitution*B.material.restitution)),a.addEquation(N),F.allowSleep&&F.type===Xt.DYNAMIC&&F.sleepState===Xt.SLEEPING&&B.sleepState===Xt.AWAKE&&B.type!==Xt.STATIC){let ot=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),ut=B.sleepSpeedLimit**2;ot>=ut*2&&(F.wakeUpAfterNarrowphase=!0)}if(B.allowSleep&&B.type===Xt.DYNAMIC&&B.sleepState===Xt.SLEEPING&&F.sleepState===Xt.AWAKE&&F.type!==Xt.STATIC){let ot=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),ut=F.sleepSpeedLimit**2;ot>=ut*2&&(B.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,B,!0),this.collisionMatrixPrevious.get(F,B)||(Xr.body=B,Xr.contact=N,F.dispatchEvent(Xr),Xr.body=F,B.dispatchEvent(Xr)),this.bodyOverlapKeeper.set(F.id,B.id),this.shapeOverlapKeeper.set(q.id,k.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Be.now()-d,d=Be.now()),_=0;_!==r;_++){let P=o[_];P.wakeUpAfterNarrowphase&&(P.wakeUp(),P.wakeUpAfterNarrowphase=!1)}for(S=f.length,_=0;_!==S;_++){let P=f[_];P.update();for(let N=0,F=P.equations.length;N!==F;N++){let B=P.equations[N];a.addEquation(B)}}a.solve(t,this),l&&(h.solve=Be.now()-d),a.removeAllEquations();let M=Math.pow;for(_=0;_!==r;_++){let P=o[_];if(P.type&u){let N=M(1-P.linearDamping,t),F=P.velocity;F.scale(N,F);let B=P.angularVelocity;if(B){let q=M(1-P.angularDamping,t);B.scale(q,B)}}}this.dispatchEvent(Zg),l&&(d=Be.now());let y=this.stepnumber%(this.quatNormalizeSkip+1)===0,T=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(t,y,T);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Be.now()-d),this.stepnumber+=1,this.dispatchEvent(jg);let D=!0;if(this.allowSleep)for(D=!1,_=0;_!==r;_++){let P=o[_];P.sleepTick(this.time),P.sleepState!==Xt.SLEEPING&&(D=!0)}this.hasActiveBodies=D}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(ui,di),t){for(let r=0,o=ui.length;r<o;r+=2)Yr.bodyA=this.getBodyById(ui[r]),Yr.bodyB=this.getBodyById(ui[r+1]),this.dispatchEvent(Yr);Yr.bodyA=Yr.bodyB=null}if(e){for(let r=0,o=di.length;r<o;r+=2)jr.bodyA=this.getBodyById(di[r]),jr.bodyB=this.getBodyById(di[r+1]),this.dispatchEvent(jr);jr.bodyA=jr.bodyB=null}ui.length=di.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ui,di),n){for(let r=0,o=ui.length;r<o;r+=2){let a=this.getShapeById(ui[r]),c=this.getShapeById(ui[r+1]);fi.shapeA=a,fi.shapeB=c,a&&(fi.bodyA=a.body),c&&(fi.bodyB=c.body),this.dispatchEvent(fi)}fi.bodyA=fi.bodyB=fi.shapeA=fi.shapeB=null}if(i){for(let r=0,o=di.length;r<o;r+=2){let a=this.getShapeById(di[r]),c=this.getShapeById(di[r+1]);pi.shapeA=a,pi.shapeB=c,a&&(pi.bodyA=a.body),c&&(pi.bodyB=c.body),this.dispatchEvent(pi)}pi.bodyA=pi.bodyB=pi.shapeA=pi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new fn;var Kl=new wn,Be=globalThis.performance||{};if(!Be.now){let s=Date.now();Be.timing&&Be.timing.navigationStart&&(s=Be.timing.navigationStart),Be.now=()=>Date.now()-s}new E;var jg={type:"postStep"},Zg={type:"preStep"},Xr={type:Xt.COLLIDE_EVENT_NAME,body:null,contact:null},$g=[],Kg=[],Jg=[],Qg=[],ui=[],di=[],Yr={type:"beginContact",bodyA:null,bodyB:null},jr={type:"endContact",bodyA:null,bodyB:null},fi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},pi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var pf=0,Wh=1,mf=2;var qh=1,wc=2,ni=3,wi=0,Xe=1,fe=2,Ai=0,vs=1,Es=2,Xh=3,Yh=4,gf=5,qi=100,xf=101,vf=102,yf=103,_f=104,wf=200,Mf=201,bf=202,Sf=203,Ka=204,Ja=205,Af=206,Tf=207,Ef=208,Cf=209,Rf=210,If=211,Pf=212,Lf=213,Bf=214,Mc=0,bc=1,Sc=2,ys=3,Ac=4,Tc=5,Ec=6,Cc=7,Bo=0,Df=1,Nf=2,Ti=0,Ff=1,Uf=2,kf=3,zf=4,Of=5,Vf=6,Hf=7;var jh=300,Cs=301,Rs=302,Rc=303,Ic=304,Do=306,_s=1e3,Qn=1001,Qa=1002,bn=1003,Gf=1004;var No=1005;var zn=1006,Pc=1007;var ii=1008;var si=1009,Zh=1010,$h=1011,Mr=1012,Lc=1013,$i=1014,ri=1015,br=1016,Bc=1017,Dc=1018,Is=1020,Kh=35902,Jh=1021,Qh=1022,Tn=1023,tu=1024,eu=1025,xs=1026,ws=1027,nu=1028,Nc=1029,iu=1030,Fc=1031;var Uc=1033,Fo=33776,Uo=33777,ko=33778,zo=33779,kc=35840,zc=35841,Oc=35842,Vc=35843,Hc=36196,Gc=37492,Wc=37496,qc=37808,Xc=37809,Yc=37810,jc=37811,Zc=37812,$c=37813,Kc=37814,Jc=37815,Qc=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,Oo=36492,rl=36494,ol=36495,su=36283,al=36284,cl=36285,ll=36286;var so=2300,tc=2301,Za=2302,Fh=2400,Uh=2401,kh=2402;var Wf=3200,hl=3201;var Vo=0,qf=1,Ei="",Re="srgb",Ms="srgb-linear",ro="linear",de="srgb";var gs=7680;var zh=519,Xf=512,Yf=513,jf=514,ru=515,Zf=516,$f=517,Kf=518,Jf=519,ec=35044;var ou="300 es",ti=2e3,oo=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $a=Math.PI/180,ao=180/Math.PI;function Wi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function t1(s,t){return(s%t+t)%t}function uh(s,t,e){return(1-e)*s+e*t}function Kn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ht=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],_=i[1],S=i[4],w=i[7],A=i[2],I=i[5],b=i[8];return r[0]=o*x+a*_+c*A,r[3]=o*p+a*S+c*I,r[6]=o*g+a*w+c*b,r[1]=l*x+h*_+u*A,r[4]=l*p+h*S+u*I,r[7]=l*g+h*w+u*b,r[2]=d*x+f*_+m*A,r[5]=d*p+f*S+m*I,r[8]=d*g+f*w+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(dh.makeScale(t,e)),this}rotate(t){return this.premultiply(dh.makeRotation(-t)),this}translate(t,e){return this.premultiply(dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dh=new Gt;function au(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qf(){let s=fr("canvas");return s.style.display="block",s}var Hd={};function Ps(s){s in Hd||(Hd[s]=!0,console.warn(s))}function tp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ep(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function np(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Gd=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){let s={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?ro:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ms]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),s}var te=e1();function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=fr("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n1=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fh(i[o].image)):r.push(fh(i[o]))}else r=fh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function fh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i1=0,sn=class s extends Mi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Qn,i=Qn,r=zn,o=ii,a=Tn,c=si,l=s.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Wi(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=jh;sn.DEFAULT_ANISOTROPY=1;var Ae=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,w=(f+1)/2,A=(g+1)/2,I=(h+d)/4,b=(u+x)/4,M=(m+p)/4;return S>w&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=I/n,r=b/n):w>A?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=I/i,r=M/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=b/r,i=M/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let e=Object.assign({},t.texture.image);return this.texture.source=new co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lo=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let p=1-a,g=c*d+l*f+h*m+u*x,_=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let A=Math.sqrt(S),I=Math.atan2(A,g*_);p=Math.sin(p*I)/A,a=Math.sin(a*I)/A}let w=a*_;if(c=c*p+d*w,l=l*p+f*w,h=h*p+m*w,u=u*p+x*w,p===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new W,qd=new bi,Xi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Sa.subVectors(this.max,$r),Ks.subVectors(t.a,$r),Js.subVectors(t.b,$r),Qs.subVectors(t.c,$r),ki.subVectors(Js,Ks),zi.subVectors(Qs,Js),ds.subVectors(Ks,Qs);let e=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-ds.z,ds.y,ki.z,0,-ki.x,zi.z,0,-zi.x,ds.z,0,-ds.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-ds.y,ds.x,0];return!mh(e,Ks,Js,Qs,Sa)||(e=[1,0,0,0,1,0,0,0,1],!mh(e,Ks,Js,Qs,Sa))?!1:(Aa.crossVectors(ki,zi),e=[Aa.x,Aa.y,Aa.z],mh(e,Ks,Js,Qs,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mi=[new W,new W,new W,new W,new W,new W,new W,new W],Fn=new W,ba=new Xi,Ks=new W,Js=new W,Qs=new W,ki=new W,zi=new W,ds=new W,$r=new W,Sa=new W,Aa=new W,fs=new W;function mh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){fs.fromArray(s,r);let a=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),c=t.dot(fs),l=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var s1=new Xi,Kr=new W,gh=new W,bs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s1.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(gh)),this.expandByPoint(Kr.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new W,xh=new W,Ta=new W,Oi=new W,vh=new W,Ea=new W,yh=new W,ho=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){xh.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ta),a=Oi.dot(this.direction),c=-Oi.dot(Ta),l=Oi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xh).addScaledVector(Ta,d),f}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),i=gi.dot(gi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,i,r){vh.subVectors(e,t),Ea.subVectors(n,t),yh.crossVectors(vh,Ea);let o=this.direction.dot(yh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);let c=a*this.direction.dot(Ea.crossVectors(Oi,Ea));if(c<0)return null;let l=a*this.direction.dot(vh.cross(Oi));if(l<0||c+l>o)return null;let h=-a*Oi.dot(yh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,p)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r1,t,o1)}lookAt(t,e,n){let i=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Vi.crossVectors(n,pn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Vi.crossVectors(n,pn)),Vi.normalize(),Ca.crossVectors(pn,Vi),i[0]=Vi.x,i[4]=Ca.x,i[8]=pn.x,i[1]=Vi.y,i[5]=Ca.y,i[9]=pn.y,i[2]=Vi.z,i[6]=Ca.z,i[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],S=n[7],w=n[11],A=n[15],I=i[0],b=i[4],M=i[8],v=i[12],y=i[1],T=i[5],D=i[9],P=i[13],N=i[2],F=i[6],B=i[10],q=i[14],k=i[3],J=i[7],ot=i[11],ut=i[15];return r[0]=o*I+a*y+c*N+l*k,r[4]=o*b+a*T+c*F+l*J,r[8]=o*M+a*D+c*B+l*ot,r[12]=o*v+a*P+c*q+l*ut,r[1]=h*I+u*y+d*N+f*k,r[5]=h*b+u*T+d*F+f*J,r[9]=h*M+u*D+d*B+f*ot,r[13]=h*v+u*P+d*q+f*ut,r[2]=m*I+x*y+p*N+g*k,r[6]=m*b+x*T+p*F+g*J,r[10]=m*M+x*D+p*B+g*ot,r[14]=m*v+x*P+p*q+g*ut,r[3]=_*I+S*y+w*N+A*k,r[7]=_*b+S*T+w*F+A*J,r[11]=_*M+S*D+w*B+A*ot,r[15]=_*v+S*P+w*q+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+p*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+g*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=u*p*l-x*d*l+x*c*f-a*p*f-u*c*g+a*d*g,S=m*d*l-h*p*l-m*c*f+o*p*f+h*c*g-o*d*g,w=h*x*l-m*u*l+m*a*f-o*x*f-h*a*g+o*u*g,A=m*u*c-h*x*c-m*a*d+o*x*d+h*a*p-o*u*p,I=e*_+n*S+i*w+r*A;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/I;return t[0]=_*b,t[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*g-n*d*g)*b,t[2]=(a*p*r-x*c*r+x*i*l-n*p*l-a*i*g+n*c*g)*b,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*b,t[4]=S*b,t[5]=(h*p*r-m*d*r+m*i*f-e*p*f-h*i*g+e*d*g)*b,t[6]=(m*c*r-o*p*r-m*i*l+e*p*l+o*i*g-e*c*g)*b,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*b,t[8]=w*b,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*g-e*u*g)*b,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*g+e*a*g)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*b,t[12]=A*b,t[13]=(h*x*i-m*u*i+m*n*d-e*x*d-h*n*p+e*u*p)*b,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*p-e*a*p)*b,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,p=o*u,g=a*u,_=c*l,S=c*h,w=c*u,A=n.x,I=n.y,b=n.z;return i[0]=(1-(x+g))*A,i[1]=(f+w)*A,i[2]=(m-S)*A,i[3]=0,i[4]=(f-w)*I,i[5]=(1-(d+g))*I,i[6]=(p+_)*I,i[7]=0,i[8]=(m+S)*b,i[9]=(p-_)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=tr.set(i[0],i[1],i[2]).length(),o=tr.set(i[4],i[5],i[6]).length(),a=tr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Un.copy(this);let l=1/r,h=1/o,u=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(a===ti)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===oo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ti){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,f=(n+i)*h,m,x;if(a===ti)m=(o+r)*u,x=-2*u;else if(a===oo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new W,Un=new be,r1=new W(0,0,0),o1=new W(1,1,1),Vi=new W,Ca=new W,pn=new W,Xd=new be,Yd=new bi,gn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a1=0,jd=new W,er=new bi,xi=new be,Ra=new W,Jr=new W,c1=new W,l1=new bi,Zd=new W(1,0,0),$d=new W(0,1,0),Kd=new W(0,0,1),Jd={type:"added"},h1={type:"removed"},nr={type:"childadded",child:null},_h={type:"childremoved",child:null},Le=class s extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new gn,n=new bi,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new Gt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Jr,Ra,this.up):xi.lookAt(Ra,Jr,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),er.setFromRotationMatrix(xi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jd),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h1),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jd),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,c1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,l1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Le.DEFAULT_UP=new W(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new W,vi=new W,wh=new W,yi=new W,ir=new W,sr=new W,Qd=new W,Mh=new W,bh=new W,Sh=new W,Ah=new Ae,Th=new Ae,Eh=new Ae,Jn=class s{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),kn.subVectors(t,e),i.cross(kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){kn.subVectors(i,e),vi.subVectors(n,e),wh.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(vi),c=kn.dot(wh),l=vi.dot(vi),h=vi.dot(wh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ah.setScalar(0),Th.setScalar(0),Eh.setScalar(0),Ah.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,n),Eh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(t,e,n,i){return kn.subVectors(n,e),vi.subVectors(t,e),kn.cross(vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),kn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ir.subVectors(i,n),sr.subVectors(r,n),Mh.subVectors(t,n);let c=ir.dot(Mh),l=sr.dot(Mh);if(c<=0&&l<=0)return e.copy(n);bh.subVectors(t,i);let h=ir.dot(bh),u=sr.dot(bh);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ir,o);Sh.subVectors(t,r);let f=ir.dot(Sh),m=sr.dot(Sh);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(sr,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Qd.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Qd,a);let g=1/(p+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Ch(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=t1(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return te.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Jt(Ze.r*255,0,255))*65536+Math.round(Jt(Ze.g*255,0,255))*256+Math.round(Jt(Ze.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,i=Ze.g,r=Ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Re){te.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,i=Ze.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Ia);let n=uh(Hi.h,Ia.h,e),i=uh(Hi.s,Ia.s,e),r=uh(Hi.l,Ia.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Pt;Pt.NAMES=ip;var u1=0,Sn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=vs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Ja,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new W,Pa=new Ht,Ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var fo=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},d1=0,Mn=new be,Rh=new Le,rr=new W,mn=new Xi,Qr=new Xi,Oe=new W,$e=class s extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?po:fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(mn.min,Qr.min),mn.expandByPoint(Oe),Oe.addVectors(mn.max,Qr.max),mn.expandByPoint(Oe)):(mn.expandByPoint(Qr.min),mn.expandByPoint(Qr.max))}mn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(t,l),Oe.add(rr)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new W,c[M]=new W;let l=new W,h=new W,u=new W,d=new Ht,f=new Ht,m=new Ht,x=new W,p=new W;function g(M,v,y){l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,v),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[M].add(x),a[v].add(x),a[y].add(x),c[M].add(p),c[v].add(p),c[y].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let M=0,v=_.length;M<v;++M){let y=_[M],T=y.start,D=y.count;for(let P=T,N=T+D;P<N;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new W,w=new W,A=new W,I=new W;function b(M){A.fromBufferAttribute(i,M),I.copy(A);let v=a[M];S.copy(v),S.sub(A.multiplyScalar(A.dot(v))).normalize(),w.crossVectors(I,v);let T=w.dot(c[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,T)}for(let M=0,v=_.length;M<v;++M){let y=_[M],T=y.start,D=y.count;for(let P=T,N=T+D;P<N;P+=3)b(t.getX(P+0)),b(t.getX(P+1)),b(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new Ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tf=new be,ps=new ho,La=new bs,ef=new W,Ba=new W,Da=new W,Na=new W,Ih=new W,Fa=new W,nf=new W,Ua=new W,ce=class extends Le{constructor(t=new $e,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ih.fromBufferAttribute(u,t),o?Fa.addScaledVector(Ih,h):Fa.addScaledVector(Ih.sub(e),h))}e.add(Fa)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(La.containsPoint(ps.origin)===!1&&(ps.intersectSphere(La,ef)===null||ps.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),ps.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let w=_,A=S;w<A;w+=3){let I=a.getX(w),b=a.getX(w+1),M=a.getX(w+2);i=ka(this,g,t,n,l,h,u,I,b,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=a.getX(p),S=a.getX(p+1),w=a.getX(p+2);i=ka(this,o,t,n,l,h,u,_,S,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let w=_,A=S;w<A;w+=3){let I=w,b=w+1,M=w+2;i=ka(this,g,t,n,l,h,u,I,b,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=p,S=p+1,w=p+2;i=ka(this,o,t,n,l,h,u,_,S,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function f1(s,t,e,n,i,r,o,a){let c;if(t.side===Xe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===wi,a),c===null)return null;Ua.copy(a),Ua.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ua);return l<e.near||l>e.far?null:{distance:l,point:Ua.clone(),object:s}}function ka(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ba),s.getVertexPosition(c,Da),s.getVertexPosition(l,Na);let h=f1(s,t,e,n,Ba,Da,Na,nf);if(h){let u=new W;Jn.getBarycoord(nf,Ba,Da,Na,u),i&&(h.uv=Jn.getInterpolatedAttribute(i,a,c,l,u,new Ht)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,c,l,u,new Ht)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new W,materialIndex:0};Jn.getNormal(Ba,Da,Na,d.normal),h.face=d,h.barycoord=u}return h}var pr=class s extends $e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function m(x,p,g,_,S,w,A,I,b,M,v){let y=w/b,T=A/M,D=w/2,P=A/2,N=I/2,F=b+1,B=M+1,q=0,k=0,J=new W;for(let ot=0;ot<B;ot++){let ut=ot*T-P;for(let st=0;st<F;st++){let Ft=st*y-D;J[x]=Ft*_,J[p]=ut*S,J[g]=N,l.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[g]=I>0?1:-1,h.push(J.x,J.y,J.z),u.push(st/b),u.push(1-ot/M),q+=1}}for(let ot=0;ot<M;ot++)for(let ut=0;ut<b;ut++){let st=d+ut+F*ot,Ft=d+ut+F*(ot+1),et=d+(ut+1)+F*(ot+1),lt=d+(ut+1)+F*ot;c.push(st,Ft,lt),c.push(Ft,et,lt),k+=6}a.addGroup(f,k,v),f+=k,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){let t={};for(let e=0;e<s.length;e++){let n=Ls(s[e]);for(let i in n)t[i]=n[i]}return t}function p1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var sp={clone:Ls,merge:Ke},m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=p1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mo=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new W,sf=new Ht,rf=new Ht,qe=class extends mo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($a*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},or=-90,ar=1,mr=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(or,ar,t,e);i.layers=this.layers,this.add(i);let r=new qe(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new qe(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new qe(or,ar,t,e);a.layers=this.layers,this.add(a);let c=new qe(or,ar,t,e);c.layers=this.layers,this.add(c);let l=new qe(or,ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},go=class extends sn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gr=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pr(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ai});r.uniforms.tEquirect.value=e;let o=new ce(i,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=zn),new mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},xo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vo=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new W,yo=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yi=class extends Sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cr,to=new W,lr=new W,hr=new W,ur=new Ht,eo=new Ht,rp=new be,za=new W,no=new W,Oa=new W,of=new Ht,Ph=new Ht,af=new Ht,Ss=class extends Le{constructor(t=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new $e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rc(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new yo(n,3,0,!1)),cr.setAttribute("uv",new yo(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new Ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),rp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-hr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Va(za.set(-.5,-.5,0),hr,o,lr,i,r),Va(no.set(.5,-.5,0),hr,o,lr,i,r),Va(Oa.set(.5,.5,0),hr,o,lr,i,r),of.set(0,0),Ph.set(1,0),af.set(1,1);let a=t.ray.intersectTriangle(za,no,Oa,!1,to);if(a===null&&(Va(no.set(-.5,.5,0),hr,o,lr,i,r),Ph.set(0,1),a=t.ray.intersectTriangle(za,Oa,no,!1,to),a===null))return;let c=t.ray.origin.distanceTo(to);c<t.near||c>t.far||e.push({distance:c,point:to.clone(),uv:Jn.getInterpolation(to,za,no,Oa,of,Ph,af,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Va(s,t,e,n,i,r){ur.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(eo.x=r*ur.x-i*ur.y,eo.y=i*ur.x+r*ur.y):eo.copy(ur),s.copy(t),s.x+=eo.x,s.y+=eo.y,s.applyMatrix4(rp)}var Lh=new W,x1=new W,v1=new Gt,$n=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Lh.subVectors(n,e).cross(x1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||v1.getNormalMatrix(t),i=this.coplanarPoint(Lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new bs,Ha=new W,xr=class{constructor(t=new $n,e=new $n,n=new $n,i=new $n,r=new $n,o=new $n){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],p=i[11],g=i[12],_=i[13],S=i[14],w=i[15];if(n[0].setComponents(c-r,d-l,p-f,w-g).normalize(),n[1].setComponents(c+r,d+l,p+f,w+g).normalize(),n[2].setComponents(c+o,d+h,p+m,w+_).normalize(),n[3].setComponents(c-o,d-h,p-m,w-_).normalize(),n[4].setComponents(c-a,d-u,p-x,w-S).normalize(),e===ti)n[5].setComponents(c+a,d+u,p+x,w+S).normalize();else if(e===oo)n[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ha.x=i.normal.x>0?t.max.x:t.min.x,Ha.y=i.normal.y>0?t.max.y:t.min.y,Ha.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vr=class extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oc=new W,ac=new W,cf=new be,io=new ho,Ga=new bs,Bh=new W,lf=new W,cc=class extends Le{constructor(t=new $e,e=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)oc.fromBufferAttribute(e,i-1),ac.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=oc.distanceTo(ac);t.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(i),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;cf.copy(i).invert(),io.copy(t.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=l){let g=h.getX(x),_=h.getX(x+1),S=Wa(this,t,io,c,g,_);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=Wa(this,t,io,c,x,p);g&&e.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=l){let g=Wa(this,t,io,c,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=Wa(this,t,io,c,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wa(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(oc.fromBufferAttribute(o,i),ac.fromBufferAttribute(o,r),e.distanceSqToSegment(oc,ac,Bh,lf)>n)return;Bh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Bh);if(!(c<t.near||c>t.far))return{distance:c,point:lf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var hf=new W,uf=new W,_o=class extends cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)hf.fromBufferAttribute(e,i),uf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hf.distanceTo(uf);t.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Si=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}};var wo=class extends sn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mo=class extends sn{constructor(t,e,n,i,r,o,a,c,l,h=xs){if(h!==xs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xs&&(n=$i),n===void 0&&h===ws&&(n=Is),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var qa=new W,Xa=new W,Dh=new W,Ya=new Jn,bo=class extends $e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos($a*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:p,c:g}=Ya;if(x.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),g.fromBufferAttribute(a,l[2]),Ya.getNormal(Dh),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let S=(_+1)%3,w=u[_],A=u[S],I=Ya[h[_]],b=Ya[h[S]],M=`${w}_${A}`,v=`${A}_${w}`;v in d&&d[v]?(Dh.dot(d[v].normal)<=r&&(f.push(I.x,I.y,I.z),f.push(b.x,b.y,b.z)),d[v]=null):M in d||(d[M]={index0:l[_],index1:l[S],normal:Dh.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:p}=d[m];qa.fromBufferAttribute(a,x),Xa.fromBufferAttribute(a,p),f.push(qa.x,qa.y,qa.z),f.push(Xa.x,Xa.y,Xa.z)}this.setAttribute("position",new He(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ln=class s extends $e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*d-o;for(let S=0;S<l;S++){let w=S*u-r;m.push(w,-_,0),x.push(0,0,1),p.push(S/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let S=_+l*g,w=_+l*(g+1),A=_+1+l*(g+1),I=_+1+l*g;f.push(S,w,I),f.push(w,A,I)}this.setIndex(f),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var So=class s extends $e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new W,d=new W,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],S=g/n,w=0;g===0&&o===0?w=.5/e:g===n&&c===Math.PI&&(w=-.5/e);for(let A=0;A<=e;A++){let I=A/e;u.x=-t*Math.cos(i+I*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+I*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(I+w,1-S),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let S=h[g][_+1],w=h[g][_],A=h[g+1][_],I=h[g+1][_+1];(g!==0||o>0)&&f.push(S,w,I),(g!==n-1||c<Math.PI)&&f.push(w,A,I)}this.setIndex(f),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ao=class extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var To=class extends Sn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Eo=class extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yr=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lc=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ja(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function y1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var As=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends As{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,a=2*e-n;break;case kh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,c=2*n-e;break;case kh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-f)*p+(1.5+f)*x+.5*m,w=f*p-f*x;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+_*o[l+A]+S*o[c+A]+w*o[u+A];return r}},uc=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},dc=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&y1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Za,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=tc;var ji=class extends An{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=so;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends An{};fc.prototype.ValueTypeName="color";var pc=class extends An{};pc.prototype.ValueTypeName="number";var mc=class extends As{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Co=class extends An{InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends An{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=so;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends An{};gc.prototype.ValueTypeName="vector";var Oh={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},xc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},op=new xc,_r=class{constructor(t){this.manager=t!==void 0?t:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var vc=class extends _r{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Oh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=fr("img");function c(){h(),Oh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ts=class extends _r{constructor(t){super(t)}load(t,e,n,i){let r=new sn,o=new vc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},wr=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ro=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nh=new be,df=new W,ff=new W,yc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;df.setFromMatrixPosition(t.matrixWorld),e.position.copy(df),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),Nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vh=class extends yc{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ao*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Io=class extends wr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Po=class extends mo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hh=class extends yc{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Hh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _c=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}};var lu="\\[\\]\\.:\\/",_1=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",w1="[^"+lu.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",hu),b1=/(WCOD+)?/.source.replace("WCOD",w1),S1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),T1=new RegExp("^"+M1+b1+S1+A1+"$"),E1=["material","materials","bones","map"],Gh=class{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(t){let e=T1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);E1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Gh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);function uu(s,t,e,n){let i=C1(n);switch(e){case Jh:return s*t;case tu:return s*t;case eu:return s*t*2;case nu:return s*t/i.components*i.byteLength;case Nc:return s*t/i.components*i.byteLength;case iu:return s*t*2/i.components*i.byteLength;case Fc:return s*t*2/i.components*i.byteLength;case Qh:return s*t*3/i.components*i.byteLength;case Tn:return s*t*4/i.components*i.byteLength;case Uc:return s*t*4/i.components*i.byteLength;case Fo:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zc:case Vc:return Math.max(s,16)*Math.max(t,8)/4;case kc:case Oc:return Math.max(s,8)*Math.max(t,8)/2;case Hc:case Gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oo:case rl:case ol:return Math.ceil(s/4)*Math.ceil(t/4)*16;case su:case al:return Math.ceil(s/4)*Math.ceil(t/4)*8;case cl:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C1(s){switch(s){case si:case Zh:return{byteLength:1,components:1};case Mr:case $h:case br:return{byteLength:2,components:1};case Bc:case Dc:return{byteLength:2,components:4};case $i:case Lc:case ri:return{byteLength:4,components:1};case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Ip(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function I1(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z1=`#ifdef USE_BATCHING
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
#endif`,O1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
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
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Rx=`struct PhysicalMaterial {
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
}`,Ix=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,Yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,kv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Zv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,ty=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ny=`#define TOON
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
}`,iy=`#define TOON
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
}`,sy=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,cy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:P1,alphahash_pars_fragment:L1,alphamap_fragment:B1,alphamap_pars_fragment:D1,alphatest_fragment:N1,alphatest_pars_fragment:F1,aomap_fragment:U1,aomap_pars_fragment:k1,batching_pars_vertex:z1,batching_vertex:O1,begin_vertex:V1,beginnormal_vertex:H1,bsdfs:G1,iridescence_fragment:W1,bumpmap_pars_fragment:q1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:Y1,clipping_planes_pars_vertex:j1,clipping_planes_vertex:Z1,color_fragment:$1,color_pars_fragment:K1,color_pars_vertex:J1,color_vertex:Q1,common:tx,cube_uv_reflection_fragment:ex,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ox,colorspace_fragment:ax,colorspace_pars_fragment:cx,envmap_fragment:lx,envmap_common_pars_fragment:hx,envmap_pars_fragment:ux,envmap_pars_vertex:dx,envmap_physical_pars_fragment:bx,envmap_vertex:fx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:xx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:yx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:wx,lights_pars_begin:Mx,lights_toon_fragment:Sx,lights_toon_pars_fragment:Ax,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Cx,lights_physical_pars_fragment:Rx,lights_fragment_begin:Ix,lights_fragment_maps:Px,lights_fragment_end:Lx,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Fx,map_fragment:Ux,map_pars_fragment:kx,map_particle_fragment:zx,map_particle_pars_fragment:Ox,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Gx,morphcolor_vertex:Wx,morphnormal_vertex:qx,morphtarget_pars_vertex:Xx,morphtarget_vertex:Yx,normal_fragment_begin:jx,normal_fragment_maps:Zx,normal_pars_fragment:$x,normal_pars_vertex:Kx,normal_vertex:Jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:ov,project_vertex:av,dithering_fragment:cv,dithering_pars_fragment:lv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:dv,shadowmap_pars_vertex:fv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:xv,skinning_vertex:vv,skinnormal_vertex:yv,specularmap_fragment:_v,specularmap_pars_fragment:wv,tonemapping_fragment:Mv,tonemapping_pars_fragment:bv,transmission_fragment:Sv,transmission_pars_fragment:Av,uv_pars_fragment:Tv,uv_pars_vertex:Ev,uv_vertex:Cv,worldpos_vertex:Rv,background_vert:Iv,background_frag:Pv,backgroundCube_vert:Lv,backgroundCube_frag:Bv,cube_vert:Dv,cube_frag:Nv,depth_vert:Fv,depth_frag:Uv,distanceRGBA_vert:kv,distanceRGBA_frag:zv,equirect_vert:Ov,equirect_frag:Vv,linedashed_vert:Hv,linedashed_frag:Gv,meshbasic_vert:Wv,meshbasic_frag:qv,meshlambert_vert:Xv,meshlambert_frag:Yv,meshmatcap_vert:jv,meshmatcap_frag:Zv,meshnormal_vert:$v,meshnormal_frag:Kv,meshphong_vert:Jv,meshphong_frag:Qv,meshphysical_vert:ty,meshphysical_frag:ey,meshtoon_vert:ny,meshtoon_frag:iy,points_vert:sy,points_frag:ry,shadow_vert:oy,shadow_frag:ay,sprite_vert:cy,sprite_frag:ly},pt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},oi={basic:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ke([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ke([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ke([pt.points,pt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ke([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ke([pt.common,pt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ke([pt.sprite,pt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ke([pt.common,pt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ke([pt.lights,pt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};oi.physical={uniforms:Ke([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ul={r:0,b:0,g:0},Bs=new gn,hy=new be;function uy(s,t,e,n,i,r,o){let a=new Pt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?e:t).get(w)),w}function x(S){let w=!1,A=m(S);A===null?g(a,c):A&&A.isColor&&(g(A,1),w=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(S,w){let A=m(w);A&&(A.isCubeTexture||A.mapping===Do)?(h===void 0&&(h=new ce(new pr(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ls(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bs.copy(w.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Bs)),h.material.toneMapped=te.getTransfer(A.colorSpace)!==de,(u!==A||d!==A.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ce(new ln(2,2),new cn({name:"BackgroundMaterial",uniforms:Ls(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=te.getTransfer(A.colorSpace)!==de,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,w){S.getRGB(ul,cu(s)),n.buffers.color.setClear(ul.r,ul.g,ul.b,w,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),c=w,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,g(a,c)},render:x,addToRenderList:p,dispose:_}}function dy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(y,T,D,P,N){let F=!1,B=u(P,D,T);r!==B&&(r=B,l(r.object)),F=f(y,P,D,N),F&&m(y,P,D,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,w(y,T,D,P),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,T,D){let P=D.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let F=N[T.id];F===void 0&&(F={},N[T.id]=F);let B=F[P];return B===void 0&&(B=d(c()),F[P]=B),B}function d(y){let T=[],D=[],P=[];for(let N=0;N<e;N++)T[N]=0,D[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:P,object:y,attributes:{},index:null}}function f(y,T,D,P){let N=r.attributes,F=T.attributes,B=0,q=D.getAttributes();for(let k in q)if(q[k].location>=0){let ot=N[k],ut=F[k];if(ut===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function m(y,T,D,P){let N={},F=T.attributes,B=0,q=D.getAttributes();for(let k in q)if(q[k].location>=0){let ot=F[k];ot===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));let ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),N[k]=ut,B++}r.attributes=N,r.attributesNum=B,r.index=P}function x(){let y=r.newAttributes;for(let T=0,D=y.length;T<D;T++)y[T]=0}function p(y){g(y,0)}function g(y,T){let D=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;D[y]=1,P[y]===0&&(s.enableVertexAttribArray(y),P[y]=1),N[y]!==T&&(s.vertexAttribDivisor(y,T),N[y]=T)}function _(){let y=r.newAttributes,T=r.enabledAttributes;for(let D=0,P=T.length;D<P;D++)T[D]!==y[D]&&(s.disableVertexAttribArray(D),T[D]=0)}function S(y,T,D,P,N,F,B){B===!0?s.vertexAttribIPointer(y,T,D,N,F):s.vertexAttribPointer(y,T,D,P,N,F)}function w(y,T,D,P){x();let N=P.attributes,F=D.getAttributes(),B=T.defaultAttributeValues;for(let q in F){let k=F[q];if(k.location>=0){let J=N[q];if(J===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){let ot=J.normalized,ut=J.itemSize,st=t.get(J);if(st===void 0)continue;let Ft=st.buffer,et=st.type,lt=st.bytesPerElement,_t=et===s.INT||et===s.UNSIGNED_INT||J.gpuType===Lc;if(J.isInterleavedBufferAttribute){let dt=J.data,Ct=dt.stride,Nt=J.offset;if(dt.isInstancedInterleavedBuffer){for(let qt=0;qt<k.locationSize;qt++)g(k.location+qt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let qt=0;qt<k.locationSize;qt++)p(k.location+qt);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let qt=0;qt<k.locationSize;qt++)S(k.location+qt,ut/k.locationSize,et,ot,Ct*lt,(Nt+ut/k.locationSize*qt)*lt,_t)}else{if(J.isInstancedBufferAttribute){for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt,J.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let dt=0;dt<k.locationSize;dt++)p(k.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let dt=0;dt<k.locationSize;dt++)S(k.location+dt,ut/k.locationSize,et,ot,ut*lt,ut/k.locationSize*dt*lt,_t)}}else if(B!==void 0){let ot=B[q];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(k.location,ot);break;case 3:s.vertexAttrib3fv(k.location,ot);break;case 4:s.vertexAttrib4fv(k.location,ot);break;default:s.vertexAttrib1fv(k.location,ot)}}}}_()}function A(){M();for(let y in n){let T=n[y];for(let D in T){let P=T[D];for(let N in P)h(P[N].object),delete P[N];delete T[D]}delete n[y]}}function I(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let D in T){let P=T[D];for(let N in P)h(P[N].object),delete P[N];delete T[D]}delete n[y.id]}function b(y){for(let T in n){let D=n[T];if(D[y.id]===void 0)continue;let P=D[y.id];for(let N in P)h(P[N].object),delete P[N];delete D[y.id]}}function M(){v(),o=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:I,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function fy(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function py(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Tn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let M=b===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==si&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ri&&!M)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:A,maxSamples:I}}function my(s){let t=this,e=null,n=0,i=!1,r=!1,o=new $n,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,S=_*4,w=g.clippingState||null;c.value=w,w=h(m,d,S,f);for(let A=0;A!==S;++A)w[A]=e[A];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,w=f;S!==x;++S,w+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function gy(s){let t=new WeakMap;function e(o,a){return a===Rc?o.mapping=Cs:a===Ic&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rc||a===Ic)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new gr(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ar=4,ap=[.125,.215,.35,.446,.526,.582],Fs=20,du=new Po,cp=new Pt,fu=null,pu=0,mu=0,gu=!1,Ns=(1+Math.sqrt(5))/2,Sr=1/Ns,lp=[new W(-Ns,Sr,0),new W(Ns,Sr,0),new W(-Sr,0,Ns),new W(Sr,0,Ns),new W(0,Ns,-Sr),new W(0,Ns,Sr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],pl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){fu=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fu,pu,mu),this._renderer.xr.enabled=gu,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fu=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:br,format:Tn,colorSpace:Ms,depthBuffer:!1},i=hp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(r)),this._blurMaterial=vy(r,t,e)}return i}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,du)}_sceneToCubeUV(t,e,n,i){let a=new qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(cp),h.toneMapping=Ti,h.autoClear=!1;let f=new xn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new ce(new pr,f),x=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(cp),x=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):_===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let S=this._cubeSize;dl(i,_*S,g>2?S:0,S,S),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Cs||t.mapping===Rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;dl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,du)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lp[(i-r-1)%lp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fs-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):Fs;p>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fs}`);let g=[],_=0;for(let b=0;b<Fs;++b){let M=b/x,v=Math.exp(-M*M/2);g.push(v),b===0?_+=v:b<p&&(_+=2*v)}for(let b=0;b<g.length;b++)g[b]=g[b]/_;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;let w=this._sizeLods[i],A=3*w*(i>S-Ar?i-S+Ar:0),I=4*(this._cubeSize-w);dl(e,A,I,3*w,2*w),c.setRenderTarget(e),c.render(u,du)}};function xy(s){let t=[],e=[],n=[],i=s,r=s-Ar+1+ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ar?c=ap[o-s+Ar-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,p=2,g=1,_=new Float32Array(x*m*f),S=new Float32Array(p*m*f),w=new Float32Array(g*m*f);for(let I=0;I<f;I++){let b=I%3*2/3-1,M=I>2?0:-1,v=[b,M,0,b+2/3,M,0,b+2/3,M+1,0,b,M,0,b+2/3,M+1,0,b,M+1,0];_.set(v,x*m*I),S.set(d,p*m*I);let y=[I,I,I,I,I,I];w.set(y,g*m*I)}let A=new $e;A.setAttribute("position",new Ve(_,x)),A.setAttribute("uv",new Ve(S,p)),A.setAttribute("faceIndex",new Ve(w,g)),t.push(A),i>Ar&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hp(s,t,e){let n=new ei(s,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function vy(s,t,e){let n=new Float32Array(Fs),i=new W(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function up(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function dp(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function yy(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Rc||c===Ic,h=c===Cs||c===Rs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pl(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new pl(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _y(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wy(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let S=0,w=_.length;S<w;S+=3){let A=_[S+0],I=_[S+1],b=_[S+2];d.push(A,I,I,b,b,A)}}else if(m!==void 0){let _=m.array;x=m.version;for(let S=0,w=_.length/3-1;S<w;S+=3){let A=S+0,I=S+1,b=S+2;d.push(A,I,I,b,b,A)}}else return;let p=new(au(d)?po:fo)(d,1);p.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function My(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];e.update(p,n,1)}function u(d,f,m,x){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)l(d[g]/o,f[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let g=0;for(let _=0;_<m;_++)g+=f[_]*x[_];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function by(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sy(s,t,e){let n=new WeakMap,i=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let w=a.attributes.position.count*S,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let I=new Float32Array(w*A*4*u),b=new lo(I,w,A,u);b.type=ri,b.needsUpdate=!0;let M=S*4;for(let y=0;y<u;y++){let T=p[y],D=g[y],P=_[y],N=w*A*4*y;for(let F=0;F<T.count;F++){let B=F*M;f===!0&&(i.fromBufferAttribute(T,F),I[N+B+0]=i.x,I[N+B+1]=i.y,I[N+B+2]=i.z,I[N+B+3]=0),m===!0&&(i.fromBufferAttribute(D,F),I[N+B+4]=i.x,I[N+B+5]=i.y,I[N+B+6]=i.z,I[N+B+7]=0),x===!0&&(i.fromBufferAttribute(P,F),I[N+B+8]=i.x,I[N+B+9]=i.y,I[N+B+10]=i.z,I[N+B+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new Ht(w,A)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Ay(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Pp=new sn,fp=new Mo(1,1),Lp=new lo,Bp=new sc,Dp=new go,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),vp=new Float32Array(4);function Er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=pp[i];if(r===void 0&&(r=new Float32Array(i),pp[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function gl(s,t){let e=mp[t];e===void 0&&(e=new Int32Array(t),mp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ty(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function Iy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;vp.set(n),s.uniformMatrix2fv(this.addr,!1,vp),Ne(e,n)}}function Py(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;xp.set(n),s.uniformMatrix3fv(this.addr,!1,xp),Ne(e,n)}}function Ly(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;gp.set(n),s.uniformMatrix4fv(this.addr,!1,gp),Ne(e,n)}}function By(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function Ny(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function Fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function Uy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ky(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function Oy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function Vy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(fp.compareFunction=ru,r=fp):r=Pp,e.setTexture2D(t||r,i)}function Hy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Bp,i)}function Gy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Dp,i)}function Wy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lp,i)}function qy(s){switch(s){case 5126:return Ty;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return Iy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return By;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Fy;case 5125:return Uy;case 36294:return ky;case 36295:return zy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}function Xy(s,t){s.uniform1fv(this.addr,t)}function Yy(s,t){let e=Er(t,this.size,2);s.uniform2fv(this.addr,e)}function jy(s,t){let e=Er(t,this.size,3);s.uniform3fv(this.addr,e)}function Zy(s,t){let e=Er(t,this.size,4);s.uniform4fv(this.addr,e)}function $y(s,t){let e=Er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ky(s,t){let e=Er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jy(s,t){let e=Er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qy(s,t){s.uniform1iv(this.addr,t)}function t2(s,t){s.uniform2iv(this.addr,t)}function e2(s,t){s.uniform3iv(this.addr,t)}function n2(s,t){s.uniform4iv(this.addr,t)}function i2(s,t){s.uniform1uiv(this.addr,t)}function s2(s,t){s.uniform2uiv(this.addr,t)}function r2(s,t){s.uniform3uiv(this.addr,t)}function o2(s,t){s.uniform4uiv(this.addr,t)}function a2(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Pp,r[o])}function c2(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Bp,r[o])}function l2(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Dp,r[o])}function h2(s,t,e){let n=this.cache,i=t.length,r=gl(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Lp,r[o])}function u2(s){switch(s){case 5126:return Xy;case 35664:return Yy;case 35665:return jy;case 35666:return Zy;case 35674:return $y;case 35675:return Ky;case 35676:return Jy;case 5124:case 35670:return Qy;case 35667:case 35671:return t2;case 35668:case 35672:return e2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return s2;case 36295:return r2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return h2}}var vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qy(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u2(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function yp(s,t){s.seq.push(t),s.map[t.id]=t}function d2(s,t,e){let n=s.name,i=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){yp(e,l===void 0?new vu(a,s,t):new yu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new _u(a),yp(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);d2(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function _p(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var f2=37297,p2=0;function m2(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wp=new Gt;function g2(s){te._getMatrix(wp,te.workingColorSpace,s);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case ro:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Mp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+m2(s.getShaderSource(t),o)}else return i}function x2(s,t){let e=g2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v2(s,t){let e;switch(t){case Ff:e="Linear";break;case Uf:e="Reinhard";break;case kf:e="Cineon";break;case zf:e="ACESFilmic";break;case Vf:e="AgX";break;case Hf:e="Neutral";break;case Of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fl=new W;function y2(){te.getLuminanceCoefficients(fl);let s=fl.x.toFixed(4),t=fl.y.toFixed(4),e=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function w2(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M2(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ho(s){return s!==""}function bp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b2=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(s){return s.replace(b2,A2)}var S2=new Map;function A2(s,t){let e=Yt[t];if(e===void 0){let n=S2.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wu(e)}var T2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(s){return s.replace(T2,E2)}function E2(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function C2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function R2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I2(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function P2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bo:t="ENVMAP_BLENDING_MULTIPLY";break;case Df:t="ENVMAP_BLENDING_MIX";break;case Nf:t="ENVMAP_BLENDING_ADD";break}return t}function L2(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B2(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=C2(e),l=R2(e),h=I2(e),u=P2(e),d=L2(e),f=_2(e),m=w2(r),x=i.createProgram(),p,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ho).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ho).join(`
`),g.length>0&&(g+=`
`)):(p=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),g=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?v2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,x2("linearToOutputTexel",e.outputColorSpace),y2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),o=wu(o),o=bp(o,e),o=Sp(o,e),a=wu(a),a=bp(a,e),a=Sp(a,e),o=Ap(o),a=Ap(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=_+p+o,w=_+g+a,A=_p(i,i.VERTEX_SHADER,S),I=_p(i,i.FRAGMENT_SHADER,w);i.attachShader(x,A),i.attachShader(x,I),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(T){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x).trim(),P=i.getShaderInfoLog(A).trim(),N=i.getShaderInfoLog(I).trim(),F=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,I);else{let q=Mp(i,A,"vertex"),k=Mp(i,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+q+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||N==="")&&(B=!1);B&&(T.diagnostics={runnable:F,programLog:D,vertexShader:{log:P,prefix:p},fragmentShader:{log:N,prefix:g}})}i.deleteShader(A),i.deleteShader(I),M=new Tr(i,x),v=M2(i,x)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,f2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=I,this}var D2=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bu(t),e.set(t,n)),n}},bu=class{constructor(t){this.id=D2++,this.code=t,this.usedTimes=0}};function N2(s,t,e,n,i,r,o){let a=new uo,c=new Mu,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,T,D,P){let N=D.fog,F=P.geometry,B=v.isMeshStandardMaterial?D.environment:null,q=(v.isMeshStandardMaterial?e:t).get(v.envMap||B),k=q&&q.mapping===Do?q.image.height:null,J=m[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=ot!==void 0?ot.length:0,st=0;F.morphAttributes.position!==void 0&&(st=1),F.morphAttributes.normal!==void 0&&(st=2),F.morphAttributes.color!==void 0&&(st=3);let Ft,et,lt,_t;if(J){let ue=oi[J];Ft=ue.vertexShader,et=ue.fragmentShader}else Ft=v.vertexShader,et=v.fragmentShader,c.update(v),lt=c.getVertexShaderID(v),_t=c.getFragmentShaderID(v);let dt=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Nt=P.isInstancedMesh===!0,qt=P.isBatchedMesh===!0,me=!!v.map,Ot=!!v.matcap,ne=!!q,U=!!v.aoMap,Qe=!!v.lightMap,Zt=!!v.bumpMap,$t=!!v.normalMap,It=!!v.displacementMap,Vt=!!v.emissiveMap,Mt=!!v.metalnessMap,L=!!v.roughnessMap,C=v.anisotropy>0,j=v.clearcoat>0,z=v.dispersion>0,X=v.iridescence>0,O=v.sheen>0,nt=v.transmission>0,tt=C&&!!v.anisotropyMap,rt=j&&!!v.clearcoatMap,ht=j&&!!v.clearcoatNormalMap,Y=j&&!!v.clearcoatRoughnessMap,ct=X&&!!v.iridescenceMap,ft=X&&!!v.iridescenceThicknessMap,Rt=O&&!!v.sheenColorMap,xt=O&&!!v.sheenRoughnessMap,wt=!!v.specularMap,Tt=!!v.specularColorMap,Kt=!!v.specularIntensityMap,V=nt&&!!v.transmissionMap,mt=nt&&!!v.thicknessMap,Q=!!v.gradientMap,it=!!v.alphaMap,yt=v.alphaTest>0,vt=!!v.alphaHash,Wt=!!v.extensions,Ee=Ti;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ee=s.toneMapping);let Ye={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:et,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:_t,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:qt,batchingColor:qt&&P._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&P.instanceColor!==null,instancingMorph:Nt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?s.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ms,alphaToCoverage:!!v.alphaToCoverage,map:me,matcap:Ot,envMap:ne,envMapMode:ne&&q.mapping,envMapCubeUVHeight:k,aoMap:U,lightMap:Qe,bumpMap:Zt,normalMap:$t,displacementMap:d&&It,emissiveMap:Vt,normalMapObjectSpace:$t&&v.normalMapType===qf,normalMapTangentSpace:$t&&v.normalMapType===Vo,metalnessMap:Mt,roughnessMap:L,anisotropy:C,anisotropyMap:tt,clearcoat:j,clearcoatMap:rt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Y,dispersion:z,iridescence:X,iridescenceMap:ct,iridescenceThicknessMap:ft,sheen:O,sheenColorMap:Rt,sheenRoughnessMap:xt,specularMap:wt,specularColorMap:Tt,specularIntensityMap:Kt,transmission:nt,transmissionMap:V,thicknessMap:mt,gradientMap:Q,opaque:v.transparent===!1&&v.blending===vs&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:yt,alphaHash:vt,combine:v.combine,mapUv:me&&x(v.map.channel),aoMapUv:U&&x(v.aoMap.channel),lightMapUv:Qe&&x(v.lightMap.channel),bumpMapUv:Zt&&x(v.bumpMap.channel),normalMapUv:$t&&x(v.normalMap.channel),displacementMapUv:It&&x(v.displacementMap.channel),emissiveMapUv:Vt&&x(v.emissiveMap.channel),metalnessMapUv:Mt&&x(v.metalnessMap.channel),roughnessMapUv:L&&x(v.roughnessMap.channel),anisotropyMapUv:tt&&x(v.anisotropyMap.channel),clearcoatMapUv:rt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(v.sheenRoughnessMap.channel),specularMapUv:wt&&x(v.specularMap.channel),specularColorMapUv:Tt&&x(v.specularColorMap.channel),specularIntensityMapUv:Kt&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:mt&&x(v.thicknessMap.channel),alphaMapUv:it&&x(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($t||C),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(me||it),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:st,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:me&&v.map.isVideoTexture===!0&&te.getTransfer(v.map.colorSpace)===de,decodeVideoTextureEmissive:Vt&&v.emissiveMap.isVideoTexture===!0&&te.getTransfer(v.emissiveMap.colorSpace)===de,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fe,flipSided:v.side===Xe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Wt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&v.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function g(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)y.push(T),y.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(_(y,v),S(y,v),y.push(s.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function _(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function w(v){let y=m[v.type],T;if(y){let D=oi[y];T=sp.clone(D.uniforms)}else T=v.uniforms;return T}function A(v,y){let T;for(let D=0,P=h.length;D<P;D++){let N=h[D];if(N.cacheKey===y){T=N,++T.usedTimes;break}}return T===void 0&&(T=new B2(s,y,v,r),h.push(T)),T}function I(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function b(v){c.remove(v)}function M(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:w,acquireProgram:A,releaseProgram:I,releaseShaderCache:b,programs:h,dispose:M}}function F2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function U2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ep(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,p){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),t++,g}function a(u,d,f,m,x,p){let g=o(u,d,f,m,x,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function c(u,d,f,m,x,p){let g=o(u,d,f,m,x,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function l(u,d){e.length>1&&e.sort(u||U2),n.length>1&&n.sort(d||Ep),i.length>1&&i.sort(d||Ep)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function k2(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Cp,s.set(n,[o])):i>=r.length?(o=new Cp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function z2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Pt};break;case"SpotLight":e={position:new W,direction:new W,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function O2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var V2=0;function H2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function G2(s){let t=new z2,e=O2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let i=new W,r=new be,o=new be;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,_=0,S=0,w=0,A=0,I=0,b=0;l.sort(H2);for(let v=0,y=l.length;v<y;v++){let T=l[v],D=T.color,P=T.intensity,N=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=D.r*P,u+=D.g*P,d+=D.b*P;else if(T.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(T.sh.coefficients[B],P);b++}else if(T.isDirectionalLight){let B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,k=e.get(T);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=T.shadow.matrix,_++}n.directional[f]=B,f++}else if(T.isSpotLight){let B=t.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(D).multiplyScalar(P),B.distance=N,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,n.spot[x]=B;let q=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,q.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[x]=q.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=F,w++}x++}else if(T.isRectAreaLight){let B=t.get(T);B.color.copy(D).multiplyScalar(P),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=B,p++}else if(T.isPointLight){let B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let q=T.shadow,k=e.get(T);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=T.shadow.matrix,S++}n.point[m]=B,m++}else if(T.isHemisphereLight){let B=t.get(T);B.skyColor.copy(T.color).multiplyScalar(P),B.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[g]=B,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let M=n.hash;(M.directionalLength!==f||M.pointLength!==m||M.spotLength!==x||M.rectAreaLength!==p||M.hemiLength!==g||M.numDirectionalShadows!==_||M.numPointShadows!==S||M.numSpotShadows!==w||M.numSpotMaps!==A||M.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=w+A-I,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=b,M.directionalLength=f,M.pointLength=m,M.spotLength=x,M.rectAreaLength=p,M.hemiLength=g,M.numDirectionalShadows=_,M.numPointShadows=S,M.numSpotShadows=w,M.numSpotMaps=A,M.numLightProbes=b,n.version=V2++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){let S=l[g];if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),f++}else if(S.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Rp(s){let t=new G2(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function W2(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Rp(s),t.set(i,[a])):r>=o.length?(a=new Rp(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X2=`uniform sampler2D shadow_pass;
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
}`;function Y2(s,t,e){let n=new xr,i=new Ht,r=new Ht,o=new Ae,a=new yr({depthPacking:hl}),c=new lc,l={},h=e.maxTextureSize,u={[wi]:Xe,[Xe]:wi,[fe]:fe},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:q2,fragmentShader:X2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new $e;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let g=this.type;this.render=function(I,b,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let v=s.getRenderTarget(),y=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ai),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==ni&&this.type===ni,N=g===ni&&this.type!==ni;for(let F=0,B=I.length;F<B;F++){let q=I[F],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let J=k.getFrameExtents();if(i.multiply(J),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,k.mapSize.y=r.y)),k.map===null||P===!0||N===!0){let ut=this.type!==ni?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new ei(i.x,i.y,ut),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let ot=k.getViewportCount();for(let ut=0;ut<ot;ut++){let st=k.getViewport(ut);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),D.viewport(o),k.updateMatrices(q,ut),n=k.getFrustum(),w(b,M,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===ni&&_(k,M),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(v,y,T)};function _(I,b){let M=t.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ei(i.x,i.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(b,null,M,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(b,null,M,f,x,null)}function S(I,b,M,v){let y=null,T=M.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)y=T;else if(y=M.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let D=y.uuid,P=b.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let F=N[P];F===void 0&&(F=y.clone(),N[P]=F,b.addEventListener("dispose",A)),y=F}if(y.visible=b.visible,y.wireframe=b.wireframe,v===ni?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=s.properties.get(y);D.light=M}return y}function w(I,b,M,v,y){if(I.visible===!1)return;if(I.layers.test(b.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===ni)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,I.matrixWorld);let P=t.update(I),N=I.material;if(Array.isArray(N)){let F=P.groups;for(let B=0,q=F.length;B<q;B++){let k=F[B],J=N[k.materialIndex];if(J&&J.visible){let ot=S(I,J,v,y);I.onBeforeShadow(s,I,b,M,P,ot,k),s.renderBufferDirect(M,null,P,ot,I,k),I.onAfterShadow(s,I,b,M,P,ot,k)}}}else if(N.visible){let F=S(I,N,v,y);I.onBeforeShadow(s,I,b,M,P,F,null),s.renderBufferDirect(M,null,P,F,I,null),I.onAfterShadow(s,I,b,M,P,F,null)}}let D=I.children;for(let P=0,N=D.length;P<N;P++)w(D[P],b,M,v,y)}function A(I){I.target.removeEventListener("dispose",A);for(let M in l){let v=l[M],y=I.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var j2={[Mc]:bc,[Sc]:Ec,[Ac]:Cc,[ys]:Tc,[bc]:Mc,[Ec]:Sc,[Cc]:Ac,[Tc]:ys};function Z2(s,t){function e(){let V=!1,mt=new Ae,Q=null,it=new Ae(0,0,0,0);return{setMask:function(yt){Q!==yt&&!V&&(s.colorMask(yt,yt,yt,yt),Q=yt)},setLocked:function(yt){V=yt},setClear:function(yt,vt,Wt,Ee,Ye){Ye===!0&&(yt*=Ee,vt*=Ee,Wt*=Ee),mt.set(yt,vt,Wt,Ee),it.equals(mt)===!1&&(s.clearColor(yt,vt,Wt,Ee),it.copy(mt))},reset:function(){V=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let V=!1,mt=!1,Q=null,it=null,yt=null;return{setReversed:function(vt){if(mt!==vt){let Wt=t.get("EXT_clip_control");mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=yt;yt=null,this.setClear(Ee)}mt=vt},getReversed:function(){return mt},setTest:function(vt){vt?dt(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(vt){Q!==vt&&!V&&(s.depthMask(vt),Q=vt)},setFunc:function(vt){if(mt&&(vt=j2[vt]),it!==vt){switch(vt){case Mc:s.depthFunc(s.NEVER);break;case bc:s.depthFunc(s.ALWAYS);break;case Sc:s.depthFunc(s.LESS);break;case ys:s.depthFunc(s.LEQUAL);break;case Ac:s.depthFunc(s.EQUAL);break;case Tc:s.depthFunc(s.GEQUAL);break;case Ec:s.depthFunc(s.GREATER);break;case Cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=vt}},setLocked:function(vt){V=vt},setClear:function(vt){yt!==vt&&(mt&&(vt=1-vt),s.clearDepth(vt),yt=vt)},reset:function(){V=!1,Q=null,it=null,yt=null,mt=!1}}}function i(){let V=!1,mt=null,Q=null,it=null,yt=null,vt=null,Wt=null,Ee=null,Ye=null;return{setTest:function(ue){V||(ue?dt(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(ue){mt!==ue&&!V&&(s.stencilMask(ue),mt=ue)},setFunc:function(ue,Bn,hi){(Q!==ue||it!==Bn||yt!==hi)&&(s.stencilFunc(ue,Bn,hi),Q=ue,it=Bn,yt=hi)},setOp:function(ue,Bn,hi){(vt!==ue||Wt!==Bn||Ee!==hi)&&(s.stencilOp(ue,Bn,hi),vt=ue,Wt=Bn,Ee=hi)},setLocked:function(ue){V=ue},setClear:function(ue){Ye!==ue&&(s.clearStencil(ue),Ye=ue)},reset:function(){V=!1,mt=null,Q=null,it=null,yt=null,vt=null,Wt=null,Ee=null,Ye=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,_=null,S=null,w=null,A=null,I=null,b=new Pt(0,0,0),M=0,v=!1,y=null,T=null,D=null,P=null,N=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=q>=2);let J=null,ot={},ut=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),Ft=new Ae().fromArray(ut),et=new Ae().fromArray(st);function lt(V,mt,Q,it){let yt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(V,vt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<Q;Wt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(mt+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return vt}let _t={};_t[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(s.DEPTH_TEST),o.setFunc(ys),Zt(!1),$t(Wh),dt(s.CULL_FACE),U(Ai);function dt(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Ct(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Nt(V,mt){return u[V]!==mt?(s.bindFramebuffer(V,mt),u[V]=mt,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=mt),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function qt(V,mt){let Q=f,it=!1;if(V){Q=d.get(mt),Q===void 0&&(Q=[],d.set(mt,Q));let yt=V.textures;if(Q.length!==yt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Wt=yt.length;vt<Wt;vt++)Q[vt]=s.COLOR_ATTACHMENT0+vt;Q.length=yt.length,it=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,it=!0);it&&s.drawBuffers(Q)}function me(V){return m!==V?(s.useProgram(V),m=V,!0):!1}let Ot={[qi]:s.FUNC_ADD,[xf]:s.FUNC_SUBTRACT,[vf]:s.FUNC_REVERSE_SUBTRACT};Ot[yf]=s.MIN,Ot[_f]=s.MAX;let ne={[wf]:s.ZERO,[Mf]:s.ONE,[bf]:s.SRC_COLOR,[Ka]:s.SRC_ALPHA,[Rf]:s.SRC_ALPHA_SATURATE,[Ef]:s.DST_COLOR,[Af]:s.DST_ALPHA,[Sf]:s.ONE_MINUS_SRC_COLOR,[Ja]:s.ONE_MINUS_SRC_ALPHA,[Cf]:s.ONE_MINUS_DST_COLOR,[Tf]:s.ONE_MINUS_DST_ALPHA,[If]:s.CONSTANT_COLOR,[Pf]:s.ONE_MINUS_CONSTANT_COLOR,[Lf]:s.CONSTANT_ALPHA,[Bf]:s.ONE_MINUS_CONSTANT_ALPHA};function U(V,mt,Q,it,yt,vt,Wt,Ee,Ye,ue){if(V===Ai){x===!0&&(Ct(s.BLEND),x=!1);return}if(x===!1&&(dt(s.BLEND),x=!0),V!==gf){if(V!==p||ue!==v){if((g!==qi||w!==qi)&&(s.blendEquation(s.FUNC_ADD),g=qi,w=qi),ue)switch(V){case vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFunc(s.ONE,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,S=null,A=null,I=null,b.set(0,0,0),M=0,p=V,v=ue}return}yt=yt||mt,vt=vt||Q,Wt=Wt||it,(mt!==g||yt!==w)&&(s.blendEquationSeparate(Ot[mt],Ot[yt]),g=mt,w=yt),(Q!==_||it!==S||vt!==A||Wt!==I)&&(s.blendFuncSeparate(ne[Q],ne[it],ne[vt],ne[Wt]),_=Q,S=it,A=vt,I=Wt),(Ee.equals(b)===!1||Ye!==M)&&(s.blendColor(Ee.r,Ee.g,Ee.b,Ye),b.copy(Ee),M=Ye),p=V,v=!1}function Qe(V,mt){V.side===fe?Ct(s.CULL_FACE):dt(s.CULL_FACE);let Q=V.side===Xe;mt&&(Q=!Q),Zt(Q),V.blending===vs&&V.transparent===!1?U(Ai):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let it=V.stencilWrite;a.setTest(it),it&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Vt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(V){y!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),y=V)}function $t(V){V!==pf?(dt(s.CULL_FACE),V!==T&&(V===Wh?s.cullFace(s.BACK):V===mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),T=V}function It(V){V!==D&&(B&&s.lineWidth(V),D=V)}function Vt(V,mt,Q){V?(dt(s.POLYGON_OFFSET_FILL),(P!==mt||N!==Q)&&(s.polygonOffset(mt,Q),P=mt,N=Q)):Ct(s.POLYGON_OFFSET_FILL)}function Mt(V){V?dt(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function L(V){V===void 0&&(V=s.TEXTURE0+F-1),J!==V&&(s.activeTexture(V),J=V)}function C(V,mt,Q){Q===void 0&&(J===null?Q=s.TEXTURE0+F-1:Q=J);let it=ot[Q];it===void 0&&(it={type:void 0,texture:void 0},ot[Q]=it),(it.type!==V||it.texture!==mt)&&(J!==Q&&(s.activeTexture(Q),J=Q),s.bindTexture(V,mt||_t[V]),it.type=V,it.texture=mt)}function j(){let V=ot[J];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function O(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(V){Ft.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),Ft.copy(V))}function xt(V){et.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function wt(V,mt){let Q=l.get(mt);Q===void 0&&(Q=new WeakMap,l.set(mt,Q));let it=Q.get(V);it===void 0&&(it=s.getUniformBlockIndex(mt,V.name),Q.set(V,it))}function Tt(V,mt){let it=l.get(mt).get(V);c.get(mt)!==it&&(s.uniformBlockBinding(mt,it,V.__bindingPointIndex),c.set(mt,it))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,ot={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,_=null,S=null,w=null,A=null,I=null,b=new Pt(0,0,0),M=0,v=!1,y=null,T=null,D=null,P=null,N=null,Ft.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ct,bindFramebuffer:Nt,drawBuffers:qt,useProgram:me,setBlending:U,setMaterial:Qe,setFlipSided:Zt,setCullFace:$t,setLineWidth:It,setPolygonOffset:Vt,setScissorTest:Mt,activeTexture:L,bindTexture:C,unbindTexture:j,compressedTexImage2D:z,compressedTexImage3D:X,texImage2D:ct,texImage3D:ft,updateUBOMapping:wt,uniformBlockBinding:Tt,texStorage2D:ht,texStorage3D:Y,texSubImage2D:O,texSubImage3D:nt,compressedTexSubImage2D:tt,compressedTexSubImage3D:rt,scissor:Rt,viewport:xt,reset:Kt}}function $2(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return f?new OffscreenCanvas(L,C):fr("canvas")}function x(L,C,j){let z=1,X=Mt(L);if((X.width>j||X.height>j)&&(z=j/Math.max(X.width,X.height)),z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let O=Math.floor(z*X.width),nt=Math.floor(z*X.height);u===void 0&&(u=m(O,nt));let tt=C?m(O,nt):u;return tt.width=O,tt.height=nt,tt.getContext("2d").drawImage(L,0,0,O,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+O+"x"+nt+")."),tt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),L;return L}function p(L){return L.generateMipmaps}function g(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,C,j,z,X=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let O=C;if(C===s.RED&&(j===s.FLOAT&&(O=s.R32F),j===s.HALF_FLOAT&&(O=s.R16F),j===s.UNSIGNED_BYTE&&(O=s.R8)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(O=s.R8UI),j===s.UNSIGNED_SHORT&&(O=s.R16UI),j===s.UNSIGNED_INT&&(O=s.R32UI),j===s.BYTE&&(O=s.R8I),j===s.SHORT&&(O=s.R16I),j===s.INT&&(O=s.R32I)),C===s.RG&&(j===s.FLOAT&&(O=s.RG32F),j===s.HALF_FLOAT&&(O=s.RG16F),j===s.UNSIGNED_BYTE&&(O=s.RG8)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(O=s.RG8UI),j===s.UNSIGNED_SHORT&&(O=s.RG16UI),j===s.UNSIGNED_INT&&(O=s.RG32UI),j===s.BYTE&&(O=s.RG8I),j===s.SHORT&&(O=s.RG16I),j===s.INT&&(O=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(O=s.RGB8UI),j===s.UNSIGNED_SHORT&&(O=s.RGB16UI),j===s.UNSIGNED_INT&&(O=s.RGB32UI),j===s.BYTE&&(O=s.RGB8I),j===s.SHORT&&(O=s.RGB16I),j===s.INT&&(O=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(O=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(O=s.RGBA16UI),j===s.UNSIGNED_INT&&(O=s.RGBA32UI),j===s.BYTE&&(O=s.RGBA8I),j===s.SHORT&&(O=s.RGBA16I),j===s.INT&&(O=s.RGBA32I)),C===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(O=s.RGB9_E5),C===s.RGBA){let nt=X?ro:te.getTransfer(z);j===s.FLOAT&&(O=s.RGBA32F),j===s.HALF_FLOAT&&(O=s.RGBA16F),j===s.UNSIGNED_BYTE&&(O=nt===de?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(O=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(O=s.RGB5_A1)}return(O===s.R16F||O===s.R32F||O===s.RG16F||O===s.RG32F||O===s.RGBA16F||O===s.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function w(L,C){let j;return L?C===null||C===$i||C===Is?j=s.DEPTH24_STENCIL8:C===ri?j=s.DEPTH32F_STENCIL8:C===Mr&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===$i||C===Is?j=s.DEPTH_COMPONENT24:C===ri?j=s.DEPTH_COMPONENT32F:C===Mr&&(j=s.DEPTH_COMPONENT16),j}function A(L,C){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==zn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function I(L){let C=L.target;C.removeEventListener("dispose",I),M(C),C.isVideoTexture&&h.delete(C)}function b(L){let C=L.target;C.removeEventListener("dispose",b),y(C)}function M(L){let C=n.get(L);if(C.__webglInit===void 0)return;let j=L.source,z=d.get(j);if(z){let X=z[C.__cacheKey];X.usedTimes--,X.usedTimes===0&&v(L),Object.keys(z).length===0&&d.delete(j)}n.remove(L)}function v(L){let C=n.get(L);s.deleteTexture(C.__webglTexture);let j=L.source,z=d.get(j);delete z[C.__cacheKey],o.memory.textures--}function y(L){let C=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(C.__webglFramebuffer[z]))for(let X=0;X<C.__webglFramebuffer[z].length;X++)s.deleteFramebuffer(C.__webglFramebuffer[z][X]);else s.deleteFramebuffer(C.__webglFramebuffer[z]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[z])}else{if(Array.isArray(C.__webglFramebuffer))for(let z=0;z<C.__webglFramebuffer.length;z++)s.deleteFramebuffer(C.__webglFramebuffer[z]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let z=0;z<C.__webglColorRenderbuffer.length;z++)C.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[z]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let j=L.textures;for(let z=0,X=j.length;z<X;z++){let O=n.get(j[z]);O.__webglTexture&&(s.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(j[z])}n.remove(L)}let T=0;function D(){T=0}function P(){let L=T;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),T+=1,L}function N(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function F(L,C){let j=n.get(L);if(L.isVideoTexture&&It(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){let z=L.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(j,L,C);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function B(L,C){let j=n.get(L);if(L.version>0&&j.__version!==L.version){et(j,L,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function q(L,C){let j=n.get(L);if(L.version>0&&j.__version!==L.version){et(j,L,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function k(L,C){let j=n.get(L);if(L.version>0&&j.__version!==L.version){lt(j,L,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}let J={[_s]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},ot={[bn]:s.NEAREST,[Gf]:s.NEAREST_MIPMAP_NEAREST,[No]:s.NEAREST_MIPMAP_LINEAR,[zn]:s.LINEAR,[Pc]:s.LINEAR_MIPMAP_NEAREST,[ii]:s.LINEAR_MIPMAP_LINEAR},ut={[Xf]:s.NEVER,[Jf]:s.ALWAYS,[Yf]:s.LESS,[ru]:s.LEQUAL,[jf]:s.EQUAL,[Kf]:s.GEQUAL,[Zf]:s.GREATER,[$f]:s.NOTEQUAL};function st(L,C){if(C.type===ri&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===zn||C.magFilter===Pc||C.magFilter===No||C.magFilter===ii||C.minFilter===zn||C.minFilter===Pc||C.minFilter===No||C.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,J[C.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,J[C.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,J[C.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ot[C.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ot[C.minFilter]),C.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ut[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bn||C.minFilter!==No&&C.minFilter!==ii||C.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ft(L,C){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",I));let z=C.source,X=d.get(z);X===void 0&&(X={},d.set(z,X));let O=N(C);if(O!==L.__cacheKey){X[O]===void 0&&(X[O]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),X[O].usedTimes++;let nt=X[L.__cacheKey];nt!==void 0&&(X[L.__cacheKey].usedTimes--,nt.usedTimes===0&&v(C)),L.__cacheKey=O,L.__webglTexture=X[O].texture}return j}function et(L,C,j){let z=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(z=s.TEXTURE_3D);let X=Ft(L,C),O=C.source;e.bindTexture(z,L.__webglTexture,s.TEXTURE0+j);let nt=n.get(O);if(O.version!==nt.__version||X===!0){e.activeTexture(s.TEXTURE0+j);let tt=te.getPrimaries(te.workingColorSpace),rt=C.colorSpace===Ei?null:te.getPrimaries(C.colorSpace),ht=C.colorSpace===Ei||tt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Y=x(C.image,!1,i.maxTextureSize);Y=Vt(C,Y);let ct=r.convert(C.format,C.colorSpace),ft=r.convert(C.type),Rt=S(C.internalFormat,ct,ft,C.colorSpace,C.isVideoTexture);st(z,C);let xt,wt=C.mipmaps,Tt=C.isVideoTexture!==!0,Kt=nt.__version===void 0||X===!0,V=O.dataReady,mt=A(C,Y);if(C.isDepthTexture)Rt=w(C.format===ws,C.type),Kt&&(Tt?e.texStorage2D(s.TEXTURE_2D,1,Rt,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,Rt,Y.width,Y.height,0,ct,ft,null));else if(C.isDataTexture)if(wt.length>0){Tt&&Kt&&e.texStorage2D(s.TEXTURE_2D,mt,Rt,wt[0].width,wt[0].height);for(let Q=0,it=wt.length;Q<it;Q++)xt=wt[Q],Tt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,xt.width,xt.height,ct,ft,xt.data):e.texImage2D(s.TEXTURE_2D,Q,Rt,xt.width,xt.height,0,ct,ft,xt.data);C.generateMipmaps=!1}else Tt?(Kt&&e.texStorage2D(s.TEXTURE_2D,mt,Rt,Y.width,Y.height),V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Y.width,Y.height,ct,ft,Y.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,Y.width,Y.height,0,ct,ft,Y.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Tt&&Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Rt,wt[0].width,wt[0].height,Y.depth);for(let Q=0,it=wt.length;Q<it;Q++)if(xt=wt[Q],C.format!==Tn)if(ct!==null)if(Tt){if(V)if(C.layerUpdates.size>0){let yt=uu(xt.width,xt.height,C.format,C.type);for(let vt of C.layerUpdates){let Wt=xt.data.subarray(vt*yt/xt.data.BYTES_PER_ELEMENT,(vt+1)*yt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,vt,xt.width,xt.height,1,ct,Wt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,xt.width,xt.height,Y.depth,ct,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Rt,xt.width,xt.height,Y.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?V&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,xt.width,xt.height,Y.depth,ct,ft,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Rt,xt.width,xt.height,Y.depth,0,ct,ft,xt.data)}else{Tt&&Kt&&e.texStorage2D(s.TEXTURE_2D,mt,Rt,wt[0].width,wt[0].height);for(let Q=0,it=wt.length;Q<it;Q++)xt=wt[Q],C.format!==Tn?ct!==null?Tt?V&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,xt.width,xt.height,ct,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Rt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,xt.width,xt.height,ct,ft,xt.data):e.texImage2D(s.TEXTURE_2D,Q,Rt,xt.width,xt.height,0,ct,ft,xt.data)}else if(C.isDataArrayTexture)if(Tt){if(Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Rt,Y.width,Y.height,Y.depth),V)if(C.layerUpdates.size>0){let Q=uu(Y.width,Y.height,C.format,C.type);for(let it of C.layerUpdates){let yt=Y.data.subarray(it*Q/Y.data.BYTES_PER_ELEMENT,(it+1)*Q/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,Y.width,Y.height,1,ct,ft,yt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ct,ft,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,Y.width,Y.height,Y.depth,0,ct,ft,Y.data);else if(C.isData3DTexture)Tt?(Kt&&e.texStorage3D(s.TEXTURE_3D,mt,Rt,Y.width,Y.height,Y.depth),V&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ct,ft,Y.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,Y.width,Y.height,Y.depth,0,ct,ft,Y.data);else if(C.isFramebufferTexture){if(Kt)if(Tt)e.texStorage2D(s.TEXTURE_2D,mt,Rt,Y.width,Y.height);else{let Q=Y.width,it=Y.height;for(let yt=0;yt<mt;yt++)e.texImage2D(s.TEXTURE_2D,yt,Rt,Q,it,0,ct,ft,null),Q>>=1,it>>=1}}else if(wt.length>0){if(Tt&&Kt){let Q=Mt(wt[0]);e.texStorage2D(s.TEXTURE_2D,mt,Rt,Q.width,Q.height)}for(let Q=0,it=wt.length;Q<it;Q++)xt=wt[Q],Tt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ct,ft,xt):e.texImage2D(s.TEXTURE_2D,Q,Rt,ct,ft,xt);C.generateMipmaps=!1}else if(Tt){if(Kt){let Q=Mt(Y);e.texStorage2D(s.TEXTURE_2D,mt,Rt,Q.width,Q.height)}V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,ft,Y)}else e.texImage2D(s.TEXTURE_2D,0,Rt,ct,ft,Y);p(C)&&g(z),nt.__version=O.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function lt(L,C,j){if(C.image.length!==6)return;let z=Ft(L,C),X=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let O=n.get(X);if(X.version!==O.__version||z===!0){e.activeTexture(s.TEXTURE0+j);let nt=te.getPrimaries(te.workingColorSpace),tt=C.colorSpace===Ei?null:te.getPrimaries(C.colorSpace),rt=C.colorSpace===Ei||nt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ht=C.isCompressedTexture||C.image[0].isCompressedTexture,Y=C.image[0]&&C.image[0].isDataTexture,ct=[];for(let it=0;it<6;it++)!ht&&!Y?ct[it]=x(C.image[it],!0,i.maxCubemapSize):ct[it]=Y?C.image[it].image:C.image[it],ct[it]=Vt(C,ct[it]);let ft=ct[0],Rt=r.convert(C.format,C.colorSpace),xt=r.convert(C.type),wt=S(C.internalFormat,Rt,xt,C.colorSpace),Tt=C.isVideoTexture!==!0,Kt=O.__version===void 0||z===!0,V=X.dataReady,mt=A(C,ft);st(s.TEXTURE_CUBE_MAP,C);let Q;if(ht){Tt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,wt,ft.width,ft.height);for(let it=0;it<6;it++){Q=ct[it].mipmaps;for(let yt=0;yt<Q.length;yt++){let vt=Q[yt];C.format!==Tn?Rt!==null?Tt?V&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,0,0,vt.width,vt.height,Rt,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,wt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,0,0,vt.width,vt.height,Rt,xt,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt,wt,vt.width,vt.height,0,Rt,xt,vt.data)}}}else{if(Q=C.mipmaps,Tt&&Kt){Q.length>0&&mt++;let it=Mt(ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,wt,it.width,it.height)}for(let it=0;it<6;it++)if(Y){Tt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ct[it].width,ct[it].height,Rt,xt,ct[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,wt,ct[it].width,ct[it].height,0,Rt,xt,ct[it].data);for(let yt=0;yt<Q.length;yt++){let Wt=Q[yt].image[it].image;Tt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,0,0,Wt.width,Wt.height,Rt,xt,Wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,wt,Wt.width,Wt.height,0,Rt,xt,Wt.data)}}else{Tt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt,xt,ct[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,wt,Rt,xt,ct[it]);for(let yt=0;yt<Q.length;yt++){let vt=Q[yt];Tt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,0,0,Rt,xt,vt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,yt+1,wt,Rt,xt,vt.image[it])}}}p(C)&&g(s.TEXTURE_CUBE_MAP),O.__version=X.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function _t(L,C,j,z,X,O){let nt=r.convert(j.format,j.colorSpace),tt=r.convert(j.type),rt=S(j.internalFormat,nt,tt,j.colorSpace),ht=n.get(C),Y=n.get(j);if(Y.__renderTarget=C,!ht.__hasExternalTextures){let ct=Math.max(1,C.width>>O),ft=Math.max(1,C.height>>O);X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?e.texImage3D(X,O,rt,ct,ft,C.depth,0,nt,tt,null):e.texImage2D(X,O,rt,ct,ft,0,nt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),$t(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,X,Y.__webglTexture,0,Zt(C)):(X===s.TEXTURE_2D||X>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,X,Y.__webglTexture,O),e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(L,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),C.depthBuffer){let z=C.depthTexture,X=z&&z.isDepthTexture?z.type:null,O=w(C.stencilBuffer,X),nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=Zt(C);$t(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,O,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,O,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,O,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,L)}else{let z=C.textures;for(let X=0;X<z.length;X++){let O=z[X],nt=r.convert(O.format,O.colorSpace),tt=r.convert(O.type),rt=S(O.internalFormat,nt,tt,O.colorSpace),ht=Zt(C);j&&$t(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,rt,C.width,C.height):$t(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,rt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,rt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(C.depthTexture);z.__renderTarget=C,(!z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let X=z.__webglTexture,O=Zt(C);if(C.depthTexture.format===xs)$t(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,X,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,X,0);else if(C.depthTexture.format===ws)$t(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,X,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Nt(L){let C=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let z=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),z){let X=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,z.removeEventListener("dispose",X)};z.addEventListener("dispose",X),C.__depthDisposeCallback=X}C.__boundDepthTexture=z}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ct(C.__webglFramebuffer,L)}else if(j){C.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[z]),C.__webglDepthbuffer[z]===void 0)C.__webglDepthbuffer[z]=s.createRenderbuffer(),dt(C.__webglDepthbuffer[z],L,!1);else{let X=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=C.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,O),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,O)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),dt(C.__webglDepthbuffer,L,!1);else{let z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,X)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(L,C,j){let z=n.get(L);C!==void 0&&_t(z.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Nt(L)}function me(L){let C=L.texture,j=n.get(L),z=n.get(C);L.addEventListener("dispose",b);let X=L.textures,O=L.isWebGLCubeRenderTarget===!0,nt=X.length>1;if(nt||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=C.version,o.memory.textures++),O){j.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[tt]=[];for(let rt=0;rt<C.mipmaps.length;rt++)j.__webglFramebuffer[tt][rt]=s.createFramebuffer()}else j.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let tt=0;tt<C.mipmaps.length;tt++)j.__webglFramebuffer[tt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(nt)for(let tt=0,rt=X.length;tt<rt;tt++){let ht=n.get(X[tt]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&$t(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let tt=0;tt<X.length;tt++){let rt=X[tt];j.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[tt]);let ht=r.convert(rt.format,rt.colorSpace),Y=r.convert(rt.type),ct=S(rt.internalFormat,ht,Y,rt.colorSpace,L.isXRRenderTarget===!0),ft=Zt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,ct,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,j.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(O){e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),st(s.TEXTURE_CUBE_MAP,C);for(let tt=0;tt<6;tt++)if(C.mipmaps&&C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)_t(j.__webglFramebuffer[tt][rt],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,rt);else _t(j.__webglFramebuffer[tt],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);p(C)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let tt=0,rt=X.length;tt<rt;tt++){let ht=X[tt],Y=n.get(ht);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture),st(s.TEXTURE_2D,ht),_t(j.__webglFramebuffer,L,ht,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,0),p(ht)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,z.__webglTexture),st(tt,C),C.mipmaps&&C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)_t(j.__webglFramebuffer[rt],L,C,s.COLOR_ATTACHMENT0,tt,rt);else _t(j.__webglFramebuffer,L,C,s.COLOR_ATTACHMENT0,tt,0);p(C)&&g(tt),e.unbindTexture()}L.depthBuffer&&Nt(L)}function Ot(L){let C=L.textures;for(let j=0,z=C.length;j<z;j++){let X=C[j];if(p(X)){let O=_(L),nt=n.get(X).__webglTexture;e.bindTexture(O,nt),g(O),e.unbindTexture()}}}let ne=[],U=[];function Qe(L){if(L.samples>0){if($t(L)===!1){let C=L.textures,j=L.width,z=L.height,X=s.COLOR_BUFFER_BIT,O=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=n.get(L),tt=C.length>1;if(tt)for(let rt=0;rt<C.length;rt++)e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let rt=0;rt<C.length;rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(X|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(X|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,nt.__webglColorRenderbuffer[rt]);let ht=n.get(C[rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,j,z,0,0,j,z,X,s.NEAREST),c===!0&&(ne.length=0,U.length=0,ne.push(s.COLOR_ATTACHMENT0+rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ne.push(O),U.push(O),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let rt=0;rt<C.length;rt++){e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[rt]);let ht=n.get(C[rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let C=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Zt(L){return Math.min(i.maxSamples,L.samples)}function $t(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function It(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Vt(L,C){let j=L.colorSpace,z=L.format,X=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Ms&&j!==Ei&&(te.getTransfer(j)===de?(z!==Tn||X!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=qt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=$t}function K2(s,t){function e(n,i=Ei){let r,o=te.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===Bc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return s.BYTE;if(n===$h)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Lc)return s.INT;if(n===$i)return s.UNSIGNED_INT;if(n===ri)return s.FLOAT;if(n===br)return s.HALF_FLOAT;if(n===Jh)return s.ALPHA;if(n===Qh)return s.RGB;if(n===Tn)return s.RGBA;if(n===tu)return s.LUMINANCE;if(n===eu)return s.LUMINANCE_ALPHA;if(n===xs)return s.DEPTH_COMPONENT;if(n===ws)return s.DEPTH_STENCIL;if(n===nu)return s.RED;if(n===Nc)return s.RED_INTEGER;if(n===iu)return s.RG;if(n===Fc)return s.RG_INTEGER;if(n===Uc)return s.RGBA_INTEGER;if(n===Fo||n===Uo||n===ko||n===zo)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===zc||n===Oc||n===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Gc||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Gc)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Xc||n===Yc||n===jc||n===Zc||n===$c||n===Kc||n===Jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===rl||n===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===al||n===cl||n===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var J2={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J2)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Q2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new sn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:Q2,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Mi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new Su,p=e.getContextAttributes(),g=null,_=null,S=[],w=[],A=new Ht,I=null,b=new qe;b.viewport=new Ae;let M=new qe;M.viewport=new Ae;let v=[b,M],y=new _c,T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let lt=S[et];return lt===void 0&&(lt=new Go,S[et]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(et){let lt=S[et];return lt===void 0&&(lt=new Go,S[et]=lt),lt.getGripSpace()},this.getHand=function(et){let lt=S[et];return lt===void 0&&(lt=new Go,S[et]=lt),lt.getHandSpace()};function P(et){let lt=w.indexOf(et.inputSource);if(lt===-1)return;let _t=S[lt];_t!==void 0&&(_t.update(et.inputSource,et.frame,l||o),_t.dispatchEvent({type:et.type,data:et.inputSource}))}function N(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",F);for(let et=0;et<S.length;et++){let lt=w[et];lt!==null&&(w[et]=null,S[et].disconnect(lt))}T=null,D=null,x.reset(),t.setRenderTarget(g),f=null,d=null,u=null,i=null,_=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",N),i.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let _t=null,dt=null,Ct=null;p.depth&&(Ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=p.stencil?ws:xs,dt=p.stencil?Is:$i);let Nt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ei(d.textureWidth,d.textureHeight,{format:Tn,type:si,depthTexture:new Mo(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ei(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(et){for(let lt=0;lt<et.removed.length;lt++){let _t=et.removed[lt],dt=w.indexOf(_t);dt>=0&&(w[dt]=null,S[dt].disconnect(_t))}for(let lt=0;lt<et.added.length;lt++){let _t=et.added[lt],dt=w.indexOf(_t);if(dt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=w.length){w.push(_t),dt=Nt;break}else if(w[Nt]===null){w[Nt]=_t,dt=Nt;break}if(dt===-1)break}let Ct=S[dt];Ct&&Ct.connect(_t)}}let B=new W,q=new W;function k(et,lt,_t){B.setFromMatrixPosition(lt.matrixWorld),q.setFromMatrixPosition(_t.matrixWorld);let dt=B.distanceTo(q),Ct=lt.projectionMatrix.elements,Nt=_t.projectionMatrix.elements,qt=Ct[14]/(Ct[10]-1),me=Ct[14]/(Ct[10]+1),Ot=(Ct[9]+1)/Ct[5],ne=(Ct[9]-1)/Ct[5],U=(Ct[8]-1)/Ct[0],Qe=(Nt[8]+1)/Nt[0],Zt=qt*U,$t=qt*Qe,It=dt/(-U+Qe),Vt=It*-U;if(lt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Vt),et.translateZ(It),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ct[10]===-1)et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Mt=qt+It,L=me+It,C=Zt-Vt,j=$t+(dt-Vt),z=Ot*me/L*Mt,X=ne*me/L*Mt;et.projectionMatrix.makePerspective(C,j,z,X,Mt,L),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function J(et,lt){lt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(lt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let lt=et.near,_t=et.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),y.near=M.near=b.near=lt,y.far=M.far=b.far=_t,(T!==y.near||D!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,D=y.far),b.layers.mask=et.layers.mask|2,M.layers.mask=et.layers.mask|4,y.layers.mask=b.layers.mask|M.layers.mask;let dt=et.parent,Ct=y.cameras;J(y,dt);for(let Nt=0;Nt<Ct.length;Nt++)J(Ct[Nt],dt);Ct.length===2?k(y,b,M):y.projectionMatrix.copy(b.projectionMatrix),ot(et,y,dt)};function ot(et,lt,_t){_t===null?et.matrix.copy(lt.matrixWorld):(et.matrix.copy(_t.matrixWorld),et.matrix.invert(),et.matrix.multiply(lt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ao*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(et){c=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ut=null;function st(et,lt){if(h=lt.getViewerPose(l||o),m=lt,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let dt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let Nt=0;Nt<_t.length;Nt++){let qt=_t[Nt],me=null;if(f!==null)me=f.getViewport(qt);else{let ne=u.getViewSubImage(d,qt);me=ne.viewport,Nt===0&&(t.setRenderTargetTextures(_,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(_))}let Ot=v[Nt];Ot===void 0&&(Ot=new qe,Ot.layers.enable(Nt),Ot.viewport=new Ae,v[Nt]=Ot),Ot.matrix.fromArray(qt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(qt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(me.x,me.y,me.width,me.height),Nt===0&&(y.matrix.copy(Ot.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(Ot)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Nt=u.getDepthInformation(_t[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,i.renderState)}}for(let _t=0;_t<S.length;_t++){let dt=w[_t],Ct=S[_t];dt!==null&&Ct!==void 0&&Ct.update(dt,lt,l||o)}ut&&ut(et,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let Ft=new Ip;Ft.setAnimationLoop(st),this.setAnimationLoop=function(et){ut=et},this.dispose=function(){}}},Ds=new gn,e_=new be;function n_(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,cu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,S,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,_,S):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Xe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Xe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,w=_.envMapRotation;S&&(p.envMap.value=S,Ds.copy(w),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),p.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(Ds)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i_(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,S){let w=S.program;n.uniformBlockBinding(_,w)}function l(_,S){let w=i[_.id];w===void 0&&(m(_),w=h(_),i[_.id]=w,_.addEventListener("dispose",p));let A=S.program;n.updateUBOMapping(_,A);let I=t.render.frame;r[_.id]!==I&&(d(_),r[_.id]=I)}function h(_){let S=u();_.__bindingPointIndex=S;let w=s.createBuffer(),A=_.__size,I=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,A,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,w),w}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let S=i[_.id],w=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let I=0,b=w.length;I<b;I++){let M=Array.isArray(w[I])?w[I]:[w[I]];for(let v=0,y=M.length;v<y;v++){let T=M[v];if(f(T,I,v,A)===!0){let D=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],N=0;for(let F=0;F<P.length;F++){let B=P[F],q=x(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,D+N,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,S,w,A){let I=_.value,b=S+"_"+w;if(A[b]===void 0)return typeof I=="number"||typeof I=="boolean"?A[b]=I:A[b]=I.clone(),!0;{let M=A[b];if(typeof I=="number"||typeof I=="boolean"){if(M!==I)return A[b]=I,!0}else if(M.equals(I)===!1)return M.copy(I),!0}return!1}function m(_){let S=_.uniforms,w=0,A=16;for(let b=0,M=S.length;b<M;b++){let v=Array.isArray(S[b])?S[b]:[S[b]];for(let y=0,T=v.length;y<T;y++){let D=v[y],P=Array.isArray(D.value)?D.value:[D.value];for(let N=0,F=P.length;N<F;N++){let B=P[N],q=x(B),k=w%A,J=k%q.boundary,ot=k+J;w+=J,ot!==0&&A-ot<q.storage&&(w+=A-ot),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=w,w+=q.storage}}}let I=w%A;return I>0&&(w+=A-I),_.__size=w,_.__cache={},this}function x(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function p(_){let S=_.target;S.removeEventListener("dispose",p);let w=o.indexOf(S.__bindingPointIndex);o.splice(w,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}var ml=class{constructor(t={}){let{canvas:e=Qf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,_=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=Ti,this.toneMappingExposure=1;let w=this,A=!1,I=0,b=0,M=null,v=-1,y=null,T=new Ae,D=new Ae,P=null,N=new Pt(0),F=0,B=e.width,q=e.height,k=1,J=null,ot=null,ut=new Ae(0,0,B,q),st=new Ae(0,0,B,q),Ft=!1,et=new xr,lt=!1,_t=!1;this.transmissionResolutionScale=1;let dt=new be,Ct=new be,Nt=new W,qt=new Ae,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function ne(){return M===null?k:1}let U=n;function Qe(R,H){return e.getContext(R,H)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"172"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let H="webgl2";if(U=Qe(H,R),U===null)throw Qe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Zt,$t,It,Vt,Mt,L,C,j,z,X,O,nt,tt,rt,ht,Y,ct,ft,Rt,xt,wt,Tt,Kt,V;function mt(){Zt=new _y(U),Zt.init(),Tt=new K2(U,Zt),$t=new py(U,Zt,t,Tt),It=new Z2(U,Zt),$t.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),Vt=new by(U),Mt=new F2,L=new $2(U,Zt,It,Mt,$t,Tt,Vt),C=new gy(w),j=new yy(w),z=new I1(U),Kt=new dy(U,z),X=new wy(U,z,Vt,Kt),O=new Ay(U,X,z,Vt),Rt=new Sy(U,$t,L),Y=new my(Mt),nt=new N2(w,C,j,Zt,$t,Kt,Y),tt=new n_(w,Mt),rt=new k2,ht=new W2(Zt),ft=new uy(w,C,j,It,O,f,c),ct=new Y2(w,O,$t),V=new i_(U,Vt,$t,It),xt=new fy(U,Zt,Vt),wt=new My(U,Zt,Vt),Vt.programs=nt.programs,w.capabilities=$t,w.extensions=Zt,w.properties=Mt,w.renderLists=rt,w.shadowMap=ct,w.state=It,w.info=Vt}mt();let Q=new Au(w,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=Zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(B,q,!1))},this.getSize=function(R){return R.set(B,q)},this.setSize=function(R,H,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,q=H,e.width=Math.floor(R*k),e.height=Math.floor(H*k),Z===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(B*k,q*k).floor()},this.setDrawingBufferSize=function(R,H,Z){B=R,q=H,k=Z,e.width=Math.floor(R*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(ut)},this.setViewport=function(R,H,Z,$){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,H,Z,$),It.viewport(T.copy(ut).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(st)},this.setScissor=function(R,H,Z,$){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,H,Z,$),It.scissor(D.copy(st).multiplyScalar(k).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(R){It.setScissorTest(Ft=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,H=!0,Z=!0){let $=0;if(R){let G=!1;if(M!==null){let at=M.texture.format;G=at===Uc||at===Fc||at===Nc}if(G){let at=M.texture.type,gt=at===si||at===$i||at===Mr||at===Is||at===Bc||at===Dc,bt=ft.getClearColor(),Et=ft.getClearAlpha(),Ut=bt.r,zt=bt.g,Lt=bt.b;gt?(m[0]=Ut,m[1]=zt,m[2]=Lt,m[3]=Et,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Ut,x[1]=zt,x[2]=Lt,x[3]=Et,U.clearBufferiv(U.COLOR,0,x))}else $|=U.COLOR_BUFFER_BIT}H&&($|=U.DEPTH_BUFFER_BIT),Z&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ft.dispose(),rt.dispose(),ht.dispose(),Mt.dispose(),C.dispose(),j.dispose(),O.dispose(),Kt.dispose(),V.dispose(),nt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",fd),Q.removeEventListener("sessionend",pd),cs.stop()};function it(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=Vt.autoReset,H=ct.enabled,Z=ct.autoUpdate,$=ct.needsUpdate,G=ct.type;mt(),Vt.autoReset=R,ct.enabled=H,ct.autoUpdate=Z,ct.needsUpdate=$,ct.type=G}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Wt(R){let H=R.target;H.removeEventListener("dispose",Wt),Ee(H)}function Ee(R){Ye(R),Mt.remove(R)}function Ye(R){let H=Mt.get(R).programs;H!==void 0&&(H.forEach(function(Z){nt.releaseProgram(Z)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Z,$,G,at){H===null&&(H=me);let gt=G.isMesh&&G.matrixWorld.determinant()<0,bt=R0(R,H,Z,$,G);It.setMaterial($,gt);let Et=Z.index,Ut=1;if($.wireframe===!0){if(Et=X.getWireframeAttribute(Z),Et===void 0)return;Ut=2}let zt=Z.drawRange,Lt=Z.attributes.position,Qt=zt.start*Ut,re=(zt.start+zt.count)*Ut;at!==null&&(Qt=Math.max(Qt,at.start*Ut),re=Math.min(re,(at.start+at.count)*Ut)),Et!==null?(Qt=Math.max(Qt,0),re=Math.min(re,Et.count)):Lt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,Lt.count));let Ie=re-Qt;if(Ie<0||Ie===1/0)return;Kt.setup(G,$,bt,Z,Et);let Ce,ee=xt;if(Et!==null&&(Ce=z.get(Et),ee=wt,ee.setIndex(Ce)),G.isMesh)$.wireframe===!0?(It.setLineWidth($.wireframeLinewidth*ne()),ee.setMode(U.LINES)):ee.setMode(U.TRIANGLES);else if(G.isLine){let Dt=$.linewidth;Dt===void 0&&(Dt=1),It.setLineWidth(Dt*ne()),G.isLineSegments?ee.setMode(U.LINES):G.isLineLoop?ee.setMode(U.LINE_LOOP):ee.setMode(U.LINE_STRIP)}else G.isPoints?ee.setMode(U.POINTS):G.isSprite&&ee.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ee.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Dt=G._multiDrawStarts,We=G._multiDrawCounts,oe=G._multiDrawCount,Dn=Et?z.get(Et).bytesPerElement:1,qs=Mt.get($).currentProgram.getUniforms();for(let dn=0;dn<oe;dn++)qs.setValue(U,"_gl_DrawID",dn),ee.render(Dt[dn]/Dn,We[dn])}else if(G.isInstancedMesh)ee.renderInstances(Qt,Ie,G.count);else if(Z.isInstancedBufferGeometry){let Dt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,We=Math.min(Z.instanceCount,Dt);ee.renderInstances(Qt,Ie,We)}else ee.render(Qt,Ie)};function ue(R,H,Z){R.transparent===!0&&R.side===fe&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,ra(R,H,Z),R.side=wi,R.needsUpdate=!0,ra(R,H,Z),R.side=fe):ra(R,H,Z)}this.compile=function(R,H,Z=null){Z===null&&(Z=R),g=ht.get(Z),g.init(H),S.push(g),Z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),R!==Z&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let $=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let at=G.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){let bt=at[gt];ue(bt,Z,G),$.add(bt)}else ue(at,Z,G),$.add(at)}),S.pop(),g=null,$},this.compileAsync=function(R,H,Z=null){let $=this.compile(R,H,Z);return new Promise(G=>{function at(){if($.forEach(function(gt){Mt.get(gt).currentProgram.isReady()&&$.delete(gt)}),$.size===0){G(R);return}setTimeout(at,10)}Zt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Bn=null;function hi(R){Bn&&Bn(R)}function fd(){cs.stop()}function pd(){cs.start()}let cs=new Ip;cs.setAnimationLoop(hi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(R){Bn=R,Q.setAnimationLoop(R),R===null?cs.stop():cs.start()},Q.addEventListener("sessionstart",fd),Q.addEventListener("sessionend",pd),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,H,M),g=ht.get(R,S.length),g.init(H),S.push(g),Ct.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),et.setFromProjectionMatrix(Ct),_t=this.localClippingEnabled,lt=Y.init(this.clippingPlanes,_t),p=rt.get(R,_.length),p.init(),_.push(p),Q.enabled===!0&&Q.isPresenting===!0){let at=w.xr.getDepthSensingMesh();at!==null&&Wl(at,H,-1/0,w.sortObjects)}Wl(R,H,0,w.sortObjects),p.finish(),w.sortObjects===!0&&p.sort(J,ot),Ot=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ot&&ft.addToRenderList(p,R),this.info.render.frame++,lt===!0&&Y.beginShadows();let Z=g.state.shadowsArray;ct.render(Z,R,H),lt===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,G=p.transmissive;if(g.setupLights(),H.isArrayCamera){let at=H.cameras;if(G.length>0)for(let gt=0,bt=at.length;gt<bt;gt++){let Et=at[gt];gd($,G,R,Et)}Ot&&ft.render(R);for(let gt=0,bt=at.length;gt<bt;gt++){let Et=at[gt];md(p,R,Et,Et.viewport)}}else G.length>0&&gd($,G,R,H),Ot&&ft.render(R),md(p,R,H);M!==null&&b===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(w,R,H),Kt.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(g=S[S.length-1],lt===!0&&Y.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Wl(R,H,Z,$){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||et.intersectsSprite(R)){$&&qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ct);let gt=O.update(R),bt=R.material;bt.visible&&p.push(R,gt,bt,Z,qt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||et.intersectsObject(R))){let gt=O.update(R),bt=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qt.copy(R.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),qt.copy(gt.boundingSphere.center)),qt.applyMatrix4(R.matrixWorld).applyMatrix4(Ct)),Array.isArray(bt)){let Et=gt.groups;for(let Ut=0,zt=Et.length;Ut<zt;Ut++){let Lt=Et[Ut],Qt=bt[Lt.materialIndex];Qt&&Qt.visible&&p.push(R,gt,Qt,Z,qt.z,Lt)}}else bt.visible&&p.push(R,gt,bt,Z,qt.z,null)}}let at=R.children;for(let gt=0,bt=at.length;gt<bt;gt++)Wl(at[gt],H,Z,$)}function md(R,H,Z,$){let G=R.opaque,at=R.transmissive,gt=R.transparent;g.setupLightsView(Z),lt===!0&&Y.setGlobalState(w.clippingPlanes,Z),$&&It.viewport(T.copy($)),G.length>0&&sa(G,H,Z),at.length>0&&sa(at,H,Z),gt.length>0&&sa(gt,H,Z),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function gd(R,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?br:si,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let at=g.state.transmissionRenderTarget[$.id],gt=$.viewport||T;at.setSize(gt.z*w.transmissionResolutionScale,gt.w*w.transmissionResolutionScale);let bt=w.getRenderTarget();w.setRenderTarget(at),w.getClearColor(N),F=w.getClearAlpha(),F<1&&w.setClearColor(16777215,.5),w.clear(),Ot&&ft.render(Z);let Et=w.toneMapping;w.toneMapping=Ti;let Ut=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),lt===!0&&Y.setGlobalState(w.clippingPlanes,$),sa(R,Z,$),L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Lt=0,Qt=H.length;Lt<Qt;Lt++){let re=H[Lt],Ie=re.object,Ce=re.geometry,ee=re.material,Dt=re.group;if(ee.side===fe&&Ie.layers.test($.layers)){let We=ee.side;ee.side=Xe,ee.needsUpdate=!0,xd(Ie,Z,$,Ce,ee,Dt),ee.side=We,ee.needsUpdate=!0,zt=!0}}zt===!0&&(L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at))}w.setRenderTarget(bt),w.setClearColor(N,F),Ut!==void 0&&($.viewport=Ut),w.toneMapping=Et}function sa(R,H,Z){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,at=R.length;G<at;G++){let gt=R[G],bt=gt.object,Et=gt.geometry,Ut=$===null?gt.material:$,zt=gt.group;bt.layers.test(Z.layers)&&xd(bt,H,Z,Et,Ut,zt)}}function xd(R,H,Z,$,G,at){R.onBeforeRender(w,H,Z,$,G,at),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(w,H,Z,$,R,at),G.transparent===!0&&G.side===fe&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,w.renderBufferDirect(Z,H,$,G,R,at),G.side=wi,G.needsUpdate=!0,w.renderBufferDirect(Z,H,$,G,R,at),G.side=fe):w.renderBufferDirect(Z,H,$,G,R,at),R.onAfterRender(w,H,Z,$,G,at)}function ra(R,H,Z){H.isScene!==!0&&(H=me);let $=Mt.get(R),G=g.state.lights,at=g.state.shadowsArray,gt=G.state.version,bt=nt.getParameters(R,G.state,at,H,Z),Et=nt.getProgramCacheKey(bt),Ut=$.programs;$.environment=R.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(R.isMeshStandardMaterial?j:C).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ut===void 0&&(R.addEventListener("dispose",Wt),Ut=new Map,$.programs=Ut);let zt=Ut.get(Et);if(zt!==void 0){if($.currentProgram===zt&&$.lightsStateVersion===gt)return yd(R,bt),zt}else bt.uniforms=nt.getUniforms(R),R.onBeforeCompile(bt,w),zt=nt.acquireProgram(bt,Et),Ut.set(Et,zt),$.uniforms=bt.uniforms;let Lt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=Y.uniform),yd(R,bt),$.needsLights=P0(R),$.lightsStateVersion=gt,$.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=zt,$.uniformsList=null,zt}function vd(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Tr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function yd(R,H){let Z=Mt.get(R);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function R0(R,H,Z,$,G){H.isScene!==!0&&(H=me),L.resetTextureUnits();let at=H.fog,gt=$.isMeshStandardMaterial?H.environment:null,bt=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ms,Et=($.isMeshStandardMaterial?j:C).get($.envMap||gt),Ut=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,zt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,re=!!Z.morphAttributes.color,Ie=Ti;$.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ee=Ce!==void 0?Ce.length:0,Dt=Mt.get($),We=g.state.lights;if(lt===!0&&(_t===!0||R!==y)){let tn=R===y&&$.id===v;Y.setState($,R,tn)}let oe=!1;$.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==We.state.version||Dt.outputColorSpace!==bt||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Et||$.fog===!0&&Dt.fog!==at||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Y.numPlanes||Dt.numIntersection!==Y.numIntersection)||Dt.vertexAlphas!==Ut||Dt.vertexTangents!==zt||Dt.morphTargets!==Lt||Dt.morphNormals!==Qt||Dt.morphColors!==re||Dt.toneMapping!==Ie||Dt.morphTargetsCount!==ee)&&(oe=!0):(oe=!0,Dt.__version=$.version);let Dn=Dt.currentProgram;oe===!0&&(Dn=ra($,H,G));let qs=!1,dn=!1,Wr=!1,Me=Dn.getUniforms(),yn=Dt.uniforms;if(It.useProgram(Dn.program)&&(qs=!0,dn=!0,Wr=!0),$.id!==v&&(v=$.id,dn=!0),qs||y!==R){It.buffers.depth.getReversed()?(dt.copy(R.projectionMatrix),ep(dt),np(dt),Me.setValue(U,"projectionMatrix",dt)):Me.setValue(U,"projectionMatrix",R.projectionMatrix),Me.setValue(U,"viewMatrix",R.matrixWorldInverse);let on=Me.map.cameraPosition;on!==void 0&&on.setValue(U,Nt.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Me.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,dn=!0,Wr=!0)}if(G.isSkinnedMesh){Me.setOptional(U,G,"bindMatrix"),Me.setOptional(U,G,"bindMatrixInverse");let tn=G.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Me.setValue(U,"boneTexture",tn.boneTexture,L))}G.isBatchedMesh&&(Me.setOptional(U,G,"batchingTexture"),Me.setValue(U,"batchingTexture",G._matricesTexture,L),Me.setOptional(U,G,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",G._indirectTexture,L),Me.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",G._colorsTexture,L));let _n=Z.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Rt.update(G,Z,Dn),(dn||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,Me.setValue(U,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(yn.envMap.value=Et,yn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),dn&&(Me.setValue(U,"toneMappingExposure",w.toneMappingExposure),Dt.needsLights&&I0(yn,Wr),at&&$.fog===!0&&tt.refreshFogUniforms(yn,at),tt.refreshMaterialUniforms(yn,$,k,q,g.state.transmissionRenderTarget[R.id]),Tr.upload(U,vd(Dt),yn,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Tr.upload(U,vd(Dt),yn,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Me.setValue(U,"center",G.center),Me.setValue(U,"modelViewMatrix",G.modelViewMatrix),Me.setValue(U,"normalMatrix",G.normalMatrix),Me.setValue(U,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let tn=$.uniformsGroups;for(let on=0,ql=tn.length;on<ql;on++){let ls=tn[on];V.update(ls,Dn),V.bind(ls,Dn)}}return Dn}function I0(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function P0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,H,Z){Mt.get(R.texture).__webglTexture=H,Mt.get(R.depthTexture).__webglTexture=Z;let $=Mt.get(R);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let Z=Mt.get(R);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let L0=U.createFramebuffer();this.setRenderTarget=function(R,H=0,Z=0){M=R,I=H,b=Z;let $=!0,G=null,at=!1,gt=!1;if(R){let Et=Mt.get(R);if(Et.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Et.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Et.__hasExternalTextures)L.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Lt=R.depthTexture;if(Et.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(R.width!==Lt.image.width||R.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let Ut=R.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(gt=!0);let zt=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[H])?G=zt[H][Z]:G=zt[H],at=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?G=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[Z]:G=zt,T.copy(R.viewport),D.copy(R.scissor),P=R.scissorTest}else T.copy(ut).multiplyScalar(k).floor(),D.copy(st).multiplyScalar(k).floor(),P=Ft;if(Z!==0&&(G=L0),It.bindFramebuffer(U.FRAMEBUFFER,G)&&$&&It.drawBuffers(R,G),It.viewport(T),It.scissor(D),It.setScissorTest(P),at){let Et=Mt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,Z)}else if(gt){let Et=Mt.get(R.texture),Ut=H;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.__webglTexture,Z,Ut)}else if(R!==null&&Z!==0){let Et=Mt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,Z)}v=-1},this.readRenderTargetPixels=function(R,H,Z,$,G,at,gt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){It.bindFramebuffer(U.FRAMEBUFFER,bt);try{let Et=R.texture,Ut=Et.format,zt=Et.type;if(!$t.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-$&&Z>=0&&Z<=R.height-G&&U.readPixels(H,Z,$,G,Tt.convert(Ut),Tt.convert(zt),at)}finally{let Et=M!==null?Mt.get(M).__webglFramebuffer:null;It.bindFramebuffer(U.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(R,H,Z,$,G,at,gt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){let Et=R.texture,Ut=Et.format,zt=Et.type;if(!$t.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-$&&Z>=0&&Z<=R.height-G){It.bindFramebuffer(U.FRAMEBUFFER,bt);let Lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.bufferData(U.PIXEL_PACK_BUFFER,at.byteLength,U.STREAM_READ),U.readPixels(H,Z,$,G,Tt.convert(Ut),Tt.convert(zt),0);let Qt=M!==null?Mt.get(M).__webglFramebuffer:null;It.bindFramebuffer(U.FRAMEBUFFER,Qt);let re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await tp(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,at),U.deleteBuffer(Lt),U.deleteSync(re),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,Z=0){R.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let $=Math.pow(2,-Z),G=Math.floor(R.image.width*$),at=Math.floor(R.image.height*$),gt=H!==null?H.x:0,bt=H!==null?H.y:0;L.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,gt,bt,G,at),It.unbindTexture()};let B0=U.createFramebuffer(),D0=U.createFramebuffer();this.copyTextureToTexture=function(R,H,Z=null,$=null,G=0,at=null){R.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1],H=arguments[2],at=arguments[3]||0,Z=null),at===null&&(G!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=G,G=0):at=0);let gt,bt,Et,Ut,zt,Lt,Qt,re,Ie,Ce=R.isCompressedTexture?R.mipmaps[at]:R.image;if(Z!==null)gt=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,Ut=Z.min.x,zt=Z.min.y,Lt=Z.isBox3?Z.min.z:0;else{let _n=Math.pow(2,-G);gt=Math.floor(Ce.width*_n),bt=Math.floor(Ce.height*_n),R.isDataArrayTexture?Et=Ce.depth:R.isData3DTexture?Et=Math.floor(Ce.depth*_n):Et=1,Ut=0,zt=0,Lt=0}$!==null?(Qt=$.x,re=$.y,Ie=$.z):(Qt=0,re=0,Ie=0);let ee=Tt.convert(H.format),Dt=Tt.convert(H.type),We;H.isData3DTexture?(L.setTexture3D(H,0),We=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),We=U.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),We=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let oe=U.getParameter(U.UNPACK_ROW_LENGTH),Dn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),qs=U.getParameter(U.UNPACK_SKIP_PIXELS),dn=U.getParameter(U.UNPACK_SKIP_ROWS),Wr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),U.pixelStorei(U.UNPACK_SKIP_ROWS,zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Lt);let Me=R.isDataArrayTexture||R.isData3DTexture,yn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let _n=Mt.get(R),tn=Mt.get(H),on=Mt.get(_n.__renderTarget),ql=Mt.get(tn.__renderTarget);It.bindFramebuffer(U.READ_FRAMEBUFFER,on.__webglFramebuffer),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let ls=0;ls<Et;ls++)Me&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,G,Lt+ls),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(H).__webglTexture,at,Ie+ls)),U.blitFramebuffer(Ut,zt,gt,bt,Qt,re,gt,bt,U.DEPTH_BUFFER_BIT,U.NEAREST);It.bindFramebuffer(U.READ_FRAMEBUFFER,null),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||Mt.has(R)){let _n=Mt.get(R),tn=Mt.get(H);It.bindFramebuffer(U.READ_FRAMEBUFFER,B0),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,D0);for(let on=0;on<Et;on++)Me?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_n.__webglTexture,G,Lt+on):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_n.__webglTexture,G),yn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,at,Ie+on):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,at),G!==0?U.blitFramebuffer(Ut,zt,gt,bt,Qt,re,gt,bt,U.COLOR_BUFFER_BIT,U.NEAREST):yn?U.copyTexSubImage3D(We,at,Qt,re,Ie+on,Ut,zt,gt,bt):U.copyTexSubImage2D(We,at,Qt,re,Ut,zt,gt,bt);It.bindFramebuffer(U.READ_FRAMEBUFFER,null),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(We,at,Qt,re,Ie,gt,bt,Et,ee,Dt,Ce.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(We,at,Qt,re,Ie,gt,bt,Et,ee,Ce.data):U.texSubImage3D(We,at,Qt,re,Ie,gt,bt,Et,ee,Dt,Ce):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,at,Qt,re,gt,bt,ee,Dt,Ce.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,at,Qt,re,Ce.width,Ce.height,ee,Ce.data):U.texSubImage2D(U.TEXTURE_2D,at,Qt,re,gt,bt,ee,Dt,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,oe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qs),U.pixelStorei(U.UNPACK_SKIP_ROWS,dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wr),at===0&&H.generateMipmaps&&U.generateMipmap(We),It.unbindTexture()},this.copyTextureToTexture3D=function(R,H,Z=null,$=null,G=0){return R.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,Z,$,G)},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){I=0,b=0,M=null,It.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var le=Math.PI*2,DA=Math.PI/180,ks=1/60,Bt=(s,t,e)=>Math.max(t,Math.min(s,e)),ve=(s,t,e)=>s+(t-s)*e,En=(s,t,e)=>ve(s,t,1-Math.exp(-e)),On=s=>Math.atan2(Math.sin(s),Math.cos(s)),kt=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Us=(s,t)=>({x:s,z:t}),Iu=s=>Us(Math.sin(s),-Math.cos(s)),Fe=(s,t,e,n)=>Us(s.x+Math.cos(t)*e+Math.sin(t)*n,s.z+Math.sin(t)*e-Math.cos(t)*n),Ki=(s,t)=>Math.atan2(t.x-s.x,s.z-t.z);function Ri(s=67){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ii=(s,t)=>s[Math.floor(t()*s.length)],Ji={x:3.1,z:276,h:0},Ir=[{l:-474,r:54,n:-358,s:360,xs:[-432,-324,-216,-108,0],zs:[-324,-216,-108,0,108,216,324]},{l:-364,r:158,n:-910,s:-622,xs:[-324,-216,-108,0,108],zs:[-872,-764,-656]}],xl=[0,-216],zs=10.15;var Pu=[{x:6.4,z:-170,h:0,w:5.7,len:17,rise:2.7},{x:-222,z:-75,h:Math.PI,w:5.8,len:17,rise:2.8},{x:-373,z:-5.9,h:-Math.PI/2,w:5.6,len:15,rise:2.5},{x:-158,z:-758,h:Math.PI/2,w:5.8,len:16,rise:2.6},{x:-99,z:317,h:-Math.PI/2,w:4.8,len:16,rise:2.5}],s_=(s,t,e=0)=>Math.abs(s.x-t.x)<t.w*.5+e&&Math.abs(s.z-t.z)<t.d*.5+e,Yo=(s,t,e=0)=>Ir.some(n=>s>n.l+e&&s<n.r-e&&t>n.n+e&&t<n.s-e)||xl.some(n=>Math.abs(s-n)<13.5-e&&t>-635&&t<-344);function we(s,t){if(t>=-334||t<=-644||Math.min(Math.abs(s),Math.abs(s+216))>14.2)return 0;let e=(-t-334)/310;return(s<-130?3.6:8.2)*Math.sin(Math.PI*e)**2}function vl(s,t,e=1.4){let n=Fe(s,t,0,e),i=Fe(s,t,0,-e);return Math.atan2(we(n.x,n.z)-we(i.x,i.z),e*2)}function Np(s){for(let t of Pu){let e=s.x-t.x,n=s.z-t.z,i=e*Math.sin(t.h)-n*Math.cos(t.h);if(Math.abs(i)<=t.len*.5&&Math.abs(e*Math.cos(t.h)+n*Math.sin(t.h))<t.w*.5)return{r:t,k:i/t.len+.5}}return null}function Lu(s){let{x:t,z:e}=s;return e<-622?t<-143?"北港工业区":t>20?"星帆码头":"金湾金融区":e<-358?t<-100?"白沙引桥":"逐日大桥":t>-36?e>72?"棕榈海岸":e>-122?"潮汐栈道":"日落大道":t<-363?e>0?"旧港船坞":"西岸仓街":e>174?"珊瑚湾":e<-133?"山麓花园":t<-244?"星光街区":"中央广场"}var Pr=[],rn=[],Qi=[],Rr=[],Lr=[],Bu=[],Eu=new Map;function Xo(s,t){let e=s+","+t;if(!Eu.has(e)){let n={x:s,z:t,i:rn.length,next:[]};Eu.set(e,n),rn.push(n)}return Eu.get(e)}function Cu(s,t,e=!1){let n={a:s,b:t,vertical:s.x===t.x,bridge:e,len:kt(s,t),h:Ki(s,t)};Pr.push(n),s.next.push(t),t.next.push(s)}var Wo=(s,t,e,n,i="rail")=>Lr.push({x:s,z:t,w:e,d:n,kind:i}),Ci=Ri(2026);for(let[s,t]of Ir.entries()){let{xs:e,zs:n,l:i,r,n:o,s:a}=t;for(let[l,h]of e.entries())for(let[u,d]of n.entries()){let f=Xo(h,d);if(l&&Cu(Xo(e[l-1],d),f),u&&Cu(Xo(h,n[u-1]),f),!l||!u)continue;let m=h-54,x=d-54,p=s?l<2?"port":"core":l===4?"coast":l===1?"port":l===3&&u>=2&&u<=5?"core":"town",g=!s&&(l===3&&u===5||l===2&&u===2)||s&&l===4&&u===1;if(Qi.push({x:m,z:x,w:87.3,d:87.3,district:p,park:g}),g)continue;let _=p==="port"?1:2;for(let S=0;S<_;S++)for(let w=0;w<2;w++){let A=p,I=_===1,b=I?65+Ci()*10:28+Ci()*9,M=28+Ci()*9,v=A==="port"?7+Ci()*7:A==="coast"?9+Ci()*15:A==="core"?26+Ci()**1.5*(s?89:70):10+Ci()*26,y=Rr.length,T={x:m+(I?0:S?20.7:-20.7),z:x+(w?20.7:-20.7),w:b,d:M,h:v,type:A,k:y,style:Math.floor(Ci()*7),seed:Math.floor(Ci()*1e4),side:S?1:-1,front:w?1:-1};Rr.push(T),Wo(T.x,T.z,b+.08,M+.08,"building")}}for(let l of[i,r])Wo(l,(a+o)/2,.72,a-o+1);let c=s?a:o;Wo((i+r)/2,s?o:a,r-i+.2,.72);for(let[l,h]of[[i,-229.5],[-202.5,-13.5],[13.5,r]])Wo((l+h)/2,c,h-l,.72)}for(let s of xl){Cu(Xo(s,-656),Xo(s,-324),!0);for(let t of[-1,1])Wo(s+t*13.5,-490,.66,264,"bridge")}for(let s of[[-7.8,258,Math.PI,1],[7.8,303,0,2],[-7.8,156,Math.PI,2],[7.8,-38,0,3],[-100.4,265,0,1],[-116,151,Math.PI,0],[-208.2,-153,0,2],[-331.8,-250,Math.PI,1],[-283,-316.3,Math.PI/2,3],[-61,223.8,Math.PI/2,2],[-169,208.2,-Math.PI/2,1],[-390,115.7,Math.PI/2,3],[100,-725,Math.PI,1],[7.8,-839,0,0],[-100.2,-820,0,1],[-147,-663.8,-Math.PI/2,2],[-424.1,176,0,2],[-224,232,Math.PI,1],[-115.9,-259,Math.PI,3]])Bu.push({x:s[0],z:s[1],h:s[2],spec:s[3]});function Os(s,t=.6){return Yo(s.x,s.z,t)&&!Lr.some(e=>s_(s,e,t))}function r_(s,t){let{a:e,b:n,vertical:i}=t;return i?Us(e.x,Bt(s.z,Math.min(n.z,e.z),Math.max(n.z,e.z))):Us(Bt(s.x,Math.min(n.x,e.x),Math.max(n.x,e.x)),e.z)}function ai(s){let t,e=1/0;for(let n of Pr){let i=r_(s,n),r=kt(i,s);r<e&&(e=r,t={...i,road:n,d:r})}return t}var qo=rn.map(s=>rn.map(t=>s===t?0:s.next.includes(t)?kt(s,t):1/0)),Ru=rn.map(s=>rn.map(t=>s===t||s.next.includes(t)?t.i:-1));for(let s of rn)for(let t of rn)for(let e of rn){let n=qo[t.i][s.i]+qo[s.i][e.i];n<qo[t.i][e.i]&&(qo[t.i][e.i]=n,Ru[t.i][e.i]=Ru[t.i][s.i])}function yl(s,t){let e=ai(s),n=ai(t);if(e.road===n.road)return[s,e,n,t];let i=1/0,r,o;for(let c of[e.road.a,e.road.b])for(let l of[n.road.a,n.road.b]){let h=kt(c,e)+qo[c.i][l.i]+kt(l,n);h<i&&(i=h,r=c,o=l)}let a=[s,e,r];for(;r!==o&&a.length<rn.length+4;)r=rn[Ru[r.i][o.i]],a.push(r);return a.push(n,t),a.filter((c,l)=>!l||kt(c,a[l-1])>.25||l===a.length-1)}function Fp(s){let t=0;for(let e=1;e<s.length;e++)t+=kt(s[e-1],s[e]);return t}var Br=[["海风车库",-107,269,"garage"],["逐日大桥",0,-487,"bridge"],["海港乐园",-21,18,"wheel"],["白沙码头",-420,274,"anchor"],["星光塔",-110,-766,"tower"],["北港船坞",-309,-666,"anchor"],["日落跳台",6,-160,"ramp"],["珊瑚湾",3,274,"palm"],["滨水公园",-160,166,"park"]].map(([s,t,e,n])=>({name:s,x:t,z:e,type:n}));var Du=new Map,Nu=s=>{if(Array.isArray(s))return s;if(!Du.has(s)){let t=new Pt(s);Du.set(s,[t.r,t.g,t.b])}return Du.get(s)},Up=s=>new W(s[0],s[1],s[2]),o_=[1,0,0],Fu=[0,1,0];var Uu=(s,t,e)=>{let n=t[0]-s[0],i=t[1]-s[1],r=t[2]-s[2],o=e[0]-s[0],a=e[1]-s[1],c=e[2]-s[2],l=i*c-r*a,h=r*o-n*c,u=n*a-i*o,d=1/(Math.sqrt(l*l+h*h+u*u)||1);return[l*d,h*d,u*d]},ku=[0,0,1,1],zu=(s,t=0,e=.004)=>{let n=s%4*.25,i=.75-Math.floor(s/4)*.25;return[n+e,i+e,n+.25-e,i+.25-e]},jt=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.ids=[]}pt(t,e,n,i=0,r=0){this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(n[0],n[1],n[2]),this.uv.push(i,r)}tri(t,e,n,i,r){let o=this.p.length/3,a=Nu(i),c=r||Uu(t,e,n);this.pt(t,c,a,0,0),this.pt(e,c,a,1,0),this.pt(n,c,a,.5,1),this.ids.push(o,o+1,o+2)}quad(t,e,n,i,r=16777215,o=ku,a){let c=this.p.length/3,l=Nu(r),h=a||Uu(t,e,n);this.pt(t,h,l,o[0],o[1]),this.pt(e,h,l,o[2],o[1]),this.pt(n,h,l,o[2],o[3]),this.pt(i,h,l,o[0],o[3]),this.ids.push(c,c+1,c+2,c,c+2,c+3)}flat(t,e,n,i,r,o=16777215,a=ku){let c=t-i/2,l=t+i/2,h=n+r/2,u=n-r/2;this.quad([c,e,h],[l,e,h],[l,e,u],[c,e,u],o,a,Fu)}box(t,e,n,i,r,o,a,c=0,l=!0){let h=-i/2,u=i/2,d=e-r/2,f=e+r/2,m=-o/2,x=o/2,p=Math.cos(c),g=Math.sin(c),_=(T,D,P)=>[t+T*p-P*g,D,n+T*g+P*p],S=_(h,d,x),w=_(u,d,x),A=_(u,f,x),I=_(h,f,x),b=_(h,d,m),M=_(u,d,m),v=_(u,f,m),y=_(h,f,m);this.quad(S,w,A,I,a),this.quad(M,b,y,v,a),this.quad(b,S,I,y,a),this.quad(w,M,v,A,a),this.quad(I,A,v,y,a,ku,Fu),l&&this.quad(b,M,w,S,a)}beam(t,e,n,i,r,o=6,a=!1,c=!1){let l=Up(t),h=Up(e),u=h.clone().sub(l).normalize(),d=new W().crossVectors(u,Math.abs(u.y)>.91?new W(...o_):new W(...Fu)).normalize(),f=new W().crossVectors(u,d),m=[],x=[];for(let p=0;p<o;p++){let g=p/o*le+(o===4?Math.PI/4:0),_=d.clone().multiplyScalar(Math.cos(g)).addScaledVector(f,Math.sin(g));m.push(l.clone().addScaledVector(_,n).toArray()),x.push(h.clone().addScaledVector(_,i).toArray())}if(c||o<6)for(let p=0;p<o;p++){let g=(p+1)%o;this.quad(m[p],m[g],x[g],x[p],r)}else this.skin([m,x],r,!0);if(a)for(let p=0;p<o;p++){let g=(p+1)%o;this.tri(t,m[g],m[p],r),this.tri(e,x[p],x[g],r)}}skin(t,e,n=!0,i=!1){let r=this.p.length/3,o=t[0].length,a=t.length;for(let c=0;c<a;c++)for(let l=0;l<o;l++){let h=t[c][l],u=t[c][(l-1+o)%o],d=t[c][(l+1)%o],f=t[Math.max(0,c-1)][l],m=t[Math.min(a-1,c+1)][l],x=!n&&l===0?h:u,p=!n&&l===o-1?h:d,g=Uu([0,0,0],[p[0]-x[0],p[1]-x[1],p[2]-x[2]],[m[0]-f[0],m[1]-f[1],m[2]-f[2]]);if(i&&(g[0]*=-1,g[1]*=-1,g[2]*=-1),this.pt(h,g,Nu(typeof e=="function"?e(c,l):e),l/(o-1),c/(a-1)),c===a-1||!n&&l===o-1)continue;let _=r+c*o+l,S=r+c*o+(l+1)%o;i?this.ids.push(_,S+o,S,_,_+o,S+o):this.ids.push(_,S,S+o,_,S+o,_+o)}}ell(t,e,n,i,r,o,a,c=9,l=6){let h=[];for(let u=0;u<=l;u++){let d=Math.PI*(u/l-.5),f=[];for(let m=0;m<c;m++){let x=m*le/c;f.push([t+i*Math.cos(d)*Math.sin(x),e+r*Math.sin(d),n+o*Math.cos(d)*Math.cos(x)])}h.push(f)}this.skin(h,a)}loft(t,e,n=12){let i=t.map(([r,o,a,c=0,l=0])=>Array.from({length:n},(h,u)=>[c+o*Math.sin(u*le/n),r,l+a*Math.cos(u*le/n)]));this.skin(i,e)}geom(){let t=new $e,e=(n,i,r)=>t.setAttribute(n,new He(i,r));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.uv,2),e("color",this.c,3),t.setIndex(this.ids),t.computeBoundingSphere(),t}mesh(t,e,n=!1,i=!0){if(!this.ids.length)return;let r=new ce(this.geom(),t);return r.castShadow=n,r.receiveShadow=i,e&&e.add(r),r}},Vn=(s={})=>new Eo({vertexColors:!0,...s}),Hn=(s={})=>new xn({vertexColors:!0,...s}),Ge=s=>{let t=new Si;return s&&s.add(t),t};function ci(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new wo(i);return n&&(r.colorSpace=Re),r.anisotropy=4,r}function Ou(s=1,t=!1){return ci(128,128,e=>{let n=e.createRadialGradient(64,64,0,64,64,64);for(let[i,r]of t?[[0,1],[.06,.68],[.23,.21],[.55,.06],[1,0]]:[[0,1],[.45,.97],[.68,.78],[.92,.15],[1,0]])n.addColorStop(i,"rgba(255,255,255,"+r*s+")");e.fillStyle=n,e.fillRect(0,0,128,128)})}function Pi(s,t,e,n=1,i=1,r=i){let o=new Ss(new Yi({map:t,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:Es}));return o.scale.set(i,r,1),s.add(o),o}function _l(s,t,e,n,i=.67){let r=new ce(new ln(e,n),new xn({color:1052185,map:t,transparent:!0,depthWrite:!1,opacity:i}));return r.rotation.x=-Math.PI/2,s.add(r),r}var a_=[["奥迪 RS 6 Avant","RS 6","wagon",5,1.95,1.46,2.93,2090,74,15.3,9.4,1.47,2600,8,"V8 · 四驱"],["奥迪 RS 7","RS 7","sportback",5.01,1.95,1.408,2.93,2070,77,15.9,8.9,1.52,2950,1,"V8 · 四驱"],["宝马 M3","M3","compact",4.79,1.9,1.44,2.857,1760,71,14.2,6.5,1.78,1800,7,"直六 · 后驱"],["宝马 M4","M4","coupe",4.79,1.89,1.393,2.857,1725,75,15.1,6.24,1.74,2200,9,"直六 · 后驱"],["宝马 M5","M5","sedan",4.98,1.91,1.47,2.982,1960,77,16.1,8.35,1.57,3100,1,"V8 · 四驱"],["奔驰 AMG GT","AMG GT","longnose",4.549,1.939,1.29,2.63,1620,80,16.3,7.15,1.63,3650,4,"V8 · 后驱"],["奔驰 AMG G 63","G 63","box",4.873,1.984,1.97,2.89,2550,55,11.8,8.2,1.24,2700,5,"V8 · 四驱"],["迈凯伦 720S","720S","super",4.543,1.93,1.196,2.67,1419,91,18.3,8.15,1.83,6500,10,"V8 · 中置"],["宾利 欧陆 GT","CONT GT","luxury",4.85,1.966,1.405,2.851,2244,78,14.9,9.1,1.4,4800,11,"W12 · 四驱"]],kp=a_.map(([s,t,e,n,i,r,o,a,c,l,h,u,d,f,m],x)=>({name:s,code:t,style:e,l:n,w:i,height:r,wb:o,mass:a,top:c,accel:l,grip:h,turn:u,price:d,color:f,engine:m,plate:["RS 606","RS 707","M 330","M 440","M 550","GT 888","G 630","MC 720","GT 012"][x]})),Ue=16777215,he=1053207,Vu=2369323,ts=12041664,jo=8489104,es=16776163,Vs=16721942,xe=(s,t,e=.01,n=he,i=6)=>{for(let r=1;r<t.length;r++)s.beam(t[r-1],t[r],e,e,n,i,!1)},ns=(s,t)=>Math.exp(-s*s/(t*t)),Dr=(s,t,e,n,i,r,o,a,c=16)=>s.ell(t,e,n,i,r,o,a,c,6),Li=(s,t,e,n,i,r,o,a,c=30)=>{let l=[];for(let h=0;h<=c;h++)l.push([t+i*Math.sin(le*h/c),e+r*Math.cos(le*h/c),n]);xe(s,l,o,a,5)};function Zo(s,t,e){let n=[0,0,0];for(let i of t)n=n.map((r,o)=>r+i[o]/t.length);for(let i=0;i<t.length;i++)s.tri(n,t[i],t[(i+1)%t.length],e)}function zp(s,t){let{style:e,l:n,w:i,height:r,wb:o}=s,a=e==="box",c=e==="wagon",l=e==="sportback",h=c||l,u=["sedan","compact","coupe"].includes(e),d=e==="sedan",f=e==="coupe",m=e==="luxury",x=e==="super",p=e==="longnose",g=h||a||u&&!f,_=p||x,S=a||c,w=new jt,A=new jt,I=new jt,b=new jt,M=new jt,v=new jt,y=n*.5,T=n*.5-(a?.19:0),D=i/2,P=o*.5,N=a?.418:m?.372:.354,F=a?1.257:_?.803:m?.91:.942,B=a?.28:_?.142:.175,q=p?.26:x?-.137:f?.075:0,k=a?-1.11:p?-.76:x?-1.43:-1.34,J=a?-.972:p?-.12:x?-.526:f?-.382:-.58,ot=a?T-.19:c?1.45:l?.674:f?.483:d?.908:m?.58:p?.71:x?.212:.796,ut=a?T-.027:c?T-.25:l?T-.295:f?1.747:p?1.913:m?1.735:x?1.59:1.608,st=r-.051,Ft=_?.229:u?.151:.124,et=a?.986:.966,lt=z=>ve(-y,T,z),_t=z=>ns(z+P,.572),dt=z=>ns(z-P,.568),Ct=z=>F-Ft*ns(z+y,.635)+.019*_t(z)+.031*dt(z)+.034*ns(z-T,.51),Nt=z=>D*(et+.024*_t(z)+.033*dt(z)-(a?.025:.12)*ns(y+z,.208)-(a?.026:.113)*ns(z-T,.218)),qt=t?49:23,me=[];for(let z=0;z<=qt;z++){let X=lt(z/qt),O=Ct(X),nt=Nt(X),tt=dt(X)+_t(X),rt=X<0?ns(y+X,.42):ns(T-X,.48),ht=a?.026:.044+tt*.043,Y=a?[[0,O],[.71,O],[.95,O],[.99,O-.022],[1,O-.047],[1,O-.13],[.99,B+.19],[.99,B+.076],[.913,B-.01]]:[[0,O],[.51,O+.008],[.711,O+.018],[.792,O+.024+ht*.42],[.89,O+ht],[.955,O+ht*.89],[.984,O+.012],[1,O-.038],[1,O-.106],[.996,O-.177],[.972,O-.263],[.952,B+.148],[.956,B+.086],[.932,B+.03],[.82,B]],ct=[...Y,...Y.slice(1).reverse().map(([ft,Rt])=>[-ft,Rt])];me.push(ct.map(([ft,Rt])=>[nt*ft,Rt,X+(X>0?-1:1)*rt*ft*ft*(a?.023:.096)]))}w.skin(me,Ue,!0,!0),Zo(w,me[0],Ue),Zo(w,me.at(-1).slice().reverse(),Ue),A.box(0,B+.005,0,i*.848,.139,n-.37,he);let Ot=(z,X,O,nt=0)=>{let tt=D*(a?.904:.849),rt=D*O,ht=Ct(z)+.016;return[[-tt,ht,z],[-rt-.045,X-.04,z],[-rt,X,z],[-.81*rt,X+.025,z],[0,X+.041,z],[.81*rt,X+.025,z],[rt,X,z],[rt+.045,X-.04,z],[tt,ht,z]]},ne=a?.855:c?.697:x?.597:.657,U=Ct(k)+.037,Qe=Ct(ut)+.086,Zt=[Ot(k,U,.795),Ot(ve(k,J,.65),ve(U,st,.8),ne+.027),Ot(J,st-.014,ne),Ot(ve(J,ot,.25),st+.006,ne-.007),Ot(ve(J,ot,.58),st+.013,ne-.01),Ot(ve(J,ot,.84),st+.008,ne-.008),Ot(ot,st-.012,ne),Ot(ve(ot,ut,.25),ve(st,Qe,.148),ne+.02),Ot(ut,Qe,.792)];I.skin(Zt,Ue,!1,!0);let $t=x||f?A:w;$t.skin(Zt.slice(2,7).map(z=>z.slice(1,-1).map(([X,O,nt])=>[X,O+.011,nt])),$t===A?Vu:Ue,!1,!0);let It=t?.033:.039;for(let z of[-1,1]){let X=z===1?6:2,O=(Y,ct,ft)=>[Y*z,ct,ft],nt=(Y,ct,ft=.002)=>[z*(Nt(Y)+ft),ct,Y],tt=Y=>O(D*.86,Ct(Y)+.015,Y),rt=Zt.map(Y=>Y[X]);xe(w,rt,It,Ue,7),xe(A,rt.map(([Y,ct,ft])=>[Y+z*.017,ct-.039,ft]),.011,he),xe(m?b:A,[tt(k),tt(.4),tt(ut)],.014,m?ts:he),xe(w,[tt(k),rt[1],rt[2]],.043,Ue),w.quad(rt[6],tt(ot-.136),tt(ut),rt[8],Ue),xe(w,[rt[6],rt[7],rt[8],tt(ut)],.058,Ue);let ht=x?.25:p?.48:f||m?.427:.103;if(xe(A,[O(D*(ne+.058),st-.035,ht+.08),tt(ht)],.042,he,5),S&&xe(A,[O(D*(ne+.045),st-.012,.965),tt(.963)],.047,he),c&&xe(b,[O(.597,r,J+.14),O(.594,r+.051,J+.31),O(.594,r+.041,ot-.064),O(.59,st,ot)],.023,jo),a){A.box(z*D*.993,.81,.012,.039,.091,n-.28,1710877),b.box(z*D*1.022,.316,0,.135,.071,2.046,10066585),A.box(z*.79,F+.105,-1.85,.17,.084,.215,he),M.box(z*.79,F+.166,-1.85,.142,.051,.207,es);for(let Y of[-.83,.161])for(let ct of[.53,1.01])w.box(z*D,ct,Y,.062,.064,.116,Ue)}A.box(z*(D-.013),B+.009,0,.102,.101,2.27,he),w.box(z*(D-.012),B+.061,.007,.07,.043,2.162,Ue);for(let Y of[-1,1]){let ct=Y*P,ft=N+.042,Rt=Nt(ct)+.023,xt=t?24:8,wt=(Tt,Kt,V=0)=>O(Rt+V,N+Kt*Math.sin(Tt/xt*Math.PI),ct+Kt*Math.cos(Tt/xt*Math.PI));for(let Tt=0;Tt<xt;Tt++){A.quad(wt(Tt,ft,.016),wt(Tt+1,ft,.016),wt(Tt+1,.024,.017),wt(Tt,.024,.017),1052690);let Kt=a?A:w;Kt.quad(wt(Tt,ft,.021),wt(Tt+1,ft,.021),wt(Tt+1,ft+.028,.015),wt(Tt,ft+.028,.015),a?2500133:Ue),Kt.quad(wt(Tt,ft+.028,.015),wt(Tt+1,ft+.028,.015),wt(Tt+1,ft+.043,-.066),wt(Tt,ft+.043,-.066),a?Vu:Ue)}A.box(z*(Rt+.016),N*.76,ct,.02,N*.51,ft*2,he)}if(t){let Y=p?-.54:x?-.74:-.851,ct=g?.94:ht+.11;for(let wt of g?[ht-.114,ct-.089]:[ht-.09])A.box(z*Nt(wt),F-.086,wt,.048,.032,.156,he),(m||a?b:w).box(z*(Nt(wt)+.014),F-.071,wt,.051,.022,.164,m||a?ts:Ue);let ft=wt=>[nt(wt,Ct(wt)-.035),nt(wt,F-.244,-.01),nt(wt-.034,B+.16,-.026),nt(wt-.062,B+.089,-.021)];for(let wt of g?[Y,ht,ct]:[Y,ct])xe(A,ft(wt),.0057,he,4);xe(A,[ft(Y).at(-1),ft(ct).at(-1)],.007,he);let Rt=p?-.42:x?-.72:-.857;A.beam(O(.76,F+.034,Rt),O(1.011,F+.128,Rt+.073),.036,.023,he);let xt=x||u?A:w;if(Dr(xt,z*1.038,F+.156,Rt+.064,.13,.074,.102,xt===A?Vu:Ue),Dr(I,z*1.037,F+.157,Rt+.134,.114,.055,.036,11842740),M.box(z*1.078,F+.145,Rt-.016,.158,.014,.014,15658751),x){let wt=[O(.931,.286,.222),O(.951,.28,.836),O(.973,.689,1.136),O(.963,.79,.924),O(.974,.68,.434)];Zo(A,wt,723984),xe(w,[wt[0],O(.973,.51,.367),wt[3]],.027,Ue)}for(let wt of[1,-1]){let Tt=z*.536;if(xe(w,[[Tt*.8,Ct(-y+.31)+.018,-y+.31],[Tt*.93,Ct(-y+.53)+.023,-y+.53],[Tt*1.06,Ct((k-y)/2)+.019,(k-y)/2],[Tt*1.2,Ct(k)+.021,k-.07]],.011,Ue),wt===-1&&p){A.box(.967*z,.689,-.763,.032,.131,.306,he);for(let Kt=0;Kt<3;Kt++)b.box(.984*z,.653+Kt*.037,-.75,.01,.012,.262,ts)}}}}let Vt=-y-.012,Mt=T+.018,L=F-(a?.305:.178);function C(z,X,O=!1){let nt=z.map(([tt,rt])=>[tt,rt,O?Mt:Vt]);Zo(A,nt,X),xe(b,[...nt,nt[0]],.012,jo,5)}if(h){if(C([[-.51,.25],[-.713,.405],[-.684,.604],[-.52,.718],[.52,.718],[.684,.604],[.713,.405],[.51,.25]],he),t)for(let X=-6;X<=6;X++)for(let O=0;O<5;O++){let nt=X*.083+O%2*.041;Li(A,nt,.298+O*.082,Vt-.007,.049,.047,.008,3158582,6)}}else if(u)for(let z of[-1,1]){let X=d?.35:.294,O=d?.137:.247,nt=d?.641:.497,tt=z*(X*.5+.013),rt=[];for(let ht=0;ht<28;ht++){let Y=ht*le/28;rt.push([tt+Math.sign(Math.cos(Y))*Math.abs(Math.cos(Y))**.61*X*.49,nt+Math.sign(Math.sin(Y))*Math.abs(Math.sin(Y))**.72*O])}C(rt,he);for(let ht=-3;ht<=3;ht++)xe(A,[[tt+ht*.032,nt-O*.84,Vt-.01],[tt+ht*.032,nt+O*.84,Vt-.01]],.01,3618617)}else if(x)C([[-.724,.239],[-.559,.39],[.559,.39],[.724,.239],[.635,.177],[-.634,.177]],he);else if(m){if(C([[-.313,.35],[-.352,.753],[-.286,.823],[.286,.823],[.352,.753],[.313,.35]],he),t)for(let z=-8;z<=8;z++)for(let X of[-1,1])xe(b,[[z*.033,.376,Vt-.016],[z*.033+X*.056,.794,Vt-.016]],.005,ts,4)}else{let z=a?.907:.531,X=a?.565:.62,O=a?.217:.192,nt=Array.from({length:30},(tt,rt)=>[X*Math.cos(rt/30*le),z+O*Math.sin(rt/30*le)]);C(nt,he);for(let tt=-7;tt<=7;tt++){let rt=X*tt/8,ht=Math.sqrt(1-(tt/8)**2)*O;xe(b,[[rt,z-ht,Vt-.02],[rt,z+ht,Vt-.02]],.009,ts)}Li(b,0,z,Vt-.032,.106,.106,.012,ts,23)}for(let z of[-1,1]){let X=(ht,Y,ct=0)=>[ht*z,Y,Vt-ct],O=(ht,Y,ct=0)=>[ht*z,Y,Mt+ct],nt=L;if(m||a)for(let[ht,Y]of a?[[.752,.156]]:[[.507,.121],[.768,.086]])Dr(A,ht*z,nt,Vt+.006,Y*1.17,Y*1.13,.064,he),Li(b,ht*z,nt,Vt-.049,Y,Y,.012,ts,24),Li(M,ht*z,nt,Vt-.06,Y*.83,Y*.83,.012,es,22),Dr(M,ht*z,nt,Vt-.06,Y*.43,Y*.43,.017,es);else{let ht=x?[X(.359,nt-.084),X(.545,nt+.057),X(.887,nt+.082),X(.819,nt-.113),X(.62,nt-.138)]:[X(.39,nt-.02),X(.51,nt+.059),X(.89,nt+.073),X(.851,nt-.059),X(.531,nt-.066)];if(Zo(A,ht,he),u)for(let Y of[.554,.743])xe(M,[X(Y-.061,nt+.017,.019),X(Y-.029,nt-.03,.021),X(Y+.037,nt-.03,.021),X(Y+.065,nt+.024,.021)],.014,es);else if(h){xe(M,[X(.41,nt,.016),X(.581,nt-.031,.016),X(.851,nt+.01,.018)],.014,es);for(let Y=0;Y<5;Y++)xe(M,[X(.61+Y*.045,nt+.016,.021),X(.629+Y*.045,nt+.045,.021)],.01,es)}else xe(M,[X(.448,nt-.024,.017),X(.591,nt+.034,.022),X(.856,nt+.05,.019),X(.795,nt-.02,.017)],.014,es)}if(!x&&(A.box(z*(h?.777:.679),a?.5:.347,Vt+.012,h?.224:.335,.174,.069,he),t))for(let ht=0;ht<3;ht++)A.box(z*(h?.782:.68),(a?.456:.295)+ht*.045,Vt-.028,h?.19:.302,.014,.018,4540232);let tt=a?.593:F-.067;if(m)Dr(A,z*.621,tt,Mt,.216,.096,.032,he),Li(v,z*.621,tt,Mt+.031,.188,.071,.021,Vs,32),Li(v,z*.621,tt,Mt+.033,.102,.044,.008,Vs,24);else if(a)A.box(z*.718,tt,Mt,.302,.116,.055,he),v.box(z*.718,tt,Mt+.041,.28,.059,.024,Vs),v.box(z*.718,tt-.042,Mt+.041,.26,.013,.021,es);else if(x){let ht=[O(.144,tt+.018),O(.33,tt+.021),O(.63,tt+.056),O(.792,tt+.025),O(.826,tt-.055),O(.788,tt-.09)];xe(A,ht,.053,he,8),xe(v,ht.map(Y=>[Y[0],Y[1],Y[2]+.05]),.016,16720147,8),w.box(0,F+.102,T-.086,i*.874,.033,.17,Ue)}else{let ht=[O(h?.002:.402,tt+.006),O(.588,tt+.023),O(.762,tt+.032),O(.855,tt+.013),O(.86,tt-.027)];if(xe(A,ht,.064,2166552,8),xe(v,ht.map(Y=>[Y[0],Y[1]+.018,Y[2]+.058]),.015,Vs),u&&xe(v,[O(.717,tt+.02,.063),O(.831,tt-.024,.066),O(.449,tt-.038,.062)],.016,Vs),h)for(let Y=0;Y<7;Y++)xe(v,[O(.442+.051*Y,tt-.017,.069),O(.468+.051*Y,tt-.042,.069)],.012,Vs);p&&xe(v,[O(.412,tt-.014,.068),O(.745,tt-.016,.063)],.017,Vs)}let rt=x?.596:a?.42:.281;if(!a)for(let[ht,Y,ct]of u||p?[[.488,.075,.07],[.68,.075,.07]]:x?[[.407,.083,.083]]:[[.62,.154,.064]])Dr(A,ht*z,rt,Mt+.046,Y+.03,ct+.015,.054,he),Li(b,ht*z,rt,Mt+.093,Y,ct,.009,ts,t?26:12)}if(A.box(0,B+.029,-y+.016,i*.898,.064,.153,he),A.box(0,B+.071,T-.01,i*.861,.177,.084,he),a)A.beam([0,1.017,T+.012],[0,1.017,T+.22],.389,.389,he,28,!0),b.beam([0,1.017,T+.04],[0,1.017,T+.211],.395,.395,jo,30),Li(b,0,1.017,T+.23,.351,.351,.011,jo),Li(b,0,1.017,T+.236,.129,.129,.016,jo);else{for(let z=-3;z<=3;z++)A.box(.102*z,.192,T+.021,.021,.184,.157,he);(h||u)&&w.box(0,F+.081,T-.072,i*.83,.036,.132,Ue)}let j=a?.474:x?.414:m?.61:.545;return A.box(0,j,T+.021,.626,.197,.044,1645083),{body:w.geom(),trim:A.geom(),glass:I.geom(),rim:b.geom(),head:M.geom(),tail:v.geom(),pz:P,r:T,f:y,mid:a?.614:F-.073,high:st,plateY:j,tv:N,plateZ:T+.052}}var ke=[{name:"暮光 GT",code:"V8",style:"gt",top:58,accel:13.8,grip:7.2,turn:1.59,price:0,color:0,w:1.96,l:4.56,mass:1390},{name:"远岬 X",code:"4WD",style:"suv",top:47,accel:10.3,grip:9.2,turn:1.35,price:1200,color:4,w:2.01,l:4.88,mass:2150},{name:"金湾出租",code:"TAXI",style:"taxi",top:45,accel:10.9,grip:7.7,turn:1.71,price:700,color:3,w:1.89,l:4.66,mass:1690},{name:"北极星 RS",code:"RS",style:"sport",top:71,accel:17,grip:8.5,turn:1.67,price:4200,color:2,w:2.02,l:4.5,mass:1280},{name:"巡逻车",code:"CITY",style:"patrol",top:55,accel:13,grip:9.4,turn:1.52,price:0,color:4,w:1.92,l:4.8,mass:1730},...kp],is=["#f63e25","#1148c6","#83d8ca","#ffb72d","#ede9df","#17191d","#942678","#0b6947","#767d85","#c6cf33","#fa740b","#193643"],Gn=[0,5,6,7,8,9,10,11,12,13,1,2,3],Wn=[[-7,54],[-170,137],[-383,-316],[-329,151],[-410,280],[-103,-214],[-107,-691],[129,-844],[-292,-759],[35,243],[-223,-480],[0,-440]].map(s=>Us(...s)),c_=44,Hu=(s,t)=>Math.sign(s)*Math.max(0,Math.abs(s)-t),l_=(s,t,e=.95)=>{let n=Math.ceil(kt(s,t)/3);for(let i=1;i<n;i++)if(!Os(Us(ve(s.x,t.x,i/n),ve(s.z,t.z,i/n)),e))return!1;return!0};function Gu(s){if(!s.body)return;s.x=s.body.position.x,s.z=s.body.position.z;let t=s.body.velocity.x,e=s.body.velocity.z;s.speed=Math.hypot(t,e),s.long=Math.sin(s.h)*t-Math.cos(s.h)*e,s.side=Math.cos(s.h)*t+Math.sin(s.h)*e}function Op(s){let t=s.body;t.position.set(s.x,0,s.z),t.quaternion.setFromAxisAngle(E.UNIT_Y,-s.h),t.aabbNeedsUpdate=!0,t.wakeUp()}function $o(s,t,e,n,i,r=ke[s].color){let o=ke[s],a=new Xt({mass:o.mass,position:new E(t,0,e),fixedRotation:!0,linearDamping:.012,allowSleep:!1});a.addShape(new js(new E(o.w*.49,1,o.l*.486))),a.linearFactor.set(1,0,1);let c={spec:s,v:o,x:t,z:e,h:n,role:i,color:r,body:a,speed:0,long:0,side:0,steer:0,acc:0,lift:0,vy:0,air:!1,pitch:0,airDist:0,spin:0,brake:!1,skid:0,dent:0,throttle:0,blocked:0,reverse:0,pick:0,turn:0,slip:0,door:0,doorT:0};return Op(c),c}var Wu=(s,t,e)=>{let n=Math.sin(s.h),i=Math.cos(s.h);s.body.velocity.set(t*n+e*i,0,-t*i+e*n)};function qu(s,t,e,n,i,r,o,a=1){let c=s.v;s.throttle=t,s.steer=En(s.steer,n,o*(n===0?10:7.5));let l=i&&s.speed>6,h=s.long<-.4?-1:1,u=Bt(s.speed/5.8,0,1)*(1-.55*Bt((s.speed-11)/49,0,1));s.turn=s.steer*u*h*c.turn*(l?1.7:1)*(s.air?.28:1),s.h=On(s.h+s.turn*o);let d=Math.sin(s.h),f=Math.cos(s.h),{x:m,z:x}=s.body.velocity,p=m*d-x*f,g=m*f+x*d,_=l?1.6:c.grip*(s.role==="police"?1.7:1);if(s.brake=e>.02&&p>0||i||t&&p<-1,!s.air){let S=p;if(i)p=Hu(p,(t?3.4:12.6)*o);else if(e)p>.75?p=Hu(p,25*e*o):p=Math.max(-12,p-8.8*e*o);else if(t){let A=p<0?21:c.accel*(1-.62*Bt(p/c.top,0,1));p<c.top*a&&(p=Math.min(c.top*a,p+A*o*t*a))}else p=Hu(p,o*(2.25+9e-4*p*p));r&&p>0&&(p=Math.min(c.top*1.27,p+29*o)),!r&&p>c.top*a&&(p=Math.max(c.top*a,p-o*14)),g=En(g,l?.35:0,o*_),s.acc=En(s.acc,Bt((p-S)/o,-19,16),o*7),Wu(s,p,g)}s.body.quaternion.setFromAxisAngle(E.UNIT_Y,-s.h),s.body.aabbNeedsUpdate=!0,s.slip=Math.abs(Math.atan2(g,Math.max(6,Math.abs(p)))),s.skid=Bt((s.slip-.1)*2.5+(l?.42:0),0,1)*Bt(s.speed/11,0,1),s.spin+=p*o/.337}function h_(s,t){let e=s.b.next.filter(i=>i!==s.a),n=e.find(i=>Math.abs(On(Ki(s.b,i)-s.heading))<.2);s.a=s.b,s.b=n&&t()<.6?n:Ii(e.length?e:s.a.next,t),s.heading=Ki(s.a,s.b)}function Vp(s,t,e,n){let i=On(Ki(s,t)-s.h),r=Bt(i*2,-1,1);if(s.reverse>0){s.reverse-=n,qu(s,0,1,-r,!1,!1,n);return}let o=e*(1-.74*Bt(Math.abs(i)/1.3,0,1));qu(s,Bt((o-s.long)*.4,0,1),Bt((s.long-o-1.5)*.24,0,1),r,!1,!1,n),s.blocked=s.speed<1.5&&e>4?s.blocked+n:0,s.blocked>1.3&&(s.reverse=.89,s.blocked=0)}function u_(s,t,e){let n=Fe(s.b,s.heading,3.1,0),i=Iu(s.heading);((n.x-s.x)*i.x+(n.z-s.z)*i.z<4.2||kt(s,n)<5)&&h_(s,t.rand);let o=kt(s.a,s.b),a=Iu(s.heading),c=(s.x-s.a.x)*a.x+(s.z-s.a.z)*a.z,l=Fe(s.a,s.heading,3.1,Bt(c+9,3,o)),h=s.cruise;if(o-c<14&&(h=Math.min(9,h)),s.stuck>7||ai(s).d>17){let u=ai(s);s.a=kt(u,u.road.a)<kt(u,u.road.b)?u.road.b:u.road.a,s.b=s.a===u.road.a?u.road.b:u.road.a,s.heading=Ki(s.a,s.b)}if(s.pick--<=0){s.pick=5,s.stop=!1;let u=Fe(s,s.h,0,5.5);for(let d of t.cars)if(d!==s&&kt(d,u)<4.4&&d.speed<=s.speed+1){s.stop=!0;break}!t.car&&kt(t.person,u)<5&&(s.stop=!0)}s.stuck=s.speed<1.5?s.stuck+e:0,s.stop&&s.stuck<1.8&&(h=0),Vp(s,l,h,e)}function d_(s,t,e){let n=t.actor,i=kt(s,n);if(s.pick--<=0||!s.path){s.pick=21,s.path=yl(s,n).slice(1);let a=i<78&&l_(s,n,1.3);s.direct=a}for(;s.path.length>1&&kt(s,s.path[0])<10;)s.path.shift();let r=s.direct||!s.path.length?Fe(n,n.h,0,Bt(n.long*.26,0,6)):s.path[0],o=Math.min(33+t.stars*6,Math.max(17,n.speed+10));Vp(s,r,i<5?4:i<17?o*.58:o,e)}function f_(s,t,e){let n=Ri(e),i=40.92+n()*1.65,r={x:s.x,z:s.z,h:0,block:s,size:i,variant:t%8,walk:n()*8,speed:1+n()*.75,u:n()*8*i,dir:n()>.5?1:-1};return Hp(r,0),r}function Hp(s,t){let e=s.size,n=s.block;s.u=(s.u+s.speed*s.dir*t+e*8)%(8*e);let i=Math.floor(s.u/(e*2)),r=s.u%(e*2)-e;s.x=n.x+[r,e,-r,-e][i],s.z=n.z+[-e,r,e,-r][i],s.h=Ml(s.h,(1+i)*Math.PI*.5+(s.dir===1?0:Math.PI),t?9*t:100),s.walk+=s.speed*t*4}var Ml=(s,t,e)=>On(s+On(t-s)*(1-Math.exp(-e))),wl=class{constructor({spec:t=0,color:e=0,seed:n=4834,spawn:i=Ji,event:r=()=>{}}={}){this.rand=Ri(n),this.event=r,this.time=0,this.cars=[],this.police=[],this.walkers=[],this.heat=0,this.stars=0,this.contact=0,this.escape=0,this.siren=0,this.lastCrash=-5,this.chaseElapsed=0,this.lastKick=0,this.cooldown=0,this.chaseOff=!1,this.boost=100,this.nitro=!1,this.drift=0,this.drifts=0,this.maxJump=0,this.bonus=0,this.mileage=0,this.top=0,this.lastSafe={...i};let o=this.world=new Ma({gravity:new E(0,0,0)});o.broadphase=new pa(o),o.broadphase.axisIndex=2,o.solver.iterations=6,o.defaultContactMaterial.friction=.06,o.defaultContactMaterial.restitution=.19;for(let a of Lr){let c=new Xt({mass:0,shape:new js(new E(a.w*.5,3,a.d*.5)),position:new E(a.x,0,a.z)});o.addBody(c)}this.car=this.add($o(t,i.x,i.z,i.h,"player",e)),this.home=this.car,this.person={x:i.x,z:i.z,h:i.h,speed:0,long:0,side:0,lift:0,vy:0,walk:0,jumpCD:0,body:new Xt({mass:76,shape:new _a(.37),fixedRotation:!0})},this.person.body.linearFactor.set(1,0,1);for(let[a,c]of Bu.entries())if(kt(c,i)>7){let l=a<9?[8,11,5,10,7,9,12,6,13][a]:c.spec;this.add($o(l,c.x,c.z,c.h,"parked"))}for(let a=0;a<c_;a++)this.spawnTraffic();for(let[a,c]of Qi.entries())for(let l=0;l<4;l++)this.walkers.push(f_(c,a*4+l,(a+1)*4523+l*734))}get actor(){return this.car||this.person}get closest(){let t=null,e=3.65;for(let n of this.cars){let i=kt(n,this.person);n.role!=="police"&&n.speed<3.4&&i<e&&(t=n,e=i)}return t}add(t){return this.cars.push(t),this.world.addBody(t.body),t.body.addEventListener("collide",e=>{if(t!==this.car)return;let n=Math.abs(e.contact.getImpactVelocityAlongNormal());n>4&&this.time-this.lastCrash>.4&&(this.lastCrash=this.time,this.event("hit",Math.min(n/19,1)),t.dent=Bt(t.dent+n*.008,0,1),n>12&&this.time>this.lastKick+2.4&&!this.chaseOff&&e.body.mass>0&&!this.police.some(i=>i.body===e.body)&&(this.lastKick=this.time,this.addHeat(.42+Math.min(n/116,.32))))}),t}remove(t){t&&(this.world.removeBody(t.body),this.cars=this.cars.filter(e=>e!==t),this.police=this.police.filter(e=>e!==t))}spawnTraffic(){for(let t=0;t<35;t++){let e=Ii(rn,this.rand),n=Ii(e.next,this.rand),i=Ki(e,n),r=Fe(e,i,3.1,ve(9,kt(e,n)-9,this.rand()));if(kt(r,this.actor)<42||this.cars.some(c=>kt(c,r)<10)||r.x>0&&r.x<9&&r.z>40&&r.z<308)continue;let o=Ii([0,1,1,2,2,3,5,6,7,8,9,11,13],this.rand),a=$o(o,r.x,r.z,i,"traffic",o===2?3:Ii([0,1,2,4,4,4,5,5,6],this.rand));a.a=e,a.b=n,a.heading=i,a.cruise=8.5+6*this.rand(),a.stuck=0,Wu(a,a.cruise,0),this.add(a);break}}place(t,e,n){Object.assign(t,{x:e.x,z:e.z,h:n,speed:0,long:0,side:0,steer:0,acc:0,lift:0,vy:0,air:!1,pitch:0,skid:0}),t.body.velocity.setZero(),t.body.angularVelocity.setZero(),Op(t)}switchMode(){if(this.car){let n=this.car;if(n.air||n.speed>5)return this.event("hint","车速过快"),!1;let i;for(let[r,o]of[[-1.68,0],[1.68,0],[0,-3.1],[0,3.1]]){let a=Fe(n,n.h,r,o);if(Os(a,.43)&&!this.cars.some(c=>c!==n&&kt(a,c)<2.55)){i=a;break}}return i?(this.home=n,n.role="parked",n.brake=!0,n.doorT=.88,n.body.velocity.setZero(),this.car=null,this.place(this.person,i,n.h),this.world.addBody(this.person.body),this.event("exit",n),!0):(this.event("hint","车门被挡住了"),!1)}let t=this.closest;if(!t)return this.event("hint","附近没有可用车辆"),!1;this.world.removeBody(this.person.body);let e=t.role==="traffic";return this.car=t,this.home=t,t.role="player",t.doorT=.58,e&&this.addHeat(1.15),this.event("enter",t),!0}changeCar(t,e){let n=this.car||this.home;this.car||this.world.removeBody(this.person.body);let i={x:n.x,z:n.z,h:n.h};this.remove(n),this.car=this.home=this.add($o(t,i.x,i.z,i.h,"player",e)),this.boost=100,this.event("enter",this.car)}reset(t=!1){let e=this.actor,n=ai(e),i=t?0:n.road.vertical?Math.cos(e.h)>0?0:Math.PI:Math.sin(e.h)>0?Math.PI/2:-Math.PI/2,r=t?{...Ji}:Fe(n,i,3.1,0);for(let o of[0,-6,6,-12,12,-18,18]){let a=Fe(r,i,0,o);if(Os(a,2.5)&&!this.cars.some(c=>c!==e&&kt(a,c)<5.3)){r=a;break}}this.place(e,r,i),e.dent=0,this.boost=Math.max(this.boost,40),this.event("reset",e)}addHeat(t){if(this.cooldown>0||this.chaseOff)return;this.heat=Bt(this.heat+t,0,3.8),this.escape=0;let e=Math.min(3,Math.floor(this.heat));e>this.stars&&(this.stars=e,this.event("wanted",e))}patrol(){let t=this.actor,e=ai(t),n=e.road.vertical?Math.cos(t.h)>0?0:Math.PI:Math.sin(t.h)>0?Math.PI/2:-Math.PI/2,i;for(let o of[-32,-52,68,-79,86]){let a=Fe(e,n,this.police.length%2?-3.05:3.05,o);if(Os(a,2.6)&&ai(a).d<7&&this.cars.every(c=>kt(c,a)>6)){i=a;break}}if(!i)return;let r=$o(4,i.x,i.z,Ki(i,t),"police");this.police.push(this.add(r)),Wu(r,13,0)}clearPursuit(){for(let t of[...this.police])this.remove(t);this.heat=0,this.stars=0,this.contact=0,this.escape=0,this.chaseElapsed=0,this.cooldown=5}chase(t){if(this.cooldown=Math.max(0,this.cooldown-t),!this.stars){this.heat=Math.max(0,this.heat-t*.008);return}this.chaseElapsed+=t,this.police.length<this.stars&&this.siren<=this.time&&(this.patrol(),this.siren=this.time+2);let e=1/0;for(let n of this.police)e=Math.min(e,kt(n,this.actor));if(this.nearestPatrol=e,this.contact=Bt(this.contact+(e<6.8&&this.actor.speed<4.8?t:-t*1.4),0,4.2),this.escape=Bt(this.escape+(e>75?t:-t*1.6),0,6),this.chaseElapsed>15*this.stars&&this.stars<3&&this.escape<1&&this.addHeat(1.01),this.contact>=4.2)this.clearPursuit(),this.event("caught");else if(this.escape>=6){let n=this.stars;this.clearPursuit(),this.event("escaped",n)}}ramp(t,e){let n=Np(t);!t.air&&n&&Math.cos(t.h-n.r.h)>.64&&t.long>7?(t.lift=n.k*n.r.rise,t.pitch=Math.atan2(n.r.rise,n.r.len),n.k+Math.max(.07,t.speed*e/n.r.len)>=1&&(t.air=!0,t.airDist=0,t.vy=Math.min(10,3+t.speed*.141),this.event("jump",t.speed))):t.air?(t.vy-=17*e,t.lift+=t.vy*e,t.pitch=Bt(t.vy*.021,-.16,.23),t.airDist+=e*t.speed,t.lift<=0&&(t.lift=0,t.vy=0,t.air=!1,t.pitch=-.05,this.maxJump=Math.max(this.maxJump,t.airDist),this.boost=Bt(this.boost+18,0,100),this.event("land",t.airDist))):(t.pitch=En(t.pitch,0,e*7),t.lift=Math.max(0,t.lift-e*6))}walk(t,e){let n=this.person,i=t.camera??n.h,r=t.y??0,o=t.x??0,a=Bt(Math.hypot(o,r),0,1),c=(t.sprint?7.9:4.55)*a,l=i+Math.atan2(o,r);a>.04&&(n.h=Ml(n.h,l,e*14)),n.body.velocity.x=En(n.body.velocity.x,Math.sin(l)*c,e*14),n.body.velocity.z=En(n.body.velocity.z,-Math.cos(l)*c,e*14),n.jumpCD-=e,n.jumpCD<=0&&t.jump&&n.lift<=0&&(n.vy=5.9,n.jumpCD=.85),n.vy-=15*e,n.lift=Math.max(0,n.lift+n.vy*e),n.lift||(n.vy=0),n.walk+=e*Math.min(n.speed*2.7,14)}tick(t={},e=ks){this.time+=e,this.nitro=!1;for(let i of this.cars)if(Gu(i),(i.doorT>0||i.door>.002)&&(i.doorT=Math.max(0,i.doorT-e),i.door=En(i.door,i.doorT>.34?1:0,e*13)),i.role==="player"){let r=t.drive||0,o=t.boost&&r&&this.boost>.5&&i.long>=0;this.nitro=!!o,qu(i,r,t.reverse||0,t.x||0,!!t.drift,o,e),this.boost=Bt(this.boost+e*(o?-25:2.5+i.skid*11),0,100),this.ramp(i,e),this.mileage+=i.speed*e,this.top=Math.max(this.top,i.speed),i.skid>.29&&i.speed>9&&Math.abs(i.turn)>.28&&!i.air?(this.drift+=i.speed*e,this.drifts+=i.speed*e):this.drift&&(this.drift>5&&this.event("drift",this.drift),this.drift=0)}else i.role==="traffic"?u_(i,this,e):i.role==="police"?d_(i,this,e):(i.body.velocity.scale(Math.exp(-4.5*e),i.body.velocity),i.brake=!1,i.throttle=0);this.car||this.walk(t,e),this.world.step(e);for(let i of this.cars)Gu(i);this.car||Gu(this.person);for(let i of this.walkers)Hp(i,e);let n=this.actor;(!Number.isFinite(n.x+n.z+n.speed)||!Yo(n.x,n.z,-1.1))&&this.reset(!0),this.chase(e)}};var Nr=(s,t,e,n,i,r,o,a,c,l)=>({id:s,name:t,kind:e,icon:n,goal:i,limit:r,pay:o,hour:a,spawn:c,path:l.map(h=>({x:h[0],z:h[1],name:h[2]||"",r:h[3]||14}))}),Bi=[Nr(0,"逐日大桥","街头计时","flag","穿越 5 道光门",56,900,17.76,Ji,[[3,174,"棕榈海岸"],[3,-50,"潮汐栈道"],[3,-309,"大桥南口"],[3,-486,"逐日大桥"],[3,-630,"金湾金融区"]]),Nr(1,"空中来客","特技飞跃","plane-takeoff","飞跃 25 米后冲线",43,1250,15.2,{x:6.4,z:-37,h:0},[[6.4,-170,"滨海跳台",10],[4,-306,"大桥南口"],[4,-421,"桥塔"]]),Nr(2,"午夜特快","限时配送","package","取件后送至北港",119,1600,21.46,{x:-104.8,z:164,h:0},[[-105,34,"海风酒店",12],[-108,-108,"中央广场",17],[-216,-108,"星光街区",17],[-213,-460,"白沙引桥"],[-216,-656,"北港入口",18],[-307,-658,"北港仓库",15]]),Nr(3,"消失在海岸","极限追逐","siren","甩开巡逻车",70,1050,19.15,{x:-213,z:230,h:0},[]),Nr(4,"霓虹弯道","漂移挑战","wind","累计漂移 115 米",86,1450,22.48,{x:-105,z:173,h:0},[]),Nr(5,"双岛巡游","耐力计时","route","穿越 12 道光门",193,2450,16.88,Ji,[[3,42,"潮汐栈道"],[3,-316,"大桥南口"],[3,-496,"逐日大桥"],[0,-764,"金湾金融区",18],[-212,-764,"北港西街",17],[-220,-618,"白沙引桥"],[-220,-216,"山麓花园",17],[-220,3,"星光街区",17],[-432,0,"西岸仓街",18],[-432,324,"旧港船坞",18],[-106,327,"珊瑚湾"],[-7,327,"海风大道",15]])],Cn=s=>"$"+Math.floor(s).toLocaleString("en-US");function Di(s){let t=Math.max(0,Math.round(s*100));return(""+Math.floor(t/6e3)).padStart(2,"0")+":"+(""+Math.floor(t/100)%60).padStart(2,"0")+"."+(""+t%100).padStart(2,"0")}var bl=class{constructor(t,e,n=null,i=()=>{}){this.job=t,this.sim=e,this.friend=n,this.signal=i,this.elapsed=0,this.count=2.91,this.gate=0,this.end=!1,this.ticket=0,this.trace=[],this.next=0,this.note="",this.ghost=null,e.chaseOff=t.id!==3,t.id===3&&e.addHeat(2.08),this.vehicle=e.car.spec,this.color=e.car.color,this.seed=7417+t.id*83}get target(){return this.job.path[this.gate]}get progress(){return this.job.id===4?Math.min(115,Math.floor(this.sim.drifts))+" / 115 m":this.job.id===3?"脱离 "+Math.floor(this.sim.escape/6*100)+"%":this.job.id===1?"飞跃 "+Math.floor(this.sim.maxJump)+" / 25 m":this.gate+" / "+this.job.path.length}trigger(t){this.end||(t==="caught"&&this.job.id===3&&this.finish(!1,"被截停"),t==="escaped"&&this.job.id===3&&this.finish(!0))}tick(t){if(this.end)return;let{job:e,sim:n}=this;if(this.count>0){let r=Math.ceil(this.count);this.count=Math.max(0,this.count-t),Math.ceil(this.count)!==r&&this.signal("count",Math.ceil(this.count));return}if(this.elapsed+=t,this.elapsed>e.limit){this.finish(!1,"超时");return}this.elapsed>=this.next&&(this.log(),this.next+=this.job.id===5?.76:.6);let i=this.target;if(e.id===4&&n.drifts>=115){this.finish(!0);return}if(!(e.id===3||e.id===4||!i)&&kt(n.actor,i)<=i.r){if(e.id===1&&this.gate===1&&n.maxJump<25){this.finish(!1,"飞跃距离不足");return}this.gate++,n.boost=Math.min(100,n.boost+12),this.gate===e.path.length?this.finish(!0):this.signal("gate",this.gate)}}log(){let t=this.sim.actor;this.trace.push({x:t.x,z:t.z,h:t.h,y:t.lift||0})}finish(t,e=""){this.end||(this.end=!0,this.elapsed=Math.round(this.elapsed*100)/100,this.win=t,this.note=e,this.log(),this.ticket=t?this.job.pay+Math.floor((this.job.limit-this.elapsed)*3):0,this.signal("finish",this))}},ss="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Gp=s=>ss[s>>6&63]+ss[s&63];function Wp(s,t){return ss.indexOf(s[t])<<6|ss.indexOf(s[t+1])}function qp(s){let t=5237;for(let e of s)t=(t*257+e.charCodeAt(0))%16777216;return t.toString(36)}function Yu(s){if(!s?.win)return"";let t="";for(let n of s.trace)t+=Gp(Bt(Math.round((n.x+500)*4),0,4095))+Gp(Bt(Math.round((n.z+960)*3),0,4095)),t+=ss[Math.round((On(n.h)+Math.PI)*32/Math.PI)&63]+ss[Bt(Math.round(n.y*4),0,63)];let e=["a",s.job.id,s.vehicle,s.color,Math.round(s.elapsed*100).toString(36),t].join(".");return e+"."+qp(e)}function ju(s){if(!s||s.length>1730||!/^[0-9A-Za-z_.-]+$/.test(s))return null;let t=s.split(".");if(t.length!==7||t[0]!=="a"||qp(t.slice(0,-1).join("."))!==t[6])return null;let e=Bi[Number(t[1])],n=Number(t[2]),i=Number(t[3]),r=parseInt(t[4],36)/100,o=t[5],a=e?.id===5?.76:.6;if(!e||!Gn.includes(n)||!Number.isInteger(i)||i<0||i>=is.length||!Number.isFinite(r)||r<1||r>e.limit||!o.length||o.length%6||Math.abs(r/a+1-o.length/6)>2.1)return null;let c=[];for(let l=0;l<o.length;l+=6){let h={x:Wp(o,l)/4-500,z:Wp(o,l+2)/3-960,h:ss.indexOf(o[l+4])*Math.PI/32-Math.PI,y:ss.indexOf(o[l+5])/4},u=a*ke[n].top*1.27+4;if(!c.length&&kt(e.spawn,h)>4||c.length&&kt(c.at(-1),h)>u)return null;c.push(h)}return{job:e,spec:n,color:i,elapsed:r,trace:c,interval:a,code:s}}function Xp(s,t){if(!s||t>=s.elapsed||!s.trace?.length)return null;let e=s.interval||.6,n=Math.min(s.trace.length-2,Math.floor(t/e)),i=s.trace[n],r=s.trace[n+1],o=Bt((t-e*n)/Math.max(.01,Math.min(e,s.elapsed-e*n)),0,1);return{x:ve(i.x,r.x,o),z:ve(i.z,r.z,o),h:i.h+On(r.h-i.h)*o,lift:ve(i.y,r.y,o)}}var Yp="palmcoast.v1";function Xu(){return{coins:0,owned:[0],spec:0,colors:ke.map(s=>s.color),cards:[],records:{},kilometers:0,bestSpeed:0,jump:0,attempts:0,wins:0,volume:!0,radio:!1,quality:1,language:"zh",camera:0,ghost:!0,traffic:!0,units:"kmh"}}function jp(){let s=Xu();try{let t=JSON.parse(localStorage.getItem(Yp));if(t&&typeof t=="object"){for(let e of Object.keys(s))typeof t[e]==typeof s[e]&&t[e]!==null&&(s[e]=t[e]);if(!Array.isArray(s.owned)||!s.owned.includes(0)||!s.owned.includes(s.spec)||!ke[s.spec]||!Array.isArray(s.cards)||!Array.isArray(s.colors)||s.colors.length!==ke.length)return Xu();s.quality=Bt(s.quality|0,0,2)}}catch{}return s}function Zp(s){try{return localStorage.setItem(Yp,JSON.stringify(s)),!0}catch{return!1}}var Zu=`
uniform sampler2D panorama;
uniform vec3 sunDir;
uniform float sunPower;
uniform float day;
uniform float night;
uniform vec3 horizon;
vec3 skyscape(vec3 dir){
  float alt=asin(clamp(dir.y,0.,.99999));
  float u=fract((atan(dir.x,-dir.z)-atan(sunDir.x,-sunDir.z))/6.283185307+.5);
  vec3 clouds=texture2D(panorama,vec2(u,.003+alt*.628)).rgb;
  float k=distance(sunDir,dir);
  vec3 tint=mix(vec3(1.04,.82,.88),vec3(.82,1.04,1.14),day);
  vec3 sky=mix(clouds*tint,vec3(.009,.015,.06)+clouds*vec3(.021,.052,.096),night);
  sky=mix(horizon,sky,smoothstep(-.02,.116,dir.y));
  vec3 core=mix(vec3(1.,.52,.17),vec3(1.,.94,.79),day);
  sky+=core*sunPower*(.04/(.012+k*1.1)+3.8*(1.-smoothstep(.012,.014,k)));
  return sky;
}
`,$p=`
varying vec3 vP;
void main(){
 vec4 pos=modelMatrix*vec4(position,1.);
 vP=pos.xyz;
 gl_Position=projectionMatrix*viewMatrix*pos;
}
`,Kp=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,p_=Zu+`
varying vec3 vP;
void main(){
 vec3 d=normalize(vP-cameraPosition);
 vec3 c=skyscape(d);
 vec3 q=floor(d*764.);
 float star=fract(sin(dot(q,vec3(12.98,78.23,65.34)))*43758.54);
 c+=night*smoothstep(.16,.5,d.y)*step(.99945,star)*vec3(.55,.67,.81);
 gl_FragColor=vec4(c,1.);
`+Kp+"}",m_=Zu+`
varying vec3 vP;
uniform float seconds;
uniform sampler2D noiseTex;
void main(){
 vec3 v=normalize(vP-cameraPosition);
 float d=distance(cameraPosition,vP);
 vec2 u=vP.xz*.04;
 vec2 a=texture2D(noiseTex,u*vec2(.6,1.5)+vec2(.004,.021)*seconds).rg-.5;
 vec2 b=texture2D(noiseTex,u*.35+vec2(.009,-.006)*seconds).gb-.5;
 vec3 n=normalize(vec3((a.x*.15+b.x*.16),1.,a.y*.23+b.y*.22));
 float fresnel=pow(1.-max(0.,dot(n,-v)),4.);
 vec3 r=reflect(v,n);
 vec3 base=mix(vec3(.008,.077,.092),vec3(.001,.018,.032),night);
 vec3 c=mix(base,skyscape(r)*.64,clamp(.17+fresnel*.76,0.,1.));
 float spec=pow(max(0.,dot(r,sunDir)),390.);
 c+=vec3(1.,.59,.21)*spec*sunPower*2.7;
 float shore=1.-smoothstep(0.,1.5,abs(vP.x-55.+a.x+sin(vP.z*.25+seconds)*.75));
 if(vP.z<359.&&vP.z>-358.) c+=.46*shore*(.5+b.y)*(1.-night*.6);
 c=mix(c,horizon*.92,smoothstep(125.,820.,d));
 gl_FragColor=vec4(c,1.);
`+Kp+"}";function Fr(s){let t=new Ts().load(s);return t.anisotropy=4,t.colorSpace=Re,t.wrapS=t.wrapT=_s,t}var Sl=class{constructor(t,e){this.scene=t,this.shadow=Ou(),this.glow=Ou(1,!0);let n=Fr("art/sky.jpg");n.wrapT=Qn;let i=ci(128,128,h=>{let u=h.createImageData(128,128);for(let d=0;d<u.data.length;d++)u.data[d]=d%4===3?255:Math.random()*256;h.putImageData(u,0,0)},!1);i.wrapS=i.wrapT=_s;let r=this.uniforms={panorama:{value:n},sunDir:{value:new W(.35,.12,-.92).normalize()},day:{value:0},night:{value:0},sunPower:{value:1},horizon:{value:new Pt(16758406)},seconds:{value:0},noiseTex:{value:i}},o=new cn({uniforms:r,side:Xe,depthWrite:!1,vertexShader:$p,fragmentShader:p_}),a=this.globe=new ce(new So(1100,32,20),o);a.renderOrder=100,a.frustumCulled=!1;let c=new ce(new ln(3600,3600),new cn({uniforms:r,vertexShader:$p,fragmentShader:m_}));c.rotation.x=-Math.PI/2,c.position.set(0,-1.48,-245),t.add(a,c),t.fog=new xo(16767930,.0043),this.skyLight=new Ro(16772573,13279390,1.7);let l=this.sun=new Lo(16765346,2.8);l.shadow.mapSize.set(e>1?2048:1024,e>1?2048:1024),Object.assign(l.shadow.camera,{left:-61,right:61,bottom:-61,top:61,near:.15,far:245}),l.shadow.camera.updateProjectionMatrix(),l.shadow.bias=-33e-5,l.shadow.normalBias=.058,l.shadow.radius=1.35,l.castShadow=e>0,t.add(this.skyLight,l,l.target),this.plain=Vn({side:fe}),this.glass=Vn({side:fe}),this.materials={basic:this.plain,thin:Vn({side:fe}),sand:Vn({map:Fr("art/sand.jpg")}),road:Vn({map:Fr("art/road.jpg")}),wall:Vn({map:Fr("art/wall.jpg")}),facade:Vn({map:Fr("art/facades.jpg")}),shops:Vn({map:Fr("art/shops.jpg")}),bulbs:Hn({side:fe}),marks:Vn({side:fe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),accents:Hn({side:fe}),foliage:Vn({side:fe})},this.materials.facade.onBeforeCompile=h=>{h.uniforms.night=r.night,h.fragmentShader=`uniform float night;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
     vec2 tileUV = fract(vMapUv*4.);
     float tileID = floor(vMapUv.x*4.) + 4.*(3.-floor(vMapUv.y*4.));
     float typ = mod(tileID,8.);
     vec2 count=typ<2.?vec2(12.,9.):(typ<4.?vec2(6.,6.):(typ<6.?vec2(5.,typ==4.?4.:6.):vec2(9.,6.)));
     vec2 pane=(tileUV-.016)/.968*count;
     vec2 uvp=fract(pane);
     float h=fract(sin(dot(floor(pane)+tileID,vec2(127.1,311.7)))*1753.53);
     float opening=step(.15,uvp.x)*step(uvp.x,.85)*step(.2,uvp.y)*step(uvp.y,.79);
     outgoingLight+=night*opening*step(.64,h)*mix(vec3(.11,.19,.21),vec3(.88,.57,.24),fract(h*9.));
     #include <opaque_fragment>
    `)},this.materials.road.onBeforeCompile=h=>{Object.assign(h.uniforms,{sunDir:r.sunDir,sunPower:r.sunPower,night:r.night}),h.fragmentShader=`uniform vec3 sunDir;uniform float sunPower;uniform float night;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 reflected=reflect(-normalize(vViewPosition),normal);
      float glare=pow(max(0.,dot(reflected,(viewMatrix*vec4(sunDir,0.)).xyz)),24.);
      outgoingLight+=vec3(.37,.18,.086)*glare*sunPower*clamp(diffuseColor.g*8.-.24,0.,1.);
      outgoingLight+=night*.25*diffuseColor.rgb;
      #include <opaque_fragment>
    `)},this.paintCache=new Map,this.envSize=e>1?192:96,this.probeTarget=new gr(this.envSize,{generateMipmaps:!0,minFilter:ii}),this.probeCamera=new mr(.32,525,this.probeTarget),r.probe={value:this.probeTarget.texture},r.probeStrength={value:0},this.lastProbe=-100,this.lastPoint=new W(999,0,999),this.tick(0,17.8,{x:0,z:0},new W)}reflect(t,e,n,i,r,o=!1){let a=i-this.lastProbe,c=Math.hypot(this.lastPoint.x-n.x,this.lastPoint.z-n.z);if(!o&&(r<1||a<(r===2?.25:.72)||c<(r===2?7:20)&&a<14))return;this.lastPoint.set(n.x,n.y??1.36,n.z),this.probeCamera.position.copy(this.lastPoint);let l=t.shadowMap.autoUpdate,h=t.shadowMap.needsUpdate,u=e.visible;e.visible=!1,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!1;try{this.probeCamera.update(t,this.scene),this.uniforms.probeStrength.value=1}finally{e.visible=u,t.shadowMap.autoUpdate=l,t.shadowMap.needsUpdate=h}this.lastProbe=i}paint(t,e=!1){let n=t+":"+e;if(this.paintCache.has(n))return this.paintCache.get(n);let i=new To({color:t,shininess:e?94:65,specular:14142153,vertexColors:!0,side:fe}),r=this.uniforms;return i.customProgramCacheKey=()=>e?"glaze1":"metal1",i.onBeforeCompile=o=>{Object.assign(o.uniforms,r);let a=e?"mix(.34,.83,f)":"mix(.085,.72,f)";o.fragmentShader=`uniform samplerCube probe; uniform float probeStrength;
`+Zu+o.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 v=normalize(vViewPosition);
     vec3 r=inverseTransformDirection(reflect(-v,normal),viewMatrix);
     float f=pow(1.-clamp(abs(dot(v,normal)),0.,1.),3.2);
     float theta=atan(r.x,r.z);
     float lane=theta*7.;
     float bld=fract(sin(floor(lane)*412.47)*43345.)*.44+.03;
     float front=smoothstep(-.8,-.3,sin(theta));
     vec3 env=skyscape(r);
     vec3 walls=mix(vec3(.09,.086,.11),vec3(.017,.021,.031),night)+.012*step(.5,fract(lane*5.));
     env=mix(walls,env,smoothstep(bld-.04,bld+.06,r.y)+(1.-front)*(1.-smoothstep(bld-.04,bld+.06,r.y)));
     env=mix(vec3(.028,.025,.024),env,smoothstep(-.15,.02,r.y));
     vec3 reflected=textureCube(probe,r,`+(e?".1":"1.0")+`).rgb;
     env=mix(env,reflected*1.15,probeStrength*.96);
     float topEdge=smoothstep(.8,.97,dot(sunDir,r));
     float glitter=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.54)*.009;
     outgoingLight=mix(outgoingLight*(.85+.20*max(normal.y,0.)),env,`+a+`);
     outgoingLight+=sunPower*max(topEdge*topEdge-.39,0.)*vec3(.42,.18,.069)+glitter;
     #include <opaque_fragment>
   `)},this.paintCache.set(n,i),i}tick(t,e,n,i){let r=this.uniforms;r.seconds.value=t;let o=Math.cos((e-12)/24*Math.PI*2),a=this.night=Bt((.035-o)*4.2,0,1),c=Bt((o-.08)*1.8,0,1),l=r.sunDir.value;r.night.value=a,r.day.value=c,r.sunPower.value=(1-a)*(.84+c*.15);let h=.38+Math.sin((e-18)*.25)*.55;l.set(Math.sin(h),.1+o*.8,-Math.cos(h)).normalize(),this.globe.position.copy(i);let u=r.horizon.value.set(16763796).lerp(new Pt(12508138),c).lerp(new Pt(2502732),a);this.scene.fog.color.copy(u),this.scene.fog.density=.00365+a*.001,this.skyLight.color.set(15329791).lerp(new Pt(9809916),a),this.skyLight.groundColor.set(15054496).lerp(new Pt(8672374),a),this.skyLight.intensity=1.63+.17*c-a*.76,this.sun.color.set(16761730).lerp(new Pt(16773845),c).lerp(new Pt(10927615),a),this.sun.intensity=2.76+c*.2-a*2.17;let d=Math.round(n.x/4)*4,f=Math.round(n.z/4)*4;this.sun.position.set(d+l.x*104,41+c*47,f+l.z*104),this.sun.target.position.set(d,1,f),this.materials.bulbs.color.setScalar(.39+a*1.7),this.materials.shops.emissive.setScalar(a*.055)}};var Ko=15196107,Tl=15248708,Jp=8749696,hn=Ri(474757),El=s=>Ii(s,hn),g_=s=>{let{road:t,wall:e,marks:n,basic:i,sand:r,bulbs:o}=s;for(let[c,l]of Ir.entries()){let{n:h,s:u,l:d,r:f}=l,m=(d+f)/2,x=(u+h)/2,p=f-d,g=u-h;e.flat(m,-.07,x,p,g,13354179,[0,0,p/6,g/6]),i.box(m,-1.38,x,p,2.42,g,7564391,0,!1);for(let _ of[-1,1]){let S=_>0?f:d;i.box(S,.06,x,1,.22,g,12761256,0,!1),!(!c&&_>0)&&i.box(S,.65,x,.4,1.1,g,8880512,0,!1)}if(c===0){r.flat(37.5,.009,x,32.9,g-.5,16771794,[0,0,4,76]),r.quad([54,-1.45,u],[59,-1.7,u],[59,-1.7,h],[54,-1.45,h],16772827,[0,0,2,75]);for(let _ of[14.5,19.9])i.box(_,.11,x,.6,.2,g,13943977,0,!1);for(let _=h;_<u;_+=3)i.box(21,.4,_,.09,.79,.11,5521466,0,!1);for(let _ of[.34,.71])i.box(21,_,x,.045,.045,g,5390407,0,!1)}}for(let c of Lr)c.kind==="rail"&&c.w>c.d&&(i.box(c.x,.46,c.z,c.w,.93,.66,11182486,0,!1),i.box(c.x,.92,c.z,c.w,.14,.78,14208699));let a=(c,l,h,u,d,f,m,x=n,p)=>{h?x.quad([u,f,l],[d,f,l],[d,f,c],[u,f,c],m,p):x.quad([c,f,d],[l,f,d],[l,f,u],[c,f,u],m,p)};for(let c of Pr){if(c.bridge)continue;let l=c.vertical,h=l?c.a.x:c.a.z,u=(l?c.a.z:c.a.x)+zs,d=(l?c.b.z:c.b.x)-zs;a(u,d,l,h-zs,h+zs,0,16777215,t,[0,0,l?1:4,l?4:1]);for(let f of[-1,1]){let m=h+f*.142;a(u,d,l,m-.045,m+.045,.018,Tl);let x=h+f*9.13;a(u,d,l,x-.08,x+.08,.018,Ko);for(let _=u+5;_<d-5;_+=8){let S=h+f*4.92;a(_,_+3,l,S-.083,S+.083,.019,Ko)}let p=f>0?u+3.4:d-3.7,g=f*(l?1:-1);a(p,p+.3,l,h+(g>0?.4:-9),h+(g>0?9:-.4),.02,Ko);for(let _=h-8.83;_<h+9;_+=1.32){let S=f>0?u+.45:d-2.58;a(S,S+2.1,l,_,_+.57,.017,13420474)}}}for(let c of rn){t.flat(c.x,0,c.z,zs*2+.04,zs*2+.04,15658737);let l=c.x+c.z;if(n.box(c.x+7,.015,c.z+6,.86,.04,.86,4210240),l%216===0){let h=l%432===0?-1:1;for(let u of[-1,1]){let d=c.x+11.5*u,f=c.z+11.5*h;i.beam([d,0,f],[d,6.65,f],.12,.07,4604737),i.beam([d,6.4,f],[c.x+2*u,6.4,f],.09,.06,5327945);for(let m of[3.1,7.1]){let x=c.x+m*u;i.box(x,5.72,f,.48,1.38,.39,2565410);for(let p of[-1,1])o.box(x,p===u?5.37:6.13,f+p*.207,.24,.24,.03,p===u?5636012:16729648)}}}}for(let c of Pu){let l=(m,x,p)=>[c.x+Math.cos(c.h)*m+Math.sin(c.h)*x,p,c.z+Math.sin(c.h)*m-Math.cos(c.h)*x],h=c.len*.5,u=c.w*.5,d=m=>c.rise*(m+h)/c.len+.03,f=(m,x,p=0)=>l(m,x,d(x)+p);i.quad(f(-u,-h),f(u,-h),f(u,h),f(-u,h),3421755);for(let m of[-1,1]){i.tri(f(m*u,-h),l(m*u,h,0),f(m*u,h),14386744);for(let x=-h;x<h-1.6;x+=2.15)n.quad(f(m*(u-.4),x,.03),f(m*u,x,.03),f(m*u,x+1,.03),f(m*(u-.4),x+1,.03),Tl),n.quad(f(m*(u-.9),x,.035),f(0,x+1.13,.035),f(0,x+1.64,.035),f(m*(u-.9),x+.51,.035),Tl)}i.quad(l(-u,h,0),l(u,h,0),f(u,h),f(-u,h),16169546)}};function x_(s){let{basic:t,road:e,marks:n,bulbs:i}=s;for(let r of xl){let o=r===0,a=o?12300714:6644068;for(let c=-646;c<-334;c+=4){let l=we(r,c),h=we(r,c+4),u=(f,m,x,p,g=t,_)=>{g.quad([r+f-m,h+x,c+4],[r+f+m,h+x,c+4],[r+f+m,l+x,c],[r+f-m,l+x,c],p,_)},d=c- -646;u(0,10.15,.014,16777215,e,[0,1-(d+4)/20,1,1-d/20]);for(let f of[-1,1]){u(f*.16,.064,.052,Tl,n),u(f*9.26,.11,.048,Ko,n),d%8===0&&u(f*4.86,.072,.052,Ko,n),u(f*11.8,1.67,.071,9539728);let m=r+13.4*f;t.quad([m,l-2,c],[m,h-2,c+4],[m,h+.84,c+4],[m,l+.84,c],a),t.beam([m,l+.84,c],[m,h+.84,c+4],.19,.19,16179135,4),d%24===0&&(t.beam([m,l,c],[m,l+7,c],.105,.065,Jp),t.beam([m,l+7,c],[m-2*f,l+7.4,c],.07,.05,Jp),i.box(m-f*2,l+7.33,c,1,.17,.4,16770210))}}for(let c of[-556,-424]){let l=we(r,c);t.box(r,l-1.46,c,32,2.4,7,a);for(let h of[-1,1]){let u=r+14.6*h;if(t.box(u,(l-9)*.5,c,4.8,l+9,5.75,a),!!o){t.box(u,l+23,c,2.6,48,3.5,14997192),t.box(u,l+47,c,2.76,1,3.8,6642522),i.box(u,l+47.72,c,.54,.58,.54,16729642);for(let d of[-1,1])for(let f=0;f<9;f++){let m=c+d*(13+f*6.42);t.beam([u,l+29+f*2,c],[r+13.28*h,we(r,m)+.5,m],.083,.083,13747648,5)}}}if(o)for(let h of[l+44,l+17.4])t.box(r,h,c,30,2.4,3,14865349)}}}function v_(s){let{basic:t,marks:e,facade:n,shops:i,bulbs:r,wall:o}=s,a=(c,l,h,u,d,f,m,x,p=16777215)=>{let g=l-d/2,_=l+d/2,S=u-m/2,w=u+m/2,A=h+f;c.quad([g,h,w],[_,h,w],[_,A,w],[g,A,w],p,x),c.quad([_,h,S],[g,h,S],[g,A,S],[_,A,S],p,x),c.quad([_,h,w],[_,h,S],[_,A,S],[_,A,w],p,x),c.quad([g,h,S],[g,h,w],[g,A,w],[g,A,S],p,x)};for(let c of Qi){if(t.box(c.x,.041,c.z,c.w,.18,c.d,10787984,0,!1),o.flat(c.x,.14,c.z,c.w,c.d,c.park?9613938:16182756,[0,0,22,22]),c.park){for(let l of[-22,22])t.flat(c.x+l,.16,c.z,4,84,13614499);t.flat(c.x,.16,c.z,84,4,13351596),t.flat(c.x,.17,c.z,20,18,12499103),t.flat(c.x,.18,c.z,18,16,4888989);for(let l=0;l<6;l++)t.ell(c.x+Math.cos(l*le/6)*7,.6,c.z+Math.sin(l*le/6)*6,.45,.53,.45,15988221,6,4)}for(let l of[-1,1])for(let h of[-1,1])for(let d=0;d<13;d++){let f=-38+d*6.3;h>0?e.flat(c.x+l*42.5,.151,c.z+f,1.9,.04,6512218):e.flat(c.x+f,.151,c.z+l*42.5,.04,1.9,6512218)}}for(let c of Rr){let{x:l,z:h,w:u,d,h:f,type:m,k:x,style:p}=c,g=m==="core",_=m==="port",S=m==="coast",w=(g?p%2:_?4:S?Ii([2,3,5,7],hn):p)+8*(x%2),A=g?14016219:El([16377294,16052191,12174536,13549233]),I=g?11314943:El([16763266,16745868,4978662]),b=_?2:4.7;if(_)t.box(l,1,h,u,2,d,8551026);else{for(let v=0;v<2;v++){let y=zu((x+5*v)%16),T=h+(v===0?-1:1)*d*.25;a(i,l,0,T,u,b,d*.5,y)}t.box(l,4.62,h,u+.9,.47,d+.9,A,0,!1);for(let v of[-1,1])for(let y=0;y<6;y++)t.box(l+v*u*.5,2.2,h-d*.5+y*d/5,.47,4.5,.54,A,0,!1),t.box(l-u*.5+y*u/5,2.2,h+v*d*.5,.54,4.5,.47,A,0,!1)}let M=Math.max(1,Math.round((f-b)/(g?30:20)));for(let v=0;v<M;v++){let y=b+v*(f-b)/M;a(n,l,y,h,u,(f-b)/M+.05,d,zu(w)),v>0&&t.box(l,y,h,u+.35,.36,d+.35,A,0,!1)}if(!_)for(let v=0;v<4;v++){let y=v%2===0?1:-1,T=v<2?1:-1;t.box(l+y*u/2,f/2,h+T*d/2,.49,f,.49,A,0,!1),g&&v===0&&r.box(l+y*(u/2+.29),f*.55,h+T*(d/2),.092,f*.9,.11,I)}if(t.box(l,f+.11,h,u+.48,.53,d+.48,A),(S||g)&&p%2===0&&(r.box(l,f-.18,h,u+.54,.18,d+.54,I),t.box(l,f+1.42,h,u*.76,2.3,d*.77,A,0,!1)),t.box(l,f+1.5,h,u*.35,3.2,d*.28,8551797,0,!1),g&&f>48&&(t.beam([l,f,h],[l,f+13,h],.27,.1,6842466),r.box(l,f+13,h,.6,.47,.6,16731444)),S){for(let v=7;v<f-.8;v+=3.2)t.box(l+u/2+.43,v,h,1.6,.19,d-2,15391431);t.box(l+u*.5+1,3.66,h,2.65,.34,d-1,El([14643545,4686718,16764800,15119011]))}}}function y_(){return ci(512,128,s=>{s.strokeStyle="#625a28",s.lineWidth=4,s.beginPath(),s.moveTo(3,64),s.lineTo(510,64),s.stroke();for(let t of[-1,1])for(let e=0;e<92;e++){let n=7+e*5.1,i=Math.max(6,Math.sin((e+7)*Math.PI/101)**.65*61);s.fillStyle=El(["#6a7f40","#515d32","#465529","#728343","#50622e","#83974b"]),s.beginPath(),s.moveTo(n,64),s.quadraticCurveTo(n+12,64+t*i*.6,n+hn()*9+30,64+t*i*(.86+hn()*.17)),s.lineTo(n+7,64),s.fill()}})}function Al(s,t,e,n){let{basic:i,foliage:r}=s,o=n,a=(hn()-.5)*o*.26,c=(hn()-.5)*o*.25,l=[t+a,o,e+c],h=[t+a*.33,o*.55,e+c*.31];i.beam([t,.06,e],h,.285,.166,8546637,7),i.beam(h,l,.166,.134,7823946,7),i.beam([t+a*.95,o-.6,e+c*.93],l,.27,.33,6837044,6);for(let u=0;u<14;u++){let d=u*2.4+hn()*.35,f=hn()+2.57,m=Math.cos(d),x=Math.sin(d),p=u%4,g=p===0?2:p>1?-2:-.45,_=(w,A)=>[l[0]+m*f*w+x*A,l[1]+Math.sin(w*Math.PI)*.93+g*w-.16*Math.abs(A),l[2]+x*f*w-m*A],S=p===0?16580517:p===3?13678748:12174734;for(let w=0;w<4;w++){let A=w/4,I=A+.25;r.quad(_(A,-.6),_(I,-.6),_(I,.6),_(A,.6),S,[A,0,I,1])}}}function __(s){let{basic:t,bulbs:e}=s;for(let n=0;n<38;n++){let i=-334+n*18.1;if(Al(s,15.9+hn(),i,7+hn()*5.7),n%3&&Al(s,25+hn()*4,i+5,5+hn()*6.9),!(!n||n%3===0)){t.box(18.4,.59,i,1.04,.15,3,9066821);for(let r of[-1,1])t.box(18.4,.26,i+r*1.19,.63,.52,.24,4275513)}}for(let n of Qi){let i=n.x,r=n.z;for(let o of[-1,1]){for(let a of[-30,0,30]){let c=i+o*42.8,l=r+a;t.beam([c,.12,l],[c,6.8,l],.109,.049,4473151),t.beam([c,6.8,l],[c+2.5*o,7.28,l],.055,.044,4473151),t.box(c+2.62*o,7.22,l,1.21,.13,.37,3749423),e.box(c+2.62*o,7.137,l,1.1,.046,.31,16766352)}if(n.district==="coast"&&o===1||n.park)for(let a of[-29,-10,13,29])Al(s,i+o*40.1,r+a,6.3+hn()*3.1);else n.district!=="port"&&Al(s,i+o*41,r-17,6+hn()*5)}}}function w_(s,t){let e=Ge(s);e.position.set(35,28,0),e.rotation.y=-.78;let n=new jt,i=new jt,r=new jt;for(let u of[-1,1])for(let d of[-1,1])n.beam([u*11,-28,d*6],[0,0,d*3.5],.95,.47,13947327,8);n.beam([0,0,-5],[0,0,5],2,2,3388345,16,!0),n.mesh(t.plain,e,!0);let o=Ge(e),a=[],c=(u,d,f)=>[Math.cos(u*le/48)*d,Math.sin(u*le/48)*d,f],l=new jt;l.box(0,-1.65,0,2.53,.94,3.18,15886414),l.box(0,-.66,0,2.22,1.18,3.06,2376269),l.box(0,-.05,0,2.48,.19,3.18,15985884);let h=l.geom();for(let u=0;u<48;u++){for(let d of[-2,2])i.beam(c(u,23,d),c(u+1,23,d),.21,.21,15261382,4),i.beam(c(u,21,d),c(u+1,21,d),.1,.1,14994109,4),i.beam(c(u,23,d),c(u+1,21,d),.07,.07,14994109,4),r.beam(c(u,22,d),c(u+1,22,d),.12,.12,u%4===0?16736340:8118747,4),u%2||i.beam([0,0,d],c(u,23,d),.095,.095,16051421,5);if(u%3===0){let d=new ce(h,t.plain);d.position.set(...c(u,22.5,0)),o.add(d),a.push(d)}}return i.mesh(t.plain,o),r.mesh(t.materials.bulbs,o,!1,!1),u=>{o.rotation.z=u*.037;for(let d of a)d.rotation.z=-o.rotation.z}}function Qp(s,t){let e=t.materials,n=Ge(s),i=[];e.foliage.map=y_(),e.foliage.alphaTest=.43;let r=w_(n,t);for(let o of[g_,x_,v_,__]){let a={};for(let c in e)a[c]=new jt;o(a);for(let[c,l]of Object.entries(a))if(l.ids.length){let h=["basic","foliage","facade","shops"].includes(c),u=l.mesh(e[c],n,h,!["bulbs","accents"].includes(c));c==="foliage"&&(u.customDepthMaterial=new yr({depthPacking:hl,map:e.foliage.map,alphaTest:.43,side:fe})),i.push(u)}}return{world:n,tick:r,parts:i}}var M_=[[2437689,3163230,16772320,11828059,2365718],[13527885,3552317,16438697,7687228,2366488],[15194558,9070927,16249049,12686968,4798006],[3298921,2960434,3157814,7622721,1905684],[12144994,4083806,16777215,12945764,5124647],[5264216,4605763,14925202,12026981,1708307],[5674639,4339502,2369578,10642763,2693653],[13735236,3420217,15722203,7422507,2103320],[11782095,5330025,13358035,13802092,7555384]],Jo=1579299,$u=new Map,Ku;async function b_(){let s=new Ts,t=await fetch("art/face.bin");if(!t.ok)throw Error("scan unavailable");let e=await t.arrayBuffer(),[n,i]=new Uint32Array(e,0,2);if(n>12e3||e.byteLength!==8+n*20+i*2)throw Error("scan size");let r=new $e;r.setAttribute("position",new Ve(new Float32Array(e,8,n*3),3)),r.setAttribute("uv",new Ve(new Float32Array(e,8+n*12,n*2),2)),r.setIndex(new Ve(new Uint16Array(e,8+n*20,i),1)),r.computeVertexNormals(),r.computeBoundingSphere();let o=await s.loadAsync("art/skin.jpg");o.flipY=!1,o.colorSpace=Re;let a=await s.loadAsync("art/detail.jpg");return a.flipY=!1,{geom:r,mat:new Ao({map:o,color:14464918,normalMap:a,normalScale:new Ht(.83,.83),roughness:.68})}}function S_(s){let t=new jt,e=Ri(179);t.loft([[.164,.071,.087,0,.009],[.195,.081,.098,0,.01],[.228,.072,.092,0,.007],[.252,.045,.051],[.26,.007,.012]],2629145,22),t.ell(0,.14,.069,.061,.069,.041,2497562,14,9);for(let n=0;n<154;n++){let i=n*2.4,r=Math.cos(i),o=Math.sin(i),a=e(),c=.24-.049*a,l=[3088922,3417885,2168850][n%3];t.ell(.066*a*o,c+e()*.015,.081*a*r,.016,.015+e()*.014,.022+e()*.016,l,6,5)}for(let n of[-1,1])t.ell(.036*n,.121,-.099,.033,.023,.008,1119001,14,8),t.beam([n*.064,.128,-.101],[n*.091,.118,.011],.003,.004,1185308),t.beam([n*.064,.135,-.1],[n*.009,.141,-.104],.003,.003,8283454),t.ell(.075*n,.142,.012,.012,.052,.046,2365722,8,6);return t.beam([-.014,.122,-.106],[.014,.122,-.106],.004,.004,1710359),new ce(t.geom(),s.plain)}function A_(s){if($u.has(s))return $u.get(s);let t=s===0,[e,n,i,r,o]=M_[s],a=t?15919063:e,c=new jt,l=new jt,h=new jt,u=t?16:9;if(c.loft([[-.056,.169,.114],[.012,.174,.12],[.066,.16,.108],[.174,.154,.119],[.3,.187,.138,0,-.019],[.394,.205,.141,0,-.017],[.467,.224,.111],[.5,.154,.092],[.54,.076,.062]],e,u),c.loft([[.44,.064,.068,0,-.016],[.523,.066,.059],[.607,.059,.059,0,-.017]],r,u),h.loft([[-.125,.142,.084],[-.066,.179,.122,0,.015],[.036,.166,.11],[.084,.163,.111]],n,u),h.loft([[.025,.17,.115],[.057,.168,.118]],Jo,u),t){c.loft([[-.056,.17,.12],[.001,.175,.124]],1383458,u),c.loft([[.464,.104,.131,0,-.012],[.53,.098,.101],[.57,.075,.08]],1120540,u),c.tri([-.078,.465,-.127],[.077,.465,-.127],[0,.27,-.16],15656915);for(let f of[-1,1])c.beam([f*.065,.492,-.105],[f*.009,.312,-.163],.01,.008,Jo),c.beam([f*.009,.309,-.158],[f*.008,.012,-.123],.006,.005,10329491),c.beam([f*.165,.478,.065],[f*.09,.365,.135],.011,.012,12936248),c.beam([f*.09,.365,.135],[0,.34,.133],.012,.012,12936248),c.beam([f*.15,.437,.087],[f*.083,.336,.133],.006,.007,15453594),c.beam([f*.083,.336,.133],[0,.308,.13],.006,.006,15453594),c.beam([f*.08,.314,.135],[0,.28,.132],.004,.004,15453594),h.box(.087*f,-.033,.123,.114,.08,.011,2701643,.06*f);c.ell(0,.392,.124,.035,.036,.006,14509367,14,6)}l.loft([[.001,.032,.034,0,-.059],[.018,.057,.064,0,-.038],[.048,.075,.077,0,-.024],[.1,.08,.094,0,-.01],[.146,.082,.096,0,-.003],[.188,.079,.091],[.216,.067,.079],[.233,.032,.044]],r,u),l.loft([[.145,.085,.093,0,.004],[.178,.091,.103],[.214,.085,.101],[.242,.071,.084],[.252,.028,.04]],o,u),l.ell(0,.136,.052,.083,.1,.059,o,u,7);for(let f of[-1,1])l.ell(.083*f,.092,0,.016,.031,.017,r,6,5),t&&(l.ell(.033*f,.105,-.094,.023,.01,.007,15721432,8,6),l.ell(.03*f,.105,-.1,.007,.008,.004,3745828,9,5),l.beam([.011*f,.125,-.099],[.061*f,.127,-.08],.005,.006,o,7),l.ell(.033*f,.108,-.11,.032,.023,.006,1515559,12,6),l.beam([f*.065,.11,-.107],[f*.088,.118,.021],.004,.004,2170400,6),l.ell(f*.073,.111,-.048,.009,.039,.02,o,8,5));if(l.ell(0,.084,-.107,.013,.024,.015,r,8,6),l.beam([-.022,.048,-.1],[.022,.048,-.1],.003,.003,7749945),t){l.beam([-.012,.111,-.11],[.012,.111,-.11],.005,.005,Jo),l.loft([[-.005,.032,.038,0,-.052],[.015,.061,.068,0,-.039],[.03,.067,.069,0,-.033]],3811106,14);let f=Ri(5978);for(let m=0;m<44;m++){let x=m*2.4,p=.04+f()*.042;l.ell(p*Math.sin(x)*.79,.196+f()*.037,Math.cos(x)*p,.029,.03,.04,o,6,4)}}let d={top:c.geom(),head:l.geom(),hip:h.geom(),sides:[]};for(let f of[-1,1]){let m=new jt,x=new jt,p=new jt,g=new jt,_=new jt;if(m.loft([[-.295,.045,.047],[-.246,.054,.06],[-.167,.062,.07],[-.086,.07,.087],[-.01,.082,.081],[.04,.065,.072],[.069,.015,.048]],e,u),t&&(m.loft([[-.161,.065,.072],[-.134,.067,.078]],14117175,u),m.loft([[-.176,.064,.069],[-.168,.064,.071]],15655641,u)),x.ell(0,0,0,.051,.052,.055,e,u,6),x.loft([[-.269,.036,.038],[-.244,.041,.043],[-.174,.043,.046],[-.07,.056,.061],[-.026,.052,.054],[.022,.047,.049]],e,u),t&&x.loft([[-.27,.038,.039],[-.219,.045,.046]],Jo,u),x.ell(0,-.314,0,.031,.071,.041,r,8,6),x.ell(-f*.017,-.304,-.036,.017,.042,.018,r,6,4),t&&f<0&&x.ell(-.04,-.229,.001,.009,.028,.029,12168067,9,6),p.loft([[-.43,.056,.058],[-.386,.064,.071],[-.337,.064,.068],[-.226,.076,.082],[-.137,.083,.101],[-.062,.088,.106],[.022,.088,.093],[.069,.065,.081]],n,u),g.ell(0,0,0,.061,.071,.069,n,u,6),g.loft([[-.393,.047,.058],[-.348,.055,.06],[-.264,.057,.068,0,.007],[-.16,.064,.07,0,.014],[-.104,.063,.068,0,.014],[-.05,.058,.061],[.013,.059,.064]],n,u),t&&(g.loft([[-.388,.056,.06],[-.36,.059,.063]],2172470,u),p.loft([[-.335,.068,.073],[-.322,.069,.073]],2307657,u)),_.loft([[-.074,.063,.139,0,-.061],[-.056,.066,.143,0,-.065],[-.029,.064,.14,0,-.058],[.007,.062,.12,0,-.047],[.039,.055,.082,0,-.002],[.055,.05,.07]],i,u),_.loft([[-.077,.065,.143,0,-.057],[-.053,.066,.143,0,-.059]],t?15721167:14603723,u),_.ell(0,-.074,-.059,.062,.009,.141,Jo,8,5),t){for(let S=0;S<4;S++)_.beam([-.038,.026-S*.007,-.07-S*.019],[.038,.026-S*.007,-.07-S*.019],.004,.004,7304820);_.box(0,.001,.071,.074,.059,.011,13003318)}d.sides.push({s:f,u:m.geom(),arm:x.geom(),leg:p.geom(),shin:g.geom(),foot:_.geom()})}return $u.set(s,d),d}var Qo=class{constructor(t,e,n=0){this.g=Ge(t),this.pose=Ge(this.g),this.main=n===0;let i=(o,a,c=0,l=0,h=0)=>{let u=new ce(o,e.plain);return u.position.set(c,l,h),u.castShadow=this.main,u.receiveShadow=!0,a.add(u),u},r=A_(n);this.hip=i(r.hip,this.pose),this.top=i(r.top,this.pose),this.head=i(r.head,this.top,0,.555,-.023),this.main&&(Ku??(Ku=b_())).then(({geom:o,mat:a})=>{this.head.geometry=o,this.head.material=a,this.head.add(S_(e))}).catch(()=>{Ku=null}),this.sides=r.sides.map(({s:o,u:a,arm:c,leg:l,shin:h,foot:u})=>{let d=i(a,this.top,.214*o,.425,-.009),f=i(c,d,0,-.282,0),m=i(l,this.hip,.096*o,-.046,0),x=i(h,m,0,-.403,0),p=i(u,x,0,-.389,0);return{s:o,shoulder:d,elbow:f,thigh:m,knee:x,ankle:p}}),this.shadow=_l(this.g,e.shadow,1.03,.8,.67),this.shadow.position.y=.04}update(t,e){let n=we(t.x,t.z),i=t.lift||0,r=Bt(t.speed/4.8,0,1.3),o=Bt(r*2,0,1),a=t.walk,c=Math.sin(a),l=Math.cos(a);this.g.visible=!0,this.g.position.set(t.x,n,t.z),this.g.rotation.y=-t.h,this.pose.position.y=.92+i+.056*Math.abs(l)*o+.005*Math.sin(e*2.45)+(this.main?0:.145),this.top.rotation.x=-r*.15-Math.min(i*.2,.23),this.top.rotation.y=-c*o*.184,this.hip.rotation.y=c*o*.143,this.head.rotation.x=r*.119,this.head.rotation.y=-this.top.rotation.y*.66+Math.sin(e*1.51)*.028;for(let h of this.sides){let{s:u}=h,d=o*(.28+.32*r);h.thigh.rotation.x=i?.33+u*.42:u*c*d+.13*r,h.thigh.rotation.z=u*(.049+Math.max(0,.15-r)*.25),h.knee.rotation.x=i?-.63-u*.41:-.052-Math.max(0,l*u)*(.44+.56*r)*o,h.ankle.rotation.x=-(h.thigh.rotation.x+h.knee.rotation.x)*.71,h.shoulder.rotation.z=u*(i?.72:.106+r*.084),h.shoulder.rotation.x=i?u*.94:-u*c*d-.21-r*.22,h.elbow.rotation.x=.28+r*.54+(i?.53:.08*o)}}destroy(){this.shadow.material.dispose(),this.shadow.geometry.dispose(),this.g.removeFromParent()}};var ze=1382171,t0=3158841,T_=6909040;var vn=16777215;var Rn=(s,t,e,n,i=5)=>{for(let r=1;r<t.length;r++)s.beam(t[r-1],t[r],e,e,n,i,!0)},Ju=new Map;function E_(s,t,e){let n=s+":"+t;if(Ju.has(n))return Ju.get(n);let i=new jt,r=new jt,o=t?32:10,a=t?12:5,l=[[-.151,.225],[-.149,.286],[-.136,.32],[-.109,.34],[-.08,.35],[.064,.35],[.112,.342],[.143,.312],[.147,.247],[.142,.223],[-.151,.225]].map(([d,f])=>Array.from({length:o},(m,x)=>[d,Math.cos(x*le/o)*f,Math.sin(x*le/o)*f]));i.skin(l,(d,f)=>d===4&&f%2?1645343:d===5?2434602:1118741),i.beam([-.133,0,0],[.133,0,0],.234,.234,t0,o,!0);let h=s*.154;if(i.beam([s*.12,0,0],[s*.145,0,0],.201,.201,T_,o,!0),t){for(let d=0;d<30;d++){let f=d/30*le,m=x=>[h,Math.sin(f)*x,Math.cos(f)*x];i.beam(m(.143),m(.151),.006,.006,3158838,4)}for(let d=0;d<36;d++){let f=(m,x)=>[s*.156,Math.sin(m/36*le)*x,Math.cos(m/36*le)*x];r.quad(f(d,.232),f(d+1,.232),f(d+1,.245),f(d,.245),12174795),i.quad(f(d,.249),f(d+1,.249),f(d+1,.254),f(d,.254),3355445)}}if(t)for(let d=-2;d<=2;d++)for(let f=0;f<o;f++){let m=x=>[.039*d,Math.cos(x/o*le)*.349,Math.sin(x/o*le)*.349];i.beam(m(f),m(f+1),.0055,.0055,592654,4)}for(let d=0;d<a;d++){let f=(m,x,p)=>[s*p,Math.sin((d+m)/a*le)*x,Math.cos((d+m)/a*le)*x];r.quad(f(.03,.048,.179),f(.38,.054,.18),f(.29,.23,.162),f(.18,.23,.167),d%2?11645877:15921904),t&&r.quad(f(.38,.054,.18),f(.43,.068,.162),f(.33,.23,.148),f(.29,.23,.162),4344146)}r.beam([h,0,0],[s*.183,0,0],.067,.055,8883088,12,!0),i.beam([s*.18,0,0],[s*.19,0,0],.037,.037,ze,10,!0);let u=Ge();return i.mesh(e.plain,u,!0),r.mesh(e.paint("#838991"),u),Ju.set(n,u),u}function C_(s,t){let e=t.map(([i,r,o,a])=>{let l=.083*Math.exp(-Math.pow((Math.abs(i)-1.38)/.52,2)),h=[[0,o+.045],[.31*r,o+.046],[.55*r,o+.053],[.652*r,o+.058],[.73*r,o+.061+l*.31],[.848*r,o+.077+l*.84],[.901*r,o+.075+l],[.944*r,o+.059+l*.95],[.977*r,o+.03+l*.7],[.996*r,o-.009+l*.49],[r,o-.047+l*.32],[.995*r,o-.1+l*.21],[.983*r,o-.163],[.96*r,o-.284],[.953*r,a+.107],[.955*r,a+.072],[.93*r,a+.025],[.875*r,a],[.67*r,a-.025]];return[...h,...h.slice(1).reverse().map(([u,d])=>[-u,d])].map(([u,d])=>[u,d,i])});s.skin(e,vn,!0,!0);let n=(i,r)=>{let o=[0,(i[0][1]+i[18][1])*.5,i[0][2]];for(let a=0;a<i.length;a++){let c=(a+1)%i.length;s.tri(o,i[r?c:a],i[r?a:c],vn)}};n(e[0],!1),n(e.at(-1),!0)}function R_(s,t,e,n,i,r,o){let a=n==="suv",c=n==="sport",l=-1.33+o,h=-.39+o,u=a?1.14:.39+o,d=a?1.71:1.68+o,m=[[l,.805,i,.79],[h-.19,.767,r-.062,.672],[h,.745,r,.647],[h+.23,.737,r+.026,.634],[u-.16,.738,r+.031,.644],[u,.743,r+.016,.657],[u+.28,.762,r-.045,.683],[d,.81,i+.071,.79]].map(([x,p,g,_])=>[[-p,i,x],[-_-.035,g-.04,x],[-_,g,x],[-_*.86,g+.035,x],[0,g+.063,x],[_*.86,g+.035,x],[_,g,x],[_+.035,g-.04,x],[p,i,x]]);e.skin(m,vn,!1,!0),s.skin(m.slice(2,6).map(x=>x.slice(1,-1).map(([p,g,_])=>[p,g+.009,_])),vn,!1,!0);for(let x of[-1,1]){let p=x>0?6:2,g=m.map(b=>b[p]);Rn(s,g,.034,vn,6),Rn(t,g.map(([b,M,v])=>[b+.019*x,M-.048,v]),.018,ze);let _=m[2][p],S=m[0][p],w=m[5][p],A=m[7][p];Rn(s,[S,m[1][p],_],.04,vn);let I=b=>[x*.819,i-.005,b];s.quad([w[0],w[1]+.014,w[2]-.08],I(u+(c?-.14:.1)),I(d+.024),[A[0],A[1]+.04,A[2]]),t.beam([x*.707,r-.025,.062],I(.062),.044,.049,ze,5),a&&Rn(t,[[x*.691,r,.69],I(.69)],.038,ze),Rn(t,[I(l),I(d)],.021,ze)}if(c)for(let x=0;x<5;x++){let p=.32+.128*x,g=u+(d-u)*p,_=r+(i-r)*p+.131;t.box(0,_,g,1.24,.022,.081,1711395)}}function I_(s){return ci(384,112,(t,e,n)=>{t.fillStyle="#f5eed8",t.fillRect(0,0,e,n),t.strokeStyle="#23212b",t.lineWidth=10,t.strokeRect(3,3,e-6,n-6),t.fillStyle="#dd4a3b",t.textAlign="center",t.font="bold italic 22px sans-serif",t.fillText("PALM  COAST",e/2,27),t.fillStyle="#162338",t.font="900 69px monospace",t.fillText(ke[s].plate||["DUSK 86","RIDGE 07","CAB 717","RUSH 09","PD 238"][s],e/2,92,323)})}function P_(s,t,e){let n=ke[s];if(n.wb)return zp(n,e);let i=n.style,r=s===1,o=s===2||s===4,a=s===3,c=r?1.024:o?.857:.774,l=r?1.71:o?1.397:a?1.11:1.18,{l:h,w:u}=n,d=h*.5,f=d-.02,m=u*.5,x=new jt,p=new jt,g=new jt,_=new jt,S=new jt,w=new jt,A=p,I=[[-d,.86*m,c-(r?.17:.229),.16],[-d+.072,.934*m,c-.195,.139],[-d+.239,.984*m,c-.137,.155],[-d+.516,m,c-.063,.161],[-1.38,m,c-.015,.17],[-1.05,.988*m,c-.022,.163],[-.73,.965*m,c-.038,.159],[-.21,.949*m,c-.038,.15],[.45,.95*m,c-.011,.152],[.94,.984*m,c+.028,.16],[1.35,m,c+.055,.164],[1.7,.994*m,c+.08,.165],[f-.267,.971*m,c+.074,.169],[f-.163,.948*m,c+.061,.177],[f-.071,.914*m,c+.049,.184],[f-.029,.886*m,c+.041,.203],[f,.831*m,c+.028,.228]];C_(x,I),R_(x,A,g,i,c+.016,l,a?-.082:0),A.box(0,.157,.01,u*.91,.138,h-.356,ze);let b=r?1.48:o?1.43:1.38;for(let M of[-1,1]){for(let y of[-1,1]){let T=b*y,D=m*(y>0?.991:.986),P=(F,B,q=0)=>[M*(D+q),.349+B*Math.sin(F),T+B*Math.cos(F)],N=e?16:7;for(let F=0;F<N;F++){let B=F*Math.PI/N,q=(F+1)*Math.PI/N;A.quad(P(B,.404,.012),P(q,.404,.012),P(q,.11,.012),P(B,.11,.012),ze),A.quad(P(B,.391,.018),P(q,.391,.018),P(q,.363,.017),P(B,.363,.017),r?1579033:3683895),r||x.quad(P(B,.41,.023),P(q,.41,.023),P(q,.389,.024),P(B,.389,.024),vn)}A.box(M*(D+.015),.25,T,.026,.23,.771,ze)}A.box(M*(m-.028),.16,.012,.114,.112,2.12,ze),e&&(x.box(M*m,.215,.018,.052,.032,2.1,vn),Rn(A,[[M*m*.994,c+.053,.64],[M*m*.988,.644,.618],[M*.953*m,.27,.71],[M*.953*m,.23,-.75],[M*.976*m,.57,-.872],[M*.998*m,c,-.93]],.007,ze),A.box(M*m*.983,c-.062,.434,.042,.028,.23,2170658),_.box(M*m*.991,c-.045,.436,.04,.019,.212,10066586),A.beam([M*.782,c+.054,-.62],[M*1.027,c+.134,-.55],.038,.028,ze),x.ell(M*1.053,c+.168,-.566,.134,.071,.099,vn),g.ell(M*1.054,c+.17,-.504,.119,.049,.055,9868950),A.box(M*.999,.31,-.81,.028,.184,.119,2696232),!r&&!o&&(A.quad([M*.965,.26,.81],[M*.964,.25,.4],[M*.966,.565,.77],[M*.987,.594,.961],921619),x.beam([M*.97,.24,.43],[M*.99,.64,.93],.018,.03,vn,6)));let v=c-.152;if(A.box(M*.624,v,-d-.014,.435,.096,.049,2303016),S.box(M*.632,v+.012,-d-.044,.377,.038,.018,16774872),e){A.box(M*.698,.282,-d-.02,.32,.169,.071,ze);for(let y=0;y<3;y++)A.box(M*.69,.237+y*.04,-d-.061,.32,.012,.022,3422269);S.box(M*.779,v-.038,-d-.049,.037,.096,.012,15199743),Rn(x,[[M*.52,c+.068,-.99],[M*.425,c+.02,-1.48],[M*.383,c-.084,-d+.32]],.012,vn)}}if(A.box(0,.316,-d-.011,.863,.248,.043,1579291),A.box(0,.158,-d-.053,1.783,.042,.166,ze),A.box(0,c-.015,f+.008,1.744,.172,.047,1316379),A.box(0,c-.012,f+.036,1.522,.083,.029,4722196),a)for(let M of[-1,1])for(let v=0;v<2;v++){let y=M*(.47+v*.249);A.beam([y,c,f+.03],[y,c,f+.048],.108,.119,ze,20,!0),w.beam([y,c,f+.049],[y,c,f+.058],.092,.092,16724767,20,!0),A.beam([y,c,f+.059],[y,c,f+.065],.062,.062,5773081,20,!0)}else{for(let M of[-1,1])w.box(M*.608,c+.012,f+.062,.479,.043,.016,16725798),w.box(M*.62,c-.044,f+.062,.399,.022,.019,16390165),w.box(M*.819,c-.01,f+.062,.043,.078,.019,16730663);!r&&!o&&w.box(0,c+.009,f+.062,.781,.018,.016,14032912)}if(A.box(0,.463,f+.013,.706,.237,.042,1908e3),A.box(0,.251,f-.054,1.72,.203,.174,1513756),e){for(let M=0;M<3;M++)for(let v of[-1,1]){let y=c-.015;A.box(v*.633,y+.019*M-.018,f+.074,.411,.006,.013,9704716);for(let T=0;T<14;T++)w.box(v*(.441+T*.026),y+.018*M-.018,f+.083,.015,.009,.008,16737616)}for(let M of[-1,1]){let v=f-.023,y=[[M*.866,.29,v],[M*.909,.37,v-.022],[M*.921,c-.16,v-.037],[M*.893,c+.014,v-.013]];Rn(x,y,.036,vn,7),Rn(A,[[M*.866,.351,v],[M*.691,.402,v+.05],[M*.433,.372,v+.068]],.019,2498854),Rn(_,[[M*.422,.374,v+.069],[M*.277,.348,v+.069],[M*.155,.347,v+.069]],.007,8685959),Rn(A,[[M*.86,c+.054,v+.014],[M*.793,c+.09,v-.022],[M*.679,c+.13,v-.25]],.008,ze),A.box(M*.521,.424,f+.02,.082,.031,.021,2369321);for(let T=0;T<6;T++)A.box(M*(.459+.04*T),.56,f+.02,.016,.063,.018,1908256);_.beam([0,c-.072,f+.069],[M*.061,c+.041,f+.069],.012,.014,12764869,6)}for(let M=0;M<6;M++)A.box(0,c-.099+M*.036,f+.055,.358,.009,.014,1709849);for(let M=0;M<11;M++){let v=.8+M*.063,y=l+.006+(c+.005-l)*((v-.7)/.85);A.beam([-.628,y+.019,v],[.628,y+.019,v],.0023,.0023,5522245,4)}}for(let M of[-1,1]){let v=M*.638;A.box(v,.303,f+.073,.411,.208,.05,ze);for(let y of[-1,1])_.beam([v+.084*y,.285,f+.05],[v+.084*y,.285,f+.152],.079,.079,10592929,e?20:6,!0),A.beam([v+.084*y,.285,f+.154],[v+.084*y,.285,f+.16],.062,.062,526602,e?20:6,!0);w.box(M*.783,.439,f+.037,.174,.019,.009,12263966),a&&(A.beam([M*.556,c+.078,f-.262],[M*.556,c+.309,f-.159],.043,.065,t0,5),A.box(M*.932,c+.32,f-.194,.039,.104,.324,ze))}for(let M=-3;M<=3;M++)A.box(.128*M,.175,f+.075,.023,.168,.19,2500912);if(!r&&!o){a&&A.box(0,c+.322,f-.147,1.895,.057,.246,1579290);for(let M=0;M<19;M++){let v=(y,T)=>[(y/9.5-1)*.894,c+.117-.028*(y/9.5-1)**2+T*.023,f-.126-.107*(y/9.5-1)**2+T*.153];A.quad(v(M,0),v(M+1,0),v(M+1,1),v(M,1),1776929),Rn(A,[v(M,1),v(M+1,1)],.015,ze),x.beam(v(M,0),v(M+1,0),.023,.023,vn)}}if((s===4||s===2)&&(A.box(0,l+.121,.031,s===4?1.12:.66,.093,.34,1513760),s===2&&S.box(0,l+.202,.04,.566,.128,.221,16760112),s===4))for(let M of[-1,1])A.box(M*.934,.583,.03,.044,.33,1.9,ze),S.box(M*.315,l+.216,.031,.56,.167,.26,M===-1?16723491:1535231);return{body:x.geom(),glass:g.geom(),rim:_.geom(),trim:p.geom(),head:S.geom(),tail:w.geom(),r:f,f:d,pz:b,mid:c,high:l}}var Qu=new Map,td=new Map;var Cl=class{constructor(t,e,n,i,r=!0){this.g=Ge(t),this.pose=Ge(this.g),this.coach=Ge(this.pose),this.wheels=[],this.glows=[],this.flares=[],this.spec=n;let o=n+":"+r;Qu.has(o)||Qu.set(o,P_(n,e,r));let a=Qu.get(o),{r:c,f:l,pz:h,mid:u,high:d}=a;this.model=a;let f=(m,x)=>{let p=new ce(a[m],x);return this.coach.add(p),p.castShadow=r&&!["head","tail"].includes(m),p.receiveShadow=!0,p};if(this.shell=f("body",e.paint(is[i])),f("glass",e.paint("#151b25",!0)),f("trim",e.plain),f("rim",e.paint("#80807d")),this.tail=f("tail",Hn({side:fe})),this.head=f("head",Hn({side:fe})),this.lights=e,r){td.has(n)||td.set(n,new xn({map:I_(n)}));let m=new ce(new ln(.577,.165),td.get(n));this.coach.add(m),m.position.set(0,a.plateY??.476,a.plateZ??c+.04)}for(let m of[-1,1]){for(let x of[-1,1]){let p=Ge(this.pose);p.position.set(m*(ke[n].w*.5-(n>=5?.093:.121)),a.tv??.351,h*x);let g=E_(m,r,e).clone();p.add(g),a.tv&&g.scale.set(1,a.tv/.35,a.tv/.35),this.wheels.push({mesh:g,pivot:p,end:x})}if(r){let x=Pi(this.coach,e.glow,16725784,.65,1.72,1.01);x.position.set(m*.644,u+.014,c+.118),this.glows.push(x);let p=Pi(this.coach,e.glow,16772563,.6,1.63,.83);p.position.set(m*.64,u-.14,-l-.084),this.flares.push(p)}}n===4&&(this.red=Pi(this.coach,e.glow,16721690,.83,2.7,1.3),this.red.position.set(-.34,d+.35,.12),this.blue=Pi(this.coach,e.glow,2189567,.83,2.7,1.3),this.blue.position.set(.34,d+.35,.12)),this.shadow=_l(this.g,e.shadow,3.55,6.39,.81),this.detail=r}color(t){this.shell.material=this.lights.paint(is[t])}update(t,e,n,i,r){let o=we(t.x,t.z),a=vl(t,t.h),c=this.g;c.visible=!0,c.position.set(t.x,o,t.z),c.rotation.order="YXZ",c.rotation.set(a,-t.h,0),this.pose.position.y=t.lift+.02,this.pose.rotation.x=t.pitch,this.coach.rotation.x=t.acc*.00186,this.coach.rotation.z=t.turn*Bt(t.speed*.00175,0,.04),this.shadow.position.y=.042,this.shadow.material.opacity=.83-Bt(t.lift*.116,0,.65);for(let l of this.wheels)l.end<0&&(l.pivot.rotation.y=-t.steer*.42),l.mesh.rotation.x=-t.spin;this.tail.material.color.setScalar(t.brake?3.4:1.24+n*.8);for(let l of this.glows)l.material.opacity=(t.brake?1:.54)+n*.41;for(let l of this.flares)l.material.opacity=.28+n*.94;if(this.red&&(this.red.material.opacity=Math.sin(e*18)>0?1.86:.22,this.blue.material.opacity=Math.sin(e*18)>0?.22:1.86),i){if(!this.boosters){this.boosters=[];for(let l of[-1,1]){let h=Pi(this.coach,this.lights.glow,4050943,1.45,1.22,1.07);this.boosters.push(h),h.position.set(l*.638,.281,this.model.r+.29)}}for(let l of this.boosters)l.visible=r,l.material.opacity=1.68+Math.sin(e*58)*.45}}dispose(){this.g.removeFromParent();for(let t of[this.tail,this.head,this.shadow,...this.glows,...this.flares,this.red,this.blue,...this.boosters||[]])t?.material.dispose();this.shadow.geometry.dispose()}};var kT=new W(0,1,0),L_=(s=0,t=0,e=0)=>new W(s,t,e);function B_(s,t){let e=new jt;e.box(0,.49,0,1.88,.596,4.58,8121053);let n=[[-1.33,.74,.84],[-.46,1.271,.69],[.42,1.288,.713],[1.54,.79,.86]].map(([a,c,l])=>[[-.865,.724,a],[-l,c,a],[l,c,a],[.865,.724,a]]);e.skin(n,9239791,!1);let i=Hn({transparent:!0,opacity:.36,depthWrite:!1,side:fe}),r=e.mesh(i,s,!1,!1),o=new _o(new bo(r.geometry,19),new vr({color:12189684,transparent:!0,opacity:.6}));return r.add(o),r}var ed=class{constructor(t,e){this.g=Ge(t),this.count=0,this.burst=[],this.marks=[],this.env=e;let n=ci(64,64,i=>{let r=i.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,"rgba(232,230,225,1)"),r.addColorStop(1,"rgba(175,177,180,0)"),i.fillStyle=r,i.fillRect(0,0,64,64)});for(let i=0;i<28;i++){let r=new Ss(new Yi({map:n,transparent:!0,depthWrite:!1,opacity:0}));this.g.add(r),r.visible=!1,this.burst.push({puff:r,t:0})}for(let i=0;i<76;i++){let r=new ce(new ln(.24,1),new xn({color:1446936,transparent:!0,depthWrite:!1,opacity:.4}));this.g.add(r),r.visible=!1,this.marks.push(r)}this.stripe=0,this.timer=0,this.lastLength=0}clear(){for(let t of this.marks)t.visible=!1;for(let t of this.burst)t.t=0,t.puff.visible=!1}update(t,e){this.timer-=e;let n=t.car;if(n&&!n.air&&n.skid>.24&&n.speed>7&&this.timer<=0){let i=Bt((.043-this.timer)*n.speed,.41,3.2);this.timer=.043;for(let r of[-1,1]){let o=Fe(n,n.h,r*.813,-1.44),a=this.burst[this.count++%this.burst.length];a.t=1,a.puff.visible=!0,a.puff.position.set(o.x,we(o.x,o.z)+.23,o.z),a.puff.material.rotation=Math.random()*le;let c=this.marks[this.stripe++%this.marks.length];c.visible=!0,c.position.set(o.x,we(o.x,o.z)+.043,o.z),c.rotation.order="YXZ",c.rotation.set(-Math.PI/2,-(n.h+Math.atan2(n.side,Math.abs(n.long)+.01)),0),c.scale.y=i+.1}}for(let i of this.burst)if(i.t>0){if(i.t-=e*1.42,i.t<=0){i.puff.visible=!1;continue}i.puff.material.opacity=i.t*.4,i.puff.scale.setScalar(2.1-i.t*1.2),i.puff.position.y+=e*.71}}},Rl=class{constructor(t,e,n){let i=this.scene=new vo,r=this.camera=new qe(53,1,.086,1500),o=this.r=new ml({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});o.shadowMap.enabled=!0,o.shadowMap.type=wc,o.outputColorSpace=Re,this.light=new Sl(i,e),this.map=Qp(i,this.light),this.world=Ge(i),this.carList=new Map,this.personList=new Map,this.hero=new Qo(this.world,this.light,0),this.ghost=B_(this.world,this.light),this.ghost.visible=!1,this.fx=new ed(this.world,this.light),this.CAM={h:0,angle:0,manual:0,mode:0,far:0,look:!1,offset:0,assist:0},this.time=0,this.shake=0,this.tracking=!1,this.motion=0,this.frame=0,this.fps=60,this.frameScale=1,this.skyFrame=0,this.thumb=L_(),this.items=[],this.previewSpec=-1,this.goal(),this.makePickups(),this.beams=[];let a=ci(128,256,c=>{let l=c.createLinearGradient(0,0,0,256);l.addColorStop(0,"rgba(255,249,223,0)"),l.addColorStop(.57,"rgba(255,244,210,.48)"),l.addColorStop(1,"rgba(255,227,175,.029)"),c.fillStyle=l,c.beginPath(),c.moveTo(5,0),c.lineTo(123,0),c.lineTo(72,256),c.lineTo(56,256),c.fill(),c.globalCompositeOperation="destination-in";let h=c.createLinearGradient(0,0,128,0);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(.5,"#000"),h.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=h,c.fillRect(0,0,128,256)});for(let c of[-1,1]){let l=new Io(16773325,0,27,.49,.81,1.44),h=new ce(new ln(8,15),new xn({map:a,transparent:!0,depthWrite:!1,blending:Es}));this.world.add(l,l.target,h),this.beams.push({side:c,light:l,mesh:h})}this.setQuality(e),t.addEventListener("webglcontextlost",c=>{c.preventDefault(),n?.()})}setQuality(t){this.quality=t,this.frameScale=1,this.light.sun.castShadow=t>0,this.r.shadowMap.enabled=t>0;let e=this.light.sun.shadow,n=t===2?2048:1024;e.mapSize.width!==n&&(e.mapSize.set(n,n),e.map?.dispose(),e.map=null),this.resize()}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight,i=Math.min(window.devicePixelRatio||1,this.quality===2?2:1.5,Math.sqrt([56e4,119e4,224e4][this.quality]/(e*n)))*this.frameScale;this.r.setPixelRatio(i),this.r.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.W=e,this.H=n}goal(){let t=this.gate=Ge(this.world),e=new jt;for(let o of[-1,1])e.box(o*7.09,2.48,0,.113,5.14,.142,16376438),e.box(o*6.99,.22,0,.38,.47,.39,16756002),e.box(o*6.61,4.87,0,.94,.147,.112,16771466);e.box(0,.063,0,14.23,.071,.28,16764739);let n=Hn({transparent:!0,opacity:.78,side:fe});e.mesh(n,t,!1,!1);let i=this.arrow=Ge(t),r=new jt;for(let o of[-1,1])r.beam([o*1,0,0],[0,-.66,0],.17,.15,16768099,4,!0);r.mesh(Hn({side:fe}),i,!1,!1);for(let o of[-1,1])Pi(t,this.light.glow,16764228,.94,3,8).position.set(o*7,2.73,0);t.visible=!1}makePickups(){let t=new jt;t.box(0,0,0,.85,.54,.064,16755529);for(let i of[-1,1])t.box(0,0,i*.041,.74,.43,.021,2575187),t.box(-.094,.068,i*.061,.48,.042,.016,16372090),t.box(-.177,-.065,i*.061,.313,.044,.016,16372090),t.ell(.242,0,i*.064,.092,.096,.015,16747093);let e=t.geom(),n=Hn({side:fe});this.items=Wn.map(i=>{let r=new ce(e,n);return this.world.add(r),r.position.set(i.x,we(i.x,i.z)+1.3,i.z),Pi(r,this.light.glow,16760127,.91,2.81),r})}bind(t){this.sim=t,this.fx.clear();for(let e of this.carList.values())e.model.dispose();for(let e of this.personList.values())e.destroy();this.carList.clear(),this.personList.clear(),this.CAM.h=t.actor.h,this.CAM.angle=0,this.CAM.manual=0,this.CAM.look=!1,this.CAM.assist=0,this.cameraCut=!0,this.shake=0,this.light.lastProbe=-100}moveCam(t,e){this.CAM.h=On(this.CAM.h+t*.0052),this.CAM.angle=Bt(this.CAM.angle+e*.004,-.27,.65),this.CAM.manual=2.05,this.CAM.assist=0}chase(t,e,n=!1){let i=e.actor,r=!!e.car,o=this.CAM,a=o.mode,c=we(i.x,i.z),l=Bt(i.speed/61,0,1),h=r&&i.lift||0,u=this.W/this.H;o.manual=Math.max(0,o.manual-t),!n&&r&&o.manual<=0&&(o.h=Ml(o.h,i.h,t*(5.4+l*.64)),o.angle=En(o.angle,0,t*3));let d=a===1,f=a===2&&r,m=o.h+(o.look?Math.PI:0),x=r?(d?5.31:7.69)+l*1.2:3.51,p=r?(d?1.65:2.71)+l*.48:1.77,g=r?(d?.82:.84)+l*.08:1.201,_=r?(d?2.06:3.84)+l*1.6:1.21,S=r?0:.43,w=r?(d?55:51)+l*6+(e.nitro?5:0):54;if(o.assist>0){let P=Bt(o.assist,0,1);m+=.247*P,x=ve(x,6.01,P),p=ve(p,1.81,P),_=ve(_,1.5,P),o.assist=Math.max(0,o.assist-t*(i.speed>1?1.56:.023))}if(n){let P=document.getElementById("menu"),N=P.offsetLeft+P.clientWidth+8,F=Math.max(130,this.W-N-16),B=Math.hypot(i.v.w,i.v.l);x=Math.max(5.8,B*this.H/(F*.662)),this.camera.setViewOffset(this.W,this.H,-(N-12)/2,0,this.W,this.H),m=i.h+this.time*.207+1.19,_=.08,g=(i.v.height||1.42)*.49,p=g+x*.128,S=0,w=45}else f&&(m=i.h+(o.look?Math.PI:0),x=o.look?.98:-.84,p=i.spec===1?1.45:i.spec===11?1.57:1.09,g=p-.168,_=8.7,w=73,S=0);!n&&this.camera.view?.enabled&&this.camera.clearViewOffset(),u<1.48&&!n&&(x*=1.1);let A=n||f?0:o.angle,I=Fe(i,m,S,-x*Math.cos(A)),b=Fe(i,m,S,_),M=c+p+x*Math.sin(A)+h*.9;if(!n&&!f){let P=1;for(let N=1;N<=9;N++){let F=N/9,B={x:ve(i.x,I.x,F),z:ve(i.z,I.z,F)};if(!Os(B,.11)&&Yo(B.x,B.z,.13)){P=Math.max(.11,F-.081);break}}P!==1&&(I.x=ve(i.x,I.x,P),I.z=ve(i.z,I.z,P),M=c+g+(M-c-g)*P)}let v=we(I.x,I.z);M=Math.max(v+.39,M);let y=this.shake;this.shake=Math.max(0,y-t*1.5),this.camera.position.set(I.x+(Math.random()-.5)*y,M+(Math.random()-.5)*y,I.z);let T=we(b.x,b.z)-c,D=c+g+T*.7+h*.76+(r?0:i.lift*.4);f&&(D+=i.pitch*_),this.camera.lookAt(b.x,D,b.z),r&&!n&&this.camera.rotateZ(Bt(-i.turn*.014,-.05,.05)),this.camera.fov=this.cameraCut?w:En(this.camera.fov,w,t*5),this.camera.updateProjectionMatrix(),this.cameraCut=!1}updateCars(t,e){let n=t.actor;for(let[o,a]of this.carList)t.cars.includes(o)||(a.model.dispose(),this.carList.delete(o));let i=t.cars.map(o=>({c:o,d:kt(n,o)})).sort((o,a)=>o.d-a.d);for(let[o,{c:a,d:c}]of i.entries()){let l=a===t.car||c<(this.quality===2?28:18)&&o<4,h=c<135&&o<(this.quality===2?15:9),u=this.carList.get(a);if(!h){u&&(u.model.g.visible=!1);continue}(!u||u.detail!==l||u.spec!==a.spec)&&(u?.model.dispose(),this.carList.set(a,{model:new Cl(this.world,this.light,a.spec,a.color,l),detail:l,spec:a.spec}));let d=this.carList.get(a).model;d.color(a.color),d.update(a,this.time,this.light.night,a===t.car,t.nitro)}let r=t.walkers.filter(o=>kt(o,n)<(this.quality?52:32)).sort((o,a)=>kt(o,n)-kt(a,n)).slice(0,this.quality?8:4);for(let[o,a]of this.personList)r.includes(o)||(a.g.visible=!1);for(let o of r)this.personList.has(o)||this.personList.set(o,new Qo(this.world,this.light,1+o.variant)),this.personList.get(o).update(o,this.time);this.hero.g.visible=!t.car,t.car||this.hero.update(n,this.time);for(let{light:o,mesh:a,side:c}of this.beams){let l=!!t.car&&this.light.night>.04,h=Fe(n,n.h,c*.663,2.21),u=Fe(n,n.h,c*1.84,16.7),d=Fe(n,n.h,c*1.12,9.72);o.position.set(h.x,we(h.x,h.z)+.738,h.z),o.target.position.set(u.x,we(u.x,u.z),u.z),o.intensity=l?168*this.light.night:0,a.visible=l,a.material.opacity=this.light.night*.64,a.position.set(d.x,we(d.x,d.z)+.083,d.z),a.rotation.order="YXZ",a.rotation.set(-Math.PI/2+vl(d,n.h),-n.h,0)}}draw(t,e){let{sim:n,run:i,clock:r,nav:o,save:a,garage:c}=e;this.time+=t,this.frame++,this.chase(t,n,c),this.light.tick(this.time,r,n.actor,this.camera.position),this.map.tick(this.time),this.updateCars(n,t),this.fx.update(n,t);let l=i?.target||!i&&o;this.gate.visible=!!l,l&&(this.gate.position.set(l.x,we(l.x,l.z),l.z),this.gate.rotation.y=Math.atan2(n.actor.x-l.x,n.actor.z-l.z),this.arrow.position.y=4.88+.29*Math.cos(this.time*4.7));for(let d=0;d<this.items.length;d++){let f=this.items[d];f.visible=!i&&!a.cards.includes(d)&&kt(n.actor,Wn[d])<115,f.visible&&(f.rotation.y=this.time*2.6,f.position.y=we(f.position.x,f.position.z)+1.26+.11*Math.sin(this.time*3))}let h=i&&a.ghost&&Xp(i.friend,i.elapsed);this.ghost.visible=!!h&&kt(h,n.actor)>1.84,this.ghost.visible&&(this.ghost.position.set(h.x,we(h.x,h.z)+h.lift,h.z),this.ghost.rotation.y=-h.h);let u={x:n.actor.x,y:1.3+we(n.actor.x,n.actor.z),z:n.actor.z};this.r.shadowMap.autoUpdate=!1,this.quality&&(n.actor.speed>1||this.frame%9===1)&&(this.r.shadowMap.needsUpdate=!0),this.light.reflect(this.r,this.world,u,this.time,this.quality,this.frame===3||this.frame===50),this.r.render(this.scene,this.camera),t>1e-4&&(this.fps=En(this.fps,Math.min(120,1/t),t*.9))}};var Hs=s=>document.getElementById(s);function nd(){let s=Hs("stage"),t=window.innerWidth,e=window.innerHeight,n=t<e;s.classList.toggle("rotate",n),s.style.setProperty("--w",(n?e:t)+"px"),s.style.setProperty("--h",(n?t:e)+"px"),n||e<=510||navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches?s.classList.add("touch"):s.classList.remove("touch")}var Il=class{constructor(t,e,n){this.state=t,this.act=e,this.keys=new Set,this.pointers=new Map,this.joy={x:0,y:0},this.cam=null;let i=Hs("stage");"oncontextmenu"in i&&i.setAttribute("draggable","false");let r=h=>h.target.closest('input,textarea,[contenteditable="true"]'),o=h=>h.target.closest("#panel");["selectstart","contextmenu","dragstart"].forEach(h=>i.addEventListener(h,u=>{r(u)||u.preventDefault()}));for(let h of["touchstart","touchmove"])i.addEventListener(h,u=>{!r(u)&&!o(u)&&!u.target.closest("button[data-act]")&&u.preventDefault()},{passive:!1});let a=h=>i.classList.contains("rotate")?{x:h.clientY,y:innerWidth-h.clientX}:{x:h.clientX,y:h.clientY},c=h=>{let u=Hs("stick").getBoundingClientRect(),d={clientX:u.x+u.width*.5,clientY:u.y+u.height*.5},f=a(h),m=a(d),x=u.width*.34,p=(f.x-m.x)/x,g=(f.y-m.y)/x,_=Math.max(1,Math.hypot(p,g));this.joy={x:p/_,y:-g/_},Hs("stick").firstElementChild.style.transform="translate("+p/_*x+"px,"+g/_*x+"px)"};i.addEventListener("pointerdown",h=>{if(h.pointerType==="touch"&&i.classList.add("touch"),n(),r(h)||o(h)||h.target.closest("[data-act]")||t.menu||t.failed)return;let u=h.pointerId,d=h.target.closest("[data-key]"),f=h.target.closest("#stick");if(d||f){h.preventDefault();let m=d||f;m.setPointerCapture?.(u),m.classList.add("pressed"),this.pointers.set(u,{element:m,name:d?d.dataset.key:"joystick"}),f&&c(h);return}h.target===Hs("world")&&(h.preventDefault(),h.target.setPointerCapture?.(u),this.cam={id:u,p:a(h)})}),i.addEventListener("pointermove",h=>{if(this.cam&&this.cam.id===h.pointerId){let u=a(h),d=this.cam.p;t.view.moveCam(u.x-d.x,u.y-d.y),this.cam.p=u}this.pointers.get(h.pointerId)?.name==="joystick"&&c(h)});let l=h=>{let u=this.pointers.get(h.pointerId);u&&(u.name==="joystick"&&(this.joy={x:0,y:0},Hs("stick").firstElementChild.style.transform=""),u.element.classList.remove("pressed"),this.pointers.delete(h.pointerId)),this.cam?.id===h.pointerId&&(this.cam=null)};for(let h of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(h,l,!0);window.addEventListener("keydown",h=>{if(r(h)||h.metaKey||h.ctrlKey||h.altKey)return;if(h.code==="Escape"||h.code==="KeyP"){h.preventDefault(),h.repeat||e(t.menu?"close":"pause");return}if(t.menu){t.menu==="garage"&&!h.repeat&&["ArrowLeft","ArrowRight"].includes(h.code)&&(h.preventDefault(),e(h.code==="ArrowLeft"?"prev":"next"));return}let u={KeyF:"enter",KeyV:"camera",KeyG:"garage",KeyJ:"jobs",KeyM:"map",KeyR:"reset",KeyH:"horn",KeyQ:"sound",KeyB:"radio",Enter:"featured",KeyC:"share"}[h.code];if(u){h.preventDefault(),h.repeat||(n(),e(u));return}["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","ShiftLeft","ShiftRight","KeyE"].includes(h.code)&&(h.preventDefault(),h.repeat||n(),this.keys.add(h.code))}),window.addEventListener("keyup",h=>this.keys.delete(h.code)),window.addEventListener("blur",()=>this.clear()),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clear(),e("hidden"))})}clear(){this.keys.clear();for(let{element:t}of this.pointers.values())t.classList.remove("pressed");this.pointers.clear(),this.joy={x:0,y:0},this.cam=null,Hs("stick").firstElementChild.style.transform="",this.state.view&&(this.state.view.CAM.look=!1)}read(){let t=this.keys,e=(...a)=>a.some(c=>t.has(c)||[...this.pointers.values()].some(l=>l.name===c)),n=+e("KeyD","ArrowRight","right")-e("KeyA","ArrowLeft","left"),i=+e("KeyW","ArrowUp","drive"),r=+e("KeyS","ArrowDown","reverse"),o=e("ShiftLeft","ShiftRight","boost");return this.state.view.CAM.look=e("KeyE"),{x:Bt(n+this.joy.x,-1,1),y:Bt(i-r+this.joy.y,-1,1),drive:i,reverse:r,boost:o,jump:e("Space","jump"),sprint:o||e("sprint"),drift:e("Space","drift"),camera:this.state.view.CAM.h}}};var D_=[52,55,59,62,66,59,55,50,52,59,62,67,66,62,57,55],N_=[28,28,24,24,31,31,26,26],Pl=s=>440*2**((s-69)/12),Ll=class{constructor(t){this.enabled=t.volume,this.radio=t.radio,this.out=0,this.tick=0}start(){try{if(!this.enabled)return;if(this.a){this.a.state==="suspended"&&this.a.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.a=new t,n=this.master=e.createGain(),i=e.createDynamicsCompressor();n.gain.value=.52,n.connect(i),i.connect(e.destination),this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=250,this.filter.connect(n),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.filter),this.rpm=[.5,1,1.015,2,2.99].map((l,h)=>{let u=e.createOscillator(),d=e.createGain();return u.type=h===0?"sawtooth":h<3?"triangle":"sine",d.gain.value=[.32,.45,.31,.21,.16][h],u.connect(d),d.connect(this.motor),u.start(),{o:u,ratio:l}}),this.noise=e.createBuffer(1,Math.round(e.sampleRate*1.7),e.sampleRate);let r=this.noise.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=this.noise,o.loop=!0;let a=e.createBiquadFilter();a.type="bandpass",a.Q.value=4,a.frequency.value=1670;let c=this.wind=e.createGain();c.gain.value=0,o.connect(a),a.connect(c),c.connect(n),o.start(),this.warn=e.createOscillator(),this.warn.type="triangle",this.siren=e.createGain(),this.siren.gain.value=0,this.warn.connect(this.siren),this.siren.connect(n),this.warn.start(),this.nextBeat=0}catch{this.a=null}}effect(t,e,n,i,r="sine",o=0){if(!this.a||!this.enabled)return;let a=this.a,c=a.currentTime+o,l=a.createOscillator(),h=a.createGain();l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(e,c+n),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+.007),h.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h),h.connect(this.master),l.start(c),l.stop(c+n+.03)}sound(t,e=1){if(!(!this.a||!this.enabled))if(t==="hit")this.effect(104,22,.42,.71*e,"sawtooth"),this.effect(220,50,.12,.35*e,"triangle");else if(t==="land"||t==="exit"||t==="enter")this.effect(125,33,.21,.32,"triangle");else if(t==="gate"||t==="pickup")this.effect(580,910,.17,.13),this.effect(1046,1320,.36,.125,"sine",.075);else if(t==="count")this.effect(e===0?874:466,e===0?930:466,.17,.18);else if(t==="win")for(let n=0;n<4;n++)this.effect(Pl(57+n*4),Pl(57+n*4),.47,.145,"triangle",n*.079);else t==="loss"?this.effect(493,124,.61,.19,"triangle"):t==="horn"?(this.effect(349,349,.38,.14,"square"),this.effect(440,440,.4,.09,"sawtooth")):t==="step"?this.effect(120,53,.09,.12,"triangle"):this.effect(581,493,.08,.069)}update(t,e){if(!this.a)return;let n=this.a,i=n.currentTime;if(this.master.gain.setTargetAtTime(this.enabled?e?.063:.5:0,i,.035),!this.enabled)return;let r=t.car||t.actor,o=Math.min(6,1+Math.floor(r.speed/11.3)),a=44+r.speed/o*9.3+(r.throttle||0)*14+(t.nitro?34:0);for(let{o:c,ratio:l}of this.rpm)c.frequency.setTargetAtTime(a*l,i,.053);if(this.motor.gain.setTargetAtTime(t.car?.086+r.throttle*.137:.012,i,.045),this.filter.frequency.setTargetAtTime(184+a*1.08+(r.throttle||0)*233,i,.053),this.wind.gain.setTargetAtTime(r.speed*.004+(r.skid||0)*.54+(t.nitro?.136:0),i,.055),this.warn.frequency.setTargetAtTime(669+Math.sin(i*5.7)*202,i,.03),this.siren.gain.setTargetAtTime(t.stars?.071*Bt(45/(t.nearestPatrol||20),.2,1):0,i,.074),!t.car&&r.speed>1&&!r.lift&&i>(this.foot||0)&&(this.foot=i+.37-Bt(r.speed*.023,0,.21),this.sound("step")),!(!this.radio||e)&&i>this.nextBeat){let c=this.tick++%32;c%2===0&&this.effect(109,36,.26,.27,"sine"),c%4===2&&this.effect(234,143,.18,.06,"triangle");let l=Pl(N_[Math.floor(c/4)]);if(this.effect(l,l*.998,.35,.17,"triangle"),c%2||c===0){let h=Pl(D_[c%16]+(c>16?12:0));this.effect(h,h,.41,.059),this.effect(h*.5,h/2,.39,.042,"triangle",.091)}this.nextBeat=i+.271}}};var e0="#ffe17b",Bl=(s,t,e,n)=>{s.strokeStyle=e,s.lineWidth=n,s.beginPath(),t.forEach((i,r)=>s[r?"lineTo":"moveTo"](i.x,i.z)),s.stroke()},Gs=(s,t,e,n)=>{s.fillStyle=e,s.beginPath(),s.arc(t.x,t.z,n,0,le),s.fill()},F_=(s,t)=>{s.fillRect(t.l,t.n,t.r-t.l,t.s-t.n)};function U_(){let s=document.createElement("canvas");s.width=1500,s.height=2752;let t=s.getContext("2d");t.scale(2,2),t.translate(530,956),t.fillStyle="#162f35",t.fillRect(-540,-960,850,1400),t.filter="none",t.lineJoin="round",t.lineCap="round",t.fillStyle="#444844";for(let e of Ir)F_(t,e);t.fillStyle="#68645a",t.fillRect(21,-355,32,715);for(let e of Qi)e.park&&(t.fillStyle="#345b50",t.fillRect(e.x-41,e.z-41,82,82));for(let e of Rr)t.fillStyle="#353936",t.fillRect(e.x-e.w/2,e.z-e.d/2,e.w,e.d);for(let e of[24,17])for(let n of Pr)Bl(t,[n.a,n.b],e===24?"#222524":"#91938b",e),n.bridge&&e===17&&Bl(t,[n.a,n.b],"#606864",1.8);return s}function k_(s,t,e,n){s.save(),s.translate(t.x,t.z),s.rotate(e),s.beginPath(),s.moveTo(0,-n),s.lineTo(n*.71,n*.81),s.lineTo(0,n*.45),s.lineTo(-n*.71,n*.81),s.closePath(),s.fillStyle="#eafff2",s.fill(),s.lineWidth=n*.129,s.strokeStyle="#0c211e",s.stroke(),s.restore()}var Dl=class{constructor(t){this.canvas=t,this.bg=U_(),this.route=[],this.last=0,this.lastTarget=null,this.canvas.width=340,this.canvas.height=340}refresh(t){let e=t.sim.time,n=t.sim.actor,i=t.run?.target||!t.run&&t.nav;return(this.lastTarget!==i||e-this.last>.31||this.last>e)&&(this.lastTarget=i,this.last=e,this.route=i?yl(n,i):[]),i}distance(){return Fp(this.route)}draw(t,e=null){let n=this.refresh(t),i=t.sim,r=i.actor,o=e||this.canvas,a=o.getContext("2d"),c=o.width,l=o.height,h=e?Math.min(c/733,l/1346):1.38-r.speed*.006;a.save(),a.clearRect(0,0,c,l),a.fillStyle="#162f35",a.fillRect(0,0,c,l);let u=e?0:-(t.view?.CAM.h??r.h),d=e?-155:r.x,f=e?-275:r.z;a.translate(c/2,l/2),a.rotate(u),a.scale(h,h),a.translate(-d,-f),a.drawImage(this.bg,-530,-956,750,1376),a.lineCap="round",a.lineJoin="round",this.route.length&&(Bl(a,this.route,"#372a22",e?9:11/h),Bl(a,this.route,e0,e?5.5:7/h));for(let m=0;m<Wn.length;m++){if(t.save.cards.includes(m)||t.run)continue;let x=Wn[m];a.save(),a.translate(x.x,x.z),a.rotate(.785),a.fillStyle="#f9a044",a.fillRect(-3.7,-3.7,7.4,7.4),a.restore()}for(let m of i.police)Gs(a,m,Math.sin(i.time*12)<0?"#48acff":"#ff585a",e?8:7/h);if(e){for(let m of Br)Gs(a,m,"#131921",11),Gs(a,m,m.type==="garage"?"#ffb324":"#abefdc",6.9);a.font="bold 22px sans-serif",a.textAlign="center",a.textBaseline="middle";for(let[m,x,p]of[[-155,-706,"北 岛"],[-261,45,"中 城"],[-98,-488,"逐日海峡"]])a.lineWidth=7,a.strokeStyle="#151923",a.strokeText(p,m,x),a.fillStyle="#e4ede9",a.fillText(p,m,x);this.projection={cx:d,cz:f,z:h,w:c,h:l}}if(n){let m=kt(n,r),x=e||m<145/h?1:145/h/m,p={x:r.x+(n.x-r.x)*x,z:r.z+(n.z-r.z)*x};Gs(a,p,"#242217",e?13:13/h),Gs(a,p,e0,e?10:10/h)}if(t.run?.friend&&t.view?.ghost.visible&&Gs(a,t.view.ghost.position,"#66f0e6",e?11:7/h),k_(a,r,r.h,e?17:23/h),!e){let m={x:r.x,z:r.z-142/h};Gs(a,m,"#182227",16/h),a.translate(m.x,m.z),a.rotate(-u),a.fillStyle="#eaefef",a.font="bold 20px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("N",0,0)}a.restore()}toWorld(t,e){let{cx:n,cz:i,z:r,w:o,h:a}=this.projection;return{x:n+(t-.5)*o/r,z:i+(e-.5)*a/r}}};var id={x:'<svg class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg>',check:'<svg class="lucide lucide-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>',flag:'<svg class="lucide lucide-flag" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" /> </svg>',"chevron-left":'<svg class="lucide lucide-chevron-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15 18-6-6 6-6" /> </svg>',"chevron-right":'<svg class="lucide lucide-chevron-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6" /> </svg>',pause:'<svg class="lucide lucide-pause" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" /> </svg>',"chevrons-up":'<svg class="lucide lucide-chevrons-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m17 11-5-5-5 5" /> <path d="m17 18-5-5-5 5" /> </svg>',"chevrons-down":'<svg class="lucide lucide-chevrons-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m7 6 5 5 5-5" /> <path d="m7 13 5 5 5-5" /> </svg>',"share-2":'<svg class="lucide lucide-share-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="18" cy="5" r="3" /> <circle cx="6" cy="12" r="3" /> <circle cx="18" cy="19" r="3" /> <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /> <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /> </svg>',"car-front":'<svg class="lucide lucide-car-front" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" /> <path d="M7 14h.01" /> <path d="M17 14h.01" /> <rect width="18" height="8" x="3" y="10" rx="2" /> <path d="M5 18v2" /> <path d="M19 18v2" /> </svg>',"map-pin":'<svg class="lucide lucide-map-pin" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" /> </svg>',camera:'<svg class="lucide lucide-camera" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" /> </svg>',"volume-2":'<svg class="lucide lucide-volume-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" /> </svg>',"volume-x":'<svg class="lucide lucide-volume-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /> <path d="m16.5 14.5 5-5" /> <path d="m16.5 9.5 5 5" /> </svg>',"switch-camera":'<svg class="lucide lucide-switch-camera" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" /> <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" /> <circle cx="12" cy="12" r="3" /> <path d="m18 22-3-3 3-3" /> <path d="m6 2 3 3-3 3" /> </svg>',"log-out":'<svg class="lucide lucide-log-out" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 17 5-5-5-5" /> <path d="M21 12H9" /> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /> </svg>',"log-in":'<svg class="lucide lucide-log-in" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m10 17 5-5-5-5" /> <path d="M15 12H3" /> <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /> </svg>',zap:'<svg class="lucide lucide-zap" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" /> </svg>',wind:'<svg class="lucide lucide-wind" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12.8 19.6A2 2 0 1 0 14 16H2" /> <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" /> <path d="M9.8 4.4A2 2 0 1 1 11 8H2" /> </svg>',footprints:'<svg class="lucide lucide-footprints" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" /> <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" /> <path d="M16 17h4" /> <path d="M4 13h4" /> </svg>',"arrow-up-from-line":'<svg class="lucide lucide-arrow-up-from-line" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m18 9-6-6-6 6" /> <path d="M12 3v14" /> <path d="M5 21h14" /> </svg>',"steering-wheel":'<svg class="lucide lucide-steering-wheel" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.07 11.483 2.341 9.412" /> <path d="M12 22v-8" /> <path d="m13.933 11.483 7.728-2.071" /> <circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="2" /> </svg>',"arrow-right":'<svg class="lucide lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /> </svg>',"circle-play":'<svg class="lucide lucide-circle-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" /> <circle cx="12" cy="12" r="10" /> </svg>',play:'<svg class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>',"rotate-ccw":'<svg class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> </svg>',"rotate-cw":'<svg class="lucide lucide-rotate-cw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> </svg>',trophy:'<svg class="lucide lucide-trophy" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /> <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /> <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /> <path d="M4 22h16" /> <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /> <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" /> </svg>',"plane-takeoff":'<svg class="lucide lucide-plane-takeoff" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 22h20" /> <path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.4 2.4 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" /> </svg>',package:'<svg class="lucide lucide-package" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" /> </svg>',siren:'<svg class="lucide lucide-siren" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 18v-6a5 5 0 1 1 10 0v6" /> <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" /> <path d="M21 12h1" /> <path d="M18.5 4.5 18 5" /> <path d="M2 12h1" /> <path d="M12 2v1" /> <path d="m4.929 4.929.707.707" /> <path d="M12 12v6" /> </svg>',route:'<svg class="lucide lucide-route" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" /> <circle cx="18" cy="19" r="3" /> <circle cx="6" cy="5" r="3" /> </svg>',"circle-gauge":'<svg class="lucide lucide-circle-gauge" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15.6 2.7a10 10 0 1 0 5.7 5.7" /> <circle cx="12" cy="12" r="2" /> <path d="M13.4 10.6 19 5" /> </svg>',"settings-2":'<svg class="lucide lucide-settings-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14 17H5" /> <path d="M19 7h-9" /> <circle cx="17" cy="17" r="3" /> <circle cx="7" cy="7" r="3" /> </svg>',maximize:'<svg class="lucide lucide-maximize" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 3H5a2 2 0 0 0-2 2v3" /> <path d="M21 8V5a2 2 0 0 0-2-2h-3" /> <path d="M3 16v3a2 2 0 0 0 2 2h3" /> <path d="M16 21h3a2 2 0 0 0 2-2v-3" /> </svg>',minimize:'<svg class="lucide lucide-minimize" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 3v3a2 2 0 0 1-2 2H3" /> <path d="M21 8h-3a2 2 0 0 1-2-2V3" /> <path d="M3 16h3a2 2 0 0 1 2 2v3" /> <path d="M16 21v-3a2 2 0 0 1 2-2h3" /> </svg>',radio:'<svg class="lucide lucide-radio" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16.247 7.761a6 6 0 0 1 0 8.478" /> <path d="M19.075 4.933a10 10 0 0 1 0 14.134" /> <path d="M4.925 19.067a10 10 0 0 1 0-14.134" /> <path d="M7.753 16.239a6 6 0 0 1 0-8.478" /> <circle cx="12" cy="12" r="2" /> </svg>',"music-2":'<svg class="lucide lucide-music-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" /> <circle cx="9" cy="18" r="4" /> </svg>',moon:'<svg class="lucide lucide-moon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /> </svg>',sun:'<svg class="lucide lucide-sun" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" /> </svg>',"cloud-sun":'<svg class="lucide lucide-cloud-sun" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 2v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="M20 12h2" /> <path d="m19.07 4.93-1.41 1.41" /> <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" /> <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" /> </svg>',sunset:'<svg class="lucide lucide-sunset" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 9V3" /> <path d="m15 6-3 3-3-3" /> <path d="M16 17a4 4 0 0 0-8 0" /> <path d="m19.07 9.93-1.41 1.41" /> <path d="M2 17h2" /> <path d="M20 17h2" /> <path d="M22 21H2" /> <path d="m4.93 9.93 1.41 1.41" /> </svg>',star:'<svg class="lucide lucide-star" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /> </svg>',"badge-check":'<svg class="lucide lucide-badge-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /> <path d="m16 9-5.5 5.5L8 12" /> </svg>',copy:'<svg class="lucide lucide-copy" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /> </svg>',"link-2":'<svg class="lucide lucide-link-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 17H7A5 5 0 0 1 7 7h2" /> <path d="M15 7h2a5 5 0 1 1 0 10h-2" /> <line x1="8" x2="16" y1="12" y2="12" /> </svg>',lock:'<svg class="lucide lucide-lock" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" /> </svg>',map:'<svg class="lucide lucide-map" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" /> <path d="M15 5.764v15" /> <path d="M9 3.236v15" /> </svg>',navigation:'<svg class="lucide lucide-navigation" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" /> </svg>',timer:'<svg class="lucide lucide-timer" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" /> </svg>',gauge:'<svg class="lucide lucide-gauge" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m12 14 4-4" /> <path d="M3.34 19a10 10 0 1 1 17.32 0" /> </svg>',list:'<svg class="lucide lucide-list" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" /> </svg>',palette:'<svg class="lucide lucide-palette" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /> <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /> </svg>',"circle-dollar-sign":'<svg class="lucide lucide-circle-dollar-sign" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /> <path d="M12 18V6" /> </svg>',"shopping-bag":'<svg class="lucide lucide-shopping-bag" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" /> </svg>',image:'<svg class="lucide lucide-image" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /> </svg>',house:'<svg class="lucide lucide-house" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> </svg>',activity:'<svg class="lucide lucide-activity" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /> </svg>',expand:'<svg class="lucide lucide-expand" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15 15 6 6" /> <path d="m15 9 6-6" /> <path d="M21 16v5h-5" /> <path d="M21 8V3h-5" /> <path d="M3 16v5h5" /> <path d="m3 21 6-6" /> <path d="M3 8V3h5" /> <path d="M9 9 3 3" /> </svg>',"clock-3":'<svg class="lucide lucide-clock-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 6v6h4" /> </svg>',"locate-fixed":'<svg class="lucide lucide-locate-fixed" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="2" x2="5" y1="12" y2="12" /> <line x1="19" x2="22" y1="12" y2="12" /> <line x1="12" x2="12" y1="2" y2="5" /> <line x1="12" x2="12" y1="19" y2="22" /> <circle cx="12" cy="12" r="7" /> <circle cx="12" cy="12" r="3" /> </svg>',compass:'<svg class="lucide lucide-compass" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /> </svg>',crosshair:'<svg class="lucide lucide-crosshair" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <line x1="22" x2="18" y1="12" y2="12" /> <line x1="6" x2="2" y1="12" y2="12" /> <line x1="12" x2="12" y1="6" y2="2" /> <line x1="12" x2="12" y1="22" y2="18" /> </svg>',"arrow-left":'<svg class="lucide lucide-arrow-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m12 19-7-7 7-7" /> <path d="M19 12H5" /> </svg>',"refresh-ccw":'<svg class="lucide lucide-refresh-ccw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" /> <path d="M16 16h5v5" /> </svg>',"panel-top":'<svg class="lucide lucide-panel-top" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M3 9h18" /> </svg>',waypoints:'<svg class="lucide lucide-waypoints" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m10.586 5.414-5.172 5.172" /> <path d="m18.586 13.414-5.172 5.172" /> <path d="M6 12h12" /> <circle cx="12" cy="20" r="2" /> <circle cx="12" cy="4" r="2" /> <circle cx="20" cy="12" r="2" /> <circle cx="4" cy="12" r="2" /> </svg>',volume:'<svg class="lucide lucide-volume" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> </svg>',"book-open":'<svg class="lucide lucide-book-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v16" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /> </svg>',eye:'<svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" /> </svg>',"eye-off":'<svg class="lucide lucide-eye-off" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" /> </svg>',gift:'<svg class="lucide lucide-gift" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 7v14" /> <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" /> <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" /> <rect x="3" y="7" width="18" height="4" rx="1" /> </svg>',"sliders-horizontal":'<svg class="lucide lucide-sliders-horizontal" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 5H3" /> <path d="M12 19H3" /> <path d="M14 3v4" /> <path d="M16 17v4" /> <path d="M21 12h-9" /> <path d="M21 19h-5" /> <path d="M21 5h-7" /> <path d="M8 10v4" /> <path d="M8 12H3" /> </svg>',sunrise:'<svg class="lucide lucide-sunrise" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3v6" /> <path d="M16 17a4 4 0 0 0-8 0" /> <path d="m19.07 9.93-1.41 1.41" /> <path d="M2 17h2" /> <path d="M20 17h2" /> <path d="M22 21H2" /> <path d="m4.93 9.93 1.41 1.41" /> <path d="m9 6 3-3 3 3" /> </svg>',"redo-2":'<svg class="lucide lucide-redo-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15 14 5-5-5-5" /> <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13" /> </svg>',"arrow-up-right":'<svg class="lucide lucide-arrow-up-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 7h10v10" /> <path d="M7 17 17 7" /> </svg>',accessibility:'<svg class="lucide lucide-accessibility" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13.76 17.5a5 5 0 0 0-6.88-6" /> <path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13" /> <path d="M4.24 14.5a5 5 0 0 0 6.88 6" /> <path d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5" /> <circle cx="16" cy="4" r="1" fill="currentColor" /> </svg>',"external-link":'<svg class="lucide lucide-external-link" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 3h6v6" /> <path d="M10 14 21 3" /> <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /> </svg>',"move-diagonal":'<svg class="lucide lucide-move-diagonal" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 19H5v-6" /> <path d="M13 5h6v6" /> <path d="M19 5 5 19" /> </svg>',"circle-dot":'<svg class="lucide lucide-circle-dot" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="1" /> <circle cx="12" cy="12" r="10" /> </svg>',"circle-parking":'<svg class="lucide lucide-circle-parking" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" /> <circle cx="12" cy="12" r="10" /> </svg>',save:'<svg class="lucide lucide-save" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /> <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" /> <path d="M7 3v4a1 1 0 0 0 1 1h7" /> </svg>',"rotate-3d":'<svg class="lucide lucide-rotate-3d" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15.194 13.707 3.814 1.86-1.86 3.814" /> <path d="M16.472 7.528A5 10 0 1 0 13 21.798" /> <path d="M21.798 11A10 5 0 1 0 19 15.57" /> </svg>',"maximize-2":'<svg class="lucide lucide-maximize-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 3h6v6" /> <path d="m21 3-7 7" /> <path d="m3 21 7-7" /> <path d="M9 21H3v-6" /> </svg>',"door-open":'<svg class="lucide lucide-door-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 21H2" /> <path d="M10 3H7a2 2 0 0 0-2 2v16" /> <path d="M14 12h.01" /> <path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" /> <path d="M22 21h-3" /> </svg>',menu:'<svg class="lucide lucide-menu" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" /> </svg>',crown:'<svg class="lucide lucide-crown" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /> <path d="M5 21h14" /> </svg>',"scan-line":'<svg class="lucide lucide-scan-line" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 7V5a2 2 0 0 1 2-2h2" /> <path d="M17 3h2a2 2 0 0 1 2 2v2" /> <path d="M21 17v2a2 2 0 0 1-2 2h-2" /> <path d="M7 21H5a2 2 0 0 1-2-2v-2" /> <path d="M7 12h10" /> </svg>',"camera-off":'<svg class="lucide lucide-camera-off" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14.564 14.558a3 3 0 1 1-4.122-4.121" /> <path d="m2 2 20 20" /> <path d="M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175" /> <path d="M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344" /> </svg>',"arrow-up":'<svg class="lucide lucide-arrow-up" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m5 12 7-7 7 7" /> <path d="M12 19V5" /> </svg>',"map-pinned":'<svg class="lucide lucide-map-pinned" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" /> <path d="M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197" /> <circle cx="12" cy="8" r="2" /> </svg>',smartphone:'<svg class="lucide lucide-smartphone" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" /> </svg>',headphones:'<svg class="lucide lucide-headphones" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" /> </svg>',award:'<svg class="lucide lucide-award" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" /> <circle cx="12" cy="8" r="6" /> </svg>',"flip-horizontal":'<svg class="lucide lucide-flip-horizontal" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 14v2" /> <path d="M12 20v2" /> <path d="M12 2v2" /> <path d="M12 8v2" /> <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" /> <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" /> </svg>',target:'<svg class="lucide lucide-target" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="6" /> <circle cx="12" cy="12" r="2" /> </svg>',"circle-check":'<svg class="lucide lucide-circle-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m16 9-5.5 5.5L8 12" /> </svg>',fuel:'<svg class="lucide lucide-fuel" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" /> <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" /> <path d="M2 21h13" /> <path d="M3 9h11" /> </svg>',ticket:'<svg class="lucide lucide-ticket" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /> <path d="M13 5v2" /> <path d="M13 17v2" /> <path d="M13 11v2" /> </svg>',"circle-help":'<svg class="lucide lucide-circle-help" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /> <path d="M12 17h.01" /> </svg>',"battery-charging":'<svg class="lucide lucide-battery-charging" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m11 7-3 5h4l-3 5" /> <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" /> <path d="M22 14v-4" /> <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" /> </svg>',"grid-2x2":'<svg class="lucide lucide-grid-2x2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3v18" /> <path d="M3 12h18" /> <rect x="3" y="3" width="18" height="18" rx="2" /> </svg>',"list-music":'<svg class="lucide lucide-list-music" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 5H3" /> <path d="M11 12H3" /> <path d="M11 19H3" /> <path d="M21 16V5" /> <circle cx="18" cy="16" r="3" /> </svg>',"triangle-alert":'<svg class="lucide lucide-triangle-alert" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" /> </svg>',banknote:'<svg class="lucide lucide-banknote" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="12" x="2" y="6" rx="2" /> <circle cx="12" cy="12" r="2" /> <path d="M6 12h.01M18 12h.01" /> </svg>',tags:'<svg class="lucide lucide-tags" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" /> <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" /> <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" /> </svg>',binoculars:'<svg class="lucide lucide-binoculars" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 10h4" /> <path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" /> <path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" /> <path d="M22 16H2" /> <path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" /> <path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3" /> </svg>',"audio-lines":'<svg class="lucide lucide-audio-lines" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 10v3" /> <path d="M6 6v11" /> <path d="M10 3v18" /> <path d="M14 8v7" /> <path d="M18 5v13" /> <path d="M22 10v3" /> </svg>',orbit:'<svg class="lucide lucide-orbit" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" /> <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" /> <circle cx="12" cy="12" r="3" /> <circle cx="19" cy="5" r="2" /> <circle cx="5" cy="19" r="2" /> </svg>',"ticket-check":'<svg class="lucide lucide-ticket-check" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /> <path d="m9 12 2 2 4-4" /> </svg>',sparkles:'<svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" /> </svg>',ship:'<svg class="lucide lucide-ship" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 2v2" /> <path d="M12 9.189V13" /> <path d="M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" /> <path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76" /> <path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /> </svg>',bike:'<svg class="lucide lucide-bike" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" /> <circle cx="16" cy="5" r="1" fill="currentColor" /> <circle cx="18.5" cy="17.5" r="3.5" /> <circle cx="5.5" cy="17.5" r="3.5" /> </svg>',"person-standing":'<svg class="lucide lucide-person-standing" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 8v6" /> <path d="m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21" /> <path d="M5 6s3.5 2 7 2 7-2 7-2" /> <circle cx="12" cy="4" r="1" fill="currentColor" /> </svg>',clapperboard:'<svg class="lucide lucide-clapperboard" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m12.296 3.464 3.02 3.956" /> <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" /> <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> <path d="m6.18 5.276 3.1 3.899" /> </svg>'};var Ur=function(s,t){let i=s,r=ta[t],o=null,a=0,c=null,l=[],h={},u=function(b,M){a=i*4+17,o=(function(v){let y=new Array(v);for(let T=0;T<v;T+=1){y[T]=new Array(v);for(let D=0;D<v;D+=1)y[T][D]=null}return y})(a),d(0,0),d(a-7,0),d(0,a-7),x(),m(),g(b,M),i>=7&&p(b),c==null&&(c=w(i,r,l)),_(c,M)},d=function(b,M){for(let v=-1;v<=7;v+=1)if(!(b+v<=-1||a<=b+v))for(let y=-1;y<=7;y+=1)M+y<=-1||a<=M+y||(0<=v&&v<=6&&(y==0||y==6)||0<=y&&y<=6&&(v==0||v==6)||2<=v&&v<=4&&2<=y&&y<=4?o[b+v][M+y]=!0:o[b+v][M+y]=!1)},f=function(){let b=0,M=0;for(let v=0;v<8;v+=1){u(!0,v);let y=os.getLostPoint(h);(v==0||b>y)&&(b=y,M=v)}return M},m=function(){for(let b=8;b<a-8;b+=1)o[b][6]==null&&(o[b][6]=b%2==0);for(let b=8;b<a-8;b+=1)o[6][b]==null&&(o[6][b]=b%2==0)},x=function(){let b=os.getPatternPosition(i);for(let M=0;M<b.length;M+=1)for(let v=0;v<b.length;v+=1){let y=b[M],T=b[v];if(o[y][T]==null)for(let D=-2;D<=2;D+=1)for(let P=-2;P<=2;P+=1)D==-2||D==2||P==-2||P==2||D==0&&P==0?o[y+D][T+P]=!0:o[y+D][T+P]=!1}},p=function(b){let M=os.getBCHTypeNumber(i);for(let v=0;v<18;v+=1){let y=!b&&(M>>v&1)==1;o[Math.floor(v/3)][v%3+a-8-3]=y}for(let v=0;v<18;v+=1){let y=!b&&(M>>v&1)==1;o[v%3+a-8-3][Math.floor(v/3)]=y}},g=function(b,M){let v=r<<3|M,y=os.getBCHTypeInfo(v);for(let T=0;T<15;T+=1){let D=!b&&(y>>T&1)==1;T<6?o[T][8]=D:T<8?o[T+1][8]=D:o[a-15+T][8]=D}for(let T=0;T<15;T+=1){let D=!b&&(y>>T&1)==1;T<8?o[8][a-T-1]=D:T<9?o[8][15-T-1+1]=D:o[8][15-T-1]=D}o[a-8][8]=!b},_=function(b,M){let v=-1,y=a-1,T=7,D=0,P=os.getMaskFunction(M);for(let N=a-1;N>0;N-=2)for(N==6&&(N-=1);;){for(let F=0;F<2;F+=1)if(o[y][N-F]==null){let B=!1;D<b.length&&(B=(b[D]>>>T&1)==1),P(y,N-F)&&(B=!B),o[y][N-F]=B,T-=1,T==-1&&(D+=1,T=7)}if(y+=v,y<0||a<=y){y-=v,v=-v;break}}},S=function(b,M){let v=0,y=0,T=0,D=new Array(M.length),P=new Array(M.length);for(let q=0;q<M.length;q+=1){let k=M[q].dataCount,J=M[q].totalCount-k;y=Math.max(y,k),T=Math.max(T,J),D[q]=new Array(k);for(let Ft=0;Ft<D[q].length;Ft+=1)D[q][Ft]=255&b.getBuffer()[Ft+v];v+=k;let ot=os.getErrorCorrectPolynomial(J),st=ea(D[q],ot.getLength()-1).mod(ot);P[q]=new Array(ot.getLength()-1);for(let Ft=0;Ft<P[q].length;Ft+=1){let et=Ft+st.getLength()-P[q].length;P[q][Ft]=et>=0?st.getAt(et):0}}let N=0;for(let q=0;q<M.length;q+=1)N+=M[q].totalCount;let F=new Array(N),B=0;for(let q=0;q<y;q+=1)for(let k=0;k<M.length;k+=1)q<D[k].length&&(F[B]=D[k][q],B+=1);for(let q=0;q<T;q+=1)for(let k=0;k<M.length;k+=1)q<P[k].length&&(F[B]=P[k][q],B+=1);return F},w=function(b,M,v){let y=n0.getRSBlocks(b,M),T=i0();for(let P=0;P<v.length;P+=1){let N=v[P];T.put(N.getMode(),4),T.put(N.getLength(),os.getLengthInBits(N.getMode(),b)),N.write(T)}let D=0;for(let P=0;P<y.length;P+=1)D+=y[P].dataCount;if(T.getLengthInBits()>D*8)throw"code length overflow. ("+T.getLengthInBits()+">"+D*8+")";for(T.getLengthInBits()+4<=D*8&&T.put(0,4);T.getLengthInBits()%8!=0;)T.putBit(!1);for(;!(T.getLengthInBits()>=D*8||(T.put(236,8),T.getLengthInBits()>=D*8));)T.put(17,8);return S(T,y)};h.addData=function(b,M){M=M||"Byte";let v=null;switch(M){case"Numeric":v=z_(b);break;case"Alphanumeric":v=O_(b);break;case"Byte":v=V_(b);break;case"Kanji":v=H_(b);break;default:throw"mode:"+M}l.push(v),c=null},h.isDark=function(b,M){if(b<0||a<=b||M<0||a<=M)throw b+","+M;return o[b][M]},h.getModuleCount=function(){return a},h.make=function(){if(i<1){let b=1;for(;b<40;b++){let M=n0.getRSBlocks(b,r),v=i0();for(let T=0;T<l.length;T++){let D=l[T];v.put(D.getMode(),4),v.put(D.getLength(),os.getLengthInBits(D.getMode(),b)),D.write(v)}let y=0;for(let T=0;T<M.length;T++)y+=M[T].dataCount;if(v.getLengthInBits()<=y*8)break}i=b}u(!1,f())},h.createTableTag=function(b,M){b=b||2,M=typeof M>"u"?b*4:M;let v="";v+='<table style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: "+M+"px;",v+='">',v+="<tbody>";for(let y=0;y<h.getModuleCount();y+=1){v+="<tr>";for(let T=0;T<h.getModuleCount();T+=1)v+='<td style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: 0px;",v+=" width: "+b+"px;",v+=" height: "+b+"px;",v+=" background-color: ",v+=h.isDark(y,T)?"#000000":"#ffffff",v+=";",v+='"/>';v+="</tr>"}return v+="</tbody>",v+="</table>",v},h.createSvgTag=function(b,M,v,y){let T={};typeof arguments[0]=="object"&&(T=arguments[0],b=T.cellSize,M=T.margin,v=T.alt,y=T.title),b=b||2,M=typeof M>"u"?b*4:M,v=typeof v=="string"?{text:v}:v||{},v.text=v.text||null,v.id=v.text?v.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;let D=h.getModuleCount()*b+M*2,P,N,F,B,q="",k;for(k="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",q+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',q+=T.scalable?"":' width="'+D+'px" height="'+D+'px"',q+=' viewBox="0 0 '+D+" "+D+'" ',q+=' preserveAspectRatio="xMinYMin meet"',q+=y.text||v.text?' role="img" aria-labelledby="'+A([y.id,v.id].join(" ").trim())+'"':"",q+=">",q+=y.text?'<title id="'+A(y.id)+'">'+A(y.text)+"</title>":"",q+=v.text?'<description id="'+A(v.id)+'">'+A(v.text)+"</description>":"",q+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',q+='<path d="',F=0;F<h.getModuleCount();F+=1)for(B=F*b+M,P=0;P<h.getModuleCount();P+=1)h.isDark(F,P)&&(N=P*b+M,q+="M"+N+","+B+k);return q+='" stroke="transparent" fill="black"/>',q+="</svg>",q},h.createDataURL=function(b,M){b=b||2,M=typeof M>"u"?b*4:M;let v=h.getModuleCount()*b+M*2,y=M,T=v-M;return X_(v,v,function(D,P){if(y<=D&&D<T&&y<=P&&P<T){let N=Math.floor((D-y)/b),F=Math.floor((P-y)/b);return h.isDark(F,N)?0:1}else return 1})},h.createImgTag=function(b,M,v){b=b||2,M=typeof M>"u"?b*4:M;let y=h.getModuleCount()*b+M*2,T="";return T+="<img",T+=' src="',T+=h.createDataURL(b,M),T+='"',T+=' width="',T+=y,T+='"',T+=' height="',T+=y,T+='"',v&&(T+=' alt="',T+=A(v),T+='"'),T+="/>",T};let A=function(b){let M="";for(let v=0;v<b.length;v+=1){let y=b.charAt(v);switch(y){case"<":M+="&lt;";break;case">":M+="&gt;";break;case"&":M+="&amp;";break;case'"':M+="&quot;";break;default:M+=y;break}}return M},I=function(b){b=typeof b>"u"?2:b;let v=h.getModuleCount()*1+b*2,y=b,T=v-b,D,P,N,F,B,q={"██":"█","█ ":"▀"," █":"▄","  ":" "},k={"██":"▀","█ ":"▀"," █":" ","  ":" "},J="";for(D=0;D<v;D+=2){for(N=Math.floor((D-y)/1),F=Math.floor((D+1-y)/1),P=0;P<v;P+=1)B="█",y<=P&&P<T&&y<=D&&D<T&&h.isDark(N,Math.floor((P-y)/1))&&(B=" "),y<=P&&P<T&&y<=D+1&&D+1<T&&h.isDark(F,Math.floor((P-y)/1))?B+=" ":B+="█",J+=b<1&&D+1>=T?k[B]:q[B];J+=`
`}return v%2&&b>0?J.substring(0,J.length-v-1)+Array(v+1).join("▀"):J.substring(0,J.length-1)};return h.createASCII=function(b,M){if(b=b||1,b<2)return I(M);b-=1,M=typeof M>"u"?b*2:M;let v=h.getModuleCount()*b+M*2,y=M,T=v-M,D,P,N,F,B=Array(b+1).join("██"),q=Array(b+1).join("  "),k="",J="";for(D=0;D<v;D+=1){for(N=Math.floor((D-y)/b),J="",P=0;P<v;P+=1)F=1,y<=P&&P<T&&y<=D&&D<T&&h.isDark(N,Math.floor((P-y)/b))&&(F=0),J+=F?B:q;for(N=0;N<b;N+=1)k+=J+`
`}return k.substring(0,k.length-1)},h.renderTo2dContext=function(b,M){M=M||2;let v=h.getModuleCount();for(let y=0;y<v;y++)for(let T=0;T<v;T++)b.fillStyle=h.isDark(y,T)?"black":"white",b.fillRect(T*M,y*M,M,M)},h};Ur.stringToBytes=function(s){let t=[];for(let e=0;e<s.length;e+=1){let n=s.charCodeAt(e);t.push(n&255)}return t};Ur.createStringToBytes=function(s,t){let e=(function(){let i=W_(s),r=function(){let c=i.read();if(c==-1)throw"eof";return c},o=0,a={};for(;;){let c=i.read();if(c==-1)break;let l=r(),h=r(),u=r(),d=String.fromCharCode(c<<8|l),f=h<<8|u;a[d]=f,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(i){let r=[];for(let o=0;o<i.length;o+=1){let a=i.charCodeAt(o);if(a<128)r.push(a);else{let c=e[i.charAt(o)];typeof c=="number"?(c&255)==c?r.push(c):(r.push(c>>>8),r.push(c&255)):r.push(n)}}return r}};var Je={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ta={L:1,M:0,Q:3,H:2},rs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},os=(function(){let s=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return i.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},i.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},i.getPatternPosition=function(o){return s[o-1]},i.getMaskFunction=function(o){switch(o){case rs.PATTERN000:return function(a,c){return(a+c)%2==0};case rs.PATTERN001:return function(a,c){return a%2==0};case rs.PATTERN010:return function(a,c){return c%3==0};case rs.PATTERN011:return function(a,c){return(a+c)%3==0};case rs.PATTERN100:return function(a,c){return(Math.floor(a/2)+Math.floor(c/3))%2==0};case rs.PATTERN101:return function(a,c){return a*c%2+a*c%3==0};case rs.PATTERN110:return function(a,c){return(a*c%2+a*c%3)%2==0};case rs.PATTERN111:return function(a,c){return(a*c%3+(a+c)%2)%2==0};default:throw"bad maskPattern:"+o}},i.getErrorCorrectPolynomial=function(o){let a=ea([1],0);for(let c=0;c<o;c+=1)a=a.multiply(ea([1,as.gexp(c)],0));return a},i.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Je.MODE_NUMBER:return 10;case Je.MODE_ALPHA_NUM:return 9;case Je.MODE_8BIT_BYTE:return 8;case Je.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Je.MODE_NUMBER:return 12;case Je.MODE_ALPHA_NUM:return 11;case Je.MODE_8BIT_BYTE:return 16;case Je.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Je.MODE_NUMBER:return 14;case Je.MODE_ALPHA_NUM:return 13;case Je.MODE_8BIT_BYTE:return 16;case Je.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},i.getLostPoint=function(o){let a=o.getModuleCount(),c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let f=0,m=o.isDark(u,d);for(let x=-1;x<=1;x+=1)if(!(u+x<0||a<=u+x))for(let p=-1;p<=1;p+=1)d+p<0||a<=d+p||x==0&&p==0||m==o.isDark(u+x,d+p)&&(f+=1);f>5&&(c+=3+f-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(u,d)&&(f+=1),o.isDark(u+1,d)&&(f+=1),o.isDark(u,d+1)&&(f+=1),o.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(c+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(c+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(c+=40);let l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(l+=1);let h=Math.abs(100*l/a/a-50)/5;return c+=h*10,c},i})(),as=(function(){let s=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)s[n]=1<<n;for(let n=8;n<256;n+=1)s[n]=s[n-4]^s[n-5]^s[n-6]^s[n-8];for(let n=0;n<255;n+=1)t[s[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return s[n]},e})(),ea=function(s,t){if(typeof s.length>"u")throw s.length+"/"+t;let e=(function(){let i=0;for(;i<s.length&&s[i]==0;)i+=1;let r=new Array(s.length-i+t);for(let o=0;o<s.length-i;o+=1)r[o]=s[o+i];return r})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let r=new Array(n.getLength()+i.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<i.getLength();a+=1)r[o+a]^=as.gexp(as.glog(n.getAt(o))+as.glog(i.getAt(a)));return ea(r,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let r=as.glog(n.getAt(0))-as.glog(i.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<i.getLength();a+=1)o[a]^=as.gexp(as.glog(i.getAt(a))+r);return ea(o,0).mod(i)},n},n0=(function(){let s=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,r){let o={};return o.totalCount=i,o.dataCount=r,o},e={},n=function(i,r){switch(r){case ta.L:return s[(i-1)*4+0];case ta.M:return s[(i-1)*4+1];case ta.Q:return s[(i-1)*4+2];case ta.H:return s[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,r){let o=n(i,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+r;let a=o.length/3,c=[];for(let l=0;l<a;l+=1){let h=o[l*3+0],u=o[l*3+1],d=o[l*3+2];for(let f=0;f<h;f+=1)c.push(t(u,d))}return c},e})(),i0=function(){let s=[],t=0,e={};return e.getBuffer=function(){return s},e.getAt=function(n){let i=Math.floor(n/8);return(s[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let r=0;r<i;r+=1)e.putBit((n>>>i-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);s.length<=i&&s.push(0),n&&(s[i]|=128>>>t%8),t+=1},e},z_=function(s){let t=Je.MODE_NUMBER,e=s,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,c=0;for(;c+2<a.length;)o.put(i(a.substring(c,c+3)),10),c+=3;c<a.length&&(a.length-c==1?o.put(i(a.substring(c,c+1)),4):a.length-c==2&&o.put(i(a.substring(c,c+2)),7))};let i=function(o){let a=0;for(let c=0;c<o.length;c+=1)a=a*10+r(o.charAt(c));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},O_=function(s){let t=Je.MODE_ALPHA_NUM,e=s,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(i(o.charAt(a))*45+i(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(i(o.charAt(a)),6)};let i=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},V_=function(s){let t=Je.MODE_8BIT_BYTE,e=s,n=Ur.stringToBytes(s),i={};return i.getMode=function(){return t},i.getLength=function(r){return n.length},i.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},i},H_=function(s){let t=Je.MODE_KANJI,e=s,n=Ur.stringToBytes;(function(o,a){let c=n(o);if(c.length!=2||(c[0]<<8|c[1])!=a)throw"sjis not supported."})("友",38726);let i=n(s),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(i.length/2)},r.write=function(o){let a=i,c=0;for(;c+1<a.length;){let l=(255&a[c])<<8|255&a[c+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(c+1)+"/"+l;l=(l>>>8&255)*192+(l&255),o.put(l,13),c+=2}if(c<a.length)throw"illegal char at "+(c+1)},r},s0=function(){let s=[],t={};return t.writeByte=function(e){s.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let r=0;r<i;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return s},t.toString=function(){let e="";e+="[";for(let n=0;n<s.length;n+=1)n>0&&(e+=","),e+=s[n];return e+="]",e},t},G_=function(){let s=0,t=0,e=0,n="",i={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return i.writeByte=function(a){for(s=s<<8|a&255,t+=8,e+=1;t>=6;)r(s>>>t-6),t-=6},i.flush=function(){if(t>0&&(r(s<<6-t),s=0,t=0),e%3!=0){let a=3-e%3;for(let c=0;c<a;c+=1)n+="="}},i.toString=function(){return n},i},W_=function(s){let t=s,e=0,n=0,i=0,r={};r.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let c=t.charAt(e);if(e+=1,c=="=")return i=0,-1;if(c.match(/^\s$/))continue;n=n<<6|o(c.charCodeAt(0)),i+=6}let a=n>>>i-8&255;return i-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},q_=function(s,t){let e=s,n=t,i=new Array(s*t),r={};r.setPixel=function(l,h,u){i[h*e+l]=u},r.write=function(l){l.writeString("GIF87a"),l.writeShort(e),l.writeShort(n),l.writeByte(128),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(255),l.writeByte(255),l.writeByte(255),l.writeString(","),l.writeShort(0),l.writeShort(0),l.writeShort(e),l.writeShort(n),l.writeByte(0);let h=2,u=a(h);l.writeByte(h);let d=0;for(;u.length-d>255;)l.writeByte(255),l.writeBytes(u,d,255),d+=255;l.writeByte(u.length-d),l.writeBytes(u,d,u.length-d),l.writeByte(0),l.writeString(";")};let o=function(l){let h=l,u=0,d=0,f={};return f.write=function(m,x){if(m>>>x)throw"length over";for(;u+x>=8;)h.writeByte(255&(m<<u|d)),x-=8-u,m>>>=8-u,d=0,u=0;d=m<<u|d,u=u+x},f.flush=function(){u>0&&h.writeByte(d)},f},a=function(l){let h=1<<l,u=(1<<l)+1,d=l+1,f=c();for(let _=0;_<h;_+=1)f.add(String.fromCharCode(_));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));let m=s0(),x=o(m);x.write(h,d);let p=0,g=String.fromCharCode(i[p]);for(p+=1;p<i.length;){let _=String.fromCharCode(i[p]);p+=1,f.contains(g+_)?g=g+_:(x.write(f.indexOf(g),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(g+_)),g=_)}return x.write(f.indexOf(g),d),x.write(u,d),x.flush(),m.toByteArray()},c=function(){let l={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;l[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return l[d]},u.contains=function(d){return typeof l[d]<"u"},u};return r},X_=function(s,t,e){let n=q_(s,t);for(let a=0;a<t;a+=1)for(let c=0;c<s;c+=1)n.setPixel(c,a,e(c,a));let i=s0();n.write(i);let r=G_(),o=i.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},r0=Ur,$T=Ur.stringToBytes;var ie=s=>document.getElementById(s),se=(s,t)=>{let e=ie(s);e.hidden===!!t&&(e.hidden=!t)},Te=(s,t)=>{let e=ie(s);e.textContent!==String(t)&&(e.textContent=t)},kl=s=>'<i aria-hidden="true">'+(id[s]||"")+"</i>",Se=(s,t,e="",n="option",i="")=>'<button class="'+n+'" data-act="'+s+'" '+i+">"+kl(t)+e+"</button>",ad=(s,t,e)=>Se(s,t,"","close",'title="'+e+'" aria-label="'+e+'"'),Pn=(s,t,e,n,i="",r=!1)=>'<button class="select-line'+(r?" chosen":"")+'" data-act="'+s+'">'+kl(t)+"<strong>"+e+(n?"<small>"+n+"</small>":"")+"</strong>"+(i?"<b>"+i+"</b>":"")+kl(r?"check":"chevron-right")+"</button>",zl=s=>'<div class="stats">'+s.map(([t,e])=>"<div><b>"+t+"</b><small>"+e+"</small></div>").join("")+"</div>",o0=(s,t)=>{ie(s).innerHTML=kl(t)},a0=["绯红","竞速蓝","薄荷绿","琥珀黄","珍珠白","曜石黑","梅紫","森林绿","水泥灰","青柠黄","熔岩橙","深海蓝"],ud=location.origin+location.pathname.replace(/index\.html$/,""),c0=new URLSearchParams(location.search),Ol=ju(new URLSearchParams(location.hash.slice(1)).get("race")),St=jp();!Y_()&&matchMedia("(pointer:fine)").matches&&window.innerWidth>1e3&&(St.quality=2);function Y_(){try{return!!localStorage.getItem("palmcoast.v1")}catch{return!1}}var zr=Ol,Vl=Ol?.job||Bi[/^[0-5]$/.test(c0.get("job"))?Number(c0.get("job")):0],K={sim:null,run:null,save:St,view:null,clock:17.74,menu:"",garage:!1,nav:null,failed:!1},pe=new Ll(St),ia,Or,l0,h0,u0,x0,un,v0,kr=!1,j_=0,li=0,y0="free",_0=0,w0="",Nl=ud,sd=!0,rd=0,Fl=0,cd=0,d0=0;var f0=0,Vr=null,M0=null;var qn=(s,t=1900)=>{clearTimeout(h0),Te("notice",s),se("notice",!0),h0=setTimeout(()=>se("notice",!1),t)},In=(s,t=1100)=>{clearTimeout(l0),Te("banner",s),se("banner",!0),l0=setTimeout(()=>se("banner",!1),t)},Ni=()=>{let s=sd;sd=Zp(St),s&&!sd&&qn("本次进度仅保留至页面关闭")};function dd(s){s&&(St.coins+=s,Te("gain","+"+Cn(s)),clearTimeout(u0),u0=setTimeout(()=>Te("gain",""),2400),Ni())}function Gr(){if(!K.sim||K.garage)return;let s=K.sim.mileage||0;St.kilometers+=s/1e3,St.bestSpeed=Math.max(St.bestSpeed,K.sim.top*3.6),St.jump=Math.max(St.jump,K.sim.maxJump),K.sim.mileage=0,Ni()}function Hr(){ie("stage").classList.toggle("walking",!K.sim.car);let s=K.sim.car,t=!!K.run;o0("enter",s?"log-out":"log-in"),ie("enter").title=s?"下车":"上车",ie("enter").setAttribute("aria-label",ie("enter").title),se("enter",!t),se("stopwatch",t);for(let e of["jobs","garage","share"])document.querySelector("#tools [data-act="+e+"]").hidden=t;se("featured",!t&&!K.nav),se("navLabel",!t&&!!K.nav),Te("event-kind",zr?"好友挑战":Vl.kind),Te("event-name",Vl.name),o0("sound",pe.enabled?"volume-2":"volume-x"),K.nav&&(ie("navLabel").querySelector("span").textContent=K.nav.name||"标记点"),se("count",!1),K.view.CAM.mode=St.camera}function b0(s,t){if(s==="finish"){Vr=t;return}if(s==="hint"){qn(t);return}if(s==="count"){pe.sound("count",t),Te("count",t||"GO"),se("count",!0);return}if(s==="gate"){pe.sound("gate"),K.run.job.id===2&&t===1?In("已取件"):In(t+" / "+K.run.job.path.length,620);return}if(s==="enter"||s==="exit"||s==="reset"){Or?.clear(),Hr(),K.view.CAM.h=K.sim.actor.h,K.view.CAM.angle=0,K.view.CAM.manual=0,s==="enter"&&(kr=!St.owned.includes(t.spec),In(t.v.name)),s==="reset"&&qn("已回到公路"),pe.sound(s);return}if(s==="hit"){K.view.shake=.31*t,pe.sound("hit",t);return}if(s==="wanted"){K.sim&&In("追逐等级  "+t);return}if(s==="escaped"||s==="caught"){K.run?K.run.trigger(s):s==="escaped"?(dd(140*t),In("成功脱身")):(In("被截停"),K.sim.reset());return}s==="jump"&&In("腾空",540),s==="land"&&t>3&&(In("飞跃  "+t.toFixed(1)+" m"),pe.sound("land")),s==="drift"&&t>8&&!K.run&&In("漂移  "+Math.floor(t)+" m",730)}function Gl(s,t,e=Ji,n=4834){let i=new wl({spec:s,color:t,spawn:e,seed:n,event:b0});return K.sim=i,K.view.bind(i),K.nav=null,i}function S0(s=!1){Gr(),K.run=null,Vr=null,K.nav=null,kr=!1;let t=Gl(St.spec,St.colors[St.spec]);s&&(K.view.CAM.assist=1),K.clock=17.74,Ln()}function p0(s){Gr(),Vr=null;let t=zr?.job.id===s.id?zr:null,e=t?.spec??K.sim.car?.spec??K.sim.home?.spec??St.spec,n=t?.color??K.sim.car?.color??St.colors[e],i=Gl(e,n,s.spawn,7417+s.id*83);Vl=s,K.clock=s.hour,K.run=new bl(s,i,t,b0),St.attempts++,Ni(),Ln(),Te("count","3"),se("count",!0),pe.sound("count",3)}function Z_(s){Vr=null;let t=St.records[s.job.id],e=s.win&&(!t||t.time>s.elapsed);s.win&&(dd(s.ticket),St.wins++,e&&(St.records[s.job.id]={time:s.elapsed,vehicle:s.vehicle,code:Yu(s)}),w0=Yu(s)),Gr(),M0=s,pe.sound(s.win?"win":"loss");let n=s.friend?s.friend.elapsed-s.elapsed:null,i=s.win?n!==null?n>0?"超越好友":n===0?"平分秋色":"惜败好友":e?"新纪录":"顺利完赛":s.note,r=n===null?"":n>0?"领先 "+n.toFixed(2)+" 秒":n===0?"同一成绩":"落后 "+(-n).toFixed(2)+" 秒";Xn("result",s.job.name,'<div class="result"><h2>'+i+"</h2><h3>"+Di(s.elapsed)+"</h3><p>"+(s.win?r||"奖金 "+Cn(s.ticket):s.progress)+"</p>"+zl([[Math.round(K.sim.top*3.6),"极速 KM/H"],[s.ticket?Cn(s.ticket):"$0","获得奖金"],[St.records[s.job.id]?Di(St.records[s.job.id].time):"—","个人最佳"]])+"</div>",Se("roam","house","自由驾驶")+Se("retry","rotate-ccw","再来一次",s.win?"option":"yellow")+(s.win?Se("challenge","share-2","挑战好友","yellow"):""),ke[s.vehicle].name)}function Xn(s,t,e,n="",i=""){Or?.clear(),K.menu=s,K.garage=s==="garage",se("hud",!1),se("panel",!0),se("notice",!1),ie("panel").className=s,ie("menu").innerHTML='<div class="menu-head"><h2>'+t+'</h2><div class="row"><span>'+i+"</span>"+ad("close","x","关闭")+"</div></div>"+(s==="map"?e:'<section class="menu-body">'+e+"</section>")+(n?'<div class="menu-foot">'+n+"</div>":"")}function Ln(){K.menu="",K.garage=!1,se("panel",!1),ie("menu").replaceChildren(),se("hud",!0),se("banner",!1),se("count",!1),Or?.clear(),Fl=0,Hr(),cd=0}function $_(){if(K.menu==="garage"){Ul(!1);return}if(K.menu==="share"&&x0==="result"){K_();return}if(K.menu==="result"){S0();return}if(["settings","credits","hours"].includes(K.menu)){Hl();return}if(K.menu==="brands"){ew();return}if(K.menu==="replace"){Hl();return}if(K.menu==="job"&&y0==="jobs"){A0();return}if(K.menu==="owned"){na();return}Ln()}function K_(){if(!M0||!K.run){Ln();return}K.menu="result",K.garage=!1,ie("panel").className="result",ie("menu").innerHTML=v0,se("hud",!1),se("panel",!0)}function Hl(){let s=K.run,t=zl([[Math.floor(St.kilometers+K.sim.mileage/1e3)+" km","里程"],[St.cards.length+"/"+Wn.length,"海岸纪念卡"],[St.owned.length+"/13","车库"]])+'<div class="grid">'+(s?Se("retry","rotate-ccw","重新开始")+Se("roam","house","自由驾驶"):Se("jobs","flag","任务")+Se("garage","car-front","车库"))+Se("map","map","地图")+Se("reset","locate-fixed","回到公路")+Se("settings","settings-2","设置")+Se("share","share-2","分享")+(s?"":Se("hours","sunset","时段")+Se("credits","award","制作信息"))+"</div>";Xn("pause","落日狂城",t,Se("close","play","继续","yellow"),Cn(St.coins))}function A0(){let s=Bi.map(t=>{let e=St.records[t.id];return Pn("job-"+t.id,t.icon,t.name,t.goal+" · "+t.limit+" 秒",e?Di(e.time):Cn(t.pay),!1)}).join("");Xn("jobs","城市任务",s,"",Object.keys(St.records).length+" / "+Bi.length)}function ld(s,t){_0=s.id,y0=t;let e=zr?.job.id===s.id?zr:null,n=St.records[s.id],i=e?zl([[ke[e.spec].code,"好友座驾"],[Di(e.elapsed),"好友用时"]]):"",r='<div class="result"><h2>'+s.name+"</h2><p>"+s.goal+"</p></div>"+zl([[s.limit+" s","时限"],[Cn(s.pay),"基础奖金"],[n?Di(n.time):"—","个人最佳"]])+i;Xn("job",e?"好友挑战":s.kind,r,(n?Se("bestshare","share-2","分享纪录"):"")+(e?Se("ignore","x","退出挑战"):"")+Se("race-"+s.id,"flag",e?"迎战":"开始","yellow"))}function Ws(){Xn("settings","游戏设置",Pn("audio-set",pe.enabled?"volume-2":"volume-x","声音","",pe.enabled?"开":"关")+Pn("music","radio","车载电台","",pe.radio?"开":"关")+Pn("quality","sparkles","画质","",["省电","均衡","高清"][St.quality])+Pn("cam-set","switch-camera","驾驶视角","",["跟车","近景","车头"][St.camera])+Pn("show-ghost","eye","好友影子","",St.ghost?"开":"关")+Pn("full","maximize","全屏","",document.fullscreenElement?"退出":"进入")+Pn("credits","award","制作信息",""))}function J_(){Xn("credits","落日狂城",'<div class="meta"><p>PALM COAST 1.0</p><p>原创双岛地图与程序化建模。车辆按实车特征设计，驾驶参数为游戏设定。所涉品牌与本作无隶属或赞助关系。</p><p>3D 人像基于 Infinite, 3D Head Scan by Lee Perry-Smith，CC BY 3.0。调整了脸型、比例、裁切和材质。</p><p>实景天空与地面素材来自 Poly Haven，CC0。</p><p>Three.js · cannon-es · Lucide · QR Code Generator</p><p><a href="credits.txt" target="_blank" rel="noopener" style="color:var(--ice)">素材来源与授权</a></p></div>')}function Q_(){Xn("hours","城市时段",["清晨","正午","日落","深夜"].map((s,t)=>Pn("time-"+t,["sunrise","sun","sunset","moon"][t],s,"",["06:25","12:00","17:45","22:30"][t])).join(""))}function T0(){let s=K.nav,t='<div class="map-area"><canvas id="atlas" width="680" height="1090" aria-label="双岛地图"></canvas><section class="menu-body">'+(K.run?"<b>"+K.run.job.name+"</b><p>"+K.run.progress+"</p>":(s?Pn("cancelNav","x","结束导航",s.name||"标记点"):"")+Br.map((o,a)=>Pn("poi-"+a,o.type==="garage"?"car-front":"map-pin",o.name,"",Math.round(kt(o,K.sim.actor))+" m")).join(""))+"</section></div>";Xn("map","双岛地图",t,"",Lu(K.sim.actor));let e=ie("atlas"),n=e.getBoundingClientRect(),i=e.clientWidth,r=e.clientHeight;i&&r&&(e.width=i*2,e.height=r*2),ia.draw(K,e),K.run||e.addEventListener("click",o=>{let a=e.getBoundingClientRect(),c=ie("stage").classList.contains("rotate"),l=c?(o.clientY-a.y)/a.height:(o.clientX-a.x)/a.width,h=c?1-(o.clientX-a.x)/a.width:(o.clientY-a.y)/a.height,u=ai(ia.toWorld(l,h));K.nav={x:u.x,z:u.z,name:"标记点"},Ln()})}function na(){if(K.run){qn("比赛中无法换车");return}if(!un){let c=K.sim.car||K.sim.home;li=Math.max(0,Gn.indexOf(c.spec)),un={original:K.sim,clock:K.clock,cam:K.view.CAM.h,nav:K.nav,colors:[...St.colors]},un.colors[c.spec]=c.color}let s=Gn[li],t=un.colors[s],e=ke[s],n=St.owned.includes(s),i=Gl(s,t,{x:3.3,z:266,h:0},7921);K.clock=17.49;for(let c of[...i.cars])c!==i.car&&kt(c,i.actor)<20&&i.remove(c);let r=(c,l,h)=>'<div class="statbar"><span>'+c+'</span><div><i style="width:'+Math.min(100,h)+'%"></i></div><b>'+l+"</b></div>",o='<div class="row" style="justify-content:space-between">'+ad("prev","chevron-left","上一辆")+'<button class="garage-name" data-act="brands">'+e.name+"</button>"+ad("next","chevron-right","下一辆")+'</div><div class="meta" style="text-align:center;margin:4px 0 10px">'+(e.engine||"海岸车系")+" · "+(li+1)+" / 13</div>"+r("极速",Math.round(e.top*3.6),e.top/91*100)+r("加速",Math.round(e.accel*5),e.accel*5)+r("操控",Math.round(e.turn*50),e.turn*50)+'<div class="swatches">'+is.map((c,l)=>'<button data-act="color-'+l+'" style="background:'+c+'" title="'+a0[l]+'" aria-label="'+a0[l]+'" class="'+(l===t?"active":"")+'"></button>').join("")+"</div>",a=Se("brands","list","","option",'title="全部车型" aria-label="全部车型"')+(n?Se("take","steering-wheel","出发","yellow"):Se("trial","steering-wheel","试驾")+Se("buy","shopping-bag",Cn(e.price),"yellow"));Xn("garage","海风车库",o,a,Cn(St.coins))}function tw(){let s=Gn.map((e,n)=>{let i=ke[e];return Pn("choose-"+n,"car-front",i.name,i.engine||"海岸车系",St.owned.includes(e)?"已拥有":Cn(i.price),li===n)}).join("");Xn("brands","全部车型",s,"","13 辆");let t=ie("menu").querySelector(".chosen");t&&t.scrollIntoView({block:"nearest"})}function ew(){na()}function Ul(s){if(!un){Ln();return}let t=Gn[li],e=un.colors[t];K.sim=un.original,K.clock=un.clock,K.nav=un.nav,K.view.bind(K.sim),K.view.CAM.h=un.cam,un=null,s&&(kr=!St.owned.includes(t),j_=K.sim.time,kr||(St.spec=t,St.colors[t]=e,Ni()),K.sim.changeCar(t,e),K.view.CAM.assist=1,In(ke[t].name+(kr?" · 试驾":""))),Ln()}function od(s="",t=""){x0=t,t==="result"&&(v0=ie("menu").innerHTML);let e=ju(s);Nl=ud+(e?"#race="+e.code:"");let n=e?"挑战好友":"分享城市",i='<div class="share-row"><canvas id="qr" width="256" height="256"></canvas><div><h3>'+(e?e.job.name+" · "+Di(e.elapsed):"落日狂城")+'</h3><p class="meta">'+(e?ke[e.spec].name:"棕榈海岸 · PALM COAST")+'</p><input aria-label="游戏链接" readonly class="link" id="shareurl"></div></div>';Xn("share",n,i,(navigator.share?Se("native","share-2","系统分享"):"")+Se("copy","copy","复制链接","yellow"));let r=ie("shareurl");r.value=Nl,r.addEventListener("focus",()=>r.select());try{let o=r0(0,"L");o.addData(Nl),o.make();let a=ie("qr"),c=o.getModuleCount(),l=4;a.width=a.height=(c+8)*l;let h=a.getContext("2d");h.fillStyle="white",h.fillRect(0,0,a.width,a.height),h.fillStyle="#101519";for(let u=0;u<c;u++)for(let d=0;d<c;d++)o.isDark(u,d)&&h.fillRect((d+4)*l,(u+4)*l,l,l)}catch{se("qr",!1)}}async function m0(){let s=ie("shareurl");if(!s)return;s.focus({preventScroll:!0}),s.select(),s.setSelectionRange(0,s.value.length);let t=!1;try{t=document.execCommand("copy")}catch{}try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(s.value),t=!0)}catch{}qn(t?"链接已复制":"已选中链接，可长按复制")}function g0(s){if(K.failed)return;let t=K.sim,[e,n]=s.split("-"),i=Number(n);if(e==="job"&&Bi[i]){ld(Bi[i],"jobs");return}if(e==="race"&&Bi[i]){p0(Bi[i]);return}if(e==="poi"&&Br[i]){K.nav=Br[i],Ln();return}if(e==="time"){K.clock=[6.42,12,17.75,22.5][i],Ln(),K.view.light.lastProbe=-100;return}if(e==="choose"&&un){li=i,na();return}if(e==="color"&&un){let r=Gn[li];un.colors[r]=i,K.sim.car.color=i,document.querySelectorAll(".swatches button").forEach((o,a)=>o.classList.toggle("active",i===a));return}switch(s){case"hidden":K.menu||Hl(),pe.a?.suspend().catch(()=>{}),Gr();break;case"close":$_();break;case"pause":Hl();break;case"camera":case"cam-set":K.view.CAM.mode=St.camera=(St.camera+1)%3,Ni(),K.menu?Ws():qn(["跟车","近景","车头"][St.camera],850);break;case"featured":K.run||ld(Vl,"free");break;case"jobs":K.run||A0();break;case"garage":na();break;case"brands":tw();break;case"prev":case"next":li=(li+(e==="prev"?-1:1)+Gn.length)%Gn.length,na();break;case"trial":case"take":Ul(!0);break;case"buy":{let r=Gn[li],o=ke[r].price;if(St.owned.includes(r)){Ul(!0);break}if(St.coins<o){qn("还差 "+Cn(o-St.coins));break}St.coins-=o,St.owned.push(r),Ul(!0),pe.sound("win");break}case"map":T0();break;case"cancelNav":K.nav=null,Ln();break;case"ignore":zr=null,history.replaceState({},"",ud),Ln();break;case"retry":K.run&&p0(K.run.job);break;case"roam":S0();break;case"enter":K.run||t.switchMode();break;case"reset":t.reset(),Ln();break;case"horn":pe.sound("horn");break;case"settings":Ws();break;case"credits":J_();break;case"hours":Q_();break;case"radio":case"music":pe.radio=St.radio=!pe.radio,pe.radio&&(St.volume=pe.enabled=!0,pe.start()),Ni(),K.menu?Ws():(Hr(),qn(pe.radio?"电台 · 98.6 FM":"电台已关闭"));break;case"sound":case"audio-set":pe.enabled=St.volume=!pe.enabled,pe.enabled&&pe.start(),Ni(),K.menu?Ws():Hr();break;case"quality":K.view.setQuality(St.quality=(St.quality+1)%3),Ni(),Ws();break;case"show-ghost":St.ghost=!St.ghost,Ni(),Ws();break;case"full":{document.fullscreenElement?document.exitFullscreen?.():ie("stage").requestFullscreen?ie("stage").requestFullscreen().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>qn("当前浏览器未开放全屏")):qn("当前浏览器未开放全屏");break}case"share":od("");break;case"bestshare":od(St.records[_0]?.code||"");break;case"challenge":od(w0,"result");break;case"copy":m0();break;case"native":navigator.share?.({title:"落日狂城",url:Nl}).catch(r=>{r.name!=="AbortError"&&m0()});break}}function E0(){let s=K.sim,t=s.actor,e=K.run;if(Te("district",Lu(t)),Te("hour",String(Math.floor(K.clock)).padStart(2,"0")+":"+String(Math.floor(K.clock%1*60)).padStart(2,"0")),Te("weather",K.clock<5.75||K.clock>19.1?"夜间":K.clock<7.24?"日出":K.clock<16.82?"晴":"日落"),Te("wallet",Cn(St.coins)),se("wanted",!!s.stars),s.stars){let i=ie("wanted");i.firstElementChild.textContent="★".repeat(s.stars)+"☆".repeat(3-s.stars),i.querySelector("i").style.transform="scaleX("+(s.contact?s.contact/4.2:s.escape/6)+")",i.querySelector("b").textContent=s.contact?"被截停":s.escape?"正在脱离":"追逐中"}if(s.car){let i=Math.round(t.speed*3.6),r=String(i);ie("digits").dataset.km!==r&&(ie("digits").dataset.km=r,ie("digits").innerHTML="<span>"+"0".repeat(Math.max(0,3-r.length))+"</span>"+r),Te("gear",t.long<-.23?"R":i<2?"N":String(Math.min(7,1+Math.floor(t.speed/11.3)))),ie("juice").style.transform="scaleX("+s.boost/100+")",Te("vehicle",t.v.name+(kr&&!e?" · 试驾":"")),Te("miles",(St.kilometers+s.mileage/1e3).toFixed(1)+" km")}else{let i=s.closest;Te("vehicle",i?i.v.name:"步行"),Te("miles",""),ie("enter").style.color=i?"#ffde72":"#f1f1ec"}if(ia.draw(K),K.nav&&!e&&(ie("navLabel").querySelector("b").textContent=Math.round(ia.distance())+" m",kt(K.nav,t)<8&&(In("已抵达"),K.nav=null,Hr())),e)Te("raceTime",Di(Math.max(0,e.job.limit-e.elapsed))),Te("raceInfo",e.progress+(e.target?"  ·  "+Math.round(kt(t,e.target))+" m":"")),Te("raceLead",e.friend?"好友 "+Di(e.friend.elapsed):""),e.count>0&&(Te("count",Math.ceil(e.count)),se("count",!0)),e.elapsed>.57&&se("count",!1);else for(let i=0;i<Wn.length;i++)if(!St.cards.includes(i)&&kt(t,Wn[i])<3.47){St.cards.push(i),dd(325),In("纪念卡  "+St.cards.length+" / "+Wn.length),pe.sound("pickup");break}let n=s.car?.air?"飞跃  "+Math.floor(s.car.airDist)+" m":s.drift>3?"漂移  "+Math.floor(s.drift)+" m":"";se("substatus",!!n),Te("substatus",n)}function hd(s){K.failed=!0,se("boot",!1),se("hud",!1),se("panel",!1),se("fallback",!0),console.error(s),Te("why",/WebGL/i.test(String(s))?"浏览器需要开启 WebGL 2":"请重新加载城市资源")}function C0(s){try{let t=rd?Bt((s-rd)/1e3,0,.125):0;if(rd=s,!K.menu){let e=Or.read();for(Fl+=t;Fl>=ks;)if((!K.run||K.run.count<=0)&&K.sim.tick(e),K.run&&!K.run.end&&K.run.tick(ks),K.clock=(K.clock+ks/145)%24,Fl-=ks,Vr){Z_(Vr);break}s-cd>58&&(E0(),cd=s),s-d0>8500&&(Gr(),d0=s)}(!K.menu||K.garage||s-f0>475)&&(K.view.draw(K.menu&&!K.garage?0:t,K),f0=s),pe.update(K.sim,!!K.menu),requestAnimationFrame(C0)}catch(t){hd(t)}}function nw(){try{nd(),document.querySelectorAll("i[data-i]").forEach(s=>s.innerHTML=id[s.dataset.i]||""),K.view=new Rl(ie("world"),St.quality,()=>hd("WebGL context lost")),ia=new Dl(ie("radar")),Or=new Il(K,g0,()=>pe.start()),document.addEventListener("click",s=>{let t=s.target.closest("button[data-act]");!t||t.disabled||(pe.start(),["copy","sound","audio-set"].includes(t.dataset.act)||pe.sound("tap"),g0(t.dataset.act))}),window.addEventListener("resize",()=>{Or.clear(),nd(),K.view.resize(),K.menu==="map"&&T0()}),document.addEventListener("fullscreenchange",()=>{K.menu==="settings"&&Ws()}),window.addEventListener("pagehide",Gr),Gl(St.spec,St.colors[St.spec]),K.view.CAM.assist=1,Hr(),E0(),K.view.draw(0,K),se("boot",!1),se("hud",!0),Ol?ld(Ol.job,"free"):location.hash.startsWith("#race=")&&qn("挑战信息不完整，已进入自由驾驶"),requestAnimationFrame(C0)}catch(s){hd(s)}}nw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
