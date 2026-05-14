import {
  Routes,
  Route
} from "react-router-dom";

import Login from "../pages/Login";
import Signup from "../pages/Signup";

import Dashboard from "../pages/Dashboard";
import CreateProject from "../pages/CreateProject";
import CreateTask from "../pages/CreateTask";
import TaskDetail from "../pages/TaskDetail";
import EditTask from "../pages/EditTask";

import Analytics from "../pages/Analytics";
import AllTasks from "../pages/AllTasks";
import UrgentTasks from "../pages/UrgentTasks";

import ProtectedRoute from "./ProtectedRoute";

import MainLayout from "../components/layout/MainLayout";

import Profile from "../pages/Profile";
import Settings from "../pages/Settings";

export default function AppRoutes() {

  return (



      <Routes>

        {/* PUBLIC */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* PROTECTED */}

        <Route
          path="/*"
          element={

            <ProtectedRoute>

              <MainLayout>

                <Routes>

                  <Route
                    path="/dashboard"
                    element={<Dashboard />}
                  />

                  <Route
                    path="/create-project"
                    element={<CreateProject />}
                  />

                  <Route
                    path="/create-task"
                    element={<CreateTask />}
                  />

                  <Route
                    path="/edit-task/:id"
                    element={<EditTask />}
                  />

                  <Route
                    path="/task/:id"
                    element={<TaskDetail />}
                  />

                  <Route
                    path="/analytics"
                    element={<Analytics />}
                  />

                  <Route
                    path="/all-tasks"
                    element={<AllTasks />}
                  />

                  <Route
                    path="/urgent-tasks"
                    element={<UrgentTasks />}
                  />

                  <Route
                    path="/profile"
                    element={<Profile />}
                  />

                  <Route
                    path="/settings"
                    element={<Settings />}
                  />

                </Routes>

              </MainLayout>

            </ProtectedRoute>

          }
        />

      </Routes>


  );
}