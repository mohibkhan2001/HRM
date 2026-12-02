import Greetings from "../../../components/dashboard/Greetings";
import StatsCard from "../../../components/dashboard/StatsCard";
import AddEmployeeBtn from "../../../components/common/addEmployeeBtn";
import EmployeeDirectory from "../../../components/dashboard/EmployeeDirectory";
import { dashboardStatsData } from "../../../constants/assets";

const Employees = () => {
  return (
    <div className="flex flex-col gap-6 px-6 py-12 lg:px-10">
      <div className="flex flex-wrap justify-between gap-6 items-center">
        <Greetings
        showDate={false}
          greetingsHeading="Good Morning, Mohib Khan"
          greetingsDescription="Here’s what’s happening with your team today."
        />
        <AddEmployeeBtn />
      </div>
      <section
        aria-label="Dashboard key statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        {dashboardStatsData.map((card) => (
          <StatsCard key={card.id} card={card} />
        ))}
      </section>
      <EmployeeDirectory />
    </div>
  );
};

export default Employees;
