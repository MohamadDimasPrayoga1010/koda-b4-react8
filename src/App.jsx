import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Login";
import HomePage from "./pages/HomePage";
import AuthContextLayout from "./pages/AuthContextLayout";

const router = createBrowserRouter([
  {
    element: <AuthContextLayout />,
    children: [
      {
        path: "/",
        element: <Login />,
      },
      {
        path: "/homepage",
        element: <HomePage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
