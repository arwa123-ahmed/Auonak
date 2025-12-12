import React, { useContext, useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";
import {
  registerationContext,
  RegistrationProvider,
} from "../../Provider/RegistrationProvider";

const SecondRegisterPage = () => {
  // Access shared registration data and updater from Context
  const [data, setData] = useContext(registerationContext);

  // Used for programmatic navigation to the next step
  const navigate = useNavigate();

  // Local error message state
  const [error, setError] = useState("");

  // List of available Arab countries for the dropdown
  const arabCountries = [
    "Egypt",
    "Saudi Arabia",
    "United Arab Emirates",
    "Kuwait",
    "Qatar",
    "Bahrain",
    "Oman",
    "Jordan",
    "Lebanon",
    "Syria",
    "Iraq",
    "Libya",
    "Sudan",
    "Palestine",
    "Morocco",
    "Tunisia",
    "Algeria",
    "Mauritania",
    "Yemen",
    "Somalia",
    "Comoros",
  ];

  // Generic input handler for text and select inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Update only the changed field while keeping previous values
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle clicking Next button
  const handleRegisteration = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!data.country || !data.region?.trim() || !data.street?.trim()) {
      setError("All fields are required.");
      return;
    }

    // Clear any existing error
    setError("");

    // Debugging output (optional)
    console.log("User Address Data:", data);

    // Navigate to next registration step
    navigate("/countinueregister2");
  };

  // Check if form fields are filled before enabling the submit button
  const isFormValid =
    data.country?.trim() !== "" &&
    data.region?.trim() !== "" &&
    data.street?.trim() !== "";

  return (
    <div className={registeStyle.container}>
      <div className={registeStyle.regsterBox}>
        {/* Top progress indicator (Step 2 highlighted) */}
        <div className={registeStyle.numberOfSteps}>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />{" "}
          {/* Step 1 completed */}
          <span className={registeStyle.arrowline}></span>
          <span className={registeStyle.active}>2</span> {/* Current step */}
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>3</span>
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>4</span>
        </div>

        <form onSubmit={handleRegisteration}>
          <h3>Create Account</h3>

          {/* Back button to return to step 1 */}
          <Link to={"/register"} className={registeStyle.backLink}>
            <IoMdArrowBack /> Back
          </Link>

          {/* Display error message if form is invalid */}
          {error && <p className={registeStyle.error}>{error}</p>}

          {/* Country selection */}
          <label htmlFor="country">Country</label>
          <select
            id="country"
            name="country"
            value={data.country || ""}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select your country
            </option>

            {arabCountries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Region / City input */}
          <label htmlFor="region">Region / City</label>
          <input
            type="text"
            id="region"
            name="region"
            placeholder="Enter your region or city"
            value={data.region || ""}
            onChange={handleChange}
          />

          {/* Street input */}
          <label htmlFor="street">Street</label>
          <input
            type="text"
            id="street"
            name="street"
            placeholder="Enter your street"
            value={data.street || ""}
            onChange={handleChange}
          />

          {/* Next button (disabled until all fields are valid) */}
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

export default SecondRegisterPage;
