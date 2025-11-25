import { Check } from "lucide-react";

export const HeroFeatures = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-accent rounded-full p-2 flex-shrink-0">
                <Check className="w-6 h-6 text-accent-foreground" />
              </div>
              <p className="text-lg">Fino a 30 anni di garanzia certificata</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-accent rounded-full p-2 flex-shrink-0">
                <Check className="w-6 h-6 text-accent-foreground" />
              </div>
              <p className="text-lg">Più di 70 anni di esperienza</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-accent rounded-full p-2 flex-shrink-0">
                <Check className="w-6 h-6 text-accent-foreground" />
              </div>
              <p className="text-lg">Più di 19.000 clienti soddisfatti nel 2025</p>
            </div>
          </div>

          <img 
            src="https://cdn.lugc.link/b09cef23-0b8e-449f-9d2e-e257f5b55045/-/preview/181x176/-/format/auto/"
            alt="70 anni di esperienza"
            width="181"
            height="176"
            className="flex-shrink-0"
          />
        </div>

        <div className="max-w-4xl mx-auto bg-muted/30 rounded-lg p-8 text-center">
          <p className="text-lg italic">
            "Con un trattamento di MURPROTEC, in soli 3-4 giorni in media, non soffrirai più 
            di umidità e avrai una garanzia certificata per iscritto fino a 30 anni dalla 
            compagnia leader del mercato."
          </p>
        </div>
      </div>
    </section>
  );
};
