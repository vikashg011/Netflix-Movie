import { ArrowRight } from 'lucide-react'
import React from 'react'

const FeaturedSections = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden'>
        <div>
            <p>Now Showing</p>
            <button>View all <ArrowRight className=''/></button>
        </div>
        <div></div>
        <div></div>
        
    </div>
  )
}

export default FeaturedSections