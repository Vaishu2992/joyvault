import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NameInput from "./components/NameInput";
import Surprise from "./components/Surprise";
import Wish from "./components/Wish";
import './App.css';

function App() {
  const [name, setName] = useState("");

  return (
    <Router>
      <Routes>
        <Route path="/" element={<NameInput setName={setName} />} />
        <Route path="/surprise" element={<Surprise name={name} />} />
        <Route path="/wish" element={<Wish name={name} />} />
      </Routes>
    </Router>
  );
    
}

export default App;
