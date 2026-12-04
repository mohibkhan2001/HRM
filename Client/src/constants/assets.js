// src/constants/sidebarMenus.js

export const sidebarMenus = {
  MAIN_ADMIN: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: "LayoutDashboard", path: "/hrm/dashboard" },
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
        { label: "Dashboard", icon: "LayoutDashboard", path: "/hr/dashboard" },
        { label: "Notifications", icon: "Bell", path: "/notifications" },
      ],
    },

    {
      title: "People",
      items: [
        { label: "Employees", icon: "Users", path: "/employees" },
        { label: "Departments", icon: "Building2", path: "/departments" },
        { label: "Designations", icon: "Briefcase", path: "/designations" },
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

import {
  FiUsers,
  FiCheck,
  FiCalendar,
  FiClock,
  FiUserPlus,
  FiMoreHorizontal,
  FiChevronUp,
  FiChevronDown,
} from "react-icons/fi";

export const dashboardStatsData = [
  {
    id: "total-employees",
    title: "Total employees",
    value: 248,
    trend: {
      direction: "up", // "up" | "down"
      highlight: "12.5%",
      label: "vs last month",
    },
    icon: FiUsers,
    badgeStyle: {
      bgClass: "bg-purple-100/80",
      iconClass: "text-purple-600",
    },
  },
  {
    id: "present-today",
    title: "Present today",
    value: 216,
    trend: {
      direction: "up",
      highlight: "3.2%",
      label: "87% attendance",
    },
    icon: FiCheck,
    badgeStyle: {
      bgClass: "bg-emerald-100/80",
      iconClass: "text-emerald-600",
    },
  },
  {
    id: "on-leave",
    title: "On leave / HD",
    value: 18,
    trend: {
      direction: "down",
      highlight: "2.1%",
      label: "7.3% of workforce",
    },
    icon: FiCalendar,
    badgeStyle: {
      bgClass: "bg-amber-100/80",
      iconClass: "text-amber-600",
    },
  },
  {
    id: "pending-requests",
    title: "Pending Leave / HD requests",
    value: 12,
    trend: {
      direction: "up",
      highlight: "4 new",
      label: "need your attention",
    },
    icon: FiClock,
    badgeStyle: {
      bgClass: "bg-indigo-100/80",
      iconClass: "text-indigo-600",
    },
  },
  {
    id: "new-joiners",
    title: "New joiners",
    value: 8,
    trend: {
      direction: "up",
      highlight: "2 more",
      label: "than last month",
    },
    icon: FiUserPlus,
    badgeStyle: {
      bgClass: "bg-purple-100/80",
      iconClass: "text-purple-600",
    },
  },
];

export const employeesData = [
  {
    id: "EMP-001",
    name: "Ava Patel",
    email: "ava.patel@example.com",
    role: "HR Manager",
    department: "Human Resources",
    status: "Active",
    joinedAt: "2023-04-15",
  },
  {
    id: "EMP-002",
    name: "Noah Williams",
    email: "noah.williams@example.com",
    role: "Software Engineer",
    department: "Engineering",
    status: "Active",
    joinedAt: "2022-09-05",
  },
  {
    id: "EMP-003",
    name: "Mia Chen",
    email: "mia.chen@example.com",
    role: "Product Designer",
    department: "Design",
    status: "On leave",
    joinedAt: "2024-01-22",
  },
  {
    id: "EMP-004",
    name: "Liam Johnson",
    email: "liam.johnson@example.com",
    role: "Finance Analyst",
    department: "Finance",
    status: "Active",
    joinedAt: "2021-11-08",
  },
  {
    id: "EMP-005",
    name: "Sofia Garcia",
    email: "sofia.garcia@example.com",
    role: "Recruiter",
    department: "Human Resources",
    status: "Probation",
    joinedAt: "2025-02-03",
  },
];

export const actionIcons = {
  more: FiMoreHorizontal,
  up: FiChevronUp,
  down: FiChevronDown,
};

export const WEEKLY_ATTENDANCE_DATA = [
  { day: "Mon", present: 76, absent: 16, late: 8 },
  { day: "Tue", present: 78, absent: 14, late: 8 },
  { day: "Wed", present: 79, absent: 13, late: 8 },
  { day: "Thu", present: 73, absent: 18, late: 9 },
  { day: "Fri", present: 81, absent: 12, late: 7 },
  { day: "Sat", present: 75, absent: 17, late: 8 },
  { day: "Sun", present: 80, absent: 13, late: 7 },
];

export const departmentsData = [
  {
    id: 1,
    name: "Human Resources",
    description:
      "Managing employee relations, recruitment, and organizational development.",
    employeeCount: 12,
  },
  {
    id: 2,
    name: "Engineering",
    description:
      "Building, maintaining, and improving company products and technology.",
    employeeCount: 28,
  },
  {
    id: 3,
    name: "Finance",
    description:
      "Handling financial planning, accounting, and company budgets.",
    employeeCount: 8,
  },
  {
    id: 4,
    name: "Marketing",
    description: "Managing brand strategy, campaigns, and customer engagement.",
    employeeCount: 15,
  },
  {
    id: 5,
    name: "Sales",
    description:
      "Driving revenue through customer acquisition and relationship management.",
    employeeCount: 18,
  },
  {
    id: 6,
    name: "Operations",
    description: "Overseeing daily business operations and internal processes.",
    employeeCount: 10,
  },
];

export const assetsData = [
  {
    id: 1,
    assetId: "AST-001",
    name: "Dell Latitude 5440",
    category: "Laptop",
    brand: "Dell",
    model: "Latitude 5440",
    serialNumber: "DL-5440-2024-001",
    purchaseDate: "2024-02-15",
    purchaseCost: 185000,
    assignedTo: "Ahmed Khan",
    department: "Engineering",
    condition: "Excellent",
    status: "Assigned",
  },
  {
    id: 2,
    assetId: "AST-002",
    name: "HP EliteBook 840",
    category: "Laptop",
    brand: "HP",
    model: "EliteBook 840 G9",
    serialNumber: "HP-840-2024-002",
    purchaseDate: "2024-03-10",
    purchaseCost: 210000,
    assignedTo: "Sara Ali",
    department: "Human Resources",
    condition: "Good",
    status: "Assigned",
  },
  {
    id: 3,
    assetId: "AST-003",
    name: "Lenovo ThinkPad E14",
    category: "Laptop",
    brand: "Lenovo",
    model: "ThinkPad E14",
    serialNumber: "LN-E14-2024-003",
    purchaseDate: "2024-04-20",
    purchaseCost: 165000,
    assignedTo: null,
    department: null,
    condition: "Excellent",
    status: "Available",
  },
  {
    id: 4,
    assetId: "AST-004",
    name: "Dell OptiPlex Desktop",
    category: "Desktop",
    brand: "Dell",
    model: "OptiPlex 7010",
    serialNumber: "DL-OPT-004",
    purchaseDate: "2024-01-12",
    purchaseCost: 145000,
    assignedTo: "Usman Ahmed",
    department: "Finance",
    condition: "Good",
    status: "Assigned",
  },
  {
    id: 5,
    assetId: "AST-005",
    name: "HP Monitor 24-inch",
    category: "Monitor",
    brand: "HP",
    model: "P24v G5",
    serialNumber: "HP-MON-005",
    purchaseDate: "2024-02-18",
    purchaseCost: 42000,
    assignedTo: "Ahmed Khan",
    department: "Engineering",
    condition: "Excellent",
    status: "Assigned",
  },
  {
    id: 6,
    assetId: "AST-006",
    name: "Logitech Wireless Keyboard",
    category: "Keyboard",
    brand: "Logitech",
    model: "K270",
    serialNumber: "LOG-KB-006",
    purchaseDate: "2024-05-05",
    purchaseCost: 6500,
    assignedTo: "Sara Ali",
    department: "Human Resources",
    condition: "Good",
    status: "Assigned",
  },
  {
    id: 7,
    assetId: "AST-007",
    name: "Logitech Wireless Mouse",
    category: "Mouse",
    brand: "Logitech",
    model: "M185",
    serialNumber: "LOG-MS-007",
    purchaseDate: "2024-05-05",
    purchaseCost: 3500,
    assignedTo: null,
    department: null,
    condition: "Excellent",
    status: "Available",
  },
  {
    id: 9,
    assetId: "AST-009",
    name: "Ergonomic Office Chair",
    category: "Furniture",
    brand: "Interwood",
    model: "Ergo Chair",
    serialNumber: "IW-CH-009",
    purchaseDate: "2024-01-20",
    purchaseCost: 38000,
    assignedTo: "Ahmed Khan",
    department: "Engineering",
    condition: "Good",
    status: "Assigned",
  },
  {
    id: 10,
    assetId: "AST-010",
    name: "Executive Office Chair",
    category: "Furniture",
    brand: "Interwood",
    model: "Executive Pro",
    serialNumber: "IW-CH-010",
    purchaseDate: "2024-02-10",
    purchaseCost: 55000,
    assignedTo: null,
    department: null,
    condition: "Excellent",
    status: "Available",
  },
  {
    id: 12,
    assetId: "AST-012",
    name: "APC UPS",
    category: "Equipment",
    brand: "APC",
    model: "Back-UPS 1100VA",
    serialNumber: "APC-UPS-012",
    purchaseDate: "2024-03-01",
    purchaseCost: 32000,
    assignedTo: null,
    department: "IT",
    condition: "Good",
    status: "Assigned",
  },
  {
    id: 13,
    assetId: "AST-013",
    name: "Epson Projector",
    category: "Equipment",
    brand: "Epson",
    model: "EB-E01",
    serialNumber: "EPS-PJ-013",
    purchaseDate: "2024-04-12",
    purchaseCost: 125000,
    assignedTo: null,
    department: null,
    condition: "Excellent",
    status: "Available",
  },
  {
    id: 14,
    assetId: "AST-014",
    name: "HP LaserJet Printer",
    category: "Printer",
    brand: "HP",
    model: "LaserJet Pro M404",
    serialNumber: "HP-PR-014",
    purchaseDate: "2024-02-22",
    purchaseCost: 85000,
    assignedTo: null,
    department: "Administration",
    condition: "Good",
    status: "Assigned",
  },
];

export const inventoryData = [
  {
    id: 1,
    itemId: "INV-001",
    name: "Tea Bags",
    category: "Pantry",
    quantity: 250,
    unit: "Bags",
    minimumStock: 50,
    purchasePrice: 15,
    supplier: "National Tea Suppliers",
    lastRestocked: "2026-11-20",
    status: "In Stock",
  },
  {
    id: 2,
    itemId: "INV-002",
    name: "Sugar",
    category: "Pantry",
    quantity: 10,
    unit: "Kg",
    minimumStock: 2,
    purchasePrice: 180,
    supplier: "Metro Cash & Carry",
    lastRestocked: "2026-11-22",
    status: "In Stock",
  },
  {
    id: 3,
    itemId: "INV-003",
    name: "Milk",
    category: "Pantry",
    quantity: 3,
    unit: "Litres",
    minimumStock: 5,
    purchasePrice: 280,
    supplier: "Dairy Fresh",
    lastRestocked: "2026-12-03",
    status: "Low Stock",
  },
  {
    id: 5,
    itemId: "INV-005",
    name: "Tissue Boxes",
    category: "Cleaning Supplies",
    quantity: 8,
    unit: "Boxes",
    minimumStock: 10,
    purchasePrice: 250,
    supplier: "Office Mart",
    lastRestocked: "2026-11-28",
    status: "Low Stock",
  },
  {
    id: 6,
    itemId: "INV-006",
    name: "Tissue Rolls",
    category: "Cleaning Supplies",
    quantity: 60,
    unit: "Rolls",
    minimumStock: 15,
    purchasePrice: 90,
    supplier: "Office Mart",
    lastRestocked: "2026-11-26",
    status: "In Stock",
  },
  {
    id: 7,
    itemId: "INV-007",
    name: "Hand Wash",
    category: "Cleaning Supplies",
    quantity: 12,
    unit: "Bottles",
    minimumStock: 3,
    purchasePrice: 350,
    supplier: "Clean Care",
    lastRestocked: "2026-11-21",
    status: "In Stock",
  },
  {
    id: 10,
    itemId: "INV-010",
    name: "Drinking Water",
    category: "Pantry",
    quantity: 30,
    unit: "Bottles",
    minimumStock: 10,
    purchasePrice: 80,
    supplier: "Aqua Pure",
    lastRestocked: "2026-12-01",
    status: "In Stock",
  },
  {
    id: 13,
    itemId: "INV-013",
    name: "Pens",
    category: "Stationery",
    quantity: 100,
    unit: "Pieces",
    minimumStock: 20,
    purchasePrice: 35,
    supplier: "Stationery World",
    lastRestocked: "2026-11-20",
    status: "In Stock",
  },
  {
    id: 14,
    itemId: "INV-014",
    name: "Notebooks",
    category: "Stationery",
    quantity: 30,
    unit: "Pieces",
    minimumStock: 10,
    purchasePrice: 180,
    supplier: "Stationery World",
    lastRestocked: "2026-11-22",
    status: "In Stock",
  },
  {
    id: 15,
    itemId: "INV-015",
    name: "Garbage Bags",
    category: "Cleaning Supplies",
    quantity: 100,
    unit: "Pieces",
    minimumStock: 20,
    purchasePrice: 20,
    supplier: "Clean Care",
    lastRestocked: "2026-11-24",
    status: "In Stock",
  },
  {
    id: 16,
    itemId: "INV-016",
    name: "First Aid Kit",
    category: "Medical Supplies",
    quantity: 2,
    unit: "Kits",
    minimumStock: 1,
    purchasePrice: 2500,
    supplier: "MediCare Suppliers",
    lastRestocked: "2026-10-15",
    status: "In Stock",
  },
  {
    id: 17,
    itemId: "INV-017",
    name: "Bandages",
    category: "Medical Supplies",
    quantity: 20,
    unit: "Packs",
    minimumStock: 5,
    purchasePrice: 150,
    supplier: "MediCare Suppliers",
    lastRestocked: "2026-11-10",
    status: "In Stock",
  },
  {
    id: 19,
    itemId: "INV-019",
    name: "Biscuits",
    category: "Pantry",
    quantity: 15,
    unit: "Packs",
    minimumStock: 5,
    purchasePrice: 250,
    supplier: "Metro Cash & Carry",
    lastRestocked: "2026-11-29",
    status: "In Stock",
  },
];
