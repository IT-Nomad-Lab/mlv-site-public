// Footer link columns as drawn in the Inicio frame (Pie de web, 2078:482).
// The design shows no link targets; they come from the example site
// (mlv-andres.vercel.app). "Donativos" is not in the design, it is on the live site.
export type FooterItem = string | { label: string; href: string; external?: boolean };
export type FooterColumn = { title: string; href: string; external?: boolean; items: FooterItem[] };
const MEMBERS = "https://miembros.movimientolibertario.org/";

export const columns: FooterColumn[] = [
  {
    title: "Organización",
    href: "/organizacion",
    items: [
      { label: "Estructura", href: "/organizacion" },
      { label: "Coordinación", href: "/organizacion#org-block-coordinacion" },
      { label: "Junta Directiva", href: "/organizacion#org-block-junta" },
      { label: "Comisión", href: "/organizacion#org-block-comision" },
      { label: "Representantes", href: "/organizacion#org-block-representantes" },
    ],
  },
  {
    title: "EQUIPO",
    href: "/organizacion",
    items: [
      { label: "Sala Situacional", href: "/organizacion" },
      { label: "Venezuela Help", href: "/organizacion" },
    ],
  },
  {
    title: "RECURSOS",
    href: "/documentos",
    items: [
      { label: "Estatutos", href: "/documentos#recursos-doc-estatutos" },
      { label: "Liderazgo", href: "/documentos#recursos-doc-liderazgo" },
      { label: "Informes", href: "/documentos#recursos-doc-informes" },
      { label: "Electoral", href: "/documentos#recursos-doc-electoral" },
      { label: "Membresía", href: "/documentos#recursos-doc-membresia" },
      { label: "Valores", href: "/documentos#recursos-doc-valores" },
      { label: "Estructura", href: "/documentos#recursos-doc-estructura" },
    ],
  },
  {
    title: "BLOG",
    href: "/blog",
    items: [
      { label: "Opinión", href: "/blog#opinion" },
      { label: "Comunicados", href: "/blog#comunicados" },
    ],
  },
  {
    title: "AFILIACIÓN",
    href: MEMBERS,
    external: true,
    items: [
      { label: "Donativos", href: "/donativos" },
      { label: "Registro", href: MEMBERS, external: true },
    ],
  },
];

// The Facebook, LinkedIn and Telegram icons are one SVG drawn in Figma; the page
// places a link over each circle. Targets from the example site.
export const social = [
  { label: "Facebook", href: "https://www.facebook.com/MLVNacional/" },
  { label: "LinkedIn", href: "https://ve.linkedin.com/company/movimientolibertariovzla" },
  { label: "Telegram", href: "https://t.me/MovLibVzla" },
];

export const footer = {
  shareText: "comparte la libertad:",
  xAriaLabel: "X (Twitter)",
  logoAlt: "Movimiento Libertario de Venezuela",
  // PLACEHOLDER: "política de privacidad" page (text and URL); the footer shows it as plain text because no page exists, also not on the live site.
  privacy: "política de privacidad",
  legal: "© 2026 movimiento libertario de venezuela. todos los derechos reservados",
};
