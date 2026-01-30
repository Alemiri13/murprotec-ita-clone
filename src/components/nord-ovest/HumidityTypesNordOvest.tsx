import { Check } from "lucide-react";
import condensaImg from "@/assets/condensa.jpg";
import umiditaMuffaImg from "@/assets/umidita-muffa.jpg";
import macchieImg from "@/assets/macchie.jpg";
import umiditaRisalitaImg from "@/assets/umidita-risalita.jpg";

export const HumidityTypesNordOvest = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const humidityTypes = [
    {
      title: "Condensa",
      quote: "La condensa si forma quando l'umidità interna incontra superfici fredde, creando gocce d'acqua che favoriscono muffa e deterioramento.",
      image: condensaImg,
      points: [
        "Eccesso di vapore acqueo nelle finestre.",
        "Macchie di muffa sulle pareti.",
        "Formazione di muffe e cattivi odori."
      ]
    },
    {
      title: "Muffa",
      quote: "La muffa sulle pareti è un fungo che si sviluppa in ambienti umidi e poco ventilati, rovinando le superfici e compromettendo la salubrità degli spazi.",
      image: umiditaMuffaImg,
      points: [
        "La muffa si sviluppa in ambienti umidi e poco ventilati.",
        "Può danneggiare muri, arredi e qualità dell'aria.",
        "È il segnale che l'umidità non viene gestita correttamente."
      ]
    },
    {
      title: "Macchie",
      quote: "Le macchie da umidità rivelano un problema di condensa o infiltrazioni che può portare alla formazione di muffa.",
      image: macchieImg,
      points: [
        "Indicano la presenza di condensa o infiltrazioni laterali nascoste.",
        "Possono rovinare intonaco, pittura e materiali nel tempo.",
        "Sono spesso il primo segnale di un problema di umidità da risolvere alla radice."
      ]
    },
    {
      title: "Umidità di risalita",
      quote: "Tipica in ambienti interrati e seminterrati come taverne.",
      image: umiditaRisalitaImg,
      points: [
        "Salnitro e muffa sulle pareti.",
        "Distacco di pittura e rivestimenti.",
        "Maggiore consumo di riscaldamento a causa dell'umidità."
      ]
    }
  ];

  return (
    <section className="py-4 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-16 text-titleYellow uppercase tracking-wide leading-tight animate-fade-in">
          Tipologie di umidità nel Nord-Ovest Italia
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 justify-items-center">
          {humidityTypes.map((type, index) => (
            <div 
              key={index} 
              className="flex flex-col max-w-[280px] animate-scale-in rounded-xl overflow-hidden bg-white transition-all duration-300 hover:shadow-2xl" 
              style={{ 
                animationDelay: `${index * 0.1}s`,
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 20px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
              }}
            >
              {/* Image with overlay quote box */}
              <div className="relative mb-0 h-[420px]">
                <img 
                  src={type.image}
                  alt={`${type.title} Nord-Ovest Italia - trattamento umidità`}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute ${index === 1 || index === 3 ? 'bottom-4' : 'top-4'} left-3 right-3 bg-white border-4 border-buttonYellow p-3 shadow-lg rounded-lg`}>
                  <div className="flex items-start gap-1.5">
                    <span className="text-buttonYellow text-2xl font-bold leading-none">"</span>
                    <p className="text-lg font-bold flex-1 leading-tight">
                      {type.quote}
                    </p>
                    <span className="text-buttonYellow text-2xl font-bold leading-none self-end">"</span>
                  </div>
                </div>
              </div>
              
              {/* Title and points */}
              <div className="p-6 bg-white flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-6 text-titleYellow uppercase tracking-wide">{type.title}</h3>
                <div className="space-y-3">
                  {type.points.map((point, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="bg-buttonYellow rounded-full p-1 flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{point}</p>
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
            className="bg-buttonYellow text-black font-bold text-lg px-12 py-4 rounded-full transition-transform hover:scale-105 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
          >
            RICHIEDI UNA DIAGNOSI TECNICA
          </button>
        </div>
      </div>
    </section>
  );
};
