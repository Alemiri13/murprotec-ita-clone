import logo from "@/assets/murprotec-logo.png";

export const Header = () => {
  return (
    <header className="bg-background border-b border-border py-3">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <img src={logo} alt="MURPROTEC" width="180" height="50" className="h-14" loading="eager" />
        <a href="tel:800135494" className="text-3xl font-bold transition-colors text-[#00A651] hover:opacity-80 mr-16">
          800 135 494
        </a>
      </div>
    </header>
  );
};
