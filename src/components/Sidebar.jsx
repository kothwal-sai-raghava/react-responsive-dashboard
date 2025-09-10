import { useSelector } from "react-redux";

export default function Sidebar() {
  const { sidebarOpen } = useSelector((state) => state.ui);

  return (
    <aside
      className={`${sidebarOpen ? "block" : "hidden"} md:block w-60 bg-gray-200 dark:bg-gray-800 p-4`}
    >
      <nav className="flex flex-col gap-3">
        <a href="#" className="hover:text-blue-500">🏠 Dashboard</a>
        <a href="#" className="hover:text-blue-500">📊 Tables</a>
        <a href="#" className="hover:text-blue-500">⚙ Settings</a>
        <a href="#" className="hover:text-blue-500">👤 Profile</a>
      </nav>
      <div className="mt-6 p-3 bg-blue-500 text-white rounded-lg">
        Upgrade to PRO
      </div>
    </aside>
  );
}
