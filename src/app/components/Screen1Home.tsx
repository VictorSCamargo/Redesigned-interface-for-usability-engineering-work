import { Search } from "lucide-react";
import { Header } from "./Header";
import { useState } from "react";

interface Screen1Props {
  onGoToTickets: () => void;
  onSearch: (query: string) => void;
}

export function Screen1Home({ onGoToTickets, onSearch }: Screen1Props) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header onTicketsClick={onGoToTickets} />
      <main className="flex flex-col items-center justify-center flex-1 px-6 gap-6">
        <h1 className="text-5xl font-light tracking-wide">Bem-Vindo</h1>
        <div className="flex items-center w-80 border border-gray-400 rounded-full px-4 py-2 gap-2">
          <input
            type="text"
            placeholder="Ache uma obra..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 outline-none text-sm bg-transparent"
          />
          <button onClick={handleSearch}>
            <Search size={18} className="text-gray-500" />
          </button>
        </div>
        <button
          onClick={onGoToTickets}
          className="text-sm underline text-gray-700"
        >
          Planeje sua visita
        </button>
      </main>
    </div>
  );
}
