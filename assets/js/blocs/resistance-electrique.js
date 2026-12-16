/* Bloc « resistance-electrique » : la résistance électrique vue au niveau des électrons.
   Les électrons dérivent dans le réseau d'ions du métal, le percutent, lui cèdent de l'énergie : effet Joule. */
Labo.defineBloc('resistance-electrique',{
  titre:'La résistance : des électrons qui bousculent le réseau',
  mount(el){
    const L=Labo, C=L.C;
    el.innerHTML='<div class="panel">'+
      '<div class="view"><canvas style="aspect-ratio:400/210" aria-label="Électrons dérivant dans un fil, percutant les ions du métal et dégageant de la chaleur"></canvas></div>'+
      '<div class="lc">'+
      '<label class="slider" data-r="u"><span>Tension appliquée</span><input type="range" min="0.5" max="5" step="0.5" value="2"><strong></strong></label>'+
      '<label class="slider" data-r="d"><span>Réseau plus serré (matériau plus résistif)</span><input type="range" min="1" max="6" step="1" value="3"><strong></strong></label>'+
      '</div>'+
      '<div class="caption"><b></b><span></span></div>'+
      '<div class="infobar"></div><div class="infobox" hidden></div></div>';
    const INFO={
      ohm:['La loi d’Ohm','Plus on pousse (tension U grande), plus les électrons dérivent vite entre deux chocs, donc plus il en passe par seconde : U = R × I, avec R qui dépend du matériau, pas de U ni de I.'],
      joule:['L’effet Joule','Chaque choc électron-ion transmet un peu d’énergie cinétique au réseau : le métal s’échauffe. La puissance dissipée est P = R × I² = U × I, en watts.'],
      materiau:['Pourquoi un matériau résiste plus qu’un autre','Plus les ions sont serrés ou désordonnés (alliage, impuretés, agitation thermique), plus un électron a de chances d’en percuter un sur une distance donnée : R = ρ × L ÷ A (ρ : résistivité du matériau, L : longueur, A : section).'],
      simplif:['Ce qui est simplifié','Dans un vrai métal, les électrons filent dans tous les sens à environ 10⁶ m/s (agitation thermique) ; la dérive due à la tension, elle, n’est que de l’ordre de 0,1 à 1 mm/s. Le dessin ne montre que cette dérive nette, très lente, sans l’agitation qui la cache en réalité.']
    };
    L.infoBar(el.querySelector('.infobar'),el.querySelector('.infobox'),['ohm','joule','materiau','simplif'],INFO);
    const V=L.setup(el.querySelector('canvas'),400,210);
    const ru=el.querySelector('[data-r="u"]'), rd=el.querySelector('[data-r="d"]');
    let u=2, dens=3, t=0;
    const X0=40, X1=360, Y0=78, Y1=142;
    let ions=[], elecs=[], pulses=[];
    function rebuildIons(){ ions=[]; const cols=3+dens; for(let c=0;c<cols;c++) for(let r=0;r<3;r++){
      const x=X0+20+(c+ (r%2?0.5:0))*((X1-X0-40)/(cols-0.5)), y=Y0+14+r*((Y1-Y0-28)/2);
      ions.push({x,y}); } }
    function rebuildElecs(){ elecs=[]; for(let i=0;i<9;i++) elecs.push({x:X0+Math.random()*(X1-X0), y:Y0+10+Math.random()*(Y1-Y0-20), vy:0}); }
    rebuildIons(); rebuildElecs();
    const R=()=>1+dens*1.2, I=()=>+(u/R()).toFixed(2), P=()=>+(u*u/R()).toFixed(2);
    const cap=()=>{ const b=el.querySelector('.caption b'), s=el.querySelector('.caption span');
      b.textContent='U = '+u+' V, R relative ×'+dens+' → I ≈ '+I()+' A, P ≈ '+P()+' W de chaleur';
      s.textContent='Avec un réseau plus serré, l’électron parcourt moins de distance entre deux chocs : à tension égale, moins de courant passe, et chaque choc est plus fréquent, donc plus de chaleur par ampère.'; };
    ru.querySelector('input').oninput=e=>{ u=+e.target.value; ru.querySelector('strong').textContent=u+' V'; cap(); };
    rd.querySelector('input').oninput=e=>{ dens=+e.target.value; rd.querySelector('strong').textContent='×'+dens; rebuildIons(); cap(); };
    ru.querySelector('strong').textContent=u+' V'; rd.querySelector('strong').textContent='×'+dens; cap();
    L.onFrame(dt=>{ t+=dt; const x=V.ctx; V.base(); L.bgLab(x,400,210);
      L.rr(x,X0-14,Y0-14,X1-X0+28,Y1-Y0+28,10,null,C.line,1);
      const speed=18*(0.4+u*0.5);
      elecs.forEach(el2=>{ el2.x+=speed*dt; el2.y+=el2.vy*dt; el2.vy*=0.9;
        if(el2.x>X1){ el2.x=X0; el2.y=Y0+10+Math.random()*(Y1-Y0-20); }
        ions.forEach(ion=>{ const ddx=el2.x-ion.x, ddy=el2.y-ion.y;
          if(ddx>-3&&ddx<6&&Math.abs(ddy)<7&&Math.random()<0.06){ el2.vy=(Math.random()-0.5)*90; pulses.push({x:ion.x,y:ion.y,a:1}); } }); });
      ions.forEach(ion=>L.sph(x,ion.x,ion.y,4.6,C.metal));
      pulses=pulses.filter(p=>p.a>0.02);
      pulses.forEach(p=>{ p.a-=dt*2.4; L.glow(x,p.x,p.y,16*p.a+4,C.laser,p.a*0.8); });
      elecs.forEach(el2=>L.elec(x,el2.x,el2.y,3.4));
      L.arrow(x,X0-2,Y1+20,X1+2,Y1+20,C.gold,1.4); L.txt(x,'dérive nette des électrons →',(X0+X1)/2,Y1+34,'center',C.gold);
      L.vignette(x,400,210); },el);
  }
});
