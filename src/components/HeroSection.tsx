import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";
import heroBackground from "@/assets/hero5.png";
import garanzia30Anni from "@/assets/30-anni-garanzia.png";
import dal1954 from "@/assets/dal-1954-new.png";
import anni70 from "@/assets/70-anni.png";
import logoEuropa from "@/assets/logo-europa.png";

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
    <section className="relative overflow-hidden pt-0 pb-10 md:pb-12">
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-end gap-8 mt-4 md:mt-12">
        {/* Left side - Promo box */}
        <div className="w-full md:hidden order-1 mb-6">
          <div style={{
            background: 'rgba(26, 58, 112, 0.7)',
            borderRadius: '12px',
            padding: '24px 16px',
          }}>
            <h3 className="text-xl font-bold text-white mb-3 leading-tight">
              Approfitta dello<br /><span style={{ color: '#FFC000' }}>sconto</span> del <span style={{ color: '#FFC000' }}>15%</span> in caso<br />di conferma ordine in<br />prima visita
            </h3>
            <p className="text-white mb-4 text-sm font-semibold leading-relaxed">
              Oppure paghi con <span style={{ borderBottom: '3px solid #FFC000', paddingBottom: '2px' }}>finanziamento</span> a<br />partire dal 2026.
            </p>
            <div className="space-y-2 mb-6">
              <div className="flex items-start gap-2">
                <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-white font-semibold text-sm">Diagnosi <span className="font-bold">in omaggio e senza impegno</span></p>
              </div>
              <div className="flex items-start gap-2">
                <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-white font-semibold text-sm">Costi <span className="font-bold">chiari e dettagliati</span></p>
              </div>
              <div className="flex items-start gap-2">
                <div className="bg-white rounded-full p-1 flex-shrink-0">
                  <Check className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Agibilità della casa garantita</p>
                  <p className="text-white text-xs">durante lo svolgimento dei lavori</p>
                </div>
              </div>
            </div>
            
            {/* Logos section mobile */}
            <div className="grid grid-cols-3 gap-2">
              <div style={{
                background: 'white',
                borderRadius: '8px',
                padding: '8px 6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '80px',
                textAlign: 'center',
              }}>
                <img 
                  src={logoEuropa}
                  alt="Logo Europa"
                  className="h-8 w-auto mb-1"
                />
                <p className="text-xs font-semibold text-gray-800">IN EUROPA</p>
              </div>
              <div style={{
                background: 'white',
                borderRadius: '8px',
                padding: '8px 6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '80px',
                textAlign: 'center',
              }}>
                <img 
                  src={anni70}
                  alt="70 anni di esperienza"
                  className="h-8 w-auto mb-1"
                />
                <p className="text-xs font-semibold text-gray-800">70 anni</p>
              </div>
              <div style={{
                background: 'white',
                borderRadius: '8px',
                padding: '8px 6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '80px',
                textAlign: 'center',
              }}>
                <img 
                  src={garanzia30Anni}
                  alt="30 anni di garanzia"
                  className="h-8 w-auto mb-1"
                />
                <p className="text-xs font-semibold text-gray-800">30 anni</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Desktop - Left side - Promo box */}
        <div className="hidden md:block absolute -left-16 top-8 w-96" style={{
          background: 'rgba(26, 58, 112, 0.7)',
          borderRadius: '12px',
          padding: '32px 24px',
        }}>
          <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
            Approfitta dello<br /><span style={{ color: '#FFC000' }}>sconto</span> del <span style={{ color: '#FFC000', fontSize: '1.4em' }}>15%</span> in caso<br />di conferma ordine in<br />prima visita
          </h3>
          <p className="text-white mb-6 text-base font-semibold leading-relaxed">
            Oppure paghi con <span style={{ borderBottom: '3px solid #FFC000', paddingBottom: '2px' }}>finanziamento</span> a<br />partire dal 2026.
          </p>
          <div className="space-y-2 mb-8">
            <div className="flex items-start gap-2">
              <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-white font-semibold text-sm">Diagnosi <span className="font-bold">in omaggio e senza impegno</span></p>
            </div>
            <div className="flex items-start gap-2">
              <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-white font-semibold text-sm">Costi <span className="font-bold">chiari e dettagliati</span></p>
            </div>
            <div className="flex items-start gap-2">
              <div className="bg-white rounded-full p-1 flex-shrink-0">
                <Check className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Agibilità della casa garantita</p>
                <p className="text-white text-xs">durante lo svolgimento dei lavori</p>
              </div>
            </div>
          </div>
          
          {/* Logos section */}
          <div className="grid grid-cols-3 gap-4">
            <div style={{
              background: 'white',
              borderRadius: '8px',
              padding: '12px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '100px',
              textAlign: 'center',
            }}>
              <img 
                src={logoEuropa}
                alt="Logo Europa"
                className="h-10 w-auto mb-1"
              />
              <p className="text-xs font-semibold text-gray-800">IN EUROPA<br />Presente in 7<br />Paesi UE</p>
            </div>
            <div style={{
              background: 'white',
              borderRadius: '8px',
              padding: '12px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '100px',
              textAlign: 'center',
            }}>
              <img 
                src={anni70}
                alt="70 anni di esperienza"
                className="h-10 w-auto mb-1"
              />
              <p className="text-xs font-semibold text-gray-800">70 anni di<br />esperienza</p>
            </div>
            <div style={{
              background: 'white',
              borderRadius: '8px',
              padding: '12px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '100px',
              textAlign: 'center',
            }}>
              <img 
                src={garanzia30Anni}
                alt="30 anni di garanzia"
                className="h-12 w-auto mb-2"
              />
              <p className="text-xs font-semibold text-gray-800">Garanzie reali<br />fino a 30 anni</p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center md:justify-end items-center w-full order-2 md:order-none">
          <div className="w-full max-w-xs md:max-w-xs animate-slide-in-bottom ml-0 md:ml-20" style={{ filter: 'drop-shadow(0 10px 20px rgba(255, 193, 7, 0.2))' }}>
            <div
              className="rounded-xl p-4 md:p-4 shadow-2xl"
              style={{
                background: 'linear-gradient(to bottom, #262A5E 0%, #000000 100%)'
              }}
            >
              <img 
                src={garanzia30Anni}
                alt="30 anni di garanzia"
                className="w-12 h-auto md:w-16 mx-auto mb-1 -mt-4"
                loading="eager"
              />
              <p className="text-xs text-white/80 text-center mb-1">
                *Per gli interventi contro la risalita capillare
              </p>
              <h2 className="text-base md:text-lg font-bold text-white mb-2 text-center">
                Richiedi una diagnosi gratuita
              </h2>
            <form onSubmit={handleSubmit} className="space-y-1.5 formulario">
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
                className="w-full font-bold text-sm md:text-base py-3 md:py-4 rounded-full border-none bg-accent text-accent-foreground hover:bg-accent/90"
              >
                RICHIEDI UNA DIAGNOSI TECNICA
              </Button>
              
              <div className="flex justify-center mt-6" style={{ marginTop: '1rem' }}>
                <img 
                  src={dal1954}
                  alt="Dal 1954"
                  className="w-16 h-16 md:w-20 md:h-20 rounded-lg"
                  style={{
                    border: '3px solid',
                    borderColor: '#FFC000',
                    boxShadow: '0 0 12px rgba(255, 192, 0, 0.3)',
                  }}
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
