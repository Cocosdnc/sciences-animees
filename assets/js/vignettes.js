/* Vignettes des cartes de l'accueil : une petite illustration par animation, qui montre ce qu'on va y voir.
   Une entrée par identifiant d'animation du catalogue. SVG 300 × 120, fond sombre transparent (le dégradé de la carte reste visible),
   sujet placé plutôt au centre et à droite : le texte « signe » de la carte est en bas à gauche.
   Couleurs : mêmes conventions que le reste du site (voir docs/CONVENTIONS.md, « Dessin »). */
window.VIGNETTES={
/* nickel : un plan d'oranges qui glisse sur un autre, flèche de glissement */
'nickel':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="ni1" cx=".35" cy=".3"><stop offset="0" stop-color="#FFD7A8"/><stop offset=".4" stop-color="#E9822B"/><stop offset="1" stop-color="#7A3E0C"/></radialGradient>
<radialGradient id="ni2" cx=".35" cy=".3"><stop offset="0" stop-color="#FFF1CC"/><stop offset=".4" stop-color="#FFC15A"/><stop offset="1" stop-color="#8A5A12"/></radialGradient></defs>
<g fill="url(#ni1)"><circle cx="96" cy="92" r="14"/><circle cx="124" cy="92" r="14"/><circle cx="152" cy="92" r="14"/><circle cx="180" cy="92" r="14"/><circle cx="208" cy="92" r="14"/><circle cx="236" cy="92" r="14"/></g>
<g fill="url(#ni2)"><circle cx="124" cy="66" r="14"/><circle cx="152" cy="66" r="14"/><circle cx="184" cy="62" r="14"/></g>
<path d="M120 36 q32 -10 64 0" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-dasharray="4 3"/>
<path d="M200 30 H244" stroke="#FFC15A" stroke-width="2"/><path d="M244 30 l-7 -4 v8 z" fill="#FFC15A"/></svg>`,
/* LED/laser : jonction p-n, électrons et trous qui se rencontrent, faisceau rouge qui sort vers la droite */
'diode-laser':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="vl1" x1="0" x2="1"><stop offset="0" stop-color="#FF3D33" stop-opacity=".95"/><stop offset="1" stop-color="#FF3D33" stop-opacity="0"/></linearGradient>
<radialGradient id="vl2"><stop offset="0" stop-color="#FF8A80"/><stop offset="1" stop-color="#FF3D33" stop-opacity="0"/></radialGradient></defs>
<rect x="60" y="34" width="62" height="44" rx="4" fill="#7E6BFF" fill-opacity=".55" stroke="#9D8FFF"/>
<rect x="122" y="34" width="12" height="44" fill="#FF3D33" fill-opacity=".6"/>
<rect x="134" y="34" width="62" height="44" rx="4" fill="#2FBF94" fill-opacity=".5" stroke="#4DDDB1"/>
<circle cx="128" cy="56" r="20" fill="url(#vl2)"/>
<g fill="#FF8A80"><circle cx="164" cy="46" r="3.4"/><circle cx="178" cy="62" r="3.4"/><circle cx="150" cy="68" r="3.4"/></g>
<g fill="none" stroke="#FFC857" stroke-width="2"><circle cx="90" cy="48" r="3.4"/><circle cx="102" cy="64" r="3.4"/><circle cx="80" cy="68" r="3.4"/></g>
<path d="M196 56 H300" stroke="url(#vl1)" stroke-width="7" stroke-linecap="round"/>
<path d="M204 56 q6 -12 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#FFD0CC" stroke-width="1.6"/></svg>`,

/* Atome et liaisons : deux nuages d'électrons qui se recouvrent, avec leurs noyaux */
'atome-et-liaisons':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="va1"><stop offset="0" stop-color="#7E6BFF" stop-opacity=".95"/><stop offset=".55" stop-color="#7E6BFF" stop-opacity=".35"/><stop offset="1" stop-color="#7E6BFF" stop-opacity="0"/></radialGradient>
<radialGradient id="va2"><stop offset="0" stop-color="#2FBF94" stop-opacity=".95"/><stop offset=".55" stop-color="#2FBF94" stop-opacity=".35"/><stop offset="1" stop-color="#2FBF94" stop-opacity="0"/></radialGradient></defs>
<circle cx="125" cy="58" r="46" fill="url(#va1)"/><circle cx="185" cy="58" r="46" fill="url(#va2)" style="mix-blend-mode:screen"/>
<ellipse cx="155" cy="58" rx="22" ry="34" fill="#FFF" fill-opacity=".10"/>
<circle cx="125" cy="58" r="3.6" fill="#fff"/><circle cx="185" cy="58" r="3.6" fill="#fff"/>
<path d="M130 58 H180" stroke="#fff" stroke-opacity=".5" stroke-dasharray="3 4"/></svg>`,

/* Vitesse de la lumière : Terre, Lune, impulsion de lumière qui voyage */
'vitesse-lumiere':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="vv1" cx=".35" cy=".3"><stop offset="0" stop-color="#8FD0FF"/><stop offset=".6" stop-color="#2E78C8"/><stop offset="1" stop-color="#0F2F5C"/></radialGradient>
<radialGradient id="vv2" cx=".35" cy=".3"><stop offset="0" stop-color="#F3F3EE"/><stop offset="1" stop-color="#7A7C80"/></radialGradient>
<linearGradient id="vv3" x1="0" x2="1"><stop offset="0" stop-color="#FF3D33" stop-opacity="0"/><stop offset="1" stop-color="#FF3D33"/></linearGradient></defs>
<circle cx="86" cy="62" r="26" fill="url(#vv1)"/><circle cx="262" cy="62" r="9" fill="url(#vv2)"/>
<path d="M114 62 H252" stroke="#fff" stroke-opacity=".3" stroke-dasharray="2 5"/>
<rect x="150" y="59" width="44" height="6" rx="3" fill="url(#vv3)"/><circle cx="196" cy="62" r="4.2" fill="#FF8A80"/>
<path d="M200 36 q0 -10 10 -10" fill="none" stroke="#fff" stroke-opacity=".0"/></svg>`,

/* Ciel et diffusion : le Soleil, un rayon blanc qui traverse l'air, du bleu dans le ciel et du rouge à l'horizon */
'ciel-et-diffusion':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="vc1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B4B9A"/><stop offset=".6" stop-color="#5AA9FF"/><stop offset="1" stop-color="#FFB16B"/></linearGradient>
<radialGradient id="vc2"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".4" stop-color="#FFD166" stop-opacity=".7"/><stop offset="1" stop-color="#FFD166" stop-opacity="0"/></radialGradient></defs>
<rect x="0" y="0" width="300" height="120" fill="url(#vc1)" fill-opacity=".55"/>
<circle cx="70" cy="96" r="38" fill="url(#vc2)"/><circle cx="70" cy="96" r="12" fill="#FFF3C4"/>
<path d="M82 92 L190 40" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
<path d="M82 92 L150 62 L170 100" stroke="#8FC4FF" stroke-width="1.6" fill="none"/><path d="M110 78 L136 36" stroke="#8FC4FF" stroke-width="1.6"/>
<g fill="#fff"><circle cx="110" cy="78" r="2.6"/><circle cx="150" cy="62" r="2.6"/><circle cx="170" cy="52" r="2.6"/></g>
<path d="M0 108 Q80 100 150 108 T300 106 V120 H0 Z" fill="#0B1118" fill-opacity=".9"/>
<g fill="#8FC4FF"><circle cx="230" cy="30" r="1.6"/><circle cx="262" cy="52" r="1.6"/><circle cx="246" cy="74" r="1.6"/></g></svg>`,

/* L'œil et les cônes : œil, cristallin, mosaïque de cônes rouges, verts, bleus (les bleus sont rares) */
'oeil-cones':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="vo1" cx=".5" cy=".5"><stop offset="0" stop-color="#1A2330"/><stop offset="1" stop-color="#0B1118"/></radialGradient></defs>
<path d="M30 60 Q150 -22 270 60 Q150 142 30 60 Z" fill="url(#vo1)" stroke="#9DB4CC" stroke-width="1.6" stroke-opacity=".7"/>
<circle cx="150" cy="60" r="27" fill="#2E4A6B" fill-opacity=".9" stroke="#8FB8FF" stroke-opacity=".7"/><circle cx="150" cy="60" r="12" fill="#06090D"/>
<circle cx="144" cy="54" r="4" fill="#fff" fill-opacity=".7"/>
<g>
<circle cx="205" cy="38" r="4.4" fill="#FF6B6B"/><circle cx="218" cy="46" r="4.4" fill="#4DDD8C"/><circle cx="231" cy="38" r="4.4" fill="#FF6B6B"/>
<circle cx="212" cy="58" r="4.4" fill="#4DDD8C"/><circle cx="225" cy="66" r="4.4" fill="#FF6B6B"/><circle cx="238" cy="58" r="4.4" fill="#4DDD8C"/>
<circle cx="205" cy="78" r="4.4" fill="#4DDD8C"/><circle cx="218" cy="86" r="4.4" fill="#5C7CFF"/><circle cx="231" cy="78" r="4.4" fill="#FF6B6B"/>
</g></svg>`,

/* Toucher des atomes : deux nuages qui se repoussent juste avant de se toucher */
'toucher-atomes':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="vt1"><stop offset="0" stop-color="#FF8A80" stop-opacity=".9"/><stop offset=".6" stop-color="#FF3D33" stop-opacity=".35"/><stop offset="1" stop-color="#FF3D33" stop-opacity="0"/></radialGradient></defs>
<circle cx="116" cy="60" r="40" fill="url(#vt1)"/><circle cx="184" cy="60" r="40" fill="url(#vt1)"/>
<circle cx="116" cy="60" r="3.4" fill="#fff"/><circle cx="184" cy="60" r="3.4" fill="#fff"/>
<g stroke="#FFC857" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M140 60 H126"/><path d="M126 54 l-6 6 l6 6"/><path d="M160 60 H174"/><path d="M174 54 l6 6 l-6 6"/></g>
<path d="M116 108 H184" stroke="#fff" stroke-opacity=".5"/><path d="M116 103 v10 M184 103 v10" stroke="#fff" stroke-opacity=".5"/></svg>`,

/* Alliage : réseau d'atomes de deux tailles, un atome étranger qui déforme le réseau */
'alliage':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="vg1" cx=".35" cy=".3"><stop offset="0" stop-color="#E8EEF4"/><stop offset="1" stop-color="#6D7F94"/></radialGradient>
<radialGradient id="vg2" cx=".35" cy=".3"><stop offset="0" stop-color="#FFD9A0"/><stop offset="1" stop-color="#D2822E"/></radialGradient></defs>
<g fill="url(#vg1)">
<circle cx="110" cy="26" r="11"/><circle cx="140" cy="26" r="11"/><circle cx="170" cy="26" r="11"/><circle cx="200" cy="26" r="11"/>
<circle cx="110" cy="58" r="11"/><circle cx="140" cy="58" r="11"/><circle cx="200" cy="58" r="11"/><circle cx="230" cy="58" r="11"/>
<circle cx="125" cy="92" r="11"/><circle cx="155" cy="92" r="11"/><circle cx="185" cy="92" r="11"/><circle cx="215" cy="92" r="11"/>
<circle cx="230" cy="26" r="11"/><circle cx="95" cy="92" r="11"/></g>
<circle cx="172" cy="58" r="15" fill="url(#vg2)" stroke="#FFD9A0" stroke-opacity=".6"/>
<g fill="none" stroke="#FFC857" stroke-opacity=".6" stroke-width="1.4"><path d="M156 42 l-6 -8"/><path d="M190 76 l6 8"/></g></svg>`,
/* nombres quantiques : une orbitale p (lobes rouge et bleu) et la plaque de Stern et Gerlach avec ses deux taches */
'nombres-quantiques':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="nq1"><stop offset="0" stop-color="#FF8A80"/><stop offset="1" stop-color="#FF3D33" stop-opacity=".15"/></radialGradient>
<radialGradient id="nq2"><stop offset="0" stop-color="#6FB6FF"/><stop offset="1" stop-color="#5AA9FF" stop-opacity=".15"/></radialGradient></defs>
<ellipse cx="140" cy="36" rx="17" ry="25" fill="url(#nq1)" stroke="#FF8A80"/>
<ellipse cx="140" cy="84" rx="17" ry="25" fill="url(#nq2)" stroke="#6FB6FF"/>
<circle cx="140" cy="60" r="3" fill="#fff"/>
<path d="M172 60 H236" stroke="#9AA6B2" stroke-width="1.4" stroke-dasharray="3 3"/>
<path d="M200 60 L236 30 M200 60 L236 90" stroke="#E3B341" stroke-opacity=".6" stroke-width="1.2" fill="none"/>
<rect x="240" y="14" width="7" height="92" rx="2" fill="#6E7883"/>
<circle cx="244" cy="30" r="5" fill="#E8EEF4"/><circle cx="244" cy="90" r="5" fill="#E8EEF4"/>
<g fill="#E8EEF4" fill-opacity=".7"><circle cx="262" cy="28" r="1.6"/><circle cx="268" cy="32" r="1.6"/><circle cx="264" cy="88" r="1.6"/><circle cx="270" cy="92" r="1.6"/></g></svg>`,
/* composants électroniques : résistance à anneaux, bobine de cuivre, condensateur, en relief */
'composants-electroniques':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="cpr" x2="0" y2="1"><stop offset="0" stop-color="#2F5F80"/><stop offset=".3" stop-color="#A9D6F2"/><stop offset="1" stop-color="#1F445E"/></linearGradient>
<linearGradient id="cpc"><stop offset="0" stop-color="#14233F"/><stop offset=".35" stop-color="#5674B0"/><stop offset="1" stop-color="#101B32"/></linearGradient>
<linearGradient id="cpf" x2="0" y2="1"><stop offset="0" stop-color="#6B757F"/><stop offset=".35" stop-color="#D5DCE2"/><stop offset="1" stop-color="#4B545D"/></linearGradient>
<radialGradient id="cp1"><stop offset="0" stop-color="#FF8A80"/><stop offset="1" stop-color="#FF3D33" stop-opacity="0"/></radialGradient></defs>
<path d="M0 48H300" stroke="#AEB6BE" stroke-width="3"/>
<path d="M36 34q0-6 8-6h8q5 0 7 4h24q2-4 7-4h8q8 0 8 6v28q0 6-8 6h-8q-5 0-7-4H59q-2 4-7 4h-8q-8 0-8-6z" fill="url(#cpr)"/>
<path d="M47 28v40" stroke="#F2D22E" stroke-width="5"/><path d="M63 32v32" stroke="#8A4FC0" stroke-width="5"/><path d="M71 32v32M79 32v32" stroke="#15171A" stroke-width="4"/><path d="M95 28v40" stroke="#7A4420" stroke-width="5"/>
<path d="M128 14C150-6 194-6 216 14M128 82C150 102 194 102 216 82" stroke="#5AA9FF" stroke-width="1.6" fill="none" stroke-opacity=".8"/>
<rect x="130" y="34" width="84" height="28" rx="4" fill="url(#cpf)"/>
<g fill="none" stroke="#D98850" stroke-width="4"><ellipse cx="142" cy="48" rx="5" ry="23"/><ellipse cx="152" cy="48" rx="5" ry="23"/><ellipse cx="162" cy="48" rx="5" ry="23"/><ellipse cx="172" cy="48" rx="5" ry="23"/><ellipse cx="182" cy="48" rx="5" ry="23"/><ellipse cx="192" cy="48" rx="5" ry="23"/><ellipse cx="202" cy="48" rx="5" ry="23"/></g>
<path d="M240 24v52q0 8 19 8t19-8V24z" fill="url(#cpc)"/><ellipse cx="259" cy="24" rx="19" ry="7" fill="#C4CCD4"/><path d="M247 21l24 6M271 21l-24 6" stroke="#59626B" stroke-width="1.4"/><path d="M264 31v52" stroke="#C9D3DE" stroke-width="8"/>
<g fill="#FF4A40"><circle cx="18" cy="48" r="12" fill="url(#cp1)"/><circle cx="18" cy="48" r="3.4"/><circle cx="122" cy="48" r="12" fill="url(#cp1)"/><circle cx="122" cy="48" r="3.4"/><circle cx="228" cy="48" r="12" fill="url(#cp1)"/><circle cx="228" cy="48" r="3.4"/></g></svg>`,
/* puissance réseaux : compteur, câble chaud, énergie qui va (or) et revient (bleu), lame de scie */
'puissance-reseaux':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect x="70" y="26" width="52" height="66" rx="6" fill="#E4E8EC"/><rect x="78" y="34" width="36" height="18" rx="3" fill="#1B232B"/><ellipse cx="96" cy="72" rx="17" ry="5" fill="#8A97A5"/><circle cx="108" cy="74" r="3" fill="#E0402F"/><path d="M122 80H222" stroke="#FF5A1F" stroke-opacity=".3" stroke-width="16"/><path d="M122 80H222" stroke="#D98850" stroke-width="6"/><path d="M134 46h54" stroke="#FFC24D" stroke-width="4"/><path d="M200 46l-14-8v16z" fill="#FFC24D"/><path d="M144 62h54" stroke="#6DB4FF" stroke-width="4"/><path d="M132 62l14-8v16z" fill="#6DB4FF"/><circle cx="248" cy="66" r="27" fill="#D5DCE3" stroke="#D5DCE3" stroke-width="7" stroke-dasharray="6 6"/><circle cx="248" cy="66" r="5" fill="#56616C"/></svg>`,
/* nickel dans les alliages : aube de réacteur incandescente, et atomes dont certains sont du nickel (vert) */
'nickel-alliages':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="nab" x2="1" y2="1"><stop offset="0" stop-color="#FFD08A"/><stop offset=".5" stop-color="#FF7A2E"/><stop offset="1" stop-color="#B53A14"/></linearGradient>
<radialGradient id="nag" cx=".35" cy=".3"><stop offset="0" stop-color="#F2F6F9"/><stop offset=".5" stop-color="#A9B4BF"/><stop offset="1" stop-color="#4B5661"/></radialGradient>
<radialGradient id="nan" cx=".35" cy=".3"><stop offset="0" stop-color="#D6FFE8"/><stop offset=".5" stop-color="#4FD08A"/><stop offset="1" stop-color="#1C6B41"/></radialGradient>
<radialGradient id="nah"><stop offset="0" stop-color="#FF7A2E" stop-opacity=".5"/><stop offset="1" stop-color="#FF7A2E" stop-opacity="0"/></radialGradient></defs>
<circle cx="120" cy="56" r="58" fill="url(#nah)"/><path d="M104 100C96 70 100 34 118 10C138 22 144 66 138 100z" fill="url(#nab)"/><rect x="92" y="98" width="58" height="14" rx="3" fill="#5A6672"/>
<g fill="url(#nag)"><circle cx="196" cy="34" r="12"/><circle cx="244" cy="34" r="12"/><circle cx="268" cy="34" r="12"/><circle cx="208" cy="55" r="12"/><circle cx="232" cy="55" r="12"/><circle cx="196" cy="76" r="12"/><circle cx="220" cy="76" r="12"/><circle cx="268" cy="76" r="12"/><circle cx="232" cy="97" r="12"/><circle cx="256" cy="97" r="12"/></g>
<g fill="url(#nan)"><circle cx="220" cy="34" r="12"/><circle cx="256" cy="55" r="12"/><circle cx="244" cy="76" r="12"/><circle cx="208" cy="97" r="12"/></g></svg>`,
/* nickel calédonien : plaque qui plonge, nappe verte posée sur le continent, terre rouge et pluie */
'nickel-caledonien':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="nca" x2="0" y2="1"><stop offset="0" stop-color="#7A3420"/><stop offset="1" stop-color="#2A120C"/></linearGradient></defs>
<rect y="62" width="300" height="58" fill="url(#nca)"/><rect y="46" width="300" height="26" fill="#2F7FD0" fill-opacity=".35"/>
<path d="M0 62H120C170 62 200 82 240 120H196C168 96 146 88 110 88H0z" fill="#566A3C"/><path d="M0 58H122C146 58 162 63 178 71L168 80C152 72 140 70 118 70H0z" fill="#C9A46B"/>
<path d="M84 58C96 40 112 24 130 28C146 32 152 44 176 54C210 62 250 62 300 62V92H226C200 78 176 62 140 58z" fill="#7FA04A"/>
<path d="M92 47C102 34 114 24 130 26C142 29 148 37 158 44L154 47C144 40 138 34 128 33C116 33 106 42 98 52z" fill="#B5472A"/>
<path d="M170 56C210 62 250 61 300 61V66H226C204 66 186 62 170 56z" fill="#4C5763"/><path d="M246 61l14-26l14 26z" fill="#5B4A44"/><circle cx="260" cy="32" r="6" fill="#FF7A2E" fill-opacity=".7"/>
<g stroke="#8FC4FF" stroke-width="1.6" stroke-linecap="round"><path d="M108 6l-3 9M124 4l-3 9M140 7l-3 9M152 14l-3 9"/></g></svg>`,
/* liaisons : du partage d'électrons (à gauche) à deux nuages qui penchent ensemble (à droite) */
'liaisons':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="lia"><stop offset="0" stop-color="#FF9E96" stop-opacity=".9"/><stop offset="1" stop-color="#FF9E96" stop-opacity="0"/></radialGradient>
<linearGradient id="lib"><stop offset="0" stop-color="#6FB6FF"/><stop offset=".5" stop-color="#8FA6BC" stop-opacity=".5"/><stop offset="1" stop-color="#FF6A5A"/></linearGradient></defs>
<ellipse cx="92" cy="52" rx="62" ry="40" fill="url(#lia)"/><circle cx="70" cy="52" r="5" fill="#fff"/><circle cx="114" cy="52" r="5" fill="#fff"/>
<circle cx="198" cy="52" r="27" fill="url(#lib)" fill-opacity=".75"/><circle cx="260" cy="52" r="27" fill="url(#lib)" fill-opacity=".75"/><circle cx="195" cy="52" r="3.5" fill="#fff"/><circle cx="257" cy="52" r="3.5" fill="#fff"/>
<path d="M226 52h7" stroke="#FFC24D" stroke-width="3" stroke-dasharray="2 2"/>
<path d="M66 102H270" stroke="#9AA6B2" stroke-opacity=".4"/><rect x="66" y="98" width="110" height="8" rx="2" fill="#FF6A5A"/><rect x="186" y="98" width="22" height="8" rx="2" fill="#6FB6FF"/></svg>`,
/* détente : gaz serré et rapide à gauche du bouchon, écarté et lent à droite */
'detente-gaz':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect x="54" y="12" width="222" height="80" rx="8" fill="#9FC4DD" fill-opacity=".08" stroke="#C7D3DE" stroke-opacity=".6"/><rect x="132" y="12" width="20" height="80" fill="#8C8578" fill-opacity=".7"/><circle cx="65" cy="24" r="5" fill="#FF8A4A"/><circle cx="78" cy="25" r="5" fill="#FF8A4A"/><circle cx="86" cy="22" r="5" fill="#FF8A4A"/><circle cx="100" cy="26" r="5" fill="#FFB07A"/><circle cx="108" cy="23" r="5" fill="#E8D9CC"/><circle cx="123" cy="24" r="5" fill="#FFB07A"/><circle cx="65" cy="35" r="5" fill="#FFB07A"/><circle cx="76" cy="35" r="5" fill="#E8D9CC"/><circle cx="88" cy="37" r="5" fill="#FF8A4A"/><circle cx="98" cy="37" r="5" fill="#FFB07A"/><circle cx="110" cy="35" r="5" fill="#E8D9CC"/><circle cx="121" cy="38" r="5" fill="#E8D9CC"/><circle cx="65" cy="49" r="5" fill="#FF8A4A"/><circle cx="78" cy="50" r="5" fill="#FF8A4A"/><circle cx="90" cy="50" r="5" fill="#FF8A4A"/><circle cx="99" cy="52" r="5" fill="#E8D9CC"/><circle cx="110" cy="52" r="5" fill="#FF8A4A"/><circle cx="122" cy="51" r="5" fill="#E8D9CC"/><circle cx="66" cy="64" r="5" fill="#FFB07A"/><circle cx="76" cy="62" r="5" fill="#FFB07A"/><circle cx="88" cy="61" r="5" fill="#FF8A4A"/><circle cx="97" cy="64" r="5" fill="#E8D9CC"/><circle cx="110" cy="65" r="5" fill="#E8D9CC"/><circle cx="122" cy="63" r="5" fill="#FF8A4A"/><circle cx="65" cy="74" r="5" fill="#FFB07A"/><circle cx="76" cy="77" r="5" fill="#FFB07A"/><circle cx="87" cy="76" r="5" fill="#FFB07A"/><circle cx="101" cy="76" r="5" fill="#E8D9CC"/><circle cx="112" cy="75" r="5" fill="#FFB07A"/><circle cx="119" cy="74" r="5" fill="#E8D9CC"/><circle cx="163" cy="23" r="5" fill="#BFD3E6"/><circle cx="191" cy="22" r="5" fill="#4AA0FF"/><circle cx="209" cy="21" r="5" fill="#7FBCFF"/><circle cx="233" cy="19" r="5" fill="#4AA0FF"/><circle cx="253" cy="20" r="5" fill="#7FBCFF"/><circle cx="171" cy="47" r="5" fill="#7FBCFF"/><circle cx="182" cy="42" r="5" fill="#7FBCFF"/><circle cx="209" cy="39" r="5" fill="#BFD3E6"/><circle cx="232" cy="46" r="5" fill="#BFD3E6"/><circle cx="249" cy="41" r="5" fill="#BFD3E6"/><circle cx="163" cy="62" r="5" fill="#7FBCFF"/><circle cx="184" cy="59" r="5" fill="#7FBCFF"/><circle cx="213" cy="57" r="5" fill="#7FBCFF"/><circle cx="235" cy="55" r="5" fill="#7FBCFF"/><circle cx="248" cy="62" r="5" fill="#4AA0FF"/><circle cx="165" cy="78" r="5" fill="#7FBCFF"/></svg>`,
/* nombre i : la flèche fait un quart de tour */
'nombre-i':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<path d="M84 96H262M172 112V8" stroke="#93A1B0" stroke-width="1.5"/><path d="M246 96A74 74 0 0 0 172 22" fill="none" stroke="#E3B341" stroke-width="2" stroke-dasharray="5 4"/><path d="M172 96H240" stroke="#E3B341" stroke-width="4"/><path d="M248 96l-13-7v14z" fill="#E3B341"/><path d="M172 96V30" stroke="#6FB6FF" stroke-width="4"/><path d="M172 20l-7 13h14z" fill="#6FB6FF"/><text x="250" y="86" fill="#E3B341" font-size="17" font-family="sans-serif">1</text><text x="154" y="26" fill="#6FB6FF" font-size="21" font-family="sans-serif">i</text></svg>`,
/* intégrale : des bandes sous la courbe */
'integrale':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect x="110" y="97.8" width="16" height="0.2" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="127" y="95.8" width="16" height="2.2" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="144" y="92.0" width="16" height="6.0" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="161" y="86.2" width="16" height="11.8" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="178" y="78.5" width="16" height="19.5" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="195" y="68.9" width="16" height="29.1" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="212" y="57.3" width="16" height="40.7" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="229" y="43.8" width="16" height="54.2" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><rect x="246" y="28.4" width="16" height="69.6" fill="#E3B341" fill-opacity=".45" stroke="#E3B341"/><path d="M100 98H276M110 106V10" stroke="#93A1B0" stroke-width="1.5"/><path d="M110 98Q186.500 98 263 20" fill="none" stroke="#fff" stroke-width="2.5"/></svg>`,
/* panneau solaire : photons, panneau, électron libéré */
'panneau-solaire':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<circle cx="262" cy="22" r="13" fill="#FFE08A"/><circle cx="262" cy="22" r="22" fill="#FFD27A" fill-opacity=".25"/><path d="M244 32l-24 14M250 38l-34 36M236 26l-60 30" stroke="#FFE08A" stroke-width="2" stroke-dasharray="7 5"/><path d="M150 52h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M176 52h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M202 52h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M228 52h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M254 52h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M140 68h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M166 68h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M192 68h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M218 68h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M244 68h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M130 84h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M156 84h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M182 84h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M208 84h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M234 84h23l-9 14h-23z" fill="#1D3F86" stroke="#C9CED4" stroke-width=".8"/><path d="M116 100h130" stroke="#C9CED4" stroke-width="3"/><circle cx="196" cy="76" r="5" fill="#FF4A40"/><circle cx="196" cy="76" r="11" fill="#FF3D33" fill-opacity=".3"/><circle cx="178" cy="76" r="5" fill="none" stroke="#FFB547" stroke-width="2"/></svg>`,
/* plantes : palétuvier sur ses échasses, CO₂ pris, feuilles enfouies */
'plantes-co2':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<rect x="0" y="84" width="300" height="36" fill="#3A322B"/><rect x="0" y="76" width="300" height="10" fill="#3E8FC4" fill-opacity=".5"/><path d="M200 60V38M200 58Q184 62 180 86M200 58Q192 66 191 86M200 58Q208 66 209 86M200 58Q216 62 220 86" stroke="#8A4F35" stroke-width="3.5" fill="none"/><circle cx="184" cy="34" r="15" fill="#2E8B4A"/><circle cx="216" cy="34" r="15" fill="#2E8B4A"/><circle cx="200" cy="24" r="18" fill="#46A85C"/><circle cx="119" cy="30" r="6" fill="#E5605A"/><circle cx="137" cy="30" r="6" fill="#E5605A"/><circle cx="128" cy="30" r="7" fill="#7E8A96"/><circle cx="253" cy="22" r="6" fill="#E5605A"/><circle cx="271" cy="22" r="6" fill="#E5605A"/><circle cx="262" cy="22" r="7" fill="#7E8A96"/><path d="M142 30h18M248 24h-12" stroke="#E8EEF4" stroke-width="2"/><g fill="#C79A4A"><ellipse cx="150" cy="99" rx="9" ry="3.5"/><ellipse cx="190" cy="106" rx="9" ry="3.5"/><ellipse cx="232" cy="98" rx="9" ry="3.5"/><ellipse cx="262" cy="108" rx="9" ry="3.5"/></g></svg>`,
/* réactions : l'escalier d'énergie, monte puis descend plus bas */
'energie-reactions-chimiques':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<path d="M96 62H280" stroke="#5A6B7B" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M100 62h14V46h16V30h16V16h22" fill="none" stroke="#FF8A80" stroke-width="3.5"/><path d="M168 16h8v24h20v24h20v22h20v20h24" fill="none" stroke="#3FD4A8" stroke-width="3.5"/><path d="M272 62v36" stroke="#E3B341" stroke-width="3.5"/><path d="M272 107l-7-12h14z" fill="#E3B341"/><circle cx="168" cy="16" r="6" fill="#fff"/></svg>`,
/* fusion : deux noyaux, hélium et neutron */
'fusion-nucleaire':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<circle cx="104" cy="36" r="10" fill="#F0785A"/><circle cx="108" cy="54" r="10" fill="#9FB2C8"/><circle cx="100" cy="86" r="10" fill="#9FB2C8"/><circle cx="116" cy="82" r="10" fill="#9FB2C8"/><circle cx="108" cy="98" r="10" fill="#F0785A"/><path d="M128 46l22 10M130 88l20-14" stroke="#fff" stroke-width="2.5"/><circle cx="176" cy="65" r="34" fill="#FFD27A" fill-opacity=".25"/><circle cx="176" cy="65" r="18" fill="#FFD27A" fill-opacity=".35"/><circle cx="168" cy="57" r="10" fill="#F0785A"/><circle cx="184" cy="73" r="10" fill="#F0785A"/><circle cx="184" cy="57" r="10" fill="#9FB2C8"/><circle cx="168" cy="73" r="10" fill="#9FB2C8"/><path d="M208 52l34-20" stroke="#9FB2C8" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="256" cy="24" r="10" fill="#9FB2C8"/></svg>`,
/* fréquence : l'aimant qui tourne, et l'onde qui se resserre */
'frequence-reseau':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<circle cx="102" cy="60" r="38" fill="none" stroke="#56616C" stroke-width="9"/><path d="M102 60L122 36" stroke="#E0544A" stroke-width="16"/><path d="M102 60L82 84" stroke="#4A86D9" stroke-width="16"/><path d="M62 28a52 52 0 0 1 48-20" fill="none" stroke="#FFD27A" stroke-width="3.5"/><path d="M118 8l-12-7v14z" fill="#FFD27A"/><path d="M150.0 60.0L151.6 55.8L153.2 51.7L154.9 47.7L156.5 44.0L158.1 40.9L159.8 38.4L161.4 36.7L163.0 36.0L164.6 36.4L166.2 37.8L167.9 40.4L169.5 44.0L171.1 48.6L172.8 53.8L174.4 59.5L176.0 65.4L177.6 71.0L179.2 76.0L180.9 80.1L182.5 82.8L184.1 84.0L185.8 83.4L187.4 81.0L189.0 76.9L190.6 71.3L192.2 64.7L193.9 57.6L195.5 50.6L197.1 44.4L198.8 39.5L200.4 36.6L202.0 36.1L203.6 38.0L205.2 42.4L206.9 48.7L208.5 56.4L210.1 64.6L211.8 72.4L213.4 78.8L215.0 82.8L216.6 84.0L218.2 81.9L219.9 76.9L221.5 69.4L223.1 60.5L224.8 51.4L226.4 43.5L228.0 38.0L229.6 36.0L231.2 37.8L232.9 43.3L234.5 51.7L236.1 61.6L237.8 71.4L239.4 79.1L241.0 83.5L242.6 83.4L244.2 78.8L245.9 70.5L247.5 60.0L249.1 49.4L250.8 40.9L252.4 36.4L254.0 37.0L255.6 42.7L257.2 52.4L258.9 63.9L260.5 74.6L262.1 81.9L263.8 83.9L265.4 80.0L267.0 71.0L268.6 59.1L270.2 47.3L271.9 38.8L273.5 36.0L275.1 39.8L276.8 49.3L278.4 61.9L280.0 74.1" fill="none" stroke="#3FD4A8" stroke-width="3.5"/></svg>`,
/* cicatrisation : vaisseau percé, plaquettes en bouchon */
'corps-cicatrisation':`<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<path d="M60 14H300M60 88H164M210 88H300" stroke="#E39A95" stroke-width="9"/><path d="M60 104H160M214 104H300M60 112H156M218 112H300" stroke="#F1E8DC" stroke-opacity=".6" stroke-width="2.5"/><ellipse cx="112" cy="38" rx="13" ry="9" fill="#C8383A"/><ellipse cx="112" cy="38" rx="6" ry="4" fill="#9E2A2E"/><ellipse cx="150" cy="54" rx="13" ry="9" fill="#C8383A"/><ellipse cx="150" cy="54" rx="6" ry="4" fill="#9E2A2E"/><ellipse cx="196" cy="36" rx="13" ry="9" fill="#C8383A"/><ellipse cx="196" cy="36" rx="6" ry="4" fill="#9E2A2E"/><ellipse cx="240" cy="56" rx="13" ry="9" fill="#C8383A"/><ellipse cx="240" cy="56" rx="6" ry="4" fill="#9E2A2E"/><ellipse cx="272" cy="32" rx="13" ry="9" fill="#C8383A"/><ellipse cx="272" cy="32" rx="6" ry="4" fill="#9E2A2E"/><circle cx="172" cy="84" r="6.5" fill="#FFC45A"/><circle cx="186" cy="86" r="6.5" fill="#FFC45A"/><circle cx="200" cy="84" r="6.5" fill="#FFC45A"/><circle cx="179" cy="74" r="6.5" fill="#FFC45A"/><circle cx="193" cy="73" r="6.5" fill="#FFC45A"/><circle cx="186" cy="95" r="6.5" fill="#FFC45A"/><circle cx="173" cy="96" r="6.5" fill="#FFC45A"/><circle cx="200" cy="96" r="6.5" fill="#FFC45A"/><path d="M164 78L208 92M166 94L206 74M178 68L196 100" stroke="#E8F5EC" stroke-width="1.8"/></svg>`
};
