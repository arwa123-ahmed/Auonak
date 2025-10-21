import { Route, Routes } from "react-router-dom";
import "./App.css";
import RegisterComponent from "./Routes/RegisterComponent";
import SecondRegisterPage from "./Components/Registeration/SecondRegisterPage";

function App() {
  return (
    <div>
      <Routes>
        <Route path="*" element={<RegisterComponent />} />
        <Route path="/register" element={<RegisterComponent />} />
        <Route path="/countinueregister1" element={<SecondRegisterPage />} />
      </Routes>
    </div>
  );
}

export default App;
