
import React from 'react'
import 'remixicon/fonts/remixicon.css'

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

            <div className="truncate">
              <h2 className="text-base font-bold text-gray-900 capitalize truncate">
                {props.status_updated_ride?.captain?.fullname?.firstname 
                  ? `${props.status_updated_ride.captain.fullname.firstname} ${props.status_updated_ride.captain.fullname.lastname || ''}`.trim()
                  : "Your Driver"}
              </h2>

              <p className="text-xs text-gray-500 mt-0.5">
                Your driver
              </p>

              <span className="inline-block mt-1 text-xs font-bold bg-gray-200 text-gray-800 px-2 py-0.5 rounded tracking-wider">
                OTP: {props.status_updated_ride?.otp}
              </span>
            </div>

          </div>

          {/* Vehicle Details */}
          <div className="text-right shrink-0 pl-3 flex flex-col items-end">

            <img 
              src={
                props.status_updated_ride?.captain?.vehicleType === 'motorcycle'
                  ? "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_orange_312x208_pixels_Mobile.png"
                  : props.status_updated_ride?.captain?.vehicleType === 'auto'
                  ? "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png"
                  : "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/UberX.png"
              }
              alt="Vehicle"
              className="h-10 w-16 object-contain mb-1"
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
