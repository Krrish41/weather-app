const find = (selector) => document.querySelector(selector);
const form = find(".search");
const searchBox = find("#city");
const heading = find(".city");
const note = find(".note");
const details = find(".details");
const day = find(".day");
const hours = find("#hours");
const playButton = find(".play");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

const CALM = {
    elevation: 24, sunX: -0.32, moonX: 1, phase: 0.5, cover: 0.45, rain: 0, snow: 0, fog: 0, thunder: 0, wind: 8, temperature: 0,
};

let view = null;       // the drawn window, null without WebGL
let weather = null;
let looks = [];        // the sky of each hour
let look = CALM;       // the sky on the screen
let at = 0;            // the hour on the screen, with fractions while it moves
let blend = null;      // { from, start } while a new place replaces the old one
let playing = null;    // when the day started to play
let moving = false;
let latestSearch = 0;
let tried = null;      // the name of a weather that a visitor only wants to look at

// The page and the window

function paint() {
    const colors = skyColors(look);
    const root = document.documentElement.style;
    root.setProperty("--sky", `linear-gradient(${toCss(colors.top)}, ${toCss(colors.middle)} 50%, ${toCss(colors.low)})`);
    const ink = inkOn(colors.top);
    root.setProperty("--ink-top", toCss(ink));
    root.setProperty("--on-ink-top", toCss(inkOn(ink)));
    const inkLow = inkOn(colors.low, colors.name);
    root.setProperty("--ink-low", toCss(inkLow));
    root.setProperty("--on-ink-low", toCss(inkOn(inkLow)));
    view?.show(look, { ...colors, ink: inkOn(colors.middle) });
}

function move(now) {
    moving = false;
    if (playing !== null) {
        // The time of a frame can lie a little before the click.
        const passed = Math.max(0, now - playing) / 600;
        hours.value = Math.min(Math.floor(passed + 0.5), looks.length - 1);
        at = still ? Number(hours.value) : Math.min(passed, looks.length - 1);
        if (passed >= looks.length - 1) stopPlaying();
        showHour();
    } else {
        const way = Number(hours.value) - at;
        at = still || Math.abs(way) < 0.004 ? Number(hours.value) : at + way * 0.14;
    }

    const before = Math.floor(at);
    const next = Math.min(before + 1, looks.length - 1);
    look = looks.length ? mixLooks(looks[before], looks[next], at - before) : CALM;
    if (tried) look = withTry(look, tried);
    if (blend) {
        const t = still ? 1 : clamp01((now - blend.start) / 1500);
        look = mixLooks(blend.from, look, t * t * (3 - 2 * t));
        if (t === 1) blend = null;
    }
    paint();
    placeDot();
    if (blend || playing !== null || at !== Number(hours.value)) wake();
}

function wake() {
    if (moving) return;
    moving = true;
    requestAnimationFrame(move);
}

// Texts

const clockOf = (time) => new Date((time + weather.offset) * 1000).toISOString().slice(11, 16);
const dayOf = (time) => new Date((time + weather.offset) * 1000).toLocaleDateString("en", { weekday: "long", timeZone: "UTC" });

let shownHour = "";
function showHour() {
    const index = Number(hours.value);
    const key = `${latestSearch} ${index}`;
    if (key === shownHour) return;
    shownHour = key;
    const hour = weather.hours[index];
    showNote();
    find(".temp").textContent = `${hour.temperature}°C`;
    find(".weather-icon").src = `images/${hour.icon}.png`;
    find(".humidity").textContent = `${hour.humidity}%`;
    find(".wind").textContent = `${hour.windKmh} km/h`;
    find(".wet").textContent = `${hour.precipitation} mm`;
    const name = index === 0 ? `Now, ${clockOf(hour.time)}` : `${dayOf(hour.time)}, ${clockOf(hour.time)}`;
    find(".hour").textContent = name;
    hours.setAttribute("aria-valuetext", `${name}, ${hour.temperature} degrees Celsius, ${hour.text}`);
    view?.write(String(hour.temperature).replace("-", "−\u2009"));
}

function showNote() {
    const { text } = weather.hours[Number(hours.value)];
    note.textContent = tried ? `${TRIES[tried].text}, just to look at` : text;
}

function showHeading(text) {
    heading.textContent = text;
    heading.classList.toggle("city--long", text.length > 14);
}

// The large number stands between the search and the name of the place, wherever they are.
function placeNumber() {
    const top = find("header").getBoundingClientRect().bottom;
    const bottom = find(".place").getBoundingClientRect().top;
    const gap = Math.min(28, (bottom - top) * 0.08);
    view?.giveSpace((top + gap) / innerHeight, (bottom - gap) / innerHeight);
}

function showMessage(icon, title, text = "") {
    weather = null;
    blend = { from: look, start: performance.now() };
    looks = [];
    hours.value = at = 0;
    playing = null;
    find(".weather-icon").src = `images/${icon}.png`;
    find(".temp").textContent = "";
    view?.write("");
    showHeading(title);
    find(".region").textContent = "";
    note.textContent = text;
    details.hidden = day.hidden = true;
    find(".spoken").textContent = `${title}. ${text}`;
    wake();
}

function showWeather(result, region) {
    weather = result;
    tried = null;
    markTry();
    blend = { from: look, start: performance.now() };
    looks = weather.hours.map((hour) => lookOf(hour, weather));
    stopPlaying();
    hours.max = looks.length - 1;
    hours.value = at = 0;
    showHeading(weather.city);
    find(".region").textContent = region;
    details.hidden = day.hidden = false;
    drawDay();
    showHour();
    const [now] = weather.hours;
    find(".spoken").textContent = `${weather.city}, ${region}: ${now.temperature} degrees Celsius, ${now.text}.`;
    wake();
}

// The line of the next 24 hours

let heights = [];
function drawDay() {
    const temperatures = weather.hours.map(({ exactTemperature }) => exactTemperature);
    const [least, most] = [Math.min(...temperatures), Math.max(...temperatures)];
    heights = temperatures.map((value) => 0.88 - (0.66 * (value - least)) / Math.max(4, most - least));
    const svg = find(".line svg");
    svg.setAttribute("viewBox", `0 0 ${heights.length - 1} 1`);
    svg.querySelector(".curve").setAttribute("d", Array.from({ length: (heights.length - 1) * 8 + 1 }, (_, i) => `${i ? "L" : "M"} ${i / 8} ${heightAt(i / 8).toFixed(4)}`).join(" "));
    svg.querySelector(".rain").setAttribute("d", weather.hours.map(({ precipitation }, i) => {
        const tall = precipitation > 0 ? Math.min(0.8, 0.12 + precipitation * 0.12) : 0;
        return tall ? `M ${Math.max(0, i - 0.32)} 1 V ${1 - tall} H ${Math.min(24, i + 0.32)} V 1 Z` : "";
    }).join(" "));
    find(".ticks").replaceChildren(...weather.hours.map(({ time }, i) => {
        const tick = document.createElement("li");
        tick.textContent = i === 0 ? "Now" : clockOf(time);
        tick.style.left = `${(i / (weather.hours.length - 1)) * 100}%`;
        tick.hidden = i % 6 !== 0;
        return tick;
    }));
}

// A smooth line through all 25 values.
function heightAt(hour) {
    const value = (i) => heights[Math.min(heights.length - 1, Math.max(0, i))];
    const i = Math.min(Math.floor(hour), heights.length - 2);
    const t = hour - i;
    const slope = (value(i + 1) - value(i - 1)) / 2;
    const nextSlope = (value(i + 2) - value(i)) / 2;
    return (2 * t ** 3 - 3 * t ** 2 + 1) * value(i) + (t ** 3 - 2 * t ** 2 + t) * slope
        + (3 * t ** 2 - 2 * t ** 3) * value(i + 1) + (t ** 3 - t ** 2) * nextSlope;
}

function placeDot() {
    if (!weather) return;
    const line = find(".line");
    find(".dot").style.transform = `translate(${(at / (heights.length - 1)) * line.clientWidth}px, ${heightAt(at) * line.clientHeight}px)`;
}

function stopPlaying() {
    playing = null;
    playButton.textContent = "Play the day";
}

// Search

// "Paris, US" names the country, so only that one counts. Without a country typing mistakes are forgiven.
async function findCity(city, timeZone) {
    if (timeZone || city.includes(",")) return findPlace(city, { timeZone });
    const [best] = await findSuggestions(city, 1);
    // Nothing was found, or nothing could be asked. This tells the two apart.
    return best ?? findPlace(city);
}

// Takes a name, or a place that was chosen from the suggestions.
async function searchCity(city, timeZone) {
    const search = ++latestSearch;
    if (!city) {
        showMessage("blankField", "Please enter a city");
        return;
    }

    const isPlace = typeof city === "object";
    note.textContent = `Looking up ${isPlace ? city.name : city}...`;
    try {
        const place = isPlace ? city : await findCity(city, timeZone);
        const result = place && await getWeather(place);
        // A slow answer must not replace the result of a later search.
        if (search !== latestSearch) return;
        if (result) {
            showWeather(result, regionOf(place));
        } else if (timeZone) {
            searchCity("London, UK");
        } else {
            showMessage("invalidCity", "City not found", `There is no "${city}" in the list of places. Check the spelling.`);
        }
    } catch (error) {
        if (search !== latestSearch) return;
        console.error(error);
        showMessage("unknown", "No connection", "The weather service didn't answer. Check your internet and search again.");
    }
}

// "Asia/Tokyo" says enough for a first view, without asking for the location.
// Browsers still use some old names that the list of places doesn't have.
const NEW_NAMES = {
    "Asia/Calcutta": "Asia/Kolkata", "Asia/Saigon": "Asia/Ho_Chi_Minh", "Asia/Katmandu": "Asia/Kathmandu", "Asia/Rangoon": "Asia/Yangon",
};
function searchTimeZone() {
    const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
    const name = NEW_NAMES[timeZone] ?? timeZone;
    searchCity(name.split("/").at(-1).replaceAll("_", " "), name);
}

const searchPicker = addPicker(searchBox, (place) => {
    searchBox.value = "";
    searchBox.blur();
    searchCity(place);
});
form.addEventListener("submit", (event) => {
    event.preventDefault();
    searchPicker.close();
    searchCity(searchBox.value.trim());
    searchBox.select();
});

// The four cities at the top. They can be changed and stay in this browser.

const FIRST_CITIES = [
    { id: 1850147, name: "Tokyo", admin1: "Tokyo", country: "Japan", latitude: 35.69, longitude: 139.69 },
    { id: 3413829, name: "Reykjavik", admin1: "Capital Region", country: "Iceland", latitude: 64.14, longitude: -21.9 },
    { id: 184745, name: "Nairobi", admin1: "Nairobi Area", country: "Kenya", latitude: -1.28, longitude: 36.82 },
    { id: 3936456, name: "Lima", admin1: "Lima Province", country: "Peru", latitude: -12.04, longitude: -77.03 },
];
const ownCities = find(".own-cities");
const changeButton = find(".change");
let cities = readOwnCities();

function readOwnCities() {
    try {
        const saved = JSON.parse(localStorage.getItem("weather-app-cities"));
        if (saved?.length === 4 && saved.every(({ name, latitude, longitude }) => name && Number.isFinite(latitude) && Number.isFinite(longitude))) return saved;
    } catch {
        // No storage, or something else in it: the first cities are fine.
    }
    return FIRST_CITIES;
}

function showCities() {
    find(".cities").replaceChildren(...cities.map((place) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = place.name;
        button.addEventListener("click", () => searchCity(place));
        return button;
    }));
    ownCities.querySelectorAll("input").forEach((input, i) => (input.value = cities[i].name));
}

function saveCities(next) {
    cities = next;
    try {
        localStorage.setItem("weather-app-cities", JSON.stringify(cities));
    } catch {
        // They still count until the page is closed.
    }
    showCities();
}

function openOwnCities(isOpen) {
    ownCities.hidden = !isOpen;
    changeButton.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) ownCities.querySelector("input").focus();
}

cities.forEach((_, i) => {
    const field = document.createElement("div");
    field.className = "own-city";
    const input = document.createElement("input");
    Object.assign(input, { type: "text", autocomplete: "off", spellcheck: false });
    input.setAttribute("aria-label", `City ${i + 1}`);
    field.append(input);
    find(".reset").before(field);
    addPicker(input, ({ id, name, admin1, country, latitude, longitude }) => {
        saveCities(cities.with(i, { id, name, admin1, country, latitude, longitude }));
        input.select();
    });
    input.addEventListener("focus", () => input.select());
    // A name that wasn't chosen from the list is taken back.
    input.addEventListener("blur", () => (input.value = cities[i].name));
});
showCities();

changeButton.addEventListener("click", () => openOwnCities(ownCities.hidden));
find(".reset").addEventListener("click", () => saveCities(FIRST_CITIES));
ownCities.addEventListener("submit", (event) => {
    event.preventDefault();
    openOwnCities(false);
    changeButton.focus();
});
find(".favourites").addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || ownCities.hidden) return;
    openOwnCities(false);
    changeButton.focus();
});
document.addEventListener("pointerdown", ({ target }) => {
    if (!ownCities.hidden && !find(".favourites").contains(target)) openOwnCities(false);
});

// Another weather, only to look at

function markTry() {
    document.querySelectorAll(".try button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.try === tried)));
}
find(".try").addEventListener("click", ({ target }) => {
    const name = target.closest("button")?.dataset.try;
    if (!name) return;
    tried = tried === name ? null : name;
    markTry();
    showNote();
    blend = { from: look, start: performance.now() };
    wake();
});
hours.addEventListener("input", () => {
    stopPlaying();
    showHour();
    wake();
});
playButton.addEventListener("click", () => {
    if (playing !== null) {
        stopPlaying();
        return;
    }
    playButton.textContent = "Stop";
    playing = performance.now();
    wake();
});
addEventListener("resize", () => { placeDot(); placeNumber(); });
addEventListener("scroll", placeNumber, { passive: true });
new ResizeObserver(placeNumber).observe(find(".place"));

// Who wipes the glass doesn't want to select text. Text can only be selected by starting on it.
function startsOnText({ target, clientX: x, clientY: y }) {
    if (target.matches("input")) return true;
    const range = document.createRange();
    return [...target.childNodes].filter(({ nodeType }) => nodeType === Node.TEXT_NODE).some((text) => {
        range.selectNodeContents(text);
        return [...range.getClientRects()].some((box) => x >= box.left && x <= box.right && y >= box.top && y <= box.bottom);
    });
}
addEventListener("pointerdown", (event) => document.body.classList.toggle("is-wiping", !startsOnText(event)));
for (const name of ["pointerup", "pointercancel", "blur"]) {
    addEventListener(name, () => document.body.classList.remove("is-wiping"));
}

// Without a graphics card the page shows the same colours and numbers, without the window.
function leaveWindow(reason) {
    console.info("The window is not drawn:", reason);
    view = null;
    document.body.classList.add("is-flat");
}

async function openPage() {
    paint();
    const asked = new URLSearchParams(location.search).get("city")?.trim();
    if (asked) searchCity(asked);
    else searchTimeZone();
    try {
        await document.fonts.load('800 100px "Bricolage Grotesque"', "0");
        const colors = skyColors(look);
        view = openWindow(find("#window"), { still, look, colors: { ...colors, ink: inkOn(colors.middle) }, onLost: () => leaveWindow("the graphics card is gone") });
        shownHour = "";
        placeNumber();
        if (weather) showHour();
        paint();
    } catch (error) {
        leaveWindow(error.message);
    }
    document.body.dataset.ready = "true";
}

openPage();
