import { Bed, Flame, UtensilsCrossed, Waves, TreePine, MapPin, LucideIcon } from "lucide-react";

interface Amenity {
  icon: LucideIcon;
  text: string;
}

const amenities: Amenity[] = [
  { icon: Bed, text: "Ropa blanca" },
  { icon: Flame, text: "Parrilla" },
  { icon: UtensilsCrossed, text: "Cocina equipada" },
  { icon: Waves, text: "Pileta" },
  { icon: TreePine, text: "Zonas verdes" },
  { icon: MapPin, text: "Vista al lago" },
];

export default function AmenitiesGrid() {
  return (
    <div className="bg-gradient-to-br from-muted to-accent rounded-xl shadow-lg p-6 md:p-8 border border-card-border">
      <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-6 text-center" data-testid="text-amenities-title">
        Todos nuestros alojamientos incluyen
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
        {amenities.map((amenity, idx) => (
          <div key={idx} className="flex flex-col items-center text-center" data-testid={`amenity-${idx}`}>
            <div className="bg-background rounded-full p-4 shadow-md mb-3 hover-elevate active-elevate-2">
              <amenity.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            </div>
            <p className="text-xs md:text-sm font-semibold text-foreground">{amenity.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
