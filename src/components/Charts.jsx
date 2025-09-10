import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export function LineChartCard({ data }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <h2 className="text-sm mb-2">Monthly Activity</h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <Line type="monotone" dataKey="value" stroke="#8884d8" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarChartCard({ data }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <h2 className="text-sm mb-2">Weekly Sales</h2>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <Bar dataKey="sales" fill="#82ca9d" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PieChartCard({ data }) {
  const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];
  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <h2 className="text-sm mb-2">Demographics</h2>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={70}>
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
