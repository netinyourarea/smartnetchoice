export const COMPANY = {
  name: "SmartNet Choice",
  domain: "smartnetchoice.com",
  url: "https://smartnetchoice.com",
  legalName: "SmartNet Choice",
  email: "info@smartnetchoice.com",
  phone: "(844) 398-1584",
  phoneHref: "tel:8443981584",
  hours: "Specialists available",
};

export const NAVIGATION = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Internet", to: "/internet" },
  { label: "Cable TV", to: "/cable-tv" },
  { label: "Contact", to: "/contact" },
] as const;

export const INTRO_DISCLAIMER = `${COMPANY.name} is an independent third-party service assistance provider. We are not affiliated with, authorized by, or endorsed by any internet, cable, or telecom service provider.`;

export const FULL_DISCLAIMER = `${COMPANY.name} is an independent third-party service assistance provider offering technical assistance. We are not affiliated with, authorized by, or endorsed by any internet, broadband, or cable TV service provider. Brand names, if mentioned, are used strictly for informational purposes only.`;
