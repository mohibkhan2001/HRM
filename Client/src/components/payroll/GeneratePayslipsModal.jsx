import { FileCheck2, X } from "lucide-react";

const GeneratePayslipsModal = ({
  monthLabel,
  employeeCount,
  pendingCount,
  onClose,
  onGenerate,
}) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
    onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}
  >
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="generate-payslips-title"
      className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
    >
      <div className="flex items-start justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <FileCheck2 size={21} />
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={18} />
        </button>
      </div>
      <h2
        id="generate-payslips-title"
        className="mt-4 text-lg font-semibold text-slate-900"
      >
        Generate payslips
      </h2>
      <p className="mt-1 text-sm leading-6 text-slate-500">
        Create payslips for {monthLabel}. Unpaid leave deductions will be
        included in each employee’s net pay.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Employees in payroll</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">
            {employeeCount}
          </p>
        </div>
        <div className="rounded-lg bg-amber-50 p-3">
          <p className="text-xs text-amber-700">Awaiting generation</p>
          <p className="mt-1 text-lg font-semibold text-amber-800">
            {pendingCount}
          </p>
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onGenerate}
          disabled={pendingCount === 0}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Generate {pendingCount ? `${pendingCount} payslips` : "payslips"}
        </button>
      </div>
    </section>
  </div>
);

export default GeneratePayslipsModal;
