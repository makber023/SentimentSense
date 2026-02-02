import React from "react";
import styles from "./About.module.css";
import Header from "../../components/header/Header";
import Footer from "../../components/Footer/Footer";
import Muneeb from "../../images/muneeb.png";
import Akber from "../../images/Akber.jpg";

function About() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.txt}>
          <h1>SentimentSense</h1>
          <div className={styles.description}>
            <p>
              An Innovative, AI-powered solution designed to improve businesses
              and companies offering services and products through accurately
              detecting and analyzing sentiments expressed in customer reviews.
            </p>
          </div>
          <h2>Team</h2>
          <div className={styles.admins}>
            <div className={styles.admin}>
              <img src={Akber} alt="Admin 1" />
              <h3>Muhammad Akber</h3>
              <p>BS-IT(8A)</p>
              <h3>Expertise</h3>
              <p>React JS, CSS, Flask</p>
            </div>
            <div className={styles.admin}>
              <img src={Muneeb} alt="Admin 2" />
              <h3>Muhammad Muneeb</h3>
              <p>BS-IT(8A)</p>
              <h3>Expertise</h3>
              <p>HTML, CSS, Python, Flask</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
