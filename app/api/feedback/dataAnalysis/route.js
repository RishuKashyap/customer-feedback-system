// import { connectToDatabase } from "../../../../lib/mongodb";

// export async function GET() {
//   try {
//     const { db } = await connectToDatabase();
//     const feedbackCollection = db.collection("feedback");

//     // 1. Aggregate Rating Distribution
//     const ratingAggregation = await feedbackCollection
//       .aggregate([
//         {
//           $group: {
//             _id: "$rating", // Group by rating
//             count: { $sum: 1 }, // Count the occurrences of each rating
//           },
//         },
//       ])
//       .toArray();

//     // Normalize ratings to a predictable array format
//     const ratingCounts = Array(5).fill(0); // Array for ratings 1 to 5
//     ratingAggregation.forEach(({ _id, count }) => {
//       ratingCounts[_id - 1] = count; // Map each rating to its index
//     });

//     // 2. Aggregate Feedback Submission Trends Over Time
//     const trendAggregation = await feedbackCollection
//       .aggregate([
//         {
//           $group: {
//             _id: {
//               $dateToString: { format: "%Y-%m-%d", date: "$date" },
//             }, // Group by date (formatted as YYYY-MM-DD)
//             count: { $sum: 1 }, // Count the feedbacks per date
//           },
//         },
//         { $sort: { _id: 1 } }, // Sort by date ascending
//       ])
//       .toArray();

//     const feedbackDates = trendAggregation.map((entry) => entry._id);
//     const feedbackCounts = trendAggregation.map((entry) => entry.count);

//     // 3. Return the Aggregated Data
//     return new Response(
//       JSON.stringify({ ratingCounts, feedbackDates, feedbackCounts }),
//       {
//         status: 200,
//         headers: { "Content-Type": "application/json" },
//       }
//     );
//   } catch (error) {
//     console.error("Error performing data analysis:", error);
//     return new Response(
//       JSON.stringify({ error: "Failed to perform data analysis" }),
//       {
//         status: 500,
//         headers: { "Content-Type": "application/json" },
//       }
//     );
//   }
// }

import { connectToDatabase } from "../../../../lib/mongodb";

export async function GET() {
  try {
    const { db } = await connectToDatabase();
    const feedbackCollection = db.collection("feedback");

    // 1. Aggregate Rating Distribution
    const ratingAggregation = await feedbackCollection
      .aggregate([
        {
          $group: {
            _id: "$rating", // Group by rating
            count: { $sum: 1 }, // Count the occurrences of each rating
          },
        },
      ])
      .toArray();

    // Normalize ratings to a predictable array format
    const ratingCounts = Array(5).fill(0); // Array for ratings 1 to 5
    ratingAggregation.forEach(({ _id, count }) => {
      ratingCounts[_id - 1] = count; // Map each rating to its index
    });

    // 2. Aggregate Feedback Submission Trends Over Time
    const trendAggregation = await feedbackCollection
      .aggregate([
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m-%d", date: "$date" },
            }, // Group by date (formatted as YYYY-MM-DD)
            count: { $sum: 1 }, // Count the feedbacks per date
          },
        },
        { $sort: { _id: 1 } }, // Sort by date ascending
      ])
      .toArray();

    const feedbackDates = trendAggregation.map((entry) => entry._id);
    const feedbackCounts = trendAggregation.map((entry) => entry.count);

    // 3. Return the Aggregated Data
    return new Response(
      JSON.stringify({ ratingCounts, feedbackDates, feedbackCounts }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error performing data analysis:", error);
    return new Response(
      JSON.stringify({ error: "Failed to perform data analysis" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

