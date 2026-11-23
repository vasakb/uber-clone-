import React from 'react'
import 'remixicon/fonts/remixicon.css'

const Ride_Started = (props) => {
  const captain = props.modified_ride?.captain;
  const ride = props.modified_ride;

  const driverName = captain?.fullname?.firstname
    ? `${captain.fullname.firstname} ${captain.fullname.lastname || ''}`.trim()
    : "Your Driver";

  const vehicleInfo = `${captain?.vehicle_color || ''} ${captain?.vehicleType || 'Car'}`.trim() || "Vehicle";
  const plateNum = captain?.plate_num || "KA 15 AK 0000";
  const destination = ride?.droploc || "Destination address goes here";
  const fare = ride?.fare || "0";

  

  return (
    <div className='w-full rounded-t-3xl bg-white px-5 pt-3 pb-6 shadow-2xl'>

      {/* Down Arrow / Close */}
      <div className='flex justify-center mb-2'>
        <i 
          className='ri-arrow-down-wide-line text-[23px] text-gray-500 cursor-pointer'
          onClick={() => {
            if (props.setride_started_open) {
              props.setride_started_open(false);
            }
          }}
        />
      </div>

      {/* Ride in Progress Header */}
      <div className='flex items-center justify-between border-b border-gray-100 pb-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-100'>
            <i className='ri-car-fill text-2xl text-blue-600 animate-pulse'></i>
          </div>
          <div>
            <h2 className='text-lg font-bold text-gray-900'>On the way!</h2>
            <p className='text-xs text-gray-500'>Enjoy your journey</p>
          </div>
        </div>

        <span className='rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700'>
          In Transit
        </span>
      </div>

      {/* Driver & Vehicle Details */}
      <div className='mt-4 flex items-center justify-between rounded-xl bg-gray-50 p-4'>
        <div className='flex items-center gap-3 min-w-0'>
          <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-200'>
            <i className='ri-user-fill text-2xl text-gray-600'></i>
          </div>
          <div className='truncate'>
            <h3 className='text-sm font-bold text-gray-900 capitalize truncate'>
              {driverName}
            </h3>
            <p className='text-xs text-gray-500 capitalize'>
              {vehicleInfo}
            </p>
          </div>
        </div>

        <div className='text-right shrink-0 pl-2 flex flex-col items-end'>
          <img 
            src={
              captain?.vehicleType === 'motorcycle'
                ? "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_orange_312x208_pixels_Mobile.png"
                : captain?.vehicleType === 'auto'
                ? "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png"
                : "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/UberX.png"
            }
            alt="Vehicle"
            className="h-9 w-16 object-contain mb-1"
          />
          <h4 className='text-sm font-bold text-gray-900 uppercase tracking-wider'>
            {plateNum}
          </h4>
          <p className='text-xs font-semibold text-yellow-600 mt-0.5'>
            <i className='ri-star-fill text-yellow-500 mr-1'></i>4.9
          </p>
        </div>
      </div>

      {/* Drop Location */}
      <div className='mt-4 flex items-start gap-4 border-b border-gray-100 py-3'>
        <i className='ri-map-pin-fill text-xl text-red-500 mt-1'></i>
        <div className='min-w-0 flex-1'>
          <h4 className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
            Destination
          </h4>
          <p className='text-sm font-bold text-gray-900 mt-0.5 truncate'>
            {destination}
          </p>
        </div>
      </div>

      {/* Fare Information */}
      <div className='flex items-center justify-between border-b border-gray-100 py-3'>
        <div className='flex items-center gap-2'>
          <i className='ri-wallet-3-fill text-xl text-gray-600'></i>
          <span className='text-sm text-gray-600'>Fare to pay</span>
        </div>
        <h4 className='text-lg font-bold text-gray-900'>
          ₹{fare}
        </h4>
      </div>

      {/* Action Buttons (Safety & Share) */}
      <div className='mt-4 grid grid-cols-2 gap-3'>
        <button className='flex items-center justify-center gap-2 rounded-xl bg-gray-100 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors'>
          <i className='ri-shield-check-line text-lg text-blue-600'></i>
          Safety
        </button>
        <button className='flex items-center justify-center gap-2 rounded-xl bg-gray-100 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors'>
          <i className='ri-share-line text-lg text-blue-600'></i>
          Share Trip
        </button>
      </div>

    </div>
  )
}

export default Ride_Started
