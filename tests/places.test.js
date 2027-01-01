const test = require("node:test");
const assert = require("node:assert/strict");
const { readCities, rankPlaces, suggestPlaces, compareStart, regionOf, nearestCity } = require("../places.js");
const { CITY_LINES } = require("../cities.js");

const cities = readCities(CITY_LINES);
const first = (query, places = cities) => rankPlaces(query, places)[0]?.name;

test("typing mistakes still lead to the right city", () => {
    const mistakes = {
        Bangalroe: "Bengaluru", Kolkatta: "Kolkata", Reykjavk: "Reykjavík", Hyderbad: "Hyderabad", Dehli: "Delhi", Lodnon: "London",
        Viena: "Vienna", Tokio: "Tokyo", Seol: "Seoul", Singapur: "Singapore", "Los Angelos": "Los Angeles", "Buenos Aries": "Buenos Aires",
    };
    for (const [typed, name] of Object.entries(mistakes)) assert.equal(first(typed), name, typed);
});

test("the beginning of a name is enough, accents and capitals don't matter", () => {
    assert.equal(first("lond"), "London");
    assert.equal(first("sao pau"), "São Paulo");
    assert.equal(first("ZURICH"), "Zürich");
});

test("a small city that is typed correctly comes before a larger one that is only similar", () => {
    assert.equal(first("Bern"), "Bern");
    assert.equal(first("Nice"), "Nice");
});

test("a country leads to its capital, an old name to the city of today", () => {
    assert.equal(first("cuba"), "Havana");
    assert.equal(first("Calcutta"), "Kolkata");
});

test("a point is near the closest large city, and far out at sea near none", () => {
    assert.equal(nearestCity({ latitude: 22.8, longitude: 86.2 }, cities).name, "Jamshedpur");
    assert.equal(nearestCity({ latitude: 51.55, longitude: -0.1 }, cities).country, "United Kingdom");
    assert.equal(nearestCity({ latitude: 0, longitude: -30 }, cities), null);
});

test("letters that mean nothing give nothing", () => {
    assert.deepEqual(rankPlaces("Zzqqxxy", cities), []);
    assert.deepEqual(rankPlaces("  ", cities), []);
});

test("swapped, missing, wrong and extra letters count as one mistake each", () => {
    assert.deepEqual(compareStart("toyko", "tokyo"), { mistakes: 1, rest: 0 });
    assert.deepEqual(compareStart("berln", "berlin"), { mistakes: 1, rest: 0 });
    assert.deepEqual(compareStart("pariss", "paris"), { mistakes: 1, rest: 0 });
    assert.deepEqual(compareStart("lon", "london"), { mistakes: 0, rest: 3 });
});

test("places from the network and from the list are shown once, and countries not at all", async () => {
    const kolkata = cities.find(({ name }) => name === "Kolkata");
    const searchPlaces = async () => [
        { ...kolkata, feature_code: "PPLA" },
        { id: 1, name: "Kolkata", country: "India", feature_code: "PCLI" },
        { id: 2, name: "Kolkata", admin1: "Ohio", country: "United States", feature_code: "PPL" },
    ];

    const places = await suggestPlaces("Kolkata", { cities, searchPlaces });

    assert.deepEqual(places.filter(({ name }) => name === "Kolkata").map(regionOf), ["West Bengal, India", "Ohio, United States"]);
});

test("without the network, or with one that never answers, the list still does", async () => {
    for (const searchPlaces of [async () => { throw new Error("offline"); }, () => new Promise(() => {})]) {
        const places = await suggestPlaces("Mumbay", { cities, searchPlaces });
        assert.equal(places[0].name, "Mumbai");
    }
});
