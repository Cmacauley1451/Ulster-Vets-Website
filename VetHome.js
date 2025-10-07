// Code for real time clock

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12 || 12; // 12-hour format
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
    document.getElementById("digitalClock").textContent = timeString;
}

window.onload = function() {
    setInterval(updateClock, 1000); // Update every 1 second
    updateClock();
}
setInterval(updateClock, 1000);
updateClock();



$(document).ready(function () {
    $(".menu-btn").click(function (event) {
        event.stopPropagation(); // Prevent the click from propagating to the document

        // Toggle the dropdown menu's visibility with slide and fade-in effect
        $("#dropdown").toggleClass("show");

        // Add spin effect to the menu button
        $(this).addClass("spin");
        setTimeout(() => {
            $(this).removeClass("spin");
        }, 400);
    });

    // Close the dropdown menu when clicking outside
    $(document).click(function (event) {
        if (!$(event.target).closest(".menu-btn, #dropdown").length) {
            $("#dropdown").removeClass("show");
        }
    });
});

//Code for image slider
// Images are set as a constant, it's also easy to add images to the slider as required simply by adding the image name to the list
const images = ["Images/sports-woman-park.jpg", "Images/vetCat.jpg", "Images/dog-trainer.jpg", "Images/catEat.jpg"];
let currentIndex = 0;
let autoSlideInterval;

const imageElement = document.getElementById("currentImage");

function imageSlideNext() {
    currentIndex += 1;

    if (currentIndex > images.length - 1) {
        currentIndex = 0;
    }
    slideImage("right"); // Slide in from right
    resetInterval();
}

function imageSlidePrevious() {
    currentIndex -= 1;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    slideImage("left"); // Slide in from left
    resetInterval();
}

function slideImage(direction) {
    const imageContainer = document.querySelector(".imageContainer");
    if (imageContainer) {
        if (direction === "right") {
            imageContainer.style.transition = "transform 0.5s ease-in-out";
            imageContainer.style.transform = "translateX(-100%)";

            setTimeout(() => {
                if (document.getElementById("currentImage")) {
                    document.getElementById("currentImage").src = images[currentIndex];
                } else {
                    console.error("imageElement is null");
                }

                imageContainer.style.transition = "none";
                imageContainer.style.transform = "translateX(100%)";

                setTimeout(() => {
                    imageContainer.style.transition = "transform 0.5s ease-in-out";
                    imageContainer.style.transform = "translateX(0)";
                }, 50);
            }, 500);
        } else if (direction === "left") {
            imageContainer.style.transition = "transform 0.5s ease-in-out";
            imageContainer.style.transform = "translateX(100%)"; // Slide out to the right

            setTimeout(() => {
                if (document.getElementById("currentImage")) {
                    document.getElementById("currentImage").src = images[currentIndex];
                } else {
                    console.error("imageElement is null");
                }

                imageContainer.style.transition = "none";
                imageContainer.style.transform = "translateX(-100%)"; //Reset to left side

                setTimeout(() => {
                    imageContainer.style.transition = "transform 0.5s ease-in-out";
                    imageContainer.style.transform = "translateX(0)"; //Slide in from left
                }, 50);
            }, 500);
        }
    } else {
        console.error("Error: imageContainer element not found."); //Error handling if there are no images.
    }
}

/* Interval code so that interval is reset if 'next' or 'previous' buttons are clicked, this is due to the issue of 2 slides
being skipped at once before */
function startInterval() {
    autoSlideInterval = setInterval(imageSlideNext, 8000);
}

function resetInterval() {
    clearInterval(autoSlideInterval); // Stop the current interval
    startInterval(); // Start a new interval
}

document.addEventListener('DOMContentLoaded', function() {
    startInterval();
});

document.addEventListener('DOMContentLoaded', () => {
    const rectangles = document.querySelectorAll('.rectangle');

    const checkVisibility = () => {
        rectangles.forEach(rectangle => {
            const rect = rectangle.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                // Add the 'visible' class to trigger the fade-in animation
                rectangle.classList.add('visible');
            }
        });
    };

    // Initial check in case some rectangles are already in view
    checkVisibility();

    // Listen for scroll events
    window.addEventListener('scroll', checkVisibility);
});

/* JQuery for the book with us today button, making the animation only play when the user scrolls to it on the web page. */
$(document).ready(function () {
    function fadeInOnScroll() {
        $(".booking").each(function () {
            let elementTop = $(this).offset().top;
            let windowBottom = $(window).scrollTop() + $(window).height();
    
            // If the element is in view, add the fade-in class
            if (elementTop < windowBottom - 50) {
                $(this).addClass("fade-in");
            }
        });
    }

    // Run function on page load and scroll
    $(window).on("scroll", fadeInOnScroll);
    fadeInOnScroll(); // Check visibility on load
});