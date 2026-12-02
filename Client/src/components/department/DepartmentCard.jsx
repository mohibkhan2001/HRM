
import { Building2, Plus, Users } from "lucide-react";

const DepartmentCard = ({ department, onAddEmployee }) => {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200  hover:border-indigo-200 hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Building2 size={20} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <h2 className="text-base font-semibold text-slate-900">
            {department.name}
          </h2>
          <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-slate-500">
            {department.description}
          </p>
        </div>

        {onAddEmployee && (
          <button
            type="button"
            onClick={() => onAddEmployee(department)}
            data-tooltip-id="sidebar-menu-tooltip"
            data-tooltip-content={`Add employee to ${department.name}`}
            aria-label={`Add employee to ${department.name}`}
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-primary text-white transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <Plus size={17} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Users size={16} aria-hidden="true" />
          <span>Employees</span>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-700">
          {department.employeeCount}
        </span>
      </div>
    </article>
  );
};

export default DepartmentCard;
