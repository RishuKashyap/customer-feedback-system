// app/api/feedback/ratingDistribution/route.js
import { connectToDatabase } from "../../../../lib/mongodb";

export async function GET() {
  const { db } = await connectToDatabase();
  const feedbackCollection = db.collection("feedback");

  const ratingDistribution = await feedbackCollection.aggregate([
    { $group: { _id: "$rating", count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]).toArray();

  return new Response(JSON.stringify(ratingDistribution), { status: 200 });
}
