import { Check } from "lucide-react";

export const HumidityTypes = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="py-8 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Tipologie di umidità
          </h2>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Condensazione */}
            <div className="bg-background rounded-lg overflow-hidden shadow-lg">
              <div className="p-6 pb-0">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                  <p className="text-base font-bold" style={{ color: '#d97706' }}>
                    "Dì addio a muffe e cattivi odori nella tua casa"
                  </p>
                </div>
              </div>
              <img 
                src="https://cdn.lugc.link/831931a7-caf9-4964-ba08-4e4c0a12ce9f/-/preview/219x360/-/format/auto/"
                alt="Condensazione"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <img 
                  src="https://cdn.lugc.link/d36c8ee7-596a-437c-8042-471e3b460123/-/preview/220x130/-/format/auto/"
                  alt="5 stelle"
                  className="mb-4 h-8"
                />
                <h3 className="text-2xl font-bold mb-4">Condensazione</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Eccesso di vapore acqueo nelle finestre.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Macchie di muffa sulle pareti.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Formazione di muffe e cattivi odori.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Maggiore consumo di riscaldamento a causa dell'umidità.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Capillarità */}
            <div className="bg-background rounded-lg overflow-hidden shadow-lg">
              <div className="p-6 pb-0">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                  <p className="text-base font-bold" style={{ color: '#d97706' }}>
                    "La capillarità, l'umidità più comune nelle case"
                  </p>
                </div>
              </div>
              <img 
                src="https://cdn.lugc.link/b5962751-9232-46b2-8c8b-2074955b627f/-/crop/683x1101/0,0/-/preview/220x357/-/format/auto/"
                alt="Capillarità"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <img 
                  src="https://cdn.lugc.link/d36c8ee7-596a-437c-8042-471e3b460123/-/preview/220x130/-/format/auto/"
                  alt="5 stelle"
                  className="mb-4 h-8"
                />
                <h3 className="text-2xl font-bold mb-4">Capillarità</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Macchie di umidità e salnitro su pareti e muri.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Salnitro e muffa sulle pareti.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Distacco di pittura e rivestimenti.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Infiltrazioni */}
            <div className="bg-background rounded-lg overflow-hidden shadow-lg">
              <div className="p-6 pb-0">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                  <p className="text-base font-bold" style={{ color: '#d97706' }}>
                    "Le infiltrazioni, il maggior pericolo per la struttura del tuo edificio"
                  </p>
                </div>
              </div>
              <img 
                src="https://cdn.lugc.link/f509da22-81b1-4a5e-b0bd-39bf9b52085f/-/crop/686x1102/0,5/-/preview/220x359/-/format/auto/"
                alt="Infiltrazioni"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <img 
                  src="https://cdn.lugc.link/d36c8ee7-596a-437c-8042-471e3b460123/-/preview/220x130/-/format/auto/"
                  alt="5 stelle"
                  className="mb-4 h-8"
                />
                <h3 className="text-2xl font-bold mb-4">Infiltrazioni</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Pittura e rivestimenti che si staccano.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Distacco di pittura e rivestimenti.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Fondamenta e muri indeboliti strutturalmente.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={scrollToForm}
              className="font-bold text-lg px-12 py-4 rounded-full transition-transform hover:scale-105"
              style={{
                background: '#fbbf24',
                color: '#000000',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)'
              }}
            >
              RICHIEDI DIAGNOSI GRATUITA
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
