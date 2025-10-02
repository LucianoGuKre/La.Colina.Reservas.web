export default function PromoBanner() {
  return (
    <div className="bg-gradient-to-r from-primary to-chart-1 text-primary-foreground rounded-xl shadow-xl p-6 md:p-8 text-center">
      <p className="text-xl md:text-2xl font-display font-bold" data-testid="text-promo-title">
        ¡Mientras más noches nos elijas, mejor precio te haremos!
      </p>
      <p className="text-primary-foreground/90 mt-2 text-sm md:text-base" data-testid="text-promo-subtitle">
        Consultanos por estadías prolongadas
      </p>
    </div>
  );
}
