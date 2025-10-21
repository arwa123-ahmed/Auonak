import React, { useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";
import { IoIosSend } from "react-icons/io";

const LastRegisterPage = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 => enter phone, 2 => verify code
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  const handlePhoneSubmit = (e) => {
    e.preventDefault();

    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (phone.length < 11) {
      setError("Please enter a valid phone number.");
      return;
    }

    setError("");
    // simulate sending verification code
    console.log("Verification code sent to:", phone);
    setStep(2);
  };

  const handleCodeChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      if (value && index < 5) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleVerificationSubmit = (e) => {
    e.preventDefault();
    const verificationCode = code.join("");

    if (verificationCode.length < 6) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    setError("");
    console.log("Code verified successfully:", verificationCode);
    navigate("/success"); // or next step
  };

  return (
    <div className={registeStyle.container}>
      <div className={registeStyle.regsterBox}>
        {/* Progress bar */}
        <div className={registeStyle.numberOfSteps}>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <span className={registeStyle.active}>4</span>
        </div>

        <h3>Create Account</h3>

        <Link to={"/countinueregister2"} className={registeStyle.backLink}>
          <IoMdArrowBack /> Back
        </Link>

        {/* STEP 1-> ENTER PHONE */}
        {step === 1 && (
          <form onSubmit={handlePhoneSubmit} className={registeStyle.phoneForm}>
            {error && <p className={registeStyle.error}>{error}</p>}

            <label>Mobile Number</label>
            <input
              type="text"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <button type="submit" className={registeStyle.nextBtn}>
              <IoIosSend /> Next
            </button>
          </form>
        )}

        {/* STEP 2: VERIFICATION CODE */}
        {step === 2 && (
          <form
            onSubmit={handleVerificationSubmit}
            className={registeStyle.verifyForm}
          >
            <label>Mobile Number</label>
            <input type="text" value={phone} disabled />

            <div className={registeStyle.successBox}>
              <IoIosCheckmarkCircle color="#00bc7d" size={20} />
              <span>
                Verification code sent to <strong>{phone}</strong>
              </span>
            </div>

            <label>Enter Verification Code</label>
            <p>Enter the 6-digit code sent to your mobile number</p>

            <div className={registeStyle.codeContainer}>
              {code.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleCodeChange(e.target.value, index)}
                  className={registeStyle.codeInput}
                />
              ))}
            </div>

            {error && <p className={registeStyle.error}>{error}</p>}

            <button type="submit" className={registeStyle.doneBtn}>
              Done
            </button>

            <p className={registeStyle.resend}>Resend Code</p>
          </form>
        )}
      </div>
    </div>
  );
};

export default LastRegisterPage;
