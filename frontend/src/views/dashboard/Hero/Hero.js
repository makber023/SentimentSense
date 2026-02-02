import React, { useRef, useState } from "react";
import Plot from "react-plotly.js"; // Import Plot from react-plotly.js
import styles from "./Hero.module.css";

const Hero = ({ onResultsUpdate, onTextSubmit }) => {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [userReview, setUserReview] = useState("");
  const [predictionResult, setPredictionResult] = useState("");
  const [lineCount, setLineCount] = useState(0);
  const [sentimentCounts, setSentimentCounts] = useState({});
  const [sentiments, setSentiments] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [pieChartUrl, setPieChartPath] = useState("");

  const handleFileUpload = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFileName(selectedFile.name);
      console.log("Selected file:", selectedFile);
    }
  };

  const handleTextSubmit = () => {
    fetch("http://localhost:5000/analyze-sentiment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ review: userReview }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Received data from server:", data);
        setPredictionResult(data);

        onTextSubmit(userReview, data);
      })
      .catch((error) => {
        console.error("Error analyzing sentiment:", error);
      });
  };

  const handleFileSubmit = () => {
    if (fileName) {
      const formData = new FormData();
      formData.append("file", fileInputRef.current.files[0]);

      fetch("http://localhost:5000/analyze-sentiment-file", {
        method: "POST",
        body: formData,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            return response.json();
          } else {
            throw new Error("Response is not in JSON format");
          }
        })
        .then((data) => {
          console.log(data); // Log the API response to check the data structure
          setLineCount(data.line_count);
          setSentimentCounts(data.sentiment_counts);
          setSentiments(data.sentiments);
          setReviews(data.reviews); // Make sure to set the reviews state if it's available in the API response
          setPieChartPath(data.pie_chart_path);

          onResultsUpdate(
            data.reviews,
            data.sentiments,
            data.line_count,
            data.sentiment_counts,
            data.pie_chart_path
          );
          console.log(data); // Log the API response to check the data structure
        })
        .catch((error) => {
          console.error("Error analyzing sentiment:", error);
        });
    }
  };

  return (
    <div className={styles.hero}>
      <h1>Welcome To SentimentSense👋</h1>
      <h2>
        Harnessing the Power of Text Analysis for Smarter Decision-Making.
      </h2>
      <h3 className={styles.inputheading}>Enter Sentence Below For Analysis</h3>
      <div className={styles.inputcontainer}>
        <input
          type="text"
          placeholder="Enter text for analysis..."
          className={styles.inputstyle}
          value={userReview}
          onChange={(e) => setUserReview(e.target.value)}
        />
        <div className={styles.buttondiv1}>
          <button className={styles.button1} onClick={handleTextSubmit}>
            Submit
          </button>
        </div>
      </div>
      <div className={styles.box}>
        <div className={styles.container}>
          <div className={styles.Review}>
            <p>Review:</p>
            {userReview && <p>{userReview}</p>}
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
      <h3 className={styles.or}>OR</h3>
      <div className={styles.buttondiv}>
        <button className={styles.button} onClick={handleFileUpload}>
          Upload a File!
        </button>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
          accept=".txt"
          size="50000"
        />
        <button className={styles.button} onClick={handleFileSubmit}>
          Predict from File
        </button>
      </div>
      {fileName && (
        <div className={styles.file}>
          <p>
            <b>Selected File: </b>
            {fileName}
          </p>
        </div>
      )}
    </div>
  );
};

export default Hero;
