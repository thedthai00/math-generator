import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { Button } from "@canva/app-ui-kit";
import { addElementAtCursor } from "@canva/design";

const App = () => {
  const [question, setQuestion] = useState("");

  const generateQuestion = () => {
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    const q = `${a} + ${b} = _____`;
    setQuestion(q);
  };

  const addToCanvas = async () => {
    await addElementAtCursor({
      type: "text",
      children: [question],
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Math Generator</h2>

      <Button onClick={generateQuestion}>
        Generate Question
      </Button>

      {question && (
        <>
          <p style={{ marginTop: 20 }}>{question}</p>
          <Button onClick={addToCanvas}>
            Add to Canva
          </Button>
        </>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(<App />);