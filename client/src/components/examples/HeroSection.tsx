import HeroSection from "../HeroSection";

export default function HeroSectionExample() {
  return (
    <HeroSection>
      <div className="backdrop-blur-md bg-white/20 rounded-xl p-6 shadow-2xl border border-white/30">
        <p className="text-white text-center">Search form goes here</p>
      </div>
    </HeroSection>
  );
}
