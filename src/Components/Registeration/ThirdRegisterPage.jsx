import React, { useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";

const ThirdRegisterPage = () => {
  const navigate = useNavigate();

  const [registeration, setRegistration] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegistration((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFormValid =
  registeration.email.trim() !== "" &&
  registeration.password.trim() !== "" &&
  registeration.confirmPassword.trim() !== "" &&
  registeration.password === registeration.confirmPassword &&
  registeration.password.length >= 8;


  const handleRegisteration = (e) => {
    e.preventDefault();

    const { email, password, confirmPassword } = registeration;

    // check empty fields
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("All fields are required.");
      return;
    }

    // check password match
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // optional: check password length
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setError("");
    console.log("User Credentials:", registeration);

    // go to next step
    navigate("/countinueregister3");
  };

  return (
    <div className={registeStyle.container}>
      <div className={registeStyle.regsterBox}>
        <div className={registeStyle.numberOfSteps}>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <span className={registeStyle.active}>3</span>
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>4</span>
        </div>

        <form onSubmit={handleRegisteration}>
          <h3>Create Account</h3>

          <Link to={"/countinueregister1"} className={registeStyle.backLink}>
            <IoMdArrowBack /> Back
          </Link>

          {error && <p className={registeStyle.error}>{error}</p>}

          {/* Email */}
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={registeration.email}
            onChange={handleChange}
          />

          {/* Password */}
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            name="password"
            value={registeration.password}
            onChange={handleChange}
          />

          {/* Confirm Password */}
          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            name="confirmPassword"
            value={registeration.confirmPassword}
            onChange={handleChange}
          />

           <input
            type="submit"
            value="Next"
            disabled={!isFormValid}
            className={!isFormValid ? registeStyle.disabledButton : ""}
          />

        </form>
      </div>
    </div>
  );
};

export default ThirdRegisterPage;
