
import React from 'react'
import { Link } from 'react-router-dom';

const Ride_Details = (props) => {
  /* props={
    setride_details_open=false
  } */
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
            Pickup location address goes here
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
            Drop location address goes here
          </p>
        </div>

      </div>

      {/* Vehicle and Payment */}
      <div className='flex items-center justify-between border-b border-gray-200 py-3'>

        <div className='flex items-center gap-3'>
          <i className='ri-car-fill text-xl text-gray-600'></i>

          <div>
            <h4 className='text-sm font-bold text-gray-800'>
              UberGo
            </h4>
            <p className='text-xs text-gray-500'>4 Seats</p>
          </div>
        </div>

        <div className='text-right'>
          <h4 className='text-sm font-bold text-gray-800'>
            Cash
          </h4>
          <p className='text-xs text-gray-500'>Payment Method</p>
        </div>

      </div>

      {/* Fare */}
      <div className='mt-4 flex items-center justify-between'>
        <h3 className='font-semibold text-gray-700'>
          Total Earnings
        </h3>

        <h2 className='text-2xl font-bold text-gray-900'>
          ₹193.20
        </h2>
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

        <Link
          to={"/finish_ride"}
          className='w-1/2 block rounded-xl text-center bg-green-600 py-3 font-semibold text-white'
        >
          Confirm Ride
        </Link>

      </div>

    </div>
  )
}

export default Ride_Details
