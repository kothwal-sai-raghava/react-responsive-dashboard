import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode, toggleSidebar } from "../features/uiSlice";

export default function Header() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((state) => state.ui);

  return (
    <header className="flex justify-between items-center p-4 border-b border-gray-300 dark:border-gray-700">
      <button onClick={() => dispatch(toggleSidebar())} className="md:hidden">
        ☰
      </button>
      <h1 className="text-lg font-bold">Main Dashboard</h1>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 rounded-md border dark:bg-gray-800"
        />
        <button onClick={() => dispatch(toggleDarkMode())}>
          {darkMode ? "🌞" : "🌙"}
        </button>
        <div className="w-8 h-8 rounded-full bg-gray-400"></div>
      </div>
    </header>
  );
}
