import { useEffect, useState } from "react";

import Input from "./Input";
import cities from "./cities.json";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const suggestions = inputValue
    ? cities.filter((city) => city.startsWith(inputValue)).slice(0, 5)
    : [];

  const suggestion = suggestions[0] || "";

  const handleChange = (e) => {
    setInputValue(e.target.value);
    setSelectedCity("");
    setSelectedIndex(0);
  };

  const selectCity = (city) => {
    setInputValue(city);
    setSelectedCity(city);
  };

  const handleKeyDown = (e) => {
    if (!suggestions.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();

      setSelectedIndex((prev) =>
        prev === suggestions.length - 1 ? 0 : prev + 1,
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();

      setSelectedIndex((prev) =>
        prev === 0 ? suggestions.length - 1 : prev - 1,
      );
    }

    if (e.key === "ArrowRight" || e.key === "Tab" || e.key === "Enter") {
      e.preventDefault();
      selectCity(suggestions[selectedIndex]);
    }

    if (e.key === "Escape") {
      setInputValue("");
      setSelectedCity("");
      setSelectedIndex(0);
    }
  };

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <button
        className="theme-button"
        onClick={() => setDarkMode((prev) => !prev)}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div className="city-card">
        <div className="icon">🌍</div>

        <h1>Find a City</h1>

        <p className="subtitle">Start typing to find your city</p>

        <Input
          value={inputValue}
          suggestion={suggestion}
          suggestions={suggestions}
          selectedIndex={selectedIndex}
          selectedCity={selectedCity}
          handleChange={handleChange}
          handleKeyDown={handleKeyDown}
          selectCity={selectCity}
          hint="Enter your city..."
        />

        <div className="keyboard-hints">
          <div className="hint-item">
            <span className="key">↑</span>
            <span className="key">↓</span>
            <span>Navigate</span>
          </div>

          <div className="hint-item">
            <span className="key">Enter</span>
            <span>Select</span>
          </div>

          <div className="hint-item">
            <span className="key">Esc</span>
            <span>Clear</span>
          </div>
        </div>

        {inputValue && !suggestions.length && (
          <div className="no-result">
            <span>✕</span>
            <p>No city found</p>
          </div>
        )}

        {selectedCity && (
          <div className="selected-city">
            <span>📍</span>

            <div>
              <small>Selected city</small>
              <strong>{selectedCity}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
