// The design repeats one placeholder article in all four cards.
// PLACEHOLDER: real articles for the four Blog cards (author, excerpt, link to each article); the MLV team must supply them, today all four repeat the single article drawn in Figma.
const placeholderArticle = {
  author: "Movimiento Libertario",
  body: "Es un equipo de voluntarios tanto internos como externos que se creo para crear un espacio donde se puede conseguir asistencia médica, psicológica y legal en Venezuela.",
};

export const blog = {
  title: "Blog | Movimiento Libertario de Venezuela",
  description: "Opinión, análisis y comunicados del Movimiento Libertario de Venezuela.",
  heading: "Blog",
  featured: {
    title: "ARTICULO DESTACADO",
    // PLACEHOLDER: real featured-article excerpt and its link; the MLV team must supply them (the card links to /articulo for now).
    paragraphs: [
      "Es un equipo de voluntarios tanto internos como externos que se creo para crear un espacio donde se puede conseguir asistencia médica, psicológica y legal en Venezuela.",
      "Asistiendo a cientos de personas mediante organizaciones de voluntarios asociadas y que tiene el objetivo de crear un apoyo real, sin importar posiciones políticas a los venezolanos.",
    ],
    photoAlt: "Venezuela después del 28 de julio",
  },
  authorPrefix: "Autor: ",
  rows: [
    {
      id: "opinion",
      label: "OPINIÓN Y analisis",
      articles: [placeholderArticle, placeholderArticle],
    },
    {
      id: "comunicados",
      label: "COMUNICADOS Y ORGANIZACIÓN",
      articles: [placeholderArticle, placeholderArticle],
    },
  ],
};
