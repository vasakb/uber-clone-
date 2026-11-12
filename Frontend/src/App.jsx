import React from 'react'
import {Route,Routes,useLocation} from 'react-router-dom'
import {AnimatePresence,motion} from 'framer-motion'
import UserLogin from './pages/userlogin'
import SignUp from './pages/usersignup'
import CaptainHome from './pages/captain_home'
import Captain_login from './pages/captain_login'
import Captain_signup from './pages/captain_signup'
import Home from './pages/home'
import Mappage from './pages/maps'
import  UserProtectorWrapper from './pages/UserProtectorWrapper'
import CaptainProtectorWrapper from './pages/CaptainProtectorWrapper'
import Wait_for_driver from './components/driver_info'
import Finish_Ride from './pages/Finish_Ride'


const App = () => {

  const location = useLocation(); //this gets the current URL whenever the route changes !!! 

  return (
  
  <AnimatePresence mode='popLayout' initial={false}>

    <motion.div
      key={location.pathname}
      initial={{x:'100%'}}
      animate={{x:0}}
      exit={{x:'-100%'}}
      transition={{
        duration:0.6,
        ease:'easeInOut'
      }}

      className='min-h-screen w-full'
    >

    <Routes location={location}>

      <Route path='/' element={<Home/>} />
      
        <Route path='/maps' element={
          <UserProtectorWrapper>
            <Mappage/>
          </UserProtectorWrapper>
        } 
        />
        
      <Route path='/login' element={<UserLogin/>} />
      <Route path='/signup' element={<SignUp/>} />

      <Route path='/captain_login' element={<Captain_login/>} />
      
      <Route path='/captain_signup' element={<Captain_signup/>} />
      <Route path='/wait_for_driver' element={<Wait_for_driver/>} />

      <Route path='/captain_home' element={
          <CaptainProtectorWrapper>
            <CaptainHome/>
          </CaptainProtectorWrapper>
        } 
      />

      <Route path='/finish_ride' element={
        <Finish_Ride/>
      }/>



    </Routes>

    </motion.div>
  
    
  </AnimatePresence>
  
)
}

export default App