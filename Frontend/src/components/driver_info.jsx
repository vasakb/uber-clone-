
import React from 'react'
import 'remixicon/fonts/remixicon.css'

function DriverInfo(props) {
  /* props={
    setdriverpannelOpen=false
  } */
  return (
    <div className="w-full  bg-gray-100 {border-2 border-green-600} p-[12px]">

      {/* Close Icon */}
      <div className="flex justify-center mb-3">
        <i
          className="ri-arrow-down-wide-line text-[23px] cursor-pointer"
          onClick={()=>{
            props.setdriverpannelOpen(false);
          }}
        />
      </div>

      <div className="w-full max-w-[360px] bg-white shadow-md rounded-xl">

        {/* Driver and Vehicle Details */}
        <div className="flex justify-between items-center p-4">

          <div className="flex items-center gap-3">

            <div className="w-[65px] h-[65px] rounded-full bg-gray-200 flex items-center justify-center">
              <i className="ri-user-fill text-4xl text-gray-500"></i>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-gray-900">
                Driver Name
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Your driver
              </p>
            </div>

          </div>

          {/* Vehicle Details */}
          <div className="text-right">

            <i className="ri-car-fill text-4xl text-gray-700"></i>

            <h2 className="text-lg font-bold text-gray-900">
              KA15AK00-0
            </h2>

            <p className="text-xs text-gray-500">
              White Suzuki S-Presso LXI
            </p>

            <p className="text-sm font-semibold text-gray-700 mt-1">
              <i className="ri-star-fill text-yellow-500"></i> 4.9
            </p>

          </div>

        </div>

        {/* Message Button */}
        <div className="px-4 py-4">

          <button className="bg-gray-100 rounded-full px-5 py-3 flex items-center gap-2 text-gray-600 font-semibold text-sm">
            Send a message...
            <i className="ri-send-plane-fill"></i>
          </button>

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
                Pickup Location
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
                Drop Location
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
