import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

const AnalyticsChart = ({ history }) => {

  if (!history || history.length === 0) return null;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-xl">

      <div className="mb-8">

        <h2 className="text-3xl font-bold mb-2">
          Real-Time Industrial Analytics
        </h2>

        <p className="text-slate-400">
          Live telemetry stream and AI-monitored motor behavior
        </p>

      </div>

      <div className="h-[500px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={history}>

            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

            <XAxis
              dataKey="time"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <YAxis
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="rpm_scaled"
              stroke="#22d3ee"
              strokeWidth={3}
              dot={false}
              name="RPM"
            />

            <Line
              type="monotone"
              dataKey="torque"
              stroke="#facc15"
              strokeWidth={3}
              dot={false}
              name="Torque"
            />

            <Line
              type="monotone"
              dataKey="air_temperature"
              stroke="#4ade80"
              strokeWidth={3}
              dot={false}
              name="Air Temp"
            />

            <Line
              type="monotone"
              dataKey="process_temperature"
              stroke="#fb7185"
              strokeWidth={3}
              dot={false}
              name="Process Temp"
            />

            <Line
              type="monotone"
              dataKey="failure_probability"
              stroke="#a78bfa"
              strokeWidth={4}
              dot={false}
              name="AI Failure Risk"
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default AnalyticsChart;