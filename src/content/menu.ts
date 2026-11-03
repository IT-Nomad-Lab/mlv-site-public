export const toggleAriaLabelOpen = "Abrir menú";
export const toggleAriaLabelClose = "Cerrar menú";

export const menu = {
  logoAriaLabel: "Movimiento Libertario de Venezuela",
  toggleAriaLabelOpen,
  toggleAriaLabelClose,
  navAriaLabel: "Principal",
  items: [
    { key: "organizacion", label: "ORGANIZACIÓN", href: "/organizacion" },
    { key: "colabora", label: "COLABORA", href: "/donativos" },
    { key: "documentos", label: "DOCUMENTOS", href: "/documentos" },
    { key: "blog", label: "BLOG", href: "/blog" },
    { key: "afiliacion", label: "AFILIACIÓN", href: "https://miembros.movimientolibertario.org/", external: true },
  ],
} as const;
