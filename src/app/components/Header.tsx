import { Menu } from "lucide-react";

interface HeaderProps {
  onTicketsClick?: () => void;
  onLogoClick?: () => void;
}

export function Header({ onTicketsClick, onLogoClick }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-8 py-3 border-b border-gray-300">
      <button
        onClick={onLogoClick}
        className="text-lg font-semibold tracking-tight leading-tight text-left"
      >
        The<br />Met
      </button>
      <div className="flex items-center gap-2">
        <button
          onClick={onTicketsClick}
          className="border border-gray-800 px-3 py-1 text-sm"
        >
          Bilhetes
        </button>
        <button className="p-1">
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
}
