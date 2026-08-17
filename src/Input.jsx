const Input = ({
  value,
  suggestion,
  suggestions,
  selectedIndex,
  selectedCity,
  handleChange,
  handleKeyDown,
  selectCity,
  hint,
}) => {
  const remainingText = suggestion?.slice(value.length) || "";

  return (
    <div className="input-container">
      <div className="input-wrapper">
        {!value && <label htmlFor="city-input">{hint}</label>}

        {value && suggestion && (
          <div className="suggestion-layer">
            <span className="typed-text">{value}</span>

            <span className="remaining-text">{remainingText}</span>
          </div>
        )}

        <input
          id="city-input"
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck="false"
        />

        {value && suggestions.length > 0 && (
          <div className="suggestions-list">
            {suggestions.map((city, index) => (
              <button
                key={city}
                className={`suggestion-item ${
                  index === selectedIndex ? "active" : ""
                } ${selectedCity === city ? "selected" : ""}`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectCity(city);
                }}
              >
                <span className="city-icon">📍</span>

                <span className="city-name">
                  <strong>{city.slice(0, value.length)}</strong>

                  {city.slice(value.length)}
                </span>

                {index === selectedIndex && (
                  <span className="enter-icon">↵</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Input;
