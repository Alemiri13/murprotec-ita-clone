import { Check } from "lucide-react";

export const HeroFeatures = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-16 text-titleYellow uppercase tracking-wide leading-tight animate-fade-in">
          Trattamenti definitivi contro l'umidità
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 items-start max-w-6xl mx-auto animate-slide-in-up">
          <div className="space-y-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="bg-accent rounded-full p-2 flex-shrink-0">
                  <Check className="w-5 h-5 text-accent-foreground" />
                </div>
                <p className="text-base">Fino a 30 anni di garanzia certificata</p>
              </div>
              <p className="text-xs text-muted-foreground ml-12">*Per gli interventi contro la risalita capillare</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-accent rounded-full p-2 flex-shrink-0">
                <Check className="w-5 h-5 text-accent-foreground" />
              </div>
              <p className="text-base">Più di 70 anni di esperienza</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-accent rounded-full p-2 flex-shrink-0">
                <Check className="w-5 h-5 text-accent-foreground" />
              </div>
              <p className="text-base">Più di 19.000 clienti soddisfatti nel 2025</p>
            </div>
          </div>

          <div className="flex justify-center">
            <img 
              src="https://cdn.lugc.link/b09cef23-0b8e-449f-9d2e-e257f5b55045/-/preview/181x176/-/format/auto/"
              alt="70 anni di esperienza"
              width="181"
              height="176"
              className="flex-shrink-0"
            />
          </div>

          <div className="flex items-center">
            <p className="text-base font-bold">
              Grazie all'esperienza del personale e all'utilizzo di tecniche di diagnostica all'avanguardia, siamo in grado di risalire velocemente alla causa e proporti la soluzione più adeguata, in base alla gravità del danno e alla tipologia dell'immobile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
