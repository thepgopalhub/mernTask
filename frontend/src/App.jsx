import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./Login";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  // Fetch questions ONLY after login
  useEffect(() => {
    if (loggedIn) {
      fetch("http://localhost:5000/api/test/questions")
        .then(res => res.json())
        .then(setQuestions);
    }
  }, [loggedIn]);

  const submitTest = () => {
    fetch("http://localhost:5000/api/test/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    })
      .then(res => res.json())
      .then(setResult);
  };

  // 🔐 Login first
  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  // 📊 Result page
  if (result) {
    return (
      <div className="container">
        <h2>Score: {result.score} / {result.total}</h2>

        <div className="result">
          <h3>Strengths</h3>
          <ul>
            {result.report.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>

          <h3>Weaknesses</h3>
          <ul>
            {result.report.weaknesses.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>

          <p>{result.report.suggestion}</p>
        </div>
        <button
  onClick={() => {
    localStorage.removeItem("token");
    window.location.reload();
  }}
>
  Logout
</button>

      </div>
    );
  }

  // 📝 Test page
  return (
    <div className="container">
      <h1>Class 8 Science Online Test</h1>

      {questions.map((q, i) => (
        <div className="question" key={i}>
          <p><b>Q{i + 1}. {q.q}</b></p>

          <div className="options">
            {q.options.map((op, idx) => (
              <label key={idx}>
                <input
                  type="radio"
                  name={`question-${i}`}
                  onChange={() => {
                    const a = [...answers];
                    a[i] = idx;
                    setAnswers(a);
                  }}
                />{" "}
                {op}
              </label>
            ))}
          </div>
        </div>
      ))}

      <button onClick={submitTest}>Submit Test</button>
    </div>
  );
}
