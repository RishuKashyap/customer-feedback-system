// lib/mongodb.js
import { MongoClient } from "mongodb";

// URI for MongoDB connection string (make sure to add this to .env.local)
const client = new MongoClient(process.env.MONGODB_URI);

let clientPromise;


// temporary code begins
if (!clientPromise) {
    clientPromise = client.connect().catch((error) => {
      console.error("Error connecting to MongoDB:", error);
      throw error;
    });
  }
  
  export async function connectToDatabase() {
    try {
      const client = await clientPromise;
      const db = client.db("customerFeedbackDB");
      return { client, db };
    } catch (error) {
      console.error("Error accessing database:", error);
      throw error;
    }
  }
//   temporary code ends


// Check if the environment is 'development' or 'production'
if (process.env.NODE_ENV === "development") {
  // In development, use a global variable to avoid repeated connections
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production, just create a new client connection each time
  clientPromise = client.connect();
}

// Function to connect to the database
// export async function connectToDatabase() {
//   const client = await clientPromise; // Resolves to the actual MongoDB client
//   const db = client.db("customerFeedbackDB"); // Get the default database
//   return { client, db }; // Return the client and db object
// }
