import React from "react";
import { Search, ChevronDown } from "lucide-react";
import "./../../Styles/BodyComponents_Styles/Left_Filter_Component.css";

interface Props {
  search: string;
  setSearch: (val: string) => void;
  completed: boolean | null;
  setCompleted: (val: boolean | null) => void;
  userId: number | null;
  setUserId: (val: number | null) => void;
  resetFilters: () => void;
}

const LeftFilter: React.FC<Props> = ({
  search,
  setSearch,
  completed,
  setCompleted,
  userId,
  setUserId,
  resetFilters,
}) => {
  return (
    <div className="leftfilter-wrapper">
      <div className="leftfilter-card">
        <h2 className="leftfilter-title">FILTERS</h2>

        {/* Search */}
        <div className="leftfilter-search">
          <div className="search-icon">
            <Search size={18} className="icon" />
          </div>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Completed toggle */}
        <div className="leftfilter-section">
          <span className="section-label">COMPLETED</span>
          <div className="toggle-container">
            <span className="toggle-label">
              {completed === null ? "ALL" : completed ? "YES" : "NO"}
            </span>
            <label className="toggle">
              <input
                type="checkbox"
                checked={completed === true}
                onChange={() =>
                  setCompleted(completed === true ? null : !completed)
                }
                className="toggle-input"
              />
              <div className="toggle-track"></div>
              <div className="toggle-thumb"></div>
            </label>
          </div>
        </div>

        {/* Select user */}
        <div className="leftfilter-section">
          <span className="section-label">SELECT USER ID</span>
          <div className="select-wrapper">
            <select
              className="select-input"
              value={userId ?? ""}
              onChange={(e) =>
                setUserId(e.target.value ? parseInt(e.target.value) : null)
              }
            >
              <option value="">-- Select --</option>
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  User {i + 1}
                </option>
              ))}
            </select>
            <ChevronDown size={18} className="select-icon" />
          </div>
        </div>

        <button className="reset-button" onClick={resetFilters}>
          Reset filters
        </button>
      </div>
    </div>
  );
};

export default LeftFilter;
