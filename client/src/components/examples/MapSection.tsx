import MapSection from "../MapSection";

export default function MapSectionExample() {
  return (
    <div className="p-8">
      <MapSection 
        lat={-33.2267}
        lng={-66.2333}
        nombre="La Colina - Potrero de los Funes, San Luis"
      />
    </div>
  );
}
