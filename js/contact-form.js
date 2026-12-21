// Validates the contact form input

function validateForm() {
    let isValid = true;
    const nameInput = document.getElementById("nameInput");
    const contactName = nameInput.value.trim();
    const nameError = document.getElementById("nameError");

    const emailInput = document.getElementById("emailInput");
    const contactEmail = emailInput.value.trim();
    const emailError = document.getElementById("emailError");

    const messageInput = document.getElementById("messageInput");
    const contactMessage = messageInput.value.trim();
    const messageError = document.getElementById("messageError");

    const formSuccess = document.getElementById("formSuccess");

    if (contactName === "") {
        nameError.textContent = "Hoppsan! Du glömde fylla i ditt namn.";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    if (contactEmail === "") {
        emailError.textContent = "Du behöver ange din e-postadress.";
        isValid = false;
    } else if (emailInput.validity.typeMismatch) {
        emailError.textContent = "Ange en giltig e-postadress.";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    if (contactMessage === "") {
        messageError.textContent = "Hoppsan! Du glömde skriva ett meddelande!";
        isValid = false;
    } else {
        messageError.textContent = "";
    }

    if (isValid) {
        formSuccess.textContent =
            "Formulärdemot är korrekt ifyllt - inget meddelande skickas ännu.";
    } else {
        formSuccess.textContent = "";
    }
    return false;
}
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    validateForm();
});