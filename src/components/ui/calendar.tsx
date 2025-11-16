import { useState } from "react";

export function Calendar() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const weeks: number[][] = [];
  let currentWeek: number[] = [];

  for (let i = 0; i < firstDay; i++) currentWeek.push(0);

  for (let day = 1; day <= daysInMonth; day++) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) weeks.push(currentWeek);

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  return (
    <div className="p-4 border rounded-lg w-64 bg-white dark:bg-neutral-900">
      <div className="flex justify-between mb-2">
        <button onClick={handlePrevMonth}>◀</button>
        <strong>{year} – {month + 1}</strong>
        <button onClick={handleNextMonth}>▶</button>
      </div>

      <div className="grid grid-cols-7 text-center text-sm font-medium border-b pb-1">
        {["D", "S", "T", "Q", "Q", "S", "S"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 mt-2">
        {weeks.map((week, wi) =>
          week.map((d, di) => (
            <div
              key={`${wi}-${di}`}
              className={`h-8 flex items-center justify-center rounded ${
                d === now.getDate() && month === now.getMonth()
                  ? "bg-blue-600 text-white"
                  : "text-gray-800 dark:text-gray-200"
              }`}
            >
              {d !== 0 && d}
            </div>
          )),
        )}
      </div>
    </div>
  );
}
