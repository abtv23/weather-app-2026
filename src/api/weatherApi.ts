const HTML_ADDRESS = "https://api.open-meteo.com/v1/forecast"
const HTML_LOCATION_SEARCH = "https://geocoding-api.open-meteo.com/v1/search"





// function getWeather(lat, lon)


export default async function getWeather(lat, lon) {
  const url = HTML_ADDRESS;
  try {
    const response = await fetch(url + `?latitude=${lat}&longitude=${lon}` + "&daily=temperature_2m_max,temperature_2m_min,rain_sum,showers_sum,snowfall_sum,weather_code&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,uv_index,is_day,sunshine_duration&current=temperature_2m,relative_humidity_2m,wind_speed_10m,is_day,apparent_temperature,weather_code,rain,showers,snowfall&minutely_15=temperature_2m,relative_humidity_2m&timezone=GMT&past_days=0&forecast_days=7");
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    return result
  } catch (error) {
    console.error(error.message);
  }
}