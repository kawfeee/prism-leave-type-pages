import React, { useRef, useState } from "react";
import "../styles/ApplyCancelLeaveForm.css";
import datePickerIcon from "../assets/svg/datePicker.svg";
import viewPolIcon from "../assets/svg/viewPol.svg";
import addLLIcon from "../assets/svg/addLL.svg";
import noteIcon from "../assets/svg/note.svg";
import noteCloseIcon from "../assets/svg/noteClose.svg";
import applyCancelIcon from "../assets/svg/applyCancel.svg";

import { useNavigate } from "react-router-dom";

const ApplyCancelLeaveForm = ({ onSubmit, onCancel, initialLeaveType }) => {
  const [form, setForm] = useState({
    requestType: "apply",
    dayType: "full",
    leaveType: initialLeaveType || "out-of-office",
    subCategory: "team-bonding",
    fromDate: "2025-08-08",
    toDate: "2025-08-08",
    ack: true,
    reason: "Work on Weekend for Project deployment",
    comment:
      "I have an important personal matter to attend at my Home town.",
  });

  const update = (field, value) => setForm({ ...form, [field]: value });
  const navigate = useNavigate();

  const fromRef = useRef(null);
  const toRef = useRef(null);

  const openPicker = (ref) => {
    const input = ref.current;
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  const [showNote, setShowNote] = useState(false);
  const hideSubCategories = form.leaveType === "long-service-leave";
  const isCompassionate = form.leaveType === "compassionate-bereavement";
  const isRestricted = form.leaveType === "restricted-flexi-holiday";

  const submit = (e) => {
    e.preventDefault();
    onSubmit ? onSubmit(form) : console.log("submit", form);
  };

  return (
    <div className="acl-panel">
      <div className="acl-header">
        <div className="acl-title-row">
          <img src={applyCancelIcon} alt="" className="acl-title-icon" />
          <h3>Apply/Cancel Leave</h3>
        </div>
      </div>

      <form className="acl-form" onSubmit={submit}>
        <div className="acl-grid">
          <div className="acl-field">
            <label>Request Type</label>
            <div className="acl-radio-row">
              <label className="acl-radio">
                <input
                  type="radio"
                  name="rt"
                  checked={form.requestType === "apply"}
                  onChange={() => update("requestType", "apply")}
                />
                <span>Apply Leave</span>
              </label>
              <label className="acl-radio">
                <input
                  type="radio"
                  name="rt"
                  checked={form.requestType === "cancel"}
                  onChange={() => update("requestType", "cancel")}
                />
                <span>Cancel Leave</span>
              </label>
            </div>
          </div>

          <div className="acl-field">
            <label>Day Type</label>
            <div className="acl-radio-row">
              <label className="acl-radio">
                <input
                  type="radio"
                  name="dt"
                  checked={form.dayType === "full"}
                  onChange={() => update("dayType", "full")}
                />
                <span>Full day (s)</span>
              </label>
              <label className="acl-radio">
                <input
                  type="radio"
                  name="dt"
                  checked={form.dayType === "first"}
                  onChange={() => update("dayType", "first")}
                />
                <span>First Half</span>
              </label>
              <label className="acl-radio">
                <input
                  type="radio"
                  name="dt"
                  checked={form.dayType === "second"}
                  onChange={() => update("dayType", "second")}
                />
                <span>Second Half</span>
              </label>
            </div>
          </div>

          <button
            type="button"
            className="acl-note-toggle"
            onClick={() => setShowNote(true)}
            aria-label="Show note"
          >
            <img src={noteIcon} alt="" />
            <span className="acl-note-label">Note</span>
          </button>

          {showNote && (
            <div className="acl-note">
              <div className="acl-note-inner">
                <div className="acl-note-header">
                  <strong>Note:</strong>
                  <button
                    type="button"
                    className="acl-note-close"
                    aria-label="Close note"
                    onClick={() => setShowNote(false)}
                  >
                    <img src={noteCloseIcon} alt="Close" />
                  </button>
                </div>
                <p>
                  • For any official work / Team Bonding activity / Conference /
                  Training / Annual Health Check-up / All hands Meet / Meetings /
                  Court Visits / Field Testing / S/W Competency Tests etc.
                  (Reason to be verified by HR)
                </p>
              </div>
            </div>
          )}

          <div className="acl-field">
            <label>Leave Type</label>
            <div className="acl-select">
              <select
                value={form.leaveType}
                onChange={(e) => {
                  const v = e.target.value;
                  update("leaveType", v);
                  // navigate to dedicated routes for specific types
                  if (v === "long-service-leave") navigate("/leave/long-service");
                  else if (v === "compassionate-bereavement") navigate("/leave/compassionate");
                  else if (v === "restricted-flexi-holiday") navigate("/leave/restricted-flexi");
                  else if (v === "comp-off") navigate("/leave/comp-off");
                }}
              >
                <option value="out-of-office">Out of Office</option>
                <option value="long-service-leave">Long Service Leave</option>
                <option value="compassionate-bereavement">
                  Compassionate / Bereavement Leave
                </option>
                <option value="restricted-flexi-holiday">
                  Restricted Holiday / Flexi Holiday
                </option>
                <option value="comp-off">Comp off</option>
              </select>
            </div>
          </div>

          {isCompassionate && (
            <div className="acl-field">
              <label>Relation</label>
              <div className="acl-select">
                <select
                  value={form.relation || ""}
                  onChange={(e) => update("relation", e.target.value)}
                >
                  <option value="" disabled>
                    Select relation
                  </option>
                  <option value="spouse">Spouse</option>
                  <option value="parent">Parent</option>
                  <option value="child">Child</option>
                  <option value="sibling">Sibling</option>
                  <option value="grandparent">Grandparent</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          )}

          {!hideSubCategories && !isCompassionate && !isRestricted && (
            <div className="acl-field">
              <label>Sub Categories</label>
              <div className="acl-select">
                <select
                  value={form.subCategory}
                  onChange={(e) => update("subCategory", e.target.value)}
                >
                  <option value="team-bonding">Team Bonding Activity</option>
                </select>
              </div>
            </div>
          )}

          <div className="acl-row-two">
            {!isRestricted && (
              <div className="acl-field">
                <label>From Date</label>
                <div className="acl-input-icon">
                  <input
                    ref={fromRef}
                    type="date"
                    value={form.fromDate}
                    onChange={(e) => update("fromDate", e.target.value)}
                  />
                  <button
                    type="button"
                    className="acl-cal-btn"
                    aria-label="Open from date picker"
                    onClick={() => openPicker(fromRef)}
                  >
                    <img src={datePickerIcon} alt="" />
                  </button>
                </div>
              </div>
            )}

            <div className="acl-field">
              <label>To Date</label>
              <div className="acl-input-icon">
                <input
                  ref={toRef}
                  type="date"
                  value={form.toDate}
                  onChange={(e) => update("toDate", e.target.value)}
                />
                <button
                  type="button"
                  className="acl-cal-btn"
                  aria-label="Open to date picker"
                  onClick={() => openPicker(toRef)}
                >
                  <img src={datePickerIcon} alt="" />
                </button>
              </div>
            </div>

            {isRestricted && (
              <div className="acl-field">
                <label>Flexy Holiday List</label>
                <div className="acl-select">
                  <select
                    value={form.flexiHoliday || ""}
                    onChange={(e) => update("flexiHoliday", e.target.value)}
                  >
                    <option value="" disabled>
                      Select flexy holiday
                    </option>
                    <option value="new-year">New Year</option>
                    <option value="regional-festival">Regional Festival</option>
                    <option value="religious-observance">Religious Observance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="acl-add-list">
            <img
              src={addLLIcon}
              alt="Add to Leave list"
              className="acl-add-list-img"
              onClick={() => {}}
            />
          </div>

          <div className="acl-check">
            <label>
              <input
                type="checkbox"
                checked={form.ack}
                onChange={(e) => update("ack", e.target.checked)}
              />
              I acknowledge that this OOO request is for official purpose only.
            </label>
          </div>

          <div className="acl-field acl-col-span">
            <label>Reason for Leave</label>
            <textarea
              rows={3}
              value={form.reason}
              onChange={(e) => update("reason", e.target.value)}
            />
          </div>

          <div className="acl-field acl-col-span">
            <label>Comment</label>
            <textarea
              rows={3}
              value={form.comment}
              onChange={(e) => update("comment", e.target.value)}
            />
          </div>
        </div>

        <div className="acl-footer">
          <div className="acl-view-policies">
            <img src={viewPolIcon} alt="" />
            <span>View Policies</span>
          </div>
          <div className="acl-actions">
            <button type="button" className="acl-btn ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="acl-btn primary">
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ApplyCancelLeaveForm;


