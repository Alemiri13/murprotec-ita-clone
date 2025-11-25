import { Button } from "@/components/ui/button";

export const CTASection = () => {
  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Risolvi in modo definitivo il problema di umidità della tua abitazione o attività commerciale
        </h2>
        <p className="text-xl mb-8 max-w-3xl mx-auto">
          Con MURPROTEC ottieni una soluzione garantita e certificata per eliminare 
          definitivamente ogni tipo di umidità dalla tua casa
        </p>
        <Button 
          onClick={scrollToForm}
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-xl px-12 py-6"
        >
          RICHIEDI DIAGNOSI GRATUITA
        </Button>
      </div>
    </section>
  );
};
