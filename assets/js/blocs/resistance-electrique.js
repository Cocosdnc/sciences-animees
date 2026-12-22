/* Bloc « resistance-electrique » (3D) : le composant réel et ses anneaux → la piste de métal en hélice → les chocs des électrons sur les atomes.
   Demande assets/js/labo3d.js. */
Labo.defineBloc('resistance-electrique',{
  titre:'La résistance : des électrons freinés par des atomes en désordre',
  mount(el){
    const L=Labo, G=Labo3D, C=L.C, nb=G.nb;
    const COUL=[['noir','#15171A'],['marron','#7A4420'],['rouge','#D0342C'],['orange','#F08A24'],['jaune','#F2D22E'],['vert','#2E9E57'],['bleu','#2F6FD0'],['violet','#8A4FC0'],['gris','#8C949C'],['blanc','#F2F4F6']], OR=['or','#C9A24A'];
    const VAL=[[47,[4,7,0],-1],[100,[1,0,0],0],[220,[2,2,0],0],[470,[4,7,0],0],[1000,[1,0,0],1],[2200,[2,2,0],1],[4700,[4,7,0],1]];
    let U=5, k=3, T=25, temps=0; const R=()=>VAL[k][0], I=()=>U/R(), P=()=>U*U/R();
    const anneaux=()=>[...VAL[k][1].map(c=>COUL[c]),VAL[k][2]<0?OR:COUL[VAL[k][2]],COUL[1]];
    /* corps en « os » */
    const ray=x=>{ const a=Math.abs(x); return a>1.62?0:a>1.5?.62*Math.sqrt(Math.max(0,1-Math.pow((a-1.5)/.13,2))*.35+.65):a>1.02?.62:a>.8?.5+.12*L.ease((a-.8)/.22):.5; };
    const prof=(a,b,n,e)=>Array.from({length:n+1},(_,i)=>{ const x=a+(b-a)*i/n; return [x,ray(x)+(e||0)]; });
    const lisse=(a,b,n,e,a0,a1)=>G.surface(n,Math.ceil(36*(a1-a0)/6.283),(u,v)=>{ const x=a+(b-a)*u,t=a1+(a0-a1)*v,r=ray(x)+e; return [x,r*Math.cos(t),r*Math.sin(t)]; });
    const corps=lisse(-1.62,1.62,64,0,0,6.2832), moitie=lisse(-1.62,1.62,64,0,2.3,5.0), BX=[-1.27,-.62,-.27,.08,1.27];
    const bandes=BX.map(x=>lisse(x-.1,x+.1,4,.006,0,6.2832)), demi=BX.map(x=>lisse(x-.1,x+.1,4,.006,2.3,5.0));
    /* piste : plus la valeur est grande, plus l'hélice est longue et étroite */
    const tours=[2.5,3.5,4.5,6,7.5,9,11], X0=-1.05, X1=1.05, pistes=[];
    const surPiste=(u,v)=>{ const n=tours[k], a=u*n*6.2832; return [X0+(X1-X0)*u+v,.445*Math.cos(a),.445*Math.sin(a)]; };
    const piste=()=>pistes[k]||(pistes[k]=G.surface(tours[k]*30|0,2,(u,v)=>{ const w=(X1-X0)/tours[k]*.72; return surPiste(u,(v-.5)*w); }));
    /* alliage nickel-chrome : réseau cubique à faces centrées, atomes de chrome placés au hasard */
    const at=[], a=1.5; let gr=7; const hasard=()=>(gr=(gr*16807)%2147483647)/2147483647;
    for(let i=0;i<=8;i++) for(let j=0;j<=4;j++) for(let m=0;m<=4;m++) if((i+j+m)%2===0) at.push({p:[(i-4)*a/2,(j-2)*a/2,(m-2)*a/2],cr:hasard()<.22,h:0,f:[hasard()*6,hasard()*6,hasard()*6]});
    const X=3.4,Y=1.75,V0=2.1, dirH=()=>{ const z=Math.random()*2-1,b=Math.random()*6.2832,s=Math.sqrt(1-z*z); return [s*Math.cos(b),s*Math.sin(b),z]; };
    const es=Array.from({length:26},()=>{ const d=dirH(); return {p:[(Math.random()*2-1)*X,(Math.random()*2-1)*Y,(Math.random()*2-1)*Y],v:d.map(q=>q*V0),r:0}; }); let trace=[], chocs=0, tauxC=0;
    const B=G.bloc(el,{ aria:'Une résistance en 3D, puis ouverte sur sa piste métallique en hélice, puis les électrons qui rebondissent sur les atomes du métal',
      reglages:'<label class="slider" data-r="u"><span>Tension</span><input type="range" min="0" max="12" step="0.5" value="5"><strong>5 V</strong></label>'+
        '<label class="slider" data-r="r"><span>Résistance</span><input type="range" min="0" max="6" step="1" value="3"><strong>470 Ω</strong></label>',
      voir:[['u','r'],['u','r'],['u']],
      monte(b){ const a1=b.r('u'),a2=b.r('r'); a1.querySelector('input').oninput=e=>{ U=+e.target.value; a1.querySelector('strong').textContent=nb(U,'V'); b.legende(); };
        a2.querySelector('input').oninput=e=>{ k=+e.target.value; a2.querySelector('strong').textContent=nb(R(),'Ω'); b.legende(); }; },
      mesures:()=>[['Courant I = U / R',nb(I(),'A')],['Chaleur produite P = U × I',nb(P(),'W'),P()>.25?C.laser:''],['Température du corps','≈ '+Math.round(T)+' °C',T>110?C.laser:'']],
      pas(dt,et){ temps+=dt; T+=(25+P()*300-T)*Math.min(1,dt*1.2); if(et!==2) return;
        const acc=-U*.16; tauxC*=Math.exp(-dt); at.forEach(q=>{ q.h*=Math.exp(-dt*.9); });
        es.forEach((e,i)=>{ e.r-=dt; e.v[0]+=acc*dt; for(let c=0;c<3;c++) e.p[c]+=e.v[c]*dt;
          if(e.p[0]<-X){ e.p[0]+=2*X; if(!i) trace=[]; } else if(e.p[0]>X){ e.p[0]-=2*X; if(!i) trace=[]; }
          for(const c of [1,2]) if(Math.abs(e.p[c])>Y){ e.p[c]=Math.sign(e.p[c])*Y; e.v[c]*=-1; }
          if(e.r<=0) for(const q of at){ const dx=e.p[0]-q.p[0],dy=e.p[1]-q.p[1],dz=e.p[2]-q.p[2]; if(dx*dx+dy*dy+dz*dz<.095){ const E=e.v[0]**2+e.v[1]**2+e.v[2]**2; q.h=Math.min(3,q.h+Math.max(0,E-V0*V0)*.35); const d=dirH(); e.v=d.map(s=>s*V0); e.r=.22; e.fl=.25; tauxC++; break; } }
          if(e.fl>0) e.fl-=dt; });
        trace.push(es[0].p.slice()); if(trace.length>150) trace.shift(); },
      etapes:[
        {nom:'Le composant', echelle:'corps ≈ 6 mm', cam:{yaw:.35,pitch:.35,dist:7.4,cible:[0,0,0]},
          legende:()=>T>155?['Trop chaud : elle va brûler','Ce modèle courant supporte 0,25 W. Au-delà, il ne peut plus évacuer la chaleur assez vite. Baisse la tension ou augmente la résistance.']:['Les anneaux donnent sa valeur : '+anneaux().slice(0,4).map(c=>c[0]).join(', '),'Trois chiffres, puis le nombre de zéros (or : diviser par 10), puis la précision (marron : ± 1 %). Change la résistance : les anneaux changent. Monte la tension : elle chauffe.'],
          dessine(S){ const f=L.clamp((T-45)/170,0,1); S.cyl([-3.5,0,0],[-1.55,0,0],.075,'#C9CED4',{m:.9}); S.cyl([1.55,0,0],[3.5,0,0],.075,'#C9CED4',{m:.9});
            const col=T>155?'#3A3431':'#5B9BC4'; S.mesh(corps,col); for(const s of [-1,1]) S.cyl([s*1.45,0,0],[s*1.612,0,0],.52,col); anneaux().forEach((c,i)=>S.mesh(bandes[i],c[1],i===3&&c===OR?{m:.7}:{}));
            if(f>0) for(let i=-3;i<=3;i++) S.halo([i*.42,0,0],1.3+f*.5,'#FF5A1F',f*.34);
            const v=Math.min(1.6,Math.sqrt(I()*1000)*.18); for(let i=0;i<8;i++){ const q=((i/8-temps*v*.12)%1+1)%1, x=q<.5?-3.5+q*2*1.9:1.6+(q-.5)*2*1.9; if(U>0) S.elec([x,.0,.09],.05); } },
          etiquettes(S){ const c=VAL[k][1]; if(S.tel){ S.tag([BX[2],.55,0],c.join(' ')+(VAL[k][2]<0?'  ÷ 10':VAL[k][2]?'  × 10':'  × 1'),'',-20,-50); S.tag([BX[4],.62,0],'± 1 %','',0,-44); return; } [0,1,2].forEach(i=>S.tag([BX[i],.55,0],String(c[i]),'',0,-44)); S.tag([BX[3],.55,0],VAL[k][2]<0?'÷ 10':VAL[k][2]===0?'× 1':'× 10','',0,-44); S.tag([BX[4],.62,0],'± 1 %','',0,-44);
            if(U>0) S.tag([2.6,0,0],'électrons','#FF8A80',0,46); }},
        {nom:'Sous la laque', echelle:'film ≈ 0,1 µm d’épaisseur', cam:{yaw:.25,pitch:.42,dist:6.3,cible:[0,0,0]},
          legende:()=>['Une piste de métal très fine, enroulée autour d’un bâton de céramique','Le bâton blanc est isolant : le courant n’a qu’un chemin, la piste. '+(k>3?'Ici elle est longue et étroite : peu d’électrons passent à la fois, la résistance est grande.':'Ici elle est courte et large : beaucoup d’électrons passent, la résistance est petite.')+' Change la résistance et regarde l’hélice.'],
          dessine(S){ S.cyl([-3.5,0,0],[-1.3,0,0],.075,'#C9CED4',{m:.9}); S.cyl([1.3,0,0],[3.5,0,0],.075,'#C9CED4',{m:.9}); S.cyl([-1.3,0,0],[1.3,0,0],.42,'#EDE8DC'); for(const s of [-1,1]) S.cyl([s*1.04,0,0],[s*1.36,0,0],.475,'#AEB6BE',{m:.9});
            S.mesh(piste(),'#C08A5A',{m:.75,e:L.clamp((T-60)/400,0,.5)}); S.mesh(moitie,'#5B9BC4'); anneaux().forEach((c,i)=>S.mesh(demi[i],c[1]));
            const n=Math.round(tours[k]*9), v=Math.min(.09,Math.sqrt(I()*1000)*.012); if(U>0) for(let i=0;i<n;i++){ const u=((i/n-temps*v)%1+1)%1, q=surPiste(u,0); S.elec([q[0],q[1]*1.09,q[2]*1.09],.034); } },
          etiquettes(S){ S.tag([.55,-.42,.2],'piste de métal','#E8B98C',30,62); S.tag([-1.2,.4,.3],'capuchon relié au fil','',-40,-58); S.tag([.7,.4,-.35],'laque (coupée)','#9CC7E4',60,-52); }},
        {nom:'Dans le métal', echelle:'≈ 0,25 nm entre deux atomes', cam:{yaw:.38,pitch:.22,dist:9.4,cible:[0,0,0]}, entree(){ trace=[]; },
          legende:()=>U===0?['Sans tension : ça bouge dans tous les sens, mais rien n’avance','Les électrons filent et rebondissent au hasard. Autant vont à gauche qu’à droite : le courant est nul et le métal ne chauffe pas.']:['Accéléré, dévié, accéléré, dévié : voilà la résistance','La tension pousse tous les électrons vers le +. À chaque choc, l’électron repart au hasard et laisse l’élan gagné à l’atome, qui vibre plus fort (il rougit). C’est la chaleur. Suis la trace blanche : elle zigzague, mais dérive vers la gauche.'],
          dessine(S){ at.forEach(q=>{ const A=.018+(T-25)*.0002+q.h*.055, p=q.p.map((c,i)=>c+A*Math.sin(temps*(17+i*2)+q.f[i])), h=L.clamp(q.h/2.2,0,1); S.sph(p,q.cr?.175:.19,L2(q.cr,h),{m:.35*(1-h),e:h*.8}); if(h>.06) S.halo(p,.75,'#FF5A1F',h*.55); });
            es.forEach((e,i)=>{ S.elec(e.p,i?.08:.13); if(e.fl>0) S.halo(e.p,.5,'#FFD9A0',e.fl*2.4); });
            if(U>0){ S.boite([-X-.35,0,0],[.12,3.6,3.6],'#FFB547',{a:.28}); S.boite([X+.35,0,0],[.12,3.6,3.6],'#5AA9FF',{a:.28}); } },
          etiquettes(S){ const x=S.ctx; for(let i=1;i<trace.length;i++){ const p=S.proj(trace[i-1]),q=S.proj(trace[i]); L.line(x,p[0],p[1],q[0],q[1],'rgba(255,255,255,'+(i/trace.length*.85).toFixed(2)+')',1.8); }
            S.tag(es[0].p,'un électron suivi','#FF8A80',0,-30); if(U>0){ S.tag([-X-.35,1.8,0],'côté +','#FFB547',0,-4); S.tag([X+.35,1.8,0],'côté −','#6FB6FF',0,-4); } const cr=at.filter(q=>q.cr&&q.p[2]>1); if(cr[0]&&!S.tel) S.tag(cr[0].p,'atome de chrome','#C9B7FF',-30,70); }}
      ],
      info:{
        pourquoi:['Pourquoi les chocs ?','Dans un cristal parfait et immobile, l’onde de probabilité de l’électron passerait sans être freinée. Ce qui la dévie, ce sont les défauts : un atome différent (ici le chrome dans le nickel), ou un atome décalé parce qu’il vibre. Le mélange nickel-chrome est désordonné partout : c’est pour ça qu’on le choisit pour fabriquer des résistances.'],
        ohm:['D’où vient U = R × I','Entre deux chocs, la tension donne à l’électron un petit élan, proportionnel à la tension. Le choc remet cet élan à zéro. La vitesse moyenne d’avancée est donc proportionnelle à la tension, et le courant aussi. C’est la loi d’Ohm.'],
        joule:['L’effet Joule','L’énergie gagnée entre deux chocs finit en vibration des atomes : la température monte. Au total, P = U × I = U² / R. Un grille-pain ou un radiateur ne font rien d’autre.'],
        lente:['Quelle vitesse, en vrai ?','Les électrons filent à environ 1 000 km/s dans tous les sens, mais leur avancée moyenne est des milliards de fois plus lente (voir la partie sur le fil). Leur trajet entre deux chocs est de l’ordre du nanomètre dans cet alliage, contre 40 nm dans le cuivre pur.'],
        simplif:['Ce qui est simplifié','Les électrons sont dessinés comme des billes : en réalité, chacun est une onde de probabilité étalée sur de nombreux atomes. Leur dérive est exagérée des millions de fois, sinon on ne la verrait pas. Les atomes sont dessinés plus petits et le cristal comporte des milliards d’atomes. La température suppose environ 300 °C de plus par watt, ordre de grandeur pour ce format à l’air libre.']
      }});
    function L2(cr,h){ const a=cr?[170,150,225]:[176,186,196], b=[255,96,48]; return '#'+a.map((v,i)=>Math.round((v+(b[i]-v)*Math.round(h*12)/12)).toString(16).padStart(2,'0')).join(''); }
  }
});
