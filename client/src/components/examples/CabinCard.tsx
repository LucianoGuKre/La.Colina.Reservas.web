import CabinCard from "../CabinCard";

export default function CabinCardExample() {
  const cabin = {
    id: 1,
    tipo: "Cabaña Estándar",
    capacidad: "4 personas",
    precio: "$120.000",
    imagen: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?w=800&auto=format&fit=crop",
    habitaciones: 2,
    descripcion: "Perfecta para familias pequeñas"
  };

  return (
    <div className="p-8 max-w-sm">
      <CabinCard 
        cabin={cabin}
        onReserve={(cabin) => {
          console.log("Reserve cabin:", cabin);
        }}
      />
    </div>
  );
}
