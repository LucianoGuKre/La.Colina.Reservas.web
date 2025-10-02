import { Users, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Cabin {
  id: number;
  tipo: string;
  capacidad: string;
  precio: string;
  imagen: string;
  habitaciones: number;
  descripcion: string;
}

interface CabinCardProps {
  cabin: Cabin;
  onReserve: (cabin: Cabin) => void;
}

export default function CabinCard({ cabin, onReserve }: CabinCardProps) {
  return (
    <div className="bg-card rounded-xl shadow-lg overflow-hidden border border-card-border hover-elevate transition-all" data-testid={`card-cabin-${cabin.id}`}>
      <div className="relative h-48 md:h-56">
        <img
          src={cabin.imagen}
          alt={cabin.tipo}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1.5 rounded-full font-display font-bold shadow-lg text-sm md:text-base" data-testid={`text-price-${cabin.id}`}>
          {cabin.precio}
        </div>
      </div>
      
      <div className="p-6">
        <h4 className="text-xl md:text-2xl font-display font-bold text-card-foreground mb-2" data-testid={`text-cabin-type-${cabin.id}`}>
          {cabin.tipo}
        </h4>
        <p className="text-muted-foreground mb-3 text-sm md:text-base" data-testid={`text-cabin-description-${cabin.id}`}>
          {cabin.descripcion}
        </p>
        <div className="flex items-center text-muted-foreground mb-4 text-sm md:text-base">
          <Users className="w-4 h-4 mr-2" />
          <span>
            {cabin.capacidad} • {cabin.habitaciones}{" "}
            {cabin.habitaciones === 1 ? "habitación" : "habitaciones"}
          </span>
        </div>
        
        <Button
          onClick={() => onReserve(cabin)}
          className="w-full font-bold"
          size="default"
          data-testid={`button-reserve-${cabin.id}`}
        >
          <Phone className="w-5 h-5 mr-2" />
          Consultar Disponibilidad
        </Button>
      </div>
    </div>
  );
}
