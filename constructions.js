// =====================================================================
// MathSuivi — constructions géométriques
// Pour chaque chapitre de géométrie : des constructions à faire avec les
// instruments (geometrie.js). Les premières sont celles du cahier de maths,
// puis l'outil en fabrique sans fin, avec d'autres nombres.
//
// « spec » dit ce que la figure doit contenir (vérifié automatiquement) :
//   seg=6      un segment de 6 cm          cercle=3   un cercle de rayon 3 cm
//   angle=60   un angle de 60°             perp       deux droites perpendiculaires
//   para       deux droites parallèles     milieu     le milieu d'un segment, marqué
// Les points (« le point M ») et les droites (« (D) ») cités dans l'énoncé
// doivent aussi être nommés sur la figure.
// =====================================================================
const Constructions = (function () {
  const alea = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  const choix = function (liste) { return liste[Math.floor(Math.random() * liste.length)]; };
  const virgule = function (x) { return String(Math.round(x * 100) / 100).replace(".", ","); };

  // ---------- Constructions fixes (celles du cahier de maths) ----------
  const fixes = {
    "6e": {
      "Éléments de géométrie": [
        { niveau: 2, enonce: "Construis un segment [AB] de longueur 6 cm.", spec: "seg=6",
          aide: "Pose la règle. Marque A sur la graduation 0 et B sur la bonne graduation, trace le segment le long de la règle, puis nomme A et B.",
          correction: "On place A, puis B à 6 cm de A sur la règle." },
        { niveau: 3, enonce: "Construis un segment [AB] de 6 cm, puis place son milieu M.", spec: "seg=6&milieu",
          aide: "Le milieu est à la moitié de la longueur : mesure-la avec la règle, ou trace au compas deux cercles de même rayon centrés en A et en B, puis la droite qui passe par leurs deux points communs. Marque M et nomme-le.",
          correction: "Le milieu M est sur [AB], à 3 cm de A et à 3 cm de B." },
        { niveau: 3, enonce: "Trace une droite (D), place un point E en dehors, puis trace la droite (Δ) qui passe par E et qui est parallèle à (D).", spec: "para",
          aide: "Avec l'équerre, trace la perpendiculaire à (D) qui passe par E, puis la perpendiculaire à cette droite qui passe par E. Nomme (D), E et (Δ).",
          correction: "(Δ) passe par E et ne coupe jamais (D)." }
      ],
      "Angles": [
        { niveau: 2, enonce: "Construis un angle de 60°.", spec: "angle=60",
          aide: "Trace un premier côté avec la règle. Pose le centre du rapporteur sur le sommet et le 0 sur ce côté, marque un point à la bonne graduation, puis trace le deuxième côté.",
          correction: "Les deux côtés partent du même sommet et forment 60°." },
        { niveau: 2, enonce: "Construis un angle droit avec l'équerre.", spec: "perp",
          aide: "Trace un côté avec la règle. Pose l'angle droit de l'équerre sur une extrémité, un côté de l'équerre le long de ton trait, puis trace le long de l'autre côté.",
          correction: "Deux droites perpendiculaires forment un angle de 90°." },
        { niveau: 3, enonce: "Construis un angle obtus de 120°.", spec: "angle=120",
          aide: "Avec le rapporteur : centre sur le sommet, 0 sur le premier côté. Lis la graduation qui part de ce 0.",
          correction: "120° est entre 90° et 180° : c'est un angle obtus." },
        { niveau: 3, enonce: "Construis un angle de 80°, puis sa bissectrice (deux angles de 40°).", spec: "angle=80&angle=40",
          aide: "Avec le rapporteur, marque aussi un point à la moitié de l'angle, puis trace la demi-droite du sommet jusqu'à ce point.",
          correction: "La bissectrice partage 80° en deux angles de 40°." }
      ]
    },
    "3e": {
      "Produit d'un vecteur par un réel": [
        { niveau: 2, enonce: "Trace un segment [AB] de 4 cm, puis un segment [CD] parallèle à [AB] et de longueur 8 cm (ainsi CD→ = 2·AB→).", spec: "seg=4&seg=8&para",
          aide: "Trace [AB]. Avec l'équerre, construis une parallèle à (AB) (deux perpendiculaires successives), puis mesure [CD] sur cette parallèle avec la règle.",
          correction: "[CD] a la même direction que [AB] et une longueur double." }
      ],
      "Coordonnées d'un vecteur": [
        { niveau: 3, enonce: "Sur le quadrillage (1 carreau = 1 cm), trace le segment qui représente le vecteur (3 ; 4) : 3 carreaux vers la droite et 4 vers le haut.", spec: "seg=5",
          aide: "Marque un point sur un croisement du quadrillage. Compte les carreaux pour marquer le deuxième point, puis relie les deux points avec la règle.",
          correction: "Le segment mesure 5 cm : c'est la norme de (3 ; 4), car 3² + 4² = 25." }
      ],
      "Racines carrées": [
        { niveau: 3, enonce: "Construis deux côtés perpendiculaires de 3 cm d'un carré, puis sa diagonale : elle mesure 3√2 ≈ 4,24 cm.", spec: "seg=3&perp&seg=4,24",
          aide: "Avec l'équerre, marque 3 cm sur chaque côté de l'angle droit et trace ces deux côtés. Relie ensuite les deux extrémités avec la règle.",
          correction: "d = √(3² + 3²) = √18 = 3√2 ≈ 4,24 cm." }
      ]
    }
  };

  // ---------- Constructions fabriquées sans fin ----------
  const triplets = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
  const fabriques = {
    "6e": {
      "Éléments de géométrie": [
        function () { let L = alea(3, 9); return { niveau: 1, enonce: "Construis un segment [EF] de longueur " + L + " cm.", spec: "seg=" + L,
          aide: "Pose la règle, marque E sur le 0 et F sur la graduation " + L + ", trace le long de la règle, puis nomme E et F.", correction: "EF = " + L + " cm." }; },
        function () { let L = 2 * alea(2, 5); return { niveau: 2, enonce: "Construis un segment [RS] de " + L + " cm, puis place son milieu I.", spec: "seg=" + L + "&milieu",
          aide: "Le milieu est à la moitié de la longueur. Marque-le, puis nomme-le I.", correction: "I est sur [RS], à " + (L / 2) + " cm de R et de S." }; },
        function () { return { niveau: 2, enonce: "Trace une droite (D) et un point A qui n'est pas sur (D). Trace la droite (Δ) qui passe par A et qui est perpendiculaire à (D).", spec: "perp",
          aide: "Pose un côté de l'angle droit de l'équerre le long de (D), fais-la glisser jusqu'à A, puis trace le long de l'autre côté. Nomme (D), A et (Δ).", correction: "(Δ) passe par A et coupe (D) en formant un angle droit." }; },
        function () { return { niveau: 3, enonce: "Trace une droite (L), place un point B en dehors, puis trace la droite (L′) qui passe par B et qui est parallèle à (L).", spec: "para",
          aide: "Deux perpendiculaires successives avec l'équerre : la perpendiculaire à (L) passant par B, puis la perpendiculaire à celle-ci passant par B.", correction: "(L′) passe par B et ne coupe jamais (L)." }; }
      ],
      "Angles": [
        function () { let a = 5 * alea(4, 17); return { niveau: a < 90 ? 1 : 2, enonce: "Construis un angle de " + a + "°.", spec: "angle=" + a,
          aide: "Trace un premier côté. Rapporteur : centre sur le sommet, 0 sur ce côté. Marque un point à " + a + "°, puis trace le deuxième côté.", correction: "Un angle " + (a < 90 ? "aigu" : a > 90 ? "obtus" : "droit") + " de " + a + "°." }; },
        function () { let a = 10 * alea(5, 16); return { niveau: 3, enonce: "Construis un angle de " + a + "°, puis sa bissectrice (deux angles de " + (a / 2) + "°).", spec: "angle=" + a + "&angle=" + (a / 2),
          aide: "Avec le rapporteur, marque aussi un point à " + (a / 2) + "°, puis trace la demi-droite du sommet jusqu'à ce point.", correction: "La bissectrice partage " + a + "° en deux angles de " + (a / 2) + "°." }; }
      ],
      "Cercle et disque": [
        function () { let r = alea(2, 5); return { niveau: 1, enonce: "Place un point O, puis trace le cercle de centre O et de rayon " + r + " cm.", spec: "cercle=" + r,
          aide: "Écarte le compas de " + r + " cm sur la règle, pique la pointe sur O et fais un tour complet.", correction: "Tous les points du cercle sont à " + r + " cm de O." }; },
        function () { let d = 2 * alea(2, 5); return { niveau: 2, enonce: "Place un point O, puis trace le cercle de centre O et de diamètre " + d + " cm.", spec: "cercle=" + (d / 2),
          aide: "Le rayon est la moitié du diamètre.", correction: "Rayon = " + d + " ÷ 2 = " + (d / 2) + " cm." }; }
      ],
      "Médiatrice": [
        function () { let L = 2 * alea(2, 5); return { niveau: 2, enonce: "Trace un segment [AB] de " + L + " cm, puis sa médiatrice. Marque son milieu M.", spec: "seg=" + L + "&milieu&perp",
          aide: "Au compas : deux arcs de même rayon (plus de la moitié de AB) centrés en A et en B. Trace la droite qui passe par leurs deux points communs, puis marque M.", correction: "La médiatrice coupe [AB] en son milieu M, à angle droit." }; }
      ],
      "Triangle": [
        function () { let a, b, c; do { a = alea(3, 8); b = alea(3, 8); c = alea(3, 8); } while (a + b <= c || a + c <= b || b + c <= a);
          return { niveau: 2, enonce: "Construis un triangle ABC tel que AB = " + a + " cm, BC = " + b + " cm et AC = " + c + " cm.", spec: "seg=" + a + "&seg=" + b + "&seg=" + c,
            aide: "Trace [AB]. Au compas, un arc de centre B et de rayon " + b + " cm, puis un arc de centre A et de rayon " + c + " cm : leur point commun est C.", correction: "C est à " + b + " cm de B et à " + c + " cm de A." }; },
        function () { let t = choix(triplets.slice(0, 1)); return { niveau: 3, enonce: "Construis un triangle rectangle dont les côtés de l'angle droit mesurent " + t[0] + " cm et " + t[1] + " cm. Trace le troisième côté.", spec: "seg=" + t[0] + "&seg=" + t[1] + "&perp&seg=" + t[2],
          aide: "Trace les deux côtés de l'angle droit avec l'équerre, puis relie leurs extrémités.", correction: "Le troisième côté mesure " + t[2] + " cm." }; }
      ],
      "Parallélogramme": [
        function () { let a = alea(4, 7), b = alea(2, 4); return { niveau: 3, enonce: "Construis un parallélogramme ABCD avec AB = " + a + " cm et BC = " + b + " cm.", spec: "seg=" + a + "&seg=" + b + "&seg=" + a + "&seg=" + b + "&para",
          aide: "Trace [AB] et [BC]. Les côtés opposés sont parallèles et de même longueur : trace [DC] parallèle à [AB] et [AD] parallèle à [BC].", correction: "AB = DC = " + a + " cm et BC = AD = " + b + " cm." }; }
      ],
      "Trapèze": [
        function () { let B = alea(6, 8), b = alea(3, 5); return { niveau: 2, enonce: "Construis un trapèze dont les bases mesurent " + B + " cm et " + b + " cm.", spec: "seg=" + B + "&seg=" + b + "&para",
          aide: "Trace la grande base, puis une droite parallèle avec l'équerre, et mesure la petite base sur cette parallèle. Relie les extrémités.", correction: "Les deux bases sont parallèles." }; }
      ]
    },
    "3e": {
      "Produit d'un vecteur par un réel": [
        function () { let a = alea(2, 4), k = alea(2, 3); return { niveau: 2, enonce: "Trace un segment [AB] de " + a + " cm, puis un segment [CD] parallèle à [AB] et de longueur " + (k * a) + " cm (ainsi CD→ = " + k + "·AB→).", spec: "seg=" + a + "&seg=" + (k * a) + "&para",
          aide: "Construis une parallèle à (AB) avec l'équerre, puis mesure [CD] dessus.", correction: "‖CD→‖ = " + k + " × " + a + " = " + (k * a) + " cm." }; }
      ],
      "Coordonnées d'un vecteur": [
        function () { let t = choix([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]); return { niveau: 3, enonce: "Sur le quadrillage (1 carreau = 1 cm), trace le segment qui représente le vecteur (" + t[0] + " ; " + t[1] + ").", spec: "seg=" + t[2],
          aide: "Pars d'un croisement du quadrillage : " + t[0] + " carreaux vers la droite, " + t[1] + " vers le haut.", correction: "Norme = √(" + t[0] + "² + " + t[1] + "²) = " + t[2] + " cm." }; }
      ],
      "Racines carrées": [
        function () { let c = alea(2, 5), d = c * Math.SQRT2; return { niveau: 3, enonce: "Construis deux côtés perpendiculaires de " + c + " cm d'un carré, puis sa diagonale (elle mesure " + c + "√2 ≈ " + virgule(d) + " cm).", spec: "seg=" + c + "&perp&seg=" + virgule(d),
          aide: "Avec l'équerre, trace deux côtés de " + c + " cm qui forment un angle droit, puis relie leurs extrémités.", correction: "d = √(" + c + "² + " + c + "²) = " + c + "√2 ≈ " + virgule(d) + " cm." }; }
      ],
      "Théorème de Pythagore": [
        function () { let t = choix(triplets); if (t[2] > 10) t = triplets[0]; return { niveau: 2, enonce: "Construis un triangle ABC rectangle en A avec AB = " + t[0] + " cm et AC = " + t[1] + " cm, puis trace [BC].", spec: "seg=" + t[0] + "&seg=" + t[1] + "&perp&seg=" + t[2],
          aide: "Angle droit en A avec l'équerre, puis mesure AB et AC. Relie B et C.", correction: "BC² = " + t[0] + "² + " + t[1] + "² = " + (t[2] * t[2]) + ", donc BC = " + t[2] + " cm." }; }
      ],
      "Droite et cercle": [
        function () { let r = alea(2, 4); return { niveau: 3, enonce: "Place un point O et trace le cercle de centre O et de rayon " + r + " cm. Trace un rayon [OA], puis la tangente au cercle en A.", spec: "cercle=" + r + "&seg=" + r + "&perp",
          aide: "La tangente en A est perpendiculaire au rayon [OA] : utilise l'équerre en A.", correction: "La tangente en A est perpendiculaire à [OA]." }; }
      ]
    }
  };

  // ---------- « Calcule, puis construis » ----------
  // Dans les chapitres sans figure au programme, la construction sert à
  // contrôler un calcul du chapitre : la longueur à tracer est le résultat.
  const seg = function (niveau, calcul, L, correction) {
    return { niveau: niveau, enonce: "Calcule " + calcul + ", puis construis un segment [AB] dont la longueur, en cm, est égale à ce résultat.", spec: "seg=" + virgule(L),
      aide: "Fais d'abord le calcul au brouillon. Ensuite, pose la règle, place A sur le 0 et B sur la graduation trouvée, puis nomme A et B.", correction: correction + " : [AB] mesure " + virgule(L) + " cm." };
  };
  const cercle = function (niveau, calcul, R, correction) {
    return { niveau: niveau, enonce: "Calcule " + calcul + ", puis place un point O et trace le cercle de centre O dont le rayon, en cm, est égal à ce résultat.", spec: "cercle=" + virgule(R),
      aide: "Fais d'abord le calcul au brouillon. Ouvre ensuite le compas de cet écartement sur la règle, pique en O et trace le cercle.", correction: correction + " : le cercle a un rayon de " + virgule(R) + " cm." };
  };
  const calculs = {
    "6e": {
      "Numération": [
        function () { let d = alea(2, 9), n = alea(1, 9) * 1000 + d * 10 + alea(0, 9) + alea(1, 9) * 100; n = Math.floor(n / 100) * 100 + d * 10 + (n % 10); return seg(1, "le chiffre des dizaines de " + n.toLocaleString("fr-FR"), d, "Le chiffre des dizaines de " + n.toLocaleString("fr-FR") + " est " + d); },
        function () { let L = alea(3, 11); return seg(2, "le nombre de centimètres dans " + virgule(L / 10) + " dm", L, virgule(L / 10) + " dm = " + L + " cm"); },
        function () { let L = alea(3, 10); return seg(2, "le nombre de centimètres dans " + (L * 10) + " mm", L, (L * 10) + " mm = " + L + " cm"); }
      ],
      "Opérations": [
        function () { let a = alea(2, 6), b = alea(2, 6); return seg(1, a + " + " + b, a + b, a + " + " + b + " = " + (a + b)); },
        function () { let a = alea(2, 4), b = alea(2, 3); return seg(2, a + " × " + b, a * b, a + " × " + b + " = " + (a * b)); },
        function () { let q = alea(3, 9), d = alea(2, 5); return seg(2, (q * d) + " ÷ " + d, q, (q * d) + " ÷ " + d + " = " + q); },
        function () { let a = alea(1, 4), b = alea(2, 3), c = alea(1, 2); return seg(3, a + " + " + b + " × " + c, a + b * c, "On multiplie d'abord : " + a + " + " + (b * c) + " = " + (a + b * c)); },
        function () { let a = alea(4, 9) + 0.5, b = alea(1, 3) - 0.5; b = b < 0.5 ? 1.5 : b; return seg(2, virgule(a) + " + " + virgule(b), a + b, virgule(a) + " + " + virgule(b) + " = " + virgule(a + b)); }
      ]
    },
    "3e": {
      "Nombres réels": [
        function () { let n = alea(3, 10); return seg(1, "|−" + n + "|", n, "|−" + n + "| = " + n); },
        function () { let a = alea(2, 6), b = alea(3, 6); return seg(2, "|" + a + " − " + (a + b) + "|", b, "|" + a + " − " + (a + b) + "| = |−" + b + "| = " + b); },
        function () { let n = alea(2, 3); return seg(2, "2^" + n + " + 2", Math.pow(2, n) + 2, "2^" + n + " + 2 = " + Math.pow(2, n) + " + 2 = " + (Math.pow(2, n) + 2)); },
        function () { let r = alea(2, 5); return cercle(2, "√" + (r * r), r, "√" + (r * r) + " = " + r); },
        function () { let a = alea(2, 3), b = alea(2, 3); return seg(3, "(−" + a + ") × (−" + b + ")", a * b, "(−" + a + ") × (−" + b + ") = " + (a * b) + ", car moins par moins donne plus"); }
      ]
    }
  };
  const statistiques = [
    function () { let m = alea(4, 8), e = alea(1, 3); return seg(2, "la moyenne de la série " + (m - e) + " ; " + m + " ; " + (m + e), m, "(" + (m - e) + " + " + m + " + " + (m + e) + ") ÷ 3 = " + m); },
    function () { let v = [alea(2, 4), alea(5, 7), alea(8, 9), alea(10, 12), alea(2, 12)].sort(function (x, y) { return x - y; }); return seg(2, "la médiane de la série " + v.join(" ; "), v[2], "La série est rangée et compte 5 valeurs : la médiane est la 3e, " + v[2]); },
    function () { let a = alea(2, 5), e = alea(4, 8); return seg(1, "l'étendue de la série " + a + " ; " + (a + 2) + " ; " + (a + e), e, (a + e) + " − " + a + " = " + e); }
  ];
  const suites = [
    function () { let u0 = alea(1, 4), r = alea(2, 3), n = 2; return seg(2, "u" + n + " pour la suite arithmétique de premier terme u0 = " + u0 + " et de raison " + r, u0 + n * r, "u" + n + " = u0 + " + n + "r = " + u0 + " + " + (n * r) + " = " + (u0 + n * r)); },
    function () { let u0 = alea(1, 3), q = 2, n = alea(2, 2); return seg(3, "u" + n + " pour la suite géométrique de premier terme u0 = " + u0 + " et de raison " + q, u0 * Math.pow(q, n), "u" + n + " = u0 × q^" + n + " = " + u0 + " × " + Math.pow(q, n) + " = " + (u0 * Math.pow(q, n))); },
    function () { let a = alea(1, 3), b = alea(2, 5); return seg(2, "u1 pour la suite définie par u0 = " + b + " et u(n+1) = u(n) + " + a, a + b, "u1 = u0 + " + a + " = " + (a + b)); }
  ];
  const limites = [
    function () { let a = alea(3, 9), b = alea(1, 5), c = alea(2, 6); return seg(2, "la limite de (" + a + "x + " + b + ") / (x + " + c + ") quand x tend vers +∞", a, "On garde les termes de plus haut degré : " + a + "x / x = " + a); },
    function () { let a = alea(2, 6), b = alea(1, 4); return seg(2, "la limite de " + a + " + " + b + "/x quand x tend vers +∞", a, b + "/x tend vers 0, donc la limite vaut " + a); },
    function () { let x = alea(1, 3), b = alea(1, 3); return seg(1, "la limite de x² + " + b + " quand x tend vers " + x, x * x + b, x + "² + " + b + " = " + (x * x + b)); }
  ];
  const derivation = [
    function () { let a = alea(2, 4); return seg(2, "f′(" + a + ") pour f(x) = x²", 2 * a, "f′(x) = 2x, donc f′(" + a + ") = " + (2 * a)); },
    function () { let a = alea(2, 6), b = alea(1, 9); return seg(1, "f′(x) pour f(x) = " + a + "x + " + b, a, "La dérivée d'une fonction affine est son coefficient : " + a); },
    function () { let a = alea(1, 2); return seg(3, "f′(" + a + ") pour f(x) = x³", 3 * a * a, "f′(x) = 3x², donc f′(" + a + ") = " + (3 * a * a)); }
  ];
  const fonctions = [
    function () { let a = alea(1, 3), b = alea(1, 3); return seg(1, "f(" + a + ") pour f(x) = x² + " + b, a * a + b, "f(" + a + ") = " + (a * a) + " + " + b + " = " + (a * a + b)); },
    function () { let a = alea(2, 6); return seg(2, "la valeur où f(x) = (x − " + a + ")² atteint son minimum", a, "Un carré est minimal quand il est nul : x = " + a); },
    function () { let a = alea(2, 3); return seg(3, "le maximum de f(x) = −x² + " + (2 * a) + "x sur ℝ", a * a, "f′(x) = −2x + " + (2 * a) + " s'annule en x = " + a + ", et f(" + a + ") = " + (a * a)); }
  ];
  const primitives = [
    function () { let b = alea(2, 3); return seg(2, "l'intégrale de 0 à " + b + " de 2x dx", b * b, "Une primitive de 2x est x², donc " + b + "² − 0 = " + (b * b)); },
    function () { let k = alea(2, 4), b = alea(2, 3); return seg(1, "l'intégrale de 0 à " + b + " de " + k + " dx", k * b, "Une primitive de " + k + " est " + k + "x, donc " + k + " × " + b + " = " + (k * b)); },
    function () { let a = alea(2, 3); return seg(3, "F(" + a + ") où F est la primitive de f(x) = 2x + 1 qui vaut 0 en 0", a * a + a, "F(x) = x² + x, donc F(" + a + ") = " + (a * a + a)); }
  ];
  calculs["Tle A"] = { "Statistiques": statistiques, "Suites numériques": suites, "Limites": limites, "Dérivation": derivation };
  calculs["Tle D"] = { "Suites numériques": suites, "Statistiques": statistiques, "Étude de fonctions": fonctions, "Primitives et intégrales": primitives };
  Object.keys(calculs).forEach(function (c) {
    fabriques[c] = fabriques[c] || {};
    Object.keys(calculs[c]).forEach(function (ch) {
      if (!fabriques[c][ch] && !(fixes[c] && fixes[c][ch])) fabriques[c][ch] = calculs[c][ch];
    });
  });

  return {
    // Ce chapitre a-t-il des constructions ?
    existe: function (classe, chapitre) {
      return !!((fixes[classe] && fixes[classe][chapitre]) || (fabriques[classe] && fabriques[classe][chapitre]));
    },
    // La construction numéro n. « ordre » est l'ordre (tiré au hasard) des
    // constructions du cahier ; elles sont mélangées avec des constructions
    // fabriquées, pour que deux élèves n'aient pas la même suite.
    numero: function (classe, chapitre, n, ordre) {
      let f = (fixes[classe] && fixes[classe][chapitre]) || [];
      let g = (fabriques[classe] && fabriques[classe][chapitre]) || [];
      ordre = ordre || f.map(function (x, i) { return i; });
      this._pos = this._pos || 0;
      if (n === 0) { this._pos = 0; }
      if (this._pos < f.length && (g.length === 0 || Math.random() < 0.6)) {
        let item = Object.assign({}, f[ordre[this._pos]]);
        this._pos = this._pos + 1;
        return item;
      }
      if (g.length === 0) {
        return f.length ? Object.assign({}, f[Math.floor(Math.random() * f.length)]) : null;
      }
      return choix(g)();
    },
    nombreFixes: function (classe, chapitre) {
      return ((fixes[classe] && fixes[classe][chapitre]) || []).length;
    },
    chapitres: function () {
      let l = [];
      [fixes, fabriques].forEach(function (src) {
        Object.keys(src).forEach(function (c) { Object.keys(src[c]).forEach(function (ch) { if (l.indexOf(c + " / " + ch) < 0) l.push(c + " / " + ch); }); });
      });
      return l;
    }
  };
})();
