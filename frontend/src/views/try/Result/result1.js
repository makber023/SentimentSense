import React from "react";
import styles from "./Results.module.css";

const Results = ({ enteredText }) => {
  return (
    <div className={styles.box}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div className={styles.Review}>
            <p>Review</p>
          </div>
          <div className={styles.sentiment}>
            <p>Sentiment</p>
          </div>
        </div>
        <div className={styles.results}>
          <div className={styles.result}>
            {enteredText && <p>{enteredText}</p>}
          </div>
          <div className={styles.sentimentresult}>
            <p>Positive</p>
          </div>
        </div>
        <p className={styles.signin}>
          Want to perform sentiment analysis on multiple reviews simultaneously,{" "}
          <a href="\signin">Sign In</a> to SentimentSense Now!
        </p>
      </div>
    </div>
  );
};

export default Results;
