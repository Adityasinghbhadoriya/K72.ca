import React from 'react'
import heroVideo from '../../assets/K72HomePageVideo.mp4'
const Video = () => {
  return (
  
        <video className='h-full w-full object-cover rounded-full' autoPlay loop muted src={heroVideo}></video>
   
  )
}

export default Video