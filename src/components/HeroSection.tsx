import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import garanzia30Anni from "@/assets/30-anni-garanzia.png";
import dal1954 from "@/assets/dal-1954-new.png";
import logoEuropa from "@/assets/logo-europa.png";
import anni70 from "@/assets/70-anni.png";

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
          backgroundImage: 'url(https://cdn.lugc.link/9a18d8d8-c8d7-4cdb-b66a-33457cc2c71c/-/stretch/off/-/resize/x688/-/format/auto/)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left promotional section */}
          <div className="hidden lg:block animate-fade-in">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-2xl">
              {/* Promo badge */}
              <div className="bg-buttonYellow text-black font-bold text-center py-4 px-6 rounded-lg mb-6 transform hover:scale-105 transition-transform">
                <div className="text-4xl mb-2">15% DI SCONTO</div>
                <div className="text-lg">Se confermi l'intervento in prima visita!</div>
              </div>

              {/* CTA Text */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Stop all'umidità!
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Proteggendo gli ambienti di casa tua potrai garantire il giusto benessere anche alla tua famiglia.
                </p>
              </div>

              {/* Logos grid */}
              <div className="grid grid-cols-3 gap-4 items-center justify-items-center pt-6 border-t border-gray-200">
                <img 
                  src={garanzia30Anni}
                  alt="30 anni di garanzia"
                  className="h-20 w-auto"
                />
                <img 
                  src={anni70}
                  alt="70 anni di esperienza"
                  className="h-20 w-auto"
                />
                <img 
                  src={logoEuropa}
                  alt="Logo Europa"
                  className="h-20 w-auto"
                />
              </div>

              <div className="mt-6 text-center">
                <img 
                  src={dal1954}
                  alt="Dal 1954"
                  className="h-32 w-auto mx-auto"
                />
              </div>
            </div>
          </div>

          {/* Right form section */}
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
              <p className="text-xs text-white/80 text-center mb-2">
                *Per gli interventi contro la risalita capillare
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 text-center">
                Richiedi una diagnosi gratuita
              </h2>
            <form onSubmit={handleSubmit} className="space-y-3 formulario">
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
              
              <div className="flex justify-center mt-4">
                <img 
                  src={dal1954}
                  alt="Dal 1954"
                  className="w-32 h-32 md:w-40 md:h-40"
                  loading="lazy"
                />
              </div>
              </form>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
