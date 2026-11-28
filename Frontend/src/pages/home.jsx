import React from 'react'
import { Link } from 'react-router-dom'
import homeHero from '../assets/home_hero.webp'

const home = () => {
  return (
    <div className='relative w-full h-screen flex flex-col justify-between bg-white overflow-hidden'>
      {/* Brand Header */}
      <div className='absolute top-5 left-6 z-10'>
        <h1 className='text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm'>
          Uber
        </h1>
      </div>

      {/* Hero Illustration */}
      <div className='flex-1 w-full overflow-hidden'>
        <img 
          src={homeHero} 
          alt="Get Started with Uber" 
          className='h-full w-full object-cover object-center'
        />
      </div>

      {/* Bottom Action Card */}
      <div className='w-full flex flex-col px-6 pt-5 pb-8 bg-white shadow-[-4px_0_16px_rgba(0,0,0,0.06)]'>
        <h2 className='text-2xl sm:text-3xl font-bold text-gray-900 mb-4'>
          Get Started with Uber
        </h2>

        <Link 
          to="/login" 
          className='w-full flex items-center justify-center rounded-xl bg-black py-3.5 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-md transition-all hover:bg-gray-800 active:scale-[0.99]'
        >
          Continue
        </Link>
      </div>
    </div>
  )
}

export default home