// =====================================================================
// MathSuivi — résumés de cours
// Pour chaque classe et chaque chapitre : les notions importantes à retenir.
// L'élève les voit dès qu'il choisit le chapitre (bouton « 📘 Résumé du cours »).
// Pour modifier un résumé : changer le texte entre guillemets, sans toucher au reste.
// =====================================================================
const resumes = {
  "6e": {
    "Éléments de géométrie": [
      "Par deux points distincts A et B passe une et une seule droite, notée (AB).",
      "[AB] est le segment d'extrémités A et B ; sa longueur se note AB et se mesure.",
      "[AB) est la demi-droite d'origine A passant par B. Une droite et une demi-droite sont illimitées : on ne peut pas les mesurer.",
      "Le milieu M de [AB] est le point de [AB] tel que AM = MB = AB ÷ 2.",
      "Deux droites sécantes ont un seul point commun. Deux droites parallèles n'ont aucun point commun (ou sont confondues).",
      "Deux droites perpendiculaires se coupent en formant un angle droit ; on le vérifie avec l'équerre.",
      "Symboles : A ∈ (d) (A appartient à (d)), A ∉ (d), [AB] ⊂ (AB) (le segment est inclus dans la droite)."
    ],
    "Numération": [
      "Un nombre s'écrit avec des chiffres (0 à 9) ; la valeur d'un chiffre dépend de sa position (rang).",
      "Rangs : … centaines, dizaines, unités , dixièmes, centièmes, millièmes …",
      "Chiffre des centaines ≠ nombre de centaines : dans 5 836, le chiffre des centaines est 8, le nombre de centaines est 58.",
      "Fraction décimale : 37/100 = 0,37 ; 2,65 = 265/100.",
      "Comparer deux décimaux : on compare d'abord les parties entières, puis les dixièmes, puis les centièmes… (4,5 > 4,38).",
      "Arrondir au dixième : on regarde le chiffre des centièmes ; s'il est 5 ou plus, on augmente le dixième (12,68 ≈ 12,7)."
    ],
    "Opérations": [
      "Addition et soustraction de décimaux : on aligne les virgules (et les rangs) avant de calculer.",
      "Multiplier par 10, 100, 1 000 : la virgule se déplace de 1, 2, 3 rangs vers la droite.",
      "Division euclidienne : a = b × q + r avec r < b (q est le quotient, r le reste).",
      "Priorités : on calcule d'abord entre parenthèses, puis × et ÷, puis + et − ; à même niveau, de gauche à droite.",
      "On ne peut pas diviser par 0.",
      "Vérifier un résultat : faire un ordre de grandeur (arrondir les nombres avant de calculer)."
    ],
    "Angles": [
      "Un angle est formé par deux demi-droites de même origine : cette origine est le sommet.",
      "Dans l'angle noté ABC (chapeau sur B), le sommet est la lettre du milieu, B.",
      "On mesure un angle en degrés (°) avec le rapporteur : centre sur le sommet, 0 sur un côté.",
      "Angle aigu : entre 0° et 90° ; droit : 90° ; obtus : entre 90° et 180° ; plat : 180°.",
      "La bissectrice d'un angle le partage en deux angles de même mesure."
    ],
    "Comparaison": [
      "Comparer deux nombres, c'est dire s'ils sont égaux, ou lequel est le plus petit (<) ou le plus grand (>).",
      "Ordre croissant : du plus petit au plus grand ; ordre décroissant : du plus grand au plus petit.",
      "Pour les décimaux : parties entières d'abord, puis rang par rang après la virgule (on peut ajouter des zéros : 2,3 = 2,30).",
      "Encadrer un nombre : 3 < 3,7 < 4 (encadrement à l'unité).",
      "Sur une droite graduée, le plus grand nombre est le plus à droite."
    ],
    "Parallélogramme": [
      "Un parallélogramme est un quadrilatère dont les côtés opposés sont parallèles deux à deux.",
      "Ses côtés opposés ont la même longueur.",
      "Ses diagonales se coupent en leur milieu.",
      "Ses angles opposés ont la même mesure.",
      "Rectangle, losange et carré sont des parallélogrammes particuliers."
    ],
    "Fractions": [
      "Dans a/b, a est le numérateur et b le dénominateur (b ≠ 0) : on partage l'unité en b parts et on en prend a.",
      "On ne change pas une fraction en multipliant (ou divisant) le numérateur et le dénominateur par un même nombre non nul : 2/3 = 4/6.",
      "Simplifier : diviser le numérateur et le dénominateur par un diviseur commun (12/18 = 2/3).",
      "a/b est le quotient de a par b : 3/4 = 3 ÷ 4 = 0,75.",
      "Prendre une fraction d'une quantité : 2/3 de 12 = 12 ÷ 3 × 2 = 8."
    ],
    "Médiatrice": [
      "La médiatrice d'un segment est la droite perpendiculaire à ce segment qui passe par son milieu.",
      "Tout point de la médiatrice de [AB] est à égale distance de A et de B.",
      "Inversement, un point à égale distance de A et de B est sur la médiatrice de [AB].",
      "Construction au compas : deux arcs de même rayon centrés en A et en B ; la droite qui passe par leurs deux points communs est la médiatrice."
    ],
    "Nombres relatifs": [
      "Un nombre relatif a un signe (+ ou −) et une distance à zéro : −3 et +3 ont la même distance à zéro, 3.",
      "Deux nombres opposés ont la même distance à zéro et des signes contraires (−5 et 5).",
      "Sur une droite graduée, les nombres négatifs sont à gauche de 0.",
      "Comparer : entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro (−7 < −2).",
      "Repère : un point est repéré par son abscisse (droite) ou ses coordonnées (plan)."
    ],
    "Triangle": [
      "Un triangle a trois côtés, trois sommets et trois angles.",
      "La somme des angles d'un triangle vaut 180°.",
      "Inégalité triangulaire : chaque côté est plus court que la somme des deux autres.",
      "Triangle isocèle : deux côtés égaux ; équilatéral : trois côtés égaux (trois angles de 60°) ; rectangle : un angle droit.",
      "On construit un triangle connaissant ses trois côtés avec la règle et le compas."
    ],
    "Symétrie orthogonale": [
      "Le symétrique de A par rapport à la droite (d) est le point A′ tel que (d) soit la médiatrice de [AA′].",
      "Un point de (d) est son propre symétrique.",
      "La symétrie conserve les longueurs, les angles, l'alignement et les aires.",
      "Une figure a un axe de symétrie si elle se superpose à elle-même par pliage le long de cet axe."
    ],
    "Repérage": [
      "Sur une droite graduée, chaque point est repéré par un nombre : son abscisse.",
      "Dans un repère du plan, un point est repéré par deux nombres (x ; y) : abscisse d'abord, ordonnée ensuite.",
      "L'origine O a pour coordonnées (0 ; 0).",
      "Pour placer A(3 ; −2) : 3 unités sur l'axe horizontal, puis 2 unités vers le bas."
    ],
    "Trapèze": [
      "Un trapèze est un quadrilatère qui a deux côtés parallèles : les bases.",
      "Trapèze rectangle : un côté perpendiculaire aux bases ; trapèze isocèle : les deux autres côtés sont égaux.",
      "Aire du trapèze = (grande base + petite base) × hauteur ÷ 2.",
      "La hauteur est la distance entre les deux bases."
    ],
    "Égalités à trou": [
      "Dans 7 + … = 12, le nombre manquant se trouve par une soustraction : 12 − 7 = 5.",
      "Dans … × 4 = 28, le nombre manquant se trouve par une division : 28 ÷ 4 = 7.",
      "L'addition et la soustraction sont des opérations inverses ; la multiplication et la division aussi.",
      "On vérifie toujours en remettant le nombre trouvé dans l'égalité."
    ],
    "Cercle et disque": [
      "Le cercle de centre O et de rayon r est formé de tous les points situés à la distance r de O.",
      "Le disque est la surface limitée par le cercle (intérieur compris).",
      "Le diamètre vaut deux fois le rayon : d = 2r.",
      "Périmètre du cercle = 2 × π × r ; aire du disque = π × r × r (π ≈ 3,14).",
      "On trace un cercle avec le compas, écarté de la longueur du rayon."
    ],
    "Proportionnalité": [
      "Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en multipliant toujours par le même nombre : le coefficient de proportionnalité.",
      "Dans un tableau de proportionnalité, les quotients des colonnes sont égaux.",
      "Méthodes : passage à l'unité, coefficient, produit en croix.",
      "Pourcentage : t % de A = A × t ÷ 100.",
      "Échelle d'un plan = distance sur le plan ÷ distance réelle (dans la même unité)."
    ],
    "Relation et fonction": [
      "Une relation associe des éléments d'un ensemble de départ à des éléments d'un ensemble d'arrivée.",
      "Une fonction associe à chaque élément de départ au plus un élément d'arrivée : son image.",
      "On peut représenter une relation par un diagramme (flèches), un tableau ou un graphique.",
      "Si x a pour image y, on dit que x est un antécédent de y."
    ],
    "Pavé droit et cube": [
      "Le pavé droit a 6 faces rectangulaires, 12 arêtes et 8 sommets.",
      "Le cube est un pavé droit dont les 6 faces sont des carrés identiques.",
      "Volume du pavé droit = longueur × largeur × hauteur ; volume du cube = côté × côté × côté.",
      "1 dm³ = 1 L ; 1 m³ = 1 000 dm³.",
      "Patron : figure plane qu'on plie pour fabriquer le solide."
    ]
  },
  "3e": {
    "Révisions : puissances et fractions": [
      "aⁿ = a × a × … × a (n facteurs) ; a⁰ = 1 (a ≠ 0) ; a⁻ⁿ = 1/aⁿ.",
      "aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐˣⁿ ; (ab)ⁿ = aⁿbⁿ.",
      "Additionner des fractions : on les met au même dénominateur, puis on additionne les numérateurs.",
      "Multiplier : a/b × c/d = (a × c)/(b × d). Diviser par c/d, c'est multiplier par d/c.",
      "Écriture scientifique : a × 10ⁿ avec 1 ≤ a < 10."
    ],
    "Nombres réels": [
      "ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ : entiers naturels, relatifs, décimaux, rationnels, réels.",
      "Un nombre irrationnel ne peut pas s'écrire comme une fraction (√2, π).",
      "Valeur absolue : |x| = x si x ≥ 0, |x| = −x si x < 0 ; |x| est la distance de x à 0.",
      "Intervalles : [a ; b] (bornes comprises), ]a ; b[ (bornes exclues), [a ; +∞[ …",
      "Encadrer et arrondir : 1,41 < √2 < 1,42 (encadrement d'amplitude 0,01)."
    ],
    "Produit d'un vecteur par un réel": [
      "Pour k réel et u→ un vecteur non nul, k·u→ a la même direction que u→.",
      "Si k > 0 : même sens que u→ ; si k < 0 : sens contraire.",
      "Longueur : ‖k·u→‖ = |k| × ‖u→‖.",
      "u→ et v→ sont colinéaires s'il existe k tel que v→ = k·u→.",
      "A, B, C alignés ⇔ AB→ et AC→ colinéaires ; (AB) ∥ (CD) ⇔ AB→ et CD→ colinéaires."
    ],
    "Coordonnées d'un vecteur": [
      "Si A(xA ; yA) et B(xB ; yB), alors AB→ a pour coordonnées (xB − xA ; yB − yA).",
      "u→(x ; y) + v→(x′ ; y′) = (x + x′ ; y + y′) et k·u→ = (kx ; ky).",
      "Milieu I de [AB] : I((xA + xB)/2 ; (yA + yB)/2).",
      "Dans un repère orthonormé : ‖u→‖ = √(x² + y²) et AB = √((xB − xA)² + (yB − yA)²).",
      "u→(x ; y) et v→(x′ ; y′) sont colinéaires ⇔ xy′ − x′y = 0."
    ],
    "Racines carrées": [
      "Pour a ≥ 0, √a est le nombre positif dont le carré vaut a : (√a)² = a.",
      "√(a × b) = √a × √b et √(a/b) = √a / √b (a ≥ 0, b > 0).",
      "Attention : √(a + b) ≠ √a + √b (√(9 + 16) = 5, mais √9 + √16 = 7).",
      "√(a²) = |a|.",
      "Simplifier : √50 = √(25 × 2) = 5√2. Rendre rationnel un dénominateur : 1/√2 = √2/2."
    ],
    "Polynômes": [
      "Un polynôme est une somme de termes de la forme a·xⁿ ; son degré est la plus grande puissance de x.",
      "Développer : (a + b)(c + d) = ac + ad + bc + bd.",
      "Identités : (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².",
      "Factoriser : écrire sous forme de produit (facteur commun ou identité remarquable).",
      "Un produit est nul si et seulement si l'un de ses facteurs est nul."
    ],
    "Équations et inéquations": [
      "Résoudre une équation, c'est trouver toutes les valeurs de l'inconnue qui la vérifient.",
      "On peut ajouter (ou soustraire) un même nombre aux deux membres, et multiplier (ou diviser) par un même nombre non nul.",
      "Inéquation : multiplier ou diviser par un nombre négatif change le sens de l'inégalité.",
      "Les solutions d'une inéquation s'écrivent sous forme d'intervalle.",
      "Équation produit : A × B = 0 ⇔ A = 0 ou B = 0."
    ],
    "Fractions rationnelles": [
      "Une fraction rationnelle est un quotient de deux polynômes P(x)/Q(x).",
      "Elle n'existe que si Q(x) ≠ 0 : on cherche d'abord les valeurs interdites.",
      "Simplifier : factoriser le numérateur et le dénominateur, puis supprimer les facteurs communs.",
      "Les règles de calcul sont celles des fractions (même dénominateur pour additionner)."
    ],
    "Rapport de projection": [
      "La projection sur (d) parallèlement à (Δ) associe à M le point M′ de (d) tel que (MM′) ∥ (Δ).",
      "La projection conserve les milieux et les rapports de longueurs sur une même droite.",
      "Si A, B, C sont alignés et projetés en A′, B′, C′, alors A′C′/A′B′ = AC/AB.",
      "Projection orthogonale : (Δ) est perpendiculaire à (d)."
    ],
    "Théorème de Pythagore": [
      "Si ABC est rectangle en A, alors BC² = AB² + AC² ([BC] est l'hypoténuse, le plus grand côté).",
      "Réciproque : si BC² = AB² + AC², alors ABC est rectangle en A.",
      "Si BC² ≠ AB² + AC², le triangle n'est pas rectangle.",
      "On utilise le théorème pour calculer une longueur, la réciproque pour prouver un angle droit."
    ],
    "Théorème de Thalès": [
      "Si (MN) ∥ (BC) avec M ∈ (AB) et N ∈ (AC), alors AM/AB = AN/AC = MN/BC.",
      "Réciproque : si A, M, B et A, N, C sont alignés dans le même ordre et AM/AB = AN/AC, alors (MN) ∥ (BC).",
      "Le théorème sert à calculer des longueurs ; la réciproque à prouver un parallélisme.",
      "Bien écrire les rapports : chaque rapport compare des côtés qui se correspondent."
    ],
    "Repère orthonormé": [
      "Un repère (O ; I ; J) est orthonormé si (OI) ⊥ (OJ) et OI = OJ = 1.",
      "Distance : AB = √((xB − xA)² + (yB − yA)²).",
      "Milieu de [AB] : ((xA + xB)/2 ; (yA + yB)/2).",
      "Deux vecteurs u→(x ; y) et v→(x′ ; y′) sont orthogonaux ⇔ xx′ + yy′ = 0."
    ],
    "Droites": [
      "Une droite non verticale a une équation de la forme y = ax + b.",
      "a est le coefficient directeur : a = (yB − yA)/(xB − xA) ; b est l'ordonnée à l'origine.",
      "Deux droites sont parallèles si elles ont le même coefficient directeur.",
      "Dans un repère orthonormé, deux droites sont perpendiculaires si a × a′ = −1.",
      "Une droite verticale a une équation de la forme x = c."
    ],
    "Systèmes d'équations": [
      "Un système de deux équations à deux inconnues se résout par substitution ou par combinaison (addition).",
      "Le couple solution (x ; y) doit vérifier les deux équations à la fois : on vérifie toujours.",
      "Graphiquement, la solution est le point d'intersection des deux droites.",
      "Pour un problème : choisir les inconnues, mettre en équations, résoudre, puis répondre par une phrase."
    ],
    "Angles inscrits": [
      "Un angle inscrit a son sommet sur le cercle et ses côtés coupent le cercle.",
      "L'angle au centre a son sommet au centre du cercle.",
      "Un angle inscrit mesure la moitié de l'angle au centre qui intercepte le même arc.",
      "Deux angles inscrits qui interceptent le même arc ont la même mesure.",
      "Un angle inscrit dans un demi-cercle est droit."
    ],
    "Trigonométrie": [
      "Dans un triangle rectangle, pour un angle aigu α : cos α = côté adjacent / hypoténuse.",
      "sin α = côté opposé / hypoténuse ; tan α = côté opposé / côté adjacent.",
      "cos² α + sin² α = 1 et tan α = sin α / cos α.",
      "Moyen mnémotechnique : SOH-CAH-TOA.",
      "La calculatrice doit être réglée en degrés."
    ],
    "Applications affines et linéaires": [
      "Application linéaire : f(x) = ax ; sa représentation est une droite qui passe par l'origine.",
      "Application affine : f(x) = ax + b ; sa représentation est une droite d'ordonnée à l'origine b.",
      "a = (f(x₂) − f(x₁))/(x₂ − x₁).",
      "Si a > 0, f est croissante ; si a < 0, f est décroissante.",
      "Une situation de proportionnalité se modélise par une application linéaire."
    ],
    "Droite et cercle": [
      "Une droite et un cercle de centre O et de rayon r peuvent avoir 0, 1 ou 2 points communs.",
      "Si la distance de O à la droite est égale à r, la droite est tangente au cercle.",
      "La tangente au cercle en A est perpendiculaire au rayon [OA].",
      "Deux cercles peuvent être sécants, tangents ou sans point commun."
    ],
    "Statistiques": [
      "Effectif : nombre de fois qu'une valeur apparaît ; fréquence = effectif ÷ effectif total.",
      "Moyenne = somme des valeurs ÷ effectif total (moyenne pondérée avec les effectifs).",
      "Médiane : valeur qui partage la série rangée en deux groupes de même effectif.",
      "Mode : valeur (ou classe) qui a le plus grand effectif.",
      "Étendue = plus grande valeur − plus petite valeur."
    ],
    "Isométries": [
      "Une isométrie conserve les longueurs : symétries, translations, rotations.",
      "Elle conserve aussi les angles, l'alignement, les milieux et les aires.",
      "Translation de vecteur u→ : M′ est l'image de M si MM′→ = u→.",
      "Rotation de centre O et d'angle α : OM′ = OM et l'angle MOM′ vaut α."
    ],
    "Solides": [
      "Pyramide : volume = aire de la base × hauteur ÷ 3.",
      "Cône : volume = π × r² × h ÷ 3.",
      "Cylindre : volume = π × r² × h ; prisme droit : aire de la base × hauteur.",
      "Sphère : aire = 4πr² ; boule : volume = 4πr³ ÷ 3.",
      "Agrandissement ou réduction de rapport k : longueurs × k, aires × k², volumes × k³."
    ]
  },
  "Tle A": {
    "Statistiques": [
      "Série à deux variables : nuage de points de coordonnées (xᵢ ; yᵢ).",
      "Point moyen G(x̄ ; ȳ), où x̄ et ȳ sont les moyennes des xᵢ et des yᵢ.",
      "Ajustement affine : on trace une droite qui passe près des points (méthode de Mayer ou des moindres carrés).",
      "Méthode de Mayer : on partage le nuage en deux groupes, on calcule leurs points moyens G₁ et G₂ ; la droite (G₁G₂) passe par G.",
      "La droite d'ajustement sert à faire des prévisions (estimer y pour une valeur de x)."
    ],
    "Suites numériques": [
      "Suite arithmétique de raison r : uₙ₊₁ = uₙ + r ; uₙ = u₀ + n·r.",
      "Suite géométrique de raison q : uₙ₊₁ = q × uₙ ; uₙ = u₀ × qⁿ.",
      "Somme arithmétique : nombre de termes × (premier + dernier) ÷ 2.",
      "Somme géométrique (q ≠ 1) : premier terme × (1 − q^(nombre de termes)) ÷ (1 − q).",
      "Pourcentage : augmenter de t % revient à multiplier par (1 + t/100) : suite géométrique."
    ],
    "Limites": [
      "lim x→+∞ de 1/x = 0 ; lim x→+∞ de x² = +∞ ; lim x→+∞ de √x = +∞.",
      "Polynôme en ±∞ : même limite que son terme de plus haut degré.",
      "Fraction rationnelle en ±∞ : même limite que le quotient des termes de plus haut degré.",
      "Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞, 0/0 : il faut transformer l'écriture.",
      "Si lim f(x) = ±∞ quand x → a, la droite x = a est asymptote verticale ; si lim f(x) = b en ±∞, la droite y = b est asymptote horizontale."
    ],
    "Dérivation": [
      "(k)′ = 0 ; (x)′ = 1 ; (xⁿ)′ = n·xⁿ⁻¹ ; (1/x)′ = −1/x².",
      "(u + v)′ = u′ + v′ ; (k·u)′ = k·u′ ; (uv)′ = u′v + uv′ ; (u/v)′ = (u′v − uv′)/v².",
      "Si f′(x) > 0 sur un intervalle, f y est croissante ; si f′(x) < 0, f y est décroissante.",
      "Tangente au point d'abscisse a : y = f′(a)(x − a) + f(a).",
      "Un extremum peut se trouver là où f′ s'annule en changeant de signe."
    ],
    "Logarithme népérien": [
      "ln est définie sur ]0 ; +∞[ ; ln 1 = 0 et ln e = 1 (e ≈ 2,718).",
      "ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n·ln a.",
      "ln est strictement croissante : ln a < ln b ⇔ a < b (a, b > 0).",
      "(ln x)′ = 1/x.",
      "lim x→+∞ ln x = +∞ ; lim x→0⁺ ln x = −∞."
    ],
    "Fonction exponentielle": [
      "exp(x) = eˣ est définie sur ℝ et toujours strictement positive.",
      "e⁰ = 1 ; eᵃ⁺ᵇ = eᵃ × eᵇ ; e⁻ᵃ = 1/eᵃ ; (eᵃ)ⁿ = eⁿᵃ.",
      "ln(eˣ) = x et e^(ln x) = x (x > 0) : ln et exp sont réciproques.",
      "(eˣ)′ = eˣ ; la fonction exp est strictement croissante.",
      "lim x→+∞ eˣ = +∞ ; lim x→−∞ eˣ = 0."
    ],
    "Équations et systèmes": [
      "Équation du second degré ax² + bx + c = 0 : on calcule Δ = b² − 4ac.",
      "Si Δ > 0 : deux solutions (−b ± √Δ)/(2a) ; si Δ = 0 : une solution −b/(2a) ; si Δ < 0 : pas de solution réelle.",
      "Systèmes : par substitution, par combinaison, ou par la méthode de Cramer.",
      "Toujours vérifier les solutions dans l'équation (ou le système) de départ."
    ],
    "Dénombrement et probabilités": [
      "Principe multiplicatif : si on fait un choix parmi n puis un choix parmi p, il y a n × p possibilités.",
      "Arrangements (l'ordre compte) : Aₙᵖ = n!/(n − p)! ; combinaisons (l'ordre ne compte pas) : Cₙᵖ = n!/(p!(n − p)!).",
      "Probabilité d'un événement (équiprobabilité) = nombre de cas favorables ÷ nombre de cas possibles.",
      "0 ≤ P(A) ≤ 1 ; P(Ā) = 1 − P(A).",
      "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."
    ]
  },
  "Tle D": {
    "Suites numériques": [
      "Suite arithmétique : uₙ = u₀ + n·r ; suite géométrique : uₙ = u₀ × qⁿ.",
      "Une suite est croissante si uₙ₊₁ − uₙ ≥ 0 pour tout n (ou uₙ₊₁/uₙ ≥ 1 si les termes sont positifs).",
      "Raisonnement par récurrence : initialisation, puis hérédité (si vrai au rang n, alors vrai au rang n + 1).",
      "Une suite croissante et majorée converge ; une suite décroissante et minorée converge.",
      "Si |q| < 1, qⁿ tend vers 0 ; si q > 1, qⁿ tend vers +∞."
    ],
    "Statistiques": [
      "Série double : nuage de points, point moyen G(x̄ ; ȳ).",
      "Variance V(x) = (1/n)Σxᵢ² − x̄² ; covariance cov(x, y) = (1/n)Σxᵢyᵢ − x̄ȳ.",
      "Droite de régression de y en x : y = ax + b avec a = cov(x, y)/V(x) et b = ȳ − a·x̄.",
      "Coefficient de corrélation r = cov(x, y)/(σₓ σᵧ) ; si |r| est proche de 1, l'ajustement affine est justifié.",
      "La droite de régression passe par le point moyen G."
    ],
    "Étude de fonctions": [
      "Étapes : ensemble de définition, limites aux bornes, dérivée, signe de la dérivée, tableau de variations, courbe.",
      "f′ > 0 ⇒ f croissante ; f′ < 0 ⇒ f décroissante.",
      "Asymptotes : verticale x = a, horizontale y = b, oblique y = ax + b si lim [f(x) − (ax + b)] = 0.",
      "Centre de symétrie Ω(a ; b) : f(2a − x) + f(x) = 2b ; axe de symétrie x = a : f(2a − x) = f(x).",
      "Position de la courbe par rapport à une droite : étudier le signe de f(x) − (ax + b)."
    ],
    "Primitives et intégrales": [
      "F est une primitive de f si F′ = f ; deux primitives diffèrent d'une constante.",
      "Primitives usuelles : xⁿ → xⁿ⁺¹/(n + 1) ; 1/x → ln|x| ; eˣ → eˣ ; u′/u → ln|u| ; u′eᵘ → eᵘ.",
      "∫ₐᵇ f(x) dx = F(b) − F(a).",
      "Relation de Chasles : l'intégrale de a à c = l'intégrale de a à b + l'intégrale de b à c ; linéarité : ∫(αf + βg) = α∫f + β∫g.",
      "Si f ≥ 0 sur [a ; b], ∫ₐᵇ f(x) dx est l'aire (en unités d'aire) sous la courbe ; valeur moyenne = (1/(b − a)) ∫ₐᵇ f."
    ],
    "Logarithme, puissance et exponentielle": [
      "ln(ab) = ln a + ln b ; ln(aⁿ) = n·ln a ; (ln u)′ = u′/u.",
      "eᵃ⁺ᵇ = eᵃeᵇ ; (eᵘ)′ = u′eᵘ ; ln et exp sont réciproques.",
      "Puissance réelle : aˣ = e^(x·ln a) pour a > 0.",
      "Croissances comparées : lim x→+∞ eˣ/x = +∞ ; lim x→+∞ (ln x)/x = 0 ; lim x→0⁺ x·ln x = 0.",
      "Pour résoudre eˣ = k (k > 0) : x = ln k ; pour ln x = k : x = eᵏ."
    ],
    "Équations différentielles": [
      "y′ = ay : solutions y = C·eᵃˣ (C réel).",
      "y′ = ay + b (a ≠ 0) : solutions y = C·eᵃˣ − b/a.",
      "y″ + ω²y = 0 : solutions y = A cos(ωx) + B sin(ωx).",
      "Une condition initiale (y(0) = …) permet de trouver la constante : la solution est alors unique."
    ],
    "Dénombrement et probabilités": [
      "p-listes : nᵖ ; arrangements : Aₙᵖ = n!/(n − p)! ; combinaisons : Cₙᵖ = n!/(p!(n − p)!).",
      "Probabilité conditionnelle : P_B(A) = P(A ∩ B)/P(B).",
      "A et B indépendants ⇔ P(A ∩ B) = P(A) × P(B).",
      "Formule des probabilités totales : P(A) = P(A ∩ B) + P(A ∩ B̄).",
      "Loi binomiale B(n ; p) : P(X = k) = Cₙᵏ pᵏ(1 − p)ⁿ⁻ᵏ ; E(X) = np ; V(X) = np(1 − p)."
    ],
    "Nombres complexes": [
      "z = a + ib avec i² = −1 ; a = Re(z), b = Im(z) ; conjugué z̄ = a − ib.",
      "Module |z| = √(a² + b²) ; argument θ : z = |z|(cos θ + i sin θ) = |z|e^(iθ).",
      "|zz′| = |z||z′| ; arg(zz′) = arg z + arg z′ (à 2π près).",
      "Équation az² + bz + c = 0 avec Δ < 0 : z = (−b ± i√(−Δ))/(2a).",
      "Formule de Moivre : (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)."
    ],
    "Courbes paramétrées": [
      "Une courbe paramétrée est l'ensemble des points M(t) de coordonnées (x(t) ; y(t)).",
      "On étudie séparément les variations de x et de y, puis on fait un tableau commun.",
      "Le vecteur (x′(t) ; y′(t)), s'il n'est pas nul, dirige la tangente en M(t).",
      "Tangente horizontale si y′(t) = 0 et x′(t) ≠ 0 ; verticale si x′(t) = 0 et y′(t) ≠ 0."
    ],
    "Géométrie dans l'espace": [
      "Un point de l'espace a trois coordonnées (x ; y ; z) dans un repère.",
      "Produit scalaire : u→·v→ = xx′ + yy′ + zz′ ; u→ ⊥ v→ ⇔ u→·v→ = 0.",
      "Représentation paramétrique d'une droite : M = A + t·u→ (t réel).",
      "Équation cartésienne d'un plan : ax + by + cz + d = 0, où (a ; b ; c) est un vecteur normal.",
      "Distance de A(x₀ ; y₀ ; z₀) au plan : |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)."
    ]
  }
};
