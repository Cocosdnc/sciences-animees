/* Sciences animées — vraie 3D (WebGL2, sans bibliothèque). À charger après labo.js, avant les blocs qui s'en servent.
   Un seul contexte WebGL pour toute la page : chaque image est calculée hors écran, puis copiée dans le canevas 2D du bloc,
   où l'on peut encore dessiner des étiquettes avec les outils de Labo.
   Unités du monde : libres. Axes : x vers la droite, y vers le haut, z vers toi. Couleurs : '#RRGGBB'.

   Labo3D.scene(canevas,{ratio,ratioTel}) → S
     S.cam={yaw,pitch,dist,cible:[x,y,z],haut:[0,1,0]} · S.debut() · … dessins … · S.fin() · puis étiquettes S.tag(point,texte,couleur,dx,dy)
     dessins : S.sph(p,r,col,opt) · S.cyl(a,b,r,col,opt) · S.boite(centre,[lx,ly,lz],col,opt) · S.fleche(a,b,r,col,opt)
               S.mesh(maillage,col,opt) · S.halo(p,r,col,force) · S.elec(p,r)
     opt : {a:transparence, e:lumière propre, m:métal 0-1, pos, rot:[ax,ay,az], ech}
   Maillages : Labo3D.tube(points,r) · Labo3D.tour(profil,a0,a1,axe) · Labo3D.surface(nu,nv,(u,v)=>[x,y,z]) · Labo3D.dalle(maillage,x0,x1,haut(x),bas(x),z) (terrain en coupe)
   Labo3D.bloc(el,def) : habillage commun (étapes, réglages, mesures, courbe, légende, boutons « i »). Voir blocs/bobine-inductance.js. */
(function(){
const L=window.Labo, FOV=.62;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], add=(a,b,k)=>[a[0]+b[0]*(k===undefined?1:k),a[1]+b[1]*(k===undefined?1:k),a[2]+b[2]*(k===undefined?1:k)];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>Math.hypot(a[0],a[1],a[2]), norm=a=>{ const l=len(a)||1; return [a[0]/l,a[1]/l,a[2]/l]; };
const HX={}; const hx=c=>HX[c]||(HX[c]=[1,3,5].map(i=>Math.pow(parseInt(c.substr(i,2),16)/255,2.2)));

/* ---------- maillages : {p:positions, n:normales, i:indices} ---------- */
function surface(nu,nv,f){ const p=[],n=[],ix=[], e=1e-3;
  for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){ const u=i/nu,v=j/nv, P=f(u,v);
    const du=sub(f(Math.min(1,u+e),v),f(Math.max(0,u-e),v)), dv=sub(f(u,Math.min(1,v+e)),f(u,Math.max(0,v-e)));
    p.push(...P); n.push(...norm(cross(du,dv))); }
  for(let i=0;i<nu;i++) for(let j=0;j<nv;j++){ const a=i*(nv+1)+j,b=a+nv+1; ix.push(a,b,a+1,a+1,b,b+1); }
  return {p,n,i:ix}; }
/* pièce de tour : profil [[position sur l'axe, rayon],…], balayé de l'angle a0 à a1 ; les arêtes restent vives */
function tour(prof,a0,a1,axe,seg){ a0=a0||0; a1=a1===undefined?Math.PI*2:a1; seg=seg||Math.max(8,Math.ceil(40*Math.abs(a1-a0)/6.283)); const p=[],n=[],ix=[];
  const P=(h,c,s)=>axe==='y'?[c,h,s]:[h,c,s];
  for(let k=0;k<prof.length-1;k++){ const [h0,r0]=prof[k],[h1,r1]=prof[k+1], l=Math.hypot(h1-h0,r1-r0)||1, nr=(h1-h0)/l, nh=-(r1-r0)/l, b0=p.length/3;
    for(let j=0;j<=seg;j++){ const a=a0+(a1-a0)*j/seg,c=Math.cos(a),s=Math.sin(a); p.push(...P(h0,r0*c,r0*s),...P(h1,r1*c,r1*s)); n.push(...P(nh,nr*c,nr*s),...P(nh,nr*c,nr*s)); }
    for(let j=0;j<seg;j++){ const a=b0+j*2; ix.push(a,a+1,a+2,a+2,a+1,a+3); } }
  return {p,n,i:ix}; }
function tube(pts,r,seg){ seg=seg||10; const p=[],n=[],ix=[]; let N=null;
  pts.forEach((q,k)=>{ const T=norm(sub(pts[Math.min(pts.length-1,k+1)],pts[Math.max(0,k-1)]));
    if(!N){ N=norm(cross(T,Math.abs(T[1])<.9?[0,1,0]:[1,0,0])); } else N=norm(add(N,T,-dot(N,T)));
    const B=cross(T,N); for(let j=0;j<=seg;j++){ const a=j/seg*6.2832,c=Math.cos(a),s=Math.sin(a), d=[N[0]*c+B[0]*s,N[1]*c+B[1]*s,N[2]*c+B[2]*s]; p.push(...add(q,d,r)); n.push(...d); } });
  for(let k=0;k<pts.length-1;k++) for(let j=0;j<seg;j++){ const a=k*(seg+1)+j,b=a+seg+1; ix.push(a,b,a+1,a+1,b,b+1); }
  return {p,n,i:ix}; }
/* dalle : tranche de terrain entre deux courbes haut(x) et bas(x), de x0 à x1, épaisse de 2z ; g est rempli sur place (à rappeler si la forme change) */
function dalle(g,x0,x1,haut,bas,z,nx){ nx=nx||72; const p=[],n=[],ix=[], e=1e-3; if(x1-x0>1e-3){ const P=Array.from({length:nx+1},(_,k)=>{ const x=x0+(x1-x0)*k/nx, h=haut(x); return [x,h,Math.min(h,bas(x)),(haut(Math.min(x1,x+e))-haut(Math.max(x0,x-e)))/(2*e)]; });
    const q=(a,b,c,d,na,nb)=>{ const o=p.length/3; p.push(...a,...b,...c,...d); n.push(...na,...nb,...na,...nb); ix.push(o,o+1,o+2,o+2,o+1,o+3); };
    for(let k=0;k<nx;k++){ const [a,h,b,s]=P[k],[c,i,d,t]=P[k+1]; if(h-b<1e-4&&i-d<1e-4) continue; for(const w of [z,-z]) q([a,h,w],[c,i,w],[a,b,w],[c,d,w],[0,0,Math.sign(w)],[0,0,Math.sign(w)]); q([a,h,z],[c,i,z],[a,h,-z],[c,i,-z],norm([-s,1,0]),norm([-t,1,0])); q([a,b,z],[c,d,z],[a,b,-z],[c,d,-z],[0,-1,0],[0,-1,0]); }
    for(const [k,w] of [[0,-1],[nx,1]]){ const [a,h,b]=P[k]; q([a,h,z],[a,h,-z],[a,b,z],[a,b,-z],[w,0,0],[w,0,0]); } }
  g.p=p; g.n=n; g.i=ix; g.maj=true; return g; }
function boiteM(){ const p=[],n=[],ix=[]; for(let ax=0;ax<3;ax++) for(const s of [-1,1]){ const b=p.length/3; for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ const q=[0,0,0],m=[0,0,0]; q[ax]=s*.5; q[(ax+1)%3]=u*.5; q[(ax+2)%3]=v*.5; m[ax]=s; p.push(...q); n.push(...m); } ix.push(b,b+1,b+2,b,b+2,b+3); } return {p,n,i:ix}; }
const BASE={
  sph:surface(24,16,(u,v)=>{ const a=u*6.28318,b=.0001+v*3.1414; return [Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)]; }),
  cyl:tour([[0,0],[0,1],[1,1],[1,0]]), cone:tour([[0,0],[0,1],[1,0]]), boite:boiteM() };
BASE.sph.n=BASE.sph.p.slice();

/* ---------- WebGL ---------- */
let gl=null,cvGL=null,prog=null,progH=null,iBuf=null,essaye=false;
const VS=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 m0; layout(location=3) in vec4 m1; layout(location=4) in vec4 m2; layout(location=5) in vec4 m3; layout(location=6) in vec4 aC; layout(location=7) in vec4 aM;
uniform mat4 uVP; out vec3 vP; out vec3 vN; out vec4 vC; out vec4 vM;
void main(){ mat4 M=mat4(m0,m1,m2,m3); vec4 w=M*vec4(aP,1.); vP=w.xyz; mat3 R=mat3(M); vec3 s=vec3(dot(R[0],R[0]),dot(R[1],R[1]),dot(R[2],R[2])); vN=R*(aN/max(s,vec3(1e-9))); vC=aC; vM=aM; gl_Position=uVP*w; }`;
const FS=`#version 300 es
precision highp float; in vec3 vP; in vec3 vN; in vec4 vC; in vec4 vM; uniform vec3 uCam; out vec4 o;
vec3 ciel(vec3 r){ float h=r.y*.5+.5; vec3 c=mix(vec3(.035,.045,.06),vec3(.30,.36,.43),smoothstep(.25,1.,h)); c+=vec3(1.5,1.42,1.3)*smoothstep(.80,.96,dot(r,normalize(vec3(-.45,.75,.5)))); c+=vec3(.35,.5,.75)*smoothstep(.72,.95,dot(r,normalize(vec3(.8,.15,.3)))); return c; }
void main(){ vec3 N=normalize(vN), V=normalize(uCam-vP); if(dot(N,V)<0.) N=-N; vec3 K=normalize(vec3(-.45,.75,.55)), F=normalize(vec3(.8,.1,.3));
  float d=max(dot(N,K),0.), f=max(dot(N,F),0.), am=.20+.16*N.y; vec3 H=normalize(K+V); float fr=pow(1.-max(dot(N,V),0.),4.);
  vec3 R=reflect(-V,N); vec3 E=ciel(R); float sp=pow(max(dot(N,H),0.),60.);
  vec3 mat=vC.rgb*(am+d*1.05+f*.22*vec3(.7,.85,1.2))+vec3(.35)*sp+E*(.04+.35*fr);
  vec3 met=vC.rgb*(E*1.15+.22+d*.55)+vec3(.8)*sp*vC.rgb;
  vec3 c=mix(mat,met,vM.y)+vC.rgb*vM.x; c=c/(1.+c*.18); c=pow(c,vec3(1./2.2));
  float a=vC.a; if(a<.995) a=clamp(a+fr*.45*vM.z,0.,1.); o=vec4(c*a,a); }`;
const VH=`#version 300 es
layout(location=0) in vec2 aQ; layout(location=1) in vec4 aP; layout(location=2) in vec4 aC; uniform mat4 uVP; uniform vec3 uR,uU; out vec2 q; out vec4 c;
void main(){ q=aQ; c=aC; gl_Position=uVP*vec4(aP.xyz+(uR*aQ.x+uU*aQ.y)*aP.w,1.); }`;
const FH=`#version 300 es
precision highp float; in vec2 q; in vec4 c; out vec4 o; void main(){ float r=length(q); if(r>1.) discard; float k=pow(1.-r,2.2)*c.a; o=vec4(pow(c.rgb,vec3(1./2.2))*k,0.); }`;
function prg(v,f){ const P=gl.createProgram(); for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){ const h=gl.createShader(t); gl.shaderSource(h,s); gl.compileShader(h); if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(P,h); }
  gl.linkProgram(P); if(!gl.getProgramParameter(P,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P)); return P; }
let qBuf,hBuf,hVao,gen=0;
function montrer(){ prog=prg(VS,FS); progH=prg(VH,FH); iBuf=gl.createBuffer(); hBuf=gl.createBuffer(); qBuf=gl.createBuffer(); hVao=gl.createVertexArray(); gen++;
  gl.bindVertexArray(hVao); gl.bindBuffer(gl.ARRAY_BUFFER,qBuf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,hBuf); for(let k=0;k<2;k++){ gl.enableVertexAttribArray(1+k); gl.vertexAttribPointer(1+k,4,gl.FLOAT,false,32,k*16); gl.vertexAttribDivisor(1+k,1); } gl.bindVertexArray(null); }
function init(){ if(essaye) return !!gl; essaye=true; cvGL=document.createElement('canvas'); gl=cvGL.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true}); if(!gl) return false;
  cvGL.addEventListener('webglcontextlost',e=>e.preventDefault()); cvGL.addEventListener('webglcontextrestored',montrer); montrer(); return true; }
function charger(g){ if(g._gen===gen&&!g.maj) return g;
  if(g._gen!==gen){ g.vao=gl.createVertexArray(); g.vb=gl.createBuffer(); g.ib=gl.createBuffer(); g._gen=gen; gl.bindVertexArray(g.vao); gl.bindBuffer(gl.ARRAY_BUFFER,g.vb);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
    gl.bindBuffer(gl.ARRAY_BUFFER,iBuf); for(let k=0;k<6;k++){ gl.enableVertexAttribArray(2+k); gl.vertexAttribPointer(2+k,4,gl.FLOAT,false,96,k*16); gl.vertexAttribDivisor(2+k,1); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib); }
  g.maj=false; const nv=g.p.length/3, d=new Float32Array(nv*6); for(let i=0;i<nv;i++) for(let k=0;k<3;k++){ d[i*6+k]=g.p[i*3+k]; d[i*6+3+k]=g.n[i*3+k]; }
  gl.bindVertexArray(g.vao); gl.bindBuffer(gl.ARRAY_BUFFER,g.vb); gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(g.i),gl.STATIC_DRAW); g.nb=g.i.length; return g; }
function mul(a,b){ const o=new Float32Array(16); for(let c=0;c<4;c++) for(let r=0;r<4;r++){ let s=0; for(let k=0;k<4;k++) s+=a[k*4+r]*b[c*4+k]; o[c*4+r]=s; } return o; }

function scene(cv,o){ o=o||{}; const actif=init(), ctx=cv.getContext('2d');
  const S={cv,ctx,W:640,H:400,cam:{yaw:.5,pitch:.3,dist:9,cible:[0,0,0]},actif}; let d=1, touche=false, bal=0;
  function fit(){ const host=cv.parentElement, av=(host&&host.clientWidth)||640, tel=av<520, r=tel?(o.ratioTel||.95):(o.ratio||.6), mh=Math.max(260,innerHeight-190), w=Math.max(220,Math.min(av,mh/r)), dd=Math.min(2,devicePixelRatio||1);
    if(S._k===Math.round(w)+'/'+dd+'/'+r) return; S._k=Math.round(w)+'/'+dd+'/'+r; d=dd; S.W=w; S.H=w*r; S.tel=tel; cv.style.aspectRatio='auto'; cv.style.width=w+'px'; cv.style.height=S.H+'px'; cv.style.marginInline='auto'; cv.width=Math.round(w*d); cv.height=Math.round(S.H*d); }
  fit(); addEventListener('resize',fit); if(window.ResizeObserver&&cv.parentElement) new ResizeObserver(fit).observe(cv.parentElement);
  /* tourner au doigt, à la souris ou aux flèches ; le glissement vertical fait toujours défiler la page au doigt */
  cv.style.touchAction='pan-y'; cv.style.cursor='grab'; cv.tabIndex=0; let g=null;
  const tourner=(dx,dy)=>{ touche=true; S.cam.yaw-=dx*.008; S.cam.pitch=L.clamp(S.cam.pitch+dy*.008,-1.35,1.35); };
  cv.addEventListener('pointerdown',e=>{ g=[e.clientX,e.clientY]; cv.setPointerCapture(e.pointerId); cv.style.cursor='grabbing'; });
  cv.addEventListener('pointermove',e=>{ if(!g) return; tourner(e.clientX-g[0],e.clientY-g[1]); g=[e.clientX,e.clientY]; });
  for(const n of ['pointerup','pointercancel']) cv.addEventListener(n,()=>{ g=null; cv.style.cursor='grab'; });
  cv.addEventListener('keydown',e=>{ const k={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key]; if(k){ e.preventDefault(); tourner(...k); } });
  let ops,trs,hal,VP,oeil,Rv,Uv,Fv,foc;
  S.vue=c=>{ Object.assign(S.cam,{haut:[0,1,0]},c); touche=false; bal=0; };
  S.debut=dt=>{ ops=new Map(); trs=[]; hal=[]; if(!touche&&!L.reduce) bal+=(dt||0); const c=S.cam, y=c.yaw+Math.sin(bal*.35)*.16, p=c.pitch, asp=S.W/S.H, D=c.dist*Math.max(1,1.45/asp)*(S.zoom||1);
    Fv=[-Math.sin(y)*Math.cos(p),-Math.sin(p),-Math.cos(y)*Math.cos(p)]; oeil=add(c.cible,Fv,-D); Rv=norm(cross(Fv,c.haut||[0,1,0])); Uv=cross(Rv,Fv); foc=1/Math.tan(FOV/2);
    const V=[Rv[0],Uv[0],-Fv[0],0,Rv[1],Uv[1],-Fv[1],0,Rv[2],Uv[2],-Fv[2],0,-dot(Rv,oeil),-dot(Uv,oeil),dot(Fv,oeil),1], zn=.05*D,zf=D*8, P=[foc/asp,0,0,0,0,foc,0,0,0,0,(zf+zn)/(zn-zf),-1,0,0,2*zf*zn/(zn-zf),0]; VP=mul(P,V); };
  function pousser(geo,M,col,q){ q=q||{}; const c=hx(col), a=q.a===undefined?1:q.a; if(a<=.004) return; const r=[...M,c[0],c[1],c[2],a,q.e||0,q.m||0,q.bord===undefined?1:q.bord,0];
    if(a<.995) trs.push({geo,r,z:dot(sub([M[12],M[13],M[14]],oeil),Fv)+(q.z||0)}); else { let t=ops.get(geo); if(!t) ops.set(geo,t=[]); for(let i=0;i<24;i++) t.push(r[i]); } }
  S.sph=(p,r,col,q)=>pousser(BASE.sph,[r,0,0,0,0,r,0,0,0,0,r,0,p[0],p[1],p[2],1],col,q);
  function seg(geo,a,b,r,col,q){ const X=sub(b,a), l=len(X); if(l<1e-6) return; const u=norm(X), N=norm(cross(u,Math.abs(u[1])<.9?[0,1,0]:[1,0,0])), B=cross(u,N); pousser(geo,[X[0],X[1],X[2],0,N[0]*r,N[1]*r,N[2]*r,0,B[0]*r,B[1]*r,B[2]*r,0,a[0],a[1],a[2],1],col,q); }
  S.cyl=(a,b,r,col,q)=>seg(BASE.cyl,a,b,r,col,q);
  S.fleche=(a,b,r,col,q)=>{ const X=sub(b,a),l=len(X); if(l<r*1.5) return; const t=Math.min(l*.6,r*5), m=add(b,norm(X),-t); seg(BASE.cyl,a,m,r,col,q); seg(BASE.cone,m,b,r*2.5,col,q); };
  S.cone=(a,b,r,col,q)=>seg(BASE.cone,a,b,r,col,q);
  S.boite=(c,s,col,q)=>pousser(BASE.boite,[s[0],0,0,0,0,s[1],0,0,0,0,s[2],0,c[0],c[1],c[2],1],col,q);
  S.mesh=(geo,col,q)=>{ q=q||{}; const e=q.ech||1,[x,y,z]=q.rot||[0,0,0],cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z),t=q.pos||[0,0,0];
    pousser(geo,[cz*cy*e,sz*cy*e,-sy*e,0,(cz*sy*sx-sz*cx)*e,(sz*sy*sx+cz*cx)*e,cy*sx*e,0,(cz*sy*cx+sz*sx)*e,(sz*sy*cx-cz*sx)*e,cy*cx*e,0,t[0],t[1],t[2],1],col,q); };
  S.halo=(p,r,col,f)=>{ if(f>0&&r>0){ const c=hx(col); hal.push(p[0],p[1],p[2],r,c[0],c[1],c[2],f); } };
  S.elec=(p,r)=>{ S.sph(p,r,'#FF4A40',{e:.55}); S.halo(p,r*3.4,'#FF3D33',.5); };
  S.proj=p=>{ const w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15]; return [(1+(VP[0]*p[0]+VP[4]*p[1]+VP[8]*p[2]+VP[12])/w)/2*S.W,(1-(VP[1]*p[0]+VP[5]*p[1]+VP[9]*p[2]+VP[13])/w)/2*S.H,w]; };
  S.fin=()=>{ ctx.setTransform(d,0,0,d,0,0); L.bgLab(ctx,S.W,S.H); const g0=ctx.createRadialGradient(S.W/2,S.H*.48,0,S.W/2,S.H*.48,S.W*.6); g0.addColorStop(0,'rgba(70,100,130,.20)'); g0.addColorStop(1,'rgba(70,100,130,0)'); ctx.fillStyle=g0; ctx.fillRect(0,0,S.W,S.H);
    if(!actif){ L.txt(ctx,'Ce navigateur n’affiche pas la 3D (WebGL 2 désactivé).',S.W/2,S.H/2,'center'); return; }
    if(gl.isContextLost()) return; const w=cv.width,h=cv.height; if(cvGL.width<w||cvGL.height<h){ cvGL.width=Math.max(w,cvGL.width); cvGL.height=Math.max(h,cvGL.height); }
    gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    gl.useProgram(prog); gl.uniformMatrix4fv(gl.getUniformLocation(prog,'uVP'),false,VP); gl.uniform3fv(gl.getUniformLocation(prog,'uCam'),oeil);
    const lot=(geo,t)=>{ charger(geo); gl.bindVertexArray(geo.vao); gl.bindBuffer(gl.ARRAY_BUFFER,iBuf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(t),gl.STREAM_DRAW); gl.drawElementsInstanced(gl.TRIANGLES,geo.nb,gl.UNSIGNED_INT,0,t.length/24); };
    ops.forEach((t,geo)=>lot(geo,t));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); trs.sort((a,b)=>b.z-a.z);
    for(let i=0;i<trs.length;){ const geo=trs[i].geo; let t=[]; while(i<trs.length&&trs[i].geo===geo){ for(const v of trs[i].r) t.push(v); i++; } lot(geo,t); }
    if(hal.length){ gl.useProgram(progH); gl.uniformMatrix4fv(gl.getUniformLocation(progH,'uVP'),false,VP); gl.uniform3fv(gl.getUniformLocation(progH,'uR'),Rv); gl.uniform3fv(gl.getUniformLocation(progH,'uU'),Uv); gl.blendFunc(gl.ONE,gl.ONE);
      gl.bindVertexArray(hVao); gl.bindBuffer(gl.ARRAY_BUFFER,hBuf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(hal),gl.STREAM_DRAW); gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,hal.length/8); }
    gl.bindVertexArray(null); ctx.drawImage(cvGL,0,cvGL.height-h,w,h,0,0,S.W,S.H); };
  /* étiquette reliée à un point du monde, gardée dans le cadre */
  S.tag=(p,s,col,dx,dy)=>{ const q=S.proj(p); if(q[2]<=0) return; dx=dx||0; dy=dy||0; ctx.font='500 13px "IBM Plex Sans","Segoe UI",sans-serif'; const w=ctx.measureText(s).width+14, x=L.clamp(q[0]+dx-w/2,4,S.W-w-4), y=L.clamp(q[1]+dy,42,S.H-14);
    if(Math.hypot(dx,dy)>16) L.lead(ctx,q[0],q[1],L.clamp(q[0],x+6,x+w-6),y+(dy<0?11:-11)); L.rr(ctx,x,y-11,w,22,5,'rgba(5,8,11,.82)'); ctx.font='500 13px "IBM Plex Sans","Segoe UI",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillStyle=col||L.C.ink; ctx.fillText(s,x+7,y+.5); };
  return S; }

function chaineDe(m){ const d=document.createElement('div'); d.className='chaine'; d.innerHTML=m.map((q,i)=>(i?'<b aria-hidden="true">→</b>':'')+'<span></span>').join(''); d.querySelectorAll('span').forEach((n,i)=>n.textContent=m[i]); return d; }
/* ---------- habillage commun d'un composant ----------
   def = { aria, etapes:[{nom, cam, echelle, legende:()=>[titre,texte], dessine(S,dt), etiquettes(S), entree()}],
           reglages:html, voir:{étape:[noms data-r visibles]}, mesures:()=>[[nom,valeur,couleur]…], courbe(ctx,W,H), info, pas(dt,étape) } */
function bloc(el,def){
  el.innerHTML='<div class="panel"><div class="etapes" style="--n:'+(def.etapes.length===4?2:3)+'" role="group" aria-label="Étapes">'+def.etapes.map((e,i)=>'<button type="button" aria-pressed="'+(i===0)+'"><i>'+(i+1)+'</i>'+e.nom+'</button>').join('')+'</div>'+
    '<div class="view"><canvas role="img"></canvas><div class="depth">Glisse pour tourner</div><div class="scale"></div></div>'+
    '<div class="caption" aria-live="polite"><b></b><span></span></div><div class="lc">'+def.reglages+'</div><div class="mesures"></div>'+(def.courbe?'<div class="courbe"><canvas aria-label="Courbes en fonction du temps"></canvas></div>':'')+'<button type="button" class="primary suite"></button><div class="infobar"></div><div class="infobox" hidden></div></div>';
  const $=s=>el.querySelector(s), cv=$('.view canvas'), S=scene(cv,def), B={el,S,etape:0,$,r:n=>el.querySelector('[data-r="'+n+'"]')}; cv.setAttribute('aria-label',def.aria);
  L.infoBar($('.infobar'),$('.infobox'),Object.keys(def.info),def.info);
  const bt=[...el.querySelectorAll('.etapes button')], suite=$('.suite'); let voile=0, cible=0, tm=1, dern='', dm='';
  B.legende=()=>{ const l=def.etapes[B.etape].legende(), k=l.join('|'); if(k===dern) return; dern=k; $('.caption b').textContent=l[0]; $('.caption span').textContent=l[1]; };
  function poser(i){ B.etape=i; const e=def.etapes[i]; S.vue(JSON.parse(JSON.stringify(e.cam))); bt.forEach((b,k)=>b.setAttribute('aria-pressed',k===i)); el.querySelectorAll('.chaine span').forEach((n,k)=>n.className=k===i?'ici':k<i?'vu':''); $('.scale').textContent=e.echelle||''; $('.scale').hidden=!e.echelle;
    el.querySelectorAll('.lc [data-r]').forEach(n=>{ n.hidden=!def.voir[i].includes(n.dataset.r); }); suite.hidden=i===def.etapes.length-1; if(!suite.hidden) suite.textContent='Suivant : '+def.etapes[i+1].nom.toLowerCase()+' →'; if(def.courbe) $('.courbe').hidden=!!e.sansCourbe; if(e.entree) e.entree(); B.legende(); }
  B.aller=i=>{ if(i===B.etape&&!voile) return; if(L.reduce){ poser(i); return; } cible=i; voile=voile>0?voile:.0001; };
  bt.forEach((b,i)=>b.onclick=()=>B.aller(i)); suite.onclick=()=>{ B.aller(B.etape+1); };
  if(def.etapes.length===5) $('.etapes').classList.add('cinq');
  if(def.etapes[0].m) $('.view').after(chaineDe(def.etapes.map(e=>e.m)));
  if(def.monte) def.monte(B); poser(0);
  const cc=def.courbe?$('.courbe canvas').getContext('2d'):null;
  L.onFrame(dt=>{ if(voile>0){ const av=voile; voile+=dt*2.2; if(av<.5&&voile>=.5) poser(cible); if(voile>=1) voile=0; }
    S.zoom=voile<=0?1:voile<.5?1-voile*1.2:1+(1-voile)*.6; const e=def.etapes[B.etape]; def.pas(dt,B.etape); S.debut(dt); e.dessine(S,dt); S.fin(); if(S.actif&&e.etiquettes&&!voile) e.etiquettes(S);
    L.vignette(S.ctx,S.W,S.H); if(voile>0){ S.ctx.fillStyle='rgba(5,8,11,'+Math.max(0,1-Math.abs(voile-.5)*2.4)+')'; S.ctx.fillRect(0,0,S.W,S.H); }
    if(cc){ const c=cc.canvas,W=c.parentElement.clientWidth,H=def.hCourbe||96,dd=Math.min(2,devicePixelRatio||1); if(c.width!==Math.round(W*dd)){ c.width=Math.round(W*dd); c.height=H*dd; c.style.height=H+'px'; } cc.setTransform(dd,0,0,dd,0,0); cc.fillStyle='#070B0F'; cc.fillRect(0,0,W,H); def.courbe(cc,W,H); }
    tm+=dt; if(tm>.12){ tm=0; const h=def.mesures(B.etape).map(m=>'<div><span>'+m[0]+'</span><b'+(m[2]?' style="color:'+m[2]+'"':'')+'>'+m[1]+'</b></div>').join(''); if(h!==dm){ dm=h; $('.mesures').innerHTML=h; } B.legende(); } },el);
  return B; }
/* ---------- film : une histoire en courts chapitres, qui part de zéro ----------
   def = { aria, chapitres:[{d:secondes, cam:[yaw,pitch,dist,[x,y,z]], t:titre, x:texte, m:maillon de la chaîne cause → effet, echelle, voir:[réglages], courbe:bool}],
           dessine(S,F,dt), etiquettes(S,F), mesures(F), pas(F,dt), reglages:html, monte(B,F), info, courbe }
   F = {c:chapitre, s:avancement 0-1, t:temps}. t et x peuvent être des fonctions. */
function film(el,def){ const ch=def.chapitres, F={c:0,s:0,t:0}, val=v=>typeof v==='function'?v(F):v; let rem=[0,0], cv=ch[0].cam, B=null;
  const camO=c=>({yaw:c[0],pitch:c[1],dist:c[2],cible:c[3].slice()}), noms=[...new Set(((def.reglages||'').match(/data-r="([^"]+)"/g)||[]).map(q=>q.slice(8,-1)))];
  B=bloc(el,{aria:def.aria,ratio:def.ratio,ratioTel:def.ratioTel,info:def.info,courbe:def.courbe,hCourbe:def.hCourbe,voir:[['film',...noms]],
    reglages:'<div class="film" data-r="film"><button type="button" aria-label="Chapitre précédent">←</button><span></span><button type="button" class="primary">Suite →</button><button type="button">Revoir</button></div>'+(def.reglages||''),
    mesures:()=>def.mesures?def.mesures(F):[], pas(dt){ F.t+=dt; F.s=Math.min(1,F.s+dt/ch[F.c].d); if(def.pas) def.pas(F,dt); },
    etapes:[{nom:'',cam:camO(ch[0].cam),legende:()=>[val(ch[F.c].t),val(ch[F.c].x)],
      dessine(S,dt){ const v=ch[F.c].cam,k=1-Math.exp(-dt*2.4),c=S.cam; if(!def.cam){ c.dist+=(v[2]-c.dist)*k; c.cible=c.cible.map((q,n)=>q+(v[3][n]-q)*k); c.yaw+=rem[0]*k; c.pitch+=rem[1]*k; rem=rem.map(q=>q*(1-k)); } else def.cam(S,F,dt); def.dessine(S,F,dt); },
      etiquettes(S){ if(def.etiquettes) def.etiquettes(S,F); } }] });
  el.querySelector('.etapes').hidden=true; const b=B.r('film').children, ml=ch.map((c,i)=>[c.m,i]).filter(q=>q[0]);
  if(ml.length)el.querySelector('.view').after(chaineDe(ml.map(q=>q[0])));
  B.jouer=c=>{ c=L.clamp(c,0,ch.length-1); const v=ch[c].cam; rem=[v[0]-cv[0]+(c===F.c?rem[0]:0),v[1]-cv[1]+(c===F.c?rem[1]:0)]; cv=v; const av=F.c; F.c=c; F.s=0; b[1].textContent=(c+1)+' / '+ch.length; b[0].disabled=c===0; b[2].disabled=c===ch.length-1;
    noms.forEach(n=>{ el.querySelectorAll('[data-r="'+n+'"]').forEach(q=>q.hidden=!(ch[c].voir||[]).includes(n)); }); const sc=el.querySelector('.scale'); sc.hidden=!ch[c].echelle; sc.textContent=ch[c].echelle||''; const co=el.querySelector('.courbe'); if(co) co.hidden=!ch[c].courbe;
    el.querySelectorAll('.chaine span').forEach((n,i)=>n.className=ml[i][1]<=c?(ml.filter(q=>q[1]<=c).length-1===i?'ici':'vu'):''); if(def.entree) def.entree(F,av); B.legende(); };
  b[0].onclick=()=>B.jouer(F.c-1); b[2].onclick=()=>B.jouer(F.c+1); b[3].onclick=()=>B.jouer(F.c); if(def.monte) def.monte(B,F); B.jouer(0); B.F=F; return B; }
/* nombre lisible, à la française : nb(0.0123,'A') → 12,3 mA */
function nb(v,u){ const a=Math.abs(v); if(a<1e-15) return '0 '+u; const P=[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n']]; const q=P.find(p=>a>=p[0]*.9995)||P[6]; const x=v/q[0]; return x.toLocaleString('fr-FR',{maximumFractionDigits:Math.abs(x)>=99.95?0:Math.abs(x)>=9.995?1:2}).replace('-','−')+' '+q[1]+u; }
/* pinceau : dessiner un niveau entier agrandi k fois, décalé de o, avec une transparence al (zoom continu entre niveaux emboîtés) */
function pinceau(S,k,o,al){ const q=p=>[o[0]+p[0]*k,o[1]+p[1]*k,o[2]+p[2]*k], m=e=>Object.assign({},e,{a:(e&&e.a!==undefined?e.a:1)*al}); return {k,al,q, sph:(p,r,c,e)=>S.sph(q(p),r*k,c,m(e)), cyl:(a,b,r,c,e)=>S.cyl(q(a),q(b),r*k,c,m(e)), boite:(c0,s,c,e)=>S.boite(q(c0),s.map(v=>v*k),c,m(e)), fleche:(a,b,r,c,e)=>S.fleche(q(a),q(b),r*k,c,m(e)), mesh:(g,c,e)=>S.mesh(g,c,Object.assign(m(e),{pos:q((e&&e.pos)||[0,0,0]),ech:k*((e&&e.ech)||1)})), halo:(p,r,c,f)=>S.halo(q(p),r*k,c,f*al), elec(p,r){ this.sph(p,r,'#FF4A40',{e:.55}); this.halo(p,r*3.4,'#FF3D33',.5); } }; }
/* emboite : dessine la position zc (0, 0,4, 1…) dans une pile de niveaux nv[i](pinceau,i), fo[i] = point du niveau i où vit le niveau i+1 */
function emboite(S,zc,nv,fo,st){ const i=Math.min(nv.length-2,Math.floor(zc)), q=zc-i; if(q<1e-4||zc>=nv.length-1){ const n=Math.round(zc); nv[n](pinceau(S,1,[0,0,0],1),n); return; } const e=L.ease(q), f=fo[i], k1=Math.pow(st,e), k2=Math.pow(st,e-1), a1=1-L.clamp((q-.3)/.45,0,1), a2=L.clamp((q-.3)/.5,0,1); if(a1>.01) nv[i](pinceau(S,k1,f.map(v=>v*(1-e)-v*k1),a1),i); if(a2>.01) nv[i+1](pinceau(S,k2,f.map(v=>v*(1-e)),a2),i+1); }
window.Labo3D={pinceau,emboite,dalle,scene,bloc,film,surface,tour,tube,nb,add,sub,norm,cross,dot,len};
})();
