import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom"
import "./App.css"
import MainPart from "./components/MainPart"
import getWeather from "./api/weatherApi.ts"
import { useEffect, useState } from "react";
import SearchPage from "./components/SearchPage.tsx";
import Sidebar from "./components/Sidebar.tsx";
import VideoBackground from "./components/VideoBackground.tsx";

type City = {
  name: string;
  latitude: number;
  longitude: number;
  main: boolean
}

const DEFAULT_CITIES: City[] = [
  {
    name: "Sofia",
    latitude: 42.6977,
    longitude: 23.3219,
    main: true
  },
  {
    name: "Singapore",
    latitude: 1.3521,
    longitude: 103.8198,
    main: false
  },
  {
    name: "Tokyo",
    latitude: 35.6762,
    longitude: 139.6503,
    main: false
  },
];

function App() {
  const [citiesInfo, setCitiesInfo] = useState([])
  useEffect(() => {
    async function loadDefaultCitiesInfo() {
      const promises = DEFAULT_CITIES.map(async (city) => {
        const weather = await getWeather(city.latitude, city.longitude)
        return {
          name: city.name,
          latitude: city.latitude,
          longitude: city.longitude,
          main: city.main,
          ...weather
        }
      }
      );

      const results = await Promise.all(promises);
      setCitiesInfo(results);
    }

    loadDefaultCitiesInfo();
  }, []);

  return (
    <>
      <Router>
        <Sidebar />
        <VideoBackground />
        <Routes>
          <Route path="/" element={<MainPart defaultCitiesInfo={citiesInfo} />} />
          <Route path="/search-weather-forecast" element={<SearchPage defaultCitiesInfo={citiesInfo}/>} />
        </Routes>
      </Router>
    </>
  )
}

export default App
