import React, { useState, useContext } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle, IoIosSend } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";
import { registerationContext } from "../../Provider/RegistrationProvider";

const LastRegisterPage = () => {
  const navigate = useNavigate();
  const [data] = useContext(registerationContext);

  const [step, setStep] = useState(1); // 1 = phone input, 2 = OTP input
  const [localState, setLocalState] = useState({
    phone: "",
    otp: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (step === 1) {
      // Validate phone
      if (!localState.phone.trim()) {
        setError("Please enter your phone number.");
        return;
      }
      if (localState.phone.length < 10) {
        setError("Phone number must be at least 10 digits.");
        return;
      }

      try {
        // Send OTP
        const response = await fetch("http://localhost:8000/api/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.email }),
        });

        const text = await response.text();

        let resData;
        try {
          resData = JSON.parse(text);
        } catch (err) {
          console.error("non-JSON response:", text);
          setError("Server error");
          return;
        }

        if (!response.ok) {
          throw new Error(resData.message || "Failed to send OTP");
        }

        setStep(2);
      } catch (err) {
        setError(err.message);
      }
    } else if (step === 2) {
      // Validate OTP
      if (!localState.otp.trim()) {
        setError("Please enter the verification code.");
        return;
      }
      if (localState.otp.length !== 4) {
        setError("OTP must be 4 digits.");
        return;
      }

      try {
        // Verify OTP
        const verifyRes = await fetch("http://localhost:8000/api/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.email, otp: localState.otp }),
        });

        const text = await verifyRes.text();
        let verifyData;
        try {
          verifyData = JSON.parse(text);
        } catch (err) {
          console.error("non-JSON response:", text);
          setError("Server error");
          return;
        }

        if (!verifyRes.ok) {
          throw new Error(verifyData.message || "OTP verification failed");
        }

        // Send full registration data
        const formData = new FormData();
        formData.append("name", data.fullname);
        // formData.append("id_image", data.idImage);
        formData.append("nationality", data.country);
        formData.append("city", data.region);
        formData.append("street", data.street);
        formData.append("email", data.email);
        formData.append("gender", data.gender);
        formData.append("password", data.password);
        formData.append("phone", localState.phone);

        const registerRes = await fetch("http://localhost:8000/api/register", {
          method: "POST",
          body: formData,
        });

        const textReg = await registerRes.text();
        let registerData;
        try {
          registerData = JSON.parse(textReg);
        } catch (err) {
          console.error("non-JSON response:", textReg);
          setError("Server error");
          return;
        }

        if (!registerRes.ok) {
          throw new Error(registerData.message || "Registration failed");
        }

        console.log("User registered:", registerData);
        navigate("/login");
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const isFormValid =
    (step === 1 && localState.phone.trim().length >= 10) ||
    (step === 2 && localState.otp.trim().length === 4);

  return (
    <div className={registeStyle.container}>
      <div className={registeStyle.regsterBox}>
        <div className={registeStyle.numberOfSteps}>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <span className={registeStyle.active}>4</span>
        </div>

        <form onSubmit={handleSubmit}>
          <h3>
            {step === 1 ? "Enter Your Phone Number" : "Verify Your Number"}
          </h3>

          <Link to={"/countinueregister2"} className={registeStyle.backLink}>
            <IoMdArrowBack /> Back
          </Link>

          {error && <p className={registeStyle.error}>{error}</p>}

          {step === 1 ? (
            <>
              <label>Phone Number</label>
              <input
                type="text"
                placeholder="Enter your phone number"
                name="phone"
                value={localState.phone}
                onChange={handleChange}
              />
            </>
          ) : (
            <>
              <p>
                We sent a verification code to{" "}
                <strong>{localState.email}</strong>
              </p>
              <label>Enter OTP</label>
              <input
                type="text"
                name="otp"
                placeholder="Enter OTP"
                value={localState.otp}
                onChange={handleChange}
                maxLength={4}
              />
            </>
          )}

          <button
            type="submit"
            className={`${
              !isFormValid
                ? registeStyle.disabledButton
                : registeStyle.mainButton
            }`}
          >
            <IoIosSend /> {step === 1 ? "Next" : "Verify & Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LastRegisterPage;
