import { createBrowserRouter, Outlet } from "react-router";
import { Departure } from "./components/phases/Departure";
import { Squad } from "./components/phases/Squad";
import { Board } from "./components/phases/Board";
import { Conclusion } from "./components/phases/Conclusion";

const Layout = () => (
  <Outlet />
);

export const router = createBrowserRouter([
  {
    path: "/app",
    Component: Layout,
    children: [
      { index: true, Component: Departure },
      { path: "squad", Component: Squad },
      { path: "expedition", Component: Board },
      { path: "conclusion", Component: Conclusion },
    ],
  },
]);
