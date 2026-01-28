import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { t } from "i18next";
import logo from "../../images/logoA.png";

const HeroSection = () => {
    const { t } = useTranslation();
    return (
        <motion.section
            className="h-screen flex items-center justify-center px-4 md:px-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center justify-center text-center">
                
                {/* Text Section */}
                <motion.div
                    className="space-y-6"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-[1.3]">
                        {t("welcome")}<span className="text-green-600">{t("Awnak")}</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200">
                        {t("heroTxt1")}
                    </p>

                    <p className="text-lg md:text-xl text-slate-600 mt-4 dark:text-slate-200">
                        {t("heroTxt2")}
                    </p>
                </motion.div>

                {/* Illustration Section */}
                <motion.div
                    className="flex justify-center"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <img
                        src={logo}
                        alt="logo"
                        className="max-w-full h-80 rounded-2xl shadow-lg"
                    />
                </motion.div>

            </div>
        </motion.section>
    );
};

export default HeroSection;
