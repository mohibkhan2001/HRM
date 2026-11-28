import { Bell, CalendarDays, CircleHelp, Search, Plus } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AddEmployeeBtn from "./addEmployeeBtn";

const pageNames = {
  "/hr/dashboard": "Dashboard",
  "/main-admin/dashboard": "Dashboard",
  "/team/dashboard": "Dashboard",
  "/employee/dashboard": "Dashboard",
  "/employees": "Employees",
  "/departments": "Departments",
  "/attendance": "Attendance",
  "/leaves": "Leave Management",
  "/payroll": "Payroll",
  "/recruitment": "Recruitment",
  "/settings": "Settings",
};

const Header = ({ isSidebarCollapsed }) => {
  const location = useLocation();
  const currentPage = pageNames[location.pathname] || "Dashboard";
  const [currentDate, setCurrentDate] = useState(() =>
    new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    }).format(new Date())
  );

  useEffect(() => {
    const updateDate = () => {
      setCurrentDate(
        new Intl.DateTimeFormat("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        }).format(new Date())
      );
    };

    const intervalId = window.setInterval(updateDate, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <header
      className={`app-header flex h-[72px] items-center justify-between border-b bg-white ${
        isSidebarCollapsed ? "app-header--merged" : ""
      }`}
    >
      <div className="header-breadcrumb flex h-full items-center">
        <div className="flex items-center gap-2 whitespace-nowrap text-[13px]">
          <span className="font-medium text-slate-400">HRM360</span>
          <ChevronRight size={14} className="text-slate-300" />
          <span className="font-semibold text-slate-700">{currentPage}</span>
        </div>
      </div>

      <div className="header-actions flex items-center gap-3">
        <label className="header-search flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-400">
          <Search size={16} strokeWidth={1.8} />
          <input
            type="search"
            placeholder="Search anything..."
            aria-label="Search anything"
            className="w-48 border-0 bg-transparent text-[13px] text-slate-700 outline-none placeholder:text-slate-400"
          />
          <span className="flex h-6 items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 text-[10px] text-slate-400">
            <span>⌘</span>
            <span>K</span>
          </span>
        </label>

        <div className="header-date flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] text-slate-600">
          <CalendarDays size={15} className="text-slate-400" />
          <span>{currentDate}</span>
        </div>

        <button
          type="button"
          aria-label="Help"
          className="header-icon-button flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
        >
          <CircleHelp size={18} strokeWidth={1.8} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="header-icon-button relative flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
        >
          <Bell size={18} strokeWidth={1.8} />
          <span className="absolute right-[7px] top-[7px] flex size-4 items-center justify-center rounded-full border-2 border-white bg-red-500 text-[8px] font-bold text-white">
            3
          </span>
        </button>

        <AddEmployeeBtn/>
      </div>
    </header>
  );
};

export default Header;