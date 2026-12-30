// =====================================================================
// SAKAL+ — simulation du diagnostic (H1 et H2)
//
// Chaque élève simulé a une notion bloquante CACHÉE, choisie au hasard sous
// la notion de l'exercice. Il ne maîtrise ni cette notion, ni celles qui en
// dépendent ; il maîtrise toutes les autres. L'outil ne connaît pas cette
// notion : il suit exactement la règle de SAKAL+ (index.html : lancerRecherche,
// etapeSuivante, verifierDepart, aider, validerRecherche, lancerVerification).
//
// H1 : l'outil retrouve-t-il la notion cachée ?            (seuil fixé : 90 %)
// H2 : après l'aide, l'élève réussit-il les 2 questions de vérification
//      (notion validée) puis l'exercice de départ ?
//
// Tous les paramètres sont fixés AVANT le calcul (bloc PARAMETRES), puis
// les résultats sont rapportés tels qu'ils sortent.
// =====================================================================
const fs = require("fs");
const path = require("path");
eval(fs.readFileSync(path.join(__dirname, "programme.js"), "utf8") + ";global.CARTE=carteNotions;global.NE=notionsExercices;global.NR=notionsErreurs;");

// ---------------- PARAMÈTRES (fixés à l'avance) ----------------
const PARAMETRES = {
  eleves_par_exercice: 1000,  // élèves simulés pour chaque couple classe / notion d'exercice
  glisse: 0.10,               // notion maîtrisée, mais réponse fausse (inattention)
  devine: 0.15,               // notion non maîtrisée, mais réponse juste (au hasard)
  devine_binaire: 0.50,       // idem pour une question vrai / faux
  erreur_reconnue: 0.60,      // part des erreurs dont le type est reconnu (élèves réels : 23 / 38)
  apprend: 0.50,              // chance d'apprendre la notion à chaque rappel suivi d'une question
  liens_manquants: 0.0,       // part des liens de la carte inconnus de l'outil
  deux_bloquantes: false,     // l'élève a deux notions bloquantes
  graine: 20261230,
  regle: "v2",                // "v1" : règle de la première version ; "v2" : règle révisée (voir plus bas)
  // Après que l'élève a appris la notion bloquante, les notions qui en dépendent :
  //  "a_reapprendre" : restent à apprendre une à une, pendant la remontée (hypothèse pessimiste) ;
  //  "debloquees"    : redeviennent maîtrisées, car elles n'échouaient qu'à cause d'elle (hypothèse optimiste).
  dependances: "a_reapprendre"
};

// ---------------- Hasard reproductible ----------------
function hasard(graine) {
  let s = graine >>> 0;
  return function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function simuler(P) {
  const R = hasard(P.graine);
  const choix = (l) => l[Math.floor(R() * l.length)];
  const NOTIONS = CARTE;

  // Carte VRAIE (celle de l'élève) et carte CONNUE de l'outil (liens manquants possibles)
  const vraiePre = {}; const outilPre = {};
  for (const n in NOTIONS) {
    vraiePre[n] = NOTIONS[n].prerequis.filter((p) => NOTIONS[p]);
  }
  const meneAvec = (pre) => { const memo = {}; const f = (a, b) => { const k = a + ">" + b; if (k in memo) return memo[k]; memo[k] = a === b || pre[a].some((p) => f(p, b)); return memo[k]; }; return f; };
  const meneVrai = meneAvec(vraiePre);
  const sous = (d, mene) => Object.keys(NOTIONS).filter((n) => mene(d, n)); // d et tout ce qui est en dessous

  // Les couples (classe, notion d'exercice)
  const exercices = [];
  for (const c in NE) for (const ch in NE[c]) for (const n of NE[c][ch]) if (NOTIONS[n] && !exercices.some((e) => e.classe === c && e.notion === n)) exercices.push({ classe: c, notion: n });

  const binaire = (q) => q.reponses.every((r) => ["vrai", "faux", "oui", "non"].includes(String(r).toLowerCase()));
  const resultats = [];

  for (const ex of exercices) {
    const d = ex.notion;
    const candidats = sous(d, meneVrai);
    for (let i = 0; i < P.eleves_par_exercice; i++) {
      // Carte de l'outil pour cet élève
      for (const n in NOTIONS) outilPre[n] = vraiePre[n].filter(() => R() >= P.liens_manquants);
      const meneOutil = meneAvec(outilPre);

      // ----- L'élève simulé -----
      let bloquantes = [choix(candidats)];
      if (P.deux_bloquantes) {
        const autres = candidats.filter((n) => !meneVrai(n, bloquantes[0]) && !meneVrai(bloquantes[0], n));
        if (autres.length) bloquantes.push(choix(autres));
      }
      const maitrise = {};
      for (const n of Object.keys(NOTIONS)) maitrise[n] = !bloquantes.some((b) => meneVrai(n, b));
      const repond = (n, q) => { if (maitrise[n]) return R() >= P.glisse; return R() < (q && binaire(q) ? P.devine_binaire : P.devine); };
      let restantes = bloquantes.slice();
      const apprendre = (n) => {
        if (!maitrise[n] && R() < P.apprend && vraiePre[n].every((p) => maitrise[p])) {
          maitrise[n] = true;
          if (P.dependances === "debloquees" && restantes.includes(n)) {
            restantes = restantes.filter((b) => b !== n);
            for (const m of Object.keys(NOTIONS)) if (!maitrise[m] && meneVrai(m, n) && !restantes.some((b) => meneVrai(m, b))) maitrise[m] = true;
          }
        }
      };

      // ----- L'erreur sur l'exercice : son type est-il reconnu ? -----
      // Le type reconnu désigne une notion du chemin entre l'exercice et la notion cachée
      // (la notion cachée elle-même si un type d'erreur la désigne).
      let visee = null;
      const surChemin = Object.keys(NOTIONS).filter((x) => x !== d && meneVrai(d, x) && bloquantes.some((b) => meneVrai(x, b)));
      const designables = surChemin.filter((x) => Object.values(NR).some((l) => l.includes(x)));
      if (designables.length && R() < P.erreur_reconnue) {
        visee = designables.includes(bloquantes[0]) ? bloquantes[0] : choix(designables);
      }

      // ----- La règle de SAKAL+ -----
      const rec = { depart: d, chemin: [d], acquis: {}, bloquante: null, posees: 0, cibles: [], extras: [], vues: {} };
      if (visee && meneOutil(d, visee)) rec.cibles = [visee]; else if (visee) rec.extras = [visee];
      let issue = null; // "retour", "enseignant"
      const question = (n) => { rec.posees++; const qs = NOTIONS[n].questions; const v = rec.vues[n] || 0; rec.vues[n] = v + 1; return qs[v % qs.length]; };

      let garde = 0;
      while (!issue && garde++ < 200) {
        const haut = rec.chemin[rec.chemin.length - 1];
        const aVoir = (haut === d ? rec.extras : []).concat(outilPre[haut]);
        const restants = aVoir.filter((p) => NOTIONS[p] && rec.acquis[p] === undefined);
        const suivant = restants.find((p) => rec.cibles.some((c) => meneOutil(p, c))) || restants[0];
        if (suivant) {
          let juste;
          if (P.regle === "v1") {
            // v1 : une question ; si elle est fausse, une 2e tranche (une seule réponse juste suffit).
            juste = repond(suivant, question(suivant));
            if (!juste) juste = repond(suivant, question(suivant));
          } else {
            // v2 : deux questions ; si elles ne sont pas d'accord, une 3e tranche (2 justes sur 3).
            const a = repond(suivant, question(suivant)), b = repond(suivant, question(suivant));
            juste = a === b ? a : repond(suivant, question(suivant));
          }
          rec.acquis[suivant] = juste;
          if (!juste) rec.chemin.push(suivant);
          continue;
        }
        if (!rec.bloquante) rec.bloquante = haut;
        if (haut === d) {
          // Question sur la notion de l'exercice, rappel après une erreur, 3 essais
          let ok = false;
          for (let e = 0; e < 3 && !ok; e++) {
            if (e > 0) apprendre(d);
            ok = repond(d, question(d));
          }
          issue = ok ? "retour" : "enseignant";
          continue;
        }
        // Aide : rappel puis question ; v1 : 2 essais, v2 : 3 essais
        let ok = false;
        for (let e = 0; e < (P.regle === "v1" ? 2 : 3) && !ok; e++) {
          apprendre(haut);
          ok = repond(haut, question(haut));
        }
        if (!ok) { issue = "enseignant"; continue; }
        rec.acquis[haut] = true;
        rec.chemin.pop();
      }

      // ----- Après la recherche -----
      const exerciceMaitrise = () => sous(d, meneVrai).every((n) => maitrise[n]);
      let exerciceReussi = false, verifJustes = 0;
      if (issue === "retour") {
        exerciceReussi = exerciceMaitrise() ? R() >= P.glisse : R() < P.devine;
        if (exerciceReussi) {
          for (let v = 0; v < 2; v++) if (exerciceMaitrise() ? R() >= P.glisse : R() < P.devine) verifJustes++;
        }
      }
      resultats.push({
        classe: ex.classe, exercice: d, cachee: bloquantes.join("+"),
        trouvee: rec.bloquante, retrouvee: bloquantes.includes(rec.bloquante),
        questions: rec.posees, issue: issue,
        cachee_acquise: bloquantes.every((b) => maitrise[b]),
        exercice_reussi: exerciceReussi, notion_validee: exerciceReussi && verifJustes === 2
      });
    }
  }
  return resultats;
}

// ---------------- Résumé ----------------
function ic(p, n) { const e = 1.96 * Math.sqrt(p * (1 - p) / n); return [Math.max(0, p - e), Math.min(1, p + e)]; }
function resume(res) {
  const n = res.length;
  const part = (f) => res.filter(f).length / n;
  const h1 = part((r) => r.retrouvee);
  const h2 = part((r) => r.notion_validee);
  return {
    eleves: n,
    H1_retrouvee: +(100 * h1).toFixed(1), H1_ic95: ic(h1, n).map((x) => +(100 * x).toFixed(1)),
    H2_validee_et_exercice: +(100 * h2).toFixed(1), H2_ic95: ic(h2, n).map((x) => +(100 * x).toFixed(1)),
    cachee_acquise: +(100 * part((r) => r.cachee_acquise)).toFixed(1),
    exercice_reussi: +(100 * part((r) => r.exercice_reussi)).toFixed(1),
    signale_enseignant: +(100 * part((r) => r.issue === "enseignant")).toFixed(1),
    questions_moyenne: +(res.reduce((s, r) => s + r.questions, 0) / n).toFixed(2)
  };
}

module.exports = { simuler, resume, PARAMETRES };

if (require.main === module) {
  const sortie = {};
  const groupes = (res, cle) => { const g = {}; res.forEach((r) => { const k = cle(r); (g[k] = g[k] || []).push(r); }); const o = {}; for (const k in g) o[k] = resume(g[k]); return o; };
  const base = simuler(PARAMETRES);
  sortie.parametres = PARAMETRES;
  sortie.principal = resume(base);
  sortie.par_classe = groupes(base, (r) => r.classe);
  sortie.regle_v1 = resume(simuler({ ...PARAMETRES, regle: "v1" }));
  const optimiste = simuler({ ...PARAMETRES, dependances: "debloquees" });
  sortie.principal_debloquees = resume(optimiste);
  sortie.par_classe_debloquees = groupes(optimiste, (r) => r.classe);
  sortie.regle_v1_debloquees = resume(simuler({ ...PARAMETRES, regle: "v1", dependances: "debloquees" }));
  sortie.conditions = {
    "apprentissage plus lent (0,30)": resume(simuler({ ...PARAMETRES, apprend: 0.30 })),
    "apprentissage plus rapide (0,70)": resume(simuler({ ...PARAMETRES, apprend: 0.70 })),
    "erreurs peu reconnues (30 %)": resume(simuler({ ...PARAMETRES, erreur_reconnue: 0.30 })),
    "réponses incertaines (glisse 0,20 ; devine 0,25)": resume(simuler({ ...PARAMETRES, glisse: 0.20, devine: 0.25 })),
    "10 % de liens manquants": resume(simuler({ ...PARAMETRES, liens_manquants: 0.10 })),
    "20 % de liens manquants": resume(simuler({ ...PARAMETRES, liens_manquants: 0.20 })),
    "deux notions bloquantes": resume(simuler({ ...PARAMETRES, deux_bloquantes: true }))
  };
  sortie.conditions_debloquees = {};
  for (const [nom, p] of [["apprentissage plus lent (0,30)", { apprend: 0.30 }], ["apprentissage plus rapide (0,70)", { apprend: 0.70 }], ["erreurs peu reconnues (30 %)", { erreur_reconnue: 0.30 }], ["réponses incertaines (glisse 0,20 ; devine 0,25)", { glisse: 0.20, devine: 0.25 }], ["10 % de liens manquants", { liens_manquants: 0.10 }], ["20 % de liens manquants", { liens_manquants: 0.20 }], ["deux notions bloquantes", { deux_bloquantes: true }]]) {
    sortie.conditions_debloquees[nom] = resume(simuler({ ...PARAMETRES, ...p, dependances: "debloquees" }));
  }
  fs.writeFileSync(path.join(__dirname, "resultats_simulation.json"), JSON.stringify(sortie, null, 1));
  // Détail élève par élève (pour l'annexe)
  const lignes = ["classe;exercice;notion_cachee;notion_trouvee;retrouvee;questions;issue;notion_cachee_acquise;exercice_reussi;notion_validee"];
  base.forEach((r) => lignes.push([r.classe, r.exercice, r.cachee, r.trouvee, r.retrouvee, r.questions, r.issue, r.cachee_acquise, r.exercice_reussi, r.notion_validee].join(";")));
  fs.writeFileSync(path.join(__dirname, "eleves_simules_diagnostic.csv"), "\ufeff" + lignes.join("\n"));
  console.log(JSON.stringify(sortie, null, 1));
}
