//slideshwow
$(document).ready(function() {
    let slideIndex = 1;
    showSlides(slideIndex);

    window.plusSlides = function(n) {
        showSlides(slideIndex += n);
    }

    function showSlides(n) {
        let i;
        let slides = document.getElementsByClassName("slide");
        if (n > slides.length) {slideIndex = 1}
        if (n < 1) {slideIndex = slides.length}
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[slideIndex-1].style.display = "block";
    }

// Make slidehshow move by itself
    let autoSlideInterval = setInterval(function() {
        plusSlides(1); 
    }, 4000); // Change slide every 4 seconds was originally 3 but 4 seemed more appropriate

// Contact Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
  
    function setCookie(name, value, days) {
     let expires = "";
     if (days) {
      let date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = "; expires=" + date.toUTCString();
     }
     document.cookie = name + "=" + (value || "") + expires + "; path=/";
    }
  
    function getCookie(name) {
     let nameEQ = name + "=";
     let ca = document.cookie.split(';');
     for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
       c = c.substring(1, c.length);
      }
      if (c.indexOf(nameEQ) == 0) {
       return c.substring(nameEQ.length, c.length);
      }
     }
     return null;
    }
  
    function saveData() {
     localStorage.setItem('contactFormName', nameInput.value);
     localStorage.setItem('contactFormEmail', emailInput.value);
     localStorage.setItem('contactFormMessage', messageInput.value);
  
     setCookie('contactFormName', nameInput.value, 7);
     setCookie('contactFormEmail', emailInput.value, 7);
     setCookie('contactFormMessage', messageInput.value, 7);
    }
  
    function loadData() {
     nameInput.value = localStorage.getItem('contactFormName') || getCookie('contactFormName') || '';
     emailInput.value = localStorage.getItem('contactFormEmail') || getCookie('contactFormEmail') || '';
     messageInput.value = localStorage.getItem('contactFormMessage') || getCookie('contactFormMessage') || '';
    }
  
    loadData();
  
    nameInput.addEventListener('change', saveData);
    emailInput.addEventListener('change', saveData);
    messageInput.addEventListener('change', saveData);
  
    form.addEventListener('submit', function(event) {
     event.preventDefault();
  
     //  Validation
  
     let isValid = true;
     let errorMessage = "";
  
     if (nameInput.value.trim() === '') {
      isValid = false;
      errorMessage += "Please enter your name.\n";
     }
  
     if (emailInput.value.trim() === '') {
      isValid = false;
      errorMessage += "Please enter your email.\n";
     } else if (!isValidEmail(emailInput.value)) {
      isValid = false;
      errorMessage += "Please enter a valid email address.\n";
     }
  
     if (messageInput.value.trim() === '') {
      isValid = false;
      errorMessage += "Please enter your message.\n";
     }
  
     if (!isValid) {
      alert(errorMessage);
      return; // Stop form submission
     }
  
     alert("Form data saved to local storage and cookies (not submitted).");
  
     // Clear the form and local storage after it is submitted so that the same message isnt automatically entered again
     nameInput.value = '';
     emailInput.value = '';
     messageInput.value = '';
     localStorage.removeItem('contactFormName');
     localStorage.removeItem('contactFormEmail');
     localStorage.removeItem('contactFormMessage');
  
     setCookie('contactFormName', '', -1);
     setCookie('contactFormEmail', '', -1);
     setCookie('contactFormMessage', '', -1);
    });
  
    function isValidEmail(email) {
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     return emailRegex.test(email);
    }
   });
// Dropdown Menu
    $(".menu-btn").click(function() {
        $("#dropdown").toggleClass("show");
        $(this).toggleClass("spin");
    });

// Acessibility
    $("#highContrastButton").click(function() {
        $("body").toggleClass("high-contrast");
    
// Book button

        document.getElementById('bookNowButton').addEventListener('click', function() {
        window.location.href = 'booking.html';    
        });
    });
});
