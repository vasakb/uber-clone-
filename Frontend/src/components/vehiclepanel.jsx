
import React from "react";
import uber_car from '../assets/uber_car.png';
import uber_moto from '../assets/uber_moto.jpg';
import uber_auto from '../assets/uber_auto.jpg';

function VehiclePanel(props) {
    
   /* props={
        fare={
          auto:"----",
          motorcycle:"----",
          car:"----"
        }
        setvehiclepanelopen:false
        setConfirmRideOpen:false
   }*/

  const vehicles = [
    {
      name: "UberGo",
      type: "car",
      passengers: 4,
      time: "2 mins away",
      description: "Affordable, compact rides",
      price: props.fare?.car,
      image: uber_car
    },
    {
      name: "Moto",
      type: "motorcycle",
      passengers: 1,
      time: "3 mins away",
      description: "Affordable motorcycle rides",
      price: props.fare?.motorcycle,
      image: uber_moto
    },
    {
      name: "UberAuto",
      type: "auto",
      passengers: 3,
      time: "3 mins away",
      description: "Affordable Auto rides",
      price: props.fare?.auto,
      image: uber_auto
    },
  ];

  return (
    <div className="w-full bg-white px-4 py-4">

    <div className='w-full flex flex-row justify-between h-fit {/*border-2 border-red-800*/} p-[10px]'>
        <h1 className="text-xl font-bold text-gray-900 mb-4">
            Choose a Vehicle
        </h1>

        <i 
            className="ri-arrow-down-wide-line text-[17px]"
            onClick={()=>{
              props.setvehiclepanelopen(false);
            }}
        />
    </div>
      

      <div className="flex flex-col gap-2">

        {vehicles.map((vehicle, index) => (

          <div
            key={index}
            className="w-full h-[105px] flex items-center
            border border-gray-200 rounded-xl px-3 py-2
            shadow-sm hover:shadow-md transition-all cursor-pointer"
            onClick={()=>{
              if (props.setvehicle_type) {
                props.setvehicle_type(vehicle.type);
              }
              props.setvehiclepanelopen(false);
              props.setConfirmRideOpen(true);
            }}
          >

            {/* Image Placeholder */}
            <div className="w-20 h-20 shrink-0 flex items-center justify-center p-1">
              <img src={vehicle.image} alt={vehicle.name} className="h-full w-full object-contain" />
            </div>

            {/* Vehicle Details */}
            <div className="flex-1 min-w-0 ml-2">

              <div className="flex items-center gap-2">

                <h2 className="text-base font-bold text-gray-900">
                  {vehicle.name}
                </h2>

                <span className="text-xs font-medium text-gray-700">
                  <i className="ri-user-fill"></i> {vehicle.passengers}
                </span>

              </div>

              <p className="text-sm font-semibold text-gray-800 mt-1">
                {vehicle.time}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {vehicle.description}
              </p>

            </div>

            {/* Price */}
            <div className="ml-2 shrink-0">

              <h2 className="text-base font-bold text-gray-900">
                {vehicle.price ? `₹${vehicle.price}` : ""}
              </h2>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default VehiclePanel;
