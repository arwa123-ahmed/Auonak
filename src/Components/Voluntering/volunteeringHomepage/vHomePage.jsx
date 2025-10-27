import React from 'react'
import MainNavBar from '../../navbar/MainNavBar'
import ServiceTypeSection from './ServiceTypeSection'
import CustomSwiper from '../ReusableSwipper/Reusableswipper';

// images 
import vhome1 from '../../../images/vhome1.gif';
import vhome2 from '../../../images/vhome2.gif';
import vhome3 from '../../../images/vhome3.gif';

const vHomePage = () => {
    return (
        <>
            <MainNavBar />
            <div className='"relative z-10 Swipper mb-10'>
                <CustomSwiper
                    images={[vhome1, vhome2, vhome3]} // img
                    delay={4000}                      // Duration per slide
                    effect="fade"                     // Transition Effect
                    showNavigation={false}            // arrows
                    height="400px"                    // height option
                    margin="60px auto 30px auto"
                />
            </div>
            <div className='relative z-0 mt-40'>
                <ServiceTypeSection />
            </div>



        </>
    )
}

export default vHomePage
