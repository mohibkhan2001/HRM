import { useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Table, TableCard } from "../application/table/table";
import { employeesData } from "../../constants/assets";

const PAGE_SIZE = 10;

const attendanceByEmployeeId = {
  "EMP-001": {
    remainingLeaves: 14,
    status: "Present",
    checkInTime: "09:02 AM",
    location: "New York Office",
  },
  "EMP-002": {
    remainingLeaves: 10,
    status: "Present",
    checkInTime: "08:54 AM",
    location: "Remote · Brooklyn, NY",
  },
  "EMP-003": {
    remainingLeaves: 8,
    status: "On leave",
    checkInTime: "—",
    location: "—",
  },
  "EMP-004": {
    remainingLeaves: 16,
    status: "Late",
    checkInTime: "09:24 AM",
    location: "New York Office",
  },
  "EMP-005": {
    remainingLeaves: 12,
    status: "Absent",
    checkInTime: "—",
    location: "—",
  },
};

const attendanceStatusClasses = {
  Present: "bg-emerald-50 text-emerald-700",
  Late: "bg-amber-50 text-amber-700",
  "On leave": "bg-indigo-50 text-indigo-700",
  Absent: "bg-rose-50 text-rose-700",
};

const attendanceRecords = employeesData.map((employee) => ({
  ...employee,
  ...attendanceByEmployeeId[employee.id],
}));

const AttendanceDirectory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredRecords = attendanceRecords.filter((record) =>
    Object.values(record).some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(normalizedSearch),
    ),
  );
  const pageCount = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const page = Math.min(currentPage, pageCount);
  const pageRecords = filteredRecords.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );
  const firstRecord = filteredRecords.length ? (page - 1) * PAGE_SIZE + 1 : 0;
  const lastRecord = Math.min(page * PAGE_SIZE, filteredRecords.length);

  return (
    <TableCard.Root>
      <TableCard.Header
        title="Attendance records"
        badge={
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            {attendanceRecords.length} Employees
          </span>
        }
        description="Review employee check-in times, locations, and leave balances."
        contentTrailing={
          <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-slate-400 md:w-72">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search attendance..."
              aria-label="Search attendance records"
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        }
      />
      <Table aria-label="Employee attendance records">
        <Table.Header>
          <Table.Head id="id" label="Employee ID" />
          <Table.Head id="name" label="Name" />
          <Table.Head id="role" label="Designation" />
          <Table.Head id="department" label="Department" />
          <Table.Head id="remainingLeaves" label="Remaining leaves" />
          <Table.Head id="checkInTime" label="Check-in time" />
          <Table.Head id="location" label="Location" />
          <Table.Head id="status" label="Attendance" />
        </Table.Header>
        <Table.Body items={pageRecords}>
          {(record) => (
            <Table.Row id={record.id} key={record.id}>
              <Table.Cell>{record.id}</Table.Cell>
              <Table.Cell>{record.name}</Table.Cell>
              <Table.Cell>{record.role}</Table.Cell>
              <Table.Cell>{record.department}</Table.Cell>
              <Table.Cell>{record.remainingLeaves} days</Table.Cell>
              <Table.Cell>{record.checkInTime}</Table.Cell>
              <Table.Cell>{record.location}</Table.Cell>
              <Table.Cell>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    attendanceStatusClasses[record.status] ??
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  {record.status}
                </span>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
      <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <p aria-live="polite">
          {filteredRecords.length
            ? `Showing ${firstRecord}-${lastRecord} of ${filteredRecords.length} employees`
            : "No attendance records match your search."}
        </p>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="mr-2 text-slate-500">
            Page {page} of {pageCount}
          </span>
          <button
            type="button"
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => setCurrentPage(page - 1)}
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next page"
            disabled={page === pageCount}
            onClick={() => setCurrentPage(page + 1)}
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </TableCard.Root>
  );
};

export default AttendanceDirectory;
