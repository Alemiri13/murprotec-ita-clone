import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";
import heroBackground from "@/assets/immagine_hero.png";
import garanzia30Anni from "@/assets/30-anni-garanzia.png";
import dal1954 from "@/assets/dal-1954-new.png";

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
    <section className="relative overflow-hidden bg-[#f5f5f5]" style={{ minHeight: '520px' }}>
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'contain',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10 flex items-center justify-end">
        <div className="flex justify-end items-center w-full">
          <div className="w-full max-w-sm animate-slide-in-bottom mr-0 md:mr-0">
            <div 
              className="rounded-xl p-5 md:p-6 shadow-2xl"
              style={{
                background: 'linear-gradient(to bottom, #262A5E 0%, #000000 100%)'
              }}
            >
              <img 
                src={garanzia30Anni}
                alt="30 anni di garanzia"
                className="w-16 h-auto md:w-20 mx-auto mb-2"
                loading="eager"
              />
              <p className="text-xs text-white/80 text-center mb-1">
                *Per gli interventi contro la risalita capillare
              </p>
              <h2 className="text-lg md:text-xl font-bold text-white mb-3 text-center">
                Richiedi una diagnosi gratuita
              </h2>
            <form onSubmit={handleSubmit} className="space-y-2 formulario">
              <Input
                placeholder="Nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                required
                className="bg-white border-none text-foreground"
              />
              <Input
                placeholder="Cognome"
                value={formData.cognome}
                onChange={(e) => setFormData({ ...formData, cognome: e.target.value })}
                required
                className="bg-white border-none text-foreground"
              />
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-white border-none text-foreground"
              />
              <Input
                type="tel"
                placeholder="Telefono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                required
                className="bg-white border-none text-foreground"
              />
              <Input
                placeholder="CAP"
                value={formData.cap}
                onChange={(e) => setFormData({ ...formData, cap: e.target.value })}
                required
                className="bg-white border-none text-foreground"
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
                <label className="text-sm text-white">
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
                className="w-full font-bold text-base md:text-lg py-5 md:py-6 rounded-full border-none bg-accent text-accent-foreground hover:bg-accent/90"
              >
                RICHIEDI DIAGNOSI GRATUITA
              </Button>
              
              <div className="flex justify-center mt-3">
                <img 
                  src={dal1954}
                  alt="Dal 1954"
                  className="w-24 h-24 md:w-32 md:h-32"
                  loading="lazy"
                />
              </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
