/* Bloc « somme-ondes » : deux ondes de même rythme, leurs flèches et leur somme. Demande film2d.js. */
Labo.defineBloc('somme-ondes',{
  titre:'Additionner deux ondes : essaie',
  mount(el){
    const L=Labo, {bloc,texte,fl,nb,trace,zones,plan}=Labo2D, OR='#E3B341', BL='#6FB6FF', VE='#3FD4A8', GR='#93A1B0', A0=4; let b=4, d=60, fige=false, t=.3; const S=()=>{ const p=d*Math.PI/180, x=A0+b*Math.cos(p), y=b*Math.sin(p); return [Math.hypot(x,y),Math.atan2(y,x)]; };
    bloc(el,{ aria:'Deux flèches mises bout à bout et les ondes correspondantes', ratio:.52, ratioTel:1.15,
      reglages:'<label class="slider" data-r="d"><span>Décalage</span><input type="range" min="0" max="360" step="5" value="60"><strong>60°</strong></label><label class="slider" data-r="b"><span>Force de la 2e onde</span><input type="range" min="0" max="8" step="0.5" value="4"><strong>4</strong></label><button type="button" data-f aria-pressed="false">Arrêter la rotation</button>',
      monte(B){ for(const [r,g,u] of [['d',v=>d=v,'°'],['b',v=>b=v,'']]){ const a=B.r(r); a.querySelector('input').oninput=e=>{ g(+e.target.value); a.querySelector('strong').textContent=nb(+e.target.value)+u; }; } const f=el.querySelector('[data-f]'); f.onclick=()=>{ fige=!fige; if(fige) t=0; f.setAttribute('aria-pressed',fige); f.textContent=fige?'Relancer la rotation':'Arrêter la rotation'; }; },
      pas(F,dt){ if(!fige&&!L.reduce) t+=dt; },
      mesures:()=>[['1re onde','4',BL],['2e onde',nb(b),VE],['Somme',nb(S()[0],2),OR],['Sans décalage, ce serait',nb(A0+b)]],
      legende:()=>S()[0]<.05?['Silence : les deux ondes s’annulent','Même force, demi-tour de décalage : la deuxième flèche ramène au point de départ. C’est le principe des casques à réduction de bruit.']:d===0||d===360?['Ensemble : les forces s’ajoutent','Les deux flèches sont alignées, le total est le plus grand possible.']:['La flèche dorée est la somme','Elle tourne d’un bloc avec les deux autres. Essaie un décalage de 180° avec deux forces égales, puis 120°.'],
      dessine(D){ const [A,B]=zones(D,.46,.54), x=D.x, m=Math.max(6,A0+b), u=Math.min(A.w,A.h)*.46/m, o=[A.x+A.w/2,A.y+A.h/2], a=1.8*t, p=d*Math.PI/180, [R,fi]=S(); plan(D,A,o,u); const P=[o[0]+A0*u*Math.cos(a),o[1]-A0*u*Math.sin(a)], Q=[P[0]+b*u*Math.cos(a+p),P[1]-b*u*Math.sin(a+p)]; fl(D,o[0],o[1],P[0],P[1],BL,3.6); fl(D,P[0],P[1],Q[0],Q[1],VE,3.6); fl(D,o[0],o[1],Q[0],Q[1],OR,4); L.line(x,Q[0],Q[1],Q[0],o[1],'rgba(227,179,65,.6)',1.3,[4,4]); L.sph(x,Q[0],o[1],5,OR);
        const g=B.x+14, w=B.w-28, cy=B.y+B.h/2, h=B.h*.44/m, f=(q,e)=>k=>[g+k*w,cy-h*q*Math.cos(a+(k-1)*14+e)]; fl(D,g,cy,B.x+B.w-6,cy,GR,1.3); trace(D,f(A0,0),BL,2,.8); trace(D,f(b,p),VE,2,.8); trace(D,f(R,fi),OR,3.2); L.sph(x,...f(R,fi)(1),5,OR); },
      info:{ casque:['Le casque à réduction de bruit','Un micro capte le bruit, et le casque joue la même onde avec un demi-tour de décalage. En vrai, un bruit contient beaucoup de rythmes à la fois : le casque réussit surtout dans les graves, comme le ronflement d’un avion.'],
        triphase:['Et 120° ?','Avec deux forces égales, la somme a la même force que chacune. Une troisième onde, à 240°, l’annulerait exactement : c’est le principe du courant triphasé.'],
        simplif:['Ce qui est simplifié','Les deux ondes ont exactement le même rythme et une force constante. Le mouvement est très ralenti.'] }});
  }
});
