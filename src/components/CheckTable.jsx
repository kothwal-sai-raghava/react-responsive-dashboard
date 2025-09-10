export default function CheckTable() {
  const rows = [
    { task: "Design System", progress: "80%" },
    { task: "API Integration", progress: "50%" },
    { task: "Testing", progress: "20%" },
  ];

  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <h2 className="text-sm mb-2">Check Table</h2>
      <table className="w-full text-sm">
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="py-2">{r.task}</td>
              <td>
                <div className="bg-gray-300 dark:bg-gray-600 rounded-full h-2 w-full">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: r.progress }}
                  />
                </div>
              </td>
              <td className="pl-2">{r.progress}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
