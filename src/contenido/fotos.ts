// Foto de cada tratamiento. Las primeras son reales del centro; las de stock (Unsplash, licencia libre)
// están al final y se pueden reemplazar por fotos propias. Tratamiento sin foto: la página se muestra sin imagen.
export const fotosTratamiento: Record<string, { src: string; alt: string; pos?: string }> = {
  "toxina-botulinica": {
    src: "/fotos/marcacion-frente.jpg",
    alt: "La Dra. Mijelshon marca los puntos de aplicación en la frente de una paciente",
  },
  "rellenos-y-volumen": {
    src: "/fotos/evaluacion-rostro.jpg",
    alt: "Una médica del equipo evalúa el rostro de una paciente antes del tratamiento",
  },
  "armonizacion-facial": {
    src: "/fotos/evaluacion-rostro.jpg",
    alt: "Una médica del equipo evalúa el rostro de una paciente antes del tratamiento",
  },
  bioestimulacion: {
    src: "/fotos/rostro-marcado.jpg",
    alt: "Rostro de una paciente con las zonas de tratamiento marcadas",
  },
  "hilos-tensores": {
    src: "/fotos/rostro-marcado.jpg",
    alt: "Rostro de una paciente con las zonas de tratamiento marcadas",
  },
  "luz-pulsada": {
    src: "/fotos/luz-pulsada.jpg",
    alt: "Sesión de luz pulsada Harmony en el rostro, con protección ocular",
  },
  "higiene-facial": {
    src: "/fotos/higiene-facial.jpg",
    alt: "Limpieza del rostro durante una higiene facial en el centro",
  },
  "peeling-y-microdermoabrasion": {
    src: "/fotos/higiene-facial.jpg",
    alt: "Limpieza del rostro antes de un tratamiento en el centro",
  },
  // Stock (Unsplash): reemplazar por fotos del centro cuando las haya
  skinbooster: {
    src: "/fotos/serum-gotero.jpg",
    alt: "Manos sosteniendo un frasco gotero de sérum",
  },
  "mesoterapia-facial": {
    src: "/fotos/serum-y-crema.jpg",
    alt: "Frascos de sérum y crema sobre una mesa blanca",
  },
  biorremodelacion: {
    src: "/fotos/aplicacion-gotero.jpg",
    alt: "Manos con guantes aplicando unas gotas de un producto sobre la piel",
  },
  "laser-co2": {
    src: "/fotos/crema-manos.jpg",
    alt: "Manos aplicando crema para el cuidado de la piel",
  },
  fraxface: {
    src: "/fotos/gel-cuidado.jpg",
    alt: "Manos sosteniendo un pote de gel para el cuidado de la piel",
  },
  criocirugia: {
    src: "/fotos/gel-frio.jpg",
    alt: "Pomo de crema sobre una superficie con gotas de agua",
  },
  enzimas: {
    src: "/fotos/crema-rosa.jpg",
    alt: "Mano con crema sobre un fondo rosa",
  },
  "radiofrecuencia-corporal": {
    src: "/fotos/tratamiento-corporal.jpg",
    alt: "Tratamiento manual en la espalda de una paciente",
  },
  "modelado-corporal": {
    src: "/fotos/piel-corporal.jpg",
    alt: "Primer plano de la piel del hombro y la espalda",
  },
  rinomodelacion: {
    src: "/fotos/rostro-tratamiento.jpg",
    alt: "Paciente recostada mientras una profesional con guantes trabaja sobre su rostro",
    pos: "45% center",
  },
  "plasma-rico-en-plaquetas": {
    src: "/fotos/equipo-aplicacion.jpg",
    alt: "Profesional con guantes aplicando un tratamiento en el rostro de una paciente",
    pos: "60% center",
  },
  "mesoterapia-capilar": {
    src: "/fotos/cabello-lupa.jpg",
    alt: "Mujer revisando las puntas de su pelo con una lupa",
    pos: "60% center",
  },
};

// Foto del encabezado de cada página "por problema". Todas de stock (Unsplash, licencia libre),
// salvo las que reusan fotos de tratamientos. Problema sin foto: el encabezado se muestra sin imagen.
type FotoHero = { src: string; alt: string; ancho: number; alto: number; ancha?: boolean; pos?: string };
export const fotosProblema: Record<string, FotoHero> = {
  arrugas: { src: "/fotos/p-arrugas.jpg", alt: "Primer plano del ojo y la piel de una mujer adulta", ancho: 900, alto: 1600, pos: "50% 30%" },
  surcos: { src: "/fotos/p-surcos.jpg", alt: "Mujer adulta sonriendo", ancho: 900, alto: 1600, pos: "50% 25%" },
  "flacidez-facial": { src: "/fotos/p-flacidez.jpg", alt: "Mujer adulta con la mano apoyada en el mentón", ancho: 900, alto: 1600, pos: "50% 30%" },
  "perdida-volumen": { src: "/fotos/p-volumen.jpg", alt: "Mujer de pelo canoso sonriendo", ancho: 900, alto: 600, ancha: true, pos: "70% 30%" },
  manchas: { src: "/fotos/p-manchas.jpg", alt: "Primer plano de la piel del rostro con pecas", ancho: 900, alto: 598, ancha: true },
  "acne-y-cicatrices": { src: "/fotos/p-acne.jpg", alt: "Mujer aplicándose crema en la mejilla", ancho: 900, alto: 1350 },
  rosacea: { src: "/fotos/p-rosacea.jpg", alt: "Mujer de perfil con la mano cerca del rostro", ancho: 900, alto: 1475 },
  "recuperacion-capilar": { src: "/fotos/cabello-lupa.jpg", alt: "Mujer revisando las puntas de su pelo con una lupa", ancho: 1000, alto: 667, ancha: true },
  "adiposidad-localizada": { src: "/fotos/tratamiento-corporal.jpg", alt: "Tratamiento manual en la espalda de una paciente", ancho: 1000, alto: 1500 },
  celulitis: { src: "/fotos/p-celulitis.jpg", alt: "Mujer aplicándose crema en la pierna", ancho: 900, alto: 584, ancha: true },
  estrias: { src: "/fotos/crema-rosa.jpg", alt: "Mano con crema sobre un fondo rosa", ancho: 1000, alto: 1500 },
  "flacidez-corporal": { src: "/fotos/piel-corporal.jpg", alt: "Primer plano de la piel del hombro y la espalda", ancho: 1000, alto: 1500 },
};
