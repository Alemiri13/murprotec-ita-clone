import logo from "@/assets/murprotec-logo.png";
import { Phone } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-background border-b border-border py-3">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center gap-4 md:gap-0">
        <img src={logo} alt="MURPROTEC" width="180" height="50" className="h-10 md:h-14" loading="eager" />
        <a 
          href="tel:800135494" 
          className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1 md:py-2 rounded-lg border-2 border-[#00A651] transition-colors duration-300 hover:bg-[#00A651] group mr-0 md:mr-16"
          style={{
            borderColor: '#00A651',
          }}
        >
          <Phone className="w-4 h-4 md:w-6 md:h-6 text-[#00A651] group-hover:text-white transition-colors" />
          <span className="text-sm md:text-3xl font-bold text-[#00A651] group-hover:text-white transition-colors">
            800 135 494
          </span>
        </a>
      </div>
    </header>
  );
};
