import { MapPin } from "lucide-react";

interface MapSectionProps {
  lat: number;
  lng: number;
  nombre: string;
}

export default function MapSection({ lat, lng, nombre }: MapSectionProps) {
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3406.123!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDEzJzM2LjEiUyA2NsKwMTMnNTkuOSJX!5e0!3m2!1ses!2sar!4v1234567890`;

  return (
    <div className="bg-card rounded-xl shadow-xl p-6 md:p-8 border-2 border-card-border">
      <h3 className="text-2xl md:text-3xl font-display font-bold text-card-foreground mb-6 text-center" data-testid="text-map-title">
        <MapPin className="inline-block w-6 h-6 mr-2" />
        Nuestra Ubicación
      </h3>
      <div className="rounded-xl overflow-hidden shadow-lg">
        <iframe
          src={mapUrl}
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={nombre}
          data-testid="iframe-map"
        />
      </div>
    </div>
  );
}
