import React from "react";
import styles from "./Piechart.module.css";
import Chart from "./Chart";

const Piechart = ({ total, count }) => {
  const labels = [
    { label: "Positive", color: "#388E3C" },
    { label: "Negative", color: "#B30000" },
    { label: "Neutral", color: "#B0BEC5" },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.txt}>
        {labels.map((item, index) => (
          <div key={index} className={styles.colorlabel}>
            <div
              className={styles.colorsquare}
              style={{ backgroundColor: item.color }}
            ></div>
            <div className={styles.labeltext}>{item.label}</div>
          </div>
        ))}
      </div>
      <div className={styles.chart}>
        <Chart total={total} count={count} />
      </div>
    </div>
  );
};

export default Piechart;
