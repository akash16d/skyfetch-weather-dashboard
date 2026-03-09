const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const API_KEY = "YOUR_API_KEY";

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    if(city === ""){
        error.textContent = "Please enter a city name.";
        return;
    }

    error.textContent = "";
    loading.style.display = "block";

    try {

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.textContent = data.name;
        temperature.textContent = `Temperature: ${data.main.temp} °C`;
        description.textContent = `Weather: ${data.weather[0].description}`;

    }
    catch(err){
        error.textContent = err.message;
    }

    finally{
        loading.style.display = "none";
    }
}