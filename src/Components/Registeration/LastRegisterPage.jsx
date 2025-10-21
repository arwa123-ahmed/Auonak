import React, { useState } from "react";
import registeStyle from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoMdArrowBack } from "react-icons/io";
import { IoIosSend } from "react-icons/io";

const LastRegisterPage = () => {
  const navigate = useNavigate();

  const [registeration, setRegistration] = useState({
    phone: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegistration((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegisteration = (e) => {
    e.preventDefault();

    const { phone } = registeration;

    // check empty fields
    if (!phone.trim()) {
      setError("All fields are required.");
      return;
    }

    // optional: check password length
    if (phone.length < 20) {
      setError("Please enter a correct number");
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
          <IoIosCheckmarkCircle size={40} color="#00bc7d" />
          <span className={registeStyle.arrowline}></span>
          <span className={registeStyle.active}>4</span>
        </div>

        <form onSubmit={handleRegisteration}>
          <h3>Create Account</h3>

          <Link to={"/countinueregister2"} className={registeStyle.backLink}>
            <IoMdArrowBack /> Back
          </Link>

          {error && <p className={registeStyle.error}>{error}</p>}

          {/* phone */}
          <label>Email</label>
          <input
            type="text"
            placeholder="Enter your phone number"
            name="phone"
            value={registeration.phone}
            onChange={handleChange}
          />

          <button>
            {" "}
            <IoIosSend /> Next{" "}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LastRegisterPage;
