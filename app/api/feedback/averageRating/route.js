// app/api/feedback/averageRating/route.js
import { connectToDatabase } from "../../../../lib/mongodb";

export async function GET() {
  const { db } = await connectToDatabase();
  const feedbackCollection = db.collection("feedback");

  const feedbacks = await feedbackCollection.find().toArray();

  const totalRating = feedbacks.reduce((sum, feedback) => sum + feedback.rating, 0);
  const averageRating = totalRating / feedbacks.length;

  return new Response(
    JSON.stringify({ averageRating: averageRating.toFixed(2) }),
    { status: 200 }
  );
}
