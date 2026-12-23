/* Bloc « fil-electrique » (3D) : l'interrupteur et la lampe (le champ file) → les électrons dans le cuivre (la dérive) → où passe l'énergie (deux fils, câble coaxial).
   Demande assets/js/labo3d.js. */
Labo.defineBloc('fil-electrique',{
  titre:'Le fil électrique : des électrons lents, une énergie très rapide',
  mount(el){
    const L=Labo, G=Labo3D, C=L.C, nb=G.nb, CE='#C6F24E', CB=C.blue, CU='#D98850';
    const V=2e8, LONG=3, SL=1e8, S0=1.5e-6, NE=8.5e28; let ferme=false, front=0, I=10, coax=false, temps=0;
    const vd=()=>I/(NE*1.602e-19*S0), dureeM=()=>{ const s=1/vd(); return s<5400?Math.round(s/60)+' min':(s/3600).toLocaleString('fr-FR',{maximumFractionDigits:1})+' h'; };
    /* cuivre : cubique à faces centrées */
    const at=[]; for(let i=0;i<=8;i++) for(let j=0;j<=4;j++) for(let m=0;m<=4;m++) if((i+j+m)%2===0) at.push({p:[(i-4)*.78,(j-2)*.78,(m-2)*.78],f:i*2.1+j*3.7+m*5.3});
    const X=3.5,Y=1.8, es=Array.from({length:30},(_,k)=>{ const z=Math.random()*2-1,b=Math.random()*6.2832,s=Math.sqrt(1-z*z); return {p:[(Math.random()*2-1)*X,(Math.random()*2-1)*Y,(Math.random()*2-1)*Y],v:[s*Math.cos(b)*5,s*Math.sin(b)*5,z*5]}; });
    /* champ de deux fils parallèles (x = direction du fil, fils en z = ±E0) : cercles exacts */
    const E0=1.15, RF=.3; const cercle=(cy,cz,r,a0,a1,n)=>Array.from({length:n+1},(_,k)=>{ const a=a0+(a1-a0)*k/n; return [0,cy+r*Math.sin(a),cz+r*Math.cos(a)]; });
    const eLignes=[]; for(const h of [0,.6,1.45]) for(const s of h?[1,-1]:[1]){ const P=[]; if(!h) for(let k=0;k<=20;k++) P.push([0,0,-E0+2*E0*k/20]); else { const c=s*(h*h-E0*E0)/(2*h), r=Math.hypot(E0,c); const a0=Math.atan2(-c,-E0); let a1=Math.atan2(-c,E0); if(s>0){ while(a1>a0) a1-=6.2832; } else { while(a1<a0) a1+=6.2832; } for(let k=0;k<=40;k++){ const a=a0+(a1-a0)*k/40; P.push([0,c+r*Math.sin(a),r*Math.cos(a)]); } }
      const Q=P.filter(p=>Math.hypot(p[1],p[2]-E0)>RF&&Math.hypot(p[1],p[2]+E0)>RF); eLignes.push({P:Q,m:G.tube(Q,.018,5)}); }
    const bLignes=[]; for(const r of [.5,.85]) for(const s of [1,-1]){ const c=Math.hypot(E0,r); const P=cercle(0,s*c,r,0,6.2832,48); bLignes.push({P,s:-s,m:G.tube(P,.018,5)}); }
    const bCoax=[.62,.9].map(r=>({P:cercle(0,0,r,0,6.2832,48),s:-1,m:G.tube(cercle(0,0,r,0,6.2832,48),.02,5)}));
    const T=(r0,r1,a,b,x0,x1)=>G.tour([[x0,r0],[x0,r1],[x1,r1],[x1,r0]],a,b,'x'), gaine=T(1.3,1.45,1.9,5.7,-3.4,-.6), tresse=T(1.16,1.28,1.9,5.7,-3.4,.4), isoC=T(.3,1.14,1.9,5.7,-3.4,1.4), bout=G.tour([[1.4,.3],[1.4,1.14]],0,6.2832,'x');
    const fils=(S,z)=>{ S.cyl([-3.3,0,z],[2.75,0,z],.07,CU,{m:.85}); S.cyl([-3.3,0,z],[2.75,0,z],.17,z>0?'#C0392B':'#2F6FD0',{a:.26,bord:.5}); };
    let btn;
    const B=G.bloc(el,{ aria:'Deux fils reliant une pile à une lampe en 3D, avec le front du champ électrique ; puis les électrons entre les atomes de cuivre ; puis les champs et le trajet de l’énergie autour de deux fils et dans un câble coaxial',
      reglages:'<button type="button" class="primary" data-r="int">Fermer l’interrupteur</button><label class="slider" data-r="i"><span>Courant</span><input type="range" min="0" max="16" step="1" value="10"><strong>10 A</strong></label>'+
        '<div class="seg" role="group" aria-label="Type de câble" data-r="cab"><button type="button" data-c="0" aria-pressed="true">Deux fils</button><button type="button" data-c="1" aria-pressed="false">Câble coaxial</button></div>',
      voir:[['int'],['i'],['cab']],
      monte(b){ btn=b.r('int'); btn.onclick=()=>{ ferme=!ferme; front=0; btn.textContent=ferme?'Ouvrir l’interrupteur':'Fermer l’interrupteur'; b.legende(); };
        const a=b.r('i'); a.querySelector('input').oninput=e=>{ I=+e.target.value; a.querySelector('strong').textContent=I+' A'; b.legende(); };
        const q=b.el.querySelectorAll('[data-c]'); q.forEach(z=>z.onclick=()=>{ coax=z.dataset.c==='1'; q.forEach(w=>w.setAttribute('aria-pressed',w===z)); b.S.vue(vueC()); b.legende(); }); },
      mesures:et=>et===0?[['Distance parcourue par le champ',nb(front*LONG,'m'),CE],['Temps écoulé',nb(front*LONG/V,'s')],['Avancée d’un électron',front>0?nb(front*LONG/V*vd()*1e15,'m').replace(/ (.?)m$/,(m,p)=>' × 10⁻¹⁵ m'):'0 m','#FF8A80']]:
        et===1?[['Vitesse dans tous les sens','1 570 km/s'],['Avancée moyenne',(vd()*1000).toLocaleString('fr-FR',{maximumFractionDigits:2})+' mm/s','#FF8A80'],['Pour avancer de 1 m',I?dureeM():'jamais']]:
        [['Vitesse de l’énergie','≈ 200 000 km/s'],['Champ hors du câble',coax?'nul':'présent',coax?C.n:CB],['L’énergie passe','dans l’isolant']],
      pas(dt,et){ temps+=dt; if(ferme) front=Math.min(1,front+dt/SL*V/LONG); if(et===1) es.forEach(e=>{ for(let c=0;c<3;c++) e.p[c]+=e.v[c]*dt; e.p[0]-=I*.03*dt; if(e.p[0]<-X) e.p[0]+=2*X; if(e.p[0]>X) e.p[0]-=2*X; for(const c of [1,2]) if(Math.abs(e.p[c])>Y){ e.p[c]=Math.sign(e.p[c])*Y; e.v[c]*=-1; } }); },
      etapes:[
        {nom:'J’allume la lampe', m:'la poussée file le long du fil', echelle:'3 m de fil · ralenti 100 millions de fois', cam:{yaw:.5,pitch:.5,dist:8.6,cible:[0,.1,0]},
          legende:()=>!ferme?['Interrupteur ouvert : le fil est plein d’électrons, mais rien ne les pousse','Ferme l’interrupteur et regarde ce qui file vers la lampe.']:front<1?['Ce qui file, c’est le champ, pas les électrons','Il court le long des deux fils à environ 200 000 km/s. À son passage, chaque électron, déjà sur place, se met à avancer.']:['La lampe s’allume après 15 milliardièmes de seconde','Aucun électron n’a eu le temps de faire le trajet : ce sont ceux de la lampe, déjà là, qui ont été poussés.'],
          dessine(S){ const x0=-2.4, xf=x0+(2.75-x0)*front; fils(S,.75); fils(S,-.75); S.cyl([-3.3,0,-.75],[-3.3,0,-.42],.07,CU,{m:.85}); S.cyl([-3.3,0,.75],[-3.3,0,.52],.07,CU,{m:.85}); S.cyl([-3.3,0,-.42],[-3.3,0,.36],.24,'#2B333C'); S.cyl([-3.3,0,.36],[-3.3,0,.5],.24,'#D9A441',{m:.5});
            const a=ferme?0:.6; S.boite([-2.65,-.13,.75],[.8,.1,.4],'#39434E'); S.cyl([-2.95,.1,.75],[-2.95+.6*Math.cos(a),.1+.6*Math.sin(a),.75],.06,'#E3B341',{m:.8});
            for(const z of [.75,-.75]) for(let k=0;k<26;k++){ const x=-3.2+k*.23, on=ferme&&x<xf&&x>x0, d=on?((temps*.12)%.23)*(z>0?-1:1):0; S.elec([x+d,.02+Math.sin(k*9+temps*9)*.02,z+Math.cos(k*5+temps*8)*.02],.055); }
            if(ferme) for(let x=x0+.25;x<xf;x+=.42) S.fleche([x,0,.52],[x,0,-.52],.02,CE,{e:.6,a:front<1&&xf-x<.5?.95:.5}); if(ferme&&front<1){ for(const z of [.75,-.75]) S.halo([xf,0,z],.75,CE,.9); S.halo([xf,0,0],.8,CE,.4); }
            const on=front>=1&&ferme; S.cyl([2.75,0,.75],[2.75,0,.2],.05,'#C9CED4',{m:.9}); S.cyl([2.75,0,-.75],[2.75,0,-.2],.05,'#C9CED4',{m:.9}); S.cyl([2.75,-.05,0],[2.75,.2,0],.36,'#D8DEE4'); S.sph([2.75,.42,0],.36,on?'#FFF0B8':'#8A949E',on?{e:1.6}:{a:.5}); if(on){ S.halo([2.75,.42,0],2,'#FFD98A',.8); } },
          etiquettes(S){ S.tag([2.75,.7,0],'lampe à DEL','',0,-34); S.tag([-3.3,0,0],'pile','',-24,40); S.tag([-2.65,.1,.75],'interrupteur','',20,46); if(ferme&&front<.8&&front>.05) S.tag([-2.4+5.15*front,0,-.75],'front du champ',CE,0,-44); }},
        {nom:'Dans le cuivre', m:'chaque électron n’avance que très lentement', echelle:'0,26 nm entre deux atomes', cam:{yaw:.4,pitch:.24,dist:9.4,cible:[0,0,0]},
          legende:()=>I?['À '+I+' A, les électrons avancent de '+(vd()*1000).toLocaleString('fr-FR',{maximumFractionDigits:2})+' mm par seconde','Ils foncent dans tous les sens à 1 570 km/s, mais ces mouvements se compensent. Il ne reste qu’un très lent glissement vers le +. Le courant est fort parce qu’ils sont très nombreux.']:['Sans courant, ils foncent quand même','Autant dans un sens que dans l’autre : en moyenne, personne n’avance.'],
          dessine(S){ at.forEach(q=>S.sph(q.p.map((c,i)=>c+.02*Math.sin(temps*(15+i*3)+q.f*(i+1))),.21,CU,{m:.55})); es.forEach(e=>{ for(let k=1;k<4;k++) S.halo(G.add(e.p,e.v,-k*.022),.2,'#FF3D33',.4-k*.09); S.elec(e.p,.085); });
            if(I) S.fleche([.9,-2.35,1.2],[.9-I*.16,-2.35,1.2],.07,'#FF6A60',{e:.4}); },
          etiquettes(S){ if(I) S.tag([.9-I*.08,-2.35,1.2],'avancée moyenne (× 3 milliards)','#FF8A80',0,26); S.tag([1.56,1.56,1.56],'atome de cuivre','#F0B48C',40,-40); }},
        {nom:'Où passe l’énergie', m:'l’énergie voyage autour du fil', echelle:'champs calculés', cam:vueC(), legende:()=>coax?['Câble coaxial : tout reste enfermé dans l’isolant','L’âme et la tresse portent des courants opposés : dehors, leurs champs s’annulent. Rien ne fuit, et rien n’entre : c’est pour ça qu’on l’utilise pour les antennes.']:['L’énergie voyage autour des fils, pas dedans','Là où champ électrique (vert) et champ magnétique (bleu) se croisent, l’énergie avance (flèches blanches), de la pile vers la lampe. Dans les deux fils, les courants sont opposés, mais l’énergie va dans le même sens. Le fil sert de rail.'],
          dessine(S){ const f=(k,n,t)=>((k/n+t)%1+1)%1, poynt=(y,z,x0,x1,r)=>{ for(let k=0;k<4;k++){ const q=f(k,4,temps*.16), x=x0+(x1-x0)*q; S.fleche([x,y,z],[x+.75,y,z],r,'#FFFFFF',{e:.5,a:Math.min(.97,Math.sin(q*3.14)*1.6)}); } };
            const anime=(l,x,col,n,sens)=>{ const N=l.P.length-1; for(let k=0;k<n;k++){ const m=f(k,n,temps*.05*sens)*(N-1)|0, a=l.P[m],b=l.P[Math.min(N,m+1)], d=G.norm(G.sub(b,a)); S.fleche([x,a[1],a[2]],[x+0,a[1]+d[1]*.2*sens,a[2]+d[2]*.2*sens],.035,col,{e:.5}); } };
            if(!coax){ for(const z of [E0,-E0]){ S.cyl([-3.4,0,z],[3.2,0,z],.16,CU,{m:.85}); S.cyl([-3.4,0,z],[1.9,0,z],.29,z>0?'#C0392B':'#2F6FD0',{a:.4}); for(let k=0;k<14;k++) S.elec([-3.2+f(k,14,temps*(z>0?-.01:.01))*6.2,.17,z],.05); }
              for(const x of [-.6]){ eLignes.forEach(l=>{ S.mesh(l.m,CE,{pos:[x,0,0],e:.4}); anime(l,x,CE,1,-1); }); bLignes.forEach(l=>{ S.mesh(l.m,CB,{pos:[x,0,0],e:.5}); anime(l,x,'#A9D2FF',2,l.s); }); } poynt(0,0,-3,2.6,.06); poynt(.42,0,-2.7,2.9,.045); poynt(-.42,0,-2.7,2.9,.045); }
            else { S.cyl([-3.4,0,0],[2.9,0,0],.28,CU,{m:.85}); S.mesh(gaine,'#23282E'); S.mesh(tresse,'#B9C1C9',{m:.8}); S.mesh(isoC,'#E8EEF4',{a:.22}); S.mesh(bout,'#E8EEF4',{a:.3});
              for(const x of [-2.4,-.4]){ for(let k=0;k<8;k++){ const a=k/8*6.2832+.2,c=Math.cos(a),s=Math.sin(a); S.fleche([x,.32*c,.32*s],[x,1.1*c,1.1*s],.022,CE,{e:.5}); } } for(const x of [-1.4,.6]) bCoax.forEach(l=>{ S.mesh(l.m,CB,{pos:[x,0,0],e:.6}); anime(l,x,'#A9D2FF',2,l.s); });
              for(const [y,z] of [[.72,.2],[.3,.7],[-.35,.68]]) poynt(y,z,-2.9,1.0,.04); for(let k=0;k<10;k++) S.elec([-3.2+f(k,10,-temps*.01)*6,.2,.2],.05); } },
          etiquettes(S){ if(!coax){ S.tag([3.2,0,E0],'aller (+)','#FF9C8F',20,30); S.tag([3.2,0,-E0],'retour (−)','#8FC4FF',20,-30); S.tag([-.6,1.45,0],'champ électrique',CE,0,-26); S.tag([-.6,-.85,1.43],'champ magnétique','#A9D2FF',-40,40); S.tag([2.6,0,0],'énergie','#FFFFFF',30,0); }
            else { S.tag([2.7,0,0],'âme','#F0B48C',10,-46); S.tag([1.2,-.9,.3],'isolant','',46,36); S.tag([.1,-1.2,.2],'tresse','',10,58); S.tag([-2,-1.4,.2],'gaine','',-20,44); S.tag([-2.4,.9,.5],'champ électrique',CE,-10,-62); S.tag([.6,.9,.1],'champ magnétique','#A9D2FF',40,-64); } }}
      ],
      info:{
        derive:['Pourquoi si lent ?','Dans 1 mm³ de cuivre, il y a 85 milliards de milliards d’électrons libres. Avec une foule pareille, inutile d’aller vite : 10 A dans un fil de 1,5 mm² correspondent à v = I / (n·e·S) ≈ 0,5 mm/s. Le calcul est refait en direct quand tu changes le courant.'],
        propagation:['Alors pourquoi la lampe s’allume tout de suite ?','Le fil est déjà plein d’électrons, comme un tuyau plein d’eau. Fermer l’interrupteur déplace un peu de charge à cet endroit ; le champ qui en résulte pousse les voisins, et ainsi de suite, à une vitesse proche de celle de la lumière. (L’image du tuyau s’arrête là : dans le tuyau l’énergie est dans l’eau, ici elle est autour du fil.)'],
        energie:['L’énergie est vraiment dehors ?','Oui. Le flux d’énergie est donné par le vecteur de Poynting, E × B / μ₀. Dans le cuivre, le champ électrique est presque nul : presque rien n’y passe, sauf la petite part qui chauffe le fil. L’essentiel voyage dans l’isolant, entre les deux conducteurs et tout près d’eux.'],
        blindage:['Pourquoi la tresse protège','Le champ magnétique de l’âme et celui de la tresse sont égaux et opposés à l’extérieur : somme nulle. Les charges aussi se compensent. En sens inverse, les parasites extérieurs s’arrêtent sur la tresse.'],
        simplif:['Ce qui est simplifié','Dans la première vue, l’avancée des électrons est exagérée : en 15 ns, ils parcourent en vrai bien moins que la taille d’un atome. Le front est dessiné net et la lampe s’allume dès la première arrivée ; en réalité, des échos vont et viennent quelques fois avant l’équilibre. Dans le cuivre, les électrons sont des ondes de probabilité étalées, pas des billes, et ils parcourent environ 40 nm entre deux chocs, bien plus que ce qu’on voit ici. Les lignes de champ sont exactes pour deux fils fins.']
      }});
    function vueC(){ return coax?{yaw:.62,pitch:.3,dist:8,cible:[-.2,0,0]}:{yaw:.62,pitch:.3,dist:8.6,cible:[0,0,0]}; }
  }
});
