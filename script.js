const form = document.querySelector(".search");
const searchBox = document.querySelector("#city");
const weatherIcon = document.querySelector(".weather-icon");
const temperature = document.querySelector(".temp");
const heading = document.querySelector(".city");
const note = document.querySelector(".note");
const details = document.querySelector(".details");

let latestSearch = 0;

function showHeading(text) {
    heading.textContent = text;
    heading.classList.toggle("city--long", text.split(/[\s-]/).some((word) => word.length > 12));
}

function showMessage(icon, title, text = "") {
    weatherIcon.src = `images/${icon}.png`;
    temperature.textContent = "";
    showHeading(title);
    note.textContent = text;
    details.hidden = true;
}

function showWeather(weather) {
    weatherIcon.src = `images/${weather.icon}.png`;
    temperature.textContent = `${weather.temperature}°C`;
    showHeading(weather.city);
    note.textContent = [weather.region, weather.text].filter(Boolean).join(" - ");
    document.querySelector(".humidity").textContent = `${weather.humidity}%`;
    document.querySelector(".wind").textContent = `${weather.windKmh} km/h`;
    details.hidden = false;
}

async function searchCity(city) {
    const search = ++latestSearch;
    if (!city) {
        showMessage("blankField", "Please enter a city");
        return;
    }

    note.textContent = `Looking up ${city}...`;
    try {
        const weather = await getWeather(city);
        // A slow answer must not replace the result of a later search.
        if (search !== latestSearch) return;
        if (weather) {
            showWeather(weather);
        } else {
            showMessage("invalidCity", "City not found", `There is no "${city}" in the list of places. Check the spelling.`);
        }
    } catch (error) {
        if (search !== latestSearch) return;
        console.error(error);
        showMessage("unknown", "No connection", "The weather service didn't answer. Check your internet and search again.");
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    searchCity(searchBox.value.trim());
});