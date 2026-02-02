import React from "react";
import styles from "./Analysis.module.css";
import Average from "./Average/Average";
import Piechart from "./Piechart/Piechart";

const Analysis = ({ total, count }) => {
  return (
    <div className={styles.Analysis}>
      <div className={styles.Piechart}>
        <Piechart total={total} count={count} />
      </div>
      <div className={styles.Average}>
        <Average total={total} count={count} />
      </div>
    </div>
  );
};

export default Analysis;
