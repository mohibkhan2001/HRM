import DepartmentCard from "../../../components/department/DepartmentCard";
import PageContainer from "../../../components/common/PageContainer";
import { departmentsData } from "../../../constants/assets";

const Departments = () => {
  const handleAddEmployee = (department) => {
    console.log("Adding employee to:", department.name);
  };
  return (
    <PageContainer>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Departments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View your organization&apos;s departments and team sizes.
          </p>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700">
          {departmentsData.length} departments
        </span>
      </header>

      <section
        aria-label="Departments"
        className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {departmentsData.map((department) => (
          <DepartmentCard
            key={department.id}
            department={department}
            onAddEmployee={handleAddEmployee}
          />
        ))}
      </section>
    </PageContainer>
  );
};

export default Departments;
