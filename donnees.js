// =====================================================
// DONNÉES : comptes, droits d'accès et enregistrement des réponses
// - Élève : se connecte avec son code (anonyme, créé par l'enseignant).
// - Enseignant : e-mail + mot de passe → espaces élève (aperçu), enseignant, administration.
// - Administration : e-mail + mot de passe → espace administration seulement.
// Avec Firebase configuré : vrais comptes, réponses enregistrées en ligne
// (et gardées sur l'appareil quand il n'y a pas de réseau).
// Sans Firebase : « mode essai », tout reste dans ce navigateur.
// =====================================================
const DOMAINE_ELEVES = "eleves.mathsuivi.bf";   // adresse fictive des comptes élèves

const Donnees = (function () {
  const configOk = typeof configFirebase !== "undefined" && configFirebase.apiKey && configFirebase.projectId;
  const modeEssai = !configOk;
  const PREFIXES = { "6e": "6E", "3e": "3E", "Tle A": "TA", "Tle D": "TD" };
  const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // sans O, 0, I, 1 (trop faciles à confondre)

  function nouveauCode(classe) {
    let c = (PREFIXES[classe] || "XX") + "-";
    for (let i = 0; i < 6; i++) c += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    return c;
  }
  function erreur(texte) { return new Error(texte); }
  // Clé d'inscription d'une classe, donnée par l'enseignante en classe (ex. 6E-INSCR-7KQ4).
  function nouvelleCle(classe) {
    let c = (PREFIXES[classe] || "XX") + "-INSCR-";
    for (let i = 0; i < 4; i++) c += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    return c;
  }

  // =================== MODE ESSAI (sans Firebase) ===================
  if (modeEssai) {
    const CLE = "mathsuivi-essai";
    let secours = null;
    function lire() {
      let d = secours;
      try { d = JSON.parse(localStorage.getItem(CLE)) || secours; } catch (e) {}
      if (d && !d.cles) d.cles = {};
      if (!d) {
        d = { codes: {}, cles: {}, reponses: [], maitrises: {}, lacunes: [], reglages: {} };
        Object.keys(PREFIXES).forEach(function (classe) {
          let code = PREFIXES[classe] + "-ESSAI";
          d.codes[code.toLowerCase()] = { code: code, classe: classe, actif: true, cree: new Date().toISOString() };
        });
      }
      return d;
    }
    function ecrire(d) { secours = d; try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {} }
    let session = null;
    function garderSession(s) { session = s; try { sessionStorage.setItem(CLE + "-session", JSON.stringify(s)); } catch (e) {} return s; }

    return {
      modeEssai: true,
      restaurer: async function () {
        try { session = JSON.parse(sessionStorage.getItem(CLE + "-session")); } catch (e) {}
        return session;
      },
      connexionEleve: async function (code) {
        code = code.trim().toUpperCase();
        let c = lire().codes[code.toLowerCase()];
        if (!c || c.actif === false) throw erreur("Code inconnu ou désactivé. Vérifie ton code.");
        return garderSession({ role: "eleve", uid: "essai-" + code, code: code, classe: c.classe });
      },
      connexionPersonnel: async function (email, mdp) {
        email = email.trim().toLowerCase();
        if (mdp !== "essai" || (email !== "prof" && email !== "admin")) throw erreur("Identifiant ou mot de passe incorrect.");
        return garderSession({ role: email === "prof" ? "prof" : "admin", uid: "essai-" + email, email: email });
      },
      deconnexion: async function () { session = null; try { sessionStorage.removeItem(CLE + "-session"); } catch (e) {} },
      creerCodes: async function (classe, nombre) {
        let d = lire(), liste = [];
        while (liste.length < nombre) {
          let code = nouveauCode(classe);
          if (d.codes[code.toLowerCase()]) continue;
          d.codes[code.toLowerCase()] = { code: code, classe: classe, actif: true, cree: new Date().toISOString() };
          liste.push(code);
        }
        ecrire(d);
        return liste;
      },
      listerCodes: async function () { let c = lire().codes; return Object.keys(c).map(function (k) { return c[k]; }); },
      // Une seule clé active par classe : en créer une nouvelle ferme l'ancienne.
      creerCle: async function (classe) {
        let d = lire();
        Object.keys(d.cles).forEach(function (k) { if (d.cles[k].classe === classe) d.cles[k].actif = false; });
        let cle = nouvelleCle(classe);
        d.cles[cle.toLowerCase()] = { cle: cle, classe: classe, actif: true, cree: new Date().toISOString() };
        ecrire(d);
        return cle;
      },
      listerCles: async function () { let c = lire().cles; return Object.keys(c).map(function (k) { return c[k]; }); },
      changerCle: async function (cle, actif) { let d = lire(); if (d.cles[cle.toLowerCase()]) d.cles[cle.toLowerCase()].actif = actif; ecrire(d); },
      inscrireEleve: async function (cle) {
        cle = cle.trim().toUpperCase();
        let d = lire(), k = d.cles[cle.toLowerCase()];
        if (!k || k.actif === false) throw erreur("Clé d'inscription inconnue ou fermée. Demande la clé à ton enseignant(e).");
        let code;
        do { code = nouveauCode(k.classe); } while (d.codes[code.toLowerCase()]);
        d.codes[code.toLowerCase()] = { code: code, classe: k.classe, actif: true, cree: new Date().toISOString(), inscription: true };
        ecrire(d);
        return garderSession({ role: "eleve", uid: "essai-" + code, code: code, classe: k.classe });
      },
      changerCode: async function (code, actif) { let d = lire(); if (d.codes[code.toLowerCase()]) d.codes[code.toLowerCase()].actif = actif; ecrire(d); },
      enregistrerReponse: async function (r) {
        let d = lire();
        d.reponses.push(Object.assign({ uid: session.uid, code: session.code, date: new Date().toISOString() }, r));
        ecrire(d);
      },
      lireMaitrise: async function () { return (lire().maitrises[session.uid] || {}).notions || {}; },
      lireHistorique: async function () { return (lire().maitrises[session.uid] || {}).historique || {}; },
      sauverMaitrise: async function (m, h) {
        let d = lire();
        d.maitrises[session.uid] = { uid: session.uid, code: session.code, classe: session.classe, notions: m, historique: h || {}, maj: new Date().toISOString() };
        ecrire(d);
      },
      enregistrerLacune: async function (l) {
        let d = lire();
        d.lacunes.push(Object.assign({ uid: session.uid, code: session.code, date: new Date().toISOString() }, l));
        ecrire(d);
      },
      toutesReponses: async function () { return lire().reponses; },
      toutesMaitrises: async function () { let m = lire().maitrises; return Object.keys(m).map(function (k) { return m[k]; }); },
      toutesLacunes: async function () { return lire().lacunes; },
      lireReglages: async function () { return lire().reglages || {}; },
      sauverReglages: async function (r) { let d = lire(); d.reglages = r; ecrire(d); }
    };
  }

  // =================== AVEC FIREBASE ===================
  if (typeof firebase === "undefined") {
    let horsLigne = async function () { throw erreur("Impossible de joindre Firebase : vérifiez la connexion internet, puis rechargez la page."); };
    return { modeEssai: false, restaurer: async function () { return null; }, connexionEleve: horsLigne, connexionPersonnel: horsLigne, inscrireEleve: horsLigne, deconnexion: async function () {} };
  }

  firebase.initializeApp(configFirebase);
  const auth = firebase.auth();
  const db = firebase.firestore();
  // Garde les réponses sur l'appareil quand le réseau coupe, puis les envoie.
  db.enablePersistence({ synchronizeTabs: true }).catch(function () {});
  const maintenant = function () { return firebase.firestore.FieldValue.serverTimestamp(); };
  let session = null;

  function roleDe(email) {
    email = (email || "").toLowerCase();
    if (comptesPersonnel.prof && email === comptesPersonnel.prof.toLowerCase()) return "prof";
    if (comptesPersonnel.administration && email === comptesPersonnel.administration.toLowerCase()) return "admin";
    if (email.endsWith("@" + DOMAINE_ELEVES)) return "eleve";
    return null;
  }

  async function sessionDe(user) {
    let role = roleDe(user.email);
    if (!role) { await auth.signOut(); throw erreur("Ce compte n'a pas accès à MathSuivi."); }
    let s = { role: role, uid: user.uid, email: user.email };
    if (role === "eleve") {
      let code = user.email.split("@")[0];
      let doc = await db.collection("codes").doc(code).get();
      if (!doc.exists || doc.data().actif === false) { await auth.signOut(); throw erreur("Ce code est désactivé. Demande à ton enseignant."); }
      s.code = code.toUpperCase();
      s.classe = doc.data().classe;
    }
    session = s;
    return s;
  }

  function messageAuth(e) {
    let c = e && e.code;
    if (c === "auth/network-request-failed") return "Pas de connexion internet. Réessaie dans un moment.";
    if (c === "auth/too-many-requests") return "Trop d'essais. Attends quelques minutes.";
    return null;
  }

  function enIso(d) {
    let x = Object.assign({}, d);
    if (x.date && x.date.toDate) x.date = x.date.toDate().toISOString();
    if (x.maj && x.maj.toDate) x.maj = x.maj.toDate().toISOString();
    if (x.cree && x.cree.toDate) x.cree = x.cree.toDate().toISOString();
    if (!x.date && x.dateLocale) x.date = x.dateLocale;
    return x;
  }
  async function tout(collection) {
    let res = await db.collection(collection).get();
    return res.docs.map(function (d) { return enIso(d.data()); });
  }

  return {
    modeEssai: false,
    restaurer: function () {
      return new Promise(function (resolve) {
        let arret = auth.onAuthStateChanged(async function (user) {
          arret();
          if (!user) return resolve(null);
          try { resolve(await sessionDe(user)); } catch (e) { resolve(null); }
        });
      });
    },
    connexionEleve: async function (code) {
      code = code.trim().toUpperCase();
      try {
        let r = await auth.signInWithEmailAndPassword(code.toLowerCase() + "@" + DOMAINE_ELEVES, code);
        return await sessionDe(r.user);
      } catch (e) {
        let m = messageAuth(e);
        if (!m && e.message && e.message.indexOf("désactivé") >= 0) m = e.message;
        throw erreur(m || "Code inconnu. Vérifie ton code.");
      }
    },
    connexionPersonnel: async function (email, mdp) {
      try {
        let r = await auth.signInWithEmailAndPassword(email.trim(), mdp);
        let s = await sessionDe(r.user);
        if (s.role === "eleve") { await auth.signOut(); throw erreur("Les élèves se connectent avec leur code."); }
        return s;
      } catch (e) {
        throw erreur(messageAuth(e) || (e.message && e.message.indexOf("MathSuivi") >= 0 ? e.message : "E-mail ou mot de passe incorrect."));
      }
    },
    deconnexion: async function () { session = null; await auth.signOut(); },
    // Crée les comptes élèves avec une 2e connexion Firebase, pour que
    // l'enseignant reste connecté pendant la création.
    creerCodes: async function (classe, nombre) {
      let app2 = firebase.apps.find(function (a) { return a.name === "creation"; }) || firebase.initializeApp(configFirebase, "creation");
      let liste = [];
      while (liste.length < nombre) {
        let code = nouveauCode(classe);
        try {
          await app2.auth().createUserWithEmailAndPassword(code.toLowerCase() + "@" + DOMAINE_ELEVES, code);
          await app2.auth().signOut();
          await db.collection("codes").doc(code.toLowerCase()).set({ code: code, classe: classe, actif: true, cree: maintenant() });
          liste.push(code);
        } catch (e) {
          if (e.code !== "auth/email-already-in-use") throw erreur("Création impossible : " + (messageAuth(e) || e.message));
        }
      }
      return liste;
    },
    listerCodes: function () { return tout("codes"); },
    // Clés d'inscription : une seule active par classe.
    creerCle: async function (classe) {
      let anciennes = await db.collection("clesInscription").where("classe", "==", classe).get();
      await Promise.all(anciennes.docs.map(function (d) { return d.ref.update({ actif: false }); }));
      let cle = nouvelleCle(classe);
      await db.collection("clesInscription").doc(cle.toLowerCase()).set({ cle: cle, classe: classe, actif: true, cree: maintenant() });
      return cle;
    },
    listerCles: function () { return tout("clesInscription"); },
    changerCle: function (cle, actif) { return db.collection("clesInscription").doc(cle.toLowerCase()).update({ actif: actif }); },
    // L'élève s'inscrit seul avec la clé de sa classe : un code lui est attribué.
    inscrireEleve: async function (cle) {
      cle = cle.trim().toUpperCase();
      let doc;
      try { doc = await db.collection("clesInscription").doc(cle.toLowerCase()).get(); } catch (e) { throw erreur(messageAuth(e) || "Clé d'inscription inconnue ou fermée. Demande la clé à ton enseignant(e)."); }
      if (!doc.exists || doc.data().actif === false) throw erreur("Clé d'inscription inconnue ou fermée. Demande la clé à ton enseignant(e).");
      let classe = doc.data().classe;
      for (let essai = 0; essai < 5; essai++) {
        let code = nouveauCode(classe), r;
        try {
          r = await auth.createUserWithEmailAndPassword(code.toLowerCase() + "@" + DOMAINE_ELEVES, code);
        } catch (e) {
          if (e.code === "auth/email-already-in-use") continue;
          throw erreur(messageAuth(e) || "Inscription impossible pour le moment. Réessaie.");
        }
        try {
          await db.collection("codes").doc(code.toLowerCase()).set({ code: code, classe: classe, actif: true, cree: maintenant(), inscription: true, cle: cle.toLowerCase() });
        } catch (e) {
          // Le code n'a pas pu être enregistré : on supprime le compte à moitié créé.
          try { await r.user.delete(); } catch (e2) { await auth.signOut(); }
          throw erreur("Inscription refusée : la clé vient peut-être d'être fermée. Demande à ton enseignant(e).");
        }
        return await sessionDe(r.user);
      }
      throw erreur("Inscription impossible pour le moment. Réessaie.");
    },
    changerCode: function (code, actif) { return db.collection("codes").doc(code.toLowerCase()).update({ actif: actif }); },
    enregistrerReponse: function (r) {
      return db.collection("reponses").add(Object.assign({ uid: session.uid, code: session.code, date: maintenant(), dateLocale: new Date().toISOString() }, r)).catch(function () {});
    },
    lireMaitrise: async function () {
      let doc = await db.collection("maitrise").doc(session.uid).get();
      return doc.exists ? (doc.data().notions || {}) : {};
    },
    lireHistorique: async function () {
      let doc = await db.collection("maitrise").doc(session.uid).get();
      return doc.exists ? (doc.data().historique || {}) : {};
    },
    sauverMaitrise: function (m, h) {
      return db.collection("maitrise").doc(session.uid).set({ uid: session.uid, code: session.code, classe: session.classe, notions: m, historique: h || {}, maj: maintenant() }).catch(function () {});
    },
    enregistrerLacune: function (l) {
      return db.collection("lacunes").add(Object.assign({ uid: session.uid, code: session.code, date: maintenant(), dateLocale: new Date().toISOString() }, l)).catch(function () {});
    },
    toutesReponses: function () { return tout("reponses"); },
    toutesMaitrises: function () { return tout("maitrise"); },
    toutesLacunes: function () { return tout("lacunes"); },
    lireReglages: async function () {
      try { let doc = await db.collection("reglages").doc("general").get(); return doc.exists ? doc.data() : {}; } catch (e) { return {}; }
    },
    sauverReglages: function (r) { return db.collection("reglages").doc("general").set(r); }
  };
})();
