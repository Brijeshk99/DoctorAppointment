import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div  className='my-10m flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600 border-1 p-5'>
          <p>Welcome to our healthcare platform, where your well-being is our top priority.
We connect you with trusted doctors for personalized care.
Our goal is to make healthcare simple, accessible, and reliable.
Because every life deserves the best care.</p>
          <p>Get easy online doctor appointments without long waiting times.
Access experienced specialists across multiple fields of healthcare.
Enjoy secure, hassle-free, and affordable medical consultations.
Receive ongoing care and support anytime, anywhere.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>To build a healthier community through innovation and compassion.
We aim to bridge the gap between patients and trusted doctors.
Our vision is to provide quality healthcare that is accessible to all.
Together, we strive to create a future where health comes first.</p>
        </div>
      </div>
      
    </div>
  )
}

export default About
