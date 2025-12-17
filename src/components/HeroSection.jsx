import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, Calendar1Icon, ClockIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
  const navigate = useNavigate()

  return (
    <div className='flex flex-col flex-start justify-center gap-4 px-6 md:px-16 lg:px-36 
    bg-[url("/backgroundImage.png")] bg-cover bg-center h-screen'>
      <img src={assets.marvelLogo} alt="Marvel Logo" className='max-h-11 lg:h-11 mt-20' />
      <h1 className='text-5x1 md:text-[70px] md:leading-18 font-semibold max-w-110 '>Guradians <br /> of the Galaxy</h1>
      <div className=' flex items-center gap-4 text-gray-300'>
        <span>Action | Adventure  |  Sci-Fi</span>
        <div className='flex items-center gap-1'>
          <Calendar1Icon className='w-4.5 h-4.5' /> 2018
        </div>
         <div className='flex items-center gap-1'>
          <ClockIcon className='w-4.5 h-4.5' /> 2h 8m
        </div>
      </div>
      <p className='max-w-md text-gray-300'> In a post-apocalyptic future, a group of intergalactic heroes must save the universe from an ancient evil. 
        two people are left to fight back against the forces of darkness. </p>

        <button onClick={()=> navigate('/')} className='mt-4 px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition duration-300'>
          Explore Movie <ArrowRight className='w-5 h-5'/>
        </button>
    </div>
  )
}

export default HeroSection