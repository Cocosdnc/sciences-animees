/* Bloc « zoom-contact » (film 3D) : un doigt posé sur une table, et un seul zoom continu jusqu'aux nuages d'électrons.
   Chaque niveau est dessiné autour du même point de contact (l'origine) ; f = grossissement du niveau, a = opacité. Demande assets/js/labo3d.js. */
Labo.defineBloc('zoom-contact',{
  titre:'Un doigt sur une table : zoom jusqu’aux électrons',
  mount(el){
    const L=Labo, G=Labo3D, PEAU='#E3B08F', PEAU2='#CF9473', MET='#9BA6B0', lis=(v,a,b)=>L.ease(L.clamp((v-a)/(b-a),0,1));
    let gr=11; const h=()=>(gr=(gr*16807)%2147483647)/2147483647;
    const m=(p,f)=>[p[0]*f,p[1]*f,p[2]*f]; let z=0;
    /* 0 : le doigt */
    const axe=u=>[-.05-7*u,.56+2.6*u,0], rd=u=>.56*Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,u/.077),2))))*(1+.4*u);
    const T=G.norm([-3.6,1.35,0]), Nn=[-T[1],T[0],0].map(v=>-v); const doigtM=G.surface(40,28,(u,v)=>{ const w=v*6.2832,c=axe(u),r=rd(u); return [c[0]+Nn[0]*r*Math.cos(w),Math.max(.0,c[1]+Nn[1]*r*Math.cos(w)),r*Math.sin(w)]; });
    const ongle=G.surface(12,12,(u,v)=>{ const q=.018+u*.1,w=(v-.5)*1.7,c=axe(q),r=rd(q)*1.025+.012; return [c[0]+Nn[0]*r*Math.cos(w),c[1]+Nn[1]*r*Math.cos(w),r*Math.sin(w)]; });
    /* 2 : cellules mortes de la peau, empilées comme des tuiles */
    const cel=[]; for(let y=0;y<4;y++) for(let i=-4;i<=4;i++) for(let j=-3;j<=3;j++) cel.push([[(i+(j%2)*.5+(y%2)*.33)*.95+(h()-.5)*.2,.1+y*.24+(h()-.5)*.06,(j+(y%2)*.4)*.82],h()*.12-.06,h()]);
    /* 3 : deux surfaces bosselées qui ne se touchent que sur quelques sommets */
    const som=[[0,0,1],[-1.75,.7,1],[1.55,-.95,1]], bas=[[-.9,-1.1,.55],[.8,1.1,.6],[2.5,.6,.7],[-2.7,-.8,.6]], hau=[[-.6,1.4,.6],[.9,-.1,.35],[2.3,1.3,.6],[-2.5,-.3,.5],[-.9,-.9,.4]];
    const relief=(L1,sg)=>G.surface(64,44,(u,v)=>{ const x=(u-.5)*7,q=(v-.5)*4.4; let y=.62; for(const [a,b,k] of L1) y-=.62*k*Math.exp(-((x-a)**2+(q-b)**2)/.32); y+=.05*Math.sin(x*5+q*3)*Math.sin(q*6)*(y>.2?1:0); return [x,sg*y,q]; }), rBas=relief([...som,...bas],-1), rHau=relief([...som,...hau],1);
    /* 4 : chaînes de la peau (kératine), cristal de la table */
    const ch=[]; for(let c=0;c<15;c++){ const y=.2+Math.floor(c/5)*.62, q=((c%5)-2)*.72, d=h()*6; for(let k=0;k<44;k++){ const x=(k-22)*.155, w=k*.62+d; ch.push([[x,y+.17*Math.sin(w)+(y<.3?.1:0)+.08*Math.sin(x*1.3+d),q+.17*Math.cos(w)],k%4]); } }
    const cr=[]; for(let y=0;y<3;y++) for(let i=-12;i<=12;i++) for(let j=-7;j<=7;j++) cr.push([(i+(y%2)*.5)*.28,-.1-y*.26,(j+(y%2)*.5)*.28]);
    /* 5 : atomes. 1 unité = 0,15 nm */
    const AT=[]; for(let i=-2;i<=2;i++) for(let j=-1;j<=1;j++){ AT.push([[i*1.85,-.95,j*1.85],.98,'#D9584C','O']); AT.push([[(i+.5)*1.85,-2.3,(j+.5)*1.85],.9,'#8FA0B2','M']); }
    for(let i=-2;i<=2;i++) for(let j=-1;j<=1;j++){ const y=(i+j)%2?.5:0; AT.push([[i*1.75,.78+y,j*1.75],.76,'#E8EEF4','H']); AT.push([[i*1.75+.2,1.75+y,j*1.75-.1],1.0,'#5F6B77','C']); }
    /* 6 : les deux nuages (tirage de points selon une densité qui décroît avec la distance) */
    const nua=(n,ech)=>Array.from({length:n},()=>{ const r=-(Math.log(1-h()*.97)+Math.log(1-h()*.97)+Math.log(1-h()*.97))*ech*.5, c=h()*2-1, a=h()*6.2832, s=Math.sqrt(1-c*c); return [r*s*Math.cos(a),r*c,r*s*Math.sin(a)]; }), N1=nua(760,.66), N2=nua(1000,.74);
    const NIV=[
      (S,f,a)=>{ S.mesh(doigtM,PEAU,{ech:f,a}); S.mesh(ongle,'#F3D3C4',{ech:f,a}); S.boite(m([0,-.3,0],f),[9*f,.6*f,4.6*f],MET,{m:.55,a}); },
      (S,f,a)=>{ for(let k=-4;k<=4;k++){ S.cyl(m([k*.92,.4,-2],f),m([k*.92,.4,2],f),.4*f,PEAU,{a}); } S.boite(m([0,1.15,0],f),[8.3*f,1.3*f,4*f],PEAU2,{a}); S.boite(m([0,-.4,0],f),[8.6*f,.8*f,4.2*f],MET,{m:.55,a}); },
      (S,f,a)=>{ cel.forEach(([p,t,c])=>S.cyl(m(p,f),m([p[0]+t,p[1]+.13,p[2]],f),.56*f,c>.5?PEAU:PEAU2,{a})); S.boite(m([0,-.4,0],f),[8.6*f,.78*f,5.4*f],MET,{m:.55,a}); for(let k=0;k<9;k++) S.cyl(m([-4.2,-.005,(k-4)*.6+.1*Math.sin(k*5)],f),m([4.2,-.005,(k-4)*.6-.1*Math.sin(k*3)],f),.018*f,'#59636D',{a}); },
      (S,f,a)=>{ S.mesh(rHau,PEAU,{ech:f,a:a*.96}); S.mesh(rBas,MET,{ech:f,m:.5,a}); som.forEach(([x,q])=>S.halo(m([x,0,q],f),.55*f,'#FFC24D',.75*a)); },
      (S,f,a)=>{ ch.forEach(([p,c])=>S.sph(m(p,f),.125*f,c===0?'#7A8794':c===1?'#6FA8DC':PEAU,{a})); cr.forEach(p=>S.sph(m(p,f),.145*f,p[1]>-.2?'#D9584C':MET,{a,m:p[1]>-.2?0:.4})); },
      (S,f,a)=>{ AT.forEach(([p,r,c])=>{ S.sph(m(p,f),r*f,c,{a:.36*a,bord:.8}); S.sph(m(p,f),.035*f,'#FFFFFF',{e:1,a}); }); },
      (S,f,a,F)=>{ const g=F.c>=7?.5+.5*Math.sin(F.t*1.5):.35, y1=1.32-.34*g, y2=-1.32+.34*g, pl=(p,y,sg)=>{ let q=p[1]+y; if(sg*q<.06){ const d=.06-sg*q; q=sg*(.06+.10*Math.exp(-d)); const k=1+.35*d*g; return [p[0]*k,q,p[2]*k]; } return [p[0],q,p[2]]; };
        N1.forEach(p=>S.halo(m(pl(p,y1,1),f),.11*f,'#FF8E86',.3*a)); N2.forEach(p=>S.halo(m(pl(p,y2,-1),f),.11*f,'#FF5A50',.3*a)); for(const y of [y1,y2]){ S.sph([0,y*f,0],.035*f,'#FFFFFF',{e:1.5,a}); S.halo([0,y*f,0],.16*f,'#FFFFFF',.7*a); }
        if(F.c>=7&&g>.08) for(const [x,q] of [[1.5,0],[-1.5,0],[0,1.5]]) for(const s of [1,-1]) S.fleche([x,s*.2,q],[x,s*(.2+1.15*g),q],.05,'#FFFFFF',{e:.5}); }];
    const LARG=[7e-2,4e-3,2.5e-4,6e-6,1.2e-8,1e-9,7e-10], larg=()=>{ const k=Math.min(5,Math.floor(z)); return Math.exp(Math.log(LARG[k])+(Math.log(LARG[k+1])-Math.log(LARG[k]))*(z-k)); };
    const cam=[.32,.17,8.6,[0,.35,0]];
    G.film(el,{ aria:'Un doigt posé sur une table métallique, puis un zoom continu : empreintes, cellules de la peau, bosses, molécules, atomes, et enfin deux nuages d’électrons qui se repoussent',
      chapitres:[
        {d:3,cam:[.42,.3,8.6,[-.7,.55,0]],m:'le doigt',t:'Ton doigt touche une table. Vraiment ?',x:'À l’œil nu, la peau et le métal sont collés. On va s’approcher du point de contact, sans jamais s’arrêter ni changer d’endroit.'},
        {d:4,cam,m:'les crêtes',t:'Seules les crêtes de l’empreinte se posent',x:'La peau du doigt est faite de sillons, espacés d’un demi-millimètre. Entre deux crêtes, il y a déjà du vide.'},
        {d:4,cam,m:'les cellules',t:'Sur chaque crête, des cellules mortes en tuiles',x:'La surface de ta peau est un empilement de cellules plates et sèches, larges d’environ 30 millièmes de millimètre. La table, qui paraissait lisse, a des rayures.'},
        {d:4,cam,m:'quelques bosses',t:'De près, tout est bosselé',x:'Comme deux chaînes de montagnes posées l’une contre l’autre : elles ne se touchent que par quelques sommets (en doré). La surface réellement en contact est bien plus petite que ce que tu crois.'},
        {d:4,cam,m:'les molécules',t:'Au bout d’un sommet : des molécules',x:'En haut, les longues chaînes de la peau (la kératine). En bas, les atomes du métal, bien rangés, avec une couche d’oxygène en surface.'},
        {d:4,cam,m:'les atomes',t:'Au bout des molécules : des atomes',x:'Chaque boule transparente est un atome : un noyau minuscule (le point blanc) entouré d’électrons. Une boule n’a pas de coquille : c’est la zone où l’on a des chances de trouver les électrons.'},
        {d:4,cam,m:'les nuages d’électrons',t:'Voilà ce qui se touche : deux nuages d’électrons',x:'Chaque point est un endroit où l’on pourrait trouver un électron. En haut, un atome de ta peau. En bas, un atome de la table. Les noyaux, eux, restent très loin l’un de l’autre : environ cent mille fois leur propre taille.'},
        {d:6,cam,m:'ils se repoussent : tu sens la table',t:'Ils refusent de se mélanger, et ça pousse',x:'Deux électrons ne peuvent pas partager la même place. Si les nuages se serrent, les électrons doivent prendre des places qui demandent plus d’énergie. Il faut donc forcer, et ça résiste : c’est cette poussée que ton doigt sent. Tu ne touches jamais les noyaux.'}],
      mesures:()=>[['Largeur de l’image',nbL(larg())],['Grossi par rapport au doigt','× '+arr(LARG[0]/larg())]],
      pas(F,dt){ const but=Math.min(6,F.c), d=but-z; z+=Math.sign(d)*Math.min(Math.abs(d),dt*(L.reduce?99:.5)); },
      dessine(S,F){ for(let k=0;k<7;k++){ const d=z-k; if(d<=-1||d>=1) continue; const f=Math.pow(6,d), a=d>=0?1-lis(d,.25,.6):lis(d+1,.4,.75); if(a>.01) NIV[k](S,f,Math.min(a,.999)>.99?1:a,F); }
        const pr=Math.abs(z-Math.round(z)); if(pr<.3&&z<5.7) S.halo([0,.02,.1],.45,'#FFE2A0',.35+.2*Math.sin(F.t*3)); },
      etiquettes(S,F){ const k=Math.round(z); if(Math.abs(z-k)>.2) return; const T=[[[[-2.2,1.6,.4],'ton doigt',0,-60],[[2.4,0,1],'table en métal',0,60],[[0,0,0],'on va ici',60,70]],[[[-1.8,.6,2],'peau',-20,-90],[[.46,.1,2],'vide',40,80]],[[[-1.6,.7,1.5],'cellules mortes',-10,-80],[[1.9,0,2.2],'rayures du métal',0,50]],[[[0,0,0],'contact',0,-90],[[1.9,-.4,1.5],'métal',30,50],[[-2.2,.5,1.5],'peau',-10,-80]],[[[-1.5,1.3,1],'molécules de la peau',0,-70],[[1.7,-.1,2],'oxygène',20,60],[[-1.6,-.6,2],'métal',-20,50]],[[[0,.78,0],'hydrogène (peau)',S.tel?70:130,-60],[[0,-.95,1.85],'oxygène (table)',S.tel?60:120,70]],[[[0,1.2,0],'noyau',S.tel?80:150,-40],[[-1.0,1.7,0],'électrons de ta peau',-40,-50],[[-1.0,-1.8,0],'électrons de la table',-40,50]]][k]; T.forEach(q=>S.tag(q[0],q[1],'',q[2],q[3])); },
      info:{ vide:['Alors tout est vide ?','Entre le noyau et le bord du nuage, il n’y a aucune matière solide. Pourtant ce n’est pas « rien » : l’onde des électrons occupe tout cet espace, et c’est elle qui empêche un autre atome d’entrer.'],
        colle:['Pourquoi le doigt ne colle pas ?','De tout près, les nuages s’attirent un peu avant de se repousser. Mais la surface vraiment en contact est minuscule, et les atomes de la peau ont déjà toutes leurs liaisons. Un gecko, lui, a des millions de poils si fins que cette petite attraction suffit à le tenir au plafond.'],
        froid:['Et la sensation ?','La poussée se transmet d’atome en atome, déforme la peau, et des capteurs situés juste dessous envoient un signal au cerveau. Tu sens donc la déformation de ta peau, pas les atomes de la table.'],
        simplif:['Ce qui est simplifié','Une vraie table est couverte d’une fine couche d’eau et de gras, qui s’intercale souvent entre les deux. Les niveaux sont des modèles représentatifs raccordés par un fondu, pas une photo unique. Le noyau est dessiné des centaines de fois trop gros. Les nuages sont tirés au hasard selon une densité qui décroît avec la distance ; leur écrasement au milieu est figuré. Ce que chaque point montre est une probabilité de présence, pas un électron arrêté.'] }});
    function arr(v){ if(v<1.5) return '1'; const e=Math.floor(Math.log10(v)), q=Math.pow(10,Math.max(0,e)); return (Math.round(v/q)*q).toLocaleString('fr-FR'); }
    function nbL(v){ const U=[[1e-2,'cm'],[1e-3,'mm'],[1e-6,'µm'],[1e-9,'nm']], u=U.find(q=>v>=q[0]*.95)||U[3], x=v/u[0]; return x.toLocaleString('fr-FR',{maximumFractionDigits:x<10?1:0})+' '+u[1]; }
  }
});
