const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {
        showMessage("All fields are required.", "error");
        alert("All fields are required.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Invalid Email", "error");
        alert("Invalid Email");
        return;
    }

    if (isNaN(phone)) {
        showMessage("Phone number must contain only digits.", "error");
        alert("Phone number must contain only digits.");
        return;
    }

    showMessage("Form Submitted Successfully", "success");
    alert("Form Submitted Successfully");
    contactForm.reset();
});
