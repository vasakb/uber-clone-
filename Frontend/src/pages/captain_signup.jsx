
import React, { useContext, useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../CaptainContext'

const CaptainSignup = () => {

  const { Captain, setCaptain } = useContext(CaptainDataContext);

  const navigate=useNavigate();

  const [error_msg, seterror_msg] = useState("");
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [phonenum, setphonenum] = useState("");
  const [vehicle_color, setvehicle_color] = useState("");
  const [platenum, setplatenum] = useState("");
  const [capacity, setcapacity] = useState("");
  const [type, settype] = useState("");
  const [location, setlocation] = useState("");
  
  async function submithandler(e){

    e.preventDefault();
    
    const Captain={
      fullname:{
        firstname:firstname,
        lastname:lastname
      },
      email:email,
      password:password,
      vehicle_color:vehicle_color,
      plate_num:platenum,
      phonenum:phonenum,
      vehicle_capacity:capacity,
      vehicleType:type,
      location:location
    }

    console.log(Captain);

    try{
      const response=await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/createcaptain`,Captain);
      //console.log(response.data);
      if(response.status===201){
        setCaptain(response.data.captain);
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }
        navigate("/captain_home");
      }
    }
    catch(err){
      console.log(err);
      seterror_msg(typeof err.response?.data === 'string' ? err.response.data : (err.response?.data?.message || "Registration failed"));
    }
    
    setfirstname("");
    setlastname("");
    setemail("");
    setpassword("");
    setvehicle_color("");
    setplatenum("");
    setphonenum("");
    setcapacity("");
    settype("");
  }

  return (
    <div className="min-h-screen w-full bg-white flex flex-col px-6 py-8">

      {/* Uber Logo */}
      <h1 className="text-4xl font-semibold text-black">
        Uber
      </h1>

      {/* Captain Signup Form */}
      <form onSubmit={(e)=>{submithandler(e)}} className="mt-12 flex flex-col">

        <h2 className="text-2xl font-medium text-black mb-6">
          Become a Captain 👨‍✈️
        </h2>

        {/* Full Name */}
        <h3 className="text-lg font-medium text-black mb-3">
          Hey Captain 👋🏻 What's your name?
        </h3>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="First name"
            value={firstname}
            onChange={(e)=>{setfirstname(e.target.value)}}
            className="w-1/2 min-w-0 rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Last name"
            value={lastname}
            onChange={(e)=>{setlastname(e.target.value)}}
            className="w-1/2 min-w-0 rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <h3 className="text-lg font-medium text-black mt-7 mb-3">
          Hey Captain 👋🏻 What's your email?
        </h3>

        <input
          type="email"
          name="email"
          id="captain-signup-email"
          autoComplete="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e)=>{setemail(e.target.value)}}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Phone Number */}
        <h3 className="text-lg font-medium text-black mt-7 mb-3">
          👮‍♀️Phone number
        </h3>

        <input
          type="tel"
          name="tel"
          autoComplete="tel"
          placeholder="Enter your phone number"
          value={phonenum}
          onChange={(e)=>{setphonenum(e.target.value)}}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        <h3 className="text-lg font-medium text-black mt-7 mb-3">
          Create a password
        </h3>

        <input
          type="password"
          name="password"
          id="captain-signup-password"
          autoComplete="new-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e)=>{setpassword(e.target.value)}}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Vehicle Information */}
        <h2 className="text-xl font-medium text-black mt-10 mb-5">
          Vehicle Information
        </h2>

        <h3 className="text-lg font-medium text-black mb-3">
          Vehicle color
        </h3>

        <input
          type="text"
          placeholder="e.g. White"
          value={vehicle_color}
          onChange={(e)=>{setvehicle_color(e.target.value)}}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        <h3 className="text-lg font-medium text-black mt-7 mb-3">
          Vehicle plate number
        </h3>

        <input
          type="text"
          placeholder="Enter vehicle plate number"
          value={platenum}
          onChange={(e)=>{setplatenum(e.target.value)}}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        <h3 className="text-lg font-medium text-black mt-7 mb-3">
          Vehicle capacity
        </h3>

        <input
          type="number"
          min="1"
          placeholder="Number of seats"
          value={capacity}
          onChange={(e)=>{setcapacity(e.target.value)}}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        <h3 className="text-lg font-medium text-black mt-7 mb-3">
          Vehicle type
        </h3>

        <select
          value={type}
          onChange={(e)=>{settype(e.target.value)}}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base text-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="" disabled>Select vehicle type</option>
          <option value="car">Car</option>
          <option value="motorcycle">Motorcycle</option>
          <option value="auto">Auto</option>
        </select>

        {/* Location */}
<h3 className="text-lg font-medium text-black mt-7 mb-3">
  Location
</h3>

<input
  type="text"
  placeholder="Enter your location"
  value={location}
  onChange={(e) => setlocation(e.target.value)}
  required
  className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
/>

        { error_msg&& (
          <p className="text-red-500 text-sm mt-3">
            {error_msg}
          </p>
        )}

        {/* Create Account */}
        <button
          type="submit"
          className="w-full rounded-md bg-black py-4 mt-10 text-xl font-semibold text-white hover:bg-gray-800"
        >
          Create Captain Account 
        </button>

        {/* Login Link */}
        <p className="text-center text-base mt-6 text-gray-800">
          Already have an account?{' '}
          <Link
            to="/captain_login"
            className="text-blue-600 hover:underline"
          >
            Login here
          </Link>
        </p>

      </form>

      {/* Footer */}
      <p className="mt-12 text-sm text-gray-700">
        By signing up, you agree to the applicable terms and conditions
        and privacy policy.
      </p>

    </div>
  )
}

export default CaptainSignup
