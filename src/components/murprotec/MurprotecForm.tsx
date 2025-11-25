import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const MurprotecForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    email: "",
    telefono: "",
    zip: "",
    privacidad: false,
    valor_cid: "1",
    utm_source: "google",
    utm_medium: "cpc",
    utm_campaign: "utm_campaign",
    utm_campaignid: "utm_campaignid",
    utm_network: "utm_network",
    hidden: "Campo oculto",
    promo_activa: "BLACKWEEK25 0%IVA o 60Meses",
    murprotec_status: "pre-Lead",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.privacidad) {
      toast({
        title: "Error",
        description: "Debes aceptar las políticas de privacidad",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "¡Solicitud enviada!",
      description: "Te contactaremos pronto para tu diagnóstico gratuito",
    });
  };

  return (
    <form
      id="oQCoMEAy7QqeQy1cuGh8SqxPvk6DA3nR"
      className="widget widget-form formulario"
      data-orientation="vertical"
      data-version="2.1"
      onSubmit={handleSubmit}
      noValidate
    >
      <div id="xWxnrGTrxGD42rrnFt40Vsi86QzNHfct" className="widget widget-container clearfix">
        <label
          id="nED1yGr0dyquIktIFD7UolJzKQffwpUX"
          className="widget widget-text widget-regular-label widget-label"
          htmlFor="meNuXXxSymWXavh7BzRJh5CDXnHqUCOK"
        >
          Nombre
        </label>
        <input
          className="widget widget-input-text"
          id="meNuXXxSymWXavh7BzRJh5CDXnHqUCOK"
          type="text"
          placeholder="Nombre"
          name="nombre"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          required
        />
      </div>

      <div id="ECsxBDHI3X8kqFciVzXswQ8CyRlS5Gyx" className="widget widget-container clearfix">
        <label
          id="dZT567VWC9d03b6m3gUoq3IWXKsWTJis"
          className="widget widget-text widget-regular-label widget-label"
          htmlFor="LLxUWEKsBffRB8bbShe34x8pAC1NUXuD"
        >
          Apellidos
        </label>
        <input
          className="widget widget-input-text"
          id="LLxUWEKsBffRB8bbShe34x8pAC1NUXuD"
          type="text"
          placeholder="Apellidos"
          name="apellidos"
          value={formData.apellidos}
          onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
          required
        />
      </div>

      <div id="zluQ6ecH5Go3S9SLHQWuv4XUuphX03T1" className="widget widget-container clearfix">
        <label
          id="BLpf9B1PV8JTPLFW6QBD0dQ2D8xxN3Dz"
          className="widget widget-text widget-regular-label widget-label"
          htmlFor="yrbx4DnRIzfu7gBIz576QuX4eJWcJXfN"
        >
          Email
        </label>
        <input
          className="widget widget-input-text"
          id="yrbx4DnRIzfu7gBIz576QuX4eJWcJXfN"
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
      </div>

      <div id="UQ5ir9lRbSSvNZqsekxUhBRGLKf9Ne76" className="widget widget-container clearfix">
        <label
          id="Wb9p7k2iPyQaladI2rScdCn0s6sdu1rv"
          className="widget widget-text widget-regular-label widget-label"
          htmlFor="Jv42EouL6kETyHvQtGIMkpKZTT6EgnMf"
        >
          Teléfono
        </label>
        <input
          className="widget widget-input-text"
          id="Jv42EouL6kETyHvQtGIMkpKZTT6EgnMf"
          type="tel"
          placeholder="Teléfono"
          name="telefono"
          value={formData.telefono}
          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
          required
        />
      </div>

      <div id="AdP3WDoRkHOMd0Qs7KeZSphhpeyqFIGl" className="widget widget-container clearfix">
        <label
          id="C0D4mlXc778LWtLNK2mHd4cZs85KgVVT"
          className="widget widget-text widget-regular-label widget-label"
          htmlFor="AO8LoukEXL9ydk8hs7uu3qbcB1nh8LES"
        >
          CP
        </label>
        <input
          className="widget widget-input-text"
          id="AO8LoukEXL9ydk8hs7uu3qbcB1nh8LES"
          type="text"
          placeholder="Código postal"
          name="zip"
          value={formData.zip}
          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
          required
        />
      </div>

      <div id="nr5HeGZ7Gm4yPcDSine5993ISIy5Mbcf" className="widget widget-container clearfix">
        <input
          className="widget widget-input-checkbox"
          id="pBdCEvrIyIaLH6PH5yrTM1y8uzFdEOcT"
          type="checkbox"
          name="privacidad"
          checked={formData.privacidad}
          onChange={(e) => setFormData({ ...formData, privacidad: e.target.checked })}
          required
        />
        <label
          id="xV6wT1p7lkxfnBwJbyWT9fSZNsyx28ZO"
          className="widget widget-text widget-checkbox-label widget-label"
          htmlFor="pBdCEvrIyIaLH6PH5yrTM1y8uzFdEOcT"
        >
          <span>
            <span>
              He leído y acepto las{" "}
              <u>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.murprotec.es/textos-legales/?_gl=1*1eb0jpv*_gcl_au*MTMzNjAwNzE0OC4xNzQxODY0NzA3"
                >
                  políticas de privacidad
                </a>
              </u>
            </span>
          </span>
        </label>
      </div>

      {/* Hidden fields */}
      <input type="hidden" name="valor_cid" value={formData.valor_cid} />
      <input type="hidden" name="utm_source" value={formData.utm_source} />
      <input type="hidden" name="utm_medium" value={formData.utm_medium} />
      <input type="hidden" name="utm_campaign" value={formData.utm_campaign} />
      <input type="hidden" name="utm_campaignid" value={formData.utm_campaignid} />
      <input type="hidden" name="hidden" value={formData.hidden} />
      <input type="hidden" name="utm_network" value={formData.utm_network} />
      <input type="hidden" name="promo_activa" value={formData.promo_activa} />
      <input type="hidden" name="murprotec_status" value={formData.murprotec_status} />

      <div id="CPOnKcnaBdNkcH5sZrHeQDotTRzJ2Ion" className="widget widget-container input-button-container clearfix">
        <button
          className="widget widget-input-button"
          type="submit"
          id="GOGfQmMKcwxQzl6K5h5KuhToud9QCNIB"
          data-origin-label="SOLICITAR DIAGNÓSTICO GRATUITO"
        >
          <div className="widget-overlay"></div>
          SOLICITAR DIAGNÓSTICO GRATUITO
        </button>
      </div>
    </form>
  );
};
