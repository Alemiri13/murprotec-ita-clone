export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
          <img 
            src="https://cdn.lugc.link/b09cef23-0b8e-449f-9d2e-e257f5b55045/-/preview/111x108/-/format/auto/"
            alt="70 anni di esperienza"
            width="111"
            height="108"
          />
          <img 
            src="https://cdn.lugc.link/40a70400-be18-4448-95b1-9817e34766eb/-/preview/129x133/-/format/auto/"
            alt="Certificazione"
            width="129"
            height="133"
          />
          <img 
            src="https://cdn.lugc.link/fb0e5a47-e12b-4769-aa9a-7dae8717a30f/-/preview/289x100/-/format/auto/"
            alt="Certificazioni"
            width="289"
            height="100"
          />
        </div>
        
        <div className="text-center text-sm">
          <p>
            Murprotec España © 2025 |{" "}
            <a 
              href="https://www.murprotec.es/aviso-legal/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              Avviso legale
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
