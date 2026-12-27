/* Bloc « somme-ordonnees » : en haut des bandes y·dx, en bas leur somme qui s'accumule. Trois courbes, dont une vitesse et une qui passe sous zéro. Demande film2d.js. */
Labo.defineBloc('somme-ordonnees',{
  titre:'Additionner les ordonnées : essaie',
  mount(el){
    const L=Labo, {bloc,texte,fl,nb}=Labo2D, OR='#E3B341', BL='#6FB6FF', RO='#FF8A80', GR='#93A1B0';
    const C={ v:{f:x=>x<4?5*x:x<8?20:20-10*(x-8),A:x=>x<4?2.5*x*x:x<8?40+20*(x-4):120+20*(x-8)-5*(x-8)*(x-8),b:10,y:[0,24],a:[0,160],n:'vitesse (m/s)',an:'distance parcourue (m)',u:' m',xu:' s',xn:'temps'},
      p:{f:x=>x*x,A:x=>x*x*x/3,b:3,y:[0,10],a:[0,10],n:'hauteur : x²',an:'aire accumulée',u:'',xu:'',xn:'x'},
      s:{f:x=>Math.sin(x),A:x=>1-Math.cos(x),b:6.2832,y:[-1.25,1.25],a:[-.25,2.4],n:'hauteur : sin x',an:'aire accumulée',u:'',xu:'',xn:'x'} };
    let c='v', n=10, k=1; const som=()=>{ const q=C[c],b=q.b*k,w=b/n; let s=0; for(let i=0;i<n;i++) s+=q.f((i+.5)*w)*w; return s; };
    bloc(el,{ aria:'Deux courbes alignées : en haut les bandes sous la courbe, en bas la somme de ces bandes', ratio:.72, ratioTel:1.15,
      reglages:'<div class="seg choix" role="group" aria-label="Courbe">'+[['v','Vitesse d’une moto'],['p','x²'],['s','Sinus']].map((q,i)=>'<button type="button" data-c="'+q[0]+'" aria-pressed="'+(!i)+'">'+q[1]+'</button>').join('')+'</div><label class="slider" data-r="n"><span>Nombre de bandes</span><input type="range" min="2" max="100" value="10"><strong>10</strong></label><label class="slider" data-r="k"><span>Jusqu’où on additionne</span><input type="range" min="2" max="100" value="100"><strong>100 %</strong></label>',
      monte(B){ const bs=el.querySelectorAll('[data-c]'); bs.forEach(b=>b.onclick=()=>{ c=b.dataset.c; bs.forEach(z=>z.setAttribute('aria-pressed',z===b)); }); for(const [r,g,u] of [['n',v=>n=v,''],['k',v=>k=v/100,' %']]){ const a=B.r(r); a.querySelector('input').oninput=e=>{ g(+e.target.value); a.querySelector('strong').textContent=e.target.value+u; }; } },
      mesures:()=>{ const q=C[c],b=q.b*k,s=som(),A=q.A(b); return [['Hauteur à l’arrivée (y)',nb(q.f(b),2)+(c==='v'?' m/s':''),'#FFFFFF'],['Largeur d’une bande (dx)',nb(b/n,2)+q.xu,BL],['Somme des bandes',nb(s,2)+q.u,OR],['Valeur exacte',nb(A,2)+q.u]]; },
      legende:()=>c==='v'?['Ici, la somme n’est pas une aire : c’est une distance','La hauteur est une vitesse, la largeur une durée. Vitesse × durée = distance. En bas, la distance grimpe vite quand la vitesse est grande, et s’aplatit quand la moto freine.']:c==='p'?['La hauteur du haut est la pente du bas','Fais glisser « Jusqu’où on additionne » : là où la courbe du haut est haute, celle du bas monte raide. Puis change le nombre de bandes et compare à la valeur exacte.']:['Sous zéro, les ordonnées comptent en moins','Dans la deuxième moitié, les hauteurs sont négatives (rouge) : la somme redescend. Sur une période entière, tout s’annule, alors que la surface coloriée n’est pas nulle. L’intégrale est donc une somme d’ordonnées avec leur signe, pas toujours une surface.'],
      dessine(D){ const {x,W,H}=D, q=C[c], g=W*.05+8, X=v=>g+v*(W-g-20)/q.b, Z=(h,b,r)=>v=>b-(v-r[0])/(r[1]-r[0])*(b-h), Y=Z(H*.09,H*.46,q.y), A=Z(H*.6,H*.94,q.a), b=q.b*k, w=b/n;
        for(let i=0;i<n;i++){ const h=q.f((i+.5)*w), col=h<0?RO:OR; x.fillStyle=L.rgba(col,.4); const y0=Y(0),y1=Y(h); x.fillRect(X(i*w),Math.min(y0,y1),X(w)-X(0),Math.abs(y1-y0)); if(n<60){ x.strokeStyle=L.rgba(col,.9); x.lineWidth=1; x.strokeRect(X(i*w),Math.min(y0,y1),X(w)-X(0),Math.abs(y1-y0)); } }
        fl(D,g,Y(0),W-6,Y(0),GR,1.4); fl(D,g,Y(q.y[0]),g,H*.06,GR,1.4); fl(D,g,A(0),W-6,A(0),GR,1.4); fl(D,g,A(q.a[0]),g,H*.56,GR,1.4); texte(D,q.n,g+9,H*.045,13,'#FFFFFF'); texte(D,q.an,g+9,H*.545,13,OR); texte(D,q.xn,W-8,Y(0)+13,12,GR,'right');
        const tr=(f,Yy,col,m,a)=>{ x.save(); x.globalAlpha=a; x.beginPath(); for(let i=0;i<=160;i++) x.lineTo(X(m*i/160),Yy(f(m*i/160))); x.strokeStyle=col; x.lineWidth=2.6; x.stroke(); x.restore(); }; tr(q.f,Y,'#FFFFFF',q.b,1); tr(q.A,A,OR,q.b,.25); tr(q.A,A,OR,b,1);
        L.line(x,X(b),Y(q.f(b)),X(b),A(q.A(b)),GR,1.2,[4,4]); L.sph(x,X(b),Y(q.f(b)),5,'#FFFFFF'); L.glow(x,X(b),A(q.A(b)),20,OR,.5); L.sph(x,X(b),A(q.A(b)),6,OR);
        /* pente du bas = hauteur du haut */
        const e=q.b*.09, p=q.f(b), y=v=>A(q.A(b)+p*v); L.line(x,X(b-e),y(-e),X(Math.min(b+e,q.b*1.01)),y(Math.min(e,q.b*1.01-b)),'#FFFFFF',2); },
      info:{ pente:['Le trait blanc, en bas','Il montre la pente de la courbe du bas. Cette pente est toujours égale à la hauteur de la courbe du haut. C’est le lien entre dériver et intégrer.'],
        simplif:['Ce qui est simplifié','La vitesse de la moto est faite de trois morceaux droits : accélération régulière pendant 4 s, vitesse constante de 20 m/s (72 km/h) pendant 4 s, freinage pendant 2 s. Une vraie conduite est plus arrondie. Chaque bande prend la hauteur en son milieu.'] }});
  }
});
