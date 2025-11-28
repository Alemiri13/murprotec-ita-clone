import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import garanzia30Anni from "@/assets/30-anni-garanzia.png";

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
    <section className="relative overflow-hidden">
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 relative z-10">
        <div className="flex justify-center lg:justify-end">
          <div className="w-full lg:w-1/2 max-w-md animate-slide-in-bottom">
            <div 
              className="rounded-xl p-6 md:p-8 shadow-2xl"
              style={{
                background: 'linear-gradient(to bottom, #3d2778 0%, #000000 100%)'
              }}
            >
              <img 
                src={garanzia30Anni}
                alt="30 anni di garanzia"
                className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-3"
                loading="eager"
              />
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 text-center">
                Richiedi una diagnosi gratuita
              </h2>
            <form onSubmit={handleSubmit} className="space-y-3 formulario">
              <Input
                placeholder="Nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                required
                className="bg-white border-none text-gray-900"
              />
              <Input
                placeholder="Cognome"
                value={formData.cognome}
                onChange={(e) => setFormData({ ...formData, cognome: e.target.value })}
                required
                className="bg-white border-none text-gray-900"
              />
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-white border-none text-gray-900"
              />
              <Input
                type="tel"
                placeholder="Telefono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                required
                className="bg-white border-none text-gray-900"
              />
              <Input
                placeholder="CAP"
                value={formData.cap}
                onChange={(e) => setFormData({ ...formData, cap: e.target.value })}
                required
                className="bg-white border-none text-gray-900"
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
                className="w-full font-bold text-base md:text-lg py-5 md:py-6 rounded-full border-none"
                style={{
                  background: '#fbbf24',
                  color: '#000000',
                  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)'
                }}
              >
                RICHIEDI DIAGNOSI GRATUITA
              </Button>
              
              <div className="flex items-center justify-center gap-2 mt-3">
                <img 
                  src="https://cdn.lugc.link/09c36c29-ea49-464f-9904-79083a49a573/-/preview/86x86/-/format/auto/"
                  alt=""
                  className="w-10 h-10 md:w-12 md:h-12"
                />
                <div className="text-center text-white/80 text-xs md:text-sm">
                  La tua casa 100% senza umidità con garanzia MURPROTEC
                </div>
              </div>
              
              <img 
                src="https://cdn.lugc.link/6533ab68-e87a-4c1f-9405-c80dc019d081/-/crop/762x271/0,89/-/preview/233x81/-/format/auto/"
                alt="Valutazione 5 stelle"
                className="mx-auto mt-3 max-w-[200px] md:max-w-none"
              />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
