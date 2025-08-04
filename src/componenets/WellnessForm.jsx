import React, { useEffect, useState } from "react";
import Chart from "./Chart";
import WellnessList from "./WellnessList";

export const WellnessForm = () => {
  const [mood, setMood] = useState("");
  const [sleepHours, setSleepHours] = useState("");
  const [waterIntake, setWaterIntake] = useState("");
  const [logs, setLogs] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

 
  useEffect(() => {
    try {
      const storedLogs = localStorage.getItem("wellnessLogs");
      if (storedLogs) {
        setLogs(JSON.parse(storedLogs));
      }
    } catch (error) {
      console.error("Failed to parse logs from localStorage", error);
      setLogs([]);
    }
  }, []);


  useEffect(() => {
  
    if (logs.length > 0 || localStorage.getItem("wellnessLogs")) {
      localStorage.setItem("wellnessLogs", JSON.stringify(logs));
    }
  }, [logs]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!mood || !sleepHours || !waterIntake) {
      alert("Please fill out all fields before submitting.");
      return;
    }

    const newLog = {
      id: Date.now(), 
      mood,
      sleepHours: Number(sleepHours),
      waterIntake: Number(waterIntake),
      date: new Date().toLocaleDateString(),
    };

    setLogs((prevLogs) => [...prevLogs, newLog]);

    
    setMood("");
    setSleepHours("");
    setWaterIntake("");

    
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 2000); 
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            Wellness Dashboard
          </h1>
          <p className="text-lg text-gray-400 mt-2 max-w-2xl mx-auto">
            Log your daily metrics to visualize your well-being over time.
          </p>
        </header>

        <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/60 p-6 md:p-8 rounded-2xl shadow-2xl mb-12">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            
            <div className="flex flex-col">
              <label htmlFor="mood" className="mb-2 text-sm font-semibold text-gray-400">
                Your Mood
              </label>
              <select
                id="mood"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 transition duration-200"
                required
              >
                <option value="" disabled>Select feeling...</option>
                <option value="Happy">😊 Happy</option>
                <option value="Sad">😢 Sad</option>
                <option value="Angry">😠 Angry</option>
                <option value="Lonely">😔 Lonely</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label htmlFor="sleepHours" className="mb-2 text-sm font-semibold text-gray-400">
                Sleep Hours
              </label>
              <input
                id="sleepHours"
                type="number"
                placeholder="e.g., 8"
                min="0"
                step="0.5"
                value={sleepHours}
                onChange={(e) => setSleepHours(e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 transition duration-200"
                required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="waterIntake" className="mb-2 text-sm font-semibold text-gray-400">
                Water Intake (L)
              </label>
              <input
                id="waterIntake"
                type="number"
                placeholder="e.g., 2.5"
                min="0"
                step="0.1"
                value={waterIntake}
                onChange={(e) => setWaterIntake(e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 transition duration-200"
                required
              />
            </div>

            <button
              type="submit"
              className={`w-full text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300 ease-in-out shadow-lg transform hover:-translate-y-1 ${
                isSubmitted
                  ? "bg-green-500"
                  : "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500"
              }`}
            >
              {isSubmitted ? "Logged ✓" : "Add Entry"}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <WellnessList logs={logs} setLogs={setLogs} />
          </div>
          <div className="lg:col-span-2">
            <Chart logs={logs} />
          </div>
        </div>
      </div>
    </div>
  );
};