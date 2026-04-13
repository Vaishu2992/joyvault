import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Surprise.css";

function Surprise({ name }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  return (
    <div className="surprise-container">
      <h2>Hi {name}, are you ready for a surprise?</h2>
      <div className="surprise-buttons">
        <button onClick={() => navigate("/wish")}>Yes</button>
        <button onClick={() => setMessage("😢 You will miss something special... Please go for YES!")}>
          No
        </button>
      </div>
      {message && <p style={{ color: "red" }}>{message}</p>}
    </div>
  );
}

export default Surprise;
