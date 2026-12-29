// Contact details for the public site. The design did not include them, so fill these in before publishing.
export const STUDIO = {
  whatsappNumber: "", // international format, digits only, e.g. 2348012345678
  instagramUrl: "https://www.instagram.com/",
  tiktokUrl: "https://www.tiktok.com/@deshorlar64",
  email: "",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
