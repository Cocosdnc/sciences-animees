/* Bloc « fil-electrique » : ce qui se déplace lentement (les électrons) contre ce qui se propage vite (l'énergie, par le champ),
   et où vit ce champ selon qu'un câble est nu ou blindé. */
Labo.defineBloc('fil-electrique',{
  titre:'Le fil électrique : ce qui dérive, ce qui se propage',
  mount(el){
    const L=Labo, C=L.C;
    el.innerHTML='<div class="panel">'+
      '<div class="view"><canvas style="aspect-ratio:400/230" aria-label="Électrons dérivant très lentement dans un fil pendant qu’un signal le traverse quasi instantanément, puis le champ autour d’un fil nu ou d’un câble coaxial"></canvas></div>'+
      '<div class="lc"><div class="seg" role="group" aria-label="Vue"><button type="button" data-v="derive" aria-pressed="true">Dérive des électrons</button><button type="button" data-v="champ" aria-pressed="false">Champ autour du fil</button></div>'+
      '<button id="fSwitch">Allumer l’interrupteur</button></div>'+
      '<div class="caption"><b></b><span></span></div>'+
      '<div class="infobar"></div><div class="infobox" hidden></div></div>';
    const INFO={
      derive:['La dérive est très lente','Sous une tension ordinaire, la vitesse moyenne de dérive des électrons dans un fil de cuivre n’est que de l’ordre de 0,1 à 1 mm par seconde : il leur faudrait des heures pour parcourir un mètre.'],
      propagation:['Mais la lampe s’allume tout de suite','Ce qui informe tous les électrons du circuit de se mettre en mouvement, c’est le champ électromagnétique qui s’installe le long du fil, à une vitesse proche de celle de la lumière (environ les deux tiers de c dans un câble usuel). C’est lui qui porte l’énergie, pas le déplacement de la matière : comme une vague qui court sur une corde sans que la corde avance.'],
      confinement:['Pourquoi le blindage confine le champ','Le blindage d’un câble coaxial est relié au même potentiel de retour que l’âme centrale. Les deux conducteurs portent des charges opposées : leur champ électrique se referme entre eux, dans l’isolant, et ne s’étend pas au-delà du blindage. Un fil nu, lui, n’a pas de retour proche : son champ s’étale dans tout l’espace autour.'],
      simplif:['Ce qui est simplifié','Les flèches de champ et les vitesses sont illustratives, pas à l’échelle : un vrai champ électromagnétique ne s’arrête pas net à une distance précise, il décroît progressivement. Et la vitesse de propagation réelle dépend du câble (de son isolant) : elle est ici arrondie à « environ deux tiers de c ».']
    };
    L.infoBar(el.querySelector('.infobar'),el.querySelector('.infobox'),['derive','propagation','confinement','simplif'],INFO);
    const V=L.setup(el.querySelector('canvas'),400,230);
    const swBtn=el.querySelector('#fSwitch');
    let vue='derive', t=0, pulseX=null, lampOn=0, elecs=[];
    for(let i=0;i<10;i++) elecs.push({x:50+Math.random()*300,y:120+((i%2)?-7:7)});
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ vue=b.dataset.v; el.querySelectorAll('[data-v]').forEach(c=>c.setAttribute('aria-pressed',c===b)); swBtn.hidden=vue!=='derive'; cap(); });
    swBtn.onclick=()=>{ pulseX=40; lampOn=0; };
    const cap=()=>{ const b=el.querySelector('.caption b'), s=el.querySelector('.caption span');
      if(vue==='derive'){ b.textContent='Les points rouges dérivent à peine ; l’éclair, lui, traverse tout le fil en un instant'; s.textContent='Appuie sur l’interrupteur : la lampe s’allume dès que le champ a parcouru le fil, bien avant qu’aucun électron n’ait avancé de façon notable.'; }
      else { b.textContent='À gauche, un fil nu : le champ s’étale. À droite, un câble coaxial : le blindage l’enferme entre les deux conducteurs'; s.textContent='Même courant, même énergie transportée — mais l’endroit où vit le champ (donc l’énergie, via le vecteur de Poynting) change complètement avec la géométrie.'; } };
    cap();
    L.onFrame(dt=>{ t+=dt; const x=V.ctx; V.base(); L.bgLab(x,400,230);
      if(vue==='derive'){
        L.line(x,40,120,360,120,C.metal,3);
        elecs.forEach(e2=>{ e2.x+=dt*4; if(e2.x>360) e2.x=40; L.elec(x,e2.x,e2.y,3); });
        if(pulseX!==null){ pulseX+=dt*900; L.glow(x,pulseX,120,26,C.gold,0.9); L.line(x,pulseX-14,120,pulseX+14,120,C.gold,5);
          if(pulseX>=360){ pulseX=null; lampOn=1; } }
        const lx=380-20;
        L.sph(x,lx,120,16,lampOn?'#FFE9A8':'#2C333B'); if(lampOn) L.glow(x,lx,120,30,C.gold,0.6);
        L.txt(x,'interrupteur',60,150,'left',C.muted); L.txt(x,'lampe',lx,150,'center',C.muted);
      } else {
        const cx1=120,cx2=300,cy=120;
        L.sph(x,cx1,cy,22,C.metal);
        for(let i=0;i<10;i++){ const a2=i*0.628; L.line(x,cx1+24*Math.cos(a2),cy+24*Math.sin(a2),cx1+70*Math.cos(a2),cy+70*Math.sin(a2),C.laser,1.3); }
        for(let r=34;r<=70;r+=18){ x.beginPath(); x.arc(cx1,cy,r,0,6.3); x.strokeStyle=L.rgba(C.blue,0.5); x.setLineDash([2,4]); x.lineWidth=1.2; x.stroke(); x.setLineDash([]); }
        L.txt(x,'fil nu : le champ s’étale',cx1,196,'center',C.ink);
        x.beginPath(); x.arc(cx2,cy,48,0,6.3); x.strokeStyle=C.metal; x.lineWidth=5; x.stroke();
        x.save(); x.beginPath(); x.arc(cx2,cy,46,0,6.3); x.arc(cx2,cy,16,0,6.3,true); x.clip(); x.fillStyle='rgba(90,169,255,.14)'; x.fillRect(cx2-50,cy-50,100,100); x.restore();
        L.sph(x,cx2,cy,14,C.metal);
        for(let i=0;i<8;i++){ const a2=i*0.785; L.line(x,cx2+17*Math.cos(a2),cy+17*Math.sin(a2),cx2+44*Math.cos(a2),cy+44*Math.sin(a2),C.laser,1.3); }
        x.beginPath(); x.arc(cx2,cy,30,0,6.3); x.strokeStyle=L.rgba(C.blue,0.6); x.setLineDash([2,4]); x.lineWidth=1.2; x.stroke(); x.setLineDash([]);
        L.txt(x,'câble coaxial : tout reste dans l’isolant',cx2,196,'center',C.ink);
        L.txt(x,'champ nul ici',cx2,54,'center',C.muted); L.lead(x,cx2,60,cx2,70);
      }
      L.vignette(x,400,230); },el);
  }
});
