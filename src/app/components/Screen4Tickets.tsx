import { Header } from "./Header";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";

interface Screen4Props {
  onBack: () => void;
  onContinue: (tickets: Record<string, number>) => void;
  onGoHome?: () => void;
}

const TICKET_TYPES = ["Adulto", "Criança", "Estudante", "Sênior"];

export function Screen4Tickets({ onBack, onContinue, onGoHome }: Screen4Props) {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(TICKET_TYPES.map((t) => [t, 0]))
  );

  const total = Object.values(quantities).reduce((a, b) => a + b, 0);

  const adjust = (type: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type] + delta),
    }));
  };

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
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-medium">3. Escolha os ingressos</h2>
            <button onClick={onBack} className="flex items-center gap-1 text-xs text-gray-500 mt-1">
              <ChevronLeft size={12} />
              Voltar para data
            </button>
          </div>
          <button
            disabled={total === 0}
            onClick={() => onContinue(quantities)}
            className={`text-xs px-3 py-1.5 border rounded-full ${
              total > 0
                ? "border-gray-800 text-gray-800"
                : "border-gray-300 text-gray-400 bg-gray-100"
            }`}
          >
            Revisar Pedido
          </button>
        </div>

        <div className="flex flex-col gap-5">
          {TICKET_TYPES.map((type) => (
            <div key={type} className="flex items-center justify-between">
              <span className="text-base">{type}</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => adjust(type, -1)}
                  className="w-7 h-7 flex items-center justify-center text-lg border border-gray-400 leading-none"
                >
                  –
                </button>
                <span className="w-4 text-center">{quantities[type]}</span>
                <button
                  onClick={() => adjust(type, 1)}
                  className="w-7 h-7 flex items-center justify-center text-lg border border-gray-400 leading-none"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
