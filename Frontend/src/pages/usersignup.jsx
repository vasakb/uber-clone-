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
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function SubmitHandler(e){
    e.preventDefault();
    setErrorMessage("");

    if (!firstname.trim() || !lastname.trim() || !email.trim() || !password) {
      setErrorMessage("All fields are required.");
      return;
    }

    if (firstname.trim().length < 3) {
      setErrorMessage("First name must be at least 3 characters.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    const UserData = {
      fullname: {
        firstname: firstname.trim(),
        lastname: lastname.trim()
      },
      email: email.trim(),
      password: password
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`, UserData, {
        withCredentials: true
      });
    
      if (response.status === 201) {
        setUser(response.data.user);
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }
        setfirstname("");
        setlastname("");
        setemail("");
        setpassword("");
        navigate("/maps");
      }
    } catch (err) {
      console.error("Signup error:", err);
      const errors = err.response?.data?.errors;
      if (Array.isArray(errors) && errors.length > 0) {
        setErrorMessage(errors.map(e => e.msg).join(", "));
      } else {
        const msg = err.response?.data?.message || err.response?.data || "Signup failed. Please try again.";
        setErrorMessage(typeof msg === 'string' ? msg : "Signup failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-white flex flex-col justify-between px-6 py-8">

      <div>
        {/* Uber Logo */}
        <h1 className="text-4xl font-semibold text-black">
          Uber
        </h1>

        {/* Signup Form */}
        <form className="mt-8 flex flex-col" onSubmit={SubmitHandler}>

          {errorMessage && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-md">
              {errorMessage}
            </div>
          )}

          <h2 className="text-2xl font-medium text-black mb-3">
            What's your name
          </h2>

          {/* First and Last Name */}
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="First name"
              value={firstname}
              onChange={(e) => setfirstname(e.target.value)}
              required
              className="w-1/2 min-w-0 rounded-md bg-gray-100 px-4 py-3 text-base outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="text"
              placeholder="Last name"
              value={lastname}
              onChange={(e) => setlastname(e.target.value)}
              required
              className="w-1/2 min-w-0 rounded-md bg-gray-100 px-4 py-3 text-base outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Email */}
          <h2 className="text-2xl font-medium text-black mt-6 mb-3">
            What's your email
          </h2>

          <input
            type="email"
            name="email"
            id="user-signup-email"
            autoComplete="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            required
            className="w-full rounded-md bg-gray-100 px-4 py-3 text-base outline-none focus:ring-2 focus:ring-black"
          />

          {/* Password */}
          <h2 className="text-2xl font-medium text-black mt-6 mb-3">
            Enter Password
          </h2>

          <input
            type="password"
            name="password"
            id="user-signup-password"
            autoComplete="new-password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
            minLength={6}
            className="w-full rounded-md bg-gray-100 px-4 py-3 text-base outline-none focus:ring-2 focus:ring-black"
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-black py-4 mt-8 text-lg font-semibold text-white hover:bg-gray-800 disabled:opacity-50 transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          {/* Login Link */}
          <p className="text-center text-base mt-6 text-gray-800">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-blue-600 hover:underline font-medium"
            >
              Login here
            </Link>
          </p>

        </form>
      </div>

      {/* reCAPTCHA Disclaimer */}
      <p className="mt-8 text-xs text-gray-500">
        This site is protected by reCAPTCHA and the Google Privacy
        Policy and Terms of Service apply.
      </p>

    </div>
  )
}

export default signup
