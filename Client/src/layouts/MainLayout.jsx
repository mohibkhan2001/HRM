import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";

const MainLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="app-layout flex min-h-screen">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
      />

      <div className="main-content flex-1">
        <Header isSidebarCollapsed={isSidebarCollapsed} />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
