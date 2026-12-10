
export const siteConfig = {
  whatsappNumber: "573234419139",

  whatsappMessage:
    "Hola, estoy interesado(a) en conocer más sobre Lumit Clases y solicitar una clase de prueba.",
};

export function getWhatsAppUrl() {
  if (!siteConfig.whatsappNumber) return null;

  const message = encodeURIComponent(siteConfig.whatsappMessage);

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}
