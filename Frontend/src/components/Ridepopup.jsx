import React, { useContext } from 'react'
import axios from 'axios'
import { CaptainDataContext } from '../CaptainContext'
import uber_car from '../assets/uber_car.png'
import uber_moto from '../assets/uber_moto.jpg'
import uber_auto from '../assets/uber_auto.jpg'

const Ride_popup = (props) => {

  const {Captain , setCaptain} = useContext(CaptainDataContext);
  
  const vehicleType = props.ride_info?.vehicle_type || 'car';
  const vehicleImage = vehicleType === 'motorcycle'
    ? uber_moto
    : vehicleType === 'auto'
    ? uber_auto
    : uber_car;
  
  /* props={
    setride_popup_open=false
    setride_details_open=false
    ride_info:{
      userid:"---",
      pickloc:"---",
      droploc:"----",
      fare:"---"
    },
    setride_info:{}
  } */

  const update_ride_status = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/update_status`,
        {
          rideId: props.ride_info?._id,
          captainId:Captain._id
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      console.log("Ride status updated:", response.data);

      props.setride_info(response.data); //basically setride_info( status_updated_ride  )
      
      return response.data;
    
    } catch (err) {
      console.log("Error updating ride status:", err.message);
    }
  };
  
  return (
    <div className='bottom-0 left-0 z-50 w-full rounded-t-3xl {border-2 border-blue-700} bg-white px-5 py-5 shadow-2xl'>

      {/* Heading */}
      <div className='flex items-center justify-between'>
        <h2 className='text-xl font-bold text-gray-800'>
          New Ride Available !!
        </h2>

        <i
          className='ri-close-line text-2xl text-gray-500'
          onClick={()=>{
            props.setride_popup_open(false);
          }}
        ></i>
      </div>

      {/* Vehicle Image and Details */}
      <div className='mt-4 flex items-center justify-between rounded-xl bg-gray-50 p-3'>

        <div className='flex items-center gap-3'>
          <img 
            src={vehicleImage} 
            alt="Vehicle" 
            className='h-12 w-16 object-contain rounded'
          />
          <div>
            <h2 className='text-base font-bold text-gray-800 capitalize'>
              {vehicleType === 'motorcycle' ? 'Moto' : vehicleType === 'auto' ? 'UberAuto' : 'UberGo'}
            </h2>

            <p className='text-xs text-gray-500'>
              {vehicleType === 'motorcycle' ? 'Affordable, motorcycle ride' : vehicleType === 'auto' ? 'Affordable, auto ride' : 'Affordable, comfortable rides'}
            </p>

            <p className='mt-1 text-xs font-semibold text-gray-600'>
              {vehicleType === 'motorcycle' ? '1 Seat' : vehicleType === 'auto' ? '3 Seats' : '4 Seats'}
            </p>
          </div>
        </div>

        {props.ride_info?.userid?.fullname?.firstname && (
          <div className='text-right'>
            <h4 className='text-sm font-bold text-gray-800 capitalize'>
              {props.ride_info.userid.fullname.firstname} {props.ride_info.userid.fullname.lastname || ''}
            </h4>
            <p className='text-xs text-gray-500'>Passenger</p>
          </div>
        )}

      </div>

      {/* Pickup Location */}
      <div className='mt-4 flex items-center gap-4 border-b border-gray-200 py-3'>
        <i className='ri-map-pin-user-fill text-xl text-green-600'></i>

        <div>
          <h4 className='text-sm font-semibold text-gray-800'>
            Pickup Location
          </h4>

          <p className='text-sm text-gray-500'>
            {props.ride_info?.pickuploc || "Pickup location address goes here"}
          </p>
        </div>
      </div>

      {/* Drop Location */}
      <div className='flex items-center gap-4 border-b border-gray-200 py-3'>
        <i className='ri-map-pin-fill text-xl text-red-500'></i>

        <div>
          <h4 className='text-sm font-semibold text-gray-800'>
            Drop Location
          </h4>

          <p className='text-sm text-gray-500'>
            {props.ride_info?.droploc || "Drop location address goes here"}
          </p>
        </div>
      </div>

      {/* Payment Method */}
      <div className='flex items-center gap-4 border-b border-gray-200 py-3'>
        <i className='ri-wallet-3-fill text-xl text-gray-700'></i>

        <div>
          <h4 className='text-sm font-semibold text-gray-800'>
            Payment Method
          </h4>

          <p className='text-sm text-gray-500'>
            Cash
          </p>
        </div>
      </div>

      {/* Total Fare */}
      <div className='mt-4 flex items-center justify-between'>
        <h3 className='text-base font-semibold text-gray-700'>
          Total Fare
        </h3>

        <h2 className='text-xl font-bold text-gray-900'>
          ₹{props.ride_info?.fare || 0}
        </h2>
      </div>

      {/* Confirm Button */}
      <button 
        onClick={()=>{

          //ride-popup should go down and ride_details pannel should come up
          props.setride_popup_open(false);
          props.setride_details_open(true);
          update_ride_status()
        }}
        className='mt-5 w-full rounded-xl bg-green-600 py-3.5 text-base font-semibold text-white'>
        Accept
      </button>

    </div>
  )
}

export default Ride_popup
