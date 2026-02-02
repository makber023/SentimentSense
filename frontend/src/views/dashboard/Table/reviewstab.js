import React from "react";
import styles from "./Table.module.css";

const Reviewstab = ({ data }) => {
  return (
    <>
      {/* <div className={styles.reviewstab}>
        {data.map((item, index) => {
          const sentimentClass =
            item.sentimentAnalysis === "positive"
              ? styles.positive
              : item.sentimentAnalysis === "negative"
              ? styles.negative
              : styles.neutral;

          return (
            <div
              key={index}
              className={`${styles.singlereview} ${sentimentClass}`}
              style={{
                backgroundColor:
                  item.sentimentAnalysis === "Positive"
                    ? "#388E3C"
                    : item.sentimentAnalysis === "Negative"
                    ? "#B30000"
                    : item.sentimentAnalysis === "Neutral"
                    ? "#B0BEC5"
                    : "transparent",
                color:
                  item.sentimentAnalysis === "Positive"
                    ? "#fff"
                    : item.sentimentAnalysis === "Negative"
                    ? "#fff"
                    : item.sentimentAnalysis === "Neutral"
                    ? "#000"
                    : "transparent",
                boxShadow:
                  item.sentimentAnalysis === "Positive"
                    ? "2px 4px 4px rgba(56, 142, 60, 0.9)"
                    : item.sentimentAnalysis === "Negative"
                    ? "2px 4px 4px rgba(179, 0, 0, 0.9)"
                    : item.sentimentAnalysis === "Neutral"
                    ? "2px 4px 4px rgba(176, 190, 197, 0.9)"
                    : "transparent",
              }}
            >
              {item.sampleSentence}
            </div>
          );
        })}
      </div> */}
      <h2 className={styles.reviewheading}>Reviews Result</h2>
      <div className={styles.reviewstab}>
        {data.map((item, index) => {
          const sentimentClass =
            item.sentimentAnalysis === "positive"
              ? styles.positive
              : item.sentimentAnalysis === "negative"
              ? styles.negative
              : styles.neutral;

          return (
            <div
              key={index}
              className={`${styles.singlereview} ${sentimentClass}`}
              style={{
                color:
                  item.sentimentAnalysis === "Positive"
                    ? "#000"
                    : item.sentimentAnalysis === "Negative"
                    ? "#000"
                    : item.sentimentAnalysis === "Neutral"
                    ? "#B0BEC5"
                    : "transparent",
                backgroundColor:
                  item.sentimentAnalysis === "Positive"
                    ? "#3fa744"
                    : item.sentimentAnalysis === "Negative"
                    ? "#a60000"
                    : item.sentimentAnalysis === "Neutral"
                    ? "#0f0f0d"
                    : "transparent",
                
              }}
            >
              {item.sampleSentence}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Reviewstab;
