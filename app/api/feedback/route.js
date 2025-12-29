// app/api/feedback/route.js
import { connectToDatabase } from "../../../lib/mongodb";
// temporary code begins
export async function GET() {
  try {
    const { db } = await connectToDatabase();
    const collections = await db.listCollections().toArray();

    return new Response(JSON.stringify({ message: "Connected successfully", collections }), {
      status: 200,
    });
  } catch (error) {
    console.error("Error in GET route:", error);
    return new Response(JSON.stringify({ message: "Failed to connect to database" }), {
      status: 500,
    });
  }
}
// temporary code ends
export async function POST(req) {
  const { name, email, feedback, rating } = await req.json();

  try {
    const { db } = await connectToDatabase();

    const feedbackCollection = db.collection("feedback");

    const result = await feedbackCollection.insertOne({
      name,
      email,
      feedback,
      rating,
      date: new Date(),
    });

    // Check if the insertion was successful
    if (result.acknowledged) {
      return new Response(
        JSON.stringify({ message: "Feedback submitted successfully!" }),
        { status: 200 }
      );
    } else {
      throw new Error("Failed to insert feedback into the database.");
    }
  } catch (error) {
    // Return a failure response if something goes wrong
    console.error("Error inserting feedback: ", error);
    return new Response(
      JSON.stringify({
        message: "Error submitting feedback. Please try again.",
      }),
      { status: 500 }
    );
  }
}
