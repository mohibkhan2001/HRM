import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { InputAdornment, Popover, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { PickerDay } from "@mui/x-date-pickers/PickerDay";
import dayjs from "dayjs";
import AddEmployeeBtn from "../../../components/common/addEmployeeBtn";
import Greetings from "../../../components/dashboard/Greetings";

const RangePickerDay = ({ day, startDate, endDate, ...other }) => {
  const isRangeStart = day.isSame(startDate, "day");
  const isRangeEnd = endDate && day.isSame(endDate, "day");
  const isInRange =
    startDate &&
    endDate &&
    day.isAfter(startDate, "day") &&
    day.isBefore(endDate, "day");

  return (
    <PickerDay
      {...other}
      day={day}
      selected={isRangeStart || isRangeEnd}
      sx={{
        ...(isInRange && {
          borderRadius: 0,
          backgroundColor: "#eef2ff",
          color: "#4338ca",
          "&:hover": { backgroundColor: "#e0e7ff" },
        }),
        ...((isRangeStart || isRangeEnd) && {
          backgroundColor: "#4f46e5",
          color: "#fff",
          "&:hover": { backgroundColor: "#4338ca" },
        }),
      }}
    />
  );
};

const DashboardStats = ({ greetingsHeading, greetingsDescription }) => {
  const [dateRangeAnchor, setDateRangeAnchor] = useState(null);
  const [dateRange, setDateRange] = useState(() => {
    const today = dayjs();
    return { startDate: today.startOf("month"), endDate: today };
  });

  const handleDateSelect = (date) => {
    if (!date || !date.isValid()) return;

    const startsNewRange =
      !dateRange.startDate ||
      dateRange.endDate ||
      date.isBefore(dateRange.startDate, "day");

    if (startsNewRange) {
      setDateRange({ startDate: date, endDate: null });
      return;
    }

    setDateRange((range) => ({ ...range, endDate: date }));
    setDateRangeAnchor(null);
  };

  const rangeLabel = dateRange.endDate
    ? dateRange.startDate.year() === dateRange.endDate.year()
      ? `${dateRange.startDate.format("MMM D")} – ${dateRange.endDate.format("MMM D")}`
      : `${dateRange.startDate.format("MMM D, YYYY")} – ${dateRange.endDate.format("MMM D, YYYY")}`
    : `${dateRange.startDate.format("MMM D, YYYY")} – Select end date`;

  return (
    <div className="dashboard_stats flex flex-wrap items-center justify-between gap-6">
      {/* Greetings section */}
      <Greetings
        greetingsHeading={greetingsHeading}
        greetingsDescription={greetingsDescription}
      />

      {/* Date range picker & actions */}
      <div className="cta_date flex flex-wrap items-center justify-end gap-3">
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <TextField
            value={rangeLabel}
            onClick={(event) => setDateRangeAnchor(event.currentTarget)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setDateRangeAnchor(event.currentTarget);
              }
            }}
            size="small"
            slotProps={{
              input: {
                readOnly: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarDays size={16} aria-hidden="true" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <ChevronDown size={16} aria-hidden="true" />
                  </InputAdornment>
                ),
              },
              htmlInput: {
                "aria-label": "Select date range",
                "aria-haspopup": "dialog",
                "aria-expanded": Boolean(dateRangeAnchor),
              },
            }}
            sx={{
              width: 240,
              "& .MuiInputBase-root": {
                height: 40,
                borderRadius: "8px",
                backgroundColor: "#fff",
                fontSize: 13,
                boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
              },
              "& .MuiInputBase-input": { cursor: "pointer", py: 0 },
              "& .MuiInputAdornment-root": { color: "#64748b" },
            }}
          />
          <Popover
            open={Boolean(dateRangeAnchor)}
            anchorEl={dateRangeAnchor}
            onClose={() => setDateRangeAnchor(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            transformOrigin={{ vertical: "top", horizontal: "left" }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1,
                  borderRadius: 2,
                  p: { xs: 1, sm: 2 },
                  maxWidth: "calc(100vw - 16px)",
                  boxShadow: 3,
                },
              },
            }}
          >
            <div>
              <p className="mb-1 text-sm font-semibold text-slate-700">
                {dateRange.endDate
                  ? "Choose a new start date"
                  : "Choose an end date"}
              </p>
              <p className="mb-2 text-xs text-slate-500">
                {dateRange.endDate
                  ? "Select the first day of your range."
                  : "Select a date on or after the start date."}
              </p>
              <DateCalendar
                value={dateRange.endDate || dateRange.startDate}
                onChange={handleDateSelect}
                slots={{ day: RangePickerDay }}
                slotProps={{
                  day: {
                    startDate: dateRange.startDate,
                    endDate: dateRange.endDate,
                  },
                }}
                sx={{
                  width: {
                    xs: "min(320px, calc(100vw - 48px))",
                    sm: 320,
                  },
                  minWidth: 0,
                  "& .MuiPickersDay-root, & .MuiDayCalendar-weekDayLabel": {
                    width: { xs: 32, sm: 36 },
                    height: { xs: 32, sm: 36 },
                    margin: { xs: 0, sm: "0 2px" },
                  },
                  "& .MuiPickersDay-root.Mui-selected": {
                    backgroundColor: "#4f46e5",
                  },
                }}
              />
            </div>
          </Popover>
        </LocalizationProvider>

        <AddEmployeeBtn />
      </div>
    </div>
  );
};

export default DashboardStats;
