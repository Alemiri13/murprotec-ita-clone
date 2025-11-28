import logo from "@/assets/murprotec-logo.png";

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(to bottom, transparent 0%, #000000 100%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center justify-center mb-6">
          <img 
            src={logo}
            alt="MURPROTEC"
            width="160"
            height="44"
            className="h-16 w-auto"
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
