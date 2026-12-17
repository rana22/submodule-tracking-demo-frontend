import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [message, setMessage] = useState("Connecting to backend...");

  useEffect(() => {
    fetch("/api/status")
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((status) => setMessage(status.message))
      .catch((error) => setMessage(`Backend unavailable: ${error.message}`));
  }, []);

  return (
    <main>
      <h1>Submodule tracking demo</h1>
      <p role="status">{message}</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
