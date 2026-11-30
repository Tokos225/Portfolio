document.addEventListener("DOMContentLoaded", () => {
    // 1. Chargement dynamique sur details.html
    const detailContainer = document.getElementById("detail-container");
    if (detailContainer && typeof PORTFOLIO_DATA !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const itemId = params.get("id");
        const data = PORTFOLIO_DATA[itemId];

        if (data) {
            document.title = `${data.title} | Serge.`;
            document.getElementById("detail-icon").innerHTML = `<i class="${data.icon}"></i>`;
            document.getElementById("detail-category").textContent = data.category;
            document.getElementById("detail-title").textContent = data.title;
            document.getElementById("detail-subtitle").textContent = data.subtitle;
            document.getElementById("detail-description").textContent = data.description;
            document.getElementById("detail-meta").textContent = data.meta;

            document.getElementById("detail-points").innerHTML =
                data.points.map((pt) => `<li>${pt}</li>`).join("");

            document.getElementById("detail-tags").innerHTML =
                data.tags.map((tag) => `<span>${tag}</span>`).join("");
        } else {
            document.getElementById("detail-title").textContent = "Élément introuvable";
            document.getElementById("detail-description").textContent =
                "Retournez à l'accueil pour choisir une section.";
        }
    }

    // 2. Animation du sous-titre bleu (#00abf0)
    const titles = [
        "Futur Analyste SOC & Pentester",
        "Développeur Web (Django / SQL)",
        "Graphiste Adobe Photoshop",
        "Monteur Vidéo (Premiere Pro)"
    ];
    let tIndex = 0, cIndex = 0, isDel = false;
    const typingText = document.getElementById("typing-text");

    function animateTitle() {
        if (!typingText) return;
        const word = titles[tIndex];
        typingText.textContent = isDel ? word.substring(0, cIndex - 1) : word.substring(0, cIndex + 1);
        cIndex += isDel ? -1 : 1;

        let speed = isDel ? 40 : 80;
        if (!isDel && cIndex === word.length) {
            speed = 1800;
            isDel = true;
        } else if (isDel && cIndex === 0) {
            isDel = false;
            tIndex = (tIndex + 1) % titles.length;
            speed = 350;
        }
        setTimeout(animateTitle, speed);
    }
    animateTitle();

    // 3. Menu Mobile (icône burger Boxicons)
    const menuIcon = document.getElementById("menu-icon");
    const navbar = document.querySelector(".navbar");
    if (menuIcon && navbar) {
        menuIcon.addEventListener("click", () => {
            menuIcon.classList.toggle("bx-x");
            navbar.classList.toggle("active");
        });
    }

    // 4. Lien actif au scroll
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("header nav a");
    window.addEventListener("scroll", () => {
        let top = window.scrollY;
        sections.forEach((sec) => {
            let offset = sec.offsetTop - 150;
            let height = sec.offsetHeight;
            let id = sec.getAttribute("id");
            if (top >= offset && top < offset + height) {
                navLinks.forEach((links) => links.classList.remove("active"));
                const activeLink = document.querySelector(`header nav a[href*="${id}"]`);
                if (activeLink) activeLink.classList.add("active");
            }
        });
        if (menuIcon && navbar) {
            menuIcon.classList.remove("bx-x");
            navbar.classList.remove("active");
        }
    });

    // 5. Filtrage des réalisations
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.dataset.filter;
            projectItems.forEach((item) => {
                item.style.display = filter === "all" || item.dataset.category === filter ? "flex" : "none";
            });
        });
    });

    // 6. Formulaire de contact
    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (contactForm && feedback) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            feedback.textContent = `Merci ${name} ! Votre message a bien été envoyé.`;
            contactForm.reset();
        });
    }
});