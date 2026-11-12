import React, { useRef, useState , useEffect} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock } from '@fortawesome/free-solid-svg-icons'
import 'remixicon/fonts/remixicon.css'
import Locations from '../components/Locations'
import VehiclePanel from '../components/vehiclepanel'
import BookRide_pannel from '../components/BookRide'
import DriverInfo from '../components/driver_info'
import axios from 'axios';


import gsap from 'gsap'
import {useGSAP} from '@gsap/react'

const maps = () => {
  
  const [ActiveInput, setActiveInput] = useState("");
  const [locationpanelOpen, setlocationpanelOpen] = useState(false);
  const [vehiclepanelopen, setvehiclepanelopen] = useState(false);
  const [BookRideOpen, setConfirmRideOpen] = useState(false);

  const [pickuploc, setpickuploc] = useState("");
  const [pickup_loc_chosen, setpickup_loc_chosen] = useState(false);
  const [drop_loc_chosen, setdrop_loc_chosen] = useState(false);
  const [fare, setfare] = useState({})

  const [droploc, setdroploc] = useState("");
  const [driverpannelOpen, setdriverpannelOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  

  const loc_panelRef=useRef(null);
  const vehic_panelRef=useRef(null);
  const confirmRide_pannel=useRef(null);
  const driver_info_pannel=useRef(null);

  //use effect for getting the suggestions from the backend 
  useEffect(() => {

  const address = ActiveInput === "pickup" ? pickuploc : droploc;

  if (!address || address.trim().length < 3) {
    setSuggestions([]);
    return;
  }

  let isMounted = true;

  const timer = setTimeout(async () => {
    try {

      console.log("Stored Token:", localStorage.getItem("token"));
      console.log("Active Input:", ActiveInput);
      console.log("Address:", address);

      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/maps/suggestions`,
        {
          params: {
            curr_address: address
          },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          withCredentials: true
        }
      );

      console.log(response.data);

      if (isMounted) {
        setSuggestions(response.data);
      }

    } catch (error) {
      console.log(error);
    }
  }, 300);

  return () => {
    isMounted = false;
    clearTimeout(timer);
  };

}, [pickuploc, droploc, ActiveInput]);

  const handleFindTrip = async () => {
    if (!pickuploc.trim()) {
      setErrorMessage("Pickup location is required");
      return;
    }
    if (!droploc.trim()) {
      setErrorMessage("Drop location is required");
      return;
    }
    setErrorMessage("");

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/rides/fare`,
        {
          params: {
            pickuploc: pickuploc,
            droploc: droploc,
            pickup: pickuploc,
            destination: droploc
          },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          withCredentials: true
        }
      );

      setfare(response.data);
      console.log("Fare details:", response.data);
      setlocationpanelOpen(false);
      setvehiclepanelopen(true);
    } catch (error) {
      console.log("Error fetching fare:", error);
    }
  };


  //animation for locations pannel
  useGSAP(()=>{
    if(locationpanelOpen){
      gsap.to(loc_panelRef.current,{
        height: "70vh",
        duration: 0.8,
        ease: 'power2.inOut'
      })   
    }
    else{
      gsap.to(loc_panelRef.current,{
        height: '0px',
        duration: 0.6,
        ease: 'power2.inOut'
      })
    }
  },[locationpanelOpen])

  //for vehicle pannel
  useGSAP(()=>{
    if(vehiclepanelopen==true){

      gsap.set(vehic_panelRef.current,{
        display:"block"
      })
      gsap.to(vehic_panelRef.current,{
        transform:'translateY(0)' //basically our vehicle pannel will come up !!
      })
    }
    else{

      gsap.to(vehic_panelRef.current,{
        transform:'translateY(100%)',
        duration:0.6,
        ease:"power2.inOut",

        onComplete:()=>{
          gsap.set(vehic_panelRef.current,{
            display:"none"
          })
        }
        //vehiclepannel will go down and it will get hidden ...
      })
      
    }
  },[vehiclepanelopen])

  //for confirm ride pannel
  useGSAP(()=>{
    
    if(BookRideOpen){

      //make it visible 
      gsap.set(confirmRide_pannel.current,{
        display:"block"
      })

      gsap.to(confirmRide_pannel.current,{
        transform:"translateY(0)",
        duration:0.8,
        ease:'power2.inOut',
      })
    }
    else{
      gsap.to(confirmRide_pannel.current,{
        transform:"translateY(100%)",
        duration:1.0,
        ease:"power2.inOut",

        //after going down 
        onComplete:()=>{
          gsap.set(confirmRide_pannel.current,{
            display:"none"
          })
        }
      })
      
    }

  },[BookRideOpen])

  //for driver pannel
  useGSAP(()=>{
    if(driverpannelOpen){

      //remove the hidden property and make the driver pannel visible
      gsap.set(driver_info_pannel.current,{
        display:"block"
      })

      gsap.to(driver_info_pannel.current,{
        transform:"translateY(0)",
        duration:0.9,
        ease:'power2.inOut',
      })
    }
    else{
      gsap.to(driver_info_pannel.current,{
        transform:'translateY(100%)',
        duration:0.9,
        ease:'power2.inOut',

         
        onComplete:()=>{
          gsap.to(driver_info_pannel.current,{
            display:"none"
          })
        }
      })
    }
  },[driverpannelOpen])

  return (
    <div id='parent' className='relative h-screen w-screen flex justify-end ' >
      
      <div className='absolute top-0 left-0 h-[70%] w-full ' >
          <img src="../src/assets/map_gif_img.gif" className=' h-full w-full object-cover ' alt="" />
      </div>
  
      <div id='main' className='flex flex-col absolute bottom-0 w-full {border-2 border-pink-500} bg-white p-[5px]'>

        <div id='details_cont' className='f-fit w-full px-[17px] bg-white {/*border-2 border-blue-500*/} ' >
          
          <div id='mini_nav' className='w-full flex flex-row justify-between h-fit {/*border-2 border-red-800*/} p-[10px] '>
            <h2 className='text-[21px] text-gray-800 font-bold'>Find Trip</h2>
            <i 
              className="ri-arrow-down-wide-line text-[17px]"
              onClick={()=>{
                setlocationpanelOpen(false);
              }} 
            />
          </div>

          <form action="" onSubmit={(e) => { e.preventDefault(); handleFindTrip(); }} className=' h-fit items-start flex flex-col gap-[16px] mt-[12px] p-[15px] w-full'>
            <div className="w-full">
              <input 
                type="text" 
                value={pickuploc}
                placeholder='Enter your pickup location...' 
                className={`w-full h-[40px] p-[10px] bg-gray-200 rounded-[6px] outline-none ${errorMessage && !pickuploc.trim() ? 'border-2 border-red-500' : ''}`}
                onChange={(e)=>{
                  setpickuploc(e.target.value);
                  setActiveInput("pickup");
                  setlocationpanelOpen(true);
                  if (errorMessage) setErrorMessage("");
                }}
                onFocus={()=>{
                  setActiveInput("pickup");
                  setlocationpanelOpen(true);
                }}
                onClick={()=>{
                  setActiveInput("pickup");
                  setlocationpanelOpen(true);
                }}
              />
              {errorMessage && !pickuploc.trim() && (
                <span className="text-red-500 text-xs font-semibold mt-1 block">Pickup location is required</span>
              )}
            </div>

            <div className="w-full">
              <input 
                type="text" 
                value={droploc}
                placeholder='Enter your drop location...' 
                className={`w-full h-[40px] p-[10px] bg-gray-200 rounded-[6px] outline-none ${errorMessage && !droploc.trim() ? 'border-2 border-red-500' : ''}`}
                onChange={(e)=>{
                  setdroploc(e.target.value);
                  setActiveInput("drop");
                  setlocationpanelOpen(true);
                  if (errorMessage) setErrorMessage("");
                }}
                onFocus={()=>{
                  setActiveInput("drop");
                  setlocationpanelOpen(true);
                }}
                onClick={()=>{
                  setActiveInput("drop");
                  setlocationpanelOpen(true);
                }}
              />
              {errorMessage && !droploc.trim() && (
                <span className="text-red-500 text-xs font-semibold mt-1 block">Drop location is required</span>
              )}
            </div>

            <button
              type="button"
              className="w-full bg-black text-white py-2 rounded-[6px] text-lg font-medium cursor-pointer"
              onClick={handleFindTrip}
            >
              Find trip
            </button>
          </form>
        </div>

        <div 
          ref={loc_panelRef} 
          className='w-full h-0 p-[2px] rounded-[14px] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'

        >
          <Locations 
            ActiveInput={ActiveInput}
            suggestions={suggestions}
            setvehiclepanelopen={setvehiclepanelopen} 
            setlocationpanelOpen={setlocationpanelOpen} 
            pickuploc={pickuploc}
            setpickup_loc_chosen={setpickup_loc_chosen}
            droploc={droploc}
            setdrop_loc_chosen={setdrop_loc_chosen}
            setpickuploc={setpickuploc}
            setdroploc={setdroploc}
          />
        </div>
      </div>

      <div ref={vehic_panelRef} className='w-full absolute top-[37vh] translate-y-full hidden h-fit {border-2 border-orange-500}'>
          <VehiclePanel 
            fare={fare}
            setvehiclepanelopen={setvehiclepanelopen} 
            setConfirmRideOpen={setConfirmRideOpen}
          />
      </div>

      <div ref={confirmRide_pannel} className='absolute top-[12vh] translate-y-full hidden w-full h-fit {border-2 border-indigo-800}'>
          <BookRide_pannel 
            pickuploc={pickuploc} 
            droploc={droploc} 
            setConfirmRideOpen={setConfirmRideOpen} 
            setdriverpannelOpen={setdriverpannelOpen}
          />
      </div>

      <div ref={driver_info_pannel} className='absolute top-[17vh] translate-y-full hidden w-full h-fit {border-2 border-orange-600}'>
        <DriverInfo setdriverpannelOpen={setdriverpannelOpen}/>
      </div>

    </div>
  )
}

export default maps