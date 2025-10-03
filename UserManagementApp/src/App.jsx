import { Outlet, RouterProvider, createBrowserRouter } from "react-router-dom";
import Navbar from "./pages/Navbar";
import UsersList from "./pages/UsersList";
import UserDetails from "./pages/UserDetails";
import AddUser from "./pages/AddUser";

function App() {
  const Layout = () => (
    <div className="app">
      <Navbar />
      <Outlet />
    </div>
  );

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <UsersList /> },
        { path: "/user/:id", element: <UserDetails /> },
        { path: "/add-user", element: <AddUser /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;