import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"

const RootLayout = () => {
    return(
        <div>
            <Navbar/>
            {/* Outlet acts as the pages inside the RootLayout in App.jsx */}
            <div className="container">
                <Outlet/>
            </div>
        </div>
    )
}
export default RootLayout;