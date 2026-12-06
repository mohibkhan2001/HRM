import PageContainer from "../../../components/common/PageContainer";
import StatsCards from "../../../components/dashboard/StatsCards";
import AttendanceOverviewChart from "./AttendanceOverviewChart";
import DashboardStats from "./DashboardStats";
import EmployeeDistributionCard from "./EmployeeDistributionCard";
import UpcomingEventsCard from "./UpcomingEventsCard";

const HRDashboard = () => {
  return (
    <PageContainer>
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
    </PageContainer>
  );
};

export default HRDashboard;
