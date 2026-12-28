// ILISI Wallet - page de connexion


let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let btn_connexion = document.querySelector("#btn-connexion");
let lien_inscription = document.querySelector("#lien-inscription");
let zone_erreur = document.querySelector("#message-erreur");
let titre = document.querySelector("h1");


let client = {
    email: "zakaria@ilsi.ma",
    mdp: "123456"
};


let mode_connexion = true;


lien_inscription.addEventListener("click", function(e) {
    e.preventDefault(); 
    if (mode_connexion == true) {
        mode_connexion = false;
        titre.textContent = "Créer un compte";
        btn_connexion.textContent = "S'inscrire";
        lien_inscription.textContent = "Déjà un compte ? Se connecter";
        
        
        input_email.value = "";
        input_mdp.value = "";
        zone_erreur.textContent = "";
    } else {
       
        mode_connexion = true;
        titre.textContent = "Connexion";
        btn_connexion.textContent = "Se connecter";
        lien_inscription.textContent = "Créer un compte";
        zone_erreur.textContent = "";
    }
});


btn_connexion.addEventListener("click", function() {
    let email = input_email.value;
    let mdp = input_mdp.value;

    if (mode_connexion == true) {
        
        if (email == client.email && mdp == client.mdp) {
            window.location.href = "accueil.html";
        } else {
            zone_erreur.textContent = "Adresse e-mail ou mot de passe incorrect.";
        }

    } else {
        
        if (email != "" && mdp != "") {
            
            client.email = email;
            client.mdp = mdp;

            alert("Compte créé avec succès ! Vous pouvez maintenant vous connecter.");

           
            mode_connexion = true;
            titre.textContent = "Connexion";
            btn_connexion.textContent = "Se connecter";
            lien_inscription.textContent = "Créer un compte";
            
           
            input_email.value = email;
            input_mdp.value = "";
            zone_erreur.textContent = "";
        } else {
            zone_erreur.textContent = "Veuillez remplir les deux champs.";
        }
    }
});
