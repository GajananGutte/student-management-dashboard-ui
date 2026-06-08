import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { LoginPage } from "./components/LoginPage";
import { SignupPage } from "./components/SignupPage";
import { EnhancedDashboard } from "./components/EnhancedDashboard";
import { StudentList } from "./components/StudentList";
import { AddStudent } from "./components/AddStudent";
import { ProfilePage } from "./components/ProfilePage";
import { AIInsights } from "./components/AIInsights";
import { AttendancePage } from "./components/AttendancePage";
import { CoursesPage } from "./components/CoursesPage";
import { NotificationsPage } from "./components/NotificationsPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: EnhancedDashboard },
      { path: "students", Component: StudentList },
      { path: "ai-insights", Component: AIInsights },
      { path: "attendance", Component: AttendancePage },
      { path: "courses", Component: CoursesPage },
      { path: "analytics", Component: EnhancedDashboard },
      { path: "add-student", Component: AddStudent },
      { path: "notifications", Component: NotificationsPage },
      { path: "profile", Component: ProfilePage },
    ],
  },
]);
