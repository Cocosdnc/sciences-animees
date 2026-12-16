/* Bloc « bobine-inductance » : pourquoi une bobine retarde le courant, et la surtension à la coupure.
   Deux vues de la même simulation (même équation) : la bobine réelle, et une analogie mécanique (roue à aubes). */
Labo.defineBloc('bobine-inductance',{
  titre:'La bobine : pourquoi le courant traîne, et la surtension à la coupure',
  mount(el){
    const L=Labo, C=L.C;
    el.innerHTML='<div class="panel">'+
      '<div class="view"><canvas style="aspect-ratio:400/230" aria-label="Une bobine parcourue par un courant, avec son champ magnétique, et la surtension quand on coupe brutalement le circuit"></canvas></div>'+
      '<div class="lc"><div class="seg" role="group" aria-label="Vue"><button type="button" data-v="reel" aria-pressed="true">La bobine réelle</button><button type="button" data-v="analogie" aria-pressed="false">Analogie : roue à aubes</button></div>'+
      '<label class="slider"><span>Courant visé</span><input id="bTarget" type="range" min="0" max="100" value="70"><strong id="bTargetV">70 %</strong></label>'+
      '<button id="bCut">Couper brutalement le circuit</button></div>'+
      '<div class="caption"><b></b><span></span></div>'+
      '<div class="infobar"></div><div class="infobox" hidden></div></div>';
    const INFO={
      retard:['Pourquoi le courant traîne','Une bobine crée un champ magnétique proportionnel au courant qui la traverse (Φ = L·i). Si le courant essaie de changer, ce flux change aussi, et par la loi de Faraday cela crée une tension induite qui s’oppose au changement : u_L = L × di/dt. Le courant ne peut donc varier que progressivement.'],
      surtension:['La surtension à la coupure','Si on ouvre brutalement l’interrupteur, le courant est forcé de chuter presque instantanément : di/dt devient énorme, donc u_L = L × di/dt aussi, parfois des centaines de volts pour une bobine de quelques dixièmes de henry. C’est cette tension qui fait jaillir une étincelle aux contacts d’un interrupteur ou d’un relais.'],
      roueLibre:['La diode de roue libre','Pour éviter d’abîmer un interrupteur ou un transistor, on place une diode en parallèle d’une bobine (relais, moteur) : elle ne conduit pas en service normal, mais laisse le courant qui « ne veut pas s’arrêter » se refermer sur lui-même à la coupure, sans surtension destructrice.'],
      analogieLimites:['Les limites de l’analogie','La roue à aubes aide à sentir l’inertie, mais elle ne montre ni le champ magnétique réel (qui occupe l’espace autour de la bobine et stocke l’énergie ½Li²), ni le fait que l’effet vient d’un champ électrique induit, pas d’un choc mécanique. Une vraie roue perd aussi de l’énergie par frottement, ce qu’une bobine idéale ne fait pas.'],
      simplif:['Ce qui est simplifié','Les lignes de champ dessinées sont très schématiques (une vraie bobine a un champ qui dépend du nombre de spires et de leur forme) ; la bobine réelle choisie ici, L ≈ 0,1 H, est typique d’une petite bobine de relais, pas d’un gros transformateur.']
    };
    L.infoBar(el.querySelector('.infobar'),el.querySelector('.infobox'),['retard','surtension','roueLibre','analogieLimites','simplif'],INFO);
    const V=L.setup(el.querySelector('canvas'),400,230);
    const rt=el.querySelector('#bTarget'), rtv=el.querySelector('#bTargetV'), cutBtn=el.querySelector('#bCut');
    let vue='reel', target=0.7, actual=0, mode='run', cutT=0, wheelAngle=0, flowAcc=0, spikeBasis=0, t=0;
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ vue=b.dataset.v; el.querySelectorAll('[data-v]').forEach(c=>c.setAttribute('aria-pressed',c===b)); cap(); });
    rt.oninput=e=>{ target=+e.target.value/100; rtv.textContent=e.target.value+' %'; cap(); };
    cutBtn.onclick=()=>{ if(mode==='cut') return; spikeBasis=actual; mode='cut'; cutT=0; target=0; rt.value=0; rtv.textContent='0 %'; cutBtn.disabled=true; cap(); };
    const cap=()=>{ const b=el.querySelector('.caption b'), s=el.querySelector('.caption span');
      if(mode==='cut'){ b.textContent='Coupure : u_L s’envole un instant bien au-delà de la tension normale'; s.textContent='Le courant ne peut pas tomber à zéro instantanément : la bobine génère une tension induite très grande pour continuer à le faire passer, le temps qu’il s’éteigne.'; }
      else { b.textContent='Courant visé : '+Math.round(target*100)+' % — il monte progressivement, pas d’un coup'; s.textContent=vue==='reel'?'Regarde le champ magnétique (en bleu) grandir en retard sur le réglage : c’est lui qui freine la montée du courant.':'La roue, lancée par l’eau, met du temps à atteindre sa vitesse : son inertie joue le rôle de l’inductance.'; } };
    cap();
    const baseOff=[0,50,100,150,200,250];
    L.onFrame(dt=>{ t+=dt; const x=V.ctx; V.base(); L.bgLab(x,400,230);
      if(mode==='run'){ actual+=(target-actual)*Math.min(1,dt/0.4); }
      else { cutT+=dt; actual=Math.max(0,actual-dt/0.15); if(cutT>0.7){ mode='run'; cutBtn.disabled=false; cap(); } }
      flowAcc+=actual*dt*60*0.06; wheelAngle+=actual*dt*6;
      const closure=mode==='cut'?Math.max(0,Math.min(1,(cutT<0.15?cutT/0.15:(cutT<0.5?1:1-(cutT-0.5)/0.2)))):0;
      const pressure=mode==='cut'?spikeBasis*1.8*Math.max(0,1-cutT/0.4):Math.abs(target-actual);
      const spark=mode==='cut'?pressure:0;
      if(vue==='reel'){
        const cx0=110,cx1=230,cy=120,n=6,gx=282;
        L.line(x,40,cy,cx0,cy,C.metal,2); L.line(x,cx1,cy,340,cy,C.metal,2);
        L.line(x,gx,cy-20,gx,cy-20+closure*18,'#2C2C2C',4); L.line(x,gx,cy+20,gx,cy+20-closure*18,'#2C2C2C',4);
        if(spark>0.02) for(let i=0;i<6;i++){ const ang=i*Math.PI/3+0.3, len=8+spark*20; L.line(x,gx+14,cy,gx+14+len*Math.cos(ang),cy+len*Math.sin(ang),C.laser,2); }
        for(let k=1;k<=3;k++){ const a2=Math.max(0,Math.min(1,actual))*(0.55-k*0.12); if(a2<=0) continue;
          x.beginPath(); x.ellipse((cx0+cx1)/2,cy,11+k*16,22+k*20,0,0,6.3); x.strokeStyle=L.rgba(C.blue,a2); x.lineWidth=1.4; x.setLineDash([3,4]); x.stroke(); x.setLineDash([]); }
        for(let i=0;i<n;i++){ const lx=cx0+i*(cx1-cx0)/(n-1); x.beginPath(); x.ellipse(lx,cy,11,22,0,0,6.3); x.strokeStyle=C.blue; x.lineWidth=2; x.stroke(); }
        for(let i=0;i<6;i++){ const bx=40+(((baseOff[i]+flowAcc)%300)+300)%300; L.elec(x,bx,cy,2.6); }
        L.line(x,170,56,170+Math.min(55,pressure*40),56,C.gold,5); L.txt(x,'u_L',170,44,'left',C.gold);
      } else {
        L.rr(x,40,96,300,56,0,'#17202B'); L.line(x,40,96,340,96,C.metal,1.4); L.line(x,40,152,340,152,C.metal,1.4);
        x.beginPath(); x.arc(170,124,24,0,6.3); x.strokeStyle=C.metal; x.lineWidth=1.6; x.stroke();
        for(let i=0;i<5;i++){ const a2=wheelAngle+i*(6.28/5); L.line(x,170,124,170+22*Math.cos(a2),124+22*Math.sin(a2),C.blue,2); }
        const gx=262; L.line(x,gx,96,gx,96+closure*28,'#2C2C2C',4); L.line(x,gx,152,gx,152-closure*28,'#2C2C2C',4);
        if(spark>0.02) for(let i=0;i<6;i++){ const ang=i*Math.PI/3+0.3, len=8+spark*22; L.line(x,gx+14,124,gx+14+len*Math.cos(ang),124+len*Math.sin(ang),C.laser,2); }
        for(let i=0;i<6;i++){ const bx=40+(((baseOff[i]+flowAcc)%300)+300)%300; L.sph(x,bx,124,3,C.blue); }
        L.line(x,160,70,160+Math.min(55,pressure*40),70,C.gold,5); L.txt(x,'pression',160,58,'left',C.gold);
      }
      L.vignette(x,400,230); },el);
  }
});
