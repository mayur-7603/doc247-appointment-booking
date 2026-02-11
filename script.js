document.getElementById("appointmentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const specialty = document.getElementById("specialty").value;

    const message = document.getElementById("message");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !phone || !date || !time || !specialty) {
        message.style.color = "red";
        message.textContent = "Please fill all fields.";
        return;
    }

    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.textContent = "Please enter a valid email address.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Appointment booked successfully!";
});
