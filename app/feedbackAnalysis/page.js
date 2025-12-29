"use client"; // Ensure this is a client-side component
import "../styles/feedbackAnalysis.css";
import { useEffect, useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useRouter } from "next/navigation";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const FeedbackAnalysisPage = () => {
  const [ratingCounts, setRatingCounts] = useState([]);
  const [feedbackDates, setFeedbackDates] = useState([]);
  const [feedbackCounts, setFeedbackCounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if the admin is logged in
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";
    
    if (!isLoggedIn) {
      // If not logged in, redirect to the login page
      router.push("/adminLogin");
    } else {
      // Fetch data if logged in
      const fetchData = async () => {
        try {
          const res = await fetch("/api/feedback/dataAnalysis");
          const data = await res.json();

          setRatingCounts(data.ratingCounts);
          setFeedbackDates(data.feedbackDates);
          setFeedbackCounts(data.feedbackCounts);
          setLoading(false);
        } catch (error) {
          console.error("Error fetching data analysis:", error);
        }
      };

      fetchData();
    }
  }, [router]);

  const handleLogout = () => {
    // Remove the admin login status from localStorage
    localStorage.removeItem("isAdminLoggedIn");
    router.push("/"); // Redirect to the login page
  };


  if (loading) {
    return <p>Loading data analysis...</p>;
  }

  // Data for Ratings Distribution Bar Chart
  const ratingData = {
    labels: ["1 - Poor", "2 - Fair", "3 - Good", "4 - Very Good", "5 - Excellent"],
    datasets: [
      {
        label: "Number of Ratings",
        data: ratingCounts,
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
        ],
      },
    ],
  };

  // Data for Feedback Submission Trends Line Chart
  const trendData = {
    labels: feedbackDates,
    datasets: [
      {
        label: "Feedback Submissions",
        data: feedbackCounts,
        borderColor: "#36A2EB",
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        fill: true,
      },
    ],
  };

  
  return (
    <div id="parent-div">
    <button id="logout-button" onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>
    <div id="analysis-div">
    <div id="display-div">
    <div>
      <h1 id="feedback-heading">Feedback Analysis</h1>
      <div style={{ width: "60%", margin: "auto" }}>
        <h2>Ratings Distribution</h2>
        <Bar data={ratingData} />
      </div>
    
    
      <div style={{ width: "65%", margin: "auto", marginTop: "2rem" }}>
        <h2>Feedback Submission Trends</h2>
        <Line data={trendData} />
      </div>
    </div>
    </div>
    </div>
    </div>
  );
};

export default FeedbackAnalysisPage;

