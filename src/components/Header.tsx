import logo from "@/assets/murprotec-logo.png";

export const Header = () => {
  return (
    <header className="bg-background border-b border-border py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <img 
          src={logo}
          alt="MURPROTEC"
          width="160"
          height="44"
          className="h-11"
          loading="eager"
        />
        <a 
          href="tel:800135494" 
          className="text-2xl font-bold transition-colors text-[#00A651] hover:opacity-80"
        >
          800 135 494
        </a>
      </div>
    </header>
  );
};
