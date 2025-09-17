import React from "react";
import "../styles/LeaveCards.css";

const LeaveCards = ({ leaveData = null, onCardClick = null }) => {
  // Default data structure for frontend development
  // This will be replaced by backend data when integrated
  const defaultLeaveData = [
    {
      id: "casual-leave",
      title: "Casual Leave (CL)",
      days: 5,
      backgroundColor: "#E8F4FD", // Light blue/lavender
      type: "casual"
    },
    {
      id: "service-leave",
      title: "Service Leave (SL)",
      days: 5,
      backgroundColor: "#F3E8FD", // Light purple/pink
      type: "service"
    },
    {
      id: "privilege-leave",
      title: "Privilege Leave (PL)",
      days: 0,
      backgroundColor: "#E8F8E8", // Light green
      type: "privilege"
    },
    {
      id: "additional-wfh",
      title: "Additional WFH",
      days: 12,
      backgroundColor: "#FFF8E1", // Light yellow/cream
      type: "wfh"
    },
    {
      id: "long-service-leave",
      title: "Long Service Leave",
      days: 5,
      backgroundColor: "#FCE4EC", // Light pink
      type: "long-service"
    },
    {
      id: "service-leave-pl",
      title: "Service Leave (PL)",
      days: 12,
      backgroundColor: "#E8F4FD", // Light blue/lavender (same as first)
      type: "service-pl"
    },
    {
      id: "maternity-leave",
      title: "Maternity Leave",
      days: 182,
      backgroundColor: "#E8F8E8", // Light green (same as third)
      type: "maternity",
      hasActionButton: true
    }
  ];

  // Use backend data if provided, otherwise use default data
  const data = leaveData || defaultLeaveData;

  const handleCardClick = (leaveType) => {
    if (onCardClick) {
      onCardClick(leaveType);
    } else {
      console.log(`${leaveType.title} clicked - ${leaveType.days} days available`);
    }
  };

  return (
    <div className="leave-cards-container">
      {data.map((leave) => (
        <div
          key={leave.id}
          className="leave-card"
          style={{ backgroundColor: leave.backgroundColor }}
          onClick={() => handleCardClick(leave)}
        >
          <div className="leave-card-content">
            <h3 className="leave-title">{leave.title}</h3>
            <p className="leave-days">{leave.days} days</p>
          </div>
          {leave.hasActionButton && (
            <div className="leave-action-button">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 4L10 8L6 12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LeaveCards;
