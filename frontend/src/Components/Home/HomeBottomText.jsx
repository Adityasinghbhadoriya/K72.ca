import React from 'react'
import {Link} from 'react-router-dom'
const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-2 '>
      <div>
        <Link className='text-[6vw] hover:text-[#D6FF00] leading-[6vw] uppercase border-3 border-white rounded-full px-14 pt-3 hover:border-[#D6FF00]' to={'/work'}>Work</Link>
      </div>
      <div>
        <Link className='text-[6vw] hover:text-[#D6FF00] leading-[6vw] uppercase border-3 border-white rounded-full px-14 pt-3 hover:border-[#D6FF00]' to={'/agency'}>Agency</Link>
      </div>
    </div>
  )
}

export default HomeBottomText