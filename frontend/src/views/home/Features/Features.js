import React from "react";
import styles from "./Features.module.css";

const Features = () => {
  return (
    <>
      <h1 className={styles.heading}>Features And Specifications</h1>
      <div className={styles.features}>
        <div className={styles.one}>
          <h2>Text Analysis Features</h2>
          <div className={styles.columncontainer}>
            <div className={styles.column}>
              <h3>Sentiment Analysis</h3>
              <p>
                Determine whether the sentiment of a text is positive, negative,
                or neutral.
              </p>
            </div>
            <div className={styles.column}>
              <h3>Pre Processing</h3>
              <p>
                Prepare the text data provided to website for accurate sentiment
                analysis.
              </p>
            </div>
          </div>
        </div>
        <div className={styles.two}>
          <h2>Data Input Options</h2>
          <div className={styles.columncontainer}>
            <div className={styles.column}>
              <h3>Text Input</h3>
              <p>
                Allow Users to manually input the text in the system for
                analysis.
              </p>
            </div>
            <div className={styles.column}>
              <h3>File Upload</h3>
              <p>
                Allow Users to upload a database in the system for bulk
                analysis.
              </p>
            </div>
          </div>
        </div>
        <div className={styles.three}>
          <h2>Accurate Results And Performance</h2>
          <div className={styles.columncontainer}>
            <div className={styles.column}>
              <h3>Graphical Representation</h3>
              <p>Generate charts or graphs to visualize sentiment data.</p>
            </div>
            <div className={styles.column}>
              <h3>Real-time Analysis</h3>
              <p>Provide quick results for on-the-fly analysis.</p>
            </div>
            <div className={styles.column}>
              <h3>Bulk Analysis</h3>
              <p>Allow users to analyze multiple reviews simultaneously.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Features;
