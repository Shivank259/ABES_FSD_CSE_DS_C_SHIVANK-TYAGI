import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  function checkFeedback() {
    const lower = text.toLowerCase();

    if (lower.includes("bad") || lower.includes("slow")) {
      setResult("Concerns");
    } else if (lower.includes("good") || lower.includes("supportive")) {
      setResult("Appreciation");
    } else {
      setResult("Suggestions");
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>Vibe Check</h1>

      <input
        type="text"
        placeholder="Write feedback here"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <button onClick={checkFeedback}>Check</button>

      <h2>Result: {result}</h2>
    </div>
  );
}

export default App;
