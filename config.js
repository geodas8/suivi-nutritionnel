/* CONFIGURATION DE L'OUTIL — le seul fichier à modifier pour le déploiement.
   Tant que « url » est vide, l'outil fonctionne seul : aucune donnée n'est envoyée et aucun écran de consentement n'apparaît.
   Quand le comité d'éthique a donné son accord, collez ici l'adresse du script Google (voir GUIDE_GOOGLE_SHEET.txt). */
window.SUIVI_CONFIG = {
  url: "https://script.google.com/macros/s/AKfycbyD08pybJEQQ9tBT1Kllrjc-CRQMvtbLJZ1bIVvqqXsacjuAlV8CrVzQDg0jdgpMGFy/exec",            // adresse du script Google (commence par https://script.google.com/macros/s/...)
  key: "dissekokou1995",            // clé du projet (la même que dans le script Google)
  responsable: "Dr DISSE Kokou Geoffroy",    // ex. : « le Dr Kokou Géoffroy DISSE (CFRSP, Université de Lomé) »
  feedback: "https://ee.kobotoolbox.org/x/ZJEYcNHc",       // facultatif : adresse https d'un formulaire de retour (sans donnée de santé) ; affiche le bouton « Donner mon avis »
  contact: "dissegeoffroy@gmail.com"         // ex. : adresse e-mail ou numéro WhatsApp pour toute question ou demande de suppression
};
