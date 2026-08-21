/* ============================================================
   CONFIG DU SITE EKOSYSTÈME SARL
   ------------------------------------------------------------
   Modifiez UNIQUEMENT les valeurs ci-dessous (entre guillemets).
   Ce fichier est lu par toutes les pages du site : pas besoin
   de toucher aux fichiers .html pour changer un numéro, un
   réseau social ou l'adresse d'envoi des formulaires.
   Après modification, enregistrez le fichier, c'est tout.
   ============================================================ */

const SITE_CONFIG = {
  // Numéros de téléphone (appel + WhatsApp), format international sans espace
  phones: [
    { display: "+237 655 65 76 19", tel: "237655657619" },
    { display: "+237 640 14 80 85", tel: "237640148085" },
    { display: "+237 655 78 49 39", tel: "237655784939" }
  ],

  // Numéro utilisé pour le bouton WhatsApp flottant (le 1er de la liste ci-dessus par défaut)
  whatsappPrimary: "237655657619",
  whatsappMessage: "Bonjour Ekosystème, je souhaite avoir des informations.",

  // Réseaux sociaux — À VÉRIFIER / CORRIGER : ces liens ont été construits
  // à partir des noms de compte que vous avez donnés, mais n'ont pas pu
  // être confirmés en ligne. Remplacez par les vraies URLs quand vous les aurez.
  social: {
    tiktokAccounts: [
      { label: "@ekosystemesarl", url: "https://www.tiktok.com/@ekosystemesarl" },
      { label: "@ekosystemeservice", url: "https://www.tiktok.com/@ekosystemeservice" },
      { label: "@ekosystemeservicesarl", url: "https://www.tiktok.com/@ekosystemeservicesarl" }
    ],
    facebookUrl: "https://www.facebook.com/EkosystemeSARL"
  },

  // E-mail affiché sur le site
  email: "contact@ekosysteme-sarl.com",

  // Adresse affichée
  address: "Douala, Cameroun",

  // FORMULAIRES — Étape à faire par vous :
  // 1. Créez un compte gratuit sur https://formspree.io
  // 2. Créez UN formulaire Formspree PAR ligne ci-dessous (4 au total :
  //    Contact, Inscription, Demande de service, Publication de bien)
  // 3. Copiez chaque ID fourni (ex: "abcdwxyz") et collez-le à la place
  //    du texte "VOTRE_ID_..." correspondant
  // Tant que ce n'est pas fait :
  //  - Contact et Inscription s'ouvrent dans l'e-mail du visiteur (fonctionne déjà)
  //  - Demande de service : pareil, e-mail automatique
  //  - Publication de bien (avec photos) : redirige vers WhatsApp, car un simple
  //    e-mail ne peut pas transporter de photos — Formspree, lui, le peut.
  formspree: {
    contactFormId: "VOTRE_ID_CONTACT",
    registerFormId: "VOTRE_ID_INSCRIPTION",
    serviceFormId: "VOTRE_ID_SERVICE",
    propertyFormId: "VOTRE_ID_BIEN"
  }
};

/* ------------------------------------------------------------
   SUPABASE — comptes utilisateurs réels (inscription / connexion)
   1. Créez un projet gratuit sur https://supabase.com
   2. Project Settings > API : copiez "Project URL" et la clé "anon public"
   3. Collez-les ci-dessous à la place des deux "VOTRE_..."
   4. (Recommandé pour tester vite) Authentication > Settings :
      désactivez "Confirm email" pour activer les comptes sans e-mail
      de confirmation. Laissez-le activé pour un vrai lancement public.
   ------------------------------------------------------------ */
SITE_CONFIG.supabase = {
  url: "VOTRE_URL_SUPABASE",        // ex: https://xxxxxxxx.supabase.co
  anonKey: "VOTRE_CLE_ANON_SUPABASE"
};
