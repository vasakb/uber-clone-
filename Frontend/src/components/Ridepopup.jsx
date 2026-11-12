import React from 'react'

const Ride_popup = (props) => {
  
  /* props={
    setride_popup_open=false
    setride_details_open=false
  } */
  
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
      <div className='mt-4 flex items-center gap-5'>

        <div>
          <h2 className='text-lg font-bold text-gray-800'>
            UberGo
          </h2>

          <p className='text-sm text-gray-500'>
            Affordable, comfortable rides
          </p>

          <p className='mt-1 text-xs text-gray-400'>
            4 Seats
          </p>
        </div>

      </div>

      {/* Pickup Location */}
      <div className='mt-5 flex items-center gap-4 border-b border-gray-200 py-3'>
        <i className='ri-map-pin-user-fill text-xl text-green-600'></i>

        <div>
          <h4 className='text-sm font-semibold text-gray-800'>
            Pickup Location
          </h4>

          <p className='text-sm text-gray-500'>
            loc---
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
            loc---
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
          ₹193.20
        </h2>
      </div>

      {/* Confirm Button */}
      <button 
        onClick={()=>{

          //ride-popup should go down and ride_details pannel should come up
          props.setride_popup_open(false);
          props.setride_details_open(true);

        }}
        className='mt-5 w-full rounded-xl bg-green-600 py-3.5 text-base font-semibold text-white'>
        View More
      </button>

    </div>
  )
}

export default Ride_popup
