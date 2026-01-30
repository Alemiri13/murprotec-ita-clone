import logoEuropa from "@/assets/logo-europa.png";
import dal1954 from "@/assets/dal_1954-removebg-preview.png";
import anni70 from "@/assets/70-anni.png";
import garanzia30Anni from "@/assets/30-anni-garanzia.png";

export const FooterNordOvest = () => {
  return (
    <footer className="bg-black text-white py-8 relative overflow-hidden" style={{
      backgroundImage: 'linear-gradient(90deg, #000000 0%, #1a237e 25%, #000000 50%, #1a237e 75%, #000000 100%)',
    }}>
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to bottom, transparent 0%, #000000 100%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-6 lg:gap-8 mb-6">
          <div className="flex items-center justify-center gap-4">
            <img 
              src="https://cdn.lugc.link/40a70400-be18-4448-95b1-9817e34766eb/-/preview/129x133/-/format/auto/"
              alt="Certificazione Murprotec Nord-Ovest Italia"
              width="129"
              height="133"
              className="h-12 md:h-14 lg:h-20 w-auto"
            />
            <img 
              src="https://cdn.lugc.link/fb0e5a47-e12b-4769-aa9a-7dae8717a30f/-/preview/289x100/-/format/auto/"
              alt="Certificazioni Murprotec Nord-Ovest Italia"
              width="289"
              height="100"
              className="h-10 md:h-12 lg:h-16 w-auto"
            />
          </div>
          <div style={{
            backgroundColor: 'white',
            border: '3px solid #FFC000',
            borderRadius: '12px',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}>
            <img 
              src={anni70}
              alt="Murprotec Nord-Ovest Italia - 70 anni di esperienza"
              className="h-12 md:h-14 lg:h-20 w-auto"
            />
            <img 
              src={garanzia30Anni}
              alt="Murprotec Nord-Ovest Italia - 30 anni di garanzia"
              className="h-12 md:h-14 lg:h-20 w-auto"
            />
            <img 
              src={logoEuropa}
              alt="Murprotec Nord-Ovest Italia - Logo Europa"
              className="h-12 md:h-14 lg:h-20 w-auto"
            />
            <img 
              src={dal1954}
              alt="Murprotec Nord-Ovest Italia - Dal 1954"
              className="h-12 md:h-14 lg:h-20 w-auto"
            />
          </div>
          
          
        </div>

        <div className="text-center text-sm space-y-1"> 
          <p>
            Sede legale: Via Paleocapa 6, Milano 20121 | P.IVA 06412140961 | Capitale sociale: € 100.000,00
          </p>
          <p>
            Area operativa: Nord-Ovest Italia (Alessandria, Asti, Verbano Cusio Ossola, Genova, Como, Varese, Cremona, Pavia)
          </p>
          <p>
            N. REA: MI-1891490
          </p>
          <p>
            Murprotec Italia © 2025 |{" "}
            <a 
              href="https://www.murprotec.it/privacy-policy/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
