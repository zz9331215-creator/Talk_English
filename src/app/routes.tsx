import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Practice } from "./pages/Practice";
import { Speaking } from "./pages/Speaking";
import { Progress } from "./pages/Progress";
import { Profile } from "./pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "practice", Component: Practice },
      { path: "speaking", Component: Speaking },
      { path: "speaking/:id", Component: Speaking },
      { path: "progress", Component: Progress },
      { path: "profile", Component: Profile },
    ],
  },
]);
