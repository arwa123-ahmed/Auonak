import React, { useState } from 'react'

// swipper
import CustomSwiper from '../ReusableSwipper/Reusableswipper';
// search
import SearchBarVf from '../volunteringOffline/SearchBarVO';
// cards
import CardsVf from './cardsVf/cardsVf';
//service card
import ServiceCardVf from './ServiceCardVf';

// icons
// import { FaBolt, FaShieldAlt, FaHeart } from "react-icons/fa";

//motion
import { motion } from "framer-motion";
import { Car, Monitor, Users } from "lucide-react";
// navigate
import { useNavigate } from "react-router-dom";




// images 
import vf1 from '../../../images/vF1.png';
import vf2 from '../../../images/vF2.png';
import vf3 from '../../../images/vF3.png';
import vf4 from '../../../images/vF4.png';
import vf5 from '../../../images/vF5.png';
import vf6 from '../../../images/vF6.png';
import vf7 from '../../../images/vF7.png';
import vf8 from '../../../images/vF8.png';
import rate from '../../../images/Cfreelancer/cf7.png';






//cards

const VFreelance = () => {
  const navigate = useNavigate();
  return (
    <>
    {/* slider */}
      <div className='relative  Swipper mb-0'>
        <CustomSwiper
          images={[vf1, vf2, vf3, vf4, vf5, vf6, vf7, vf8,rate]} // img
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
    <SearchBarVf />
  </div>
</div>
      {/* cards */}
 <div>
  <CardsVf />
 </div>
      {/* service cards */}
<div>
  <ServiceCardVf/>
</div>



    </>
  )
}

export default VFreelance
