import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";

export const HeroSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nome: "",
    cognome: "",
    email: "",
    telefono: "",
    cap: "",
    privacy: false,
    valor_cid: "1",
    utm_source: "google",
    utm_medium: "cpc",
    utm_campaign: "",
    utm_campaignid: "",
    utm_network: "",
    promo_activa: "BLACKWEEK25 0%IVA o 60Meses",
    murprotec_status: "pre-Lead",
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
      <picture className="absolute inset-0 opacity-40">
        <source 
          media="(max-width: 763px)" 
          srcSet="https://cdn.lugc.link/c3a03bac-e3ca-4311-acfa-b83be3d8d83d/-/stretch/off/-/resize/x1017/-/format/auto/" 
        />
        <source 
          media="(min-width: 764px)" 
          srcSet="https://cdn.lugc.link/9a18d8d8-c8d7-4cdb-b66a-33457cc2c71c/-/stretch/off/-/resize/x688/-/format/auto/" 
        />
        <img 
          src="https://cdn.lugc.link/9a18d8d8-c8d7-4cdb-b66a-33457cc2c71c/-/stretch/off/-/resize/x688/-/format/auto/"
          alt=""
          className="w-full h-full object-cover"
        />
      </picture>
      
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
            <img 
              src="https://cdn.lugc.link/7f84487f-e623-4e87-ad4a-f38398015340/-/preview/96x94/-/format/auto/"
              alt=""
              className="w-16 h-16 mx-auto mb-4"
              loading="eager"
            />
            <h2 className="text-2xl font-bold text-primary-foreground mb-6">
              Richiedi una diagnosi gratuita
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4 formulario">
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
                  name="privacidad"
                />
                <label className="text-sm text-primary-foreground">
                  Ho letto e accetto le{" "}
                  <a 
                    href="https://www.murprotec.es/textos-legales/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    politiche sulla privacy
                  </a>
                </label>
              </div>
              
              {/* Hidden tracking fields */}
              <input type="hidden" name="valor_cid" value={formData.valor_cid} />
              <input type="hidden" name="utm_source" value={formData.utm_source} />
              <input type="hidden" name="utm_medium" value={formData.utm_medium} />
              <input type="hidden" name="utm_campaign" value={formData.utm_campaign} />
              <input type="hidden" name="utm_campaignid" value={formData.utm_campaignid} />
              <input type="hidden" name="utm_network" value={formData.utm_network} />
              <input type="hidden" name="promo_activa" value={formData.promo_activa} />
              <input type="hidden" name="murprotec_status" value={formData.murprotec_status} />
              <input type="hidden" name="comentarios" value="" />
              <Button 
                type="submit" 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-lg py-6"
              >
                RICHIEDI DIAGNOSI GRATUITA
              </Button>
              
              <div className="flex items-center justify-center gap-2 mt-4">
                <img 
                  src="https://cdn.lugc.link/09c36c29-ea49-464f-9904-79083a49a573/-/preview/86x86/-/format/auto/"
                  alt=""
                  className="w-12 h-12"
                />
                <div className="text-center text-primary-foreground/80 text-sm">
                  La tua casa 100% senza umidità con garanzia MURPROTEC
                </div>
              </div>
              
              <img 
                src="https://cdn.lugc.link/6533ab68-e87a-4c1f-9405-c80dc019d081/-/crop/762x271/0,89/-/preview/233x81/-/format/auto/"
                alt="Valutazione 5 stelle"
                className="mx-auto mt-4"
              />
            </form>
            
            <div className="mt-6 space-y-2 text-center">
              <img 
                src="https://cdn.lugc.link/668db74d-a2bb-48aa-9b53-efd9a2e64f75/-/preview/352x357/-/format/auto/"
                alt="Promozione Black Week"
                className="mx-auto"
              />
              <p className="text-primary-foreground text-sm">
                Promoción válida del 7/11 al 1/12/2025
              </p>
              <p className="text-primary-foreground/70 text-xs">
                Condiciones en www.murprotec.es/blackweek25aniversario
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
