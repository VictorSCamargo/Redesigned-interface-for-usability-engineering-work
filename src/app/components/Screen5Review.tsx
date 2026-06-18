import { Header } from "./Header";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Screen5Props {
  onBack: () => void;
  onCheckout: () => void;
  onGoHome?: () => void;
}

export function Screen5Review({ onBack, onCheckout, onGoHome }: Screen5Props) {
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
        <h2 className="text-xl font-medium">4. Revise os valores</h2>
        <button onClick={onBack} className="flex items-center gap-1 text-xs border border-gray-400 px-2 py-1 self-start">
          <ChevronLeft size={12} />
          Voltar
        </button>

        <div className="flex items-start gap-4 mt-2">
          <span className="text-2xl font-light whitespace-nowrap">R$10,00</span>
          <span className="text-gray-500 text-sm">ou</span>
          <span className="text-sm text-gray-700">
            Valor voluntário para moradores de Nova York
          </span>
        </div>

        <button
          onClick={onCheckout}
          className="self-center flex items-center gap-2 border border-gray-800 rounded-full px-8 py-3 text-sm mt-4"
        >
          Ir ao Pagamento <ChevronRight size={16} />
        </button>
      </main>
    </div>
  );
}
