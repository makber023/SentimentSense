import React from "react";
import styles from "./Results.module.css";
import Picture from "../../../images/Banner.png";

const Results = ({ enteredText, predictionResult }) => {
  return (
    <>
      <div className={styles.box}>
        <div className={styles.container}>
          <div className={styles.Review}>
            <p>Review:</p>
            {enteredText && <p>{enteredText}</p>}
          </div>
          <div className={styles.sentiment}>
            <p>Result:</p>
            {predictionResult ? (
              <p>{`"${predictionResult}"`}</p>
            ) : (
              <p>{`"No result yet"`}</p>
            )}
          </div>
        </div>
      </div>
      <div className={styles.picture}>
        <img src={Picture} alt="Banner" />
      </div>
      <div className={styles.signin}>
        <p>Your Journey Shouldn't End Here.</p>
        <p>Perform Sentiment Analysis on Multiple Reviews simultaneously.</p>
        <p>
          <a href="\signin">Signin</a> to SentimentSense Now!
        </p>
      </div>
    </>
  );
};

export default Results;
