import SearchForm from "../SearchForm";

export default function SearchFormExample() {
  return (
    <div className="p-8">
      <SearchForm 
        onSearch={(checkIn, checkOut, guests) => {
          console.log("Search:", { checkIn, checkOut, guests });
        }}
        variant="default"
      />
    </div>
  );
}
