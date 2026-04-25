import { FaLocationDot } from "react-icons/fa6";
// import { WiStrongWind } from "react-icons/wi";
import { PiWind } from "react-icons/pi";
import { MdOutlineWaterDrop } from "react-icons/md";
import Sidebar from "./Sidebar";
import Card from "./Card";
import ChartTemp from "./ChartTemp";
import { WiNightCloudy } from "react-icons/wi";




export default function MainPart({defaultCitiesInfo}) {
    const mainCity = defaultCitiesInfo.filter(city => city.main)[0]
    const mainCityMaxTemp = mainCity?.daily?.temperature_2m_max?.slice(0, 5) ?? []

    
    return (
        <>
            {/* <section id="video-section">
                <video className="video-background" muted   src="../sunny-background.mov"></video>
            </section> */}
            <section id="video-overlay">
                <div className="left-column-card-wrapper">
                    <div className="welcome-heading">
                        <h5>Welcome</h5>
                        <h4>Ani Boteva</h4>
                    </div>
                    <div>
                        <div className="weather-forecast-badge">
                            <h6>Weather Forecast</h6>
                        </div>
                        <div className="card heading-weather-prediction">
                            <h1>Storm with heavy rains</h1>
                        </div>
                        <div className="card heading-weather-prediction">
                            <h3>Partly claoudy with occasional snow showers. High arround 11 degrees. Wind from the east 12 to 20 mph. Snow chance is 40%, with rainfall expected to be less than an inch.</h3>
                        </div>
                    </div>
                    <div>
                        <div className="card detailed-main-page-card" style={{border: "1px solid white", height: "400px"}}> 
                            <div className="temperature-row">
                                {mainCityMaxTemp?.map(temp => <div> {temp}° <WiNightCloudy /></div> )}
                                {/* <div>9.3° C</div>
                                <div>13.5° C</div>
                                <div>18.0° C</div>
                                <div>16.9° C</div>
                                <div>21.5° C</div> */}
                            </div>
                            <div>
                                <ChartTemp temps = {mainCityMaxTemp} />
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                            </div>
                            <div className="weekdays-row">
                                <div>Monday</div>
                                <div>Tuesday</div>
                                <div>Wednesday</div>
                                <div>Thursday</div>
                                <div>Friday</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="right-column-card-wrapper">
                    {defaultCitiesInfo.map(cityData => <Card cityInfo = {cityData}/>)}
                </div>
            </section>
        </>
    )
}