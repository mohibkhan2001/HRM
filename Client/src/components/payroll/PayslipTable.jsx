import { useMemo, useState } from "react";
import { Search, Eye, Check, FilePlus2 } from "lucide-react";

const statusStyles = {
  Paid: "bg-emerald-50 text-emerald-700",
  Generated: "bg-indigo-50 text-indigo-700",
  Pending: "bg-amber-50 text-amber-700",
};

const PayslipTable = ({
  payslips,
  monthLabel,
  onViewPayslip,
  onUpdateStatus,
  formatCurrency,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  const filteredPayslips = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return payslips.filter((payslip) => {
      const matchesSearch =
        !query ||
        [payslip.name, payslip.id, payslip.department, payslip.role]
          .join(" ")
          .toLowerCase()
          .includes(query);
      const matchesStatus =
        statusFilter === "All statuses" || payslip.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [payslips, searchTerm, statusFilter]);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-slate-900">Employee payslips</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {monthLabel} · {payslips.length} employees
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400">
            <Search size={15} />
            <span className="sr-only">Search payslips</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search employees"
              className="w-36 border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 sm:w-44"
            />
          </label>
          <label>
            <span className="sr-only">Filter payslips by status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-indigo-400"
            >
              <option>All statuses</option>
              <option>Paid</option>
              <option>Generated</option>
              <option>Pending</option>
            </select>
          </label>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">Employee</th>
              <th className="px-4 py-3">Base salary</th>
              <th className="px-4 py-3">Leave balance</th>
              <th className="px-4 py-3">Deductible days</th>
              <th className="px-4 py-3">Leave adjustment</th>
              <th className="px-4 py-3">Deduction</th>
              <th className="px-4 py-3">Net pay</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredPayslips.map((payslip) => (
              <tr key={payslip.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${payslip.color}`}
                    >
                      {payslip.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-slate-800">
                        {payslip.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {payslip.id} · {payslip.department}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap text-slate-700">
                  {formatCurrency(payslip.baseSalary)}
                </td>
                <td
                  className={`px-4 py-3.5 font-medium ${
                    payslip.leaveBalance < 0
                      ? "text-rose-600"
                      : "text-slate-600"
                  }`}
                >
                  {payslip.leaveBalance}
                </td>
                <td className="px-4 py-3.5 text-slate-600">
                  {payslip.deductibleLeaveDays}
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-500">
                  {payslip.leaveAdjustment}
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                  {payslip.deduction
                    ? formatCurrency(payslip.deduction)
                    : "—"}
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap font-semibold text-slate-800">
                  {formatCurrency(payslip.netPay)}
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[payslip.status]}`}
                  >
                    {payslip.status}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    {payslip.status === "Pending" ? (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateStatus(payslip.id, "Generated")
                        }
                        aria-label={`Generate payslip for ${payslip.name}`}
                        title="Generate payslip"
                        className="rounded-md p-2 text-indigo-600 transition hover:bg-indigo-50"
                      >
                        <FilePlus2 size={16} />
                      </button>
                    ) : payslip.status === "Generated" ? (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(payslip.id, "Paid")}
                        aria-label={`Mark ${payslip.name}'s payslip as paid`}
                        title="Mark as paid"
                        className="rounded-md p-2 text-emerald-600 transition hover:bg-emerald-50"
                      >
                        <Check size={16} />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => onViewPayslip(payslip)}
                      aria-label={`View payslip for ${payslip.name}`}
                      title="View payslip"
                      className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredPayslips.length === 0 && (
              <tr>
                <td
                  colSpan="9"
                  className="px-5 py-10 text-center text-sm text-slate-500"
                >
                  No payslips match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        Showing {filteredPayslips.length} of {payslips.length} payslips
      </div>
    </section>
  );
};

export default PayslipTable;
