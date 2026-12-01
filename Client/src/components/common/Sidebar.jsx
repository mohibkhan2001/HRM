
import {
  LayoutDashboard,
  Bell,
  Users,
  Contact,
  Building2,
  Briefcase,
  Network,
  FolderOpen,
  Clock,
  ClipboardCheck,
  CalendarDays,
  CalendarCheck,
  CalendarClock,
  UserPlus,
  UserCheck,
  UserMinus,
  TrendingUp,
  Target,
  GraduationCap,
  Wallet,
  HeartHandshake,
  Receipt,
  Laptop,
  Megaphone,
  FileText,
  FileBarChart,
  Settings,
  ChevronLeft,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const Sidebar = ({
  isCollapsed,
  onToggle,
  currentUser = { name: "Mohib Khan", role: "HR Admin" },
  onLogout,
}) => {
  const initials = currentUser.name
    .split(" ")
    .map((namePart) => namePart[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
      return;
    }

    window.location.assign("/login");
  };

  const sidebarMenus = [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: LayoutDashboard, to: "/hr/dashboard" },
        { label: "Notifications", icon: Bell },
      ],
    },
    {
      title: "People",
      items: [
        { label: "Employees", icon: Users, to: "/employees" },
        { label: "Employee Directory", icon: Contact },
        { label: "Departments", icon: Building2, to: "/departments" },
        { label: "Designations", icon: Briefcase },
        { label: "Organization Chart", icon: Network },
        { label: "Employee Documents", icon: FolderOpen },
      ],
    },
    {
      title: "Workforce",
      items: [
        { label: "Attendance", icon: Clock, to: "/attendance" },
        { label: "Attendance Corrections", icon: ClipboardCheck },
        { label: "Leave Management", icon: CalendarDays, to: "/leaves" },
        { label: "Leave Approvals", icon: ClipboardCheck },
        { label: "Holidays", icon: CalendarCheck },
        { label: "Shifts & Scheduling", icon: CalendarClock },
      ],
    },
    {
      title: "Talent",
      items: [
        { label: "Recruitment", icon: UserPlus, to: "/recruitment" },
        { label: "Candidates", icon: Users },
        { label: "Onboarding", icon: UserCheck },
        { label: "Offboarding", icon: UserMinus },
      ],
    },
    {
      title: "Development",
      items: [
        { label: "Performance Reviews", icon: TrendingUp },
        { label: "Goals & Objectives", icon: Target },
        { label: "Training & Development", icon: GraduationCap },
      ],
    },
    {
      title: "Administration",
      items: [
        { label: "Payroll", icon: Wallet, to: "/payroll" },
        { label: "Benefits", icon: HeartHandshake },
        { label: "Expenses", icon: Receipt },
        { label: "Assets", icon: Laptop },
        { label: "Announcements", icon: Megaphone },
        { label: "HR Policies", icon: FileText },
        { label: "Reports", icon: FileBarChart },
        { label: "Settings", icon: Settings, to: "/settings" },
      ],
    },
  ];

  return (
    <>
      <aside
        className={`common_sidebar ${
          isCollapsed ? "w-20 min-w-0" : "w-100"
        } shrink-0 bg-surface-hover h-screen overflow-x-hidden overflow-y-auto transition-all duration-300 ease-in-out`}
      >

      {/* Logo */}
      <div
        className={`sidebar_top flex items-center justify-between py-5 ${
          isCollapsed ? "px-3" : "px-10"
        }`}
      >
        <div className="logo-wrap">
          <div className="logo-mark">
            <span></span>
            <span></span>
            <span></span>
          </div>

          {!isCollapsed && (
            <strong>
              HRM<span>360</span>
            </strong>
          )}
        </div>
        <button
          type="button"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
          onClick={onToggle}
          className="rounded-md p-1 text-gray-500 hover:bg-gray-200"
        >
          <ChevronLeft
            size={18}
            className={`transition-transform duration-300 ease-in-out ${
              isCollapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Sidebar Menus */}
      <div
        className={`sidebar_menus py-5 ${isCollapsed ? "px-2" : "px-10"}`}
      >

        {sidebarMenus.map((group) => (
          <div className="sidebar_group mb-6" key={group.title}>

            {!isCollapsed && (
              <h2 className="sidebar_heading mb-3 font-bold text-gray-400 text-xs uppercase tracking-wider">
                {group.title}
              </h2>
            )}

            <ul className="sidebar_list flex flex-col gap-1">

              {group.items.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <Icon size={18} strokeWidth={1.8} />
                    {!isCollapsed && <span>{item.label}</span>}
                  </>
                );

                return (
                  <li key={item.label}>

                    {item.to ? (
                      <NavLink
                        to={item.to}
                        end
                        data-tooltip-id={
                          isCollapsed ? "sidebar-menu-tooltip" : undefined
                        }
                        data-tooltip-content={
                          isCollapsed ? item.label : undefined
                        }
                        className={({ isActive }) =>
                          `sidebar_item flex items-center gap-5 ${
                            isCollapsed ? "justify-center" : ""
                          } rounded-md px-3 py-2.5 transition-all duration-200 ${
                            isActive
                              ? "bg-primary text-[var(--color-primary)]"
                              : "text-gray-500"
                          }`
                        }
                      >
                        {content}
                      </NavLink>
                    ) : (
                      <div
                        data-tooltip-id={
                          isCollapsed ? "sidebar-menu-tooltip" : undefined
                        }
                        data-tooltip-content={
                          isCollapsed ? item.label : undefined
                        }
                        className={`sidebar_item flex items-center gap-5 ${
                          isCollapsed ? "justify-center" : ""
                        } rounded-md px-3 py-2.5 text-gray-500`}
                      >
                        {content}
                      </div>
                    )}

                  </li>
                );
              })}

            </ul>
          </div>
        ))}

      <div
        className={`sidebar-footer ${isCollapsed ? "sidebar-footer--collapsed" : ""}`}
      >
        {isCollapsed ? (
          <button
            type="button"
            onClick={handleLogout}
            aria-label={`Log out ${currentUser.name}`}
            title="Log out"
            className="sidebar-user-avatar sidebar-footer-logout"
          >
            <LogOut size={17} strokeWidth={1.8} />
          </button>
        ) : (
          <>
            <div className="sidebar-user-avatar" aria-hidden="true">
              {initials}
            </div>
            <div className="sidebar-user-details">
              <strong>{currentUser.name}</strong>
              <span>{currentUser.role}</span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              aria-label={`Log out ${currentUser.name}`}
              title="Log out"
              className="sidebar-footer-logout"
            >
              <LogOut size={17} strokeWidth={1.8} />
            </button>
          </>
        )}
      </div>

      </div>
      </aside>
      <Tooltip
        id="sidebar-menu-tooltip"
        place="right"
        className="!bg-indigo-400 text-white  rounded-full px-3 py-1.5 text-xs font-medium shadow-md"
        classNameArrow="!bg-indigo-400"
      />
    </>
  );
};

export default Sidebar;
