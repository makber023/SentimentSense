import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../images/Logo-Dark.png";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer>
      <div className={styles.logo}>
        <img src={Logo} alt="Logo" />
      </div>
      <div className={styles.menu}>
        <ul>
          <li>
            <a href="\">Home</a>
          </li>
          <li>
            <a href="\dashboard">Dashboard</a>
          </li>
          <li>
            <a href="\about">About</a>
          </li>
          <li>
            <a href="\try-it-out">Try It Out</a>
          </li>
        </ul>
      </div>
      <div className={styles.text}>
        <p>Nurturing Insights & Uncovering Emotions!</p>
        <p>Your Destination for Sentiment Analysis Excellence.</p>
      </div>
      <div className={styles.copyright}>
        <p>Copyright © 2023 SentimentSense | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
