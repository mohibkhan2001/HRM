import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { WEEKLY_ATTENDANCE_DATA } from "../../../../constants/assets";

const AttendanceOverviewChart = ({ data = WEEKLY_ATTENDANCE_DATA }) => {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white py-6 px-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Attendance overview
          </h2>
          <p className="text-xs text-slate-400">
            Weekly attendance performance
          </p>
        </div>

        <button
          type="button"
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
        >
          View report &gt;
        </button>
      </div>

      {/* Big Metric */}
      <div className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        87.4%
      </div>

      {/* Sub-label + Legend */}
      <div className="mt-3 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>Average attendance</span>

        <div className="flex items-center gap-4 text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            Present
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-200" />
            Absent
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Late
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="presentAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#f1f5f9"
              strokeDasharray="0"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              dy={8}
            />

            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(val) => `${val}%`}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
            />

            <Tooltip
              formatter={(value, name) => [`${value}%`, name]}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                fontSize: "12px",
              }}
            />

            <Area
              type="monotone"
              dataKey="present"
              name="Present"
              stroke="#4f46e5"
              strokeWidth={2}
              fill="url(#presentAreaGrad)"
              dot={{
                r: 4,
                fill: "#ffffff",
                stroke: "#4f46e5",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 5.5,
                fill: "#4f46e5",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AttendanceOverviewChart;
