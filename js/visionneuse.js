/* ==========================================================
   visionneuse.js : afficher un certificat ou une attestation en grand
   Utilisé dans les pages Parcours, Stages et Événements
   ========================================================== */

// Appelée quand on clique sur le lien (ou l'image) d'un document.
// "lien" est la balise <a> cliquée : son href est le chemin de l'image
// et son title est le texte écrit sous l'image.
function afficherImage(lien) {
    document.getElementById("document-grand").innerHTML =
        '<img src="' + lien.href + '" alt="' + lien.title + '">' +
        '<figcaption>' + lien.title + '</figcaption>';

    // showModal() affiche la balise <dialog> par-dessus la page
    document.getElementById("visionneuse").showModal();

    // false : le navigateur ne suit pas le lien (on reste sur la page)
    return false;
}

// Ferme la fenêtre (la touche Échap la ferme aussi, automatiquement)
function fermerImage() {
    document.getElementById("visionneuse").close();
}

// Un clic sur le fond sombre, en dehors de l'image, ferme aussi la fenêtre
function clicFenetre(evenement) {
    if (evenement.target.id == "visionneuse") {
        fermerImage();
    }
}
