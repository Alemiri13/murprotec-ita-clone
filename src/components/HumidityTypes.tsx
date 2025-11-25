import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Cloud, Home, Wind } from "lucide-react";

const types = [
  {
    icon: Droplets,
    title: "Capillarità",
    description: "La capillarità, l'umidità più comune nelle abitazioni",
    details: [
      "Macchie di muffa sulle pareti",
      "Formazione di funghi e cattivi odori",
      "Salitre e muffa sulle pareti"
    ]
  },
  {
    icon: Cloud,
    title: "Condensazione",
    description: "Dì addio ai funghi e ai cattivi odori nella tua casa",
    details: [
      "Eccesso di vapore acqueo sulle finestre",
      "Macchie nere sulle pareti (funghi)",
      "Pittura e rivestimenti che si staccano"
    ]
  },
  {
    icon: Home,
    title: "Infiltrazioni",
    description: "Le infiltrazioni, il maggior pericolo per la struttura del tuo edificio",
    details: [
      "Macchie di umidità e salitre sulle pareti",
      "Scrostamento di pittura e rivestimenti",
      "Fondamenta e muri indeboliti strutturalmente"
    ]
  },
  {
    icon: Wind,
    title: "Qualità dell'Aria",
    description: "Non permettere che l'umidità influisca sulla salute dei tuoi cari",
    details: [
      "Maggior consumo di riscaldamento",
      "Aria contaminata e rischio per la salute",
      "Gas Radon che rappresenta un rischio"
    ]
  }
];

export const HumidityTypes = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Tipologie di umidità
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
          Interveniamo per eliminare in modo definitivo e garantito tutti i tipi di umidità
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {types.map((type, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <type.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-center text-xl">{type.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-center text-muted-foreground mb-4 font-medium">
                  {type.description}
                </p>
                <ul className="space-y-2">
                  {type.details.map((detail, idx) => (
                    <li key={idx} className="text-sm flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
