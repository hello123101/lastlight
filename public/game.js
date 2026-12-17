(()=>{var Qh=Object.defineProperty;var Ed=(s,t,e)=>t in s?Qh(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var tu=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var Ad=(s,t)=>{for(var e in t)Qh(s,e,{get:t[e],enumerable:!0})};var eu=(s,t,e)=>Ed(s,typeof t!="symbol"?t+"":t,e);function zn(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.r=(n,i)=>n+(i-n)*e(),e.i=n=>Math.floor(e()*n),e.pick=n=>n[Math.floor(e()*n.length)],e}function an(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r),c=e&255,l=n&255,d=Ri[Ri[c]+l],u=Ri[Ri[c+1&255]+l],h=Ri[Ri[c]+(l+1&255)],f=Ri[Ri[c+1&255]+(l+1&255)];return(d+(u-d)*o+(h-d)*a+(d-u-h+f)*o*a)/127.5-1}function fo(s,t,e=4){let n=0,i=.5;for(let r=0;r<e;r++)n+=i*an(s,t),s=s*2.03+13.1,t=t*2.03+7.7,i*=.5;return n}var It,Zt,me,re,fr,uo,oe,Ri,Ah,Ci=tu(()=>{It=(s,t=0,e=1)=>s<t?t:s>e?e:s,Zt=(s,t,e)=>s+(t-s)*e,me=(s,t,e)=>{let n=It((e-s)/(t-s));return n*n*(3-2*n)},re=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),fr=(s,t)=>{let e=(t-s)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},uo=(s,t,e,n)=>s+fr(s,t)*(1-Math.exp(-e*n)),oe=Math.PI*2;Ri=new Uint8Array(512);{let s=zn(7),t=[...Array(256).keys()];for(let e=255;e>0;e--){let n=s.i(e+1);[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Ri[e]=t[e&255]}Ah=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])});var jf={};Ad(jf,{CELL:()=>mn,CT:()=>He,Geo:()=>kn,H:()=>pt,HALF:()=>Be,N:()=>he,POIS:()=>Pi,SIZE:()=>Te,STEP:()=>Nc,W:()=>xt,bakeColor:()=>Uh,boxCol:()=>Is,buildWorld:()=>Dh,ceiling:()=>Lh,cylCol:()=>On,ground:()=>Li,hitN:()=>ye,near:()=>_o,pathD:()=>xo,push:()=>vo,ray:()=>Hn,slope:()=>Ii});function xo(s,t){let e=1e9,n=s+an(s*.03,t*.03)*9,i=t+an(s*.03+40,t*.03)*9;for(let[r,o]of u_)e=Math.min(e,f_(n,i,r,o));return e}function d_(s,t){let e=Math.hypot(s,t),n=Math.atan2(t,s),i=212+17*Math.sin(n*3+1)+11*Math.sin(n*5+.4)+an(s*.02,t*.02)*13,r=1-me(i-62,i+30,e),o=Zt(-13,9.5+fo(s*.0075+3,t*.0075)*17+fo(s*.035,t*.035,3)*3.4,r),a=Math.hypot(s+105,t+104);o+=52*Math.exp(-((a/40)**2))*(1+.22*fo(s*.05,t*.05,3))*r;let c=Math.hypot(s-108,t+112);o+=9*(1-me(28,62,c))*r;let l=Math.hypot(s-Ji.x,t-Ji.z)+an(s*.06,t*.06)*5;o=Zt(-4.5,o,me(Ji.r*.5,Ji.r*1.5,l)),o=Math.max(o,2.2-Math.hypot(s-Ji.x,t-Ji.z)*0-(Math.hypot(s-Ji.x,t-Ji.z)/6.5)**4*2),o>0&&(o=o*o/(o+1.6));for(let d of Pi)if(d.r){let u=Math.hypot(s-d.x,t-d.z);o=Zt(d.h,o,me(d.r*.72,d.r*1.45,u))}{let d=Math.hypot(s-214,(t-82)*.8)+an(s*.05,t*.05)*4;o=Zt(Math.min(o,-5.5),o,me(30,50,d))}return o}function pt(s,t){let e=(s+Be)/mn,n=(t+Be)/mn;if(e<0||n<0||e>=he-1||n>=he-1)return-13;let i=e|0,r=n|0;e-=i,n-=r;let o=r*he+i,a=xt.H,c=a[o],l=a[o+1],d=a[o+he],u=a[o+he+1];return c+(l-c)*e+(d-c)*n+(c-l-d+u)*e*n}function Ph(s){s.s=0,xt.cols.push(s);for(let t=Math.floor(s.x0/cn);t<=Math.floor(s.x1/cn);t++)for(let e=Math.floor(s.z0/cn);e<=Math.floor(s.z1/cn);e++){let n=Ih(t,e),i=xt.grid.get(n);i||xt.grid.set(n,i=[]),i.push(s)}return s}function _o(s,t,e,n){pr++,n.length=0;let i=Math.floor((s+e)/cn),r=Math.floor((t+e)/cn);for(let o=Math.floor((s-e)/cn);o<=i;o++)for(let a=Math.floor((t-e)/cn);a<=r;a++){let c=xt.grid.get(Ih(o,a));if(c)for(let l of c)l.s!==pr&&(l.s=pr,n.push(l))}return n}function Li(s,t,e,n=.3){let i=pt(s,t),r=0;_o(s,t,n+.1,zc);for(let o of zc){if(o.t===1){let l=o.r+n*.6;o.y1<=e+Nc&&o.y1>i&&(s-o.x)**2+(t-o.z)**2<l*l&&(i=o.y1,r=1);continue}let a=o.t===2?0:n*.7;if(s<o.x0-a||s>o.x1+a||t<o.z0-a||t>o.z1+a)continue;let c=o.t===2?p_(o,s,t):o.y1;c<=e+Nc+(o.t===2?.25:0)&&c>i&&(i=c,r=1)}return Li.mat=r,i}function vo(s,t,e,n){_o(s.x,s.z,t+.2,Oc);let i=!1;for(let r=0;r<2;r++)for(let o of Oc){if(o.t===2||s.y+Nc>=o.y1||s.y+e<=o.y0)continue;if(o.t===1){let h=s.x-o.x,f=s.z-o.z,p=Math.hypot(h,f),x=o.r+t;if(p<x){let g=p>1e-4?(x-p)/p:x;s.x+=h*g||x,s.z+=f*g,i=!0}continue}let a=It(s.x,o.x0,o.x1),c=It(s.z,o.z0,o.z1),l=s.x-a,d=s.z-c,u=l*l+d*d;if(u===0){let h=s.x-o.x0,f=o.x1-s.x,p=s.z-o.z0,x=o.z1-s.z,g=Math.min(h,f,p,x);g===h?s.x=o.x0-t:g===f?s.x=o.x1+t:g===p?s.z=o.z0-t:s.z=o.z1+t,i=!0}else if(u<t*t){u=Math.sqrt(u);let h=(t-u)/u;s.x+=l*h,s.z+=d*h,i=!0}}return i}function Lh(s,t,e,n){let i=1e9;_o(s,t,n,Oc);for(let r of Oc)r.t===0&&r.y0>=e&&s>r.x0-n*.6&&s<r.x1+n*.6&&t>r.z0-n*.6&&t<r.z1+n*.6&&(i=Math.min(i,r.y0));return i}function Hn(s,t,e,n,i,r,o,a){let c=o;ye.k=0,pr++;let l=Math.floor(s/cn),d=Math.floor(e/cn),u=n>0?1:-1,h=r>0?1:-1,f=Math.abs(n)>1e-9?cn/Math.abs(n):1e9,p=Math.abs(r)>1e-9?cn/Math.abs(r):1e9,x=Math.abs(n)>1e-9?(n>0?(l+1)*cn-s:l*cn-s)/n:1e9,g=Math.abs(r)>1e-9?(r>0?(d+1)*cn-e:d*cn-e)/r:1e9,m=0;for(;m<c;){let y=xt.grid.get(Ih(l,d));if(y){for(let _ of y)if(_.s!==pr){if(_.s=pr,_.t===1){let S=n*n+r*r;if(S<1e-9)continue;let b=s-_.x,C=e-_.z,U=b*n+C*r,I=U*U-S*(b*b+C*C-_.r*_.r);if(I<0)continue;let P=(-U-Math.sqrt(I))/S;if(P>0&&P<c){let F=t+i*P;F>_.y0&&F<_.y1&&(c=P,ye.x=(s+n*P-_.x)/_.r,ye.y=0,ye.z=(e+r*P-_.z)/_.r,ye.k=2)}continue}if(_.t===2){let S=_.ax?_.z1-_.z0:_.x1-_.x0,b=(_.h1-_.h0)/S,C=_.ax?e-_.z0:s-_.x0,U=_.ax?r:n,I=i-b*U;if(Math.abs(I)<1e-9)continue;let P=(_.h0+b*C-t)/I;if(P>0&&P<c){let F=s+n*P,O=e+r*P;if(F>=_.x0&&F<=_.x1&&O>=_.z0&&O<=_.z1){c=P;let k=Math.hypot(b,1);ye.x=_.ax?0:-b/k,ye.y=1/k,ye.z=_.ax?-b/k:0,ye.k=1}}continue}let v=0,M=c,w=-1,E=0,A=(S,b,C,U,I)=>{if(Math.abs(b)<1e-9)return S>C&&S<U;let P=(C-S)/b,F=(U-S)/b,O=-1;if(P>F){let k=P;P=F,F=k,O=1}return P>v&&(v=P,w=I,E=O),F<M&&(M=F),v<=M};A(s,n,_.x0,_.x1,0)&&A(t,i,_.y0,_.y1,1)&&A(e,r,_.z0,_.z1,2)&&w>=0&&v<c&&(c=v,ye.x=w===0?E:0,ye.y=w===1?E:0,ye.z=w===2?E:0,ye.k=1)}}x<g?(m=x,x+=f,l+=u):(m=g,g+=p,d+=h)}if(!a){let y=.3,_=0;for(;y<c;){let v=t+i*y-pt(s+n*y,e+r*y);if(v<0){let M=_,w=y;for(let U=0;U<7;U++){let I=(M+w)/2;t+i*I<pt(s+n*I,e+r*I)?w=I:M=I}c=Math.min(c,w);let E=s+n*c,A=e+r*c,S=pt(E-1,A)-pt(E+1,A),b=pt(E,A-1)-pt(E,A+1),C=Math.hypot(S,2,b);ye.x=S/C,ye.y=2/C,ye.z=b/C,ye.k=3;break}if(_=y,i>=0&&t+i*y>60)break;y+=Math.max(.6,v*.45)}}return c}function Fc(s,t,e,n,i,r,o,a,c,l,d){let u=(p,x,g,m)=>{x-p<.01||m-g<.01||(t==="x"?s.S(p,g,e-a/2,x,m,e+a/2,c,l):s.S(e-a/2,g,p,e+a/2,m,x,c,l))},h=(p,x,g,m,y,_,v=1)=>t==="x"?s.box(p,x,e,g,m,y,_,v):s.box(e,x,p,y,m,g,_,v),f=n;for(let[p,x,g,m,y]of d.sort((_,v)=>_[0]-v[0])){u(f,p,r,o),u(p,x,r,r+g),u(p,x,r+m,o),f=x;let _=(p+x)/2,v=r+(g+m)/2;h(p-.045,v,.14,m-g+.28,a+.14,we),h(x+.045,v,.14,m-g+.28,a+.14,we),h(_,r+m+.07,x-p+.42,.16,a+.18,we),y&&(h(_,r+g-.06,x-p+.36,.13,a+.3,we),h(_,v,.07,m-g,.06,we),h(_,v,x-p,.07,.06,we))}u(f,i,r,o)}function m_(s,t,e,n,i={}){let{w:r=8,d:o=7,fl:a=1,wall:c=$f[0],roof:l=Jf[0],open:d=!1,chest:u=.6,R:h}=i,f=pt(t,e);s.at(t,f,e,n);let p=r/2,x=o/2,g=3.1,m=.28;xt.foot.push([t,e,(n&1?o:r)+1.2,(n&1?r:o)+1.2]),s.S(-p-.2,-3,-x-.2,p+.2,.22,x+.2,dr,3),s.box(0,.24,0,r-.3,.06,o-.3,11566160,1);let y=d?2.6:1.5,_=d?0:(h()<.5?-1:1)*r*.16,v=a>1;for(let k=0;k<a;k++){let z=.22+k*g,q=z+g,J=Y=>[Y-.65,Y+.65,.95,2.2,1];Fc(s,"x",x-m/2,-p,p,z,q,m,c,4,k?[J(-r*.24),J(r*.24)]:[[_-y/2,_+y/2,0,2.45,0],...d?[]:[J(_>0?-r*.25:r*.25)]]),Fc(s,"x",-x+m/2,-p,p,z,q,m,c,4,k||r>8?[J(-r*.24),J(r*.24)]:[J(0)]),Fc(s,"z",p-m/2,-x+m,x-m,z,q,m,c,4,[J(0)]),Fc(s,"z",-p+m/2,-x+m,x-m,z,q,m,c,4,v?[]:[J(0)]);for(let Y of[-1,1])for(let rt of[-1,1])s.box(Y*(p-.08),(z+q)/2,rt*(x-.08),.3,g,.3,Qn,1);if(k)for(let Y of[-1,1])s.box(0,z,Y*(x-.04),r+.1,.24,.24,Qn,1),s.box(Y*(p-.04),z,0,.24,.24,o+.1,Qn,1);if(!k&&!d){let Y=_>0?-r*.25:r*.25;s.box(Y,1.05,x+.17,1.5,.24,.3,we,1);for(let rt=0;rt<6;rt++)s.ball(Y-.6+rt*.24,1.26+h()*.08,x+.17,.15,.15,.15,h.pick([16740193,16765286,16030402,7319125]),0,6,4)}if(k){let Y=-p+m+1.35,rt=-x+m,_t=x-m-1.6;s.S(Y,z-.18,-x+m,p-m,z+.04,x-m,11040332,1),s.S(-p+m,z-.18,_t,Y,z+.04,x-m,11040332,1),s.box(Y+.04,z+.5,(rt+_t)/2,.08,.08,_t-rt,we,1);for(let Tt=0;Tt<5;Tt++)s.box(Y+.04,z+.25,rt+(_t-rt)*Tt/4.2+.2,.07,.5,.07,we,1);let St=11;for(let Tt=0;Tt<St;Tt++){let N=rt+.3+(_t-rt-.3)*Tt/St,X=g*(Tt+1)/St;s.box(-p+m+.65,z-g+X-.09,N+(_t-rt-.3)/St/2,1.2,.18,(_t-rt-.3)/St+.04,12157525,1)}s.R(-p+m,rt+.2,Y,_t,"z",z-g+.1,z+.04)}}let M=.22+a*g,w=o*.42+.3,E=.55;s.S(-p,M-.04,-x,p,M+.12,x,10120008,1);let A=w/(x+E*0),S=M+.1-E*A,b=(k,z,q,J,Y,rt)=>s.quad(k,z,q,J,Y,rt),C=p+.45,U=.2;for(let k of[1,-1]){let z=k*(x+E),q=[-C*k,S,z],J=[C*k,S,z],Y=[C*k,M+.1+w,0],rt=[-C*k,M+.1+w,0];b(q,J,Y,rt,l,2),b([q[0],q[1]-U,q[2]],[rt[0],rt[1]-U,rt[2]],[Y[0],Y[1]-U,Y[2]],[J[0],J[1]-U,J[2]],Qn,1),b([q[0],q[1]-U,q[2]],[J[0],J[1]-U,J[2]],J,q,we,1),b([J[0],J[1]-U,J[2]],[Y[0],Y[1]-U,Y[2]],Y,J,we,1),b([rt[0],rt[1]-U,rt[2]],[q[0],q[1]-U,q[2]],q,rt,we,1)}s.box(0,M+.14+w,0,r+1,.2,.34,Qn,1),s.R(-C,0,C,x+E,"z",M+.1+w,S),s.R(-C,-x-E,C,0,"z",S,M+.1+w);for(let k of[1,-1]){let z=k*(p-.02);s.quad([z,M+.1,k*x],[z,M+.1,-k*x],[z,M+.1+w,0],[z,M+.1+w,0],c,4),s.box(z+k*.04,M+.1+w*.38,0,.1,.8,.8,16764792,5),s.box(z+k*.09,M+.1+w*.38,0,.08,.08,.95,we,1),s.box(z+k*.09,M+.1+w*.38,0,.08,.95,.08,we,1)}if(!d){let k=p*.5,z=-x*.45;s.S(k-.4,M,z-.4,k+.4,M+w+.9,z+.4,11102031,3),s.box(k,M+w+.95,z,1,.16,1,dr,3)}let I=_+(_>0?-1:1)*(y/2+.45);s.box(I,2.35,x+.2,.08,.08,.4,Bn,0),s.box(I,2.12,x+.34,.2,.3,.2,16761963,5);{let k=s.W(I,x+.36);xt.lamps.push([k[0],f+2.12,k[1]])}let P=[[_,x+1.8],[_,x-1.1]],F=.28;if(d)s.S(p-2.3,.2,-x+.5,p-.5,1.3,-x+1.8,14925154,1),s.S(p-2.1,1.3,-x+.6,p-.8,2.2,-x+1.7,14925154,1),s.S(-p+.5,.2,-x+.5,-p+1.6,1.1,-x+1.6,we,1);else{let k=p-1.5,z=-x+1.5;s.box(k,1,z,1.5,.1,1,we,1),s.C(k-.75,.2,z-.5,k+.75,1.05,z+.5);for(let q of[-.6,.6])for(let J of[-.36,.36])s.box(k+q,.6,z+J,.1,.75,.1,Qn,1);s.box(k,1.16,z,.16,.22,.16,16766346,5),s.box(0,.275,.2,2.4,.02,1.8,h.pick([12076890,3112836,14195516]),7),s.S(p-.65,.2,.6,p-.3,2.1,1.9,Qn,1);for(let q=0;q<3;q++)s.box(p-.72,.65+q*.55,1.25,.14,.3,1,h.pick([12076890,3112836,14725200]),0)}let O=.28+g*(a-1);li(s,_*.2,F,-.2,P),r>8&&li(s,-p+2.2,F,x-1.5,P),a>1?(li(s,p-1.6,O,x-1.4),h()<.75?li(s,p-1.4,O,-x+1.2,null,!0):li(s,p-1.6,O,-x+1.4)):h()<u&&li(s,-p+1.3,F,-x+1.2+(d?1.6:0),P,!0),xt.houses.push({x:t,z:e,w:n&1?o:r,d:n&1?r:o,roof:l})}function go(s,t,e,n,i,r){s.at(0,0,0);let o=Math.cos(i),a=Math.sin(i),c=(h,f,p)=>[t+h*o+p*a,e+f,n-h*a+p*o],l=[[-2.5,.62,.22],[-1.7,.92,.06],[-.6,1.06,0],[.6,1,.03],[1.7,.7,.16],[2.5,.34,.36],[3,.04,.55]],d=.09,u=l.map(([h,f,p])=>({a:h,w:f,t:.62+p,b:-.3+p*.75}));for(let h=0;h<u.length-1;h++){let f=u[h],p=u[h+1];for(let x of[1,-1]){let g=(_,v,M,w,E,A=1)=>x>0?s.quad(_,v,M,w,E,A):s.quad(v,_,w,M,E,A);g(c(f.a,f.b,x*f.w*.55),c(p.a,p.b,x*p.w*.55),c(p.a,p.t,x*p.w),c(f.a,f.t,x*f.w),r);let m=Math.max(0,f.w-d),y=Math.max(0,p.w-d);g(c(p.a,p.b+.12,x*y*.55),c(f.a,f.b+.12,x*m*.55),c(f.a,f.t,x*m),c(p.a,p.t,x*y),13212264),g(c(f.a,f.t,x*(f.w+.04)),c(p.a,p.t,x*(p.w+.04)),c(p.a,p.t+.05,x*(y-.03)),c(f.a,f.t+.05,x*(m-.03)),15983816)}s.quad(c(f.a,f.b+.14,f.w*.55),c(p.a,p.b+.14,p.w*.55),c(p.a,p.b+.14,-p.w*.55),c(f.a,f.b+.14,-f.w*.55),11041362,1)}{let h=u[0];s.quad(c(h.a,h.b,-h.w*.55),c(h.a,h.b,h.w*.55),c(h.a,h.t+.05,h.w),c(h.a,h.t+.05,-h.w),r,1)}for(let h of[-1.4,.2]){let f=c(h,.34,0);s.box(f[0],f[1],f[2],.42,.08,1.85,we,1,i)}{let h=c(-.6,.72,.2);s.box(h[0],h[1],h[2],3,.07,.07,we,1,i+.12)}Is(t-1.3,e-.6,n-1.3,t+1.3,e+.5,n+1.3)}function Dh(){for(let u=0;u<he;u++)for(let h=0;h<he;h++)xt.H[u*he+h]=d_(h*mn-Be,u*mn-Be);let s=zn(42),t={},e=u=>t[u]??=new kn,n,i=(u,h,f,p)=>m_(n,u,h,f,{wall:s.pick($f),roof:s.pick(Jf),R:s,...p});{n=e("town");let[u,h]=[-20,72];{let p=pt(u,h);n.at(u,p,h),n.S(-2.2,-1,-2.2,2.2,13,2.2,15257518,3);for(let x of[.4,5,9.4])n.box(0,x,0,4.8,.5,4.8,11571064,3);n.S(-2.6,13,-2.6,2.6,13.5,2.6,11571064,3);for(let x of[-1,1])for(let g of[-1,1])n.S(x*2-.3,13.5,g*2-.3,x*2+.3,16.6,g*2+.3,15257518,3);n.S(-2.6,16.6,-2.6,2.6,17,2.6,11571064,3),n.cyl(0,17,0,3.2,.05,5,4,4161420,2),n.ball(0,22.2,0,.3,.3,.3,16765562,5,8,6),n.cyl(0,14,0,.9,.6,1.5,12,14129724,0);for(let[x,g]of[[0,1],[1,0],[0,-1],[-1,0]])n.at(u,p,h,[[0,1],[1,0],[0,-1],[-1,0]].findIndex(m=>m[0]===x&&m[1]===g)),n.box(0,11.2,2.22,2.6,2.6,.16,7031354,1),n.box(0,11.2,2.32,2.2,2.2,.08,16770733,5),n.box(0,11.6,2.38,.14,1,.05,3812412),n.box(.3,11.2,2.38,.75,.14,.05,3812412);n.at(u,p,h),li(n,0,13.5,0,null,!0),li(n,0,0,4.5)}let f=[[-20,-16,0,{w:9,d:8,fl:2}],[-6,-25,0,{w:8,d:7}],[8,-25,0,{w:8,d:7,fl:2}],[22,-14,3,{w:9,d:7,fl:2}],[25,2,3,{w:8,d:7}],[20,18,2,{w:9,d:7,fl:2}],[5,26,2,{w:10,d:8,fl:2}],[-11,25,2,{w:8,d:7}],[-25,14,1,{w:9,d:8,fl:2}],[-27,-1,1,{w:7,d:7}]];for(let[p,x,g,m]of f)i(u+p,h+x,g,m);mo(n,u-9,h-6,1,15229004),mo(n,u+9,h-7,3,3119764),mo(n,u+8,h+9,3,15774012);for(let[p,x]of[[-8,8],[8,-13],[-9,-13],[14,4],[-15,4],[0,14]])Cs(n,u+p,h+x);{let p=u-9,x=h+12,g=pt(p,x);n.at(p,g,x).cyl(0,0,0,1.1,1.1,.9,12,dr,3,!1).cyl(0,.7,0,.95,.95,.02,12,2985888);for(let m of[-1,1])n.box(m*.95,1.4,0,.12,2,.12,we,1);n.cyl(0,2.3,0,1.5,.05,.9,4,13127740,2),On(p,x,1.1,g,g+.95)}for(let[p,x]of[[-14,-8],[15,-5],[13,13],[-19,6]])po(n,u+p,h+x),po(n,u+p+.9,h+x+.3);Rs(n,u+16.5,h-6),Rs(n,u-17,h-9,1.3,.3)}{n=e("harbor");let u=146,h=78;i(u-14,h-14,0,{w:8,d:7,fl:2,roof:4161420}),i(u-1,h-18,0,{w:8,d:7,roof:4161420}),i(u-19,h+2,1,{w:9,d:7,fl:2,roof:14250303}),i(u-13,h+17,2,{w:10,d:8,open:!0,wall:12017738,roof:6057882}),i(u+9,h-11,3,{w:7,d:7,roof:13127740});let f=u+12;n.at(0,0,0);for(let p=0;p<22;p++){let x=f+p*2;if(n.box(x,1.5,h+3,1.94,.16,4.4,p%2?11041362:10252105,1),p%3===0)for(let g of[-1,1])n.cyl(x,-9,h+3+g*2.1,.18,.18,p%6?10.8:11.6,7,Qn,1)}Is(f-1,1.2,h+.8,f+43,1.58,h+5.2);for(let p=0;p<3;p++)g_(n,f+8+p*14,1.58,h+1.1);xt.loot.push({x:f+12,y:1.6,z:h+3},{x:f+26,y:1.6,z:h+3}),xt.chests.push({x:f+41,y:1.58,z:h+3,r:-Math.PI/2}),go(n,f+16,.1,h+8,.2,14243647),go(n,f+28,.1,h-2.2,2.9,3119764),go(n,f+6,.1,h-2.6,.1,15774012),go(n,u+20,.1,h-24,1.1,6057882);for(let[p,x]of[[3,-3],[4.4,-3.2],[2,12],[-4,7]])Rs(n,u+p,h+x,1.2,s.r(0,.4));Rs(n,u+3.5,h-3.1,1,.2,1.2);for(let[p,x]of[[6,6],[7,7],[-7,-7],[10,-2]])po(n,u+p,h+x);mo(n,u-3,h+3,1,4161456);for(let[p,x]of[[-7,10],[7,0],[-9,-6]])Cs(n,u+p,h+x)}{n=e("farm");let u=-138,h=42;i(u-12,h-18,0,{w:12,d:9,open:!0,wall:11883071,roof:7162460,chest:1}),i(u+9,h-18,0,{w:9,d:8,fl:2,roof:14250303}),i(u+20,h-3,3,{w:8,d:7,roof:4161420});{let f=u-20,p=h+4,x=pt(f,p);n.at(f,x,p).cyl(0,-1,0,3.1,2.1,9.5,14,16248800,4).cyl(0,-.5,0,3.3,3.2,1.2,14,dr,3,!1).cyl(0,8.5,0,2.6,.1,2.8,14,13127740,2).box(0,1.1,2.75,1.2,2.2,.5,we,1).box(0,5,2.45,.9,.9,.3,16764792,5),On(f,p,2.7,x-1,x+8.5),xt.spin.push({x:f,y:x+7.8,z:p+2.75,k:"mill"})}for(let[f,p]of[[-2,-12],[-4,-10],[2,-9],[18,-12]]){let x=u+f,g=h+p,m=pt(x,g);n.at(x,m,g).cyl(0,0,0,.9,.9,1.3,12,14925154,1),On(x,g,.9,m,m+1.3)}Rh(n,u-16,h-5,u+14,h-5),Rh(n,u-16,h+24,u+14,h+24),Rh(n,u+14,h-5,u+14,h+24),xt.loot.push(...[[0,5],[-8,14],[8,17]].map(([f,p])=>({x:u+f,y:pt(u+f,h+p),z:h+p}))),xt.chests.push({x:u-20,y:pt(u-20,h+9),z:h+9,r:0}),Cs(n,u+3,h-9),Cs(n,u-6,h-8)}{n=e("peak");let u=-105,h=-104;i(u,h-2,0,{w:9,d:8,fl:2,wall:11566160,roof:15265526,chest:1}),Cs(n,u+6,h+5),Rs(n,u-6,h+3);{let f=pt(u-5,h+6);n.at(u-5,f,h+6).cyl(0,0,0,.05,.05,4,6,we),n.quad([0,3.9,0],[1.6,3.7,0],[1.6,2.9,0],[0,2.8,0],15229004,7),n.quad([1.6,3.7,0],[0,3.9,0],[0,2.8,0],[1.6,2.9,0],15229004,7)}xt.chests.push({x:u+7,y:pt(u+7,h-3),z:h-3,r:1.5})}{n=e("ruins");let u=108,h=-112,f=14273976,p=12562076,x=(g,m,y)=>{let _=u+g,v=h+m,M=pt(_,v);n.at(_,M,v).box(0,.2,0,1.7,.5,1.7,p,3).cyl(0,.4,0,.62,.52,y,10,f,3),y>5&&n.box(0,.4+y+.2,0,1.5,.4,1.5,p,3),On(_,v,.65,M-.5,M+y+.4+(y>5?.4:0))};for(let g=0;g<10;g++){let m=g/10*oe;x(Math.cos(m)*14,Math.sin(m)*14,[6,6,3,6,1.6,6,4.2,6,2,6][g])}{let g=pt(u,h);n.at(u,g,h);for(let m=0;m<3;m++)n.S(-5+m*1.2,-1,-5+m*1.2,5-m*1.2,.45*(m+1),5-m*1.2,m%2?f:p,3);n.cyl(0,1.35,0,.7,.45,1,8,p,3),n.ball(0,3.4,0,.55,.9,.55,8319196,5,6,4),n.C(-.7,1.3,-.7,.7,2.4,.7),xt.spin.push({x:u,y:g+3.4,z:h,k:"glow"}),xt.chests.push({x:u,y:g+1.35,z:h+1.9,r:0})}for(let[g,m,y,_,v]of[[-20,-6,.8,7,3.2],[-20,5,.8,4,1.6],[20,3,.8,9,3.8],[4,-21,9,.8,3.4],[-9,-20,4,.8,1.8],[6,21,6,.8,2.4]]){let M=u+g,w=h+m,E=pt(M,w);n.at(M,E,w).S(-y/2,-2,-_/2,y/2,v,_/2,f,3),y>_?n.S(-y/2,v,-_/2,-y/6,v+.9,_/2,f,3):n.S(-y/2,v,-_/2,y/2,v+.9,-_/6,f,3)}{let g=u-1,m=h+24,y=pt(g,m);n.at(g,y,m),n.S(-3,-1,-.6,-1.9,4.6,.6,f,3),n.S(1.9,-1,-.6,3,4.6,.6,f,3),n.S(-3.2,4.6,-.75,3.2,5.6,.75,p,3)}xt.loot.push(...[[9,0],[-9,3],[0,-10],[16,16],[-17,10]].map(([g,m])=>({x:u+g,y:pt(u+g,h+m),z:h+m}))),xt.chests.push({x:u+18.5,y:pt(u+18.5,h+3),z:h+3,r:-1.57})}{n=e("lake");let u=8,h=-34,f=pt(u,h);n.at(u,f,h),n.S(-2.6,-2,-2.6,2.6,.3,2.6,dr,3);for(let p of[-1,1])for(let x of[-1,1])n.cyl(p*2,.3,x*2,.2,.2,3,8,12076890,0),On(u+p*2,h+x*2,.22,f,f+3.3);n.S(-2.5,3.3,-2.5,2.5,3.5,2.5,Qn,1),n.cyl(0,3.5,0,4,.1,2.2,4,13127740,2),n.box(0,2.9,0,.4,.5,.4,16761963,5),xt.chests.push({x:u,y:f+.3,z:h-.6,r:0});for(let p=0;p<22;p++)n.at(0,0,0).box(u,1.25+Math.sin(p/21*Math.PI)*.7,h+5+p*1.5,2.4,.14,1.42,p%2?11041362:10252105,1);for(let p of[-1,1])for(let x=0;x<8;x++){let g=x*3/21;n.box(u+p*1.2,1.8+Math.sin(g*Math.PI)*.7,h+5+x*4.5,.14,1.2,.14,12076890)}for(let p=0;p<11;p++){let x=1.32+Math.sin(p*2/21*Math.PI)*.7;Is(u-1.2,x-.5,h+4.3+p*3,u+1.2,x,h+7.3+p*3)}xt.loot.push({x:u,y:2.05,z:h+20})}{n=e("grove");let u=92,h=-12;i(u-7,h-5,1,{w:8,d:7,wall:11566160,roof:9063011,chest:1}),i(u+8,h+2,3,{w:8,d:7,fl:2,wall:11566160,roof:14250303}),Cs(n,u,h-1),po(n,u-1,h-8),Rs(n,u+1,h+8),xt.loot.push({x:u,y:pt(u,h+5),z:h+5})}{n=e("camp");let u=-24,h=-142;Ch(n,u-8,h-4,1,15229004,s),Ch(n,u+8,h-5,3,15774012,s),Ch(n,u+1,h-11,0,3119764,s),i(u-14,h+10,1,{w:8,d:7,wall:11566160,roof:4161420,chest:1});{let f=pt(u,h);n.at(u,f,h);for(let p=0;p<9;p++){let x=p/9*oe;n.ball(Math.cos(x)*.9,.1,Math.sin(x)*.9,.26,.2,.26,dr,3,6,4)}for(let p=0;p<4;p++)n.box(0,.22,0,1.3,.18,.18,Qn,1,p*.8);xt.spin.push({x:u,y:f+.3,z:h,k:"fire"}),xt.lamps.push([u,f+.6,h])}for(let[f,p]of[[3,3],[-3,3]])n.at(0,0,0),Kf(n,u+f,h+p,2.2,.5,.5,we,1,f>0?.7:-.7);Rs(n,u+12,h+4),po(n,u+11,h+6),xt.chests.push({x:u+1,y:pt(u+1,h+13),z:h+13,r:3.1}),xt.loot.push({x:u+6,y:pt(u+6,h+8),z:h+8})}{n=e("light");let u=48,h=176,f=pt(u,h);n.at(u,f,h);for(let p=0;p<5;p++)n.cyl(0,-1+p*3.6,0,3-p*.28,3-(p+1)*.28,3.6,16,p%2?14241855:16248800,4,!1);n.cyl(0,17,0,2.4,2.4,.35,16,Bn,0),n.cyl(0,17.3,0,1,1,2,10,16767370,5);for(let p=0;p<8;p++){let x=p/8*oe;n.box(Math.cos(x)*1.4,18.3,Math.sin(x)*1.4,.1,2,.1,Bn),n.box(Math.cos(x)*2.25,17.8,Math.sin(x)*2.25,.06,.9,.06,Bn)}n.cyl(0,19.3,0,1.9,.05,1.7,16,14241855,2),n.box(0,1.1,2.75,1.2,2.3,.5,we,1),On(u,h,2.6,f-1,f+17.35),xt.spin.push({x:u,y:f+18.3,z:h,k:"beam"}),xt.chests.push({x:u+1.7,y:f+17.35,z:h,r:1.5}),i(u-9,h-3,1,{w:8,d:7,wall:16248800,roof:14241855,chest:1}),Cs(n,u-3,h+6),xt.loot.push({x:u+6,y:pt(u+6,h+3),z:h+3},{x:u+2,y:pt(u+2,h-8),z:h-8})}{n=e("beach");let u=-96,h=150;i(u,h-7,0,{w:8,d:7,wall:16248800,roof:4161420,chest:1}),mo(n,u+9,h+2,3,15229004);for(let f=0;f<4;f++){let p=u-8+f*5,x=h+6+f%2*2,g=pt(p,x);n.at(p,g,x).cyl(0,0,0,.05,.05,2.5,6,16777215),n.cyl(0,2.1,0,1.5,.05,.6,8,[15229004,15774012,3119764,16030402][f],7),On(p,x,.08,g,g+2),n.box(1.1,.15,.4,.8,.08,1.9,[15774012,3119764,15229004,16777215][f],7,.2)}go(n,u-14,pt(u-14,h+6)+.35,h+6,.6,3119764),xt.chests.push({x:u+4,y:pt(u+4,h+11),z:h+11,r:3})}for(let[u,h]of[[38,32],[-70,-20],[60,-62],[-62,108],[125,28],[-66,-150],[0,135],[-172,-20],[165,-60]])if(pt(u,h)>.5){let f=pt(u,h);xt.vents.push({x:u,y:f,z:h})}let r=(u,h,f)=>{for(let p of xt.foot)if(Math.abs(u-p[0])<p[2]/2+f&&Math.abs(h-p[1])<p[3]/2+f)return!1;for(let p of xt.vents)if(Math.hypot(u-p.x,h-p.z)<5)return!1;return _o(u,h,f,zc),!zc.length},o=[],a=new Map,c=(u,h)=>Math.floor(u/6)*1e3+Math.floor(h/6),l=(u,h,f)=>{for(let p=-1;p<2;p++)for(let x=-1;x<2;x++)for(let g of a.get(c(u+p*6,h+x*6))||[])if(Math.hypot(g.x-u,g.z-h)<f)return!1;return!0},d=u=>{xt.trees.push(u);let h=c(u.x,u.z);(a.get(h)||a.set(h,[]).get(h)).push(u)};for(let u=0;u<14e3&&xt.trees.length<780;u++){let h=s.r(-230,230),f=s.r(-230,230),p=pt(h,f);if(p<.9||Ii(h,f)>.62)continue;let x=Math.hypot(h-95,f+10),g=Math.hypot(h+24,f+142),m=Math.hypot(h+105,f+104),y=Math.hypot(h+138,f-42),_=.1+me(.05,.35,fo(h*.018+9,f*.018,3))*.75,v=0;x<62?(_=.95,v=1):g<62||m<75?(_=g<62?.9:.5,v=2):p<3.2&&(v=3,_=.22);for(let w of Pi)w.r&&Math.hypot(h-w.x,f-w.z)<w.r*.85&&(_=Math.min(_,.12));if((y<40||p>38)&&(_=0),s()>_||xo(h,f)<3.2||!r(h,f,2)||!l(h,f,v===2?3:4))continue;let M=s.r(.8,1.35)*(v===2?1.1:1);d({x:h,y:p,z:f,k:v,s:M,r:s()*oe,c:s()}),On(h,f,(v===3?.22:.34)*M,p-1,p+(v===3?6:4)*M)}for(let u=0;u<5e3&&xt.rocks.length<260;u++){let h=s.r(-240,240),f=s.r(-240,240),p=pt(h,f);if(p<-2.5||xo(h,f)<3||!r(h,f,2.2))continue;let x=Ii(h,f);if(s()>.12+x*.9)continue;let g=s()<.3,m=g?s.r(1.3,2.6):s.r(.35,.9);xt.rocks.push({x:h,y:p,z:f,s:m,r:s()*oe,h:s.r(.7,1.2),c:s()}),m>.6&&On(h,f,m*.86,p-1,p+m*.78)}for(let u=0;u<5e3&&xt.bushes.length<340;u++){let h=s.r(-230,230),f=s.r(-230,230),p=pt(h,f);p<1.5||p>36||Ii(h,f)>.6||xo(h,f)<2.4||Math.hypot(h+138,f-46)<30||!r(h,f,1.2)||xt.bushes.push({x:h,y:p,z:f,s:s.r(.6,1.15),r:s()*oe,c:s(),k:Math.hypot(h-95,f+10)<62?1:0})}for(let u=0,h=0;u<3e3&&h<62;u++){let f=s.r(-200,200),p=s.r(-200,200);pt(f,p)<1.2||Ii(f,p)>.5||!r(f,p,1)||xt.loot.some(x=>Math.hypot(x.x-f,x.z-p)<14)||(h++,xt.loot.push({x:f,y:pt(f,p),z:p}))}for(let u=0,h=0;u<3e3&&h<14;u++){let f=s.r(-200,200),p=s.r(-200,200);pt(f,p)<1.2||Ii(f,p)>.35||!r(f,p,1.5)||xt.chests.some(x=>Math.hypot(x.x-f,x.z-p)<32)||(h++,xt.chests.push({x:f,y:pt(f,p),z:p,r:s()*oe}))}return t}function g_(s,t,e,n){s.at(t,e,n).cyl(0,0,0,.08,.06,2.2,6,Bn).box(0,2.4,0,.3,.4,.3,16761963,5).cyl(0,2.6,0,.32,.03,.24,4,Bn),xt.lamps.push([t,e+2.4,n])}function Uh(){let s=new Uint8Array(He*He*4),t=M=>[M>>16&255,M>>8&255,M&255],e=t(15980964),n=t(13215863),i=t(5083014),r=t(7316804),o=t(10272847),a=t(5212741),c=t(10521990),l=t(8153970),d=t(16054268),u=t(13608566),h=t(13213763),f=t(11563066),p=t(5999189),x=t(9400240),g=t(7836234),m=t(14271394),y=(M,w,E)=>{E=It(E),M[0]+=(w[0]-M[0])*E,M[1]+=(w[1]-M[1])*E,M[2]+=(w[2]-M[2])*E};for(let M=0;M<He;M++)for(let w=0;w<He;w++){let E=(w+.5)/He*Te-Be,A=(M+.5)/He*Te-Be,S=(M*He+w)*4,b=pt(E,A),C,U=0;if(b<-3){C=i.slice(),y(C,n,me(-9,-2,b)*.5),s[S]=C[0],s[S+1]=C[1],s[S+2]=C[2],s[S+3]=0;continue}let I=an(E*.045,A*.045),P=an(E*.4,A*.4),F=Ii(E,A);C=r.slice(),y(C,o,me(-.3,.7,I)),y(C,a,me(.1,.8,an(E*.02+50,A*.02))*.7),U=1;let O=Math.hypot(E-95,A+10)+I*10,k=Math.hypot(E+24,A+142)+I*12,z=Math.hypot(E+105,A+104)+I*8;y(C,h,1-me(45,72,O)),y(C,f,(1-me(40,66,O))*me(0,.8,P+I)*.6),y(C,p,(1-me(45,75,k))*.8);let q=Math.abs(E+139),J=A-52;if(q<14.5&&Math.abs(A-51.5)<14){let X=Math.sin(E*2.1);y(C,g,.8),X>-.25&&y(C,x,.95),U=X>-.25?1.5:.15}let Y=me(26,33,b+I*3+P);y(C,d,Y),U*=1-Y;let rt=me(.55,.85,F+P*.1);y(C,c,rt),y(C,l,rt*me(-.2,.6,an(E*.1,b*.6))),U*=1-rt;let _t=1-me(1.1,2.1,b+I*.5);if(y(C,e,_t),U*=1-_t,y(C,n,1-me(-.2,.55,b)),y(C,i,1-me(-5,-.6,b)),b>0){let X=xo(E,A)+P*.5,st=1-me(1.3,2.4,X);y(C,u,st*(1-Y*.7)),U*=1-me(.1,.5,st)}let St=Math.hypot(E+20,A-72)+P;if(St<19){let X=1-me(16.5,18.5,St);y(C,m,X);let st=Math.atan2(A-72,E+20),at=Math.floor(St/1.6),ct=Math.abs((st*(at*1.7+2)/1.5+at*.5)%1),Pt=Math.min(ct,1-ct)*1.4*Math.min(1,St*.2),Jt=St/1.6%1;(Math.min(Jt,1-Jt)<.1||Pt<.07)&&y(C,c,.32*X),U*=1-X}let Tt=Math.hypot(E-108,A+112);Tt<13&&(y(C,t(13352358),.7*(1-me(10,13,Tt+P))),U*=me(9,13,Tt));let N=1+P*.035+an(E*1.7,A*1.7)*.03;s[S]=It(C[0]*N,0,255),s[S+1]=It(C[1]*N,0,255),s[S+2]=It(C[2]*N,0,255),s[S+3]=It(U*170,0,255)}let _=M=>(M+Be)/Te*He,v=(M,w,E,A,S)=>{let b=_(M),C=_(w),U=E/Te*He;for(let I=Math.max(0,C-U|0);I<Math.min(He,C+U+1);I++)for(let P=Math.max(0,b-U|0);P<Math.min(He,b+U+1);P++){let F=Math.hypot(P+.5-b,I+.5-C)/U;if(F>1)continue;let O=(I*He+P)*4,k=1-A*(1-F*F);s[O]*=k,s[O+1]*=k,s[O+2]*=k+(1-k)*.18,S&&F<S&&(s[O+3]=0)}};for(let M of xt.trees)v(M.x,M.z,M.k===3?1.2:2.8*M.s,.3,0);for(let M of xt.rocks)v(M.x,M.z,M.s*1.6,.35,.5);for(let M of xt.bushes)v(M.x,M.z,M.s*1.5,.28,0);for(let[M,w,E,A]of xt.foot){let S=_(M-E/2-1),b=_(M+E/2+1),C=_(w-A/2-1),U=_(w+A/2+1);for(let I=C|0;I<U;I++)for(let P=S|0;P<b;P++){let F=(I*He+P)*4,O=Math.min(P-S,b-P,I-C,U-I)/He*Te,k=1-.4*me(0,1.6,O);s[F]*=k,s[F+1]*=k,s[F+2]*=k,s[F+3]*=1-me(.1,.8,O)}}for(let M of xt.vents)v(M.x,M.z,2.6,.5,.95);return s}var Te,he,Be,mn,Pi,u_,f_,Ji,xt,Ii,cn,Ih,pr,Is,On,p_,Nc,zc,Oc,ye,Uc,kn,$f,Jf,we,Qn,dr,Bn,li,Kf,po,Rs,Cs,Rh,mo,Ch,He,Ps=tu(()=>{Ci();Te=560,he=281,Be=Te/2,mn=Te/(he-1),Pi=[{n:"Old Quarter",x:-20,z:72,r:44,h:6.5},{n:"Saltwick",x:146,z:78,r:36,h:2.6},{n:"Lavender Rows",x:-138,z:42,r:44,h:8},{n:"Frostcap",x:-105,z:-104,r:13,h:47},{n:"Stoneveil",x:108,z:-112,r:34,h:17},{n:"Mirror Lake",x:8,z:-34,r:0,h:0},{n:"Cinder Grove",x:92,z:-12,r:17,h:8},{n:"Tanglewood",x:-24,z:-142,r:24,h:8},{n:"Candle Point",x:48,z:176,r:17,h:9},{n:"Gullwing Beach",x:-96,z:150,r:15,h:3}],u_=[[0,1],[0,2],[0,6],[6,1],[6,4],[2,9],[0,8],[7,4],[2,7],[0,9]].map(([s,t])=>[Pi[s],Pi[t]]),f_=(s,t,e,n)=>{let i=n.x-e.x,r=n.z-e.z,o=It(((s-e.x)*i+(t-e.z)*r)/(i*i+r*r));return Math.hypot(s-e.x-i*o,t-e.z-r*o)};Ji={x:8,z:-34,r:37};xt={H:new Float32Array(he*he),cols:[],grid:new Map,trees:[],rocks:[],bushes:[],houses:[],loot:[],chests:[],vents:[],lamps:[],spin:[],foot:[]};Ii=(s,t)=>Math.hypot(pt(s+1,t)-pt(s-1,t),pt(s,t+1)-pt(s,t-1))/2,cn=8,Ih=(s,t)=>(s+512)*1024+t+512,pr=0;Is=(s,t,e,n,i,r)=>Ph({t:0,x0:s,y0:t,z0:e,x1:n,y1:i,z1:r}),On=(s,t,e,n,i)=>Ph({t:1,x:s,z:t,r:e,y0:n,y1:i,x0:s-e,x1:s+e,z0:t-e,z1:t+e});p_=(s,t,e)=>{let n=s.ax?It((e-s.z0)/(s.z1-s.z0)):It((t-s.x0)/(s.x1-s.x0));return Zt(s.h0,s.h1,n)},Nc=.55,zc=[];Oc=[];ye={x:0,y:1,z:0,k:0};Uc=s=>{let t=e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4);return[t(s>>16&255),t(s>>8&255),t(s&255)]},kn=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.ix=[],this.o=[0,0,0],this.q=0}at(t,e,n,i=0){return this.o=[t,e,n],this.q=i&3,this}T(t,e){return this.q===0?[t,e]:this.q===1?[e,-t]:this.q===2?[-t,-e]:[-e,t]}v(t,e,n,i,r,o,a,c){let l=this.T(t,n),d=this.T(i,o);return this.p.push(l[0]+this.o[0],e+this.o[1],l[1]+this.o[2]),this.n.push(d[0],r,d[1]),this.c.push(a[0],a[1],a[2]),this.m.push(c),this.p.length/3-1}quad(t,e,n,i,r,o=0){r=typeof r=="number"?Uc(r):r;let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],l=[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],d=Math.hypot(...l)||1;l=l.map(h=>h/d);let u=[t,e,n,i].map(h=>this.v(...h,...l,r,o));return this.ix.push(u[0],u[1],u[2],u[0],u[2],u[3]),this}tri(t,e,n,i,r=0){return this.quad(t,e,n,n,i,r)}box(t,e,n,i,r,o,a,c=0,l=0,d=0,u=0){a=Uc(a);let h=i/2,f=r/2,p=o/2,x=Math.cos(l),g=Math.sin(l),m=Math.cos(d),y=Math.sin(d),_=Math.cos(u),v=Math.sin(u),M=([E,A,S])=>{let b=E*_-A*v,C=E*v+A*_;return E=b,A=C,C=A*m-S*y,b=A*y+S*m,A=C,S=b,b=E*x+S*g,C=-E*g+S*x,[b+t,A+e,C+n]},w=(E,A,S,b)=>this.quad(M(E),M(A),M(S),M(b),a,c);return w([-h,-f,p],[h,-f,p],[h,f,p],[-h,f,p]),w([h,-f,-p],[-h,-f,-p],[-h,f,-p],[h,f,-p]),w([h,-f,p],[h,-f,-p],[h,f,-p],[h,f,p]),w([-h,-f,-p],[-h,-f,p],[-h,f,p],[-h,f,-p]),w([-h,f,p],[h,f,p],[h,f,-p],[-h,f,-p]),w([-h,-f,-p],[h,-f,-p],[h,-f,p],[-h,-f,p]),this}cyl(t,e,n,i,r,o,a,c,l=0,d=!0){c=Uc(c);let u=[];for(let h=0;h<=a;h++){let f=h/a*oe,p=Math.cos(f),x=Math.sin(f),g=(i-r)/o,m=Math.hypot(1,g);u.push(this.v(t+p*i,e,n+x*i,p/m,g/m,x/m,c,l),this.v(t+p*r,e+o,n+x*r,p/m,g/m,x/m,c,l))}for(let h=0;h<a;h++){let f=h*2;this.ix.push(u[f],u[f+1],u[f+2],u[f+2],u[f+1],u[f+3])}if(d&&r>0){let h=this.v(t,e+o,n,0,1,0,c,l),f=null;for(let p=0;p<=a;p++){let x=p/a*oe,g=this.v(t+Math.cos(x)*r,e+o,n+Math.sin(x)*r,0,1,0,c,l);f!==null&&this.ix.push(h,g,f),f=g}}return this}ball(t,e,n,i,r,o,a,c=0,l=12,d=8){a=Uc(a);let u=[];for(let h=0;h<=d;h++)for(let f=0;f<=l;f++){let p=f/l*oe,x=h/d*Math.PI,g=Math.sin(x)*Math.cos(p),m=Math.cos(x),y=Math.sin(x)*Math.sin(p),_=Math.hypot(g/i,m/r,y/o);u.push(this.v(t+g*i,e+m*r,n+y*o,g/i/_,m/r/_,y/o/_,a,c))}for(let h=0;h<d;h++)for(let f=0;f<l;f++){let p=h*(l+1)+f,x=p+l+1;this.ix.push(u[p],u[p+1],u[x],u[x],u[p+1],u[x+1])}return this}S(t,e,n,i,r,o,a,c=0,l=!0){return l&&this.box((t+i)/2,(e+r)/2,(n+o)/2,i-t,r-e,o-n,a,c),this.C(t,e,n,i,r,o),this}C(t,e,n,i,r,o){let a=this.T(t,n),c=this.T(i,o),l=this.o;return Is(Math.min(a[0],c[0])+l[0],e+l[1],Math.min(a[1],c[1])+l[2],Math.max(a[0],c[0])+l[0],r+l[1],Math.max(a[1],c[1])+l[2])}R(t,e,n,i,r,o,a){let c=this.T(t,e),l=this.T(n,i),d=this.o,u=r==="z",h=!1;this.q&1&&(u=!u),h=u?l[1]<c[1]:l[0]<c[0];let f=(h?a:o)+d[1],p=(h?o:a)+d[1];return Ph({t:2,ax:u,h0:f,h1:p,x0:Math.min(c[0],l[0])+d[0],x1:Math.max(c[0],l[0])+d[0],z0:Math.min(c[1],l[1])+d[2],z1:Math.max(c[1],l[1])+d[2],y0:Math.min(f,p),y1:Math.max(f,p)})}W(t,e){let n=this.T(t,e);return[n[0]+this.o[0],n[1]+this.o[2]]}},$f=[16180165,15912872,15316122,14673626,16248800,13228508],Jf=[13127740,14250303,4161420,9063011,6057882],we=8015669,Qn=5912614,dr=10261648,Bn=4867669,li=(s,t,e,n,i,r)=>{let o=s.W(t,n),a={x:o[0],y:s.o[1]+e,z:o[1],via:i?i.map(c=>{let l=s.W(c[0],c[1]);return{x:l[0],z:l[1]}}):null};r?xt.chests.push({...a,r:s.q*Math.PI/2+(r===!0?0:r)}):xt.loot.push(a)};Kf=(s,t,e,n,i,r,o,a,c=0,l=0)=>{let d=pt(t,e)+l;s.at(0,0,0).box(t,d+i/2,e,n,i,r,o,a,c);let u=Math.max(Math.abs(Math.cos(c))*n+Math.abs(Math.sin(c))*r),h=Math.abs(Math.cos(c))*r+Math.abs(Math.sin(c))*n,f=c%1.5708?.82:1;Is(t-u/2*f,d,e-h/2*f,t+u/2*f,d+i,e+h/2*f)},po=(s,t,e,n=10116924)=>{let i=pt(t,e);s.at(t,i,e).cyl(0,0,0,.36,.44,.55,10,n,1,!1).cyl(0,.55,0,.44,.36,.55,10,n,1).cyl(0,.2,0,.43,.43,.08,10,Bn,0,!1).cyl(0,.82,0,.43,.43,.08,10,Bn,0,!1),On(t,e,.42,i,i+1.1)},Rs=(s,t,e,n=1.1,i=0,r=0)=>{Kf(s,t,e,n,n,n,12158548,1,i,r);let o=pt(t,e)+r;for(let a of[.06,n-.06])s.box(t,o+a,e,n+.08,.14,n+.08,Qn,1,i)},Cs=(s,t,e)=>{let n=pt(t,e);s.at(t,n,e).cyl(0,0,0,.14,.1,.4,8,Bn).cyl(0,.4,0,.06,.05,2.7,6,Bn).box(0,3.15,0,.5,.06,.5,Bn).box(0,3.4,0,.32,.44,.32,16761963,5).cyl(0,3.62,0,.36,.03,.28,4,Bn),xt.lamps.push([t,n+3.4,e]),On(t,e,.12,n,n+3.2)},Rh=(s,t,e,n,i,r=15326404)=>{let o=Math.hypot(n-t,i-e),a=Math.max(1,Math.round(o/2.2)),c=Math.atan2(-(i-e),n-t);s.at(0,0,0);for(let l=0;l<=a;l++){let d=Zt(t,n,l/a),u=Zt(e,i,l/a),h=pt(d,u);if(s.box(d,h+.5,u,.14,1.15,.14,r,1),l<a){let f=Zt(t,n,(l+1)/a),p=Zt(e,i,(l+1)/a),x=pt(f,p),g=Math.atan2(x-h,o/a);for(let m of[.45,.85])s.box((d+f)/2,(h+x)/2+m,(u+p)/2,o/a,.12,.07,r,1,c,0,g);for(let m=0;m<3;m++){let y=Zt(d,f,(m+.5)/3),_=Zt(u,p,(m+.5)/3);Is(y-.35,pt(y,_)-.2,_-.35+.25,y+.35,pt(y,_)+.95,_+.35-.25)}}}},mo=(s,t,e,n,i)=>{let r=pt(t,e);s.at(t,r,e,n),s.S(-1.5,0,-.5,1.5,.95,.5,11040332,1),s.box(0,1,0,3.2,.1,1.2,we,1);for(let o of[-1.45,1.45])s.box(o,1.3,-.6,.1,2.6,.1,we,1),s.box(o,1.15,.7,.1,2.3,.1,we,1);s.quad([-1.8,2.15,1.1],[1.8,2.15,1.1],[1.8,2.75,-.8],[-1.8,2.75,-.8],i,7),s.quad([1.8,2.12,1.1],[-1.8,2.12,1.1],[-1.8,2.72,-.8],[1.8,2.72,-.8],i,7);for(let o=0;o<12;o++)s.ball(-1.2+o%6*.48,1.14,-.2+(o>5?.4:0),.16,.14,.16,[15225663,15905076,8369482,14711354][o%4],0,7,5);li(s,0,0,1.4)},Ch=(s,t,e,n,i,r)=>{let o=pt(t,e);s.at(t,o,e,n);let a=1.7,c=2.2,l=2;for(let d of[1,-1])s.quad([d*a,0,d*l],[d*a,0,-d*l],[0,c,-d*l],[0,c,d*l],i,7),s.quad([d*(a-.06),0,-d*l],[d*(a-.06),0,d*l],[0,c-.06,d*l],[0,c-.06,-d*l],i,7);s.tri([a,0,-l],[-a,0,-l],[0,c,-l],i,7),s.tri([-a,0,-l+.02],[a,0,-l+.02],[0,c,-l+.02],i,7),s.box(0,c/2,l,.09,c+.3,.09,we,1),s.box(0,.05,.1,2.4,.1,3.4,8215436,7),s.C(a-.35,0,-l,a+.1,1,l),s.C(-a-.1,0,-l,-a+.35,1,l),s.C(-a,0,-l-.1,a,1.4,-l+.1),li(s,0,.1,0,[[0,3]])};He=896});var Au=0,Wl=1,Ru=2;var Xl=1,Ua=2,ri=3,$n=0,je=1,Se=2,wi=0,cs=1,oi=2,ql=3,Yl=4,Fa=5,Vi=100,Cu=101,Iu=102,Pu=103,Lu=104,Du=200,Na=201,Uu=202,Fu=203,sa=204,Zs=205,Nu=206,zu=207,Ou=208,Bu=209,ku=210,Hu=211,Vu=212,Gu=213,Wu=214,za=0,Oa=1,Ba=2,ls=3,ka=4,Ha=5,Va=6,Ga=7,Wa=0,Xu=1,qu=2,Ti=0,Yu=1,Zu=2,$u=3,Ju=4,Ku=5,ju=6,Qu=7;var Zl=300,Ms=301,bs=302,Xa=303,qa=304,io=306,ra=1e3,Hi=1001,oa=1002,yn=1003,tf=1004;var so=1005;var sn=1006,Ya=1007;var ai=1008;var Kn=1009,$l=1010,Jl=1011,ir=1012,Za=1013,$i=1014,jn=1015,Ei=1016,$a=1017,Ja=1018,sr=1020,Kl=35902,jl=35899,Ql=1021,th=1022,Nn=1023,$s=1026,rr=1027,or=1028,Ka=1029,eh=1030,ja=1031;var Qa=1033,ro=33776,oo=33777,ao=33778,co=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37808,cc=37809,lc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,vc=37820,yc=37821,Mc=36492,bc=36494,Sc=36495,wc=36283,Tc=36284,Ec=36285,Ac=36286;var Rr=2300,aa=2301,ia=2302,Ll=2400,Dl=2401,Ul=2402;var ef=3200,nf=3201;var nh=0,sf=1,Ai="",fn="srgb",hs="srgb-linear",Cr="linear",_e="srgb";var os=7680;var Fl=519,rf=512,of=513,af=514,ih=515,cf=516,lf=517,hf=518,uf=519,Nl=35044,lo=35048;var sh="300 es",Zn=2e3,Ir=2001;var bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rl=Math.PI/180,ca=180/Math.PI;function ar(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function Rd(s,t){return(s%t+t)%t}function ol(s,t,e){return(1-e)*s+e*t}function _r(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var vt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],d=n[i+2],u=n[i+3],h=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==h||l!==f||d!==p){let g=1-a,m=c*h+l*f+d*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let M=Math.sqrt(_),w=Math.atan2(M,m*y);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}let v=a*y;if(c=c*g+h*v,l=l*g+f*v,d=d*g+p*v,u=u*g+x*v,g===1-a){let M=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=M,l*=M,d*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],d=n[i+3],u=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+d*u+c*f-l*h,t[e+1]=c*p+d*h+l*u-a*f,t[e+2]=l*p+d*f+a*h-c*u,t[e+3]=d*p-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(i/2),u=a(r/2),h=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=h*d*u+l*f*p,this._y=l*f*u-h*d*p,this._z=l*d*p+h*f*u,this._w=l*d*u-h*f*p;break;case"YXZ":this._x=h*d*u+l*f*p,this._y=l*f*u-h*d*p,this._z=l*d*p-h*f*u,this._w=l*d*u+h*f*p;break;case"ZXY":this._x=h*d*u-l*f*p,this._y=l*f*u+h*d*p,this._z=l*d*p+h*f*u,this._w=l*d*u-h*f*p;break;case"ZYX":this._x=h*d*u-l*f*p,this._y=l*f*u+h*d*p,this._z=l*d*p-h*f*u,this._w=l*d*u+h*f*p;break;case"YZX":this._x=h*d*u+l*f*p,this._y=l*f*u+h*d*p,this._z=l*d*p-h*f*u,this._w=l*d*u-h*f*p;break;case"XZY":this._x=h*d*u-l*f*p,this._y=l*f*u-h*d*p,this._z=l*d*p+h*f*u,this._w=l*d*u+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(d-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+i*l-r*c,this._y=i*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-i*a,this._w=o*d-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),d=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*d,this.y=n+c*d+a*l-r*u,this.z=i+c*u+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new B,nu=new Jn,ne=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],_=i[4],v=i[7],M=i[2],w=i[5],E=i[8];return r[0]=o*x+a*y+c*M,r[3]=o*g+a*_+c*w,r[6]=o*m+a*v+c*E,r[1]=l*x+d*y+u*M,r[4]=l*g+d*_+u*w,r[7]=l*m+d*v+u*E,r[2]=h*x+f*y+p*M,r[5]=h*g+f*_+p*w,r[8]=h*m+f*v+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*o-a*l,h=a*c-d*r,f=l*r-o*c,p=e*u+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*l-d*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(d*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new ne;function rh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ff(){let s=Pr("canvas");return s.style.display="block",s}var iu={};function Js(s){s in iu||(iu[s]=!0,console.warn(s))}function df(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var su=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let s={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?Cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hs]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),s}var ue=Cd();function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Pr("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Id=0,Ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ll(i[o].image)):r.push(ll(i[o]))}else r=ll(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?la.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,hl=new B,dn=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Hi,i=Hi,r=sn,o=ai,a=Nn,c=Kn,l=s.DEFAULT_ANISOTROPY,d=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ar(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Zl;dn.DEFAULT_ANISOTROPY=1;var Ie=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(f+1)/2,M=(m+1)/2,w=(d+h)/4,E=(u+x)/4,A=(p+g)/4;return _>v&&_>M?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=E/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=A/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=E/r,i=A/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(h-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new dn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),No.subVectors(this.max,vr),Fs.subVectors(t.a,vr),Ns.subVectors(t.b,vr),zs.subVectors(t.c,vr),Ui.subVectors(Ns,Fs),Fi.subVectors(zs,Ns),ns.subVectors(Fs,zs);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-ns.z,ns.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,ns.z,0,-ns.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-ns.y,ns.x,0];return!ul(e,Fs,Ns,zs,No)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Fs,Ns,zs,No))?!1:(zo.crossVectors(Ui,Fi),e=[zo.x,zo.y,zo.z],ul(e,Fs,Ns,zs,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new B,new B,new B,new B,new B,new B,new B,new B],Xn=new B,Fo=new ii,Fs=new B,Ns=new B,zs=new B,Ui=new B,Fi=new B,ns=new B,vr=new B,No=new B,zo=new B,is=new B;function ul(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){is.fromArray(s,r);let a=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),d=n.dot(is);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Ld=new ii,yr=new B,fl=new B,Gi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(fl)),this.expandByPoint(yr.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mi=new B,dl=new B,Oo=new B,Ni=new B,pl=new B,Bo=new B,ml=new B,fa=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){dl.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oo),a=Ni.dot(this.direction),c=-Ni.dot(Oo),l=Ni.lengthSq(),d=Math.abs(1-o*o),u,h,f,p;if(d>0)if(u=o*c-a,h=o*a-c,p=r*d,u>=0)if(h>=-p)if(h<=p){let x=1/d;u*=x,h*=x,f=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(dl).addScaledVector(Oo,h),f}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,i,r){pl.subVectors(e,t),Bo.subVectors(n,t),ml.crossVectors(pl,Bo);let o=this.direction.dot(ml),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let c=a*this.direction.dot(Bo.crossVectors(Ni,Bo));if(c<0)return null;let l=a*this.direction.dot(pl.cross(Ni));if(l<0||c+l>o)return null;let d=-a*Ni.dot(ml);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class s{constructor(t,e,n,i,r,o,a,c,l,d,u,h,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,d,u,h,f,p,x,g)}set(t,e,n,i,r,o,a,c,l,d,u,h,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*d,f=o*u,p=a*d,x=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*d,f=c*u,p=l*d,x=l*u;e[0]=h+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=f*a-p,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*d,f=c*u,p=l*d,x=l*u;e[0]=h-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*d,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*d,f=o*u,p=a*d,x=a*u;e[0]=c*d,e[4]=p*l-f,e[8]=h*l+x,e[1]=c*u,e[5]=x*l+h,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*d,e[4]=x-h*u,e[8]=p*u+f,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+x,e[5]=o*d,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*d,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ud)}lookAt(t,e,n){let i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),zi.crossVectors(n,Tn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),zi.crossVectors(n,Tn)),zi.normalize(),ko.crossVectors(Tn,zi),i[0]=zi.x,i[4]=ko.x,i[8]=Tn.x,i[1]=zi.y,i[5]=ko.y,i[9]=Tn.y,i[2]=zi.z,i[6]=ko.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],M=n[15],w=i[0],E=i[4],A=i[8],S=i[12],b=i[1],C=i[5],U=i[9],I=i[13],P=i[2],F=i[6],O=i[10],k=i[14],z=i[3],q=i[7],J=i[11],Y=i[15];return r[0]=o*w+a*b+c*P+l*z,r[4]=o*E+a*C+c*F+l*q,r[8]=o*A+a*U+c*O+l*J,r[12]=o*S+a*I+c*k+l*Y,r[1]=d*w+u*b+h*P+f*z,r[5]=d*E+u*C+h*F+f*q,r[9]=d*A+u*U+h*O+f*J,r[13]=d*S+u*I+h*k+f*Y,r[2]=p*w+x*b+g*P+m*z,r[6]=p*E+x*C+g*F+m*q,r[10]=p*A+x*U+g*O+m*J,r[14]=p*S+x*I+g*k+m*Y,r[3]=y*w+_*b+v*P+M*z,r[7]=y*E+_*C+v*F+M*q,r[11]=y*A+_*U+v*O+M*J,r[15]=y*S+_*I+v*k+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-i*l*u-r*a*h+n*l*h+i*a*f-n*c*f)+x*(+e*c*f-e*l*h+r*o*h-i*o*f+i*l*d-r*c*d)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*d-n*l*d)+m*(-i*a*d-e*c*u+e*a*h+i*o*u-n*o*h+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*l-x*h*l+x*c*f-a*g*f-u*c*m+a*h*m,_=p*h*l-d*g*l-p*c*f+o*g*f+d*c*m-o*h*m,v=d*x*l-p*u*l+p*a*f-o*x*f-d*a*m+o*u*m,M=p*u*c-d*x*c-p*a*h+o*x*h+d*a*g-o*u*g,w=e*y+n*_+i*v+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=y*E,t[1]=(x*h*r-u*g*r-x*i*f+n*g*f+u*i*m-n*h*m)*E,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*m+n*c*m)*E,t[3]=(u*c*r-a*h*r-u*i*l+n*h*l+a*i*f-n*c*f)*E,t[4]=_*E,t[5]=(d*g*r-p*h*r+p*i*f-e*g*f-d*i*m+e*h*m)*E,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*E,t[7]=(o*h*r-d*c*r+d*i*l-e*h*l-o*i*f+e*c*f)*E,t[8]=v*E,t[9]=(p*u*r-d*x*r-p*n*f+e*x*f+d*n*m-e*u*m)*E,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*E,t[11]=(d*a*r-o*u*r-d*n*l+e*u*l+o*n*f-e*a*f)*E,t[12]=M*E,t[13]=(d*x*i-p*u*i+p*n*h-e*x*h-d*n*g+e*u*g)*E,t[14]=(p*a*i-o*x*i-p*n*c+e*x*c+o*n*g-e*a*g)*E,t[15]=(o*u*i-d*a*i+d*n*c-e*u*c-o*n*h+e*a*h)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,d*a+n,d*c-i*o,0,l*c-i*a,d*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,u=a+a,h=r*l,f=r*d,p=r*u,x=o*d,g=o*u,m=a*u,y=c*l,_=c*d,v=c*u,M=n.x,w=n.y,E=n.z;return i[0]=(1-(x+m))*M,i[1]=(f+v)*M,i[2]=(p-_)*M,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(h+m))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(p+_)*E,i[9]=(g-y)*E,i[10]=(1-(h+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Os.set(i[0],i[1],i[2]).length(),o=Os.set(i[4],i[5],i[6]).length(),a=Os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],qn.copy(this);let l=1/r,d=1/o,u=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Zn,c=!1){let l=this.elements,d=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ir)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Zn,c=!1){let l=this.elements,d=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ir)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new B,qn=new fe,Dd=new B(0,0,0),Ud=new B(1,1,1),zi=new B,ko=new B,Tn=new B,ou=new fe,au=new Jn,An=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],d=i[9],u=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,cu=new B,Bs=new Jn,gi=new fe,Ho=new B,Mr=new B,Nd=new B,zd=new Jn,lu=new B(1,0,0),hu=new B(0,1,0),uu=new B(0,0,1),fu={type:"added"},Od={type:"removed"},ks={type:"childadded",child:null},gl={type:"childremoved",child:null},We=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new An,n=new Jn,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new ne}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ho.copy(t):Ho.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Mr,Ho,this.up):gi.lookAt(Ho,Mr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(gi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),u=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};We.DEFAULT_UP=new B(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new B,xi=new B,xl=new B,_i=new B,Hs=new B,Vs=new B,du=new B,_l=new B,vl=new B,yl=new B,Ml=new Ie,bl=new Ie,Sl=new Ie,ki=class s{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Yn.subVectors(t,e),i.cross(Yn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Yn.subVectors(i,e),xi.subVectors(n,e),xl.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(xi),c=Yn.dot(xl),l=xi.dot(xi),d=xi.dot(xl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*c-a*d)*h,p=(o*d-a*c)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ml.setScalar(0),bl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(bl,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(t,e,n,i){return Yn.subVectors(n,e),xi.subVectors(t,e),Yn.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Yn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Hs.subVectors(i,n),Vs.subVectors(r,n),_l.subVectors(t,n);let c=Hs.dot(_l),l=Vs.dot(_l);if(c<=0&&l<=0)return e.copy(n);vl.subVectors(t,i);let d=Hs.dot(vl),u=Vs.dot(vl);if(d>=0&&u<=d)return e.copy(i);let h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Hs,o);yl.subVectors(t,r);let f=Hs.dot(yl),p=Vs.dot(yl);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Vs,a);let g=d*p-f*u;if(g<=0&&u-d>=0&&f-p>=0)return du.subVectors(r,i),a=(u-d)/(u-d+(f-p)),e.copy(i).addScaledVector(du,a);let m=1/(g+x+h);return o=x*m,a=h*m,e.copy(n).addScaledVector(Hs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function wl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=Rd(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wl(o,r,t+1/3),this.g=wl(o,r,t),this.b=wl(o,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ue.workingToColorSpace(en.copy(this),t),Math.round(ce(en.r*255,0,255))*65536+Math.round(ce(en.g*255,0,255))*256+Math.round(ce(en.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(en.copy(this),e);let n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=d<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=fn){ue.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,i=en.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Vo);let n=ol(Oi.h,Vo.h,e),i=ol(Oi.s,Vo.s,e),r=ol(Oi.l,Vo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Xt;Xt.NAMES=pf;var Bd=0,Wi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=cs,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=Zs,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==Zs&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vi=kd();function kd(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,r[c]=l|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Hd(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ce(s,-65504,65504),vi.floatView[0]=s;let t=vi.uint32View[0],e=t>>23&511;return vi.baseTable[e]+((t&8388607)>>vi.shiftTable[e])}function Vd(s){let t=s>>10;return vi.uint32View[0]=vi.mantissaTable[vi.offsetTable[t]+(s&1023)]+vi.exponentTable[t],vi.floatView[0]}var Ur=class{static toHalfFloat(t){return Hd(t)}static fromHalfFloat(t){return Vd(t)}},Ge=new B,Go=new vt,Gd=0,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_r(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_r(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_r(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_r(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_r(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),i=vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),i=vn(i,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}};var Fr=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wd=0,Fn=new fe,Tl=new We,Gs=new B,En=new ii,br=new ii,$e=new B,Ue=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?Nr:Fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(En.min,br.min),En.expandByPoint($e),$e.addVectors(En.max,br.max),En.expandByPoint($e)):(En.expandByPoint(br.min),En.expandByPoint(br.max))}En.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)$e.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(t,l),$e.add(Gs)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new B,c[A]=new B;let l=new B,d=new B,u=new B,h=new vt,f=new vt,p=new vt,x=new B,g=new B;function m(A,S,b){l.fromBufferAttribute(n,A),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),h.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),d.sub(l),u.sub(l),f.sub(h),p.sub(h);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(d).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(C),a[A].add(x),a[S].add(x),a[b].add(x),c[A].add(g),c[S].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let b=y[A],C=b.start,U=b.count;for(let I=C,P=C+U;I<P;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new B,v=new B,M=new B,w=new B;function E(A){M.fromBufferAttribute(i,A),w.copy(M);let S=a[A];_.copy(S),_.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(w,S);let C=v.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,S=y.length;A<S;++A){let b=y[A],C=b.start,U=b.count;for(let I=C,P=C+U;I<P;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new B,r=new B,o=new B,a=new B,c=new B,l=new B,d=new B,u=new B;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),d.subVectors(o,r),u.subVectors(i,r),d.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(d),c.add(d),l.add(d),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),u.subVectors(i,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,u=a.normalized,h=new l.constructor(c.length*d),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*d;for(let m=0;m<d;m++)h[p++]=l[f++]}return new ze(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,u=l.length;d<u;d++){let h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(i[c]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],u=r[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new fe,ss=new fa,Wo=new Gi,mu=new B,Xo=new B,qo=new B,Yo=new B,El=new B,Zo=new B,gu=new B,$o=new B,ve=class extends We{constructor(t=new Ue,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],u=r[c];d!==0&&(El.fromBufferAttribute(u,t),o?Zo.addScaledVector(El,d):Zo.addScaledVector(El.sub(e),d))}e.add(Zo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Wo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Wo,mu)===null||ss.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),ss.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let w=a.getX(v),E=a.getX(v+1),A=a.getX(v+2);i=Jo(this,m,t,n,l,d,u,w,E,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);i=Jo(this,o,t,n,l,d,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let w=v,E=v+1,A=v+2;i=Jo(this,m,t,n,l,d,u,w,E,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;i=Jo(this,o,t,n,l,d,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Xd(s,t,e,n,i,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===$n,a),c===null)return null;$o.copy(a),$o.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo($o);return l<e.near||l>e.far?null:{distance:l,point:$o.clone(),object:s}}function Jo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Xo),s.getVertexPosition(c,qo),s.getVertexPosition(l,Yo);let d=Xd(s,t,e,n,Xo,qo,Yo,gu);if(d){let u=new B;ki.getBarycoord(gu,Xo,qo,Yo,u),i&&(d.uv=ki.getInterpolatedAttribute(i,a,c,l,u,new vt)),r&&(d.uv1=ki.getInterpolatedAttribute(r,a,c,l,u,new vt)),o&&(d.normal=ki.getInterpolatedAttribute(o,a,c,l,u,new B),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new B,materialIndex:0};ki.getNormal(Xo,qo,Yo,h.normal),d.face=h,d.barycoord=u}return d}var Xi=class s extends Ue{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],u=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2));function p(x,g,m,y,_,v,M,w,E,A,S){let b=v/E,C=M/A,U=v/2,I=M/2,P=w/2,F=E+1,O=A+1,k=0,z=0,q=new B;for(let J=0;J<O;J++){let Y=J*C-I;for(let rt=0;rt<F;rt++){let _t=rt*b-U;q[x]=_t*y,q[g]=Y*_,q[m]=P,l.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=w>0?1:-1,d.push(q.x,q.y,q.z),u.push(rt/E),u.push(1-J/A),k+=1}}for(let J=0;J<A;J++)for(let Y=0;Y<E;Y++){let rt=h+Y+F*J,_t=h+Y+F*(J+1),St=h+(Y+1)+F*(J+1),Tt=h+(Y+1)+F*J;c.push(rt,_t,Tt),c.push(_t,St,Tt),z+=6}a.addGroup(f,z,S),f+=z,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=Ss(s[e]);for(let i in n)t[i]=n[i]}return t}function qd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function oh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var mf={clone:Ss,merge:on},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fs=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new B,xu=new vt,_u=new vt,nn=class extends fs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,da=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Ws,Xs,t,e);i.layers=this.layers,this.add(i);let r=new nn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new nn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new nn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let c=new nn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let l=new nn(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zr=class extends dn{constructor(t=[],e=Ms,n,i,r,o,a,c,l,d){super(t,e,n,i,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pa=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xi(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:wi});r.uniforms.tEquirect.value=e;let o=new ve(i,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=sn),new da(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},yi=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($d)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var qi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ds=class extends dn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=yn,d=yn,u,h){super(null,o,a,c,l,d,i,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class extends ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new fe,vu=new fe,Ko=[],yu=new ii,Jd=new fe,Sr=new ve,wr=new Gi,Mn=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),yu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),wr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qs),vu.multiplyMatrices(n,qs),Sr.matrixWorld=vu,Sr.raycast(t,Ko);for(let o=0,a=Ko.length;o<a;o++){let c=Ko[o];c.instanceId=r,c.object=this,e.push(c)}Ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(i*this.count),i,this.count,or,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Al=new B,Kd=new B,jd=new ne,ni=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Al.subVectors(n,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Al),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jd.getNormalMatrix(t),i=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Gi,Qd=new vt(.5,.5),jo=new B,Qs=class{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],u=r[5],h=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],M=r[15];if(i[0].setComponents(l-o,f-d,m-p,M-y).normalize(),i[1].setComponents(l+o,f+d,m+p,M+y).normalize(),i[2].setComponents(l+a,f+u,m+x,M+_).normalize(),i[3].setComponents(l-a,f-u,m-x,M-_).normalize(),n)i[4].setComponents(c,h,g,v).normalize(),i[5].setComponents(l-c,f-h,m-g,M-v).normalize();else if(i[4].setComponents(l-c,f-h,m-g,M-v).normalize(),e===Zn)i[5].setComponents(l+c,f+h,m+g,M+v).normalize();else if(e===Ir)i[5].setComponents(c,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=Qd.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(jo.x=i.normal.x>0?t.max.x:t.min.x,jo.y=i.normal.y>0?t.max.y:t.min.y,jo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Or=class extends dn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends dn{constructor(t,e,n=$i,i,r,o,a=yn,c=yn,l,d=$s,u=1){if(d!==$s&&d!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Hr=class s extends Ue{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,d=new vt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[h]/t+1)/2,d.y=(o[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},si=class s extends Ue{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let d=[],u=[],h=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function y(){let v=new B,M=new B,w=0,E=(e-t)/n;for(let A=0;A<=r;A++){let S=[],b=A/r,C=b*(e-t)+t;for(let U=0;U<=i;U++){let I=U/i,P=I*c+a,F=Math.sin(P),O=Math.cos(P);M.x=C*F,M.y=-b*n+g,M.z=C*O,u.push(M.x,M.y,M.z),v.set(F,E,O).normalize(),h.push(v.x,v.y,v.z),f.push(I,1-b),S.push(p++)}x.push(S)}for(let A=0;A<i;A++)for(let S=0;S<r;S++){let b=x[S][A],C=x[S+1][A],U=x[S+1][A+1],I=x[S][A+1];(t>0||S!==0)&&(d.push(b,C,I),w+=3),(e>0||S!==r-1)&&(d.push(C,U,I),w+=3)}l.addGroup(m,w,0),m+=w}function _(v){let M=p,w=new vt,E=new B,A=0,S=v===!0?t:e,b=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*b,0),h.push(0,b,0),f.push(.5,.5),p++;let C=p;for(let U=0;U<=i;U++){let P=U/i*c+a,F=Math.cos(P),O=Math.sin(P);E.x=S*O,E.y=g*b,E.z=S*F,u.push(E.x,E.y,E.z),h.push(0,b,0),w.x=F*.5+.5,w.y=O*.5*b+.5,f.push(w.x,w.y),p++}for(let U=0;U<i;U++){let I=M+U,P=C+U;v===!0?d.push(P,P+1,I):d.push(P+1,P,I),A+=3}l.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vr=class s extends si{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class s extends Ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),d(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new B,v=new B,M=new B;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],v),f(e[w+2],M),c(_,v,M,y)}function c(y,_,v,M){let w=M+1,E=[];for(let A=0;A<=w;A++){E[A]=[];let S=y.clone().lerp(v,A/w),b=_.clone().lerp(v,A/w),C=w-A;for(let U=0;U<=C;U++)U===0&&A===w?E[A][U]=S:E[A][U]=S.clone().lerp(b,U/C)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){let b=Math.floor(S/2);S%2===0?(h(E[A][b+1]),h(E[A+1][b]),h(E[A][b])):(h(E[A][b+1]),h(E[A+1][b+1]),h(E[A+1][b]))}}function l(y){let _=new B;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function d(){let y=new B;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,M=m(y)/Math.PI+.5;o.push(v,1-M)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],M=o[y+4],w=Math.max(_,v,M),E=Math.min(_,v,M);w>.9&&E<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new B,_=new B,v=new B,M=new B,w=new vt,E=new vt,A=new vt;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),M.copy(y).add(_).add(v).divideScalar(3);let C=g(M);x(w,b+0,y,C),x(E,b+2,_,C),x(A,b+4,v,C)}}function x(y,_,v,M){M<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let d=n[i],h=n[i+1]-d,f=(o-d)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new vt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,i=[],r=[],o=[],a=new B,c=new fe;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,d=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ce(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},tr=class extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ga=class extends tr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,u){let h=(o-r)/l-(a-r)/(l+d)+(a-o)/d,f=(a-o)/d-(c-o)/(d+u)+(c-a)/u;h*=d,f*=d,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Qo=new B,Rl=new ah,Cl=new ah,Il=new ah,xa=class extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=i[(a-1)%r]:(Qo.subVectors(i[0],i[1]).add(i[0]),l=Qo);let u=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?d=i[(a+2)%r]:(Qo.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Rl.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,p,x,g),Cl.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,p,x,g),Il.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,p,x,g)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Cl.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),Il.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(Rl.calc(c),Cl.calc(c),Il.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function tp(s,t){let e=1-s;return e*e*t}function ep(s,t){return 2*(1-s)*s*t}function np(s,t){return s*s*t}function Er(s,t,e,n){return tp(s,t)+ep(s,e)+np(s,n)}function ip(s,t){let e=1-s;return e*e*e*t}function sp(s,t){let e=1-s;return 3*e*e*s*t}function rp(s,t){return 3*(1-s)*s*s*t}function op(s,t){return s*s*s*t}function Ar(s,t,e,n,i){return ip(s,t)+sp(s,e)+rp(s,n)+op(s,i)}var Gr=class extends Rn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,i.x,r.x,o.x,a.x),Ar(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends Rn{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,i.x,r.x,o.x,a.x),Ar(t,i.y,r.y,o.y,a.y),Ar(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends Rn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Rn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Rn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,i.x,r.x,o.x),Er(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Rn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,i.x,r.x,o.x),Er(t,i.y,r.y,o.y),Er(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],d=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Mu(a,c.x,l.x,d.x,u.x),Mu(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new vt().fromArray(i))}return this}},zl=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:xa,CubicBezierCurve:Gr,CubicBezierCurve3:_a,EllipseCurve:tr,LineCurve:Wr,LineCurve3:va,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:ya,SplineCurve:qr}),Ma=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new zl[i.type]().fromJSON(i))}return this}},Yr=class extends Ma{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Xr(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Gr(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new tr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},er=class extends Yr{constructor(t){super(t),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Yr().fromJSON(i))}return this}};function ap(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=gf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=fp(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let d=-1/0,u=-1/0;for(let h=e;h<i;h+=e){let f=s[h],p=s[h+1];f<a&&(a=f),p<c&&(c=p),f>d&&(d=f),p>u&&(u=p)}l=Math.max(d-a,u-c),l=l!==0?32767/l:0}return Zr(r,o,e,a,c,l,0),o}function gf(s,t,e,n,i){let r;if(i===Sp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=bu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bu(o/n|0,s[o],s[o+1],r);return r&&nr(r,r.next)&&(Jr(r),r=r.next),r}function ps(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(nr(e,e.next)||De(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&xp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?lp(s,n,i,r):cp(s)){t.push(c.i,s.i,l.i),Jr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=hp(ps(s),t),Zr(s,t,e,n,i,r,2)):o===2&&up(s,t,e,n,i,r):Zr(ps(s),t,e,n,i,r,1);break}}}function cp(s){let t=s.prev,e=s,n=s.next;if(De(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,d=Math.min(i,r,o),u=Math.min(a,c,l),h=Math.max(i,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=h&&p.y>=u&&p.y<=f&&Tr(i,a,r,c,o,l,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lp(s,t,e,n){let i=s.prev,r=s,o=s.next;if(De(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,d=i.y,u=r.y,h=o.y,f=Math.min(a,c,l),p=Math.min(d,u,h),x=Math.max(a,c,l),g=Math.max(d,u,h),m=Ol(f,p,t,e,n),y=Ol(x,g,t,e,n),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Tr(a,d,c,u,l,h,_.x,_.y)&&De(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Tr(a,d,c,u,l,h,v.x,v.y)&&De(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Tr(a,d,c,u,l,h,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Tr(a,d,c,u,l,h,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!nr(n,i)&&_f(n,e,e.next,i)&&$r(n,i)&&$r(i,n)&&(t.push(n.i,e.i,i.i),Jr(e),Jr(e.next),e=s=i),e=e.next}while(e!==s);return ps(e)}function up(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yp(o,a)){let c=vf(o,a);o=ps(o,o.next),c=ps(c,c.next),Zr(o,t,e,n,i,r,0),Zr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function fp(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=gf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(vp(l))}i.sort(dp);for(let r=0;r<i.length;r++)e=pp(i[r],e);return e}function dp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function pp(s,t){let e=mp(s,t);if(!e)return t;let n=vf(e,s);return ps(n,n.next),ps(e,e.next)}function mp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(nr(s,e))return e;do{if(nr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&xf(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);$r(e,s)&&(u<d||u===d&&(e.x>o.x||e.x===o.x&&gp(o,e)))&&(o=e,d=u)}e=e.next}while(e!==a);return o}function gp(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function xp(s,t,e,n){let i=s;do i.z===0&&(i.z=Ol(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_p(i)}function _p(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ol(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function vp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Tr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&xf(s,t,e,n,i,r,o,a)}function yp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Mp(s,t)&&($r(s,t)&&$r(t,s)&&bp(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||nr(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function nr(s,t){return s.x===t.x&&s.y===t.y}function _f(s,t,e,n){let i=ea(De(s,t,e)),r=ea(De(s,t,n)),o=ea(De(e,n,s)),a=ea(De(e,n,t));return!!(i!==r&&o!==a||i===0&&ta(s,e,t)||r===0&&ta(s,n,t)||o===0&&ta(e,s,n)||a===0&&ta(e,t,n))}function ta(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ea(s){return s>0?1:s<0?-1:0}function Mp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&_f(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function $r(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function bp(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function vf(s,t){let e=Bl(s.i,s.x,s.y),n=Bl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(s,t,e,n){let i=Bl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Jr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var kl=class{static triangulate(t,e,n=2){return ap(t,e,n)}},as=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Su(t),wu(n,t);let o=t.length;e.forEach(Su);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,wu(n,e[c]);let a=kl.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Su(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function wu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Kr=class s extends Ue{constructor(t=new er([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Yt(i,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:wp,_,v=!1,M,w,E,A;m&&(_=m.getSpacedPoints(d),v=!0,h=!1,M=m.computeFrenetFrames(d,!1),w=new B,E=new B,A=new B),h||(g=0,f=0,p=0,x=0);let S=a.extractPoints(l),b=S.shape,C=S.holes;if(!as.isClockWise(b)){b=b.reverse();for(let nt=0,et=C.length;nt<et;nt++){let tt=C[nt];as.isClockWise(tt)&&(C[nt]=tt.reverse())}}function I(nt){let tt=10000000000000001e-36,Q=nt[0];for(let Mt=1;Mt<=nt.length;Mt++){let lt=Mt%nt.length,bt=nt[lt],Qt=bt.x-Q.x,Kt=bt.y-Q.y,L=Qt*Qt+Kt*Kt,T=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(Q.x),Math.abs(Q.y)),W=tt*T*T;if(L<=W){nt.splice(lt,1),Mt--;continue}Q=bt}}I(b),C.forEach(I);let P=C.length,F=b;for(let nt=0;nt<P;nt++){let et=C[nt];b=b.concat(et)}function O(nt,et,tt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(et,tt)}let k=b.length;function z(nt,et,tt){let Q,Mt,lt,bt=nt.x-et.x,Qt=nt.y-et.y,Kt=tt.x-nt.x,L=tt.y-nt.y,T=bt*bt+Qt*Qt,W=bt*L-Qt*Kt;if(Math.abs(W)>Number.EPSILON){let K=Math.sqrt(T),ot=Math.sqrt(Kt*Kt+L*L),j=et.x-Qt/K,Ot=et.y+bt/K,mt=tt.x-L/ot,Ft=tt.y+Kt/ot,Nt=((mt-j)*L-(Ft-Ot)*Kt)/(bt*L-Qt*Kt);Q=j+bt*Nt-nt.x,Mt=Ot+Qt*Nt-nt.y;let ht=Q*Q+Mt*Mt;if(ht<=2)return new vt(Q,Mt);lt=Math.sqrt(ht/2)}else{let K=!1;bt>Number.EPSILON?Kt>Number.EPSILON&&(K=!0):bt<-Number.EPSILON?Kt<-Number.EPSILON&&(K=!0):Math.sign(Qt)===Math.sign(L)&&(K=!0),K?(Q=-Qt,Mt=bt,lt=Math.sqrt(T)):(Q=bt,Mt=Qt,lt=Math.sqrt(T/2))}return new vt(Q/lt,Mt/lt)}let q=[];for(let nt=0,et=F.length,tt=et-1,Q=nt+1;nt<et;nt++,tt++,Q++)tt===et&&(tt=0),Q===et&&(Q=0),q[nt]=z(F[nt],F[tt],F[Q]);let J=[],Y,rt=q.concat();for(let nt=0,et=P;nt<et;nt++){let tt=C[nt];Y=[];for(let Q=0,Mt=tt.length,lt=Mt-1,bt=Q+1;Q<Mt;Q++,lt++,bt++)lt===Mt&&(lt=0),bt===Mt&&(bt=0),Y[Q]=z(tt[Q],tt[lt],tt[bt]);J.push(Y),rt=rt.concat(Y)}let _t;if(g===0)_t=as.triangulateShape(F,C);else{let nt=[],et=[];for(let tt=0;tt<g;tt++){let Q=tt/g,Mt=f*Math.cos(Q*Math.PI/2),lt=p*Math.sin(Q*Math.PI/2)+x;for(let bt=0,Qt=F.length;bt<Qt;bt++){let Kt=O(F[bt],q[bt],lt);at(Kt.x,Kt.y,-Mt),Q===0&&nt.push(Kt)}for(let bt=0,Qt=P;bt<Qt;bt++){let Kt=C[bt];Y=J[bt];let L=[];for(let T=0,W=Kt.length;T<W;T++){let K=O(Kt[T],Y[T],lt);at(K.x,K.y,-Mt),Q===0&&L.push(K)}Q===0&&et.push(L)}}_t=as.triangulateShape(nt,et)}let St=_t.length,Tt=p+x;for(let nt=0;nt<k;nt++){let et=h?O(b[nt],rt[nt],Tt):b[nt];v?(E.copy(M.normals[0]).multiplyScalar(et.x),w.copy(M.binormals[0]).multiplyScalar(et.y),A.copy(_[0]).add(E).add(w),at(A.x,A.y,A.z)):at(et.x,et.y,0)}for(let nt=1;nt<=d;nt++)for(let et=0;et<k;et++){let tt=h?O(b[et],rt[et],Tt):b[et];v?(E.copy(M.normals[nt]).multiplyScalar(tt.x),w.copy(M.binormals[nt]).multiplyScalar(tt.y),A.copy(_[nt]).add(E).add(w),at(A.x,A.y,A.z)):at(tt.x,tt.y,u/d*nt)}for(let nt=g-1;nt>=0;nt--){let et=nt/g,tt=f*Math.cos(et*Math.PI/2),Q=p*Math.sin(et*Math.PI/2)+x;for(let Mt=0,lt=F.length;Mt<lt;Mt++){let bt=O(F[Mt],q[Mt],Q);at(bt.x,bt.y,u+tt)}for(let Mt=0,lt=C.length;Mt<lt;Mt++){let bt=C[Mt];Y=J[Mt];for(let Qt=0,Kt=bt.length;Qt<Kt;Qt++){let L=O(bt[Qt],Y[Qt],Q);v?at(L.x,L.y+_[d-1].y,_[d-1].x+tt):at(L.x,L.y,u+tt)}}}N(),X();function N(){let nt=i.length/3;if(h){let et=0,tt=k*et;for(let Q=0;Q<St;Q++){let Mt=_t[Q];ct(Mt[2]+tt,Mt[1]+tt,Mt[0]+tt)}et=d+g*2,tt=k*et;for(let Q=0;Q<St;Q++){let Mt=_t[Q];ct(Mt[0]+tt,Mt[1]+tt,Mt[2]+tt)}}else{for(let et=0;et<St;et++){let tt=_t[et];ct(tt[2],tt[1],tt[0])}for(let et=0;et<St;et++){let tt=_t[et];ct(tt[0]+k*d,tt[1]+k*d,tt[2]+k*d)}}n.addGroup(nt,i.length/3-nt,0)}function X(){let nt=i.length/3,et=0;st(F,et),et+=F.length;for(let tt=0,Q=C.length;tt<Q;tt++){let Mt=C[tt];st(Mt,et),et+=Mt.length}n.addGroup(nt,i.length/3-nt,1)}function st(nt,et){let tt=nt.length;for(;--tt>=0;){let Q=tt,Mt=tt-1;Mt<0&&(Mt=nt.length-1);for(let lt=0,bt=d+g*2;lt<bt;lt++){let Qt=k*lt,Kt=k*(lt+1),L=et+Q+Qt,T=et+Mt+Qt,W=et+Mt+Kt,K=et+Q+Kt;Pt(L,T,W,K)}}}function at(nt,et,tt){c.push(nt),c.push(et),c.push(tt)}function ct(nt,et,tt){Jt(nt),Jt(et),Jt(tt);let Q=i.length/3,Mt=y.generateTopUV(n,i,Q-3,Q-2,Q-1);D(Mt[0]),D(Mt[1]),D(Mt[2])}function Pt(nt,et,tt,Q){Jt(nt),Jt(et),Jt(Q),Jt(et),Jt(tt),Jt(Q);let Mt=i.length/3,lt=y.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);D(lt[0]),D(lt[1]),D(lt[3]),D(lt[1]),D(lt[2]),D(lt[3])}function Jt(nt){i.push(c[nt*3+0]),i.push(c[nt*3+1]),i.push(c[nt*3+2])}function D(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new zl[i.type]().fromJSON(i)),new s(n,t.options)}},wp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],d=t[i*3+1];return[new vt(r,o),new vt(a,c),new vt(l,d)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],u=t[n*3+2],h=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-l)?[new vt(o,1-c),new vt(l,1-u),new vt(h,1-p),new vt(x,1-m)]:[new vt(a,1-c),new vt(d,1-u),new vt(f,1-p),new vt(g,1-m)]}};function Tp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jr=class s extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Qr=class s extends Ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,d=c+1,u=t/a,h=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let y=m*h-o;for(let _=0;_<l;_++){let v=_*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,v=y+l*(m+1),M=y+1+l*(m+1),w=y+1+l*m;f.push(_,v,w),f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class s extends Ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],u=new B,h=new B,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(w+v,1-_),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=d[m][y+1],v=d[m][y],M=d[m+1][y],w=d[m+1][y+1];(m!==0||o>0)&&f.push(_,v,w),(m!==n-1||c<Math.PI)&&f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var to=class s extends Ue{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],d=new B,u=new B,h=new B;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),h.subVectors(u,d).normalize(),c.push(h.x,h.y,h.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,y=(i+1)*f+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pn=class extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ba=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sa=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function na(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ep(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var gs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wa=class extends gs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dl:r=t,a=2*e-n;break;case Ul:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dl:o=t,c=2*n-e;break;case Ul:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,y=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let M=0;M!==a;++M)r[M]=m*o[d+M]+y*o[l+M]+_*o[c+M]+v*o[u+M];return r}},Ta=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(i-e),u=1-d;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[c+h]*d;return r}},Ea=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=na(e,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Ep(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=aa;var Yi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Rr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};Aa.prototype.ValueTypeName="color";var Ra=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};Ra.prototype.ValueTypeName="number";var Ca=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let d=l+a;l!==d;l+=4)Jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},eo=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Rr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};Ia.prototype.ValueTypeName="vector";var Pa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&i.onStart!==void 0&&i.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,i.onProgress!==void 0&&i.onProgress(d,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yf=new Pa,La=class{constructor(t){this.manager=t!==void 0?t:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};La.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xs=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pl=new fe,Tu=new B,Eu=new B,Hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _s=class extends fs{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends Hl{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ys=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Da=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ch="\\[\\]\\.:\\/",Ap=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",Rp="[^"+ch.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",lh),Ip=/(WCOD+)?/.source.replace("WCOD",Rp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Dp=new RegExp("^"+Cp+Ip+Pp+Lp+"$"),Up=["material","materials","bones","map"],Gl=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Gl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);function hh(s,t,e,n){let i=Fp(n);switch(e){case Ql:return s*t;case or:return s*t/i.components*i.byteLength;case Ka:return s*t/i.components*i.byteLength;case eh:return s*t*2/i.components*i.byteLength;case ja:return s*t*2/i.components*i.byteLength;case th:return s*t*3/i.components*i.byteLength;case Nn:return s*t*4/i.components*i.byteLength;case Qa:return s*t*4/i.components*i.byteLength;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ao:case co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(s,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(s,8)*Math.max(t,8)/2;case sc:case rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Mc:case bc:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case wc:case Tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ec:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fp(s){switch(s){case Kn:case $l:return{byteLength:1,components:1};case ir:case Jl:case Ei:return{byteLength:2,components:1};case $a:case Ja:return{byteLength:2,components:4};case $i:case Za:case jn:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function zp(s){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,u=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let d=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,d);else{u.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<u.length;f++){let p=u[h],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,og=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:kp,alphamap_pars_fragment:Hp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:$p,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:om,common:am,cube_uv_reflection_fragment:cm,defaultnormal_vertex:lm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:fm,emissivemap_pars_fragment:dm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:xm,envmap_pars_fragment:_m,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Im,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:bm,fog_fragment:Sm,fog_pars_fragment:wm,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Em,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Um,lights_physical_fragment:Fm,lights_physical_pars_fragment:Nm,lights_fragment_begin:zm,lights_fragment_maps:Om,lights_fragment_end:Bm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:t0,normal_fragment_begin:e0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:f0,premultiplied_alpha_fragment:d0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:y0,shadowmap_vertex:M0,shadowmask_pars_fragment:b0,skinbase_vertex:S0,skinning_pars_vertex:w0,skinning_vertex:T0,skinnormal_vertex:E0,specularmap_fragment:A0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:I0,transmission_fragment:P0,transmission_pars_fragment:L0,uv_pars_fragment:D0,uv_pars_vertex:U0,uv_vertex:F0,worldpos_vertex:N0,background_vert:z0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:k0,cube_vert:H0,cube_frag:V0,depth_vert:G0,depth_frag:W0,distanceRGBA_vert:X0,distanceRGBA_frag:q0,equirect_vert:Y0,equirect_frag:Z0,linedashed_vert:$0,linedashed_frag:J0,meshbasic_vert:K0,meshbasic_frag:j0,meshlambert_vert:Q0,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:og,meshphysical_vert:ag,meshphysical_frag:cg,meshtoon_vert:lg,meshtoon_frag:hg,points_vert:ug,points_frag:fg,shadow_vert:dg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},Et={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ci={basic:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:on([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:on([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:on([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:on([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:on([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:on([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:on([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:on([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:on([Et.common,Et.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:on([Et.lights,Et.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ci.physical={uniforms:on([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Rc={r:0,b:0,g:0},ws=new An,xg=new fe;function _g(s,t,e,n,i,r,o){let a=new Xt(0),c=r===!0?0:1,l,d,u=null,h=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,M=p(_);M===null?m(a,c):M&&M.isColor&&(m(M,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,v){let M=p(v);M&&(M.isCubeTexture||M.mapping===io)?(d===void 0&&(d=new ve(new Xi(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Ss(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),ws.copy(v.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(ws)),d.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,(u!==M||h!==M.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,u=M,h=M.version,f=s.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ve(new Qr(2,2),new Oe({name:"BackgroundMaterial",uniforms:Ss(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(Rc,oh(s)),n.buffers.color.setClear(Rc.r,Rc.g,Rc.b,v,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g,dispose:y}}function vg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(b,C,U,I,P){let F=!1,O=u(I,U,C);r!==O&&(r=O,l(r.object)),F=f(b,I,U,P),F&&p(b,I,U,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(b,C,U,I),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function d(b){return s.deleteVertexArray(b)}function u(b,C,U){let I=U.wireframe===!0,P=n[b.id];P===void 0&&(P={},n[b.id]=P);let F=P[C.id];F===void 0&&(F={},P[C.id]=F);let O=F[I];return O===void 0&&(O=h(c()),F[I]=O),O}function h(b){let C=[],U=[],I=[];for(let P=0;P<e;P++)C[P]=0,U[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:I,object:b,attributes:{},index:null}}function f(b,C,U,I){let P=r.attributes,F=C.attributes,O=0,k=U.getAttributes();for(let z in k)if(k[z].location>=0){let J=P[z],Y=F[z];if(Y===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),J===void 0||J.attribute!==Y||Y&&J.data!==Y.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(b,C,U,I){let P={},F=C.attributes,O=0,k=U.getAttributes();for(let z in k)if(k[z].location>=0){let J=F[z];J===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let Y={};Y.attribute=J,J&&J.data&&(Y.data=J.data),P[z]=Y,O++}r.attributes=P,r.attributesNum=O,r.index=I}function x(){let b=r.newAttributes;for(let C=0,U=b.length;C<U;C++)b[C]=0}function g(b){m(b,0)}function m(b,C){let U=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;U[b]=1,I[b]===0&&(s.enableVertexAttribArray(b),I[b]=1),P[b]!==C&&(s.vertexAttribDivisor(b,C),P[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let U=0,I=C.length;U<I;U++)C[U]!==b[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function _(b,C,U,I,P,F,O){O===!0?s.vertexAttribIPointer(b,C,U,P,F):s.vertexAttribPointer(b,C,U,I,P,F)}function v(b,C,U,I){x();let P=I.attributes,F=U.getAttributes(),O=C.defaultAttributeValues;for(let k in F){let z=F[k];if(z.location>=0){let q=P[k];if(q===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let J=q.normalized,Y=q.itemSize,rt=t.get(q);if(rt===void 0)continue;let _t=rt.buffer,St=rt.type,Tt=rt.bytesPerElement,N=St===s.INT||St===s.UNSIGNED_INT||q.gpuType===Za;if(q.isInterleavedBufferAttribute){let X=q.data,st=X.stride,at=q.offset;if(X.isInstancedInterleavedBuffer){for(let ct=0;ct<z.locationSize;ct++)m(z.location+ct,X.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ct=0;ct<z.locationSize;ct++)g(z.location+ct);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let ct=0;ct<z.locationSize;ct++)_(z.location+ct,Y/z.locationSize,St,J,st*Tt,(at+Y/z.locationSize*ct)*Tt,N)}else{if(q.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)m(z.location+X,q.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let X=0;X<z.locationSize;X++)g(z.location+X);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let X=0;X<z.locationSize;X++)_(z.location+X,Y/z.locationSize,St,J,Y*Tt,Y/z.locationSize*X*Tt,N)}}else if(O!==void 0){let J=O[k];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(z.location,J);break;case 3:s.vertexAttrib3fv(z.location,J);break;case 4:s.vertexAttrib4fv(z.location,J);break;default:s.vertexAttrib1fv(z.location,J)}}}}y()}function M(){A();for(let b in n){let C=n[b];for(let U in C){let I=C[U];for(let P in I)d(I[P].object),delete I[P];delete C[U]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let U in C){let I=C[U];for(let P in I)d(I[P].object),delete I[P];delete C[U]}delete n[b.id]}function E(b){for(let C in n){let U=n[C];if(U[b.id]===void 0)continue;let I=U[b.id];for(let P in I)d(I[P].object),delete I[P];delete U[b.id]}}function A(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function yg(s,t,e){let n;function i(l){n=l}function r(l,d){s.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,u){u!==0&&(s.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let p=0;p<u;p++)f+=d[p];e.update(f,n,1)}function c(l,d,u,h){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],d[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=d[x]*h[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Nn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==jn&&!A)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:w}}function bg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ni,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?d(null):l();else{let y=r?0:n,_=y*4,v=m.clippingState||null;c.value=v,v=d(p,h,_,f);for(let M=0;M!==_;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Sg(s){let t=new WeakMap;function e(o,a){return a===Xa?o.mapping=Ms:a===qa&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xa||a===qa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pa(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lr=4,Mf=[.125,.215,.35,.446,.526,.582],As=20,uh=new _s,bf=new Xt,fh=null,dh=0,ph=0,mh=!1,Es=(1+Math.sqrt(5))/2,cr=1/Es,Sf=[new B(-Es,cr,0),new B(Es,cr,0),new B(-cr,0,Es),new B(cr,0,Es),new B(0,Es,-cr),new B(0,Es,cr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],wg=new B,Pc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=wg}=r;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,t.scissorTest=!1,Cc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ei,format:Nn,colorSpace:hs,depthBuffer:!1},i=wf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tg(r)),this._blurMaterial=Eg(r,t,e)}return i}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,uh)}_sceneToCubeUV(t,e,n,i,r){let c=new nn(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(bf),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new us({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new ve(new Xi,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(bf),m=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[_]));let M=this._cubeSize;Cc(i,v*M,_>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ms||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Cc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,uh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sf[(i-r-1)%Sf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new ve(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*As-1),x=r/p,g=isFinite(r)?1+Math.floor(d*x):As;g>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${As}`);let m=[],y=0;for(let E=0;E<As;++E){let A=E/x,S=Math.exp(-A*A/2);m.push(S),E===0?y+=S:E<g&&(y+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=p,h.mipInt.value=_-n;let v=this._sizeLods[i],M=3*v*(i>_-lr?i-_+lr:0),w=4*(this._cubeSize-v);Cc(e,M,w,3*v,2*v),c.setRenderTarget(e),c.render(u,uh)}};function Tg(s){let t=[],e=[],n=[],i=s,r=s-lr+1+Mf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-lr?c=Mf[o-s+lr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),_=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,A=w>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];y.set(S,x*p*w),_.set(h,g*p*w);let b=[w,w,w,w,w,w];v.set(b,m*p*w)}let M=new Ue;M.setAttribute("position",new ze(y,x)),M.setAttribute("uv",new ze(_,g)),M.setAttribute("faceIndex",new ze(v,m)),t.push(M),i>lr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wf(s,t,e){let n=new rn(s,t,e);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Eg(s,t,e){let n=new Float32Array(As),i=new B(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Th(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Tf(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ef(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function Ag(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xa||c===qa,d=c===Ms||c===bs;if(l||d){let u=t.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Pc(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new Pc(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cg(s,t,e,n){let i={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete i[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function c(u){let h=u.attributes;for(let f in h)t.update(h[f],s.ARRAY_BUFFER)}function l(u){let h=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],w=y[_+1],E=y[_+2];h.push(M,w,w,E,E,M)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,w=_+1,E=_+2;h.push(M,w,w,E,E,M)}}else return;let g=new(rh(h)?Nr:Fr)(h,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function d(u){let h=r.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Ig(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){s.drawElements(n,f,r,h*o),e.update(f,n,1)}function l(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*o,p),e.update(f,n,p))}function d(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(h,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)l(h[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*x[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Pg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Lg(s,t,e){let n=new WeakMap,i=new Ie;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*M*4*u),E=new Lr(w,v,M,u);E.type=jn,E.needsUpdate=!0;let A=_*4;for(let b=0;b<u;b++){let C=g[b],U=m[b],I=y[b],P=v*M*4*b;for(let F=0;F<C.count;F++){let O=F*A;f===!0&&(i.fromBufferAttribute(C,F),w[P+O+0]=i.x,w[P+O+1]=i.y,w[P+O+2]=i.z,w[P+O+3]=0),p===!0&&(i.fromBufferAttribute(U,F),w[P+O+4]=i.x,w[P+O+5]=i.y,w[P+O+6]=i.z,w[P+O+7]=0),x===!0&&(i.fromBufferAttribute(I,F),w[P+O+8]=i.x,w[P+O+9]=i.y,w[P+O+10]=i.z,w[P+O+11]=I.itemSize===4?i.w:1)}}h={count:u,texture:E,size:new vt(v,M)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Dg(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,u=t.get(c,d);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Xf=new dn,Af=new Br(1,1),qf=new Lr,Yf=new ua,Zf=new zr,Rf=[],Cf=[],If=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function ur(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Rf[i];if(r===void 0&&(r=new Float32Array(i),Rf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Dc(s,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function Og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Lf.set(n),s.uniformMatrix2fv(this.addr,!1,Lf),Ye(e,n)}}function Bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Pf.set(n),s.uniformMatrix3fv(this.addr,!1,Pf),Ye(e,n)}}function kg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;If.set(n),s.uniformMatrix4fv(this.addr,!1,If),Ye(e,n)}}function Hg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function Xg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function $g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Af.compareFunction=ih,r=Af):r=Xf,e.setTexture2D(t||r,i)}function Jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yf,i)}function Kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Zf,i)}function jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||qf,i)}function Qg(s){switch(s){case 5126:return Ug;case 35664:return Fg;case 35665:return Ng;case 35666:return zg;case 35674:return Og;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}function tx(s,t){s.uniform1fv(this.addr,t)}function ex(s,t){let e=ur(t,this.size,2);s.uniform2fv(this.addr,e)}function nx(s,t){let e=ur(t,this.size,3);s.uniform3fv(this.addr,e)}function ix(s,t){let e=ur(t,this.size,4);s.uniform4fv(this.addr,e)}function sx(s,t){let e=ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function rx(s,t){let e=ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ox(s,t){let e=ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ax(s,t){s.uniform1iv(this.addr,t)}function cx(s,t){s.uniform2iv(this.addr,t)}function lx(s,t){s.uniform3iv(this.addr,t)}function hx(s,t){s.uniform4iv(this.addr,t)}function ux(s,t){s.uniform1uiv(this.addr,t)}function fx(s,t){s.uniform2uiv(this.addr,t)}function dx(s,t){s.uniform3uiv(this.addr,t)}function px(s,t){s.uniform4uiv(this.addr,t)}function mx(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Xf,r[o])}function gx(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Yf,r[o])}function xx(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Zf,r[o])}function _x(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||qf,r[o])}function vx(s){switch(s){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Df(s,t){s.seq.push(t),s.map[t.id]=t}function yx(s,t,e){let n=s.name,i=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Df(e,l===void 0?new xh(a,s,t):new _h(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new vh(a),Df(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);yx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Uf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Mx=37297,bx=0;function Sx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ff=new ne;function wx(s){ue._getMatrix(Ff,ue.workingColorSpace,s);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Cr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Nf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Sx(s.getShaderSource(t),a)}else return r}function Tx(s,t){let e=wx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ex(s,t){let e;switch(t){case Yu:e="Linear";break;case Zu:e="Reinhard";break;case $u:e="Cineon";break;case Ju:e="ACESFilmic";break;case ju:e="AgX";break;case Qu:e="Neutral";break;case Ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new B;function Ax(){ue.getLuminanceCoefficients(Ic);let s=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Cx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ix(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ho(s){return s!==""}function zf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Of(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(s){return s.replace(Px,Dx)}var Lx=new Map;function Dx(s,t){let e=ae[t];if(e===void 0){let n=Lx.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yh(e)}var Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(s){return s.replace(Ux,Fx)}function Fx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Nx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ua?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ox(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function Bx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case Xu:t="ENVMAP_BLENDING_MIX";break;case qu:t="ENVMAP_BLENDING_ADD";break}return t}function kx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Nx(e),l=zx(e),d=Ox(e),u=Bx(e),h=kx(e),f=Rx(e),p=Cx(r),x=i.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(g=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Tx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=yh(o),o=zf(o,e),o=Of(o,e),a=yh(a),a=zf(a,e),a=Of(a,e),o=Bf(o),a=Bf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,v=y+m+a,M=Uf(i,i.VERTEX_SHADER,_),w=Uf(i,i.FRAGMENT_SHADER,v);i.attachShader(x,M),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",I=i.getShaderInfoLog(M)||"",P=i.getShaderInfoLog(w)||"",F=U.trim(),O=I.trim(),k=P.trim(),z=!0,q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,w);else{let J=Nf(i,M,"vertex"),Y=Nf(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+J+`
`+Y)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||k==="")&&(q=!1);q&&(C.diagnostics={runnable:z,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:k,prefix:m}})}i.deleteShader(M),i.deleteShader(w),A=new hr(i,x),S=Ix(i,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,Mx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Vx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Gx(s,t,e,n,i,r,o){let a=new Dr,c=new Mh,l=new Set,d=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,C,U,I){let P=U.fog,F=I.geometry,O=S.isMeshStandardMaterial?U.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),z=k&&k.mapping===io?k.image.height:null,q=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Y=J!==void 0?J.length:0,rt=0;F.morphAttributes.position!==void 0&&(rt=1),F.morphAttributes.normal!==void 0&&(rt=2),F.morphAttributes.color!==void 0&&(rt=3);let _t,St,Tt,N;if(q){let ge=ci[q];_t=ge.vertexShader,St=ge.fragmentShader}else _t=S.vertexShader,St=S.fragmentShader,c.update(S),Tt=c.getVertexShaderID(S),N=c.getFragmentShaderID(S);let X=s.getRenderTarget(),st=s.state.buffers.depth.getReversed(),at=I.isInstancedMesh===!0,ct=I.isBatchedMesh===!0,Pt=!!S.map,Jt=!!S.matcap,D=!!k,nt=!!S.aoMap,et=!!S.lightMap,tt=!!S.bumpMap,Q=!!S.normalMap,Mt=!!S.displacementMap,lt=!!S.emissiveMap,bt=!!S.metalnessMap,Qt=!!S.roughnessMap,Kt=S.anisotropy>0,L=S.clearcoat>0,T=S.dispersion>0,W=S.iridescence>0,K=S.sheen>0,ot=S.transmission>0,j=Kt&&!!S.anisotropyMap,Ot=L&&!!S.clearcoatMap,mt=L&&!!S.clearcoatNormalMap,Ft=L&&!!S.clearcoatRoughnessMap,Nt=W&&!!S.iridescenceMap,ht=W&&!!S.iridescenceThicknessMap,Ct=K&&!!S.sheenColorMap,qt=K&&!!S.sheenRoughnessMap,Bt=!!S.specularMap,At=!!S.specularColorMap,se=!!S.specularIntensityMap,H=ot&&!!S.transmissionMap,dt=ot&&!!S.thicknessMap,wt=!!S.gradientMap,Dt=!!S.alphaMap,ut=S.alphaTest>0,it=!!S.alphaHash,zt=!!S.extensions,te=Ti;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(te=s.toneMapping);let Ae={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:_t,fragmentShader:St,defines:S.defines,customVertexShaderID:Tt,customFragmentShaderID:N,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ct,batchingColor:ct&&I._colorsTexture!==null,instancing:at,instancingColor:at&&I.instanceColor!==null,instancingMorph:at&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:X===null?s.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:hs,alphaToCoverage:!!S.alphaToCoverage,map:Pt,matcap:Jt,envMap:D,envMapMode:D&&k.mapping,envMapCubeUVHeight:z,aoMap:nt,lightMap:et,bumpMap:tt,normalMap:Q,displacementMap:h&&Mt,emissiveMap:lt,normalMapObjectSpace:Q&&S.normalMapType===sf,normalMapTangentSpace:Q&&S.normalMapType===nh,metalnessMap:bt,roughnessMap:Qt,anisotropy:Kt,anisotropyMap:j,clearcoat:L,clearcoatMap:Ot,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ft,dispersion:T,iridescence:W,iridescenceMap:Nt,iridescenceThicknessMap:ht,sheen:K,sheenColorMap:Ct,sheenRoughnessMap:qt,specularMap:Bt,specularColorMap:At,specularIntensityMap:se,transmission:ot,transmissionMap:H,thicknessMap:dt,gradientMap:wt,opaque:S.transparent===!1&&S.blending===cs&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ut,alphaHash:it,combine:S.combine,mapUv:Pt&&x(S.map.channel),aoMapUv:nt&&x(S.aoMap.channel),lightMapUv:et&&x(S.lightMap.channel),bumpMapUv:tt&&x(S.bumpMap.channel),normalMapUv:Q&&x(S.normalMap.channel),displacementMapUv:Mt&&x(S.displacementMap.channel),emissiveMapUv:lt&&x(S.emissiveMap.channel),metalnessMapUv:bt&&x(S.metalnessMap.channel),roughnessMapUv:Qt&&x(S.roughnessMap.channel),anisotropyMapUv:j&&x(S.anisotropyMap.channel),clearcoatMapUv:Ot&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:qt&&x(S.sheenRoughnessMap.channel),specularMapUv:Bt&&x(S.specularMap.channel),specularColorMapUv:At&&x(S.specularColorMap.channel),specularIntensityMapUv:se&&x(S.specularIntensityMap.channel),transmissionMapUv:H&&x(S.transmissionMap.channel),thicknessMapUv:dt&&x(S.thicknessMap.channel),alphaMapUv:Dt&&x(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Q||Kt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Pt||Dt),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:Pt&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Se,flipSided:S.side===je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(b,S),_(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let b=p[S.type],C;if(b){let U=ci[b];C=mf.clone(U.uniforms)}else C=S.uniforms;return C}function M(S,b){let C;for(let U=0,I=d.length;U<I;U++){let P=d[U];if(P.cacheKey===b){C=P,++C.usedTimes;break}}return C===void 0&&(C=new Hx(s,b,S,r),d.push(C)),C}function w(S){if(--S.usedTimes===0){let b=d.indexOf(S);d[b]=d[d.length-1],d.pop(),S.destroy()}}function E(S){c.remove(S)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:d,dispose:A}}function Wx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Xx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Hf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Vf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,h,f,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,h,f,p,x,g){let m=o(u,h,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(u,h,f,p,x,g){let m=o(u,h,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||Xx),n.length>1&&n.sort(h||Hf),i.length>1&&i.sort(h||Hf)}function d(){for(let u=t,h=s.length;u<h;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:d,sort:l}}function qx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Vf,s.set(n,[o])):i>=r.length?(o=new Vf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Yx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Xt};break;case"SpotLight":e={position:new B,direction:new B,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function Zx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var $x=0;function Jx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kx(s){let t=new Yx,e=Zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let i=new B,r=new fe,o=new fe;function a(l){let d=0,u=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,M=0,w=0,E=0;l.sort(Jx);for(let S=0,b=l.length;S<b;S++){let C=l[S],U=C.color,I=C.intensity,P=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=U.r*I,u+=U.g*I,h+=U.b*I;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],I);E++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=O,f++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(U).multiplyScalar(I),O.distance=P,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;let k=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,k.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=k.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=F,v++}x++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(U).multiplyScalar(I),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=O,g++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=O,p++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(I),O.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[m]=O,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,A.directionalLength=f,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=E,n.version=$x++)}function c(l,d){let u=0,h=0,f=0,p=0,x=0,g=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Gf(s){let t=new Kx(s),e=[],n=[];function i(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Gf(s),t.set(i,[a])):r>=o.length?(a=new Gf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`;function e_(s,t,e){let n=new Qs,i=new vt,r=new vt,o=new Ie,a=new ba({depthPacking:nf}),c=new Sa,l={},d=e.maxTextureSize,u={[$n]:je,[je]:$n,[Se]:Se},h=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Qx,fragmentShader:t_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ue;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let m=this.type;this.render=function(w,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(wi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=m!==ri&&this.type===ri,P=m===ri&&this.type!==ri;for(let F=0,O=w.length;F<O;F++){let k=w[F],z=k.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let q=z.getFrameExtents();if(i.multiply(q),r.copy(z.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/q.x),i.x=r.x*q.x,z.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/q.y),i.y=r.y*q.y,z.mapSize.y=r.y)),z.map===null||I===!0||P===!0){let Y=this.type!==ri?{minFilter:yn,magFilter:yn}:{};z.map!==null&&z.map.dispose(),z.map=new rn(i.x,i.y,Y),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let J=z.getViewportCount();for(let Y=0;Y<J;Y++){let rt=z.getViewport(Y);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),U.viewport(o),z.updateMatrices(k,Y),n=z.getFrustum(),v(E,A,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===ri&&y(z,A),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,b,C)};function y(w,E){let A=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new rn(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,A,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,A,f,x,null)}function _(w,E,A,S){let b=null,C=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=A.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=b.uuid,I=E.uuid,P=l[U];P===void 0&&(P={},l[U]=P);let F=P[I];F===void 0&&(F=b.clone(),P[I]=F,E.addEventListener("dispose",M)),b=F}if(b.visible=E.visible,b.wireframe=E.wireframe,S===ri?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=s.properties.get(b);U.light=A}return b}function v(w,E,A,S,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let I=t.update(w),P=w.material;if(Array.isArray(P)){let F=I.groups;for(let O=0,k=F.length;O<k;O++){let z=F[O],q=P[z.materialIndex];if(q&&q.visible){let J=_(w,q,S,b);w.onBeforeShadow(s,w,E,A,I,J,z),s.renderBufferDirect(A,null,I,J,w,z),w.onAfterShadow(s,w,E,A,I,J,z)}}}else if(P.visible){let F=_(w,P,S,b);w.onBeforeShadow(s,w,E,A,I,F,null),s.renderBufferDirect(A,null,I,F,w,null),w.onAfterShadow(s,w,E,A,I,F,null)}}let U=w.children;for(let I=0,P=U.length;I<P;I++)v(U[I],E,A,S,b)}function M(w){w.target.removeEventListener("dispose",M);for(let A in l){let S=l[A],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var n_={[za]:Oa,[Ba]:Va,[ka]:Ga,[ls]:Ha,[Oa]:za,[Va]:Ba,[Ga]:ka,[Ha]:ls};function i_(s,t){function e(){let H=!1,dt=new Ie,wt=null,Dt=new Ie(0,0,0,0);return{setMask:function(ut){wt!==ut&&!H&&(s.colorMask(ut,ut,ut,ut),wt=ut)},setLocked:function(ut){H=ut},setClear:function(ut,it,zt,te,Ae){Ae===!0&&(ut*=te,it*=te,zt*=te),dt.set(ut,it,zt,te),Dt.equals(dt)===!1&&(s.clearColor(ut,it,zt,te),Dt.copy(dt))},reset:function(){H=!1,wt=null,Dt.set(-1,0,0,0)}}}function n(){let H=!1,dt=!1,wt=null,Dt=null,ut=null;return{setReversed:function(it){if(dt!==it){let zt=t.get("EXT_clip_control");it?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),dt=it;let te=ut;ut=null,this.setClear(te)}},getReversed:function(){return dt},setTest:function(it){it?X(s.DEPTH_TEST):st(s.DEPTH_TEST)},setMask:function(it){wt!==it&&!H&&(s.depthMask(it),wt=it)},setFunc:function(it){if(dt&&(it=n_[it]),Dt!==it){switch(it){case za:s.depthFunc(s.NEVER);break;case Oa:s.depthFunc(s.ALWAYS);break;case Ba:s.depthFunc(s.LESS);break;case ls:s.depthFunc(s.LEQUAL);break;case ka:s.depthFunc(s.EQUAL);break;case Ha:s.depthFunc(s.GEQUAL);break;case Va:s.depthFunc(s.GREATER);break;case Ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Dt=it}},setLocked:function(it){H=it},setClear:function(it){ut!==it&&(dt&&(it=1-it),s.clearDepth(it),ut=it)},reset:function(){H=!1,wt=null,Dt=null,ut=null,dt=!1}}}function i(){let H=!1,dt=null,wt=null,Dt=null,ut=null,it=null,zt=null,te=null,Ae=null;return{setTest:function(ge){H||(ge?X(s.STENCIL_TEST):st(s.STENCIL_TEST))},setMask:function(ge){dt!==ge&&!H&&(s.stencilMask(ge),dt=ge)},setFunc:function(ge,di,ei){(wt!==ge||Dt!==di||ut!==ei)&&(s.stencilFunc(ge,di,ei),wt=ge,Dt=di,ut=ei)},setOp:function(ge,di,ei){(it!==ge||zt!==di||te!==ei)&&(s.stencilOp(ge,di,ei),it=ge,zt=di,te=ei)},setLocked:function(ge){H=ge},setClear:function(ge){Ae!==ge&&(s.clearStencil(ge),Ae=ge)},reset:function(){H=!1,dt=null,wt=null,Dt=null,ut=null,it=null,zt=null,te=null,Ae=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,d={},u={},h=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,M=null,w=null,E=new Xt(0,0,0),A=0,S=!1,b=null,C=null,U=null,I=null,P=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=k>=2);let q=null,J={},Y=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),_t=new Ie().fromArray(Y),St=new Ie().fromArray(rt);function Tt(H,dt,wt,Dt){let ut=new Uint8Array(4),it=s.createTexture();s.bindTexture(H,it),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<wt;zt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Dt,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(dt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return it}let N={};N[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),N[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),N[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(s.DEPTH_TEST),o.setFunc(ls),tt(!1),Q(Wl),X(s.CULL_FACE),nt(wi);function X(H){d[H]!==!0&&(s.enable(H),d[H]=!0)}function st(H){d[H]!==!1&&(s.disable(H),d[H]=!1)}function at(H,dt){return u[H]!==dt?(s.bindFramebuffer(H,dt),u[H]=dt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function ct(H,dt){let wt=f,Dt=!1;if(H){wt=h.get(dt),wt===void 0&&(wt=[],h.set(dt,wt));let ut=H.textures;if(wt.length!==ut.length||wt[0]!==s.COLOR_ATTACHMENT0){for(let it=0,zt=ut.length;it<zt;it++)wt[it]=s.COLOR_ATTACHMENT0+it;wt.length=ut.length,Dt=!0}}else wt[0]!==s.BACK&&(wt[0]=s.BACK,Dt=!0);Dt&&s.drawBuffers(wt)}function Pt(H){return p!==H?(s.useProgram(H),p=H,!0):!1}let Jt={[Vi]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[Iu]:s.FUNC_REVERSE_SUBTRACT};Jt[Pu]=s.MIN,Jt[Lu]=s.MAX;let D={[Du]:s.ZERO,[Na]:s.ONE,[Uu]:s.SRC_COLOR,[sa]:s.SRC_ALPHA,[ku]:s.SRC_ALPHA_SATURATE,[Ou]:s.DST_COLOR,[Nu]:s.DST_ALPHA,[Fu]:s.ONE_MINUS_SRC_COLOR,[Zs]:s.ONE_MINUS_SRC_ALPHA,[Bu]:s.ONE_MINUS_DST_COLOR,[zu]:s.ONE_MINUS_DST_ALPHA,[Hu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Wu]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(H,dt,wt,Dt,ut,it,zt,te,Ae,ge){if(H===wi){x===!0&&(st(s.BLEND),x=!1);return}if(x===!1&&(X(s.BLEND),x=!0),H!==Fa){if(H!==g||ge!==S){if((m!==Vi||v!==Vi)&&(s.blendEquation(s.FUNC_ADD),m=Vi,v=Vi),ge)switch(H){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFunc(s.ONE,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,M=null,w=null,E.set(0,0,0),A=0,g=H,S=ge}return}ut=ut||dt,it=it||wt,zt=zt||Dt,(dt!==m||ut!==v)&&(s.blendEquationSeparate(Jt[dt],Jt[ut]),m=dt,v=ut),(wt!==y||Dt!==_||it!==M||zt!==w)&&(s.blendFuncSeparate(D[wt],D[Dt],D[it],D[zt]),y=wt,_=Dt,M=it,w=zt),(te.equals(E)===!1||Ae!==A)&&(s.blendColor(te.r,te.g,te.b,Ae),E.copy(te),A=Ae),g=H,S=!1}function et(H,dt){H.side===Se?st(s.CULL_FACE):X(s.CULL_FACE);let wt=H.side===je;dt&&(wt=!wt),tt(wt),H.blending===cs&&H.transparent===!1?nt(wi):nt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Dt=H.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?X(s.SAMPLE_ALPHA_TO_COVERAGE):st(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(H){b!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),b=H)}function Q(H){H!==Au?(X(s.CULL_FACE),H!==C&&(H===Wl?s.cullFace(s.BACK):H===Ru?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):st(s.CULL_FACE),C=H}function Mt(H){H!==U&&(O&&s.lineWidth(H),U=H)}function lt(H,dt,wt){H?(X(s.POLYGON_OFFSET_FILL),(I!==dt||P!==wt)&&(s.polygonOffset(dt,wt),I=dt,P=wt)):st(s.POLYGON_OFFSET_FILL)}function bt(H){H?X(s.SCISSOR_TEST):st(s.SCISSOR_TEST)}function Qt(H){H===void 0&&(H=s.TEXTURE0+F-1),q!==H&&(s.activeTexture(H),q=H)}function Kt(H,dt,wt){wt===void 0&&(q===null?wt=s.TEXTURE0+F-1:wt=q);let Dt=J[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},J[wt]=Dt),(Dt.type!==H||Dt.texture!==dt)&&(q!==wt&&(s.activeTexture(wt),q=wt),s.bindTexture(H,dt||N[H]),Dt.type=H,Dt.texture=dt)}function L(){let H=J[q];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(H){_t.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),_t.copy(H))}function qt(H){St.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),St.copy(H))}function Bt(H,dt){let wt=l.get(dt);wt===void 0&&(wt=new WeakMap,l.set(dt,wt));let Dt=wt.get(H);Dt===void 0&&(Dt=s.getUniformBlockIndex(dt,H.name),wt.set(H,Dt))}function At(H,dt){let Dt=l.get(dt).get(H);c.get(dt)!==Dt&&(s.uniformBlockBinding(dt,Dt,H.__bindingPointIndex),c.set(dt,Dt))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},q=null,J={},u={},h=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,M=null,w=null,E=new Xt(0,0,0),A=0,S=!1,b=null,C=null,U=null,I=null,P=null,_t.set(0,0,s.canvas.width,s.canvas.height),St.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:st,bindFramebuffer:at,drawBuffers:ct,useProgram:Pt,setBlending:nt,setMaterial:et,setFlipSided:tt,setCullFace:Q,setLineWidth:Mt,setPolygonOffset:lt,setScissorTest:bt,activeTexture:Qt,bindTexture:Kt,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:W,texImage2D:Nt,texImage3D:ht,updateUBOMapping:Bt,uniformBlockBinding:At,texStorage2D:mt,texStorage3D:Ft,texSubImage2D:K,texSubImage3D:ot,compressedTexSubImage2D:j,compressedTexSubImage3D:Ot,scissor:Ct,viewport:qt,reset:se}}function s_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return f?new OffscreenCanvas(L,T):Pr("canvas")}function x(L,T,W){let K=1,ot=Kt(L);if((ot.width>W||ot.height>W)&&(K=W/Math.max(ot.width,ot.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let j=Math.floor(K*ot.width),Ot=Math.floor(K*ot.height);u===void 0&&(u=p(j,Ot));let mt=T?p(j,Ot):u;return mt.width=j,mt.height=Ot,mt.getContext("2d").drawImage(L,0,0,j,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+j+"x"+Ot+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(L,T,W,K,ot=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=T;if(T===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),T===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),T===s.RGBA){let Ot=ot?Cr:ue.getTransfer(K);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=Ot===_e?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(L,T){let W;return L?T===null||T===$i||T===sr?W=s.DEPTH24_STENCIL8:T===jn?W=s.DEPTH32F_STENCIL8:T===ir&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===sr?W=s.DEPTH_COMPONENT24:T===jn?W=s.DEPTH_COMPONENT32F:T===ir&&(W=s.DEPTH_COMPONENT16),W}function M(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==yn&&L.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){let T=L.target;T.removeEventListener("dispose",w),A(T),T.isVideoTexture&&d.delete(T)}function E(L){let T=L.target;T.removeEventListener("dispose",E),b(T)}function A(L){let T=n.get(L);if(T.__webglInit===void 0)return;let W=L.source,K=h.get(W);if(K){let ot=K[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(L),Object.keys(K).length===0&&h.delete(W)}n.remove(L)}function S(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let W=L.source,K=h.get(W);delete K[T.__cacheKey],o.memory.textures--}function b(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let ot=0;ot<T.__webglFramebuffer[K].length;ot++)s.deleteFramebuffer(T.__webglFramebuffer[K][ot]);else s.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)s.deleteFramebuffer(T.__webglFramebuffer[K]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=L.textures;for(let K=0,ot=W.length;K<ot;K++){let j=n.get(W[K]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[K])}n.remove(L)}let C=0;function U(){C=0}function I(){let L=C;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),C+=1,L}function P(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function F(L,T){let W=n.get(L);if(L.isVideoTexture&&bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(W,L,T);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function O(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){N(W,L,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function k(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){N(W,L,T);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function z(L,T){let W=n.get(L);if(L.version>0&&W.__version!==L.version){X(W,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let q={[ra]:s.REPEAT,[Hi]:s.CLAMP_TO_EDGE,[oa]:s.MIRRORED_REPEAT},J={[yn]:s.NEAREST,[tf]:s.NEAREST_MIPMAP_NEAREST,[so]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Ya]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},Y={[rf]:s.NEVER,[uf]:s.ALWAYS,[of]:s.LESS,[ih]:s.LEQUAL,[af]:s.EQUAL,[hf]:s.GEQUAL,[cf]:s.GREATER,[lf]:s.NOTEQUAL};function rt(L,T){if(T.type===jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===sn||T.magFilter===Ya||T.magFilter===so||T.magFilter===ai||T.minFilter===sn||T.minFilter===Ya||T.minFilter===so||T.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,q[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,q[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,q[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,J[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Y[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==so&&T.minFilter!==ai||T.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));let K=T.source,ot=h.get(K);ot===void 0&&(ot={},h.set(K,ot));let j=P(T);if(j!==L.__cacheKey){ot[j]===void 0&&(ot[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[j].usedTimes++;let Ot=ot[L.__cacheKey];Ot!==void 0&&(ot[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&S(T)),L.__cacheKey=j,L.__webglTexture=ot[j].texture}return W}function St(L,T,W){return Math.floor(Math.floor(L/W)/T)}function Tt(L,T,W,K){let j=L.updateRanges;if(j.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,K,T.data);else{j.sort((ht,Ct)=>ht.start-Ct.start);let Ot=0;for(let ht=1;ht<j.length;ht++){let Ct=j[Ot],qt=j[ht],Bt=Ct.start+Ct.count,At=St(qt.start,T.width,4),se=St(Ct.start,T.width,4);qt.start<=Bt+1&&At===se&&St(qt.start+qt.count-1,T.width,4)===At?Ct.count=Math.max(Ct.count,qt.start+qt.count-Ct.start):(++Ot,j[Ot]=qt)}j.length=Ot+1;let mt=s.getParameter(s.UNPACK_ROW_LENGTH),Ft=s.getParameter(s.UNPACK_SKIP_PIXELS),Nt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ht=0,Ct=j.length;ht<Ct;ht++){let qt=j[ht],Bt=Math.floor(qt.start/4),At=Math.ceil(qt.count/4),se=Bt%T.width,H=Math.floor(Bt/T.width),dt=At,wt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,se),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,se,H,dt,wt,W,K,T.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,mt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ft),s.pixelStorei(s.UNPACK_SKIP_ROWS,Nt)}}function N(L,T,W){let K=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=s.TEXTURE_3D);let ot=_t(L,T),j=T.source;e.bindTexture(K,L.__webglTexture,s.TEXTURE0+W);let Ot=n.get(j);if(j.version!==Ot.__version||ot===!0){e.activeTexture(s.TEXTURE0+W);let mt=ue.getPrimaries(ue.workingColorSpace),Ft=T.colorSpace===Ai?null:ue.getPrimaries(T.colorSpace),Nt=T.colorSpace===Ai||mt===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ht=x(T.image,!1,i.maxTextureSize);ht=Qt(T,ht);let Ct=r.convert(T.format,T.colorSpace),qt=r.convert(T.type),Bt=_(T.internalFormat,Ct,qt,T.colorSpace,T.isVideoTexture);rt(K,T);let At,se=T.mipmaps,H=T.isVideoTexture!==!0,dt=Ot.__version===void 0||ot===!0,wt=j.dataReady,Dt=M(T,ht);if(T.isDepthTexture)Bt=v(T.format===rr,T.type),dt&&(H?e.texStorage2D(s.TEXTURE_2D,1,Bt,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Ct,qt,null));else if(T.isDataTexture)if(se.length>0){H&&dt&&e.texStorage2D(s.TEXTURE_2D,Dt,Bt,se[0].width,se[0].height);for(let ut=0,it=se.length;ut<it;ut++)At=se[ut],H?wt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,At.width,At.height,Ct,qt,At.data):e.texImage2D(s.TEXTURE_2D,ut,Bt,At.width,At.height,0,Ct,qt,At.data);T.generateMipmaps=!1}else H?(dt&&e.texStorage2D(s.TEXTURE_2D,Dt,Bt,ht.width,ht.height),wt&&Tt(T,ht,Ct,qt)):e.texImage2D(s.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Ct,qt,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Bt,se[0].width,se[0].height,ht.depth);for(let ut=0,it=se.length;ut<it;ut++)if(At=se[ut],T.format!==Nn)if(Ct!==null)if(H){if(wt)if(T.layerUpdates.size>0){let zt=hh(At.width,At.height,T.format,T.type);for(let te of T.layerUpdates){let Ae=At.data.subarray(te*zt/At.data.BYTES_PER_ELEMENT,(te+1)*zt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,te,At.width,At.height,1,Ct,Ae)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,At.width,At.height,ht.depth,Ct,At.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,Bt,At.width,At.height,ht.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?wt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,At.width,At.height,ht.depth,Ct,qt,At.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,Bt,At.width,At.height,ht.depth,0,Ct,qt,At.data)}else{H&&dt&&e.texStorage2D(s.TEXTURE_2D,Dt,Bt,se[0].width,se[0].height);for(let ut=0,it=se.length;ut<it;ut++)At=se[ut],T.format!==Nn?Ct!==null?H?wt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?wt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,At.width,At.height,Ct,qt,At.data):e.texImage2D(s.TEXTURE_2D,ut,Bt,At.width,At.height,0,Ct,qt,At.data)}else if(T.isDataArrayTexture)if(H){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Bt,ht.width,ht.height,ht.depth),wt)if(T.layerUpdates.size>0){let ut=hh(ht.width,ht.height,T.format,T.type);for(let it of T.layerUpdates){let zt=ht.data.subarray(it*ut/ht.data.BYTES_PER_ELEMENT,(it+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,Ct,qt,zt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,qt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,ht.width,ht.height,ht.depth,0,Ct,qt,ht.data);else if(T.isData3DTexture)H?(dt&&e.texStorage3D(s.TEXTURE_3D,Dt,Bt,ht.width,ht.height,ht.depth),wt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,qt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,ht.width,ht.height,ht.depth,0,Ct,qt,ht.data);else if(T.isFramebufferTexture){if(dt)if(H)e.texStorage2D(s.TEXTURE_2D,Dt,Bt,ht.width,ht.height);else{let ut=ht.width,it=ht.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(s.TEXTURE_2D,zt,Bt,ut,it,0,Ct,qt,null),ut>>=1,it>>=1}}else if(se.length>0){if(H&&dt){let ut=Kt(se[0]);e.texStorage2D(s.TEXTURE_2D,Dt,Bt,ut.width,ut.height)}for(let ut=0,it=se.length;ut<it;ut++)At=se[ut],H?wt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Ct,qt,At):e.texImage2D(s.TEXTURE_2D,ut,Bt,Ct,qt,At);T.generateMipmaps=!1}else if(H){if(dt){let ut=Kt(ht);e.texStorage2D(s.TEXTURE_2D,Dt,Bt,ut.width,ut.height)}wt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,qt,ht)}else e.texImage2D(s.TEXTURE_2D,0,Bt,Ct,qt,ht);g(T)&&m(K),Ot.__version=j.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function X(L,T,W){if(T.image.length!==6)return;let K=_t(L,T),ot=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+W);let j=n.get(ot);if(ot.version!==j.__version||K===!0){e.activeTexture(s.TEXTURE0+W);let Ot=ue.getPrimaries(ue.workingColorSpace),mt=T.colorSpace===Ai?null:ue.getPrimaries(T.colorSpace),Ft=T.colorSpace===Ai||Ot===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let it=0;it<6;it++)!Nt&&!ht?Ct[it]=x(T.image[it],!0,i.maxCubemapSize):Ct[it]=ht?T.image[it].image:T.image[it],Ct[it]=Qt(T,Ct[it]);let qt=Ct[0],Bt=r.convert(T.format,T.colorSpace),At=r.convert(T.type),se=_(T.internalFormat,Bt,At,T.colorSpace),H=T.isVideoTexture!==!0,dt=j.__version===void 0||K===!0,wt=ot.dataReady,Dt=M(T,qt);rt(s.TEXTURE_CUBE_MAP,T);let ut;if(Nt){H&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,se,qt.width,qt.height);for(let it=0;it<6;it++){ut=Ct[it].mipmaps;for(let zt=0;zt<ut.length;zt++){let te=ut[zt];T.format!==Nn?Bt!==null?H?wt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt,0,0,te.width,te.height,Bt,te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt,se,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt,0,0,te.width,te.height,Bt,At,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt,se,te.width,te.height,0,Bt,At,te.data)}}}else{if(ut=T.mipmaps,H&&dt){ut.length>0&&Dt++;let it=Kt(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,se,it.width,it.height)}for(let it=0;it<6;it++)if(ht){H?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ct[it].width,Ct[it].height,Bt,At,Ct[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,se,Ct[it].width,Ct[it].height,0,Bt,At,Ct[it].data);for(let zt=0;zt<ut.length;zt++){let Ae=ut[zt].image[it].image;H?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt+1,0,0,Ae.width,Ae.height,Bt,At,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt+1,se,Ae.width,Ae.height,0,Bt,At,Ae.data)}}else{H?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Bt,At,Ct[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,se,Bt,At,Ct[it]);for(let zt=0;zt<ut.length;zt++){let te=ut[zt];H?wt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt+1,0,0,Bt,At,te.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,zt+1,se,Bt,At,te.image[it])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),j.__version=ot.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function st(L,T,W,K,ot,j){let Ot=r.convert(W.format,W.colorSpace),mt=r.convert(W.type),Ft=_(W.internalFormat,Ot,mt,W.colorSpace),Nt=n.get(T),ht=n.get(W);if(ht.__renderTarget=T,!Nt.__hasExternalTextures){let Ct=Math.max(1,T.width>>j),qt=Math.max(1,T.height>>j);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,j,Ft,Ct,qt,T.depth,0,Ot,mt,null):e.texImage2D(ot,j,Ft,Ct,qt,0,Ot,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),lt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,ot,ht.__webglTexture,0,Mt(T)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,ot,ht.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(L,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let K=T.depthTexture,ot=K&&K.isDepthTexture?K.type:null,j=v(T.stencilBuffer,ot),Ot=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=Mt(T);lt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,j,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ot,s.RENDERBUFFER,L)}else{let K=T.textures;for(let ot=0;ot<K.length;ot++){let j=K[ot],Ot=r.convert(j.format,j.colorSpace),mt=r.convert(j.type),Ft=_(j.internalFormat,Ot,mt,j.colorSpace),Nt=Mt(T);W&&lt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,Ft,T.width,T.height):lt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt,Ft,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ft,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ct(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let ot=K.__webglTexture,j=Mt(T);if(T.depthTexture.format===$s)lt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0);else if(T.depthTexture.format===rr)lt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Pt(L){let T=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",ot)};K.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=K}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=L.texture.mipmaps;K&&K.length>0?ct(T.__webglFramebuffer[0],L):ct(T.__webglFramebuffer,L)}else if(W){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=s.createRenderbuffer(),at(T.__webglDepthbuffer[K],L,!1);else{let ot=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,j)}}else{let K=L.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),at(T.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,j)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(L,T,W){let K=n.get(L);T!==void 0&&st(K.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Pt(L)}function D(L){let T=L.texture,W=n.get(L),K=n.get(T);L.addEventListener("dispose",E);let ot=L.textures,j=L.isWebGLCubeRenderTarget===!0,Ot=ot.length>1;if(Ot||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=T.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[mt]=[];for(let Ft=0;Ft<T.mipmaps.length;Ft++)W.__webglFramebuffer[mt][Ft]=s.createFramebuffer()}else W.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)W.__webglFramebuffer[mt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Ot)for(let mt=0,Ft=ot.length;mt<Ft;mt++){let Nt=n.get(ot[mt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&lt(L)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let mt=0;mt<ot.length;mt++){let Ft=ot[mt];W.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[mt]);let Nt=r.convert(Ft.format,Ft.colorSpace),ht=r.convert(Ft.type),Ct=_(Ft.internalFormat,Nt,ht,Ft.colorSpace,L.isXRRenderTarget===!0),qt=Mt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,Ct,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,W.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),at(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),rt(s.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)st(W.__webglFramebuffer[mt][Ft],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ft);else st(W.__webglFramebuffer[mt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(T)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let mt=0,Ft=ot.length;mt<Ft;mt++){let Nt=ot[mt],ht=n.get(Nt),Ct=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ct=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ht.__webglTexture),rt(Ct,Nt),st(W.__webglFramebuffer,L,Nt,s.COLOR_ATTACHMENT0+mt,Ct,0),g(Nt)&&m(Ct)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),rt(mt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)st(W.__webglFramebuffer[Ft],L,T,s.COLOR_ATTACHMENT0,mt,Ft);else st(W.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,mt,0);g(T)&&m(mt),e.unbindTexture()}L.depthBuffer&&Pt(L)}function nt(L){let T=L.textures;for(let W=0,K=T.length;W<K;W++){let ot=T[W];if(g(ot)){let j=y(L),Ot=n.get(ot).__webglTexture;e.bindTexture(j,Ot),m(j),e.unbindTexture()}}}let et=[],tt=[];function Q(L){if(L.samples>0){if(lt(L)===!1){let T=L.textures,W=L.width,K=L.height,ot=s.COLOR_BUFFER_BIT,j=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ot=n.get(L),mt=T.length>1;if(mt)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let Ft=L.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);let ht=n.get(T[Nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,W,K,0,0,W,K,ot,s.NEAREST),c===!0&&(et.length=0,tt.length=0,et.push(s.COLOR_ATTACHMENT0+Nt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(et.push(j),tt.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);let ht=n.get(T[Nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Mt(L){return Math.min(i.maxSamples,L.samples)}function lt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function bt(L){let T=o.render.frame;d.get(L)!==T&&(d.set(L,T),L.update())}function Qt(L,T){let W=L.colorSpace,K=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==hs&&W!==Ai&&(ue.getTransfer(W)===_e?(K!==Nn||ot!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=Jt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=lt}function r_(s,t){function e(n,i=Ai){let r,o=ue.getTransfer(i);if(n===Kn)return s.UNSIGNED_BYTE;if(n===$a)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return s.BYTE;if(n===Jl)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===Za)return s.INT;if(n===$i)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===Ei)return s.HALF_FLOAT;if(n===Ql)return s.ALPHA;if(n===th)return s.RGB;if(n===Nn)return s.RGBA;if(n===$s)return s.DEPTH_COMPONENT;if(n===rr)return s.DEPTH_STENCIL;if(n===or)return s.RED;if(n===Ka)return s.RED_INTEGER;if(n===eh)return s.RG;if(n===ja)return s.RG_INTEGER;if(n===Qa)return s.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===co)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===bc||n===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Tc||n===Ec||n===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Sh,m={},y=e.getContextAttributes(),_=null,v=null,M=[],w=[],E=new vt,A=null,S=new nn;S.viewport=new Ie;let b=new nn;b.viewport=new Ie;let C=[S,b],U=new Da,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let X=M[N];return X===void 0&&(X=new js,M[N]=X),X.getTargetRaySpace()},this.getControllerGrip=function(N){let X=M[N];return X===void 0&&(X=new js,M[N]=X),X.getGripSpace()},this.getHand=function(N){let X=M[N];return X===void 0&&(X=new js,M[N]=X),X.getHandSpace()};function F(N){let X=w.indexOf(N.inputSource);if(X===-1)return;let st=M[X];st!==void 0&&(st.update(N.inputSource,N.frame,l||o),st.dispatchEvent({type:N.type,data:N.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",k);for(let N=0;N<M.length;N++){let X=w[N];X!==null&&(w[N]=null,M[N].disconnect(X))}I=null,P=null,g.reset();for(let N in m)delete m[N];t.setRenderTarget(_),f=null,h=null,u=null,i=null,v=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,at=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?rr:$s,at=y.stencil?sr:$i);let Pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Pt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new rn(h.textureWidth,h.textureHeight,{format:Nn,type:Kn,depthTexture:new Br(h.textureWidth,h.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new rn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(N){for(let X=0;X<N.removed.length;X++){let st=N.removed[X],at=w.indexOf(st);at>=0&&(w[at]=null,M[at].disconnect(st))}for(let X=0;X<N.added.length;X++){let st=N.added[X],at=w.indexOf(st);if(at===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=w.length){w.push(st),at=Pt;break}else if(w[Pt]===null){w[Pt]=st,at=Pt;break}if(at===-1)break}let ct=M[at];ct&&ct.connect(st)}}let z=new B,q=new B;function J(N,X,st){z.setFromMatrixPosition(X.matrixWorld),q.setFromMatrixPosition(st.matrixWorld);let at=z.distanceTo(q),ct=X.projectionMatrix.elements,Pt=st.projectionMatrix.elements,Jt=ct[14]/(ct[10]-1),D=ct[14]/(ct[10]+1),nt=(ct[9]+1)/ct[5],et=(ct[9]-1)/ct[5],tt=(ct[8]-1)/ct[0],Q=(Pt[8]+1)/Pt[0],Mt=Jt*tt,lt=Jt*Q,bt=at/(-tt+Q),Qt=bt*-tt;if(X.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Qt),N.translateZ(bt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),ct[10]===-1)N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Kt=Jt+bt,L=D+bt,T=Mt-Qt,W=lt+(at-Qt),K=nt*D/L*Kt,ot=et*D/L*Kt;N.projectionMatrix.makePerspective(T,W,K,ot,Kt,L),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Y(N,X){X===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(X.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let X=N.near,st=N.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(st=g.depthFar)),U.near=b.near=S.near=X,U.far=b.far=S.far=st,(I!==U.near||P!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,P=U.far),U.layers.mask=N.layers.mask|6,S.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let at=N.parent,ct=U.cameras;Y(U,at);for(let Pt=0;Pt<ct.length;Pt++)Y(ct[Pt],at);ct.length===2?J(U,S,b):U.projectionMatrix.copy(S.projectionMatrix),rt(N,U,at)};function rt(N,X,st){st===null?N.matrix.copy(X.matrixWorld):(N.matrix.copy(st.matrixWorld),N.matrix.invert(),N.matrix.multiply(X.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ca*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(N){c=N,h!==null&&(h.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(N){return m[N]};let _t=null;function St(N,X){if(d=X.getViewerPose(l||o),p=X,d!==null){let st=d.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let at=!1;st.length!==U.cameras.length&&(U.cameras.length=0,at=!0);for(let D=0;D<st.length;D++){let nt=st[D],et=null;if(f!==null)et=f.getViewport(nt);else{let Q=u.getViewSubImage(h,nt);et=Q.viewport,D===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let tt=C[D];tt===void 0&&(tt=new nn,tt.layers.enable(D),tt.viewport=new Ie,C[D]=tt),tt.matrix.fromArray(nt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(nt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(et.x,et.y,et.width,et.height),D===0&&(U.matrix.copy(tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),at===!0&&U.cameras.push(tt)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(st[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<st.length;D++){let nt=st[D].camera;if(nt){let et=m[nt];et||(et=new kr,m[nt]=et);let tt=u.getCameraImage(nt);et.sourceTexture=tt}}}}for(let st=0;st<M.length;st++){let at=w[st],ct=M[st];at!==null&&ct!==void 0&&ct.update(at,X,l||o)}_t&&_t(N,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),p=null}let Tt=new Wf;Tt.setAnimationLoop(St),this.setAnimationLoop=function(N){_t=N},this.dispose=function(){}}},Ts=new An,c_=new fe;function l_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,oh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Ts.copy(v),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(Ts)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function h_(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=i[y.id];v===void 0&&(p(y),v=d(y),i[y.id]=v,y.addEventListener("dispose",g));let M=_.program;n.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(h(y),r[y.id]=w)}function d(y){let _=u();y.__bindingPointIndex=_;let v=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=i[y.id],v=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,E=v.length;w<E;w++){let A=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,b=A.length;S<b;S++){let C=A[S];if(f(C,w,S,M)===!0){let U=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],P=0;for(let F=0;F<I.length;F++){let O=I[F],k=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,U+P,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,_,v,M){let w=y.value,E=_+"_"+v;if(M[E]===void 0)return typeof w=="number"||typeof w=="boolean"?M[E]=w:M[E]=w.clone(),!0;{let A=M[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return M[E]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function p(y){let _=y.uniforms,v=0,M=16;for(let E=0,A=_.length;E<A;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,C=S.length;b<C;b++){let U=S[b],I=Array.isArray(U.value)?U.value:[U.value];for(let P=0,F=I.length;P<F;P++){let O=I[P],k=x(O),z=v%M,q=z%k.boundary,J=z+q;v+=q,J!==0&&M-J<k.storage&&(v+=M-J),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=k.storage}}}let w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var Lc=class{constructor(t={}){let{canvas:e=ff(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=fn;let w=0,E=0,A=null,S=-1,b=null,C=new Ie,U=new Ie,I=null,P=new Xt(0),F=0,O=e.width,k=e.height,z=1,q=null,J=null,Y=new Ie(0,0,O,k),rt=new Ie(0,0,O,k),_t=!1,St=new Qs,Tt=!1,N=!1,X=new fe,st=new B,at=new Ie,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Jt(){return A===null?z:1}let D=n;function nt(R,V){return e.getContext(R,V)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),D===null){let V="webgl2";if(D=nt(V,R),D===null)throw nt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let et,tt,Q,Mt,lt,bt,Qt,Kt,L,T,W,K,ot,j,Ot,mt,Ft,Nt,ht,Ct,qt,Bt,At,se;function H(){et=new Rg(D),et.init(),Bt=new r_(D,et),tt=new Mg(D,et,t,Bt),Q=new i_(D,et),tt.reversedDepthBuffer&&h&&Q.buffers.depth.setReversed(!0),Mt=new Pg(D),lt=new Wx,bt=new s_(D,et,Q,lt,tt,Bt,Mt),Qt=new Sg(v),Kt=new Ag(v),L=new zp(D),At=new vg(D,L),T=new Cg(D,L,Mt,At),W=new Dg(D,T,L,Mt),ht=new Lg(D,tt,bt),mt=new bg(lt),K=new Gx(v,Qt,Kt,et,tt,At,mt),ot=new l_(v,lt),j=new qx,Ot=new jx(et),Nt=new _g(v,Qt,Kt,Q,W,f,c),Ft=new e_(v,W,tt),se=new h_(D,Mt,tt,Q),Ct=new yg(D,et,Mt),qt=new Ig(D,et,Mt),Mt.programs=K.programs,v.capabilities=tt,v.extensions=et,v.properties=lt,v.renderLists=j,v.shadowMap=Ft,v.state=Q,v.info=Mt}H();let dt=new wh(v,D);this.xr=dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(O,k,!1))},this.getSize=function(R){return R.set(O,k)},this.setSize=function(R,V,Z=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,k=V,e.width=Math.floor(R*z),e.height=Math.floor(V*z),Z===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(O*z,k*z).floor()},this.setDrawingBufferSize=function(R,V,Z){O=R,k=V,z=Z,e.width=Math.floor(R*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,V,Z,$){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,V,Z,$),Q.viewport(C.copy(Y).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,V,Z,$){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,V,Z,$),Q.scissor(U.copy(rt).multiplyScalar(z).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(R){Q.setScissorTest(_t=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Z=!0){let $=0;if(R){let G=!1;if(A!==null){let ft=A.texture.format;G=ft===Qa||ft===ja||ft===Ka}if(G){let ft=A.texture.type,Rt=ft===Kn||ft===$i||ft===ir||ft===sr||ft===$a||ft===Ja,Ut=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Wt=Ut.r,$t=Ut.g,Vt=Ut.b;Rt?(p[0]=Wt,p[1]=$t,p[2]=Vt,p[3]=Lt,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Wt,x[1]=$t,x[2]=Vt,x[3]=Lt,D.clearBufferiv(D.COLOR,0,x))}else $|=D.COLOR_BUFFER_BIT}V&&($|=D.DEPTH_BUFFER_BIT),Z&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Nt.dispose(),j.dispose(),Ot.dispose(),lt.dispose(),Qt.dispose(),Kt.dispose(),W.dispose(),At.dispose(),se.dispose(),K.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ei),dt.removeEventListener("sessionend",Yh),ts.stop()};function wt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Mt.autoReset,V=Ft.enabled,Z=Ft.autoUpdate,$=Ft.needsUpdate,G=Ft.type;H(),Mt.autoReset=R,Ft.enabled=V,Ft.autoUpdate=Z,Ft.needsUpdate=$,Ft.type=G}function ut(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){let V=R.target;V.removeEventListener("dispose",it),zt(V)}function zt(R){te(R),lt.remove(R)}function te(R){let V=lt.get(R).programs;V!==void 0&&(V.forEach(function(Z){K.releaseProgram(Z)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Z,$,G,ft){V===null&&(V=ct);let Rt=G.isMesh&&G.matrixWorld.determinant()<0,Ut=yd(R,V,Z,$,G);Q.setMaterial($,Rt);let Lt=Z.index,Wt=1;if($.wireframe===!0){if(Lt=T.getWireframeAttribute(Z),Lt===void 0)return;Wt=2}let $t=Z.drawRange,Vt=Z.attributes.position,le=$t.start*Wt,Me=($t.start+$t.count)*Wt;ft!==null&&(le=Math.max(le,ft.start*Wt),Me=Math.min(Me,(ft.start+ft.count)*Wt)),Lt!==null?(le=Math.max(le,0),Me=Math.min(Me,Lt.count)):Vt!=null&&(le=Math.max(le,0),Me=Math.min(Me,Vt.count));let Ne=Me-le;if(Ne<0||Ne===1/0)return;At.setup(G,$,Ut,Z,Lt);let Re,be=Ct;if(Lt!==null&&(Re=L.get(Lt),be=qt,be.setIndex(Re)),G.isMesh)$.wireframe===!0?(Q.setLineWidth($.wireframeLinewidth*Jt()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(G.isLine){let Gt=$.linewidth;Gt===void 0&&(Gt=1),Q.setLineWidth(Gt*Jt()),G.isLineSegments?be.setMode(D.LINES):G.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else G.isPoints?be.setMode(D.POINTS):G.isSprite&&be.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Gt=G._multiDrawStarts,Pe=G._multiDrawCounts,pe=G._multiDrawCount,Sn=Lt?L.get(Lt).bytesPerElement:1,Ds=lt.get($).currentProgram.getUniforms();for(let wn=0;wn<pe;wn++)Ds.setValue(D,"_gl_DrawID",wn),be.render(Gt[wn]/Sn,Pe[wn])}else if(G.isInstancedMesh)be.renderInstances(le,Ne,G.count);else if(Z.isInstancedBufferGeometry){let Gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,Gt);be.renderInstances(le,Ne,Pe)}else be.render(le,Ne)};function Ae(R,V,Z){R.transparent===!0&&R.side===Se&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,Uo(R,V,Z),R.side=$n,R.needsUpdate=!0,Uo(R,V,Z),R.side=Se):Uo(R,V,Z)}this.compile=function(R,V,Z=null){Z===null&&(Z=R),m=Ot.get(Z),m.init(V),_.push(m),Z.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==Z&&R.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let $=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){let Ut=ft[Rt];Ae(Ut,Z,G),$.add(Ut)}else Ae(ft,Z,G),$.add(ft)}),m=_.pop(),$},this.compileAsync=function(R,V,Z=null){let $=this.compile(R,V,Z);return new Promise(G=>{function ft(){if($.forEach(function(Rt){lt.get(Rt).currentProgram.isReady()&&$.delete(Rt)}),$.size===0){G(R);return}setTimeout(ft,10)}et.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ge=null;function di(R){ge&&ge(R)}function ei(){ts.stop()}function Yh(){ts.start()}let ts=new Wf;ts.setAnimationLoop(di),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(R){ge=R,dt.setAnimationLoop(R),R===null?ts.stop():ts.start()},dt.addEventListener("sessionstart",ei),dt.addEventListener("sessionend",Yh),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,V,A),m=Ot.get(R,_.length),m.init(V),_.push(m),X.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),St.setFromProjectionMatrix(X,Zn,V.reversedDepth),N=this.localClippingEnabled,Tt=mt.init(this.clippingPlanes,N),g=j.get(R,y.length),g.init(),y.push(g),dt.enabled===!0&&dt.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&il(ft,V,-1/0,v.sortObjects)}il(R,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(q,J),Pt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Pt&&Nt.addToRenderList(g,R),this.info.render.frame++,Tt===!0&&mt.beginShadows();let Z=m.state.shadowsArray;Ft.render(Z,R,V),Tt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,G=g.transmissive;if(m.setupLights(),V.isArrayCamera){let ft=V.cameras;if(G.length>0)for(let Rt=0,Ut=ft.length;Rt<Ut;Rt++){let Lt=ft[Rt];$h($,G,R,Lt)}Pt&&Nt.render(R);for(let Rt=0,Ut=ft.length;Rt<Ut;Rt++){let Lt=ft[Rt];Zh(g,R,Lt,Lt.viewport)}}else G.length>0&&$h($,G,R,V),Pt&&Nt.render(R),Zh(g,R,V);A!==null&&E===0&&(bt.updateMultisampleRenderTarget(A),bt.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,V),At.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],Tt===!0&&mt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function il(R,V,Z,$){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||St.intersectsSprite(R)){$&&at.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let Rt=W.update(R),Ut=R.material;Ut.visible&&g.push(R,Rt,Ut,Z,at.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||St.intersectsObject(R))){let Rt=W.update(R),Ut=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),at.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),at.copy(Rt.boundingSphere.center)),at.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(Ut)){let Lt=Rt.groups;for(let Wt=0,$t=Lt.length;Wt<$t;Wt++){let Vt=Lt[Wt],le=Ut[Vt.materialIndex];le&&le.visible&&g.push(R,Rt,le,Z,at.z,Vt)}}else Ut.visible&&g.push(R,Rt,Ut,Z,at.z,null)}}let ft=R.children;for(let Rt=0,Ut=ft.length;Rt<Ut;Rt++)il(ft[Rt],V,Z,$)}function Zh(R,V,Z,$){let G=R.opaque,ft=R.transmissive,Rt=R.transparent;m.setupLightsView(Z),Tt===!0&&mt.setGlobalState(v.clippingPlanes,Z),$&&Q.viewport(C.copy($)),G.length>0&&Do(G,V,Z),ft.length>0&&Do(ft,V,Z),Rt.length>0&&Do(Rt,V,Z),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function $h(R,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new rn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ei:Kn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ft=m.state.transmissionRenderTarget[$.id],Rt=$.viewport||C;ft.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);let Ut=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor(P),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),Pt&&Nt.render(Z);let $t=v.toneMapping;v.toneMapping=Ti;let Vt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Tt===!0&&mt.setGlobalState(v.clippingPlanes,$),Do(R,Z,$),bt.updateMultisampleRenderTarget(ft),bt.updateRenderTargetMipmap(ft),et.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Me=0,Ne=V.length;Me<Ne;Me++){let Re=V[Me],be=Re.object,Gt=Re.geometry,Pe=Re.material,pe=Re.group;if(Pe.side===Se&&be.layers.test($.layers)){let Sn=Pe.side;Pe.side=je,Pe.needsUpdate=!0,Jh(be,Z,$,Gt,Pe,pe),Pe.side=Sn,Pe.needsUpdate=!0,le=!0}}le===!0&&(bt.updateMultisampleRenderTarget(ft),bt.updateRenderTargetMipmap(ft))}v.setRenderTarget(Ut,Lt,Wt),v.setClearColor(P,F),Vt!==void 0&&($.viewport=Vt),v.toneMapping=$t}function Do(R,V,Z){let $=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ft=R.length;G<ft;G++){let Rt=R[G],Ut=Rt.object,Lt=Rt.geometry,Wt=Rt.group,$t=Rt.material;$t.allowOverride===!0&&$!==null&&($t=$),Ut.layers.test(Z.layers)&&Jh(Ut,V,Z,Lt,$t,Wt)}}function Jh(R,V,Z,$,G,ft){R.onBeforeRender(v,V,Z,$,G,ft),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(v,V,Z,$,R,ft),G.transparent===!0&&G.side===Se&&G.forceSinglePass===!1?(G.side=je,G.needsUpdate=!0,v.renderBufferDirect(Z,V,$,G,R,ft),G.side=$n,G.needsUpdate=!0,v.renderBufferDirect(Z,V,$,G,R,ft),G.side=Se):v.renderBufferDirect(Z,V,$,G,R,ft),R.onAfterRender(v,V,Z,$,G,ft)}function Uo(R,V,Z){V.isScene!==!0&&(V=ct);let $=lt.get(R),G=m.state.lights,ft=m.state.shadowsArray,Rt=G.state.version,Ut=K.getParameters(R,G.state,ft,V,Z),Lt=K.getProgramCacheKey(Ut),Wt=$.programs;$.environment=R.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(R.isMeshStandardMaterial?Kt:Qt).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",it),Wt=new Map,$.programs=Wt);let $t=Wt.get(Lt);if($t!==void 0){if($.currentProgram===$t&&$.lightsStateVersion===Rt)return jh(R,Ut),$t}else Ut.uniforms=K.getUniforms(R),R.onBeforeCompile(Ut,v),$t=K.acquireProgram(Ut,Lt),Wt.set(Lt,$t),$.uniforms=Ut.uniforms;let Vt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=mt.uniform),jh(R,Ut),$.needsLights=bd(R),$.lightsStateVersion=Rt,$.needsLights&&(Vt.ambientLightColor.value=G.state.ambient,Vt.lightProbe.value=G.state.probe,Vt.directionalLights.value=G.state.directional,Vt.directionalLightShadows.value=G.state.directionalShadow,Vt.spotLights.value=G.state.spot,Vt.spotLightShadows.value=G.state.spotShadow,Vt.rectAreaLights.value=G.state.rectArea,Vt.ltc_1.value=G.state.rectAreaLTC1,Vt.ltc_2.value=G.state.rectAreaLTC2,Vt.pointLights.value=G.state.point,Vt.pointLightShadows.value=G.state.pointShadow,Vt.hemisphereLights.value=G.state.hemi,Vt.directionalShadowMap.value=G.state.directionalShadowMap,Vt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Vt.spotShadowMap.value=G.state.spotShadowMap,Vt.spotLightMatrix.value=G.state.spotLightMatrix,Vt.spotLightMap.value=G.state.spotLightMap,Vt.pointShadowMap.value=G.state.pointShadowMap,Vt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=$t,$.uniformsList=null,$t}function Kh(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=hr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function jh(R,V){let Z=lt.get(R);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function yd(R,V,Z,$,G){V.isScene!==!0&&(V=ct),bt.resetTextureUnits();let ft=V.fog,Rt=$.isMeshStandardMaterial?V.environment:null,Ut=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hs,Lt=($.isMeshStandardMaterial?Kt:Qt).get($.envMap||Rt),Wt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Vt=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,Me=!!Z.morphAttributes.color,Ne=Ti;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=v.toneMapping);let Re=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,be=Re!==void 0?Re.length:0,Gt=lt.get($),Pe=m.state.lights;if(Tt===!0&&(N===!0||R!==b)){let un=R===b&&$.id===S;mt.setState($,R,un)}let pe=!1;$.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Pe.state.version||Gt.outputColorSpace!==Ut||G.isBatchedMesh&&Gt.batching===!1||!G.isBatchedMesh&&Gt.batching===!0||G.isBatchedMesh&&Gt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Gt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Gt.instancing===!1||!G.isInstancedMesh&&Gt.instancing===!0||G.isSkinnedMesh&&Gt.skinning===!1||!G.isSkinnedMesh&&Gt.skinning===!0||G.isInstancedMesh&&Gt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Gt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Gt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Gt.instancingMorph===!1&&G.morphTexture!==null||Gt.envMap!==Lt||$.fog===!0&&Gt.fog!==ft||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==$t||Gt.morphTargets!==Vt||Gt.morphNormals!==le||Gt.morphColors!==Me||Gt.toneMapping!==Ne||Gt.morphTargetsCount!==be)&&(pe=!0):(pe=!0,Gt.__version=$.version);let Sn=Gt.currentProgram;pe===!0&&(Sn=Uo($,V,G));let Ds=!1,wn=!1,xr=!1,Le=Sn.getUniforms(),Dn=Gt.uniforms;if(Q.useProgram(Sn.program)&&(Ds=!0,wn=!0,xr=!0),$.id!==S&&(S=$.id,wn=!0),Ds||b!==R){Q.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Le.setValue(D,"projectionMatrix",R.projectionMatrix),Le.setValue(D,"viewMatrix",R.matrixWorldInverse);let _n=Le.map.cameraPosition;_n!==void 0&&_n.setValue(D,st.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Le.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,wn=!0,xr=!0)}if(G.isSkinnedMesh){Le.setOptional(D,G,"bindMatrix"),Le.setOptional(D,G,"bindMatrixInverse");let un=G.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Le.setValue(D,"boneTexture",un.boneTexture,bt))}G.isBatchedMesh&&(Le.setOptional(D,G,"batchingTexture"),Le.setValue(D,"batchingTexture",G._matricesTexture,bt),Le.setOptional(D,G,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",G._indirectTexture,bt),Le.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",G._colorsTexture,bt));let Un=Z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ht.update(G,Z,Sn),(wn||Gt.receiveShadow!==G.receiveShadow)&&(Gt.receiveShadow=G.receiveShadow,Le.setValue(D,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Dn.envMap.value=Lt,Dn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(Dn.envMapIntensity.value=V.environmentIntensity),wn&&(Le.setValue(D,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&Md(Dn,xr),ft&&$.fog===!0&&ot.refreshFogUniforms(Dn,ft),ot.refreshMaterialUniforms(Dn,$,z,k,m.state.transmissionRenderTarget[R.id]),hr.upload(D,Kh(Gt),Dn,bt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(hr.upload(D,Kh(Gt),Dn,bt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Le.setValue(D,"center",G.center),Le.setValue(D,"modelViewMatrix",G.modelViewMatrix),Le.setValue(D,"normalMatrix",G.normalMatrix),Le.setValue(D,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let un=$.uniformsGroups;for(let _n=0,sl=un.length;_n<sl;_n++){let es=un[_n];se.update(es,Sn),se.bind(es,Sn)}}return Sn}function Md(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function bd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,V,Z){let $=lt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=V,lt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let Z=lt.get(R);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Sd=D.createFramebuffer();this.setRenderTarget=function(R,V=0,Z=0){A=R,w=V,E=Z;let $=!0,G=null,ft=!1,Rt=!1;if(R){let Lt=lt.get(R);if(Lt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Lt.__webglFramebuffer===void 0)bt.setupRenderTarget(R);else if(Lt.__hasExternalTextures)bt.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Vt=R.depthTexture;if(Lt.__boundDepthTexture!==Vt){if(Vt!==null&&lt.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Rt=!0);let $t=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[V])?G=$t[V][Z]:G=$t[V],ft=!0):R.samples>0&&bt.useMultisampledRTT(R)===!1?G=lt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?G=$t[Z]:G=$t,C.copy(R.viewport),U.copy(R.scissor),I=R.scissorTest}else C.copy(Y).multiplyScalar(z).floor(),U.copy(rt).multiplyScalar(z).floor(),I=_t;if(Z!==0&&(G=Sd),Q.bindFramebuffer(D.FRAMEBUFFER,G)&&$&&Q.drawBuffers(R,G),Q.viewport(C),Q.scissor(U),Q.setScissorTest(I),ft){let Lt=lt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Lt.__webglTexture,Z)}else if(Rt){let Lt=V;for(let Wt=0;Wt<R.textures.length;Wt++){let $t=lt.get(R.textures[Wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,Z,Lt)}}else if(R!==null&&Z!==0){let Lt=lt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(R,V,Z,$,G,ft,Rt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt){Q.bindFramebuffer(D.FRAMEBUFFER,Lt);try{let Wt=R.textures[Ut],$t=Wt.format,Vt=Wt.type;if(!tt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-$&&Z>=0&&Z<=R.height-G&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(V,Z,$,G,Bt.convert($t),Bt.convert(Vt),ft))}finally{let Wt=A!==null?lt.get(A).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,V,Z,$,G,ft,Rt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt)if(V>=0&&V<=R.width-$&&Z>=0&&Z<=R.height-G){Q.bindFramebuffer(D.FRAMEBUFFER,Lt);let Wt=R.textures[Ut],$t=Wt.format,Vt=Wt.type;if(!tt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,le),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(V,Z,$,G,Bt.convert($t),Bt.convert(Vt),0);let Me=A!==null?lt.get(A).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Me);let Ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await df(D,Ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,le),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.deleteBuffer(le),D.deleteSync(Ne),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Z=0){let $=Math.pow(2,-Z),G=Math.floor(R.image.width*$),ft=Math.floor(R.image.height*$),Rt=V!==null?V.x:0,Ut=V!==null?V.y:0;bt.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Rt,Ut,G,ft),Q.unbindTexture()};let wd=D.createFramebuffer(),Td=D.createFramebuffer();this.copyTextureToTexture=function(R,V,Z=null,$=null,G=0,ft=null){ft===null&&(G!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=G,G=0):ft=0);let Rt,Ut,Lt,Wt,$t,Vt,le,Me,Ne,Re=R.isCompressedTexture?R.mipmaps[ft]:R.image;if(Z!==null)Rt=Z.max.x-Z.min.x,Ut=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,$t=Z.min.y,Vt=Z.isBox3?Z.min.z:0;else{let Un=Math.pow(2,-G);Rt=Math.floor(Re.width*Un),Ut=Math.floor(Re.height*Un),R.isDataArrayTexture?Lt=Re.depth:R.isData3DTexture?Lt=Math.floor(Re.depth*Un):Lt=1,Wt=0,$t=0,Vt=0}$!==null?(le=$.x,Me=$.y,Ne=$.z):(le=0,Me=0,Ne=0);let be=Bt.convert(V.format),Gt=Bt.convert(V.type),Pe;V.isData3DTexture?(bt.setTexture3D(V,0),Pe=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(bt.setTexture2DArray(V,0),Pe=D.TEXTURE_2D_ARRAY):(bt.setTexture2D(V,0),Pe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let pe=D.getParameter(D.UNPACK_ROW_LENGTH),Sn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ds=D.getParameter(D.UNPACK_SKIP_PIXELS),wn=D.getParameter(D.UNPACK_SKIP_ROWS),xr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Re.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Re.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vt);let Le=R.isDataArrayTexture||R.isData3DTexture,Dn=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Un=lt.get(R),un=lt.get(V),_n=lt.get(Un.__renderTarget),sl=lt.get(un.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,_n.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let es=0;es<Lt;es++)Le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,G,Vt+es),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(V).__webglTexture,ft,Ne+es)),D.blitFramebuffer(Wt,$t,Rt,Ut,le,Me,Rt,Ut,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||lt.has(R)){let Un=lt.get(R),un=lt.get(V);Q.bindFramebuffer(D.READ_FRAMEBUFFER,wd),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Td);for(let _n=0;_n<Lt;_n++)Le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Un.__webglTexture,G,Vt+_n):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Un.__webglTexture,G),Dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,ft,Ne+_n):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,ft),G!==0?D.blitFramebuffer(Wt,$t,Rt,Ut,le,Me,Rt,Ut,D.COLOR_BUFFER_BIT,D.NEAREST):Dn?D.copyTexSubImage3D(Pe,ft,le,Me,Ne+_n,Wt,$t,Rt,Ut):D.copyTexSubImage2D(Pe,ft,le,Me,Wt,$t,Rt,Ut);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Dn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Pe,ft,le,Me,Ne,Rt,Ut,Lt,be,Gt,Re.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Pe,ft,le,Me,Ne,Rt,Ut,Lt,be,Re.data):D.texSubImage3D(Pe,ft,le,Me,Ne,Rt,Ut,Lt,be,Gt,Re):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ft,le,Me,Rt,Ut,be,Gt,Re.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ft,le,Me,Re.width,Re.height,be,Re.data):D.texSubImage2D(D.TEXTURE_2D,ft,le,Me,Rt,Ut,be,Gt,Re);D.pixelStorei(D.UNPACK_ROW_LENGTH,pe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Sn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ds),D.pixelStorei(D.UNPACK_SKIP_ROWS,wn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,xr),ft===0&&V.generateMipmaps&&D.generateMipmap(Pe),Q.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&bt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?bt.setTextureCube(R,0):R.isData3DTexture?bt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?bt.setTexture2DArray(R,0):bt.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){w=0,E=0,A=null,Q.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};Ps();Ci();var kc=s=>new Xt(s),yo=new B(-.62,.46,-.5).normalize(),xe={uTime:{value:0},uSun:{value:yo},uZone:{value:new Ie(0,0,9999,0)},uFogA:{value:kc(15976872)},uFogB:{value:kc(16761466).multiplyScalar(1.35)},uFogD:{value:.0025},uGloom:{value:0},uMe:{value:new B(0,-99,0)},uCol:{value:null},uHt:{value:null},uCam:{value:new B},uGrassS:{value:74}},Bc=`
uniform float uTime;uniform vec3 uSun;uniform vec4 uZone;uniform vec3 uFogA,uFogB;uniform float uFogD,uGloom;
vec3 atmo(vec3 c,vec3 w){vec3 v=w-cameraPosition;float d=length(v);v/=d;
 float o=smoothstep(-.5,5.,distance(w.xz,uZone.xy)-uZone.z)*uZone.w;float l=dot(c,vec3(.3,.6,.1));
 c=mix(c,mix(vec3(l),c,.45)*vec3(.46,.36,.82),o);
 float h=exp(-max(min(w.y,cameraPosition.y),0.)*.014);float f=(1.-exp(-pow(d*uFogD*h,1.25)))*.94;
 vec3 fc=mix(uFogA,uFogB,pow(max(dot(v,uSun),0.),5.));fc=mix(fc,vec3(.17,.1,.33),max(o*.85,uGloom*.9));
 return mix(c,fc,f);}`,Mo=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`,Qf=`vec3 skyCol(vec3 d){float y=max(d.y,0.);float s=max(dot(d,uSun),0.);
 vec3 c=mix(vec3(1.,.68,.44),vec3(.42,.70,.80),smoothstep(0.,.26,y));c=mix(c,vec3(.10,.33,.62),smoothstep(.16,.85,y));
 c=mix(c,vec3(1.15,.62,.36),pow(s,4.)*(1.-smoothstep(0.,.6,y))*.65);c+=vec3(1.,.62,.3)*pow(s,24.)*.45;return c;}`;function ti(s,t={}){return s.onBeforeCompile=e=>{Object.assign(e.uniforms,xe,t.u||{}),e.vertexShader=`varying vec3 vW;
`+(t.vp||"")+`
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
{vec4 wp=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;
#endif
vW=(modelMatrix*wp).xyz;}`),t.vn&&(e.vertexShader=e.vertexShader.replace("#include <beginnormal_vertex>",t.vn)),t.vb&&(e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+t.vb)),e.fragmentShader=`varying vec3 vW;
`+Bc+Mo+(t.fp||"")+`
`+e.fragmentShader.replace("#include <tonemapping_fragment>",(t.fe||"")+`
gl_FragColor.rgb=atmo(gl_FragColor.rgb,vW);
#include <tonemapping_fragment>`),t.fc&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t.fc)),t.fm&&(e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",t.fm)),t.fn&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
`+t.fn))},s.customProgramCacheKey=()=>t.key||"p",s}var x_="{vec3 vv=normalize(cameraPosition-vW);float rm=pow(1.-max(dot(normalize(vNW),vv),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*rm*vec3(1.3,.95,.75)*(.25+.75*max(dot(vv,-uSun)*.5+.5,0.));}",__=`
 {vec3 an=abs(vNW);vec2 q=an.y>.75?vW.xz:(an.x>an.z?vW.zy:vW.xy);float m=vM;float k=1.;
 if(m>.5&&m<1.5){float r=q.x*.0+q.y*3.4;float row=floor(r);float e=abs(fract(r)-.5)*2.;float g=vn(vec2(q.x*1.6+row*7.,q.y*22.));k=.84+.26*g;k*=1.-.4*smoothstep(.86,1.,e);k*=.94+.12*h21(vec2(row,3.));}
 else if(m<2.5&&m>1.5){vec2 u=vec2((an.x>an.z?vW.z:vW.x)*2.1,vW.y*3.1);float row=floor(u.y);u.x+=mod(row,2.)*.5;vec2 f=fract(u);float id=h21(floor(u)+9.);k=.78+.34*id;k*=mix(.62,1.08,smoothstep(0.,.45,f.y));k*=1.-.35*smoothstep(.42,.5,abs(f.x-.5));}
 else if(m>2.5&&m<3.5){vec2 u=q*vec2(1.15,1.9);float row=floor(u.y);u.x+=mod(row,2.)*.5;vec2 f=abs(fract(u)-.5);float e=max(smoothstep(.43,.5,f.x),smoothstep(.40,.5,f.y));k=(.86+.24*h21(floor(u)))*(1.-.3*e)*(.92+.16*vn(q*7.));}
 else if(m>3.5&&m<4.5){k=.93+.14*fb(q*1.3);}
 else if(m>6.5){float st=step(.5,fract((an.x>an.z?vW.z:vW.x)*1.15));k=1.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.93,.82),st*.85);}
 diffuseColor.rgb*=k;}`;function Ls(s=$n,t){return ti(new pn({vertexColors:!0,side:s}),{key:"solid"+(t||0),vp:`attribute float aM;varying float vM;varying vec3 vNW;
`,vb:(t===2?"if(aM<5.5||aM>6.5)vColor.xyz=color;":"")+`vM=aM;{vec3 nn=objectNormal;
#ifdef USE_INSTANCING
nn=mat3(instanceMatrix)*nn;
#endif
vNW=normalize(mat3(modelMatrix)*nn);}`,fp:"varying float vM;varying vec3 vNW;",fc:t?"":__,fm:(t?x_:"")+"if(vM>4.5&&vM<6.5)totalEmissiveRadiance+=diffuseColor.rgb*(vM<5.5?2.1:1.6);"})}function hi(s,t){let e=new Ue;return e.setAttribute("position",new Yt(s.p,3)),e.setAttribute("normal",new Yt(s.n,3)),e.setAttribute("color",new Yt(s.c,3)),e.setAttribute("aM",new Yt(s.m,1)),e.setIndex(s.ix),e}var Hc=class{constructor(t){this.r=new Lc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Ua,this.r.info.autoReset=!1,this.scene=new qi,this.cam=new nn(62,1,.12,1600),this.hurt=0,this.flash=0,this.q=2,this.scale=1,this.speed=0;let e=this.sun=new vs(16768174,3.7);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.bias=-6e-4,e.shadow.normalBias=.07,e.shadow.camera.near=1,e.shadow.camera.far=420,this.scene.add(e,e.target),this.hemi=new xs(11129074,13209450,2),this.scene.add(this.hemi);let n=new Ue;n.setAttribute("position",new Yt([-1,-1,0,3,-1,0,-1,3,0],3)),this.fs=new ve(n),this.fs.frustumCulled=!1,this.fsS=new qi,this.fsS.add(this.fs),this.fsC=new fs;let i="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0,1);}",r=(o,a)=>new Oe({vertexShader:i,fragmentShader:o,uniforms:a,depthTest:!1,depthWrite:!1});this.mDown=r("varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 s=texture2D(t,u).rgb*4.;s+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u+vec2(-px.x,px.y)).rgb;s/=8.;s=clamp(s,0.,8.);if(!(s.r+s.g+s.b>=0.))s=vec3(0.);float b=max(s.r,max(s.g,s.b));s*=max(b-th,0.)/max(b,1e-4);gl_FragColor=vec4(s,1);}",{t:{value:null},px:{value:new vt},th:{value:0}}),this.mUp=r("varying vec2 u;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 s=texture2D(t,u+px*vec2(2,0)).rgb+texture2D(t,u-px*vec2(2,0)).rgb+texture2D(t,u+px*vec2(0,2)).rgb+texture2D(t,u-px*vec2(0,2)).rgb+2.*(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(s/12.+texture2D(b,u).rgb,1);}",{t:{value:null},b:{value:null},px:{value:new vt}}),this.mFin=r(`varying vec2 u;uniform sampler2D t,bl;uniform float hurt,flash,bloom,gloom,time,asp,spd,ray;uniform vec3 sun;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*443.897);q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
  void main(){vec2 c=u-.5;vec3 s=texture2D(t,u).rgb;vec3 g=bloom>0.?texture2D(bl,u).rgb:vec3(0.);s+=g*.13*bloom;
   if(ray>0.&&sun.z>0.){vec2 d=(sun.xy-u)/12.;vec2 p=u;vec3 a=vec3(0.);float w=1.;for(int i=0;i<12;i++){p+=d;a+=min(texture2D(bl,p).rgb,vec3(1.4))*w;w*=.9;}s+=a*vec3(1.,.78,.5)*.014*sun.z*ray;}
   if(spd>0.){vec3 a=s;for(int i=1;i<5;i++)a+=texture2D(t,u-c*float(i)*.012*spd).rgb;s=mix(s,a/5.,smoothstep(.1,.5,length(c)));}
   float l=dot(s,vec3(.27,.6,.13));s=mix(s,mix(vec3(l),s,.42)*vec3(.78,.62,1.12),gloom);
   s=1.-exp(-s*1.28);l=dot(s,vec3(.27,.6,.13));s=mix(vec3(l),s,1.17);s=mix(s,s*s*(3.-2.*s),.2);s=pow(max(s,0.),vec3(1.,1.015,1.03));
   float v=length(c*vec2(min(asp,1.4)*.8,1.));s*=1.-smoothstep(.36,.95,v)*(.42+gloom*.35);
   s=mix(s,vec3(.75,.07,.1),hurt*smoothstep(.18,.72,length(c*vec2(1.25,1.)))*.85);s=mix(s,vec3(1.,.96,.86),flash);
   s=mix(12.92*s,1.055*pow(max(s,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,s));s+=(h(gl_FragCoord.xy*.0173+time*.37)-.5)/160.;gl_FragColor=vec4(s,1);}`,{t:{value:null},bl:{value:null},hurt:{value:0},flash:{value:0},bloom:{value:1},gloom:{value:0},time:{value:0},asp:{value:1},spd:{value:0},ray:{value:1},sun:{value:new B}})}quality(t){this.q=t;let e=[1024,2048,3072][t];this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.grass&&(this.grass.geometry.instanceCount=[6500,17e3,3e4][t]),xe.uGrassS.value=[46,66,84][t],this.resize()}resize(t=this.w||innerWidth,e=this.h||innerHeight){this.w=t,this.h=e;let n=Math.min(devicePixelRatio||1,[1.15,1.35,1.75][this.q])*this.scale;this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix();let i=Math.max(2,Math.floor(t*n)),r=Math.max(2,Math.floor(e*n));this.rt?.dispose(),this.bl?.forEach(a=>a.forEach(c=>c.dispose()));let o={type:Ei,minFilter:sn,magFilter:sn,depthBuffer:!1};this.rt=new rn(i,r,{...o,depthBuffer:!0,samples:[0,2,4][this.q]}),this.bl=[];for(let a=1;a<=5;a++){let c=Math.max(2,i>>a),l=Math.max(2,r>>a);this.bl.push([new rn(c,l,o),new rn(c,l,o)])}}pass(t,e){this.fs.material=t,this.r.setRenderTarget(e),this.r.render(this.fsS,this.fsC)}render(){let t=this.r;t.info.reset(),t.setRenderTarget(this.rt),t.render(this.scene,this.cam);let e=this.mFin.uniforms;{let r=this.bl,o=this.rt;r.forEach(([a],c)=>{let l=this.mDown.uniforms;l.t.value=o.texture,l.px.value.set(1/o.width,1/o.height),l.th.value=c?0:.82,this.pass(this.mDown,a),o=a});for(let a=r.length-2;a>=0;a--){let c=this.mUp.uniforms,l=a===r.length-2?r[a+1][0]:r[a+1][1];c.t.value=l.texture,c.b.value=r[a][0].texture,c.px.value.set(.5/l.width,.5/l.height),this.pass(this.mUp,r[a][1])}e.bl.value=r[0][1].texture}let n=new B().copy(this.cam.position).addScaledVector(yo,500).project(this.cam),i=n.z<1&&this.cam.getWorldDirection(new B).dot(yo)>0;e.sun.value.set(n.x*.5+.5,n.y*.5+.5,i?It(1.5-Math.max(Math.abs(n.x),Math.abs(n.y))):0),e.t.value=this.rt.texture,e.hurt.value=this.hurt,e.flash.value=this.flash,e.gloom.value=xe.uGloom.value,e.time.value=xe.uTime.value%10,e.asp.value=this.w/this.h,e.spd.value=this.speed,e.ray.value=this.q?1:0,this.pass(this.mFin,null)}focus(t,e){let n=this.sun,i=n.shadow.camera;this.ext!==e&&(this.ext=e,i.left=i.bottom=-e,i.right=i.top=e,i.updateProjectionMatrix());let r=e*2/n.shadow.mapSize.x,o=yo,a=new B(0,1,0).cross(o).normalize(),c=o.clone().cross(a),l=Math.round(t.dot(a)/r)*r,d=Math.round(t.dot(c)/r)*r,u=t.dot(o);n.target.position.set(0,0,0).addScaledVector(a,l).addScaledVector(c,d).addScaledVector(o,u),n.position.copy(n.target.position).addScaledVector(yo,200),n.target.updateMatrixWorld()}};function v_(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d"),e=zn(5);for(let i=0;i<46;i++){let r=e()*oe,o=Math.sqrt(e())*88,a=128+Math.cos(r)*o,c=128+Math.sin(r)*o,l=e.r(17,30),d=Math.floor(e.r(185,255));t.save(),t.translate(a,c),t.rotate(r+e.r(-.8,.8)),t.fillStyle=`rgb(${d},${d},${d})`,t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(0,-l*.85,l,0),t.quadraticCurveTo(0,l*.85,-l,0),t.fill(),t.restore()}let n=new Or(s);return n.generateMipmaps=!0,n.anisotropy=4,n}function Fh(s,t,e,n){let i=[],r=[],o=[],a=[],c=[],l=t.reduce((f,p)=>[f[0]+p[0]/t.length,f[1]+p[1]/t.length,f[2]+p[2]/t.length],[0,0,0]),d=Math.min(...t.map(f=>f[1]-f[3])),u=Math.max(...t.map(f=>f[1]+f[3]));for(let f=0;f<e;f++){let p=t[f%t.length],x=s()*2-1,g=s()*oe,m=Math.sqrt(1-x*x),y=new B(m*Math.cos(g),x*.9,m*Math.sin(g)),_=new B(p[0],p[1],p[2]).addScaledVector(y,p[3]*s.r(.66,1)),v=y.clone().lerp(new B(_.x-l[0],_.y-l[1],_.z-l[2]).normalize(),.45).normalize(),M=y.clone().add(new B(s.r(-.7,.7),s.r(-.5,.5),s.r(-.7,.7))).normalize(),w=new B(0,1,0).cross(M).normalize(),E=M.clone().cross(w),A=n*s.r(.8,1.25),S=i.length/3;for(let[b,C]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let U=_.clone().addScaledVector(w,b*A).addScaledVector(E,C*A);i.push(U.x,U.y,U.z),r.push(v.x,v.y,v.z),o.push(b*.5+.5,C*.5+.5);let I=It((U.y-d)/(u-d)),P=.5+.62*I;a.push(P*(.92+.12*I),P,P*(1.05-.2*I))}c.push(S,S+1,S+2,S,S+2,S+3)}let h=new Ue;return h.setAttribute("position",new Yt(i,3)),h.setAttribute("normal",new Yt(r,3)),h.setAttribute("uv",new Yt(o,2)),h.setAttribute("color",new Yt(a,3)),h.setIndex(c),h}var td=`{vec3 ip=vec3(0.);
#ifdef USE_INSTANCING
ip=vec3(instanceMatrix[3]);
#endif
float w=uTime*1.5+ip.x*.13+ip.z*.11;float a=max(transformed.y-1.,0.)*.016;transformed.x+=sin(w)*a+sin(w*2.7+position.y*2.+position.x*3.)*.035;transformed.z+=cos(w*.8)*a+cos(w*3.1+position.x*2.)*.03;}`,ed=`normal=normalize(vNormal);
#ifdef USE_NORMALMAP
#endif
`;async function nd(s,t){let e=s.scene;await t(.05,"Raising the island");let n=Dh();await t(.3,"Painting the meadows");let i=Uh();s.colData=i,await t(.5,"Planting the groves");let r=new ds(i,He,He);r.colorSpace=fn,r.magFilter=sn,r.minFilter=ai,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,xe.uCol.value=r;let o=new Uint16Array(he*he);for(let I=0;I<he*he;I++)o[I]=Ur.toHalfFloat(xt.H[I]);let a=new ds(o,he,he,or,Ei);a.magFilter=a.minFilter=sn,a.needsUpdate=!0,xe.uHt.value=a;let c=`uniform sampler2D uHt,uCol;float hAt(vec2 p){return texture2D(uHt,((p+${Be.toFixed(1)})/${mn.toFixed(4)}+.5)/${he.toFixed(1)}).r;}`;{let I=new ve(new ms(1400,32,20),new Oe({side:je,depthWrite:!1,uniforms:xe,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Bc+Mo+Qf+`varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=skyCol(v);float s=max(dot(v,uSun),0.);
  if(v.y>.0){vec2 p=v.xz/(v.y+.22)*1.5+uTime*.004;float n=fb(p*1.15+fb(p*2.2)*.55);float n2=fb((p+uSun.xz*.14)*1.15+fb(p*2.2)*.55);float a=smoothstep(.5,.68,n)*smoothstep(.015,.17,v.y);float lit=clamp((n-n2)*4.5+.55,0.,1.);
   vec3 cl=mix(vec3(.72,.52,.62),vec3(1.28,1.02,.82),lit);cl=mix(cl,vec3(1.5,1.02,.66),pow(s,6.)*.8);c=mix(c,cl,a*.92);
   float w=smoothstep(.55,.8,fb(vec2(p.x*.5,p.y*3.)+7.))*.28*smoothstep(.1,.4,v.y);c=mix(c,vec3(1.15,.9,.8),w*(1.-a));}
  c+=vec3(9.,6.2,3.4)*smoothstep(.99935,.9997,s);c+=vec3(1.1,.6,.28)*pow(s,180.)*.9;
  c=mix(c,mix(vec3(.10,.07,.24),vec3(.34,.16,.42),1.-smoothstep(0.,.45,v.y)),uGloom*.88);gl_FragColor=vec4(c,1.);}`}));I.frustumCulled=!1,I.renderOrder=-10,e.add(I)}{let I=new Ue,P=new Float32Array(he*he*3),F=new Float32Array(he*he*3),O=new Float32Array(he*he*2),k=[];for(let q=0;q<he;q++)for(let J=0;J<he;J++){let Y=q*he+J,rt=J*mn-Be,_t=q*mn-Be;P[Y*3]=rt,P[Y*3+1]=xt.H[Y],P[Y*3+2]=_t;let St=pt(rt-mn,_t)-pt(rt+mn-.001,_t),Tt=pt(rt,_t-mn)-pt(rt,_t+mn-.001),N=Math.hypot(St,2*mn,Tt);F[Y*3]=St/N,F[Y*3+1]=2*mn/N,F[Y*3+2]=Tt/N,O[Y*2]=(rt+Be)/Te,O[Y*2+1]=(_t+Be)/Te,J<he-1&&q<he-1&&Math.max(xt.H[Y],xt.H[Y+1],xt.H[Y+he])>-12.5&&k.push(Y,Y+he,Y+1,Y+1,Y+he,Y+he+1)}I.setAttribute("position",new ze(P,3)),I.setAttribute("normal",new ze(F,3)),I.setAttribute("uv",new ze(O,2)),I.setIndex(k);let z=new ve(I,ti(new pn({map:r}),{key:"terr",fc:"{float d=distance(vW,cameraPosition);float f=1.-smoothstep(20.,90.,d);float a=vn(vW.xz*3.)*.5+vn(vW.xz*11.)*.5;diffuseColor.rgb*=mix(1.,.86+.28*a,f*.8);float und=smoothstep(.1,-.5,vW.y);vec2 q=vW.xz*.55;float ca=pow(1.-abs(vn(q+uTime*.3)-vn(q*1.3-uTime*.25)),9.);diffuseColor.rgb*=1.+und*ca*.6;}"}));z.receiveShadow=!0,e.add(z),s.terrain=z}let l=Ls(Se);l.shadowSide=Se;for(let I in n){let P=new ve(hi(n[I]),l);P.castShadow=P.receiveShadow=!0,e.add(P)}await t(.62,"Growing the grass");let d=zn(11),u=v_(),f=((I,P)=>ti(new pn({map:u,alphaTest:.5,vertexColors:!0,side:Se}),{key:I,vp:`uniform float uTime;
`,vb:td,fn:ed,fm:`{vec3 vv=normalize(vW-cameraPosition);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,.85,.4)*pow(max(dot(vv,uSun),0.),3.)*${P};}`}))("leaf",".75"),p=ti(new pn({color:16777215,vertexColors:!0}),{key:"bark",fc:"diffuseColor.rgb*=.75+.5*vn(vec2(vW.x*9.+vW.z*9.,vW.y*1.6));"}),x=(I,P)=>{let F=I.attributes.position,O=new Float32Array(F.count*3);for(let k=0;k<F.count;k++){let z=P(F.getX(k),F.getY(k),F.getZ(k));O.set([z.r,z.g,z.b],k*3)}return I.setAttribute("color",new ze(O,3)),I},g=(I,P,F,O,k)=>{let z=new si(F,P,I,7,5,!0);z.translate(0,I/2-.3,0);let q=z.attributes.position;for(let Y=0;Y<q.count;Y++){let rt=q.getY(Y),_t=It(rt/I);q.setX(Y,q.getX(Y)*(1+(1-_t)**5*.7)+Math.sin(_t*1.6)*O),q.setZ(Y,q.getZ(Y)*(1+(1-_t)**5*.7))}z.computeVertexNormals();let J=kc(k);return x(z,(Y,rt)=>J.clone().multiplyScalar(.75+.35*It(rt/I)))},m=[Fh(d,[[0,4.7,0,1.75],[1.25,4.1,.4,1.25],[-1.1,4.2,-.5,1.3],[.1,5.9,-.2,1.2]],92,.78),Fh(d,[[0,4.4,0,1.5],[.9,5.3,.3,1.2],[-.9,3.8,.6,1.15],[-.3,5.9,-.6,1.1]],84,.74)],y=(()=>{let I=[],P=[],F=[],O=[];for(let q=0;q<6;q++){let J=1.1+q*1.02,Y=1.95*(1-q/(6+.8)),rt=1.9-q*.1,_t=14,St=I.length/3;I.push(0,J+rt,0),P.push(0,1,0),F.push(1.15,1.2,1.05);for(let N=0;N<=_t;N++){let X=N/_t*oe+q*.5,st=Y*(N%2?.78:1.08),at=J+(N%2?.16:-.14);I.push(Math.cos(X)*st,at,Math.sin(X)*st);let ct=new B(Math.cos(X),.65,Math.sin(X)).normalize();P.push(ct.x,ct.y,ct.z);let Pt=.52+q*.09+(N%2?0:.1);F.push(Pt*.95,Pt,Pt*1.05)}for(let N=0;N<_t;N++)O.push(St,St+2+N,St+1+N);let Tt=I.length/3;I.push(0,J+.35,0),P.push(0,-1,0),F.push(.2,.24,.28);for(let N=0;N<=_t;N++){let X=(St+1+N)*3;I.push(I[X],I[X+1],I[X+2]),P.push(0,-1,0),F.push(.28,.33,.36)}for(let N=0;N<_t;N++)O.push(Tt,Tt+1+N,Tt+2+N)}let z=new Ue;return z.setAttribute("position",new Yt(I,3)),z.setAttribute("normal",new Yt(P,3)),z.setAttribute("color",new Yt(F,3)),z.setIndex(O),z})(),_=(()=>{let I=[],P=[],F=[];for(let k=0;k<9;k++){let z=k/9*oe+.2,q=2.5+k%3*.25,J=.5+k%2*.35,Y=null;for(let rt=0;rt<=6;rt++){let _t=rt/6,St=_t*q,Tt=5.55+J*Math.sin(_t*2.6)-_t*_t*1.5,N=.42*Math.sin(Math.min(1,_t*1.15+.12)*Math.PI)+.03,X=Math.cos(z),st=Math.sin(z),at=I.length/3;I.push(1.05+X*St-st*N,Tt-.12,st*St+X*N,1.05+X*St,Tt+.06,st*St,1.05+X*St+st*N,Tt-.12,st*St-X*N);let ct=.7+.5*_t;for(let Pt=0;Pt<3;Pt++)P.push(ct,ct*(Pt===1?1.1:1),ct*.9);Y!==null&&F.push(Y,Y+1,at,at,Y+1,at+1,Y+1,Y+2,at+1,at+1,Y+2,at+2),Y=at}}let O=new Ue;return O.setAttribute("position",new Yt(I,3)),O.setAttribute("color",new Yt(P,3)),O.setIndex(F),O.computeVertexNormals(),O})(),v=ti(new pn({vertexColors:!0,side:Se}),{key:"needle",vp:`uniform float uTime;
`,vb:td,fn:ed}),M=(I,P,F,O,k={})=>{let z=new Map;for(let q of F){let J=Math.floor((q.x+300)/150)*9+Math.floor((q.z+300)/150);(z.get(J)||z.set(J,[]).get(J)).push(q)}for(let q of z.values()){let J=new Mn(I,P,q.length),Y=new We,rt=new Xt;q.forEach((_t,St)=>{rt.set(16777215),O(Y,_t,rt),Y.updateMatrix(),J.setMatrixAt(St,Y.matrix),J.setColorAt(St,rt)}),J.castShadow=k.cast!==!1,J.receiveShadow=!0,J.computeBoundingSphere(),e.add(J)}},w=(I,P,F=1)=>{I.position.set(P.x,P.y,P.z),I.rotation.set(0,P.r,0),I.scale.set(P.s,P.s*F,P.s)},E=[6989882,8828990,5215296,10928714],A=[15764012,15227183,16168764,15695750,14238511],S=I=>xt.trees.filter(P=>P.k===I),b=(I,P,F)=>P.set(I[Math.floor(F.c*I.length)]).offsetHSL((F.c*7%1-.5)*.03,0,(F.c*13%1-.5)*.07),C=g(4.4,.3,.17,.12,9069128),U=g(4.4,.24,.14,.12,14272180);M(C,p,S(0),(I,P)=>w(I,P)),M(U,p,S(1),(I,P)=>w(I,P)),M(g(5,.26,.1,0,7293500),p,S(2),(I,P)=>w(I,P)),M(g(5.9,.24,.15,1.05,11831908),p,S(3),(I,P)=>w(I,P));for(let I of[0,1]){let P=F=>(F.c*97|0)%2===I;M(m[I],f,S(0).filter(P),(F,O,k)=>{w(F,O),b(E,k,O)}),M(m[I],f,S(1).filter(P),(F,O,k)=>{w(F,O),b(A,k,O)})}M(y,v,S(2),(I,P,F)=>{w(I,P,1.1),F.set(P.y>28?12572376:4162659).offsetHSL((P.c-.5)*.04,0,(P.c-.5)*.08)}),M(_,v,S(3),(I,P,F)=>{w(I,P),F.set(8370243)}),M(Fh(d,[[0,.55,0,.75],[.5,.4,.3,.5],[-.5,.4,-.2,.55]],30,.42),f,xt.bushes,(I,P,F)=>{w(I,P),P.k?b(A,F,P):b(E,F,P)});{let I=new jr(1,2),P=I.attributes.position;for(let F=0;F<P.count;F++){let O=P.getX(F),k=P.getY(F),z=P.getZ(F),q=.82+.3*an(O*1.7+9,z*1.7+k*2.1)+.1*an(O*4,k*4+z*4);P.setXYZ(F,O*q,Math.max(-.4,k*q*.95),z*q)}I.computeVertexNormals(),M(I,ti(new pn({color:16777215}),{key:"rock",vp:`varying vec3 vNW;
`,vb:"vNW=normalize(mat3(instanceMatrix)*objectNormal);",fp:"varying vec3 vNW;",fc:"diffuseColor.rgb*=.78+.4*fb(vW.xz*1.3+vW.y*1.7);diffuseColor.rgb=mix(diffuseColor.rgb,vW.y>29.?vec3(.9,.94,1.):vec3(.30,.40,.14),smoothstep(.55,.9,vNW.y)*smoothstep(.35,.6,vn(vW.xz*1.1)+(vW.y>29.?.4:.0))*step(1.5,vW.y));"}),xt.rocks,(F,O,k)=>{w(F,O,O.h),F.position.y+=O.s*.1,k.set(10720143).offsetHSL((O.c-.5)*.05,0,(O.c-.5)*.1)})}{let I=new ys,P=[],F=[],O=[],k=zn(3);for(let Y=0;Y<4;Y++){let rt=k()*oe,_t=k.r(.02,.26),St=Math.cos(rt)*_t,Tt=Math.sin(rt)*_t,N=k()*oe,X=k.r(.035,.055),st=k.r(.65,1.05),at=P.length/3,ct=Math.cos(N)*X,Pt=Math.sin(N)*X,Jt=k.r(.08,.24),D=-Math.sin(N)*Jt,nt=Math.cos(N)*Jt;P.push(St-ct,0,Tt-Pt,St+ct,0,Tt+Pt,St-ct*.8+D*.35,st*.5,Tt-Pt*.8+nt*.35,St+ct*.8+D*.35,st*.5,Tt+Pt*.8+nt*.35,St+D,st,Tt+nt),F.push(at,at+1,at+2,at+2,at+1,at+3,at+2,at+3,at+4)}I.setAttribute("position",new Yt(P,3)),I.setAttribute("normal",new Yt(P.map((Y,rt)=>rt%3===1?1:0),3)),I.setIndex(F);let z=3e4,q=new Float32Array(z*3);for(let Y=0;Y<z*3;Y++)q[Y]=k();I.setAttribute("aO",new Si(q,3)),I.instanceCount=17e3;let J=new ve(I,ti(new pn({side:Se}),{key:"grass",vp:"attribute vec3 aO;varying vec4 vG;uniform float uTime,uGrassS;uniform vec3 uMe,uCam;"+c,vn:"vec3 objectNormal=vec3(0.,1.,0.);",vb:`{vec2 o=uCam.xz+(fract(aO.xy-uCam.xz/uGrassS)-.5)*uGrassS;vec4 cc=texture2D(uCol,(o+${Be.toFixed(1)})/${Te.toFixed(1)});float y=hAt(o);float e=1.-smoothstep(.36,.5,distance(o,uCam.xz)/uGrassS);
    float lav=step(.75,cc.a);float den=min(cc.a*1.5,1.);float s=e*step(aO.z*.95,den)*(.42+.5*aO.z)*mix(1.,1.45,lav)*(.75+.4*sin(o.x*.21)*sin(o.y*.17));float c0=cos(aO.z*40.),s0=sin(aO.z*40.);vec3 q=vec3(position.x*c0-position.z*s0,position.y*s,position.x*s0+position.z*c0);
    float t=position.y;float w=sin(uTime*1.7+o.x*.22+o.y*.13)*.5+sin(uTime*3.9+o.x*.9+o.y*.7)*.22+.35;q.xz+=vec2(.8,.5)*w*t*t*s*.42;
    vec2 dp=o+q.xz-uMe.xz;float dd=length(dp);float ps=(1.-smoothstep(.2,1.15,dd))*step(abs(uMe.y-y),1.5);q.xz+=dp/max(dd,.01)*ps*t*.45;q.y*=1.-ps*.65;if(s<.02)q*=0.;
    transformed=vec3(o.x,y,o.y)+q;vG=vec4(cc.rgb,t*mix(1.,-1.,lav));}`,fp:"varying vec4 vG;",fc:"{float t=abs(vG.w);vec3 tip=vG.w<0.?mix(vG.rgb,vec3(.62,.36,.95),smoothstep(.45,.7,t)*.9):vG.rgb*vec3(1.5,1.38,1.0)+vec3(.02,.02,0.);diffuseColor.rgb=mix(vG.rgb*.72,tip,t);}",fn:"normal=normalize(vNormal);",fm:"{vec3 vv=normalize(vW-cameraPosition);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.35)*pow(max(dot(vv,uSun),0.),4.)*abs(vG.w)*.8;}"}));J.frustumCulled=!1,J.receiveShadow=!0,e.add(J),s.grass=J}await t(.8,"Filling the sea");{let I=new ve(new Hr(1390,48).rotateX(-Math.PI/2),new Oe({transparent:!0,depthWrite:!1,uniforms:xe,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vW;"+Bc+Mo+Qf+c+`void main(){vec2 p=vW.xz;float inb=step(max(abs(p.x),abs(p.y)),${(Be-3).toFixed(1)});float dep=inb>0.?-hAt(p):13.;vec3 v=normalize(vW-cameraPosition);float dist=distance(vW,cameraPosition);
   float t=uTime;float k=1./(1.+dist*.012);vec2 e=vec2(.35,0.);
   #define HW(q) (vn((q)*.32+vec2(t*.35,t*.2))*1.1+vn((q)*.85-vec2(t*.5,-t*.3))*.5+vn((q)*2.3+vec2(-t*.8,t*.6))*.18)
   float a=HW(p),bx=HW(p+e.xy),bz=HW(p+e.yx);vec3 n=normalize(vec3((a-bx)*.75*k,1.,(a-bz)*.75*k));
   float fr=.03+.97*pow(1.-max(dot(n,-v),0.),5.);vec3 r=reflect(v,n);r.y=abs(r.y);
   vec3 sh=vec3(.22,.78,.74),md=vec3(.04,.46,.55),dp=vec3(.015,.19,.34);vec3 c=mix(sh,md,smoothstep(.2,2.6,dep));c=mix(c,dp,smoothstep(2.,11.,dep));c*=.62+.25*a;c=mix(c,skyCol(r),clamp(fr*.85,0.,.8));
   float sp=pow(max(dot(r,uSun),0.),420.);c+=vec3(1.6,1.05,.6)*sp*3.5;c+=vec3(1.,.7,.4)*pow(max(dot(r,uSun),0.),36.)*.22;
   float w=vn(p*.9+t*.15)*.55;float f1=1.-smoothstep(.0,.42,dep-w*.35);float wv=sin(dep*3.2-t*1.1+w*5.)*.5+.5;float f2=smoothstep(.80,.97,wv)*(1.-smoothstep(.3,2.4,dep))*smoothstep(.32,.6,vn(p*2.1));float f=clamp(f1+f2*.75,0.,1.);
   c=mix(c,vec3(1.05,.98,.92),f*.85);float al=mix(.42,.97,smoothstep(.0,2.4,dep));al=max(al,f*.9);al=max(al,fr);if(dep<-.12)discard;gl_FragColor=vec4(atmo(c,vW),al);}`}));I.renderOrder=1,I.frustumCulled=!1,e.add(I)}{let I=zn(21),P=[],F=[],O=[];for(let z=0;z<9;z++){let q=z/9*oe+I()*.4,J=I.r(620,980),Y=Math.cos(q)*J,rt=Math.sin(q)*J,_t=I.r(60,150),St=I.r(18,70),Tt=P.length/3,N=12;for(let X=0;X<=N;X++)for(let st=0;st<=N;st++){let at=st/N*2-1,ct=X/N*2-1,Pt=Math.hypot(at,ct),Jt=St*Math.max(-.2,(1-Pt)*(.8+.6*an(at*2+z*9,ct*2)));P.push(Y+at*_t,Jt-2,rt+ct*_t*.7);let D=kc(Jt>St*.55?10128008:8233820);F.push(D.r,D.g,D.b)}for(let X=0;X<N;X++)for(let st=0;st<N;st++){let at=Tt+X*(N+1)+st;O.push(at,at+N+1,at+1,at+1,at+N+1,at+N+2)}}let k=new Ue;k.setAttribute("position",new Yt(P,3)),k.setAttribute("color",new Yt(F,3)),k.setIndex(O),k.computeVertexNormals(),e.add(new ve(k,ti(new pn({vertexColors:!0}),{key:"isle"})))}s.spin=[];for(let I of xt.spin){if(I.k==="mill"){let{Geo:P}=await Promise.resolve().then(()=>(Ps(),jf)),F=new P;F.ball(0,0,.1,.4,.4,.4,5912614,1);for(let k=0;k<4;k++){let z=k*Math.PI/2,q=Math.cos(z),J=Math.sin(z);F.box(q*2.9,J*2.9,.1,5.4,.16,.14,5912614,1,0,0,z),F.box(q*3.2-J*.5,J*3.2+q*.5,.12,4.2,.95,.05,16773590,0,0,0,z)}let O=new ve(hi(F),l);O.position.set(I.x,I.y,I.z+.35),O.castShadow=!0,e.add(O),s.spin.push(k=>O.rotation.z=k*.55)}if(I.k==="beam"){let P=new Vr(7,90,20,1,!0).translate(0,-45,0).rotateX(Math.PI/2),F=new ve(P,new Oe({transparent:!0,depthWrite:!1,blending:oi,side:Se,vertexShader:"varying float l;void main(){l=1.-length(position)/90.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float l;void main(){gl_FragColor=vec4(vec3(1.,.75,.4)*l*l*.16,1.);}"}));F.position.set(I.x,I.y,I.z),e.add(F),s.spin.push(O=>F.rotation.y=O*.5)}}{let I=new Mn(new si(1.9,1.3,11,24,1,!0).translate(0,5.5,0),new Oe({transparent:!0,depthWrite:!1,side:Se,blending:oi,uniforms:xe,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uTime;"+Mo+"void main(){float a=u.x*6.2832;float s=sin(a*3.+u.y*9.-uTime*5.)*.5+.5;float n=vn(vec2(sin(a)*2.+3.,cos(a)*2.+u.y*5.-uTime*4.));float f=pow(s,5.)*n*(1.-u.y)*smoothstep(0.,.06,u.y);gl_FragColor=vec4(vec3(.65,1.,.9)*f*1.2,1.);}"}),xt.vents.length),P=new We;xt.vents.forEach((O,k)=>{P.position.set(O.x,O.y,O.z),P.updateMatrix(),I.setMatrixAt(k,P.matrix)}),I.frustumCulled=!1,e.add(I);let F=new Mn(new to(1.9,.28,6,14).rotateX(Math.PI/2),ti(new pn({color:9273992}),{key:"p"}),xt.vents.length);xt.vents.forEach((O,k)=>{P.position.set(O.x,O.y+.05,O.z),P.updateMatrix(),F.setMatrixAt(k,P.matrix)}),F.computeBoundingSphere(),F.castShadow=F.receiveShadow=!0,e.add(F)}{let I=new ys;I.setAttribute("position",new Yt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),I.setIndex([0,1,2,0,2,3]),I.setAttribute("aP",new Si(new Float32Array(xt.lamps.flat()),3)),I.instanceCount=xt.lamps.length;let P=new ve(I,new Oe({transparent:!0,depthWrite:!1,blending:oi,uniforms:xe,vertexShader:"attribute vec3 aP;varying vec2 u;uniform float uTime;void main(){u=position.xy;vec4 p=viewMatrix*vec4(aP,1.);p.xy+=position.xy*(1.2+.06*sin(uTime*7.+aP.x));p.z+=.4;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;void main(){float d=max(0.,1.-length(u));gl_FragColor=vec4(vec3(1.,.6,.25)*d*d*d*.7,1.);}"}));P.frustumCulled=!1,e.add(P)}{let I=s.wall=new ve(new si(1,1,1,128,1,!0).translate(0,.5,0),new Oe({transparent:!0,depthWrite:!1,side:Se,uniforms:xe,vertexShader:"varying vec2 u;varying vec3 vW;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 u;varying vec3 vW;"+Bc+Mo+`void main(){float h=u.y;float ar=u.x*uZone.z*6.2832;vec2 p=vec2(ar*.05,vW.y*.045-uTime*.12);float n=fb(p+fb(p*1.7+uTime*.05)*.8);float st=pow(1.-abs(vn(vec2(ar*.16,vW.y*.05-uTime*.5))-.5)*2.,9.);
   vec3 c=mix(vec3(.15,.07,.38),vec3(.85,.28,.62),smoothstep(.35,.85,n)*(1.-h*.6));c+=vec3(1.5,.75,1.)*st*.55*(1.-h);float b=1.-smoothstep(0.,3.5,vW.y-0.);float a=(.34+.5*smoothstep(.3,.75,n))*pow(max(1.-h,0.),1.1);float near=smoothstep(0.,14.,distance(vW,cameraPosition));a*=.35+.65*near;c+=vec3(1.4,.6,.8)*(1.-smoothstep(0.,.03,h))*.4;
   if(uZone.w<.5||uZone.z<.3)discard;gl_FragColor=vec4(c,a);}`}));I.frustumCulled=!1,I.renderOrder=3,e.add(I)}s.p=new Nh(e),await t(.92,"Waking the whale")}var Nh=class{constructor(t){let e=this.M=1400;this.l=Array.from({length:e},()=>({t:0})),this.i=0;let n=this.g=new ys;n.setAttribute("position",new Yt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let i=(a,c)=>{let l=new Si(new Float32Array(e*c),c);return l.setUsage(lo),n.setAttribute(a,l),l};this.aP=i("aP",4),this.aC=i("aC",4),this.aK=i("aK",3);let r=new ve(n,new Oe({transparent:!0,depthWrite:!1,blending:Fa,blendSrc:Na,blendDst:Zs,uniforms:xe,vertexShader:"attribute vec4 aP,aC;attribute vec3 aK;varying vec2 u;varying vec4 c;varying vec2 k;void main(){u=position.xy;c=aC;k=aK.xy;float s=sin(aK.z),q=cos(aK.z);vec2 r=vec2(u.x*q-u.y*s,u.x*s+u.y*q);vec4 p=viewMatrix*vec4(aP.xyz,1.);p.xy+=r*aP.w;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying vec4 c;varying vec2 k;void main(){float d=length(u);float a=k.y<.5?pow(max(0.,1.-d),1.6):k.y<1.5?smoothstep(1.,.8,d):k.y<2.5?smoothstep(.12,0.,abs(d-.85)):smoothstep(.0,.15,.55-abs(u.x)*1.2-u.y*u.y*.55);a*=c.a;gl_FragColor=vec4(c.rgb*a,a*(1.-k.x));}"}));r.frustumCulled=!1,r.renderOrder=5,t.add(r);let o=this.T=96;this.tr=Array.from({length:o},()=>({t:0})),this.ti=0,this.tm=new Mn(new Xi(1,1,1).translate(0,0,-.5),new us({color:16777215,transparent:!0,blending:oi,depthWrite:!1}),o),this.tm.frustumCulled=!1,this.tm.renderOrder=4,this.tm.setColorAt(0,new Xt),t.add(this.tm),this.o=new We,this.c=new Xt}add(t,e,n,i,r,o,a,c,l,d,u={}){let h=this.l[this.i=(this.i+1)%this.M];this.c.set(d),Object.assign(h,{x:t,y:e,z:n,vx:i,vy:r,vz:o,t:a,L:a,s0:c,s1:l,r:this.c.r*(u.b||1),g:this.c.g*(u.b||1),bl:this.c.b*(u.b||1),a:u.a??1,ad:u.add??1,sh:u.sh||0,gr:u.g||0,dr:u.drag||0,ro:Math.random()*6,rv:u.rv||0})}burst(t,e,n,i,r,o,a={}){for(let c=0;c<i;c++){let l=Math.random()*oe,d=Math.random()*2-1,u=Math.sqrt(1-d*d),h=r*(.4+Math.random()*.8);this.add(t,e,n,Math.cos(l)*u*h+(a.nx||0)*r,d*h+(a.ny||0)*r+(a.up||0),Math.sin(l)*u*h+(a.nz||0)*r,(a.life||.5)*(.6+Math.random()*.7),a.s||.1,a.s1??.02,Array.isArray(o)?o[c%o.length]:o,a)}}tracer(t,e,n,i=.035){let r=this.tr[this.ti=(this.ti+1)%this.T],o=Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);Object.assign(r,{ax:t.x,ay:t.y,az:t.z,bx:e.x,by:e.y,bz:e.z,d:o,t:Math.min(.16,.05+o/700),L:Math.min(.16,.05+o/700),w:i,c:n})}step(t){let e=0,n=this.aP.array,i=this.aC.array,r=this.aK.array;for(let a of this.l){if(a.t<=0||(a.t-=t,a.t<=0))continue;a.vy-=a.gr*t;let c=Math.exp(-a.dr*t);a.vx*=c,a.vy*=c,a.vz*=c,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.ro+=a.rv*t;let l=a.t/a.L;n[e*4]=a.x,n[e*4+1]=a.y,n[e*4+2]=a.z,n[e*4+3]=a.s1+(a.s0-a.s1)*l,i[e*4]=a.r,i[e*4+1]=a.g,i[e*4+2]=a.bl,i[e*4+3]=a.a*Math.min(1,l*2.5),r[e*3]=a.ad,r[e*3+1]=a.sh,r[e*3+2]=a.ro,e++}this.g.instanceCount=e,this.aP.needsUpdate=this.aC.needsUpdate=this.aK.needsUpdate=!0;let o=0;for(let a of this.tr){if(a.t<=0)continue;a.t-=t;let c=1-Math.max(0,a.t)/a.L,l=Math.min(1,c*1.25+.12),d=Math.max(0,l-.4),u=this.o;u.position.set(Zt(a.ax,a.bx,d),Zt(a.ay,a.by,d),Zt(a.az,a.bz,d)),u.lookAt(a.ax*2-a.bx+(a.bx-a.ax)*0,0,0),u.up.set(0,1,0),u.lookAt(u.position.x-(a.bx-a.ax),u.position.y-(a.by-a.ay),u.position.z-(a.bz-a.az)),u.scale.set(a.w,a.w,Math.max(.01,a.d*(l-d))),u.updateMatrix(),this.tm.setMatrixAt(o,u.matrix),this.tm.setColorAt(o,this.c.set(a.c).multiplyScalar(2.6*(1-c*.6))),o++}this.tm.count=o,this.tm.instanceMatrix.needsUpdate=!0,this.tm.instanceColor.needsUpdate=!0}};function id(s,t=640){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),i=n.createImageData(t,t),r=i.data;for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(c+.5)/t*Te-Be,d=(a+.5)/t*Te-Be,u=(a*t+c)*4,h=(Math.floor((a+.5)/t*He)*He+Math.floor((c+.5)/t*He))*4,f=pt(l,d),p=s[h],x=s[h+1],g=s[h+2];if(f<0){let m=me(0,-5,f);p=Zt(94,36,m),x=Zt(200,112,m),g=Zt(196,142,m),f>-.5&&(p=240,x=236,g=220)}else{let m=It(1+(pt(l+1.5,d+1.5)-pt(l-1.5,d-1.5))*.16,.62,1.35);p*=m,x*=m,g*=m}r[u]=p,r[u+1]=x,r[u+2]=g,r[u+3]=255}n.putImageData(i,0,0);let o=a=>(a+Be)/Te*t;for(let a of xt.trees)n.fillStyle=a.k===1?"#d9702e":a.k===2?"#37705a":"#4d8a3c",n.beginPath(),n.arc(o(a.x),o(a.z),2.1*a.s,0,7),n.fill();n.fillStyle="#a87a52",n.fillRect(o(157),o(78.8),44/Te*t,4.4/Te*t),n.fillRect(o(6.6),o(-29.5),2.8/Te*t,33/Te*t);for(let a of xt.houses)n.fillStyle="#3a2438",n.fillRect(o(a.x-a.w/2)-1.5,o(a.z-a.d/2)-1.5,a.w/Te*t+3,a.d/Te*t+3),n.fillStyle="#"+a.roof.toString(16).padStart(6,"0"),n.fillRect(o(a.x-a.w/2),o(a.z-a.d/2),a.w/Te*t,a.d/Te*t);return e}Ps();Ci();var ee=(s=0,t=0,e=0)=>new B(s,t,e),jt=16777215,In=[{n:"Marigold",a:15901999,b:2911871,c:4863312,hair:5975327,skin:13208158,hat:0},{n:"Tidewatcher",a:2785166,b:16049864,c:2310236,hair:2304058,skin:15778971,hat:1},{n:"Foxglove",a:10112926,b:16167878,c:4926558,hair:15233866,skin:15977898,hat:2},{n:"Emberling",a:14173487,b:16763228,c:3942963,hair:2890266,skin:9066040,hat:3},{n:"Mossback",a:6196029,b:14271627,c:5980976,hair:14267243,skin:14920572,hat:4},{n:"Frostpetal",a:15331575,b:6990296,c:4874118,hair:12571884,skin:15912884,hat:5},{n:"Nightjar",a:3485775,b:16740193,c:2170163,hair:1381151,skin:11038280,hat:6},{n:"Brass Baron",a:9198138,b:15119440,c:3944496,hair:9079442,skin:14262388,hat:7}],Gn=[12170156,5813850,4166624,10968032,15900974],zh=["Common","Uncommon","Rare","Epic","Legendary"],ie=[{n:"Sparrow",k:"g",cls:"Pistol",am:0,dmg:25,rof:5.2,mag:14,rel:1.35,spr:.012,mv:.012,rng:60,hs:1.75,kick:.011,len:.42,zoom:48,auto:1},{n:"Hornet",k:"g",cls:"SMG",am:0,dmg:15,rof:11.5,mag:32,rel:1.9,spr:.026,mv:.014,rng:38,hs:1.5,kick:.007,len:.62,zoom:48,auto:1},{n:"Ranger",k:"g",cls:"Rifle",am:1,dmg:29,rof:5.8,mag:30,rel:2.2,spr:.011,mv:.022,rng:110,hs:1.6,kick:.01,len:.98,zoom:42,auto:1},{n:"Thumper",k:"g",cls:"Shotgun",am:2,dmg:9.5,pel:10,rof:1.15,mag:6,rel:2.7,spr:.062,mv:.004,rng:13,hs:1.4,kick:.035,len:.9,zoom:50},{n:"Longsight",k:"g",cls:"Sniper",am:3,dmg:98,rof:.72,mag:5,rel:2.9,spr:.001,mv:.05,rng:400,hs:2.1,kick:.045,len:1.3,zoom:14,scope:1},{n:"Field kit",k:"c",use:4,hp:75,st:3,rar:1,d:"Restores 75 health"},{n:"Glow flask",k:"c",use:2.4,sh:50,st:3,rar:2,d:"Adds 50 shield"},{n:"Sunburst",k:"t",st:4,rar:2,d:"Bright, loud, explosive"}],rd=["Light","Medium","Shells","Heavy"],od=[30,30,8,8],gn=9067064,Vn=3879744,Di=9407128,ui=14065738;function y_(){let s=[],t=e=>{let n=new kn;e(n),s.push(hi(n))};return t(e=>{e.box(0,.07,-.1,.07,.1,.34,Di),e.box(0,.13,-.1,.05,.04,.32,Vn),e.box(0,-.04,.03,.06,.18,.09,gn,0,0,.25),e.box(0,.07,-.29,.045,.045,.08,ui),e.box(0,.08,-.08,.085,.035,.12,jt,6),e.box(0,.165,-.22,.015,.03,.02,Vn)}),t(e=>{e.box(0,.07,-.12,.09,.13,.42,Vn),e.box(0,.07,-.4,.05,.05,.2,Di),e.box(0,-.08,.02,.06,.2,.09,gn,0,0,.25),e.box(0,-.13,-.16,.055,.3,.08,Di,0,0,-.12),e.box(0,.09,-.12,.105,.05,.2,jt,6),e.box(0,.08,.2,.05,.1,.26,gn),e.box(0,.16,-.12,.035,.04,.26,ui),e.box(0,.07,-.5,.07,.07,.05,ui)}),t(e=>{e.box(0,.07,-.1,.085,.14,.46,gn),e.box(0,.08,-.5,.07,.09,.38,gn),e.box(0,.1,-.78,.04,.04,.3,Di),e.box(0,.1,-.92,.065,.065,.07,ui),e.box(0,-.08,.04,.06,.2,.09,gn,0,0,.25),e.box(0,-.1,-.2,.06,.24,.12,Di,0,0,-.2),e.box(0,.03,.3,.065,.15,.34,gn),e.box(0,.03,.48,.075,.19,.04,Vn),e.box(0,.09,-.12,.1,.05,.2,jt,6),e.box(0,.165,-.08,.04,.07,.22,Vn),e.box(0,.145,-.66,.02,.07,.03,Vn),e.box(0,.09,-.34,.08,.11,.04,ui)}),t(e=>{e.box(0,.08,-.08,.1,.15,.36,Di),e.cyl(0,0,0,.001,.001,.001,3,Di);for(let n of[-.032,.032])e.box(n,.1,-.52,.058,.06,.62,Vn);e.box(0,.03,-.46,.1,.07,.26,gn),e.box(0,-.07,.05,.065,.18,.1,gn,0,0,.35),e.box(0,.02,.3,.075,.17,.36,gn,0,0,.08),e.box(0,.09,-.08,.115,.055,.18,jt,6),e.box(0,.1,-.8,.14,.08,.05,ui)}),t(e=>{e.box(0,.07,-.1,.08,.12,.5,Vn),e.box(0,.09,-.75,.042,.042,.9,Di),e.box(0,.09,-1.18,.075,.06,.1,ui),e.box(0,.05,-.42,.07,.08,.3,gn),e.box(0,-.07,.05,.06,.18,.09,gn,0,0,.3),e.box(0,.03,.32,.07,.17,.4,gn),e.box(0,.14,.3,.05,.06,.18,Vn),e.box(0,-.05,-.16,.055,.14,.12,Di),e.box(0,.21,-.14,.075,.075,.36,Vn),e.box(0,.21,-.34,.095,.095,.06,ui),e.box(0,.21,.05,.09,.09,.04,ui),e.box(0,.21,-.375,.07,.07,.01,9431295,5),e.box(0,.08,-.1,.095,.04,.18,jt,6)}),t(e=>{e.box(0,0,0,.34,.26,.2,15985366),e.box(0,0,.1,.06,.18,.02,14700607),e.box(0,0,.1,.18,.06,.02,14700607),e.box(0,.16,0,.14,.05,.05,gn),e.box(0,-0,0,.36,.04,.21,jt,6)}),t(e=>{e.ball(0,-.04,0,.13,.14,.13,6281471,5,10,8),e.cyl(0,.07,0,.05,.045,.14,8,12577269),e.cyl(0,.2,0,.06,.06,.05,8,gn),e.cyl(0,.085,0,.07,.07,.025,10,jt,6)}),t(e=>{e.ball(0,0,0,.12,.12,.12,16754237,5,10,8);for(let n of[0,1.57])e.box(0,0,0,.27,.04,.04,Vn,0,n);e.box(0,0,0,.04,.27,.04,Vn),e.cyl(0,.11,0,.035,.03,.07,6,ui)}),s}function M_(){let s=new kn;s.box(0,.28,0,1,.56,.62,10116918,1),s.box(0,.28,0,1.04,.1,.66,15117896);for(let e of[-.4,.4])s.box(e,.3,0,.1,.6,.67,15117896);s.box(0,.4,.33,.2,.24,.06,16773304,5),s.box(0,.585,0,.92,.03,.54,16765040,5);let t=new kn;t.box(0,.09,.31,1,.18,.62,10116918,1),t.box(0,.21,.31,.94,.1,.44,10116918,1);for(let e of[-.4,.4])t.box(e,.13,.31,.1,.3,.67,15117896);return t.box(0,.04,.31,1.04,.07,.66,15117896),[hi(s),hi(t)]}function b_(){let s={},t=n=>{let i=new kn;return n(i),hi(i)};s.head=t(n=>{n.ball(0,.02,0,.225,.235,.215,jt,0,18,14);for(let i of[-.22,.22])n.ball(i,0,.01,.045,.06,.04,15918816,0,8,6);for(let i of[-.085,.085])n.ball(i,.03,-.2,.03,.048,.02,1182744,0,8,8),n.ball(i+.01,.05,-.217,.01,.013,.008,16777215,5,5,4),n.box(i,.115,-.198,.07,.016,.02,3810336,0,0,0,i>0?-.12:.12);n.ball(0,-.03,-.215,.028,.026,.03,16048342,0,8,6),n.box(0,-.1,-.198,.06,.014,.02,5909034)}),s.hair=t(n=>{n.ball(0,.075,.035,.245,.225,.225,jt,0,16,10),n.ball(.07,.21,-.12,.13,.07,.12,jt,0,10,7),n.ball(-.1,.19,-.12,.11,.07,.11,jt,0,10,7),n.ball(0,-.05,.13,.2,.16,.13,jt,0,12,8)});let e=s.hats=[];return e.push(t(n=>{n.cyl(0,.13,0,.4,.38,.035,20,jt),n.cyl(0,.15,0,.245,.2,.17,16,jt),n.cyl(0,.16,0,.25,.245,.05,16,4206650,0,!1)})),e.push(t(n=>{n.cyl(0,.14,0,.25,.27,.12,16,jt),n.cyl(0,.26,0,.27,.2,.05,16,jt),n.box(0,.15,-.24,.3,.03,.16,2105388),n.ball(0,.21,-.265,.04,.04,.02,15119440,0,8,6)})),e.push(t(n=>{n.cyl(0,.12,.02,.3,.02,.5,14,jt),n.ball(0,.63,.02,.06,.06,.06,16773312,5,8,6),n.cyl(0,.1,.02,.32,.3,.07,14,16180976)})),e.push(t(n=>{for(let i of[-1,1])for(let r=0;r<4;r++)n.ball(i*(.16+r*.045),.2+r*.07,.02-r*.01,.06-r*.011,.07,.06-r*.011,r>2?16765562:jt,r>2?5:0,8,6);n.cyl(0,.12,0,.246,.246,.06,16,jt,0,!1)})),e.push(t(n=>{n.ball(0,.14,.01,.36,.2,.35,jt,0,16,10);for(let i=0;i<8;i++){let r=i*2.4;n.ball(Math.cos(r)*.22,.26+Math.sin(i)*.03,Math.sin(r)*.2,.05,.025,.05,16248534,0,7,5)}})),e.push(t(n=>{for(let i=0;i<7;i++){let r=i/7*oe;n.ball(Math.cos(r)*.2,.2+.02*Math.sin(r*2),Math.sin(r)*.2,.07,.07,.07,i%2?16777215:jt,0,8,6)}n.cyl(0,.15,0,.24,.23,.05,14,10474216,0,!1)})),e.push(t(n=>{n.ball(0,.06,.04,.275,.28,.27,jt,0,16,12);for(let i of[-1,1])n.cyl(i*.15,.24,.03,.075,.005,.2,6,jt);n.ball(0,-0,-.02,.25,.1,.2,1381151,0,14,8)})),e.push(t(n=>{n.cyl(0,.14,0,.34,.34,.03,18,2761256),n.cyl(0,.16,0,.22,.235,.3,16,2761256),n.cyl(0,.17,0,.226,.228,.06,16,jt,0,!1);for(let i of[-.08,.08])n.cyl(0,0,0,.001,.001,.001,3,jt),n.ball(i,.235,-.215,.062,.062,.03,jt,0,10,8),n.ball(i,.235,-.232,.044,.044,.02,9431295,5,10,8)})),s.torso=t(n=>{n.ball(0,.3,0,.235,.2,.165,jt,0,16,10),n.ball(0,.12,0,.2,.22,.155,jt,0,16,10),n.ball(0,-.06,0,.215,.12,.165,13156552,0,16,8),n.box(0,.12,-.152,.03,.34,.02,15128768),n.cyl(0,-.04,0,.212,.208,.06,16,3811882,0,!1),n.box(0,-.01,-.165,.07,.07,.03,15119440)}),s.trim=t(n=>{n.cyl(0,.4,0,.165,.14,.11,14,jt),n.ball(0,.43,-.03,.18,.065,.165,jt,0,14,8);for(let i of[-1,1])n.ball(i*.235,.33,0,.1,.085,.1,jt,0,12,8)}),s.pack=t(n=>{n.ball(0,.2,.24,.19,.22,.13,jt,0,12,8),n.box(0,.36,.25,.3,.08,.2,15917764),n.cyl(0,0,0,.001,.001,.001,3,jt),n.ball(.16,.06,.29,.055,.07,.055,16761963,5,8,6);for(let i of[-1,1])n.box(i*.115,.27,0,.04,.26,.318,5913130)}),s.tail=t(n=>{let i=.062;for(let r=0;r<4;r++)n.box(0,0,-(r+.5)*.25,i*2-r*.012,.035,.26,jt)}),s.armU=t(n=>{n.ball(0,0,0,.088,.12,.088,jt,0,10,8),n.cyl(0,-1,0,.062,.084,1,10,jt,0,!1)}),s.armL=t(n=>{n.ball(0,0,0,.065,.1,.065,jt,0,10,8),n.cyl(0,-.78,0,.062,.064,.78,10,jt,0,!1),n.cyl(0,-.86,0,.078,.074,.22,10,15785152)}),s.hand=t(n=>{n.ball(0,0,0,.07,.075,.075,jt,0,10,8)}),s.legU=t(n=>{n.ball(0,0,0,.108,.14,.108,jt,0,10,8),n.cyl(0,-1,0,.074,.104,1,10,jt,0,!1)}),s.legL=t(n=>{n.ball(0,0,0,.078,.1,.078,jt,0,10,8),n.cyl(0,-.55,0,.072,.076,.55,10,jt,0,!1),n.cyl(0,-1,0,.082,.092,.52,10,3811376)}),s.boot=t(n=>{n.ball(0,0,-.05,.088,.075,.155,3811376,0,12,8),n.box(0,-.06,-.04,.15,.035,.28,2037276)}),s.kite=t(n=>{for(let o=0;o<12;o++)for(let a=0;a<8;a++){let c=(d,u)=>{let h=d/12*2-1,f=u/8;return[h*2.1*(1-.22*f*f),.62*(1-h*h)+.22*Math.sin(f*Math.PI)-.06,(f-.45)*1.35*(1-.35*h*h)]},l=o%4<2?jt:16773332;n.quad(c(o,a),c(o,a+1),c(o+1,a+1),c(o+1,a),l)}for(let o of[-1,1])n.box(o*.62,-.42,0,.02,1.15,.02,5913130,0,0,0,-o*.42);n.box(0,-.98,0,.75,.05,.05,9067064),n.ball(0,-.15,0,.09,.12,.09,16761963,5,8,6)}),s}var sd=40,Vc=class{constructor(t){eu(this,"_s",ee());let e=this.mat=Ls(Se,1),n=Ls(Se,2),i=b_();this.m={};let r=(d,u=sd,h=e)=>{let f=new Mn(d,h,u);return f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,f.count=0,f.setColorAt(0,new Xt),f.instanceMatrix.setUsage(lo),t.add(f),f};for(let d of["head","hair","torso","trim","pack","tail","kite"])this.m[d]=r(i[d]);for(let d of["armU","armL","hand","legU","legL","boot"])this.m[d]=r(i[d],sd*2);this.hats=i.hats.map(d=>r(d)),this.guns=y_().map(d=>r(d,260,n));let[o,a]=M_(),c=Ls(Se),l=d=>{let u=new Mn(d,c,80);return u.frustumCulled=!1,u.castShadow=u.receiveShadow=!0,u.count=0,t.add(u),u};this.cb=l(o),this.cl=l(a);{let d=new kn;d.box(0,0,0,.3,.2,.2,8219212,1),d.box(0,.02,0,.31,.07,.21,jt,6),this.am=r(hi(d),200,n)}this.bm=new Mn(new si(.16,.2,1,10,1,!0).translate(0,.5,0),new Oe({transparent:!0,depthWrite:!1,side:Se,blending:oi,vertexShader:"varying vec2 u;varying vec3 c;varying float f;void main(){u=uv;c=instanceColor;vec4 w=instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));f=abs(dot(n,normalize(cameraPosition-w.xyz)));gl_Position=projectionMatrix*viewMatrix*w;}".replace("varying vec3 c;","varying vec3 c;"),fragmentShader:"varying vec2 u;varying vec3 c;varying float f;void main(){float a=pow(max(1.-u.y,0.),1.6)*f*f;gl_FragColor=vec4(c*a*.75,1.);}"}),260),this.bm.frustumCulled=!1,this.bm.setColorAt(0,new Xt),this.bm.count=0,t.add(this.bm),this.M=new fe,this.B=new fe,this.q=new Jn,this.e=new An,this.col=new Xt,this.one=ee(1,1,1),this.tmp=ee()}begin(){for(let t in this.m)this.m[t].count=0;for(let t of[this.hats,this.guns])for(let e of t)e.count=0;this.cb.count=this.cl.count=this.am.count=this.bm.count=0}put(t,e,n){let i=t.count++;t.setMatrixAt(i,e),n!==void 0&&t.setColorAt(i,this.col.set(n))}end(){let t=e=>{e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))};for(let e in this.m)t(this.m[e]);this.hats.forEach(t),this.guns.forEach(t),[this.cb,this.cl,this.am,this.bm].forEach(t)}item(t,e,n,i,r,o,a){this.e.set(0,r,0),this.q.setFromEuler(this.e),this.M.compose(this.tmp.set(e,n,i),this.q,ee(o,o,o)),this.put(this.guns[t],this.M,Gn[a])}ammo(t,e,n,i,r){this.e.set(0,r,0),this.q.setFromEuler(this.e),this.M.compose(this.tmp.set(e,n,i),this.q,this.one),this.put(this.am,this.M,[16765286,7128048,15229004,10477690][t])}beam(t,e,n,i,r,o=1){this.M.makeScale(o,i,o).setPosition(t,e,n),this.put(this.bm,this.M,r)}chest(t,e,n,i,r){this.e.set(0,i,0),this.q.setFromEuler(this.e),this.M.compose(this.tmp.set(t,e,n),this.q,this.one),this.put(this.cb,this.M);let o=new fe().makeRotationX(-r*1.9).setPosition(0,.57,-.31);this.put(this.cl,o.premultiply(this.M))}seg(t,e,n,i,r=1){let o=this._d??=ee();o.subVectors(n,e);let a=o.length()||1e-4;o.divideScalar(a),this.q.setFromUnitVectors(this._dn??=ee(0,-1,0),o),this.M.compose(e,this.q,this._s.set(r,a,r)).premultiply(this.B),this.put(t,this.M,i)}ik(t,e,n,i,r,o){let a=ee().subVectors(e,t),c=a.length(),l=(n+i)*.995;c>l&&(e.copy(t).addScaledVector(a,l/c),c=l),a.normalize();let d=It((n*n+c*c-i*i)/(2*n*c),-1,1),u=Math.sqrt(1-d*d),h=ee().copy(r).addScaledVector(a,-r.dot(a)).normalize();return o.copy(t).addScaledVector(a,d*n).addScaledVector(h,u*n)}draw(t,e,n,i=1){let r=t.an??={ph:Math.random()*6,sp:0,lean:0,side:0,air:0,gl:0,aim:0,cr:0,by:t.yaw,rec:0,land:0,tx:[0,0,0],sw:0},o=In[t.outfit]||In[0],a=-Math.sin(t.yaw)*t.v.x-Math.cos(t.yaw)*t.v.z,c=Math.cos(t.yaw)*t.v.x-Math.sin(t.yaw)*t.v.z,l=Math.hypot(a,c),d=t.item&&ie[t.item.k]?.k==="g",u=t.st==="ground",h=t.emote>0;r.sp=re(r.sp,l,12,e),r.f=re(r.f||0,a,12,e),r.side=re(r.side,c,12,e),r.air=re(r.air,u&&!t.onG?1:0,12,e),r.gl=re(r.gl,t.st==="glide"?1:0,8,e),r.fall=re(r.fall||0,t.st==="fall"?1:0,6,e),r.cr=re(r.cr,t.crouch?1:0,12,e),r.aim=re(r.aim,(t.ads||t.shootT>0)&&d?1:0,14,e),r.rec=Math.max(0,r.rec-e*9),r.sl=re(r.sl||0,t.slide>0?1:0,12,e),r.swim=re(r.swim||0,t.swim?1:0,8,e);let f=It(r.sp/5.5),p=It((r.sp-5.8)/2.5);r.ph+=e*(r.swim>.5?5:4.2+r.sp*1.22)*(r.sp>.3||r.swim>.5?1:0);let x=r.ph,g=Math.sin(x),m=Math.cos(x),y=.86-r.cr*.26-r.sl*.34-f*.03+Math.abs(m)*.055*f*(1-r.air),_=-.05-r.f*.022*(1-r.aim*.6)-p*.12+r.cr*-.22+r.sl*.75,v=-r.side*.014,M=0,w=0,E=Math.sin(n*2.1+t.seed)*.012;if(y+=E*(1-f),h){let N=n*7.2;y+=-.07+Math.abs(Math.sin(N))*.11,v+=Math.sin(N)*.16,M=Math.sin(N*.5)*.55,w=Math.sin(N)*.07}r.land>0&&(r.land-=e*4),y-=Math.max(0,r.land)*.22,_=Zt(_,-1.32+It(t.pitch+.6,-.6,.8)*.5,r.fall),_=Zt(_,-.22-r.f*.018,r.gl),_=Zt(_,-.95,r.swim),this.e.set(_,0,v,"YXZ");let A=new fe().makeRotationY(t.yaw+M).scale(ee(i,i,i)).setPosition(t.p.x,t.p.y+(r.swim?r.swim*-.15:0),t.p.z),S=new fe().makeRotationFromEuler(this.e).setPosition(w,y,0);this.B.copy(A).multiply(S);let b=this.B.clone(),C=S.clone().invert(),U=(N,X,st,at,ct,Pt=0,Jt=0,D=0)=>{this.e.set(Pt,Jt,D,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(this.tmp.set(X,st,at),this.q,this.one).premultiply(this.B),this.put(N,this.M,ct)},I=t.hitT>0,P=N=>I?16767440:N;U(this.m.torso,0,.05,0,P(o.a)),U(this.m.trim,0,.05,0,P(o.b)),r.gl<.5&&U(this.m.pack,0,.05,0,P(o.b));for(let N of[0])U(this.m.tail,.06,.46,.14,P(o.b),Math.PI-0+Zt(1.15,.25,It(r.sp/8+r.fall+r.gl))+Math.sin(n*9+t.seed)*.12*(.4+f),Math.sin(n*6)*.12,0);let F=.66,O=It(t.pitch*.7,-.6,.6)-_*.9;U(this.m.head,0,F,0,P(o.skin),Zt(O,.7,r.fall),M?-M*.6:0,-v),this.e.set(Zt(O,.7,r.fall),M?-M*.6:0,-v,"YXZ"),U(this.m.hair,0,F,0,P(o.hair),Zt(O,.7,r.fall),M?-M*.6:0,-v),U(this.hats[o.hat],0,F+.015,0,P([o.b,o.b,o.a,o.b,o.a,o.b,o.a,o.b][o.hat]),Zt(O,.7,r.fall),M?-M*.6:0,-v);let k=N=>N.applyMatrix4(C),z=r.sp>.4?r.side/r.sp:0,q=r.sp>.4?-r.f/r.sp:-1,J=Math.min(.46,.1+r.sp*.052),Y=.1+f*.17+p*.08;for(let N of[-1,1]){let X=N>0?g:-g,st=N>0?m:-m,at=N*.12,ct=.085,Pt=0,Jt=It(r.sp/1.2);at+=z*X*J*Jt,Pt+=q*X*J*Jt,ct+=Math.max(0,st)*Y*Jt;let D=Jt*(-X*.35-Math.max(0,st)*.3);if(h){let Q=n*7.2;ct+=Math.max(0,Math.sin(Q+(N>0?0:Math.PI)))*.14,at+=N*.06}ct=Zt(ct,N>0?.42:.22,r.air),Pt=Zt(Pt,N>0?-.12:.3,r.air),r.sl>.01&&(Pt=Zt(Pt,N>0?-.75:-.35,r.sl),ct=Zt(ct,N>0?.16:.1,r.sl)),Pt=Zt(Pt,.12+Math.sin(n*2+N)*.06,r.gl),ct=Zt(ct,.12+(N>0?.06:0),r.gl);let nt=k(ee(at,ct,Pt));if(r.fall>.01||r.swim>.01){let Q=Math.max(r.fall,r.swim);nt.lerp(ee(N*(.12+r.fall*.16),-.76,.06+r.fall*.22+r.swim*Math.sin(n*9+(N>0?0:3))*.2),Q)}let et=ee(N*.105,-.06,0),tt=this.ik(et,nt,.4,.43,k(ee(N*.12,.9,-1)).sub(k(ee(0,0,0))).normalize(),ee());this.seg(this.m.legU,et,tt,P(o.c)),this.seg(this.m.legL,tt,nt,P(o.c)),this.e.set(D-_*(1-r.fall),N*-.12,0,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(nt,this.q,this.one).premultiply(this.B),this.put(this.m.boot,this.M,16777215)}let _t=(t.item?ie[t.item.k]:null)&&!h&&r.gl<.3&&r.fall<.3&&r.swim<.5&&t.st!=="ride",St=ee(),Tt=ee();if(_t&&d){let N=Math.max(r.aim,0),X=t.relT>0?Math.sin(It(t.relT/ie[t.item.k].rel)*Math.PI):0,st=Zt(-.55-_*.2+(1-f)*.1,t.pitch-_,N)-X*.5+r.rec*.16,at=ee(Zt(.17,.16,N),Zt(.16,.36,N)+g*.018*f,Zt(-.2,-.3,N)+r.rec*.07),ct=Zt(.5*(1-.4*p),.02,N)+X*.3;this.e.set(st,ct,0,"YXZ"),this.q.setFromEuler(this.e);let Pt=this.q.clone();this.M.compose(at,Pt,this.one);let Jt=this.M.clone();this.put(this.guns[t.item.k],this.M.premultiply(this.B),Gn[t.item.r]),St=ee(0,-.05,.05).applyMatrix4(Jt);let D=-[.02,.26,.45,.42,.4][t.item.k];Tt=ee(-.02,[-.04,-.02,.03,0,0][t.item.k],D).applyMatrix4(Jt),X>.1&&Tt.lerp(ee(-.05,.05,-.22),X),t.muz=ee(0,.09,-ie[t.item.k].len+.02).applyMatrix4(Jt).applyMatrix4(this.B)}else if(_t){let N=t.useT>0?Math.sin(n*10)*.03+.16:0,X=ee(.14,.2+N,-.34);this.e.set(0,n*0,0),this.q.identity(),this.M.compose(X,this.q,this.one),this.put(this.guns[t.item.k],this.M.premultiply(this.B),Gn[t.item.r||0]),St=X.clone().add(ee(.05,-.08,.05)),Tt=N?X.clone().add(ee(-.1,-.06,.03)):ee(-.3,-.12+g*.1*f,.02-g*.25*f),t.muz=ee(.1,1.4,-.4).applyMatrix4(A)}else{let N=n*7.2,X=.1+f*.42;St=ee(.3,-.14+Math.abs(g)*.12*f,-.04+g*X-.1*f),Tt=ee(-.3,-.14+Math.abs(g)*.12*f,-.04-g*X-.1*f),h&&(St=ee(.36+Math.sin(N)*.06,.42+Math.sin(N)*.28,-.22),Tt=ee(-.36+Math.sin(N)*.06,.42-Math.sin(N)*.28,-.22)),St.y+=r.air*.28,Tt.y+=r.air*.28,St.x+=r.air*.14,Tt.x-=r.air*.14,t.muz=ee(.1,1.4,-.4).applyMatrix4(A)}if(r.fall>.01&&(St.lerp(ee(.5,.32,.12+Math.sin(n*13)*.015),r.fall),Tt.lerp(ee(-.5,.32,.12+Math.cos(n*13)*.015),r.fall)),r.swim>.01){let N=n*5;St.lerp(ee(.2+Math.max(0,Math.sin(N))*.25,.5+Math.cos(N)*.25,-.2),r.swim),Tt.lerp(ee(-.2-Math.max(0,-Math.sin(N))*.25,.5-Math.cos(N)*.25,-.2),r.swim)}if(r.gl>.01){let N=ee(0,1.42,-.06);this.e.set(-_+Math.sin(n*1.7)*.03-r.f*.008,0,-r.side*.03,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(N,this.q,this._s.set(r.gl,r.gl,r.gl)).premultiply(this.B),this.put(this.m.kite,this.M,o.a),St.lerp(ee(.3,.5,-.06).applyAxisAngle(ee(1,0,0),0),r.gl),Tt.lerp(ee(-.3,.5,-.06),r.gl)}for(let N of[1,-1]){let X=ee(N*.235,.375,0),st=N>0?St:Tt,at=this.ik(X,st,.27,.27,ee(N*.7,-.75,.35),ee());this.seg(this.m.armU,X,at,P(o.a)),this.seg(this.m.armL,at,st,P(o.a)),this.M.makeTranslation(st.x,st.y,st.z).premultiply(this.B),this.put(this.m.hand,this.M,P(o.skin))}}},Gc=class{constructor(t){let e=new ms(1,40,24),n=e.attributes.position,i=new Float32Array(n.count*3),r=new Xt(4156820),o=new Xt(16181204),a=new Xt;for(let m=0;m<n.count;m++){let y=n.getX(m),_=n.getY(m),v=n.getZ(m),M=(v+1)/2,w=v<0?Math.pow(1-v*v,.36)/Math.max(.05,Math.sqrt(1-v*v)):Math.pow(1-M,.2)*.9*(1-v*.55);y*=w*4,_*=w*(_<0?3.1:3),v>0&&(_+=v*v*1.2),n.setXYZ(m,y,_,v*12.5);let E=It((-_-.1)*1.1-Math.max(0,v*2-.6));a.copy(r).lerp(o,E);let A=E>.2?1-.2*(Math.sin(y*6)>.5?1:0):1,S=Math.sin(y*3+v*9)*Math.sin(_*4-v*7)>.82&&E<.1?1.6:1;i.set([a.r*A*S,a.g*A*S,a.b*A*S],m*3)}e.setAttribute("color",new ze(i,3)),e.computeVertexNormals();let c=m=>ti(new pn({vertexColors:!0,side:Se}),{key:"whale"+m,vp:`uniform float uTime;
`,vb:m?`float bw=abs(position.x);transformed.y+=sin(uTime*1.3+${m}.*.8)*bw*bw*.07;`:"transformed.y+=sin(uTime*1.3-position.z*.14)*max(0.,position.z+2.)*.1;"});this.o=new yi,t.add(this.o);let l=(m,y,_=0,v=0,M=0)=>{let w=new ve(m,y);return w.position.set(_,v,M),w.castShadow=!0,this.o.add(w),w};l(e,c(0));let d=(m,y)=>{let _=new er;_.moveTo(m[0][0],m[0][1]);for(let E=1;E<m.length;E+=2)_.quadraticCurveTo(...m[E],...m[E+1]);let v=new Kr(_,{depth:.2,bevelEnabled:!0,bevelSize:.15,bevelThickness:.15,bevelSegments:2,curveSegments:10}).rotateX(Math.PI/2),M=v.attributes.position.count,w=new Float32Array(M*3);for(let E=0;E<M;E++)w.set([r.r*.9,r.g*.9,r.b*.95],E*3);return v.setAttribute("color",new ze(w,3)),v},u=[[0,-1.5],[3,-1.6],[7.5,2.6],[4.4,3],[2,1.6],[.6,1.4],[0,1.2]];l(d(u),c(1),3,-1.4,-4);let h=l(d(u),c(1),-3,-1.4,-4);h.scale.x=-1;let f=[[0,-1],[1.5,.4],[4.6,1.2],[4.2,3],[2.6,3.2],[1,2.6],[0,1.8]],p=l(d(f),c(2),0,2,12),x=l(d(f),c(2),0,2,12);x.scale.x=-1,this.tails=[p,x];for(let m of[-1,1]){let y=new kn;y.ball(0,0,0,.3,.36,.36,1315356,0,12,10),y.ball(m*.14,.12,-.14,.1,.12,.1,16777215,5,8,6),l(hi(y),Ls(Se,!0),m*3.28,-.2,-7.6)}let g=new kn;g.box(0,3.25,-1,5.2,.3,7,11041362,1);for(let m of[-1,1]){g.box(m*2.6,3.9,-1,.14,.14,7,8015669,1);for(let y=0;y<5;y++)g.box(m*2.6,3.6,-4.4+y*1.7,.14,.8,.14,8015669,1);for(let y of[-3.6,1.6])g.box(m*2.2,4.8,y,.14,3,.14,8015669,1),g.box(m*2.2,5.5,y-(y<0?.5:-.5),.3,.42,.3,16761963,5)}g.quad([-2.8,6.1,2.6],[2.8,6.1,2.6],[2.8,6.6,-1],[-2.8,6.6,-1],15229004,7),g.quad([-2.8,6.6,-1],[2.8,6.6,-1],[2.8,6.1,-4.6],[-2.8,6.1,-4.6],15229004,7);for(let m of[-3.4,1.4])for(let y=-5;y<=5;y++){let _=y/5*1.5;g.box(Math.sin(_)*4.05,Math.cos(_)*3.3-.1,m,.9,.12,.4,7029552,0,0,0,-_)}l(hi(g),Ls(Se))}set(t,e,n,i,r){this.o.position.set(t,e+Math.sin(r*.7)*.8,n),this.o.rotation.set(Math.sin(r*.7+1)*.04,i,Math.sin(r*.5)*.05);let o=Math.sin(r*1.3-12*.14)*14*.1;for(let a of this.tails)a.position.y=1.05+o}};Ci();var Wc=class{constructor(){this.vol=.7,this.mus=.5,this.on=!1}start(){if(this.x){this.x.resume?.();return}try{let t=this.x=new(window.AudioContext||window.webkitAudioContext);this.m=t.createGain(),this.m.gain.value=this.vol;let e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=5,this.m.connect(e).connect(t.destination);let n=this.nb=t.createBuffer(1,t.sampleRate*2,t.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=t.createBuffer(2,t.sampleRate*1.8,t.sampleRate);for(let a=0;a<2;a++){let c=r.getChannelData(a);for(let l=0;l<c.length;l++)c[l]=(Math.random()*2-1)*(1-l/c.length)**3.2}this.rv=t.createConvolver(),this.rv.buffer=r;let o=t.createGain();o.gain.value=.22,this.rv.connect(o).connect(this.m),this.mg=t.createGain(),this.mg.gain.value=0,this.mg.connect(this.m),this.mg.connect(this.rv),this.loop=(a,c)=>{let l=t.createBufferSource();l.buffer=n,l.loop=!0;let d=t.createBiquadFilter();d.type="bandpass",d.frequency.value=a,d.Q.value=c;let u=t.createGain();return u.gain.value=0,l.connect(d).connect(u).connect(this.m),l.start(),{b:d,g:u}},this.wind=this.loop(420,.6),this.storm=this.loop(120,.8),this.on=!0,this.next=t.currentTime+.1,this.step=0}catch{}}volume(t){this.vol=t,this.m&&this.m.gain.setTargetAtTime(t,this.x.currentTime,.05)}amb(t,e,n){if(!this.on)return;let i=this.x.currentTime;this.wind.g.gain.setTargetAtTime(.02+t*.3,i,.2),this.wind.b.frequency.setTargetAtTime(380+t*700,i,.3),this.storm.g.gain.setTargetAtTime(e*.5,i,.3),this.mg.gain.setTargetAtTime(n*this.mus*.55,i,.8),this.music()}out(t,e,n){let i=this.x,r=t;if(i.createStereoPanner){let o=i.createStereoPanner();o.pan.value=e||0,t.connect(o),r=o}r.connect(this.m),n&&r.connect(this.rv)}noise(t,e,n,i,r="lowpass",o=0,a=0,c=0,l=.7){if(!this.on||i<.004)return;let d=this.x,u=d.currentTime+c,h=d.createBufferSource();h.buffer=this.nb;let f=d.createBiquadFilter();f.type=r,f.Q.value=l,f.frequency.setValueAtTime(e,u),f.frequency.exponentialRampToValueAtTime(Math.max(30,n),u+t);let p=d.createGain();p.gain.setValueAtTime(i,u),p.gain.exponentialRampToValueAtTime(8e-4,u+t),h.connect(f).connect(p),this.out(p,o,a),h.start(u,Math.random()),h.stop(u+t+.02)}tone(t,e,n,i,r="sine",o=0,a=0,c=0,l=.004){if(!this.on||i<.004)return;let d=this.x,u=d.currentTime+c,h=d.createOscillator();h.type=r,h.frequency.setValueAtTime(t,u),h.frequency.exponentialRampToValueAtTime(Math.max(20,e),u+n);let f=d.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(i,u+l),f.gain.exponentialRampToValueAtTime(8e-4,u+n),h.connect(f),this.out(f,o,a),h.start(u),h.stop(u+n+.02)}pos(t){if(!this.ear)return[1,0,0];let e=t.x-this.ear.x,n=t.y-this.ear.y,i=t.z-this.ear.z,r=Math.hypot(e,n,i),o=r<1.2?0:It((e*Math.cos(this.yaw)-i*Math.sin(this.yaw))/r*.85,-1,1);return[1/(1+r*.075)**1.25,o,r]}shot(t,e){let[n,i,r]=this.pos(e);if(n<.02)return;let o=1/(1+r*.02),a=n*.8;t===0?(this.noise(.16,5200*o,500,a*.75,"lowpass",i,1),this.tone(520,120,.09,a*.5,"triangle",i)):t===1?(this.noise(.1,6200*o,900,a*.55,"lowpass",i,1),this.tone(340,110,.06,a*.4,"square",i)):t===2?(this.noise(.22,4200*o,320,a*.85,"lowpass",i,1),this.tone(210,55,.13,a*.8,"triangle",i)):t===3?(this.noise(.38,3e3*o,160,a*1.2,"lowpass",i,1),this.tone(130,38,.26,a*1.1,"triangle",i),this.noise(.07,1800,900,a*.3,"bandpass",i,0,.42)):(this.noise(.6,5200*o,130,a*1.2,"lowpass",i,1),this.tone(170,34,.36,a*1.1,"triangle",i),this.noise(.06,2400,1400,a*.3,"bandpass",i,0,.5))}boom(t){let[e,n]=this.pos(t);this.noise(1.1,1500,50,e*2,"lowpass",n,1),this.tone(110,24,.7,e*1.7,"sine",n)}foot(t,e,n){let[i,r]=this.pos(t);i<.1||(e===1?this.noise(.07,900,240,i*.26*n,"lowpass",r):e===2?this.noise(.16,1400,500,i*.2*n,"bandpass",r):this.noise(.08,2100,700,i*.13*n,"bandpass",r))}hit(t,e){this.tone(t?1500:e?980:760,t?1100:500,.07,.22,"triangle"),t&&this.tone(2200,1800,.1,.14,"sine",0,0,.03)}kill(){[660,880,1320].forEach((t,e)=>this.tone(t,t,.22,.2,"triangle",0,1,e*.06))}hurt(){this.noise(.14,900,200,.4),this.tone(180,90,.12,.35,"triangle")}crack(){this.noise(.3,6e3,1500,.35,"highpass",0,1),[1800,2500,1400].forEach((t,e)=>this.tone(t,t*.7,.18,.1,"sine",0,1,e*.03))}pick(t=0){let e=440*[1,1.122,1.26,1.498,1.682][t];this.tone(e,e,.09,.16,"triangle"),this.tone(e*1.5,e*1.5,.14,.16,"triangle",0,0,.06)}chest(t){let[e,n]=this.pos(t);this.noise(.2,700,200,e*.5,"lowpass",n),[523,659,784,1047,1319].forEach((i,r)=>this.tone(i,i,.5,e*.22,"triangle",n,1,.08+r*.06))}rel(t){this.noise(.05,2600,1200,.2,"bandpass"),this.noise(.06,1500,700,.24,"bandpass",0,0,t*.55),this.noise(.05,3200,1800,.24,"bandpass",0,0,t*.88)}dry(){this.noise(.03,3e3,2e3,.18,"bandpass")}jump(){this.noise(.12,600,1200,.07,"bandpass")}land(){this.noise(.13,500,120,.3)}kite(){this.noise(.4,400,1800,.3,"bandpass",0,1)}vent(t){let[e,n]=this.pos(t);this.noise(.9,300,2600,e*.8,"bandpass",n,1),this.tone(200,900,.6,e*.2,"sine",n,1)}whale(){for(let[t,e,n]of[[150,95,0],[225,140,.25]])this.tone(t,e,2.6,.22,"sine",0,1,n,.5)}heal(){[523,784,1047].forEach((t,e)=>this.tone(t,t,.3,.13,"sine",0,1,e*.07))}alarm(){[0,.5,1].forEach(t=>{this.tone(392,370,.4,.2,"triangle",0,1,t,.05),this.tone(196,185,.45,.2,"sine",0,1,t,.05)})}ui(){this.tone(620,760,.06,.1,"triangle")}tick(){this.tone(880,880,.07,.14,"triangle")}go(){this.tone(1175,1175,.4,.2,"triangle",0,1)}win(){[523,659,784,1047,784,1047,1319].forEach((e,n)=>{this.tone(e,e,.55,.22,"triangle",0,1,n*.13),this.tone(e/2,e/2,.5,.16,"sine",0,1,n*.13)})}lose(){[392,349,311,262].forEach((t,e)=>this.tone(t,t,.7,.17,"triangle",0,1,e*.2,.03))}music(){let t=this.x;for(this.next<t.currentTime-1&&(this.next=t.currentTime+.1);this.next<t.currentTime+.4;){let n=this.step++,i=Math.floor(n/8)%4,r=n%8,o=[[0,4,7,11],[-3,0,4,7],[-7,-3,0,4],[-5,-1,2,7]][i],a=d=>261.6*2**(d/12),c=this.next-t.currentTime,l=(d,u,h,f,p=0,x=.01)=>{let g=t.createOscillator(),m=t.createGain(),y=this.next+p;g.type=f,g.frequency.value=d,m.gain.setValueAtTime(1e-4,y),m.gain.linearRampToValueAtTime(h,y+x),m.gain.exponentialRampToValueAtTime(8e-4,y+u),g.connect(m).connect(this.mg),g.start(y),g.stop(y+u+.05)};if(r===0){for(let d of o)l(a(d-12),4.2,.085,"triangle",0,.7);l(a(o[0]-24),3.2,.26,"sine",0,.04)}if(r===5&&l(a(o[0]-24),.9,.15,"sine"),[0,2,3,5,6].includes(r)){let d=o[(r*3+i*2+Math.floor(n/32))%4]+12;l(a(d),1.2,.11,"sine"),l(a(d+12),.5,.03,"triangle")}r===4&&n%16>7&&l(a(o[2]+24),1.5,.04,"sine"),this.next+=.42}}};Ci();var ln=(s,t,e,n=0)=>(s=+s,Number.isFinite(s)?It(s,t,e):n),Xc=class{constructor(){this.room=null,this.state="off",this.seq=0,this.ring=[],this.seen=new Map,this.out={},this.last=0,this.onChange=()=>{},this.peers=[],this.me=null,this.stale=new Map}async init(){this.state="connecting",this.onChange();let t=null;try{t=window.claude?.use?await window.claude.use("room"):null}catch{}if(!t){this.state="solo",this.onChange();return}this.room=t;let e=()=>{this.state="solo",this.room=null,this.onChange()};t.onConnection(n=>{this.state=n?"on":"connecting",this.onChange()},e),t.onPeers(n=>{this.peers=n.peers.filter(i=>i.kind==="viewer"),this.me=this.peers.find(i=>i.sameTab)?.peer||this.me;for(let i of n.updated)this.stale.set(i.peer,performance.now());for(let i of n.joined)this.stale.set(i.peer,performance.now());this.onChange(),this.onLeft?.(n.left)},e)}others(){return this.peers.filter(t=>!t.sameTab)}fresh(t){return performance.now()-(this.stale.get(t.peer)||0)<3500}set(t){if(!this.room)return;let e={},n=0;for(let i in t)this.out[i]!==t[i]&&(e[i]=t[i],this.out[i]=t[i],n++);n&&this.room.presence(e).catch(()=>{})}event(t){this.room&&(this.seq++,this.ring.push([this.seq,t,performance.now()]),this.dirty=!0)}reset(){this.seq=0,this.ring=[],this.seen.clear()}pump(t){let e=performance.now();if(!this.room||e-this.last<60)return;this.last=e,this.ring=this.ring.filter(r=>e-r[2]<(r[1][0]==="s"?700:4e3));let n=this.ring.map(r=>[r[0],...r[1]]),i=JSON.stringify(n);for(;i.length>2100&&n.length;){let r=n.findIndex(o=>o[1]==="s");n.splice(r<0?0:r,1),i=JSON.stringify(n)}this.set({...t,ev:i})}read(t){let e=t.presence||{},n=[];try{n=JSON.parse(e.ev||"[]")}catch{}if(!Array.isArray(n))return[];let i=this.seen.get(t.peer)||0,r=i,o=[];for(let a of n.slice(0,80)){if(!Array.isArray(a))continue;let c=+a[0];c>i&&(o.push(a.slice(1)),c>r&&(r=c))}return this.seen.set(t.peer,r),o}};Ps();Ci();var Oh=30,Pn=30;var S_=[[58,42,128,1],[32,32,70,2],[26,26,36,4],[18,22,15,7],[12,24,0,10]],ad=["Pepperwing","Dustin Moss","Old Clove","Juniper","Kestrel","Biscuit","Marrow","Sable","Thistledown","Quill","Rook","Saffron","Tansy","Bramble","Cobalt","Wickett","Ferris","Nettle","Orla","Pippin","Gale","Huckle","Isolde","Larkspur","Mochi","Nimbus","Otterly","Plum","Rusk","Sorrel","Tumble","Umber","Vesper","Wren","Yarrow","Zinnia"],cd=s=>{let t=2166136261;for(let e of s)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0},bo=class{constructor(t,e,n){Object.assign(this,{id:t,name:e,outfit:n,p:{x:0,y:200,z:0},v:{x:0,y:0,z:0},yaw:0,pitch:0,hp:100,sh:0,alive:!0,st:"ride",onG:!1,swim:!1,crouch:!1,ads:!1,slide:0,slots:[null,null,null,null,null],cur:0,ammo:[0,0,0,0],fireCd:0,relT:0,useT:0,shootT:0,hitT:0,kills:0,dmg:0,emote:0,seed:cd(t)%100,bloom:0,lastHurt:-99,muz:null,foot:0,k0:null})}get item(){return this.net&&this.remote?this.net.item:this.slots[this.cur]}},qc=s=>s.crouch||s.slide>0?1.25:1.75,Yc=class{constructor(t,e,n,i,r){Object.assign(this,{G:t,C:e,S:n,hud:i,net:r,ents:[],byId:new Map,items:new Map,nades:[],mode:"menu",T:0,me:null,host:!0,diff:1}),r.onLeft=o=>{for(let a of o){let c=this.byId.get(a.peer);c&&c.alive&&this.mode==="match"&&(c.alive=!1,this.hud.feed(`${c.name} left the island`),this.poof(c))}}}start(t,e,n){let i=cd(t);this.id=t,this.seed=i,this.T=0,this.over=!1,this.ents=[],this.byId.clear(),this.items.clear(),this.nades=[],this.online=e.length>1||!!this.net.room&&this.isOnline,this.rs=zn(i);let r=this.rs;this.Z=[];let o={x:0,z:0,r:262},a=Pn;for(let[f,p,x,g]of S_){let m;for(let y=0;y<60;y++){let _=r()*oe,v=this.Z.length?(o.r-x)*.8:95,M=Math.sqrt(r())*v;if(m={x:o.x+Math.cos(_)*M,z:o.z+Math.sin(_)*M,r:x},pt(m.x,m.z)>1.5&&Ii(m.x,m.z)<.5&&!(x<20&&pt(m.x,m.z)>30))break}this.Z.push({t:a,w:f,s:p,d:g,a:o,b:m}),a+=f+p,o=m}let c=r()*oe,l=r.r(-45,45);this.wh={x:-Math.cos(c)*255-Math.sin(c)*l,z:-Math.sin(c)*255+Math.cos(c)*l,dx:Math.cos(c),dz:Math.sin(c),yaw:Math.atan2(-Math.cos(c),-Math.sin(c)),y:125};let d=0,u=(f,p,x,g)=>{let m=d++;this.items.set(m,{...f,id:m,x:p,y:x,z:g,t0:-9})};for(let f of xt.loot){let p=this.roll(r,0);r()<.1||(u(p,f.x,f.y,f.z),ie[p.k].k==="g"&&u(this.ammoFor(p.k,1),f.x+.55,f.y,f.z+.3))}this.chests=xt.chests.map((f,p)=>({...f,i:p,open:0,op:!1,loot:this.chestLoot(r,1)})),this.sup=[1,2,3].map((f,p)=>{let x=this.Z[f],g=r()*oe,m=Math.sqrt(r())*x.b.r*.7,y=x.b.x+Math.cos(g)*m,_=x.b.z+Math.sin(g)*m,v=Li(y,_,999,.4),M={x:y,y:v,z:_,r:r()*oe,i:900+p,at:x.t+4,open:0,op:!1,sup:!0,loot:this.chestLoot(r,2)};return this.chests.push(M),M});for(let f of e){let p=new bo(f.id,f.name,f.outfit);p.human=!0,p.remote=!f.me,f.me&&(this.me=p),this.add(p)}this.hostId=null,this.botN=n;let h=this.me;this.sortHost(),this.host&&this.makeBots(),this.focus=h,this.mode="match",this.place=0,this.phase=-1,this.spect=!1,this.said={},this.camD=24,h.yaw=this.wh.yaw,h.pitch=-.25,this.drop=d}makeBots(){for(let t=0;t<this.botN;t++)this.byId.has("b"+t)||this.mkBot(t)}mkBot(t){let e=zn(this.seed+t*77+5),n=ad[(t*7+this.seed)%ad.length],i=new bo("b"+t,n,e.i(In.length));i.bot=!0,i.k=t,i.R=e;let r=e.pick(Pi),o=e()*oe,a=e()*(r.r||30);return i.ai={drop:{x:r.x+Math.cos(o)*a*1.1,z:r.z+Math.sin(o)*a*1.1},think:e()*.5,tg:null,goal:null,path:[],str:1,strT:0,stuck:0,react:0,aim:0,skill:e.r(.6,1.25),burst:0,poor:0,avoid:0},this.add(i),i}add(t){this.ents.push(t),this.byId.set(t.id,t)}roll(t,e){let n=[16,22,20,18,7,9,12,8];e&&(n[0]=4);let i=t()*n.reduce((o,a)=>o+a),r=0;for(;(i-=n[r])>0;)r++;return this.mk(r,this.rar(t,e))}rar(t,e){let n=[[46,28,16,8,2],[12,32,30,18,8],[0,0,0,45,55]][e],i=t()*100,r=0;for(;(i-=n[r])>0&&r<4;)r++;return r}mk(t,e){let n=ie[t];return n.k==="g"?{k:t,r:e,n:n.mag}:{k:t,r:n.rar,n:n.k==="t"?2:1}}ammoFor(t,e=1){let n=ie[t].am;return{k:100+n,r:0,n:Math.round(od[n]*e)}}chestLoot(t,e){let n=this.mk(t.pick(e===2?[2,3,4,1]:[0,1,1,2,2,2,3,3,4]),this.rar(t,e)),i=[n,this.ammoFor(n.k,e+.5),this.mk(t.pick([5,6,6,7]),0)];return e===2&&i.push(this.mk(6,0),this.mk(5,0),this.mk(t.pick([2,4]),4)),i}sortHost(){if(!this.isOnline||!this.net.room){this.host=!0;return}let t=[this.net.me];for(let i of this.net.others())i.presence.m===this.id&&!i.presence.hid&&this.net.fresh(i)&&t.push(i.peer);document.hidden&&t.length>1&&t.shift(),t.sort();let e=t[0],n=this.host;if(this.hostId=e,this.host=e===this.net.me,this.host&&!n&&this.T>3)for(let i of this.ents)i.bot&&this.adopt(i)}adopt(t){t.remote=!1;let e=t.net?.item;if(!t.ai){let n=this.mkBotAI(t)}t.slots=[e?{...e,n:ie[e.k].mag||1}:null,null,null,null,null],t.cur=0,t.ammo=[90,90,24,16]}mkBotAI(t){let e=t.R=zn(this.seed+t.k*77+5);t.ai={drop:{x:e.r(-90,90),z:e.r(-90,90)},think:0,tg:null,goal:null,path:[],str:1,strT:0,stuck:0,react:0,aim:0,skill:e.r(.6,1.25),burst:0,poor:0,avoid:0}}owns(t){return t===this.me||t.bot&&this.host}alive(){let t=0;for(let e of this.ents)e.alive&&t++;return t}zone(t=this.T){let e=this.Z[0];if(t<e.t)return{...e.a,n:e.b,left:e.t+e.w-t,mv:!1,i:0,d:0};for(let n=0;n<this.Z.length;n++){e=this.Z[n];let i=t-e.t;if(i<e.w)return{...e.a,n:e.b,left:e.w-i,mv:!1,i:n,d:n?this.Z[n-1].d:1};if(i<e.w+e.s){let r=(i-e.w)/e.s;return{x:Zt(e.a.x,e.b.x,r),z:Zt(e.a.z,e.b.z,r),r:Zt(e.a.r,e.b.r,r),n:e.b,left:e.w+e.s-i,mv:!0,i:n,d:e.d}}}return{...e.b,n:e.b,left:0,mv:!0,i:5,d:14}}whalePos(t=this.T){let e=t/Pn*510;return{x:this.wh.x+this.wh.dx*e,y:this.wh.y,z:this.wh.z+this.wh.dz*e}}eye(t){return{x:t.p.x,y:t.p.y+qc(t)-.2,z:t.p.z}}hitChar(t,e,n,i){let r=null,o=n;for(let a of this.ents){if(!a.alive||a===i||a.st==="ride")continue;let c=a.p.x-t.x,l=a.p.z-t.z,d=c*e.x+l*e.z;if(c*c+l*l>(o+2)**2)continue;let u=qc(a);{let h=a.p.y+u-.22,f=t.x-a.p.x,p=t.y-h,x=t.z-a.p.z,g=f*e.x+p*e.y+x*e.z,m=f*f+p*p+x*x-.3*.3,y=g*g-m;if(y>0){let _=-g-Math.sqrt(y);_>0&&_<o&&(o=_,r={e:a,head:!0})}}{let h=e.x*e.x+e.z*e.z,f=t.x-a.p.x,p=t.z-a.p.z,x=f*e.x+p*e.z,g=x*x-h*(f*f+p*p-.36*.36);if(g>0&&h>1e-6){let m=(-x-Math.sqrt(g))/h,y=t.y+e.y*m;m>0&&m<o&&y>a.p.y&&y<a.p.y+u-.45&&(o=m,r={e:a,head:!1})}}}return r?{...r,t:o}:null}canFire(t){return t.slots[t.cur]&&t.st==="ground"&&!t.swim&&t.fireCd<=0&&t.relT<=0&&t.alive}fire(t,e,n=1){let i=t.slots[t.cur],r=ie[i.k];if(i.n<=0)return this.reload(t),t===this.me&&t.relT<=0&&t.fireCd<=0&&(this.S.dry(),t.fireCd=.3),!1;i.n--,t.fireCd=1/r.rof,t.shootT=.45,t.useT=0,t.emote=0;let o=(r.spr*(t.ads?.35:1)+r.mv*It(Math.hypot(t.v.x,t.v.z)/6)*(t.ads?.4:1)+(t.onG?0:.03)+t.bloom*(t.ads?.5:1))*n*(t.crouch?.75:1)*(r.scope&&!t.ads?28:1);t.bloom=Math.min(.035,t.bloom+(r.pel?0:.0035));let a=this.eye(t),c=null,l=new Map;for(let d=0;d<(r.pel||1);d++){let u=Math.random()*oe,h=Math.sqrt(Math.random())*o,f=Math.cos(u)*h,p=Math.sin(u)*h,x=-e.z,g=e.x,m=Math.hypot(x,g)||1,y={x:e.x+x/m*f,y:e.y+p,z:e.z+g/m*f},_=Math.hypot(y.x,y.y,y.z);y.x/=_,y.y/=_,y.z/=_;let v=r.scope?420:r.pel?70:220,M=Hn(a.x,a.y,a.z,y.x,y.y,y.z,v),w=ye.k,E={x:ye.x,y:ye.y,z:ye.z},A=this.hitChar(a,y,M,t),S=A?A.t:M,b={x:a.x+y.x*S,y:a.y+y.y*S,z:a.z+y.z*S};if((!c||A)&&(c=b),A){let C=r.dmg*(1+.07*i.r)*(A.head?r.hs:1);C*=S>r.rng?Math.max(r.pel?.12:.5,1-(S-r.rng)/(r.pel?16:r.rng*1.6)):1;let U=l.get(A.e)||{d:0,head:!1};U.d+=C,U.head||=A.head&&!r.pel,l.set(A.e,U)}this.shotFx(t,b,i.k,d===0,w&&!A&&S<v-.1?E:null,A,w)}this.S.shot(i.k,t.p);for(let[d,u]of l)this.hurt(d,u.d*(t.bot?[.45,.72,1][this.online?1:this.diff]*(d.bot?.75:1):1),t,u.head,i.k);return this.owns(t)&&this.net.event(["s",t.id,i.k,+c.x.toFixed(1),+c.y.toFixed(1),+c.z.toFixed(1)]),t.C&&(t.an.rec=1),t.an&&(t.an.rec=1),i.n===0&&(t.autoRel=.25),!0}shotFx(t,e,n,i,r,o,a){let c=this.G.p,l=t.muz||this.eye(t),d=ie[n];if(i){let u=Math.hypot(l.x-this.G.cam.position.x,l.z-this.G.cam.position.z);if(c.add(l.x,l.y,l.z,0,0,0,.06,d.pel||d.scope?.75:.45,.2,16761948,{b:3}),c.add(l.x,l.y,l.z,0,0,0,.09,.16,.5,16742970,{b:1.5}),u<40)for(let h=0;h<3;h++)c.add(l.x,l.y,l.z,(Math.random()-.5)*1.2,.5+Math.random(),(Math.random()-.5)*1.2,.5,.08,.4,16773341,{add:0,a:.22,drag:3})}if((i||d.pel)&&c.tracer(l,e,d.scope?10479871:d.pel?16763274:16768922,d.scope?.06:.03),r){let u=a===3?[8031045,11901544]:[15324852,11897444];c.burst(e.x+r.x*.05,e.y+r.y*.05,e.z+r.z*.05,d.pel?3:6,2.2,u,{add:0,nx:r.x*.6,ny:r.y*.6+.3,nz:r.z*.6,g:9,s:.07,s1:.02,life:.45,sh:1}),c.add(e.x,e.y,e.z,r.x*.5,r.y*.5+.4,r.z*.5,.5,.1,.5,15918029,{add:0,a:.4,drag:2}),c.add(e.x,e.y,e.z,0,0,0,.1,.22,.05,16765066,{b:2})}else o&&c.burst(e.x,e.y,e.z,5,2.4,o.e.sh>0?[7331071,14087935]:[16757611,16773320],{b:2,s:.09,life:.35,g:3})}hurt(t,e,n,i,r){!t.alive||e<=0||(e=Math.round(e),n===this.me&&t!==this.me&&(this.hud.dmg(t,e,i,t.sh>0),this.S.hit(i,t.sh>0),this.hud.mark(i),n.dmg+=e,t.hitT=.09),this.owns(t)?this.apply(t,e,n,r,i):n&&this.owns(n)&&this.net.event(["h",t.id,e,n.id,i?1:0,r]))}apply(t,e,n,i,r){if(!t.alive||this.over)return;e=Math.round(e),t.hitT=.09,t.lastHurt=this.T;let o=Math.min(t.sh,e);i>=0&&(t.sh-=o,e-=o,o&&t.sh<=0&&t===this.me&&this.S.crack()),t.hp-=e,t.useT>0&&i>=0&&t.bot&&(t.useT=0),t===this.me&&(this.G.hurt=Math.min(1,this.G.hurt+.25+e/90),this.S.hurt(),n&&this.hud.dir(Math.atan2(n.p.x-t.p.x,n.p.z-t.p.z))),t.bot&&n&&n!==t&&t.ai&&(t.ai.last=n,(!t.ai.tg||Math.random()<.5)&&(t.ai.tg=n,t.ai.react=Math.max(t.ai.react,.2),t.ai.seen=this.T)),t.hp<=0&&this.die(t,n,i)}die(t,e,n){t.hp=0,this.net.event(["k",t.id,e?.id||"",n??-1]);let i=[];for(let c of t.slots)c&&i.push([c.k,c.r,c.n]);t.ammo.forEach((c,l)=>{c>0&&i.push([100+l,0,Math.min(c,90)])});let r="d"+t.id+this.drop++,o=Li(t.p.x,t.p.z,t.p.y+.6),a=[+t.p.x.toFixed(1),+Math.max(o,-.2).toFixed(2),+t.p.z.toFixed(1)];this.net.event(["dp",r,...a,i]),this.spawnDrop(r,...a,i),this.killed(t,e,n)}spawnDrop(t,e,n,i,r){r.slice(0,12).forEach((o,a)=>{let c=a/r.length*oe+e,l=r.length>1?.9+.35*(a%2):0,d={k:ln(o[0],0,103)|0,r:ln(o[1],0,4)|0,n:ln(o[2],0,200)|0};if(!(d.k>=100||ie[d.k]))return;let u=e+Math.cos(c)*l,h=i+Math.sin(c)*l,f={x:u,y:n+.1,z:h};vo(f,.25,1);let p=Li(f.x,f.z,n+.8);this.items.set(t+":"+a,{...d,id:t+":"+a,x:f.x,y:Math.max(p,-.25),z:f.z,t0:this.T,fx:e,fy:n+.9,fz:i})})}killed(t,e,n){if(!t.alive)return;t.alive=!1,this.poof(t);let i=this.alive();e&&e!==t&&(e.kills++,this.owns(e)&&e.alive&&(e.hp=Math.min(100,e.hp+20)));let r=n===-2||n===-1||n==null?"was lost to the dusk":n===7?"blew up":["dropped","shredded","cut down","flattened","picked off"][n]||"took out";this.hud.kill(e&&e!==t?e:null,t,r,n),e===this.me&&t!==this.me&&(this.S.kill(),this.hud.elim(t.name,this.me.kills)),t===this.me?(this.place=i+1,this.hud.dead(e&&e!==t?e:null,this.place),this.S.lose(),this.spect=!0,this.spectT=0,this.next=e&&e.alive&&e!==t?e:null):this.spect&&this.focus===t&&(this.next=e&&e.alive&&e!==t?e:null)}poof(t){let e=this.G.p,n=In[t.outfit]||In[0],i=t.p;for(let r=0;r<46;r++){let o=Math.random()*oe,a=Math.random()*.35,c=i.y+Math.random()*1.7;e.add(i.x+Math.cos(o)*a,c,i.z+Math.sin(o)*a,Math.cos(o)*.7,1+Math.random()*3,Math.sin(o)*.7,.8+Math.random()*1.1,.11,.02,[n.a,n.b,16767370][r%3],{b:2.2,drag:1})}e.add(i.x,i.y+1,i.z,0,0,0,.5,.3,2.6,16767370,{sh:2,b:1.5})}reload(t){let e=t.slots[t.cur];if(!e)return;let n=ie[e.k];n.k!=="g"||t.relT>0||e.n>=n.mag||t.ammo[n.am]<=0||t.useT>0||(t.relT=n.rel*(1-.04*e.r),t===this.me&&this.S.rel(t.relT))}doneReload(t){let e=t.slots[t.cur];if(!e)return;let n=ie[e.k];if(n.k!=="g")return;let i=Math.min(n.mag-e.n,t.ammo[n.am]);e.n+=i,t.ammo[n.am]-=i}use(t){let e=t.slots[t.cur];if(!e||t.useT>0||t.fireCd>0||t.st!=="ground")return;let n=ie[e.k];if(n.k==="c"){if(n.hp&&t.hp>=100||n.sh&&t.sh>=100){t===this.me&&this.hud.note(n.hp?"Health is already full":"Shield is already full"),t.fireCd=.6;return}t.useT=n.use}else if(n.k==="t"){let i=this.eye(t),r=t.pitch+.16,o={x:-Math.sin(t.yaw)*Math.cos(r),y:Math.sin(r),z:-Math.cos(t.yaw)*Math.cos(r)},a=21,c=[i.x,i.y,i.z,o.x*a+t.v.x*.4,o.y*a,o.z*a+t.v.z*.4].map(l=>+l.toFixed(2));this.nades.push({p:{x:c[0],y:c[1],z:c[2]},v:{x:c[3],y:c[4],z:c[5]},t:1.9,by:t,own:!0}),this.net.event(["g",t.id,...c]),t.fireCd=.8,t.shootT=.3,this.take(t)}}take(t){let e=t.slots[t.cur];if(--e.n<=0){t.slots[t.cur]=null;let n=t.slots.findIndex(i=>i&&ie[i.k].k==="g");n>=0&&(t.cur=n)}}doneUse(t){let e=t.slots[t.cur];if(!e)return;let n=ie[e.k];n.hp&&(t.hp=Math.min(100,t.hp+n.hp)),n.sh&&(t.sh=Math.min(100,t.sh+n.sh));let i=this.G.p;for(let r=0;r<16;r++){let o=r/16*oe;i.add(t.p.x+Math.cos(o)*.5,t.p.y+.2,t.p.z+Math.sin(o)*.5,0,1.5+Math.random(),0,.9,.09,.02,n.hp?9302138:7331071,{b:2})}t===this.me&&this.S.heal(),this.take(t)}boom(t){let e=this.G.p,n=t.p;this.S.boom(n),e.add(n.x,n.y+.3,n.z,0,0,0,.18,4.5,2,16769184,{b:4}),e.add(n.x,n.y+.3,n.z,0,0,0,.45,.5,7,16756810,{sh:2,b:2}),e.burst(n.x,n.y+.3,n.z,34,9,[16765562,16742970,16774096],{b:3,s:.22,g:8,life:.7,drag:1.5,up:2});for(let r=0;r<14;r++)e.add(n.x,n.y+.5,n.z,(Math.random()-.5)*5,1+Math.random()*3,(Math.random()-.5)*5,1.3,.7,2,7034208,{add:0,a:.5,drag:2.2});let i=this.me?Math.hypot(n.x-this.me.p.x,n.y-this.me.p.y,n.z-this.me.p.z):99;if(this.shake=Math.max(this.shake||0,It(1-i/22)*.6),!(!t.own||!this.owns(t.by)))for(let r of this.ents){if(!r.alive||r.st==="ride")continue;let o=r.p.x-n.x,a=r.p.y+.9-n.y,c=r.p.z-n.z,l=Math.hypot(o,a,c);l>6.5||l>1.2&&Hn(n.x,n.y+.35,n.z,o/l,(a-.35)/l,c/l,l-.5,!0)<l-.6||this.hurt(r,88*(1-Math.max(0,l-1.4)/6.2)*(r===t.by?.5:1)*(t.by.bot?.7:1),t.by,!1,7)}}itemPos(t){let e=It((this.T-t.t0)/.45);return e>=1||t.fx==null?t:{x:Zt(t.fx,t.x,e),y:Zt(t.fy,t.y,e)+Math.sin(e*Math.PI)*.9,z:Zt(t.fz,t.z,e)}}nearItem(t,e=2.2){let n=null,i=1e9,r=-Math.sin(t.yaw),o=-Math.cos(t.yaw);for(let a of this.items.values()){if(a.k>=100)continue;let c=a.x-t.p.x,l=a.z-t.p.z,d=Math.hypot(c,l);if(d>e||Math.abs(a.y-t.p.y)>1.6)continue;let u=d-(c*r+l*o)/(d||1)*.9;u<i&&(i=u,n=a)}return n}nearChest(t,e=2.4){for(let n of this.chests)if(!n.op&&Math.hypot(n.x-t.p.x,n.z-t.p.z)<e&&Math.abs(this.chestY(n)-t.p.y)<1.7&&(!n.sup||this.T>n.at+18))return n;return null}chestY(t){if(!t.sup)return t.y;let e=this.T-t.at;return e<0?999:Math.max(t.y,t.y+80-e*4.6)}openChest(t,e){t.op||(this.net.event(["c",t.i,e.id]),this.opened(t))}opened(t){if(t.op)return;t.op=!0;let e=t.y+.6,n=this.G.p;this.S.chest(t),n.burst(t.x,e,t.z,26,2.6,[16765562,16773828,16751178],{b:2.5,up:2.5,g:5,s:.1,life:.9});let i={x:Math.sin(t.r),z:Math.cos(t.r)};t.loot.forEach((r,o)=>{let a=(o-(t.loot.length-1)/2)*.75,c={x:t.x+i.x*1.25+i.z*a,y:t.y+.1,z:t.z+i.z*1.25-i.x*a};vo(c,.25,1),this.items.set("c"+t.i+":"+o,{...r,id:"c"+t.i+":"+o,x:c.x,y:Li(c.x,c.z,t.y+.6),z:c.z,t0:this.T,fx:t.x,fy:e,fz:t.z})})}pick(t,e,n){if(!this.items.has(e.id))return!1;let i=ie[e.k],r=()=>(this.items.delete(e.id),this.net.event(["l",e.id,t.id]),!0);if(e.k>=100)return t.ammo[e.k-100]>=240?!1:(t.ammo[e.k-100]+=e.n,t===this.me&&this.hud.got(`+${e.n} ${rd[e.k-100]} ammo`),r());if(i.k!=="g"){let a=t.slots.find(c=>c&&c.k===e.k&&c.n<i.st);if(a){let c=Math.min(i.st-a.n,e.n);if(a.n+=c,t===this.me&&this.hud.got(`+${c} ${i.n}`),c<e.n){let l=e.n-c;r(),this.dropItem(t,{...e,n:l},!0)}else r();return!0}}let o=t.slots.findIndex(a=>!a);if(o<0){if(!n)return!1;o=t.cur,this.dropItem(t,t.slots[o])}return t.slots[o]={k:e.k,r:e.r,n:e.n},(n&&i.k==="g"||!t.slots[t.cur]||i.k==="g"&&ie[t.slots[t.cur].k].k!=="g"&&t===this.me&&t.useT<=0)&&(t.cur=o,t.relT=0),t===this.me&&this.hud.got(i.n,e.r),r()}dropItem(t,e){let n="x"+t.id+this.drop++,i=+(t.p.x-Math.sin(t.yaw)*1.1).toFixed(1),r=+(t.p.z-Math.cos(t.yaw)*1.1).toFixed(1),o=[[e.k,e.r,e.n]],a=+t.p.y.toFixed(2);this.spawnDrop(n,i,a,r,o);let c=this.items.get(n+":0");c&&(c.no=t.id),this.net.event(["dp",n,i,a,r,o])}auto(t){let e=t.p;for(let n of this.items.values()){let i=n.x-e.x,r=n.z-e.z;if(i*i+r*r>2||Math.abs(n.y-e.y)>1.4||this.T-n.t0<.5||n.no===t.id)continue;if(n.k>=100){this.pick(t,n)&&t===this.me&&this.S.pick(0);continue}let o=ie[n.k];o.k!=="g"?t.slots.some(a=>!a||a.k===n.k&&a.n<o.st)&&this.pick(t,n)&&t===this.me&&this.S.pick(n.r):t.slots.some(a=>!a)&&!t.slots.some(a=>a&&a.k===n.k&&a.r>=n.r)&&this.pick(t,n)&&t===this.me&&this.S.pick(n.r)}}move(t,e,n){let i=t.p,r=t.v,o=-Math.sin(t.yaw),a=-Math.cos(t.yaw),c=o*e.z-a*e.x,l=a*e.z+o*e.x,d=Math.hypot(c,l);if(d>1&&(c/=d,l/=d),t.st==="ride"){let m=this.whalePos();i.x=m.x,i.y=m.y+3,i.z=m.z,r.x=r.y=r.z=0,(e.jump&&this.T>2.5||this.T>Pn-1.5)&&(t.st="fall",r.x=this.wh.dx*14,r.z=this.wh.dz*14,i.y-=5,r.y=-6,t.kite=0,t===this.me&&(this.S.kite(),this.hud.hint("Steer with your view. Press jump to open your kite.")));return}let u=pt(i.x,i.z);if(t.st==="fall"){let m=It(-t.pitch/1.2);r.y=re(r.y,-20-m*20,1.2,n);let y=13-m*5;r.x=re(r.x,c*y,1.8,n),r.z=re(r.z,l*y,1.8,n),t.kite+=n,(i.y-Math.max(u,0)<34||e.jump&&t.kite>.8)&&(t.st="glide",t.kite=0,t===this.me&&this.S.kite())}else if(t.st==="glide")t.kite+=n,r.y>1?r.y-=19*n:r.y=re(r.y,-6.2-It(-t.pitch)*3,3,n),r.x=re(r.x,c*15,2.2,n),r.z=re(r.z,l*15,2.2,n),e.jump&&t.kite>.5&&i.y-Math.max(u,0)>48&&(t.st="fall",t.kite=0);else{let m=t.slots[t.cur],y=e.sprint&&e.z>.2&&!t.crouch&&!t.ads&&t.useT<=0&&t.relT<=0,_=t.swim?3.6:y?7.3:t.crouch?2.7:t.ads?3:4.9;if(t.useT>0&&(_=2.3),t.relT>0&&(_=Math.min(_,5)),e.crouch&&!t.crouch&&y&&t.onG&&Math.hypot(r.x,r.z)>6&&!(t.slide>0)&&(t.slCd||0)<=0){t.slide=.75,t.slCd=1.6;let v=Math.hypot(r.x,r.z);r.x*=10.5/v,r.z*=10.5/v}if(t.slCd=(t.slCd||0)-n,t.slide>0)t.slide-=n,r.x=re(r.x,0,.9,n),r.z=re(r.z,0,.9,n),t.onG||(t.slide=0);else{t.crouch=!!e.crouch&&!t.swim;let v=t.onG?13:2.6;r.x=re(r.x,c*_,v,n),r.z=re(r.z,l*_,v,n)}e.jump&&(t.onG||t.coy>0)&&!t.swim&&(r.y=8.3,t.onG=!1,t.coy=0,t.slide=0,t.crouch=!1,t===this.me&&this.S.jump()),t.onG||(r.y-=21*n),t.coy=t.onG?.1:(t.coy||0)-n}let h=Math.max(1,Math.ceil(Math.hypot(r.x,r.y,r.z)*n/.3)),f=n/h,p=qc(t);t.bump=!1;for(let m=0;m<h;m++){let y=i.x,_=i.z;i.x+=r.x*f,i.z+=r.z*f;let v=pt(i.x,i.z),M=pt(y,_);if(t.onG&&v>M&&v>.2){let b=Math.hypot(i.x-y,i.z-_);b>1e-5&&(v-M)/b>1.35&&i.y<v+.3&&(i.x=y,i.z=_,r.x*=.5,r.z*=.5,t.bump=!0)}vo(i,.36,p)&&(t.bump=!0);let w=i.y;if(i.y+=r.y*f,r.y>0){let b=Lh(i.x,i.z,w+p-.1,.3);i.y+p>b&&(i.y=b-p,r.y=0)}let E=Li(i.x,i.z,Math.max(w,i.y)),A=Li.mat;i.y<=E+(t.onG&&r.y<=0?.42:.001)?(!t.onG&&r.y<-5&&(t.an&&(t.an.land=1),t===this.me&&(this.S.land(),this.shake=Math.max(this.shake||0,It(-r.y/60)*.4)),this.dust(i,5)),t.st!=="ground"&&this.landed(t),i.y=E,r.y=0,t.onG=!0,t.mat=A):t.onG=!1;let S=pt(i.x,i.z)<-1.15&&!A;S&&i.y<-1.1?(!t.swim&&r.y<-3&&this.splash(i),t.swim=!0,i.y=re(i.y,-1.15,8,f*3),r.y=0,t.onG=!0,t.st!=="ground"&&this.landed(t)):S||(t.swim=!1)}let x=265,g=Math.hypot(i.x,i.z);g>x&&(i.x*=x/g,i.z*=x/g);for(let m of xt.vents){let y=i.x-m.x,_=i.z-m.z;y*y+_*_<4.4&&i.y<m.y+3&&i.y>m.y-1&&t.st==="ground"&&this.T>(t.vt||0)&&(t.st="glide",t.kite=0,r.y=31,t.onG=!1,t.vt=this.T+1,t.slide=0,t.relT=0,t.useT=0,this.S.vent(i),this.G.p.burst(i.x,i.y+.5,i.z,18,4,[12124136,16777215],{up:9,b:1.2,s:.2,life:.8}))}if(t.onG&&t.st==="ground"&&!t.swim){let m=Math.hypot(r.x,r.z);if(t.foot+=m*n,t.foot>2.15){t.foot=0;let y=i.y<.05;this.S.foot(i,t.mat?1:y?2:0,t===this.me?.6:t.crouch?.4:1.5),y?this.splash(i,.3):m>6&&this.dust(i,2)}}else t.swim&&(t.foot+=n,t.foot>.4&&(t.foot=0,this.G.p.add(i.x,.03,i.z,0,0,0,.9,.3,1.3,16777215,{sh:2,add:0,a:.25})))}landed(t){t.st="ground",t.kite=0,t===this.me&&(this.S.land(),this.hud.hint(""))}dust(t,e){for(let n=0;n<e;n++)this.G.p.add(t.x+(Math.random()-.5)*.4,t.y+.08,t.z+(Math.random()-.5)*.4,(Math.random()-.5)*1.6,.5+Math.random()*.6,(Math.random()-.5)*1.6,.6,.12,.42,15258540,{add:0,a:.35,drag:2.5})}splash(t,e=1){for(let n=0;n<14*e;n++)this.G.p.add(t.x,.05,t.z,(Math.random()-.5)*4*e,(2+Math.random()*4)*Math.sqrt(e),(Math.random()-.5)*4*e,.6,.12,.05,15268863,{add:0,a:.8,g:12,sh:1})}timers(t,e){t.fireCd-=e,t.shootT-=e,t.hitT-=e,t.bloom=Math.max(0,t.bloom-e*.05),t.relT>0&&(t.relT-=e,t.relT<=0&&this.doneReload(t)),t.useT>0&&(t.useT-=e,t.useT<=0&&(t.useT=0,this.doneUse(t))),t.autoRel>0&&(t.autoRel-=e,t.autoRel<=0&&this.reload(t));let n=this.z;t.st==="ground"&&Math.hypot(t.p.x-n.x,t.p.z-n.z)>n.r?(t.stT=(t.stT||0)+e,t.stT>1&&(t.stT-=1,this.apply(t,n.d,null,-2))):t.stT=0}think(t,e){let n=t.ai,i=t.R,r=n.I??={x:0,z:0,jump:!1,sprint:!1,crouch:!1},o=t.p;if(r.jump=!1,t.st==="ride"){let f=this.whalePos(),p=n.drop.x-f.x,x=n.drop.z-f.z,g=p*this.wh.dx+x*this.wh.dz;return r.jump=this.T>3&&g<55+t.seed*.4,r}if(t.st!=="ground"){let f=n.drop.x-o.x,p=n.drop.z-o.z,x=Math.hypot(f,p);return t.yaw=uo(t.yaw,Math.atan2(-f,-p),3,e),r.z=x>4?1:.15,r.x=0,t.pitch=x<25?-1:-.35,t.kite>.6&&t.st==="glide"&&o.y-pt(o.x,o.z)<3&&pt(o.x,o.z)<-1&&(n.drop=this.zone().n),r}let a=this.z,c=t.slots.some(f=>f&&ie[f.k].k==="g"&&(f.n>0||t.ammo[ie[f.k].am]>0));if(n.think-=e,n.think<=0){n.think=.28+i()*.14,c||(n.poor+=.35,n.poor>22&&(t.slots[0]=this.mk(i.pick([0,1,2]),0),t.ammo[0]+=60,t.ammo[1]+=60,n.poor=0));let f=null,p=1e9,x=this.eye(t),g=[60,75,92][this.online?1:this.diff];for(let M of this.ents){if(M===t||!M.alive||M.st==="ride")continue;let w=M.p.x-o.x,E=M.p.z-o.z,A=Math.hypot(w,E);if(A>g||A>=p||Math.abs(fr(t.yaw,Math.atan2(-w,-E)))>1.25&&A>9&&n.last!==M||M.crouch&&A>22&&n.last!==M)continue;let b=M.p.y+1.1-x.y,C=Math.hypot(A,b);Hn(x.x,x.y,x.z,w/C,b/C,E/C,C-.5)<C-.6||(f=M,p=A)}if(f?(n.tg!==f&&(n.react=[.9,.55,.3][this.online?1:this.diff]+i()*.35,n.tg=f),n.seen=this.T,n.lx=f.p.x,n.lz=f.p.z):n.tg&&(this.T-n.seen>2.5||!n.tg.alive)&&(n.tg.alive&&i()<.5&&(n.path=[{x:n.lx,z:n.lz}]),n.tg=null,n.last=null),n.los=!!f,c&&t.relT<=0&&t.useT<=0){let M=-1,w=-1,E=n.tg?Math.hypot(n.tg.p.x-o.x,n.tg.p.z-o.z):30;t.slots.forEach((C,U)=>{if(!C||ie[C.k].k!=="g")return;let I=ie[C.k],P=(C.n>0?2:t.ammo[I.am]>0?1:0)*10+C.r+(I.pel?E<14?6:-6:I.scope?E>45?5:-4:C.k===2?3:C.k===1&&E<30?4:0);C.n<=0&&t.ammo[I.am]<=0&&(P=-5),P>w&&(w=P,M=U)});let A=!n.tg&&this.T-t.lastHurt>4,S=A&&t.slots.findIndex(C=>C&&(C.k===5&&t.hp<65||C.k===6&&t.sh<60));A&&S>=0&&S!==!1?t.cur!==S?t.cur=S:this.use(t):M>=0&&M!==t.cur&&(t.cur=M,t.relT=0);let b=t.slots[t.cur];b&&ie[b.k].k==="g"&&(b.n===0||A&&b.n<ie[b.k].mag*.5)&&this.reload(t)}if(Math.hypot(o.x-a.n.x,o.z-a.n.z)>a.n.r*.82&&(a.mv||a.left<26+Math.hypot(o.x-a.n.x,o.z-a.n.z)*.1)){if(!n.run||n.run!==a.i||!n.path.length){n.run=a.i;let M=i()*oe,w=a.n.r*.6*Math.sqrt(i());n.path=[{x:a.n.x+Math.cos(M)*w,z:a.n.z+Math.sin(M)*w}],n.goal=null}}else if(!n.path.length){n.goal=null;let M=this.botLoot(t,c);if(M)n.path=M;else{let w=i()*oe,E=i.r(15,55),A=o.x+Math.cos(w)*E,S=o.z+Math.sin(w)*E;Math.hypot(A-a.n.x,S-a.n.z)>a.n.r*.8&&(A=Zt(A,a.n.x,.6),S=Zt(S,a.n.z,.6)),pt(A,S)>.6&&(n.path=[{x:A,z:S}])}}let _=this.nearChest(t);_&&!n.tg&&this.openChest(_,t);let v=this.nearItem(t,1.8);if(v&&!n.tg&&!v.b)if(ie[v.k].k==="g"){let w=t.slots.findIndex(A=>A&&ie[A.k].k==="g"&&A.k===v.k),E=t.slots.some(A=>!A);if(w>=0?t.slots[w].r<v.r:E||v.r>=2)if(w>=0){let A=t.cur;t.cur=w,this.pick(t,v,!0),t.cur=Math.min(A,4)}else if(E)this.pick(t,v);else{let A=t.slots.reduce((S,b,C)=>b&&ie[b.k].k==="g"&&b.r<(t.slots[S]?.r??9)&&ie[t.slots[S].k].k==="g"?C:S,0);t.slots[A].r<v.r&&(t.cur=A,this.pick(t,v,!0))}}else t.slots.some(w=>!w)&&this.pick(t,v);t.slots.length&&this.auto(t)}let l=0,d=0,u=0;r.sprint=!1,r.crouch=!1;let h=n.tg;if(n.path.length){let f=n.path[0],p=f.x-o.x,x=f.z-o.z,g=Math.hypot(p,x);g<(f.t||1)?(n.path.shift(),n.stuck=0):(l=p/g,d=x/g,u=1)}if(h&&c){let f=h.p.x-o.x,p=h.p.z-o.z,x=Math.hypot(f,p),g=t.slots[t.cur],m=g&&ie[g.k];n.strT-=e,n.strT<=0&&(n.strT=.5+i()*1.1,n.str=i()<.5?-1:1,i()<.16*n.skill&&x<30&&(r.jump=!0));let y=m?.pel?5:m?.scope?55:m?.k==="g"?18:15,_=x>y*1.35?.9:x<y*.55?-.7:0,v=f/(x||1),M=p/(x||1);n.run===a.i&&n.path.length&&Math.hypot(o.x-a.n.x,o.z-a.n.z)>a.n.r||(l=v*_-M*n.str*.8,d=M*_+v*n.str*.8,u=1),n.react-=e;let E=.075/(n.skill*[.6,1,1.6][this.online?1:this.diff])*(1+Math.hypot(h.v.x,h.v.z)*.05)*(x<12?1.1:1);n.wob=(n.wob||0)+e*(1.5+n.skill);let A=Math.sin(n.wob*1.9+t.seed)*E+Math.sin(n.wob*4.3)*E*.35,S=Math.sin(n.wob*2.6+t.seed*2)*E*.5,b=Math.atan2(-f,-p)+A,C=Math.atan2(h.p.y+(h.crouch?.7:1.12)-(o.y+qc(t)-.2),x)+S;if(t.yaw=uo(t.yaw,b,7*n.skill+3,e),t.pitch=re(t.pitch,C,9,e),t.ads=x>22&&!!m&&m.k==="g",n.los&&n.react<=0&&m){if(n.burst-=e,n.burst<-(.35+i()*.5)&&(n.burst=.5+i()*.7*n.skill),Math.abs(fr(t.yaw,b))<.14&&n.burst>0&&m.k==="g"&&this.canFire(t)&&!(m.pel&&x>22)&&t.useT<=0){let U=Math.cos(t.pitch);this.fire(t,{x:-Math.sin(t.yaw)*U,y:Math.sin(t.pitch),z:-Math.cos(t.yaw)*U},1.15),m.scope&&(n.burst=-.2)}if(x>9&&x<24&&i()<.002*n.skill){let U=t.slots.findIndex(I=>I&&I.k===7);if(U>=0&&t.relT<=0){let I=t.cur;t.cur=U,this.use(t),t.slots[I]&&(t.cur=I)}}}}else if(t.ads=!1,u){let f=Math.atan2(-l,-d);t.yaw=uo(t.yaw,f,6,e),t.pitch=re(t.pitch,0,3,e),r.sprint=n.path.length&&Math.hypot(n.path[0].x-o.x,n.path[0].z-o.z)>6}else t.useT<=0&&(t.yaw+=Math.sin(this.T*.8+t.seed)*e*.8);if(u&&t.useT<=0){if(n.pr=(n.pr||0)-e,n.pr<=0){n.pr=.14+i()*.06;let _=(M,w,E)=>pt(o.x+M*E,o.z+w*E)<-.9&&!t.swim?!1:Hn(o.x,o.y+.75,o.z,M,0,w,E,!0)>=E-.01;n.off=0;let v=Math.min(2.4,n.path[0]&&!h?Math.hypot(n.path[0].x-o.x,n.path[0].z-o.z):2.4);if(_(l,d,v))i()<.1&&(n.side=0);else{n.side=n.side||(i()<.5?1:-1);for(let M of[.5,-.5,.95,-.95,1.5,-1.5,2.2,-2.2]){let w=M*n.side,E=Math.cos(w),A=Math.sin(w);if(_(l*E-d*A,l*A+d*E,2)){n.off=w;break}}}}let f=Math.cos(n.off||0),p=Math.sin(n.off||0),x=l*f-d*p,g=l*p+d*f,m=-Math.sin(t.yaw),y=-Math.cos(t.yaw);if(r.z=x*m+g*y,r.x=-x*y+g*m,n.px??=o.x,n.pz??=o.z,n.stk=(n.stk||0)+e,n.stk>.7){if(Math.hypot(o.x-n.px,o.z-n.pz)<.5){if(n.stuck++,(n.stuck===1||n.stuck===2)&&(r.jump=!0),n.stuck>2){n.path=[],n.goal&&(n.goal.bad=(n.goal.bad||0)+1);let _=i()*oe;n.path=[{x:o.x+Math.cos(_)*5,z:o.z+Math.sin(_)*5}],n.stuck=0}}else n.stuck=0;n.px=o.x,n.pz=o.z,n.stk=0}}else r.x=r.z=0;return r}botLoot(t,e){let n=t.p,i=this.z,r=null,o=e?34:75,a=e&&t.slots.filter(Boolean).length>=4;for(let h of this.chests){if(h.op||h.sup&&this.T<h.at+18||h.bad>1||Math.abs(h.y-n.y)>2.2+Math.hypot(h.x-n.x,h.z-n.z)*.3||Math.hypot(h.x-i.n.x,h.z-i.n.z)>Math.max(i.n.r,i.r*.8)||h.y-pt(h.x,h.z)>1)continue;let f=Math.hypot(h.x-n.x,h.z-n.z)*.75;f<o&&(o=f,r=h)}if(!a)for(let h of this.items.values()){if(h.bad>1||h.k>=100||h.y-pt(h.x,h.z)>1.4)continue;let f=ie[h.k].k==="g";if(e&&f&&h.r<2)continue;let p=Math.hypot(h.x-n.x,h.z-n.z)*(f&&!e?.6:1);p<o&&(o=p,r=h)}if(!r)return null;t.ai.goal=r;let c={x:r.x,z:r.z,t:r.loot?1.7:.7};r.loot&&!r.sup&&(c.x+=Math.sin(r.r)*1.1,c.z+=Math.cos(r.r)*1.1,c.t=.9);let l=xt.loot.find(h=>h.via&&Math.hypot(h.x-r.x,h.z-r.z)<5)||xt.chests.find(h=>h.via&&Math.hypot(h.x-r.x,h.z-r.z)<1),d=xt.loot.find(h=>h.via&&Math.hypot(h.x-n.x,h.z-n.z)<4.5),u=[];return d&&(!l||Math.hypot(d.via[0].x-l.via[0].x,d.via[0].z-l.via[0].z)>.5)&&u.push({...d.via[1],t:.7},{...d.via[0],t:.8}),l&&!(d&&u.length===0)&&u.push({...l.via[0],t:.8},{...l.via[1],t:.7}),u.push(c),u}enc(t){let e=t.item,n=["ride","fall","glide","ground"].indexOf(t.st)|(t.onG?4:0)|(t.crouch?8:0)|(t.ads?16:0)|(t.slide>0?32:0)|(t.swim?64:0)|(t.relT>0?128:0)|(t.useT>0?256:0)|(t.alive?512:0)|(t.emote>0?1024:0)|(t.shootT>0?2048:0);return[t.p.x*20,t.p.y*20,t.p.z*20,t.v.x*10,t.v.y*10,t.v.z*10,t.yaw*100,t.pitch*100,t.hp,t.sh,n,e?e.k:-1,e&&e.r||0,t.kills].map(i=>Math.round(i)).join(",")}dec(t,e){let n=e.split(",").map(Number);if(n.length<14||n.some(a=>!Number.isFinite(a)))return;let i=n[10],r=n[11],o=!t.net;return t.net={x:It(n[0]/20,-400,400),y:It(n[1]/20,-20,300),z:It(n[2]/20,-400,400),vx:It(n[3]/10,-60,60),vy:It(n[4]/10,-60,60),vz:It(n[5]/10,-60,60),yaw:n[6]/100,pitch:It(n[7]/100,-1.5,1.5),t:performance.now(),item:ie[r]?{k:r,r:It(n[12]|0,0,4),n:1}:null},t.hp=It(n[8],0,100),t.sh=It(n[9],0,100),t.st=["ride","fall","glide","ground"][i&3],t.onG=!!(i&4),t.crouch=!!(i&8),t.ads=!!(i&16),t.slide=i&32?1:0,t.swim=!!(i&64),t.relT=i&128?.5:0,t.useT=i&256?1:0,t.emote=i&1024?1:0,i&2048&&(t.shootT=.2),t.kills=Math.max(t.kills,n[13]|0),o&&(t.p.x=t.net.x,t.p.y=t.net.y,t.p.z=t.net.z),!!(i&512)}sync(t){let e=this.net;if(!(!this.isOnline||!e.room)){this.sortHost();for(let n of e.others()){let i=n.presence;if(i.m!==this.id||i.ph!=="game")continue;let r=this.byId.get(n.peer);if(!r){if(this.T>6)continue;if(r=new bo(n.peer,String(i.n||"Drifter").slice(0,16),ln(i.o,0,In.length-1)|0),r.human=!0,r.remote=!0,this.add(r),this.host){let o=this.ents.filter(a=>a.bot).pop();o&&this.T<3&&(this.ents.splice(this.ents.indexOf(o),1),this.byId.delete(o.id))}}if(typeof i.s=="string"&&i.s!==r.ls&&r.alive&&(r.ls=i.s,this.dec(r,i.s)),n.peer===this.hostId&&typeof i.b=="string"&&i.b!==this.lb){this.lb=i.b;let o=new Set;for(let a of i.b.split("|")){let c=a.indexOf(":"),l=+a.slice(0,c);if(!(l>=0&&l<Oh))continue;let d=this.byId.get("b"+l);d||(d=this.mkBot(l)),o.add(d.id),d.remote=!0,d.alive&&this.dec(d,a.slice(c+1))===!1&&this.T>4&&this.killed(d,null,-1)}}if(Number.isFinite(i.t)&&n.peer===this.hostId){let o=i.t+.08-this.T;Math.abs(o)>.35&&(this.T+=o*Math.min(1,t*1.5))}for(let o of e.read(n))this.recv(o,n)}e.pump({m:this.id,ph:"game",t:+this.T.toFixed(2),s:this.enc(this.me),b:this.host?this.ents.filter(n=>n.bot&&(n.alive||this.T-(n.dT??=this.T)<3)).map(n=>n.k+":"+this.enc(n)).join("|"):null,hid:document.hidden?1:null})}}recv(t,e){let n=i=>this.byId.get(String(i));switch(t[0]){case"s":{let i=n(t[1]),r=ln(t[2],0,4)|0;if(!i||this.owns(i))return;i.shootT=.45,i.an&&(i.an.rec=1);let o={x:ln(t[3],-600,600),y:ln(t[4],-50,500),z:ln(t[5],-600,600)},a=ie[r].pel?6:1;for(let c=0;c<a;c++){let l=c?1.2:0;this.shotFx(i,{x:o.x+(Math.random()-.5)*l,y:o.y+(Math.random()-.5)*l,z:o.z+(Math.random()-.5)*l},r,c===0,{x:0,y:1,z:0},null,1)}this.S.shot(r,i.p);break}case"h":{let i=n(t[1]);i&&this.owns(i)&&this.apply(i,ln(t[2],0,260),n(t[3]),ln(t[5],-2,7)|0,!!t[4]);break}case"k":{let i=n(t[1]);i&&i!==this.me&&this.killed(i,n(t[2]),ln(t[3],-2,7)|0);break}case"l":this.items.delete(t[1]);break;case"c":{let i=this.chests.find(r=>r.i===t[1]);i&&this.opened(i);break}case"dp":Array.isArray(t[5])&&!this.items.has(t[1]+":0")&&this.spawnDrop(String(t[1]).slice(0,40),ln(t[2],-300,300),ln(t[3],-20,120),ln(t[4],-300,300),t[5].filter(Array.isArray));break;case"g":{let i=n(t[1]);if(i){let r=t.slice(2,8).map(o=>ln(o,-400,400));this.nades.push({p:{x:r[0],y:r[1],z:r[2]},v:{x:r[3],y:r[4],z:r[5]},t:1.8,by:i,own:!1})}}}}update(t,e){this.T+=t;let n=this.me;this.z=this.zone(),this.sync(t);let i=this.z.i*2+(this.z.mv?1:0)+(this.T<Pn?-1:0);i!==this.phase&&(this.phase=i,this.T>=Pn&&this.z.i<5&&(this.z.mv?(this.hud.banner("The dusk is moving",this.z.i>2?"Run for the light":"Get inside the circle"),this.S.alarm()):this.z.i>0&&this.hud.banner("Safe for now",`The dusk moves again in ${Math.ceil(this.z.left)} seconds`)));for(let r of this.sup)this.T>r.at&&!r.said&&(r.said=!0,this.T<r.at+5&&this.hud.banner("Supply kite inbound","Legendary loot, marked on your map"));for(let r of this.ents)if(r.alive)if(this.owns(r)){let o=r===n?e:this.think(r,t);this.move(r,o,t),r.alive&&this.timers(r,t),r.emote>0&&(r.emote-=t)}else{let o=r.net;if(o){let a=Math.min(.25,(performance.now()-o.t)/1e3);if(r.p.x=re(r.p.x,o.x+o.vx*a,15,t),r.p.y=re(r.p.y,o.y+o.vy*a,15,t),r.p.z=re(r.p.z,o.z+o.vz*a,15,t),r.v.x=o.vx,r.v.y=o.vy,r.v.z=o.vz,r.yaw=uo(r.yaw,o.yaw,18,t),r.pitch=re(r.pitch,o.pitch,18,t),Math.hypot(r.p.x-o.x,r.p.z-o.z)>12&&(r.p.x=o.x,r.p.y=o.y,r.p.z=o.z),r.st==="ride"){let c=this.whalePos();r.p={x:c.x,y:c.y+3,z:c.z}}r.onG&&r.st==="ground"&&(r.foot+=Math.hypot(o.vx,o.vz)*t,r.foot>2.15&&(r.foot=0,this.S.foot(r.p,0,1.4)))}r.shootT-=t,r.hitT-=t}for(let r=this.nades.length-1;r>=0;r--){let o=this.nades[r];o.t-=t;let a=3,c=t/a;for(let l=0;l<a;l++){o.v.y-=17*c;let d=Math.hypot(o.v.x,o.v.y,o.v.z);if(d>.4&&Hn(o.p.x,o.p.y,o.p.z,o.v.x/d,o.v.y/d,o.v.z/d,d*c+.14)<d*c+.13){let f=o.v.x*ye.x+o.v.y*ye.y+o.v.z*ye.z;o.v.x=(o.v.x-1.45*f*ye.x)*.7,o.v.y=(o.v.y-1.45*f*ye.y)*.7,o.v.z=(o.v.z-1.45*f*ye.z)*.7;continue}o.p.x+=o.v.x*c,o.p.y+=o.v.y*c,o.p.z+=o.v.z*c;let u=pt(o.p.x,o.p.z)+.12;o.p.y<u&&(o.p.y=u,o.v.y=Math.abs(o.v.y)*.3,o.v.x*=.8,o.v.z*=.8)}this.G.p.add(o.p.x,o.p.y,o.p.z,0,.3,0,.3,.16,.03,16756810,{b:2}),o.t<=0&&(this.nades.splice(r,1),this.boom(o))}n.alive&&n.st==="ground"&&(this.at=(this.at||0)-t,this.at<=0&&(this.at=.12,this.auto(n)));for(let r of this.chests)r.op&&r.open<1&&(r.open=Math.min(1,r.open+t*4));if(this.spect&&(this.spectT+=t,!this.focus.alive&&this.focusT===void 0&&(this.focusT=1.4),this.focusT!==void 0&&(this.focusT-=t,this.focusT<=0&&(this.focusT=void 0,this.focus=this.next&&this.next.alive?this.next:this.ents.find(r=>r.alive)||this.focus,this.hud.watch(this.focus)))),!this.over&&this.T>5){let r=this.ents.filter(o=>o.alive);if(r.length<=1&&(this.host||this.lb||!this.isOnline)){this.over=!0,this.overT=0;let o=r[0];o===n&&(this.place=1,this.S.win(),n.emote=99,n.ads=!1),this.hud.finish(o,o===n)}}if(this.over){this.overT+=t;let r=this.ents.find(o=>o.alive);if(r&&Math.random()<t*22){let o=Math.random()*oe;this.G.p.add(r.p.x+Math.cos(o)*3,r.p.y+5+Math.random()*2,r.p.z+Math.sin(o)*3,0,-1.2,0,3.4,.1,.1,[16761419,16739146,2865320,16167878][Math.random()*4|0],{add:0,sh:3,rv:3})}r&&r!==n&&this.owns(r)&&(r.emote=2)}}cycle(t){let e=this.ents.filter(i=>i.alive);if(!e.length)return;let n=e.indexOf(this.focus);this.focus=e[(n+t+e.length)%e.length],this.focusT=void 0,this.hud.watch(this.focus)}draw(t,e,n){let i=this.C,r=n.position.x,o=n.position.z;for(let c of this.ents){if(!c.alive||c.st==="ride"||c.hide)continue;let l=Math.hypot(c.p.x-r,c.p.z-o);i.draw(c,t,e)}let a=0;for(let c of this.items.values()){if(Math.hypot(c.x-r,c.z-o)>75)continue;let d=this.itemPos(c);if(c.k>=100){i.am.count<190&&i.ammo(c.k-100,d.x,d.y+.22,d.z,e*.7+d.x);continue}if(++a>240)break;i.item(c.k,d.x,d.y+.62+Math.sin(e*2.2+c.x)*.07,d.z,e*1.1+c.x,c.k<5?1.15:1.25,c.r),i.beam(d.x,d.y,d.z,c.r>2?3.4:1.5+c.r*.3,Gn[c.r],1+c.r*.12)}for(let c of this.chests){let l=this.chestY(c);if(l>500)continue;let d=Math.hypot(c.x-r,c.z-o);if(c.sup)c.op||i.beam(c.x,l,c.z,60,5752831,3);else if(d>110)continue;i.chest(c.x,l,c.z,c.r,c.open),c.sup&&l>c.y+.1&&(i.e.set(0,c.r,0),i.q.setFromEuler(i.e),i.M.compose(i.tmp.set(c.x,l+2.1,c.z),i.q,i._s.set(1.2,1.2,1.2)),i.put(i.m.kite,i.M,3119824)),!c.op&&d<40&&Math.random()<t*3&&this.G.p.add(c.x+(Math.random()-.5)*.9,l+.5,c.z+(Math.random()-.5)*.6,0,.6,0,1.2,.05,.01,16767370,{b:2.4})}for(let c of this.nades)i.e.set(e*9,e*7,0),i.q.setFromEuler(i.e),i.M.compose(i.tmp.set(c.p.x,c.p.y,c.p.z),i.q,i.one),i.put(i.guns[7],i.M,Gn[2])}};Ps();Ci();var yt=s=>document.querySelector(s),So=s=>"#"+s.toString(16).padStart(6,"0"),Zc=class{constructor(t){this.G=t,this.dms=[],this.dds=[],this.el={};for(let e of["x","hm","pr","bar","ban","el","feed","got","hint","vit","sl","amo","scope","spec","map","end","comp"])this.el[e]=yt("#"+e);this.xi=[...yt("#x").querySelectorAll("i")],this.mm=yt("#mm canvas").getContext("2d"),this.cc=yt("#comp").getContext("2d"),this.bm=yt("#map canvas").getContext("2d"),this.zt=yt("#zt b"),this.al=yt("#al b"),this.kl=yt("#kl2 b"),yt("#sl").innerHTML=[0,1,2,3,4].map(e=>`<button aria-label="Slot ${e+1}"><s>${e+1}</s><img alt="" hidden><em></em><u></u></button>`).join(""),this.sl=[...yt("#sl").children],this.key="",this.hmT=0}init(t,e){this.map=t,this.icons=e}reset(){yt("#feed").textContent="",yt("#got").textContent="",this.hint(""),this.el.end.hidden=this.el.spec.hidden=this.el.map.hidden=!0,this.el.ban.style.opacity=0,this.el.el.style.opacity=0,this.dms.forEach(t=>t.e.remove()),this.dms=[],this.dds.forEach(t=>t.e.remove()),this.dds=[],this.key=""}nm(t){return`<b>${Ah(t.name)}</b>`}feed(t,e,n){let i=document.createElement("div");n?i.innerHTML=t:i.textContent=t,e&&(i.className="me");let r=this.el.feed;for(r.append(i);r.children.length>5;)r.firstChild.remove();setTimeout(()=>i.style.opacity=0,5500),setTimeout(()=>i.remove(),6100)}kill(t,e,n){let i=this.g.me;this.feed(t?`${this.nm(t)} ${n} ${this.nm(e)}`:`${this.nm(e)} ${n==="was lost to the dusk"?n:"fell"}`,t===i||e===i,!0)}elim(t,e){let n=this.el.el;n.innerHTML=`You took out <b>${Ah(t)}</b>`,this.elT=2.6}banner(t,e){this.el.ban.children[0].textContent=t,this.el.ban.children[1].textContent=e,this.bnT=4.2}note(t){this.got(t)}got(t,e){let n=document.createElement("div");n.textContent=t,e!==void 0&&(n.style.color=So(Gn[e]));let i=this.el.got;for(i.append(n);i.children.length>4;)i.firstChild.remove();setTimeout(()=>n.remove(),1800)}hint(t){this.ht!==t&&(this.ht=t,this.el.hint.textContent=t)}mark(t){this.hmT=.22,this.el.hm.className=t?"h":""}dmg(t,e,n,i){let r=this.dms.find(o=>o.t===t&&o.a<.35);if(r)r.n+=e,r.h||=n,r.a=0;else{let o=document.createElement("div");o.className="dm sh",yt("#hud").append(o),r={t,n:e,h:n,e:o,a:0,r:(Math.random()-.5)*.5,p:{...t.p}},this.dms.push(r)}r.e.textContent=r.n,r.e.style.color=r.h?"#ffc145":i?"#8fe0ff":"#fff"}dir(t){let e=document.createElement("div");e.className="dd",yt("#hud").append(e),this.dds.push({e,a:t,t:1}),this.dds.length>4&&this.dds.shift().e.remove()}dead(t,e){this.endInfo={by:t,place:e},this.deadT=1.6}showEnd(t,e){let n=this.g,i=n.me,r=n.place;yt("#et").textContent=t?"Last one lit":`Placed ${r}${r%10===1&&r!==11?"st":r%10===2&&r!==12?"nd":r%10===3&&r!==13?"rd":"th"}`,yt("#ep").textContent=t?"You held the light. The island is yours.":e?`${e.name} held the light to the end.`:this.endInfo?.by?`${this.endInfo.by.name} got you with ${Math.max(1,Math.round(this.endInfo.by.hp))} health left.`:"The dusk took you.";let o=i.tEnd??n.T,a=Math.floor(o/60);yt("#es").innerHTML=[[i.kills,i.kills===1?"knockout":"knockouts"],[i.dmg,"damage dealt"],[`${a}:${String(Math.floor(o%60)).padStart(2,"0")}`,"survived"]].map(([c,l])=>`<div><b>${c}</b><span>${l}</span></div>`).join(""),yt("#ew").hidden=t||!!e,this.el.end.hidden=!1,this.el.spec.hidden=!0,this.onEnd?.(t)}finish(t,e){this.finT=e?2.4:1.8,this.fin={w:t,me:e},e&&this.banner("Last one lit","Take a bow")}watch(t){t&&(yt("#sn").textContent=t.name)}mapOn(t){this.el.map.hidden=!t,this.mt=0}drawMap(t,e,n,i,r,o){let a=this.g,c=e/r,l=x=>(x-n)*c+e/2,d=x=>(x-i)*c+e/2;t.fillStyle="#24708a",t.fillRect(0,0,e,e);let u=this.map;t.imageSmoothingEnabled=!0,t.drawImage(u,l(-Be),d(-Be),Te*c,Te*c);let h=a.z;if(!h)return;if(a.T>22)t.save(),t.beginPath(),t.rect(0,0,e,e),t.arc(l(h.x),d(h.z),Math.max(0,h.r*c),0,oe,!0),t.fillStyle="rgba(74,28,110,.52)",t.fill("evenodd"),t.restore(),t.lineWidth=o?5:4,t.strokeStyle="#e08bff",t.beginPath(),t.arc(l(h.x),d(h.z),Math.max(0,h.r*c),0,oe),t.stroke(),t.strokeStyle="#fff",t.lineWidth=o?4:3,t.beginPath(),t.arc(l(h.n.x),d(h.n.z),Math.max(0,h.n.r*c),0,oe),t.stroke();else{let x=a.whalePos(0),g=a.whalePos(30),m=a.whalePos();t.setLineDash([14,10]),t.lineWidth=5,t.strokeStyle="#fff1d8",t.beginPath(),t.moveTo(l(x.x),d(x.z)),t.lineTo(l(g.x),d(g.z)),t.stroke(),t.setLineDash([]),t.fillStyle="#3f6d94",t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.arc(l(m.x),d(m.z),o?15:11,0,oe),t.fill(),t.stroke()}for(let x of a.sup)if(a.T>x.at&&!x.op){t.fillStyle="#57c7ff",t.strokeStyle="#fff",t.lineWidth=3;let g=l(x.x),m=d(x.z),y=o?12:9;t.beginPath(),t.moveTo(g,m-y),t.lineTo(g+y,m),t.lineTo(g,m+y),t.lineTo(g-y,m),t.closePath(),t.fill(),t.stroke()}if(o){t.textAlign="center",t.font='900 36px "Londrina Solid",Impact,sans-serif',t.lineWidth=7,t.lineJoin="round";for(let x of Pi){let g=l(x.x),m=d(x.z)-(x.n==="Old Quarter"?0:36);t.strokeStyle="rgba(42,26,58,.85)",t.strokeText(x.n,g,m),t.fillStyle="#fff1d8",t.fillText(x.n,g,m)}}let f=a.focus,p=o?17:15;t.save(),t.translate(l(f.p.x),d(f.p.z)),t.rotate(-f.yaw),t.beginPath(),t.moveTo(0,-p),t.lineTo(p*.75,p*.8),t.lineTo(0,p*.35),t.lineTo(-p*.75,p*.8),t.closePath(),t.fillStyle="#ffc145",t.strokeStyle="#2a1a3a",t.lineWidth=4,t.stroke(),t.fill(),t.restore()}compass(t){let e=this.cc,n=760;e.clearRect(0,0,n,88),e.textAlign="center";for(let i=0;i<360;i+=15){let r=fr(t,-i*Math.PI/180)*-1,o=n/2+r*330;if(o<20||o>n-20)continue;let a=1-Math.abs(o-n/2)/(n/2);e.globalAlpha=It(a*1.7);let c={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"}[i];e.lineWidth=6,e.strokeStyle="rgba(42,26,58,.7)",e.fillStyle="#fff1d8",c?(e.font=`900 ${c.length<2?42:30}px "Londrina Solid",Impact,sans-serif`,e.strokeText(c,o,46),e.fillText(c,o,46)):(e.fillStyle="#fff1d8",e.fillRect(o-2,22,4,20))}e.globalAlpha=1,e.fillStyle="#ffc145",e.beginPath(),e.moveTo(n/2-9,78),e.lineTo(n/2+9,78),e.lineTo(n/2,62),e.fill()}tick(t,e,n){let i=this.g,r=i.focus,o=r===i.me||!r.remote,a=this.el;this.fr=(this.fr||0)+1,this.fr%2===0&&(this.drawMap(this.mm,392,r.p.x,r.p.z,r.st==="ground"?150:260,!1),yt("#comp").offsetWidth&&this.compass(n)),!a.map.hidden&&this.fr%4===0&&this.drawMap(this.bm,1280,0,0,Te*.92,!0);let c=i.z,d=i.T<30?"0:"+String(Math.max(0,Math.ceil(30-i.T))).padStart(2,"0"):c.i>=5?"Now":`${Math.floor(Math.ceil(c.left)/60)}:${String(Math.ceil(c.left)%60).padStart(2,"0")}`;this.zt.textContent!==d&&(this.zt.textContent=d),yt("#zt").className=c.mv?"y":"",this.al.textContent=i.alive(),this.kl.textContent=i.me.kills;let u=a.vit.children;for(let[M,w,E]of[[u[0],r.sh],[u[1],r.hp]]){let A=`scaleX(${It(w/100)})`;M._s!==A&&(M._s=A,M.children[0].style.transform=A,M.children[1].style.transform=A,M.children[2].textContent=Math.ceil(w))}u[1].className=r.hp<30?"lo":"";let h=r.item,f=h&&ie[h.k],p=o?JSON.stringify([r.slots,r.cur,r.ammo]):"r"+h?.k+h?.r;p!==this.key&&(this.key=p,this.sl.forEach((M,w)=>{let E=o?r.slots[w]:w===0?h:null,[,A,S,b]=M.children;M.className=o?w===r.cur?"y":"":E?"y":"",E?(A.hidden=!1,A.dataset.k!=E.k&&(A.dataset.k=E.k,A.src=this.icons[E.k]),b.style.background=So(Gn[E.r]),M.style.background=`linear-gradient(rgba(38,22,54,.72),${So(Gn[E.r])}88)`,S.textContent=o?E.n:""):(A.hidden=!0,A.dataset.k="",b.style.background="none",M.style.background="",S.textContent="")}),a.amo.innerHTML=!o||!f?"":f.k==="g"?`${h.n}<small>${r.ammo[f.am]}</small><span style="color:${So(Gn[h.r])}">${zh[h.r]} ${f.n}</span>`:`${h.n}<span>${f.n}. ${f.d}</span>`);let x=i.me,g=x.alive&&r===x,m=x.st==="ground"&&!i.over,y=g&&x.scoped;if(a.x.hidden=!g||!m||y||!a.end.hidden,a.scope.hidden=!y,g){let M=x.item&&ie[x.item.k],w=M?.k==="g",E=w?(M.spr*(x.ads?.35:1)+M.mv*It(Math.hypot(x.v.x,x.v.z)/6)*(x.ads?.4:1)+x.bloom+(x.onG?0:.03))*(M.scope&&!x.ads?14:1)*(innerHeight/(2*Math.tan(e.fov*Math.PI/360))):0,A=Math.min(120,5+E);this.cr=this.cr===void 0?A:this.cr+(A-this.cr)*.4;let S=this.cr;this.xi.forEach((b,C)=>{b.hidden=!w,b.style.transform=[`translateY(${-S-10}px)`,`translateY(${S}px)`,`translateX(${-S-10}px)`,`translateX(${S}px)`][C]})}this.hmT-=t,a.hm.style.opacity=this.hmT>0?1:0,a.hm.style.transform=`scale(${1+Math.max(0,this.hmT)*2.2})`;let _="";if(g&&m&&x.useT<=0){let M=i.nearChest(x),w=!M&&i.nearItem(x);if(M)_=`<kbd>E</kbd><b>Open ${M.sup?"supply kite":"chest"}</b>`;else if(w){let E=ie[w.k],A=x.slots.every(Boolean);_=`<kbd>E</kbd><div><b style="color:${So(Gn[w.r])}">${E.n}</b><small>${E.k==="g"?zh[w.r]+" "+E.cls.toLowerCase():E.d}${A&&E.k==="g"?", swaps with held":""}</small></div>`}}_!==this.ps&&(this.ps=_,a.pr.innerHTML=_,a.pr.hidden=!_);let v=g&&(x.useT>0?1-x.useT/f.use:x.relT>0&&f?.k==="g"?1-x.relT/(f.rel*(1-.04*h.r)):-1);a.bar.hidden=!(v>=0&&v!==!1),v>=0&&(a.bar.firstChild.style.transform=`scaleX(${It(v)})`),this.bnT>0&&(this.bnT-=t,a.ban.style.opacity=this.bnT>.4?1:0),this.elT>0&&(this.elT-=t,a.el.style.opacity=It(this.elT*2),a.el.style.transform=`scale(${1+Math.max(0,this.elT-2.35)*1.2})`);for(let M=this.dms.length-1;M>=0;M--){let w=this.dms[M];if(w.a+=t,w.t.alive&&(w.p={...w.t.p}),w.a>1){w.e.remove(),this.dms.splice(M,1);continue}let E=this.v3.set(w.p.x+w.r,w.p.y+2.05+w.a*.7,w.p.z).project(e);if(E.z>1)w.e.style.opacity=0;else{let A=1+Math.max(0,.15-w.a)*4;w.e.style.opacity=It((1-w.a)*3),w.e.style.transform=`translate(${(E.x*.5+.5)*innerWidth}px,${(-E.y*.5+.5)*innerHeight}px) translate(-50%,-50%) scale(${A*(w.h?1.2:1)})`}}for(let M=this.dds.length-1;M>=0;M--){let w=this.dds[M];if(w.t-=t*.9,w.t<=0){w.e.remove(),this.dds.splice(M,1);continue}w.e.style.opacity=w.t,w.e.style.transform=`rotate(${n-w.a+Math.PI}rad)`}if(this.deadT>0&&!i.over&&(this.deadT-=t,this.deadT<=0&&(document.exitPointerLock?.(),this.showEnd(!1))),this.fin&&(this.finT-=t,this.finT<=0)){let{w:M,me:w}=this.fin;this.fin=null,this.deadT=0,document.exitPointerLock?.(),this.showEnd(w,M)}}};Ps();Ci();var fd="lastlight.v1",Ht={sens:1,vol:.7,mus:.5,q:0,inv:0,diff:1,outfit:0,name:"",wins:0,games:0,kos:0,best:0};try{Object.assign(Ht,JSON.parse(localStorage.getItem(fd)||"{}"))}catch{}var Ao=()=>{try{localStorage.setItem(fd,JSON.stringify(Ht))}catch{}};Ht.name||(Ht.name=["Amber","Copper","Velvet","Salty","Lucky","Misty"][Math.random()*6|0]+" "+["Finch","Otter","Moth","Badger","Heron","Fox"][Math.random()*6|0]);var xn=matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches;xn&&document.body.classList.add("tc");var Qc=yt("#c"),kt;try{kt=new Hc(Qc)}catch(s){throw yt("#lt").textContent="This browser could not start 3D graphics. Try turning on hardware acceleration, or another browser.",s}var Ee=new Wc,Xe=new Xc,hn=new Zc(kt);hn.v3=new B;Ee.vol=Ht.vol;Ee.mus=Ht.mus;var Ze={},Fe={x:0,z:0,jump:!1,sprint:!1,crouch:!1},Ki,To,gt,Ke="menu",Ln=null,Wn=!1,fi=!1,ji=!1,bn=0,Ro=0,Qe=!1,Qi=!1,tl=xn?1:2,$c=[],dd=innerWidth/2,w_=innerHeight/2,Eo=0,T_=matchMedia("(prefers-reduced-motion:reduce)").matches,ke=(s,t)=>yt("#"+s).hidden=!t,Bh=(s,t,e)=>{let n=[...yt(s).children],i=r=>n.forEach((o,a)=>{o.classList.toggle("y",a===r),o.setAttribute("aria-pressed",a===r)});n.forEach((r,o)=>r.onclick=()=>{i(o),e(o),Ee.ui(),Ao()}),i(t)},Xh=()=>kt.quality(Ht.q?Ht.q-1:tl);function Jc(s){Ht.outfit=(s+In.length)%In.length,yt("#fn").textContent=In[Ht.outfit].n,[...yt("#dots").children].forEach((t,e)=>t.classList.toggle("y",e===Ht.outfit)),Ve.outfit=Ht.outfit,Ve.emote=1.7,Ao(),Co()}function pd(){yt("#rec").innerHTML=Ht.games?[[Ht.wins,Ht.wins===1?"win":"wins"],[Ht.kos,"knockouts"],["#"+Ht.best,"best finish"]].map(([s,t])=>`<div><b>${s}</b><span>${t}</span></div>`).join(""):""}var Ve={outfit:Ht.outfit,seed:3,p:{x:0,y:0,z:0},v:{x:0,y:0,z:0},yaw:0,pitch:0,st:"ground",onG:!0,item:null,emote:0,shootT:0,relT:0,useT:0,hitT:0};function Co(){Ke==="menu"&&!Ln&&Xe.set({n:Ht.name,o:Ht.outfit,ph:"menu",m:null,cd:null,s:null,b:null,ev:null,t:null})}function el(){let s=yt("#on"),t=Xe.others(),e=t.filter(i=>i.presence.ph==="game").length,n=t.filter(i=>i.presence.ph==="wait").length;s.className=Xe.state==="on"?"y":"",yt("#po").disabled=Xe.state==="solo",s.textContent=Xe.state==="on"?n?`${n} ${n===1?"player is":"players are"} waiting to drop. Jump in.`:t.length?`Online. ${t.length} ${t.length===1?"other player":"other players"} here${e?`, ${e} in a match`:""}.`:"Online. Nobody else is here yet, so send an invite.":Xe.state==="connecting"?"Connecting to online play":"Online play needs a signed-in, invited viewer. Solo is ready.",Xe.state==="on"&&!el.d&&(el.d=1,Co())}Xe.onChange=el;function E_(){yt("#kl").innerHTML=(xn?[["Move","Left thumb"],["Look","Right thumb"],["Fire, aim, jump, crouch","Buttons"],["Pick up","Tap the prompt"],["Switch item","Tap a slot"]]:[["Move","W A S D"],["Look, fire","Mouse, left click"],["Aim down sights","Right click"],["Sprint","Shift"],["Jump, open kite","Space"],["Crouch, slide","C"],["Pick up, open","E"],["Reload","R"],["Switch item","1 to 5, wheel"],["Map","M or Tab"],["Dance","B"],["Pause","Esc"]]).map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("");let s=yt("#name");s.value=Ht.name,s.oninput=()=>{Ht.name=s.value.replace(/\s+/g," ").trim().slice(0,16)||"Drifter",Ao(),Co()},yt("#dots").innerHTML=In.map(t=>`<button aria-label="${t.n}"><i style="background:linear-gradient(135deg,#${t.a.toString(16).padStart(6,"0")} 50%,#${t.b.toString(16).padStart(6,"0")} 50%)"></i></button>`).join(""),[...yt("#dots").children].forEach((t,e)=>t.onclick=()=>{Jc(e),Ee.ui()}),yt("#fp").onclick=()=>{Jc(Ht.outfit-1),Ee.ui()},yt("#fx").onclick=()=>{Jc(Ht.outfit+1),Ee.ui()},Jc(Ht.outfit),Ve.emote=0,pd(),Bh("#diff",Ht.diff,t=>Ht.diff=t),Bh("#qual",Ht.q,t=>{Ht.q=t,Xh()}),Bh("#invy",Ht.inv,t=>Ht.inv=t);for(let[t,e,n]of[["#sens","sens"],["#vol","vol",i=>Ee.volume(i)],["#mus","mus",i=>Ee.mus=i]]){let i=yt(t);i.value=Ht[e],i.oninput=()=>{Ht[e]=+i.value,n?.(Ht[e]),Ao()}}yt("#bh").onclick=yt("#ph").onclick=()=>{Ee.ui(),ke("help",1)},yt("#bs").onclick=yt("#pse").onclick=()=>{Ee.ui(),ke("set",1)},document.querySelectorAll("[data-x]").forEach(t=>t.onclick=()=>{t.closest(".dlg").hidden=!0,Ee.ui()}),yt("#ps").onclick=()=>{Ee.start(),Ee.ui(),qh(Math.random().toString(36).slice(2,9),[{id:"me",name:Ht.name,outfit:Ht.outfit,me:!0}],!1),Po()},yt("#po").onclick=()=>{Ee.start(),Ee.ui(),Vh()},yt("#full").onclick=()=>{let t=document;(t.fullscreenElement?t.exitFullscreen():t.documentElement.requestFullscreen?.())?.catch?.(()=>{})},yt("#now").onclick=()=>{Ln&&Ln.cd>3.2&&(Ln.cd=3)},yt("#wx").onclick=()=>{Ln=null,ke("wait",0),ke("menu",1),Co()},yt("#res").onclick=()=>{Io(!1),Po()},yt("#quit").onclick=yt("#em").onclick=yt("#sq").onclick=()=>ld(),yt("#ea").onclick=()=>{let t=gt.isOnline;ld(),t&&Xe.room?Vh():yt("#ps").click()},yt("#ew").onclick=()=>{ke("end",0),hn.watch(gt.focus),ke("spec",1)},yt("#sp").onclick=()=>gt.cycle(-1),yt("#sx").onclick=()=>gt.cycle(1),yt("#pr").onclick=()=>_d(),[...yt("#sl").children].forEach((t,e)=>t.onclick=()=>Wh(e)),addEventListener("pointerdown",()=>Ee.start(),{passive:!0}),document.addEventListener("visibilitychange",()=>{if(Ke==="match"&&gt.isOnline&&Xe.set({hid:document.hidden?1:null}),document.hidden){for(let t in Ze)Ze[t]=!1;Wn=fi=!1,Ke==="match"&&!gt.isOnline&&gt.me.alive&&Io(!0)}})}function Vh(){let s=null,t=20;for(let e of Xe.others()){let n=e.presence;n.ph==="wait"&&typeof n.m=="string"&&n.cd>1.5&&(!s||n.m<s)&&(s=n.m,t=n.cd)}Ln={id:s||Math.random().toString(36).slice(2,10),cd:t,n:0},ke("menu",0),ke("wait",1),md(0)}function md(s){let t=Ln,e=Math.ceil(t.cd);t.cd-=s;let n=[];for(let o of Xe.others()){let a=o.presence;typeof a.m=="string"&&(a.ph==="wait"&&a.m<t.id&&a.cd>1.5&&(t.id=a.m,t.cd=a.cd),a.m===t.id&&(a.ph==="wait"||a.ph==="game")&&(n.push(o),a.ph==="wait"&&Number.isFinite(a.cd)&&a.cd<t.cd-.6&&(t.cd=a.cd),a.ph==="game"&&(t.cd=Math.min(t.cd,0))))}let i=Math.max(0,Math.ceil(t.cd));i!==e&&i<=5&&i>0&&Ee.tick();let r=i+"|"+n.map(o=>o.peer+o.presence.n).join();if(r!==t.key){t.key=r,yt("#cd").textContent=i;let o=yt("#who");o.textContent="";for(let[a,c]of[[Ht.name+" (you)",1],...n.map(l=>[String(l.presence.n||"Drifter").slice(0,16),0])]){let l=document.createElement("span");l.textContent=a,c&&(l.className="y"),o.append(l)}yt("#wt").textContent=n.length?`${n.length+1} players ready`:"Gathering drifters"}if(performance.now()-(t.p||0)>300&&(t.p=performance.now(),Xe.set({n:Ht.name,o:Ht.outfit,ph:"wait",m:t.id,cd:+t.cd.toFixed(1),s:null,b:null,ev:null})),t.cd<=0){let o=Xe.me||"me";Ln=null,ke("wait",0),Ee.go(),qh(t.id,[{id:o,name:Ht.name,outfit:Ht.outfit,me:!0},...n.map(a=>({id:a.peer,name:String(a.presence.n||"Drifter").slice(0,16),outfit:It(a.presence.o|0,0,In.length-1)}))],!0),Po()}}function qh(s,t,e){Xe.reset(),gt.isOnline=e,gt.diff=Ht.diff,hn.reset(),hn.fin=null,hn.deadT=0,gt.lb=null,gt.phase=-1;for(let n of xt.chests)n.bad=0;gt.start(s,t,Oh-t.length),e||Xe.set({ph:"game",m:null,s:null,b:null,ev:null}),Ke="match",Qe=!1,ji=!1,Wn=fi=!1,gt.focusT=void 0,mr=26,de.y=gt.wh.yaw,de.p=-.22,ke("menu",0),ke("hud",1),ke("tch",xn&&1),ke("pause",0),kt.hurt=0,kt.flash=1,hn.hint(xn?"Tap jump to leap from the whale":"Press Space to leap from the whale"),setTimeout(()=>hn.banner("Choose your moment",xn?"Open the map to plan your landing":"Press M for the map"),900),Ee.whale()}function ld(){Ke="menu",gt.mode="menu",Ln=null,document.exitPointerLock?.(),ke("hud",0),ke("pause",0),ke("end",0),ke("menu",1),xe.uZone.value.w=0,kt.wall.visible=!1,kt.hurt=0,kt.speed=0,pd(),Qe=!1,Xe.reset(),Co(),el()}hn.onEnd=s=>{let t=gt.me;if(t.counted)return;t.counted=!0,Ht.games++,Ht.kos+=t.kills,s&&Ht.wins++;let e=gt.place||1;Ht.best=Ht.best?Math.min(Ht.best,e):e,Ao()};function Io(s){if(!(Ke!=="match"||s&&!yt("#end").hidden)&&(Qe=s,ke("pause",s),yt("#pn").textContent=gt.isOnline?"The match carries on while this is open.":"The island is holding its breath.",s)){for(let t in Ze)Ze[t]=!1;Wn=fi=!1,document.exitPointerLock?.()}}var gd=!1,Gh=0,xd=0,Kc=()=>{!gd&&performance.now()-Gh<1500&&Gh&&(Qi=!0)};function Po(){if(!(xn||Qi)){Gh=!navigator.userActivation||navigator.userActivation.isActive?performance.now():0;try{if(!Qc.requestPointerLock)return Kc();Qc.requestPointerLock()?.catch?.(Kc)}catch{Kc()}}}document.addEventListener("pointerlockerror",Kc);document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(gd=!0,xd=performance.now())});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Ke==="match"&&!Qe&&yt("#end").hidden&&gt.me.alive&&!gt.over&&!Qi&&Io(!0)});var de={y:0,p:0},mr=3,kh=.55,wo=62;function hd(s,t){let e=.0022*Ht.sens*(kt.cam.fov/62);de.y-=s*e,de.p=It(de.p-t*e*(Ht.inv?-1:1),-1.45,1.4)}function Wh(s){let t=gt.me;!t.alive||s===t.cur||(t.cur=s,t.relT=0,t.useT=0,t.fireCd=Math.max(t.fireCd,.22),Ee.ui())}function _d(){let s=gt.me;if(!s.alive||s.st!=="ground"||Qe)return;let t=gt.nearChest(s);if(t)return gt.openChest(t,s);let e=gt.nearItem(s);e&&gt.pick(s,e,!0)&&Ee.pick(e.r)}function A_(){if(addEventListener("keydown",s=>{if(s.target.tagName==="INPUT")return;let t=s.code;if(Ke!=="match"){t==="Escape"&&document.querySelectorAll("#help,#set").forEach(n=>n.hidden=!0);return}if(["Space","Tab","KeyE","KeyR","ArrowUp","ArrowDown"].includes(t)&&s.preventDefault(),s.repeat)return;if(t==="Escape"){if(!yt("#help").hidden||!yt("#set").hidden){ke("help",0),ke("set",0);return}if(!yt("#map").hidden)return hn.mapOn(!1);Io(!Qe),Qe||Po();return}if(Qe||!yt("#end").hidden&&t==="Space")return;Ze[t]=!0;let e=gt.me;t==="Space"&&(Eo=.12),(t==="KeyC"||t==="ControlLeft")&&(ji=!ji),(t==="KeyE"||t==="KeyF")&&_d(),t==="KeyR"&&gt.reload(e),/^Digit[1-5]$/.test(t)&&Wh(+t[5]-1),(t==="KeyM"||t==="Tab")&&hn.mapOn(yt("#map").hidden),t==="KeyB"&&(e.emote=e.emote>0?0:4),gt.spect&&((t==="KeyA"||t==="ArrowLeft")&&gt.cycle(-1),(t==="KeyD"||t==="ArrowRight")&&gt.cycle(1))}),addEventListener("keyup",s=>{Ze[s.code]=!1}),addEventListener("blur",()=>{for(let s in Ze)Ze[s]=!1;Wn=fi=!1}),addEventListener("contextmenu",s=>s.preventDefault()),addEventListener("mousemove",s=>{dd=s.clientX,w_=s.clientY,!(xn||Ke!=="match"||Qe||!yt("#end").hidden)&&(document.pointerLockElement||Qi)&&Math.abs(s.movementX)<400&&performance.now()-xd>120&&hd(s.movementX,s.movementY)}),Qc.addEventListener("mousedown",s=>{if(!(xn||Ke!=="match"||Qe)){if(!document.pointerLockElement&&!Qi){Po();return}s.button===0&&(Wn=!0),s.button===2&&(fi=!0)}}),addEventListener("mouseup",s=>{s.button===0&&(Wn=!1),s.button===2&&(fi=!1)}),addEventListener("wheel",s=>{if(Ke!=="match"||Qe||!gt.me.alive)return;let t=gt.me,e=s.deltaY>0?1:-1,n=t.cur;for(let i=0;i<5&&(n=(n+e+5)%5,!t.slots[n]);i++);Wh(n)},{passive:!0}),xn){let s=yt("#tch"),t={fire:"M12 3v4M12 17v4M3 12h4M17 12h4M12 12h.01",ads:"M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M12 9v6M9 12h6",jump:"M12 20V5M5 12l7-7 7 7",crouch:"M12 4v15M5 12l7 7 7-7",rel:"M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5",map:"M9 4L3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20",menu:"M5 7h14M5 12h14M5 17h14"},e=(l,d,u,h,f,p,x)=>{let g=document.createElement("button");return g.ariaLabel=l,g.innerHTML=`<svg viewBox="0 0 24 24"><path d="${t[l]}"/></svg>`,Object.assign(g.style,{width:h+"px",height:h+"px",[x?"left":"right"]:d+"px",[x?"top":"bottom"]:u+"px"}),s.append(g),g.addEventListener("touchstart",m=>{m.preventDefault(),m.stopPropagation(),g.classList.add("y"),f(m)},{passive:!1}),g.addEventListener("touchend",m=>{m.preventDefault(),g.classList.remove("y"),p?.()}),g.addEventListener("touchcancel",()=>{g.classList.remove("y"),p?.()}),g},n=e("fire",26,74,84,l=>{Wn=!0;let d=l.changedTouches[0];i.set(d.identifier,[d.clientX,d.clientY])},()=>Wn=!1);e("ads",124,58,58,()=>fi=!fi),e("jump",34,168,56,()=>Eo=.12),e("crouch",122,132,52,()=>ji=!ji),e("rel",194,40,48,()=>gt.reload(gt.me)),e("map",14,14,44,()=>hn.mapOn(yt("#map").hidden),null,1),e("menu",66,14,44,()=>Io(!0),null,1);let i=new Map,r=null,o=yt("#st"),a=l=>{if(!(Ke!=="match"||Qe||l.target.closest("button,.dlg,#end")))for(let d of l.changedTouches)d.clientX<innerWidth*.42&&!r?(r={id:d.identifier,x:d.clientX,y:d.clientY},o.hidden=!1,o.style.left=d.clientX+"px",o.style.top=d.clientY+"px"):i.set(d.identifier,[d.clientX,d.clientY])};addEventListener("touchstart",a,{passive:!1}),addEventListener("touchmove",l=>{if(Ke==="match")for(let d of l.changedTouches){if(r&&d.identifier===r.id){let h=(d.clientX-r.x)/52,f=(d.clientY-r.y)/52,p=Math.hypot(h,f);p>1&&(h/=p,f/=p),Fe.jx=h,Fe.jz=-f,Fe.js=p>.92&&-f>.5,o.firstChild.style.transform=`translate(${h*40}px,${f*40}px)`}let u=i.get(d.identifier);u&&!Qe&&(hd((d.clientX-u[0])*2.5,(d.clientY-u[1])*2.2),u[0]=d.clientX,u[1]=d.clientY)}},{passive:!1});let c=l=>{for(let d of l.changedTouches)r&&d.identifier===r.id&&(r=null,Fe.jx=Fe.jz=0,Fe.js=!1,o.hidden=!0,o.firstChild.style.transform=""),i.delete(d.identifier)};addEventListener("touchend",c),addEventListener("touchcancel",c)}}var SM=new B,Je=new B;function R_(s){let t=gt.focus,e=gt.me,n=t===e&&e.alive,i=kt.cam,r=e.item&&ie[e.item.k],o=r?.k==="g",a=n&&e.ads&&o,c=i.aspect<1;gt.over&&!yt("#end").hidden||gt.over&&t.alive&&t===e?(de.y+=s*.35,de.p=re(de.p,-.12,2,s)):!n&&!xn&&!document.pointerLockElement&&!Qi&&(de.y+=s*.08);let l=t.st==="ride";l&&(de.p=It(de.p,-1.2,.05));let d=t.st==="fall"||t.st==="glide";Je.set(-Math.sin(de.y)*Math.cos(de.p),Math.sin(de.p),-Math.cos(de.y)*Math.cos(de.p));let u=l?30:d?7.2:a?2.25:gt.over?4.6:3.6,h=l||d||gt.over?0:a?.74:.72;mr=re(mr,u,a?14:5,s),kh=re(kh,h,10,s);let f=Math.cos(de.y),p=-Math.sin(de.y),x=(t.crouch||t.slide>0?1.18:1.62)+(d?.8:0)-(t.swim?.2:0);Hh=re(Hh,x,11,s);let g=t.p.x,m=t.p.y+Hh-(l?2:0),y=t.p.z,_=n&&e.ads&&r?.scope&&wo<26;if(e.scoped=_,t.hide=_,gt.focus!==e&&(e.hide=!1),_)i.position.set(g,t.p.y+(t.crouch?1.05:1.55),y);else{let M=kh;{let C=Hn(g,m,y,f,0,p,M+.25,!0);M=Math.min(M,Math.max(0,C-.25))}let w=g+f*M,E=y+p*M,A=Hn(w,m,E,-Je.x,-Je.y,-Je.z,mr+.3)-.3;A=It(A,.35,mr),gr=A<gr?A:re(gr,A,7,s);let S=l?mr:gr;i.position.set(w-Je.x*S,m-Je.y*S,E-Je.z*S);let b=pt(i.position.x,i.position.z)+.25;i.position.y<b&&(i.position.y=b),t.hide=!l&&gr<.75}let v=a?r.zoom:n&&!l&&Math.hypot(e.v.x,e.v.z)>6&&e.st==="ground"?67:d?70:62;if(wo=re(wo,v,a?13:8,s),i.fov=c?It(wo*1.22,0,84):wo,T_&&(gt.shake=0),gt.shake>0){gt.shake=Math.max(0,gt.shake-s*1.4);let M=gt.shake*gt.shake*.5;i.position.x+=Math.sin(bn*61)*M,i.position.y+=Math.sin(bn*73)*M,i.position.z+=Math.cos(bn*67)*M}jc=re(jc,0,10,s),i.rotation.set(de.p+jc,de.y,0,"YXZ"),i.updateProjectionMatrix(),i.updateMatrixWorld()}var Hh=1.6,gr=3,jc=0,ud=!0;function C_(s){let t=nl,e=Math.sin(bn*.11)*.1+(Ln?bn*.04:0),n=kt.cam,i=innerWidth<=760,r=i?6.1:4.9,o=t.yaw+e;Ve.p.x=t.x,Ve.p.z=t.z,Ve.p.y=pt(t.x,t.z),Ve.yaw=t.yaw+Math.PI+.25+(i?-.2:0);let a=Math.cos(o),c=-Math.sin(o),l=i?0:-Math.min(1.5,n.aspect*.62);n.position.set(t.x+Math.sin(o)*r+a*l,Ve.p.y+1.35,t.z+Math.cos(o)*r+c*l),n.position.y=Math.max(n.position.y,pt(n.position.x,n.position.z)+.6),n.fov=i?50:42,n.rotation.set(i?-.05:.045,o,0,"YXZ"),n.updateProjectionMatrix(),n.updateMatrixWorld(),Ve.emote>0&&(Ve.emote-=s)}var nl={x:22,z:150,yaw:.62};function Lo(s,t){if(bn+=s,xe.uTime.value=bn,Ee.yaw=de.y,Ln&&md(s),Ke==="match"){let e=gt.me;if(!Qe||gt.isOnline){let d=xn;if(Fe.x=d?Fe.jx||0:(Ze.KeyD||Ze.ArrowRight?1:0)-(Ze.KeyA||Ze.ArrowLeft?1:0),Fe.z=d?Fe.jz||0:(Ze.KeyW||Ze.ArrowUp?1:0)-(Ze.KeyS||Ze.ArrowDown?1:0),Fe.sprint=d?!!Fe.js:!!(Ze.ShiftLeft||Ze.ShiftRight),Eo-=s,Fe.jump=Eo>0&&(e.st==="ground"?e.onG||e.coy>0:!0),Fe.crouch=ji,Fe.sprint&&ji&&e.slide<=0&&e.crouch&&e.slW&&(ji=!1),e.slW=e.crouch,Qi&&!xn&&yt("#end").hidden){let p=dd/innerWidth;p<.07&&(de.y+=s*2.4*(1-p/.07)),p>1-.07&&(de.y-=s*2.4*(1-(1-p)/.07))}let u=e.item&&ie[e.item.k];e.ads=!!fi&&e.st==="ground"&&!e.swim&&e.useT<=0&&u?.k==="g"&&(e.relT<=0||!u.scope)&&!gt.over,e.alive&&!gt.over&&(e.yaw=de.y,e.pitch=de.p,(Fe.x||Fe.z||Wn)&&(e.emote=0)),gt.over&&e.alive&&(Fe.x=Fe.z=0,Fe.jump=!1,e.emote=9);let h=Fe.jump;if(gt.update(s,Fe),h&&(e.st==="fall"||e.st==="glide"||!e.onG)&&(Eo=0),e.alive&&!gt.over&&Wn&&!Qe){let f=e.item,p=f&&ie[f.k];if(p&&gt.canFire(e)&&(p.k!=="g"||e.useT<=0))if(p.k!=="g")gt.use(e),p.k==="t"&&(Wn=!1);else{let x=kt.cam,g=x.position;x.getWorldDirection(Je);let m=Hn(g.x,g.y,g.z,Je.x,Je.y,Je.z,400),y=gt.hitChar(g,Je,m,e);y&&(m=y.t),m=Math.max(m,gr+2.2);let _,v=gt.eye(e);if(_={x:g.x+Je.x*m-v.x,y:g.y+Je.y*m-v.y,z:g.z+Je.z*m-v.z},xn&&!y){let w=.07,E=null;for(let A of gt.ents){if(A===e||!A.alive||A.st==="ride")continue;let S=A.p.x-g.x,b=A.p.y+1.1-g.y,C=A.p.z-g.z,U=Math.hypot(S,b,C);if(U>70)continue;let I=Math.acos(It((S*Je.x+b*Je.y+C*Je.z)/U,-1,1));I<w&&Hn(g.x,g.y,g.z,S/U,b/U,C/U,U-.6)>=U-.7&&(w=I,E=A)}E&&(_={x:E.p.x-v.x,y:E.p.y+1.1-v.y,z:E.p.z-v.z})}let M=Math.hypot(_.x,_.y,_.z);gt.fire(e,{x:_.x/M,y:_.y/M,z:_.z/M})&&(de.p=It(de.p+p.kick*.55,-1.45,1.4),de.y+=(Math.random()-.5)*p.kick*.5,jc+=p.kick*.9,gt.shake=Math.max(gt.shake||0,p.pel||p.scope?.3:.12))}}!e.alive&&e.tEnd===void 0&&(e.tEnd=gt.T)}if(t)return;R_(s);let n=kt.cam.position,i=gt.z||gt.zone(),r=gt.focus;To.o.visible=gt.T<Pn+14;let o=gt.whalePos();To.set(o.x,o.y,o.z,gt.wh.yaw,bn),xe.uZone.value.set(i.x,i.z,i.r,me(Pn-9,Pn-2,gt.T)),kt.wall.visible=gt.T>Pn-9,kt.wall.position.set(i.x,-3,i.z),kt.wall.scale.set(Math.max(.01,i.r),120*me(Pn-9,Pn,gt.T)+.01,Math.max(.01,i.r));let a=Math.hypot(n.x-i.x,n.z-i.z)>i.r&&gt.T>Pn;xe.uGloom.value=re(xe.uGloom.value,a?1:0,4,s),xe.uFogD.value=re(xe.uFogD.value,r.p.y>55?.0015:.0025,1.5,s),kt.speed=re(kt.speed,r.st==="fall"?It(-r.v.y/40):r.slide>0?.35:0,5,s),kt.hurt=Math.max(r===gt.me&&r.alive&&r.hp<28?.28+Math.sin(bn*5)*.08:0,kt.hurt-s*1.5),kt.flash=Math.max(0,kt.flash-s*1.6),r.st==="ground"?xe.uMe.value.set(r.p.x,r.p.y,r.p.z):xe.uMe.value.y=-99;let c=r.st==="ride"?150:r.p.y-pt(r.p.x,r.p.z)>25?110:kt.q?58:42;if(kt.focus(new B(r.p.x-Math.sin(de.y)*c*.5,pt(r.p.x,r.p.z),r.p.z-Math.cos(de.y)*c*.5),c),Ee.ear=n,Ee.yaw=de.y,Ee.amb(r.st==="ride"?.22:It(Math.hypot(r.v.x,r.v.y,r.v.z)/42)*(r.st==="ground"?.15:1)+It((r.p.y-12)/160),a?1:It(1-(i.r-Math.hypot(r.p.x-i.x,r.p.z-i.z))/30)*.4,gt.over?.9:r.st==="ride"?.8:0),Math.random()<s*9&&r.st==="ground"){let d=Math.random()*6.3,u=4+Math.random()*16,h=n.x+Math.cos(d)*u,f=n.z+Math.sin(d)*u,p=pt(h,f);p>1&&(Math.hypot(h-95,f+10)<65?kt.p.add(h,p+3+Math.random()*3,f,.9,-.7,.5,5,.085,.085,[15764012,15227183,16168764][Math.random()*3|0],{add:0,sh:3,rv:2.5}):kt.p.add(h,p+.4+Math.random()*2,f,.25,.12,.15,4,.035,.02,16769696,{b:1.6}))}Ki.begin(),gt.draw(s,bn,kt.cam),Ki.end(),hn.tick(s,kt.cam,de.y);let l=xn||Qi||!!document.pointerLockElement||Qe||!e.alive||gt.over||!yt("#end").hidden;l!==ud&&(ud=l,ke("clk",!l))}else{if(t)return;C_(s),kt.flash=Math.max(0,kt.flash-s),xe.uGloom.value=re(xe.uGloom.value,0,4,s),xe.uFogD.value=.0025,xe.uMe.value.set(Ve.p.x,Ve.p.y,Ve.p.z),To.o.visible=!0;let e=-bn*.02+2.6;To.set(Math.cos(e)*120-10,50,Math.sin(e)*120+10,-e,bn),kt.focus(new B(Ve.p.x-Math.sin(nl.yaw)*26,Ve.p.y,Ve.p.z-Math.cos(nl.yaw)*26),48),Ki.begin(),Ki.draw(Ve,s,bn),Ki.end(),Ee.amb(.06,0,1),Math.random()<s*6&&kt.p.add(Ve.p.x+(Math.random()-.5)*9,Ve.p.y+Math.random()*2.5,Ve.p.z+(Math.random()-.5)*6,.3,.15,.1,4,.03,.015,16769696,{b:1.8})}kt.spin.forEach(e=>e(bn));for(let e of xt.spin)e.k==="fire"&&Math.hypot(e.x-kt.cam.position.x,e.z-kt.cam.position.z)<90&&Math.random()<s*26&&kt.p.add(e.x+(Math.random()-.5)*.6,e.y,e.z+(Math.random()-.5)*.6,0,1.4+Math.random(),0,.8,.34,.05,Math.random()<.5?16747061:16761948,{b:2});xe.uCam.value.copy(kt.cam.position),kt.p.step(s),kt.render()}setInterval(()=>{if(!document.hidden||window.__test)return;let s=performance.now(),t=Math.min((s-Ro)/1e3,2);if(Ke==="match"&&gt.isOnline||Ln)for(Ro=s;t>0;)Lo(Math.min(.05,t),!0),t-=.05},400);function vd(s){requestAnimationFrame(vd);let t=(s-Ro)/1e3;if(Ro=s,t<=0)return;let e=Math.min(.05,t);if(Ke==="match"&&gt.isOnline&&t>.05){let n=Math.min(t-.05,.6);for(;n>0&&(Lo(Math.min(.05,n),!0),n-=.05,Ke==="match"););}if(Lo(e),!Ht.q&&t<.4&&!document.hidden&&($c.push(t),$c.length>=90)){let n=$c.slice().sort((i,r)=>i-r)[60];$c=[],n>.0245&&(tl>0?(tl--,Xh()):kt.scale>.6&&(kt.scale=Math.max(.6,kt.scale-.15),kt.resize()))}}function I_(){let e=new rn(192,128,{samples:4}),n=new qi;n.add(new xs(16777215,13213856,3));let i=new vs(16773336,3);i.position.set(-2,3,2),n.add(i);let r=[],o=new _s(-1,1,1,-1,.1,20),a=kt.r,c=new Uint8Array(24576*4),l=document.createElement("canvas");l.width=192,l.height=128;let d=l.getContext("2d");a.setClearColor(0,0);let u=xe.uFogD.value;xe.uFogD.value=0;for(let h of Ki.guns){let f=new Mn(h.geometry,h.material,1);f.setMatrixAt(0,new fe),f.setColorAt(0,new Xt(1,1,1)),f.frustumCulled=!1,n.add(f),h.geometry.computeBoundingBox();let p=h.geometry.boundingBox,x=p.getCenter(new B),g=Math.max((p.max.z-p.min.z)*.5,(p.max.y-p.min.y)*.5*1.5,(p.max.x-p.min.x)*.6)*1.08;o.left=-g,o.right=g,o.top=g*128/192,o.bottom=-g*128/192,o.position.set(x.x-5,x.y+1,x.z+(r.length>4?4:.8)),o.lookAt(x),o.updateProjectionMatrix(),a.setRenderTarget(e),a.clear(),a.render(n,o),a.readRenderTargetPixels(e,0,0,192,128,c);let m=d.createImageData(192,128);for(let y=0;y<128;y++)for(let _=0;_<192;_++){let v=((127-y)*192+_)*4,M=(y*192+_)*4,w=c[v+3];for(let E=0;E<3;E++)m.data[M+E]=255*Math.pow(Math.min(1,c[v+E]/255/(w/255||1)),1/2.2);m.data[M+3]=w}d.putImageData(m,0,0),r.push(l.toDataURL()),n.remove(f)}return xe.uFogD.value=u,a.setRenderTarget(null),e.dispose(),r}(async()=>{let s=async(t,e)=>{yt("#lb").style.width=t*100+"%",yt("#lt").textContent=e,await new Promise(n=>setTimeout(n,20))};kt.quality(Ht.q?Ht.q-1:tl),await nd(kt,s),Ki=new Vc(kt.scene),To=new Gc(kt.scene),kt.wall.visible=!1,hn.init(id(kt.colData),I_()),gt=new Yc(kt,Ki,Ee,hn,Xe),hn.g=gt,Xh(),addEventListener("resize",()=>kt.resize(innerWidth,innerHeight)),E_(),A_(),Xe.init(),await s(.97,"Opening the gates"),kt.flash=0,ke("menu",1),Ro=performance.now(),window.__test||(Lo(.016),requestAnimationFrame(vd)),yt("#lb").style.width="100%",yt("#load").classList.add("off"),setTimeout(()=>yt("#load").remove(),1e3),window.__ll={g:gt,G:kt,S:Ht,look:de,K:Ze,I:Fe,net:Xe,step:Lo,hud:hn,begin:qh,MENU:nl,dummy:Ve,set:t=>{"fire"in t&&(Wn=t.fire),"ads"in t&&(fi=t.ads),"paused"in t&&(Qe=t.paused)},get mode(){return Ke},get wait(){return Ln},joinWait:Vh}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
