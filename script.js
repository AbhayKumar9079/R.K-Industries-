document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       HERO SLIDER (VERTICAL)
    ========================= */
    const heroSlider = document.getElementById("imageSlider");

    if (heroSlider) {
        const heroImages = heroSlider.querySelectorAll("img");
        let heroIndex = 0;
        const heroHeight = 420;

        function slideHero() {
            heroIndex++;

            if (heroIndex >= heroImages.length) {
                heroIndex = 0;
            }

            heroSlider.style.transform = `translateY(-${heroIndex * heroHeight}px)`;
        }

        setInterval(slideHero, 3000);
    }


    /* =========================
       TESTIMONIAL SLIDER 
    ========================= */
    const testimonialTrack = document.getElementById("testimonialTrack");

    if (testimonialTrack) {
        const cards = testimonialTrack.querySelectorAll(".testimonial-card");
        let testIndex = 0;

        function slideTestimonials() {
            testIndex++;

            if (testIndex >= cards.length) {
                testIndex = 0;
            }

            const cardWidth = cards[0].offsetWidth + 20;

            testimonialTrack.style.transform = `translateX(-${testIndex * cardWidth}px)`;

            // Active card highlight
            cards.forEach(card => card.classList.remove("active"));
            cards[testIndex].classList.add("active");
        }

        setInterval(slideTestimonials, 3000);
    }

});