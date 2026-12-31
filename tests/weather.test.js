const test = require("node:test");
const assert = require("node:assert/strict");
const { describeCode, getWeather } = require("../weather.js");

const PARIS_FRANCE = { name: "Paris", latitude: 48.85, longitude: 2.35, admin1: "Île-de-France", country: "France", country_code: "FR" };
const PARIS_TEXAS = { name: "Paris", latitude: 33.66, longitude: -95.55, admin1: "Texas", country: "United States", country_code: "US" };

// Stands in for the network: answers like Open-Meteo and remembers what was asked.
function fakeFetch({ places, current = {}, status = 200 }) {
    const asked = [];
    const fetchImpl = async (address) => {
        const url = new URL(address);
        asked.push(url);
        const body = url.hostname.startsWith("geocoding") ? { results: places } : { current };
        return { ok: status === 200, status, json: async () => body };
    };
    return { fetchImpl, asked };
}

test("the result has the rounded temperature, humidity, wind and a description", async () => {
    const { fetchImpl } = fakeFetch({
        places: [PARIS_FRANCE],
        current: { temperature_2m: 7.6, relative_humidity_2m: 82, weather_code: 61, wind_speed_10m: 13.6 },
    });

    assert.deepEqual(await getWeather("Paris", fetchImpl), {
        city: "Paris", region: "Île-de-France, France", temperature: 8, humidity: 82, windKmh: 13.6, text: "Rain", icon: "rain",
    });
});

test("a country after the comma picks the city in that country", async () => {
    const { fetchImpl, asked } = fakeFetch({ places: [PARIS_FRANCE, PARIS_TEXAS], current: { weather_code: 0 } });

    const weather = await getWeather("Paris, USA", fetchImpl);

    assert.equal(weather.region, "Texas, United States");
    assert.equal(asked[0].searchParams.get("name"), "Paris");
    assert.equal(asked[1].searchParams.get("latitude"), "33.66");
});

test("a place that doesn't exist gives null and no weather is asked for", async () => {
    const { fetchImpl, asked } = fakeFetch({ places: undefined });

    assert.equal(await getWeather("Zzqqxxy", fetchImpl), null);
    assert.equal(asked.length, 1);
});

test("a city in the wrong country is not replaced by another one", async () => {
    const { fetchImpl } = fakeFetch({ places: [PARIS_FRANCE] });

    assert.equal(await getWeather("Paris, Japan", fetchImpl), null);
});

test("special characters in the city name can't change the request", async () => {
    const { fetchImpl, asked } = fakeFetch({ places: [] });

    await getWeather("São Paulo&count=1", fetchImpl);

    assert.equal(asked[0].searchParams.get("name"), "São Paulo&count=1");
    assert.equal(asked[0].searchParams.get("count"), "20");
});

test("an error of the weather service is passed on", async () => {
    const { fetchImpl } = fakeFetch({ places: [PARIS_FRANCE], status: 503 });

    await assert.rejects(getWeather("Paris", fetchImpl), /status 503/);
});

test("just below zero is shown as 0, not as -0", async () => {
    const { fetchImpl } = fakeFetch({ places: [PARIS_FRANCE], current: { temperature_2m: -0.3, weather_code: 71 } });

    assert.equal(Object.is((await getWeather("Paris", fetchImpl)).temperature, 0), true);
});

test("each kind of weather has its own picture", () => {
    const pictures = [0, 3, 48, 55, 82, 86, 99].map((code) => describeCode(code).icon);

    assert.deepEqual(pictures, ["clear", "clouds", "fog", "drizzle", "rain", "snow", "thunderstorm"]);
    assert.equal(describeCode(42).icon, "unknown");
});