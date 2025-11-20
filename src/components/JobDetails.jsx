// import { useParams } from "react-router-dom";

import { useLoaderData } from "react-router-dom";

const JobDetails = () => {

    // const {id} = useParams();
    // this hook useLoader is to get the data from the loader
    const jobDetails = useLoaderData();


    return (
        <div className="jobdetails">
            {/* <h2>Job Details Page</h2> */}
            <p><b>Job Title :</b>{jobDetails.title}</p>
            <p><b>Salary:</b>{jobDetails.salary}</p>
            <p><b>Location:</b>{jobDetails.location}</p>
            <p><b>Description: </b>We are looking for people who are passionate about their work and who want to make a difference</p>
            <button>Apply Now</button>
        </div>
    )
}
export default JobDetails;

export const JobDetailsLoader = async ({ params }) => {
    const { id } = params;

    const res = await fetch("http://localhost:5000/jobs/" + id);

    // if there is an error
    if(!res.ok){
        throw Error('Could not found job details')
    }
    return res.json();
}