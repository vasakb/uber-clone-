
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { UserDataContext } from '../UserContext'


const signup = () => {

  const { User, setUser } = useContext(UserDataContext);

  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate=useNavigate();

  async function SubmitHandler(e){

    e.preventDefault();
    const User={
      fullname:{
        firstname:firstname,
        lastname:lastname
      },
      email:email,
      password:password
    }

    console.log(User);

    const response=await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`,User, {
      withCredentials: true
    });
  
    if(response.status===201){
      setUser(response.data.user);
      if(response.data.token){
        localStorage.setItem("token", response.data.token);
      }
    }

    setfirstname("");
    setlastname("");
    setemail("");
    setpassword("");

    navigate("/maps")
  }

  
  return (
    <div className="min-h-screen w-full bg-white flex flex-col px-6 py-8">

      {/* Uber Logo */}
      <h1 className="text-4xl font-semibold text-black">
        Uber
      </h1>

      {/* Signup Form */}
      <form className="mt-12 flex flex-col" onSubmit={(e)=>{SubmitHandler(e)}}>

        <h2 className="text-2xl font-medium text-black mb-4">
          What's your name
        </h2>

        {/* First and Last Name */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="First name"
            value={firstname}
            onChange={(e)=>{
              setfirstname(e.target.value)
            }}
            className="w-1/2 min-w-0 rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Last name"
            value={lastname}
            onChange={(e)=>{
              setlastname(e.target.value)
            }}
            className="w-1/2 min-w-0 rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <h2 className="text-2xl font-medium text-black mt-10 mb-4">
          What's your email
        </h2>

        <input
          type="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e)=>{
            setemail(e.target.value)
          }}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        <h2 className="text-2xl font-medium text-black mt-10 mb-4">
          Enter Password
        </h2>

        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e)=>{
            setpassword(e.target.value)
          }}
          className="w-full rounded-md bg-gray-100 px-4 py-4 text-base outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-md bg-black py-4 mt-10 text-xl font-semibold text-white hover:bg-gray-800"
        >
          Create Account
        </button>

        {/* Login Link */}
        <p className="text-center text-base mt-6 text-gray-800">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-blue-600 hover:underline"
          >
            Login here
          </Link>
        </p>

      </form>

      {/* reCAPTCHA Disclaimer */}
      <p className="mt-auto pt-16 text-sm text-gray-700">
        This site is protected by reCAPTCHA and the Google Privacy
        Policy and Terms of Service apply.
      </p>

    </div>
  )
}

export default signup
