import { FiMoreHorizontal, FiChevronUp, FiChevronDown } from "react-icons/fi";
import { dashboardStatsData } from "../../../constants/assets";

const StatsCards = ({ onCardAction }) => {
  return (
    <section
      aria-label="Dashboard key statistics"
      className="grid grid-cols-1 gap-4  sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      {dashboardStatsData.map((card) => {
        const Icon = card.icon;
        const badgeBgClass =
          card.badgeBg ?? card.badgeStyle?.bgClass ?? "bg-slate-100";
        const iconColorClass =
          card.iconColor ?? card.badgeStyle?.iconClass ?? "text-slate-700";

        const isUp = card.trend.direction === "up";
        const TrendArrow = isUp ? FiChevronUp : FiChevronDown;

        return (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white px-5 py-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-md"
          >
            {/* Top row: Label, three dots, and icon badge */}
            <div className="flex items-start justify-between gap-2">
              <span className="pt-0.5 text-[13px] font-medium text-slate-500">
                {card.title}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onCardAction?.(card)}
                  aria-label={`Options for ${card.title}`}
                  className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                >
                  <FiMoreHorizontal size={16} />
                </button>

                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${badgeBgClass}`}
                >
                  <Icon size={17} className={iconColorClass} />
                </div>
              </div>
            </div>

            {/* Middle row: Main numeric stat */}
            <div className="mt-1.5 mb-3 text-[28px] leading-tight font-bold tracking-tight text-slate-900">
              {card.value}
            </div>

            {/* Bottom row: Trend indicator + subtext */}
            <div className="flex items-center gap-1.5 text-xs">
              <span
                className={`inline-flex items-center font-semibold ${
                  isUp ? "text-emerald-600" : "text-rose-500"
                }`}
              >
                <TrendArrow size={13} strokeWidth={2.5} className="mr-0.5" />
                {card.trend.highlight}
              </span>
              <span className="truncate text-slate-400">
                {card.trend.label}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default StatsCards;