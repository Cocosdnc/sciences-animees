/* Bloc « champ-magnetique » (film 3D, part de zéro) : ce qu'est un champ magnétique, d'où il vient, et comment une bobine devient un aimant.
   Les boussoles suivent un champ calculé (Biot et Savart). Demande assets/js/labo3d.js. */
Labo.defineBloc('champ-magnetique',{
  titre:'C’est quoi, un champ magnétique ?',
  mount(el){
    const L=Labo, G=Labo3D, CB=L.C.blue, CU='#D98850', CE='#C6F24E', lis=(v,a,b)=>L.ease(L.clamp((v-a)/(b-a),0,1));
    const NORD=[0,0,-.1]; let segs=[], x0=-4.6, phase=0, dep=0, film={s:0};
    /* champ d'un ensemble de petits bouts de fil [milieu, direction du courant] */
    const bio=p=>{ let b=NORD.slice(); for(const [m,d] of segs){ const q=G.sub(p,m), l=G.len(q)+.05, c=G.cross(d,q); for(let k=0;k<3;k++) b[k]+=c[k]/(l*l*l); } return b; };
    const aimant=p=>{ let b=NORD.map(v=>v*.6); for(const s of [1,-1]){ const q=G.sub(p,[x0+s*.75,0,0]), l=G.len(q)+.05; for(let k=0;k<3;k++) b[k]+=s*q[k]/(l*l*l); } return b; };
    /* aiguilles : elles pivotent avec un peu d'inertie */
    const B1=[{p:[1.6,0,0],k:2.6}], B2=[], B3=[], B4=[{p:[0,-.95,0],k:1.5},{p:[0,.95,0],k:1.5}], B5=[];
    for(let i=-3;i<=3;i++) for(let j=-2;j<=2;j++) if(Math.abs(i)>1||j) B2.push({p:[i*.95,0,j*.85],k:1});
    for(const x of [-1.6,0,1.6]) for(const r of [.75,1.4]) for(let k=0;k<8;k++){ const a=k/8*6.2832; B3.push({p:[x,r*Math.cos(a),r*Math.sin(a)],k:r<1?.85:1}); }
    for(const [x,y] of [[0,0],[.55,0],[-.55,0],[0,.55],[0,-.55],[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]]) B5.push({p:[x,y,0],k:.95});
    [B1,B2,B3,B4,B5].forEach(g=>g.forEach(q=>{ q.d=[.05,0,-1]; q.v=[0,0,0]; }));
    const pivoter=(g,f,dt)=>g.forEach(q=>{ const t=G.norm(f(q.p)); if(G.dot(t,q.d)<-.97){ q.v[0]+=.05; q.v[1]+=.08; } for(let k=0;k<3;k++){ q.v[k]+=((t[k]-q.d[k])*26-q.v[k]*5)*dt; q.d[k]+=q.v[k]*dt; } q.d=G.norm(q.d); });
    const aig=(S,q,a)=>{ if(a<.02) return; const l=.25*q.k*a, r=.072*q.k*a; S.cone(q.p,G.add(q.p,q.d,l),r,'#F2483D',{e:.25}); S.cone(q.p,G.add(q.p,q.d,-l),r,'#DDE4EA'); };
    const barre=(S,x,a)=>{ S.boite([x+.55,0,0],[1.1,.5,.5],'#D63A32',{a}); S.boite([x-.55,0,0],[1.1,.5,.5],'#B9C2CB',{a}); };
    /* fil qui se courbe : k = 0 droit, k = 1 boucle fermée de rayon 1,15 */
    const R=1.15, M=64, fil={p:[],n:[],i:[]}, pt=(u,k)=>{ const s=(u*2-1)*Math.PI; return k<.001?[s*R,0,0]:[Math.sin(k*s)/k*R,(1-Math.cos(k*s))/k*R-R*k,0]; };
    let kDer=-1; const courber=k=>{ if(Math.abs(k-kDer)>.0005){ kDer=k; Object.assign(fil,G.tube(Array.from({length:M+1},(_,j)=>pt(j/M,k)),.075,9)); fil.maj=true; } };
    const courant=(k,I)=>{ segs=[]; if(I>.001) for(let j=0;j<M;j+=2){ const a=pt(j/M,k), b=pt((j+2)/M,k); segs.push([a.map((v,n)=>(v+b[n])/2),G.sub(b,a).map(v=>v*I)]); } };
    const droit=G.tube([[-4.2,0,0],[4.2,0,0]],.075,10), anneauB=[.75,1.4].map(r=>G.tube(Array.from({length:49},(_,k)=>[0,r*Math.cos(k/48*6.2832),r*Math.sin(k/48*6.2832)]),.014,5)), boucle=G.tube(Array.from({length:49},(_,k)=>[R*Math.cos(k/48*6.2832),R*Math.sin(k/48*6.2832),0]),.075,9), NT=11;
    G.film(el,{ aria:'Une boussole tourne près d’un aimant, puis des boussoles entourent un fil où avancent des électrons, puis le fil est courbé en boucle et en bobine',
      chapitres:[
        {d:5,cam:[.12,.55,6.6,[-.1,0,0]],m:'un aimant agit à distance',t:'Un aimant agit sans toucher',x:'On approche un aimant d’une boussole. L’aiguille tourne, alors que rien ne la touche. Il se passe donc quelque chose dans l’espace, autour de l’aimant.'},
        {d:5,cam:[.0,1.05,7.4,[0,0,0]],m:'c’est ça, un champ',t:'Un champ : à chaque endroit, une direction',x:'On met des boussoles partout. À chaque endroit, l’aiguille prend une direction précise. Le « champ magnétique », c’est exactement cela : ce qui dit, en chaque point, dans quel sens une boussole va se tourner, et avec quelle force. On ne le voit pas, mais il est là, même sans boussole.'},
        {d:3,cam:[.62,.32,7,[0,0,0]],t:'Maintenant, un simple fil de cuivre',x:'Pas d’aimant. Dans le fil, il y a des électrons, mais ils n’avancent pas. Les boussoles montrent toutes le nord : le fil ne leur fait rien.'},
        {d:6,cam:[.62,.32,7,[0,0,0]],m:'des électrons avancent',t:'Les électrons avancent : les boussoles tournent en rond',x:'Dès que les électrons bougent, chaque aiguille pivote. Ensemble, elles dessinent des cercles autour du fil. Un courant fabrique donc un champ magnétique. Ørsted l’a découvert en 1820, avec une pile, un fil et une boussole.'},
        {d:9,cam:[.35,.3,5.4,[0,0,0]],m:'chacun entraîne un champ en cercle',t:'Le responsable : l’électron qui bouge',x:()=>film.s<.42?'Un électron immobile a déjà un effet autour de lui : il repousse les autres électrons, dans toutes les directions (flèches vertes). C’est son champ électrique. Mais la boussole n’y réagit pas.':'L’électron avance : un second effet apparaît, en cercle autour de son trajet (bleu). C’est le champ magnétique. Ce n’est pas une matière ni un fluide : c’est la même influence électrique, qui se présente autrement parce que la charge bouge. Einstein l’a expliqué en 1905.'},
        {d:7,cam:[.75,.25,6.2,[0,0,0]],m:'fil en boucle : tout s’ajoute au centre',t:'On courbe le fil : les cercles s’ajoutent au milieu',x:'Chaque morceau de fil a son champ en cercle. Quand on ferme la boucle, tous ces cercles traversent le milieu dans le même sens. Au centre, ils s’additionnent : le champ y est plus fort.'},
        {d:7,cam:[1.0,.28,7.2,[0,0,0]],m:'une bobine : un aimant',t:'On empile les tours : la bobine est un aimant',x:'Dix tours, dix champs qui s’ajoutent. La bobine attire et repousse comme l’aimant du début, mais on peut l’éteindre en coupant le courant. Et l’aimant, lui ? Dans ses atomes, chaque électron est lui-même un minuscule aimant. La plupart sont alignés, donc leurs champs s’ajoutent aussi.'}],
      monte(B,F){ film=F; }, 
      pas(F,dt){ const c=F.c,s=F.s; phase+=dt; if(c<2){ const but=c===0?-4.6+3.4*lis(s,.15,.8):0; x0+=(but-x0)*Math.min(1,dt*4); pivoter(c?B2:B1,aimant,dt); }
        else if(c<4){ courant(0,c===3?1.1*lis(s,.1,.5):0); segs.push(...(c===3?[[[-4.2,0,0],[1.3*lis(s,.1,.5),0,0]],[[4.2,0,0],[1.3*lis(s,.1,.5),0,0]]]:[])); pivoter(B3,bio,dt); }
        else if(c===4){ const x=ex(F); segs=s>.42?[[[x,0,0],[1.1,0,0]]]:[]; pivoter(B4,bio,dt); } else if(c===5){ courant(lis(s,.15,.8),1.1); pivoter(B5,bio,dt); } },
      dessine(S,F){ const c=F.c,s=F.s;
        if(c<2){ barre(S,x0,1); (c?B2:B1).forEach(q=>aig(S,q,c?lis(s,.05+.12*Math.hypot(q.p[0],q.p[2])*.6,.3+.12*Math.hypot(q.p[0],q.p[2])*.6):1)); if(!c) S.cyl([1.6,-.12,0],[1.6,-.06,0],.62,'#2B343D'); }
        else if(c<4){ S.mesh(droit,CU,{m:.6,a:.5}); const v=c===3?lis(s,.1,.4):0; for(let k=0;k<22;k++){ const x=((k/22*8.4-dep)%8.4+8.4)%8.4-4.2; S.elec([x,.03*Math.sin(k*7),.03*Math.cos(k*5)],.062); } B3.forEach(q=>aig(S,q,1)); if(v>.3) for(const x of [-1.6,0,1.6]) anneauB.forEach(m=>S.mesh(m,CB,{pos:[x,0,0],a:.55*(v-.3)/.7,e:.5,bord:0})); }
        else if(c===4){ const x=ex(F), m=lis(s,.42,.55), e=1-.45*m; S.cyl([-2.6,0,0],[2.6,0,0],.008,'#6E7883'); S.elec([x,0,0],.15); for(let k=0;k<18;k++){ const y=1-2*(k+.5)/18, r=Math.sqrt(1-y*y), a=k*2.4, d=[r*Math.cos(a),y,r*Math.sin(a)]; S.fleche(G.add([x,0,0],d,.26),G.add([x,0,0],d,.75),.014,CE,{e:.5,a:e*.95}); }
          if(m>.02) for(const dx of [-.55,0,.55]) for(const [j,r] of [.75,1.4].entries()) S.mesh(anneauB[j],CB,{pos:[x+dx,0,0],a:m*(dx?.35:.85)*(j?.6:1),e:.6,bord:0,ech:1}); B4.forEach(q=>aig(S,q,1)); }
        else if(c===5){ const k=lis(s,.15,.8); courber(k); S.mesh(fil,CU,{m:.6,a:.5}); for(let j=0;j<16;j++) S.elec(pt(((j/16-dep*.13)%1+1)%1,k),.062); B5.forEach(q=>aig(S,q,1));
          for(let j=0;j<8;j++){ const a=pt((j+.5)/8,k),b=pt((j+.55)/8,k),T=G.norm(G.sub(b,a)),N=G.cross(T,[0,0,1]); for(let n=0;n<14;n++){ const f=n/14*6.2832,g=(n+1)/14*6.2832,q=h=>G.add(G.add(a,N,.42*Math.cos(h)),[0,0,1],.42*Math.sin(h)); S.cyl(q(f),q(g),.009,CB,{e:.6}); } } const f=lis(s,.6,1); if(f>.05) S.fleche([0,0,-.9*f],[0,0,1.2*f],.05,CB,{e:.5}); }
        else { const n=1+(NT-1)*lis(s,.1,.65); for(let j=0;j<NT;j++){ const o=Math.floor((j+1)/2)*(j%2?1:-1), a=L.clamp(n-j,0,1); if(a<=0) continue; S.mesh(boucle,CU,{m:.8,pos:[0,0,o*.26],a:Math.min(.999,a)}); if(a>=1) S.mesh(boucle,CU,{m:.8,pos:[0,0,o*.26]}); for(let e=0;e<8;e++){ const w=e/8*6.2832-dep*.8+j; S.elec([R*Math.cos(w),R*Math.sin(w),o*.26],.05); } }
          const f=n/NT; for(const [x,y] of [[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]]) S.fleche([x,y,-.7-1.6*f],[x,y,.8+1.7*f],.028+.03*f,CB,{e:.5}); } dep+=c===3?.011*lis(s,.1,.4):c>4?.011:0; },
      etiquettes(S,F){ const c=F.c,s=F.s; if(c===0){ S.tag([x0,.25,0],'aimant','',0,-40); S.tag([1.6,0,0],'boussole','',0,72); } if(c===1&&s>.6) S.tag([1.9,0,-1.7],'champ magnétique','#8FC4FF',S.tel?-20:30,-34);
        if(c===2) S.tag([1.2,0,0],'électrons immobiles','#FF8A80',30,70); if(c===3&&s>.3) S.tag([-1,0,0],'← les électrons avancent','#FF8A80',-20,80); if(c===4){ S.tag([ex(F),0,0],s<.42?'électron immobile':'électron en mouvement','#FF8A80',0,S.tel?100:130); if(s>.55) S.tag([ex(F),1.4,0],'champ magnétique','#8FC4FF',0,-20); else if(s<.42) S.tag([ex(F)+.5,.5,0],'il repousse les autres électrons',CE,S.tel?50:110,-40); }
        if(c===5&&s>.75) S.tag([0,0,1.2],'ils s’ajoutent ici','#8FC4FF',40,-60); if(c===6&&s>.7) S.tag([0,0,2.5],'comme le pôle nord d’un aimant','#8FC4FF',0,64); },
      info:{ mot:['Pourquoi dit-on « champ » ?','C’est comme la température dans une pièce : à chaque endroit, il y a une valeur, même si personne ne la mesure. Pour le champ magnétique, à chaque endroit, il y a une direction et une force.'],
        lignes:['Et les lignes de champ ?','Si on relie les boussoles bout à bout, on obtient des lignes. Elles n’existent pas en vrai, c’est un dessin pratique : elles donnent la direction, et plus elles sont serrées, plus le champ est fort.'],
        einstein:['La même influence, vue autrement ?','Si tu avançais à côté de l’électron, à la même vitesse, tu le verrais immobile, et son champ magnétique disparaîtrait : il ne resterait que le champ électrique. Les deux sont donc deux aspects d’une seule chose, le champ électromagnétique.'],
        simplif:['Ce qui est simplifié','Les boussoles suivent un champ calculé (loi de Biot et Savart), avec un champ terrestre volontairement faible. L’aimant est remplacé par deux pôles. La vitesse des électrons est très exagérée : dans un fil, ils avancent de moins d’un millimètre par seconde, et c’est leur nombre énorme qui rend le champ sensible. L’électron est dessiné comme une bille ; c’est en réalité une onde de probabilité.'] }});
    function ex(F){ return F.s<.42?0:((F.t*1.1)%4.4)*-1+2.2; }
  }
});
