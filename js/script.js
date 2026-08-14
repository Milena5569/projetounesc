/* ========================================
   1. SWIPER - SITES & INTERFACES
======================================== */

const portfolioSwiper = new Swiper(
    ".portfolio-swiper",
    {
        slidesPerView: 1,

        spaceBetween: 0,

        loop: true,

        speed: 650,

        navigation: {
            nextEl:
                ".portfolio-swiper .swiper-button-next",

            prevEl:
                ".portfolio-swiper .swiper-button-prev",
        },

        pagination: {
            el:
                ".portfolio-swiper .swiper-pagination",

            clickable: true,
        },

        keyboard: {
            enabled: true,
        },
    }
);


/* ========================================
   2. SWIPER - SISTEMAS & PROJETOS
======================================== */

const systemsSwiper = new Swiper(
    ".systems-swiper",
    {
        slidesPerView: 1,

        spaceBetween: 0,

        loop: true,

        speed: 650,

        navigation: {
            nextEl:
                ".systems-swiper .swiper-button-next",

            prevEl:
                ".systems-swiper .swiper-button-prev",
        },

        pagination: {
            el:
                ".systems-swiper .swiper-pagination",

            clickable: true,
        },

        keyboard: {
            enabled: true,
        },
    }
);


/* ========================================
   3. MENU MOBILE
======================================== */

const menuButton =
    document.querySelector(".menu-toggle");

const menu =
    document.querySelector(".menu");


if (menuButton && menu) {

    menuButton.addEventListener(
        "click",
        () => {

            menu.classList.toggle("active");

            const menuOpen =
                menu.classList.contains("active");


            menuButton.setAttribute(
                "aria-expanded",
                menuOpen
            );


            menuButton.setAttribute(
                "aria-label",
                menuOpen
                    ? "Fechar menu"
                    : "Abrir menu"
            );


            const icon =
                menuButton.querySelector("i");


            if (icon) {

                icon.classList.toggle(
                    "fa-bars",
                    !menuOpen
                );

                icon.classList.toggle(
                    "fa-xmark",
                    menuOpen
                );

            }

        }
    );

}


/* ========================================
   4. FECHAR MENU AO CLICAR NOS LINKS
======================================== */

const menuLinks =
    document.querySelectorAll(".menu a");


menuLinks.forEach(
    (link) => {

        link.addEventListener(
            "click",
            () => {

                if (!menu || !menuButton) {
                    return;
                }


                menu.classList.remove("active");


                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );


                menuButton.setAttribute(
                    "aria-label",
                    "Abrir menu"
                );


                const icon =
                    menuButton.querySelector("i");


                if (icon) {

                    icon.classList.add(
                        "fa-bars"
                    );

                    icon.classList.remove(
                        "fa-xmark"
                    );

                }

            }
        );

    }
);


/* ========================================
   5. FECHAR MENU AO VOLTAR PARA DESKTOP
======================================== */

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth > 768 &&
            menu &&
            menuButton
        ) {

            menu.classList.remove("active");


            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );


            menuButton.setAttribute(
                "aria-label",
                "Abrir menu"
            );


            const icon =
                menuButton.querySelector("i");


            if (icon) {

                icon.classList.add(
                    "fa-bars"
                );

                icon.classList.remove(
                    "fa-xmark"
                );

            }

        }

    }
);


/* ========================================
   6. AOS - ANIMAÇÕES DE ENTRADA
======================================== */

const reduceMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


if (typeof AOS !== "undefined") {

    AOS.init({
        duration:
            reduceMotion
                ? 0
                : 700,

        easing:
            "ease-out",

        once:
            true,

        offset:
            80,

        disable:
            reduceMotion,
    });

}


/* ========================================
   7. PARTÍCULAS DECORATIVAS
======================================== */

const particlesContainer =
    document.querySelector(".particles");


if (particlesContainer) {

    const particleAmount = 55;


    for (
        let i = 0;
        i < particleAmount;
        i++
    ) {

        const particle =
            document.createElement("span");


        particle.classList.add(
            "particle"
        );


        /* Tamanho entre 1px e 3px */

        const size =
            Math.random() * 2 + 1;


        particle.style.width =
            `${size}px`;

        particle.style.height =
            `${size}px`;


        /* Posição aleatória */

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.top =
            `${Math.random() * 100}%`;


        /* Opacidade baixa */

        particle.style.opacity =
            (
                Math.random() * 0.22 +
                0.04
            ).toFixed(2);


        particlesContainer.appendChild(
            particle
        );

    }

}