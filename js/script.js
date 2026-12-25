document.addEventListener("DOMContentLoaded", () => {
    // 1. Mode sombre / clair avec sauvegarde dans localStorage
    const themeToggleBtn = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggleBtn.textContent = "Mode clair";
    }

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        themeToggleBtn.textContent = isDark ? "Mode clair" : "Mode sombre";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });

    // 2. Bouton "Retour en haut"
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // 3. Validation côté client du formulaire de contact
    const contactForm = document.getElementById("contact-form");
    const nomInput = document.getElementById("nom");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const errorNom = document.getElementById("error-nom");
    const errorEmail = document.getElementById("error-email");
    const errorMessage = document.getElementById("error-message");
    const formSuccess = document.getElementById("form-success");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Réinitialisation des messages
        errorNom.textContent = "";
        errorEmail.textContent = "";
        errorMessage.textContent = "";
        formSuccess.textContent = "";

        let isValid = true;
        const nom = nomInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nom.length < 2) {
            errorNom.textContent = "Veuillez entrer votre nom complet (au moins 2 caractères).";
            isValid = false;
        }

        if (!emailPattern.test(email)) {
            errorEmail.textContent = "Veuillez entrer une adresse e-mail valide.";
            isValid = false;
        }

        if (message.length < 10) {
            errorMessage.textContent = "Votre message doit contenir au moins 10 caractères.";
            isValid = false;
        }

        if (isValid) {
            formSuccess.textContent = "Merci ! Votre message a été validé avec succès.";
            contactForm.reset();
        }
    });
});
