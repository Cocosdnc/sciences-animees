/* Bloc « densite-atmosphere » : combien d'air un rayon du Soleil traverse, et ce que cela fait à sa couleur.
   1. Gaz parfait dans la pesanteur : ρ(z) = ρ₀·exp(−z/H), H = kT/(mg) ≈ 8,4 km (calculé dans Diff.ATM).
   2. Le long du rayon (Terre sphérique, atmosphère jusqu'à 120 km, sans réfraction), on cumule l'air rencontré depuis l'entrée :
      A(s) = ∫ρ ds / ∫ρ dz (en « colonnes verticales »). L'ozone est cumulé de la même façon, avec une couche centrée vers 22 km.
   3. Ce qui reste dans le rayon : T(λ) = exp(−τR(λ)·A − τO3(λ)·A_O3) (τ de Bucholtz pour l'air, bande de Chappuis pour l'ozone).
   4. Ce que l'air diffuse en chaque point : spectre restant × τR(λ) (forme en 1/λ⁴), d'intensité proportionnelle à la densité locale.
   Le dessin du haut est à l'échelle (0,34 px par km), sans exagération verticale. Couleurs : Diff.colorSol (œil adapté au Soleil). */
Labo.defineBloc('densite-atmosphere',{
  titre:'Combien d’air un rayon traverse-t-il ?',
  mount(el){
    const L=Labo, C=L.C, D=window.Diff, A=D.ATM, PI=Math.PI;
    el.innerHTML='<div class="panel">'+
      '<div class="view"><canvas style="aspect-ratio:460/620;touch-action:none" aria-label="Un rayon du Soleil traverse l’atmosphère, dessinée à l’échelle ; en dessous, le rayon déroulé avec la lumière que l’air diffuse en chaque point, ce qui reste de bleu, de vert et de rouge le long du rayon, et le spectre au point choisi"></canvas></div>'+
      '<div class="lc"><label class="slider"><span>Hauteur du Soleil</span><input data-k="h" type="range" min="0" max="90" step="0.5" value="10"><strong data-o="h"></strong></label>'+
      '<div class="seg" role="group" aria-label="Exemples"><button type="button" data-h="90">Zénith</button><button type="button" data-h="30">30°</button><button type="button" data-h="10">10°</button><button type="button" data-h="0">Horizon</button></div>'+
      '<label class="slider"><span>Point sur le rayon</span><input data-k="p" type="range" min="0" max="1000" step="1" value="0"><strong data-o="p"></strong></label></div>'+
      '<div class="caption" aria-live="polite"><b></b><span></span></div>'+
      '<div class="infobar"></div><div class="infobox" hidden></div></div>';
    const INFO={
      gaz:['Pourquoi la densité baisse comme une exponentielle','Une couche d’air d’épaisseur dz porte le poids de tout l’air au-dessus d’elle : quand on monte de dz, la pression baisse de dp = −ρ·g·dz. Pour un gaz parfait, p = ρ·k·T/m, donc la densité est proportionnelle à la pression. En remplaçant : dp/dz = −(m·g/k·T)·p. Une grandeur dont la variation est proportionnelle à elle-même est une exponentielle : ρ(z) = ρ₀·exp(−z/H), avec H = k·T/(m·g). Avec T = 288 K, m = 29 u et g = 9,81 m/s², H = 8,4 km. Tous les 5,8 km, la densité est divisée par 2 ; au sommet de l’Everest (8,8 km), il reste environ 35 % de la densité du sol.'],
      epaisseur:['L’épaisseur d’air traversée','Ce qui compte pour la lumière, ce n’est pas la longueur du trajet en km, c’est le nombre de molécules rencontrées : l’intégrale de la densité le long du rayon. On la compte en « colonnes verticales » : 1 = tout l’air au-dessus de toi, soit ρ₀·H ≈ 10 300 kg par m² (le poids de l’air qui fait la pression au sol). Ce nombre s’appelle la masse d’air. Soleil au zénith : 1. À 30° : 2. À 10° : 5,6. À l’horizon : 34,5 dans ce calcul (38 avec la réfraction, tables de Kasten et Young 1989). Le rayon rasant est long (plus de 1 000 km), mais surtout il reste longtemps dans l’air dense, juste au-dessus du sol.'],
      vide:['Le bleu s’épuise','Chaque tranche d’air retire du rayon la même fraction de la lumière qui lui arrive, pour chaque couleur : c’est pour cela que ce qui reste suit une exponentielle, exp(−τ·A). Pour toute la colonne verticale, τ ≈ 0,22 à 450 nm (bleu), 0,09 à 550 nm (vert) et 0,05 à 650 nm (rouge), ozone compris (Bucholtz 1995). Avec A = 1, il reste 80 % du bleu : le Soleil reste blanc. Avec A = 34, il reste 0,05 % du bleu, environ 5 % du vert et 18 % du rouge : le bleu a été entièrement diffusé en route, il n’y en a plus à diffuser. Détail réel visible sur le rayon rasant : vers 400 à 600 km de toi, il passe dans la couche d’ozone (vers 22 km d’altitude), qui absorbe un peu d’orange et de rouge (bande de Chappuis) ; le faisceau bleuit très légèrement avant de jaunir, dans l’air dense.'],
      emet:['Ce que chaque point de l’air renvoie','Une molécule d’air ne garde pas la lumière : elle la renvoie dans toutes les directions, en favorisant fortement le bleu (en 1/λ⁴). Mais elle ne peut renvoyer que ce qui reste dans le rayon. Au début du trajet, le rayon est blanc : l’air diffuse du bleu. Plus loin sur un long trajet, le bleu est épuisé : l’air diffuse ce qui reste, du vert-jaune puis de l’orange. C’est ce que montrent les petites traces au-dessus du rayon déroulé (leur éclat suit la densité de l’air). C’est pour cela que, Soleil couchant, le ciel près du Soleil est orange et pas bleu.'],
      masse:['Pourquoi pas simplement 1/sin h ?','Pour un Soleil assez haut, la masse d’air vaut à peu près 1/sin h (la couche est vue de biais). Mais cette formule donnerait l’infini à l’horizon. La Terre est ronde : plus le rayon est rasant, plus le sol « tombe » sous lui, et il sort de l’atmosphère au bout d’environ 1 000 km. Le calcul avec Terre sphérique donne 34,5 à l’horizon ; avec la réfraction (l’air courbe un peu le rayon vers le sol), les tables donnent 38.'],
      simplif:['Ce qui est simplifié','Température constante de 15 °C partout (en réalité elle baisse jusqu’à 11 km puis remonte). Atmosphère coupée à 120 km. Pas de réfraction : le rayon est une droite. Pas d’aérosols ni de nuages (ils rougissent davantage les couchers). La couche d’ozone est une cloche centrée à 22 km (épaisseur totale 300 unités Dobson). Seule la diffusion simple est comptée : la lumière déjà diffusée n’est pas suivie. Les couleurs supposent l’œil adapté au Soleil : la lumière du Soleil hors atmosphère est montrée blanche. Le dessin du haut est à l’échelle (0,34 px par km) ; le rayon déroulé et le graphique ont une échelle fixe de 0 à 1 200 km.'],
      sources:['Sources','Épaisseur optique de Rayleigh : Bucholtz, Appl. Opt. 34, 2765 (1995). Masse d’air : Kasten et Young, Appl. Opt. 28, 4735 (1989). Spectre solaire : ASTM G173-03. Fonctions colorimétriques : CIE 1931 (ajustement de Wyman, Sloan et Shirley 2013). Adaptation de l’œil : transformation de von Kries.']
    };
    L.infoBar(el.querySelector('.infobar'),el.querySelector('.infobox'),['gaz','epaisseur','vide','emet','masse','simplif','sources'],INFO);
    const W=460,H=620,V=L.setup(el.querySelector('canvas'),W,H);
    const inH=el.querySelector('[data-k="h"]'), inP=el.querySelector('[data-k="p"]'), outH=el.querySelector('[data-o="h"]'), outP=el.querySelector('[data-o="p"]');
    const fr=(v,d)=>v.toFixed(d).replace('.',','), fmt=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');
    const pct=v=>v>=.1?fr(v*100,0)+' %':v>=.001?fr(v*100,1)+' %':v>=.0001?fr(v*100,2)+' %':'< 0,01 %';
    const BANDES=[{l:450,nom:'bleu'},{l:550,nom:'vert'},{l:650,nom:'rouge'}];
    BANDES.forEach(b=>{ b.col=D.rgbStr(D.pure(b.l)); b.tau=D.tauR(b.l)+D.tauO3(b.l); });
    /* ---- profils verticaux ---- */
    const oz=z=>{ const t=(z-22)/5; return Math.exp(-.5*t*t); };
    const colV=A.H*(1-Math.exp(-A.ztop/A.H)); let colO=0; for(let z=.05;z<A.ztop;z+=.1) colO+=oz(z)*.1;
    let refI=0; for(let l=D.LMIN;l<=D.LMAX;l+=5) refI+=D.sun(l)*D.tauR(l)*D.ybar(l);
    /* ---- calcul le long du rayon (à chaque changement de hauteur) ---- */
    const N=160; let h=10, R=null, p=0;
    function calc(){
      const sh=Math.sin(h*PI/180), tr=D.trajet(h), Lk=tr.L, ds=Lk/N, s=[],z=[],rho=[],air=[],o3=[];
      for(let i=0;i<N;i++){ const si=(i+.5)*ds; s.push(si); const zi=Math.sqrt(A.R*A.R+si*si+2*A.R*si*sh)-A.R; z.push(zi); rho.push(Math.exp(-zi/A.H)); }
      let a=0,b=0; for(let i=N-1;i>=0;i--){ a+=rho[i]*ds/2/colV; b+=oz(z[i])*ds/2/colO; air[i]=a; o3[i]=b; a+=rho[i]*ds/2/colV; b+=oz(z[i])*ds/2/colO; }
      const T=(l,i)=>Math.exp(-D.tauR(l)*air[i]-D.tauO3(l)*o3[i]);
      const diff=[],inten=[],dir=[];
      for(let i=0;i<N;i++){ const ii=i; diff.push(D.rgbStr(D.colorSol(l=>D.sun(l)*T(l,ii)*D.tauR(l)))); dir.push(D.rgbStr(D.colorSol(l=>D.sun(l)*T(l,ii))));
        let I=0; for(let l=D.LMIN;l<=D.LMAX;l+=10) I+=D.sun(l)*T(l,ii)*D.tauR(l)*D.ybar(l)*2; inten.push(rho[i]*I/refI); }
      R={tr,Lk,ds,s,z,rho,air,o3,T,diff,inten,dir,mTot:a,o3Tot:b};
    }
    const idx=()=>Math.max(0,Math.min(N-1,Math.floor(p*R.Lk/R.ds)));
    function upd(){ h=+inH.value; calc(); updP(); }
    function updP(){ p=+inP.value/1000; outH.textContent=fr(h,1)+'°'; outP.textContent=p<.002?'toi':fmt(p*R.Lk)+' km de toi'; cap(); }
    inH.addEventListener('input',upd); inP.addEventListener('input',updP);
    el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{ inH.value=b.dataset.h; upd(); });
    function cap(){ const b=el.querySelector('.caption b'), sp=el.querySelector('.caption span'), i=idx(), m=R.mTot, tb=R.T(450,0), tbi=R.T(450,i);
      b.textContent='Soleil à '+fr(h,1)+'° : le rayon traverse '+fr(m,m<10?2:1)+' colonnes d’air verticales, il te reste '+pct(tb)+' du bleu';
      let t= tb>.5?'Le trajet est court : l’air a diffusé un peu de bleu (c’est le ciel bleu), mais il en reste beaucoup dans le rayon. Le Soleil paraît blanc, à peine jaune.'
           : tb>.05?'Le rayon a perdu une bonne partie de son bleu en route : le Soleil paraît jaune. Les dernières traces au-dessus du rayon tirent déjà vers le blanc-jaune.'
           : 'Le bleu est épuisé bien avant d’arriver : la fin du rayon n’a plus de bleu à diffuser, l’air y renvoie du jaune puis de l’orange. Le Soleil paraît orange.';
      if(p>.002) t+=' Au point choisi, '+fmt(p*R.Lk)+' km avant toi, le rayon a déjà traversé '+fr(R.air[i],R.air[i]<10?2:1)+' colonne(s) d’air et garde '+pct(tbi)+' de son bleu.';
      sp.textContent=t; }
    upd();
    /* glisser le doigt sur le rayon déroulé ou le graphique */
    const BX0=40, KM=380/1200, bx=d=>BX0+d*KM;
    const cvs=V.cv; let drag=false;
    const pick=e=>{ const r=cvs.getBoundingClientRect(), X=(e.clientX-r.left)/r.width*W, Y=(e.clientY-r.top)/r.height*H; return [X,Y]; };
    const setFromX=X=>{ const d=(X-BX0)/KM; inP.value=Math.round(Math.max(0,Math.min(1,d/R.Lk))*1000); updP(); };
    cvs.addEventListener('pointerdown',e=>{ const [X,Y]=pick(e); if(Y>196&&Y<420){ drag=true; cvs.setPointerCapture(e.pointerId); setFromX(X); } });
    cvs.addEventListener('pointermove',e=>{ if(drag) setFromX(pick(e)[0]); });
    cvs.addEventListener('pointerup',()=>{ drag=false; }); cvs.addEventListener('pointercancel',()=>{ drag=false; });
    /* ---- dessin à l'échelle ---- */
    const K=.34, O=[22,90];
    const ground=d=>O[1]+K*(A.R-Math.sqrt(A.R*A.R-d*d));
    const kmToPx=(d,z)=>{ const r=A.R+z, ang=d/A.R; return [O[0]+K*r*Math.sin(ang), O[1]+K*(A.R-r*Math.cos(ang))]; };
    const soleil=(x,X,Y,sz)=>{ x.save(); x.font=sz+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText('☀️',X,Y); x.restore(); };
    let t=0;
    L.onFrame(dt=>{
      if(!L.reduce) t+=dt;
      const x=V.ctx; V.base(); L.bgLab(x,W,H);
      const sh=Math.sin(h*PI/180), ch=Math.cos(h*PI/180), i0=idx();
      /* 1. l'atmosphère à l'échelle */
      L.txt(x,'à l’échelle : l’atmosphère est une pellicule (120 km sur 6 371 km de rayon terrestre)',10,12,'left',C.ink,true);
      x.save(); x.beginPath(); x.rect(0,22,W,136); x.clip();
      for(let zz=0;zz<=118;zz+=1.5){ const rho=D.rhoRel(zz); x.beginPath(); for(let d=-10;d<=1260;d+=14){ const q=kmToPx(d,zz); d===-10?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]); } x.strokeStyle='rgba(90,169,255,'+(0.10+0.7*rho)+')'; x.lineWidth=K*1.6+.2; x.stroke(); }
      x.beginPath(); x.moveTo(0,H); for(let d=-24/K;d<=1270;d+=14) x.lineTo(O[0]+K*d,ground(d)); x.lineTo(W,H); x.closePath(); x.fillStyle='#0B1218'; x.fill();
      x.beginPath(); for(let d=-24/K;d<=1270;d+=14){ const X=O[0]+K*d,Y=ground(d); d===-24/K?x.moveTo(X,Y):x.lineTo(X,Y); } x.strokeStyle='rgba(232,238,244,.5)'; x.lineWidth=1; x.stroke();
      const top=kmToPx(0,A.ztop); L.line(x,O[0],O[1],top[0],top[1],'rgba(90,169,255,.7)',1.5); L.txt(x,'vertical',O[0]+5,top[1]+8,'left','#8FB8FF');
      // rayon : chaque morceau a la couleur de la lumière qui y reste
      x.lineWidth=3; x.lineCap='round';
      for(let i=0;i<N;i++){ const a=R.s[i]-R.ds/2, b=R.s[i]+R.ds/2; x.beginPath(); x.moveTo(O[0]+K*a*ch,O[1]-K*a*sh); x.lineTo(O[0]+K*b*ch,O[1]-K*b*sh); x.strokeStyle=R.dir[i]; x.stroke(); }
      x.lineCap='butt';
      const ex=O[0]+K*R.Lk*ch, ey=O[1]-K*R.Lk*sh;
      x.restore();
      const sx=Math.min(W-16,ex+ch*22), sy=Math.max(34,ey-sh*22); soleil(x,sx,sy,22);
      const cd=p*R.Lk; { const X=O[0]+K*cd*ch, Y=O[1]-K*cd*sh; x.beginPath(); x.arc(X,Y,4.5,0,7); x.strokeStyle='#fff'; x.lineWidth=1.5; x.stroke(); }
      L.tag(x,'toi',O[0]-4,O[1]+16,'left',C.ink); x.beginPath(); x.arc(O[0],O[1],3,0,7); x.fillStyle='#fff'; x.fill();
      L.txt(x,'longueur du rayon dans l’atmosphère : '+fmt(R.Lk)+' km (à la verticale : 120 km)',10,166,'left',C.muted);
      /* 2. le rayon déroulé */
      const BY=262, bh=12, BX1=bx(R.Lk);
      L.txt(x,'LE RAYON DÉROULÉ',10,190,'left','#FFB547',true); L.txt(x,'au-dessus : ce que l’air renvoie dans toutes les directions',128,190,'left',C.ink);
      // émissions : petites traces qui montent, couleur de la lumière diffusée, éclat ∝ densité locale
      for(let i=0;i<N;i+=2){ const X=bx(R.s[i]), I=R.inten[i], a=Math.min(1,.3+1.6*Math.sqrt(I));
        const col=R.diff[i];
        if(L.reduce){ L.line(x,X,BY-bh/2-2,X,BY-bh/2-6-26*Math.sqrt(I),L.rgba(col,a),2); continue; }
        for(let k=0;k<2;k++){ const ph=((t*.55+i*.137+k*.5)%1), Y=BY-bh/2-3-ph*44, al=a*(1-ph);
          x.beginPath(); x.arc(X+Math.sin(i*1.7+k)*2,Y,1.8+1.2*Math.sqrt(I),0,7); x.fillStyle=L.rgba(col,al); x.fill(); } }
      // le faisceau
      for(let i=0;i<N;i++){ const a=bx(R.s[i]-R.ds/2), b=bx(R.s[i]+R.ds/2)+.6; x.fillStyle=R.dir[i]; x.fillRect(a,BY-bh/2,b-a,bh); }
      x.strokeStyle='rgba(232,238,244,.35)'; x.lineWidth=1; x.strokeRect(BX0,BY-bh/2,BX1-BX0,bh);
      soleil(x,BX1+14,BY,20); L.tag(x,'toi',BX0-6,BY,'right',C.ink);
      L.txt(x,'← la lumière avance vers toi ; le faisceau a la couleur de ce qui lui reste',BX0,BY+18,'left',C.muted);
      /* 3. ce qui reste dans le rayon */
      const GY0=312, GY1=408, gy=v=>GY1-v*(GY1-GY0);
      L.txt(x,'CE QUI RESTE DANS LE RAYON',10,GY0-12,'left','#FFB547',true);
      L.line(x,BX0,GY1,bx(1200),GY1,'rgba(232,238,244,.35)',1); L.line(x,BX0,GY0,BX0,GY1,'rgba(232,238,244,.35)',1);
      [0,.5,1].forEach(v=>{ L.line(x,BX0-4,gy(v),BX0,gy(v),C.muted,1); L.txt(x,(v*100)+' %',BX0-6,gy(v),'right'); });
      [0,200,400,600,800,1000,1200].forEach(d=>{ L.line(x,bx(d),GY1,bx(d),GY1+4,C.muted,1); L.txt(x,String(d),bx(d),GY1+12,'center'); });
      L.txt(x,'distance à toi (km)',bx(1200),GY1+25,'right',C.muted);
      BANDES.forEach(B=>{ x.beginPath(); x.moveTo(BX1,gy(1)); for(let i=N-1;i>=0;i--) x.lineTo(bx(R.s[i]),gy(Math.exp(-D.tauR(B.l)*R.air[i]-D.tauO3(B.l)*R.o3[i]))); x.strokeStyle=B.col; x.lineWidth=2.2; x.stroke(); });
      // curseur
      const CX=bx(cd); L.line(x,CX,BY-bh/2-48,CX,GY1,'rgba(255,255,255,.75)',1.2,[3,3]);
      x.beginPath(); x.arc(CX,BY,bh/2+3,0,7); x.strokeStyle='#fff'; x.lineWidth=2; x.stroke();
      BANDES.forEach((B,k)=>{ const v=R.T(B.l,i0); x.beginPath(); x.arc(CX,gy(v),3.5,0,7); x.fillStyle=B.col; x.fill(); L.tag(x,B.nom+' '+B.l+' nm : '+pct(v),W-8,GY0+8+k*20,'right',B.col); });
      /* 4. au point choisi */
      const PY=444;
      L.txt(x,'AU POINT CHOISI'+(cd<1?' (là où tu es)':' ('+fmt(cd)+' km avant toi)'),10,PY,'left','#FFB547',true);
      // épaisseur d'air traversée
      const aT=R.air[i0], GX0=10, GX1=210, gx=v=>GX0+Math.min(v,40)/40*(GX1-GX0);
      L.txt(x,'air déjà traversé : '+fr(aT,aT<10?2:1)+' colonne'+(aT>=2?'s':'')+' verticale'+(aT>=2?'s':''),GX0,PY+20,'left',C.ink);
      L.rr(x,GX0,PY+30,GX1-GX0,10,3,'rgba(232,238,244,.12)'); L.rr(x,GX0,PY+30,Math.max(2,gx(aT)-GX0),10,3,'#8FB8FF');
      L.line(x,gx(1),PY+27,gx(1),PY+43,'#fff',1.2); L.txt(x,'1',gx(1),PY+50,'center',C.muted); L.txt(x,'38 : horizon',GX1,PY+50,'right',C.muted);
      // pastilles
      const pas=(X,Y,col,l1,l2)=>{ L.glow(x,X,Y,22,col,.35); x.beginPath(); x.arc(X,Y,11,0,7); x.fillStyle=col; x.fill(); L.txt(x,l1,X+18,Y-6,'left',C.ink); L.txt(x,l2,X+18,Y+8,'left',C.muted); };
      pas(22,PY+80,R.dir[i0],'le faisceau','ce qui continue tout droit');
      pas(22,PY+114,R.diff[i0],'la lumière diffusée ici','renvoyée vers le ciel');
      // spectre restant
      const SX0=236,SX1=450,SY0=PY+22,SY1=PY+118, spx=l=>SX0+(l-380)/370*(SX1-SX0);
      let mx=0; for(let l=380;l<=750;l+=5) mx=Math.max(mx,D.sun(l)); const sk=v=>v/mx*(SY1-SY0-6);
      for(let l=380;l<750;l+=4){ const v=D.sun(l)*R.T(l,i0); x.fillStyle=L.rgba(D.rgbStr(D.pure(l)),.75); x.fillRect(spx(l),SY1-sk(v),(SX1-SX0)/370*4+.4,sk(v)); }
      x.beginPath(); for(let l=380;l<=750;l+=5){ const X=spx(l),Y=SY1-sk(D.sun(l)); l===380?x.moveTo(X,Y):x.lineTo(X,Y); } x.strokeStyle='rgba(232,238,244,.5)'; x.lineWidth=1; x.setLineDash([3,3]); x.stroke(); x.setLineDash([]);
      L.line(x,SX0,SY1,SX1,SY1,'rgba(232,238,244,.35)',1); [400,500,600,700].forEach(l=>L.txt(x,String(l),spx(l),SY1+10,'center'));
      L.txt(x,'spectre restant (pointillés : à l’entrée)',SX0,PY+16,'left',C.ink); L.txt(x,'nm',SX1,SY1+10,'right',C.muted);
      /* 5. chiffres */
      const ky=PY+148, kyv=D.airmass(Math.min(90,90-h));
      L.txt(x,'ρ(z) = ρ₀·exp(−z/H), H = k·T/(m·g) = '+fr(A.H,2)+' km  ·  masse d’air m = '+fr(R.mTot,R.mTot<10?2:1),10,ky,'left',C.ink,true);
      L.txt(x,'avec la réfraction (Kasten et Young) : '+fr(kyv,kyv<10?2:1)+'  ·  plan parallèle 1/sin h : '+(h<1?'∞':fr(1/Math.sin(h*PI/180),1)),10,ky+16,'left',C.muted);
      L.vignette(x,W,H); },V.cv);
  }
});
