import React, { useState , useContext } from 'react'
import { Link, useNavigate} from 'react-router-dom';
import axios from 'axios'
import { UserDataContext } from '../UserContext'
import 'remixicon/fonts/remixicon.css'


const userlogin = () => {

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [UserData, setUserData] = useState([]);

  const {User,setUser}=useContext(UserDataContext);
  const navigate= useNavigate();

  async function submitHandler(e){

    e.preventDefault();//prevent page reload 
    
    const User={
      email:email,
      password:password
    }

    console.log(User);
  
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/loginuser`, User, {
      withCredentials: true
    });

    /* response = {
      message:"user can login",
      user: user object , 
      token:token
    } */

    console.log(response);

    if(response.status===200 || response.status===201){
      setUser(response.data.user);
      localStorage.setItem("token",response.data.token);
      navigate("/maps");
    }

    setemail("");
    setpassword("");
  }

  return (
    <div className='h-screen w-screen'>
      
      <div className=' h-fit w-screen bg-none text-4xl ml-[10px] mt-[10px] pl-[12px] text-black'>Uber</div>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} 
      className=' h-fit flex flex-col w-fit mt-[45px] pl-[12px]'
      >
        <h3 className='text-2xl text-black ml-[10px] mt-[20px]'>whats your email?</h3>
        <input 
          type="email" 
          className='h-[45px] p-[5px] w-[320px] border-2 border-gray-200 ml-[10px] mt-[20px] outline-none focus:border-black' 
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
            className='h-[45px] p-[5px] pr-10 w-full border-2 border-gray-200 outline-none focus:border-black' 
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
          className='h-fit w-fit m-auto ml-[10px] px-[140px] rounded-[7px] py-[9px] text-[17px] mt-[30px] bg-gray-900 text-2xl text-amber-50'>
            Login
        </button>
        
        <div className="ml-[20px] mt-[20px] flex items-center gap-2">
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

      <Link to={'/captain_signup'} className=' block h-fit w-fit mt-[180px] bg-[#10b461] ml-[22px] px-[90px] rounded-[7px] py-[9px] text-[17px]  text-2xl text-amber-50'>Sign up as Captain </Link>
      
    </div>
  )
}

export default userlogin