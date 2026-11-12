import React, { useRef, useState } from 'react'
import moving_car_gif from '../assets/moving_car_gif.webp'
import ThankYou_Panel from '../components/Thank_You';

import gsap from'gsap'
import { useGSAP } from '@gsap/react';

const Finish_Ride = () => {

  const [ThankYou_pannel_open, setThankYou_pannel_open] = useState(false);
  
  const thankyou = useRef(null);

  useGSAP(()=>{
    if(ThankYou_pannel_open){

        gsap.set(thankyou.current,{
            display:"block"
        })
        gsap.to(thankyou.current,{
            transform:"translateY(0)",
            duration:0.7,
            ease:"power2.inOut"
        })
    }
  },[ThankYou_pannel_open])

  return (
    <div className='relative h-screen w-full bg-gray-100'>

      {/* Moving Car maps-GIF */}
      <div className='absolute top-0 h-[70vh] w-full'>
        <img
          src={moving_car_gif}
          alt="Moving car"
          className='h-full w-full object-cover'
        />
      </div>

      {/* complete ride bottom Dashboard */}
      <div className='absolute top-[53vh] w-full rounded-t-3xl bg-white px-5 py-6 shadow-2xl'>

        {/* Ride Status */}
        <div className='text-center'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100'>
            <i className='ri-steering-2-fill text-3xl text-green-600'></i>
          </div>

          <h2 className='mt-3 text-2xl font-bold text-gray-900'>
            Your ride has started!
          </h2>

          <p className='mt-1 text-sm text-gray-500'>
            Have a safe journey.
          </p>
        </div>

        {/* Ride Status */}
        <div className='mt-6 flex items-center justify-center gap-2 rounded-xl bg-green-50 py-3'>
          <i className='ri-checkbox-circle-fill text-xl text-green-600'></i>
          <p className='text-sm font-semibold text-green-700'>
            Ride in Progress
          </p>
        </div>

        {/* Complete Ride Button */}
        <button 
            onClick={()=>{
                setThankYou_pannel_open(true);
            }}
            className='mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:bg-blue-600 hover:shadow-lg hover:scale-[1.02] active:scale-95'
        >
            <i className='ri-flag-2-fill text-lg'></i>
            Complete Ride
        </button>

      </div>

      {/* Thank you pannel */}
        <div ref={thankyou} className='absolute h-fit w-full top-0 translate-y-full hidden '>
            <ThankYou_Panel/>
        </div>


    </div>
  )
}

export default Finish_Ride
