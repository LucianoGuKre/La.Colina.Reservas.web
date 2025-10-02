import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import SearchForm from "@/components/SearchForm";
import PromoBanner from "@/components/PromoBanner";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import CabinCard, { Cabin } from "@/components/CabinCard";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";

const CONFIG = {
  whatsapp: "5491112345678",
  instagram: "@lacolina_potrero",
  ubicacion: {
    lat: -33.2267,
    lng: -66.2333,
    nombre: "AVDA AV CIRCUNVALACION Nro. Puerta 73 PARCE Sin Barrio, D5701, Potrero de los Funes, San Luis",
    direccion: "Av. Circunvalación Nro. Puerta 73",
    ciudad: "Potrero de los Funes, San Luis",
  },
};

const INSTALACIONES: Cabin[] = [
  {
    id: 1,
    tipo: "Dpto. 1",
    capacidad: "4 personas",
    precio: "$120.000",
    imagen: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?w=800&auto=format&fit=crop",
    habitaciones: 2,
    descripcion: "Perfecto para familias pequeñas",
  },
  {
    id: 2,
    tipo: "Dpto. 2",
    capacidad: "6 personas",
    precio: "$180.000",
    imagen: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&auto=format&fit=crop",
    habitaciones: 3,
    descripcion: "Mayor espacio y confort",
  },
  {
    id: 3,
    tipo: "Dpto. 3",
    capacidad: "4 personas",
    precio: "$125.000",
    imagen: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop",
    habitaciones: 2,
    descripcion: "Ideal para familias",
  },
  {
    id: 4,
    tipo: "Dpto. 4",
    capacidad: "2 personas",
    precio: "$95.000",
    imagen: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
    habitaciones: 1,
    descripcion: "Ideal para parejas",
  },
  {
    id: 5,
    tipo: "Dpto. 5",
    capacidad: "5 personas",
    precio: "$150.000",
    imagen: "https://images.unsplash.com/photo-1502672260066-6bc35f0a1ec1?w=800&auto=format&fit=crop",
    habitaciones: 2,
    descripcion: "Amplio y luminoso",
  },
];

export default function HomePage() {
  const [showResults, setShowResults] = useState(false);
  const [searchData, setSearchData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 2,
  });

  const handleSearch = (checkIn: string, checkOut: string, guests: number) => {
    console.log("Search triggered:", { checkIn, checkOut, guests });
    setSearchData({ checkIn, checkOut, guests });
    setShowResults(true);
  };

  const handleWhatsAppReserva = (cabin: Cabin) => {
    const mensaje = `Hola! Me interesa reservar *${cabin.tipo}* para *${searchData.guests} personas* desde el *${searchData.checkIn}* hasta *${searchData.checkOut}*. ¿Podrían confirmarme disponibilidad y precio final? ¡Gracias!`;
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  const handleWhatsAppContacto = () => {
    const mensaje = `Hola! Quisiera consultar sobre las instalaciones de La Colina. ¿Me pueden brindar más información?`;
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card shadow-md border-b-4 border-primary sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <img 
              src="/logo.jpeg" 
              alt="La Colina Logo" 
              className="h-16 md:h-20 w-auto object-contain"
              data-testid="img-logo"
            />
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-primary" data-testid="text-header-title">
                La Colina
              </h1>
              <p className="text-muted-foreground text-sm md:text-base mt-1" data-testid="text-header-location">
                Potrero de los Funes, San Luis
              </p>
            </div>
          </div>
        </div>
      </header>

      <HeroSection>
        <SearchForm onSearch={handleSearch} variant="hero" />
      </HeroSection>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 space-y-8 md:space-y-12">
        <PromoBanner />

        <AmenitiesGrid />

        {showResults && (
          <div>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6" data-testid="text-facilities-title">
              Nuestras Instalaciones
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {INSTALACIONES.map((cabin) => (
                <CabinCard
                  key={cabin.id}
                  cabin={cabin}
                  onReserve={handleWhatsAppReserva}
                />
              ))}
            </div>
          </div>
        )}

        {!showResults && (
          <div className="text-center py-12 md:py-16" data-testid="empty-state">
            <div className="text-5xl md:text-6xl mb-4">🏔️</div>
            <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground mb-2">
              Encuentra tu alojamiento ideal
            </h3>
            <p className="text-muted-foreground text-sm md:text-base">
              Selecciona tus fechas y cantidad de huéspedes para ver nuestras instalaciones
            </p>
          </div>
        )}

        <ContactSection
          whatsapp={CONFIG.whatsapp}
          instagram={CONFIG.instagram}
          onWhatsAppClick={handleWhatsAppContacto}
        />

        <MapSection
          lat={CONFIG.ubicacion.lat}
          lng={CONFIG.ubicacion.lng}
          nombre={CONFIG.ubicacion.nombre}
        />
      </main>
    </div>
  );
}
