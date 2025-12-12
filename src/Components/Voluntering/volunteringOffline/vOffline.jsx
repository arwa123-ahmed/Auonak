
import React, { useState } from 'react'

// swipper
import CustomSwiper from '../ReusableSwipper/Reusableswipper';
// search
import SearchBarVo from './SearchBarVO';
// cards
import CardsVo from './cardsVo/cardsVo';
//service card
import ServiceCardVo from './ServiceCardVo';

// // icons
// // import { FaBolt, FaShieldAlt, FaHeart } from "react-icons/fa";

// //motion
// import { motion } from "framer-motion";
// import { Car, Monitor, Users } from "lucide-react";
// // navigate
// import { useNavigate } from "react-router-dom";


// images 
import vo1 from '../../../images/vo1.png';
import vo2 from '../../../images/vo2.png';
import vo3 from '../../../images/vo3.png';
import vo4 from '../../../images/vo4.png';
import vo5 from '../../../images/vo5.png';
import vo6 from '../../../images/vo6.png';
import vo7 from '../../../images/vo7.png';
import rate from '../../../images/Cfreelancer/cf7.png';

const vOffline = () => {
  return (
    <>
      {/* slider */}
      <div className='relative  Swipper mb-0'>
        <CustomSwiper
          images={[vo1, vo2, vo3, vo4, vo5, vo6, vo7,rate]} // img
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
          <SearchBarVo />
        </div>
      </div>
      {/* cards */}
      <div>
        <CardsVo />
      </div>
      {/* service cards */}
      <div>
        <ServiceCardVo />
      </div>
    </>
  )
}

export default vOffline
