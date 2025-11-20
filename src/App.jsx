import React from "react"
import Navbar from "./components/Navbar"
import { Routes, Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Products from "./pages/Products"
import Contact from "./pages/Contact"
import RootLayout from "./layout/RootLayout"
import ContactLayout from "./layout/ContactLayout"
import ContactForm from "./components/ContactForm"
import Contactinfo from "./components/Contactinfo"
import NotFound from "./components/NotFound"
import JobLayout from "./layout/JobLayout"
import Jobs, { JobLoader } from "./pages/Jobs"
import JobDetails, { JobDetailsLoader } from "./components/JobDetails"
import Error from "./components/Error"
const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="about" element={<About />} />

        {/* Contact is route which has other routes inside it */}
        <Route path="contact" element={<ContactLayout />}>
          <Route path="info" element={<Contactinfo />} />
          <Route path="form" element={<ContactForm />} />
        </Route>

        {/* Router Loader, first it loads data from the api then it will rerenders the component */}
        {/* if any error occurs in Job component then the Error component will be rendered */}
        <Route path="jobs" element={<JobLayout/>} errorElement={<Error/>}>
          <Route index element={<Jobs/>} loader={JobLoader}/>
          <Route path=":id" element={<JobDetails/>} loader={JobDetailsLoader}/> 
        </Route>

        {/* if the route is not found */}
        <Route path="*" element={<NotFound/>}/>
      </Route>
    )
  )
  return (
    <div>

      <RouterProvider router={router} />
      {/* <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div> */}
    </div>
  )
}
export default App
