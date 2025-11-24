const API_KEY = "ae28f9bb960a4a5d87161423252211";

async function getWeather(cityName) {
  const city = cityName || document.getElementById("city-input").value.trim();

  if (!city) return alert("Enter a valid city name!");

  try {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=1&aqi=yes`;
    const res = await fetch(url);
    const data = await res.json();

    const current = data.current;
    const astro = data.forecast.forecastday[0].astro;

    document.getElementById(
      "city-name"
    ).innerText = `Weather of ${data.location.name}, ${data.location.country}`;

    document.getElementById("icon").src = current.condition.icon;
    document.getElementById("condition").innerText = current.condition.text;

    document.getElementById("temp-text").innerText =
      "Actual Temp: " + current.temp_c + "°C";
    document.getElementById("feels-text").innerText =
      "Feels Like: " + current.feelslike_c + "°C";
    document.getElementById("humidity-text").innerText =
      "Humidity: " + current.humidity + "%";

    document.getElementById("wind-text").innerText =
      "Wind Speed: " + current.wind_kph + " km/h";
    document.getElementById("wind-dir-text").innerText =
      "Wind Direction: " + current.wind_dir;
    document.getElementById("rain-text").innerText =
      "Rain: " + current.precip_mm + " mm";

    document.getElementById("sunrise-text").innerText =
      "Sunrise: " + astro.sunrise;
    document.getElementById("sunset-text").innerText =
      "Sunset: " + astro.sunset;
    document.getElementById("cloud-text").innerText =
      "Cloud: " + current.cloud + "%";

    document.getElementById("myaqi").innerText =
      "AQI (PM2.5): " + (current.air_quality.pm2_5?.toFixed(1) || "N/A");
  } catch (err) {
    console.error(err);
    alert("Weather data unavailable");
  }
}

async function loadCityBox(city, elementId) {
  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`;
    const res = await fetch(url);
    const data = await res.json();

    document.getElementById(elementId).innerHTML = `
      <h5 class="fw-bold">${data.location.name}</h5>
      Temp: ${data.current.temp_c}°C<br>
      Humidity: ${data.current.humidity}%<br>
      Wind: ${data.current.wind_kph} km/h<br>
      Cloud: ${data.current.cloud}%<br>
      
    `;
  } catch {
    document.getElementById(elementId).innerHTML = "Unavailable";
  }
}

window.onload = () => {
  getWeather("Mumbai");

  loadCityBox("New York", "city-newyork");
  loadCityBox("Sydney", "city-sydney");
  loadCityBox("Paris", "city-paris");
};

document.getElementById("mybtn").addEventListener("click", () => getWeather());
