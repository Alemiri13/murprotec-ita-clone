import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Rossi",
    text: "Avevo problemi di umidità da condensazione con macchie nere sulle pareti (funghi) e me li hanno risolti definitivamente con un sistema di ventilazione forzata chiamato CTA e con garanzia a vita. I funghi sono scomparsi e non sono più riapparsi.",
    rating: 5
  },
  {
    name: "Angela Bianchi",
    text: "Ho assunto i servizi di questa azienda per combattere l'umidità nella mia casa al mare e posso solo dire che hanno fatto un lavoro eccezionale, sono felicissima dei risultati. Mi sono messa in contatto con loro su raccomandazione di un amico e l'attenzione è stata molto professionale.",
    rating: 5
  },
  {
    name: "Laura Verdi",
    text: "Il tecnico molto gentile e disponibile a spiegare tutto. Finalmente posso andare in vacanza senza preoccuparmi dell'umidità in casa. Professionalità e competenza al top.",
    rating: 5
  }
];

export const Testimonials = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          I nostri <span className="text-primary">clienti</span> raccontano come hanno{" "}
          <span className="text-primary">eliminato</span> l'<span className="text-primary">umidità</span>{" "}
          dalle loro case
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Oltre 19.000 clienti soddisfatti si fidano di noi
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4 justify-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm mb-4 text-muted-foreground italic">
                  "{testimonial.text}"
                </p>
                <p className="font-bold text-center">{testimonial.name}</p>
                <p className="text-sm text-center text-muted-foreground">Opinione di Google</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
