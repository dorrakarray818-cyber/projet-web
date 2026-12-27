// =========================================================
// contact.js : vérification du formulaire de contact
// =========================================================

// Fonction appelée à l'envoi du formulaire (onsubmit).
// Elle renvoie true si tout est correct (le message part), false sinon.
function verifierContact() {
    var nom = document.getElementById("nom").value.trim();
    var prenom = document.getElementById("prenom").value.trim();
    var entreprise = document.getElementById("entreprise").value.trim();
    var email = document.getElementById("email").value.trim();
    var objet = document.getElementById("objet").value;
    var message = document.getElementById("message").value.trim();
    var accord = document.getElementById("accord").checked;

    // 1) Champs obligatoires
    if (nom == "" || prenom == "" || entreprise == "" || email == "" || message == "") {
        alert("Merci de remplir tous les champs obligatoires (*).");
        return false;
    }

    // 2) Vérification simple de l'email : un @ (pas au début) et un point après le @
    var posArobase = email.indexOf("@");
    var posPoint = email.lastIndexOf(".");
    if (posArobase < 1 || posPoint < posArobase + 2 || posPoint == email.length - 1) {
        alert("L'adresse email n'est pas valide.");
        document.getElementById("email").focus();
        return false;
    }

    // 3) Objet du message
    if (objet == "") {
        alert("Veuillez choisir l'objet de votre message.");
        return false;
    }

    // 4) Longueur du message
    if (message.length < 10) {
        alert("Votre message est trop court (10 caractères minimum).");
        return false;
    }

    // 5) Case à cocher
    if (accord == false) {
        alert("Veuillez cocher la case d'accord avant d'envoyer.");
        return false;
    }

    alert("Merci " + prenom + " ! Votre logiciel de messagerie va s'ouvrir pour envoyer le message.");
    return true;
}

// Compteur de caractères du message (appelé à chaque frappe : oninput)
function compterCaracteres() {
    var texte = document.getElementById("message").value;
    document.getElementById("compteur").innerHTML = texte.length + " / 500 caractères";
}

// Remettre le compteur à zéro quand on clique sur "Effacer"
function effacerCompteur() {
    document.getElementById("compteur").innerHTML = "0 / 500 caractères";
}
