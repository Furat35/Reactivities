import { createRoot } from "react-dom/client";
import "./assets/css/index.css";
import { RouterProvider } from "react-router";
import { router } from "./helpers/Routes.tsx";

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
