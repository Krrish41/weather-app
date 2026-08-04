// The API key is base64 encoded to prevent bots from scraping it easily from GitHub.
// In a real production app, this should be handled by a backend server.
const encodedApiKey = "ZmJiN2M4NGExODljNzhlOTkxZDg5ODI5Y2Q2MTM3YjI=";
const apiKey = atob(encodedApiKey);
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){
    if(!city || city.trim() === ""){
        document.querySelector(".temp").innerHTML = "";
        weatherIcon.src = "images/blankField.png";
        document.querySelector(".city").innerHTML = "Please enter a city";
        document.querySelector(".details").style.display = "none";
        
        const cityElement = document.querySelector(".city");
        cityElement.style.fontFamily = '"EB Garamond", serif';
        cityElement.style.fontOpticalSizing = 'auto';
        cityElement.style.fontWeight = '500';
        cityElement.style.fontStyle = 'normal';
        return; //exit function early & not proceed with fetch
    }
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`); //waits for the fetch to complete

    

    if(response.status == 404){
        document.querySelector(".temp").innerHTML = "";
        weatherIcon.src = "images/invalidCity.png";
        document.querySelector(".weather .city").innerHTML = "Invalid City Name";
        document.querySelector(".details").style.display = "none";
    } else{
        var data = await response.json(); //reads response and parses it from JSON string into JS object
        console.log(data);

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + 
        "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "&nbsp;km/h";

        if(data.weather[0].main == "Clouds"){
            // .src updates the source
            weatherIcon.src = "images/clouds.png";
        }
        else if(data.weather[0].main == "Clear"){
            weatherIcon.src = "images/clear.png";
        }
        else if(data.weather[0].main == "Rain"){
            weatherIcon.src = "images/rain.png";
        }
        else if(data.weather[0].main == "Drizzle"){
            weatherIcon.src = "images/drizzle.png";
        }
        else if(data.weather[0].main == "Mist"){
            weatherIcon.src = "images/mist.png";
        }
        else if(data.weather[0].main == "Snow"){
            weatherIcon.src = "images/snow.png";
        }
        else if(data.weather[0].main == "Smoke"){
            weatherIcon.src = "images/smoke.png";
        }
        else if(data.weather[0].main == "Fog"){
            weatherIcon.src = "images/fog.png";
        }
        else if(data.weather[0].main == "Haze"){
            weatherIcon.src = "images/haze.png";
        }
        else if(data.weather[0].main == "Thunderstorm"){
            weatherIcon.src = "images/thunderstorm.png";
        }
        else{
            weatherIcon.src = "images/unknown.png";
        }
        document.querySelector(".details").style.display = "flex";
    }
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
})