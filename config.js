/* =========================================================
   RÉGLAGES COMMUNS (page Admin + page Borne)
   À remplir une seule fois, pendant l'installation.
   ========================================================= */
window.POINTAGE_CONFIG = {
  // Nom de la plateforme, affiché sur la page Admin et sur la tablette
  NOM_PLATEFORME: "IFS-BK Présence",

  // Adresse du script Google (étape « Déployer » → « Application Web »), qui finit par /exec
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyibi2J88ylf3P7Gy24LbMpo8PshqD0fkGlE9UaS8I7oGwnKYulbHruYQn_i96gpBPZow/exec",

  // Clé de la tablette : EXACTEMENT la même valeur que CLE_BORNE dans le script Google
  CLE_BORNE: "borne-ifs-k93hd72",

  // Sévérité de la reconnaissance : plus petit = plus strict (0.45 à 0.55 conseillé)
  SEUIL: 0.5
};
