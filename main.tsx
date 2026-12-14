import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./site.css";

const theme = "dark" as "light" | "dark";
document.documentElement.dataset.theme = theme;
document.documentElement.classList.toggle("dark", theme === "dark");
document.documentElement.style.colorScheme = theme;
const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
createRoot(root).render(<StrictMode><App /></StrictMode>);
