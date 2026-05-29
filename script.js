// ==========================
// OPEN WEATHER API
// ==========================

const apiKey = "e53b1a2f3f67916d09fb6e88225e237f";

const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// ==========================
// HTML ELEMENTS
// ==========================

const searchBox = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const weatherBox = document.getElementById("weather-box");
const weatherIcon = document.getElementById("weather-icon");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const description = document.getElementById("description");

const errorDiv = document.querySelector(".error");

// ==========================
// WEATHER FUNCTION
// ==========================

async function checkWeather(city) {
    city = city.trim();

    if (city === "") {
        errorDiv.style.display = "block";
        errorDiv.innerHTML = "<p>Please enter a city name.</p>";
        weatherBox.style.display = "none";
        return;
    }

    try {
        const encodedCity = encodeURIComponent(city);
        const response = await fetch(apiUrl + encodedCity + `&appid=${apiKey}`);

        if (!response.ok) {
            const errorText = await response.text();
            weatherBox.style.display = "none";
            errorDiv.style.display = "block";
            console.error("Weather API error", response.status, response.statusText, errorText);

            if (response.status === 404) {
                errorDiv.innerHTML = "<p>Invalid city name</p>";
            } else if (response.status === 401) {
                errorDiv.innerHTML = "<p>API Key not active yet or invalid.</p>";
            } else {
                errorDiv.innerHTML = `<p>Request failed (${response.status}). Check console for details.</p>`;
            }
            return;
        }

    const data = await response.json();
    console.log(data);

    // If it is successful, show the weather box
    weatherBox.style.display = "block";
    errorDiv.style.display = "none";

    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    cityName.innerText = `${data.name}, ${data.sys.country}`;
    temperature.innerText = `${Math.round(data.main.temp)}°C`;
    description.innerText = data.weather[0].description;
    humidity.innerText = `${data.main.humidity}%`;
    wind.innerText = `${Math.round(data.wind.speed)} km/h`;

} catch (error) {
    console.error("Network error:", error);
    weatherBox.style.display = "none";
    errorDiv.style.display = "block";
    errorDiv.innerHTML = "<p>Unable to connect to the server</p>";
}
 }


// ==========================
// BUTTON CLICK
// ==========================

searchBtn.addEventListener("click", () => {

    checkWeather(searchBox.value);

});

// ==========================
// ENTER KEY SUPPORT
// ==========================

searchBox.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        checkWeather(searchBox.value);
    }
});

// ==========================
// DEFAULT CITY
// ==========================

window.addEventListener("DOMContentLoaded", () => {

    checkWeather("Karachi");

});