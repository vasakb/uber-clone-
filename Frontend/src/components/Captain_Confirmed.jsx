import axios from 'axios';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css'
import uber_car from '../assets/uber_car.png'
import uber_moto from '../assets/uber_moto.jpg'
import uber_auto from '../assets/uber_auto.jpg'

const Captain_Confirmed = (props) => {
  /* props={
    ride_info: {},
    setcaptain_confirmed_open: () => {},
    setride_info: () => {}
  } */

  const navigate = useNavigate();

  const passengerName = props.ride_info?.userid?.fullname?.firstname
    ? `${props.ride_info.userid.fullname.firstname} ${props.ride_info.userid.fullname.lastname || ''}`.trim()
    : "Passenger";

  const vehicleType = props.ride_info?.vehicle_type || 'car';
  const vehicleImage = vehicleType === 'motorcycle'
    ? uber_moto
    : vehicleType === 'auto'
    ? uber_auto
    : uber_car;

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

      console.log("ride completed sucessfully !! ", response.data);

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
      <div className='flex items-center justify-between border-b border-gray-100 pb-3'>
        <div className='flex items-center gap-3'>
          <div className='flex h-11 w-11 items-center justify-center rounded-full bg-green-100'>
            <i className='ri-navigation-fill text-xl text-green-600 animate-pulse'></i>
          </div>
          <div>
            <h2 className='text-base font-bold text-gray-900'>Trip in Progress</h2>
            <p className='text-xs text-gray-500'>Heading to destination</p>
          </div>
        </div>

        <div className='text-right'>
          <span className='inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700'>
            Ongoing
          </span>
        </div>
      </div>

      {/* Passenger & Vehicle Info */}
      <div className='mt-3 flex items-center justify-between rounded-xl bg-gray-50 p-3'>
        <div className='flex items-center gap-3 min-w-0'>
          <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-200'>
            <i className='ri-user-fill text-xl text-gray-600'></i>
          </div>
          <div className='truncate'>
            <h3 className='text-sm font-bold text-gray-900 capitalize truncate'>
              {passengerName}
            </h3>
            <p className='text-xs text-gray-500'>
              <i className='ri-star-fill text-yellow-500 mr-0.5'></i>4.8 Rating
            </p>
          </div>
        </div>

        <div className='flex items-center gap-2 shrink-0 pl-2'>
          <img 
            src={vehicleImage} 
            alt="Vehicle" 
            className='h-9 w-14 object-contain rounded'
          />
          <span className='text-xs font-bold text-gray-700 uppercase'>
            {vehicleType}
          </span>
        </div>
      </div>

      {/* Destination Location */}
      <div className='mt-3 flex items-start gap-3 border-b border-gray-100 py-2.5'>
        <i className='ri-map-pin-fill text-lg text-red-500 mt-0.5'></i>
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
      <div className='flex items-start gap-3 border-b border-gray-100 py-2.5'>
        <i className='ri-map-pin-user-fill text-lg text-green-600 mt-0.5'></i>
        <div className='min-w-0 flex-1'>
          <h4 className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
            Pickup Location
          </h4>
          <p className='text-sm text-gray-600 mt-0.5 truncate'>
            {props.ride_info?.pickuploc || "Pickup address"}
          </p>
        </div>
      </div>

      {/* Total Fare & Distance */}
      <div className='mt-3 flex items-center justify-between rounded-xl bg-gray-50 p-3'>
        <div className='flex items-center gap-2'>
          <i className='ri-wallet-3-fill text-lg text-gray-700'></i>
          <span className='text-sm font-semibold text-gray-700'>Total Fare</span>
          {props.ride_info?.distance ? (
            <span className='text-xs text-gray-500'>({props.ride_info.distance} KM)</span>
          ) : null}
        </div>
        <h3 className='text-lg font-bold text-gray-900'>
          ₹{props.ride_info?.fare || "0"}
        </h3>
      </div>

      {/* Finish Ride Button */}
      <button
        type='button'
        onClick={()=>{
          ride_completion()
        }}
        className='mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-red-700 active:scale-95'
      >
        <i className='ri-flag-2-fill text-lg'></i>
        Finish Ride
      </button>

    </div>
  )
}

export default Captain_Confirmed

