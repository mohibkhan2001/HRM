import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Table, TableCard } from "../application/table/table";
import { employeesData } from "../../constants/assets";
import useSearchPagination from "../../hooks/useSearchPagination";

const employeeStatusClasses = {
  Active: "bg-emerald-50 text-emerald-700",
  "On leave": "bg-amber-50 text-amber-700",
  Probation: "bg-indigo-50 text-indigo-700",
};

const PAGE_SIZE = 10;

const EmployeeDirectory = () => {
  const {
    searchQuery,
    updateSearchQuery,
    filteredItems: filteredEmployees,
    pageItems: pageEmployees,
    page,
    pageCount,
    firstItem: firstEmployee,
    lastItem: lastEmployee,
    setPage,
  } = useSearchPagination(employeesData, PAGE_SIZE);

  return (
    <TableCard.Root>
      <TableCard.Header
        title="Employee directory"
        badge={employeesData.length}
        description="Manage your organization's employees."
        contentTrailing={
          <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-slate-400 md:w-72">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => updateSearchQuery(event.target.value)}
              placeholder="Search employees..."
              aria-label="Search employees"
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        }
      />
      <Table aria-label="Employee directory">
        <Table.Header>
          <Table.Head id="id" label="Employee ID" />
          <Table.Head id="name" label="Name" />
          <Table.Head id="email" label="Email" />
          <Table.Head id="role" label="Designation" />
          <Table.Head id="department" label="Department" />
          <Table.Head id="status" label="Status" />
          <Table.Head id="leaves" label="Remaining Leaves" />
        </Table.Header>
        <Table.Body items={pageEmployees}>
          {(employee) => (
            <Table.Row id={employee.id} key={employee.id}>
              <Table.Cell>{employee.id}</Table.Cell>
              <Table.Cell>{employee.name}</Table.Cell>
              <Table.Cell>{employee.email}</Table.Cell>
              <Table.Cell>{employee.role}</Table.Cell>
              <Table.Cell>{employee.department}</Table.Cell>

              <Table.Cell>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    employeeStatusClasses[employee.status] ??
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  {employee.status}
                </span>
              </Table.Cell>
              <Table.Cell>{employee.remainingLeaves}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
      <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <p aria-live="polite">
          {filteredEmployees.length
            ? `Showing ${firstEmployee}-${lastEmployee} of ${filteredEmployees.length} employees`
            : "No employees match your search."}
        </p>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="mr-2 text-slate-500">
            Page {page} of {pageCount}
          </span>
          <button
            type="button"
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next page"
            disabled={page === pageCount}
            onClick={() => setPage(page + 1)}
            className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </TableCard.Root>
  );
};

export default EmployeeDirectory;
