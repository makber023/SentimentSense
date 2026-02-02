import React, { useState } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/Footer/Footer";
import Hero from "./Hero/Hero";
import Analysis from "./Analysis/Analysis";
import Table from "./Table/Table";

function Dashboard() {
  const [enteredText, setEnteredText] = useState("");
  const [tableResults, setTableResults] = useState([]);
  const [predictionResult, setPredictionResult] = useState([]);
  const [total, setTotal] = useState([]);
  const [count, setCount] = useState([]);

  const updateTableResults = (
    results,
    sentiments,
    line_count,
    sentiment_counts
  ) => {
    setTableResults(results);
    setPredictionResult(sentiments);
    setTotal(line_count);
    setCount(sentiment_counts);
  };

  const handleTextSubmit = (text, result) => {
    setEnteredText(text);
    setPredictionResult(result);
  };

  return (
    <>
      <Header />
      <Hero
        onResultsUpdate={updateTableResults}
        onTextSubmit={handleTextSubmit}
      />
      <Analysis total={total} count={count} />
      <Table results={tableResults} predictionResult={predictionResult} />
      <Footer />
    </>
  );
}

export default Dashboard;
