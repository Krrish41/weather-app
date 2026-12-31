# Weather App

Type a city and see its weather right now: temperature, humidity, wind and a picture that fits. Made with plain HTML, CSS and JavaScript.

Open it: https://krrish41.github.io/weather-app/

![The weather app showing a city](.github/screenshot.png)

## What it can do

- Search any city, with Enter or the button.
- Choose between cities of the same name by adding the country or state: `Paris, US` or `Paris, Texas`.
- Show the region and country of the city it found, so that you notice when it is the wrong one.
- Say what went wrong when the city doesn't exist, the field is empty or the internet is gone.

## Run it

```bash
git clone https://github.com/Krrish41/weather-app.git
```

Open `index.html` in a browser. There is nothing to install and no key to get.

With Node.js 24, `node --test` runs the tests. They need no internet.

## Where the weather comes from

[Open-Meteo](https://open-meteo.com/) finds the city and gives the weather, free of charge for non-commercial use and without a key. The data is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Until December 2026 the app used OpenWeatherMap with a key in the code, which anybody could read.

`weather.js` asks Open-Meteo and turns its weather codes into words and pictures, `script.js` puts the result on the page.

## Limits

- Only the current weather, no forecast.
- Only °C and km/h.
- City names are searched in English.

## License

My code is under the [MIT License](LICENSE). It doesn't cover the icons in `images/`.
