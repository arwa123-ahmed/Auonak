import React, { useState } from 'react'

// swipper
import CustomSwiper from '../../Voluntering/ReusableSwipper/Reusableswipper';
// search
import SearchBarCf from './SearchBarCF';
// cards
import CardsCf from './cardsCf/cardsCf';
//service card
import ServiceCardCf from './ServiceCardCf';

// icons
// import { FaBolt, FaShieldAlt, FaHeart } from "react-icons/fa";

//motion
import { motion } from "framer-motion";
import { Car, Monitor, Users } from "lucide-react";
// navigate
import { useNavigate } from "react-router-dom";




// images 
import cf1 from '../../../images/Cfreelancer/cf1.png';
import cf2 from '../../../images/Cfreelancer/cf2.png';
import cf3 from '../../../images/Cfreelancer/cf3.png';
import cf4 from '../../../images/Cfreelancer/cf4.png';
import cf5 from '../../../images/Cfreelancer/cf5.png';
import cf6 from '../../../images/Cfreelancer/cf6.png';
import rate from '../../../images/Cfreelancer/cf7.png';







//cards

const CFreelance = () => {
  const navigate = useNavigate();
  return (
    <>
    {/* slider */}
      
      <div className='relative  Swipper mb-0'>
        <CustomSwiper
          images={[cf1,cf2,cf3,cf4,cf5,cf6,rate]} // img
          delay={4000}                      // Duration per slide
          effect="fade"                     // Transition Effect
          showNavigation={false}            // arrows
          height="400px"                    // height option
          margin="60px auto 0px auto"
        />
      </div>
      {/* search */}
     <div className="relative  flex justify-center mt-10 md:mt-32 lg:mt-40 px-4 sm:px-6 md:px-8">
  <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
    <SearchBarCf />
  </div>
</div>
      {/* cards */}
 <div>
  <CardsCf />
 </div>
      {/* service cards */}
<div>
  <ServiceCardCf/>
</div>



    </>
  )
}

export default CFreelance
