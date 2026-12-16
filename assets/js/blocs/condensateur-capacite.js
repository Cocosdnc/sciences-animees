/* Bloc « condensateur-capacite » : pourquoi un condensateur avance le courant, et le risque du court-circuit.
   Même construction que bobine-inductance, avec les rôles de u et i échangés (dualité RL / RC). */
Labo.defineBloc('condensateur-capacite',{
  titre:'Le condensateur : pourquoi le courant se précipite, et le danger du court-circuit',
  mount(el){
    const L=Labo, C=L.C;
    el.innerHTML='<div class="panel">'+
      '<div class="view"><canvas style="aspect-ratio:400/230" aria-label="Un condensateur qui se charge, avec ses charges + et −, et le courant qui jaillit quand on le court-circuite"></canvas></div>'+
      '<div class="lc"><div class="seg" role="group" aria-label="Vue"><button type="button" data-v="reel" aria-pressed="true">Le condensateur réel</button><button type="button" data-v="analogie" aria-pressed="false">Analogie : réservoir élastique</button></div>'+
      '<label class="slider"><span>Tension visée</span><input id="cTarget" type="range" min="0" max="100" value="70"><strong id="cTargetV">70 %</strong></label>'+
      '<button id="cShort">Court-circuiter brutalement</button></div>'+
      '<div class="caption"><b></b><span></span></div>'+
      '<div class="infobar"></div><div class="infobox" hidden></div></div>';
    const INFO={
      avance:['Pourquoi le courant se précipite','Un condensateur stocke une charge proportionnelle à la tension à ses bornes (Q = C × u). Pour faire monter u, il faut d’abord y amener des charges : le courant est donc maximal au moment où u varie le plus vite, avant qu’elle n’ait fini de monter — i = C × du/dt. Une fois chargé, plus rien ne varie : le courant s’annule.'],
      court:['Le danger du court-circuit','Relier directement les deux bornes d’un condensateur chargé lui offre un chemin de résistance quasi nulle : la charge accumulée s’évacue d’un coup, en un courant très intense pendant un temps très court. C’est pourquoi on décharge toujours un condensateur de forte capacité (flash, alimentation) avant d’y toucher.'],
      reservoirLimites:['Les limites de l’analogie','Le réservoir à membrane aide à sentir le stockage proportionnel à la pression, mais un condensateur stocke de l’énergie dans un champ électrique entre deux plaques (½Cu²), pas dans la déformation d’un objet ; et contrairement à l’eau, les deux plaques ne sont jamais traversées par les mêmes charges : il ne passe rien à travers le vide ou l’isolant entre elles.'],
      simplif:['Ce qui est simplifié','Les charges sont dessinées une par une pour qu’on en voie le nombre grandir ou chuter ; en réalité, un condensateur ordinaire stocke des milliards de milliards de charges élémentaires, réparties sur toute la surface des plaques.']
    };
    L.infoBar(el.querySelector('.infobar'),el.querySelector('.infobox'),['avance','court','reservoirLimites','simplif'],INFO);
    const V=L.setup(el.querySelector('canvas'),400,230);
    const rt=el.querySelector('#cTarget'), rtv=el.querySelector('#cTargetV'), shortBtn=el.querySelector('#cShort');
    let vue='reel', target=0.7, actual=0, mode='run', cutT=0, flowAcc=0, spikeBasis=0, t=0;
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ vue=b.dataset.v; el.querySelectorAll('[data-v]').forEach(c=>c.setAttribute('aria-pressed',c===b)); cap(); });
    rt.oninput=e=>{ target=+e.target.value/100; rtv.textContent=e.target.value+' %'; cap(); };
    shortBtn.onclick=()=>{ if(mode==='cut') return; spikeBasis=actual; mode='cut'; cutT=0; target=0; rt.value=0; rtv.textContent='0 %'; shortBtn.disabled=true; cap(); };
    const cap=()=>{ const b=el.querySelector('.caption b'), s=el.querySelector('.caption span');
      if(mode==='cut'){ b.textContent='Court-circuit : tout le courant stocké jaillit d’un coup'; s.textContent='La charge accumulée se vide en un éclair de courant intense, bien au-delà du courant normal de charge.'; }
      else { b.textContent='Tension visée : '+Math.round(target*100)+' % — elle monte en douceur, le courant fait l’à-coup'; s.textContent=vue==='reel'?'Regarde les charges (+ et −) s’accumuler sur les plaques en retard sur le réglage, et le courant (en vert) qui ne circule que pendant que ça change.':'L’eau se précipite dans le réservoir tant que la membrane n’a pas fini de se tendre, puis s’arrête.'; } };
    cap();
    const baseOff=[0,50,100,150,200,250];
    L.onFrame(dt=>{ t+=dt; const x=V.ctx; V.base(); L.bgLab(x,400,230);
      if(mode==='run'){ actual+=(target-actual)*Math.min(1,dt/0.4); }
      else { cutT+=dt; actual=Math.max(0,actual-dt/0.15); if(cutT>0.7){ mode='run'; shortBtn.disabled=false; cap(); } }
      const current=mode==='cut'?spikeBasis*1.8*Math.max(0,1-cutT/0.4):Math.abs(target-actual);
      flowAcc+=current*dt*60*0.08;
      const closure=mode==='cut'?Math.max(0,Math.min(1,(cutT<0.15?cutT/0.15:(cutT<0.5?1:1-(cutT-0.5)/0.2)))):0;
      if(vue==='reel'){
        const px0=185,px1=215,cy=120;
        L.line(x,40,cy,px0,cy,C.metal,2); L.line(x,px1,cy,340,cy,C.metal,2);
        L.line(x,px0,70,px0,170,C.gold,3); L.line(x,px1,70,px1,170,C.blue,3);
        const nq=Math.round(actual*7);
        for(let i=0;i<nq;i++) L.sph(x,px0-10,76+i*13,3.4,C.gold);
        for(let i=0;i<nq;i++){ x.beginPath(); x.arc(px1+10,76+i*13,3.4,0,6.3); x.strokeStyle=C.blue; x.lineWidth=1.6; x.stroke(); }
        x.beginPath(); x.moveTo(px0,76); x.quadraticCurveTo(200,76-closure*34,px1,76); x.strokeStyle=C.laser; x.lineWidth=closure>0.05?3:0; x.stroke();
        if(closure>0.05) for(let i=0;i<6;i++){ const ang=i*Math.PI/3+0.3, len=8+current*22; L.line(x,200,66,200+len*Math.cos(ang),66+len*Math.sin(ang)*0.7,C.laser,2); }
        for(let i=0;i<3;i++){ const bx=40+(((baseOff[i*2]+flowAcc)%145)+145)%145; L.elec(x,bx,cy,2.6); }
        for(let i=0;i<3;i++){ const bx=215+(((baseOff[i*2+1]+flowAcc)%125)+125)%125; L.elec(x,bx,cy,2.6); }
        L.line(x,230,186,230+Math.min(55,actual*55),186,C.gold,5); L.txt(x,'u_C',230,176,'left',C.gold);
        L.line(x,230,204,230+Math.min(55,current*40),204,C.n,5); L.txt(x,'i',230,214,'left',C.n);
      } else {
        L.rr(x,40,96,260,56,0,'#17202B'); L.line(x,40,96,300,96,C.metal,1.4); L.line(x,40,152,300,152,C.metal,1.4);
        L.rr(x,300,78,36,90,8,null,C.gold,2);
        x.save(); x.beginPath(); x.rect(300,78,36,90); x.clip();
        const lvl=96+(1-actual)*52; x.fillStyle=L.rgba(C.blue,0.35); x.fillRect(300,lvl,36,78+90-lvl); x.restore();
        x.beginPath(); x.moveTo(300,lvl); x.quadraticCurveTo(318,lvl-10*Math.sin(t*4),336,lvl); x.strokeStyle=C.gold; x.lineWidth=2; x.stroke();
        for(let i=0;i<6;i++){ const bx=40+(((baseOff[i]+flowAcc)%260)+260)%260; L.sph(x,bx,124,3,C.blue); }
        if(closure>0.05){ L.line(x,272,96,272,96+closure*28,'#2C2C2C',4); L.line(x,272,152,272,152-closure*28,'#2C2C2C',4);
          for(let i=0;i<6;i++){ const ang=i*Math.PI/3+0.3, len=8+current*22; L.line(x,286,124,286+len*Math.cos(ang),124+len*Math.sin(ang),C.laser,2); } }
        L.line(x,160,70,160+Math.min(55,current*40),70,C.n,5); L.txt(x,'débit entrant',160,58,'left',C.n);
      }
      L.vignette(x,400,230); },el);
  }
});
