import React, { useEffect, useRef, useState } from "react";
import './App.css'

const App = () => {

  // --- Sentence List ---
  const sentences = [
    "Kese hai coders, web development start kare with react js and then node js and express js karo uske baad mongo db padho !!",
    "Coding karo, microsoft jao placement lao maze karo !!",
    "Typing Speed is must in tech interview's, so I will improve my typing you also improve your best of luck bro !!"
  ];

  // --- States ---
  const [text, setText] = useState("");
  const [input, setInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [result, setResult] = useState(null);
  const [resultHistory, setResultHistory] = useState([]);
  const [timer, setTimer] = useState(60);

  const inputRef = useRef(null);

  // --- Load Sentence ---
  useEffect(() => {
    resetTest();
  }, []);

  // --- Countdown Logic ---
  useEffect(() => {
    let interval;
    if (startTime && !endTime && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }

    if (timer === 0 && !result) {
      calculateResult(startTime, new Date(), true);
    }

    return () => clearInterval(interval);
  }, [startTime, timer, endTime, result]);

  // --- Reset Test Function ---
  const resetTest = () => {
    const random = sentences[Math.floor(Math.random() * sentences.length)];
    setText(random);
    setInput("");
    setStartTime(null);
    setEndTime(null);
    setResult(null);
    setTimer(60);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  // --- Handle Typing ---
  const handleChange = (e) => {
    const val = e.target.value;
    setInput(val);

    if (!startTime && val.length > 0) {
      setStartTime(new Date());
    }

    if (val === text) {
      const end = new Date();
      setEndTime(end);
      calculateResult(startTime, end);
    }
  };

  // --- Result Calculation ---
  const calculateResult = (start, end, isTimeout = false) => {
    const timeTaken = (end - start) / 1000;
    const words = text.trim().split(" ").length;
    const wpm = Math.round((words / timeTaken) * 60);

    const correctChars = input.split("").filter((ch, i) => ch === text[i]).length;
    const accuracy = Math.round((correctChars / text.length) * 100);

    const res = {
      speed: isTimeout ? 0 : wpm,
      accuracy,
      time: isTimeout ? 60 : timeTaken.toFixed(2),
    };

    setResult(res);
    setResultHistory((prev) => [res, ...prev]);
  };

  // --- Highlight Text ---
  const getHighlightedText = () => {
    return text.split("").map((char, idx) => {
      const typed = input[idx];

      let className = "";
      if (typed === char) className = "correct";
      else if (typed !== undefined) className = "incorrect";

      return (
        <span key={idx} className={className}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="container">
      <h1>💻 Typing Speed Test App</h1>
      <p className="timer">⏳ Time Left: {timer}</p>

      <div className="box">
        <p className="quote">{getHighlightedText()}</p>

        <textarea
          ref={inputRef}
          className="input"
          placeholder="Start Typing Here..."
          value={input}
          onChange={handleChange}
          disabled={result || timer === 0}
        />

        {result ? (
          <div className="result">
            <p>Speed: <b>{result.speed}</b> WPM</p>
            <p>Accuracy: <b>{result.accuracy}</b>%</p>
            <p>Time Taken: <b>{result.time}</b> Seconds</p>
            <button onClick={resetTest}>Try Again!</button>
          </div>
        ) : (
          <p className="instruction">Type the above sentence to test your speed.</p>
        )}
      </div>

      {resultHistory.length > 0 && (
        <div className="history">
          <h3>Past Results</h3>
          <ul>
            {resultHistory.map((r, i) => (
              <li key={i}>
                <b>{i + 1}.</b> Speed: {r.speed} WPM | Accuracy: {r.accuracy}% | Time: {r.time}s
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default App;