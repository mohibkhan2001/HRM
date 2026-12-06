import PageContainer from "../../../components/common/PageContainer";
import Greetings from "../../../components/dashboard/Greetings";
import StatsCards from "../../../components/dashboard/StatsCards";
import AddEmployeeBtn from "../../../components/common/addEmployeeBtn";
import EmployeeDirectory from "../../../components/dashboard/EmployeeDirectory";

const Employees = () => {
  return (
    <PageContainer>
      <div className="flex flex-wrap justify-between gap-6 items-center">
        <Greetings
          showDate={false}
          greetingsHeading="Good Morning, Mohib Khan"
          greetingsDescription="Here’s what’s happening with your team today."
        />
        <AddEmployeeBtn />
      </div>
      <StatsCards />
      <EmployeeDirectory />
    </PageContainer>
  );
};

export default Employees;
