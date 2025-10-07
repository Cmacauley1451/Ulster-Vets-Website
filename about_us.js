//jQuery code for appearing text
document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { 
                entry.target.classList.add('show'); 
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.hidden').forEach(el => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {
  const reviews = [
    {
      stars: 5,
      text: "Outstanding experience! My cat is always happy after her visit.",
      name: "– Jamie L."
    },
    {
      stars: 4,
      text: "Friendly staff and clean environment. Highly recommend!",
      name: "– Taylor M."
    },
    {
      stars: 5,
      text: "My dog LOVES coming here. Best vet clinic ever!",
      name: "– Alex Johnson"
    },
    {
      stars: 5,
      text: "Professional, caring, and efficient. A+ service.",
      name: "– Samira N."
    }
  ];

  let currentIndex = 0;
  const reviewBox = document.getElementById("review-box");
  const leftArrow = document.getElementById("left");
  const rightArrow = document.getElementById("right");

  function generateStars(count) {
    return "★".repeat(count) + "☆".repeat(5 - count);
  }

  function updateReview(index, direction = "right") {
    reviewBox.style.opacity = 0;
    reviewBox.style.transform = direction === "right" ? "translateX(30px)" : "translateX(-30px)";

    setTimeout(() => {
      const review = reviews[index];
      reviewBox.innerHTML = `
        <div class="review-stars">${generateStars(review.stars)}</div>
        <p class="review-text">"${review.text}"</p>
        <p class="reviewer-name">${review.name}</p>
      `;
      reviewBox.style.transform = "translateX(0)";
      reviewBox.style.opacity = 1;
    }, 200);
  }

  leftArrow.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    updateReview(currentIndex, "left");
  });

  rightArrow.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % reviews.length;
    updateReview(currentIndex, "right");
  });

  // Load the first review
  updateReview(currentIndex);
});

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