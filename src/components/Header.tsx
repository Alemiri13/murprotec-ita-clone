export const Header = () => {
  return (
    <header className="bg-background border-b border-border py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <img 
          src="https://cdn.lugc.link/9ee2bb56-df6f-421a-9d0c-ff4ade6acf8e/-/preview/160x44/-/format/auto/"
          alt="MURPROTEC"
          width="160"
          height="44"
          className="h-11"
          loading="eager"
        />
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Chiamaci gratis al</div>
          <a href="tel:+34900525256" className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors">
            900 525 256
          </a>
        </div>
      </div>
    </header>
  );
};
