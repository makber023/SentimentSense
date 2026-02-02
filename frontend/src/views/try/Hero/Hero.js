import React, { useState } from "react";
import styles from "./Hero.module.css";

const Hero = ({ onTextSubmit }) => {
  const [text, setText] = useState("");
  const [userReview, setUserReview] = useState("");
  const [predictionResult, setPredictionResult] = useState("");

  const handleInputChange = (event) => {
    setText(event.target.value);
  };

  const handleTextSubmit = () => {
    // Send the review to the Flask server
    fetch("http://localhost:5000/analyze-sentiment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ review: userReview }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Received data from server:", data);
        setPredictionResult(data);

        onTextSubmit(userReview, data);
      })
      .catch((error) => {
        console.error("Error analyzing sentiment:", error);
      });
  };

  return (
    <div className={styles.hero}>
      <h1>Welcome To SentimentSense👋</h1>
      <h2>
        Harnessing the Power of Text Analysis for Smarter Decision-Making.
      </h2>
      <h3 className={styles.inputheading}>Enter Text Below For Analysis</h3>
      <div className={styles.inputcontainer}>
        <input
          type="text"
          id="text"
          placeholder="Enter text for analysis..."
          className={styles.inputstyle}
          value={userReview}
          onChange={(e) => setUserReview(e.target.value)}
        />
      </div>
      <div className={styles.buttondiv} onClick={handleTextSubmit}>
        <button className={styles.button}>Submit</button>
      </div>
    </div>
  );
};

export default Hero;
