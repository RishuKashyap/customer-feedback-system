"use client";
import "../styles/adminPage.css";
import { useState } from "react";
import { useRouter } from "next/navigation";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Hardcoded credentials (use your own validation method)
    if (username === "admin" && password === "password123") {
      localStorage.setItem("isAdminLoggedIn", "true");
      router.push("/feedbackAnalysis"); // Redirect to charts page after successful login
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div id="form-div">
      <div id="admin-form">
      <div id="form-heading">
          <p>Admin Login</p>
          
      </div>
      <form onSubmit={handleSubmit}>
        <label>
          <input
            type="text"
            value={username}
            placeholder="Enter username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          <input
            type="password"
            value={password}
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <br />
        <button type="submit">Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
      </div>
    </div>
  );
};

export default AdminLogin;
