export const Header = () => {
  return (
    <header className="bg-background border-b border-border py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-primary">
          MURPROTEC
          <div className="text-xs font-normal text-muted-foreground">Trattamenti definitivi contro umidità</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Chiamaci gratis al</div>
          <a href="tel:+390000000000" className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors">
            800 123 456
          </a>
        </div>
      </div>
    </header>
  );
};
