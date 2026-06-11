/* ============================================================
   Chapitre 2 — Arbres binaires & ABR
   (Cours 7, TD 7, Exercices de révisions, TP ABR en C)
   ============================================================ */
(function(){
const N = (x,y,t)=>`<circle cx="${x}" cy="${y}" r="16" fill="rgba(108,123,255,.16)" stroke="#7c8cff" stroke-width="1.6"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">${t}</text>`;
const L = (x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b96b8" stroke-width="1.5"/>`;

/* Arbre des exercices de révisions : E( F( T(G,–), S ), A( V(I,J), U ) ) */
const T_REV = `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">
${L(210,46,110,90)}${L(210,46,310,90)}${L(110,106,60,150)}${L(110,106,160,150)}${L(60,166,35,210)}${L(310,106,260,150)}${L(310,106,360,150)}${L(260,166,225,210)}${L(260,166,295,210)}
${N(210,30,"E")}${N(110,90,"F")}${N(310,90,"A")}${N(60,150,"T")}${N(160,150,"S")}${N(260,150,"V")}${N(360,150,"U")}${N(35,210,"G")}${N(225,210,"I")}${N(295,210,"J")}</svg>
<p style="font-size:.85rem;color:var(--txt3)">L'arbre des exercices de révisions : racine E ; F (fils gauche : T puis G à gauche ; fils droit S) ; A (fils gauche V qui a I et J ; fils droit U).</p>`;

/* Arbre du cours 7 : A( B( D, E(H,I) ), C( F, G ) ) */
const T_C7 = `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">
${L(210,46,110,90)}${L(210,46,310,90)}${L(110,106,60,150)}${L(110,106,160,150)}${L(160,166,125,210)}${L(160,166,195,210)}${L(310,106,260,150)}${L(310,106,360,150)}
${N(210,30,"A")}${N(110,90,"B")}${N(310,90,"C")}${N(60,150,"D")}${N(160,150,"E")}${N(260,150,"F")}${N(360,150,"G")}${N(125,210,"H")}${N(195,210,"I")}</svg>`;

/* Arbre du TD 7 : 1( 2( 4(8,9), 5(10,–) ), 3(6,7) ) */
const T_TD7 = `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">
${L(210,46,110,90)}${L(210,46,310,90)}${L(110,106,60,150)}${L(110,106,160,150)}${L(60,166,28,210)}${L(60,166,95,210)}${L(160,166,132,210)}${L(310,106,260,150)}${L(310,106,360,150)}
${N(210,30,"1")}${N(110,90,"2")}${N(310,90,"3")}${N(60,150,"4")}${N(160,150,"5")}${N(260,150,"6")}${N(360,150,"7")}${N(28,210,"8")}${N(95,210,"9")}${N(132,210,"10")}</svg>
<p style="font-size:.85rem;color:var(--txt3)">Arbre du TD 7 : 1 a pour fils 2 et 3 ; 2 a pour fils 4 et 5 ; 4 a pour fils 8 et 9 ; 5 a un fils gauche 10 ; 3 a pour fils 6 et 7.</p>`;

/* Arbre du TP : 4( 2(1,3), 6(–,7) ), puis insertion de 5 → fils gauche de 6 */
const T_TP = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
${L(180,46,100,90)}${L(180,46,260,90)}${L(100,106,60,150)}${L(100,106,140,150)}${L(260,106,320,150)}
${N(180,30,"4")}${N(100,90,"2")}${N(260,90,"6")}${N(60,150,"1")}${N(140,150,"3")}${N(320,150,"7")}</svg>
<p style="font-size:.85rem;color:var(--txt3)">L'arbre construit par <code>creer_arbre()</code> du TP : 4 (racine), 2 (fils gauche : 1, 3), 6 (fils droit, avec un seul fils droit 7).</p>`;

const T_TP5 = `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
${L(180,46,100,90)}${L(180,46,260,90)}${L(100,106,60,150)}${L(100,106,140,150)}${L(260,106,210,150)}${L(260,106,320,150)}
${N(180,30,"4")}${N(100,90,"2")}${N(260,90,"6")}${N(60,150,"1")}${N(140,150,"3")}${N(210,150,"5")}${N(320,150,"7")}</svg>`;

/* Les 3 arbres du test ABR (révisions) */
const T_ABR3 = `<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg">
${L(75,42,40,85)}${L(75,42,110,85)}${L(40,99,18,140)}${L(110,99,85,140)}${L(110,99,135,140)}
${N(75,28,"3")}${N(40,85,"2")}${N(110,85,"7")}${N(18,140,"4")}${N(85,140,"1")}${N(135,140,"8")}
<text x="75" y="175" text-anchor="middle" font-size="12" fill="#8b96b8">Arbre 1</text>
${L(230,42,195,85)}${L(230,42,265,85)}${L(195,99,173,140)}${L(265,99,243,140)}${L(265,99,290,140)}
${N(230,28,"3")}${N(195,85,"2")}${N(265,85,"1")}${N(173,140,"0")}${N(243,140,"0")}${N(290,140,"6")}
<text x="230" y="175" text-anchor="middle" font-size="12" fill="#8b96b8">Arbre 2</text>
${L(385,42,350,85)}${L(385,42,420,85)}${L(350,99,328,140)}${L(420,99,398,140)}${L(420,99,445,140)}
${N(385,28,"3")}${N(350,85,"2")}${N(420,85,"7")}${N(328,140,"0")}${N(398,140,"5")}${N(445,140,"8")}
<text x="385" y="175" text-anchor="middle" font-size="12" fill="#8b96b8">Arbre 3</text></svg>`;

const Q = [

{id:"A01", topic:"Vocabulaire & propriétés", type:"qcm", diff:1,
q:`Dans un arbre enraciné, la <b>racine</b> est :`,
opts:[`Le seul nœud sans père`,`Le seul nœud sans fils`,`Le nœud de plus grand degré`,`N'importe quel nœud de profondeur 1`],
ans:0,
exp:`<div class="why">Cours 7 : « Racine : le seul nœud <b>sans père</b> ». À l'inverse, les nœuds sans fils sont les <b>feuilles</b>.</div>
<div class="trap-note">Inverser racine/feuille dans une définition est une erreur d'inattention qui coûte des points faciles.</div>`},

{id:"A02", topic:"Vocabulaire & propriétés", type:"fill", diff:1,
q:`${T_REV}<br>Quelle est la <b>taille</b> de cet arbre ?`,
accept:["10","dix"], placeholder:"un nombre", ans:"10",
exp:`<div class="why">La taille = nombre total de nœuds : E, F, A, T, S, V, U, G, I, J → <b>10</b>.</div>
<div class="trap-note">Taille = nœuds (pas les arêtes, pas les feuilles). Comptez-les un par un sur la figure.</div>`},

{id:"A03", topic:"Vocabulaire & propriétés", type:"fill", diff:2,
q:`${T_REV}<br>Quelle est la <b>hauteur</b> de cet arbre (convention du cours : profondeur de la racine = 0) ?`,
accept:["3","trois"], placeholder:"un nombre", ans:"3",
exp:`<div class="why">Hauteur = profondeur maximale d'un nœud. Niveaux : E (0) ; F, A (1) ; T, S, V, U (2) ; G, I, J (3) → hauteur <b>3</b>.</div>
<div class="trap-note">Avec la convention du cours on compte les <b>arêtes</b> du plus long chemin. (Attention : la fonction <code>hauteur()</code> du TP, elle, compterait les nœuds → 4. Précisez toujours la convention utilisée !)</div>`},

{id:"A04", topic:"Vocabulaire & propriétés", type:"fill", diff:1,
q:`${T_REV}<br>Combien cet arbre possède-t-il de <b>feuilles</b> ?`,
accept:["5","cinq"], placeholder:"un nombre", ans:"5",
exp:`<div class="why">Feuille = nœud sans fils : <b>G, S, I, J, U</b> → 5 feuilles.</div>
<ul><li>T n'est pas une feuille : il a un fils gauche (G). V non plus (fils I et J).</li></ul>`},

{id:"A05", topic:"Vocabulaire & propriétés", type:"qcm", diff:2,
q:`${T_REV}<br>Quel est le <b>père</b> du nœud T, et un <b>frère</b> du nœud U ?`,
opts:[`Père de T : F — frère de U : V`,`Père de T : E — frère de U : J`,`Père de T : G — frère de U : V`,`Père de T : F — frère de U : S`],
ans:0,
exp:`<div class="why">T est un fils de <b>F</b>. U est fils de A, dont l'autre fils est <b>V</b> → V est le frère de U.</div>
<ul><li>G est le <i>fils</i> de T, pas son père (sens descendant !).</li><li>S est fils de F : c'est le frère de T, pas de U.</li></ul>`},

{id:"A06", topic:"Vocabulaire & propriétés", type:"qcm", diff:1,
q:`Une <b>feuille</b> est un nœud…`,
opts:[`Sans fils`,`Sans père`,`De degré 1`,`De profondeur maximale uniquement`],
ans:0,
exp:`<div class="why">« Une feuille est un nœud <b>sans fils</b> » (cours 7). Un nœud qui n'est pas une feuille est un nœud <b>interne</b>.</div>
<ul><li>Une feuille peut être à n'importe quelle profondeur (ex. S est une feuille à profondeur 2 alors que la hauteur est 3).</li></ul>`},

{id:"A07", topic:"Vocabulaire & propriétés", type:"qcm", diff:2,
q:`D'après le cours 7, le <b>degré d'un arbre</b> (ou arité) est :`,
opts:[`Le plus grand degré de ses nœuds (un arbre de degré n est dit n-aire)`,`Le nombre de ses feuilles`,`Le degré de sa racine`,`Sa hauteur plus 1`],
ans:0,
exp:`<div class="why">« Degré d'un arbre (ou arité) : <b>plus grand degré des nœuds</b> de l'arbre ». Exemple du cours : un nœud de degré 3 → arbre 3-aire.</div>
<ul><li>Le degré d'un <i>nœud</i> = son nombre de fils ; celui de l'arbre = le max sur tous les nœuds, pas seulement la racine.</li></ul>`},

{id:"A08", topic:"Vocabulaire & propriétés", type:"qcm", diff:1,
q:`Quelle est la <b>profondeur de la racine</b> d'un arbre ?`,
opts:["0","1","Sa hauteur","Indéfinie"],
ans:0,
exp:`<div class="why">« La profondeur de la racine est <b>nulle</b> » (cours 7). La profondeur d'un nœud = longueur du chemin racine→nœud, et ce chemin est vide pour la racine.</div>`},

{id:"A09", topic:"Vocabulaire & propriétés", type:"fill", diff:2,
q:`${T_REV}<br>On considère l'algorithme des révisions :
<pre>Algorithme Mystere(T, x)
  si x = T.racine alors retourner 0
  sinon retourner 1 + Mystere(T, x.pere)</pre>
Que retourne l'appel <code>Mystere(arbre, 'V')</code> ?`,
accept:["2","deux"], placeholder:"un nombre", ans:"2",
exp:`<div class="why">On remonte de V vers la racine : V → A (1) → E (2, racine atteinte). <code>Mystere(V) = 1 + Mystere(A) = 1 + (1 + Mystere(E)) = 1 + 1 + 0 = <b>2</b></code>.</div>
<div class="trap-note">Trace récursive type : écrire la pile d'appels (V, A, E) et compter les « +1 ». Le nombre d'appels − 1 = la réponse.</div>`},

{id:"A10", topic:"Vocabulaire & propriétés", type:"qcm", diff:3,
q:`Que <b>calcule</b> l'algorithme <code>Mystere</code> de la question précédente ?`,
opts:[`La profondeur du nœud x (distance de x à la racine)`,`La hauteur du sous-arbre de racine x`,`Le nombre de descendants de x`,`Le degré de x`],
ans:0,
exp:`<div class="why">Il compte les arêtes parcourues en remontant de x jusqu'à la racine via <code>x.pere</code> : c'est exactement la <b>profondeur</b> (ou niveau) de x.</div>
<ul><li>La hauteur du sous-arbre demanderait de descendre vers les fils, pas de remonter vers le père.</li></ul>
<div class="trap-note">Question « expliquer ce que fait ce code » : regardez dans quel SENS la récursion se déplace (vers le père = profondeur ; vers les fils = hauteur/taille).</div>`},

{id:"A11", topic:"Vocabulaire & propriétés", type:"fill", diff:2,
q:`Toujours avec le même algorithme : que retourne <code>Mystere(arbre, 'E')</code> (E est la racine) ?`,
accept:["0","zero","zéro"], placeholder:"un nombre", ans:"0",
exp:`<div class="why">Le cas de base s'applique immédiatement : x = racine → retourne <b>0</b>. Cohérent : profondeur(racine) = 0.</div>
<div class="trap-note">Toujours tester un algorithme récursif sur son cas de base : question piège facile à anticiper.</div>`},

{id:"A12", topic:"Parcours d'arbres", type:"qcm", diff:1,
q:`Le parcours <b>préfixé</b> (RGD) d'un arbre binaire ⟨r ; A₁ ; A₂⟩ consiste à :`,
opts:[`Traiter r, puis parcourir A₁, puis A₂`,`Parcourir A₁, traiter r, puis parcourir A₂`,`Parcourir A₁, puis A₂, puis traiter r`,`Visiter niveau par niveau`],
ans:0,
exp:`<div class="why">Préfixe = <b>R</b>acine, <b>G</b>auche, <b>D</b>roit. La racine est traitée en <i>premier</i> (« pré- »).</div>
<ul><li>GRD = infixé (symétrique), GDR = postfixé, niveau par niveau = largeur.</li></ul>`},

{id:"A13", topic:"Parcours d'arbres", type:"fill", diff:2,
q:`${T_C7}<br>Donnez le parcours <b>préfixé</b> de cet arbre (lettres séparées par des virgules).`,
accept:["abdehicfg"], placeholder:"ex : A,B,C,…", ans:"A, B, D, E, H, I, C, F, G",
exp:`<div class="why">RGD : A · sous-arbre de B (B, D, puis E qui donne E, H, I) · sous-arbre de C (C, F, G) → <b>A B D E H I C F G</b>. C'est l'exemple corrigé du cours 7.</div>
<div class="trap-note">Méthode fiable : longer le contour de l'arbre par la gauche et noter chaque nœud à son PREMIER passage.</div>`},

{id:"A14", topic:"Parcours d'arbres", type:"fill", diff:2,
q:`${T_C7}<br>Donnez le parcours <b>infixé</b> (GRD) de cet arbre.`,
accept:["dbheiafcg"], placeholder:"ex : A,B,C,…", ans:"D, B, H, E, I, A, F, C, G",
exp:`<div class="why">GRD : infixé(B) = D, B, [H, E, I] · racine A · infixé(C) = F, C, G → <b>D B H E I A F C G</b> (corrigé du cours).</div>
<div class="trap-note">Pour E(H,I) : H avant E, I après E. Chaque sous-arbre suit la même règle G-R-D, récursivement.</div>`},

{id:"A15", topic:"Parcours d'arbres", type:"fill", diff:1,
q:`${T_C7}<br>Donnez le parcours <b>en largeur</b> de cet arbre.`,
accept:["abcdefghi"], placeholder:"ex : A,B,C,…", ans:"A, B, C, D, E, F, G, H, I",
exp:`<div class="why">Niveau 0 : A · niveau 1 : B, C · niveau 2 : D, E, F, G · niveau 3 : H, I → <b>A B C D E F G H I</b> (exemple du cours, qui tombe ici dans l'ordre alphabétique).</div>`},

{id:"A16", topic:"Parcours d'arbres", type:"fill", diff:2,
q:`${T_REV}<br>Parcours <b>préfixé</b> de l'arbre des révisions ?`,
accept:["eftgsaviju"], placeholder:"ex : E,F,…", ans:"E, F, T, G, S, A, V, I, J, U",
exp:`<div class="why">RGD : E · F (T → G, puis S) · A (V → I, J, puis U) → <b>E F T G S A V I J U</b>.</div>
<ul><li>Détail qui piège : G est fils <i>gauche</i> de T → il vient juste après T, avant S.</li></ul>`},

{id:"A17", topic:"Parcours d'arbres", type:"fill", diff:3,
q:`${T_REV}<br>Parcours <b>postfixé</b> (GDR) de l'arbre des révisions ?`,
accept:["gtsfijvuae"], placeholder:"ex : G,T,…", ans:"G, T, S, F, I, J, V, U, A, E",
exp:`<div class="why">GDR — chaque racine sort en dernier : sous-arbre F : G, T, S, F · sous-arbre A : I, J, V, U, A · racine : E → <b>G T S F I J V U A E</b>.</div>
<div class="trap-note">Vérification rapide : en postfixé, la <b>racine est toujours en dernière position</b> ; en préfixé, toujours en première.</div>`},

{id:"A18", topic:"Parcours d'arbres", type:"fill", diff:3,
q:`${T_REV}<br>Parcours <b>infixé</b> de l'arbre des révisions ?`,
accept:["gtfseivjau"], placeholder:"ex : G,T,…", ans:"G, T, F, S, E, I, V, J, A, U",
exp:`<div class="why">GRD : infixé(F) = [G, T], F, S · racine E · infixé(A) = [I, V, J], A, U → <b>G T F S E I V J A U</b>.</div>
<ul><li>T a un fils gauche G mais pas de fils droit → G, T puis on remonte.</li><li>V : I à gauche, J à droite → I, V, J.</li></ul>`},

{id:"A19", topic:"Parcours d'arbres", type:"fill", diff:2,
q:`${T_TD7}<br>Parcours <b>en largeur</b> de l'arbre du TD 7 ?`,
accept:["12345678910"], placeholder:"ex : 1,2,3,…", ans:"1, 2, 3, 4, 5, 6, 7, 8, 9, 10",
exp:`<div class="why">Niveau par niveau, de gauche à droite : 1 · 2, 3 · 4, 5, 6, 7 · 8, 9, 10 → <b>1 2 3 4 5 6 7 8 9 10</b>. L'arbre est numéroté dans l'ordre de largeur — c'est voulu par l'énoncé du TD.</div>`},

{id:"A20", topic:"Parcours d'arbres", type:"fill", diff:3,
q:`${T_TD7}<br>Parcours <b>infixé</b> de l'arbre du TD 7 ?`,
accept:["84921051637"], placeholder:"ex : 8,4,…", ans:"8, 4, 9, 2, 10, 5, 1, 6, 3, 7",
exp:`<div class="why">GRD : infixé(4) = 8, 4, 9 · puis 2 · infixé(5) = 10, 5 (pas de fils droit) · racine 1 · infixé(3) = 6, 3, 7 → <b>8 4 9 2 10 5 1 6 3 7</b>.</div>
<div class="trap-note">10 est fils GAUCHE de 5 → il sort AVANT 5. Si vous obtenez « …5 10… », vous avez lu 10 comme fils droit : revérifiez la figure.</div>`},

{id:"A21", topic:"Parcours d'arbres", type:"qcm", diff:3,
q:`${T_TD7}<br>Quel est le parcours <b>postfixé</b> de l'arbre du TD 7 ?`,
opts:[`8, 9, 4, 10, 5, 2, 6, 7, 3, 1`,`8, 4, 9, 2, 10, 5, 1, 6, 3, 7`,`1, 2, 4, 8, 9, 5, 10, 3, 6, 7`,`8, 9, 4, 5, 10, 2, 6, 7, 3, 1`],
ans:0,
exp:`<div class="why">GDR : post(4) = 8, 9, 4 · post(5) = 10, 5 · post(2) = 8, 9, 4, 10, 5, 2 · post(3) = 6, 7, 3 · racine 1 en dernier → <b>8 9 4 10 5 2 6 7 3 1</b>.</div>
<ul><li>Option 2 = l'infixé ; option 3 = le préfixé — les distracteurs classiques.</li><li>Option 4 inverse 5 et 10 : 10 (fils) sort avant 5 (père) en postfixé.</li></ul>`},

{id:"A22", topic:"Parcours d'arbres", type:"qcm", diff:2,
q:`Dans le TP, le parcours <b>en largeur</b> est implémenté avec :`,
opts:[`Une file (tableau + indices debut/fin)`,`Une pile`,`Une récursion sur les fils`,`Un tri des valeurs`],
ans:0,
exp:`<div class="why">Le code du TP utilise <code>Arbre* file[MAX]; int debut=0, fin=0;</code> : on défile en tête (<code>debut++</code>) et on enfile les fils en queue (<code>fin++</code>) → une <b>file FIFO</b>, qui produit l'ordre niveau par niveau.</div>
<ul><li>Une pile (LIFO) donnerait un parcours en profondeur.</li><li>Les parcours préfixe/infixe/postfixe sont, eux, récursifs.</li></ul>`},

{id:"A23", topic:"ABR : définition & recherche", type:"qcm", diff:1,
q:`Complétez la définition : un <b>arbre binaire de recherche</b> est un arbre binaire tel que les clés du sous-arbre gauche sont ……, les clés du sous-arbre droit sont ……, et les deux sous-arbres sont ……`,
opts:[`inférieures ou égales à la clé du nœud / supérieures ou égales / eux-mêmes des ABR`,`strictement inférieures / strictement supérieures / équilibrés`,`inférieures / supérieures / complets`,`quelconques / quelconques / des ABR`],
ans:0,
exp:`<div class="why">Définition du cours : sous-arbre gauche ⇒ clés <b>≤</b> ; sous-arbre droit ⇒ clés <b>≥</b> ; et la propriété doit être <b>récursive</b> (les deux sous-arbres sont eux-mêmes des ABR). Le cours précise qu'on « pourra interdire ou non des clés de valeur égale selon la mise en œuvre ».</div>
<div class="trap-note">Le 3ᵉ point (récursivité) est celui que les étudiants oublient — c'est lui qui élimine l'Arbre 1 de l'exercice suivant.</div>`},

{id:"A24", topic:"ABR : définition & recherche", type:"multi", diff:2,
q:`${T_ABR3}<br>Parmi ces arbres, lesquels ne sont <b>PAS</b> des arbres binaires de recherche ? (plusieurs réponses possibles)`,
opts:["Arbre 1","Arbre 2","Arbre 3"],
ans:[0,1],
exp:`<div class="why"><b>Arbre 1</b> : 4 est dans le sous-arbre gauche de la racine 3 alors que 4 > 3 ✘ (et 1 est à droite de 3 alors que 1 < 3 ✘). <b>Arbre 2</b> : 1 est fils droit de 3 alors que 1 < 3 ✘. <b>Arbre 3</b> : 0,2 | 3 | 5,7,8 → toutes les contraintes sont respectées ✔ c'est un ABR.</div>
<div class="trap-note">Vérifiez la propriété par rapport à TOUS les ancêtres, pas seulement le père : dans l'Arbre 1, 4 est bien < 7… mais il viole la contrainte de la racine 3. C'est le piège n°1 des questions ABR.</div>`},

{id:"A25", topic:"ABR : définition & recherche", type:"qcm", diff:2,
q:`Quel parcours d'un ABR affiche ses clés en <b>ordre croissant</b> ?`,
opts:["Le parcours infixé (GRD)","Le parcours préfixé (RGD)","Le parcours postfixé (GDR)","Le parcours en largeur"],
ans:0,
exp:`<div class="why">C'est l'application « tri » citée par le cours 7 : « Tri d'un ensemble de valeurs : le parcours <b>GRD</b> d'un arbre de recherche ». Gauche (plus petits) → racine → droite (plus grands) = ordre croissant.</div>
<div class="trap-note">Réciproque utile en examen : si l'infixé d'un arbre n'est PAS trié, ce n'est pas un ABR.</div>`},

{id:"A26", topic:"ABR : insertion & suppression", type:"qcm", diff:2,
q:`${T_TP}<br>On exécute <code>insertion_ABR(a, 5)</code>. Où le nœud 5 est-il créé ?`,
opts:[`Fils gauche de 6`,`Fils droit de 4`,`Fils droit de 3`,`À la place de 6 (qui descend)`],
ans:0,
exp:`<div class="why">On descend comme une recherche : 5 > 4 → à droite ; 5 < 6 → à gauche de 6 ; <code>6->gauche == NULL</code> → on crée le nœud là. C'est « l'ajout en feuille » du cours.</div>
<ul><li>L'insertion en feuille ne déplace JAMAIS les nœuds existants (option 4 impossible).</li></ul>`},

{id:"A27", topic:"ABR : insertion & suppression", type:"qcm", diff:3,
q:`On insère successivement <b>4, 2, 6, 1, 3, 7</b> dans un ABR initialement vide. Quelle propriété l'arbre obtenu vérifie-t-il ?`,
opts:[`C'est exactement l'arbre du TP : 4 racine, fils 2 (1,3) et 6 (–,7)`,`C'est un peigne : chaque nœud n'a qu'un fils droit`,`2 est la racine car c'est le minimum des premiers éléments`,`L'arbre dépend de l'ordre de parcours choisi`],
ans:0,
exp:`<div class="why">4 devient racine ; 2 < 4 → gauche ; 6 > 4 → droite ; 1 < 4, < 2 → gauche de 2 ; 3 < 4, > 2 → droite de 2 ; 7 > 4, > 6 → droite de 6. On retrouve l'arbre de <code>creer_arbre()</code> du TP.</div>
<ul><li>La <b>racine d'un ABR construit par insertions = le premier élément inséré</b>, jamais le minimum.</li><li>La forme dépend de l'ordre d'<i>insertion</i>, pas d'un ordre de parcours.</li></ul>
<div class="trap-note">Si on avait inséré 1, 2, 3, 4, 6, 7 (ordre croissant), on aurait obtenu un peigne droit — dégénérescence classique demandée en question bonus.</div>`},

{id:"A28", topic:"ABR : définition & recherche", type:"qcm", diff:3, trap:true,
q:`Le principe de recherche donné dans une diapo du cours contient une <b>erreur</b> :
<pre>– si les clés sont égales, retourner l'adresse de la racine ;
– si la clé est supérieure à la clé de la racine, rechercher dans le sous-arbre droit ;
– si la clé est inférieure à la clé de la racine, rechercher dans le sous-arbre droit.</pre>
Quelle est l'erreur ?`,
opts:[`La 3ᵉ ligne doit rechercher dans le sous-arbre GAUCHE`,`La 2ᵉ ligne doit rechercher dans le sous-arbre gauche`,`Il faut comparer aux feuilles, pas à la racine`,`Aucune erreur`],
ans:0,
exp:`<div class="why">Clé cherchée < clé du nœud ⇒ elle ne peut être que dans le sous-arbre <b>gauche</b> (clés ≤). La diapo répète « droit » deux fois — c'est la coquille à corriger (le code C du TP, lui, est correct : <code>if (x < arbre->noeud) return recherche_ABR(arbre->gauche, x);</code>).</div>
<div class="trap-note">« Trouver l'erreur dans cet algorithme » : comparez chaque branche avec la définition de l'ABR. Une recherche qui va deux fois du même côté ne peut pas être correcte.</div>`},

{id:"A29", topic:"ABR : insertion & suppression", type:"qcm", diff:2,
q:`Suppression dans un ABR d'un nœud ayant <b>deux fils</b> : par quoi le remplace-t-on ?`,
opts:[`Par le plus petit élément de son sous-arbre droit (successeur) OU le plus grand de son sous-arbre gauche (prédécesseur)`,`Toujours par son fils gauche`,`Par la racine de l'arbre`,`Par n'importe quelle feuille`],
ans:0,
exp:`<div class="why">Cours 7 : « on choisit de remplacer ce nœud, soit par le plus grand élément de son sous-arbre gauche (son <b>prédécesseur</b>), soit par le plus petit élément de son sous-arbre droit (son <b>successeur</b>) ». Ces deux candidats sont les seuls qui préservent la propriété d'ABR.</div>
<ul><li>Remplacer par le fils gauche directement casserait l'ordre si ce fils a lui-même un sous-arbre droit.</li></ul>`},

{id:"A30", topic:"ABR : insertion & suppression", type:"qcm", diff:1,
q:`Les <b>3 cas</b> de la suppression dans un ABR sont :`,
opts:[`Feuille → suppression directe ; un fils → remplacer par ce fils ; deux fils → successeur/prédécesseur`,`Racine → interdit ; feuille → directe ; interne → rotation`,`Pair → gauche ; impair → droite ; zéro → directe`,`Un seul cas : on supprime et on réinsère tout`],
ans:0,
exp:`<div class="why">Le cours et le TP listent exactement : ① <b>feuille</b> : on supprime directement ; ② <b>un seul enfant</b> : on remplace par son enfant ; ③ <b>deux enfants</b> : on remplace par le successeur (min du sous-arbre droit) ou le prédécesseur (max du sous-arbre gauche).</div>
<div class="trap-note">Les « rotations » appartiennent aux AVL — PAS au programme de ce cours. Ne les invoquez pas à l'examen.</div>`},

{id:"A31", topic:"ABR : insertion & suppression", type:"qcm", diff:3,
q:`${T_TP5}<br>Sur cet arbre (après insertion de 5), on exécute <code>suppression_ABR(a, 6)</code> — le code du TP utilise le successeur. Quel est le parcours <b>infixé</b> après suppression ?`,
opts:[`1, 2, 3, 4, 5, 7`,`1, 2, 3, 4, 7, 5`,`1, 2, 3, 5, 4, 7`,`1, 2, 3, 4, 5, 6`],
ans:0,
exp:`<div class="why">6 a deux fils (5 et 7). Successeur = min du sous-arbre droit = <b>7</b>. On copie 7 à la place de 6, puis on supprime l'ancien 7. Arbre : 4(2(1,3), 7(5,–)). Infixé : <b>1 2 3 4 5 7</b> — toujours trié, c'est la preuve que la suppression a préservé l'ABR. (Sortie attendue du test du TP.)</div>
<div class="trap-note">Après TOUTE opération correcte sur un ABR, l'infixé reste trié. Si votre trace donne un infixé non trié, vous vous êtes trompé quelque part.</div>`},

{id:"A32", topic:"ABR : définition & recherche", type:"vf", diff:4, trap:true,
q:`<b>Vrai ou Faux</b> — La fonction <code>est_ABR</code> du TP :
<pre>if (arbre->noeud <= min || arbre->noeud >= max) return 0;</pre>
accepterait un arbre contenant deux fois la même clé (ex. un 4 fils droit d'un autre 4).`,
opts:["Vrai","Faux"], ans:1,
exp:`<div class="why"><b>Faux.</b> Avec un 4 fils droit d'un 4, l'appel récursif est <code>est_ABR(fils, min=4, max)</code> et la condition <code>noeud <= min</code> (4 ≤ 4) déclenche <code>return 0</code>. Le code du TP impose des inégalités <b>strictes</b> : tous les doublons sont rejetés.</div>
<ul><li>Pourtant la définition du cours autorise « inférieure <b>ou égale</b> » — le cours dit explicitement qu'on « pourra interdire ou non des clés de valeur égale selon la mise en œuvre ». Le TP a choisi de les interdire.</li></ul>
<div class="trap-note">Piège d'examen parfait : la définition (≤/≥) et l'implémentation du TP (</> stricts) divergent. Lisez le CODE fourni, pas vos souvenirs.</div>`},

{id:"A33", topic:"Code C du TP (lecture & erreurs)", type:"fill", diff:2,
q:`${T_TP}<br><pre>int taille(Arbre* a){
    if (a == NULL) return 0;
    return 1 + taille(a->gauche) + taille(a->droit);
}</pre>Que vaut <code>taille(a)</code> pour cet arbre ?`,
accept:["6","six"], placeholder:"un nombre", ans:"6",
exp:`<div class="why">La fonction compte 1 pour chaque nœud : 4, 2, 6, 1, 3, 7 → <b>6</b>. (C'est la première ligne affichée par le <code>main</code> du TP : « Taille: 6 ».)</div>`},

{id:"A34", topic:"Code C du TP (lecture & erreurs)", type:"qcm", diff:4, trap:true,
q:`${T_TP}<br><pre>int hauteur(Arbre* a){
    if (a == NULL) return 0;
    return 1 + max(hauteur(a->gauche), hauteur(a->droit));
}</pre>Que renvoie <code>hauteur(a)</code>, et qu'aurait donné la convention du cours (« hauteur = profondeur maximale, racine à 0 ») ?`,
opts:[`Le code renvoie 3 ; la convention du cours donne 2`,`Le code renvoie 2 ; la convention du cours donne 2`,`Le code renvoie 3 ; la convention du cours donne 3`,`Le code renvoie 4 ; la convention du cours donne 3`],
ans:0,
exp:`<div class="why">Le code compte les <b>nœuds</b> du plus long chemin : 4→2→1 = 3 nœuds → <b>3</b>. La convention du cours compte les <b>arêtes</b> (profondeur max) : nœuds 1, 3, 7 à profondeur 2 → <b>2</b>.</div>
<div class="trap-note">LE piège du chapitre : deux conventions cohabitent dans vos propres supports (cours vs TP). À l'examen, citez la convention que vous utilisez — et si on vous donne du code, exécutez LE code.</div>`},

{id:"A35", topic:"Code C du TP (lecture & erreurs)", type:"fill", diff:2,
q:`${T_TP}<br>Avant toute insertion, que renvoie <code>recherche(a, 5)</code> (la recherche « arbre quelconque » du TP) ?`,
accept:["0","zero","zéro","faux"], placeholder:"0 ou 1", ans:"0",
exp:`<div class="why">5 n'est pas dans l'arbre {4, 2, 6, 1, 3, 7} → la fonction parcourt tout l'arbre sans trouver et renvoie <b>0</b>. (Sortie du TP : « Recherche 5: 0 ».)</div>`},

{id:"A36", topic:"Code C du TP (lecture & erreurs)", type:"qcm", diff:2,
q:`${T_TP}<br>Que renvoie <code>est_ABR(a, INT_MIN, INT_MAX)</code> sur cet arbre ?`,
opts:["1 (c'est un ABR)","0 (ce n'en est pas un)","INT_MAX","Une erreur de compilation"],
ans:0,
exp:`<div class="why">1, 3 | 2 | … tout est ordonné : 1 < 2 < 3 < 4 < 6 < 7, chaque nœud respecte sa fenêtre (min, max) → <b>1</b>. L'arbre du TP est volontairement un ABR valide.</div>
<ul><li>Le passage de bornes (min, max) raffinées à chaque descente est la technique correcte pour vérifier la propriété par rapport à TOUS les ancêtres.</li></ul>`},

{id:"A37", topic:"Code C du TP (lecture & erreurs)", type:"fill", diff:3,
q:`${T_TP5}<br><pre>int nb_feuilles(Arbre* a){
    if (a == NULL) return 0;
    if (a->gauche == NULL && a->droit == NULL) return 1;
    return nb_feuilles(a->gauche) + nb_feuilles(a->droit);
}</pre>Le <code>main</code> du TP appelle <code>nb_feuilles</code> APRÈS l'insertion de 5. Qu'affiche « Feuilles: » ?`,
accept:["4","quatre"], placeholder:"un nombre", ans:"4",
exp:`<div class="why">Feuilles après insertion : <b>1, 3, 5, 7</b> → 4. (Avant l'insertion, il n'y en avait que 3 : 1, 3, 7.)</div>
<div class="trap-note">Lisez l'ordre des instructions du main : l'insertion de 5 a lieu AVANT l'affichage des feuilles. Répondre 3 = ne pas avoir suivi le fil du programme.</div>`},

{id:"A38", topic:"Code C du TP (lecture & erreurs)", type:"fill", diff:3,
q:`${T_TP5}<br>Toujours après l'insertion de 5, qu'affiche <code>printf("Somme: %d", somme(a))</code> ?`,
accept:["28"], placeholder:"un nombre", ans:"28",
exp:`<div class="why">4 + 2 + 6 + 1 + 3 + 7 + 5 = <b>28</b>. La fonction <code>somme</code> additionne récursivement nœud + somme(gauche) + somme(droit).</div>`},

{id:"A39", topic:"Code C du TP (lecture & erreurs)", type:"qcm", diff:3,
q:`${T_TP5}<br>Que produit <code>largeur(a)</code> (parcours en largeur du TP) après l'insertion de 5 ?`,
opts:[`4 2 6 1 3 5 7`,`4 2 1 3 6 5 7`,`1 2 3 4 5 6 7`,`4 6 2 7 5 3 1`],
ans:0,
exp:`<div class="why">Niveau 0 : 4 · niveau 1 : 2, 6 · niveau 2 : 1, 3, 5, 7 → <b>4 2 6 1 3 5 7</b>.</div>
<ul><li>Option 2 est le parcours <i>préfixé</i>.</li><li>Option 3 est l'<i>infixé</i> (trié, car ABR).</li></ul>
<div class="trap-note">Largeur vs préfixe se distinguent dès qu'un niveau contient des nœuds de sous-arbres différents : ici « 4 2 6 » (largeur) vs « 4 2 1 » (préfixe).</div>`},

{id:"A40", topic:"Code C du TP (lecture & erreurs)", type:"qcm", diff:4, trap:true,
q:`<pre>Arbre* insertion_ABR(Arbre* arbre, int x){
    if (arbre == NULL) return creer_noeud(x);
    if (x < arbre->noeud)
        arbre->gauche = insertion_ABR(arbre->gauche, x);
    else if (x > arbre->noeud)
        arbre->droit = insertion_ABR(arbre->droit, x);
    return arbre;
}</pre>Que se passe-t-il si on appelle <code>insertion_ABR(a, 3)</code> alors que 3 est <b>déjà présent</b> ?`,
opts:[`Rien : l'arbre est renvoyé inchangé (les doublons sont ignorés)`,`3 est inséré une deuxième fois à droite du 3 existant`,`Le programme plante (récursion infinie)`,`Le 3 existant est remplacé`],
ans:0,
exp:`<div class="why">En descendant on finit par atteindre le nœud 3 : ni <code>x < noeud</code> ni <code>x > noeud</code> n'est vrai → aucune branche n'est prise, on retourne l'arbre tel quel. Les <b>doublons sont silencieusement ignorés</b>.</div>
<div class="trap-note">Question « prédire le comportement » type : le cas d'égalité n'apparaît dans AUCUN des deux <code>if</code> — c'est le détail à repérer. Cohérent avec <code>est_ABR</code> qui refuse les doublons.</div>`},

{id:"A41", topic:"Code C du TP (lecture & erreurs)", type:"fill", diff:3,
q:`${T_TP5}<br><pre>Arbre* min_value_node(Arbre* a){
    Arbre* courant = a;
    while (courant && courant->gauche != NULL)
        courant = courant->gauche;
    return courant;
}</pre>Lors de <code>suppression_ABR(a, 6)</code>, le code appelle <code>min_value_node(arbre->droit)</code> sur le sous-arbre droit de 6... c'est-à-dire sur le sous-arbre de racine 6 → son fils droit ? Non : sur <code>6->droit</code> ? Relisez : l'appel est <code>min_value_node(arbre->droit)</code> où <code>arbre</code> est le nœud 6. Quelle valeur est renvoyée ?`,
accept:["7","sept"], placeholder:"une valeur", ans:"7",
exp:`<div class="why"><code>arbre->droit</code> = le nœud <b>7</b>. On descend ensuite tout à gauche… mais 7 n'a pas de fils gauche → on renvoie <b>7</b> lui-même. C'est le successeur de 6, qui remplacera sa valeur.</div>
<div class="trap-note">Le successeur est le min du <b>sous-arbre droit</b> (ici {7}), PAS le min de l'arbre entier (1) ni le fils gauche de 6 (5 est le prédécesseur côté gauche — l'autre choix valide, mais pas celui du code).</div>`},

{id:"A42", topic:"ABR : insertion & suppression", type:"qcm", diff:3,
q:`Complétez l'étape manquante de <code>suppression_ABR</code> (cas « deux enfants ») :
<pre>Arbre* succ = min_value_node(arbre->droit);
arbre->noeud = succ->noeud;
arbre->droit = /* ??? */;</pre>`,
opts:[`suppression_ABR(arbre->droit, succ->noeud)`,`suppression_ABR(arbre->gauche, succ->noeud)`,`NULL`,`succ`],
ans:0,
exp:`<div class="why">Après avoir copié la valeur du successeur dans le nœud courant, il faut <b>supprimer le successeur de sa position d'origine</b>, c'est-à-dire dans le sous-arbre droit : <code>arbre->droit = suppression_ABR(arbre->droit, succ->noeud);</code>.</div>
<ul><li>Mettre NULL détruirait tout le sous-arbre droit ; renvoyer <code>succ</code> créerait un partage de nœuds incohérent.</li><li>Cette 2ᵉ suppression tombe forcément sur un cas simple (le successeur n'a pas de fils gauche).</li></ul>`},

{id:"A43", topic:"Code C du TP (lecture & erreurs)", type:"qcm", diff:1,
q:`Dans <code>creer_noeud(int val)</code> du TP, comment sont initialisés les champs du nouveau nœud ?`,
opts:[`noeud = val ; gauche = NULL ; droit = NULL`,`noeud = val ; gauche et droit pointent sur la racine`,`noeud = 0 ; gauche = droit = NULL`,`Le malloc initialise tout automatiquement`],
ans:0,
exp:`<div class="why"><pre>a->noeud = val; a->gauche = NULL; a->droit = NULL;</pre>Un nouveau nœud est toujours créé comme une <b>feuille</b> (deux pointeurs NULL) — cohérent avec « l'ajout en feuille ».</div>
<ul><li><code>malloc</code> n'initialise RIEN : sans ces affectations, les pointeurs contiendraient des valeurs indéterminées (bug classique en C).</li></ul>`},

{id:"A44", topic:"Code C du TP (lecture & erreurs)", type:"fill", diff:3,
q:`${T_TP5}<br>Qu'affiche <code>prefixe(a)</code> après l'insertion de 5 ?`,
accept:["4213657"], placeholder:"ex : 4,2,…", ans:"4, 2, 1, 3, 6, 5, 7",
exp:`<div class="why">RGD : 4 · sous-arbre de 2 : 2, 1, 3 · sous-arbre de 6 : 6, 5, 7 → <b>4 2 1 3 6 5 7</b>. (Sortie « Prefixe: » du TP.)</div>`},

{id:"A45", topic:"Code C du TP (lecture & erreurs)", type:"qcm", diff:3,
q:`Quelle est la différence essentielle entre <code>recherche</code> (Partie 2 du TP) et <code>recherche_ABR</code> (Partie 3) ?`,
opts:[`recherche explore potentiellement les DEUX sous-arbres (arbre quelconque) ; recherche_ABR ne descend que d'un seul côté grâce à la propriété d'ABR`,`recherche est itérative, recherche_ABR est récursive`,`recherche renvoie l'adresse, recherche_ABR un booléen`,`Aucune : elles sont identiques`],
ans:0,
exp:`<div class="why"><code>recherche</code> : <code>return recherche(g, x) || recherche(d, x);</code> → elle peut visiter tout l'arbre, car sans propriété d'ordre on ne sait pas où est x. <code>recherche_ABR</code> compare et choisit UN côté à chaque étape → elle suit une seule branche.</div>
<ul><li>Les deux sont récursives et renvoient 0/1 — les options 2 et 3 sont fausses.</li></ul>
<div class="trap-note">Conséquence directe : sur un grand arbre, la version ABR est bien plus efficace — c'est tout l'intérêt de la structure (« Recherche dans un ensemble de valeurs », cours 7).</div>`},

{id:"A46", topic:"Code C du TP (lecture & erreurs)", type:"qcm", diff:2,
q:`Cas limite : que fait l'appel <code>prefixe(NULL)</code> (arbre vide) ?`,
opts:[`Rien — la fonction retourne immédiatement, aucun affichage`,`Il affiche 0`,`Erreur de segmentation garantie`,`Boucle infinie`],
ans:0,
exp:`<div class="why">Première ligne : <code>if (arbre == NULL) return;</code> → la fonction se termine sans rien faire. Tous les algorithmes du TP commencent par ce test : c'est le <b>cas de base</b> qui rend la récursion correcte ET protège du déréférencement de NULL.</div>
<div class="trap-note">Question « cas limite » favorite : demandez-vous toujours ce que fait chaque fonction sur l'arbre vide (taille→0, hauteur→0, somme→0, recherche→0, parcours→rien).</div>`},
];
Q.forEach(q=>{q.ch=2; window.QUESTIONS.push(q);});
})();
