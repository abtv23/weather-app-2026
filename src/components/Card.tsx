import { FaLocationDot } from "react-icons/fa6";
// import { WiStrongWind } from "react-icons/wi";
import { PiWind } from "react-icons/pi";
import { MdOutlineWaterDrop } from "react-icons/md";

export default function Card() {
    return (
        <div className="card glassmorhism">
            <div className="card-header">
                <h3> <FaLocationDot style={{ color: "white" }} /> Central Jakarta</h3>
            </div>
            <div className="temperature-info">
                <h1>10° C</h1>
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
    )
}