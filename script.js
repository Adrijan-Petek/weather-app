const API_KEY = "your_api_key_here";

async function getWeather() {
  const city = document.getElementById('cityInput').value;
  if (!city) return;
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
  const data = await res.json();
  document.getElementById('result').innerHTML = 
    data.main ? 
    `<h3>${data.name}</h3>
     <p>🌡️ Temp: ${data.main.temp}°C</p>
     <p>💧 Humidity: ${data.main.humidity}%</p>
     <p>${data.weather[0].description}</p>` :
    `<p>City not found</p>`;
}
