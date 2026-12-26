document.addEventListener("DOMContentLoaded", () => {
    // 1. Menu Hamburger (ouverture / fermeture sur mobile)
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = navMenu.querySelectorAll("a");

    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Fermer le menu mobile lorsqu'on clique sur un lien
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // 2. Validation côté client du formulaire de réservation
    const reservationForm = document.getElementById("reservation-form");
    const nomInput = document.getElementById("nom");
    const dateInput = document.getElementById("date");
    const personnesInput = document.getElementById("personnes");

    const errorNom = document.getElementById("error-nom");
    const errorDate = document.getElementById("error-date");
    const errorPersonnes = document.getElementById("error-personnes");
    const formSuccess = document.getElementById("form-success");

    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Réinitialiser les messages
        errorNom.textContent = "";
        errorDate.textContent = "";
        errorPersonnes.textContent = "";
        formSuccess.textContent = "";

        let isValid = true;
        const nom = nomInput.value.trim();
        const dateValue = dateInput.value;
        const personnes = parseInt(personnesInput.value, 10);

        // Vérification du nom
        if (nom.length < 2) {
            errorNom.textContent = "Veuillez saisir votre nom complet (au moins 2 caractères).";
            isValid = false;
        }

        // Vérification de la date (obligatoire et non passée)
        if (!dateValue) {
            errorDate.textContent = "Veuillez choisir une date de réservation.";
            isValid = false;
        } else {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const selectedDate = new Date(dateValue);
            if (selectedDate < today) {
                errorDate.textContent = "La date de réservation ne peut pas être dans le passé.";
                isValid = false;
            }
        }

        // Vérification du nombre de personnes
        if (isNaN(personnes) || personnes < 1 || personnes > 20) {
            errorPersonnes.textContent = "Veuillez indiquer un nombre de personnes entre 1 et 20.";
            isValid = false;
        }

        if (isValid) {
            formSuccess.textContent = `Merci ${nom} ! Votre table pour ${personnes} personne(s) le ${dateValue} : vos informations sont valides.`;
            reservationForm.reset();
        }
    });
});
