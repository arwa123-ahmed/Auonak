import React, { useContext, useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";
import {
  registerationContext,
  RegistrationProvider,
} from "../../Provider/RegistrationProvider";

const ThirdRegisterPage = () => {
  // Used to move to the next registration page
  const navigate = useNavigate();

  // Access global registration data stored across steps
  const [data, setData] = useContext(registerationContext);

  // Local state for email + password fields
  const [registeration, setRegistration] = useState({
    email: data.email || "",
    password: data.password || "",
    confirmPassword: data.confirmPassword || "",
  });

  // Error message state
  const [error, setError] = useState("");

  // Update both the local registration state and the global context
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Update local state for validation
    setRegistration((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Update shared context
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validation rules for enabling the "Next" button
  const isFormValid =
    registeration.email?.trim() !== "" &&
    registeration.password?.trim() !== "" &&
    registeration.confirmPassword?.trim() !== "" &&
    registeration.password === registeration.confirmPassword && // passwords match
    (registeration.password?.length || 0) >= 8; // min length 8

  // Submit handler for step 3
  const handleRegisteration = (e) => {
    e.preventDefault();

    const { email, password, confirmPassword } = registeration;

    // Check required fields
    if (!email?.trim() || !password?.trim() || !confirmPassword?.trim()) {
      setError("All fields are required.");
      return;
    }

    // Check matching passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Check password length
    if ((password?.length || 0) < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    // Clear error if everything is valid
    setError("");

    // Log user credentials (for debugging)
    console.log("User Credentials:", registeration);

    // Move to the final registration step
    navigate("/countinueregister3");
  };

  return (
    <div className={registeStyle.container}>
      <div className={registeStyle.regsterBox}>
        {/* Step progress indicator (Step 1 & 2 completed, Step 3 active) */}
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

          {/* Go back to step 2 */}
          <Link to={"/countinueregister1"} className={registeStyle.backLink}>
            <IoMdArrowBack /> Back
          </Link>

          {/* Display validation error */}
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

          {/* Next button (disabled if form not valid) */}
          <input
            type="submit"
            value="Next"
            className={!isFormValid ? registeStyle.disabledButton : ""}
          />
        </form>
      </div>
    </div>
  );
};

export default ThirdRegisterPage;
