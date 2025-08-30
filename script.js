
onEvent("get", "click", function () {
  getNewOrleansWeather();
});

function getNewOrleansWeather() {
  const requestOptions = {
    method: "GET",
    redirect: "follow"
  };

  const apiUrl = "https://api.open-meteo.com/v1/forecast?current_weather=true&latitude=29.95&longitude=-90.08&temperature_unit=fahrenheit&windspeed_unit=mph";

  fetch(apiUrl, requestOptions)
    .then((response) => response.json())
    .then(function (result) {
      console.log(result);
      updateWeatherCard(result);
    })
    .catch((error) => console.error("Fetch Error:", error));
}


function updateWeatherCard(weatherData) {
  if (weatherData && weatherData.current_weather) {
    const temp = weatherData.current_weather.temperature;
    setText("temp", temp);
  }
}