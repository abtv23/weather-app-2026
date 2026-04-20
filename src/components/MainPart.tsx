import { FaLocationDot } from "react-icons/fa6";
// import { WiStrongWind } from "react-icons/wi";
import { PiWind } from "react-icons/pi";
import { MdOutlineWaterDrop } from "react-icons/md";
import Sidebar from "./Sidebar";
import Card from "./Card";




export default function MainPart() {
    return (
        <>
            <section id="video-section">
                <video className="video-background" muted autoPlay loop src="../sunny-background.mov"></video>
            </section>
            <section id="video-overlay">
                <Sidebar />
                <div className="left-column-card-wrapper">
                    <div className="welcome-heading">
                        <h5>Welcome</h5>
                        <h4>Ani Boteva</h4>
                    </div>
                    <div>
                        <div className="card heding-weather-prediction">
                            <h1>Storm with heavy rains</h1>
                        </div>
                        <div className="card">
                            <h3>Partly claoudy with occasional snow showers. High arround 11 degrees. Wind from the east 12 to 20 mph. Snow chance is 40%, with rainfall expected to be less than an inch.</h3>
                        </div>
                    </div>
                    <div>
                        <div className=" card"> Test 2</div>
                    </div>
                </div>
                <div className="right-column-card-wrapper">
                    <Card />
                    <div className="card glassmorhism">Test 1 </div>
                    <div className="card glassmorhism"> Test 2</div>
                </div>
            </section>
        </>
    )
}