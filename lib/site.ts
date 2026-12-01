// Linkurile de contact folosite in tot site-ul. Le schimbi doar aici.
// Comenzile se iau deocamdata doar pe Instagram si TikTok.
export const INSTAGRAM = "https://www.instagram.com/offhour.ro/";
export const INSTAGRAM_DM = "https://ig.me/m/offhour.ro";
export const TIKTOK = "https://www.tiktok.com/@offhour.ro";
export const HANDLE = "@offhour.ro";
export const CITY = "Pitești";

// Lasa gol pana ai o adresa pe domeniul tau (ex. "contact@offhour.ro").
// Cat e gol, nu apare nicaieri pe site.
export const EMAIL = "";

// Meniul site-ului. "/#..." = sectiune de pe prima pagina, "/..." = pagina separata.
export const NAV_LEFT = [
  { href: "/#colectie", label: "Colectie" },
  { href: "/despre", label: "Despre noi" },
  { href: "/contact", label: "Contact" },
];
export const NAV_RIGHT = [
  { href: "/#atelier", label: "Original vs. custom" },
  { href: "/#faq", label: "Întrebări" },
];
export const NAV = [...NAV_LEFT, ...NAV_RIGHT];