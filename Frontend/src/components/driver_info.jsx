
import React from 'react'
import 'remixicon/fonts/remixicon.css'
import uber_car from '../assets/uber_car.png'
import uber_moto from '../assets/uber_moto.jpg'
import uber_auto from '../assets/uber_auto.jpg'

function DriverInfo(props) {
  /* props={

    setdriverpannelOpen=false
    status_updated_ride= {

      __id:"---" ride id,
      pickuploc:"---",
      droploc:"----",
      otp:"----" 
      userid:{
        users-doc (user who booked a ride)
      },
      captain:{
        {
          captain who accepted the ride hos document
        }
      },
      status:"accepted"
    }
  } */

  return (
    <div className="w-full bg-white rounded-t-3xl shadow-2xl px-5 pt-3 pb-6">

      {/* Close Icon */}
      <div className="flex justify-center mb-3">
        <i
          className="ri-arrow-down-wide-line text-[23px] cursor-pointer"
          onClick={() => {
            props.setdriverpannelOpen(false);
          }}
        />
      </div>

      <div className="w-full bg-white">

        {/* Driver and Vehicle Details */}
        <div className="flex justify-between items-center p-4">

          <div className="flex items-center gap-3 min-w-0">

            <div className="w-[55px] h-[55px] shrink-0 rounded-full bg-gray-200 flex items-center justify-center">
              <i className="ri-user-fill text-3xl text-gray-500"></i>
            </div>

            <div className="min-w-0">
              <h2 className="text-base font-bold text-gray-900 capitalize truncate">
                {props.status_updated_ride?.captain?.fullname?.firstname 
                  ? `${props.status_updated_ride.captain.fullname.firstname} ${props.status_updated_ride.captain.fullname.lastname || ''}`.trim()
                  : "Your Driver"}
              </h2>

              <p className="text-xs text-gray-500 mt-0.5">
                Your driver
              </p>

              <span className="inline-block mt-1 text-xs font-bold bg-gray-200 text-gray-800 px-2.5 py-0.5 rounded tracking-wide font-mono whitespace-nowrap">
                OTP: {props.status_updated_ride?.otp}
              </span>
            </div>

          </div>

          {/* Vehicle Details */}
          <div className="text-right shrink-0 pl-3 flex flex-col items-end">

            <img 
              src={
                props.status_updated_ride?.captain?.vehicleType === 'motorcycle'
                  ? uber_moto
                  : props.status_updated_ride?.captain?.vehicleType === 'auto'
                  ? uber_auto
                  : uber_car
              }
              alt="Vehicle"
              className="h-10 w-16 object-contain mb-1 rounded"
            />

            <h2 className="text-base sm:text-lg font-bold text-gray-900 tracking-wider whitespace-nowrap uppercase">
              {props.status_updated_ride?.captain?.plate_num}
            </h2>

            <p className="text-xs text-gray-500 capitalize whitespace-nowrap">
              {props.status_updated_ride?.captain?.vehicle_color} {props.status_updated_ride?.captain?.vehicleType}
            </p>

            <p className="text-xs font-semibold text-gray-700 mt-0.5">
              <i className="ri-star-fill text-yellow-500"></i> 4.9
            </p>

          </div>

        </div>

        {/* OTP Highlight Banner */}
        {props.status_updated_ride?.otp && (
          <div className="mx-4 mb-1 flex items-center justify-between rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 shadow-sm">
            <div className="flex items-center gap-2.5">
              <i className="ri-key-2-fill text-amber-600 text-lg"></i>
              <div>
                <p className="text-xs font-bold text-amber-900 uppercase tracking-wide">Ride PIN / OTP</p>
                <p className="text-[11px] text-amber-700">Share with captain to start ride</p>
              </div>
            </div>
            <span className="text-xl font-black tracking-widest text-gray-900 bg-white px-3 py-1 rounded-lg border border-amber-300 font-mono shadow-inner">
              {props.status_updated_ride.otp}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-3 py-5 border-b border-gray-200">

          <button className="flex flex-col items-center gap-2">
            <div className="w-[55px] h-[55px] rounded-full bg-gray-100 flex items-center justify-center">
              <i className="ri-shield-check-line text-2xl text-blue-600"></i>
            </div>
            <span className="text-sm font-semibold">Safety</span>
          </button>

          <button className="flex flex-col items-center gap-2">
            <div className="w-[55px] h-[55px] rounded-full bg-gray-100 flex items-center justify-center">
              <i className="ri-broadcast-line text-2xl text-blue-600"></i>
            </div>
            <span className="text-sm font-semibold">Share my trip</span>
          </button>

          <button className="flex flex-col items-center gap-2">
            <div className="w-[55px] h-[55px] rounded-full bg-gray-100 flex items-center justify-center">
              <i className="ri-phone-fill text-2xl text-blue-600"></i>
            </div>
            <span className="text-sm font-semibold">Call driver</span>
          </button>

        </div>

        {/* Pickup and Drop Locations */}
        <div className="p-5 flex flex-col gap-5">

          {/* Pickup Location */}
          <div className="flex items-start gap-4">

            <i className="ri-map-pin-user-fill text-xl text-green-600 mt-1"></i>

            <div>
              <h2 className="text-sm font-bold text-gray-900">
                Pickup Location : {props.status_updated_ride?.pickuploc}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Your pickup address
              </p>
            </div>

          </div>

          {/* Drop Location */}
          <div className="flex items-start gap-4">

            <i className="ri-map-pin-fill text-xl text-red-500 mt-1"></i>

            <div>
              <h2 className="text-sm font-bold text-gray-900">
                Drop Location : {props.status_updated_ride?.droploc}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Your destination address
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default DriverInfo
