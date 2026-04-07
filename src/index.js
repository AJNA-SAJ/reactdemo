import React from "react"; 
// Imports React library

import ReactDOM from "react-dom/client"; 
// Used to render React app to the browser

import App from "./App"; 
// Importing main App component

// Create root element
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the App component inside root div in index.html
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);