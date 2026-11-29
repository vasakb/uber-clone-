import React, { useState , useContext } from 'react'
import { Link, useNavigate} from 'react-router-dom';
import axios from 'axios'
import { UserDataContext } from '../UserContext'
import 'remixicon/fonts/remixicon.css'


const userlogin = () => {

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {User,setUser}=useContext(UserDataContext);
  const navigate= useNavigate();

  async function submitHandler(e){
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);
    
    const User={
      email:email.trim(),
      password:password
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/loginuser`, User, {
        withCredentials: true
      });

      if(response.status===200 || response.status===201){
        setUser(response.data.user);
        localStorage.setItem("token",response.data.token);
        navigate("/maps");
      }
    } catch (err) {
      console.error("Login error:", err);
      const msg = err.response?.data?.message || err.response?.data || "Login failed. Please check your email and password.";
      setErrorMessage(typeof msg === 'string' ? msg : "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='min-h-screen w-screen flex flex-col justify-between'>
      
      <div>
        <div className='h-fit w-screen bg-none text-4xl ml-[10px] mt-[10px] pl-[12px] text-black font-semibold'>Uber</div>
        
        <form onSubmit={submitHandler} className='h-fit flex flex-col w-fit mt-[45px] pl-[12px]'>
          
          {errorMessage && (
            <div className='ml-[10px] mb-4 p-3 w-[320px] bg-red-50 border border-red-200 text-red-700 text-sm rounded-md'>
              {errorMessage}
            </div>
          )}

          <h3 className='text-2xl text-black ml-[10px] mt-[10px]'>whats your email?</h3>
          <input 
            type="email" 
            name="email"
            id="user-email"
            autoComplete="username email"
            className='h-[45px] p-[5px] w-[320px] border-2 border-gray-200 ml-[10px] mt-[20px] outline-none focus:border-black rounded-md' 
            value={email}
            onChange={(e)=>{
              setemail(e.target.value);
            }}
            placeholder='enter ur email...'
            required
          />
          <h3 className='text-2xl text-black ml-[10px] mt-[20px]'>Enter Password</h3>
          <div className='relative w-[320px] ml-[10px] mt-[20px]'>
            <input 
              type={showPassword ? "text" : "password"} 
              name="password"
              id="user-password"
              autoComplete="current-password"
              className='h-[45px] p-[5px] pr-10 w-full border-2 border-gray-200 outline-none focus:border-black rounded-md' 
              value={password}
              onChange={(e)=>{
                setpassword(e.target.value);
              }}
              placeholder='enter ur password...'
              required
            />
            <i 
              onClick={() => setShowPassword(!showPassword)}
              className={`${showPassword ? 'ri-eye-off-line' : 'ri-eye-line'} absolute right-3 top-2.5 text-xl text-gray-500 cursor-pointer select-none hover:text-black`}
            ></i>
          </div>
          <button
            type="submit"
            disabled={loading}
            className='h-fit w-[320px] ml-[10px] py-[12px] rounded-[7px] text-[18px] font-medium mt-[30px] bg-black text-white hover:bg-gray-800 disabled:opacity-50 transition'>
              {loading ? "Logging in..." : "Login"}
          </button>
          
          <div className="ml-[10px] mt-[20px] flex items-center gap-2">
            <h3 className="text-[16px] text-gray-700">
              New here?
            </h3>

            <Link
              to={"/signup"}
              className="text-[16px] text-blue-500 hover:text-blue-700 underline"
            >
              Create new account
            </Link>
          </div>

        </form>
      </div>

      <div className='pb-10'>
        <Link to={'/captain_signup'} className='block w-[320px] mx-auto text-center py-[12px] rounded-[7px] text-[18px] font-medium bg-[#10b461] text-white hover:bg-[#0ea254] transition'>
          Sign up as Captain
        </Link>
      </div>
      
    </div>
  )
}

export default userlogin
