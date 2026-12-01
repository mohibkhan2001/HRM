import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

// // Auth Pages
// import Login from "../pages/auth/Login";
// import ForgotPassword from "../pages/auth/ForgotPassword";

// Dashboards
import MainAdminDashboard from "../pages/dashboard/Admin/MainAdminDashboard";
import TeamLeadDashboard from "../pages/dashboard/Team Lead/TeamLeadDashboard";
import EmployeeDashboard from "../pages/dashboard/Employee/EmployeeDashboard";
import HRDashboard from "../pages/dashboard/HR/HR_Dashboard/HRDashboard"


// Example Module Pages
import Attendance from "../pages/attendance/Attendance";
import LeaveManagement from "../pages/leaves/LeaveManagement";
import Payroll from "../pages/payroll/Payroll";
import Recruitment from "../pages/recruitment/Recruitment";
import Settings from "../pages/settings/Settings";
import Employees from "../pages/dashboard/HR/employees/Employees";
import Departments from "../pages/dashboard/HR/employees/Departments";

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
      </Route>

      {/* Default Routes */}
      <Route path="/" element={<Navigate to="/hr/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/hr/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
