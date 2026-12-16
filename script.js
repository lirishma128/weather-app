async function searchWeather(){
  let city = document.getElementById('cityInput').value.trim();
  if(!city) return alert("Please enter a city name");

  document.getElementById('cityName').innerText = "Loading...";
  try{
    let geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
    let geoData = await geoRes.json();
    if(!geoData.results) return alert("City not found! Try another city.");
    let place = geoData.results[0];
    let lat = place.latitude, lon = place.longitude;

    let url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
    let res = await fetch(url);
    let data = await res.json();

    let code = data.current.weather_code;
    let icon = getIcon(code);
    let condition = getCondition(code);

    document.getElementById('cityName').innerText = place.name + ", " + (place.country || "");
    document.getElementById('dateText').innerText = new Date().toLocaleDateString('en-IN',{weekday:'long', day:'numeric', month:'long'});
    document.getElementById('temp').innerText = Math.round(data.current.temperature_2m) + "°";
    document.getElementById('weatherIcon').innerText = icon;
    document.getElementById('condition').innerText = condition;
    document.getElementById('feelsLike').innerText = "Feels like " + Math.round(data.current.apparent_temperature) + "°";
    document.getElementById('humidity').inner
