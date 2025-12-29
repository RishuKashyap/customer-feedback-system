// app/layout.js
import "./styles/globals.css";

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Customer Feedback System</title>
      </head>
      <body>
        <header>
          <h1 style={{ textAlign: "center", padding: "20px" }}>
            Customer Feedback System
          </h1>
        </header>
        <main>{children}</main>
        <footer style={{ textAlign: "center", padding: "20px" }}>
          <p>&copy; RISHU KASHYAP 2025</p>
        </footer>
      </body>
    </html>
  );
}
