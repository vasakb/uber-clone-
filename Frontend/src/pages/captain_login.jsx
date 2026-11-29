
import React, { useState, useContext } from 'react'
import { Link , useNavigate} from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../CaptainContext'
import 'remixicon/fonts/remixicon.css'

  const CaptainLogin =  () => {

  const { Captain, setCaptain } = useContext(CaptainDataContext);
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error_msg, seterror_msg] = useState("");

  const navigate=useNavigate();

  async function SubmitHandler(e){
    e.preventDefault();//prevent page reload 
    
    const captainData={
      email:email,
      password:password
    }

    try{

      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/logincaptain`, captainData)

      console.log(response.data);

      if(response.status===200){
        setCaptain(response.data.captain);
        localStorage.setItem("token",response.data.token);
        navigate("/captain_home");
      }
    }
    catch(err){
      console.log(err);
      seterror_msg(typeof err.response?.data === 'string' ? err.response.data : (err.response?.data?.message || "Invalid credentials"));
    }

    setemail("");
    setpassword("");
  }

  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col">

      {/* Header */}
      <header className="bg-black px-6 py-6">
        <h1 className="text-4xl font-bold text-white">
          Uber<span className="text-yellow-400">.</span>
        </h1>
        <p className="text-sm tracking-widest text-gray-400 mt-2">
          CAPTAIN PARTNER
        </p>
      </header>

      {/* Welcome Section */}
      <main className="flex-1 px-6 pt-12 pb-8">

        <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
          Captain portal
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-3">
          Welcome back.
        </h2>

        <p className="text-gray-500 mt-2">
          Sign in to continue your journey.
        </p>

        {/* Login Form */}
        <form onSubmit={(e)=>{SubmitHandler(e)}} className="mt-8 bg-white rounded-2xl p-6 shadow-sm">

          <label htmlFor="captain-email" className="block text-sm font-medium text-gray-800 mb-2">
            Email address
          </label>

          <input
            type="email"
            name="email"
            id="captain-email"
            autoComplete="username email"
            placeholder="Enter your email"
            value={email}
            onChange={(e)=>{
              setemail(e.target.value)
            }}
            className="w-full rounded-lg border border-gray-300 px-4 py-3.5 text-base text-gray-900 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
          />

          <label htmlFor="captain-password" className="block text-sm font-medium text-gray-800 mt-6 mb-2">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="captain-password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e)=>{
                setpassword(e.target.value)
              }}
              className="w-full rounded-lg border border-gray-300 px-4 py-3.5 pr-11 text-base text-gray-900 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
              required
            />
            <i
              onClick={() => setShowPassword(!showPassword)}
              className={`${showPassword ? 'ri-eye-off-line' : 'ri-eye-line'} absolute right-3.5 top-3.5 text-xl text-gray-500 cursor-pointer select-none hover:text-gray-800`}
            ></i>
          </div>

          {error_msg && (
            <p className="text-red-500 text-sm mt-3 text-center">{error_msg}</p>
          )}

          {/* Login Button */}

          <button
            type="submit"
            className=" block w-full text-center bg-black text-white font-semibold rounded-lg py-3.5 mt-7 hover:bg-gray-800 transition-colors"
          >
            Log in
          </button>

          {/* Signup Link */}
          <div className="border-t border-gray-200 mt-6 pt-5 text-center">
            <p className="text-sm text-gray-500">
              New to Uber?
            </p>

            <Link
              to="/captain_signup"
              className=" mt-2 text-sm font-semibold text-gray-900 underline underline-offset-4 hover:text-gray-600"
            >
              Create a captain account
            </Link>
          </div>

        </form>
      </main>

      {/* Footer */}
      <footer className="px-6 py-5 border-t border-gray-200">
        <p className="text-xs text-gray-500 leading-relaxed">
          By continuing, you agree to the applicable terms and
          conditions and privacy policy.
        </p>

        <p className="text-xs text-gray-400 mt-3">
          Uber Technologies
        </p>
      </footer>

    </div>
  )
}

export default CaptainLogin
