/* Bloc « saut-electron » : un électron qui saute de couche en absorbant un photon, puis redescend en rendant la lumière.
   Atome d'hydrogène, couches n = 1 à 5. Énergies E = −13,6 eV ÷ n², longueurs d'onde par la formule de Rydberg (dans le vide).
   Trois façons de voir l'électron :
   - nuage : densité de toute la couche n (somme des |ψ|² de ses orbitales, calculée), dont la phase tourne sans changer la probabilité ;
   - points : des endroits où on le trouverait si on le cherchait, tirés au hasard selon cette densité ;
   - onde de Bohr : l'ancien modèle de de Broglie, une onde stationnaire de n longueurs d'onde sur un cercle (2πr = nλ).
   Lumière : photons qui traversent l'atome ; ceux qui ont l'énergie exacte d'un saut sont absorbés, puis l'atome les rend dans
   une direction au hasard. L'écran du bas reçoit le reste : un spectre avec des raies sombres. Aucune dépendance. */
Labo.defineBloc('saut-electron',{
  titre:'Un électron qui saute de couche : absorber et rendre la lumière',
  mount(el){
    const L=Labo, C=L.C, clamp=L.clamp, POS='#FF8A80', NEG='#6FB6FF', ROUGE='#FF4A40';
    const nf=(v,d)=>v.toFixed(d).replace('.',',');
    el.innerHTML='<div class="panel">'+
      '<div class="view"><canvas style="aspect-ratio:400/330;cursor:grab;touch-action:none" aria-label="Atome d’hydrogène en 3D avec ses couches translucides ; la couche où se trouve l’électron est teintée de rouge ; des photons traversent l’atome, ceux de la bonne énergie font monter l’électron dans une couche plus haute, qui se teinte à son tour ; à droite les niveaux d’énergie, en bas le spectre reçu par l’écran"></canvas></div>'+
      '<div class="lc">'+
        '<div class="seg" role="group" aria-label="Angle de vue" data-g="angle"><button type="button" data-v="coupe" aria-pressed="true">Vue en coupe</button><button type="button" data-v="3d" aria-pressed="false">Vue 3D</button></div>'+
        '<div class="seg" role="group" aria-label="Voir l’électron comme" data-g="vue"><button type="button" data-v="nuage" aria-pressed="true">Nuage</button><button type="button" data-v="points" aria-pressed="false">Points</button><button type="button" data-v="bohr" aria-pressed="false">Onde de Bohr</button></div>'+
        '<div class="seg" role="group" aria-label="Gaz d’hydrogène" data-g="gaz"><button type="button" data-v="1" aria-pressed="true">Gaz froid (n = 1)</button><button type="button" data-v="2" aria-pressed="false">Gaz chaud (n = 2)</button></div>'+
        '<div class="seg" role="group" aria-label="Lumière envoyée" data-g="lum"><button type="button" data-v="blanc" aria-pressed="true">Lumière blanche</button><button type="button" data-v="une" aria-pressed="false">Une couleur</button></div>'+
        '<button type="button" data-a="play" class="primary">Pause</button>'+
        '<div class="seg" role="group" aria-label="Raies" data-g="raie"></div>'+
        '<label class="slider"><span>Photon</span><input type="range" min="90" max="700" step="0.1" value="656.5" disabled><strong>656,5 nm</strong></label>'+
      '</div>'+
      '<div class="caption" aria-live="polite"><b></b><span></span></div>'+
      '<div class="infobar"></div><div class="infobox" hidden></div></div>';
    const $=s=>el.querySelector(s), cv=el.querySelector('canvas'), cb=$('.caption b'), cs=$('.caption span');
    const INFO={
      coupe:['La vue en coupe','On coupe l’atome en deux par un plan qui passe par le noyau, et on regarde ce plan de face. Chaque couche devient un anneau. En mode « Nuage », plus une zone est rouge, plus on a de chances d’y trouver l’électron (probabilité à cette distance du noyau, calculée pour toute la couche). On voit que l’électron de la couche 1 est tout près du noyau, celui de la couche 2 bien plus loin, sur un anneau large et flou : la couche n’est pas un trait, c’est une zone. Pendant un saut, la zone rouge glisse d’un anneau à l’autre en se balançant de haut en bas, au rythme de la lumière.'],
      couches:['Les couches de l’hydrogène','L’électron de l’hydrogène ne peut avoir que certaines énergies : E = −13,6 eV ÷ n², avec n = 1, 2, 3… Couche 1 : −13,6 eV ; couche 2 : −3,40 eV ; couche 3 : −1,51 eV. Plus n est grand, plus le nuage est loin du noyau : la sphère de chaque couche est dessinée au rayon de Bohr, n² × 0,053 nm. Ce n’est pas une surface où l’électron roule : le nuage déborde de part et d’autre. Une couche translucide sans rouge est une place libre, où l’électron pourrait aller.'],
      nuage:['Le nuage, une onde de probabilité','L’électron est décrit par une onde. Le carré de cette onde donne la probabilité de le trouver à chaque endroit : c’est la densité du nuage. Les couleurs rouge et bleu sont le signe de l’onde ; un signe négatif n’est pas une probabilité négative, c’est le carré qui compte. Dans une couche, la phase de l’onde tourne sans cesse (le nuage passe du rouge au bleu), mais la probabilité, elle, ne bouge pas : c’est un état stationnaire. Pendant un saut, l’électron est dans un mélange de deux couches : ce mélange se balance d’un côté à l’autre du noyau au rythme de la lumière. C’est comme ça que la lumière le pousse.'],
      points:['Que représente un point ?','Un endroit où on trouverait l’électron si on le cherchait à cet instant. Entre deux mesures, il n’a pas de position précise : il ne se « téléporte » pas, il est étalé sur tout son nuage. Les points sont tirés au hasard selon la vraie densité de la couche ; ils s’accumulent et dessinent le nuage. Quand l’électron change de couche, les nouveaux points tombent plus loin du noyau.'],
      bohr:['L’onde de Bohr et de Broglie (2πr = nλ)','En 1924, Louis de Broglie propose qu’un électron de vitesse v est une onde de longueur λ = h ÷ (m v). Sur un cercle, l’onde doit se refermer sur elle-même après un tour : le tour doit contenir un nombre entier de longueurs d’onde, 2πr = n λ (et pas n λ ÷ 2 : ça, c’est pour une corde attachée à ses deux bouts, qui n’a pas besoin de se refermer). Ça redonne les couches de Bohr : r = n² × 0,053 nm et λ = n × 0,332 nm. Ce modèle donne les bonnes énergies pour l’hydrogène, mais il est faux en détail : l’électron n’est pas sur un cercle. Le vrai atome, c’est le nuage.'],
      saut:['Pourquoi seulement certaines couleurs','L’énergie d’un photon dépend de sa couleur : E (eV) ≈ 1 240 ÷ λ (nm). L’électron n’absorbe un photon que si cette énergie est exactement l’écart entre sa couche et une couche plus haute. Depuis la couche 1, le plus petit saut (vers la couche 2) coûte 10,2 eV : un photon ultraviolet de 121,6 nm. Aucune couleur visible ne suffit : l’hydrogène froid est transparent. Depuis la couche 2, les sauts coûtent 1,89 eV (656 nm, rouge), 2,55 eV (486 nm, bleu-vert), 2,86 eV (434 nm, violet) : ce sont les raies de Balmer.'],
      retour:['Où va la lumière absorbée ?','Un atome isolé ne garde pas l’énergie : en quelques nanosecondes (1,6 ns pour 2p → 1s), l’électron redescend et émet un photon, parfois en plusieurs marches. Ce photon part dans une direction au hasard. Presque aucun ne repart vers l’écran : à cette couleur, l’écran reçoit moins de lumière, d’où une raie sombre. C’est ainsi qu’on lit la composition des étoiles : la raie rouge de l’hydrogène à 656 nm est la raie C de Fraunhofer du spectre du Soleil. Dans l’ion nickel de la page « nickel », au contraire, l’énergie part en chaleur, car ses voisins l’absorbent avant.'],
      simplif:['Ce qui est simplifié','Tout est très ralenti. Les raies sont élargies : on absorbe à ± 1,5 nm de la raie, alors qu’une vraie raie d’hydrogène fait moins de 0,1 nm de large (effet Doppler d’un gaz chaud). On montre un seul atome, qui représente tout le gaz ; seules les couches 1 à 5 sont dessinées. Dans un gaz chaud, les chocs remettent sans cesse des atomes en couche 2 : ici l’atome ne redescend jamais sous sa couche de départ. Les marches de la descente sont tirées au hasard, sans les vraies probabilités. Le nuage d’une couche est la moyenne de toutes ses orbitales (s, p, d…), qui est ronde ; une orbitale seule ne l’est pas.']
    };
    L.infoBar($('.infobar'),$('.infobox'),Object.keys(INFO),INFO);

    /* ---------- physique de l'hydrogène ---------- */
    const NMAX=5, RY=13.6057, E=n=>-RY/(n*n), LAMR=91.1763;               /* 1/λ = R_H (1/n² − 1/m²), R_H = 1,09678·10⁷ m⁻¹ */
    const lamT=(a,b)=>LAMR/(1/(a*a)-1/(b*b));
    const NOMC=l=>l<380?'ultraviolet, invisible':l<450?'violet':l<490?'bleu':l<520?'bleu-vert':l<565?'vert':l<590?'jaune':l<625?'orange':l<=750?'rouge':'infrarouge';
    /* densité radiale de toute la couche n : Σ_l (2l+1)·r²R_nl² / n², rayons en a₀ ; puis tirage par fonction de répartition */
    function laguerre(k,a,x){ let l0=1,l1=1+a-x; if(k===0) return l0; for(let i=1;i<k;i++){ const l2=((2*i+1+a-x)*l1-(i+a)*l0)/(i+1); l0=l1; l1=l2; } return l1; }
    const COUCHE={};
    for(let n=1;n<=NMAX;n++){ const rmax=n*n*2.6+6, N=900, dr=rmax/N, P=new Float64Array(N);
      for(let l=0;l<n;l++){ const f=new Float64Array(N); let s=0; for(let i=0;i<N;i++){ const r=(i+.5)*dr, x=2*r/n, R=Math.pow(x,l)*Math.exp(-r/n)*laguerre(n-l-1,2*l+1,x); f[i]=r*r*R*R; s+=f[i]; }
        for(let i=0;i<N;i++) P[i]+=(2*l+1)*f[i]/s/(n*n); }
      const cdf=new Float64Array(N); let a=0; for(let i=0;i<N;i++){ a+=P[i]; cdf[i]=a; }
      let seed=97+n*31; const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
      const tire=()=>{ const u=rnd(); let lo=0,hi=N-1; while(lo<hi){ const m=(lo+hi)>>1; if(cdf[m]<u) lo=m+1; else hi=m; } const r=(lo+rnd())*dr, z=2*rnd()-1, ph=2*Math.PI*rnd(), s=Math.sqrt(1-z*z); return [r*s*Math.cos(ph),r*s*Math.sin(ph),r*z]; };
      const pts=[]; for(let i=0;i<420;i++) pts.push(tire());
      let pm=0; for(let i=0;i<N;i++) pm=Math.max(pm,P[i]); const Pn=new Float32Array(N); for(let i=0;i<N;i++) Pn[i]=P[i]/pm;
      const sph=[]; const M=n===1?60:90+n*30, ga=Math.PI*(3-Math.sqrt(5)); for(let i=0;i<M;i++){ const z=1-2*(i+.5)/M, s=Math.sqrt(1-z*z), ph=i*ga; sph.push([s*Math.cos(ph),s*Math.sin(ph),z]); }
      COUCHE[n]={pts,sph,tire,Pn,dr,N}; }

    /* ---------- vue 3D : rotation au doigt, projection ---------- */
    const V=L.setup(cv,400,330), cam={yaw:-.12,pitch:.38,yaw0:-.12,drag:null,user:false};
    cv.addEventListener('pointerdown',e=>{ if(angle!=='3d') return; cam.drag=[e.clientX,e.clientY]; cam.user=true; cv.setPointerCapture(e.pointerId); cv.style.cursor='grabbing'; });
    cv.addEventListener('pointermove',e=>{ if(!cam.drag) return; cam.yaw+=(e.clientX-cam.drag[0])*.01; cam.pitch=clamp(cam.pitch+(e.clientY-cam.drag[1])*.01,-1.2,1.4); cam.drag=[e.clientX,e.clientY]; });
    ['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{ cam.drag=null; cv.style.cursor='grab'; }));
    const CX=150, CY=138, S=4.5, F=90;
    function P(p){ const cy=Math.cos(cam.yaw), sy=Math.sin(cam.yaw), x1=p[0]*cy-p[1]*sy, y1=p[0]*sy+p[1]*cy, cp=Math.cos(cam.pitch), sp=Math.sin(cam.pitch);
      const d=y1*cp-p[2]*sp, up=p[2]*cp+y1*sp, k=F/(F+d); return [CX+x1*S*k, CY-up*S*k, k, d]; }

    /* ---------- couleurs des photons ---------- */
    const gg=(l,mu,s1,s2)=>{ const q=(l-mu)/(l<mu?s1:s2); return Math.exp(-.5*q*q); };
    const xb=l=>1.056*gg(l,599.8,37.9,31)+.362*gg(l,442,16,26.7)-.065*gg(l,501.1,20.4,26.2), yb=l=>.821*gg(l,568.8,46.9,40.5)+.286*gg(l,530.9,16.3,31.1), zb=l=>1.217*gg(l,437,11.8,36)+.681*gg(l,459,26,13.8);
    const gam=u=>{ u=clamp(u,0,1); return u<=.0031308?12.92*u:1.055*Math.pow(u,1/2.4)-.055; };
    const PURE={}; const pure=l=>{ const k=Math.round(l); if(PURE[k]) return PURE[k]; if(k<380) return PURE[k]='#9A8CFF'; if(k>750) return PURE[k]='#7A3434';
      const L2=clamp(k,385,660), X=xb(L2), Y=yb(L2), Z=zb(L2), c=[3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.204*Y+1.057*Z].map(v=>Math.max(0,v)), m=Math.max(...c);
      let r=c.map(v=>v/m+(1-v/m)*.12); if(k>660){ const f=Math.max(.3,1-(k-660)/100*.7); r=r.map(v=>v*f); }
      return PURE[k]='#'+r.map(v=>('0'+Math.round(255*gam(v)).toString(16)).slice(-2)).join(''); };

    /* ---------- état ---------- */
    let angle='coupe', vue='nuage', g=1, lum='blanc', lam=656.5, play=true, t=0;
    let niv=1, tr=null, attente=0;            /* tr = {de,a,t,dur,lam,emis} */
    const occ=[0,1,0,0,0,0];                  /* teinte rouge de chaque couche (0 à 1) */
    let ph=[], em=[], flash=[], pts=[], tirage=0;
    const NB=160; let arr=[];
    const XMIN=-31, XMAX=31, VIT=19, TOL=1.5;
    const raieCible=l=>{ for(let m=g+1;m<=NMAX;m++){ if(Math.abs(l-lamT(g,m))<TOL) return m; } return 0; };
    function majRaies(){ const z=$('[data-g=raie]'); z.innerHTML=''; for(let m=g+1;m<=NMAX;m++){ const l=lamT(g,m), b=document.createElement('button'); b.type='button'; b.textContent=g+'→'+m+' · '+nf(l,1)+' nm'; b.setAttribute('aria-pressed',Math.abs(l-lam)<.05);
        b.onclick=()=>{ lam=+l.toFixed(1); sl.value=lam; majLam(); if(lum!=='une') choisir('lum','une'); }; z.appendChild(b); } }
    function reset(){ niv=g; tr=null; attente=0; for(let n=0;n<=NMAX;n++) occ[n]=n===g?1:0; ph=[]; em=[]; pts=[]; arr=[]; legende(); }
    function legende(note){ const sp=lum==='une';
      if(tr&&!tr.emis) cb.textContent='Absorption : l’électron monte de la couche '+tr.de+' à la couche '+tr.a+' ('+nf(E(tr.a)-E(tr.de),2)+' eV, '+nf(tr.lam,1)+' nm)';
      else if(tr) cb.textContent='Émission : l’électron redescend de la couche '+tr.de+' à la couche '+tr.a+' et rend un photon de '+nf(tr.lam,1)+' nm ('+NOMC(tr.lam)+')';
      else if(niv>g) cb.textContent='L’électron est dans la couche '+niv+' : il va redescendre';
      else cb.textContent=g===1?'Gaz froid : l’électron est dans la couche 1, la plus basse':'Gaz chaud : l’électron est dans la couche 2';
      if(sp){ const m=raieCible(lam), Eph=1239.84/lam; cs.textContent='Photon de '+nf(lam,1)+' nm ('+NOMC(lam)+', '+nf(Eph,2)+' eV). '+(m?'C’est exactement l’écart entre la couche '+g+' et la couche '+m+' : il est absorbé.':'Aucun écart entre la couche '+g+' et une couche plus haute ne vaut '+nf(Eph,2)+' eV : il traverse l’atome sans rien faire. Essaie les boutons de raies.'); }
      else cs.textContent=g===1?'La lampe envoie toutes les couleurs visibles (1,8 à 3,3 eV). Depuis la couche 1, le plus petit saut coûte 10,2 eV : aucun photon visible n’est absorbé, l’écran reçoit un arc-en-ciel complet. L’hydrogène froid est transparent. Passe en « Gaz chaud », ou envoie un photon ultraviolet de 121,6 nm.':'Depuis la couche 2, trois couleurs visibles ont juste l’énergie d’un saut : 656 nm (rouge, vers la couche 3), 486 nm (bleu-vert, vers 4), 434 nm (violet, vers 5). Ces photons sont absorbés, puis rendus dans n’importe quelle direction : sur l’écran, ces couleurs deviennent des raies sombres.';
      if(note) cs.textContent=note+' '+cs.textContent; }
    const groupes={};
    el.querySelectorAll('.seg[data-g]').forEach(sg=>{ const k=sg.dataset.g; if(k==='raie') return; groupes[k]=sg;
      sg.querySelectorAll('button').forEach(b=>b.onclick=()=>choisir(k,b.dataset.v)); });
    function choisir(k,v){ groupes[k].querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
      if(k==='vue'){ vue=v; pts=[]; }
      if(k==='angle'){ angle=v; cv.style.cursor=v==='3d'?'grab':'default'; }
      if(k==='gaz'){ g=+v; if(raieCible(lam)===0&&lum==='une'){ lam=+lamT(g,g+1).toFixed(1); sl.value=lam; } majRaies(); reset(); majLam(); }
      if(k==='lum'){ lum=v; sl.disabled=v!=='une'; ph=[]; arr=[]; }
      legende(); }
    const sl=$('input[type=range]'), slv=$('.slider strong');
    function majLam(){ slv.textContent=nf(lam,1)+' nm'; el.querySelectorAll('[data-g=raie] button').forEach((b,i)=>b.setAttribute('aria-pressed',Math.abs(lamT(g,g+1+i)-lam)<.06)); legende(); }
    sl.oninput=()=>{ lam=+sl.value; ph=[]; majLam(); };
    const pb=$('[data-a=play]'); pb.onclick=()=>{ play=!play; pb.textContent=play?'Pause':'Lancer'; };
    majRaies(); reset(); majLam();

    /* ---------- transitions ---------- */
    function monte(m,l){ tr={de:niv,a:m,t:0,dur:.7,lam:l,emis:false}; legende(); }
    function descend(){ let a=g; if(niv-g>=2&&Math.random()<.45) a=g+1+Math.floor(Math.random()*(niv-g-1));
      const l=lamT(a,niv); tr={de:niv,a,t:0,dur:.6,lam:l,emis:true};
      const z=2*Math.random()-1, f=2*Math.PI*Math.random(), s=Math.sqrt(1-z*z); em.push({l,u:[s*Math.cos(f),s*Math.sin(f),z],d:0,ph:Math.random()*6}); legende(); }
    function step(dt){ t+=dt; flash.forEach(f=>f.t+=dt); flash=flash.filter(f=>f.t<.5);
      for(let n=1;n<=NMAX;n++){ let c=n===niv?1:0; if(tr){ const u=L.ease(clamp(tr.t/tr.dur,0,1)); c=n===tr.de?1-u:n===tr.a?u:0; } occ[n]+=(c-occ[n])*Math.min(1,dt*10); }
      if(!play) return;
      if(tr){ tr.t+=dt; if(tr.t>=tr.dur){ niv=tr.a; tr=null; attente=0; legende(); } }
      else if(niv>g){ attente+=dt; if(attente>1.3) descend(); }
      const per=lum==='blanc'?(L.reduce?.16:.07):.4; tirage+=dt;
      while(tirage>per){ tirage-=per; const l=lum==='blanc'?380+Math.random()*320:lam; ph.push({l,x:XMIN,oy:(Math.random()-.5)*5,oz:(Math.random()-.5)*5,ph:Math.random()*6.3,m:raieCible(l)}); }
      ph.forEach(p=>{ const x0=p.x; p.x+=VIT*dt;
        if(p.m&&x0<0&&p.x>=0){ p.dead=true; flash.push({l:p.l,t:0}); if(!tr&&niv===g) monte(p.m,p.l); }
        else if(p.x>=XMAX){ p.dead=true; if(p.l>=380&&p.l<700) arr.push({l:p.l,t:0}); } });
      ph=ph.filter(p=>!p.dead);
      em.forEach(e=>e.d+=VIT*dt); em=em.filter(e=>e.d<34);
      arr.forEach(a=>a.t+=dt); arr=arr.filter(a=>a.t<.4);
      /* points : l'électron trouvé à un endroit au hasard de son nuage */
      if(vue==='points'){ const nCur=tr?(Math.random()<L.ease(clamp(tr.t/tr.dur,0,1))?tr.a:tr.de):niv; if(Math.random()<dt*14) pts.push({p:COUCHE[nCur].tire(),n:nCur,age:0}); }
      pts.forEach(q=>q.age+=dt); pts=pts.filter(q=>q.age<4);
    }

    /* carte de la coupe : chance de trouver l'électron à chaque distance du noyau (densité radiale de la couche, normalisée) */
    const RES=136, RA=31, off=document.createElement('canvas'); off.width=off.height=RES; const octx=off.getContext('2d'), img=octx.createImageData(RES,RES);
    function carte(x,c0,dy){ const d=img.data, k=2*RA/RES;
      for(let j=0;j<RES;j++) for(let i=0;i<RES;i++){ const X=(i+.5)*k-RA, Y=(j+.5)*k-RA-dy, r=Math.hypot(X,Y); let v=0;
        for(let n=1;n<=NMAX;n++){ const o=occ[n]; if(o<.02) continue; const c=COUCHE[n], ii=Math.min(c.N-1,Math.floor(r/c.dr)); v+=o*c.Pn[ii]; }
        v=Math.min(1,v)*(r>24?Math.max(0,1-(r-24)/7):1); const q=(j*RES+i)*4; d[q]=255; d[q+1]=Math.round(70+120*v*v); d[q+2]=Math.round(60+80*v*v); d[q+3]=Math.round(235*Math.pow(v,.7)); }
      octx.putImageData(img,0,0); const sz=2*RA*S*c0[2]; x.save(); x.imageSmoothingEnabled=true; x.drawImage(off,c0[0]-sz/2,c0[1]-sz/2,sz,sz); x.restore(); }
    L.onFrame(dt=>{ step(dt); const x=V.ctx, W=400, H=330; V.base(); L.bgLab(x,W,H);
      const cp_=angle==='coupe';
      if(cp_){ cam.yaw+=(0-cam.yaw)*Math.min(1,dt*6); cam.pitch+=(Math.PI/2-cam.pitch)*Math.min(1,dt*6); }
      else { if(cam.pitch>1.45) cam.pitch+=(.38-cam.pitch)*Math.min(1,dt*6); if(!cam.user&&!cam.drag&&!L.reduce) cam.yaw=cam.yaw0+.22*Math.sin(t*.25); }
      const plat=cam.pitch>1.45;
      const items=[];
      /* balancement du mélange pendant un saut (le long de z, direction de vibration de la lumière) */
      const mel=tr?Math.sin(Math.PI*clamp(tr.t/tr.dur,0,1)):0, bal=mel*Math.sin(t*26)*2.2, bz=plat?0:bal, by=plat?bal:0;
      /* couches : sphères translucides en pointillés, teintées de rouge si l'électron y est */
      for(let n=1;n<=NMAX;n++){ const R=n*n, o=occ[n], c=COUCHE[n], q0=P([0,0,0]), rr_=R*S*q0[2];
        items.push({d:R+.5,f:()=>{ const gr=x.createRadialGradient(q0[0],q0[1],rr_*.55,q0[0],q0[1],rr_); gr.addColorStop(0,o>.05?L.rgba('#FF6A60',.04*o):'rgba(232,238,244,0)'); gr.addColorStop(.85,o>.05?L.rgba('#FF6A60',.05+.16*o):'rgba(232,238,244,.035)'); gr.addColorStop(1,o>.05?L.rgba('#FF7A70',.12+.3*o):'rgba(232,238,244,.09)');
          x.beginPath(); x.arc(q0[0],q0[1],rr_,0,7); x.fillStyle=gr; x.fill(); x.strokeStyle=o>.05?L.rgba('#FF7A70',.3+.5*o):'rgba(232,238,244,.22)'; x.lineWidth=1; x.stroke(); }});
        if(plat){ items.push({d:-500,f:()=>{ const col=o>.3?'#FFB0A8':C.muted;
          if(n===1){ const q1=P([-.7,-.7,0]), q2=P([-8,7,0]); L.lead(x,q1[0],q1[1],q2[0],q2[1]); L.txt(x,'n=1',q2[0]-2,q2[1]+5,'right',col,o>.3); }
          else { const qq=P([-R*.71,-R*.71,0]); L.txt(x,'n='+n,qq[0]-3,qq[1]+5,'right',col,o>.3); } }}); continue; }
        c.sph.forEach(u=>{ const q=P([u[0]*R,u[1]*R,u[2]*R]); items.push({d:q[3],f:()=>{ const front=q[3]<0;
          x.fillStyle=o>.05?L.rgba('#FF7A70',(.3+.6*o)*(front?1:.4)):'rgba(232,238,244,'+(front?.45:.14)+')'; const s=(o>.05?1.9:1.5)*q[2]; x.fillRect(q[0]-s/2,q[1]-s/2,s,s); }}); }); }
      /* l'électron */
      if(vue==='nuage'&&plat){ items.push({d:900,f:()=>carte(x,P([0,0,0]),by)}); }
      else if(vue==='nuage'){ const phase=Math.cos(t*(L.reduce?0:2.2));
        for(let n=1;n<=NMAX;n++){ const o=occ[n]; if(o<.03) continue; const c=COUCHE[n];
          c.pts.forEach((p,i)=>{ const q=P([p[0],p[1]+by,p[2]+bz]); items.push({d:q[3],f:()=>{ const sgn=phase*(i%2?1:.9);
            x.fillStyle=L.rgba(sgn>=0?POS:NEG,.18+.5*o*Math.abs(phase)*.8+.1*o); const s=2*q[2]; x.fillRect(q[0]-s/2,q[1]-s/2,s,s); }}); }); } }
      else if(vue==='points'){ pts.forEach(q=>{ const a=1-q.age/4, pr=P(q.p); items.push({d:pr[3],f:()=>{ if(q.age<.25){ L.glow(x,pr[0],pr[1],10,ROUGE,.8*(1-q.age/.25)); L.sph(x,pr[0],pr[1],2.6,ROUGE); } else { x.fillStyle=L.rgba(ROUGE,.65*a); x.fillRect(pr[0]-1.2,pr[1]-1.2,2.4,2.4); } }}); }); }
      else { /* onde de Bohr : n longueurs d'onde sur le cercle de rayon n² a₀, dans le plan horizontal */
        const anneaux=tr?[[tr.de,1-L.ease(clamp(tr.t/tr.dur,0,1))],[tr.a,L.ease(clamp(tr.t/tr.dur,0,1))]]:[[niv,1]];
        anneaux.forEach(([n,a])=>{ if(a<.03) return; const R=n*n, A=Math.max(.6,R*.13), N=120, w=Math.cos(t*(L.reduce?0:3)), seg=[];
          for(let i=0;i<=N;i++){ const f=i/N*2*Math.PI, v=Math.cos(n*f)*w; seg.push({q:P([(R+A*v)*Math.cos(f),(R+A*v)*Math.sin(f)+by*.3,bz*.3]),v}); }
          for(let i=0;i<N;i++){ const s0=seg[i], s1=seg[i+1]; items.push({d:(s0.q[3]+s1.q[3])/2,f:()=>{ x.globalAlpha=a; L.line(x,s0.q[0],s0.q[1],s1.q[0],s1.q[1],(s0.v+s1.v)>=0?POS:NEG,2.2*s0.q[2]); x.globalAlpha=1; }}); }
          const qt=plat?P([0,R+2.5,0]):P([0,0,R+1]); items.push({d:-999,f:()=>{ x.globalAlpha=a; L.tag(x,'2πr = '+n+' λ',qt[0],Math.max(14,qt[1]-12),'center',C.ink); x.globalAlpha=1; }}); }); }
      /* photons qui traversent */
      ph.forEach(p=>{ const q=P([p.x,p.oy,p.oz]); items.push({d:q[3],f:()=>{ const col=pure(p.l), per_=Math.min(p.l,700)/170;
        x.beginPath(); for(let k=0;k<=22;k++){ const s=(k/22-.5)*8, env=Math.exp(-s*s*.12), w_=.9*env*Math.sin((s-p.x)*2*Math.PI/per_+p.ph), qq=P([p.x+s,p.oy+(plat?w_:0),p.oz+(plat?0:w_)]); k?x.lineTo(qq[0],qq[1]):x.moveTo(qq[0],qq[1]); }
        x.strokeStyle=col; x.lineWidth=1.5; if(p.l<380) x.setLineDash([3,2]); x.stroke(); x.setLineDash([]); }}); });
      /* photons rendus par l'atome, dans une direction au hasard */
      em.forEach(e=>{ const c=[e.u[0]*e.d,e.u[1]*e.d,e.u[2]*e.d], q=P(c); items.push({d:q[3],f:()=>{ const col=pure(e.l), a=1-e.d/34; x.globalAlpha=a;
        L.glow(x,q[0],q[1],12,col,.7); x.beginPath(); for(let k=0;k<=14;k++){ const s=(k/14-.5)*6, env=Math.exp(-s*s*.2), qq=P([c[0]+e.u[0]*s,c[1]+e.u[1]*s,c[2]+e.u[2]*s+.8*env*Math.sin(s*3+t*20)]); k?x.lineTo(qq[0],qq[1]):x.moveTo(qq[0],qq[1]); }
        x.strokeStyle=col; x.lineWidth=1.6; if(e.l<380) x.setLineDash([3,2]); x.stroke(); x.setLineDash([]); x.globalAlpha=1; }}); });
      items.sort((a,b)=>b.d-a.d); items.forEach(o=>o.f());
      const c0=P([0,0,0]); x.beginPath(); x.arc(c0[0],c0[1],1.8,0,7); x.fillStyle='#fff'; x.fill();
      flash.forEach(f=>L.glow(x,c0[0],c0[1],46*(1-f.t/.5),pure(f.l),.75*(1-f.t/.5)));
      L.tag(x,(plat?'coupe · ':'hydrogène · ')+(vue==='nuage'?(plat?'rouge = chance d’y trouver l’électron':'nuage de la couche'):vue==='points'?'endroits où on le trouverait':'ancien modèle de Bohr'),8,16,'left',C.ink);
      L.tag(x,'anneau rouge = couche de l’électron',8,38,'left','#FF9A90');
      /* niveaux d'énergie */
      const lx0=336, lx1=362, yE=e=>46+(-e)/RY*196;
      L.rr(x,292,24,106,232,8,'rgba(5,8,11,.55)');
      L.txt(x,'énergie (eV)',346,32,'center',C.muted); L.line(x,lx0,yE(0),lx1,yE(0),'rgba(232,238,244,.35)',1,[2,3]); L.txt(x,'0',lx0-3,yE(0),'right',C.muted); L.txt(x,'libre',lx1+3,yE(0)-2,'left',C.muted);
      for(let n=1;n<=NMAX;n++){ const y=yE(E(n)), o=occ[n]; L.line(x,lx0,y,lx1,y,o>.05?L.rgba('#FF7A70',.4+.6*o):'rgba(232,238,244,.55)',o>.5?2.4:1.2);
        if(o>.05){ L.glow(x,(lx0+lx1)/2,y,10,ROUGE,.5*o); x.beginPath(); x.arc((lx0+lx1)/2,y,3,0,7); x.fillStyle=L.rgba(ROUGE,o); x.fill(); }
        if(n<=3){ L.txt(x,nf(E(n),2).replace('-','−'),lx0-3,y,'right',o>.5?C.ink:C.muted); L.txt(x,'n='+n,lx1+3,y,'left',o>.5?C.ink:C.muted); } else if(n===4) L.txt(x,'4, 5',lx1+3,y+3,'left',C.muted); }
      if(tr){ const y0=yE(E(tr.de)), y1=yE(E(tr.a)), u=L.ease(clamp(tr.t/tr.dur,0,1)); L.arrow(x,(lx0+lx1)/2+10,y0,(lx0+lx1)/2+10,y0+(y1-y0)*Math.max(.15,u),pure(tr.lam),1.8); }
      /* écran : spectre reçu */
      const sx=40, sw=300, sy=284; L.rr(x,0,262,W,H-262,0,'#0A1016');
      L.txt(x,'spectre reçu par l’écran (lumière qui a traversé)',sx,272,'left',C.muted);
      /* transmission du faisceau : 1, sauf à ± TOL d'une raie partant de la couche de départ ; les photons arrivés font une étincelle */
      for(let i=0;i<NB;i++){ const l=380+(i+.5)*320/NB, X=sx+i*sw/NB, tr_=raieCible(l)?.08:1, on=lum==='blanc'?tr_:(Math.abs(l-lam)<1.2&&tr_>.5?1:0);
        L.rr(x,X,sy,sw/NB+.5,16,0,pure(l)); L.rr(x,X,sy,sw/NB+.5,16,0,'rgba(10,16,22,'+(1-on*.95).toFixed(3)+')'); }
      arr.forEach(a=>{ const X=sx+(a.l-380)/320*sw; L.glow(x,X,sy+8,9*(1-a.t/.4),pure(a.l),.9*(1-a.t/.4)); });
      L.rr(x,sx,sy,sw,16,2,null,'rgba(232,238,244,.25)',1);
      [400,500,600,700].forEach(l=>{ const X=sx+(l-380)/320*sw; L.line(x,X,sy+16,X,sy+19,'rgba(232,238,244,.4)',1); L.txt(x,l===700?'700 nm':String(l),X,sy+27,'center',C.muted); });
      for(let m=g+1;m<=NMAX;m++){ const l=lamT(g,m); if(l>=380&&l<700){ const X=sx+(l-380)/320*sw; L.txt(x,'▾',X,sy-5,'center',C.muted); } }
      if(lum==='une'&&(lam<380||lam>700)) L.txt(x,lam<380?'photon ultraviolet : invisible, hors de l’écran':'hors du visible',sx+sw/2,sy+8,'center',C.ink);
      L.vignette(x,W,262);
    }, cv);
  }
});
