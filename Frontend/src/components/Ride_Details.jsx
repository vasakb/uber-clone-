
import React, { useState } from 'react'
import axios from 'axios'

const Ride_Details = (props) => {

  /* 
    setride_details_open={setride_details_open}
    setcaptain_confirmed_open={setcaptain_confirmed_open}
    ride_info={ride_info}

  */

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  async function startRide(){
    try{
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/start_ride`,
        {
          rideId: props.ride_info?._id
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      /* response = {
        ---
        ---
        data:{
          modified_ride object
        }
      } */

    }
    catch(err){
      console.log("Error updating ride status:", err.message);
    }
  }
  
  return (
    <div className='w-full rounded-t-3xl bg-white px-5 py-5 shadow-2xl'>

      {/* Heading */}
      <div className='flex items-center justify-between'>
        <h2 className='text-xl font-bold text-gray-800'>
          Ride Details
        </h2>

        <i
          onClick={()=>{
            props.setride_details_open(false);
          }}
          className='ri-close-line cursor-pointer text-2xl text-gray-500'
        ></i>
      </div>

      {/* Passenger Details */}
      <div className='mt-5 flex items-center justify-between rounded-xl bg-gray-100 p-3'>

        <div className='flex items-center gap-3'>
          <div className='flex h-12 w-12 items-center justify-center rounded-full bg-gray-300'>
            <i className='ri-user-fill text-2xl text-gray-600'></i>
          </div>

          <div>
            <h3 className='font-bold text-gray-800'>
              Passenger Name
            </h3>

            <p className='text-xs text-gray-500'>
              Regular Customer
            </p>
          </div>
        </div>

        <div className='text-right'>
          <h3 className='font-bold text-gray-800'>
            4.8
            <i className='ri-star-fill ml-1 text-yellow-500'></i>
          </h3>

          <p className='text-xs text-gray-500'>
            Rating
          </p>
        </div>

      </div>

      {/* Ride Information */}
      <div className='mt-4 flex justify-between rounded-xl border border-gray-200 p-3'>

        <div className='text-center'>
          <i className='ri-route-line text-xl text-gray-600'></i>
          <h3 className='mt-1 font-bold text-gray-800'>12.5 KM</h3>
          <p className='text-xs text-gray-500'>Distance</p>
        </div>

        <div className='text-center'>
          <i className='ri-time-line text-xl text-gray-600'></i>
          <h3 className='mt-1 font-bold text-gray-800'>25 Min</h3>
          <p className='text-xs text-gray-500'>Duration</p>
        </div>

        <div className='text-center'>
          <i className='ri-user-line text-xl text-gray-600'></i>
          <h3 className='mt-1 font-bold text-gray-800'>1</h3>
          <p className='text-xs text-gray-500'>Passenger</p>
        </div>

      </div>

      {/* Pickup Location */}
      <div className='mt-5 flex gap-4 border-b border-gray-200 py-3'>

        <i className='ri-map-pin-user-fill text-xl text-green-600'></i>

        <div>
          <h4 className='text-sm font-bold text-gray-800'>
            Pickup Location
          </h4>

          <p className='mt-1 text-sm text-gray-500'>
            {props.ride_info?.pickuploc || "Pickup location address goes here"}
          </p>
        </div>

      </div>

      {/* Drop Location */}
      <div className='flex gap-4 border-b border-gray-200 py-3'>

        <i className='ri-map-pin-fill text-xl text-red-500'></i>

        <div>
          <h4 className='text-sm font-bold text-gray-800'>
            Drop Location
          </h4>

          <p className='mt-1 text-sm text-gray-500'>
            {props.ride_info?.droploc || "Drop location address goes here"}
          </p>
        </div>

      </div>

      {/* Vehicle and Payment */}
      <div className='flex items-center justify-between border-b border-gray-200 py-3'>

        <div className='flex items-center gap-3'>
          <img 
            src={
              props.ride_info?.vehicle_type === 'motorcycle'
                ? "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_orange_312x208_pixels_Mobile.png"
                : props.ride_info?.vehicle_type === 'auto'
                ? "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png"
                : "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/UberX.png"
            }
            alt="Vehicle"
            className="h-10 w-16 object-contain"
          />

          <div>
            <h4 className='text-sm font-bold text-gray-800 capitalize'>
              {props.ride_info?.vehicle_type || "UberGo"}
            </h4>
            <p className='text-xs text-gray-500'>Fare: ₹{props.ride_info?.fare || "0"}</p>
          </div>
        </div>

        <div className='text-right'>
          <h4 className='text-sm font-bold text-gray-800'>
            Cash
          </h4>
          <p className='text-xs text-gray-500'>Payment Method</p>
        </div>

      </div>

      {/* OTP Input */}
      <div className='mt-4'>
        <input 
          type="text" 
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter otp..." 
          className='w-full rounded-xl bg-gray-100 px-4 py-3 text-center text-lg font-bold tracking-widest text-gray-900 outline-none focus:ring-2 focus:ring-green-500'
        />
      </div>

      {/* Action Buttons */}
      <div className='mt-5 flex gap-3'>

        <button
          onClick={()=>{
            props.setride_details_open(false);
          }}
          className='w-1/2 rounded-xl bg-gray-200 py-3 font-semibold text-gray-700'
        >
          Ignore
        </button>

        <button
          onClick={()=>{
            props.setride_details_open(false)
            props.setcaptain_confirmed_open(true)
            startRide();
          }}
          disabled={loading}
          className='w-1/2 block rounded-xl text-center bg-green-600 py-3 font-semibold text-white hover:bg-green-700 transition-colors disabled:opacity-50'
        >
          {loading ? "Confirming..." : "Confirm Ride"}
        </button>

      </div>

    </div>
  )
}

export default Ride_Details
