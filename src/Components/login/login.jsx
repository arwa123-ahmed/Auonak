import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; 
import backgroundImg from "../../images/bg.jpg";
import loginstyle from "./loginstyle.css";

const Login = () => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [error, setError] = useState("");

  // ✅ Handle Input Change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData({
      ...loginData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ✅ Validation
  const isFormValid =
    loginData.email.trim() !== "" &&
    loginData.password.trim() !== "" &&
    loginData.password.length >= 8;

  // ✅ Handle Submit
  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginData.email.trim() || !loginData.password.trim()) {
      setError("All fields are required.");
      return;
    }

    if (loginData.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setError("");
    console.log("User Login Data:", loginData);

    // ✅ بعد تسجيل الدخول
    navigate("/home");
  };

  return (
    <div
      className="flex justify-center items-center h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImg})` }}
    >
      {/* ✅ كارد أعرض ومحتواه أوسع */}
      <div className="w-[500px] p-10 shadow-lg bg-white/80 backdrop-blur-md border border-green-200 rounded-xl animate-fadeIn">
        <h3 className="text-3xl text-center mb-4 text-gray-600">
          <i className="fa-solid fa-user"></i> Login
        </h3>

        <form onSubmit={handleLogin}>
          {/* 🟥 Error Message */}
          {error && (
            <p className="text-red-600 text-sm text-center mb-3">{error}</p>
          )}

          {/* ✅ Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-base mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              className="border border-green-200 w-full text-base px-3 py-2 rounded-md focus:outline-none focus:border-green-400"
              placeholder="Enter your email"
            />
          </div>

          {/* ✅ Password */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-base mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              className="border border-green-200 w-full text-base px-3 py-2 rounded-md focus:outline-none focus:border-green-400"
              placeholder="Enter Password..."
            />
          </div>

          {/* ✅ Remember Me + Forgot Password */}
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                name="remember"
                checked={loginData.remember}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <label htmlFor="remember" className="text-sm">
                Remember Me
              </label>
            </div>
            <a href="#" className="text-green-600 font-medium hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* ✅ Login Button */}
          
<input
  type="submit"
  value="Login"
  disabled={!isFormValid}
  className={`w-full h-[45px] text-white font-semibold rounded-md transition-all duration-300 ${
    isFormValid
      ? "bg-gradient-to-r from-teal-300 via-emerald-500 to-teal-600 hover:scale-105 hover:shadow-lg hover:shadow-emerald-300/40"
      : "bg-gray-300 text-gray-600 cursor-not-allowed"
  }`}
/>

            
          
            
          

          {/* ✅ Register link */}
          <p className="text-center mt-4 text-sm">
            Don’t have an account?{" "}
            <Link to="/register" className="text-green-700 hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
