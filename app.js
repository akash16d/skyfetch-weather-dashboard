const apiKey = "32cd52600f41a74017360230bec4eb9d";
const city = "London";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(url)
.then(function(response){

    const data = response.data;

    const cityName = data.name;
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    document.getElementById("city").textContent = cityName;
    document.getElementById("temperature").textContent = "Temperature: " + temperature + "°C";
    document.getElementById("description").textContent = description;

    document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;

})
.catch(function(error){
    console.log("Error fetching weather data:", error);
});