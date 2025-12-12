import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom"; // Import useNavigate here
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faGear, faClock, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { t } from "i18next";

const navigation = [
  { name: t("home"), href: "/" },
  { name: t("about"), href: "/about" },
  { name: t("volunteer"), href: "/volunteering" },
  { name: t("customer"), href: "/customers" },
  { name: t("contact"), href: "/contact" },
];

const MainNavBar = ({ userLevel }) => {
  const { t } = useTranslation();
  const navigate = useNavigate(); // Move useNavigate inside the component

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

  // Move logout function inside the component
  const logout = () => {
    // Clear authentication token or user data from localStorage
    localStorage.removeItem('authToken'); // Adjust key as per your app
    // If you have an API call for logout, add it here
    // e.g., await fetch('/api/logout', { method: 'POST' });

    // Navigate to login page
    navigate('/login');
  };

  const isLoggedIn = true;
  const userMinutes = 120;
  return (
    <Disclosure as="nav" className="bg-transparent text-[#2a3048] dark:text-white shadow-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">

          {/* ☰ زر الموبايل */}
          <div className="flex items-center sm:hidden">
            <DisclosureButton className="p-2 rounded-md hover:text-green-600 dark:hover:text-green-400 transition">
              <FontAwesomeIcon icon={faBars} className="text-xl text-green-600 dark:text-green-400" />
            </DisclosureButton>
          </div>

          {/* اللوجو + الروابط */}
          <div className="flex items-center space-x-4">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=white"
              alt="Logo"
              className="h-8 w-auto hover:scale-105 transition"
            />

            <div className="hidden sm:flex space-x-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    isActive
                      ? "text-green-600 dark:text-green-400 font-semibold border-b-2 border-green-600 dark:border-green-400 px-3 py-2 text-sm"
                      : "text-[#2a3048] dark:text-white hover:text-green-600 dark:hover:text-green-400 px-3 py-2 text-sm"
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* الجزء اليمين */}
          <div className="flex items-center space-x-5">
            {!isLoggedIn && (
              <NavLink
                to="/login"
                className="bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white font-bold px-4 py-2 rounded-xl text-lg"
              >
                {t("login")}
              </NavLink>
            )}

            {isLoggedIn && (
              <>
                <div className="flex items-center gap-5"> 
                  {/* الوقت */}
                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faClock} className="text-lg text-[#2a3048] dark:text-white" />
                    <span className="text-sm font-semibold text-[#2a3048] dark:text-white">{userMinutes} {t("min")}</span>
                  </div>

                  {/* Dark Mode Toggle */}
                  <button
                    onClick={toggleDarkMode}
                    className="flex items-center justify-center text-[#2a3048] dark:text-white hover:text-green-600 dark:hover:text-green-400 transition"
                  >
                    <FontAwesomeIcon icon={darkMode ? faSun : faMoon} className="text-xl" />
                  </button>

                  {/* الإعدادات */}
                  <button
                    onClick={() => navigate('/settings')}
                    className="flex items-center justify-center text-[#2a3048] dark:text-white hover:text-green-600 dark:hover:text-green-400 transition"
                  >
                    <FontAwesomeIcon icon={faGear} className="text-xl" />
                  </button>

                  {/* صورة المستخدم */}
                  <Menu as="div" className="relative">
                    <MenuButton className="flex rounded-full overflow-hidden hover:scale-110 transition">
                      <img
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt="User"
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    </MenuButton>

                    <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 py-1 shadow-lg ring-1 ring-black dark:ring-white ring-opacity-5 focus:outline-none">
                      <MenuItem>
                        <button
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                          onClick={() => navigate('/profile')}
                        >
                          {t("profile")}
                        </button>
                      </MenuItem>
                      <MenuItem>
                        <button
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                          onClick={logout}
                        >
                          {t("logout")}
                        </button>
                      </MenuItem>
                    </MenuItems>
                  </Menu>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* قائمة الموبايل */}
      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pb-3 pt-2 bg-white dark:bg-gray-800">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className="block rounded-md px-3 py-2 text-base text-[#2a3048] dark:text-white hover:text-green-600 dark:hover:text-green-400"
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
};

export default MainNavBar;
