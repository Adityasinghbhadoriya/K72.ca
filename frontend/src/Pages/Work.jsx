import React from 'react'
import ProjectCard from '../Components/Work/ProjectCard'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const Work = () => {

  const projects = [{

    image1:'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg'},
    {
    image1:'https://k72.ca/uploads/caseStudies/A_table/thumbnailimage_atable2-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/CRISIS24/crisis24_behance_1920X1200_cartes-1280x960.jpg'},
    {
    image1:'https://k72.ca/uploads/caseStudies/PME-MTL/PME-MTL_Thumbnail-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/FRUITE/Fruite_thumbnail_bbq-1280x960.jpg'},
    {
    image1:'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/OSM/thumbnailimage_OSM-1280x960.jpg'},
    {
    image1:'https://k72.ca/uploads/caseStudies/SollioAg/thumbnailimage_SollioAg-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/BEST/BEST_site_Thumbnail-1280x960.jpg'},
    {
    image1:'https://k72.ca/uploads/caseStudies/COUP_FUMANT/CF_thumbnail-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'},
    {
    image1:'https://k72.ca/uploads/caseStudies/Opto_Reseau_Brand/opto_thumbnail2-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg'},
   {
    image1:'https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757',
    image2:'https://k72.ca/uploads/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail-1280x960.jpg'
  }
]

  gsap.registerPlugin(ScrollTrigger)

   useGSAP(() => {
        // Iterate over each '.hero' element
        gsap.utils.toArray('.hero').forEach(elem => {
            gsap.from(elem, {
                height: '80px', // Start with a small height
                duration: 1,
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 80%', // Start animation when the element enters the viewport
                    end: 'top 30%', // End animation as it moves further up
                    scrub: true,
                    //markers: true // Uncomment for debugging
                }
            });
        });
    });


  return (
    <div className='pl-[1vw]'>
      <div className=' pt-[41.5vh]'>
        <h2 className='font-[font2] text-[13vw]'>WORK</h2>
      </div>
      <div className='-mt-20 parent'>
        {projects.map(function(elem, idx){
          return <div key={idx} className='hero w-full flex h-[500px] mb-3 gap-3'> <ProjectCard image1={elem.image1} image2={elem.image2} />
          </div> 
        })}
      </div>
    </div>
  )
}

export default Work 