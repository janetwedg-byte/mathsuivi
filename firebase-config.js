// =====================================================
// CONFIGURATION FIREBASE
// 1. Collez ici la configuration de votre projet Firebase
//    (console Firebase → ⚙️ Paramètres du projet → Vos applications → Web).
//    Ces valeurs ne sont pas des mots de passe : elles peuvent être publiques.
// 2. Écrivez les adresses e-mail des deux comptes du personnel
//    (créés dans Firebase → Authentication → Ajouter un utilisateur).
// Tant que apiKey est vide, le site fonctionne en « mode essai » :
// tout reste dans le navigateur, avec des codes d'essai.
// =====================================================
const configFirebase = {
  apiKey: "AIzaSyAo57DMDoLWxltHkgX6McgztGpHSGLkCac",
  authDomain: "mathsuivi.firebaseapp.com",
  projectId: "mathsuivi",
  storageBucket: "mathsuivi.firebasestorage.app",
  messagingSenderId: "374912947424",
  appId: "1:374912947424:web:e4e46fa2cad1babfb02c85"
};

const comptesPersonnel = {
  prof: "janetwedg@gmail.com",                       // espace enseignant + administration
  administration: "kalifacheicksangare@gmail.com"   // espace administration seulement
};
