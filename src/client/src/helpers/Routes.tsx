import { createBrowserRouter } from "react-router";
import App from "../App";
import { ActivityDashboardPage } from "../pages/activities/ActivityDashboardPage";
import { ActivityDetailPage } from "../pages/activities/ActivityDetailPage";
import { ActivityEditPage } from "../pages/activities/ActivityEditPage";
import { ActivityCreatePage } from "../pages/activities/ActivityCreatePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <ActivityDashboardPage /> },
      { path: "/activity-edit/:id", element: <ActivityEditPage /> },
      { path: "/activity-create", element: <ActivityCreatePage /> },
      { path: "/details/:id", element: <ActivityDetailPage /> },
    ],
  },
]);
