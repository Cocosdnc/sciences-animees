/* Bloc « bobine-inductance » (3D) : la bobine dans son circuit → son champ magnétique (calculé) → une spire vue de près, avec le champ électrique induit qui freine.
   Demande assets/js/labo3d.js. */
Labo.defineBloc('bobine-inductance',{
  titre:'La bobine : pourquoi le courant traîne, et l’étincelle à la coupure',
  mount(el){
    const L=Labo, G=Labo3D, C=L.C, nb=G.nb, CB=C.blue, CE='#C6F24E', CU='#D98850';
    const R=12, RA=1000; let U=12, fer=true, ferme=false, i=0, uL=0, pic=0, etin=0, phase=0, defil=0, hist=[], ralenti=100, vu=false;
    const Lb=()=>fer?.1:.02;
    /* ---- la bobine : 14 spires, axe x ---- */
    const N=14, LG=3, RB=.78; const spire=u=>[(u-.5)*LG,RB*Math.cos(u*N*6.2832-Math.PI/2),RB*Math.sin(u*N*6.2832-Math.PI/2)].map((v,k)=>k===1?-v:v);
    const YB=-1.9;
    const pts=[[-2.7,YB,0],[-2.7,YB*.45,0],[-2.6,-.25,-.35],[-2.1,0,-.75]]; for(let k=0;k<=N*28;k++) pts.push(spire(k/(N*28))); pts.push([2.1,0,-.75],[2.6,-.25,-.35],[2.7,YB*.45,0],[2.7,YB,0]);
    const fil=G.tube(pts,.062,8), cum=[0]; for(let k=1;k<pts.length;k++) cum.push(cum[k-1]+G.len(G.sub(pts[k],pts[k-1]))); const LT=cum[cum.length-1];
    const surFil=s=>{ let a=0,b=cum.length-1; while(b-a>1){ const m=(a+b)>>1; cum[m]<=s?a=m:b=m; } const t=(s-cum[a])/(cum[b]-cum[a]||1); return pts[a].map((v,k)=>v+(pts[b][k]-v)*t); };
    /* ---- lignes de champ : loi de Biot et Savart, somme sur les spires ---- */
    const champ=(x,r)=>{ let bx=0,br=0; for(let n=0;n<N;n++){ const xs=((n+.5)/N-.5)*LG; for(let k=0;k<20;k++){ const a=k/20*6.2832, c=Math.cos(a), s=Math.sin(a), dx=x-xs, dy=r-RB*c, dz=-RB*s, d3=Math.pow(dx*dx+dy*dy+dz*dz+.004,1.5); bx+=(RB-r*c)/d3; br+=dx*c/d3; } } return [bx,br]; };
    const lignes=[.1,.27,.44,.6].map(r0=>{ const P=[]; let x=0,r=r0; for(let n=0;n<900;n++){ P.push([x,r]); let b=champ(x,r),l=Math.hypot(...b); const mx=x+b[0]/l*.02,mr=r+b[1]/l*.02; b=champ(mx,mr); l=Math.hypot(...b); x+=b[0]/l*.04; r+=b[1]/l*.04; if(r>4.2||x>5.5||(x<=0&&n>30)) break; }
      const demi=P.map(p=>p.slice()), g=demi.slice(1).reverse().map(p=>[-p[0],p[1]]); const pl=[...g,...demi]; return {pl,m:G.tube(pl.filter((_,k)=>k%3===0||k===pl.length-1).map(p=>[p[0],p[1],0]),.016,5)}; });
    const interr=S=>{ S.cyl([2.7,YB,0],[1.45,YB,0],.062,CU,{m:.85}); S.cyl([-2.7,YB,0],[-1.6,YB,0],.062,CU,{m:.85}); S.cyl([-.3,YB,0],[.55,YB,0],.062,CU,{m:.85});
      S.cyl([-1.6,YB,0],[-.62,YB,0],.24,'#2B333C'); S.cyl([-.62,YB,0],[-.35,YB,0],.24,'#D9A441',{m:.5}); S.cyl([-.35,YB,0],[-.27,YB,0],.09,'#C9CED4',{m:.9});
      const a=ferme?0:.55; S.sph([.55,YB,0],.1,'#C9CED4',{m:.9}); S.sph([1.45,YB,0],.1,'#C9CED4',{m:.9}); S.cyl([.55,YB,0],[.55+.9*Math.cos(a),YB+.9*Math.sin(a),0],.055,'#E3B341',{m:.8});
      if(etin>0){ const p=[1.4,YB+.24,0]; S.halo(p,1.5*etin+.3,'#9CC8FF',etin); S.halo(p,.5,'#FFFFFF',etin); let q=[1.45,YB,0]; for(let k=1;k<=5;k++){ const n=[1.45-.13*k/5+(Math.random()-.5)*.1,YB+.47*k/5,(Math.random()-.5)*.12]; S.cyl(q,n,.018,'#CFE4FF',{e:2}); q=n; } } };
    const champs=(S,az,f)=>{ const k=L.clamp(f,0,1); if(k<.01) return; lignes.forEach((l,j)=>{ for(let n=0;n<az;n++){ const a=n/az*6.2832+j*.4; S.mesh(l.m,CB,{a:.15+.6*k*(k>.02?1:0),e:.5,bord:0,rot:[a,0,0]});
        const q=l.pl, m=((defil*40+n*37+j*50)%q.length)|0, p=q[m], p2=q[Math.min(q.length-1,m+4)], d=v=>[v[0],v[1]*Math.cos(a),v[1]*Math.sin(a)]; if(m<q.length-5){ const A=d(p),D=G.norm(G.sub(d(p2),A)); S.fleche(A,G.add(A,D,.2),.028,'#BBDDFF',{e:.4,a:Math.min(.99,.2+k)}); } } }); };
    const elecs=(S,n)=>{ for(let k=0;k<n;k++){ const s=((k/n)*LT+phase)%LT; const p=surFil(s); S.elec([p[0],p[1],p[2]],.082); } };
    const noyau=S=>{ if(fer) S.cyl([-1.95,0,0],[1.95,0,0],.52,'#7C858F',{m:.75}); };
    const etat=()=>etin>0?2:ferme?(i<U/R*.96?0:1):(i>.01?2:3);
    const TXT=[['Le courant monte, mais pas d’un coup','La bobine fabrique son champ magnétique, et ça prend du temps : pendant ce temps, elle freine le courant.'],['Le courant est établi : la bobine ne fait plus rien','Le champ ne change plus, donc plus rien ne freine : elle se comporte comme un simple fil. Ouvre l’interrupteur.'],['Coupure : la bobine refuse que le courant s’arrête','Le champ s’effondre et pousse les électrons à continuer. La tension grimpe jusqu’à faire passer le courant à travers l’air : c’est l’étincelle.'],['Circuit ouvert : pas de courant, pas de champ','Ferme l’interrupteur et regarde la courbe : le courant ne démarre pas d’un coup.']];
    const spireP=a=>[1.5*Math.cos(a),0,1.5*Math.sin(a)], anneau=G.tube(Array.from({length:73},(_,k)=>spireP(k/72*6.2832)),.2,12);
    let btn,btF; const majB=()=>{ btn.textContent=ferme?'Ouvrir l’interrupteur':'Fermer l’interrupteur'; };
    const fermer=v=>{ ferme=v; if(v) pic=0; majB(); };
    const B=G.bloc(el,{ aria:'Une bobine de cuivre en 3D dans un circuit avec pile et interrupteur, son champ magnétique, puis une spire où un champ électrique induit freine les électrons',
      reglages:'<button type="button" class="primary" data-r="int"></button><div class="seg" role="group" aria-label="Noyau" data-r="fer"><button type="button" data-f="1" aria-pressed="true">Noyau de fer</button><button type="button" data-f="0" aria-pressed="false">Sans noyau</button></div>'+
        '<label class="slider" data-r="u"><span>Tension de la pile</span><input type="range" min="3" max="12" step="1" value="12"><strong>12 V</strong></label>',
      voir:[['int','fer','u'],['int','fer','u'],['int','fer']],
      monte(b){ btn=b.r('int'); btn.onclick=()=>{ fermer(!ferme); b.legende(); }; majB(); btF=b.el.querySelectorAll('[data-f]'); btF.forEach(q=>q.onclick=()=>{ fer=q.dataset.f==='1'; btF.forEach(z=>z.setAttribute('aria-pressed',z===q)); b.legende(); });
        const a=b.r('u'); a.querySelector('input').oninput=e=>{ U=+e.target.value; a.querySelector('strong').textContent=U+' V'; }; },
      mesures:()=>[['Courant dans la bobine',nb(i<1e-4?0:i,'A'),'#FF8A80'],['Tension aux bornes',nb(Math.abs(uL)<.05?0:uL,'V'),CE],[pic?'Pic à la coupure':'Énergie du champ ½ L i²',pic?nb(pic,'V'):nb(.5*Lb()*i*i<1e-7?0:.5*Lb()*i*i,'J'),pic?CE:CB],['Temps ralenti','× '+ralenti.toLocaleString('fr-FR')]],
      pas(dt,et){ const lent=et===2?4:1, coupe=!ferme&&i>.004; ralenti=(coupe?(fer?5000:1000):100)*lent; let t=dt/ralenti; const Rt=ferme?R:RA, E=ferme?U:0, n=8; for(let k=0;k<n;k++){ const tau=Lb()/Rt; i=E/Rt+(i-E/Rt)*Math.exp(-t/n/tau); } uL=E-Rt*i; if(!ferme&&i<.004){ i=0; uL=0; }
        if(coupe) pic=Math.max(pic,Math.abs(uL)); etin=coupe?Math.min(1,i*1.4+.15):0; phase=(phase+i*dt*1.3)%LT; defil+=dt*.35; hist.push([i,uL]); if(hist.length>420) hist.shift(); },
      courbe(x,W,H){ const n=420, X=k=>W-(hist.length-k)*W/n, sl=v=>Math.sign(v)*Math.log10(1+Math.abs(v))/3.1; L.line(x,0,H/2,W,H/2,'#25313D',1);
        [[1,CE,v=>H/2-sl(v)*H*.42],[0,'#FF6A60',v=>H/2-v*H*.38]].forEach(([c,col,f])=>{ x.beginPath(); hist.forEach((q,k)=>k?x.lineTo(X(k),f(q[c])):x.moveTo(X(k),f(q[c]))); x.strokeStyle=col; x.lineWidth=2; x.stroke(); });
        L.txt(x,'courant',8,12,'left','#FF8A80',1); L.txt(x,'tension (échelle resserrée)',64,12,'left',CE,1); },
      etapes:[
        {nom:'Dans un circuit', echelle:'quelques cm', cam:{yaw:.3,pitch:.24,dist:9.6,cible:[0,-.5,0]}, legende:()=>TXT[etat()],
          dessine(S){ noyau(S); S.mesh(fil,CU,{m:.85}); interr(S); elecs(S,64); champs(S,4,i*.35); },
          etiquettes(S){ S.tag([-1.1,YB,0],'pile','',0,36); S.tag([1,YB,0],etin>0?'étincelle !':'interrupteur',etin>0?'#CFE4FF':'',0,36); if(fer) S.tag([1.95,.2,0],'fer','',34,-30); S.tag([-.6,.8,0],'fil de cuivre','#F0B48C',-30,-46); }},
        {nom:'Son champ magnétique', echelle:'lignes calculées (Biot et Savart)', cam:{yaw:.42,pitch:.3,dist:10.4,cible:[0,-.1,0]}, entree(){ if(!ferme) fermer(true); },
          legende:()=>i<.02&&!ferme?['Pas de courant, pas de champ','Ferme l’interrupteur pour le faire naître.']:['Chaque tour de fil ajoute son champ à celui des autres','Dedans, toutes les lignes vont dans le même sens : le champ est fort. Dehors, elles s’étalent et se referment. '+(fer?'Les atomes de fer sont de petits aimants : ils s’alignent et renforcent le champ.':'Sans fer, le champ est bien plus faible pour le même courant.')],
          dessine(S){ if(fer) S.cyl([-1.95,0,0],[1.95,0,0],.52,'#7C858F',{m:.6,a:.4}); S.mesh(fil,CU,{m:.85}); elecs(S,64); champs(S,7,i*(fer?1:.3));
            if(fer) for(let a=0;a<8;a++) for(let b=0;b<5;b++){ const an=b*1.2566+a*.5, p=[-1.65+a*.47,.32*Math.cos(an),.32*Math.sin(an)], k=L.clamp(i*1.4,0,1), g=a*5.1+b*2.3, d=G.norm([k+(1-k)*Math.cos(g),(1-k)*Math.sin(g),(1-k)*Math.sin(g*1.7)]); S.fleche(G.add(p,d,-.12),G.add(p,d,.14),.028,'#E8EEF4',{e:.2}); } },
          etiquettes(S){ if(i>.05) S.tag([0,2.0,0],'champ magnétique','#8FC4FF',0,-22); if(fer) S.tag([1.9,-.3,.3],'aimants du fer','',40,60); }},
        {nom:'Pourquoi elle freine', echelle:'une seule spire', cam:{yaw:.35,pitch:.52,dist:7.6,cible:[0,.1,0]}, entree(){ i=0; pic=0; fermer(true); },
          legende:()=>{ const e=etat(); return e===0?['Le champ grandit → il crée une poussée qui tourne à l’envers','Un champ magnétique qui change fabrique un champ électrique en cercle (loi de Faraday). Il repousse les électrons : ils accélèrent peu à peu au lieu de partir d’un coup.']:e===1?['Le champ est stable → plus de poussée','Rien ne change, donc plus de champ électrique en cercle. La pile compense juste la résistance du fil. Ouvre l’interrupteur.']:e===2?['Le champ s’effondre → la poussée s’inverse','Maintenant elle tire les électrons dans le sens où ils allaient. Plus la chute est rapide, plus la poussée est forte : jusqu’à '+nb(pic,'V')+' ici.']:['Rien ne bouge','Ferme l’interrupteur pour voir les trois actes : le champ grandit, se stabilise, s’effondre.']; },
          dessine(S){ S.mesh(anneau,CU,{m:.5,a:.34}); const pi=phase*.75; for(let k=0;k<16;k++){ const a=k/16*6.2832+pi, p=spireP(a); S.elec(p,.1); }
            const h=i*2.1*(fer?1:.75); for(const [x,z] of [[0,0],[.72,0],[-.72,0],[0,.72],[0,-.72]]) if(h>.12) S.fleche([x,-h*.62,z],[x,h*.62,z],.055,CB,{e:.35});
            const f=ferme?uL/U:-Math.min(1.25,Math.abs(uL)/600); if(Math.abs(f)>.04) for(let k=0;k<8;k++){ const a=k/8*6.2832+.2, p=[2.02*Math.cos(a),0,2.02*Math.sin(a)], T=[Math.sin(a),0,-Math.cos(a)], l=Math.sign(f)*(.3+Math.abs(f)*.85); S.fleche(G.add(p,T,-l/2),G.add(p,T,l/2),.035,CE,{e:.4}); } },
          etiquettes(S){ if(i>.12) S.tag([0,i*1.25,0],'champ magnétique','#8FC4FF',0,-24); const f=ferme?uL/U:-Math.min(1.2,Math.abs(uL)/600); if(Math.abs(f)>.06) S.tag([1.45,0,1.45],f>0?'poussée qui freine':'poussée qui entraîne',CE,24,48); S.tag([-1.5,0,.2],'électrons','#FF8A80',-30,-52); }}
      ],
      info:{
        retard:['Pourquoi le courant traîne','Le champ magnétique est proportionnel au courant (Φ = L·i). Quand le courant change, le champ change, et cela crée une tension qui s’oppose au changement : u = L × di/dt. Ici, avec le noyau de fer (L = 0,1 H) et 12 Ω, il faut L/R ≈ 8 ms pour atteindre 63 % du courant final. Sans fer (0,02 H) : 1,7 ms.'],
        surtension:['L’étincelle à la coupure','En ouvrant l’interrupteur, on impose au courant de passer à travers l’air, très résistant. Avec 1 A et environ 1 000 Ω dans l’étincelle, la tension monte à 1 000 V, alors que la pile n’en donne que 12. C’est voulu dans la bougie d’une voiture, et gênant ailleurs : on met alors une diode en parallèle, qui laisse le courant tourner et mourir doucement.'],
        energie:['Où est l’énergie ?','Elle est stockée dans le champ magnétique : ½ L i², soit 50 mJ ici. C’est cette énergie qui part en lumière, en chaleur et en bruit dans l’étincelle.'],
        fer:['Le rôle du fer','Chaque atome de fer est un petit aimant. Le champ de la bobine les aligne, et leurs champs s’ajoutent au sien. Il faut plus de temps pour établir ce champ plus fort : la bobine freine davantage. Une fois tous les atomes alignés, le fer ne peut plus rien ajouter : on dit qu’il sature.'],
        simplif:['Ce qui est simplifié','Les lignes de champ sont calculées pour la bobine sans fer (somme des champs de 14 spires) ; le fer les resserre un peu, ce qui n’est pas dessiné. Le fer ne multiplie ici l’inductance que par 5, car la barre est courte et ouverte. L’étincelle est remplacée par une résistance fixe de 1 000 Ω : une vraie étincelle est moins régulière. Les électrons avancent en réalité bien moins vite, et l’alignement du fer se fait par zones entières, pas atome par atome. Dans la vue « une spire », on ne dessine pas la poussée de la pile.']
      }});
  }
});
