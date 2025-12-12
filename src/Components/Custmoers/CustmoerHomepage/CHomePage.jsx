import React from 'react'

// slider
import CustomSwiper from '../../Voluntering/ReusableSwipper/Reusableswipper';

// images 
import Chome1 from '../../../images/chomepage.gif';
import ServiceTypeSectionC from './ServiceTypeSectionC';

const CHomePage = () => {
    return (
        <>
        {/* slider */}
            
            <div className='"relative z-10 Swipper mb-10'>
                <CustomSwiper
                    images={[Chome1]} // img
                    // delay={4000}                      // Duration per slide
                    // effect="fade"                     // Transition Effect
                    // showNavigation={false}            // arrows
                    height="400px"                    // height option
                    margin="60px auto 30px auto"
                />
            </div>
            {/* serviceSection */}
            <div className='relative z-0 mt-40'>
                <ServiceTypeSectionC />
            </div>



        </>
    )
}

export default CHomePage
