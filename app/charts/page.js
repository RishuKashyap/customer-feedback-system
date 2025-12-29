"use client";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from "chart.js";

// Register necessary chart.js components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const Charts = () => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    // Check if the admin is logged in
    if (localStorage.getItem("isAdminLoggedIn") === "true") {
      setIsAdminLoggedIn(true);
      fetchChartData();
    }
  }, []);

  const fetchChartData = async () => {
    const res = await fetch("/api/feedbackAnalysis");
    const data = await res.json();
    setChartData(data); // Assuming the data comes in a format compatible with chart.js
  };

  // If not logged in, display a message
  if (!isAdminLoggedIn) {
    return <p>You need to log in as admin to view the charts.</p>;
  }

  if (!chartData) {
    return <p>Loading charts...</p>;
  }

  // Data for the Bar chart (replace this with actual data from API)
  const data = {
    labels: chartData.labels, // Should come from your API
    datasets: [
      {
        label: "Customer Ratings",
        data: chartData.data, // Should come from your API
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div>
      <h2>Customer Feedback Data (Charts)</h2>
      <Bar data={data} options={{ responsive: true }} />
    </div>
  );
};

export default Charts;
