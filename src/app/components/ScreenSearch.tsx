import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Header } from "./Header";

interface ScreenSearchProps {
  initialQuery: string;
  onGoHome: () => void;
  onGoToTickets: () => void;
}

interface Artwork {
  id: number;
  title: string;
  artist: string;
  year: string;
  medium?: string;
  dimensions?: string;
  gallery?: string;
  museum?: string;
  department?: string;
  highlight?: boolean;
}

const RESULTS: Artwork[] = [
  {
    id: 1,
    title: "Shoes",
    artist: "Vincent van Gogh",
    year: "1888",
    medium: "Oil on canvas",
    dimensions: "45.7 × 55.2 cm",
    gallery: "Gallery 822",
    museum: "The Met Fifth Avenue",
    department: "European Paintings",
    highlight: true,
  },
  {
    id: 2,
    title: "A Pair of Boots",
    artist: "Vincent van Gogh",
    year: "1887",
    medium: "Oil on canvas",
    dimensions: "34 × 41.5 cm",
    gallery: "Gallery 820",
    museum: "The Met Fifth Avenue",
    department: "European Paintings",
  },
  {
    id: 3,
    title: "Peasant Shoes",
    artist: "Unknown",
    year: "c. 1650",
    medium: "Etching",
    dimensions: "12 × 18 cm",
    gallery: "Gallery 303",
    museum: "The Met Fifth Avenue",
    department: "Drawings and Prints",
  },
  {
    id: 4,
    title: "Embroidered Slippers",
    artist: "Unknown maker, Chinese",
    year: "19th century",
    medium: "Silk, embroidery",
    dimensions: "24 × 8 cm",
    gallery: "Gallery 217",
    museum: "The Met Fifth Avenue",
    department: "Asian Art",
  },
  {
    id: 5,
    title: "Dance Shoes",
    artist: "Unknown",
    year: "1780",
    medium: "Leather, silk",
    dimensions: "25 × 7 cm",
    gallery: "Gallery 128",
    museum: "The Met Fifth Avenue",
    department: "The American Wing",
  },
  {
    id: 6,
    title: "Red Shoes Study",
    artist: "Henri Matisse",
    year: "1932",
    medium: "Graphite on paper",
    dimensions: "30 × 22 cm",
    gallery: "Gallery 911",
    museum: "The Met Fifth Avenue",
    department: "Modern and Contemporary Art",
  },
];

function ArtworkPlaceholder({ highlight, title, artist }: { highlight?: boolean; title: string; artist: string }) {
  if (highlight) {
    return (
      <div className="w-full aspect-square bg-gray-100 flex flex-col items-center justify-center border border-gray-300">
        <span className="text-sm font-medium text-gray-600 text-center px-2">{title}</span>
        <span className="text-xs text-gray-400 text-center px-2">{artist}</span>
      </div>
    );
  }
  return (
    <div className="w-full aspect-square bg-gray-100 border border-gray-300 relative">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-12 h-12 text-gray-300" stroke="currentColor" strokeWidth="2" fill="none">
          <line x1="10" y1="10" x2="90" y2="90" />
          <line x1="90" y1="10" x2="10" y2="90" />
        </svg>
      </div>
    </div>
  );
}

function ArtworkModal({ artwork, onClose }: { artwork: Artwork; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md shadow-lg flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold">{artwork.title}</h2>
          <button onClick={onClose} className="p-1 text-gray-500 hover:text-gray-800">
            <X size={18} />
          </button>
        </div>
        <div className="p-5 flex flex-col gap-4">
          <div className="w-full aspect-video bg-gray-100 border border-gray-200 flex items-center justify-center">
            {artwork.highlight ? (
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm text-gray-500">{artwork.title}</span>
                <span className="text-xs text-gray-400">{artwork.artist}</span>
              </div>
            ) : (
              <svg viewBox="0 0 100 60" className="w-16 h-10 text-gray-300" stroke="currentColor" strokeWidth="2" fill="none">
                <line x1="5" y1="5" x2="95" y2="55" />
                <line x1="95" y1="5" x2="5" y2="55" />
              </svg>
            )}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <div>
              <span className="font-medium">{artwork.title}</span>
            </div>
            <div className="text-gray-600">{artwork.artist}, {artwork.year}</div>
            <div className="border-t border-gray-100 pt-2 mt-1 flex flex-col gap-1.5 text-sm text-gray-700">
              <div className="flex gap-2">
                <span className="text-gray-400 w-24 shrink-0">Meio</span>
                <span>{artwork.medium}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-gray-400 w-24 shrink-0">Dimensões</span>
                <span>{artwork.dimensions}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-gray-400 w-24 shrink-0">Departamento</span>
                <span>{artwork.department}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-gray-400 w-24 shrink-0">Exibido em</span>
                <span>{artwork.museum}, {artwork.gallery}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScreenSearch({ initialQuery, onGoHome, onGoToTickets }: ScreenSearchProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

return (
  <div className="flex flex-col min-h-screen bg-white">
    <Header onLogoClick={onGoHome} onTicketsClick={onGoToTickets} />

    {/* Search bar row - ATUALIZADO */}
    <div className="px-8 py-3 border-b border-gray-200 flex justify-center w-full">
      <div className="max-w-2xl w-full flex items-center gap-3">
        <div className="flex items-center flex-1 border border-gray-400 rounded-full px-4 py-2 gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 outline-none text-sm bg-transparent"
          />
          <Search size={16} className="text-gray-500" />
        </div>
        <button className="p-2 border border-gray-300 rounded-md"> {/* Adicionei rounded-md para combinar mais com o design */}
          <SlidersHorizontal size={16} className="text-gray-600" />
        </button>
      </div>
    </div>

    {/* Results grid */}
    <main className="px-8 py-6 max-w-2xl mx-auto w-full flex flex-col gap-6">
      <div className="grid grid-cols-3 gap-4">
        {RESULTS.map((artwork) => (
          <button
            key={artwork.id}
            onClick={() => setSelectedArtwork(artwork)}
            className="flex flex-col gap-1.5 text-left"
          >
            <ArtworkPlaceholder
              highlight={artwork.highlight}
              title={artwork.title}
              artist={artwork.artist}
            />
            <div className="text-xs font-medium text-gray-800">{artwork.title}</div>
            <div className="text-xs text-gray-500">{artwork.artist}</div>
            <div className="text-xs text-gray-400">{artwork.year}</div>
          </button>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-1 text-sm">
        <button className="p-1 text-gray-500"><ChevronLeft size={16} /></button>
        {[1, 2, 3, 4].map((p) => (
          <button
            key={p}
            className={`w-7 h-7 border flex items-center justify-center ${
              p === 1 ? "border-gray-800 text-gray-800" : "border-gray-300 text-gray-400"
            }`}
          >
            {p}
          </button>
        ))}
        <button className="p-1 text-gray-500"><ChevronRight size={16} /></button>
      </div>
    </main>

    {selectedArtwork && (
      <ArtworkModal artwork={selectedArtwork} onClose={() => setSelectedArtwork(null)} />
    )}
  </div>
);
}
