export default function TaskList({ tasks }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <h2 className="text-sm mb-2">Tasks</h2>
      <ul>
        {tasks.map((t) => (
          <li key={t.id} className="flex items-center gap-2 py-1">
            <input type="checkbox" checked={t.done} readOnly />
            {t.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
