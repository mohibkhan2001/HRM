import StatsCard from "../../../components/dashboard/StatsCard";
import AttendanceDirectory from "../../../components/dashboard/AttendanceDirectory";
import { dashboardStatsData } from "../../../constants/assets";

const Attendance = () => {
  return (
    <div className="flex flex-col gap-6 px-6 py-12 lg:px-10">
      <section
        aria-label="Dashboard key statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        {dashboardStatsData.map((card) => (
          <StatsCard key={card.id} card={card} />
        ))}
      </section>
      <AttendanceDirectory />
    </div>
  );
};

export default Attendance;
