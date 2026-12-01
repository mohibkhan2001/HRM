import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

const EMPLOYEES_BY_DEPARTMENT = {
  "Software Engineering": [
    {
      id: "eng-1",
      name: "Usman Tariq",
      role: "Senior Frontend Engineer",
      joined: "Jan 15, 2024",
      initials: "UT",
      avatarClass: "bg-indigo-100 text-indigo-700",
    },
    {
      id: "eng-2",
      name: "Hina Siddiqui",
      role: "Backend Engineer",
      joined: "Mar 04, 2024",
      initials: "HS",
      avatarClass: "bg-sky-100 text-sky-700",
    },
    {
      id: "eng-3",
      name: "Zainab Farooq",
      role: "Full-Stack Engineer",
      joined: "Aug 19, 2024",
      initials: "ZF",
      avatarClass: "bg-violet-100 text-violet-700",
    },
    {
      id: "eng-4",
      name: "Hamza Raza",
      role: "QA & DevOps Engineer",
      joined: "Feb 10, 2025",
      initials: "HR",
      avatarClass: "bg-emerald-100 text-emerald-700",
    },
    {
      id: "eng-5",
      name: "Daniyal Ahmed",
      role: "Frontend Engineer",
      joined: "Sep 01, 2025",
      initials: "DA",
      avatarClass: "bg-amber-100 text-amber-700",
    },
  ],
  Designer: [
    {
      id: "des-1",
      name: "Maha Qureshi",
      role: "Lead Product Designer",
      joined: "Nov 12, 2023",
      initials: "MQ",
      avatarClass: "bg-fuchsia-100 text-fuchsia-700",
    },
    {
      id: "des-2",
      name: "Areeba Kamran",
      role: "UI/UX Designer",
      joined: "May 20, 2024",
      initials: "AK",
      avatarClass: "bg-rose-100 text-rose-700",
    },
    {
      id: "des-3",
      name: "Saad Mansoor",
      role: "Design Systems Designer",
      joined: "Oct 07, 2024",
      initials: "SM",
      avatarClass: "bg-indigo-100 text-indigo-700",
    },
    {
      id: "des-4",
      name: "Nadia Sohail",
      role: "Brand & Visual Designer",
      joined: "Apr 14, 2025",
      initials: "NS",
      avatarClass: "bg-teal-100 text-teal-700",
    },
  ],
  "Sales and Marketing": [
    {
      id: "sm-1",
      name: "Bilal Javed",
      role: "Growth & Campaigns Lead",
      joined: "Feb 01, 2024",
      initials: "BJ",
      avatarClass: "bg-amber-100 text-amber-700",
    },
    {
      id: "sm-2",
      name: "Sana Baig",
      role: "Account Executive",
      joined: "Jun 11, 2024",
      initials: "SB",
      avatarClass: "bg-indigo-100 text-indigo-700",
    },
    {
      id: "sm-3",
      name: "Fahad Mehmood",
      role: "Performance Marketer",
      joined: "Jan 20, 2025",
      initials: "FM",
      avatarClass: "bg-emerald-100 text-emerald-700",
    },
    {
      id: "sm-4",
      name: "Maryam Khalid",
      role: "Content & Partnerships",
      joined: "Jul 08, 2025",
      initials: "MK",
      avatarClass: "bg-purple-100 text-purple-700",
    },
  ],
  Finance: [
    {
      id: "fin-1",
      name: "Tariq Nadeem",
      role: "Finance Manager",
      joined: "Sep 18, 2023",
      initials: "TN",
      avatarClass: "bg-slate-200 text-slate-700",
    },
    {
      id: "fin-2",
      name: "Rabia Sheikh",
      role: "Payroll & Accounts Lead",
      joined: "Apr 02, 2024",
      initials: "RS",
      avatarClass: "bg-emerald-100 text-emerald-700",
    },
    {
      id: "fin-3",
      name: "Kamran Siddiqi",
      role: "FP&A Analyst",
      joined: "Mar 17, 2025",
      initials: "KS",
      avatarClass: "bg-sky-100 text-sky-700",
    },
  ],
  HR: [
    {
      id: "hr-1",
      name: "Sadia Rehman",
      role: "HR Business Partner",
      joined: "Oct 10, 2023",
      initials: "SR",
      avatarClass: "bg-rose-100 text-rose-700",
    },
    {
      id: "hr-2",
      name: "Faisal Latif",
      role: "Talent Acquisition Specialist",
      joined: "Jul 22, 2024",
      initials: "FL",
      avatarClass: "bg-indigo-100 text-indigo-700",
    },
    {
      id: "hr-3",
      name: "Mehwish Aslam",
      role: "People Operations Coordinator",
      joined: "Jan 13, 2025",
      initials: "MA",
      avatarClass: "bg-violet-100 text-violet-700",
    },
  ],
};

const DEPARTMENT_OPTIONS = Object.keys(EMPLOYEES_BY_DEPARTMENT);

const EmployeeDistributionCard = ({
  employeesByDepartment = EMPLOYEES_BY_DEPARTMENT,
  onSelectEmployee,
}) => {
  const [selectedDepartment, setSelectedDepartment] = useState(
    DEPARTMENT_OPTIONS[0]
  );

  const members = useMemo(
    () => employeesByDepartment[selectedDepartment] ?? [],
    [employeesByDepartment, selectedDepartment]
  );

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Employee distribution
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            {selectedDepartment} · {members.length}{" "}
            {members.length === 1 ? "member" : "members"}
          </p>
        </div>

        <div className="relative">
          <select
            aria-label="Filter employees by department"
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="h-9 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white pr-8 pl-3.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:outline-none"
          >
            {DEPARTMENT_OPTIONS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      {/* Filtered Employee List */}
      <div className="divide-y divide-slate-100">
        {members.map((person) => (
          <button
            key={person.id}
            type="button"
            onClick={() => onSelectEmployee?.(person)}
            className="flex w-full items-center justify-between gap-3 py-3 text-left first:pt-1 last:pb-1 transition-colors hover:bg-slate-50/70"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${person.avatarClass}`}
              >
                {person.initials}
              </div>

              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-semibold text-slate-900">
                  {person.name}
                </p>
                <p className="truncate text-xs text-slate-400">{person.role}</p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <span className="block text-[10px] font-medium tracking-wide text-slate-400 uppercase">
                Joined
              </span>
              <span className="text-xs font-medium text-slate-600 tabular-nums">
                {person.joined}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmployeeDistributionCard;