
import React from "react";

function BookRide_pannel(props) {

  /* props={

    pickuploc="---",
    droploc="-----",
    setConfirmRideOpen=false;
    setdriverpannelOpen=false

    } */
  return (
    <div className="w-full bg-white px-5 pt-3 pb-5 rounded-t-2xl">

      {/* Close Icon */}
      <div className="flex justify-center mb-3">
        <i
          className="ri-arrow-down-wide-line text-[23px] cursor-pointer"
          onClick={() => {
            props.setConfirmRideOpen(false);
          }}
        />
      </div>

      {/* Heading */}
      <h1 className="text-xl font-bold text-gray-900 text-center mb-3">
        Book Your Ride
      </h1>

      {/* Vehicle Image */}
      <div className="w-full h-[125px] flex justify-center items-center mb-2">

        <img
          src=""
          className="h-full w-auto object-contain"
          alt="Vehicle"
        />

      </div>

      {/* Vehicle Details */}
      <div className="text-center mb-4">
        <h2 className="text-lg font-bold text-gray-900">
          UberGo
        </h2>

        <p className="text-xs text-gray-500 mt-1">
          Affordable, comfortable rides
        </p>
      </div>

      {/* Ride Information */}
      <div className="flex flex-col gap-3">

        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Pickup Location  
            </h3>
            <p className="text-xs font-bold text-gray-800 mt-1">
              {props.pickuploc}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Drop Location
            </h3>
            <p className="text-xs font-bold text-gray-800 mt-1">
              {props.droploc}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              Payment Method
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Cash
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-800">
            Total Fare
          </h3>

          <h2 className="text-lg font-bold text-gray-900">
            ₹193.20
          </h2>
        </div>

      </div>

      {/* Confirm Button */}
      <button 
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg mt-4"
        onClick={()=>{
          //confirmride pannel should go down and driverinfo pannel should come up 
          props.setConfirmRideOpen(false);
          props.setdriverpannelOpen(true);
        }}
      >
        Book this Ride 
      </button>

    </div>
  );
}

export default BookRide_pannel;
