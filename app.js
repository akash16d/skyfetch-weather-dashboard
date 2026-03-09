function WeatherApp() {

    this.apiKey = "YOUR_API_KEY";

    this.cityInput = document.getElementById("cityInput");
    this.searchBtn = document.getElementById("searchBtn");

    this.cityName = document.getElementById("cityName");
    this.temperature = document.getElementById("temperature");
    this.description = document.getElementById("description");

    this.loading = document.getElementById("loading");
    this.error = document.getElementById("error");

    this.forecastContainer = document.getElementById("forecast");
}
WeatherApp.prototype.init = function () {

    this.searchBtn.addEventListener(
        "click",
        this.handleSearch.bind(this)
    );

    this.showWelcome();
};
WeatherApp.prototype.showWelcome = function () {
    this.cityName.textContent = "Search a city to see weather";
};
WeatherApp.prototype.handleSearch = function () {

    const city = this.cityInput.value.trim();

    if (city === "") {
        this.showError("Please enter a city name");
        return;
    }

    this.getWeather(city);
};
WeatherApp.prototype.getWeather = async function (city) {

    this.showLoading(true);
    this.error.textContent = "";

    try {

        const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;

        const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`;

        const [weatherRes, forecastRes] = await Promise.all([
            fetch(weatherURL),
            fetch(forecastURL)
        ]);

        if (!weatherRes.ok || !forecastRes.ok) {
            throw new Error("City not found");
        }

        const weatherData = await weatherRes.json();
        const forecastData = await forecastRes.json();

        this.displayWeather(weatherData);

        const processed = this.processForecastData(forecastData.list);
        this.displayForecast(processed);

    } catch (err) {
        this.showError(err.message);
    }

    this.showLoading(false);
};
WeatherApp.prototype.displayWeather = function (data) {

    this.cityName.textContent = data.name;
    this.temperature.textContent = `Temperature: ${data.main.temp} °C`;
    this.description.textContent = `Weather: ${data.weather[0].description}`;
};
WeatherApp.prototype.processForecastData = function (list) {

    const daily = list.filter(item =>
        item.dt_txt.includes("12:00:00")
    );

    return daily.slice(0, 5);
};
WeatherApp.prototype.displayForecast = function (forecast) {

    this.forecastContainer.innerHTML = "";

    forecast.forEach(day => {

        const date = new Date(day.dt_txt);
        const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

        const card = `
            <div class="forecast-card">
                <h3>${dayName}</h3>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
                <p>${day.main.temp} °C</p>
                <p>${day.weather[0].description}</p>
            </div>
        `;

        this.forecastContainer.innerHTML += card;
    });
};
WeatherApp.prototype.showLoading = function (state) {

    if (state) {
        this.loading.style.display = "block";
    } else {
        this.loading.style.display = "none";
    }
};
WeatherApp.prototype.showError = function (message) {
    this.error.textContent = message;
};
const app = new WeatherApp();
app.init();