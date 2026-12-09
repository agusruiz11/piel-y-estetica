// Reseñas reales de Google, copiadas textuales de las capturas en Drive
// (Reseñas Google / Capturas de pantalla). No editar el texto.
// Se muestra nombre + inicial del apellido.

export type Resena = {
  nombre: string;
  texto: string;
  tratamientos?: string[]; // slugs de tratamiento donde también se muestra
  home?: boolean;
};

export const urlResenasGoogle = "https://maps.app.goo.gl/8yyX8SzeTs9szd9CA";

export const resenas: Resena[] = [
  {
    nombre: "Monica E.",
    texto:
      "Agradezco al equipo y a la Dra Laura Mijelshon por su contención y excelente profesionalidad. Hace años que me atiendo y lo recomiendo sin dudarlo!",
    home: true,
  },
  {
    nombre: "Silvia G.",
    texto:
      "Excelente la mano de la doctora mihelson, y todo su personal. Hace muchos años me atiendo con ella, colocando ácido hialuronico, me encanta porque prioriza lo natural, nunca de más, super recomendable.",
    home: true,
    tratamientos: ["rellenos-y-volumen"],
  },
  {
    nombre: "Yesica S.",
    texto:
      "Hoy realice mi primer sesión de laser CO2, las chicas de la recepción muy amables y la Dra. Me explicó todo el procedimiento. Post tratamiento.",
    home: true,
    tratamientos: ["laser-co2"],
  },
  {
    nombre: "Silvina S.",
    texto:
      "Hace años que me atiendo con la Dra Mijelshon. No confío en nadie mas! Además es muy cálida y atenta",
    home: true,
  },
  {
    nombre: "Virginia M.",
    texto:
      "Excelente atención, la Dra es muy profesional, muy amable y clara. Super recomendable!",
    home: true,
  },
  {
    nombre: "Rocío C.",
    texto:
      "Comencé el tratamiento de luz pulsada para la rosácea y fue espectacular el trato de la Dra. Mijelshon y todo su equipo. Gran labor!",
    home: true,
    tratamientos: ["luz-pulsada"],
  },
  {
    nombre: "Miriam V.",
    texto:
      "Excelente la atención de la Doctora Laura. También muy amables las chicas de la recepción.",
  },
  {
    nombre: "Tamara C.",
    texto:
      "Las doctoras son todas muy buenas y amables y las recepcionistas también. Además, se nota que saben realmente lo que hacen y son muy comprensivas con todo. Las cremas y productos que tienen de producción propia son muy buenos y los tratamientos muy acertados. Ya es mi tercera cirugía láser CO2 y estoy muy contenta con los resultados. Las super recomiendo. ✨",
    tratamientos: ["laser-co2"],
  },
  {
    nombre: "Pauline D.",
    texto:
      "Me hice un tratamiento de hidratación y un tratamiento IPL para las manchas solares. La comunicación fue fluida y los tratamientos muy profesionales. Gracias.",
    tratamientos: ["luz-pulsada"],
  },
];

export const resenasHome = resenas.filter((r) => r.home);
export const resenasDe = (slug: string) =>
  resenas.filter((r) => r.tratamientos?.includes(slug));
