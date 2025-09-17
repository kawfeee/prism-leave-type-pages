import React, { useState } from "react";
import "../styles/RequiredInfo.css";
import leaveBalOverIcon from "../assets/svg/leaveBalOver.svg";
import infoIcon from "../assets/svg/lboINFO.svg";

const RequiredInfo = ({ onClick, className = "", onYearChange }) => {
  const [year, setYear] = useState("2025");

  const changeYear = (value) => {
    setYear(value);
    if (onYearChange) onYearChange(value);
  };

  return (
    <div className={`required-info ${className}`}>
      <div className="lbo-left" onClick={onClick}>
        <img src={leaveBalOverIcon} alt="" className="required-icon" />
        <span className="required-text">Leave Balance Overview</span>
        <img src={infoIcon} alt="" className="lbo-info-icon" />
      </div>
      <div className="fy-container">
        <span className="fy-label">Financial year</span>
        <label className="fy-radio">
          <input
            type="radio"
            name="fy"
            value="2025"
            checked={year === "2025"}
            onChange={(e) => changeYear(e.target.value)}
          />
          <span>2025</span>
        </label>
        <label className="fy-radio">
          <input
            type="radio"
            name="fy"
            value="2024"
            checked={year === "2024"}
            onChange={(e) => changeYear(e.target.value)}
          />
          <span>2024</span>
        </label>
      </div>
    </div>
  );
};

export default RequiredInfo;
