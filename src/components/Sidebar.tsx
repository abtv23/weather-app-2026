import { IoGrid } from "react-icons/io5";
import { IoGridOutline } from "react-icons/io5";
import { IoSettings} from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";
import { IoCalendarClearOutline } from "react-icons/io5";
import { TbWorldSearch } from "react-icons/tb";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
    return (
        <div className="navigation-vertical">
            <NavLink to="/" className={({isActive}) => isActive ? "menu-icon active" : "menu-icon"} ><IoGrid /></NavLink>
            <NavLink to="/search-weather-forecast" className={({isActive}) => isActive ? "menu-icon active" : "menu-icon"} ><TbWorldSearch /></NavLink>
            <NavLink to="/search-weather-forecast-long-term" className={({isActive}) => isActive ? "menu-icon active" : "menu-icon"} ><IoCalendarClearOutline /></NavLink>
            <NavLink to="/additional-info" className={({isActive}) => isActive ? "menu-icon active" : "menu-icon"} ><IoSettingsOutline /></NavLink>
            
            {/* <div><IoGridOutline/></div> */}
        </div>
    )
}