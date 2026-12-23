/* Bloc « nouvelle-caledonie-plaques » (film 3D) : comment une roche du manteau s'est retrouvée au sommet de la Grande Terre.
   Coupe du sud-ouest (à gauche) au nord-est (à droite). Subduction, blocage, obduction, rupture de la plaque, érosion. Demande assets/js/labo3d.js. */
Labo.defineBloc('nouvelle-caledonie-plaques',{
  titre:'Nouvelle-Calédonie : le fond de l’océan passé par-dessus',
  mount(el){
    const L=Labo, G=Labo3D, lis=(v,a,b)=>L.ease(L.clamp((v-a)/(b-a),0,1)), PER='#7FA04A', MAN='#566A3C', CRO='#4C5763', CON='#C9A46B', CHAUD='#5A2A1C', ROUGE='#B5472A';
    const MER=.9, FOND=.1, FOSSE=.45, Z=1.45, sm=(a,b)=>.5*(a+b+Math.sqrt((a-b)*(a-b)+.012)); let T=0, vu=0;
    const M={}; for(const n of ['man','oce','con','crs','per','bas','basC','sol','ast']) M[n]={p:[],n:[],i:[]};
    /* état au temps T (T = numéro du chapitre + avancement) */
    const conv=()=>L.clamp((T-2)/3,0,1), xc=()=>-1.5+2.6*conv(), bout=()=>FOSSE+2.6*L.clamp((T-2)/1.6,0,1), tip=()=>FOSSE-2.15*lis(T,4,5), romp=()=>lis(T,5.15,6), ero=()=>lis(T,6,6.8);
    const soul=x=>.42*lis(T,5.4,6)*Math.exp(-Math.pow((x+.4)/1.5,2)), pli=x=>.8*.28*Math.log(1+Math.exp((x-FOSSE-.1)/.28))*lis(T,2,2.6)*(1-.0*romp());
    const inf=x=>FOND-pli(x)+.45*(1-lis(x,xc()-.35,xc()+.05))+soul(x), epais=x=>.5*lis(T,3.9,4.5)*lis(x,tip()-.02,tip()+.7);
    const usure=x=>ero()*(.13+.13*Math.sin(x*6.2+.6)+.09*Math.sin(x*13)+.3*Math.exp(-Math.pow((x-.4)/.3,2)))*(1-lis(x,.55,1.05));
    const sup=x=>Math.max(inf(x)+.004,sm(FOND,inf(x)+epais(x))-usure(x));
    const cr=x=>.14*(1-lis(T,5,6)*(1-lis(x,.7,1.4)));
    const XB=1.55;
    const forme=()=>{ const g=romp(), fin=T>5.15?Math.min(bout(),XB):bout(), xq=xc(), D=G.dalle;
      D(M.ast,-4,4,x=>Math.max(inf(x),FOND)-1,()=>-3.4,Z-.02); D(M.man,-4,fin,x=>inf(x)-(x<xq?.5:.16),x=>inf(x)-1.02,Z); D(M.con,-4,Math.min(xq,fin),x=>inf(x),x=>inf(x)-.5,Z); D(M.oce,Math.min(xq,fin),fin,x=>inf(x),x=>inf(x)-.16,Z);
      const u=tip(); D(M.per,u,4,x=>Math.max(sup(x)-cr(x),inf(x)),x=>T<2.02?FOND-1.02:Math.max(x<fin||T<5.15?(x<bout()?inf(x):-9):-9,FOND-1.02),Z); D(M.crs,u,4,x=>sup(x)-(cr(x)<.03?.03:0),x=>Math.max(sup(x)-cr(x)-.004,inf(x)),Z);
      if(g>0){ const dx=.35*g, dy=-.5*g; D(M.bas,XB+.02+dx,bout()+dx,x=>inf(x-dx)-.16+dy-soul(x-dx),x=>inf(x-dx)-1.02+dy,Z); D(M.basC,XB+.02+dx,bout()+dx,x=>inf(x-dx)+dy,x=>inf(x-dx)-.16+dy,Z); }
      if(ero()>0) D(M.sol,u+.25,.2,x=>sup(x)+.012+(sup(x)>inf(x)+.05?.035*ero():-.03),x=>sup(x)-.02,Z+.012); };
    const dates=['Il y a 60 millions d’années','Il y a 60 millions d’années','Il y a 56 à 45 millions d’années','Il y a environ 45 millions d’années','Il y a 45 à 34 millions d’années','Il y a environ 25 millions d’années','Aujourd’hui'];
    const cam=[.22,.2,8.3,[0,-.35,0]];
    G.film(el,{ aria:'Coupe en 3D de deux plaques : la plaque de gauche plonge sous celle de droite, une ride continentale bloque la plongée, et le fond de l’océan passe par-dessus, ce qui forme la Grande Terre', ratio:.62,
      chapitres:[
        {d:4,cam:[.35,.32,8.6,[0,-.3,0]],m:'un océan',t:'Au départ, il n’y a pas d’île',x:'On regarde l’océan coupé comme un gâteau. À gauche, sous l’eau, une longue bande de continent : c’est un morceau de Zealandia, détaché de l’Australie. À droite, un fond d’océan ordinaire.'},
        {d:5,cam:[.15,.12,6.4,[1.6,-.3,0]],m:'une roche verte, tout en bas',t:'Sous l’océan dort une roche verte',x:'Le fond de l’océan est une croûte de basalte, épaisse de 6 à 7 km. Dessous commence le manteau, fait d’une roche verte et lourde : la péridotite. Elle contient un tout petit peu de nickel, environ 0,25 %. Normalement, personne ne la voit jamais.'},
        {d:7,cam,m:'une plaque plonge',t:'Les deux plaques se rapprochent, et l’une plonge',x:'Le sol de la Terre est découpé en plaques qui bougent de quelques centimètres par an. Ici, celle de gauche passe sous celle de droite et s’enfonce : c’est une subduction. Elle entraîne avec elle la bande de continent. Au-dessus de la plaque qui plonge naissent des volcans, les futures îles Loyauté.'},
        {d:6,cam:[.2,.14,6.6,[.3,-.2,0]],m:'le continent coince',t:'La bande de continent arrive, et ça coince',x:'Le continent est fait de roches plus légères. Il commence à être avalé, puis il résiste, comme un ballon qu’on enfonce dans l’eau. Mais derrière, les plaques poussent toujours.'},
        {d:7,cam:[.22,.2,7.2,[-.3,-.1,0]],m:'le fond de l’océan passe dessus',t:'Le fond de l’océan passe par-dessus',x:'La plaque de droite est poussée sur le continent. Sa roche verte, qui était sous l’océan, se retrouve au-dessus. C’est une obduction, l’inverse de ce qui se passe d’habitude. La couche posée là fait plus d’un kilomètre d’épaisseur.'},
        {d:6,cam:[.2,.16,8.2,[.35,-.5,0]],m:'la plaque casse, l’île monte',t:'En profondeur, la plaque se casse',x:'La partie qui pendait dans le manteau, lourde, tirait tout vers le bas. Elle finit par se détacher et couler. Libéré de ce poids, le continent remonte avec la roche verte sur le dos, et sort de l’eau.'},
        {d:6,cam:[.35,.3,7.4,[-.4,0,0]],m:'la pluie la transforme',t:'La Grande Terre d’aujourd’hui',x:'La pluie et les rivières ont usé la nappe. Il en reste le grand massif du Sud et une série de sommets isolés sur la côte ouest. Leur surface est devenue rouge, et c’est là que se trouve le nickel. La suite se passe dans le sol.'}],
      mesures:F=>[['Époque',dates[F.c]],['Ce qui se passe',['océan calme','océan calme','subduction','blocage','obduction','la plaque se rompt','érosion'][F.c],F.c===4?'#A9CF62':'']],
      pas(F,dt){ const but=F.c+Math.min(.999,F.s*1.15), d=but-T; T=Math.abs(d)>1.6||L.reduce?but:T+Math.sign(d)*Math.min(Math.abs(d),dt*(Math.abs(d)>.3?.9:.4)); if(Math.abs(T-vu)>.002||!M.man.p.length){ vu=T; forme(); } },
      dessine(S,F){ S.mesh(M.ast,CHAUD,{e:.25}); for(let k=0;k<5;k++) S.halo([-3+k*1.5,-3.1,Z],1.1,'#FF5A2A',.16+.05*Math.sin(F.t+k));
        S.mesh(M.man,MAN); S.mesh(M.con,CON); if(M.oce.i.length) S.mesh(M.oce,CRO); S.mesh(M.per,PER,{e:F.c===1?.16+.12*Math.sin(F.t*3):.04}); if(T<5.99||1) S.mesh(M.crs,CRO); if(romp()>0){ S.mesh(M.bas,MAN); S.mesh(M.basC,CRO); } if(ero()>0) S.mesh(M.sol,ROUGE);
        /* repères portés par la plaque de gauche : on la voit avancer puis plonger */
        const de=(xc()+1.5); for(let k=0;k<16;k++){ const x=-4+(k*.45+de)%7.2; if(x<Math.min(bout(),T>5.15?XB:9)-.05&&x>-3.95) S.sph([x,inf(x)-.72,Z],.035,'#E8EEF4',{e:.5}); }
        const v=lis(T,2.3,2.8); if(v>0){ S.cone([3.0,FOND,0],[3.0,FOND+1.15*v,0],.62,'#5B4A44'); S.cone([3.15,FOND,-1],[3.15,FOND+.95*v,-1],.5,'#5B4A44'); const act=v*(1-lis(T,4.6,5.4)); if(act>0) for(let k=0;k<4;k++){ const q=(F.t*.4+k/4)%1; S.halo([3.0,FOND+1.15*v+q*.7,0],.2+.3*q,k%2?'#FF7A2E':'#8A8F96',.6*act*(1-q)); } if(act>0) S.cyl([2.9,-1.3,Z-.02],[3.0,FOND+.9*v,.4],.03,'#FF6A2A',{e:1,a:.8*act}); }
        if(ero()>.6) for(let k=0;k<7;k++){ const x=-1.55+k*.27,z=((k*37)%20)/10-1, y=sup(x); if(y>MER+.03) S.cone([x,y,z],[x,y+.17,z],.035,'#2F7A45'); }
        S.boite([0,(MER-1.0)/2,0],[8,MER+1.0,2*Z-.08],'#2F7FD0',{a:.3,bord:.2});
        const f=(a,b,c)=>S.fleche(a,b,.035,c||'#FFFFFF',{e:.5}); if(F.c>=2&&F.c<=4){ const w=.12*Math.sin(F.t*3); f([-3.2+w,-.55,Z+.1],[-2.3+w,-.55,Z+.1]); if(F.c>2||F.c===2) f([3.5-w,-.55,Z+.1],[2.7-w,-.55,Z+.1]); } if(F.c===5&&F.s>.4) f([-.9,-.3,Z+.12],[-.9,.6,Z+.12],'#A9CF62'); if(F.c===5) f([2.75,-2.0,Z+.12],[2.9,-2.7,Z+.12],'#FF8A80'); },
      etiquettes(S,F){ const c=F.c, t=(p,s,k,x,y)=>S.tag(p,s,k||'',x||0,y||0); if(c===0){ t([-2.2,inf(-2.2),1],'bande de continent (Zealandia)','#E8C68E',20,-70); t([1.8,FOND,1],'fond de l’océan','',0,-50); }
        if(c===1){ t([1.2,FOND-.05,Z],'croûte : basalte','',-10,-60); t([1.9,-.55,Z],'manteau : péridotite','#A9CF62',0,70); }
        if(c===2){ t([-1.9+de2(),.5,1],'continent','#E8C68E',0,-60); if(F.s>.5){ t([1.7,inf(1.7)-.5,Z],'plaque qui plonge','',-20,66); t([3,FOND+1,0],'volcans des Loyauté','#FFB07A',-20,-40); } }
        if(c===3){ t([.25,.45,Z],'ça coince ici','#FF8A80',-30,-90); t([1.9,-.5,Z],'péridotite','#A9CF62',20,-90); }
        if(c===4){ t([-.6,sup(-.6)-.15,Z],'la péridotite passe dessus','#A9CF62',0,-80); t([-1.6,-.1,Z],'continent','#E8C68E',-10,80); }
        if(c===5){ t([-.6,sup(-.6),Z],'l’île sort de l’eau','#A9CF62',0,-70); if(F.s>.35) t([2.35,-1.75,Z],'morceau qui coule','#FF8A80',10,46); }
        if(c===6){ t([-1.1,sup(-1.1),1],'terre rouge','#FF9A72',-30,-80); t([-.7,sup(-.7)-.3,Z],'péridotite','#A9CF62',0,90); if(!S.tel) t([-2.8,MER,0],'lagon','#8FC4FF',0,-50); t([3,FOND+1,0],'îles Loyauté','',-20,-40); } function de2(){ return xc()+1.5; } },
      info:{ rare:['Pourquoi est-ce si rare ?','D’habitude, c’est la plaque océanique, plus lourde, qui disparaît sous le continent. Pour qu’elle passe dessus, il faut que le continent soit du côté de la plaque qui plonge, et qu’il arrive jusqu’à la fosse. C’est arrivé aussi à Oman, en Papouasie et à Terre-Neuve. La nappe calédonienne est l’une des plus grandes du monde.'],
        preuve:['Comment le sait-on ?','La péridotite repose à plat sur des roches plus jeunes qu’elle : elle est donc arrivée après, par-dessus. À sa base, une fine couche de roche a été cuite par le frottement il y a 56 millions d’années : c’est l’âge du début de la plongée. Et dans le nord, vers Pouébo, on trouve des roches descendues à environ 70 km de profondeur puis remontées, il y a 38 à 34 millions d’années.'],
        manteau:['La péridotite, c’est quoi ?','Une roche faite surtout d’un minéral vert, l’olivine, riche en magnésium et en fer. Le nickel, qui a presque la même taille que ces atomes, y prend leur place de temps en temps. C’est la roche la plus abondante des 400 premiers kilomètres sous nos pieds.'],
        debat:['Ce qui est encore discuté','Tout le monde est d’accord sur la plongée, le blocage et la nappe posée dessus. On discute encore de la façon dont elle a avancé : poussée par l’arrière, ou en glissant sur une pente. La rupture de la plaque en profondeur est l’explication la plus citée pour le soulèvement de l’île, mais personne ne l’a vue directement.'],
        simplif:['Ce qui est simplifié','Les hauteurs sont très exagérées par rapport aux longueurs : en vrai, l’île fait 50 km de large pour 1,6 km de haut. Des dizaines de millions d’années passent en une minute. On ne montre pas la nappe de basaltes (Poya), arrivée juste avant la péridotite et coincée dessous, ni le fait que les plaques se rapprochaient de biais.'],
        sources:['Sources','P. Maurizot, D. Cluzel et coll., « The Eocene Subduction–Obduction Complex of New Caledonia », Geological Society, London, Memoirs 51 (2020) : 56 Ma, profondeur de 70 km, exhumation de 38 à 34 Ma. Épaisseurs et mise en place de la nappe : travaux réunis par le CNRT Nickel (Nouméa). B. Sevin et coll., Tectonics (2014) : rupture de la plaque et soulèvement. Pour débuter : C’Nickel (cnickel.nc), fiche n° 1.'] }});
  }
});
