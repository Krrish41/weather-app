// Gets the weather of now and of the next 24 hours from Open-Meteo, which needs no key.
// index.html loads this file as a plain script, the tests load it with require().

const SEARCH_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const HOURS = 24;

// WMO codes as listed on https://open-meteo.com/en/docs
const CONDITIONS = [
    { codes: [0], text: "Clear sky", icon: "clear" },
    { codes: [1], text: "Mainly clear", icon: "clear" },
    { codes: [2], text: "Partly cloudy", icon: "clouds" },
    { codes: [3], text: "Overcast", icon: "clouds" },
    { codes: [45, 48], text: "Fog", icon: "fog" },
    { codes: [51, 53, 55], text: "Drizzle", icon: "drizzle" },
    { codes: [56, 57], text: "Freezing drizzle", icon: "drizzle" },
    { codes: [61, 63, 65], text: "Rain", icon: "rain" },
    { codes: [66, 67], text: "Freezing rain", icon: "rain" },
    { codes: [71, 73, 75, 77], text: "Snow", icon: "snow" },
    { codes: [80, 81, 82], text: "Rain showers", icon: "rain" },
    { codes: [85, 86], text: "Snow showers", icon: "snow" },
    { codes: [95, 97], text: "Thunderstorm", icon: "thunderstorm" },
    { codes: [96, 99], text: "Thunderstorm with hail", icon: "thunderstorm" },
];

const COUNTRY_SHORT_FORMS = { uk: "gb", usa: "us", uae: "ae" };

function describeCode(code) {
    const condition = CONDITIONS.find(({ codes }) => codes.includes(code));
    return condition ?? { text: "Unknown conditions", icon: "unknown" };
}

function isInRegion(place, region) {
    const wanted = COUNTRY_SHORT_FORMS[region.toLowerCase()] ?? region.toLowerCase();
    return [place.country, place.country_code, place.admin1].some((name) => name?.toLowerCase() === wanted);
}

async function getJson(url, params, fetchImpl) {
    const response = await fetchImpl(`${url}?${new URLSearchParams(params)}`);
    if (!response.ok) {
        throw new Error(`${url} answered with status ${response.status}`);
    }
    return response.json();
}

// Takes "Paris" or "Paris, US". Returns null if there is no such place.
async function findPlace(query, fetchImpl, timeZone) {
    const [name, region] = query.split(",").map((part) => part.trim());
    const { results = [] } = await getJson(SEARCH_URL, { name, count: 20, language: "en" }, fetchImpl);
    if (timeZone) return results.find((place) => place.timezone === timeZone) ?? null;
    return (region ? results.find((place) => isInRegion(place, region)) : results[0]) ?? null;
}

// With a time zone, only a place in that zone counts.
async function getWeather(query, { fetchImpl = fetch, timeZone } = {}) {
    const place = await findPlace(query, fetchImpl, timeZone);
    if (!place) {
        return null;
    }

    const values = "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,cloud_cover,precipitation";
    const { current, hourly, utc_offset_seconds: offset } = await getJson(FORECAST_URL, {
        latitude: place.latitude,
        longitude: place.longitude,
        current: values,
        hourly: values,
        forecast_hours: HOURS + 2,
        timeformat: "unixtime",
        timezone: "auto",
    }, fetchImpl);

    const coming = hourly.time
        .map((_, i) => Object.fromEntries(Object.entries(hourly).map(([name, list]) => [name, list[i]])))
        .filter(({ time }) => time > current.time)
        .slice(0, HOURS);
    return {
        city: place.name,
        // Places such as Singapore have the same name as their country.
        region: [...new Set([place.admin1, place.country])].filter((name) => name && name !== place.name).join(", "),
        latitude: place.latitude,
        longitude: place.longitude,
        offset,
        hours: [current, ...coming].map(readHour),
    };
}

function readHour(values) {
    const { text, icon } = describeCode(values.weather_code);
    return {
        time: values.time,
        temperature: Math.round(values.temperature_2m) + 0, // + 0 turns -0 into 0
        exactTemperature: values.temperature_2m,
        humidity: values.relative_humidity_2m,
        windKmh: Math.round(values.wind_speed_10m),
        windFrom: values.wind_direction_10m,
        cover: values.cloud_cover,
        precipitation: values.precipitation,
        text,
        icon,
    };
}
if (typeof module !== "undefined") {
    module.exports = { describeCode, getWeather };
}
