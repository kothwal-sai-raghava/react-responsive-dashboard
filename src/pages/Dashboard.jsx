import { useSelector } from "react-redux";
import Card from "../components/card";
import { LineChartCard, BarChartCard, PieChartCard } from "../components/Charts";
import CheckTable from "../components/CheckTable";
import ComplexTable from "../components/complexTable";
import TaskList from "../components/TaskList";
import TeamCard from "../components/TeamCard";
import CalendarWidget from "../components/CalendarWidget";
import PromoCard from "../components/PromoCard";

export default function Dashboard() {
  const { metrics, lineData, barData, pieData, tasks, team } = useSelector((s) => s.data);

  return (
    <main className="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Metrics */}
      {metrics.map((m, i) => (
        <Card key={i} title={m.title} value={m.value} />
      ))}

      {/* Charts */}
      <div className="md:col-span-2">
        <LineChartCard data={lineData} />
      </div>
      <BarChartCard data={barData} />
      <PieChartCard data={pieData} />

      {/* Tables */}
      <CheckTable />
      <ComplexTable />

      {/* Widgets */}
      <TaskList tasks={tasks} />
      <TeamCard team={team} />
      <CalendarWidget />
      <PromoCard />
    </main>
  );
}
