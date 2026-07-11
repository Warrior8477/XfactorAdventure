import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

import { LoaderProvider } from "./context/LoaderContext.jsx";

import "./styles/index.css";

createRoot(document.getElementById("root")).render(

  // <StrictMode>
  <>
    <LoaderProvider>

      <App />

    </LoaderProvider>
  </>




);