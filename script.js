document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuButton = document.getElementById("menu");
    const navMenu = document.getElementById("nav");

    if (menuButton && navMenu) {

        menuButton.addEventListener("click", function () {

            navMenu.classList.toggle("open");

            const isOpen = navMenu.classList.contains("open");

            menuButton.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            // Change hamburger icon
            if (isOpen) {
                menuButton.innerHTML = "✕";
            } else {
                menuButton.innerHTML = "☰";
            }

        });


        // Close menu when clicking navigation link
        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.innerHTML = "☰";

            });

        });

    }


    /* =========================================
       STICKY HEADER
    ========================================= */

    const header = document.getElementById("header");

    function checkHeader() {

        if (!header) return;

        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener(
        "scroll",
        checkHeader,
        { passive: true }
    );

    checkHeader();


    /* =========================================
       HERO IMAGE SLIDER
    ========================================= */

    const slider = document.getElementById("slider");
    const prevButton = document.getElementById("prev");
    const nextButton = document.getElementById("next");
    const dotsContainer = document.getElementById("dots");

    if (slider) {

        const images = slider.querySelectorAll("img");

        let currentSlide = 0;
        let sliderTimer = null;


        /* Create dots */

        if (dotsContainer) {

            images.forEach(function (image, index) {

                const dot =
                    document.createElement("button");

                dot.type = "button";

                dot.setAttribute(
                    "aria-label",
                    "Go to slide " + (index + 1)
                );

                dot.addEventListener(
                    "click",
                    function () {

                        showSlide(index);

                        restartSlider();

                    }
                );

                dotsContainer.appendChild(dot);

            });

        }


        function showSlide(index) {

            if (!images.length) return;


            if (index >= images.length) {
                currentSlide = 0;
            }

            else if (index < 0) {
                currentSlide = images.length - 1;
            }

            else {
                currentSlide = index;
            }


            images.forEach(
                function (image, imageIndex) {

                    image.classList.toggle(
                        "active",
                        imageIndex === currentSlide
                    );

                }
            );


            if (dotsContainer) {

                const dots =
                    dotsContainer.querySelectorAll("button");

                dots.forEach(
                    function (dot, dotIndex) {

                        dot.classList.toggle(
                            "active",
                            dotIndex === currentSlide
                        );

                    }
                );

            }

        }


        function nextSlide() {

            showSlide(currentSlide + 1);

        }


        function previousSlide() {

            showSlide(currentSlide - 1);

        }


        function startSlider() {

            clearInterval(sliderTimer);

            sliderTimer =
                setInterval(
                    nextSlide,
                    4500
                );

        }


        function restartSlider() {

            clearInterval(sliderTimer);

            startSlider();

        }


        /* Previous */

        if (prevButton) {

            prevButton.addEventListener(
                "click",
                function () {

                    previousSlide();

                    restartSlider();

                }
            );

        }


        /* Next */

        if (nextButton) {

            nextButton.addEventListener(
                "click",
                function () {

                    nextSlide();

                    restartSlider();

                }
            );

        }


        /* Pause slider on desktop */

        slider.addEventListener(
            "mouseenter",
            function () {

                clearInterval(sliderTimer);

            }
        );


        slider.addEventListener(
            "mouseleave",
            function () {

                startSlider();

            }
        );


        /* Mobile swipe */

        let touchStartX = 0;
        let touchEndX = 0;


        slider.addEventListener(
            "touchstart",
            function (event) {

                touchStartX =
                    event.changedTouches[0].screenX;

            },
            { passive: true }
        );


        slider.addEventListener(
            "touchend",
            function (event) {

                touchEndX =
                    event.changedTouches[0].screenX;

                const distance =
                    touchStartX - touchEndX;


                if (Math.abs(distance) > 50) {

                    if (distance > 0) {
                        nextSlide();
                    } else {
                        previousSlide();
                    }

                    restartSlider();

                }

            },
            { passive: true }
        );


        showSlide(0);

        startSlider();

    }


    /* =========================================
       TESTIMONIAL SLIDER
    ========================================= */

    const testimonialTrack =
        document.getElementById("tests");

    const testimonialDots =
        document.getElementById("testdots");


    if (testimonialTrack) {

        const cards =
            testimonialTrack.querySelectorAll("article");

        let testimonialIndex = 0;
        let testimonialTimer;


        function getVisibleCards() {

            if (window.innerWidth <= 760) {
                return 1;
            }

            if (window.innerWidth <= 1000) {
                return 2;
            }

            return 3;

        }


        function createTestimonialDots() {

            if (!testimonialDots) return;

            testimonialDots.innerHTML = "";

            const visible =
                getVisibleCards();

            const totalPositions =
                Math.max(
                    1,
                    cards.length - visible + 1
                );


            for (
                let i = 0;
                i < totalPositions;
                i++
            ) {

                const button =
                    document.createElement("button");

                button.type = "button";

                button.addEventListener(
                    "click",
                    function () {

                        showTestimonial(i);

                        restartTestimonials();

                    }
                );

                testimonialDots.appendChild(button);

            }

        }


        function showTestimonial(index) {

            if (!cards.length) return;


            const visible =
                getVisibleCards();


            const maxIndex =
                Math.max(
                    0,
                    cards.length - visible
                );


            if (index > maxIndex) {
                testimonialIndex = 0;
            }

            else if (index < 0) {
                testimonialIndex = maxIndex;
            }

            else {
                testimonialIndex = index;
            }


            const cardWidth =
                cards[0].getBoundingClientRect().width;


            const gap = 20;


            testimonialTrack.style.transform =
                "translateX(-" +
                (
                    testimonialIndex *
                    (cardWidth + gap)
                ) +
                "px)";


            if (testimonialDots) {

                const dots =
                    testimonialDots.querySelectorAll(
                        "button"
                    );


                dots.forEach(
                    function (dot, index) {

                        dot.classList.toggle(
                            "active",
                            index === testimonialIndex
                        );

                    }
                );

            }

        }


        function nextTestimonial() {

            showTestimonial(
                testimonialIndex + 1
            );

        }


        function startTestimonials() {

            clearInterval(
                testimonialTimer
            );

            testimonialTimer =
                setInterval(
                    nextTestimonial,
                    5000
                );

        }


        function restartTestimonials() {

            clearInterval(
                testimonialTimer
            );

            startTestimonials();

        }


        createTestimonialDots();

        showTestimonial(0);

        startTestimonials();


        window.addEventListener(
            "resize",
            function () {

                createTestimonialDots();

                showTestimonial(0);

                restartTestimonials();

            }
        );

    }


    /* =========================================
       FAQ ACCORDION
    ========================================= */

    const faqButtons =
        document.querySelectorAll(
            ".accordion button"
        );


    faqButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const currentItem =
                        button.parentElement;

                    const wasOpen =
                        currentItem.classList.contains(
                            "open"
                        );


                    document
                        .querySelectorAll(
                            ".accordion > div"
                        )
                        .forEach(
                            function (item) {

                                item.classList.remove(
                                    "open"
                                );

                            }
                        );


                    if (!wasOpen) {

                        currentItem.classList.add(
                            "open"
                        );

                    }

                }
            );

        }
    );


    /* =========================================
       CONTACT FORM → WHATSAPP
    ========================================= */

    const contactForm =
        document.getElementById("form");


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    document.getElementById(
                        "name"
                    )?.value.trim();


                const phone =
                    document.getElementById(
                        "phone"
                    )?.value.trim();


                const requirement =
                    document.getElementById(
                        "req"
                    )?.value.trim();


                const message =
                    "Hello R.K Industries,\n\n" +
                    "Name: " + name + "\n" +
                    "Phone: " + phone + "\n" +
                    "Requirement: " +
                    requirement;


                const whatsappURL =
                    "https://wa.me/919649409260?text=" +
                    encodeURIComponent(message);


                window.open(
                    whatsappURL,
                    "_blank"
                );

            }
        );

    }


    /* =========================================
       BACK TO TOP
    ========================================= */

    const upButton =
        document.getElementById("up");


    if (upButton) {

        window.addEventListener(
            "scroll",
            function () {

                if (window.scrollY > 500) {

                    upButton.classList.add(
                        "show"
                    );

                } else {

                    upButton.classList.remove(
                        "show"
                    );

                }

            },
            { passive: true }
        );


        upButton.addEventListener(
            "click",
            function () {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }


    /* =========================================
       SMOOTH NAVIGATION
    ========================================= */

    const allNavLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    allNavLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const targetId =
                        link.getAttribute("href");


                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) return;


                    event.preventDefault();


                    const headerHeight =
                        header
                            ? header.offsetHeight
                            : 0;


                    const position =
                        target.getBoundingClientRect()
                            .top +
                        window.pageYOffset -
                        headerHeight;


                    window.scrollTo({

                        top: position,

                        behavior: "smooth"

                    });

                }
            );

        }
    );


    /* =========================================
       ESC KEY → CLOSE MOBILE MENU
    ========================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                navMenu &&
                navMenu.classList.contains("open")
            ) {

                navMenu.classList.remove(
                    "open"
                );


                if (menuButton) {

                    menuButton.innerHTML = "☰";

                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }

        }
    );


    /* =========================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ========================================= */

    document.addEventListener(
        "click",
        function (event) {

            if (
                !navMenu ||
                !menuButton
            ) {
                return;
            }


            const clickedInsideMenu =
                navMenu.contains(event.target);


            const clickedButton =
                menuButton.contains(event.target);


            if (
                !clickedInsideMenu &&
                !clickedButton &&
                navMenu.classList.contains("open")
            ) {

                navMenu.classList.remove(
                    "open"
                );


                menuButton.innerHTML = "☰";

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }
    );

});
