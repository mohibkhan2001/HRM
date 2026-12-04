import AttendanceOverviewChart from "./AttendanceOverviewChart";
import DashboardStats from "./DashboardStats";
import EmployeeDistributionCard from "./EmployeeDistributionCard";
import StatsCards from "./StatsCards";
import UpcomingEventsCard from "./UpcomingEventsCard";

const HRDashboard = () => {
  return (
    <div className="flex flex-col gap-6 px-6 py-12 lg:px-10">
      <DashboardStats
        greetingsHeading="Welcome back, Mohib Khan"
        greetingsDescription="Here is what's happening with your team today."
      />
      <StatsCards />
      <AttendanceOverviewChart />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <EmployeeDistributionCard />
        <UpcomingEventsCard />
      </div>
    </div>
  );
};

export default HRDashboard;
