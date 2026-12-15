import { createBrowserRouter } from "react-router";
import { PAGE_PATHS } from "../routing";
import { Layout } from "./components/Layout";
import { RootRedirect } from "./components/RootRedirect";
import { Home } from "./pages/Home";
import { Work } from "./pages/Work";
import { CaseStudyCMS } from "./pages/CaseStudyCMS";
import { CaseStudyOrdering } from "./pages/CaseStudyOrdering";
import { About } from "./pages/About";
import { Resume } from "./pages/Resume";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter(
  [
    { index: true, Component: RootRedirect },
    {
      path: ":lang",
      Component: Layout,
      children: [
        { index: true, Component: Home },
        { path: PAGE_PATHS.work, Component: Work },
        { path: PAGE_PATHS.cmsMigration, Component: CaseStudyCMS },
        { path: PAGE_PATHS.orderingOptimization, Component: CaseStudyOrdering },
        { path: PAGE_PATHS.about, Component: About },
        { path: PAGE_PATHS.resume, Component: Resume },
        { path: PAGE_PATHS.contact, Component: Contact },
        { path: "*", Component: NotFound },
      ],
    },
  ],
  {
    basename: "/Portfolio",
  },
);
