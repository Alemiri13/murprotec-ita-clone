import { Check } from "lucide-react";

export const HeroFeaturesNordOvest = () => {
  return (
    <section className="py-8 md:py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-xl md:text-3xl font-bold text-center mb-2 md:mb-3 text-titleYellow uppercase tracking-wider leading-tight animate-fade-in" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.06)' }}>
          Trattamenti definitivi contro l'umidità
        </h2>
        <p className="text-gray-800 font-semibold text-center mb-6 md:mb-8 text-base md:text-lg">
          Operiamo nelle seguenti città del <span className="font-bold">Nord-ovest Italia</span>: Alessandria, Asti, Verbano Cusio Ossola, Genova, Como, Varese, Cremona, Pavia per risolvere ogni problema di umidità.
        </p>
        
        <div className="rounded-xl overflow-hidden bg-white p-6 md:p-12 transition-all duration-300 hover:shadow-2xl max-w-6xl mx-auto animate-slide-in-up" style={{ boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 20px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
            <div className="space-y-3 md:space-y-4">
              <div>
                <div className="flex items-start gap-3">
                  <div className="bg-accent rounded-full p-2 flex-shrink-0 mt-0.5">
                    <Check className="w-4 md:w-5 h-4 md:h-5 text-accent-foreground" />
                  </div>
                  <p className="text-sm md:text-base font-semibold text-gray-800">Fino a 30 anni di garanzia certificata</p>
                </div>
                <p className="text-xs text-gray-600 ml-10 md:ml-12 mt-1">*Per gli interventi contro la risalita capillare</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-accent rounded-full p-2 flex-shrink-0 mt-0.5">
                  <Check className="w-4 md:w-5 h-4 md:h-5 text-accent-foreground" />
                </div>
                <p className="text-sm md:text-base font-semibold text-gray-800">Più di 70 anni di esperienza</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-accent rounded-full p-2 flex-shrink-0 mt-0.5">
                  <Check className="w-4 md:w-5 h-4 md:h-5 text-accent-foreground" />
                </div>
                <p className="text-sm md:text-base font-semibold text-gray-800">Più di 19.000 clienti soddisfatti nel 2025</p>
              </div>
            </div>

            <div className="flex justify-center py-4 md:py-0">
              <img 
                src="https://cdn.lugc.link/b09cef23-0b8e-449f-9d2e-e257f5b55045/-/preview/181x176/-/format/auto/"
                alt="Murprotec Nord-Ovest Italia - 70 anni di esperienza trattamenti umidità"
                width="181"
                height="176"
                className="flex-shrink-0 w-32 h-auto md:w-auto"
              />
            </div>

            <div className="flex items-center">
              <p className="text-sm md:text-base font-semibold text-gray-800 leading-relaxed">
                "Grazie all'esperienza dei nostri tecnici e ad una diagnosi approfondita, siamo in grado di risalire velocemente alla causa e proporti la soluzione più adeguata, in base alla gravità del danno e alla tipologia dell'immobile."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
