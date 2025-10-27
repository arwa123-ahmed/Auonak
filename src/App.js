import { BrowserRouter, Route, Routes , Navigate } from "react-router-dom";
import "./App.css";
// imports for registeration pages
import RegisterComponent from "./Routes/RegisterComponent";
import SecondRegisterPage from "./Components/Registeration/SecondRegisterPage";
import ThirdRegisterPage from "./Components/Registeration/ThirdRegisterPage";
import LastRegisterPage from "./Components/Registeration/LastRegisterPage";
// imports for login page
import Login from "./Components/login/login.jsx";
// imports for home page
import Home from "./Components/home/Home";
// imports for volunteering home page
import VHomePage from "./Components/Voluntering/volunteeringHomepage/vHomePage.jsx";
import VOffline from "./Components/Voluntering/volunteringOffline/vOffline.jsx";
import VFreelance from "./Components/Voluntering/volunteringFreelance/vFreelance.jsx";
import ServiceTypeSection from "./Components/Voluntering/volunteeringHomepage/ServiceTypeSection.jsx";
// import fonts
import "@fontsource/almarai";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect to home page */}
        <Route path="/" element={<Navigate to="/home" />} />
        {/* Registration routes */}
        <Route path="/register" element={<RegisterComponent />} />
        <Route path="/countinueregister1" element={<SecondRegisterPage />} />
        <Route path="/countinueregister2" element={<ThirdRegisterPage />} />
        <Route path="/countinueregister3" element={<LastRegisterPage />} />
        {/* Login route */}
        <Route path="/login" element={<Login />} />
        {/* Home route */}
        <Route path="/home" element={<Home />} />
        {/* Volunteering routes */}
        <Route path="/volunteeringHomePage" element={<VHomePage />} />
        <Route path="/traditional-services" element={<VOffline />} />
        <Route path="/online-services" element={<VFreelance />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;
