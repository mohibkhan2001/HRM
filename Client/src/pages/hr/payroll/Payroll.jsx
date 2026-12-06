import { CalendarDays } from "lucide-react";
import PageContainer from "../../../components/common/PageContainer";
import { payrollPayslipsData } from "../../../constants/assets";
import GeneratePayslipsButton from "../../../components/payroll/GeneratePayslipsButton"
import Greetings from "../../../components/dashboard/Greetings"
import PayslipTable from "../../../components/payroll/PayslipTable"

const formatCurrency = (amount) =>
  `PKR ${new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 0,
  }).format(amount)}`;

const monthLabel = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
}).format(new Date());

const Payroll = () => {
  return (
    <PageContainer>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <Greetings
          showDate={false}
          greetingsHeading="Payroll Management"
          greetingsDescription="Review salaries, leave deductions, and employee payslips."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-600 shadow-sm">
            <CalendarDays size={16} className="text-slate-400" />
            <span className="sr-only">Payroll month</span>
            <input
              type="month"
              defaultValue={`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`}
              className="border-0 bg-transparent text-sm outline-none"
            />
          </label>
          <GeneratePayslipsButton />
        </div>
      </div>

      <PayslipTable
        payslips={payrollPayslipsData}
        monthLabel={monthLabel}
        formatCurrency={formatCurrency}
      />
    </PageContainer>
  );
};

export default Payroll;