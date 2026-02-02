import React from "react";
import styles from "./Average.module.css";

const Average = ({ total, count }) => {
  const colorMap = {
    Positive: "#388E3C",
    Negative: "#B30000",
    Neutral: "#B0BEC5",
  };

  // Define the order in which you want to display the sentiments
  const sentimentOrder = ["Positive", "Negative", "Neutral"];

  return (
    <div className={styles.container}>
      <div className={styles.reviews}>
        <h2>Total Reviews</h2>
        <p style={{ color: "#BBD5ED" }}> {total}</p>
      </div>
      <div className={styles.reviewcontainer}>
        {sentimentOrder.map((sentiment) => (
          <div key={sentiment} className={styles.reviews}>
            <h2>{sentiment} Reviews</h2>
            <p style={{ color: colorMap[sentiment] }}>{count[sentiment]}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Average;
