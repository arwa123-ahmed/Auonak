import React, { useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle, IoIosSend } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";

const LastRegisterPage = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 👈 1 = phone input, 2 = OTP input
  const [registeration, setRegistration] = useState({
    phone: "",
    otp: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegistration((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (step === 1) {
      // تحقق من رقم الهاتف
      if (!registeration.phone.trim()) {
        setError("Please enter your phone number.");
        return;
      }
      if (registeration.phone.length < 10) {
        setError("Phone number must be at least 10 digits.");
        return;
      }

      setError("");
      console.log("Phone number:", registeration.phone);

      // 👇 هنا المفروض تبعتي الكود فعلاً عبر API
      // لكن دلوقتي بس هنغيّر الواجهة:
      setStep(2);
    } else if (step === 2) {
      // تحقق من الكود
      if (!registeration.otp.trim()) {
        setError("Please enter the verification code.");
        return;
      }

      if (registeration.otp.length !== 6) {
        setError("Code must be 6 digits.");
        return;
      }

      setError("");
      console.log("Verification code:", registeration.otp);

      // 👇 بعد التحقق، يروح لصفحة النجاح
      navigate("/success");
    }
  };

  const isFormValid =
    (step === 1 && registeration.phone.trim().length >= 10) ||
    (step === 2 && registeration.otp.trim().length === 6);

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
          <h3>{step === 1 ? "Enter Your Phone Number" : "Verify Your Number"}</h3>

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
                value={registeration.phone}
                onChange={handleChange}
              />
            </>
          ) : (
            <>
              <p>
                We sent a verification code to{" "}
                <strong>{registeration.phone}</strong>
              </p>
              <label>Enter Code</label>
              <input
                type="text"
                name="otp"
                placeholder="Enter 6-digit code"
                value={registeration.otp}
                onChange={handleChange}
                maxLength={6}
              />
            </>
          )}

          <button
            type="submit"
            disabled={!isFormValid}
            className={!isFormValid ? registeStyle.disabledButton : ""}
          >
            <IoIosSend /> {step === 1 ? "Next" : "Verify Code"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LastRegisterPage;
