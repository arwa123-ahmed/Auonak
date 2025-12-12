
import React, { useState } from 'react'
// swipper
import CustomSwiper from '../../Voluntering/ReusableSwipper/Reusableswipper';
// search
import SearchBarCo from './SearchBarCO';
// cards
import CardsCo from './cardsCo';
//service card
import ServiceCardCo from './ServiceCardCo';

// // icons
// // import { FaBolt, FaShieldAlt, FaHeart } from "react-icons/fa";

// //motion
// import { motion } from "framer-motion";
// import { Car, Monitor, Users } from "lucide-react";
// // navigate
// import { useNavigate } from "react-router-dom";


// images 
import co1 from '../../../images/Coffline/cf1.png';
import co2 from '../../../images/Coffline/cf2.png';
import co3 from '../../../images/Coffline/cf3.png';
import co4 from '../../../images/Coffline/cf4.png';
import co5 from '../../../images/Coffline/cf5.png';
import co6 from '../../../images/Coffline/cf6.png';
import co7 from '../../../images/Coffline/cf7.png';
import rate from '../../../images/Cfreelancer/cf7.png';

const cOffline = () => {
  return (
    <>
      {/* slider */}
      
      <div className='relative  Swipper mb-0'>
        <CustomSwiper
          images={[co1, co2, co3, co4, co5, co6, co7,rate]} // img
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
          <SearchBarCo />
        </div>
      </div>
      {/* cards */}
      <div>
        <CardsCo />
      </div>
      {/* service cards */}
      <div>
        <ServiceCardCo />
      </div>
    </>
  )
}

export default cOffline
