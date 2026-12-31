const test = require("node:test");
const assert = require("node:assert/strict");
const { sunPosition, moonPhase, lookOf, mixLooks, skyColors, inkOn, contrast } = require("../sky.js");

const at = (text) => Date.parse(text) / 1000;

test("the sun is at the horizon at sunrise and sunset", () => {
    // Kolkata on 31 December 2026, times from Open-Meteo. The sun counts as risen at -0.83 degrees.
    for (const time of [1798677971, 1798716771]) {
        const { elevation } = sunPosition(22.53, 88.32, time);
        assert.ok(Math.abs(elevation + 0.83) < 0.35, `${elevation} degrees`);
    }
});

test("the sun is overhead at noon on the equator in March, and stays up in Tromso in June", () => {
    const noon = sunPosition(0, 0, at("2026-03-20T12:07Z"));
    assert.ok(noon.elevation > 89, `${noon.elevation} degrees`);
    assert.ok(Math.abs(noon.hourAngle) < 1);
    assert.ok(sunPosition(69.65, 18.96, at("2026-06-21T22:45Z")).elevation > 0);
});

test("the moon is new and full on the right days", () => {
    // Total eclipse of the sun on 12 August 2026, of the moon on 3 March 2026.
    const fromNew = (phase) => Math.min(phase, 1 - phase);
    assert.ok(fromNew(moonPhase(at("2026-08-12T17:46Z"))) < 0.03);
    assert.ok(Math.abs(moonPhase(at("2026-03-03T11:34Z")) - 0.5) < 0.03);
});

test("over midnight the sun goes on below the horizon and doesn't run back over the sky", () => {
    const { sunX } = mixLooks({ sunX: 0.98, phase: 0.5 }, { sunX: -0.94, phase: 0.5 }, 0.5);
    assert.ok(Math.abs(sunX) > 0.95, `${sunX}`);
});

test("rain brings a closed sky, a clear hour brings no water", () => {
    const place = { latitude: 51.48, longitude: 0 };
    const hour = { time: at("2026-06-21T12:00Z"), icon: "rain", cover: 40, precipitation: 2, windFrom: 270, windKmh: 20, temperature: 12 };
    assert.ok(lookOf(hour, place).cover >= 0.85);
    assert.ok(lookOf(hour, place).rain > 0.5);
    assert.ok(lookOf(hour, place).wind > 0, "wind from the west blows to the right");
    assert.equal(lookOf({ ...hour, icon: "clear" }, place).rain, 0);
});

test("the text can be read on every sky, from deep night to noon", () => {
    for (const cover of [0, 0.3, 0.6, 1]) {
        for (const wet of [0, 0.5, 1]) {
            for (let elevation = -30; elevation <= 90; elevation += 0.25) {
                const sky = skyColors({ elevation, cover, rain: wet, fog: 0, thunder: wet === 1 ? 1 : 0 });
                const ink = inkOn(sky.low, sky.name);
                const worst = Math.min(contrast(inkOn(sky.top), sky.top), contrast(ink, sky.low), contrast(ink, sky.name));
                assert.ok(worst >= 4.5, `${worst.toFixed(2)} at ${elevation} degrees, cover ${cover}, rain ${wet}`);
            }
        }
    }
});
