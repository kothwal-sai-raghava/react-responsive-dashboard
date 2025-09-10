export default function Card({ title, value }) {
  return (
    <div className="p-4 rounded-xl bg-white dark:bg-gray-700 shadow">
      <h2 className="text-sm">{title}</h2>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
