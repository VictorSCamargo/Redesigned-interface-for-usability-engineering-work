import { Header } from "./Header";
import { ChevronLeft } from "lucide-react";

interface Screen2Props {
  onBack: () => void;
  onSelect: (museum: string) => void;
  onGoHome?: () => void;
}

export function Screen2Museum({ onBack, onSelect, onGoHome }: Screen2Props) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header onLogoClick={onGoHome} />
      <div className="px-8 py-2 border-b border-gray-200">
        <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-600">
          <ChevronLeft size={16} />
          Comprar Ingressos
        </button>
      </div>
      <main className="flex flex-col px-6 py-6 gap-6 max-w-sm mx-auto w-full">
        <h2 className="text-xl font-medium">1. Qual museu?</h2>
        <div className="flex gap-4">
          <button
            onClick={() => onSelect("Fifth Avenue")}
            className="flex-1 border border-gray-400 flex flex-col items-center"
          >
            <div className="w-full h-28 bg-gray-100 flex items-end justify-center pb-2">
              {/* Simplified skyline illustration */}
              <svg viewBox="0 0 80 50" className="w-20 h-16" fill="none" stroke="currentColor" strokeWidth="1.2">
                <line x1="0" y1="40" x2="80" y2="40" />
                <rect x="20" y="20" width="8" height="20" />
                <rect x="30" y="10" width="8" height="30" />
                <rect x="40" y="15" width="8" height="25" />
                <polygon points="34,10 38,4 42,10" />
              </svg>
            </div>
            <span className="text-xs py-2 px-1 text-center">The Met Fifth Avenue</span>
          </button>
          <button
            onClick={() => onSelect("Cloisters")}
            className="flex-1 border border-gray-400 flex flex-col items-center"
          >
            <div className="w-full h-28 bg-gray-100 flex items-end justify-center pb-2">
              <svg viewBox="0 0 80 50" className="w-20 h-16" fill="none" stroke="currentColor" strokeWidth="1.2">
                <line x1="0" y1="40" x2="80" y2="40" />
                <rect x="28" y="22" width="12" height="18" />
                <polygon points="28,22 34,12 40,22" />
                <rect x="18" y="30" width="7" height="10" />
                <rect x="43" y="30" width="7" height="10" />
                <line x1="10" y1="38" x2="70" y2="38" />
              </svg>
            </div>
            <span className="text-xs py-2 px-1 text-center">The Met Cloisters</span>
          </button>
        </div>
      </main>
    </div>
  );
}
