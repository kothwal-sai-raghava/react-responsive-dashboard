import { useState } from "react";

export default function CalendarWidget() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today));

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // first & last day of month
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const weeks = [];
  let day = 1 - firstDay;
  while (day <= daysInMonth) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      if (day < 1 || day > daysInMonth) {
        week.push(null);
      } else {
        week.push(day);
      }
      day++;
    }
    weeks.push(week);
  }

  return (
    <div className="p-4 bg-white dark:bg-gray-700 rounded-xl shadow">
      <div className="flex justify-between items-center mb-2">
        <button onClick={prevMonth} className="px-2">◀</button>
        <h2 className="text-sm font-bold">
          {monthNames[month]} {year}
        </h2>
        <button onClick={nextMonth} className="px-2">▶</button>
      </div>
      <table className="w-full text-xs text-center">
        <thead>
          <tr>
            {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
              <th key={d} className="py-1">{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={i}>
              {week.map((d, j) => (
                <td
                  key={j}
                  className={`py-1 rounded-lg ${
                    d === today.getDate() &&
                    month === today.getMonth() &&
                    year === today.getFullYear()
                      ? "bg-blue-500 text-white"
                      : ""
                  }`}
                >
                  {d || ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
