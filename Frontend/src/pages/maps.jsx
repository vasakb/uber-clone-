import React, { useRef, useState , useEffect , useContext} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock } from '@fortawesome/free-solid-svg-icons'
import 'remixicon/fonts/remixicon.css'
import Locations from '../components/Locations'
import VehiclePanel from '../components/vehiclepanel'
import BookRide_pannel from '../components/BookRide'
import DriverInfo from '../components/driver_info'
import Ride_Started from '../components/Ride_Started'
import ThankYou_Panel from '../components/Thank_You'
import axios from 'axios';
import { UserDataContext } from '../UserContext'
import { SocketContext } from '../SocketContext'

import gsap from 'gsap'
import {useGSAP} from '@gsap/react'
import { Navigate, useNavigate } from 'react-router-dom'
import LiveTracking from '../components/LiveTracking'

const maps = () => {
  
  const [ActiveInput, setActiveInput] = useState("");
  const [locationpanelOpen, setlocationpanelOpen] = useState(false);
  const [vehiclepanelopen, setvehiclepanelopen] = useState(false);
  const [BookRideOpen, setConfirmRideOpen] = useState(false);
  const [ThankYou_Panel_open, setThankYou_Panel_open] = useState(false);

  const [pickuploc, setpickuploc] = useState("");
  const [pickup_loc_chosen, setpickup_loc_chosen] = useState(false);
  const [drop_loc_chosen, setdrop_loc_chosen] = useState(false);
  const [fare, setfare] = useState({})
  const [vehicle_type, setvehicle_type] = useState("car");
  

  const [droploc, setdroploc] = useState("");
  const [dropCoords, setdropCoords] = useState(null);
  const [pickupCoords, setpickupCoords] = useState(null);
  const [driverpannelOpen, setdriverpannelOpen] = useState(false);
  const [ride_started_open, setride_started_open] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  
  const parentRef = useRef(null);
  const loc_panelRef=useRef(null);
  const vehic_panelRef=useRef(null);
  const confirmRide_pannel=useRef(null);
  const driver_info_pannel=useRef(null);
  const ride_started_pannel=useRef(null);
  const thankyou_pannel=useRef(null);

  const { User, setUser } = useContext(UserDataContext);
  const { socket } = useContext(SocketContext);

  useEffect(() => {
    if (socket && User?._id) {
      socket.emit('join', { userId: User._id, userType: 'user' });
    }
  }, [socket, User]);

  //use effect for getting the suggestions from the backend 
  useEffect(() => {

  const address = ActiveInput === "pickup" ? pickuploc : droploc;

  if (address.trim().length < 3) {
    setSuggestions([]);
    return;
  }

  let isCurrent = true;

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

      if (isCurrent && response.data && response.data.length > 0) {
        setSuggestions(response.data);
        
      }

    } catch (error) {
      console.log(error);
    }
  }, 400);

  return () => {
    isCurrent = false;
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


  const [status_updated_ride, setStatus_updated_ride] = useState(null);

  socket.on('ride-confirmed',(data)=>{
    console.log("status_updated_ride :",data);

    setStatus_updated_ride(data);
    if (data?.dropCoords) setdropCoords(data.dropCoords);
    if (data?.pickupCoords) setpickupCoords(data.pickupCoords);

    setConfirmRideOpen(false);
    setdriverpannelOpen(true);
  })
  //status_updated_ride has to be sent to driver_info pannel

  const [modified_ride, setmodified_ride] = useState(null);
  
  socket.on('start-ride', (data) => {
    setdriverpannelOpen(false);
    setride_started_open(true);
    if (data) {
      setmodified_ride(data);
      if (data.dropCoords) setdropCoords(data.dropCoords);
      if (data.pickupCoords) setpickupCoords(data.pickupCoords);
    }
    console.log("dear user your ride has started !!", data);
  })
  //modified_ride should be sent to Ride_Started.jsx


  const navigate = useNavigate();

  socket.on('stop-ride', (data) => {
    // ride completed: close ride_started panel and open thank you panel
    console.log("stopped_ride : ", data);
    setride_started_open(false);
    setThankYou_Panel_open(true);
  })


  //animation for locations pannel
  useGSAP(()=>{
    if(locationpanelOpen){
      const panelHeight = Math.max(240, (parentRef.current?.clientHeight || 667) - 275);
      gsap.to(loc_panelRef.current,{
        height: panelHeight,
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

  //for book ride pannel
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

      // Hide the previous confirm ride panel immediately so it is never visible
      gsap.set(confirmRide_pannel.current,{
        display:"none"
      })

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

  //for ride started pannel
  useGSAP(() => {
    if (ride_started_open) {
      gsap.set(driver_info_pannel.current, {
        display: "none"
      })
      gsap.set(ride_started_pannel.current, {
        display: "block"
      })
      gsap.to(ride_started_pannel.current, {
        transform: "translateY(0)",
        duration: 0.9,
        ease: 'power2.inOut',
      })
    } else {
      gsap.to(ride_started_pannel.current, {
        transform: 'translateY(100%)',
        duration: 0.9,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(ride_started_pannel.current, {
            display: "none"
          })
        }
      })
    }
  }, [ride_started_open])

  //for thank you pannel
  useGSAP(() => {
    if (ThankYou_Panel_open) {
      gsap.set(ride_started_pannel.current, {
        display: "none"
      })
      gsap.set(driver_info_pannel.current, {
        display: "none"
      })
      gsap.set(thankyou_pannel.current, {
        display: "block"
      })
      gsap.to(thankyou_pannel.current, {
        transform: "translateY(0)",
        duration: 0.8,
        ease: 'power2.inOut',
      })
    } else {
      gsap.to(thankyou_pannel.current, {
        transform: 'translateY(100%)',
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(thankyou_pannel.current, {
            display: "none"
          })
        }
      })
    }
  }, [ThankYou_Panel_open])

  return (
    <div id='parent' ref={parentRef} className='relative h-full w-full flex justify-end overflow-hidden' >
      
      <div className='absolute top-0 left-0 h-[70%] w-full z-0' >
          <LiveTracking 
            dropCoords={dropCoords}
            pickupCoords={pickupCoords}
            rideStarted={ride_started_open || !!status_updated_ride}
          />
      </div>
  
      <div id='main' className='flex flex-col absolute bottom-0 w-full z-20 bg-white p-[5px]'>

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
            setdropCoords={setdropCoords}
            setpickupCoords={setpickupCoords}
          />
        </div>
      </div>

      <div ref={vehic_panelRef} className='w-full absolute bottom-0 z-30 translate-y-full hidden max-h-[85%] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'>
          <VehiclePanel 
            fare={fare}
            setvehicle_type={setvehicle_type}
            setvehiclepanelopen={setvehiclepanelopen} 
            setConfirmRideOpen={setConfirmRideOpen}
          />
      </div>

      <div ref={confirmRide_pannel} className='absolute bottom-0 z-30 translate-y-full hidden w-full max-h-[90%] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'>
          <BookRide_pannel 
            pickuploc={pickuploc} 
            droploc={droploc} 
            fare={fare}
            vehicle_type={vehicle_type}
            pickupCoords={pickupCoords}
            dropCoords={dropCoords}
            setConfirmRideOpen={setConfirmRideOpen} 
            setdriverpannelOpen={setdriverpannelOpen}
          />
      </div>

      <div ref={driver_info_pannel} className='absolute bottom-0 z-30 translate-y-full hidden w-full max-h-[90%] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'>
        <DriverInfo setdriverpannelOpen={setdriverpannelOpen} status_updated_ride={status_updated_ride} />
      </div>

      <div ref={ride_started_pannel} className='absolute bottom-0 z-30 translate-y-full hidden w-full max-h-[90%] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'>
        <Ride_Started 
          modified_ride={modified_ride} 
          status_updated_ride={status_updated_ride} 
          setride_started_open={setride_started_open}
        />
      </div>

      <div ref={thankyou_pannel} className='absolute bottom-0 z-40 translate-y-full hidden w-full max-h-[92%] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'>
        <ThankYou_Panel setThankYou_Panel_open={setThankYou_Panel_open} />
      </div>

    </div>
  )
}

export default maps