import React, { useRef, useState, useContext, useEffect } from 'react'
import axios from 'axios'
import Ride_popup from '../components/Ridepopup'
import Ride_Details from '../components/Ride_Details';
import Captain_Confirmed from '../components/Captain_Confirmed';
import cap_logo from '../assets/cap_logo.png'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';
import { CaptainDataContext } from '../CaptainContext';
import { SocketContext } from '../SocketContext';
import LiveTracking from '../components/LiveTracking';

const CaptainHome = () => {

  const [ride_popup_open, setride_popup_open] = useState(false);
  const [ride_details_open, setride_details_open] = useState(false);
  const [captain_confirmed_open, setcaptain_confirmed_open] = useState(false);

  const ridepopup = useRef(null);
  const ridedetails_pannel = useRef(null);
  const captain_confirmed_pannel = useRef(null);

  const { socket } = useContext(SocketContext);
  const { Captain, setCaptain } = useContext(CaptainDataContext);

  const [ride_info, setride_info] = useState({});

  useEffect(() => {
    if (!socket || !Captain?._id) return;

    //captain should get a socketId :-

    socket.emit('join', { userId: Captain._id, userType: 'captain' });


    // Function to update captain's current location
    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            socket.emit('update-location-captain', {
              userId: Captain._id,
              location: {
                ltd: position.coords.latitude,
                lng: position.coords.longitude
              }
            });
          },
          (err) => {
            console.log("GPS Location notice (using default location):", err.message);
          }
        );
      }
    };

    socket.on('new-ride',async(data)=>{
      console.log(data);
      setride_info(data);
      setride_popup_open(true);
    })

    // Update location every 10 seconds (10000 ms)
    const locationInterval = setInterval(updateLocation, 10000);
    updateLocation(); // Call once immediately

    return () => clearInterval(locationInterval);
  }, [socket, Captain]);


  /* animation for ride popup */
  useGSAP(() => {
    if (ride_popup_open) {
      if (ridedetails_pannel.current) {
        gsap.killTweensOf(ridedetails_pannel.current);
        gsap.set(ridedetails_pannel.current, { display: "none", transform: "translateY(100%)" });
      }
      if (captain_confirmed_pannel.current) {
        gsap.killTweensOf(captain_confirmed_pannel.current);
        gsap.set(captain_confirmed_pannel.current, { display: "none", transform: "translateY(100%)" });
      }
      gsap.set(ridepopup.current, {
        display: "block"
      })
      gsap.to(ridepopup.current, {
        transform: "translateY(0)",
        duration: 0.5,
        ease: "power2.out"
      })
    }
    else {
      gsap.to(ridepopup.current, {
        transform: "translateY(100%)",
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(ridepopup.current, {
            display: "none"
          })
        }
      })
    }
  }, [ride_popup_open])

  /* ride details pannel animation */
  useGSAP(() => {
    if (ride_details_open) {
      if (ridepopup.current) {
        gsap.killTweensOf(ridepopup.current);
        gsap.set(ridepopup.current, { display: "none", transform: "translateY(100%)" });
      }
      if (captain_confirmed_pannel.current) {
        gsap.killTweensOf(captain_confirmed_pannel.current);
        gsap.set(captain_confirmed_pannel.current, { display: "none", transform: "translateY(100%)" });
      }
      gsap.set(ridedetails_pannel.current, {
        display: "block"
      })
      gsap.to(ridedetails_pannel.current, {
        transform: "translateY(0)",
        duration: 0.5,
        ease: "power2.out"
      })
    }
    else {
      gsap.to(ridedetails_pannel.current, {
        transform: "translateY(100%)",
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(ridedetails_pannel.current, {
            display: "none"
          })
        }
      })
    }
  }, [ride_details_open])

  /* captain confirmed pannel animation */
  useGSAP(() => {
    if (captain_confirmed_open) {
      if (ridedetails_pannel.current) {
        gsap.killTweensOf(ridedetails_pannel.current);
        gsap.set(ridedetails_pannel.current, { display: "none", transform: "translateY(100%)" });
      }
      if (ridepopup.current) {
        gsap.killTweensOf(ridepopup.current);
        gsap.set(ridepopup.current, { display: "none", transform: "translateY(100%)" });
      }
      gsap.set(captain_confirmed_pannel.current, {
        display: "block"
      })
      gsap.to(captain_confirmed_pannel.current, {
        transform: "translateY(0)",
        duration: 0.5,
        ease: "power2.out"
      })
    } else {
      gsap.to(captain_confirmed_pannel.current, {
        transform: "translateY(100%)",
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(captain_confirmed_pannel.current, {
            display: "none"
          })
        }
      })
    }
  }, [captain_confirmed_open])

  return (
    <div className='relative h-screen w-full bg-white overflow-hidden'>

      {/* Map */}
      <div className='absolute top-0 h-[60%] w-full z-0'>
        <LiveTracking
          pickupCoords={ride_info?.pickupCoords}
          dropCoords={ride_info?.dropCoords}
          rideStarted={captain_confirmed_open}
        />
      </div>

      {/* Captain Dashboard */}
      <div className={`absolute bottom-0 w-full rounded-t-3xl bg-white p-5 shadow-lg z-10 transition-opacity duration-200 ${ride_popup_open || ride_details_open || captain_confirmed_open ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>

        {/* Profile and Earnings */}
        <div className='flex items-center justify-between'>

          <div className='flex items-center gap-3'>
            <div className='h-12 w-12 overflow-hidden rounded-full border'>
              <img
                src={cap_logo}
                alt="Captain logo"
                className='h-full w-full object-cover'
              />
            </div>

            <div>
              <h2 className='text-lg font-bold text-gray-800'>
                {Captain?.fullname?.firstname ? `${Captain.fullname.firstname} ${Captain.fullname.lastname || ''}` : 'Captain'}
              </h2>
              <p className='text-xs text-gray-400'>Basic level</p>
            </div>
          </div>

          <div className='text-right'>
            <h1 className='text-xl font-bold text-gray-900'>₹295.20</h1>
            <p className='text-xs text-gray-400'>Earned</p>
          </div>

        </div>

        {/* Performance Details */}
        <div className='mt-4 flex justify-around rounded-2xl bg-gray-100 p-3'>

          <div className='text-center'>
            <i className='ri-time-line text-xl'></i>
            <h5 className='font-bold'>10.2</h5>
            <p className='text-xs text-gray-500'>Hours Online</p>
          </div>

          <div className='text-center'>
            <i className='ri-speed-up-line text-xl'></i>
            <h5 className='font-bold'>30 KM</h5>
            <p className='text-xs text-gray-500'>Distance</p>
          </div>

          <div className='text-center'>
            <i className='ri-booklet-line text-xl'></i>
            <h5 className='font-bold'>20</h5>
            <p className='text-xs text-gray-500'>Total Jobs</p>
          </div>

        </div>

        {/* Go Online Button */}
        <button
  
          className='mt-4 w-full block text-center rounded-xl bg-green-600 py-3 font-semibold text-white'>
          Go Online
        </button>

      </div>

      {/* ride pop up */}
      <div ref={ridepopup} className='absolute w-full bottom-0 translate-y-full hidden z-30'>
        <Ride_popup
          setride_popup_open={setride_popup_open}
          setride_details_open={setride_details_open}
          ride_info={ride_info}
          setride_info={setride_info}
        />
      </div>

      {/* ride details pannel */}
      <div ref={ridedetails_pannel} className='absolute w-full bottom-0 translate-y-full hidden z-30 max-h-[85vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'>

        <Ride_Details 
          setride_details_open={setride_details_open}
          setcaptain_confirmed_open={setcaptain_confirmed_open}
          ride_info={ride_info}
          setride_info={setride_info}
        />

      </div>

      {/* captain confirmed pannel */}
      <div ref={captain_confirmed_pannel} className='absolute w-full bottom-0 translate-y-full hidden z-40 max-h-[85vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'>
        <Captain_Confirmed 
          ride_info={ride_info}
          setcaptain_confirmed_open={setcaptain_confirmed_open}
          setride_info={setride_info}
        />
      </div>

    </div>
  )
}

export default CaptainHome