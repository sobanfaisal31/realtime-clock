import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());
  const [theme, setTheme] = useState("light-mode");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const hours = time.getHours();
    const themeMode = hours >= 6 && hours < 18 ? "light-mode" : "dark-mode";
    setTheme(themeMode);

    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(themeMode);
  }, [time]);

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: true,
  });

  return (
    <div className="container">
      <div className="clock-box">
        <h2 className="date">{formattedDate}</h2>
        <h1 className="time">{formattedTime}</h1>
        <p className="mode-text">
          Automatic Day/Night Mode Based on Time ⏱
        </p>
      </div>
    </div>
  );
}

export default App;
