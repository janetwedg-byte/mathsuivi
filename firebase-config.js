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
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

const comptesPersonnel = {
  prof: "",            // ex. "prof.mathsuivi@gmail.com" : espace enseignant + administration
  administration: ""   // ex. "admin.mathsuivi@gmail.com" : espace administration seulement
};
