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


const App = () => {

  const location = useLocation(); //this gets the current URL whenever the route changes !!! 

  return (
    <div className='w-full min-h-dvh bg-neutral-900 sm:p-4 flex justify-center items-center overflow-x-hidden'>
      {/* Mobile-first viewport container: matches 375x667 mobile preview on desktop and full-screen on phones */}
      <div className='w-full h-dvh sm:w-[375px] sm:h-[min(667px,calc(100dvh-2rem))] relative bg-white sm:rounded-[20px] sm:shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:border sm:border-neutral-700/60 flex flex-col overflow-hidden'>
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
            className='w-full h-full relative flex-1 flex flex-col overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [scrollbar-width:none]'
          >
            <Routes location={location}>
              <Route path='/' element={<Home/>} />
              <Route path='/maps' element={
                <UserProtectorWrapper>
                  <Mappage/>
                </UserProtectorWrapper>
              } />
              <Route path='/login' element={<UserLogin/>} />
              <Route path='/signup' element={<SignUp/>} />
              <Route path='/captain_login' element={<Captain_login/>} />
              <Route path='/captain_signup' element={<Captain_signup/>} />
              <Route path='/wait_for_driver' element={<Wait_for_driver/>} />
              <Route path='/captain_home' element={
                <CaptainProtectorWrapper>
                  <CaptainHome/>
                </CaptainProtectorWrapper>
              } />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App