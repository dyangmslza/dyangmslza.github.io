
// =========================================
// DAYANG PORTFOLIO
// ANIMATION SYSTEM
// =========================================

(() => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const mobileScreen = window.matchMedia(
        "(max-width: 768px)"
    );


    // ================= PARTICLES =================

    function createParticles() {

        const container =
            document.getElementById("particles");

        if (!container) return;

        container.replaceChildren();

        if (reducedMotion.matches) return;

        const particleCount =
            mobileScreen.matches ? 12 : 30;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < particleCount; i++) {

            const particle =
                document.createElement("span");

            particle.className = "particle";

            particle.style.setProperty(
                "--size",
                `${Math.random() * 4 + 2}px`
            );

            particle.style.setProperty(
                "--left",
                `${Math.random() * 100}%`
            );

            particle.style.setProperty(
                "--top",
                `${Math.random() * 100}%`
            );

            particle.style.setProperty(
                "--duration",
                `${Math.random() * 6 + 4}s`
            );

            particle.style.setProperty(
                "--delay",
                `${Math.random() * -8}s`
            );

            fragment.appendChild(particle);
        }

        container.appendChild(fragment);
    }


    // ================= PARALLAX =================

    const hero = document.querySelector(".hero");

    let ticking = false;

    function updateParallax() {

        if (hero) {

            const disabled =
                reducedMotion.matches ||
                mobileScreen.matches;

            const movement = disabled
                ? 0
                : Math.min(
                    Math.max(window.scrollY * 0.15, 0),
                    hero.offsetHeight * 0.08
                );

            hero.style.setProperty(
                "--parallax-y",
                `${movement}px`
            );
        }

        ticking = false;
    }

    function requestParallax() {

        if (!ticking) {

            ticking = true;

            window.requestAnimationFrame(
                updateParallax
            );
        }
    }

    window.addEventListener(
        "scroll",
        requestParallax,
        { passive: true }
    );


    // ================= SCROLL REVEAL =================

    let revealObserver;

    function initializeScrollReveal() {

        const elements =
            document.querySelectorAll(
                ".content-section h2, .glass-card, .reveal"
            );

        if (revealObserver) {
            revealObserver.disconnect();
        }

        if (
            reducedMotion.matches ||
            !("IntersectionObserver" in window)
        ) {

            elements.forEach(element => {

                element.classList.remove("reveal-ready");
                element.classList.add("is-visible");

            });

            return;
        }

        revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "is-visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );
                    }
                });
            },

            {
                threshold: 0.1
            }
        );

        elements.forEach(element => {

            if (!element.classList.contains("is-visible")) {

                element.classList.add("reveal-ready");

                revealObserver.observe(element);
            }
        });
    }


    // ================= INITIALIZE =================

    createParticles();

    updateParallax();

    initializeScrollReveal();


    // ================= RESPONSIVE UPDATES =================

    mobileScreen.addEventListener("change", () => {

        createParticles();
        requestParallax();

    });

    reducedMotion.addEventListener("change", () => {

        createParticles();
        requestParallax();
        initializeScrollReveal();

    });


    // ================= SAKURA ANIMATION =================

    (() => {

        const heroBackground =
            document.querySelector(".hero-background");

        if (!heroBackground) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const mobileScreen = window.matchMedia(
            "(max-width: 768px)"
        );

        function createSakuraPetals() {

            // Remove previous petals

            heroBackground
                .querySelectorAll(".sakura-petal")
                .forEach(petal => petal.remove());

            if (reducedMotion.matches) return;

            const petalCount =
                mobileScreen.matches ? 10 : 25;

            const fragment =
                document.createDocumentFragment();

            for (let i = 0; i < petalCount; i++) {

                const petal =
                    document.createElement("span");

                petal.className = "sakura-petal";

                petal.style.setProperty(
                    "--left",
                    `${Math.random() * 100}%`
                );

                petal.style.setProperty(
                    "--size",
                    `${Math.random() * 9 + 5}px`
                );

                petal.style.setProperty(
                    "--duration",
                    `${Math.random() * 8 + 7}s`
                );

                petal.style.setProperty(
                    "--delay",
                    `${Math.random() * -15}s`
                );

                fragment.appendChild(petal);
            }

            heroBackground.appendChild(fragment);
        }

        createSakuraPetals();

        mobileScreen.addEventListener(
            "change",
            createSakuraPetals
        );

        reducedMotion.addEventListener(
            "change",
            createSakuraPetals
        );

    })();


})();
