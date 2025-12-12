import React from 'react'
import { useTranslation } from "react-i18next";
import { t } from "i18next";

import { Contact } from 'lucide-react'
import HeroSection from './HeroSection.jsx'
import CategoriesSection from './CategoriesSection.jsx'
import FreeTrialSection from './FreeTrialSection.jsx'
import ShippingDetailsSection from './Details.jsx'
import RatingsReviewsSection from './rate.jsx'
import MotivationalQuestionSection from './Q.jsx'
import AllRequests from '../All Requests/AllRequests.jsx'
import ServiceCardVf from '../Voluntering/volunteringFreelance/ServiceCardVf.jsx'
import ServiceCardCf from '../Custmoers/CustmerFreelance/ServiceCardCf.jsx'
import CustomSwiper from '../Voluntering/ReusableSwipper/Reusableswipper.jsx';
import AIChatbot from '../AiChatBot/AiChatBot.jsx';
import home from '../../images/home 1.png';

const Home = () => {
  const { t } = useTranslation();
  return (
    <>
      <CustomSwiper
        images={[home]} // img

        showNavigation={false}            // arrows
        height="400px"                    // height option
        margin="60px auto 30px auto"
      />
      <div className='flex flex-col gap-3'><HeroSection />
        <CategoriesSection />
        <FreeTrialSection />
        <ShippingDetailsSection />
        {/* AllRequests  */}
        <div>
          {/* (Orders) */}
          <ServiceCardVf showAll={false} hideAddButton={true} />


          <div className="w-full flex justify-center mt-4 mb-8">
            <button
              onClick={() => (window.location.href = "/volunteering")}
              className="px-6 py-2 bg-green-600 text-white rounded-full shadow hover:bg-green-700"
            >
              {t("showMoreBtnO")}
            </button>
          </div>

          {/*  (Services) */}
          <ServiceCardCf showAll={false} hideAddButton={true} />

          <div className="w-full flex justify-center mt-4 mb-10">
            <button
              onClick={() => (window.location.href = "/customers")}
              className="px-6 py-2 bg-green-600 text-white rounded-full shadow hover:bg-green-700"
            >
              {t("showMoreBtnS")}
            </button>
          </div>
        </div>

        <RatingsReviewsSection />
        <MotivationalQuestionSection />
        <AIChatbot />
      </div>




    </>
  )
}

export default Home
