import React, { useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";

const SecondRegisterPage = () => {
  const navigate = useNavigate();

  const [registeration, setRegistration] = useState({
    country: "",
    region: "",
    street: "",
  });

  const [error, setError] = useState("");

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
  const isFormValid =
  registeration.country.trim() !== "" &&
  registeration.region.trim() !== "" &&
  registeration.street.trim() !== "";


  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegistration((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegisteration = (e) => {
    e.preventDefault();

    if (
      !registeration.country ||
      !registeration.region.trim() ||
      !registeration.street.trim()
    ) {
      setError("All fields are required.");
      return;
    }

    setError("");
    console.log("User Address Data:", registeration);
    navigate("/countinueregister2");
  };

  return (
    <div className={registeStyle.container}>
      <div className={registeStyle.regsterBox}>
        <div className={registeStyle.numberOfSteps}>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <span className={registeStyle.active}>2</span>
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>3</span>
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>4</span>
        </div>

        <form onSubmit={handleRegisteration}>
          <h3>Create Account</h3>

          <Link to={"/register"} className={registeStyle.backLink}>
            <IoMdArrowBack /> Back
          </Link>

          {error && <p className={registeStyle.error}>{error}</p>}

          {/* Country */}
          <label htmlFor="country">Country</label>
          <select
            id="country"
            name="country"
            value={registeration.country}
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

          {/* Region */}
          <label htmlFor="region">Region / City</label>
          <input
            type="text"
            id="region"
            name="region"
            placeholder="Enter your region or city"
            value={registeration.region}
            onChange={handleChange}
          />

          {/* Street */}
          <label htmlFor="street">Street</label>
          <input
            type="text"
            id="street"
            name="street"
            placeholder="Enter your street"
            value={registeration.street}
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

export default SecondRegisterPage;
