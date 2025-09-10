export default function ComplexTable() {
  const rows = [
    { name: "Alice", role: "Designer", status: "Active" },
    { name: "Bob", role: "Dev", status: "Inactive" },
    { name: "Charlie", role: "Manager", status: "Pending" },
  ];

  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <h2 className="text-sm mb-2">Complex Table</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2">Name</th>
            <th className="text-left py-2">Role</th>
            <th className="text-left py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="py-2">{r.name}</td>
              <td>{r.role}</td>
              <td>
                <span className={`px-2 py-1 rounded text-xs ${
                  r.status === "Active" ? "bg-green-500 text-white" :
                  r.status === "Inactive" ? "bg-red-500 text-white" :
                  "bg-yellow-500 text-white"
                }`}>
                  {r.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
