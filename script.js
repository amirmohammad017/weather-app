const apiKey = "458aa70cf611d222bc14c06aef8eb6ff";
const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

// ui
const body = document.body;
const cityName = document.getElementById("city-name");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const rain = document.getElementById("rain");
const icon = document.getElementById("icon");
let iconURL = "";

// Forcasting
const forecastTemp = document.getElementById("forecast-temp");
const forecastDesc = document.getElementById("forecast-desc");

// event listeners
searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});

// Helper functions
async function fetchWeather(city) {
  try {
    // today
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!weatherRes.ok) throw new Error("City not found");
    const weatherData = await weatherRes.json();

    // forcasting
    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );
    const forecastData = await forecastRes.json();

    displayWeather(weatherData, forecastData);
  } catch (error) {
    alert(error.message);
  }
}

function displayWeather(weatherData, forecastData) {
  // today
  cityName.textContent = `${weatherData.name}, ${weatherData.sys.country}`;
  temp.textContent = `🌡️ ${weatherData.main.temp}°C`;
  desc.textContent = `☁️ ${weatherData.weather[0].description}`;
  humidity.textContent = `💧 Humidity: ${weatherData.main.humidity}%`;
  wind.textContent = `💨 Wind: ${weatherData.wind.speed} m/s`;
  rain.textContent = `🌧️ Rain: ${
    weatherData.rain ? weatherData.rain["1h"] || 0 : 0
  } mm`;
  icon.src = `https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`;

  const condition = weatherData.weather[0].main.toLowerCase();

  updateWeatherTheme(condition);

  // tomorrow
  const tomorrow = forecastData.list[8];
  forecastTemp.textContent = `🌡️ ${tomorrow.main.temp}°C`;
  forecastDesc.textContent = `☁️ ${tomorrow.weather[0].description}`;
}

const updateWeatherTheme = (condition) => {
  // Remove previous class of body
  body.classList.remove(
    "clear",
    "clouds",
    "rain",
    "snow",
    "mist",
    "thunderstorm"
  );

  // Update weather condition ** add class to body **
  if (condition.includes("clear")) {
    body.classList.add("clear");
    iconURL = "./assets/icons/clear.svg";
  } else if (condition.includes("cloud")) {
    body.classList.add("clouds");
    iconURL = "./assets/icons/cloud.svg";
  } else if (condition.includes("rain")) {
    body.classList.add("rain");
    iconURL = "./assets/icons/rain.svg";
  } else if (condition.includes("snow")) {
    body.classList.add("snow");
    iconURL = "./assets/icons/snow.svg";
  } else if (condition.includes("mist")) {
    body.classList.add("mist");
    iconURL = "./assets/icons/mist.svg";
  } else if (condition.includes("thunderstorm")) {
    body.classList.add("thunderstorm");
    iconURL = "./assets/icons/thunderstrom.svg";
  }

  body.style.setProperty("--bg-icon", `url(${iconURL})`);
};
// ** TEST CONTROLS **
//  TEST BUTTON to manually cycle through weather conditions
const testBtn = document.getElementById("test-weather-btn");

const testConditions = [
  "clear",
  "clouds",
  "rain",
  "snow",
  "mist",
  "thunderstorm",
];

let currentTestIndex = 5;

testBtn.addEventListener("click", () => {
  const condition = testConditions[currentTestIndex];
  updateWeatherTheme(condition);

  // Show current condition
  console.log(`🌦️ Test mode: ${condition}`);

  currentTestIndex = (currentTestIndex + 1) % testConditions.length;
});

// Start Up
fetchWeather("london");
