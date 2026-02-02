import React, { useState } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/Footer/Footer";
import Hero from "./Hero/Hero";
import Results from "./Result/Results";

function Try() {
  const [enteredText, setEnteredText] = useState("");
  const [predictionResult, setPredictionResult] = useState("");

  const handleTextSubmit = (text, result) => {
    setEnteredText(text);
    setPredictionResult(result);
  };

  return (
    <>
      <Header />
      <Hero onTextSubmit={handleTextSubmit} />
      <Results enteredText={enteredText} predictionResult={predictionResult} />
      <Footer />
    </>
  );
}

export default Try;
