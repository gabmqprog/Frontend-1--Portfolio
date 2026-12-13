//Navbar - hamburger
const menu = document.getElementById("hamburger-menu");
const mobileMenu = document.getElementById("mobile-menu");
const menuLinks = mobileMenu.querySelectorAll("a");

menu.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");

    menu.setAttribute("aria-expanded", isOpen);
    menu.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");


});

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menu.setAttribute("aria-label", "Öppna meny");
        menu.setAttribute("aria-expanded", "false");
    });
});



//// Validates the contact form input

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

// Weather-API

async function getWeather() {
    const url =
        "https://api.open-meteo.com/v1/forecast?latitude=59.3294&longitude=18.0687&current=temperature_2m,weather_code&forecast_days=1";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Kunde inte hämta väderdata");
        }
        const data = await response.json();

        const currentWeather = data.current;

        const temperatureElement = document.getElementById("temperature");
        temperatureElement.textContent = `${currentWeather.temperature_2m} °C`;



        let weatherDescription = "";
        let weatherIcon = "cloudy.svg";
        const weatherIconElement = document.getElementById("weather-icon");


        switch (currentWeather.weather_code) {
            case 0:
                weatherDescription = "klart";
                weatherIcon = "clear-day.svg";
                break;
            case 1:
                weatherDescription = "Mestadels klart";
                weatherIcon = "partly-cloudy-day.svg";
                break;
            case 2:
                weatherDescription = "Delvis molnigt";
                weatherIcon = "partly-cloudy-day.svg";
                break;
            case 3:
                weatherDescription = "Mulet";
                weatherIcon = "cloudy.svg";
                break;
            case 45:
                weatherDescription = "Dimma";
                weatherIcon = "fog-day.svg";
                break;
            case 51:
                weatherDescription = "Lätt duggregn";
                weatherIcon = "rain.svg";
                break;
            case 53:
                weatherDescription = "Måttligt duggregn";
                weatherIcon = "rain.svg";
                break;
            case 55:
                weatherDescription = "Kraftigt duggregn";
                weatherIcon = "rain.svg";
                break;
            case 61:
                weatherDescription = "Lätt regn";
                weatherIcon = "rain.svg";
                break;
            case 71:
                weatherDescription = "Lätt snöfall";
                weatherIcon = "snow.svg";
                break;
            case 73:
                weatherDescription = "Måttligt snöfall";
                weatherIcon = "snow.svg";
                break;
            case 85:
                weatherDescription = "Lätta snöbyar";
                weatherIcon = "snow.svg";

                break;
            case 95:
                weatherDescription = "Åskväder";
                weatherIcon = "thunderstorms.svg";
                break;

            default:
                weatherDescription = "Okänd väderkod";
                weatherIcon = "cloudy.svg";
                break;

        }

        const weatherElement = document.getElementById("weather");
        weatherElement.textContent = weatherDescription;
        weatherIconElement.src = `assets/weather/${weatherIcon}`;
    }
    catch (error) {
        document.getElementById("weather").textContent = "Kunde inte hämta vädret just nu";

        document.getElementById("temperature").textContent = "-";
        document.getElementById("weather-icon").hidden = true;
    }
}

getWeather();
