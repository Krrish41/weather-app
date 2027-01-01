// How many mistyped city names lead to the right city? Compares Open-Meteo's search alone with the app's suggestions.
// Needs the internet.   node scripts/measure-search.mjs
import weather from "../weather.js";
import places from "../places.js";
import lines from "../cities.js";

const MISTAKES = {
  "Bangalroe": "Bengaluru", "Kolkatta": "Kolkata", "Reykjavk": "Reykjavik", "Mumbay": "Mumbai", "Chenai": "Chennai",
  "Hyderbad": "Hyderabad", "Dehli": "Delhi", "Ahmedabd": "Ahmedabad", "Jaipure": "Jaipur", "Lucknwo": "Lucknow",
  "Londn": "London", "Lodnon": "London", "Pariss": "Paris", "Pairs": "Paris", "Berln": "Berlin",
  "Munch": "Munich", "Amsterdm": "Amsterdam", "Barcelon": "Barcelona", "Barselona": "Barcelona", "Madird": "Madrid",
  "Lisbonn": "Lisbon", "Viena": "Vienna", "Zurch": "Zurich", "Copenhagan": "Copenhagen", "Stokholm": "Stockholm",
  "Helsinky": "Helsinki", "Istambul": "Istanbul", "Moskow": "Moscow", "Tokio": "Tokyo", "Toyko": "Tokyo",
  "Osakka": "Osaka", "Seol": "Seoul", "Beijng": "Beijing", "Shangai": "Shanghai", "Singapur": "Singapore",
  "Bankok": "Bangkok", "Sydny": "Sydney", "Melborne": "Melbourne", "New Yrok": "New York", "Los Angelos": "Los Angeles",
  "San Fransisco": "San Francisco", "Chicgo": "Chicago", "Torronto": "Toronto", "Buenos Aries": "Buenos Aires", "Nairobbi": "Nairobi",
};
const SAME = { Bengaluru: ["Bengaluru", "Bangalore"], Delhi: ["Delhi", "New Delhi"], "New York": ["New York", "New York City"] };

const cities = places.readCities(lines.CITY_LINES);
const ways = {
    "Open-Meteo alone": (name) => weather.searchPlaces(name),
    "the app": (name) => places.suggestPlaces(name, { cities, searchPlaces: weather.searchPlaces }),
};
const plain = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

console.log(new Date().toISOString());
for (const [way, search] of Object.entries(ways)) {
    let first = 0;
    let shown = 0;
    for (const [typed, meant] of Object.entries(MISTAKES)) {
        const found = (await search(typed)).slice(0, 5);
        // Villages of the same name are not what was meant.
        const at = found.findIndex(({ name, population = 0 }) => (SAME[meant] ?? [meant]).includes(plain(name)) && population > 50_000);
        if (at === 0) first += 1;
        if (at >= 0) shown += 1;
    }
    console.log(`${way}: of ${Object.keys(MISTAKES).length} mistakes ${first} are first, ${shown} among the first five`);
}
