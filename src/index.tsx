import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { All } from "./screens/All";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <All />
  </StrictMode>,
);
