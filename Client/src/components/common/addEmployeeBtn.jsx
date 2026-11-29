import { Plus } from "lucide-react";
const addEmployeeBtn = () => {
  return (
    <button
      type="button"
      className="header-add-button flex h-10 items-center gap-2 rounded-sm bg-primary px-4 py-5 text-[13px] font-semibold text-white shadow-sm"
    >
      <Plus size={17} strokeWidth={2} />
      <span>Add employee</span>
    </button>
  );
};

export default addEmployeeBtn;
