import React from 'react'

const ProjectCard = (props) => {
    return (
        <>
            <div className='w-1/2 group relative transition-all rounded-none hover:rounded-[40px] overflow-hidden h-full bg-green-900'>
                <img className='h-full w-full object-cover' src={props.image1} alt="" />
                <div className='opacity-0 absolute group-hover:opacity-100 flex items-center justify-center transition-all top-0 left-0 h-full w-full bg-black/10 cursor-pointer'>
                    <h2 className='text-6xl font-[font2] border-2 rounded-full text-white pt-2 px-4 border-white leading-12'>VIEW PROJECT</h2>
                </div>
            </div>
            <div className='w-1/2 group relative transition-all rounded-none hover:rounded-[40px] overflow-hidden h-full bg-green-900'>
                <img className='h-full w-full object-cover' src={props.image2} alt="" />
                <div className='opacity-0 absolute group-hover:opacity-100 flex items-center justify-center transition-all top-0 left-0 h-full w-full bg-black/10 cursor-pointer'>
                    <h2 className='text-6xl font-[font2] border-2 rounded-full text-white pt-2 px-4 border-white leading-12'>VIEW PROJECT</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard