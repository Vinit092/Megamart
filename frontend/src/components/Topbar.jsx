import React from 'react'
import location from '../assets/location.svg'
import delivery from '../assets/delivery.svg'
import offer from '../assets/offer.svg'

const Topbar = () => {
  return (
    <>
    <div className='h-8 bg-gray-300 max-w-screen flex justify-between items-center px-4 md:px-20'>

        <div className='text-gray-700 text-[10px] sm:text-xs"'>Welcome To Worldwide Megamart!</div>

        <div className='hidden md:flex text-gray-700 items-center gap-5'>
            
            <div className='flex gap-1 items-center relative border-r-2 pr-4 border-gray-400'>
            <img src={location} alt="location" className='w-4' />    
            <p className='text-xs'>Delivery to
                <span className='font-medium'> 360490</span>
                </p>
            </div>

            <div className='flex gap-1 items-center border-r-2 pr-4 border-gray-400'>
            <img src={delivery} alt="delivery" className='w-4'/>    
            <p className='text-xs'>Track your order</p>
            </div>

            <div className='flex gap-1 items-center'>
            <img src={offer} alt="offer" className='w-4'/>    
            <p className='text-xs'>All offers</p>
            </div>
        </div>

    </div> 
    </>
  )
}

export default Topbar
