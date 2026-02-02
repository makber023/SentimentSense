import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import { auth } from "../../Firebase";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import styles from "./SignIn2.module.css";
import Banner from "../../images/Banner8.png";
import GoogleLogo from "../../images/GoogleLogo.png";

const SignIn2 = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    Email: "",
    Password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrorMsg("");
  };

  const handleSubmission = async (event) => {
    event.preventDefault();

    try {
      if (!values.Email || !values.Password) {
        setErrorMsg("Please fill in all the required fields.");
      } else {
        await signInWithEmailAndPassword(auth, values.Email, values.Password);
        navigate("/");
      }
    } catch (error) {
      setErrorMsg("Invalid email or password. Please try again.");
      console.error("Error:", error.message);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      console.log("User logged in with Google:", result.user);
      navigate("/");
    } catch (error) {
      console.error("Google login error:", error);
    }
  };

  const Forgotpasss = () => {
    navigate("/forgotpassword");
  };

  return (
    <div className={styles.box}>
      <div className={styles.empty}></div>
      <div className={styles.left}>
        <div className={styles.leftbox}>
          <h1>Sign in to SentimentSense</h1>
          <button className={styles.googlebutton} onClick={handleGoogleLogin}>
            <span>
              <img
                className={styles.GoogleLogo}
                src={GoogleLogo}
                alt="Google Logo"
              />
            </span>
            &nbsp;&nbsp;Sign in with Google
          </button>
          <p style={{ textAlign: "center", color: "grey", fontSize: "14px" }}>
            or sign in with Email
          </p>
          <div className={styles.forms}>
            <p
              className={styles.errorMsg}
              style={{ fontWeight: "bold", color: "rgb(211, 65, 65)" }}
            >
              {errorMsg}
            </p>
            <form onSubmit={handleSubmission}>
              <p>Email</p>
              <input
                type="email"
                id="userEmail"
                name="Email"
                value={values.Email}
                onChange={handleInputChange}
              />
              <p>Password</p>
              <input
                type="password"
                id="userPassword"
                name="Password"
                value={values.Password}
                onChange={handleInputChange}
              />
              <button type="submit" className={styles.signinbutton}>
                Sign in
              </button>
            </form>
          </div>
          <p className={styles.dashboardbutton}>
            Don't want to Sign In,{" "}
            <RouterLink to="/try-it-out">Try It Out</RouterLink>
          </p>
          <p className={styles.dashboardbutton1}>
            Don't have an Account?,{" "}
            <RouterLink to="/signup">Sign Up</RouterLink>
          </p>
        </div>
      </div>
      <div className={styles.right}>
        <img src={Banner} alt="pic" />
      </div>
    </div>
  );
};

export default SignIn2;
