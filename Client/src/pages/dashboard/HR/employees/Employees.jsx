import Greetings from "../../../../components/dashboard/Greetings";
import StatsCard from "../../../../components/dashboard/StatsCard";
import {
  dashboardStatsData,
  employeesData,
} from "../../../../constants/assets";
import {
  Table,
  TableCard,
} from "../../../../components/application/table/table";

const employeeStatusClasses = {
  Active: "bg-emerald-50 text-emerald-700",
  "On leave": "bg-amber-50 text-amber-700",
  Probation: "bg-indigo-50 text-indigo-700",
};

const Employees = () => {
  return (
    <div className="flex flex-col gap-6 px-6 py-12 lg:px-10">
      <Greetings />
      <section
        aria-label="Dashboard key statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        {dashboardStatsData.map((card) => (
          <StatsCard key={card.id} card={card} />
        ))}
      </section>
      <TableCard.Root>
        <TableCard.Header
          title="Employee directory"
          badge={employeesData.length}
          description="Manage your organization's employees."
        />
        <Table aria-label="Employee directory">
          <Table.Header>
            <Table.Head id="id" label="Employee ID" />
            <Table.Head id="name" label="Name" />
            <Table.Head id="email" label="Email" />
            <Table.Head id="role" label="Role" />
            <Table.Head id="department" label="Department" />
            <Table.Head id="status" label="Status" />
            <Table.Head id="joinedAt" label="Date joined" />
          </Table.Header>
          <Table.Body items={employeesData}>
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
                <Table.Cell>{employee.joinedAt}</Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </TableCard.Root>
    </div>
  );
};

export default Employees;