import React from 'react'
import { Link } from 'react-router-dom'

const home = () => {
  return (
    
    <div className='relative w-fit h-screen'>
      <div className=' absolute h-fit w-full bg-none text-4xl top-[12px] left-[12px] text-white'>Uber</div>
      <img src="../src/assets/h.png" className='h-[560px] object-cover w-full' />
    
      <div className='flex  flex-col'>
        <h2 className='text-3xl font-semibold text-black mt-[30px] ml-[27px]'>Get Started with Uber</h2>
        <Link to={"/login"} className='h-fit w-fit m-auto px-[130px] rounded-[7px] py-[9px] text-[17px] mt-[30px] bg-gray-900 text-2xl text-amber-50'>Continue</Link>
      </div>
    
    </div>
    
  )
}

export default home