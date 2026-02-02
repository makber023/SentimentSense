import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Hero.module.css";
import Banner from "../../../images/Banner1.png";

const Hero = () => {
  const navigate = useNavigate();

  const openDashboard = () => {
    navigate("/try-it-out");
  };

  return (
    <div className={styles.hero}>
      <div className={styles.text}>
        <h2>Analyzing Emotions Made Simpler</h2>
        <h1>SentimentSense</h1>
        <p>🚀 Empower Your Insights 💡</p>
        <p>
          Our advanced sentiment analysis tool empowers you to decode the
          feelings behind every sentence and spreadsheet, providing insights
          that matter.
        </p>
        <p>Get Started Now!</p>
        <button onClick={openDashboard}>Try It Out!</button>
      </div>
      <div className={styles.pic}>
        <img src={Banner} alt="Banner" />
      </div>
    </div>
  );
};

export default Hero;
