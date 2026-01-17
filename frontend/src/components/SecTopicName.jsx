import React from 'react'
import downArr from '../assets/downArr.svg'
const SecTopicName = ({about}) => {

  const {para}=about;
  const {span}=about;

  // console.log();
  
  return (
    <>

    <div className='w-screen py-5 md:py-10 px-5 md:px-20 md:flex flex items-center justify-between'>
        
        <div className='flex text-gray-700 font-bold text-md md:text-xl'>
        <p className='border-b-3 border-sky-500'>{para}  
        <span className='text-sky-500'>&nbsp;{span}</span>
        </p>
        </div>
        <div className='flex gap-1 border-b-2 pt-4 md:pt-2 border-gray-300 md:w-11/18 lg:w-12/15 justify-end'>
            <p className='text-gray-400 text-xs md:text-sm font-bold'>View All</p>
            <img src={downArr} className='w-4 -rotate-90'/>
        </div>
    </div>
      
    </>
  )
}

export default SecTopicName
