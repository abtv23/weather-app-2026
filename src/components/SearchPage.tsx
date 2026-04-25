import { useEffect, useState } from "react";
import Card from "./Card";
import getGeoParams from "../api/geoCodingApi";
import getWeather from "../api/weatherApi";
import getMetrics from "../api/metricsApi";

export default function SearchPage({ defaultCitiesInfo }) {
    const [location, setLocation] = useState("")
    const [selectedLocation, setSelectedLocation] = useState<any | null>(null)
    const [errorMessage, setErrorMessage] = useState("");

    function onChangeInputValue(e) {
        setLocation(e.target.value)
    }

    async function handleSearch() {
        const trimmedLocation = location.trim()
        if (!trimmedLocation) {
            setSelectedLocation(null);
            setErrorMessage("");
            return;
        }
        try {
            // setIsLoading(true);
            setErrorMessage("");

            const geoResults = await getGeoParams(trimmedLocation);
            const firstResult = geoResults.results[0];

            if (!firstResult) {
                setSelectedLocation(null);
                setErrorMessage("No city found.");
                return;
            }

            const weatherData = await getWeather(
                firstResult.latitude,
                firstResult.longitude
            )

            const geoMetrics = await getMetrics(
                firstResult.latitude,
                firstResult.longitude
            )

            console.log("geo metrics", geoMetrics)


            const mergedCityData = {
                name: firstResult.name,
                country: firstResult.country,
                latitude: firstResult.latitude,
                longitude: firstResult.longitude,
                weather: weatherData,
                metrics: geoMetrics,
            };
            setSelectedLocation(mergedCityData);
        } catch (error) {
            console.error("Search failed:", error);
            setSelectedLocation(null);
            setErrorMessage("Something went wrong.");
        } finally {
            // setIsLoading(false);
        }

    }
    function onKeyDownInput(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter") {
            handleSearch();
        }
    }

    useEffect(() => {
        async function loadDefaultCitiesInfo() {

            const geoParams = await getGeoParams(location)
            console.log(geoParams)
        }

        loadDefaultCitiesInfo();

    }, [location]);

    console.log("selected", selectedLocation)

    return (
        <>
            <div className="search-page content-wrapper">
                <div>
                    <input value={location} onKeyDown={onKeyDownInput} onChange={onChangeInputValue} className="search-weather-location-input" type="text"></input>
                </div>
                <div className="results">
                    {/* <Card cityInfo={selectedLocation ? selectedLocation : defaultCitiesInfo.filter(city => city.main)[0]}/> */}
                    {/* <Card cityInfo={selectedLocation ? selectedLocation : defaultCitiesInfo.filter(city => city.main)[0]}/> */}
                    {/* {defaultCitiesInfo.map(cityData => <Card cityInfo={cityData} />)} */}
                    <div>UV index </div>
                    {selectedLocation ? <div className="glass">{selectedLocation.metrics.current.uv_index}</div> : "test"}
                    <div></div>
                    <div></div>
                    <div></div>

                </div>
            </div>
        </>
    )
}