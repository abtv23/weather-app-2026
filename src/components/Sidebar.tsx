import { IoGrid } from "react-icons/io5";
import { IoGridOutline } from "react-icons/io5";
import { IoSettings} from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";
import { IoCalendarClearOutline } from "react-icons/io5";
import { TbWorldSearch } from "react-icons/tb";

export default function Sidebar() {
    return (
        <div className="navigation-vertical">
            <div><IoGrid /></div>
            {/* <div><IoGridOutline/></div> */}
            <div><TbWorldSearch /></div>
            <div><IoCalendarClearOutline /></div>
            <div><IoSettingsOutline /></div>
        </div>
    )
}