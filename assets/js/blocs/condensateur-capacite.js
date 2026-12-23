/* Bloc « condensateur-capacite » (3D) : le composant réel → la feuille enroulée qu'on déroule → deux plaques face à face, les charges, le champ, l'isolant.
   Demande assets/js/labo3d.js. */
Labo.defineBloc('condensateur-capacite',{
  titre:'Le condensateur : des électrons entassés d’un côté, qui manquent de l’autre',
  mount(el){
    const L=Labo, G=Labo3D, C=L.C, nb=G.nb, CE='#C6F24E', CU='#D98850', PL='#FFB547', AL='#C4CCD4';
    const R=1000, RC=.1, QE=1.602e-19; let U=9, mode='vide', isol=true, u=0, i=0, pic=0, flash=0, phase=0, temps=0, der=0, lent=1, hist=[];
    const Cap=()=>isol?1e-3:1.11e-4;
    /* ---- boîtier ---- */
    const jupe=(a0,a1)=>G.tour([[-1.25,.8],[-1.3,.86],[-1.12,.88],[-1.0,.82],[-.9,.88],[1.22,.88],[1.32,.8],[1.32,.7]],a0,a1,'y'), manchon=jupe(0,6.2832), manchonM=jupe(2.6,5.2), bande=G.tour([[-.88,.886],[1.2,.886]],1.15,1.75,'y'), dessus=G.tour([[1.27,0],[1.27,.78],[1.3,.78]],0,6.2832,'y'), fond=G.tour([[-1.24,0],[-1.24,.8]],0,6.2832,'y');
    const marque=G.tour([[-.09,.892],[.09,.892]],1.38,1.52,'y');
    /* ---- rouleau : 4 couches (feuille +, papier, feuille −, papier), déroulées depuis l'extérieur ---- */
    const PAS=.115, R0=.16, R1=.72, ST=Math.PI*(R1*R1-R0*R0)/PAS, NS=230; const COUCHES=[[AL,.9,0,.92],['#E9DFC6',0,.75,1],['#8E979F',.9,1.4,.92],['#E9DFC6',0,2.15,1]];
    const ruban=c=>{ const nv=1, p=new Array((NS+1)*2*3).fill(0), n=p.slice(), ix=[]; for(let k=0;k<NS;k++){ const a=k*2; ix.push(a,a+2,a+1,a+1,a+2,a+3); } return {p,n,i:ix,c}; };
    const rubans=COUCHES.map((_,c)=>ruban(c)); let dessineA=-1;
    function enrouler(q){ if(Math.abs(q-dessineA)<.0015) return; dessineA=q; const deroule=q*4.6, s0=ST-deroule, rr=s=>Math.sqrt(R0*R0+s*PAS/Math.PI), th=s=>2*Math.PI*(rr(s)-R0)/PAS, t0=th(s0), r0=rr(s0);
      rubans.forEach((g,c)=>{ const dl=COUCHES[c][2]*q, hh=1.02*COUCHES[c][3], off=(c-1.5)*PAS/4, sm=ST-dl; for(let k=0;k<=NS;k++){ const s=sm*k/NS; let x,z,nx,nz;
          if(s<=s0){ const a=th(s)-t0+Math.PI/2, r=rr(s)+off; x=-r*Math.cos(a); z=r*Math.sin(a); nx=-Math.cos(a); nz=Math.sin(a); } else { const m=s-s0; const o=off*(1+m*.9*q); x=m; z=r0+o+.10*Math.sin(m*1.1)*Math.min(1,m)*q; nx=0; nz=1; }
          for(let v=0;v<2;v++){ const j=(k*2+v)*3; g.p[j]=x; g.p[j+1]=v?hh:-hh; g.p[j+2]=z; g.n[j]=nx; g.n[j+1]=0; g.n[j+2]=nz; } } g.maj=true; }); }
    /* ---- plaques ---- */
    const D=1.15, NA=7, at=[]; for(let a=0;a<NA;a++) for(let b=0;b<NA;b++) at.push([(a-3)*.42,(b-3)*.42]); const ordre=at.map((_,k)=>k).sort((a,b)=>((a*7919+13)%97)-((b*7919+13)%97));
    const circ=[[D,0,0],[3.6,0,0],[3.6,-2.6,0],[-3.6,-2.6,0],[-3.6,0,0],[-D,0,0]], dl=circ.slice(1).map((p,k)=>G.len(G.sub(p,circ[k]))), DT=dl.reduce((a,b)=>a+b); const surC=s=>{ s=((s%DT)+DT)%DT; let k=0; while(s>dl[k]&&k<dl.length-1) s-=dl[k++]; return G.add(circ[k],G.sub(circ[k+1],circ[k]),s/dl[k]); };
    const charge=v=>{ if(v===mode&&v!=='court') return; mode=v; if(v==='court'){ pic=u/RC; } };
    const B=G.bloc(el,{ aria:'Un condensateur électrolytique en 3D, puis déroulé en feuilles d’aluminium et de papier, puis deux plaques où des électrons s’accumulent d’un côté et manquent de l’autre',
      reglages:'<button type="button" class="primary" data-r="ch">Charger</button><button type="button" data-r="de">Décharger</button><button type="button" data-r="cc">Court-circuit</button>'+
        '<div class="seg" role="group" aria-label="Isolant" data-r="iso"><button type="button" data-i="1" aria-pressed="true">Oxyde d’aluminium</button><button type="button" data-i="0" aria-pressed="false">Air</button></div>'+
        '<label class="slider" data-r="u"><span>Tension de la pile</span><input type="range" min="1" max="12" step="1" value="9"><strong>9 V</strong></label>'+
        '<label class="slider" data-r="dr"><span>Dérouler</span><input type="range" min="0" max="100" value="100"></label>',
      voir:[['ch','de','cc','u'],['dr'],['ch','de','cc','iso','u']],
      monte(b){ b.r('ch').onclick=()=>{ charge('charge'); b.legende(); }; b.r('de').onclick=()=>{ charge('decharge'); b.legende(); }; b.r('cc').onclick=()=>{ if(u>.05) charge('court'); b.legende(); };
        const q=b.el.querySelectorAll('[data-i]'); q.forEach(z=>z.onclick=()=>{ const Q=Cap()*u; isol=z.dataset.i==='1'; u=Math.min(U,Q/Cap()); q.forEach(w=>w.setAttribute('aria-pressed',w===z)); b.legende(); });
        const a=b.r('u'); a.querySelector('input').oninput=e=>{ U=+e.target.value; a.querySelector('strong').textContent=U+' V'; }; b.cible=1; b.r('dr').querySelector('input').oninput=e=>{ b.cible=e.target.value/100; der=b.cible; }; def=b; },
      mesures:et=>et===1?[['Feuille, à la règle','≈ 100 cm²'],['Couche isolante','≈ 30 nm'],['Capacité obtenue','1 000 µF']]:[['Tension du condensateur',nb(u<.004?0:u,'V'),CE],[mode==='court'&&pic?'Pic de courant':'Courant',nb(mode==='court'&&pic?pic:Math.abs(i)<2e-6?0:Math.abs(i),'A'),'#FF8A80'],['Électrons déplacés',exp(Cap()*u/QE)],['Temps',lent>1?'ralenti × '+lent.toLocaleString('fr-FR'):'réel']],
      pas(dt,et){ temps+=dt; const court=mode==='court'&&u>.02; lent=court?5000:1; const r=court?RC:R, E=mode==='charge'?U:0; if(mode!=='vide'){ const u0=u, t=dt/lent; u=E+(u-E)*Math.exp(-t/(r*Cap())); i=Cap()*(u-u0)/(t||1); if(mode!=='charge'&&u<.02){ u=0; i=0; } }
        flash=court?Math.min(1,u/6+.1):Math.max(0,flash-dt*3); const vit=Math.sign(i)*Math.min(2.6,court?2.6:Math.sqrt(Math.abs(i)*1000)*.62); phase+=vit*dt; hist.push([u,court?i/10:i*1000]); if(hist.length>420) hist.shift();
        if(et===1&&def) der+=(def.cible-der)*Math.min(1,dt*1.6); },
      courbe(x,W,H){ const n=420,X=k=>W-(hist.length-k)*W/n; L.line(x,0,H/2,W,H/2,'#25313D',1); [[0,CE],[1,'#FF6A60']].forEach(([c,col])=>{ x.beginPath(); hist.forEach((q,k)=>{ const y=H/2-L.clamp(q[c]/12,-1.05,1.05)*H*.4; k?x.lineTo(X(k),y):x.moveTo(X(k),y); }); x.strokeStyle=col; x.lineWidth=2; x.stroke(); }); L.txt(x,'tension',8,12,'left',CE,1); L.txt(x,'courant',62,12,'left','#FF8A80',1); },
      etapes:[
        {nom:'Le composant', m:'on pousse des électrons dedans', echelle:'≈ 1 cm de haut', cam:{yaw:.28,pitch:.34,dist:7.2,cible:[0,-.35,0]}, legende:()=>dire(),
          dessine(S){ S.mesh(manchon,'#22375E'); S.mesh(bande,'#C9D3DE'); for(let k=0;k<4;k++) S.mesh(marque,'#1B2A45',{pos:[0,-.55+k*.45,0]}); S.mesh(dessus,AL,{m:.9}); S.boite([0,1.275,0],[1.0,.012,.03],'#59626B'); S.boite([0,1.275,0],[.03,.012,1.0],'#59626B'); S.mesh(fond,'#1A1D21');
            const cc=mode==='court'&&flash>0; S.cyl([-.35,-1.24,0],[-.35,-2.6,0],.055,'#C9CED4',{m:.9}); S.cyl([.35,-1.24,0],[.35,-2.3,0],.055,'#C9CED4',{m:.9});
            if(cc){ S.cyl([-.62,-2.0,.06],[.62,-2.0,.06],.05,CU,{m:.9}); for(const x of [-.35,.35]){ S.halo([x,-2,.1],.9*flash,'#FFD27A',flash); S.halo([x,-2,.1],.35,'#FFFFFF',flash); } }
            const v=Math.abs(i)>2e-5||cc; if(v) for(let k=0;k<4;k++){ const f=((k/4+phase*.7)%1+1)%1; S.elec([.35,-2.25+f*.95,.07],.05); S.elec([-.35,-1.3-f*.95,.07],.05); } },
          etiquettes(S){ S.tag([.35,-2.2,0],'borne −','#6FB6FF',52,10); S.tag([-.35,-2.5,0],'borne + (patte longue)',PL,-70,8); S.tag([.1,.4,.88],'la bande repère le −','',90,-52); }},
        {nom:'Déroulé', m:'deux grandes feuilles qui ne se touchent pas', echelle:'en vrai : des dizaines de tours', cam:{yaw:.3,pitch:.55,dist:8.6,cible:[1.7,0,.4]}, entree(){ der=0; if(def){ def.cible=1; def.r('dr').querySelector('input').value=100; } },
          legende:()=>['Deux longues feuilles d’aluminium, séparées par du papier','Tout est enroulé pour tenir dans le boîtier : beaucoup de surface dans peu de place. La première feuille porte une couche d’oxyde environ deux mille fois plus fine qu’un cheveu : c’est elle, le vrai isolant. Le papier retient un liquide conducteur.'],
          dessine(S){ enrouler(der); rubans.forEach((g,c)=>S.mesh(g,COUCHES[c][0],{m:COUCHES[c][1]})); S.mesh(manchonM,'#22375E',{a:.9*(1-der)+.0,pos:[0,der*.9,0]}); S.cyl([-.05,1,0],[-.05,1.7,0],.05,'#C9CED4',{m:.9}); S.cyl([.09,1,.05],[.09,1.7,.05],.05,'#C9CED4',{m:.9}); },
          etiquettes(S){ if(der<.75) return; S.tag([4.3,-.75,.75],'feuille + (oxydée)',PL,0,46); S.tag([1.4,.6,.85],'papier humide','#EFE6CF',S.tel?-10:10,S.tel?-88:-64); S.tag([2.85,.6,.85],'feuille −','#6FB6FF',20,-72); S.tag([-.5,-.4,.4],'rouleau','',-44,54); }},
        {nom:'Entre les plaques', m:'ils s’entassent et repoussent les suivants', echelle:'écart très agrandi', cam:{yaw:.42,pitch:.26,dist:10.6,cible:[0,-.65,0]}, entree(){ if(u<.1){ mode='vide'; charge('charge'); } }, legende:()=>dire(),
          dessine(S){ const n=(Cap()*u)/(1e-3*12)*49; for(const s of [-1,1]) S.boite([s*(D+.08),0,0],[.12,3.05,3.05],AL,{m:.85,a:.42});
            ordre.forEach((k,r)=>{ const [y,z]=at[k], f=L.clamp(n-r,0,1); S.sph([-D,y,z],.13,f>.5?PL:'#9AA6B2',{e:f>.5?.45:0,m:f>.5?0:.6}); S.sph([D,y,z],.13,'#9AA6B2',{m:.6}); if(f>0) S.elec([D-.2,y+.1,z+.1],.085*f); });
            const F=u/12; if(isol) for(let a=0;a<3;a++) for(let b=0;b<4;b++) for(let c=0;c<4;c++){ const p=[(a-1)*.55,(b-1.5)*.72,(c-1.5)*.72], e=.03+F*.10; S.sph([p[0]+e,p[1],p[2]],.085,'#FFD7A0',{a:.96}); S.sph([p[0]-e,p[1],p[2]],.125,'#7FA8E8',{a:.96}); }
            if(F>.03) for(const y of [-1.08,0,1.08]) for(const z of [-1.08,0,1.08]) S.fleche([-D+.25,y,z],[-D+.25+(2*D-.55)*Math.min(1,.25+F*.9),y,z],.018+F*.02,CE,{e:.5});
            const cu=(a,b)=>S.cyl(a,b,.065,CU,{m:.85}); cu([D+.1,0,0],[3.6,0,0]); cu([-D-.1,0,0],[-3.6,0,0]); cu([3.6,0,0],[3.6,-2.6,0]); cu([-3.6,0,0],[-3.6,-2.6,0]); cu([3.6,-2.6,0],[.75,-2.6,0]); cu([-3.6,-2.6,0],[-.75,-2.6,0]); for(const x of [3.6,-3.6]) for(const y of [0,-2.6]) S.sph([x,y,0],.065,CU,{m:.85});
            if(mode==='charge'){ S.cyl([-.55,-2.6,0],[.75,-2.6,0],.27,'#2B333C'); S.cyl([-.75,-2.6,0],[-.55,-2.6,0],.27,'#D9A441',{m:.5}); } else cu([-.75,-2.6,0],[.75,-2.6,0]);
            for(let k=0;k<26;k++){ const s=k/26*DT-phase; S.elec(surC(s),.085); } if(mode==='court'&&flash>0){ S.halo([0,-2.6,0],2*flash,'#FFD27A',flash); S.halo([0,-2.6,0],.6,'#FFFFFF',flash); } },
          etiquettes(S){ S.tag([-D,1.5,0],'il manque des électrons',PL,-46,-24); S.tag([D,1.5,0],'électrons en trop','#FF8A80',46,-24); if(u>1) S.tag([0,-1.08,1.08],'champ électrique',CE,0,46); S.tag([0,-2.6,0],mode==='charge'?'pile':mode==='court'?'fil direct':'résistance','',0,32); }}
      ],
      info:{
        avance:['Pourquoi le courant se précipite','Au début, les plaques sont vides : rien ne repousse les électrons, le courant est maximal. Chaque électron déposé repousse les suivants, le courant diminue. Quand la tension du condensateur égale celle de la pile, tout s’arrête : i = C × du/dt vaut zéro. Ici, avec 1 kΩ et 1 000 µF, il faut une seconde pour atteindre 63 %.'],
        traverse:['Est-ce que le courant traverse ?','Non. Aucun électron ne passe entre les plaques. Il en arrive autant d’un côté qu’il en part de l’autre : dans les fils, tout se passe comme si le courant traversait. C’est le champ électrique, entre les plaques, qui fait le lien.'],
        isolant:['À quoi sert l’isolant ?','Il empêche les électrons de passer, et il fait mieux : dans l’oxyde, les charges + et − de la matière se décalent un peu et compensent une partie du champ. On peut alors mettre 9 fois plus d’électrons pour la même tension. Essaie « Air » pour comparer.'],
        court:['Le danger du court-circuit','Avec 9 V et environ 0,1 Ω, le pic atteint 90 A pendant un dix-millième de seconde. C’est ce qui alimente un flash photo. Dans une alimentation ou un micro-ondes, un condensateur peut rester chargé à des centaines de volts après l’arrêt : on n’y touche pas.'],
        simplif:['Ce qui est simplifié','49 atomes par plaque et une cinquantaine de charges au plus : en réalité, environ 10¹⁶ à 10¹⁷ électrons sont déplacés. L’écart réel entre les conducteurs est d’environ 30 nm, et l’une des « plaques » est le liquide qui touche l’oxyde, pas la seconde feuille. La feuille est gravée de trous minuscules : sa surface réelle est environ 40 fois celle qu’on mesure à la règle. Le même objet avec de l’air est imaginaire : une couche si fine ne tiendrait pas. En changeant d’isolant, on suppose que la charge déjà présente reste, dans la limite de la tension de la pile.']
      }});
    var def; def=B;
    function dire(){ if(mode==='court') return u>.02?['Court-circuit : tout se vide d’un coup','Le chemin n’a presque pas de résistance. Pic : '+nb(pic,'A')+'. L’énergie part en étincelle.']:['Vidé en un dix-millième de seconde','Le pic a atteint '+nb(pic,'A')+'. Recharge-le pour recommencer.'];
      if(mode==='vide') return ['Vide : aucune tension entre les bornes','Appuie sur « Charger » : des électrons arrivent sur la borne −, et autant partent de la borne +.'];
      if(mode==='decharge') return u>.05?['Les électrons font demi-tour et rentrent par le circuit','Rien ne passe entre les plaques : ils refont tout le tour, vite au début, puis de moins en moins.']:['Déchargé','Chaque atome a retrouvé ses électrons. Plus de champ, plus de tension.'];
      return Math.abs(u-U)>.15?['Il se charge : le courant est fort au début, puis faiblit','Les électrons s’entassent d’un côté et manquent de l’autre. Plus il y en a, plus ils repoussent les suivants.']:['Chargé : plus aucun courant ne passe','La tension est égale à celle de la pile. Débranché, il la garderait : c’est une réserve. Décharge-le, ou fais un court-circuit.']; }
    function exp(v){ if(v<1e6) return '0'; const e=Math.floor(Math.log10(v)); return (v/Math.pow(10,e)).toFixed(1).replace('.',',')+' × 10'+String(e).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''); }
  }
});
