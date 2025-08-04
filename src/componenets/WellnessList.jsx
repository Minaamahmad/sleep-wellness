import React, { useState } from "react";

// Helper for mood icons - purely for visual flair
const moodIcons = {
  Happy: "😊",
  Sad: "😢",
  Angry: "😠",
  Lonely: "😔",
};

const WellnessList = ({ logs }) => {
  const [viewMode, setViewMode] = useState("list");

  // Styled container for when the list is empty
  if (!logs || logs.length === 0) {
    return (
      <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/60 p-8 rounded-2xl text-center shadow-lg h-full flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-gray-200">No Entries Yet</h3>
        <p className="text-gray-400 mt-2">
          Your logged data will appear here once you add an entry.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/60 p-6 rounded-2xl shadow-2xl h-full">
      {/* Header with Title and View Toggle */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Log History</h2>
        <button
          onClick={() => setViewMode(viewMode === "list" ? "grid" : "list")}
          className="text-sm font-semibold bg-gray-700/50 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          View: {viewMode === "list" ? "Grid" : "List"}
        </button>
      </div>

      {/* Conditional rendering for List or Grid view */}
      <ul
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2"
            : "space-y-3 max-h-[600px] overflow-y-auto pr-2"
        }
      >
        {logs.map((log, index) => (
          <li
            key={index}
            className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/80 transition-all duration-300 hover:border-violet-500 hover:shadow-md hover:-translate-y-1"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {log.date}
              </span>
              <span className="text-xl" title={log.mood}>
                {moodIcons[log.mood] || "😐"}
              </span>
            </div>
            <div className="mt-3 space-y-2 text-sm">
              <p className="flex justify-between items-center text-gray-300">
                <span>😴 Sleep:</span>
                <span className="font-bold text-white">{log.sleepHours}h</span>
              </p>
              <p className="flex justify-between items-center text-gray-300">
                <span>💧 Water:</span>
                <span className="font-bold text-white">{log.waterIntake}L</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WellnessList;