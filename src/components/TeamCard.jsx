export default function TeamCard({ team }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <h2 className="text-sm mb-2">Team Members</h2>
      <ul>
        {team.map((m) => (
          <li key={m.id} className="py-1">{m.name} - {m.role}</li>
        ))}
      </ul>
    </div>
  );
}
