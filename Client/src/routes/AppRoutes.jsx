import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

// // Auth Pages
// import Login from "../pages/auth/Login";
// import ForgotPassword from "../pages/auth/ForgotPassword";

// Dashboards
import MainAdminDashboard from "../pages/admin/MainAdminDashboard";
import TeamLeadDashboard from "../pages/team-lead/TeamLeadDashboard";
import EmployeeDashboard from "../pages/employee/EmployeeDashboard";
import HRDashboard from "../pages/hr/dashboard/HRDashboard";


// Example Module Pages
import Recruitment from "../pages/recruitment/Recruitment";
import Settings from "../pages/settings/Settings";
import Employees from "../pages/hr/employees/Employees";
import Departments from "../pages/hr/departments/Departments";
import Attendance from "../pages/hr/attendance/Attendance";
import Payroll from "../pages/hr/payroll/Payroll";
import LeaveManagement from "../pages/hr/leaves/LeaveManagement";
import Inventory from "../pages/hr/Inventory/Inventory";
import Assets from "../pages/hr/Assets/Assets";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Authentication Routes */}
      {/* <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route> */}

      {/* Application Routes */}
      <Route element={<MainLayout />}>
        {/* Dashboard - HR Admin for now */}
        <Route path="/hr/dashboard" element={<HRDashboard />} />

        {/* Dashboard placeholders for other roles */}
        <Route path="/main-admin/dashboard" element={<MainAdminDashboard />} />
        <Route path="/team/dashboard" element={<TeamLeadDashboard />} />
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />

        {/* People */}
        <Route path="/employees" element={<Employees />} />
        <Route path="/departments" element={<Departments />} />

        {/* Workforce */}
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/leaves" element={<LeaveManagement />} />

        {/* Other Modules */}
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/recruitment" element={<Recruitment />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/inventory" element={< Inventory/>} />
        <Route path="/assets" element={< Assets/>} />
      </Route>

      {/* Default Routes */}
      <Route path="/" element={<Navigate to="/hr/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/hr/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
