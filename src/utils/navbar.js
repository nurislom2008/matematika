import HomePage from "../pages/Home/index.jsx";
import TestsPage from "../pages/Tests/index.jsx";
import ContactUs from "../pages/Contact/index.jsx";
import useId from "../hooks/useid.js";

export const navbar = [
  {
    id: useId,
    element: <HomePage />,
    name: "Home",
    path: "/home",
    private: false,
    hidden: false,
  },
  {
    id: useId,
    element: <TestsPage />,
    name: "Tests",
    path: "/tests",
    private: false,
    hidden: false,
  },
  {
    id: useId,
    element: <ContactUs />,
    name: "Contact",
    path: "/contact",
    private: false,
    hidden: false,
  }
];

export default navbar;