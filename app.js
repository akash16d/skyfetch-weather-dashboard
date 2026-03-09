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

    this.recentContainer = document.getElementById("recentSearches");
}
WeatherApp.prototype.init = function () {

    this.searchBtn.addEventListener(
        "click",
        this.handleSearch.bind(this)
    );

    this.loadRecentSearches();
    this.loadLastCity();
};
WeatherApp.prototype.saveSearch = function (city) {

    let searches = JSON.parse(localStorage.getItem("recentCities")) || [];

    if (!searches.includes(city)) {
        searches.unshift(city);
    }

    searches = searches.slice(0, 5);

    localStorage.setItem("recentCities", JSON.stringify(searches));
    localStorage.setItem("lastCity", city);

    this.renderRecentSearches(searches);
};
WeatherApp.prototype.loadLastCity = function () {

    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {
        this.getWeather(lastCity);
    }
};
WeatherApp.prototype.loadRecentSearches = function () {

    const searches = JSON.parse(localStorage.getItem("recentCities")) || [];

    this.renderRecentSearches(searches);
};
WeatherApp.prototype.renderRecentSearches = function (cities) {

    this.recentContainer.innerHTML = "";

    cities.forEach(city => {

        const btn = document.createElement("button");

        btn.textContent = city;

        btn.addEventListener("click", () => {
            this.getWeather(city);
        });

        this.recentContainer.appendChild(btn);
    });
};
WeatherApp.prototype.handleSearch = function () {

    const city = this.cityInput.value.trim();

    if (city === "") {
        this.showError("Please enter a city name");
        return;
    }

    this.saveSearch(city);
    this.getWeather(city);
};
