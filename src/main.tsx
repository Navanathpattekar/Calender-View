import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/globals.css"; // ✅ Tailwind entry point
import { EventProvider } from "./context/EventContext"; // ✅ Global event context

// Render the root app
const rootElement = document.getElementById("root")!;
createRoot(rootElement).render(
  <React.StrictMode>
    <EventProvider>
      <App />
    </EventProvider>
  </React.StrictMode>
);
