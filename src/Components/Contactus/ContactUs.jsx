import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

export default function ContactForm() {
    const { t } = useTranslation();
    
    // Dark mode state
    const [darkMode, setDarkMode] = useState(false);

    // Load dark mode preference from localStorage on mount
    useEffect(() => {
        const savedMode = localStorage.getItem('darkMode') === 'true';
        setDarkMode(savedMode);
        if (savedMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    // Toggle dark mode
    const toggleDarkMode = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        localStorage.setItem('darkMode', newMode.toString());
        if (newMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };
    
    // Simple fade + slide up
    const fadeUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: "easeOut" },
    };

    // Slight fade from right (for the form)
    const fadeRight = {
        initial: { opacity: 0, x: 40 },
        whileInView: { opacity: 1, x: 0 },
        transition: { duration: 0.8, ease: "easeOut" },
        viewport: { once: true }
    };

    return (
        <>
       

        <div className="min-h-screen bg-[#f0f8ed] dark:bg-gray-900 text-gray-800 dark:text-white py-16 flex justify-center items-start">

            <div className="w-[95%] max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Left Side – Info + Animation */}
                <motion.div
                    {...fadeUp}
                    className="flex flex-col justify-start space-y-8 mt-5"
                >
                    <h1 className="text-5xl font-bold flex items-center gap-3">
                        {t("contact")}<span className="text-green-600 dark:text-green-400">{t("us")}</span>
                    </h1>

                    <p className="text-lg leading-relaxed max-w-xl">
                       {t("contactDesc")}
                    </p>

                    <div className="space-y-6 text-xl font-medium max-w-xl">
                        <div>
                            <p className="flex items-center gap-4">
                                <i className="fa-solid fa-location-dot text-green-600 dark:text-green-400 text-2xl"></i>
                                {t("contactAddress")}
                            </p>
                            <hr className="my-4 border-green-200 dark:border-green-700" />
                        </div>

                        <div>
                            <p className="flex items-center gap-4">
                                <i className="fa-solid fa-phone text-green-600 dark:text-green-400 text-2xl"></i>
                                +201011111111
                            </p>
                            <hr className="my-4 border-green-200 dark:border-green-700" />
                        </div>

                        <div>
                            <p className="flex items-center gap-4">
                                <i className="fa-solid fa-envelope text-green-600 dark:text-green-400 text-2xl"></i>
                                example@gmail.com
                            </p>
                            <hr className="my-4 border-green-200 dark:border-green-700" />
                        </div>
                    </div>

                    
                </motion.div>

                {/* Right Side – Form + Animation */}
                <motion.div
                    {...fadeRight}
                    className="w-full p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-green-100 dark:border-gray-700"
                >
                    <form className="space-y-6 w-full text-lg">
                        
                        {/* Name */}
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-full">
                            <label className="font-semibold w-28 text-gray-800 ">{t("contactName")}</label>
                            <input
                                type="text"
                                className="flex-1 w-full border border-green-300 dark:border-gray-600 rounded-xl p-3 focus:outline-none focus:border-green-600 dark:focus:border-green-400 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-full">
                            <label className="font-semibold w-28 text-gray-800">{t("contactEmail")}</label>
                            <input
                                type="email"
                                className="flex-1 border w-full border-green-300 dark:border-gray-600 rounded-xl p-3 focus:outline-none focus:border-green-600 dark:focus:border-green-400 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                            />
                        </div>

                        {/* Subject */}
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-full">
                            <label className="font-semibold w-28 text-gray-800 ">{t("contactSubject")}</label>
                            <input
                                type="text"
                                className="flex-1 border w-full border-green-300 dark:border-gray-600 rounded-xl p-3 focus:outline-none focus:border-green-600 dark:focus:border-green-400 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                            />
                        </div>

                        {/* Message */}
                        <div className="flex flex-col md:flex-row items-start gap-4 w-full">
                            <label className="font-semibold w-28 mt-1 text-gray-800 ">{t("contactMessage")}</label>
                            <textarea
                                rows="6"
                                className="flex-1 border w-full border-green-300 dark:border-gray-600 rounded-xl p-3 focus:outline-none focus:border-green-600 dark:focus:border-green-400 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="w-full flex justify-end">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                className="bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl flex items-center gap-3 text-lg"
                            >
                                <i className="fa-solid fa-paper-plane"></i>{t("contactSubmit")}
                            </motion.button>
                        </div>

                    </form>
                </motion.div>

            </div>
        </div>
        </>
    );
}
