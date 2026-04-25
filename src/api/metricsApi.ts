const HTML_URL = "https://air-quality-api.open-meteo.com/v1/air-quality"
export default async function getMetrics(lat, lon) {
  const url = HTML_URL;
  try {
    const response = await fetch(url + `?latitude=${lat}&longitude=${lon}` + "&current=dust,uv_index,european_aqi&past_days=0&forecast_days=5");
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result
  } catch (error) {
    console.error(error.message);
  }
}