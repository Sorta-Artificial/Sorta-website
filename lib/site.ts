// Central place for contact details and social handles.
// TODO: Replace every placeholder below with Sorta's real details before launch.

export const contact = {
  email: "sortartificial@gmail.com",
  phone: "+254113198044",
  phoneHref: "tel:+254113198044",
  location: "Mombasa, Kenya",
};

export type SocialNetwork =
  | "linkedin"
  | "x"
  | "instagram"
  | "facebook"
  | "youtube"
  | "tiktok";

export const socials: { network: SocialNetwork; label: string; handle: string; href: string }[] = [
  { network: "linkedin", label: "LinkedIn", handle: "Sorta", href: "https://www.linkedin.com/company/your-sorta-page" },
  { network: "x", label: "X (Twitter)", handle: "@sorta", href: "https://x.com/your-sorta-handle" },
  { network: "instagram", label: "Instagram", handle: "@sorta", href: "https://www.instagram.com/your-sorta-handle" },
  { network: "facebook", label: "Facebook", handle: "Sorta", href: "https://www.facebook.com/your-sorta-page" },
  { network: "youtube", label: "YouTube", handle: "@sorta", href: "https://www.youtube.com/@your-sorta-handle" },
  { network: "tiktok", label: "TikTok", handle: "@sorta", href: "https://www.tiktok.com/@your-sorta-handle" },
];

export const navLinks = [
  { href: "#problem", label: "The problem" },
  { href: "#on-the-ground", label: "On the ground" },
  { href: "#solution", label: "Solution" },
  { href: "#value", label: "Value" },
  { href: "#market", label: "Market" },
  { href: "#contact", label: "Contact" },
];
