import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import { useEffect } from "react";
import "./i18n";

// Registration
import RegisterComponent from "./Routes/RegisterComponent.js";
import SecondRegisterPage from "./Components/Registeration/SecondRegisterPage.jsx";
import ThirdRegisterPage from "./Components/Registeration/ThirdRegisterPage.jsx";
import LastRegisterPage from "./Components/Registeration/LastRegisterPage.jsx";

// Login
import Login from "./Components/login/login.jsx";

// Home
import Home from "./Components/home/Home.jsx";

// Volunteering
import VHomePage from "./Components/Voluntering/volunteeringHomepage/vHomePage.jsx";
import VOffline from "./Components/Voluntering/volunteringOffline/vOffline.jsx";
import VFreelance from "./Components/Voluntering/volunteringFreelance/vFreelance.jsx";

// Customer
import CHomePage from "./Components/Custmoers/CustmoerHomepage/CHomePage.jsx";
import COffline from "./Components/Custmoers/CustmoerOffline/COffline.jsx";
import CFreelance from "./Components/Custmoers/CustmerFreelance/cFreelance.jsx";

// Static Pages
import ContactForm from "./Components/Contactus/ContactUs.jsx";
import AboutUs from "./Components/AboutUs/AboutUs.jsx";

// Layout
import Layout from "./Components/Layout/Layout.jsx";

// Not Found
import NotFound from "./Components/NotFound/NotFound.jsx";

// Account & Balance 
import AccountPage from "./Components/AccountPage/Account.jsx";

// Update Profile
import UpdateProfilePage from "./Components/UpdateProfile/UpdateProfile.jsx";

// Recharge balance
import RechargeBalance from "./Components/AccountPage/RechargeBalnce.jsx";

// Settings 
import Settings from "./Components/Settings/Settings.jsx";

// profile page
import ProfilePage from "./Components/ProfilePage/ProfilePage.jsx";

// chat page
import ChatPage from "./Components/Chat/Chat.jsx";

// Language change
import Language from "./Components/LanguagePage.jsx";

import "@fontsource/almarai";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },

      // Volunteering
      { path: "volunteering", element: <VHomePage /> },
      { path: "volunteering-offline", element: <VOffline /> },
      { path: "volunteering-freelance", element: <VFreelance /> },

      // Customers
      { path: "customers", element: <CHomePage /> },
      { path: "customers-offline", element: <COffline /> },
      { path: "customers-freelance", element: <CFreelance /> },

      // Static pages
      { path: "contact", element: <ContactForm /> },
      { path: "about", element: <AboutUs /> },

      // Account & profile
      { path: "profile", element: <AccountPage /> },
      { path: "updateprofile", element: <UpdateProfilePage /> },
      { path: "rechargebalance", element: <RechargeBalance /> },
      { path: "settings", element: <Settings /> },
      { path: "/profile/:id", element: <ProfilePage /> },
      { path: "/chat/:id", element: <ChatPage /> },
      // language change
      {path:"language", element:<Language />},

      // 404
      { path: "*", element: <NotFound /> },
    ],
  },

  // Registration
  { path: "register", element: <RegisterComponent /> },
  { path: "countinueregister1", element: <SecondRegisterPage /> },
  { path: "countinueregister2", element: <ThirdRegisterPage /> },
  { path: "countinueregister3", element: <LastRegisterPage /> },

  // Login
  { path: "login", element: <Login /> },
]);

function App() {
  useEffect(() => {
    const lang = localStorage.getItem("lang") || "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, []);

  return <RouterProvider router={router} />;
}

export default App;
