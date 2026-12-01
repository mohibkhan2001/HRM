import Greetings from "../../../../components/dashboard/Greetings";
import StatsCard from "../../../../components/dashboard/StatsCard";
import { dashboardStatsData } from "../../../../constants/assets";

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
    </div>
  );
};

export default Employees;