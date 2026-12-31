# Weather App

A window onto the sky of any city. The sun stands where it stands there right now, the clouds are as thick as reported, and if it rains, the drops run down your screen. Wipe the glass with the mouse or a finger to see through.

Open it: https://krrish41.github.io/weather-app/

![Bogotá in drizzle: 21 degrees in large figures behind a wet window](.github/screenshot.png)

## What it can do

- Search any city, with Enter or the button. Add the country or state for cities of the same name: `Paris, US` or `Paris, Texas`.
- Show temperature, humidity, wind and rain, now and for each of the next 24 hours.
- Move through the day: drag along the line, use the arrow keys, or press "Play the day". Sun, moon, clouds and colours follow.
- Open with a city from a link: `?city=Reykjavik`. Without one it starts with the city of your time zone and never asks for your location.
- Say what went wrong when the city doesn't exist, the field is empty or the internet is gone.

If your system asks for less motion, the sky stands still. A computer without a graphics card gets the same numbers and colours without the window.

## Run it

```bash
git clone https://github.com/Krrish41/weather-app.git
```

Open `index.html` in a browser. There is nothing to install and no key to get. With Node.js 24, `node --test` runs the tests. They need no internet.

## How it works

- `weather.js` asks [Open-Meteo](https://open-meteo.com/) for the place and its weather. The service is free for non-commercial use and needs no key, the data is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `sky.js` works out the height of the sun and the phase of the moon from the time and the coordinates, and turns them into colours. The tests compare the sun with the sunrise and sunset times of Open-Meteo, and check that the text can be read on every sky.
- `window.js` draws the clouds, the rain and the drops on the glass with WebGL, without a library.
- `script.js` connects them with the page.

The picture shows the kind of weather and not a photo: the shapes of the clouds are made up, and the moon's path is a rough estimate.

I built the first version in 2025 as an exercise. Until December 2026 it used OpenWeatherMap with a key in the code, which anybody could read.

## Limits

- 24 hours, no longer forecast.
- Only °C and km/h.
- City names are searched in English.

## License

My code is under the [MIT License](LICENSE). It doesn't cover the icons in `images/`. The font Bricolage Grotesque has its own license in `fonts/`.
