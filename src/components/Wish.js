import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import "./Wish.css";

function Wish({ name }) {
  // Track window size for full-screen confetti
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  return (
    <div className="wish-container">
      {/* Full-screen confetti */}
      <Confetti width={windowSize.width} height={windowSize.height} />

      <h1>🎉 Happy Birthday {name}! 🎂</h1>
      <p>May your journey ahead be filled with endless opportunities, 
        remarkable achievements, and the courage to chase your dreams. 
        Here’s to happiness, health, and prosperity in every step you take!</p>

      {/* Balloons and cake side by side */}
      <div className="wish-row">
        <div> 🕯️ 🎂 🕯️</div>
      </div>
    </div>
  );
}

export default Wish;
