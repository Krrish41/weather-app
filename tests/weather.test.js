const test = require("node:test");
const assert = require("node:assert/strict");
const { describeCode, getWeather } = require("../weather.js");

const PARIS_FRANCE = { name: "Paris", latitude: 48.85, longitude: 2.35, admin1: "Île-de-France", country: "France", country_code: "FR", timezone: "Europe/Paris" };
const PARIS_TEXAS = { name: "Paris", latitude: 33.66, longitude: -95.55, admin1: "Texas", country: "United States", country_code: "US", timezone: "America/Chicago" };

// Stands in for the network: answers like Open-Meteo and remembers what was asked.
function fakeFetch({ places, current = {}, later = [], status = 200 }) {
    const asked = [];
    const hours = [current, ...later];
    const hourly = Object.fromEntries(Object.keys({ time: 0, ...current }).map((key) => [key, hours.map((hour) => hour[key])]));
    const fetchImpl = async (address) => {
        const url = new URL(address);
        asked.push(url);
        const body = url.hostname.startsWith("geocoding") ? { results: places } : { current, hourly, utc_offset_seconds: 3600 };
        return { ok: status === 200, status, json: async () => body };
    };
    return { fetchImpl, asked };
}

test("the result has the place, the weather of now and the next hours", async () => {
    const current = {
        time: 1000, temperature_2m: 7.6, relative_humidity_2m: 82, weather_code: 61,
        wind_speed_10m: 13.6, wind_direction_10m: 250, cloud_cover: 90, precipitation: 0.4,
    };
    const { fetchImpl } = fakeFetch({
        places: [PARIS_FRANCE], current, later: [{ ...current, time: 4600, temperature_2m: 6.2, weather_code: 3 }],
    });

    const { hours, ...place } = await getWeather("Paris", { fetchImpl });

    assert.deepEqual(place, { city: "Paris", region: "Île-de-France, France", latitude: 48.85, longitude: 2.35, offset: 3600 });
    assert.deepEqual(hours[0], {
        time: 1000, temperature: 8, exactTemperature: 7.6, humidity: 82, windKmh: 14, windFrom: 250,
        cover: 90, precipitation: 0.4, text: "Rain", icon: "rain",
    });
    assert.deepEqual(hours.map(({ time, temperature, text }) => [time, temperature, text]), [[1000, 8, "Rain"], [4600, 6, "Overcast"]]);
});

test("a country after the comma picks the city in that country", async () => {
    const { fetchImpl, asked } = fakeFetch({ places: [PARIS_FRANCE, PARIS_TEXAS], current: { weather_code: 0 } });

    const weather = await getWeather("Paris, USA", { fetchImpl });

    assert.equal(weather.region, "Texas, United States");
    assert.equal(asked[0].searchParams.get("name"), "Paris");
    assert.equal(asked[1].searchParams.get("latitude"), "33.66");
});

test("with a time zone only a place in that zone counts", async () => {
    const { fetchImpl } = fakeFetch({ places: [PARIS_FRANCE, PARIS_TEXAS], current: { weather_code: 0 } });

    assert.equal((await getWeather("Paris", { fetchImpl, timeZone: "America/Chicago" })).region, "Texas, United States");
    assert.equal(await getWeather("Paris", { fetchImpl, timeZone: "Asia/Tokyo" }), null);
});

test("a place that doesn't exist gives null and no weather is asked for", async () => {
    const { fetchImpl, asked } = fakeFetch({ places: undefined });

    assert.equal(await getWeather("Zzqqxxy", { fetchImpl }), null);
    assert.equal(asked.length, 1);
});

test("a city in the wrong country is not replaced by another one", async () => {
    const { fetchImpl } = fakeFetch({ places: [PARIS_FRANCE] });

    assert.equal(await getWeather("Paris, Japan", { fetchImpl }), null);
});

test("special characters in the city name can't change the request", async () => {
    const { fetchImpl, asked } = fakeFetch({ places: [] });

    await getWeather("São Paulo&count=1", { fetchImpl });

    assert.equal(asked[0].searchParams.get("name"), "São Paulo&count=1");
    assert.equal(asked[0].searchParams.get("count"), "20");
});

test("an error of the weather service is passed on", async () => {
    const { fetchImpl } = fakeFetch({ places: [PARIS_FRANCE], status: 503 });

    await assert.rejects(getWeather("Paris", { fetchImpl }), /status 503/);
});

test("just below zero is shown as 0, not as -0", async () => {
    const { fetchImpl } = fakeFetch({ places: [PARIS_FRANCE], current: { temperature_2m: -0.3, weather_code: 71 } });

    assert.equal(Object.is((await getWeather("Paris", { fetchImpl })).hours[0].temperature, 0), true);
});

test("each kind of weather has its own picture", () => {
    const pictures = [0, 3, 48, 55, 82, 86, 99].map((code) => describeCode(code).icon);

    assert.deepEqual(pictures, ["clear", "clouds", "fog", "drizzle", "rain", "snow", "thunderstorm"]);
    assert.equal(describeCode(42).icon, "unknown");
});
