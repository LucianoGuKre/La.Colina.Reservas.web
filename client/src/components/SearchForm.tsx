import { useState } from "react";
import { Calendar, Users, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchFormProps {
  onSearch: (checkIn: string, checkOut: string, guests: number) => void;
  variant?: "hero" | "default";
}

export default function SearchForm({ onSearch, variant = "default" }: SearchFormProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      alert("Por favor selecciona las fechas de entrada y salida");
      return;
    }
    onSearch(checkIn, checkOut, guests);
  };

  const isHero = variant === "hero";
  const containerClass = isHero
    ? "backdrop-blur-md bg-white/20 rounded-xl p-6 md:p-8 shadow-2xl border border-white/30"
    : "bg-card rounded-xl p-6 md:p-8 shadow-lg border-2 border-card-border";
  const labelClass = isHero ? "text-white font-semibold" : "text-foreground font-semibold";
  const inputClass = isHero
    ? "w-full px-4 py-3 rounded-md border-2 border-white/30 bg-white/90 focus:ring-2 focus:ring-white focus:border-white text-foreground"
    : "w-full px-4 py-3 rounded-md border-2 border-input bg-background focus:ring-2 focus:ring-ring focus:border-ring text-foreground";

  return (
    <div className={containerClass}>
      {!isHero && (
        <h2 className="text-2xl font-display font-bold text-foreground mb-6" data-testid="text-search-title">
          Buscar Disponibilidad
        </h2>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
        <div>
          <label className={`block text-sm mb-2 ${labelClass}`}>
            <Calendar className="inline-block w-4 h-4 mr-1" />
            Fecha de Entrada
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className={inputClass}
            data-testid="input-checkin"
          />
        </div>

        <div>
          <label className={`block text-sm mb-2 ${labelClass}`}>
            <Calendar className="inline-block w-4 h-4 mr-1" />
            Fecha de Salida
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || new Date().toISOString().split("T")[0]}
            className={inputClass}
            data-testid="input-checkout"
          />
        </div>

        <div>
          <label className={`block text-sm mb-2 ${labelClass}`}>
            <Users className="inline-block w-4 h-4 mr-1" />
            Huéspedes
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className={inputClass}
            data-testid="select-guests"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "persona" : "personas"}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <Button
            onClick={handleSearch}
            className="w-full font-bold"
            size="default"
            data-testid="button-search"
          >
            <Search className="w-5 h-5 mr-2" />
            Buscar
          </Button>
        </div>
      </div>
    </div>
  );
}
