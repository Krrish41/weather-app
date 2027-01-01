// Draws the sky behind a window with WebGL, and the water on the glass.
// Four steps for each picture: the clouds, the sky with the big number, the drops, the glass.

const SHARED = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform float uAspect, uTime;
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}
float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
`;

const CLOUDS = `${SHARED}
uniform vec3 uTop, uMiddle, uLow, uCloudLight, uCloudDark, uSunColor;
uniform vec2 uSun, uMoon, uLean;
uniform float uMoonSize, uCover, uFog, uDrift, uStars, uSunLight, uPhase, uMoonLight, uFlash, uPush, uBolt;
uniform sampler2D uWiped;

float fbm(vec2 p) {
    float sum = 0.0, part = 0.5;
    for (int i = 0; i < 5; i++) {
        sum += part * noise(p);
        p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1;
        part *= 0.5;
    }
    return sum;
}
// One layer of clouds: how dense it is, and how much light reaches it.
vec2 layer(vec2 at, float size, float cover, float seed) {
    vec2 p = vec2((at.x - 0.5) * uAspect, 1.5) / (at.y * 0.8 + 0.5) * size;
    p += vec2(-uDrift * size + seed, seed * 1.7 + uTime * 0.01);
    p += 0.35 * vec2(noise(p * 1.7 + 4.0), noise(p * 1.7 + 9.0));
    float thick = fbm(p);
    float edge = mix(0.67, 0.27, cover);
    float dense = smoothstep(edge, edge + 0.13, thick + 0.05 * noise(p * 9.0) - 0.025);
    vec2 toSun = (uSun - at) / (length(uSun - at) + 0.2) * 0.2;
    float shade = clamp(0.5 + (thick - fbm(p + toSun)) * 3.4 - (thick - edge) * 0.9, 0.0, 1.0);
    return vec2(dense, shade);
}
// A line from the clouds to the ground that bends at every height, more and more finely
float bolt(vec2 at, float seed, float from, float lean) {
    float down = from - at.y;
    float bend = (noise(vec2(at.y * 5.0, seed)) - 0.5) * 0.22 + (noise(vec2(at.y * 19.0, seed + 3.0)) - 0.5) * 0.07 + (noise(vec2(at.y * 70.0, seed + 7.0)) - 0.5) * 0.02;
    float far = abs((at.x - uBolt) * uAspect - bend - lean * down);
    float inside = step(0.0, down) * smoothstep(0.16, 0.3, at.y);
    return inside * (smoothstep(0.0045, 0.001, far) + 0.3 * exp(-far * 26.0));
}
void main() {
    vec2 at = uv + uLean * 0.012;
    vec3 sky = at.y > 0.5 ? mix(uMiddle, uTop, smoothstep(0.5, 1.05, at.y)) : mix(uLow, uMiddle, smoothstep(-0.02, 0.5, at.y));

    if (uStars > 0.0) {
        vec2 grid = vec2(at.x * uAspect, at.y) * 70.0;
        vec2 id = floor(grid);
        float star = step(0.965, hash(id));
        vec2 place = fract(grid) - 0.5 - (vec2(hash(id + 7.0), hash(id + 13.0)) - 0.5) * 0.6;
        float twinkle = 0.65 + 0.35 * sin(uTime * (1.0 + 2.0 * hash(id + 3.0)) + 40.0 * hash(id));
        sky += star * smoothstep(0.13, 0.0, length(place)) * twinkle * uStars * (0.35 + 0.65 * hash(id + 21.0)) * smoothstep(0.1, 0.5, at.y);
    }

    float far = length((at - uSun) * vec2(uAspect, 1.0));
    float behind = 1.0 - uCover * uCover * 0.94;
    vec3 glow = uSunColor * uSunLight * behind * (0.42 * exp(-far * 3.0) + 0.5 * exp(-far * 9.0));
    sky = 1.0 - (1.0 - sky) * (1.0 - min(glow, 1.0));
    sky = mix(sky, uSunColor * 1.05, uSunLight * behind * smoothstep(0.062, 0.056, far));

    vec2 onMoon = (at - uMoon) * vec2(uAspect, 1.0) / uMoonSize;
    float disc = smoothstep(1.03, 0.97, length(onMoon));
    if (disc > 0.0) {
        float z = sqrt(max(0.0, 1.0 - dot(onMoon, onMoon)));
        float turn = uPhase * 6.28318;
        float lit = smoothstep(-0.06, 0.1, onMoon.x * sin(turn) - z * cos(turn));
        float seas = 0.82 + 0.3 * noise(onMoon * 2.3 + 5.0);
        sky = mix(sky, vec3(0.95, 0.94, 0.88) * seas, disc * lit * uMoonLight * behind);
    }
    sky += vec3(0.5, 0.56, 0.7) * uMoonLight * behind * 0.12 * exp(-length(onMoon) * 0.45);

    float pushed = uPush * smoothstep(0.02, 0.75, texture(uWiped, vec2(uv.x, 1.0 - uv.y)).a);
    vec2 high = layer(at, 2.3, uCover * 0.95, 0.0);
    vec2 near = layer(at + uLean * 0.02, 1.7, uCover * 0.86, 17.0);
    high.x *= 1.0 - 0.75 * pushed;
    near.x *= 1.0 - pushed;
    float haze = smoothstep(0.0, 0.32, at.y);
    float thunder = uFlash * (0.4 + 0.6 * noise(at * 3.0 + 40.0));
    sky = mix(sky, mix(uCloudDark, uCloudLight, high.y), high.x * 0.8 * haze);
    vec3 front = mix(uCloudDark, uCloudLight, near.y);
    sky = mix(sky, front, near.x * 0.92 * haze);
    sky += thunder * vec3(0.32, 0.36, 0.44);
    if (uFlash > 0.02) sky += min(1.0, uFlash * 2.5) * vec3(0.9, 0.93, 1.0) * max(bolt(at, uBolt * 90.0, 1.1, 0.0), 0.6 * bolt(at, uBolt * 50.0, 0.72, 0.55));

    float mist = uFog * (0.62 + 0.5 * fbm(vec2(at.x * uAspect * 1.1 - uDrift * 0.6, at.y * 2.2 + uTime * 0.02)));
    sky = mix(sky, uMiddle, uFog * 0.6);
    sky += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 160.0; // no stripes in the gradient
    color = vec4(sky, clamp(max(near.x * haze * 0.96, mist), 0.0, 1.0));
}`;

const SCENE = `${SHARED}
uniform sampler2D uClouds, uText;
uniform vec4 uTextBox;
uniform vec3 uInk;
uniform vec2 uLean;
uniform float uRain, uSnow, uSlant, uDay, uVeil, uCap;

float inkAt(vec2 at) {
    vec2 p = (at + uLean * 0.02 - uTextBox.xy) / uTextBox.zw + 0.5;
    vec2 inside = step(vec2(0), p) * step(p, vec2(1));
    return texture(uText, p).a * inside.x * inside.y;
}

float streaks(vec2 p, float size, float speed, float seed) {
    p.x += p.y * uSlant;
    p *= vec2(size, size * 0.075);
    p.y += uTime * speed + hash(vec2(floor(p.x), seed)) * 20.0;
    vec2 id = floor(p);
    vec2 f = fract(p);
    float there = step(1.0 - uRain * 0.55, hash(id + seed));
    float x = (f.x - 0.2 - 0.6 * hash(id + seed + 5.0)) / 0.055;
    return there * exp(-x * x) * smoothstep(0.0, 0.45, f.y) * smoothstep(1.0, 0.6, f.y);
}
float flakes(vec2 p, float size, float speed, float seed) {
    p.x += uTime * uSlant * speed * 0.8;
    p.y += uTime * speed;
    p *= size;
    vec2 id = floor(p);
    vec2 middle = 0.5 + 0.3 * (vec2(hash(id + seed), hash(id + seed + 9.0)) - 0.5);
    middle.x += 0.2 * sin(uTime * (0.6 + hash(id)) + 6.0 * hash(id + 3.0));
    float r = 0.06 + 0.11 * hash(id + seed + 21.0);
    return step(1.0 - uSnow * 0.75, hash(id + seed + 33.0)) * smoothstep(r, r * 0.35, length(fract(p) - middle));
}
void main() {
    vec4 clouds = texture(uClouds, uv);
    float ink = inkAt(uv);
    vec3 c = mix(clouds.rgb, uInk, ink * 0.96 * (1.0 - clouds.a * uVeil));

    vec2 p = vec2(uv.x * uAspect, uv.y);
    if (uCap > 0.01) {
        // Is there ink just below, and air just above? Then snow lies here.
        float deep = uCap * uTextBox.w * (0.045 + 0.03 * noise(vec2(p.x * 13.0, 2.0)) + 0.008 * noise(vec2(p.x * 60.0, 5.0)));
        float below = 0.0, full = 0.0;
        for (float i = 1.0; i <= 8.0; i++) {
            float there = inkAt(uv - vec2(0, deep * i / 8.0));
            below = max(below, there);
            full += there / 8.0;
        }
        float cap = smoothstep(0.35, 0.65, below) * (1.0 - smoothstep(0.3, 0.7, inkAt(uv + vec2(0, deep * 0.22))));
        float shade = 1.0 - 0.16 * full + 0.05 * noise(p * 90.0);
        c = mix(c, mix(vec3(0.62, 0.7, 0.84), vec3(0.97, 0.985, 1.0), uDay) * shade, cap * (1.0 - clouds.a * uVeil * 0.5));
    }
    if (uRain > 0.01) {
        float top = uTextBox.w * 0.035;
        float near = inkAt(uv - vec2(0, top)) * (1.0 - ink);
        if (near > 0.1) {
            vec2 spot = p * 105.0;
            vec2 id = floor(spot);
            float beat = floor(uTime * 9.0 + hash(id) * 9.0);
            float there = step(1.0 - 0.34 * uRain, hash(id + beat * 1.7));
            float burst = there * smoothstep(0.3, 0.1, length(fract(spot) - 0.3 - 0.4 * vec2(hash(id + beat), hash(id - beat))));
            c = mix(c, vec3(mix(0.7, 1.0, uDay)), burst * 0.85 * near);
        }
        // The wet upper edge shines.
        float rim = ink * (1.0 - inkAt(uv + vec2(0, uTextBox.w * 0.006)));
        c = mix(c, vec3(mix(0.6, 0.9, uDay)), rim * 0.55 * uRain);
        float rain = 0.6 * streaks(p, 120.0, 13.0, 1.0) + 0.8 * streaks(p, 70.0, 9.0, 2.0) + streaks(p, 38.0, 6.0, 3.0);
        c = mix(c, vec3(mix(0.55, 0.95, uDay)), clamp(rain * 0.3 * (0.4 + uRain), 0.0, 0.5));
    }
    if (uSnow > 0.01) {
        float snow = 0.0;
        for (float i = 0.0; i < 5.0; i++) snow = max(snow, flakes(p + i * 0.37, 26.0 - i * 4.8, 0.09 + i * 0.035, i * 11.0) * (0.55 + i * 0.11));
        c = mix(c, vec3(mix(0.75, 1.0, uDay)), snow * 0.95);
    }
    color = vec4(c, 1.0);
}`;

const DROP_SHAPE = `#version 300 es
in vec4 drop; // x, y, radius, how fast it runs
in float seed;
uniform vec2 uSize;
out float vSeed, vRun;
void main() {
    gl_Position = vec4(drop.x / uSize.x * 2.0 - 1.0, 1.0 - drop.y / uSize.y * 2.0, 0.0, 1.0);
    gl_PointSize = drop.z * 2.7;
    vSeed = seed;
    vRun = drop.w;
}`;
const DROPS = `#version 300 es
precision highp float;
in float vSeed, vRun;
out vec4 color;
void main() {
    vec2 p = (gl_PointCoord * 2.0 - 1.0) * 1.35;
    p.y = -p.y;
    float turn = atan(p.y, p.x);
    p.x *= 1.0 + vRun * (0.55 + 0.35 * p.y);
    float r = length(p) * (1.0 + 0.07 * sin(turn * 2.0 + vSeed * 40.0) + 0.05 * sin(turn * 3.0 + vSeed * 90.0));
    float cover = smoothstep(1.0, 0.86, r);
    if (cover <= 0.0) discard;
    vec2 slope = p / max(r, 0.001) * pow(min(r, 1.0), 1.7);
    color = vec4((slope * 0.5 + 0.5) * cover, sqrt(max(0.0, 1.0 - r * r)) * cover, cover);
}`;

const GLASS = `${SHARED}
uniform sampler2D uScene, uWater, uWiped;
uniform float uSteam, uSharp;
void main() {
    vec4 water = texture(uWater, uv);
    float wiped = smoothstep(0.16, 0.6, texture(uWiped, vec2(uv.x, 1.0 - uv.y)).a);
    float corner = smoothstep(0.35, 1.0, length((uv - 0.5) * vec2(1.25, 1.35)));
    float steam = clamp(uSteam * (0.72 + 0.75 * corner + 0.22 * (noise(vec2(uv.x * uAspect, uv.y) * 5.0) - 0.5)), 0.0, 1.0) * (1.0 - wiped);

    vec3 c;
    if (steam > 0.02) {
        float lod = steam * uSharp;
        vec2 far = exp2(lod) / vec2(textureSize(uScene, 0)) * 0.75;
        float angle = hash(gl_FragCoord.xy) * 1.57;
        vec2 a = vec2(cos(angle), sin(angle)), b = vec2(-a.y, a.x);
        c = 0.25 * (textureLod(uScene, uv + a * far, lod).rgb + textureLod(uScene, uv - a * far, lod).rgb
            + textureLod(uScene, uv + b * far, lod).rgb + textureLod(uScene, uv - b * far, lod).rgb);
        float light = dot(c, vec3(0.3, 0.6, 0.1));
        c = mix(c, vec3(light) * 0.92 + vec3(0.1, 0.115, 0.13) * (0.4 + light), steam * 0.55);
    } else {
        c = textureLod(uScene, uv, 0.0).rgb;
    }

    if (water.a > 0.01) {
        vec2 slope = water.rg / water.a * 2.0 - 1.0;
        float high = water.b / water.a;
        // A drop is a lens, the world stands on its head in it.
        vec2 seen = uv - slope * vec2(0.16 / uAspect, 0.2) * (0.35 + high);
        vec3 inside = textureLod(uScene, clamp(seen, 0.01, 0.99), 2.2).rgb;
        inside *= 1.12 - 0.62 * pow(length(slope), 2.4) * (0.55 + 0.45 * slope.y) - 0.1 * slope.y;
        float shine = smoothstep(0.32, 0.0, length(slope - vec2(-0.42, 0.5)));
        inside += shine * 0.6 * (0.25 + dot(inside, vec3(0.33)));
        c = mix(c, inside, water.a);
    }
    vec2 edge = uv * (1.0 - uv);
    c *= 0.9 + 0.1 * pow(16.0 * edge.x * edge.y, 0.3);
    color = vec4(c, 1.0);
}`;

const WHOLE_SCREEN = `#version 300 es
out vec2 uv;
void main() {
    uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`;

// Some browsers draw WebGL on the processor if there is no graphics card. The page would hang.
function drawsOnProcessor(gl) {
    const names = gl.getExtension("WEBGL_debug_renderer_info");
    const name = gl.getParameter(names ? names.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    return /swiftshader|llvmpipe|softpipe|basic render|software/i.test(name);
}

async function openWindow(canvas, { still, onLost, look, colors }) {
    const gl = canvas.getContext("webgl2", {
        alpha: false, antialias: false, depth: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true,
    });
    if (!gl || drawsOnProcessor(gl)) throw new Error("no WebGL with a graphics card");

    const [clouds, scene, drops, glass] = await createPrograms(gl, [
        [WHOLE_SCREEN, CLOUDS], [WHOLE_SCREEN, SCENE], [DROP_SHAPE, DROPS], [WHOLE_SCREEN, GLASS],
    ]);
    const cloudPicture = createPicture(gl);
    const scenePicture = createPicture(gl, true);
    const waterPicture = createPicture(gl);
    const empty = gl.createVertexArray();

    const textTexture = createTexture(gl);
    const wipedTexture = createTexture(gl);
    const print = document.createElement("canvas");
    print.width = 1536;
    print.height = 768;
    const wiped = document.createElement("canvas");
    const cloth = wiped.getContext("2d");

    const water = createWater();
    const dropList = gl.createVertexArray();
    const dropBuffer = gl.createBuffer();
    gl.bindVertexArray(dropList);
    gl.bindBuffer(gl.ARRAY_BUFFER, dropBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, water.data.byteLength, gl.DYNAMIC_DRAW);
    for (const [name, count, offset] of [["drop", 4, 0], ["seed", 1, 16]]) {
        const at = gl.getAttribLocation(drops.program, name);
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, count, gl.FLOAT, false, 20, offset);
    }
    gl.bindVertexArray(null);

    let ratio = 1;
    let time = 40;
    let drift = 0;
    let last = 0;
    let queued = false;
    let closed = false;
    let flash = 0;
    let nextFlash = 1.2;
    let boltAt = 0.7;      // where the last bolt stood, from 0 to 1
    let cap = 0;           // how much snow lies on the number
    let textChanged = false;
    const textAspect = print.width / print.height;
    let textShare = 0.5;   // how much of the width of the print the text needs
    let textScale = 1;
    let area = { top: 0.1, bottom: 0.6 }; // free space for the number, from 0 at the top to 1
    let wipedUntil = 0;
    let clothAge = 0;
    let box = { middle: 0.5, wide: 1, tall: 1 }; // where the print lies on the glass, from 0 to 1
    const OUTLINE = { width: 256, height: 128 };
    const small = Object.assign(document.createElement("canvas"), OUTLINE).getContext("2d", { willReadFrequently: true });
    let outline = new Uint8ClampedArray(OUTLINE.width * OUTLINE.height * 4);
    const lean = { x: 0, y: 0, toX: 0, toY: 0 };

    function wake() {
        if (queued || closed) return;
        queued = true;
        requestAnimationFrame(frame);
    }

    function frame(now) {
        queued = false;
        if (closed) return;
        const passed = (now - last) / 1000;
        advance(still || !last ? 0 : Math.min(passed, 0.05));
        last = now;
        draw();
        if (!still && !document.hidden) wake();
    }

    function advance(passed) {
        time += passed;
        drift += passed * (0.012 * Math.sign(look.wind || 1) + look.wind * 0.0016);
        const follow = 1 - Math.exp(-passed * 3);
        lean.x += (lean.toX - lean.x) * follow;
        lean.y += (lean.toY - lean.y) * follow;
        water.advance(passed, look.rain, isOnDigit);
        cap = still ? Math.sign(look.snow) : Math.min(1, Math.max(0, cap + passed * (look.snow > 0.1 ? 0.14 : -0.3)));

        // Now and then one soft flash, never several in a row.
        flash *= Math.exp(-passed * 5);
        nextFlash -= passed * look.thunder;
        if (nextFlash < 0) {
            flash = 1;
            boltAt = Math.random() < 0.5 ? 0.08 + Math.random() * 0.2 : 0.72 + Math.random() * 0.2;
            nextFlash = 5 + Math.random() * 6;
        }

        clothAge += passed;
        if (clothAge > 0.12 && time < wipedUntil) {
            clothAge = 0;
            cloth.globalCompositeOperation = "destination-out";
            cloth.fillStyle = "rgb(0 0 0 / 2.2%)";
            cloth.fillRect(0, 0, wiped.width, wiped.height);
            uploadCanvas(gl, wipedTexture, wiped);
        }
    }

    function draw() {
        const { width, height } = canvas;
        const aspect = width / height;
        const phone = aspect < 1;
        gl.bindVertexArray(empty);
        gl.disable(gl.BLEND);
        bind(gl, 2, wipedTexture);

        const night = Math.min(1, Math.max(0, (-look.elevation - 5) / 7));
        const moonHeight = Math.cos(look.moonX * Math.PI);
        clouds.use(cloudPicture, {
            uAspect: aspect, uTime: time, uTop: colors.top, uMiddle: colors.middle, uLow: colors.low,
            uCloudLight: colors.cloudLight, uCloudDark: colors.cloudDark, uSunColor: colors.sun,
            uSun: [0.5 + look.sunX * (phone ? 0.75 : 0.9), 0.15 + 0.8 * Math.sin((look.elevation * Math.PI) / 180)],
            uMoon: [0.5 + look.moonX * 0.8, phone ? 0.3 + 0.52 * moonHeight : 0.34 + 0.58 * moonHeight],
            uMoonLight: night * Math.min(1, Math.max(0, moonHeight * 6)), uPhase: look.phase, uMoonSize: phone ? 0.034 : 0.052,
            uLean: [lean.x, lean.y], uCover: look.cover, uFog: look.fog, uDrift: drift, uStars: night * (1 - look.cover),
            uSunLight: Math.min(1, Math.max(0, (look.elevation + 5) / 5)), uFlash: flash, uBolt: boltAt,
            uWiped: 2, uPush: 1 - Math.min(1, wetness() * 4),
        });

        if (textChanged) {
            textChanged = false;
            uploadCanvas(gl, textTexture, print);
        }
        // The digits take 502 of the 768 lines of the print, their middle lies 14 lines under its middle.
        const digits = (502 / 768) * textScale;
        const tall = Math.min((area.bottom - area.top) / digits, (0.86 * aspect) / textAspect / textShare);
        const middle = 1 - (area.top + area.bottom) / 2 + (14 / 768) * textScale * tall;
        box = { middle: 1 - middle, wide: (tall * textAspect) / aspect, tall };
        bind(gl, 0, cloudPicture.texture);
        bind(gl, 1, textTexture);
        scene.use(scenePicture, {
            uClouds: 0, uText: 1, uAspect: aspect, uTime: time, uInk: colors.ink, uLean: [lean.x, lean.y],
            uTextBox: [0.5, middle, (tall * textAspect) / aspect, tall],
            uRain: look.rain, uSnow: look.snow, uCap: cap, uSlant: Math.max(-0.6, Math.min(0.6, look.wind * 0.012)), uDay: colors.day,
            // A single cloud may cover a part of the number, a closed cover must not hide all of it.
            uVeil: 0.7 - 0.44 * Math.max(0, Math.min(1, (look.cover - 0.55) / 0.35)) + look.fog * 0.3,
        });
        gl.bindTexture(gl.TEXTURE_2D, scenePicture.texture);
        gl.generateMipmap(gl.TEXTURE_2D);

        gl.bindVertexArray(dropList);
        gl.bindBuffer(gl.ARRAY_BUFFER, dropBuffer);
        const count = water.write(ratio);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, water.data, 0, count * 5);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        drops.use(waterPicture, { uSize: [width, height] }, { mode: gl.POINTS, count, clear: true });
        gl.disable(gl.BLEND);
        gl.bindVertexArray(empty);

        bind(gl, 0, scenePicture.texture);
        bind(gl, 1, waterPicture.texture);
        bind(gl, 2, wipedTexture);
        const steam = Math.min(1, look.rain * 0.72 + look.fog * 0.7 + look.snow * 0.55);
        glass.use(null, {
            uScene: 0, uWater: 1, uWiped: 2, uAspect: aspect, uTime: time, uSteam: steam, uSharp: 4.1 + Math.log2(height / 900),
        }, { width, height });
    }

    // Draws without waiting for the screen, because a covered window gets only one frame each second.
    // Reading a pixel waits until the picture is finished. The first one still prepares something.
    function isTooSlow() {
        const pixel = new Uint8Array(4);
        const times = [0, 1, 2, 3].map(() => {
            const start = performance.now();
            draw();
            gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
            return performance.now() - start;
        });
        return Math.min(...times.slice(1)) >= 80;
    }

    const wetness = () => look.rain + look.fog + look.snow;

    // Is the glass in front of a digit here? For the drops, which run around them.
    function isOnDigit(x, y) {
        const column = Math.floor(((x / canvas.clientWidth - 0.5) / box.wide + 0.5) * OUTLINE.width);
        const row = Math.floor(((y / canvas.clientHeight - box.middle) / box.tall + 0.5) * OUTLINE.height);
        if (column < 0 || row < 0 || column >= OUTLINE.width || row >= OUTLINE.height) return false;
        return outline[(row * OUTLINE.width + column) * 4 + 3] > 127;
    }

    function resize() {
        const { clientWidth, clientHeight } = canvas;
        if (!clientWidth || !clientHeight) return;
        ratio = Math.min(devicePixelRatio, clientWidth < 600 ? 1.5 : 1.25);
        canvas.width = Math.round(clientWidth * ratio);
        canvas.height = Math.round(clientHeight * ratio);
        cloudPicture.resize(Math.round(canvas.width / 2.2), Math.round(canvas.height / 2.2));
        scenePicture.resize(canvas.width, canvas.height);
        waterPicture.resize(canvas.width, canvas.height);
        wiped.width = Math.round(clientWidth / 3);
        wiped.height = Math.round(clientHeight / 3);
        uploadCanvas(gl, wipedTexture, wiped);
        water.resize(clientWidth, clientHeight);
        wake();
    }

    function show(nextLook, nextColors) {
        look = nextLook;
        colors = nextColors;
        wake();
    }

    function write(text) {
        const pen = print.getContext("2d");
        pen.clearRect(0, 0, print.width, print.height);
        pen.font = '800 760px "Bricolage Grotesque", sans-serif';
        pen.letterSpacing = "-14px";
        pen.textBaseline = "alphabetic";
        const number = pen.measureText(text).width;
        const degree = text ? 240 : 0;
        const share = Math.min(1, 1480 / (number + degree));
        const left = -(number + degree) / 2;
        pen.setTransform(share, 0, 0, share, print.width / 2, print.height / 2);
        pen.fillStyle = "#fff";
        pen.fillText(text, left, 265);
        pen.font = '800 470px "Bricolage Grotesque", sans-serif';
        if (text) pen.fillText("°", left + number + 8, 66);
        pen.setTransform(1, 0, 0, 1, 0, 0);
        small.clearRect(0, 0, OUTLINE.width, OUTLINE.height);
        small.drawImage(print, 0, 0, OUTLINE.width, OUTLINE.height);
        outline = small.getImageData(0, 0, OUTLINE.width, OUTLINE.height).data;
        textScale = share;
        textShare = ((number + degree) * share) / print.width;
        textChanged = true;
        wake();
    }

    // The hand on the glass
    let hand = null;
    function wipe(event) {
        const box = canvas.getBoundingClientRect();
        const x = event.clientX - box.left;
        const y = event.clientY - box.top;
        lean.toX = (x / box.width) * 2 - 1;
        lean.toY = 1 - (y / box.height) * 2;
        const isWet = wetness() > 0.05;
        const inside = x >= 0 && y >= 0 && x <= box.width && y <= box.height;
        if (!(isWet || look.cover > 0.25) || !inside || still) {
            hand = null;
            return;
        }
        const from = hand ?? { x, y };
        // The marks in the sky add up, so there is one for each bit of way and not one for each picture.
        if (hand && !isWet && Math.hypot(x - from.x, y - from.y) < 10) return;
        // On wet glass it wipes, in a dry sky it pushes the clouds apart.
        const wide = isWet ? (event.pointerType === "mouse" ? 62 : 74) : 130;
        cloth.globalCompositeOperation = "source-over";
        cloth.strokeStyle = isWet ? "#000" : "rgb(0 0 0 / 22%)";
        cloth.lineCap = "round";
        cloth.shadowColor = "#000";
        cloth.shadowBlur = isWet ? 5 : 40;
        cloth.lineWidth = wide / 3;
        // Only the soft shadow of the line is wanted in the sky, so the line itself is drawn outside.
        const outside = isWet ? 0 : 9999;
        cloth.shadowOffsetX = outside;
        cloth.beginPath();
        cloth.moveTo(from.x / 3 - outside, from.y / 3);
        cloth.lineTo(x / 3 + 0.01 - outside, y / 3);
        cloth.stroke();
        cloth.shadowBlur = cloth.shadowOffsetX = 0;
        uploadCanvas(gl, wipedTexture, wiped);
        wipedUntil = time + 14;
        if (isWet) water.wipe(from, { x, y }, wide / 2);
        hand = { x, y };
        wake();
    }
    addEventListener("pointermove", wipe, { passive: true });
    addEventListener("pointerdown", (event) => { hand = null; wipe(event); }, { passive: true });
    for (const name of ["pointerup", "pointercancel"]) {
        addEventListener(name, (event) => { if (event.pointerType !== "mouse") hand = null; }, { passive: true });
    }
    document.documentElement.addEventListener("pointerleave", () => { hand = null; });

    document.addEventListener("visibilitychange", () => { last = 0; wake(); });
    canvas.addEventListener("webglcontextlost", () => { closed = true; onLost(); });
    new ResizeObserver(resize).observe(canvas);
    resize();
    if (isTooSlow()) {
        closed = true;
        throw new Error("this computer draws it too slowly");
    }
    return { show, write, giveSpace(top, bottom) { area = { top, bottom }; wake(); } };
}

// The drops on the glass, in px of the page. They grow, run down, swallow others and leave a trail.
function createWater() {
    const MOST = 2600;
    const data = new Float32Array(MOST * 5);
    let drops = [];
    let width = 1;
    let height = 1;
    let size = 1;          // drops are a little larger on a large screen
    let due = 0;
    let dueLarge = 0;
    let onHand = 0;        // how much water the hand has taken along
    const between = (a, b) => a + Math.random() * (b - a);

    function add(x, y, r) {
        if (drops.length < MOST) drops.push({ x, y, r, vy: 0, vx: 0, seed: Math.random(), next: between(8, 30), wait: between(0, 3), side: 0 });
    }

    function advance(passed, rain, isOnDigit) {
        const room = Math.min(1, (width * height) / 1.1e6);
        const wanted = rain > 0.02 ? (400 + rain * 900) * (0.35 + 0.65 * room) : 0;
        if (passed === 0) {
            // A still picture gets all of its drops at once.
            if (!drops.length || !wanted) {
                drops = [];
                while (drops.length < wanted) add(between(0, width), between(0, height), Math.random() < 0.06 ? between(9, 20) : between(1.5, 5.6));
            }
            return;
        }
        due += passed * wanted * (drops.length < wanted * 0.5 ? 0.9 : 0.35);
        while (due > 1) {
            due -= 1;
            if (drops.length < wanted) add(between(0, width), between(-20, height), between(1.5, 5.4) * size);
        }
        // The large ones run down. They come all the time, however many small ones are there.
        dueLarge += passed * rain * ((width * height) / 90_000);
        while (dueLarge > 1) {
            dueLarge -= 1;
            add(between(0, width), between(-30, height * 0.7), between(8, 15) * size);
        }

        const dries = wanted ? 0 : passed * 2.4;
        const runs = [];
        for (const drop of drops) {
            drop.r -= dries;
            if (drop.r > 7) {
                drop.wait -= passed * (drop.r > 17 ? 6 : 1) * (0.4 + rain);
                if (drop.wait < 0 && drop.vy === 0) drop.vy = 14;
            }
            if (drop.vy === 0) continue;
            // It runs, sticks for a moment, and runs again.
            const push = drop.r * 26 * (0.25 + 0.75 * Math.abs(Math.sin(drop.y * 0.013 + drop.seed * 20)));
            drop.vy += (push - drop.vy) * Math.min(1, passed * 5);
            drop.vx += (Math.sin(drop.y * 0.03 + drop.seed * 50) * drop.vy * 0.12 - drop.vx) * Math.min(1, passed * 4);
            goAround(drop, isOnDigit);
            const way = drop.vy * passed;
            drop.y += way;
            drop.x += drop.vx * passed;
            drop.next -= way;
            if (drop.next < 0) {
                add(drop.x + between(-1.5, 1.5), drop.y - drop.r * 1.5, between(1.6, Math.min(5.4, drop.r * 0.36)));
                drop.r *= 0.985;
                drop.next = between(6, 60);
            }
            if (drop.r < 6.5) {
                drop.vy = drop.vx = 0;
                drop.wait = between(1, 6);
            }
            runs.push(drop);
        }
        for (const run of runs) {
            for (const other of drops) {
                if (other === run || other.r <= 0 || run.r <= 0 || other.r > run.r) continue;
                const reach = run.r + other.r * 0.5;
                if (Math.abs(other.x - run.x) < reach && other.y - run.y > -run.r * 0.6 && other.y - run.y < reach) {
                    run.r = Math.min(28, Math.cbrt(run.r ** 3 + other.r ** 3 * 0.7));
                    other.r = 0;
                }
            }
        }
        drops = drops.filter((drop) => drop.r > 0.8 && drop.y < height + 40);
    }

    // A drop that meets a digit runs along its edge until the way down is free.
    function goAround(drop, isOnDigit) {
        const under = drop.y + drop.r + 3;
        if (!isOnDigit(drop.x, under) || isOnDigit(drop.x, drop.y - drop.r)) {
            drop.side = 0;
            return;
        }
        if (!drop.side) {
            let reach = 8;
            while (reach < 400 && isOnDigit(drop.x - reach, under) && isOnDigit(drop.x + reach, under)) reach += 8;
            drop.side = isOnDigit(drop.x + reach, under) ? -1 : 1;
        }
        drop.vx = drop.side * Math.max(50, drop.r * 9);
        drop.vy = isOnDigit(drop.x, drop.y + drop.r * 0.5) ? -30 : 4;
    }

    // The hand takes the drops along. Some water stays at the lower edge and runs down.
    function wipe(from, to, reach) {
        const [dx, dy] = [to.x - from.x, to.y - from.y];
        const length = dx * dx + dy * dy || 1;
        drops = drops.filter((drop) => {
            const t = Math.min(1, Math.max(0, ((drop.x - from.x) * dx + (drop.y - from.y) * dy) / length));
            const isHit = Math.hypot(drop.x - from.x - dx * t, drop.y - from.y - dy * t) < reach;
            if (isHit) onHand += drop.r;
            return !isHit;
        });
        if (onHand < 70) return;
        onHand = 0;
        add(to.x + between(-reach, reach) * 0.7, to.y + reach + 4, between(6, 10));
    }

    function write(ratio) {
        drops.forEach((drop, i) => {
            data[i * 5] = drop.x * ratio;
            data[i * 5 + 1] = drop.y * ratio;
            data[i * 5 + 2] = drop.r * ratio;
            data[i * 5 + 3] = Math.min(1, drop.vy / 260);
            data[i * 5 + 4] = drop.seed;
        });
        return drops.length;
    }

    return { data, advance, wipe, write, resize(w, h) { width = w; height = h; size = Math.min(1.35, Math.max(1, w / 1300)); drops = []; } };
}

// Small helpers for WebGL

// The graphics card prepares all programs at once. Asking for one before it is ready would hold the whole page.
async function createPrograms(gl, sources) {
    const parallel = gl.getExtension("KHR_parallel_shader_compile");
    const programs = sources.map(([vertex, fragment]) => {
        const program = gl.createProgram();
        for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
            const shader = gl.createShader(kind);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        }
        gl.linkProgram(program);
        return program;
    });
    const isReady = (program) => !parallel || gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR);
    while (!programs.every(isReady)) await new Promise((done) => { setTimeout(done, 10); });
    return programs.map((program) => readProgram(gl, program));
}

function readProgram(gl, program) {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const logs = gl.getAttachedShaders(program).map((shader) => gl.getShaderInfoLog(shader));
        throw new Error([gl.getProgramInfoLog(program), ...logs].join(" "));
    }
    const uniforms = new Map();
    for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
        const { name, type } = gl.getActiveUniform(program, i);
        uniforms.set(name, { at: gl.getUniformLocation(program, name), type });
    }

    function use(picture, values, { mode = gl.TRIANGLES, count = 3, clear = false, width, height } = {}) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, picture?.frame ?? null);
        gl.viewport(0, 0, picture?.width ?? width, picture?.height ?? height);
        if (clear) {
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
        }
        gl.useProgram(program);
        for (const [name, value] of Object.entries(values)) {
            const uniform = uniforms.get(name);
            if (!uniform) continue;
            if (uniform.type === gl.SAMPLER_2D) gl.uniform1i(uniform.at, value);
            else if (typeof value === "number") gl.uniform1f(uniform.at, value);
            else gl[`uniform${value.length}fv`](uniform.at, value);
        }
        if (count) gl.drawArrays(mode, 0, count);
    }
    return { program, use };
}

function createTexture(gl, withSmall = false) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, withSmall ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    return texture;
}

function createPicture(gl, withSmall) {
    const texture = createTexture(gl, withSmall);
    const frame = gl.createFramebuffer();
    const picture = { texture, frame, width: 1, height: 1 };
    picture.resize = (width, height) => {
        Object.assign(picture, { width, height });
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    };
    return picture;
}

function uploadCanvas(gl, texture, source) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, texture && source.height === 768);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
}

function bind(gl, unit, texture) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.activeTexture(gl.TEXTURE0);
}
