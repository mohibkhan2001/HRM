// src/constants/sidebarMenus.js

export const sidebarMenus = {
  MAIN_ADMIN: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: "LayoutDashboard", path: "/dashboard" },
        {
          label: "Analytics & Insights",
          icon: "ChartNoAxesCombined",
          path: "/analytics",
        },
        { label: "Notifications", icon: "Bell", path: "/notifications" },
      ],
    },

    {
      title: "Organization",
      items: [
        { label: "Employees", icon: "Users", path: "/employees" },
        {
          label: "Organization Chart",
          icon: "Network",
          path: "/organization-chart",
        },
        { label: "Departments", icon: "Building2", path: "/departments" },
        { label: "Designations", icon: "Briefcase", path: "/designations" },
        { label: "Teams", icon: "UsersRound", path: "/teams" },
        { label: "Locations", icon: "MapPin", path: "/locations" },
      ],
    },

    {
      title: "People Operations",
      items: [
        { label: "Attendance", icon: "Clock", path: "/attendance" },
        { label: "Leave Management", icon: "CalendarDays", path: "/leaves" },
        { label: "Shifts & Schedules", icon: "CalendarClock", path: "/shifts" },
        { label: "Holidays", icon: "CalendarCheck", path: "/holidays" },
        { label: "Recruitment", icon: "UserPlus", path: "/recruitment" },
        { label: "Onboarding", icon: "UserCheck", path: "/onboarding" },
        { label: "Offboarding", icon: "UserMinus", path: "/offboarding" },
        { label: "Performance", icon: "TrendingUp", path: "/performance" },
        { label: "Training", icon: "GraduationCap", path: "/training" },
      ],
    },

    {
      title: "Business",
      items: [
        { label: "Payroll", icon: "Wallet", path: "/payroll" },
        { label: "Expenses", icon: "Receipt", path: "/expenses" },
        { label: "Benefits", icon: "HeartHandshake", path: "/benefits" },
        { label: "Assets", icon: "Laptop", path: "/assets" },
        { label: "Reports", icon: "FileBarChart", path: "/reports" },
      ],
    },

    {
      title: "Administration",
      items: [
        { label: "User Management", icon: "UserCog", path: "/users" },
        { label: "Roles & Permissions", icon: "ShieldCheck", path: "/roles" },
        { label: "Announcements", icon: "Megaphone", path: "/announcements" },
        { label: "Company Policies", icon: "FileText", path: "/policies" },
        { label: "Audit Logs", icon: "History", path: "/audit-logs" },
        { label: "Settings", icon: "Settings", path: "/settings" },
      ],
    },
  ],

  HR_ADMIN: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: "LayoutDashboard", path: "/dashboard" },
        { label: "Notifications", icon: "Bell", path: "/notifications" },
      ],
    },

    {
      title: "People",
      items: [
        { label: "Employees", icon: "Users", path: "/employees" },
        {
          label: "Employee Directory",
          icon: "Contact",
          path: "/employee-directory",
        },
        { label: "Departments", icon: "Building2", path: "/departments" },
        { label: "Designations", icon: "Briefcase", path: "/designations" },
        {
          label: "Organization Chart",
          icon: "Network",
          path: "/organization-chart",
        },
        {
          label: "Employee Documents",
          icon: "FolderOpen",
          path: "/employee-documents",
        },
      ],
    },

    {
      title: "Workforce",
      items: [
        { label: "Attendance", icon: "Clock", path: "/attendance" },
        {
          label: "Attendance Corrections",
          icon: "ClockArrowUp",
          path: "/attendance-corrections",
        },
        { label: "Leave Management", icon: "CalendarDays", path: "/leaves" },
        {
          label: "Leave Approvals",
          icon: "ClipboardCheck",
          path: "/leave-approvals",
        },
        { label: "Holidays", icon: "CalendarCheck", path: "/holidays" },
        {
          label: "Shifts & Scheduling",
          icon: "CalendarClock",
          path: "/shifts",
        },
      ],
    },

    {
      title: "Talent",
      items: [
        { label: "Recruitment", icon: "UserPlus", path: "/recruitment" },
        { label: "Candidates", icon: "ContactRound", path: "/candidates" },
        { label: "Onboarding", icon: "UserCheck", path: "/onboarding" },
        { label: "Offboarding", icon: "UserMinus", path: "/offboarding" },
      ],
    },

    {
      title: "Development",
      items: [
        {
          label: "Performance Reviews",
          icon: "TrendingUp",
          path: "/performance",
        },
        { label: "Goals & Objectives", icon: "Target", path: "/goals" },
        {
          label: "Training & Development",
          icon: "GraduationCap",
          path: "/training",
        },
      ],
    },

    {
      title: "Administration",
      items: [
        { label: "Payroll", icon: "Wallet", path: "/payroll" },
        { label: "Benefits", icon: "HeartHandshake", path: "/benefits" },
        { label: "Expenses", icon: "Receipt", path: "/expenses" },
        { label: "Assets", icon: "Laptop", path: "/assets" },
        { label: "Announcements", icon: "Megaphone", path: "/announcements" },
        { label: "HR Policies", icon: "FileText", path: "/policies" },
        { label: "Reports", icon: "FileBarChart", path: "/reports" },
        { label: "Settings", icon: "Settings", path: "/settings" },
      ],
    },
  ],

  TEAM_LEAD: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: "LayoutDashboard", path: "/dashboard" },
        { label: "Notifications", icon: "Bell", path: "/notifications" },
      ],
    },

    {
      title: "My Team",
      items: [
        { label: "Team Members", icon: "Users", path: "/my-team" },
        { label: "Team Directory", icon: "Contact", path: "/team-directory" },
        { label: "Team Attendance", icon: "Clock", path: "/team-attendance" },
        {
          label: "Attendance Corrections",
          icon: "ClockArrowUp",
          path: "/team-attendance-corrections",
        },
        {
          label: "Team Schedule",
          icon: "CalendarClock",
          path: "/team-schedule",
        },
        {
          label: "Team Calendar",
          icon: "CalendarDays",
          path: "/team-calendar",
        },
      ],
    },

    {
      title: "Approvals",
      items: [
        {
          label: "Leave Requests",
          icon: "CalendarCheck",
          path: "/leave-requests",
        },
        {
          label: "Attendance Approvals",
          icon: "ClipboardCheck",
          path: "/attendance-approvals",
        },
        {
          label: "Expense Approvals",
          icon: "Receipt",
          path: "/expense-approvals",
        },
      ],
    },

    {
      title: "Performance",
      items: [
        {
          label: "Team Performance",
          icon: "TrendingUp",
          path: "/team-performance",
        },
        { label: "Goals & Objectives", icon: "Target", path: "/team-goals" },
        {
          label: "Performance Reviews",
          icon: "ChartNoAxesCombined",
          path: "/team-reviews",
        },
        { label: "Tasks", icon: "ListTodo", path: "/team-tasks" },
      ],
    },

    {
      title: "Communication",
      items: [
        { label: "Announcements", icon: "Megaphone", path: "/announcements" },
        { label: "Reports", icon: "FileBarChart", path: "/team-reports" },
      ],
    },

    {
      title: "Personal",
      items: [
        { label: "My Profile", icon: "User", path: "/my-profile" },
        { label: "My Attendance", icon: "Clock", path: "/my-attendance" },
        { label: "My Leaves", icon: "CalendarDays", path: "/my-leaves" },
        { label: "Settings", icon: "Settings", path: "/settings" },
      ],
    },
  ],

  EMPLOYEE: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: "LayoutDashboard", path: "/dashboard" },
        { label: "Notifications", icon: "Bell", path: "/notifications" },
      ],
    },

    {
      title: "My Work",
      items: [
        { label: "My Profile", icon: "User", path: "/my-profile" },
        { label: "My Attendance", icon: "Clock", path: "/my-attendance" },
        { label: "Check In / Out", icon: "LogIn", path: "/check-in" },
        {
          label: "Attendance History",
          icon: "History",
          path: "/attendance-history",
        },
        {
          label: "Attendance Corrections",
          icon: "ClockArrowUp",
          path: "/attendance-corrections",
        },
        { label: "My Schedule", icon: "CalendarClock", path: "/my-schedule" },
        { label: "My Tasks", icon: "ListTodo", path: "/my-tasks" },
      ],
    },

    {
      title: "Leave & Time Off",
      items: [
        { label: "My Leaves", icon: "CalendarDays", path: "/my-leaves" },
        {
          label: "Apply for Leave",
          icon: "CalendarPlus",
          path: "/apply-leave",
        },
        { label: "Leave Balance", icon: "Wallet", path: "/leave-balance" },
        { label: "Leave History", icon: "History", path: "/leave-history" },
        { label: "Holidays", icon: "CalendarCheck", path: "/holidays" },
      ],
    },

    {
      title: "My Benefits",
      items: [
        { label: "Payslips", icon: "Wallet", path: "/my-payslips" },
        { label: "Benefits", icon: "HeartHandshake", path: "/my-benefits" },
        { label: "My Documents", icon: "FolderOpen", path: "/my-documents" },
        { label: "My Assets", icon: "Laptop", path: "/my-assets" },
      ],
    },

    {
      title: "Growth",
      items: [
        {
          label: "Goals & Performance",
          icon: "TrendingUp",
          path: "/my-performance",
        },
        {
          label: "Training & Courses",
          icon: "GraduationCap",
          path: "/my-training",
        },
      ],
    },

    {
      title: "Company",
      items: [
        { label: "Company Directory", icon: "Contact", path: "/directory" },
        { label: "Announcements", icon: "Megaphone", path: "/announcements" },
        { label: "Company Policies", icon: "FileText", path: "/policies" },
        { label: "Help & HR Support", icon: "LifeBuoy", path: "/support" },
      ],
    },

    {
      title: "Personal",
      items: [{ label: "Settings", icon: "Settings", path: "/settings" }],
    },
  ],
};
