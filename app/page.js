"use client";
import { useState } from "react";
// newly added code
import { useRouter } from "next/navigation"; // Import useRouter here
// ends here

const FeedbackForm = () => {
  // States for form data
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const router = useRouter();

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResponseMessage(""); // Clear previous message

    const data = { name, email, feedback, rating };

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok) {
        setResponseMessage("Feedback submitted successfully!");
      } else {
        setResponseMessage("Error submitting feedback. Please try again.");
      }
    } catch (error) {
      setResponseMessage("Error submitting feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }

    // Reset form fields after submission
    setName("");
    setEmail("");
    setFeedback("");
    setRating(1);
  };
// NEWLY ADDED CODE
  // Handle admin login redirection
  const handleAdminLoginClick = () => {
    router.push("/adminLogin"); // Navigate to the admin login page
  };
  // ENDS HERE

  return (
    <div id="parent-div">
    {/* Admin Login Button */}
    <button id="admin-button" onClick={handleAdminLoginClick}>Admin Login</button>
    <div id="form-div">
    <form onSubmit={handleSubmit} className="feedback-form">
      <div id="form-heading">
          <p>Feedback Form</p>
          
      </div>
      <label>
        
        <input
          type="text"
          value={name}
          placeholder="Your name here"
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>
      <label>
        
        <input
          type="email"
          value={email}
          placeholder="Your email here"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label>
        
        <textarea
          value={feedback}
          placeholder="Write your feedback here"
          onChange={(e) => setFeedback(e.target.value)}
          required
        />
      </label>
      <label>
        
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        >
          <option value="1">1 - Poor</option>
          <option value="2">2 - Fair</option>
          <option value="3">3 - Good</option>
          <option value="4">4 - Very Good</option>
          <option value="5">5 - Excellent</option>
        </select>
      </label>
      <div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
          </button>
      </div>

      {responseMessage && <p>{responseMessage}</p>}
    </form>


    </div>
    </div>
  );
};

export default FeedbackForm;
