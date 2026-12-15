document.addEventListener("DOMContentLoaded", () => {

    // ANIMACIÓN DE APARICIÓN DE LAS TARJETAS

    const cards = document.querySelectorAll(".food-card");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.10
        });

        cards.forEach((card) => {
            observer.observe(card);
        });

    } else {

        cards.forEach((card) => {
            card.classList.add("visible");
        });

    }


    // SELECCIÓN DE CATEGORÍAS

    const categoryLinks = document.querySelectorAll(".categories a");

    categoryLinks.forEach((link) => {

        link.addEventListener("click", () => {

            categoryLinks.forEach((item) => {
                item.classList.remove("selected");
            });

            link.classList.add("selected");

        });

    });


    // AÑO AUTOMÁTICO DEL PIE DE PÁGINA

    const footerText = document.querySelector("footer p");

    if (footerText) {

        footerText.textContent =
            `© ${new Date().getFullYear()} Sabor Urbano. Proyecto de demostración.`;

    }

});

