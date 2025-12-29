"use client";
import { useEffect, useState } from "react";

const FeedbackInsights = () => {
  const [averageRating, setAverageRating] = useState(null);
  const [ratingDistribution, setRatingDistribution] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const avgRes = await fetch("/api/feedback/averageRating");
      const avgData = await avgRes.json();
      setAverageRating(avgData.averageRating);

      const distRes = await fetch("/api/feedback/ratingDistribution");
      const distData = await distRes.json();
      setRatingDistribution(distData);
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Customer Feedback Insights</h2>
      {averageRating && (
        <p>Average Rating: {averageRating}</p>
      )}
      <h3>Rating Distribution</h3>
      {ratingDistribution.length > 0 && (
        <ul>
          {ratingDistribution.map((rating) => (
            <li key={rating._id}>
              {rating._id} Stars: {rating.count} Feedbacks
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FeedbackInsights;
