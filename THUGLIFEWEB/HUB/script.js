
document.addEventListener("DOMContentLoaded", () => {

    // CURRENT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // INDIVIDUAL PRODUCT CAROUSELS
    document.querySelectorAll(".product-carousel").forEach(carousel => {

        const image = carousel.querySelector(".carousel-image");

        const previousButton =
            carousel.querySelector(".carousel-arrow.prev");

        const nextButton =
            carousel.querySelector(".carousel-arrow.next");

        const dotsContainer =
            carousel.querySelector(".carousel-dots");

        const countLabel =
            carousel.querySelector(".image-count");


        // GET PRODUCT IMAGES
        let imageList = [];

        try {

            imageList = JSON.parse(
                carousel.dataset.images || "[]"
            );

        } catch (error) {

            console.error(
                "Could not read carousel image list:",
                error
            );

        }


        // USE EXISTING IMAGE IF NO LIST IS PROVIDED
        if (!imageList.length && image && image.getAttribute("src")) {

            imageList = [
                image.getAttribute("src")
            ];

        }

        if (!image || !imageList.length) return;


        // CURRENT IMAGE INDEX
        let currentIndex = 0;


        // DISPLAY SELECTED IMAGE
        function showImage(index) {

            currentIndex =
                (index + imageList.length) % imageList.length;

            image.src = imageList[currentIndex];

            image.alt =
                `${image.alt.replace(/ - image \d+$/, "")} - image ${currentIndex + 1}`;


            // UPDATE IMAGE COUNTER
            if (countLabel) {

                countLabel.textContent =
                    `${currentIndex + 1} / ${imageList.length}`;

            }


            // UPDATE ACTIVE DOT
            if (dotsContainer) {

                dotsContainer.querySelectorAll(".carousel-dot")
                    .forEach((dot, dotIndex) => {

                        dot.classList.toggle(
                            "active",
                            dotIndex === currentIndex
                        );

                        dot.setAttribute(
                            "aria-current",
                            dotIndex === currentIndex ? "true" : "false"
                        );

                    });

            }

        }


        // CREATE IMAGE INDICATOR DOTS
        if (dotsContainer) {

            dotsContainer.innerHTML = "";

            imageList.forEach((_, index) => {

                const dot = document.createElement("button");

                dot.type = "button";
                dot.className = "carousel-dot";

                dot.setAttribute(
                    "aria-label",
                    `Show image ${index + 1}`
                );

                dot.addEventListener("click", () => {

                    showImage(index);

                });

                dotsContainer.appendChild(dot);

            });

        }


        // PREVIOUS BUTTON
        if (previousButton) {

            previousButton.addEventListener("click", () => {

                showImage(currentIndex - 1);

            });

        }


        // NEXT BUTTON
        if (nextButton) {

            nextButton.addEventListener("click", () => {

                showImage(currentIndex + 1);

            });

        }


        // TOUCH / SWIPE FUNCTION
        let touchStartX = 0;

        carousel.addEventListener("touchstart", event => {

            touchStartX =
                event.changedTouches[0].screenX;

        }, { passive: true });


        carousel.addEventListener("touchend", event => {

            const touchEndX =
                event.changedTouches[0].screenX;

            const difference =
                touchEndX - touchStartX;

            if (Math.abs(difference) > 45) {

                if (difference < 0) {

                    showImage(currentIndex + 1);

                } else {

                    showImage(currentIndex - 1);

                }

            }

        }, { passive: true });


        // HIDE CAROUSEL CONTROLS IF ONLY ONE IMAGE
        const hasMultipleImages = imageList.length > 1;

        if (previousButton) {
            previousButton.hidden = !hasMultipleImages;
        }

        if (nextButton) {
            nextButton.hidden = !hasMultipleImages;
        }

        if (dotsContainer) {
            dotsContainer.hidden = !hasMultipleImages;
        }

        if (countLabel) {
            countLabel.hidden = !hasMultipleImages;
        }


        // INITIALIZE CAROUSEL
        showImage(0);

    });

});
