import { dashboardStatsData } from "../../../../constants/assets";
import StatsCard from "../../../../components/dashboard/StatsCard";

const StatsCards = ({ onCardAction }) => {
  return (
    <section
      aria-label="Dashboard key statistics"
      className="grid grid-cols-1 gap-4  sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      {dashboardStatsData.map((card) => (
        <StatsCard key={card.id} card={card} onAction={onCardAction} />
      ))}
    </section>
  );
};

export default StatsCards;