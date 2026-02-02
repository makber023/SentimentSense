import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";

import { doc, setDoc } from "firebase/firestore";
import { auth, checkIfEmailExists, db } from "../../Firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import zxcvbn from "zxcvbn";

import styles from "./Signup.module.css";
import Banner from "../../images/Banner8.png";
import GoogleLogo from "../../images/GoogleLogo.png";

const Signup = () => {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    Username: "",
    Email: "",
    Password: "",
    ConfirmPassword: "",
  });

  const [errorMsg, setErrorMsg] = useState("");

  const [passwordStrength, setPasswordStrength] = useState(0);

  const checkPasswordStrength = (password) => {
    const result = zxcvbn(password);
    return result.score;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrorMsg("");

    if (name === "Password") {
      const strength = checkPasswordStrength(value);
      setPasswordStrength(strength);
    }
  };

  const handleSubmission = async (event) => {
    event.preventDefault();

    if (!formValues.Username || !formValues.Email || !formValues.Password) {
      setErrorMsg("Please fill in all the required fields.");
    } else if (formValues.Password !== formValues.ConfirmPassword) {
      setErrorMsg("Password and Confirm Password do not match.");
    } else {
      const strength = checkPasswordStrength(formValues.Password);

      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          formValues.Email,
          formValues.Password,
        );

        await updateProfile(userCredential.user, {
          displayName: formValues.Username,
        });

        const userDocRef = doc(db, "Users", userCredential.user.uid);
        const userData = {
          username: formValues.Username,
          email: formValues.Email,
          password: formValues.Password,
        };
        await setDoc(userDocRef, userData);

        setFormValues({
          Username: "",
          Email: "",
          Password: "",
        });

        navigate("/");
      } catch (error) {
        setErrorMsg(error.message);
      }
    }
  };

  const handleGoogleSignUp = async () => {
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);

      const emailExists = await checkIfEmailExists(result.user.email);

      if (emailExists) {
        console.log("User already exists with this email.");
        await signInWithEmailAndPassword(auth, result.user.email, "password");
      } else {
        console.log("User signed up with Google:", result.user);
      }
    } catch (error) {
      console.error("Google sign-up error:", error);
    }
  };

  return (
    <div className={styles.box}>
      <div className={styles.right}>
        <img src={Banner} alt="pic" />
      </div>
      <div className={styles.left}>
        <div className={styles.leftbox}>
          <h1>Sign up to SentimentSense</h1>
          <button className={styles.googlebutton} onClick={handleGoogleSignUp}>
            <span>
              <img
                className={styles.GoogleLogo}
                src={GoogleLogo}
                alt="Google Logo"
              />
            </span>
            &nbsp;&nbsp;Sign up with Google
          </button>
          <p style={{ textAlign: "center", color: "grey", fontSize: "14px" }}>
            or sign up with Email
          </p>
          <div className={styles.forms}>
            {errorMsg && (
              <p
                className={styles.errorMsg}
                style={{ fontWeight: "bold", color: "rgb(211, 65, 65)" }}
              >
                {errorMsg}
              </p>
            )}
            <form onSubmit={handleSubmission}>
              <p>Username</p>
              <input
                type="text"
                id="userName"
                name="Username"
                value={formValues.Username}
                onChange={handleInputChange}
              />
              <p>Email</p>
              <input
                type="email"
                id="userEmail"
                name="Email"
                value={formValues.Email}
                onChange={handleInputChange}
              />
              <p>Password</p>
              <input
                type="password"
                id="userPassword"
                name="Password"
                value={formValues.Password}
                onChange={handleInputChange}
              />
              <p>Confirm Password</p>
              <input
                type="password"
                id="userConfirmPassword"
                name="ConfirmPassword"
                value={formValues.ConfirmPassword}
                onChange={handleInputChange}
              />
              <button type="submit" className={styles.signinbutton}>
                Sign up
              </button>
            </form>
          </div>
          <p className={styles.dashboardbutton}>
            Already have an Account?{" "}
            <RouterLink to="/signin">Go To Sign-In</RouterLink>
          </p>
        </div>
      </div>
      <div className={styles.empty}></div>
    </div>
  );
};

export default Signup;
