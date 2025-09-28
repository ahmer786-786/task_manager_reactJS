import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Login } from "./pages/Login.jsx";
import { Register } from "./pages/Register.jsx";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import { ProtectedRoutes } from "./routes/ProtectedRoutes.jsx";
import { ViewTask } from "./components/ViewTask.jsx";
import { TasksList } from "./components/TasksList.jsx";
import { Settings } from "./pages/Settings.jsx";
import { Overview } from "./pages/Overview.jsx";
import { AuthProvider } from "./components/AuthProvider.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoutes>
        <App />
      </ProtectedRoutes>
    ),
    children: [
      {
        index: true,
        element: <Overview />,
      },
      {
        path: "tasks",
        element: <TasksList />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "viewtask/:id",
        element: <ViewTask />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </Provider>
  </StrictMode>
);
