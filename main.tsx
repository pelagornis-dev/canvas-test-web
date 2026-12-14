import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./site.css";

document.documentElement.dataset.theme = "light";
const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
createRoot(root).render(<StrictMode><App /></StrictMode>);
