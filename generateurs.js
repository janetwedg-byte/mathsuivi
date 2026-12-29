// =====================================================
// GÉNÉRATEURS DE QUESTIONS ET D'EXERCICES
// L'outil fabrique lui-même ses questions, sans fin : les nombres et les
// situations changent à chaque fois, et la bonne réponse est CALCULÉE
// (jamais recopiée), avec les erreurs typiques des élèves.
//
// Gen.question(notion, niveau)  → une question sur une notion de la carte
//                                 (niveau 1 facile, 2 moyen, 3 difficile)
// Gen.exercice(classe, chapitre) → un exercice en plusieurs questions liées,
//                                 dans le style des devoirs
// Pour ajouter une fabrique : copiez un bloc et changez-le.
// =====================================================
const Gen = (function () {

  // ---------- Outils ----------
  function alea(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function choix(liste) { return liste[Math.floor(Math.random() * liste.length)]; }
  function signe() { return Math.random() < 0.5 ? -1 : 1; }
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { let t = a % b; a = b; b = t; } return a || 1; }
  function arrondi(x) { return Math.round(x * 1e6) / 1e6; }

  // Écriture française : 1 250 ; 3,75 ; −4
  function nb(x) {
    x = arrondi(x);
    let parties = String(Math.abs(x)).split(".");
    let entier = parties[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
    return (x < 0 ? "−" : "") + entier + (parties[1] ? "," + parties[1] : "");
  }
  function par(x) { return x < 0 ? "(" + nb(x) + ")" : nb(x); }   // (−4) entre parenthèses
  function rep(x) { return String(arrondi(x)); }                    // réponse attendue (comparée après nettoyage)

  // Fractions
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    let g = pgcd(n, d);
    n = n / g; d = d / g;
    return d === 1 ? String(n) : n + "/" + d;
  }
  function fracTexte(n, d) { return frac(n, d).replace("-", "−"); }
  function fracBrute(n, d) { return (n < 0 ? "-" : "") + Math.abs(n) + "/" + d; }   // non simplifiée (pour les erreurs)

  // Exposants : 10⁻²
  const EXPOSANTS = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function exp(n) { return String(n).split("").map(function (c) { return EXPOSANTS[c]; }).join(""); }
  function ind(n) { return String(n).split("").map(function (c) { return "₀₁₂₃₄₅₆₇₈₉"[c]; }).join(""); }   // u₁₂

  const PRENOMS = ["Awa", "Moussa", "Issa", "Mariam", "Arsène", "Fatim", "Boukary", "Salif", "Aminata", "Rasmané", "Adama", "Habibou", "Ousmane", "Safiatou", "Wendyam", "Rokia"];
  const LETTRES = "ABCDEFGHKLMNPRST".split("");
  function deuxLettres() { let a = choix(LETTRES), b; do { b = choix(LETTRES); } while (b === a); return [a, b]; }

  // Construit une question. « erreurs » : liste de [valeur, type] ou [valeur, type, notion].
  // Les erreurs égales à la bonne réponse ou en double sont retirées.
  function q(notion, enonce, bonnes, erreurs, indices, correction, autres) {
    bonnes = [].concat(bonnes).map(String);
    let norme = function (t) { return String(t).toLowerCase().replace(/−/g, "-").replace(/\s/g, "").replace(/,/g, "."); };
    let vues = bonnes.map(norme);
    let liste = [];
    (erreurs || []).forEach(function (e) {
      if (e[0] === undefined || e[0] === null) return;
      let v = String(e[0]);
      if (v === "NaN" || v === "Infinity" || vues.includes(norme(v))) return;
      vues.push(norme(v));
      let err = { reponse: v, type: e[1] };
      if (e[2]) err.notion = e[2];
      liste.push(err);
    });
    let item = { enonce: enonce, reponses: bonnes, erreurs: liste, indices: indices || [], correction: correction || "", notion: notion, genere: true };
    return Object.assign(item, autres || {});
  }

  // Calculs « sans retenue » (erreur fréquente)
  function chiffres(n) { return String(n).split("").reverse().map(Number); }
  function additionSansRetenue(a, b) {
    let x = chiffres(a), y = chiffres(b), r = [];
    for (let i = 0; i < Math.max(x.length, y.length); i++) r.push(((x[i] || 0) + (y[i] || 0)) % 10);
    return Number(r.reverse().join(""));
  }
  function soustractionSansRetenue(a, b) {
    let x = chiffres(a), y = chiffres(b), r = [];
    for (let i = 0; i < x.length; i++) r.push(Math.abs((x[i] || 0) - (y[i] || 0)));
    return Number(r.reverse().join(""));
  }
  function produitSansRetenue(a, k) {
    return Number(chiffres(a).map(function (c) { return (c * k) % 10; }).reverse().join(""));
  }
  function avecRetenueAddition(a, b) { return additionSansRetenue(a, b) !== a + b; }

  // =====================================================
  // FABRIQUES PAR NOTION
  // =====================================================
  const Q = {};

  // ---------- 6e ----------
  Q.numeration = function (niv) {
    let taille = niv + 3;
    let n = alea(Math.pow(10, taille - 1), Math.pow(10, taille) - 1);
    let rangs = ["unités", "dizaines", "centaines", "milliers", "dizaines de mille", "centaines de mille"];
    let k = alea(0, Math.min(taille - 1, niv + 1));
    let c = chiffres(n);
    if (niv === 3 && k > 0 && Math.random() < 0.5) {
      let combien = Math.floor(n / Math.pow(10, k));
      return q("numeration", "Quel est le nombre de " + rangs[k] + " dans " + nb(n) + " ?", rep(combien),
        [[c[k], "chiffre_nombre"]],
        ["Le nombre de " + rangs[k] + " compte toutes les " + rangs[k] + ", pas seulement un chiffre.", "Cache les chiffres à droite du rang des " + rangs[k] + "."],
        "Dans " + nb(n) + ", il y a " + nb(combien) + " " + rangs[k] + ".");
    }
    return q("numeration", "Dans " + nb(n) + ", quel est le chiffre des " + rangs[k] + " ?", rep(c[k]),
      [[c[k + 1], "rang"], [c[k - 1], "rang"], [Math.floor(n / Math.pow(10, k)), "chiffre_nombre"]],
      ["Compte les rangs en partant de la droite : unités, dizaines, centaines…", "Le chiffre des " + rangs[k] + " est le " + (k + 1) + "e chiffre en partant de la droite."],
      "Le chiffre des " + rangs[k] + " de " + nb(n) + " est " + c[k] + ".");
  };

  Q.addition = function (niv) {
    let a, b;
    do { a = alea(Math.pow(10, niv), Math.pow(10, niv + 1) - 1); b = alea(Math.pow(10, niv), Math.pow(10, niv + 1) - 1); } while (!avecRetenueAddition(a, b));
    return q("addition", "Calcule : " + nb(a) + " + " + nb(b), rep(a + b),
      [[additionSansRetenue(a, b), "retenue"], [Math.abs(a - b), "operation"]],
      ["Pose l'addition en alignant les unités.", "Quand une colonne dépasse 9, écris les unités et retiens 1 dans la colonne suivante."],
      nb(a) + " + " + nb(b) + " = " + nb(a + b) + ".");
  };

  Q.soustraction = function (niv) {
    let a, b;
    do { a = alea(Math.pow(10, niv), Math.pow(10, niv + 1) - 1); b = alea(Math.pow(10, niv - 1), a - 1); } while (soustractionSansRetenue(a, b) === a - b);
    return q("soustraction", "Calcule : " + nb(a) + " − " + nb(b), rep(a - b),
      [[soustractionSansRetenue(a, b), "soustraction"], [a + b, "operation"]],
      ["Pose la soustraction en alignant les unités.", "Si le chiffre du haut est plus petit, ajoute 10 en haut et 1 au chiffre du bas de la colonne suivante."],
      nb(a) + " − " + nb(b) + " = " + nb(a - b) + ". Vérification : " + nb(a - b) + " + " + nb(b) + " = " + nb(a) + ".");
  };

  Q.tables = function (niv) {
    let bornes = [[2, 5], [3, 9], [6, 9]][niv - 1];
    let a = alea(bornes[0], bornes[1]), b = alea(2, 9);
    return q("tables", "Calcule : " + a + " × " + b, rep(a * b),
      [[a + b, "operation"], [a * (b + 1), "table"], [a * (b - 1), "table"]],
      ["C'est la table de " + a + ".", a + " × " + b + ", c'est " + a + " ajouté " + b + " fois."],
      a + " × " + b + " = " + a * b + ".");
  };

  Q.multiplication = function (niv) {
    if (niv === 3) {
      let a = alea(12, 99), b = alea(12, 49);
      let u = b % 10, d = Math.floor(b / 10);
      return q("multiplication", "Calcule : " + a + " × " + b, rep(a * b),
        [[a * u + a * d, "zero"], [a + b, "operation"]],
        ["Multiplie d'abord " + a + " par " + u + ", puis par " + d + " dizaine(s).", "N'oublie pas le zéro (le décalage) pour la ligne des dizaines."],
        a + " × " + b + " = " + a + " × " + u + " + " + a + " × " + d * 10 + " = " + nb(a * u) + " + " + nb(a * d * 10) + " = " + nb(a * b) + ".");
    }
    let a, k;
    do { a = niv === 1 ? alea(12, 99) : alea(102, 999); k = alea(3, 9); } while (produitSansRetenue(a, k) === a * k);
    return q("multiplication", "Calcule : " + nb(a) + " × " + k, rep(a * k),
      [[produitSansRetenue(a, k), "retenue"], [a + k, "operation"]],
      ["Commence par les unités : " + (a % 10) + " × " + k + ".", "Ajoute la retenue au produit suivant."],
      nb(a) + " × " + k + " = " + nb(a * k) + ".");
  };

  Q.division = function (niv) {
    let b = alea(2, 9), qt = alea(3, [12, 25, 99][niv - 1]), a = b * qt;
    return q("division", "Calcule : " + nb(a) + " ÷ " + b, rep(qt),
      [[qt + 1, "table"], [qt - 1, "table"], [a - b, "operation"]],
      ["Cherche le nombre qui, multiplié par " + b + ", donne " + nb(a) + ".", "Aide-toi de la table de " + b + "."],
      nb(a) + " ÷ " + b + " = " + qt + " car " + b + " × " + qt + " = " + nb(a) + ".");
  };

  Q.division_euclidienne = function (niv) {
    let b = niv === 3 ? alea(11, 25) : alea(3, 9), qt = alea(niv === 1 ? 3 : 12, niv === 1 ? 12 : 99), r = alea(1, b - 1), a = b * qt + r;
    if (Math.random() < 0.5) {
      return q("division_euclidienne", "Dans la division euclidienne de " + nb(a) + " par " + b + ", quel est le quotient ?", rep(qt),
        [[arrondi(Math.round(a / b * 100) / 100), "division_euclidienne"], [qt + 1, "calcul"]],
        ["Le quotient est un nombre entier : on s'arrête avant la virgule.", "Cherche le plus grand nombre q tel que " + b + " × q ne dépasse pas " + nb(a) + "."],
        nb(a) + " = " + b + " × " + qt + " + " + r + " : le quotient est " + qt + " et le reste " + r + ".");
    }
    return q("division_euclidienne", "Dans la division euclidienne de " + nb(a) + " par " + b + ", quel est le reste ?", rep(r),
      [[qt, "lecture"], [b - r, "calcul"]],
      ["Trouve d'abord le quotient.", "Le reste = " + nb(a) + " − " + b + " × quotient ; il est plus petit que " + b + "."],
      nb(a) + " = " + b + " × " + qt + " + " + r + " : le reste est " + r + ".");
  };

  Q.decimaux = function (niv) {
    if (niv === 3 || (niv === 2 && Math.random() < 0.4)) {
      let a = alea(2, 9), b = alea(2, 9), n1 = alea(1, 2), n2 = 1;
      let x = a / Math.pow(10, n1), y = b / Math.pow(10, n2);
      return q("decimaux", "Calcule : " + nb(x) + " × " + nb(y), rep(x * y),
        [[x * y * 10, "virgule"], [x * y / 10, "virgule"], [x + y, "operation"]],
        ["Calcule d'abord " + a + " × " + b + " sans les virgules.", "Compte le nombre de chiffres après la virgule dans les deux nombres : il y en a " + (n1 + n2) + "."],
        nb(x) + " × " + nb(y) + " = " + nb(x * y) + " (" + a * b + ", puis " + (n1 + n2) + " chiffres après la virgule).");
    }
    let a = alea(11, 99) / 10, b = alea(101, 999) / 100;
    if (niv === 2) {
      let petit = b, grand = arrondi(Math.ceil(petit) + alea(1, 9) + alea(1, 9) / 10);
      return q("decimaux", "Calcule : " + nb(grand) + " − " + nb(petit), rep(grand - petit),
        [[arrondi((grand - petit) * 10), "virgule"], [arrondi((grand - petit) / 10), "virgule"], [grand + petit, "operation"]],
        ["Aligne les virgules, et complète avec des zéros : " + nb(grand) + " = " + grand.toFixed(2).replace(".", ",") + ".", "Soustrais colonne par colonne, en commençant par la droite."],
        nb(grand) + " − " + nb(petit) + " = " + nb(grand - petit) + ".");
    }
    return q("decimaux", "Calcule : " + nb(a) + " + " + nb(b), rep(a + b),
      [[(Math.round(a * 10) + Math.round(b * 100)) / 100, "virgule"], [(Math.round(a * 10) + Math.round(b * 100)) / 10, "virgule"]],
      ["Aligne les virgules l'une sous l'autre.", "Écris " + nb(a) + " = " + a.toFixed(2).replace(".", ",") + " pour avoir autant de chiffres après la virgule."],
      nb(a) + " + " + nb(b) + " = " + nb(a + b) + ".");
  };

  Q.priorites = function (niv) {
    let a = alea(2, 20), b = alea(2, 9), c = alea(2, 9), d = alea(2, 9);
    let formes = [
      function () { return [a + " + " + b + " × " + c, a + b * c, [[(a + b) * c, "priorite"]], "On calcule d'abord " + b + " × " + c + " = " + b * c + ", puis " + a + " + " + b * c + "."]; },
      function () { let x = b * c + alea(1, 30); return [x + " − " + b + " × " + c, x - b * c, [[(x - b) * c, "priorite"]], "On calcule d'abord " + b + " × " + c + " = " + b * c + ", puis " + x + " − " + b * c + "."]; },
      function () { return ["(" + a + " + " + b + ") × " + c, (a + b) * c, [[a + b * c, "priorite"]], "Les parenthèses d'abord : " + a + " + " + b + " = " + (a + b) + ", puis × " + c + "."]; },
      function () { return [a + " × " + b + " + " + c + " × " + d, a * b + c * d, [[(a * b + c) * d, "priorite"]], "Les deux produits d'abord : " + a * b + " + " + c * d + "."]; },
      function () { let x = b * c * alea(1, 4); return [x + " ÷ " + b + " × " + c, x / b * c, [[x / (b * c), "priorite_gauche"]], "Même niveau : de gauche à droite. " + x + " ÷ " + b + " = " + x / b + ", puis × " + c + "."]; }
    ];
    let f = formes[niv === 1 ? alea(0, 2) : niv === 2 ? alea(0, 3) : alea(1, 4)]();
    return q("priorites", "Calcule : " + f[0], rep(f[1]), f[2],
      ["Repère les multiplications, divisions et parenthèses.", "Parenthèses, puis × et ÷, puis + et − ; à égalité, de gauche à droite."],
      f[3] + " Résultat : " + nb(f[1]) + ".");
  };

  Q.operations_inverses = function (niv) {
    let a = alea(2, 9), x = alea(2, 15), b;
    let formes = [
      function () { b = x + a * 3; return ["… + " + a * 3 + " = " + b, b - a * 3, [[b + a * 3, "operation", "operations_inverses"]], "… = " + b + " − " + a * 3]; },
      function () { b = x * a; return ["… × " + a + " = " + b, x, [[b - a, "operation", "operations_inverses"], [b * a, "operation", "operations_inverses"]], "… = " + b + " ÷ " + a]; },
      function () { b = x * a; return [b + " ÷ … = " + a, x, [[b * a, "operation", "operations_inverses"], [b - a, "operation", "operations_inverses"]], "… = " + b + " ÷ " + a]; },
      function () { let c = x * a, k = alea(1, 9); return ["(… − " + k + ") × " + a + " = " + c, x + k, [[x, "operation", "operations_inverses"], [x - k, "operation", "operations_inverses"]], "… − " + k + " = " + c + " ÷ " + a + " = " + x + ", donc … = " + x + " + " + k]; }
    ];
    let f = formes[niv === 1 ? alea(0, 1) : niv === 2 ? alea(0, 2) : alea(2, 3)]();
    return q("operations_inverses", "Complète : " + f[0], rep(f[1]), f[2],
      ["Fais l'opération inverse pour retrouver le nombre caché.", "Vérifie en remplaçant les pointillés par ta réponse."],
      f[3] + " = " + f[1] + ".");
  };

  const ARTICLES = [["cahier", "cahiers", 150, 350], ["stylo", "stylos", 50, 150], ["savon", "savons", 125, 300], ["kg de riz", "kg de riz", 400, 650], ["kg de sucre", "kg de sucre", 500, 800], ["litre d'huile", "litres d'huile", 900, 1300], ["boîte de tomate", "boîtes de tomate", 150, 250]];
  function article() { let a = choix(ARTICLES); return { nom: a[0], noms: a[1], prix: Math.round(alea(a[2], a[3]) / 25) * 25 }; }
  function pluriel(art, n) { return n > 1 ? art.noms : art.nom; }

  Q.probleme_operations = function (niv) {
    let p = choix(PRENOMS), a = article(), b;
    do { b = article(); } while (b.nom === a.nom);
    let n = alea(2, 6), m = alea(2, 6), total = n * a.prix + m * b.prix;
    let forme = niv === 1 ? 0 : alea(0, 2);
    if (forme === 0) {
      return q("probleme_operations", p + " achète " + n + " " + pluriel(a, n) + " à " + nb(a.prix) + " F l'unité et " + m + " " + pluriel(b, m) + " à " + nb(b.prix) + " F l'unité. Combien doit-on payer en tout, en F ?", rep(total),
        [[n * a.prix + b.prix, "lecture", "lire_enonce"], [a.prix + b.prix, "lecture", "lire_enonce"], [(n + m) * (a.prix + b.prix), "operation"]],
        ["Calcule d'abord le prix des " + n + " " + pluriel(a, n) + ".", "Ajoute ensuite le prix des " + m + " " + pluriel(b, m) + "."],
        n + " × " + nb(a.prix) + " + " + m + " × " + nb(b.prix) + " = " + nb(n * a.prix) + " + " + nb(m * b.prix) + " = " + nb(total) + " F.");
    }
    if (forme === 1) {
      let billet = total < 5000 ? 5000 : 10000;
      if (total >= 10000) billet = 20000;
      return q("probleme_operations", p + " doit payer " + nb(total) + " F et donne un billet de " + nb(billet) + " F. Combien lui rend-on, en F ?", rep(billet - total),
        [[billet + total, "operation"], [total, "lecture", "lire_enonce"]],
        ["On rend la différence entre ce qui est donné et ce qui est dû.", "Calcule " + nb(billet) + " − " + nb(total) + "."],
        nb(billet) + " − " + nb(total) + " = " + nb(billet - total) + " F.");
    }
    let k = alea(3, 8), part = alea(15, 60), s = k * part;
    return q("probleme_operations", "On partage " + nb(s) + " mangues entre " + k + " familles, de façon égale. Combien de mangues reçoit chaque famille ?", rep(part),
      [[s - k, "operation"], [s * k, "operation"]],
      ["« Partager de façon égale » : c'est une division.", "Calcule " + nb(s) + " ÷ " + k + "."],
      nb(s) + " ÷ " + k + " = " + part + " mangues par famille.");
  };

  Q.perimetre = function (niv) {
    let L = alea(4, 15), l = alea(2, L - 1), c = alea(3, 12);
    let formes = [
      function () { return ["un carré de côté " + c + " cm", 4 * c, [[c * c, "cours"], [2 * c, "oubli_etape"]], "4 × " + c + " = " + 4 * c]; },
      function () { return ["un rectangle de longueur " + L + " cm et de largeur " + l + " cm", 2 * (L + l), [[L * l, "cours"], [L + l, "oubli_etape"]], "2 × (" + L + " + " + l + ") = " + 2 * (L + l)]; },
      function () { return ["un parallélogramme dont deux côtés consécutifs mesurent " + L + " cm et " + l + " cm", 2 * (L + l), [[L + l, "oubli_etape"], [L * l, "cours"]], "les côtés opposés sont égaux : 2 × (" + L + " + " + l + ") = " + 2 * (L + l)]; },
      function () { let a = alea(3, 9), b = alea(3, 9), d = alea(Math.abs(a - b) + 1, a + b - 1); return ["un triangle de côtés " + a + " cm, " + b + " cm et " + d + " cm", a + b + d, [[a * b * d, "cours"], [a + b, "oubli_etape"]], a + " + " + b + " + " + d + " = " + (a + b + d)]; }
    ];
    let f = formes[niv === 1 ? alea(0, 1) : alea(0, 3)]();
    return q("perimetre", "Quel est le périmètre d'" + f[0] + ", en cm ?", rep(f[1]), f[2],
      ["Le périmètre, c'est le tour de la figure.", "Additionne les longueurs de tous les côtés."],
      "Périmètre : " + f[3] + " cm.");
  };

  Q.longueurs = function (niv) {
    let L = deuxLettres(), A = L[0], B = L[1], C;
    do { C = choix(LETTRES); } while (C === A || C === B);
    let ab = niv === 1 ? alea(2, 9) : alea(15, 95) / 10, bc = niv === 1 ? alea(2, 9) : alea(15, 95) / 10;
    let forme = alea(0, 2);
    if (forme === 0) {
      return q("longueurs", A + ", " + B + " et " + C + " sont alignés dans cet ordre, avec " + A + B + " = " + nb(ab) + " cm et " + B + C + " = " + nb(bc) + " cm. Combien mesure " + A + C + ", en cm ?", rep(ab + bc),
        [[Math.abs(ab - bc), "geometrie"]],
        ["Fais un dessin à main levée.", A + C + " = " + A + B + " + " + B + C + "."],
        A + C + " = " + nb(ab) + " + " + nb(bc) + " = " + nb(ab + bc) + " cm.");
    }
    if (forme === 1) {
      let ac = arrondi(ab + bc);
      return q("longueurs", A + ", " + B + " et " + C + " sont alignés dans cet ordre, avec " + A + C + " = " + nb(ac) + " cm et " + A + B + " = " + nb(ab) + " cm. Combien mesure " + B + C + ", en cm ?", rep(bc),
        [[ac + ab, "geometrie"]],
        ["Fais un dessin à main levée : " + B + C + " est une partie de " + A + C + ".", B + C + " = " + A + C + " − " + A + B + "."],
        B + C + " = " + nb(ac) + " − " + nb(ab) + " = " + nb(bc) + " cm.");
    }
    let total = niv === 1 ? 2 * alea(2, 9) : alea(31, 99) / 5;
    total = arrondi(total);
    return q("longueurs", "[" + A + B + "] mesure " + nb(total) + " cm et M est son milieu. Combien mesure " + A + "M, en cm ?", rep(total / 2),
      [[total * 2, "cours"], [total, "cours"]],
      ["Le milieu partage le segment en deux longueurs égales.", "Divise " + nb(total) + " par 2."],
      A + "M = " + nb(total) + " ÷ 2 = " + nb(total / 2) + " cm.");
  };

  Q.notations_geo = function () {
    let L = deuxLettres(), x = L[0] + L[1];
    let objets = [["[" + x + "]", "segment"], ["(" + x + ")", "droite"], ["[" + x + ")", "demi-droite"]];
    let k = alea(0, 2), o = objets[k];
    return q("notations_geo", "Que désigne " + o[0] + " : un segment, une droite ou une demi-droite ?", [o[1], "un " + o[1], "une " + o[1]],
      objets.filter(function (_, i) { return i !== k; }).map(function (a) { return [a[1], "notation_figure"]; }),
      ["Un crochet montre un bout ; une parenthèse montre que ça continue.", "Compte les crochets : deux, un ou aucun."],
      o[0] + " est " + (o[1] === "segment" ? "un segment" : "une " + o[1]) + ".");
  };

  Q.longueur_mesurable = function () {
    let L = deuxLettres(), x = L[0] + L[1];
    let objets = [["le segment [" + x + "]", "vrai"], ["la droite (" + x + ")", "faux"], ["la demi-droite [" + x + ")", "faux"]];
    let o = choix(objets);
    return q("longueur_mesurable", "Vrai ou faux : on peut mesurer la longueur de " + o[0] + ".", o[1],
      [[o[1] === "vrai" ? "faux" : "vrai", "objets_illimites"]],
      ["Combien de bouts a cet objet ?", "Seul ce qui a deux bouts a une longueur."],
      "C'est " + o[1] + " : " + (o[1] === "vrai" ? "un segment a deux bouts, on peut le mesurer." : "cet objet est illimité, il n'a pas de longueur."));
  };

  Q.appartenance = function () {
    let L = deuxLettres(), A = L[0], B = L[1];
    let cas = [
      ["le point " + A, "la droite (" + A + B + ")", "∈", ["∈", "appartient", "appartient a"], [["⊂", "notation"]]],
      ["le segment [" + A + B + "]", "la droite (" + A + B + ")", "⊂", ["⊂", "inclus", "est inclus", "est inclus dans"], [["∈", "notation"]]],
      ["le point " + B, "la demi-droite [" + A + B + ")", "∈", ["∈", "appartient", "appartient a"], [["⊂", "notation"]]]
    ];
    let c = choix(cas);
    return q("appartenance", "Quel symbole écrit-on entre " + c[0] + " et " + c[1] + " : ∈ ou ⊂ ?", c[3], c[4],
      ["Est-ce un seul point (un élément) ou un ensemble de points ?", "∈ : un élément dans un ensemble ; ⊂ : un ensemble dans un ensemble."],
      "On écrit " + c[2] + " : " + (c[2] === "∈" ? "un point appartient à une droite." : "un segment est inclus dans une droite."));
  };

  Q.droites_points = function () {
    let L = deuxLettres();
    let cas = [
      ["Combien de droites passent par deux points distincts " + L[0] + " et " + L[1] + " ?", ["1", "une"], [["2", "cours"], ["plusieurs", "cours"]], "Par deux points distincts, il passe une seule droite."],
      ["Combien de points communs ont deux droites sécantes ?", ["1", "un"], [["2", "cours"], ["0", "cours"]], "Deux droites sécantes se coupent en un seul point."],
      ["Combien de points communs ont deux droites parallèles distinctes ?", ["0", "aucun", "zero"], [["1", "cours"]], "Deux droites parallèles ne se coupent pas."]
    ];
    let c = choix(cas);
    return q("droites_points", c[0], c[1], c[2], ["Fais un dessin.", "Essaie de tracer une autre possibilité : est-ce possible ?"], c[3]);
  };

  Q.fractions_simples = function (niv) {
    let d = alea(3, niv === 1 ? 9 : 15), a = alea(1, d - 2), b = alea(1, d - a - 1 > 0 ? d - a - 1 : 1);
    let moins = niv > 1 && Math.random() < 0.4 && a > b;
    let n = moins ? a - b : a + b;
    let bonnes = [n + "/" + d];
    if (pgcd(n, d) > 1) bonnes.push(frac(n, d));
    return q("fractions_simples", "Calcule : " + a + "/" + d + (moins ? " − " : " + ") + b + "/" + d, bonnes,
      [[(moins ? a - b : a + b) + "/" + 2 * d, "fraction"], [(moins ? a - b : a + b) + "/0", "fraction"]],
      ["Les dénominateurs sont égaux.", "On " + (moins ? "soustrait" : "additionne") + " les numérateurs et on garde le dénominateur."],
      a + "/" + d + (moins ? " − " : " + ") + b + "/" + d + " = " + n + "/" + d + ".");
  };

  Q.relatifs_addition = function (niv) {
    let m = niv * 8, a = signe() * alea(1, m), b;
    do { b = signe() * alea(1, m); } while (Math.sign(a) === Math.sign(b) && niv > 1 && Math.random() < 0.6);
    return q("relatifs_addition", "Calcule : " + par(a) + " + " + par(b), rep(a + b),
      [[-(a + b), "signe"], [Math.abs(a) + Math.abs(b), "signe"], [-(Math.abs(a) + Math.abs(b)), "signe"]],
      ["Les deux nombres ont-ils le même signe ?", "Signes contraires : soustrais les distances à zéro et garde le signe du plus éloigné de zéro."],
      par(a) + " + " + par(b) + " = " + nb(a + b) + ".");
  };

  // ---------- 3e ----------
  Q.relatifs = function (niv) {
    let a = signe() * alea(2, 9 + niv * 3), b = signe() * alea(2, 9);
    let forme = alea(0, niv === 1 ? 1 : 2);
    if (forme === 0) return q("relatifs", "Calcule : " + par(a) + " × " + par(b), rep(a * b), [[-a * b, "signe"], [a + b, "operation"]],
      ["Commence par le signe : pareils → +, contraires → −.", "Puis multiplie les distances à zéro."], par(a) + " × " + par(b) + " = " + nb(a * b) + ".");
    if (forme === 1) return q("relatifs", "Calcule : " + par(a) + " − " + par(b), rep(a - b), [[a + b, "signe"], [-(a - b), "signe"]],
      ["Soustraire un nombre, c'est ajouter son opposé.", par(a) + " − " + par(b) + " = " + par(a) + " + " + par(-b) + "."], par(a) + " − " + par(b) + " = " + nb(a - b) + ".");
    let p = a * b;
    return q("relatifs", "Calcule : " + par(p) + " ÷ " + par(b), rep(a), [[-a, "signe"]],
      ["Même règle des signes que pour la multiplication.", "Divise ensuite les distances à zéro."], par(p) + " ÷ " + par(b) + " = " + nb(a) + ".");
  };

  Q.simplifier_fraction = function (niv) {
    let a, b;
    do { a = alea(1, 9); b = alea(2, 11); } while (pgcd(a, b) !== 1 || a === b);
    let k = choix(niv === 1 ? [2, 3, 5] : [4, 6, 8, 9, 12]);
    let partiel = [];
    if (k % 2 === 0 && k > 2) partiel.push([fracBrute(a * k / 2, b * k / 2), "simplification"]);
    if (k % 3 === 0 && k > 3) partiel.push([fracBrute(a * k / 3, b * k / 3), "simplification"]);
    return q("simplifier_fraction", "Simplifie : " + a * k + "/" + b * k, frac(a, b), partiel,
      ["Cherche un nombre qui divise à la fois " + a * k + " et " + b * k + ".", "Continue tant qu'il reste un diviseur commun."],
      a * k + "/" + b * k + " = " + frac(a, b) + " (on divise par " + k + ").");
  };

  Q.fractions = function (niv) {
    let a, b, c, d;
    do { a = alea(1, 5); b = alea(2, 7); } while (a === b);
    do { c = alea(1, 5); d = alea(2, 7); } while (d === b || c === d);
    if (niv === 1) return q("fractions", "Calcule et simplifie : " + a + "/" + b + " + " + c + "/" + d, frac(a * d + c * b, b * d),
      [[frac(a + c, b + d), "fraction"], [fracBrute(a * d + c * b, b * d), "simplification"]],
      ["Mets les deux fractions au même dénominateur.", "Le dénominateur commun peut être " + b * d + "."],
      a + "/" + b + " + " + c + "/" + d + " = " + (a * d) + "/" + b * d + " + " + (c * b) + "/" + b * d + " = " + fracTexte(a * d + c * b, b * d) + ".");
    if (niv === 2) return q("fractions", "Calcule et simplifie : " + a + "/" + b + " × " + c + "/" + d, frac(a * c, b * d),
      [[fracBrute(a * c, b * d), "simplification"], [frac(a * d + c * b, b * d), "operation"]],
      ["Numérateur × numérateur, dénominateur × dénominateur.", "Simplifie à la fin."],
      a + "/" + b + " × " + c + "/" + d + " = " + a * c + "/" + b * d + (pgcd(a * c, b * d) > 1 ? " = " + fracTexte(a * c, b * d) : "") + ".");
    return q("fractions", "Calcule et simplifie : (" + a + "/" + b + ") ÷ (" + c + "/" + d + ")", frac(a * d, b * c),
      [[frac(a * c, b * d), "fraction_division"], [fracBrute(a * d, b * c), "simplification"]],
      ["Diviser par une fraction, c'est multiplier par son inverse.", "L'inverse de " + c + "/" + d + " est " + d + "/" + c + "."],
      "(" + a + "/" + b + ") ÷ (" + c + "/" + d + ") = " + a + "/" + b + " × " + d + "/" + c + " = " + fracTexte(a * d, b * c) + ".");
  };

  Q.fractions_relatives = function (niv) {
    let a, b, c, d;
    do { a = signe() * alea(1, 5); b = alea(2, 7); } while (Math.abs(a) === b);
    do { c = signe() * alea(1, 5); d = alea(2, 7); } while (Math.abs(c) === d);
    let fa = (a < 0 ? "(−" + Math.abs(a) + "/" + b + ")" : a + "/" + b), fc = (c < 0 ? "(−" + Math.abs(c) + "/" + d + ")" : c + "/" + d);
    if (niv < 3) return q("fractions_relatives", "Calcule et simplifie : " + fa + " × " + fc, frac(a * c, b * d),
      [[frac(-a * c, b * d), "signe"], [fracBrute(a * c, b * d), "simplification"]],
      ["Le signe d'abord : pareils → +, contraires → −.", "Puis multiplie numérateurs et dénominateurs, et simplifie."],
      fa + " × " + fc + " = " + fracTexte(a * c, b * d) + ".");
    return q("fractions_relatives", "Calcule et simplifie : " + fa + " + " + fc, frac(a * d + c * b, b * d),
      [[frac(a + c, b + d), "fraction"], [frac(-(a * d + c * b), b * d), "signe"]],
      ["Mets au même dénominateur, en gardant les signes.", "Additionne les numérateurs (nombres relatifs), puis simplifie."],
      fa + " + " + fc + " = " + fracTexte(a * d + c * b, b * d) + ".");
  };

  Q.fraction_quantite = function (niv) {
    let b = alea(3, 8), a = alea(1, b - 1), N = b * alea(2, 12);
    if (niv === 1 || Math.random() < 0.5) return q("fraction_quantite", "Combien font les " + a + "/" + b + " de " + N + " ?", rep(N * a / b),
      [[N / b, "fraction_quantite"], [N * b / a, "fraction_quantite"]],
      ["Prendre les " + a + "/" + b + ", c'est multiplier par " + a + "/" + b + ".", "Calcule d'abord " + N + " ÷ " + b + ", puis multiplie par " + a + "."],
      N + " × " + a + "/" + b + " = " + N / b + " × " + a + " = " + N * a / b + ".");
    return q("fraction_quantite", "On mange les " + a + "/" + b + " d'un gâteau. Quelle fraction du gâteau reste-t-il ?", frac(b - a, b),
      [[frac(a, b), "lecture", "lire_enonce"], [frac(b - a, 2 * b), "fraction"]],
      ["Le gâteau entier, c'est " + b + "/" + b + ".", "Reste = " + b + "/" + b + " − " + a + "/" + b + "."],
      b + "/" + b + " − " + a + "/" + b + " = " + fracTexte(b - a, b) + ".");
  };

  Q.puissances = function (niv) {
    let a = alea(2, 5), n = alea(2, 4);
    if (niv === 1) return q("puissances", "Calcule : " + a + exp(n), rep(Math.pow(a, n)), [[a * n, "puissance"]],
      [a + exp(n) + " = " + Array(n).fill(a).join(" × ") + ".", "Multiplie " + a + " par lui-même " + n + " fois."], a + exp(n) + " = " + Math.pow(a, n) + ".");
    if (niv === 2) return q("puissances", "Calcule : (−" + a + ")" + exp(n), rep(Math.pow(-a, n)), [[-Math.pow(-a, n), "signe"], [-a * n, "puissance"]],
      ["Le signe : un nombre négatif à une puissance paire donne un positif.", "(−" + a + ")" + exp(n) + " = " + Array(n).fill("(−" + a + ")").join(" × ") + "."], "(−" + a + ")" + exp(n) + " = " + nb(Math.pow(-a, n)) + ".");
    return q("puissances", "Calcule : " + a + exp(-n) + " (écris une fraction)", frac(1, Math.pow(a, n)), [[rep(-Math.pow(a, n)), "signe"], [frac(1, a * n), "puissance"]],
      ["a⁻ⁿ = 1/aⁿ.", "Calcule d'abord " + a + exp(n) + "."], a + exp(-n) + " = 1/" + a + exp(n) + " = 1/" + Math.pow(a, n) + ".");
  };

  Q.puissances_de_10 = function (niv) {
    let a = alea(-5, 8), b = alea(-5, 6);
    if (a === 0) a = 3; if (b === 0) b = -2;
    let forme = niv === 1 ? 0 : alea(0, 2);
    if (forme === 0) return q("puissances_de_10", "Écris sous la forme d'une seule puissance de 10 : 10" + exp(a) + " × 10" + exp(b), a + b === 0 ? ["10^0", "1"] : "10^" + (a + b),
      [["10^" + a * b, "puissance_exposant"], ["100^" + (a + b), "puissance_exposant"]],
      ["Quand on multiplie des puissances de 10, on additionne les exposants.", "Calcule " + a + " + " + par(b) + "."], "10" + exp(a) + " × 10" + exp(b) + " = 10" + exp(a + b) + ".");
    if (forme === 1) return q("puissances_de_10", "Écris sous la forme d'une seule puissance de 10 : 10" + exp(a) + " ÷ 10" + exp(b), a - b === 0 ? ["10^0", "1"] : "10^" + (a - b),
      [["10^" + (a + b), "puissance_exposant"], ["10^" + (b - a), "signe"]],
      ["Quand on divise, on soustrait les exposants.", "Calcule " + a + " − " + par(b) + "."], "10" + exp(a) + " ÷ 10" + exp(b) + " = 10" + exp(a - b) + ".");
    let c = alea(2, 4);
    return q("puissances_de_10", "Écris sous la forme d'une seule puissance de 10 : (10" + exp(a) + ")" + exp(c), "10^" + a * c,
      [["10^" + (a + c), "puissance_exposant"]],
      ["Une puissance de puissance : on multiplie les exposants.", "Calcule " + a + " × " + c + "."], "(10" + exp(a) + ")" + exp(c) + " = 10" + exp(a * c) + ".");
  };

  Q.valeur_absolue = function (niv) {
    let a = -alea(1, 12), b = signe() * alea(1, 12);   // au moins un nombre négatif
    if (Math.random() < 0.5) { let t = a; a = b; b = t; }
    if (niv === 1) return q("valeur_absolue", "Calcule : |" + nb(a) + "| + |" + nb(b) + "|", rep(Math.abs(a) + Math.abs(b)), [[a + b, "valeur_absolue"]],
      ["La valeur absolue est la distance à zéro : elle n'est jamais négative.", "|" + nb(a) + "| = " + Math.abs(a) + "."], "|" + nb(a) + "| + |" + nb(b) + "| = " + Math.abs(a) + " + " + Math.abs(b) + " = " + (Math.abs(a) + Math.abs(b)) + ".");
    return q("valeur_absolue", "Calcule : |" + nb(a) + " − " + par(b) + "|", rep(Math.abs(a - b)), [[a - b, "valeur_absolue"], [Math.abs(a) - Math.abs(b), "valeur_absolue"]],
      ["Calcule d'abord ce qui est entre les barres.", "Puis prends la distance à zéro."], "|" + nb(a) + " − " + par(b) + "| = |" + nb(a - b) + "| = " + Math.abs(a - b) + ".");
  };

  Q.carres = function (niv) {
    let n = alea(niv === 1 ? 4 : 9, niv === 1 ? 9 : 15);
    if (Math.random() < 0.5) return q("carres", "Calcule : " + n + "²", rep(n * n), [[2 * n, "puissance"]], ["n² = n × n.", "Calcule " + n + " × " + n + "."], n + "² = " + n * n + ".");
    return q("carres", "Quel nombre positif a pour carré " + n * n + " ?", rep(n), [[n * n / 2, "puissance"]], ["Cherche n tel que n × n = " + n * n + ".", "Essaie des nombres autour de " + Math.round(n * n / n) + "."], n + " × " + n + " = " + n * n + ".");
  };

  const TRIPLETS = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]];
  Q.racines_carrees = function (niv) {
    if (niv === 1) { let n = alea(4, 15); return q("racines_carrees", "Calcule : √" + n * n, rep(n), [[n * n / 2, "racine"]], ["Cherche le nombre positif dont le carré vaut " + n * n + ".", "Récite les carrés : " + (n - 1) + "² = " + (n - 1) * (n - 1) + "…"], "√" + n * n + " = " + n + " car " + n + "² = " + n * n + "."); }
    if (niv === 2) {
      let k = alea(2, 6), m = choix([2, 3, 5, 6, 7]);
      return q("racines_carrees", "Simplifie √" + k * k * m + " (écris sous la forme a√b)", k + "√" + m, [[k * k + "√" + m, "racine"], ["√" + k * k * m, "simplification"]],
        ["Cherche un carré parfait qui divise " + k * k * m + ".", k * k * m + " = " + k * k + " × " + m + "."], "√" + k * k * m + " = √" + k * k + " × √" + m + " = " + k + "√" + m + ".");
    }
    let t = choix(TRIPLETS);
    return q("racines_carrees", "Calcule : √(" + t[0] * t[0] + " + " + t[1] * t[1] + ")", rep(t[2]), [[t[0] + t[1], "racine"]],
      ["Calcule d'abord la somme sous la racine.", "√(a + b) n'est pas √a + √b."], "√(" + t[0] * t[0] + " + " + t[1] * t[1] + ") = √" + t[2] * t[2] + " = " + t[2] + ".");
  };

  Q.equations_1er_degre = function (niv) {
    let x = niv === 3 ? signe() * alea(1, 12) : alea(1, 12), a = alea(2, 9), b = signe() * alea(1, 20);
    if (niv < 3) {
      let c = a * x + b;
      return q("equations_1er_degre", "Résous l'équation : " + a + "x " + (b < 0 ? "− " + -b : "+ " + b) + " = " + nb(c), rep(x),
        [[(c + b) / a, "equation"], [c - b, "equation"]],
        ["Fais passer " + (b < 0 ? "−" + -b : b) + " de l'autre côté en changeant son signe.", "Puis divise par " + a + "."],
        a + "x = " + nb(c) + (b < 0 ? " + " + -b : " − " + b) + " = " + nb(c - b) + ", donc x = " + nb(c - b) + " ÷ " + a + " = " + nb(x) + ".");
    }
    let c = alea(1, a - 1), d = (a - c) * x + b;
    return q("equations_1er_degre", "Résous : " + a + "x " + (b < 0 ? "− " + -b : "+ " + b) + " = " + c + "x " + (d < 0 ? "− " + -d : "+ " + d), rep(x),
      [[(d + b) / (a - c), "equation"], [(d - b) / (a + c), "equation"]],
      ["Regroupe les x à gauche et les nombres à droite.", "Tu dois obtenir " + (a - c) + "x = " + nb(d - b) + "."],
      (a - c) + "x = " + nb(d - b) + ", donc x = " + nb(x) + ".");
  };

  Q.signe_affine = function (niv) {
    let x0 = signe() * alea(1, 8), a = signe() * alea(1, 5), b = -a * x0;
    let expr = (a === 1 ? "" : a === -1 ? "−" : nb(a)) + "x " + (b < 0 ? "− " + -b : "+ " + b);
    if (niv === 1) return q("signe_affine", "Pour quelle valeur de x l'expression " + expr + " vaut-elle 0 ?", rep(x0), [[-x0, "signe_tableau"]],
      ["Résous " + expr + " = 0.", "x = −b ÷ a."], expr + " = 0 pour x = " + nb(x0) + ".");
    let v = x0 + signe() * alea(1, 5), val = a * v + b;
    return q("signe_affine", "Quel est le signe de " + expr + " quand x = " + nb(v) + " : positif ou négatif ?", val > 0 ? ["positif", "+"] : ["negatif", "négatif", "-"],
      [[val > 0 ? "negatif" : "positif", "signe_tableau"]],
      ["Remplace x par " + nb(v) + ".", "Ou bien : l'expression s'annule en " + nb(x0) + " et a le signe de a (" + nb(a) + ") après cette valeur."],
      "Pour x = " + nb(v) + ", l'expression vaut " + nb(val) + " : elle est " + (val > 0 ? "positive" : "négative") + ".");
  };

  Q.proportionnalite = function (niv) {
    let k = alea(2, 6), p = Math.round(alea(100, 600) / 25) * 25, m = alea(2, 9);
    if (m === k) m = k + 1;
    if (niv === 1) { let a = alea(1, 9), b = alea(2, 9), f = alea(2, 6); return q("proportionnalite", "Trouve x : " + a + "/" + b + " = x/" + b * f, rep(a * f), [[a * b * f, "cours"], [b * f - b + a, "operation"]], ["Par combien multiplie-t-on " + b + " pour obtenir " + b * f + " ?", "Fais la même chose au numérateur."], "x = " + a + " × " + f + " = " + a * f + "."); }
    return q("proportionnalite", k + " cahiers coûtent " + nb(k * p) + " F. Combien coûtent " + m + " cahiers, en F ?", rep(m * p), [[k * p * m, "lecture", "lire_enonce"], [k * p + (m - k), "operation"]],
      ["Calcule d'abord le prix d'un cahier.", "Puis multiplie par " + m + "."], "Un cahier : " + nb(k * p) + " ÷ " + k + " = " + nb(p) + " F ; " + m + " cahiers : " + nb(m * p) + " F.");
  };

  Q.pythagore = function (niv) {
    let t = choix(TRIPLETS), k = niv === 3 ? alea(1, 3) : 1, a = t[0] * k, b = t[1] * k, c = t[2] * k;
    if (niv === 1 || Math.random() < 0.5) return q("pythagore", "Un triangle est rectangle ; les côtés de l'angle droit mesurent " + a + " et " + b + ". Combien mesure l'hypoténuse ?", rep(c),
      [[a + b, "cours"], [a * a + b * b, "racine"]],
      ["Hypoténuse² = " + a + "² + " + b + "².", "Calcule la somme, puis prends la racine carrée."], a + "² + " + b + "² = " + (a * a + b * b) + " ; √" + (a * a + b * b) + " = " + c + ".");
    return q("pythagore", "Un triangle rectangle a pour hypoténuse " + c + " et un côté de l'angle droit de " + a + ". Combien mesure l'autre côté ?", rep(b),
      [[c - a, "cours"], [Math.round(Math.sqrt(c * c + a * a) * 100) / 100, "cours"]],
      ["Côté² = hypoténuse² − autre côté².", "Calcule " + c + "² − " + a + "²."], c + "² − " + a + "² = " + (c * c - a * a) + " ; √" + (c * c - a * a) + " = " + b + ".");
  };

  Q.thales = function (niv) {
    let am = alea(1, 6), f = alea(2, 4), ab = am * f, an = alea(1, 8), ac = an * f;
    if (niv === 3 && Math.random() < 0.5) { let mn = alea(1, 8), bc = mn * f; return q("thales", "(MN) // (BC), M sur [AB], N sur [AC]. AM = " + am + ", AB = " + ab + " et BC = " + bc + ". Combien mesure MN ?", rep(mn), [[bc * f, "cours"], [bc - (ab - am), "cours"]], ["AM/AB = MN/BC.", "MN = BC × AM ÷ AB."], "MN = " + bc + " × " + am + " ÷ " + ab + " = " + mn + "."); }
    return q("thales", "(MN) // (BC), M sur [AB], N sur [AC]. AM = " + am + ", AB = " + ab + " et AC = " + ac + ". Combien mesure AN ?", rep(an),
      [[Math.round(ab * am / ac * 100) / 100, "cours"], [ac - (ab - am), "cours"]],
      ["Écris l'égalité de Thalès : AM/AB = AN/AC.", "AN = AC × AM ÷ AB."], "AN = " + ac + " × " + am + " ÷ " + ab + " = " + an + ".");
  };

  Q.coefficient_directeur = function (niv) {
    let x1 = alea(-4, 4), y1 = alea(-5, 5), m = signe() * alea(1, niv + 2), dx = alea(1, 4);
    let x2 = x1 + dx, y2 = y1 + m * dx;
    return q("coefficient_directeur", "Quel est le coefficient directeur de la droite passant par A(" + nb(x1) + " ; " + nb(y1) + ") et B(" + nb(x2) + " ; " + nb(y2) + ") ?", rep(m),
      [[frac(dx, m * dx), "droite"], [-m, "signe"]],
      ["Coefficient directeur = (yB − yA) ÷ (xB − xA).", "Calcule d'abord yB − yA = " + nb(y2 - y1) + "."], "(" + nb(y2) + " − " + par(y1) + ") ÷ (" + nb(x2) + " − " + par(x1) + ") = " + nb(m * dx) + " ÷ " + dx + " = " + nb(m) + ".");
  };

  Q.angles_inscrits = function () {
    let c = 2 * alea(15, 85);
    if (Math.random() < 0.5) return q("angles_inscrits", "Dans un cercle, un angle au centre mesure " + c + "°. Combien mesure un angle inscrit qui intercepte le même arc, en degrés ?", rep(c / 2), [[c, "angle_inscrit"], [c * 2, "angle_inscrit"]],
      ["L'angle inscrit est plus petit que l'angle au centre.", "Il en est la moitié."], c + " ÷ 2 = " + c / 2 + "°.");
    return q("angles_inscrits", "Dans un cercle, un angle inscrit mesure " + c / 2 + "°. Combien mesure l'angle au centre qui intercepte le même arc, en degrés ?", rep(c), [[c / 4, "angle_inscrit"], [c / 2, "angle_inscrit"]],
      ["L'angle au centre est le double de l'angle inscrit.", "Calcule " + c / 2 + " × 2."], c / 2 + " × 2 = " + c + "°.");
  };

  // ---------- Terminale ----------
  Q.suites_arithmetiques = function (niv) {
    let u0 = alea(-10, 20), r = signe() * alea(2, 9), n = alea(5, niv === 1 ? 10 : 50);
    return q("suites_arithmetiques", "(uₙ) est une suite arithmétique avec u₀ = " + nb(u0) + " et r = " + nb(r) + ". Calcule u" + ind(n) + ".", rep(u0 + n * r),
      [[u0 + (n - 1) * r, "suite_rang"], [u0 * Math.pow(r, 1) * n, "suite_formule"]],
      ["uₙ = u₀ + n × r.", "Remplace n par " + n + "."], "u" + ind(n) + " = " + nb(u0) + " + " + n + " × " + par(r) + " = " + nb(u0 + n * r) + ".");
  };

  Q.derivees_usuelles = function (niv) {
    let a = alea(2, 6), n = alea(2, niv + 2), k = alea(1, 3);
    let val = a * n * Math.pow(k, n - 1);
    return q("derivees_usuelles", "f(x) = " + a + "x" + exp(n) + ". Calcule f′(" + k + ").", rep(val),
      [[a * Math.pow(k, n), "derivee"], [a * n * Math.pow(k, n), "derivee"]],
      ["La dérivée de xⁿ est n xⁿ⁻¹.", "f′(x) = " + a * n + "x" + (n - 1 > 1 ? exp(n - 1) : "") + "."], "f′(x) = " + a * n + "x" + (n - 1 > 1 ? exp(n - 1) : "") + ", donc f′(" + k + ") = " + val + ".");
  };

  Q.derivation = function (niv) {
    let a = signe() * alea(1, 5), b = signe() * alea(1, 9), c = alea(-9, 9), k = alea(-3, 4);
    let f = (a === 1 ? "" : a === -1 ? "−" : nb(a)) + "x² " + (b < 0 ? "− " + -b : "+ " + b) + "x" + (c ? (c < 0 ? " − " + -c : " + " + c) : "");
    return q("derivation", "f(x) = " + f + ". Calcule f′(" + nb(k) + ").", rep(2 * a * k + b),
      [[a * k * k + b * k + c, "derivee"], [a * k + b, "derivee"]],
      ["Dérive terme par terme : (ax²)′ = 2ax, (bx)′ = b, (c)′ = 0.", "f′(x) = " + nb(2 * a) + "x " + (b < 0 ? "− " + -b : "+ " + b) + "."],
      "f′(x) = " + nb(2 * a) + "x " + (b < 0 ? "− " + -b : "+ " + b) + ", donc f′(" + nb(k) + ") = " + nb(2 * a * k + b) + ".");
  };

  Q.ln_exp = function () {
    let n = alea(2, 9), m = alea(2, 9);
    let cas = [
      ["Calcule : ln(e" + exp(n) + ")", n, [[Math.round(Math.exp(n) * 100) / 100, "cours"]], "ln(eⁿ) = n", "ln(e" + exp(n) + ") = " + n + "."],
      ["Calcule : e^(ln " + n + ")", n, [[Math.round(Math.log(n) * 100) / 100, "cours"]], "e^(ln x) = x", "e^(ln " + n + ") = " + n + "."],
      ["Complète : ln " + n + " + ln " + m + " = ln …", n * m, [[n + m, "cours"]], "ln a + ln b = ln(a × b)", "ln " + n + " + ln " + m + " = ln " + n * m + "."]
    ];
    let c = choix(cas);
    return q("ln_exp", c[0], rep(c[1]), c[2], ["Rappelle-toi : " + c[3] + ".", "ln et exp « s'annulent »."], c[4]);
  };

  Q.probabilites = function () {
    let r = alea(1, 9), v = alea(1, 9), coul = choix([["rouges", "vertes", "rouge"], ["blanches", "noires", "blanche"]]);
    return q("probabilites", "Une urne contient " + r + " boule" + (r > 1 ? "s " : " ") + coul[0].replace(/s$/, r > 1 ? "s" : "") + " et " + v + " boule" + (v > 1 ? "s " : " ") + coul[1].replace(/s$/, v > 1 ? "s" : "") + ". On tire une boule au hasard. Quelle est la probabilité qu'elle soit " + coul[2] + " ? (fraction simplifiée)", frac(r, r + v),
      [[frac(r, v), "cours"], [frac(v, r + v), "lecture"]],
      ["Probabilité = cas favorables ÷ cas possibles.", "Il y a " + (r + v) + " boules en tout."], "P = " + r + "/" + (r + v) + (pgcd(r, r + v) > 1 ? " = " + frac(r, r + v) : "") + ".");
  };

  Q.denombrement = function (niv) {
    let n = alea(4, 12);
    if (niv < 3) return q("denombrement", "De combien de façons peut-on choisir 2 délégués parmi " + n + " élèves ?", rep(n * (n - 1) / 2),
      [[n * (n - 1), "denombrement"], [2 * n, "denombrement"]],
      ["L'ordre ne compte pas : choisir A puis B, c'est comme B puis A.", "n × (n − 1) ÷ 2."], n + " × " + (n - 1) + " ÷ 2 = " + n * (n - 1) / 2 + ".");
    return q("denombrement", "De combien de façons peut-on élire un président et un secrétaire parmi " + n + " élèves ?", rep(n * (n - 1)),
      [[n * (n - 1) / 2, "denombrement"]],
      ["Ici l'ordre compte : les deux postes sont différents.", n + " choix pour le président, puis " + (n - 1) + " pour le secrétaire."], n + " × " + (n - 1) + " = " + n * (n - 1) + ".");
  };

  Q.complexes_module = function () {
    let t = choix(TRIPLETS), k = alea(1, 2), a = signe() * t[0] * k, b = signe() * t[1] * k;
    if (Math.random() < 0.5) { let x = a; a = b; b = x; }
    return q("complexes_module", "Calcule le module de z = " + nb(a) + (b < 0 ? " − " + -b : " + " + b) + "i.", rep(t[2] * k),
      [[Math.abs(a) + Math.abs(b), "complexe"], [a * a + b * b, "complexe"]],
      ["|a + bi| = √(a² + b²).", "Calcule a² + b² = " + (a * a + b * b) + "."], "|z| = √(" + a * a + " + " + b * b + ") = √" + (a * a + b * b) + " = " + t[2] * k + ".");
  };

  // =====================================================
  // EXERCICES EN PLUSIEURS QUESTIONS (style devoir)
  // Chaque exercice : un titre, une situation, puis des questions a), b), c)…
  // =====================================================
  const E = {};
  function exo(titre, contexte, parties) {
    parties.forEach(function (p, i) {
      p.partie = "abcdefgh"[i];
      p.contexte = contexte;
    });
    return { titre: titre, contexte: contexte, parties: parties };
  }

  E["Opérations"] = function () {
    let forme = alea(0, 2), p = choix(PRENOMS);
    if (forme === 0) {
      let a = article(), b; do { b = article(); } while (b.nom === a.nom);
      let n = alea(2, 6), m = alea(2, 6), ta = n * a.prix, tb = m * b.prix, t = ta + tb, billet = t < 5000 ? 5000 : 10000;
      return exo("Au marché", p + " achète au marché " + n + " " + pluriel(a, n) + " à " + nb(a.prix) + " F l'unité et " + m + " " + pluriel(b, m) + " à " + nb(b.prix) + " F l'unité. Pour payer, " + p + " donne un billet de " + nb(billet) + " F.", [
        q("multiplication", "Combien coûtent les " + n + " " + pluriel(a, n) + ", en F ?", rep(ta), [[n + a.prix, "operation"]], ["Prix d'un article × nombre d'articles."], n + " × " + nb(a.prix) + " = " + nb(ta) + " F."),
        q("multiplication", "Combien coûtent les " + m + " " + pluriel(b, m) + ", en F ?", rep(tb), [[m + b.prix, "operation"]], ["Même méthode qu'à la question a)."], m + " × " + nb(b.prix) + " = " + nb(tb) + " F."),
        q("probleme_operations", "Quelle est la dépense totale, en F ?", rep(t), [[ta, "lecture", "lire_enonce"]], ["Additionne les résultats de a) et b)."], nb(ta) + " + " + nb(tb) + " = " + nb(t) + " F."),
        q("soustraction", "Combien lui rend-on, en F ?", rep(billet - t), [[billet + t, "operation"]], ["Billet donné − somme à payer."], nb(billet) + " − " + nb(t) + " = " + nb(billet - t) + " F.")
      ]);
    }
    if (forme === 1) {
      let c = alea(12, 30), n = c * alea(20, 80) + alea(1, c - 1), qt = Math.floor(n / c), r = n % c;
      return exo("La coopérative", "Une coopérative de " + choix(["Bobo-Dioulasso", "Banfora", "Orodara", "Gaoua"]) + " a récolté " + nb(n) + " mangues. Elle les range dans des cartons de " + c + " mangues.", [
        q("division_euclidienne", "Combien de cartons complets obtient-on ?", rep(qt), [[arrondi(Math.round(n / c * 100) / 100), "division_euclidienne"], [qt + 1, "lecture", "lire_enonce"]], ["Pose la division euclidienne de " + nb(n) + " par " + c + "."], nb(n) + " = " + c + " × " + qt + " + " + r + " : " + qt + " cartons complets."),
        q("division_euclidienne", "Combien reste-t-il de mangues hors des cartons ?", rep(r), [[c - r, "calcul"]], ["C'est le reste de la division."], "Il reste " + r + " mangues."),
        q("soustraction", "Combien de mangues faut-il ajouter pour remplir un carton de plus ?", rep(c - r), [[r, "lecture", "lire_enonce"], [c, "lecture", "lire_enonce"]], ["Un carton contient " + c + " mangues ; il y en a déjà " + r + "."], c + " − " + r + " = " + (c - r) + " mangues.")
      ]);
    }
    let a = alea(2, 20), b = alea(2, 9), c = alea(2, 9), d = b * c + alea(1, 20), x = alea(11, 49) / 10;
    return exo("Calculs", "On donne : A = " + a + " + " + b + " × " + c + " ; B = (" + a + " + " + b + ") × " + c + " ; C = " + d + " − " + b + " × " + c + " ; D = " + nb(x) + " × 10.", [
      q("priorites", "Calcule A.", rep(a + b * c), [[(a + b) * c, "priorite"]], ["La multiplication d'abord."], "A = " + a + " + " + b * c + " = " + (a + b * c) + "."),
      q("priorites", "Calcule B.", rep((a + b) * c), [[a + b * c, "priorite"]], ["Les parenthèses d'abord."], "B = " + (a + b) + " × " + c + " = " + (a + b) * c + "."),
      q("priorites", "Calcule C.", rep(d - b * c), [[(d - b) * c, "priorite"]], ["La multiplication d'abord."], "C = " + d + " − " + b * c + " = " + (d - b * c) + "."),
      q("decimaux", "Calcule D.", rep(x * 10), [[x + 10, "operation"], [x, "zero"], [x * 100, "zero"]], ["Multiplier par 10 : la virgule se déplace d'un rang vers la droite."], "D = " + nb(x * 10) + ".")
    ]);
  };

  E["Éléments de géométrie"] = function () {
    let ab = alea(2, 6), bc = alea(2, 6), cd = alea(2, 6), ad = ab + bc + cd;
    let pts = choix([["A", "B", "C", "D"], ["E", "F", "G", "H"], ["K", "L", "M", "N"]]);
    let [A, B, C, D] = pts;
    return exo("Points alignés", "Sur une droite (d), on place les points " + A + ", " + B + ", " + C + " et " + D + " dans cet ordre, avec " + A + B + " = " + ab + " cm, " + B + C + " = " + bc + " cm et " + C + D + " = " + cd + " cm.", [
      q("longueurs", "Combien mesure " + A + C + ", en cm ?", rep(ab + bc), [[Math.abs(ab - bc), "geometrie"]], [A + C + " = " + A + B + " + " + B + C + "."], A + C + " = " + ab + " + " + bc + " = " + (ab + bc) + " cm."),
      q("longueurs", "Combien mesure " + A + D + ", en cm ?", rep(ad), [[ab + bc, "oubli_etape"]], ["Additionne les trois longueurs."], A + D + " = " + ab + " + " + bc + " + " + cd + " = " + ad + " cm."),
      q("longueurs", "I est le milieu de [" + A + D + "]. Combien mesure " + A + "I, en cm ?", rep(ad / 2), [[ad * 2, "cours"]], ["Le milieu partage [" + A + D + "] en deux."], A + "I = " + ad + " ÷ 2 = " + nb(ad / 2) + " cm."),
      q("longueur_mesurable", "Vrai ou faux : on peut mesurer la longueur de la demi-droite [" + A + D + ").", "faux", [["vrai", "objets_illimites"]], ["Combien de bouts a une demi-droite ?"], "Faux : une demi-droite est illimitée."),
      q("appartenance", "Quel symbole écrit-on entre le point " + B + " et la droite (d) : ∈ ou ⊂ ?", ["∈", "appartient", "appartient a"], [["⊂", "notation"]], ["Un point est un élément."], B + " ∈ (d).")
    ]);
  };

  E["Parallélogramme"] = function () {
    let a = alea(5, 15), b = alea(3, a - 1), prix = choix([250, 300, 400, 500]);
    return exo("La parcelle", "Le champ de " + choix(PRENOMS) + " a la forme d'un parallélogramme ABCD avec AB = " + a + " m et BC = " + b + " m. Il veut l'entourer d'un grillage qui coûte " + prix + " F le mètre.", [
      q("perimetre", "Combien mesure le côté [CD], en m ?", rep(a), [[b, "cours"]], ["Dans un parallélogramme, les côtés opposés ont la même longueur."], "CD = AB = " + a + " m."),
      q("perimetre", "Quel est le périmètre du champ, en m ?", rep(2 * (a + b)), [[a + b, "oubli_etape"], [a * b, "cours"]], ["Additionne les quatre côtés."], "2 × (" + a + " + " + b + ") = " + 2 * (a + b) + " m."),
      q("multiplication", "Combien coûte le grillage, en F ?", rep(2 * (a + b) * prix), [[(a + b) * prix, "oubli_etape"]], ["Multiplie le périmètre par le prix d'un mètre."], 2 * (a + b) + " × " + prix + " = " + nb(2 * (a + b) * prix) + " F.")
    ]);
  };

  E["Fractions"] = function () {
    let d = choix([6, 8, 10, 12]), a = alea(1, d / 2 - 1), b = alea(1, d / 2 - 1), p1 = choix(PRENOMS), p2;
    do { p2 = choix(PRENOMS); } while (p2 === p1);
    let reste = d - a - b;
    return exo("Le partage de la galette", "Une galette est coupée en " + d + " parts égales. " + p1 + " mange " + a + " part" + (a > 1 ? "s" : "") + " et " + p2 + " mange " + b + " part" + (b > 1 ? "s" : "") + ".", [
      q("fractions_simples", "Quelle fraction de la galette " + p1 + " a-t-elle mangée ?", [a + "/" + d, frac(a, d)], [[d + "/" + a, "fraction"]], ["Parts mangées / nombre total de parts."], a + "/" + d + "."),
      q("fractions_simples", "Quelle fraction de la galette ont-ils mangée à eux deux ?", [(a + b) + "/" + d, frac(a + b, d)], [[(a + b) + "/" + 2 * d, "fraction"]], ["Additionne les deux fractions : même dénominateur."], a + "/" + d + " + " + b + "/" + d + " = " + (a + b) + "/" + d + "."),
      q("fractions_simples", "Quelle fraction de la galette reste-t-il ?", [reste + "/" + d, frac(reste, d)], [[(a + b) + "/" + d, "lecture", "lire_enonce"]], ["La galette entière, c'est " + d + "/" + d + "."], d + "/" + d + " − " + (a + b) + "/" + d + " = " + reste + "/" + d + ".")
    ]);
  };

  E["Nombres relatifs"] = function () {
    let t = -alea(2, 9), h = alea(5, 15), b = alea(3, 12), ville = choix(["Ouahigouya", "Dori", "Kaya"]);
    return exo("Les températures", "Une nuit d'hiver, un thermomètre indique " + nb(t) + " °C dans une chambre froide de " + ville + ". Dans la journée, la température monte de " + h + " °C, puis le soir elle baisse de " + b + " °C.", [
      q("relatifs_addition", "Quelle est la température dans la journée, en °C ?", rep(t + h), [[-(t + h), "signe"], [Math.abs(t) + h, "signe"]], ["Calcule " + par(t) + " + " + h + "."], par(t) + " + " + h + " = " + nb(t + h) + " °C."),
      q("relatifs_addition", "Quelle est la température le soir, en °C ?", rep(t + h - b), [[t + h + b, "operation"], [-(t + h - b), "signe"]], ["Calcule " + nb(t + h) + " − " + b + "."], nb(t + h) + " − " + b + " = " + nb(t + h - b) + " °C."),
      q("relatifs_addition", "Quel est l'écart entre la température la plus haute et la plus basse, en °C ?", rep(t + h - t), [[t + h + t, "signe"]], ["Écart = plus haute − plus basse."], nb(t + h) + " − " + par(t) + " = " + h + " °C.")
    ]);
  };

  E["Révisions : puissances et fractions"] = function () {
    let a = alea(2, 6), b = alea(-4, -1);
    let f1 = Q.fractions(1), f2 = Q.fractions_relatives(2), p = Q.puissances_de_10(2);
    return exo("Calculs", "Effectue les calculs suivants et donne les résultats sous la forme la plus simple.", [f1, f2, p,
      q("puissances_de_10", "Écris " + a + " × 10" + exp(b) + " sous forme décimale.", rep(a * Math.pow(10, b)), [[rep(a * Math.pow(10, -b)), "puissance_exposant"]], ["Un exposant négatif : on déplace la virgule vers la gauche."], a + " × 10" + exp(b) + " = " + nb(a * Math.pow(10, b)) + ".")
    ]);
  };

  E["Nombres réels"] = function () {
    let a = signe() * alea(2, 12), b = signe() * alea(2, 12), r = alea(2, 9);
    return exo("Valeurs absolues", "On donne a = " + nb(a) + " et b = " + nb(b) + ".", [
      q("valeur_absolue", "Calcule |a| + |b|.", rep(Math.abs(a) + Math.abs(b)), [[a + b, "valeur_absolue"]], ["Distance à zéro de chaque nombre."], Math.abs(a) + " + " + Math.abs(b) + " = " + (Math.abs(a) + Math.abs(b)) + "."),
      q("valeur_absolue", "Calcule |a − b|.", rep(Math.abs(a - b)), [[a - b, "valeur_absolue"]], ["Calcule a − b d'abord."], "|" + nb(a - b) + "| = " + Math.abs(a - b) + "."),
      q("valeur_absolue", "Combien de nombres x vérifient |x| = " + r + " ?", ["2", "deux"], [["1", "oubli_solution"]], ["Pense aux nombres négatifs."], "Deux : " + r + " et −" + r + ".")
    ]);
  };

  E["Racines carrées"] = function () {
    let k = alea(2, 5), m = choix([2, 3, 5]), t = choix(TRIPLETS);
    return exo("Racines carrées", "Sans calculatrice, effectue les calculs suivants.", [
      q("racines_carrees", "Calcule √" + t[0] * t[0] + " + √" + t[1] * t[1] + ".", rep(t[0] + t[1]), [[t[2], "racine"]], ["Calcule chaque racine séparément."], t[0] + " + " + t[1] + " = " + (t[0] + t[1]) + "."),
      q("racines_carrees", "Calcule √(" + t[0] * t[0] + " + " + t[1] * t[1] + ").", rep(t[2]), [[t[0] + t[1], "racine"]], ["Calcule d'abord la somme sous la racine."], "√" + t[2] * t[2] + " = " + t[2] + "."),
      q("racines_carrees", "Simplifie √" + k * k * m + " (écris sous la forme a√b).", k + "√" + m, [[k * k + "√" + m, "racine"]], [k * k * m + " = " + k * k + " × " + m + "."], "√" + k * k * m + " = " + k + "√" + m + ".")
    ]);
  };

  E["Équations et inéquations"] = function () {
    let x = alea(3, 15), prix = Math.round(alea(150, 400) / 25) * 25, fixe = Math.round(alea(200, 1000) / 50) * 50, total = prix * x + fixe;
    return exo("Le taxi-moto", "Un taxi-moto demande " + nb(fixe) + " F pour la prise en charge, plus " + nb(prix) + " F par kilomètre. " + choix(PRENOMS) + " a payé " + nb(total) + " F. On appelle x le nombre de kilomètres parcourus.", [
      q("equations_1er_degre", "Combien paie-t-on pour 2 km, en F ?", rep(2 * prix + fixe), [[2 * prix, "oubli_etape"]], ["Prise en charge + 2 × prix du km."], nb(fixe) + " + 2 × " + nb(prix) + " = " + nb(2 * prix + fixe) + " F."),
      q("equations_1er_degre", "Résous l'équation " + nb(prix) + "x + " + nb(fixe) + " = " + nb(total) + ". Combien de kilomètres a-t-il parcourus ?", rep(x), [[(total + fixe) / prix, "equation"], [total - fixe, "equation"]], ["Enlève d'abord la prise en charge, puis divise par le prix du km."], nb(prix) + "x = " + nb(total - fixe) + ", x = " + x + " km."),
      q("signe_affine", "Pour x > " + x + ", le prix payé est-il plus grand ou plus petit que " + nb(total) + " F ?", ["plus grand", "grand", "superieur", "plus"], [["plus petit", "signe_tableau"]], ["Le prix augmente avec la distance."], "Plus grand : le prix augmente quand x augmente.")
    ]);
  };

  E["Théorème de Pythagore"] = function () {
    let t = choix(TRIPLETS);
    return exo("L'échelle", "Une échelle est posée contre un mur vertical. Le pied de l'échelle est à " + t[0] + " dm du mur et le haut de l'échelle touche le mur à " + t[1] + " dm du sol. Le sol est horizontal.", [
      q("pythagore", "Quel est le carré de la longueur de l'échelle, en dm² ?", rep(t[2] * t[2]), [[t[0] + t[1], "cours"], [t[0] * t[0] + t[1], "puissance"]], ["Le triangle mur–sol–échelle est rectangle.", "Longueur² = " + t[0] + "² + " + t[1] + "²."], t[0] + "² + " + t[1] + "² = " + t[2] * t[2] + "."),
      q("pythagore", "Quelle est la longueur de l'échelle, en dm ?", rep(t[2]), [[t[2] * t[2], "racine"], [t[0] + t[1], "cours"]], ["Prends la racine carrée du résultat de a)."], "√" + t[2] * t[2] + " = " + t[2] + " dm.")
    ]);
  };

  E["Théorème de Thalès"] = function () {
    let am = alea(2, 6), f = alea(2, 4), ab = am * f, an = alea(2, 7), ac = an * f, mn = alea(2, 8), bc = mn * f;
    return exo("Configuration de Thalès", "Dans le triangle ABC, M est sur [AB] et N sur [AC], avec (MN) // (BC). On donne AM = " + am + " cm, AB = " + ab + " cm, AC = " + ac + " cm et BC = " + bc + " cm.", [
      q("thales", "Calcule AN, en cm.", rep(an), [[Math.round(ab * am / ac * 100) / 100, "cours"]], ["AM/AB = AN/AC."], "AN = " + ac + " × " + am + " ÷ " + ab + " = " + an + " cm."),
      q("thales", "Calcule MN, en cm.", rep(mn), [[bc * f, "cours"]], ["AM/AB = MN/BC."], "MN = " + bc + " × " + am + " ÷ " + ab + " = " + mn + " cm."),
      q("thales", "Calcule NC, en cm.", rep(ac - an), [[an, "lecture", "lire_enonce"]], ["NC = AC − AN."], "NC = " + ac + " − " + an + " = " + (ac - an) + " cm.")
    ]);
  };

  E["Droites"] = function () {
    let x1 = alea(-3, 3), m = signe() * alea(1, 4), p = alea(-6, 6), dx = alea(1, 3), x2 = x1 + dx, y1 = m * x1 + p, y2 = m * x2 + p, k = alea(-4, 5);
    return exo("Équation de droite", "Dans un repère, on donne les points A(" + nb(x1) + " ; " + nb(y1) + ") et B(" + nb(x2) + " ; " + nb(y2) + "). La droite (AB) a pour équation y = ax + b.", [
      q("coefficient_directeur", "Calcule le coefficient directeur a.", rep(m), [[frac(dx, m * dx), "droite"], [-m, "signe"]], ["a = (yB − yA) ÷ (xB − xA)."], "a = " + nb(m * dx) + " ÷ " + dx + " = " + nb(m) + "."),
      q("coefficient_directeur", "Calcule l'ordonnée à l'origine b.", rep(p), [[y1 + m * x1, "signe"]], ["b = yA − a × xA."], "b = " + nb(y1) + " − " + par(m) + " × " + par(x1) + " = " + nb(p) + "."),
      q("coefficient_directeur", "Quelle est l'ordonnée du point de (AB) d'abscisse " + nb(k) + " ?", rep(m * k + p), [[m * k, "oubli_etape"]], ["Remplace x par " + nb(k) + " dans y = ax + b."], "y = " + nb(m) + " × " + par(k) + " + " + par(p) + " = " + nb(m * k + p) + ".")
    ]);
  };

  E["Angles inscrits"] = function () {
    let c = 2 * alea(20, 80);
    return exo("Dans un cercle", "A, B et M sont trois points d'un cercle de centre O. L'angle au centre AÔB mesure " + c + "°. M n'est pas sur le petit arc AB.", [
      q("angles_inscrits", "Combien mesure l'angle inscrit AMB, en degrés ?", rep(c / 2), [[c, "angle_inscrit"]], ["Angle inscrit = moitié de l'angle au centre."], c + " ÷ 2 = " + c / 2 + "°."),
      q("angles_inscrits", "N est un autre point du cercle, du même côté que M. Combien mesure l'angle ANB, en degrés ?", rep(c / 2), [[c, "angle_inscrit"]], ["Deux angles inscrits qui interceptent le même arc sont égaux."], "ANB = AMB = " + c / 2 + "°."),
      q("angles_inscrits", "Le triangle AOB est isocèle en O. Combien mesure l'angle OAB, en degrés ?", rep((180 - c) / 2), [[180 - c, "oubli_etape"]], ["La somme des angles d'un triangle vaut 180°.", "Les deux angles à la base sont égaux."], "(180 − " + c + ") ÷ 2 = " + (180 - c) / 2 + "°.")
    ]);
  };

  E["Suites numériques"] = function () {
    let u0 = Math.round(alea(2000, 10000) / 500) * 500, r = Math.round(alea(500, 3000) / 250) * 250, n = alea(6, 12), but = u0 + r * alea(10, 30);
    let nMin = Math.ceil((but - u0) / r);
    return exo("La tirelire", choix(PRENOMS) + " a " + nb(u0) + " F dans sa tirelire. Chaque mois, elle ajoute " + nb(r) + " F. On note uₙ la somme après n mois (u₀ = " + nb(u0) + ").", [
      q("suites_arithmetiques", "Calcule u₁, en F.", rep(u0 + r), [[u0 * r, "suite_formule"]], ["u₁ = u₀ + r."], "u₁ = " + nb(u0) + " + " + nb(r) + " = " + nb(u0 + r) + " F."),
      q("suites_arithmetiques", "Quelle est la nature de la suite (uₙ) : arithmétique ou géométrique ?", ["arithmetique", "arithmétique", "une suite arithmetique"], [["geometrique", "suite_formule"]], ["On ajoute toujours la même somme."], "Arithmétique, de raison " + nb(r) + "."),
      q("suites_arithmetiques", "Calcule u" + ind(n) + ", en F.", rep(u0 + n * r), [[u0 + (n - 1) * r, "suite_rang"]], ["uₙ = u₀ + n × r."], "u" + ind(n) + " = " + nb(u0) + " + " + n + " × " + nb(r) + " = " + nb(u0 + n * r) + " F."),
      q("suites_arithmetiques", "Au bout de combien de mois aura-t-elle au moins " + nb(but) + " F ?", rep(nMin), [[nMin + 1, "calcul"], [nMin - 1, "calcul"]], ["Résous " + nb(u0) + " + n × " + nb(r) + " ≥ " + nb(but) + "."], "n ≥ (" + nb(but) + " − " + nb(u0) + ") ÷ " + nb(r) + " ; il faut " + nMin + " mois.")
    ]);
  };

  function exoDerivation() {
    let a = signe() * alea(1, 4), x0 = alea(-4, 4), b = -2 * a * x0, c = alea(-9, 9), k = alea(-3, 3);
    let f = (a === 1 ? "" : a === -1 ? "−" : nb(a)) + "x² " + (b < 0 ? "− " + -b : "+ " + b) + "x" + (c ? (c < 0 ? " − " + -c : " + " + c) : "");
    if (b === 0) f = (a === 1 ? "" : a === -1 ? "−" : nb(a)) + "x²" + (c ? (c < 0 ? " − " + -c : " + " + c) : "");
    return exo("Étude d'une fonction", "On considère la fonction f définie sur ℝ par f(x) = " + f + ".", [
      q("derivation", "Calcule f(" + nb(k) + ").", rep(a * k * k + b * k + c), [[2 * a * k + b, "lecture"]], ["Remplace x par " + nb(k) + "."], "f(" + nb(k) + ") = " + nb(a * k * k + b * k + c) + "."),
      q("derivation", "Calcule f′(" + nb(k) + ").", rep(2 * a * k + b), [[a * k * k + b * k + c, "derivee"], [a * k + b, "derivee"]], ["f′(x) = " + nb(2 * a) + "x " + (b < 0 ? "− " + -b : "+ " + b) + "."], "f′(" + nb(k) + ") = " + nb(2 * a * k + b) + "."),
      q("derivation", "Pour quelle valeur de x a-t-on f′(x) = 0 ?", rep(x0), [[-x0, "signe"]], ["Résous " + nb(2 * a) + "x " + (b < 0 ? "− " + -b : "+ " + b) + " = 0."], "x = " + nb(x0) + "."),
      q("derivation", "f admet-elle en x = " + nb(x0) + " un maximum ou un minimum ?", a > 0 ? ["minimum", "un minimum"] : ["maximum", "un maximum"], [[a > 0 ? "maximum" : "minimum", "derivee"]], ["Regarde le signe de f′ avant et après " + nb(x0) + "."], a > 0 ? "Un minimum (f′ passe de − à +)." : "Un maximum (f′ passe de + à −).")
    ]);
  }
  E["Dérivation"] = exoDerivation;
  E["Étude de fonctions"] = exoDerivation;

  function exoLn() {
    let n = alea(2, 9), m = alea(2, 9), a = alea(2, 9);
    return exo("Logarithme népérien", "Sans calculatrice, réponds aux questions suivantes.", [
      q("ln_exp", "Calcule ln(e" + exp(n) + ").", rep(n), [[Math.round(Math.exp(n) * 100) / 100, "cours"]], ["ln(eⁿ) = n."], "ln(e" + exp(n) + ") = " + n + "."),
      q("ln_exp", "Complète : ln " + n + " + ln " + m + " = ln …", rep(n * m), [[n + m, "cours"]], ["ln a + ln b = ln(ab)."], "ln " + n * m + "."),
      q("ln_exp", "Résous l'équation ln x = ln " + a + " (x > 0).", rep(a), [[Math.round(Math.log(a) * 100) / 100, "cours"]], ["ln est strictement croissante : ln x = ln a donne x = a."], "x = " + a + "."),
      q("ln_exp", "Calcule ln(1).", "0", [["1", "cours"]], ["e⁰ = 1."], "ln(1) = 0.")
    ]);
  }
  E["Logarithme népérien"] = exoLn;
  E["Logarithme, puissance et exponentielle"] = exoLn;

  E["Équations et systèmes"] = function () {
    let x = alea(2, 12), y = alea(1, x - 1), s = x + y, d = x - y, p1 = choix([150, 200, 250]), p2 = choix([100, 125, 175]);
    return exo("Le système", "On cherche deux nombres x et y tels que x + y = " + s + " et x − y = " + d + ".", [
      q("equations_1er_degre", "En additionnant les deux équations, on obtient 2x = … ? Calcule x.", rep(x), [[s + d, "oubli_etape"]], ["(x + y) + (x − y) = 2x."], "2x = " + s + " + " + d + " = " + 2 * x + ", donc x = " + x + "."),
      q("equations_1er_degre", "Calcule y.", rep(y), [[s + x, "equation"]], ["Remplace x dans x + y = " + s + "."], "y = " + s + " − " + x + " = " + y + "."),
      q("equations_1er_degre", "Un client achète x stylos à " + p1 + " F et y gommes à " + p2 + " F. Combien doit-il payer, en F ?", rep(x * p1 + y * p2), [[(x + y) * (p1 + p2), "operation"]], ["Calcule " + x + " × " + p1 + " + " + y + " × " + p2 + "."], nb(x * p1) + " + " + nb(y * p2) + " = " + nb(x * p1 + y * p2) + " F.")
    ]);
  };

  E["Dénombrement et probabilités"] = function () {
    let f = alea(8, 25), g = alea(8, 25), n = f + g;
    return exo("Le bureau de la classe", "Une classe compte " + f + " filles et " + g + " garçons. On choisit un élève au hasard pour représenter la classe.", [
      q("probabilites", "Quelle est la probabilité que ce soit une fille ? (fraction simplifiée)", frac(f, n), [[frac(f, g), "cours"]], ["Cas favorables ÷ cas possibles."], "P = " + f + "/" + n + (pgcd(f, n) > 1 ? " = " + frac(f, n) : "") + "."),
      q("probabilites", "Quelle est la probabilité que ce soit un garçon ? (fraction simplifiée)", frac(g, n), [[frac(f, n), "lecture"]], ["1 − P(fille)."], "P = " + frac(g, n) + "."),
      q("denombrement", "De combien de façons peut-on choisir 2 délégués parmi les " + n + " élèves ?", rep(n * (n - 1) / 2), [[n * (n - 1), "denombrement"]], ["L'ordre ne compte pas."], n + " × " + (n - 1) + " ÷ 2 = " + n * (n - 1) / 2 + "."),
      q("denombrement", "De combien de façons peut-on choisir un président et un trésorier ?", rep(n * (n - 1)), [[n * (n - 1) / 2, "denombrement"]], ["Ici l'ordre compte."], n + " × " + (n - 1) + " = " + n * (n - 1) + ".")
    ]);
  };

  E["Nombres complexes"] = function () {
    let t = choix(TRIPLETS), a = signe() * t[0], b = signe() * t[1], c = alea(-5, 5), d = alea(-5, 5);
    let z = nb(a) + (b < 0 ? " − " + -b : " + " + b) + "i", zp = nb(c) + (d < 0 ? " − " + -d : " + " + d) + "i";
    return exo("Nombres complexes", "On donne z = " + z + " et z′ = " + zp + ".", [
      q("complexes_module", "Calcule le module de z.", rep(t[2]), [[Math.abs(a) + Math.abs(b), "complexe"]], ["|z| = √(a² + b²)."], "|z| = √(" + a * a + " + " + b * b + ") = " + t[2] + "."),
      q("complexes_module", "Quelle est la partie réelle de z + z′ ?", rep(a + c), [[b + d, "lecture"]], ["Additionne les parties réelles."], nb(a) + " + " + par(c) + " = " + nb(a + c) + "."),
      q("complexes_module", "Quelle est la partie imaginaire de z + z′ ?", rep(b + d), [[a + c, "lecture"]], ["Additionne les parties imaginaires."], nb(b) + " + " + par(d) + " = " + nb(b + d) + ".")
    ]);
  };

  // =====================================================
  // Accès public
  // =====================================================
  return {
    peut: function (notion) { return typeof Q[notion] === "function"; },
    question: function (notion, niveau) {
      if (!Q[notion]) return null;
      for (let essai = 0; essai < 20; essai++) {
        try {
          let item = Q[notion](niveau || 1);
          if (item && item.reponses.every(function (r) { return r && r !== "NaN" && r.indexOf("undefined") < 0; })) return item;
        } catch (e) { /* on réessaie avec d'autres nombres */ }
      }
      return null;
    },
    aExercices: function (chapitre) { return typeof E[chapitre] === "function"; },
    exercice: function (chapitre) {
      if (!E[chapitre]) return null;
      for (let essai = 0; essai < 20; essai++) {
        try { return E[chapitre](); } catch (e) { /* on réessaie */ }
      }
      return null;
    },
    notionsAvecFabrique: function () { return Object.keys(Q); },
    chapitresAvecExercices: function () { return Object.keys(E); }
  };
})();
