import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";
import heroBackground from "@/assets/hero-murprotec.jpg";
import garanzia30Anni from "@/assets/30-anni-garanzia.png";
import dal1954 from "@/assets/dal-1954-new.png";
import anni70 from "@/assets/70-anni.png";
import logoEuropa from "@/assets/logo-europa.png";

export const HeroSectionNordOvest = () => {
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
    citta: "Nord-Ovest",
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
      description: "Ti contatteremo presto per la diagnosi gratuita nel Nord-Ovest Italia",
    });
  };

  return (
    <section className="relative overflow-hidden pt-0 pb-10 md:pb-12 lg:pb-16 min-h-[600px] md:min-h-[650px] lg:min-h-[700px]">
      {/* Background image with responsive positioning */}
      <div 
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
        }}
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/60 md:from-black/30 md:via-transparent md:to-black/50" />
      
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-4 md:gap-6 lg:gap-8 mt-4 md:mt-12 lg:mt-16">
        {/* Left side - Promo box */}
        <div className="w-full lg:hidden order-1 mb-4 md:mb-6 px-2 sm:px-0 flex justify-center">
          <div style={{
            background: 'linear-gradient(to bottom, rgba(38, 42, 94, 0.85) 0%, rgba(0, 0, 0, 0.85) 100%)',
            borderRadius: '12px',
            padding: '24px 16px sm:28px sm:20px md:32px md:24px',
            maxWidth: '340px',
            width: '100%',
          }}>
            <h3 className="text-center text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 leading-tight pt-4 md:pt-6 pb-4 md:pb-6">
              Approfitta dello<br /><span style={{ color: '#FFC000' }}>sconto del 15%</span> in caso<br />di conferma ordine in<br />prima visita
            </h3>
            <div className="space-y-2 md:space-y-3 mb-4 md:mb-6 flex flex-col items-center">
              <div className="flex items-start gap-2 w-64">
                <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-white font-semibold text-sm sm:text-base md:text-lg text-left">Diagnosi in omaggio e senza impegno</p>
              </div>
              <div className="flex items-start gap-2 w-64">
                <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-white font-semibold text-sm sm:text-base md:text-lg text-left">Costi chiari e dettagliati</p>
              </div>
              <div className="flex items-start gap-2 w-64">
                <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-white font-semibold text-sm sm:text-base md:text-lg text-left">30 Anni di Garanzia</p>
              </div>
            </div>
            
            {/* Logos section mobile */}
            <div className="grid grid-cols-3 gap-1.5 md:gap-2 max-w-xs mx-auto mt-6 md:mt-8 pb-4 md:pb-6">
              <div style={{
                background: 'white',
                borderRadius: '8px',
                padding: '6px 4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '50px',
                textAlign: 'center',
                border: '2px solid #FFC000',
                boxShadow: '0 0 8px rgba(255, 192, 0, 0.3)',
              }}>
                <img 
                  src={logoEuropa}
                  alt="Murprotec Nord-Ovest Italia - Logo Europa"
                  className="h-8 w-auto"
                />
              </div>
              <div style={{
                background: 'white',
                borderRadius: '8px',
                padding: '6px 4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '50px',
                textAlign: 'center',
                border: '2px solid #FFC000',
                boxShadow: '0 0 8px rgba(255, 192, 0, 0.3)',
              }}>
                <img 
                  src={anni70}
                  alt="Murprotec Nord-Ovest Italia - 70 anni di esperienza"
                  className="h-8 w-auto"
                />
              </div>
              <div style={{
                background: 'white',
                borderRadius: '8px',
                padding: '6px 4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60px',
                textAlign: 'center',
                border: '2px solid #FFC000',
                boxShadow: '0 0 8px rgba(255, 192, 0, 0.3)',
              }}>
                <img 
                  src={garanzia30Anni}
                  alt="Murprotec Nord-Ovest Italia - 30 anni di garanzia"
                  className="h-12 w-auto"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Tablet/Desktop - Left side - Promo box */}
        <div className="hidden lg:block w-full lg:w-80 xl:w-96 flex-shrink-0" style={{
          background: 'linear-gradient(to bottom, rgba(38, 42, 94, 0.85) 0%, rgba(0, 0, 0, 0.85) 100%)',
          borderRadius: '12px',
          padding: '32px 24px',
        }}>
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 leading-tight">
            Approfitta dello<br /><span style={{ color: '#FFC000' }}>sconto del 15%</span> in caso<br />di conferma ordine in<br />prima visita
          </h3>
          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-2">
              <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-white font-semibold text-sm">Diagnosi in omaggio e senza impegno</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-white font-semibold text-sm">Costi chiari e dettagliati</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="bg-white rounded-full p-1 flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-white font-semibold text-sm">Agibilità della casa garantita durante lo svolgimento dei lavori</p>
            </div>
          </div>
          
          {/* Logos section */}
          <div className="grid grid-cols-3 gap-4">
            <div style={{
              background: 'white',
              borderRadius: '8px',
              padding: '12px 8px 12px 14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '85px',
              textAlign: 'center',
              border: '3px solid #FFC000',
              boxShadow: '0 0 12px rgba(255, 192, 0, 0.3)',
            }}>
              <img 
                src={logoEuropa}
                alt="Murprotec Nord-Ovest Italia - Logo Europa"
                className="h-16 w-auto"
              />
            </div>
            <div style={{
              background: 'white',
              borderRadius: '8px',
              padding: '12px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '90px',
              textAlign: 'center',
              border: '3px solid #FFC000',
              boxShadow: '0 0 12px rgba(255, 192, 0, 0.3)',
            }}>
              <img 
                src={anni70}
                alt="Murprotec Nord-Ovest Italia - 70 anni di esperienza"
                className="h-16 w-auto"
              />
            </div>
            <div style={{
              background: 'white',
              borderRadius: '8px',
              padding: '12px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '90px',
              textAlign: 'center',
              border: '3px solid #FFC000',
              boxShadow: '0 0 12px rgba(255, 192, 0, 0.3)',
            }}>
              <img 
                src={garanzia30Anni}
                alt="Murprotec Nord-Ovest Italia - 30 anni di garanzia"
                className="h-20 w-auto"
              />
            </div>
          </div>
        </div>
        
        <div className="flex justify-center lg:justify-end items-center w-full lg:w-auto order-2 lg:order-none flex-1 lg:flex-none">
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xs animate-slide-in-bottom" style={{ filter: 'drop-shadow(0 10px 20px rgba(255, 193, 7, 0.2))' }}>
            <div
              className="rounded-xl p-3 sm:p-4 md:p-4 lg:p-4 shadow-2xl"
              style={{
                background: 'linear-gradient(to bottom, #262A5E 0%, #000000 100%)'
              }}
            >
              <img 
                src={garanzia30Anni}
                alt="Murprotec Nord-Ovest Italia - 30 anni di garanzia"
                className="w-13h-auto md:w-20 mx-auto mb-1 -mt-4"
                loading="eager"
              />
              <p className="text-xs text-white/80 text-center mb-1">
                *Per gli interventi contro la risalita capillare
              </p>
              <h2 className="text-base md:text-sm lg:text-lg font-bold text-white mb-2 text-center">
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
                    href="https://www.murprotec.it/privacy-policy/" 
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
              <input type="hidden" name="citta" value={formData.citta} />
              <input type="hidden" name="comentarios" value="" />
              <Button 
                type="submit" 
                className="w-full font-bold text-sm md:text-xs lg:text-base py-3 md:py-2 lg:py-4 rounded-full border-none bg-accent text-accent-foreground hover:bg-accent/90"
              >
                RICHIEDI UNA DIAGNOSI TECNICA
              </Button>
              
              <div className="flex justify-center mt-6" style={{ marginTop: '1rem' }}>
                <img 
                  src={dal1954}
                  alt="Murprotec Nord-Ovest Italia - Dal 1954"
                  className="w-16 h-16 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-lg"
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
