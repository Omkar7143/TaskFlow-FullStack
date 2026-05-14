import Header from "./Header";
import Sidebar from "./Sidebar";

import { useTasks } from "../../context/TaskContext";

import "../../styles/layout.css";

export default function MainLayout({
  children,
}) {

  const { tasks } = useTasks();

  return (

    <div className="app-layout">

      {/* HEADER */}

      <Header />

      {/* BODY */}

      <div className="layout-body">

        {/* SIDEBAR */}

        <Sidebar tasks={tasks} />

        {/* CONTENT */}

        <main className="layout-content">

          {children}

        </main>

      </div>

    </div>
  );
}