import { Header } from "./Header";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";

interface Screen3Props {
  museum: string;
  onBack: () => void;
  onContinue: (date: Date) => void;
  onGoHome?: () => void;
}

const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export function Screen3Date({ museum, onBack, onContinue, onGoHome }: Screen3Props) {
  const today = new Date(2026, 5, 17); // June 2026
  const [currentMonth] = useState({ year: 2026, month: 5 }); // June
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const daysInMonth = getDaysInMonth(currentMonth.year, currentMonth.month);
  const firstDay = getFirstDayOfMonth(currentMonth.year, currentMonth.month);

  const monthName = new Date(currentMonth.year, currentMonth.month, 1).toLocaleString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const hours = museum === "Cloisters"
    ? [{ days: "Seg-Sex", time: "10:00–17:00" }, { days: "Sáb-Dom", time: "10:00–17:00" }]
    : [{ days: "Seg-Sex", time: "9:00–21:00" }, { days: "Sáb-Dom", time: "9:00–20:00" }];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header onLogoClick={onGoHome} />
      <div className="px-8 py-2 border-b border-gray-200">
        <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-600">
          <ChevronLeft size={16} />
          Comprar Ingressos
        </button>
      </div>
      <main className="flex flex-col px-4 py-6 gap-4 max-w-sm mx-auto w-full">
        <h2 className="text-xl font-medium">2. Quando?</h2>
        <div className="flex items-start justify-between gap-4">
          {/* Left: back button + calendar */}
          <div className="flex flex-col gap-3">
            <button
              onClick={onBack}
              className="flex items-center gap-1 text-xs border border-gray-400 px-2 py-1 self-start"
            >
              <ChevronLeft size={12} />
              Trocar museu
            </button>
            {/* Calendar */}
            <div className="border border-gray-400 p-2 text-xs">
              <div className="text-center font-medium mb-2 capitalize">{monthName}</div>
              <div className="grid grid-cols-7 gap-0.5 text-center">
                {DAYS.map((d) => (
                  <div key={d} className="text-gray-500 w-7">{d.slice(0, 1)}</div>
                ))}
                {cells.map((day, i) => (
                  <div
                    key={i}
                    onClick={() => day && setSelectedDate(new Date(currentMonth.year, currentMonth.month, day))}
                    className={`w-7 h-7 flex items-center justify-center cursor-pointer rounded-full ${
                      day === null ? "" :
                      selectedDate && selectedDate.getDate() === day
                        ? "bg-gray-800 text-white"
                        : "hover:bg-gray-100"
                    } ${day && day < today.getDate() ? "text-gray-300 pointer-events-none" : ""}`}
                  >
                    {day ?? ""}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: select tickets button + hours */}
          <div className="flex flex-col gap-3 flex-1">
            <button
              disabled={!selectedDate}
              onClick={() => selectedDate && onContinue(selectedDate)}
              className={`text-xs px-3 py-1.5 border rounded-full ${
                selectedDate
                  ? "border-gray-800 text-gray-800"
                  : "border-gray-300 text-gray-400 bg-gray-100"
              }`}
            >
              Selecionar Ingressos
            </button>
            <div className="flex flex-col gap-1 text-xs text-gray-700">
              <div className="flex items-center gap-1 font-medium">
                <span>⏰</span> Horário de funcionamento
              </div>
              <div className="flex items-center gap-1 ml-1">
                <span>📍</span> {museum === "Cloisters" ? "Cloisters" : "Fifth Avenue"}
              </div>
              {hours.map((h) => (
                <div key={h.days} className="ml-2">• {h.days}&nbsp;&nbsp;{h.time}</div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
