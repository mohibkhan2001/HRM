import { Download, X } from "lucide-react";

const PayslipDetailsModal = ({
  payslip,
  monthLabel,
  formatCurrency,
  onClose,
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
      aria-labelledby="payslip-details-title"
      className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl"
    >
      <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
            {monthLabel}
          </p>
          <h2
            id="payslip-details-title"
            className="mt-1 text-lg font-semibold text-slate-900"
          >
            Payslip details
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={18} />
        </button>
      </div>
      <div className="px-6 py-5">
        <div className="flex items-center gap-3">
          <span
            className={`flex size-11 items-center justify-center rounded-full text-sm font-semibold ${payslip.color}`}
          >
            {payslip.initials}
          </span>
          <div>
            <p className="font-semibold text-slate-900">{payslip.name}</p>
            <p className="text-sm text-slate-500">
              {payslip.role} · {payslip.id}
            </p>
          </div>
        </div>
        <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-100 px-4">
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-slate-500">Base salary</dt>
            <dd className="font-medium text-slate-800">
              {formatCurrency(payslip.baseSalary)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-slate-500">Remaining leave balance</dt>
            <dd
              className={`font-medium ${
                payslip.leaveBalance < 0 ? "text-rose-600" : "text-slate-800"
              }`}
            >
              {payslip.leaveBalance} days
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-slate-500">Deductible leave days</dt>
            <dd className="font-medium text-slate-800">
              {payslip.deductibleLeaveDays}{" "}
              {payslip.deductibleLeaveDays === 1 ? "day" : "days"}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-slate-500">Leave adjustment</dt>
            <dd className="text-right font-medium text-slate-800">
              {payslip.leaveAdjustment}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-slate-500">Leave deduction</dt>
            <dd className="font-medium text-rose-600">
              −{formatCurrency(payslip.deduction)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="font-semibold text-slate-800">Net pay</dt>
            <dd className="font-bold text-slate-900">
              {formatCurrency(payslip.netPay)}
            </dd>
          </div>
        </dl>
        <div className="mt-4 flex items-center justify-between">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {payslip.status}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <Download size={15} />
            Print payslip
          </button>
        </div>
      </div>
    </section>
  </div>
);

export default PayslipDetailsModal;
