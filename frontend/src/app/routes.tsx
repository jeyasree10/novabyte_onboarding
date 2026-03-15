import { createBrowserRouter } from "react-router";
import { AppLayout } from "./layouts/AppLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { ChatPage } from "./pages/ChatPage";
import { KnowledgePage } from "./pages/KnowledgePage";
import { ProgressPage } from "./pages/ProgressPage";
import { SkillsPage } from "./pages/SkillsPage";
import { HRPortalPage } from "./pages/HRPortalPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { LandingPage } from "./pages/LandingPage";
import { AuthPage } from "./pages/AuthPage";
import { InternSetupPage } from "./pages/InternSetupPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: AuthPage,
  },
  {
    path: "/setup",
    Component: InternSetupPage,
  },
  {
    path: "/dashboard",
    Component: AppLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "chat", Component: ChatPage },
      { path: "knowledge", Component: KnowledgePage },
      { path: "progress", Component: ProgressPage },
      { path: "skills", Component: SkillsPage },
      { path: "hr-portal", Component: HRPortalPage },
    ],
  },
  {
    path: "*",
    Component: NotFoundPage,
  }
]);
