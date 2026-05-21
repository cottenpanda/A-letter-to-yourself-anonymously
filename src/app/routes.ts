import { createBrowserRouter } from "react-router";
import { Home } from "./pages/home";
import { MailRoom } from "./pages/mailroom";
import { LetterPage } from "./pages/letter";
import { Layout } from "./components/layout";
import { NotFound } from "./pages/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "mailroom", Component: MailRoom },
      { path: "browse", Component: MailRoom },
      { path: "letter/:id", Component: LetterPage },
      { path: "*", Component: NotFound },
    ],
  },
]);