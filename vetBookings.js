$(document).ready(function () {
    function setCookie(name, value, days) {
        let date = new Date();
        date.setTime(date.getTime() + days * 86400000);
        document.cookie = name + "=" + value + "; expires=" + date.toUTCString() + "; path=/";
    }

    function getCookie(name) {
        let match = document.cookie.split('; ').find(row => row.startsWith(name + "="));
        return match ? match.split('=')[1] : "";
    }

    // Function to save and retrieve booked appointments from localStorage
    function getBookedAppointments() {
        let appointments = localStorage.getItem('appointments');
        return appointments ? JSON.parse(appointments) : [];
    }

    $("#viewAppointmentsBtn").click(function () {
        let appointments = getBookedAppointments();
    
        if (appointments.length === 0) {
            $("#appointmentsList").html("<p>You have no booked appointments.</p>");
            return;
        }
    
        let html = "<h4>Your Appointments:</h4><ul>";
        appointments.forEach(function (appt, index) {
            html += `<li>
                        ${index + 1}. Date: ${appt.date}, Time: ${appt.time}
                        <button class="delete-btn" data-index="${index}">Delete</button>
                     </li>`;
        });
        html += "</ul>";
    
        $("#appointmentsList").html(html);
    });
    
    // Handle delete button clicks using event delegation
    $(document).on("click", ".delete-btn", function () {
        let index = $(this).data("index");
        let appointments = getBookedAppointments();
    
        if (index >= 0 && index < appointments.length) {
            appointments.splice(index, 1); // Remove from array
            localStorage.setItem('appointments', JSON.stringify(appointments)); // Save updated list
            $("#viewAppointmentsBtn").click(); // Refresh the displayed list
        }
    });

    function saveAppointment(date, time) {
        let appointments = getBookedAppointments();
        appointments.push({ date: date, time: time });
        localStorage.setItem('appointments', JSON.stringify(appointments));
    }

    // Check for saved username from cookies
    let storedName = getCookie("username");
    if (storedName) {
        alert("Welcome back, " + storedName + "!");
        $("#name").val(storedName);
    }

    $(".menu-btn").click(function (event) {
        event.stopPropagation();
        $("#dropdown").toggleClass("show");
        $(this).addClass("spin");
        setTimeout(() => {
            $(this).removeClass("spin");
        }, 400);
    });

    $(document).click(function (event) {
        if (!$(event.target).closest(".menu-btn, #dropdown").length) {
            $("#dropdown").removeClass("show");
        }
    });

    $("#appointmentForm").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let phone = $("#phone").val();
        let date = $("#appointment-date").val();
        let time = $("#appointment-time").val();
        let pet = $("#pet").val();

        if (!name || !email || !phone || !date || !time || !pet) {
            alert("Please fill out all fields");
            return;
        }

        // Date validation
        let selectedDate = new Date(date);
        let today = new Date();
        today.setHours(0, 0, 0, 0); // Reset time to start of day
        let minValidDate = new Date(today);
        minValidDate.setDate(minValidDate.getDate() + 2);

        if (selectedDate < minValidDate) {
            alert("Please choose a date at least 2 days in the future.");
            return;
        }

        // Email validation
        let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Checks for valid UK phone number as veterinary is local.
        let phonePattern = /^(?:\+44|0044|0)?7\d{9}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid UK phone number (e.g., 07762098145 or +447762098145).");
            return;
        }

        // Check if the selected date and time is already booked
        let appointments = getBookedAppointments();
        let isBooked = appointments.some(appointment => appointment.date === date && appointment.time === time);

        if (isBooked) {
            alert("Sorry, this date and time is already booked. Please choose another.");
            return;
        }

        // Save the new appointment
        saveAppointment(date, time);

        // Optionally, store the username in a cookie
        setCookie("username", name, 7);

        alert("Appointment booked! Your name has been saved.");
    });

    // Time validation
    let timeOptions = [];
    let start = new Date();
    start.setHours(8, 0, 0, 0); // 08:00
    let end = new Date();
    end.setHours(18, 0, 0, 0); // 18:00

    while (start <= end) {
        let hours = start.getHours().toString().padStart(2, '0');
        let minutes = start.getMinutes().toString().padStart(2, '0');
        timeOptions.push(`${hours}:${minutes}`);
        start.setMinutes(start.getMinutes() + 30);
    }

    let currentTimeIndex = 0;
    $("#appointment-time").val(timeOptions[currentTimeIndex]);

    $("#increase-time").click(function () {
        if (currentTimeIndex < timeOptions.length - 1) {
            currentTimeIndex++;
            $("#appointment-time").val(timeOptions[currentTimeIndex]);
        }
    });

    $("#decrease-time").click(function () {
        if (currentTimeIndex > 0) {
            currentTimeIndex--;
            $("#appointment-time").val(timeOptions[currentTimeIndex]);
        }
    });
});