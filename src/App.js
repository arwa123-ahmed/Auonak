import { Route, Routes } from "react-router-dom";
import "./App.css";
import RegisterComponent from "./Routes/RegisterComponent";
import SecondRegisterPage from "./Components/Registeration/SecondRegisterPage";
import ThirdRegisterPage from "./Components/Registeration/ThirdRegisterPage";
import LastRegisterPage from "./Components/Registeration/LastRegisterPage";
import "@fontsource/almarai";


function App() {
  return (
    <div>
      <Routes>
        <Route path="/register" element={<RegisterComponent />} />
        <Route path="/countinueregister1" element={<SecondRegisterPage />} />
        <Route path="/countinueregister2" element={<ThirdRegisterPage />} />
        <Route path="/countinueregister3" element={<LastRegisterPage />} />
        <Route path="/" element={<RegisterComponent />} />
      </Routes>
    </div>
  );
}

export default App;
