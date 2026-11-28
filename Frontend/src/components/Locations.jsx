
import React, { useState } from 'react'

const Locations = (props) => {

  /* props={
    setActiveInput:""
    suggestions: suggesrions array 
    pickuploc:"something...",
    droploc:"something..."
    setvehiclepannelopen:false,
    setlocationpanelOpen:false
    pickuploc="----",
    setpickuploc="---",
    setdroploc="----"
  
    } */
  
  {/*const [locations_arr, setlocations_arr] = useState([
    "12th Main Road, Indiranagar",
    "24A Cross Road, HSR Layout",
    "23C Main Street, Koramangala",
    "5th Block, Jayanagar",
    "100 Feet Road, Indiranagar",
    "27th Main Road, HSR Layout",
    "CMH Road, Indiranagar",
    "80 Feet Road, Koramangala",
    "4th Cross, Malleshwaram"
  ])*/}

  const suggestions_array = props.suggestions;

  return (
    <div
      id="Locations_cont"
      className="flex w-full flex-col gap-1 bg-white p-2"
    >
      {suggestions_array.map((elem,index)=>{

        // Extract the address from the Photon object
        const address = [
          elem.properties.name,
          elem.properties.street,
          elem.properties.city,
          elem.properties.state,
          elem.properties.country
        ].filter(Boolean).join(", ");

        return (
          <div
            key={index}
            className="flex w-full shrink-0 items-center gap-4
              px-3 py-3 transition-colors hover:bg-gray-100"

            onClick={() => {

              if (props.ActiveInput === "pickup") {
                props.setpickuploc(address);
                props.setpickup_loc_chosen(true);
                props.setlocationpanelOpen(true);
                const lat = elem.geometry?.coordinates?.[1] ?? elem.properties?.lat;
                const lng = elem.geometry?.coordinates?.[0] ?? elem.properties?.lon;
                if (lat && lng && props.setpickupCoords) {
                  props.setpickupCoords({ lat: parseFloat(lat), lng: parseFloat(lng) });
                }
              }

              if (props.ActiveInput === "drop") {
                props.setdroploc(address);
                props.setdrop_loc_chosen(true);
                props.setlocationpanelOpen(true);
                const lat = elem.geometry?.coordinates?.[1] ?? elem.properties?.lat;
                const lng = elem.geometry?.coordinates?.[0] ?? elem.properties?.lon;
                if (lat && lng && props.setdropCoords) {
                  props.setdropCoords({ lat: parseFloat(lat), lng: parseFloat(lng) });
                }
              }
              
            }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100">
              <i className="ri-map-pin-line text-xl text-gray-700" />
            </div>

            <h2 className="text-sm font-medium text-gray-800">
              {address}
            </h2>

            <i className="ri-arrow-right-s-line ml-auto text-xl text-gray-400" />
          </div>
        )
      })}
    </div>
  )
}

export default Locations
