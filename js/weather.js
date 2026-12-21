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
