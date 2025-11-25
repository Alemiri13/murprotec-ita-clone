import { Shield, Wrench, Clock, Heart } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Trattamenti per ogni tipo di umidità",
    description: "Soluzioni specifiche per ogni problema"
  },
  {
    icon: Wrench,
    title: "Tecnologie proprietarie",
    description: "Sistemi brevettati ed esclusivi"
  },
  {
    icon: Clock,
    title: "Garantiamo i tempi di esecuzione",
    description: "Lavori completati nei tempi concordati"
  },
  {
    icon: Heart,
    title: "Un ambiente più sano",
    description: "Per te e la tua famiglia"
  }
];

export const Benefits = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Interveniamo per <span className="text-primary">eliminare</span> in modo{" "}
          <span className="text-primary">definitivo e garantito</span> tutti i tipi di{" "}
          <span className="text-primary">umidità</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center space-y-6">
          <div className="inline-block bg-primary/5 rounded-lg p-8 max-w-2xl">
            <p className="text-4xl font-bold text-primary mb-2">19.000+</p>
            <p className="text-xl text-foreground">Clienti soddisfatti nel 2024</p>
          </div>
          <div className="inline-block bg-primary/5 rounded-lg p-8 max-w-2xl ml-4">
            <p className="text-4xl font-bold text-primary mb-2">70+</p>
            <p className="text-xl text-foreground">Anni di esperienza</p>
          </div>
        </div>
      </div>
    </section>
  );
};
