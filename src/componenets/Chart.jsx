import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

const Chart = ({ logs }) => {

  const last7 = logs.slice(-7);

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-lg font-semibold mb-4">Weekly Stats</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={last7}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="sleepHours" fill="#8884d8" name="Sleep Hours" />
          <Bar dataKey="waterIntake" fill="#82ca9d" name="Water (L)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
