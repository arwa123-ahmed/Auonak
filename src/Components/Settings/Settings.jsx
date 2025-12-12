import React, { useState, useEffect } from "react";
import { FaMoon, FaLanguage, FaQuestionCircle, FaUsers, FaStar, FaList } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

const Settings = () => {
  const { t } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState(localStorage.getItem("lang") || "en");

 


//dart & light mode 
useEffect(() => {
  const savedMode = localStorage.getItem("darkMode") === "true";
  setDarkMode(savedMode);
}, []);

useEffect(() => {
  const html = document.documentElement;
  if (darkMode) {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }
  localStorage.setItem("darkMode", darkMode);
}, [darkMode]);



  // تفعيل اللغة
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", language);
    i18n.changeLanguage(language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === "en" ? "ar" : "en"));
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="w-full max-w-none mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-600 bg-gradient-to-r from-green-500 to-green-700 bg-clip-text text-transparent">
            {t("setting")}
          </h1>
        </div>

        {/* User Info */}
        <div className="flex items-center bg-green-50 rounded-xl p-4 mb-6 border border-green-200 shadow-sm hover:shadow-md transition-shadow duration-300 max-w-md mx-auto md:max-w-lg lg:max-w-xl">
          <img
            className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-green-300"
            src="/avatar.png"
            alt="user"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Ahmed Mahmoud</h3>
            <p className="text-sm text-gray-600">+2001000136544</p>
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between bg-white rounded-xl p-4 mb-4 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 max-w-md mx-auto md:max-w-lg lg:max-w-xl">
          <div className="flex gap-3">
            <FaMoon className="text-green-600 text-2xl " />
            <p className="text-gray-800 font-medium">{t("darkMode")}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>

        {/* Language Toggle */}
        <div className="flex items-center justify-between bg-white rounded-xl p-4 mb-4 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 max-w-md mx-auto md:max-w-lg lg:max-w-xl">
          <div className="flex  gap-3">
            <FaLanguage className="text-green-600 text-2xl" />
            <p className="text-gray-800 font-medium">{t("Language")} ({language === "en" ? "English" : "عربي"})</p>
          </div>
          <label className="relative inline-flex  items-center  cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={language === "ar"}
              onChange={toggleLanguage}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>


      </div>
    </div>
  );
};

export default Settings;
