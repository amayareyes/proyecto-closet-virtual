/**
 * Datos iniciales de ejemplo para el catálogo de Closet Virtual.
 * Cada prenda respeta la estructura exacta:
 * { id, nombre, categoria, color, imagen, ocasion }
 *
 * Categorías permitidas: "tops", "bottoms", "vestidos", "zapatos", "accesorios"
 */

export const CATEGORIAS_PERMITIDAS = [
  'tops',
  'bottoms',
  'vestidos',
  'zapatos',
  'accesorios',
];

const prendas = [
  {
    id: 1,
    nombre: 'Blusa de satén marfil',
    categoria: 'tops',
    color: 'Marfil',
    imagen: '/img/blusa-satin.jpg',
    ocasion: 'Formal',
  },
  {
    id: 2,
    nombre: 'Suéter tejido rosa suave',
    categoria: 'tops',
    color: 'Rosa pastel',
    imagen: '/img/sueter-rosa.jpg',
    ocasion: 'Diario',
  },
  {
    id: 3,
    nombre: 'Camisa de lino blanco',
    categoria: 'tops',
    color: 'Blanco',
    imagen: '/img/camisa-lino.jpg',
    ocasion: 'Oficina',
  },
  {
    id: 4,
    nombre: 'Falda plisada crema',
    categoria: 'bottoms',
    color: 'Crema',
    imagen: '/img/falda-plisada.jpg',
    ocasion: 'Oficina',
  },
  {
    id: 5,
    nombre: 'Jeans de tiro alto claro',
    categoria: 'bottoms',
    color: 'Azul claro',
    imagen: '/img/jeans-claro.jpg',
    ocasion: 'Diario',
  },
  {
    id: 6,
    nombre: 'Pantalón palazzo lila',
    categoria: 'bottoms',
    color: 'Lila pastel',
    imagen: '/img/pantalon-palazzo.jpg',
    ocasion: 'Casual elegante',
  },
  {
    id: 7,
    nombre: 'Vestido midi rosa empolvado',
    categoria: 'vestidos',
    color: 'Rosa empolvado',
    imagen: '/img/vestido-midi.jpg',
    ocasion: 'Cóctel',
  },
  {
    id: 8,
    nombre: 'Vestido floral de primavera',
    categoria: 'vestidos',
    color: 'Rosa y crema',
    imagen: '/img/vestido-floral.jpg',
    ocasion: 'Casual elegante',
  },
  {
    id: 9,
    nombre: 'Mary Janes rosa pálido',
    categoria: 'zapatos',
    color: 'Rosa pálido',
    imagen: '/img/mary-janes.jpg',
    ocasion: 'Diario',
  },
  {
    id: 10,
    nombre: 'Sandalias nude de tiras',
    categoria: 'zapatos',
    color: 'Nude',
    imagen: '/img/sandalias-nude.jpg',
    ocasion: 'Cóctel',
  },
  {
    id: 11,
    nombre: 'Bolso estructurado pétalo',
    categoria: 'accesorios',
    color: 'Rosa medio',
    imagen: '/img/bolso-petalo.jpg',
    ocasion: 'Diario',
  },
  {
    id: 12,
    nombre: 'Collar de perlas delicado',
    categoria: 'accesorios',
    color: 'Perla',
    imagen: '/img/collar-perlas.jpg',
    ocasion: 'Formal',
  },
];

export default prendas;