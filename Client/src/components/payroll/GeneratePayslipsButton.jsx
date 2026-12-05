import { FileCheck2 } from "lucide-react";

const GeneratePayslipsButton = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
  >
    <FileCheck2 size={16} />
    Generate payslips
  </button>
);

export default GeneratePayslipsButton;
