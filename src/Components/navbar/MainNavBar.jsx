import React from "react";
import { NavLink } from "react-router-dom";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import {
  Bars3Icon,
  Cog6ToothIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

// 🎨 ألوان الثيم
const colors = {
  darkBackground: "#2a3048",
  darkAccent: "#7dd55d",
};

const navigation = [
  { name: "Home", href: "/home" },
  { name: "About Us", href: "/about" },
  { name: "Volunteer", href: "/volunteeringHomePage" },
  { name: "Customer", href: "/customer" },
];

const MainNavBar = () => {
  const isLoggedIn = false;
  const userMinutes = 120;

  return (
    <Disclosure
      as="nav"
      className="bg-transparent text-[var(--dark-bg)] shadow-none backdrop-blur-lg transition-all duration-300"
      style={{ "--dark-bg": colors.darkBackground }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          {/* ☰ زر القائمة للموبايل */}
          <div className="flex items-center sm:hidden bg-transparent">
            <DisclosureButton className="p-2 rounded-md text-[var(--dark-bg)] hover:scale-110 transition-transform duration-200">
              <Bars3Icon className="size-6" />
            </DisclosureButton>
          </div>

          {/* 🔹 اللوجو + الروابط */}
          <div className="flex items-center space-x-4">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=white"
              alt="Logo"
              className="h-8 w-auto transition-transform hover:scale-105 duration-300"
            />
            <div className="hidden sm:flex space-x-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    isActive
                      ? "text-[var(--accent)] font-semibold border-b-2 border-[var(--accent)] px-3 py-2 text-sm transition-all duration-300 scale-105"
                      : "text-[var(--dark-bg)] hover:text-[var(--accent)] px-3 py-2 text-sm transition-all duration-300 hover:scale-105"
                  }
                  style={{
                    "--accent": colors.darkAccent,
                    "--dark-bg": colors.darkBackground,
                  }}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* ⚙️ الجزء الأيمن */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                {/* ⏱️ الوقت */}
                <div
                  className="flex items-center gap-1 text-[var(--dark-bg)] transition-colors duration-300 hover:text-[var(--accent)]"
                  style={{
                    "--dark-bg": colors.darkBackground,
                    "--accent": colors.darkAccent,
                  }}
                >
                  <ClockIcon className="size-6" />
                  <span className="text-sm font-semibold">
                    {userMinutes} min
                  </span>
                </div>

                {/* ⚙️ الإعدادات */}
                <button className="p-0 m-0 transition-transform duration-300 hover:scale-110">
                  <Cog6ToothIcon
                    className="size-6 text-[var(--dark-bg)] hover:text-[var(--accent)] transition-colors duration-300"
                    style={{
                      "--dark-bg": colors.darkBackground,
                      "--accent": colors.darkAccent,
                    }}
                  />
                </button>

                {/* 👤 المستخدم */}
                <Menu as="div" className="relative">
                  <MenuButton className="flex rounded-full focus:outline-none transition-transform duration-200 hover:scale-110">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt="User"
                      className="h-8 w-8 rounded-full border-2 border-[var(--accent)]"
                      style={{ "--accent": colors.darkAccent }}
                    />
                  </MenuButton>
                  <MenuItems className="absolute right-0 z-10 mt-2 w-40 bg-white rounded-md shadow-lg py-1">
                    <MenuItem>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Profile
                      </a>
                    </MenuItem>
                    <MenuItem>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </a>
                    </MenuItem>
                  </MenuItems>
                </Menu>
              </>
            ) : (
              // 🔒 زر تسجيل الدخول
              <NavLink
                to="/login"
                className="border-2 px-5 py-2 rounded-md font-medium
                 border-[var(--accent)] text-[var(--accent)]
                 bg-transparent hover:scale-105 transition-all duration-300"
                style={{
                  "--accent": colors.darkAccent,
                  background: "transparent",
                }}
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>

      {/* 📱 قائمة الموبايل */}
      <DisclosurePanel className="sm:hidden bg-transparent">
        <div className="space-y-1 px-2 pb-3 pt-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                isActive
                  ? "block rounded-md px-3 py-2 text-base font-semibold text-[var(--accent)]"
                  : "block rounded-md px-3 py-2 text-base font-medium text-[var(--dark-bg)] hover:text-[var(--accent)]"
              }
              style={{
                "--accent": colors.darkAccent,
                "--dark-bg": colors.darkBackground,
              }}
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
