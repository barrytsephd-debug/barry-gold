
import React, { useState } from 'react';
import './App.css';

function App() {
  const [randomNumber, setRandomNumber] = useState<number | null>(null);

  const generateRandomNumber = () => {
    const newRandomNumber = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(newRandomNumber);
  };

  return (
    <div className="container">
      <h1>Random Number Generator</h1>
      <div className="random-number-display">
        {randomNumber !== null ? randomNumber : 'Click the button to generate a number'}
      </div>
      <button className="generate-button" onClick={generateRandomNumber}>
        Generate Number
      </button>
    </div>
  );
}

export default App;
