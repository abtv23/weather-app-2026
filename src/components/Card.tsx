import { FaLocationDot } from "react-icons/fa6";
// import { WiStrongWind } from "react-icons/wi";
import { PiWind } from "react-icons/pi";
import { MdOutlineWaterDrop } from "react-icons/md";
import { WiNightCloudy } from "react-icons/wi";

export default function Card({ cityInfo }) {
    return (
        (cityInfo.main
            ?
            <div className="card glassmorhism">
                <div className="card-header">
                    <h3> <FaLocationDot style={{ color: "white" }} /> {cityInfo.name}</h3>
                </div>
                <div className="temperature-info">
                    <h1>{cityInfo.current.temperature_2m}° C</h1>
                </div>
                <div className="additional-info">
                    <div>
                        <PiWind style={{ color: "white" }} />
                        19 mph
                    </div>
                    <div>
                        <MdOutlineWaterDrop style={{ color: "white" }} />
                        40%
                    </div>
                    <div>
                        <PiWind style={{ color: "white" }} />
                        19 mph
                    </div>
                </div>
            </div>
            :
            <div className="card card-secondary glassmorhism">
                <div className="card-secondary-left">
                    <div className="card-header card-secondary-header">
                        <h3> {cityInfo.country || "Test"}</h3>
                    </div>
                    <div className="temperature-info-secondary">
                        <h2>{cityInfo.name}</h2>
                        <h3>Cloudy</h3>
                    </div>
                </div>
                <div className="additional-info-secondary card-secondary-right">
                       {cityInfo.current.temperature_2m} <WiNightCloudy style={{ color: "white" }} />
                </div>
            </div>
        )

    )
}