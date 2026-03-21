import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;

if ((window as any).__SSR__) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
