/* Sciences animées — habillage commun des animations à plat (maths, courbes). À charger après labo.js, avant les blocs qui s'en servent.
   Le dessin se fait en pixels réels (W × H changent avec l'écran) : une police de 13 px reste lisible sur téléphone.
   Labo2D.bloc(el,def) : def = { aria, ratio, ratioTel, dessine(D,F,dt), info,
       chapitres:[{d:secondes, t:titre, x:texte, m:maillon, voir:[réglages]}]   → film avec Suite / Revoir (sinon legende:()=>[titre,texte])
       reglages:html (éléments data-r), monte(B,F), mesures(F), pas(F,dt), entree(F) }
     D = {x:contexte, W, H, tel} · F = {c:chapitre, s:avancement 0-1, t:temps}
   Aussi : formule (exposants : 'e^{iθ}') · lignes(D,s,[[formule,couleur,taille]],zone) · trace(D,k=>[x,y],couleur) · zones(D) (deux vues) · plan(D,zone,o,u,pas)
   Aides : Labo2D.ap(s,a,b) apparition douce · texte(D,s,x,y,taille,col,align,alpha) (rétrécit si trop large) · fl(D,x0,y0,x1,y1,col,ép) · axe(D,…) */
(function(){
const L=window.Labo, POL='"IBM Plex Sans","Segoe UI",sans-serif';
const ap=(s,a,b)=>L.ease(L.clamp((s-a)/(b-a),0,1));
function texte(D,s,px,py,t,col,al,a,max){ const x=D.x; if(a!==undefined&&a<=.01) return 0; x.save(); x.globalAlpha=a===undefined?1:a; x.font='500 '+t+'px '+POL; const m=max||D.W-24; let w=x.measureText(s).width; if(w>m){ t*=m/w; x.font='500 '+t+'px '+POL; w=m; } x.textAlign='left'; x.textBaseline='middle'; x.fillStyle=col||L.C.ink; const g=al==='center'?px-w/2:al==='right'?px-w:px; x.fillText(s,L.clamp(g,6,Math.max(6,D.W-w-6)),py); x.restore(); return w; }
function fl(D,a,b,c,d,col,ep,al){ const x=D.x,l=Math.hypot(c-a,d-b); if(l<2) return; const u=(c-a)/l,v=(d-b)/l,t=Math.min(l*.5,5+ep*2.4); x.save(); x.globalAlpha=al===undefined?1:al; L.line(x,a,b,c-u*t*.8,d-v*t*.8,col,ep); L.poly(x,[c,d,c-u*t-v*t*.55,d-v*t+u*t*.55,c-u*t+v*t*.55,d-v*t-u*t*.55],col); x.restore(); }
function bloc(el,def){ const ch=def.chapitres, F={c:0,s:0,t:0}, val=v=>typeof v==='function'?v(F):v;
  el.innerHTML='<div class="panel"><div class="view"><canvas role="img"></canvas></div><div class="caption" aria-live="polite"><b></b><span></span></div><div class="lc">'+(ch?'<div class="film"><button type="button" aria-label="Chapitre précédent">←</button><span></span><button type="button" class="primary">Suite →</button><button type="button">Revoir</button></div>':'')+(def.reglages||'')+'</div><div class="mesures"></div><div class="infobar"></div><div class="infobox" hidden></div></div>';
  const $=s=>el.querySelector(s), cv=$('canvas'), x=cv.getContext('2d'), D={x,W:640,H:360,tel:false,cv}, B={el,D,F,$,r:n=>$('[data-r="'+n+'"]')}; let d=1; cv.setAttribute('aria-label',def.aria);
  function fit(){ const av=cv.parentElement.clientWidth||640, tel=av<520, r=tel?(def.ratioTel||.95):(def.ratio||.56), w=Math.max(220,Math.min(av,Math.max(260,innerHeight-190)/r)); d=Math.min(2,devicePixelRatio||1); const k=Math.round(w)+'/'+d+'/'+r; if(k===cv._k) return; cv._k=k; D.W=Math.round(w); D.H=Math.round(w*r); D.tel=tel; cv.style.cssText+=';aspect-ratio:auto;margin-inline:auto;width:'+D.W+'px;height:'+D.H+'px'; cv.width=D.W*d; cv.height=D.H*d; }
  fit(); addEventListener('resize',fit); if(window.ResizeObserver) new ResizeObserver(fit).observe(cv.parentElement);
  L.infoBar($('.infobar'),$('.infobox'),Object.keys(def.info),def.info);
  let dern='', dm='', tm=1; B.legende=()=>{ const l=ch?[val(ch[F.c].t),val(ch[F.c].x)]:def.legende(F), k=l.join('|'); if(k===dern) return; dern=k; $('.caption b').textContent=l[0]; $('.caption span').textContent=l[1]; };
  if(ch){ const b=$('.film').children, ml=ch.map((c,i)=>[c.m,i]).filter(q=>q[0]);
    if(ml.length){ const c=document.createElement('div'); c.className='chaine'; c.innerHTML=ml.map((q,i)=>(i?'<b aria-hidden="true">→</b>':'')+'<span></span>').join(''); c.querySelectorAll('span').forEach((n,i)=>n.textContent=ml[i][0]); $('.view').after(c); }
    B.jouer=c=>{ F.c=L.clamp(c,0,ch.length-1); F.s=0; b[1].textContent=(F.c+1)+' / '+ch.length; b[0].disabled=F.c===0; b[2].disabled=F.c===ch.length-1; const n=ml.filter(q=>q[1]<=F.c).length-1; el.querySelectorAll('.chaine span').forEach((q,i)=>q.className=i===n?'ici':i<n?'vu':''); el.querySelectorAll('.lc [data-r]').forEach(q=>q.hidden=!(ch[F.c].voir||[]).includes(q.dataset.r)); if(def.entree) def.entree(F); B.legende(); };
    b[0].onclick=()=>B.jouer(F.c-1); b[2].onclick=()=>B.jouer(F.c+1); b[3].onclick=()=>B.jouer(F.c); }
  if(def.monte) def.monte(B,F); if(ch) B.jouer(0); else B.legende();
  L.onFrame(dt=>{ F.t+=dt; if(ch) F.s=L.reduce?1:Math.min(1,F.s+dt/ch[F.c].d); if(def.pas) def.pas(F,dt); x.setTransform(d,0,0,d,0,0); L.bgLab(x,D.W,D.H); def.dessine(D,F,dt);
    tm+=dt; if(tm>.1){ tm=0; const h=def.mesures?def.mesures(F).map(m=>'<div><span>'+m[0]+'</span><b'+(m[2]?' style="color:'+m[2]+'"':'')+'>'+m[1]+'</b></div>').join(''):''; if(h!==dm){ dm=h; $('.mesures').innerHTML=h; } B.legende(); } },el);
  return B; }
/* nombre à la française, avec au plus n décimales */
const nb=(v,n)=>{ const r=+v.toFixed(n===undefined?1:n); return (Object.is(r,-0)?0:r).toLocaleString('fr-FR',{maximumFractionDigits:3}).replace('-','−'); };
/* formule avec exposants et indices : 'e^{iθ}', 'x_{0}' */
function formule(D,s,px,py,t,col,al,a,max){ if(a!==undefined&&a<=.01) return 0; const x=D.x, M=[]; s.replace(/([\^_])\{([^}]*)\}|([^\^_]+|[\^_])/g,(m,k,u,n)=>{ M.push(k?[u,k==='^'?-.42:.28,.68]:[n,0,1]); return m; });
  const larg=T=>M.reduce((w,q)=>{ x.font='500 '+T*q[2]+'px '+POL; return w+x.measureText(q[0]).width; },0); x.save(); let w=larg(t); const m=max||D.W-24; if(w>m){ t*=m/w; w=larg(t); } x.globalAlpha=a===undefined?1:a; x.textAlign='left'; x.textBaseline='middle'; x.fillStyle=col||L.C.ink; let g=L.clamp(al==='center'?px-w/2:al==='right'?px-w:px,6,Math.max(6,D.W-w-6)); for(const q of M){ x.font='500 '+t*q[2]+'px '+POL; x.fillText(q[0],g,py+q[1]*t); g+=x.measureText(q[0]).width; } x.restore(); return w; }
/* lignes de calcul qui apparaissent une à une dans la zone z (toute l'image par défaut) : T=[[formule,couleur,taille]] */
function lignes(D,s,T,z,t0){ z=z||{x:0,y:0,w:D.W,h:D.H}; const h=z.h/(T.length+.6), t=Math.min(t0||24,z.w/17,h*.5), m=z.w-20; T.forEach((q,i)=>{ const a=ap(s,i/T.length*.9,i/T.length*.9+.1); formule(D,q[0],z.x+z.w/2,z.y+h*(i+.8)+(1-a)*10,t*(q[2]||1),q[1],'center',a,m); }); }
/* trait qui passe par f(k)=[x,y] pour k de 0 à 1 (n morceaux) */
function trace(D,f,col,ep,al,n){ const x=D.x; n=n||200; x.save(); x.globalAlpha=al===undefined?1:al; x.beginPath(); for(let i=0;i<=n;i++){ const p=f(i/n); x.lineTo(p[0],p[1]); } x.strokeStyle=col; x.lineWidth=ep||2.4; x.lineJoin='round'; x.stroke(); x.restore(); }
/* deux zones : côte à côte sur grand écran (part k à gauche), l'une sous l'autre sur téléphone (part kt en haut) */
function zones(D,k,kt){ const {W,H}=D; k=k||.42; kt=kt||.56; return D.tel?[{x:0,y:0,w:W,h:H*kt},{x:0,y:H*kt,w:W,h:H*(1-kt)}]:[{x:0,y:0,w:W*k,h:H},{x:W*k,y:0,w:W*(1-k),h:H}]; }
/* axes du plan complexe dans la zone z, origine o, échelle u */
function plan(D,z,o,u,pas){ const x=D.x; if(pas) for(let i=Math.ceil((z.x+8-o[0])/u/pas);o[0]+i*u*pas<z.x+z.w-8;i++) for(let j=Math.ceil((o[1]-z.y-z.h+8)/u/pas);o[1]-j*u*pas>z.y+8;j++) L.sph(x,o[0]+i*u*pas,o[1]-j*u*pas,1.2,'#5A6B7B'); fl(D,z.x+10,o[1],z.x+z.w-10,o[1],'#93A1B0',1.4); fl(D,o[0],z.y+z.h-8,o[0],z.y+8,'#6FB6FF',1.4); }
window.Labo2D={bloc,ap,texte,fl,nb,formule,lignes,trace,zones,plan};
})();
