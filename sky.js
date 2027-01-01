// Works out how the sky over a place looks: where the sun stands, and which colours that gives.
// Nothing is drawn here. index.html loads this as a plain script, the tests with require().

const RAD = Math.PI / 180;
const DAY = 86400;

// Height of the sun over the horizon and its way since noon, both in degrees.
// The formula of the Astronomical Almanac for the years 1950 to 2050.
function sunPosition(latitude, longitude, seconds) {
    const days = seconds / DAY - 10957.5; // since noon on 1 January 2000, UTC
    const anomaly = (357.529 + 0.98560028 * days) * RAD;
    const along = (280.459 + 0.98564736 * days + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * RAD;
    const tilt = (23.439 - 0.00000036 * days) * RAD;
    const ascension = Math.atan2(Math.cos(tilt) * Math.sin(along), Math.cos(along)) / RAD;
    const declination = Math.asin(Math.sin(tilt) * Math.sin(along));
    const siderealTime = (18.697374558 + 24.06570982441908 * days) * 15;
    const hourAngle = wrap(siderealTime + longitude - ascension);
    const elevation = Math.asin(
        Math.sin(latitude * RAD) * Math.sin(declination)
        + Math.cos(latitude * RAD) * Math.cos(declination) * Math.cos(hourAngle * RAD),
    ) / RAD;
    return { elevation, hourAngle };
}

// 0 is new moon, 0.5 full moon. Counted from the new moon of 6 January 2000, 18:14 UTC.
function moonPhase(seconds) {
    const age = (seconds - 947182440) / DAY / 29.530588;
    return age - Math.floor(age);
}

const wrap = (degrees) => ((((degrees + 180) % 360) + 360) % 360) - 180;
const clamp01 = (value) => Math.min(1, Math.max(0, value));
const mixNumber = (a, b, t) => a + (b - a) * t;

// Everything the picture needs to know about one moment, as numbers that can be mixed.
function lookOf(hour, place) {
    const { elevation, hourAngle } = sunPosition(place.latitude, place.longitude, hour.time);
    const moonAngle = wrap(hourAngle - moonPhase(hour.time) * 360);
    const wet = { drizzle: 0.3, rain: 0.55, thunderstorm: 0.8 }[hour.icon] ?? 0;
    const fog = hour.icon === "fog" ? 1 : 0;
    return {
        elevation,
        sunX: hourAngle / 180,
        moonX: moonAngle / 180,
        phase: moonPhase(hour.time),
        cover: fog ? 1 : Math.max(hour.cover / 100, wet > 0 || hour.icon === "snow" ? 0.85 : 0),
        rain: wet && clamp01(wet + hour.precipitation * 0.06),
        snow: hour.icon === "snow" ? clamp01(0.5 + hour.precipitation * 0.2) : 0,
        fog,
        thunder: hour.icon === "thunderstorm" ? 1 : 0,
        // To the right with a wind from the west.
        wind: -Math.sin(hour.windFrom * RAD) * hour.windKmh,
        temperature: hour.temperature,
    };
}

// What a visitor can look at although the weather is another one. The sun and the moon stay where they are.
const TRIES = {
    sun: { text: "Clear sky", cover: 0.04 },
    clouds: { text: "Clouds", cover: 0.8 },
    rain: { text: "Rain", cover: 0.95, rain: 0.9 },
    storm: { text: "Thunderstorm", cover: 1, rain: 1, thunder: 1 },
    snow: { text: "Snow", cover: 0.9, snow: 0.95 },
    fog: { text: "Fog", cover: 1, fog: 1 },
};
function withTry(look, name) {
    const { cover, rain = 0, snow = 0, fog = 0, thunder = 0 } = TRIES[name];
    return { ...look, cover, rain, snow, fog, thunder };
}

// These start again after one round, so they take the shorter way.
const ROUNDS = { sunX: 2, moonX: 2, phase: 1 };

function mixLooks(from, to, t) {
    return Object.fromEntries(Object.keys(to).map((key) => {
        const round = ROUNDS[key];
        const start = round ? from[key] + round * Math.round((to[key] - from[key]) / round) : from[key];
        return [key, mixNumber(start, to[key], t)];
    }));
}

// Colours of a clear sky from the zenith to the horizon, for some heights of the sun.
const CLEAR = [
    [-18, "#050a1c", "#0a1534", "#152650"],
    [-9, "#0c1c48", "#1d3a72", "#3d5688"],
    [-4, "#17366e", "#3f5f98", "#a0523f"],
    [-2.7, "#1f447f", "#4a6da6", "#b26045"],
    [-2.1, "#2f62a2", "#7599c0", "#e0946a"],
    [1, "#3a72b4", "#93b4d2", "#ffbf80"],
    [10, "#4797e6", "#8fc6f2", "#ffe6bd"],
    [35, "#3d93ea", "#74baf4", "#cde9fb"],
].map(([height, ...colors]) => [height, colors.map(parseColor)]);
const GREY_DAY = ["#8b9dac", "#aebcc6", "#ced7dc"].map(parseColor);
const GREY_NIGHT = ["#0b1120", "#131b2c", "#20293b"].map(parseColor);
const DARK = parseColor("#030b14");
const LIGHT = parseColor("#ffffff");

function parseColor(hex) {
    return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
}
const mixColor = (a, b, t) => a.map((value, i) => mixNumber(value, b[i], t));
const toCss = (color) => `rgb(${color.map((value) => Math.round(value * 255)).join(" ")})`;

function clearSky(elevation) {
    const next = CLEAR.findIndex(([height]) => height > elevation);
    if (next === 0) return CLEAR[0][1];
    if (next < 0) return CLEAR.at(-1)[1];
    const [[low, before], [high, after]] = [CLEAR[next - 1], CLEAR[next]];
    return before.map((color, i) => mixColor(color, after[i], (elevation - low) / (high - low)));
}

function skyColors({ elevation, cover, rain, fog, thunder }) {
    const day = clamp01((elevation + 8) / 16) ** 1.4;
    const grey = clamp01((cover - 0.45) / 0.5) * 0.92;
    const dim = 1 - rain * 0.2 - thunder * 0.42;
    const colors = clearSky(elevation).map((color, i) => {
        const cloudy = mixColor(GREY_NIGHT[i], GREY_DAY[i], day).map((value) => value * dim);
        return mixColor(color, cloudy, Math.max(grey, fog * 0.95));
    });
    // In the minutes when the text changes from white to dark, the sky moves a little out of the way.
    const [top] = makeReadable([colors[0]]);
    const [middle, low, name] = makeReadable([colors[1], colors[2], mixColor(colors[2], colors[1], 0.7)]);
    const evening = clamp01(1 - Math.abs(elevation - 1) / 9);
    return {
        // Between the middle and the horizon stands the name of the city.
        top, middle, low, day, name,
        cloudLight: mixColor(mixColor(parseColor("#26324c"), parseColor("#ffffff"), day), parseColor("#ffc296"), evening * 0.75 * (1 - grey)).map((value) => value * dim),
        cloudDark: mixColor(mixColor(parseColor("#0a101d"), parseColor("#8296aa"), day), parseColor("#7a6a86"), evening * 0.4 * (1 - grey)).map((value) => value * dim),
        sun: mixColor(parseColor("#ff8a48"), parseColor("#fff4d8"), clamp01(elevation / 14)),
    };
}

function brightness(color) {
    const [r, g, b] = color.map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
    const [low, high] = [brightness(a), brightness(b)].sort((x, y) => x - y);
    return (high + 0.05) / (low + 0.05);
}

// Dark or white text, whichever is easier to read on all of these colours.
function inkOn(...colors) {
    const worst = (ink) => Math.min(...colors.map((color) => contrast(ink, color)));
    return worst(DARK) >= worst(LIGHT) ? DARK : LIGHT;
}

function makeReadable(colors) {
    const ink = inkOn(...colors);
    const away = ink === DARK ? LIGHT : DARK;
    let result = colors;
    for (let t = 0; result.some((color) => contrast(ink, color) < 4.6); t += 0.02) {
        result = colors.map((color) => mixColor(color, away, t));
    }
    return result;
}

if (typeof module !== "undefined") {
    module.exports = { sunPosition, moonPhase, lookOf, mixLooks, TRIES, withTry, skyColors, inkOn, contrast, toCss };
}
