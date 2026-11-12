
import React from 'react'
import thank_you_gif from '../assets/thank_you_for_riding_final.gif'

const ThankYou_Panel = () => {
  return (
    <div className='w-full rounded-t-3xl bg-white px-5 py-6 shadow-2xl'>

      {/* Thank You GIF */}
      <div className='flex h-[400px] w-full items-center justify-center overflow-hidden'>
        <img
          src={thank_you_gif}
          alt="Thank you for riding"
          className='h-full w-full object-contain'
        />
      </div>

      {/* Thank You Message */}
      <div className='mt-3 text-center'>

        <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100'>
          <i className='ri-checkbox-circle-fill text-4xl text-green-600'></i>
        </div>

        <h2 className='mt-4 text-2xl font-bold text-gray-900'>
          Thank You for Riding!
        </h2>

        <p className='mt-2 text-sm leading-6 text-gray-500'>
          Your ride has been successfully completed.
          We hope you had a comfortable journey.
        </p>

      </div>

      {/* Completion Status */}
      <div className='mt-5 flex items-center justify-center gap-2 rounded-xl bg-green-50 py-3'>
        <i className='ri-check-double-line text-xl text-green-600'></i>
        <p className='text-sm font-semibold text-green-700'>
          Ride Completed Successfully
        </p>
      </div>

      {/* Back to Home Button */}
      <button className='mt-5 w-full rounded-xl bg-green-600 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:bg-green-800 hover:shadow-lg active:scale-95'>
        Back to Home
      </button>

    </div>
  )
}

export default ThankYou_Panel
