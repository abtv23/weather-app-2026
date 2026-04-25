const HTML_GEO_CODE_URL = `https://geocoding-api.open-meteo.com/v1/search`
// const HTML_GEO_CODE_URL2 = `https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json`

export default async function getGeoParams(location) {
    try {
        const response = await fetch(HTML_GEO_CODE_URL + `?name=${location}` + "&count=10&language=en&format=json")

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`)
        }

        const result = await response.json();

        return result

    } catch (error) {
        console.log(error.message)
    }

}