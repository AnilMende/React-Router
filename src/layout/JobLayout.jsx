import { Outlet } from "react-router-dom";

const JobLayout = () => {
    return(
        <div>
            <h2>Jon Openings</h2>
            <p>List of current Job Openings in Our Company </p>
            <Outlet/>
        </div>
    )
}
export default JobLayout;