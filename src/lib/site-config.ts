export const SITE_NAME = "LunarNest";
export const SITE_URL = "https://lunarnest-calculator.example.com";

export const PRIMARY_NAV = [
  { label: "Calculator", href: "/" },
  { label: "Gender Chart", href: "/chinese-gender-chart" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Lunar Age", href: "/lunar-age-calculator" },
  { label: "Accuracy", href: "/accuracy-and-limitations" },
  { label: "FAQ", href: "/faq" },
] as const;

export const FOOTER_GROUPS = [
  {
    title: "Calculators & Tools",
    links: [
      { label: "Chinese Gender Calculator", href: "/" },
      { label: "18–45 Prediction Chart", href: "/chinese-gender-chart" },
      { label: "Chinese Lunar Age Calculator", href: "/lunar-age-calculator" },
    ],
  },
  {
    title: "Methodology & Guides",
    links: [
      { label: "How Chinese Gender Prediction Works", href: "/how-it-works" },
      { label: "Chinese Lunar Calendar Explained", href: "/chinese-lunar-calendar" },
      { label: "Accuracy & Limitations", href: "/accuracy-and-limitations" },
      { label: "Frequently Asked Questions", href: "/faq" },
    ],
  },
  {
    title: "Transparency",
    links: [
      { label: "About LunarNest", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Disclaimer", href: "/terms-and-disclaimer" },
    ],
  },
] as const;
