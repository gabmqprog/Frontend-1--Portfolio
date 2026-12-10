const menu = document.getElementById("hamburger-menu");
const mobileMenu = document.getElementById("mobile-menu");

menu.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");

    menu.setAttribute("aria-expanded", isOpen);
    menu.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
});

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

// Weather-API

async function getWeather() {
    const url =
        "https://api.open-meteo.com/v1/forecast?latitude=59.3294&longitude=18.0687&current=temperature_2m,weather_code&forecast_days=1";

    const response = await fetch(url);
    const data = await response.json();
    const currentWeather = data.current;

    const temperatureElement = document.getElementById("temperature");
    temperatureElement.textContent = `${currentWeather.temperature_2m} °C`;

    let weatherDescription = "";
    switch (currentWeather.weather_code) {
        case 0:
            weatherDescription = "klart";
            break;
        case 1:
            weatherDescription = "Mestadels klart";
            break;
        case 2:
            weatherDescription = "Delvis molnigt";
            break;
        case 3:
            weatherDescription = "Mulet";
            break;
        case 45:
            weatherDescription = "Dimma";
            break;
        case 61:
            weatherDescription = "Lätt regn";
            break;
        case 71:
            weatherDescription = "Lätt snöfall";
            break;
        case 73:
            weatherDescription = "Måttligt snöfall";
            break;
        case 85:
            weatherDescription = "Lätta snöbyar";

            break;
        case 95:
            weatherDescription = "Åskväder";
            break;

        default:
            weatherDescription = "Okänt väderkod";
            break;

    }

    const weatherElement = document.getElementById("weather");
    weatherElement.textContent = weatherDescription;

}

getWeather();
