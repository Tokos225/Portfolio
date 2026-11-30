// Filtrage sur projets.html (cartes + grands titres de section)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const categoryBlocks = document.querySelectorAll(".category-block");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            categoryBlocks.forEach((block) => {
                const blockCat = block.getAttribute("data-section-cat");
                block.style.display = filter === "all" || blockCat === filter ? "block" : "none";
            });

            projectCards.forEach((card) => {
                const cat = card.getAttribute("data-category");
                if (filter === "all" || cat === filter) {
                    card.style.display = card.classList.contains("ps-card") ? "flex" : "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // Lightbox au clic sur les images de certificats et projets
    const lightbox = document.getElementById("media-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");

    if (lightbox && lightboxImg && lightboxClose) {
        const clickableImages = document.querySelectorAll(".cert-media img, .project-media img");

        clickableImages.forEach((img) => {
            img.addEventListener("click", () => {
                lightboxImg.src = img.currentSrc || img.src;
                lightboxImg.alt = img.alt || "Aperçu";
                lightboxImg.style.transform = img.classList.contains("cert-upright")
                    ? "rotate(-90deg) scale(1.15)"
                    : "none";
                if (lightboxCaption) {
                    lightboxCaption.textContent = img.alt || "";
                }
                lightbox.classList.add("is-open");
                lightbox.setAttribute("aria-hidden", "false");
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove("is-open");
            lightbox.setAttribute("aria-hidden", "true");
            lightboxImg.src = "";
            lightboxImg.style.transform = "none";
        };

        lightboxClose.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
                closeLightbox();
            }
        });
    }

// Préremplissage automatique si un visiteur clique sur "Commander" depuis une carte
    const params = new URLSearchParams(window.location.search);
    const article = params.get("article");
    if (article) {
        const sujetSelect = document.getElementById("sujet");
        const messageArea = document.getElementById("message");
        if (sujetSelect) {
            sujetSelect.value = "Graphisme / Vidéo";
        }
        if (messageArea && !messageArea.value) {
            messageArea.value = `Bonjour Serge, je suis intéressé par la création "${article}" vue sur votre portfolio. Pouvons-nous échanger sur les détails et la commande ?`;
        }
    }

// Préremplissage si clic sur "Commander" avec ?article=...
    const params = new URLSearchParams(window.location.search);
    const article = params.get("article");
    if (article) {
        const sujetSelect = document.getElementById("sujet");
        const messageArea = document.getElementById("message");
        if (sujetSelect) {
            sujetSelect.value = "Graphisme / Vidéo";
        }
        if (messageArea && !messageArea.value) {
            messageArea.value = `Bonjour Serge, je suis intéressé par la création "${article}" vue sur votre portfolio. Pouvons-nous échanger sur la commande ?`;
        }
    }

    // Envoi du formulaire vers WhatsApp
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nom = document.getElementById("nom")?.value.trim() || "";
            const contactInfo = document.getElementById("email")?.value.trim() || "";
            const sujet = document.getElementById("sujet")?.value || "";
            const message = document.getElementById("message")?.value.trim() || "";

            const numeroWhatsApp = "2250502176962"; // Remplace par ton numéro sans + ni espaces

            const texteWhatsApp = [
                "Bonjour Serge, nouveau message depuis ton portfolio :",
                `• Nom : ${nom}`,
                `• Contact : ${contactInfo}`,
                `• Sujet : ${sujet}`,
                `• Message : ${message}`
            ].join("\n");

            const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texteWhatsApp)}`;

            if (formStatus) {
                formStatus.textContent = "Redirection vers WhatsApp avec votre message prêt à envoyer...";
            }

            window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
        });
    }