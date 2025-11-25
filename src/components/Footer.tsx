export const Footer = () => {
  return (
    <footer className="bg-muted py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <div className="text-2xl font-bold text-primary">MURPROTEC</div>
          <p className="text-sm text-muted-foreground">
            Leader europeo nel trattamento dell'umidità dal 1954
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Informativa sulla Privacy
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Note Legali
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Cookie Policy
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2025 Murprotec Italia - Tutti i diritti riservati
          </p>
        </div>
      </div>
    </footer>
  );
};
