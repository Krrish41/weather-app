# Weather App

A window onto the sky of any city. The sun is as high as it is there right now, the clouds are as thick as reported, and if it rains, drops run down your screen. Wipe the glass with the mouse or a finger to see through.

Open it: https://krrish41.github.io/weather-app/

![Kolkata with snow, just to look at: 23 degrees in large figures with snow on top of them](.github/screenshot.png)

## What it can do

- Search any city. Suggestions appear while you type and forgive typing mistakes: `Bangalroe` finds Bengaluru, `cuba` finds Havana. Add the country or state for cities of the same name: `Paris, US` or `Paris, Texas`.
- Show the sky over your own location: the first line under the search field. The browser asks for it only after you choose that line. The coordinates are rounded to about a kilometre, go to Open-Meteo for the forecast and are saved only in your browser.
- Keep four cities at the top. The pencil changes them, they are saved in your browser.
- Show the weather on the glass and on the number: drops run down and around the digits, snow settles on them, lightning strikes, fog hides them until you wipe, and clouds can be pushed apart with the mouse.
- Look at any of these with the six buttons, also when the sky over the city is clear. The page then says "just to look at", and the numbers stay the real ones.
- Show temperature, humidity, wind and rain, now and for each of the next 24 hours.
- Move through the day: drag along the line, use the arrow keys, or press "Play the day". Sun, moon, clouds and colours follow.
- Open with a city from a link: `?city=Reykjavik`. Without one it starts with the place you searched last. On a first visit that is your own location if the browser already allows it, otherwise the city of your time zone. It never asks by itself.
- Say what went wrong when the city doesn't exist, the field is empty or the internet is gone.

If your system asks for less motion, the sky stands still. A computer without a graphics card gets the same numbers and colours without the window.

## Run it

```bash
git clone https://github.com/Krrish41/weather-app.git
```

Open `index.html` in a browser. There is nothing to install and no key to get. With Node.js 24, `node --test` runs the tests. They need no internet.

## How the code is organised

- `weather.js` asks [Open-Meteo](https://open-meteo.com/) for the place and its weather. The service is free for non-commercial use and needs no key, the data is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `places.js` ranks the suggestions. Open-Meteo's search forgives hardly any mistake, so a list of 3,971 large cities and capitals helps (`cities.js`, made by `scripts/make-cities.mjs` from [GeoNames](https://www.geonames.org/), CC BY 4.0). With 45 typical mistakes, Open-Meteo alone had the right city in first place 3 times, the app 44 times (`node scripts/measure-search.mjs`, 1 January 2027).
- `picker.js` is the field with the list, for the mouse, a finger, the keyboard and screen readers.
- `sky.js` works out the height of the sun and the phase of the moon from the time and the coordinates, and turns them into colours. The tests compare the sun with the sunrise and sunset times of Open-Meteo, and check that the text can be read on every sky.
- `window.js` draws the clouds, the rain, the snow and the drops on the glass with WebGL, without a library.
- `script.js` connects them with the page.

The picture shows the kind of weather and not a photo: the shapes of the clouds are made up, and the moon's path is a rough estimate.

I built the first version in 2025 as an exercise. Until December 2026 it used OpenWeatherMap with a key in the code, which anybody could read.

## Limits

- 24 hours, no longer forecast.
- Only °C and km/h.
- City names are searched in English. Typing mistakes are forgiven for large cities, not for villages.

## License

My code is under the [MIT License](LICENSE). It doesn't cover the list of cities in `cities.js`, which is from GeoNames under CC BY 4.0. The font Bricolage Grotesque has its own license in `fonts/`.
