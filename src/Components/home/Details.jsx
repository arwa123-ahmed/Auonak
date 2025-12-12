import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { 
  FaUserCheck, 
  FaBolt, 
  FaSmileBeam 
} from "react-icons/fa";

const steps = [
  { title: "step1Title", desc: "step1Desc", icon: FaUserCheck },
  { title: "step2Title", desc: "step2Desc", icon: FaBolt },
  { title: "step3Title", desc: "step3Desc", icon: FaSmileBeam },
];

const ShippingDetailsSection = () => {
  const { t } = useTranslation();

  return (
    <>
      <motion.section
        className="
          py-16 px-4 md:px-16 
           dark:bg-transparent 
          transition-colors duration-300
        "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">

          {/* Title */}
          <h2 className="
            text-2xl md:text-4xl font-bold text-center mb-10 
            text-slate-900 dark:text-white
          ">
            {t("howItWorksTitle")}
          </h2>

          {/* Steps */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="
                  p-6 rounded-2xl shadow-lg cursor-pointer text-center max-w-xs 
                  
                  dark:bg-slate-800
                  dark:text-[#d4ffef]
                  hover:shadow-xl hover:-translate-y-1 
                  transition-all duration-300
                "
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-green-600 dark:text-green-400 mb-4">
                  <step.icon className="w-12 h-12 mx-auto" />
                </div>

                <h3
                  className="
                    text-lg font-semibold mb-2 
                    text-slate-900 dark:text-white
                  "
                >
                  {t(step.title)}
                </h3>

                <p className="text-slate-600 dark:text-white">
                  {t(step.desc)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default ShippingDetailsSection;
