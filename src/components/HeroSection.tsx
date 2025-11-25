import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";
import heroImage from "@/assets/hero-family.jpg";

export const HeroSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nome: "",
    cognome: "",
    email: "",
    telefono: "",
    cap: "",
    privacy: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacy) {
      toast({
        title: "Errore",
        description: "Devi accettare l'informativa sulla privacy",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Richiesta inviata!",
      description: "Ti contatteremo presto per la diagnosi gratuita",
    });
  };

  return (
    <section className="relative bg-gradient-to-r from-primary/90 to-primary overflow-hidden">
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="text-primary-foreground">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Trattamenti definitivi contro l'umidità
            </h1>
            
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-accent rounded-full p-1">
                  <Check className="w-5 h-5 text-accent-foreground" />
                </div>
                <span className="text-lg">Fino a 30 anni di garanzia certificata</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-accent rounded-full p-1">
                  <Check className="w-5 h-5 text-accent-foreground" />
                </div>
                <span className="text-lg">Oltre 70 anni di esperienza</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-accent rounded-full p-1">
                  <Check className="w-5 h-5 text-accent-foreground" />
                </div>
                <span className="text-lg">Più di 19.000 clienti soddisfatti nel 2025</span>
              </div>
            </div>

            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <p className="text-lg italic">
                "Con un trattamento di MURPROTEC, in soli 3-4 giorni in media, non soffrirai più 
                di umidità e avrai una garanzia certificata per iscritto fino a 30 anni dalla 
                compagnia leader del mercato."
              </p>
            </div>
          </div>

          <div className="bg-formBg rounded-xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-primary-foreground mb-6">
              Richiedi una diagnosi gratuita
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                required
                className="bg-formInput border-none"
              />
              <Input
                placeholder="Cognome"
                value={formData.cognome}
                onChange={(e) => setFormData({ ...formData, cognome: e.target.value })}
                required
                className="bg-formInput border-none"
              />
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-formInput border-none"
              />
              <Input
                type="tel"
                placeholder="Telefono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                required
                className="bg-formInput border-none"
              />
              <Input
                placeholder="CAP"
                value={formData.cap}
                onChange={(e) => setFormData({ ...formData, cap: e.target.value })}
                required
                className="bg-formInput border-none"
              />
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={formData.privacy}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, privacy: checked as boolean })
                  }
                  className="mt-1"
                />
                <label className="text-sm text-primary-foreground">
                  Ho letto e accetto l'informativa sulla privacy
                </label>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-lg py-6"
              >
                RICHIEDI DIAGNOSI GRATUITA
              </Button>
              <div className="text-center text-primary-foreground/80 text-sm mt-4">
                La tua casa 100% senza umidità con garanzia MURPROTEC
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
