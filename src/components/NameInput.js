import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NameInput.css";

function NameInput({ setName }) {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (input.trim()) {
      setName(input);
      navigate("/surprise");
    }
  };

  return (
    <div className="name-container">
      <h2>Enter Your Name</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your name..."
      />
      <button onClick={handleSubmit}>Continue</button>
    </div>
  );
}

export default NameInput;
