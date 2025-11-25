import { Check } from "lucide-react";

export const HumidityTypes = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const humidityTypes = [
    {
      title: "Condensazione",
      quote: "Dì addio a muffe e cattivi odori nella tua casa",
      image: "https://cdn.lugc.link/831931a7-caf9-4964-ba08-4e4c0a12ce9f/-/preview/219x360/-/format/auto/",
      points: [
        "Eccesso di vapore acqueo nelle finestre.",
        "Macchie di muffa sulle pareti.",
        "Formazione di muffe e cattivi odori."
      ]
    },
    {
      title: "Capillarità",
      quote: "La capillarità, l'umidità più comune nelle case",
      image: "https://cdn.lugc.link/b5962751-9232-46b2-8c8b-2074955b627f/-/crop/683x1101/0,0/-/preview/220x357/-/format/auto/",
      points: [
        "Salnitro e muffa sulle pareti.",
        "Distacco di pittura e rivestimenti.",
        "Maggiore consumo di riscaldamento a causa dell'umidità."
      ]
    },
    {
      title: "Infiltrazioni",
      quote: "Le infiltrazioni, il maggior pericolo per la struttura del tuo edificio",
      image: "https://cdn.lugc.link/f509da22-81b1-4a5e-b0bd-39bf9b52085f/-/crop/686x1102/0,5/-/preview/220x359/-/format/auto/",
      points: [
        "Macchie di umidità e salnitro su pareti e muri.",
        "Distacco di pittura e rivestimenti.",
        "Fondamenta e muri indeboliti strutturalmente."
      ]
    },
    {
      title: "Qualità dell'Aria",
      quote: "Non lasciare che l'umidità influisca sulla salute dei tuoi cari",
      image: "https://cdn.lugc.link/831931a7-caf9-4964-ba08-4e4c0a12ce9f/-/preview/219x360/-/format/auto/",
      points: [
        "La qualità dell'aria non contaminata è un fattore importante per la salute e il benessere.",
        "La contaminazione da Gas Radon di case e locali presenta un rischio per la salute."
      ]
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Tipologie di umidità
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {humidityTypes.map((type, index) => (
            <div key={index} className="flex flex-col">
              {/* Image with overlay quote box */}
              <div className="relative mb-6 h-80">
                <img 
                  src={type.image}
                  alt={type.title}
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute top-4 left-4 right-4 bg-white border-4 border-yellow-400 p-4 shadow-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-yellow-400 text-3xl font-bold leading-none">"</span>
                    <p className="text-sm font-bold flex-1">
                      {type.quote}
                    </p>
                    <span className="text-yellow-400 text-3xl font-bold leading-none self-end">"</span>
                  </div>
                </div>
              </div>
              
              {/* Title and points */}
              <div>
                <h3 className="text-xl font-bold mb-4">{type.title}</h3>
                <div className="space-y-2">
                  {type.points.map((point, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="bg-yellow-400 rounded-full p-1 flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-sm text-gray-700">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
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
  );
};
