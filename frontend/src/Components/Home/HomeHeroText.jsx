import React from 'react'
import Video from '../Home/Video'
const HomeHeroText = () => {
  return (
    <div className='font-[font1] pt-2 text-center'>
      <div className='text-[9.5vw] justify-center flex items-center uppercase leading-[9vw]'>The spark for</div>
      <div className='text-[9.5vw] justify-center flex items-start uppercase leading-[9vw]'>all
        <div className='small-video h-[7vw] w-[16vw] rounded-md  mt-2  overflow-hidden'>
          <Video />
        </div>
        things</div>
      <div className='text-[9.5vw] justify-center flex items-center uppercase leading-[9vw]'>creative</div>
    </div>
  )
}

export default HomeHeroText
