import PageContainer from "../../../components/common/PageContainer";
import AttendanceDirectory from "../../../components/dashboard/AttendanceDirectory";
import StatsCards from "../../../components/dashboard/StatsCards";

const Attendance = () => {
  return (
    <PageContainer>
      <StatsCards />
      <AttendanceDirectory />
    </PageContainer>
  );
};

export default Attendance;
