// Suggests places while somebody types, also with typing mistakes. Open-Meteo knows every village but
// forgives hardly any mistake, the list in cities.js knows the large cities. Both are ranked together.
// index.html loads this as a plain script, the tests with require().

// Names that people still type for a city with another name today
const OTHER_NAMES = {
    Bangalore: "Bengaluru", Bombay: "Mumbai", Calcutta: "Kolkata", Madras: "Chennai", Poona: "Pune", Mysore: "Mysuru",
    Benares: "Varanasi", Baroda: "Vadodara", Trivandrum: "Thiruvananthapuram", Cochin: "Kochi", Vizag: "Visakhapatnam",
    Gurgaon: "Gurugram", Allahabad: "Prayagraj", Kiev: "Kyiv", Saigon: "Ho Chi Minh City", Rangoon: "Yangon", Peking: "Beijing",
    NYC: "New York City",
};

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

function readCities(lines) {
    return lines.trim().split("\n").map((line) => {
        const [id, name, region, country, latitude, longitude, people, capital] = line.split("|");
        return {
            id: Number(id), name, admin1: region, country_code: country, country: countryNames.of(country),
            latitude: Number(latitude), longitude: Number(longitude), population: people * 1000, isCapital: capital === "1",
        };
    });
}

// "São Paulo" and "sao paulo" are the same.
const simplify = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/ø/g, "o").replace(/ı/g, "i")
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

// How many letters are wrong, missing, too many or swapped, if the typed text is compared with the
// beginning of the name. `rest` says how many letters of the name are still to come.
function compareStart(typed, name) {
    const width = Math.min(name.length, typed.length + 2);
    let beforeLast = [];
    let last = Array.from({ length: width + 1 }, (_, i) => i);
    for (let i = 1; i <= typed.length; i++) {
        const row = [i];
        for (let j = 1; j <= width; j++) {
            row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (typed[i - 1] === name[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && typed[i - 1] === name[j - 2] && typed[i - 2] === name[j - 1]) {
                row[j] = Math.min(row[j], beforeLast[j - 2] + 1);
            }
        }
        beforeLast = last;
        last = row;
    }
    let mistakes = Infinity;
    let end = 0;
    for (let j = 0; j <= width; j++) {
        // The longer of two equally good beginnings leaves fewer letters open.
        if (last[j] <= mistakes) [mistakes, end] = [last[j], j];
    }
    return { mistakes, rest: name.length - end };
}

const allowedMistakes = (typed) => (typed.length < 4 ? 0 : typed.length < 7 ? 1 : 2);

// A large city counts more than a village, a mistake costs as much as a city 150 times smaller.
function rate(typed, name, people) {
    const { mistakes, rest } = compareStart(typed, name);
    if (mistakes > allowedMistakes(typed)) return -Infinity;
    let points = Math.log10(people + 10) - mistakes * 2.2 - (rest ? 0.5 : 0);
    if (mistakes === 0 && rest === 0 && people > 20_000) points += 1.5;
    if (typed[0] !== name[0]) points -= 0.7;
    return points;
}

function rankPlaces(query, places) {
    const typed = simplify(query);
    if (!typed) return [];
    const others = Object.entries(OTHER_NAMES).map(([old, name]) => [simplify(old), name]);
    const rated = new Map();
    for (const place of places) {
        const people = place.population ?? 0;
        let points = rate(typed, simplify(place.name), people);
        for (const [old, name] of others) {
            if (name === place.name) points = Math.max(points, rate(typed, old, people));
        }
        // Who types a country gets its capital.
        if (place.isCapital && typed.length >= 4) points = Math.max(points, rate(typed, simplify(place.country), people) - 1);
        // The same place can come from both lists.
        if (points > -Infinity && !(rated.get(place.id)?.points >= points)) rated.set(place.id, { place, points });
    }
    return [...rated.values()].sort((a, b) => b.points - a.points).map(({ place }) => place);
}

const regionOf = (place) => [...new Set([place.admin1, place.country])].filter((name) => name && name !== place.name).join(", ");

// The large city next to a point, if one is near enough to say something about it
const NEAR = 60; // km
function nearestCity({ latitude, longitude }, cities) {
    const rad = Math.PI / 180;
    let nearest = null;
    let least = NEAR;
    for (const city of cities) {
        const between = Math.sin(latitude * rad) * Math.sin(city.latitude * rad)
            + Math.cos(latitude * rad) * Math.cos(city.latitude * rad) * Math.cos((longitude - city.longitude) * rad);
        const far = Math.acos(Math.min(1, Math.max(-1, between))) * 6371;
        if (far < least) [nearest, least] = [city, far];
    }
    return nearest;
}

// Asks Open-Meteo and the list. If the network doesn't answer soon, the list helps alone.
const PATIENCE = 2500;
async function suggestPlaces(query, { cities, searchPlaces, count = 6 }) {
    const name = query.trim();
    if (name.length < 2) return [];
    let timer;
    const late = new Promise((resolve) => (timer = setTimeout(resolve, PATIENCE, [])));
    const found = await Promise.race([searchPlaces(name).catch(() => []), late]);
    clearTimeout(timer);
    // Only cities, towns and villages, no countries or airports
    const places = [...cities, ...found.filter(({ country, feature_code: kind = "PPL" }) => country && kind.startsWith("PPL"))];
    const seen = new Set();
    return rankPlaces(name, places).filter((place) => {
        const label = `${place.name}, ${regionOf(place)}`;
        return !seen.has(label) && seen.add(label);
    }).slice(0, count);
}

if (typeof module !== "undefined") {
    module.exports = { readCities, rankPlaces, suggestPlaces, compareStart, regionOf, nearestCity };
}
