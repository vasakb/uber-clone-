
import React from "react";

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
      image: "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/UberX.png"
    },
    {
      name: "Moto",
      type: "motorcycle",
      passengers: 1,
      time: "3 mins away",
      description: "Affordable motorcycle rides",
      price: props.fare?.motorcycle,
      image: "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_orange_312x208_pixels_Mobile.png"
    },
    {
      name: "UberAuto",
      type: "auto",
      passengers: 3,
      time: "3 mins away",
      description: "Affordable Auto rides",
      price: props.fare?.auto,
      image: "https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png"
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
