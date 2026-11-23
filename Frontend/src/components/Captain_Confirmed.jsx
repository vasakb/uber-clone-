import axios from 'axios';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css'

const Captain_Confirmed = (props) => {
  /* props={
    ride_info: {},
    setcaptain_confirmed_open: () => {}
  } */

  const navigate = useNavigate();


  async function ride_completion(){
    try{
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/stopride`,
        {
          rideId : props.ride_info?._id
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      console.log("ride completed sucesfully !! ",response.data);

      if (props.setcaptain_confirmed_open) {
        props.setcaptain_confirmed_open(false);
      }
      navigate('/captain_home');
      
    }
    catch(err){
      console.log("Error updating ride status:", err.message);
    }
  }

  return (
    <div className='w-full rounded-t-3xl bg-white px-5 pt-3 pb-6 shadow-2xl'>

      {/* Down Arrow / Close */}
      <div className='flex justify-center mb-2'>
        <i
          className='ri-arrow-down-wide-line text-[23px] text-gray-500 cursor-pointer'
          onClick={() => {
            if (props.setcaptain_confirmed_open) {
              props.setcaptain_confirmed_open(false);
            }
          }}
        />
      </div>

      {/* Trip in progress badge */}
      <div className='flex items-center justify-between border-b border-gray-100 pb-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-12 w-12 items-center justify-center rounded-full bg-green-100'>
            <i className='ri-navigation-fill text-2xl text-green-600 animate-pulse'></i>
          </div>
          <div>
            <h2 className='text-lg font-bold text-gray-900'>Trip in Progress</h2>
            <p className='text-xs text-gray-500'>Heading to destination</p>
          </div>
        </div>

        <div className='text-right'>
          <span className='inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700'>
            Ongoing
          </span>
        </div>
      </div>

      {/* Destination Location */}
      <div className='mt-4 flex items-start gap-4 border-b border-gray-100 py-3'>
        <i className='ri-map-pin-fill text-xl text-red-500 mt-1'></i>
        <div className='min-w-0 flex-1'>
          <h4 className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
            Drop Location
          </h4>
          <p className='text-sm font-bold text-gray-900 mt-0.5 truncate'>
            {props.ride_info?.droploc || "Destination address"}
          </p>
        </div>
      </div>

      {/* Pickup Location */}
      <div className='flex items-start gap-4 border-b border-gray-100 py-3'>
        <i className='ri-map-pin-user-fill text-xl text-green-600 mt-1'></i>
        <div className='min-w-0 flex-1'>
          <h4 className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
            Pickup Location
          </h4>
          <p className='text-sm text-gray-600 mt-0.5 truncate'>
            {props.ride_info?.pickuploc || "Pickup address"}
          </p>
        </div>
      </div>

      {/* Total Fare */}
      <div className='mt-4 flex items-center justify-between rounded-xl bg-gray-50 p-4'>
        <div className='flex items-center gap-2'>
          <i className='ri-wallet-3-fill text-xl text-gray-700'></i>
          <span className='text-sm font-semibold text-gray-700'>Total Fare</span>
        </div>
        <h3 className='text-xl font-bold text-gray-900'>
          ₹{props.ride_info?.fare || "0"}
        </h3>
      </div>

      {/* Finish Ride Button */}
      <button
        type='button'
        onClick={()=>{
          ride_completion()
        }}
        className='mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-red-700 active:scale-95'
      >
        <i className='ri-flag-2-fill text-lg'></i>
        Finish Ride
      </button>

    </div>
  )
}

export default Captain_Confirmed

