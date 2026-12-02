import { useMemo } from "react";
import { ChevronRight } from "lucide-react";
import Holidays from "date-holidays";
import dayjs from "dayjs";

const TEAM_EVENTS = [
  {
    id: "team-birthday-1",
    date: "2026-12-10",
    title: "Ayesha’s birthday",
    subtitle: "Engineering · Birthday",
    badgeClass: "bg-rose-50/90 text-rose-500",
  },
  {
    id: "team-anniversary-1",
    date: "2026-12-18",
    title: "Bilal — 2 year anniversary",
    subtitle: "Sales and Marketing · Anniversary",
    badgeClass: "bg-violet-50/90 text-violet-600",
  },
  {
    id: "company-townhall-1",
    date: "2027-01-15",
    title: "Q1 Town Hall & OKR Sync",
    subtitle: "Company event · 3:00 PM",
    badgeClass: "bg-emerald-50/90 text-emerald-600",
  },
];

const UpcomingEventsCard = ({
  extraEvents = TEAM_EVENTS,
  limit = 4,
  onViewCalendar,
  onEventClick,
}) => {
  const upcomingItems = useMemo(() => {
    const hd = new Holidays("PK");
    const today = dayjs().startOf("day");
    const years = [today.year(), today.year() + 1];

    const pkHolidays = years.flatMap((year) =>
      hd.getHolidays(year).map((item, idx) => {
        const parsed = dayjs(item.date);
        return {
          id: `pk-${year}-${idx}-${item.name}`,
          dateObj: parsed,
          day: parsed.format("DD"),
          month: parsed.format("MMM").toUpperCase(),
          title: item.name,
          subtitle: `Pakistan · ${item.type || "Public holiday"}`,
          badgeClass: "bg-sky-50/90 text-sky-600",
        };
      })
    );

    const customItems = extraEvents.map((ev) => {
      const parsed = dayjs(ev.date);
      return {
        ...ev,
        dateObj: parsed,
        day: ev.day ?? parsed.format("DD"),
        month: ev.month ?? parsed.format("MMM").toUpperCase(),
      };
    });

    return [...pkHolidays, ...customItems]
      .filter((item) => item.dateObj.isValid() && !item.dateObj.isBefore(today, "day"))
      .sort((a, b) => a.dateObj.valueOf() - b.dateObj.valueOf())
      .slice(0, limit);
  }, [extraEvents, limit]);

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      {/* Header */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Upcoming</h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Pakistan holidays &amp; team events
          </p>
        </div>

        <button
          type="button"
          onClick={onViewCalendar}
          className="text-xs font-medium text-[#4f46e5] transition-colors hover:text-[#4338ca]"
        >
          View calendar
        </button>
      </div>

      {/* Event Rows */}
      <div className="divide-y divide-slate-100">
        {upcomingItems.map((event) => (
          <button
            key={event.id}
            type="button"
            onClick={() => onEventClick?.(event)}
            className="group flex w-full items-center justify-between gap-3 py-3.5 text-left first:pt-1 last:pb-1 transition-colors hover:bg-slate-50/60"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div
                className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl leading-none ${event.badgeClass}`}
              >
                <span className="text-sm font-bold">{event.day}</span>
                <span className="mt-1 text-[9px] font-semibold tracking-wider uppercase opacity-85">
                  {event.month}
                </span>
              </div>

              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-semibold text-slate-900">
                  {event.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {event.subtitle}
                </p>
              </div>
            </div>

            <ChevronRight
              size={16}
              aria-hidden="true"
              className="shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-500"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default UpcomingEventsCard;