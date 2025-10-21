import React, { useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import register from "./register.module.css";

const MainRegisterationComponent = () => {
  const navigate = useNavigate();
  const [registeration, setRegistration] = useState({
    fullname: "",
    nationality: "",
    nationalId: "",
  });
  const isFormValid =
    registeration.fullname.trim() !== "" &&
    registeration.nationality !== "" &&
    (registeration.nationality !== "egyptian" ||
      registeration.nationalId.length === 14);

  const [error, setError] = useState(""); // to show the error message

  const handleRegisteration = (e) => {
    e.preventDefault();

    // to check the inputs are filled or not
    if (!registeration.fullname.trim() || !registeration.nationality) {
      setError("All fields are required");
      return;
    }
    //show input for national id if the user is egyptian
    if (
      registeration.nationality === "egyptian" &&
      (!registeration.nationalId || registeration.nationalId.length !== 14)
    ) {
      setError("National ID must be 14 digits.");
      return;
    }

    // if fileds are filled
    setError("");
    console.log("User Data:", registeration);
    //go to second page
    navigate("/countinueregister1");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    //delete national id if the user not egyptian
    if (name === "nationality" && value !== "egyptian") {
      setRegistration((prev) => ({
        ...prev,
        nationality: value,
        nationalId: "",
      }));
    } else {
      setRegistration((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  return (
    <div className={registeStyle.container}>
      <div className={`${registeStyle.regsterBox} ${registeStyle.inAnimation}`}>
        {/* divided the form two pieces one for the number of steps and one for the main form */}
        <div className={registeStyle.numberOfSteps}>
          <span className={registeStyle.active}>1</span>
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>2</span>
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>3</span>
          <span className={registeStyle.arrow}></span>
          <span className={registeStyle.number}>4</span>
        </div>

        

        {/* the form */}
        <form
          method="post"
          onSubmit={handleRegisteration}
          action={"/register/2"}
        >
          <h3>Create Account</h3>
          {/* appear the error*/}
          {error && <p className={registeStyle.error}>{error}</p>}

          <label>Full name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            name="fullname"
            value={registeration.fullname}
            onChange={handleChange}
            className="InputPadding"
          />

          <label htmlFor="nationality">Nationality</label>
          <select
            id="nationality"
            name="nationality"
            value={registeration.nationality}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select nationality
            </option>
            <option value="egyptian">Egyptian</option>
            <option value="other">Other</option>
          </select>
          {registeration.nationality === "egyptian" && (
            <>
              <label htmlFor="nationalId">National ID</label>
              <input
                type="text"
                name="nationalId"
                placeholder="Enter your 14-digit National ID"
                maxLength="14"
                value={registeration.nationalId}
                onChange={handleChange}
              />
            </>
          )}

            <input
            type="submit"
            value="Next"
            disabled={!isFormValid}
            className={!isFormValid ? registeStyle.disabledButton : ""}
          />

          <p>
            Already have an account? <Link to={"login"}>Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default MainRegisterationComponent;
