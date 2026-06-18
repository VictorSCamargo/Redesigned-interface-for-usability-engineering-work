import { useState } from "react";
import { Screen1Home } from "./components/Screen1Home";
import { Screen2Museum } from "./components/Screen2Museum";
import { Screen3Date } from "./components/Screen3Date";
import { Screen4Tickets } from "./components/Screen4Tickets";
import { Screen5Review } from "./components/Screen5Review";
import { ScreenSearch } from "./components/ScreenSearch";

type Screen = "home" | "search" | "museum" | "date" | "tickets" | "review";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedMuseum, setSelectedMuseum] = useState("Fifth Avenue");
  const [searchQuery, setSearchQuery] = useState("");

  const goTo = (s: Screen) => setScreen(s);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    goTo("search");
  };

  // Pass onLogoClick to all screens that use Header internally
  const goHome = () => goTo("home");
  const goToTickets = () => goTo("museum");

  return (
    <div className="w-full min-h-screen">
      {screen === "home" && (
        <Screen1Home
          onGoToTickets={goToTickets}
          onSearch={handleSearch}
        />
      )}
      {screen === "search" && (
        <ScreenSearch
          initialQuery={searchQuery}
          onGoHome={goHome}
          onGoToTickets={goToTickets}
        />
      )}
      {screen === "museum" && (
        <Screen2Museum
          onBack={goHome}
          onGoHome={goHome}
          onSelect={(museum) => {
            setSelectedMuseum(museum);
            goTo("date");
          }}
        />
      )}
      {screen === "date" && (
        <Screen3Date
          museum={selectedMuseum}
          onBack={() => goTo("museum")}
          onContinue={() => goTo("tickets")}
          onGoHome={goHome}
        />
      )}
      {screen === "tickets" && (
        <Screen4Tickets
          onBack={() => goTo("date")}
          onContinue={() => goTo("review")}
          onGoHome={goHome}
        />
      )}
      {screen === "review" && (
        <Screen5Review
          onBack={() => goTo("tickets")}
          onCheckout={() => alert("Redirecionando para o pagamento...")}
          onGoHome={goHome}
        />
      )}
    </div>
  );
}
