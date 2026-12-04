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
    imagen: '#F8EDE3',
    ocasion: 'Formal',
  },
  {
    id: 2,
    nombre: 'Pantalón palazzo lila',
    categoria: 'bottoms',
    color: 'Lila pastel',
    imagen: '#E8D5F2',
    ocasion: 'Casual elegante',
  },
  {
    id: 3,
    nombre: 'Vestido midi rosa empolvado',
    categoria: 'vestidos',
    color: 'Rosa empolvado',
    imagen: '#FBD5E0',
    ocasion: 'Cóctel',
  },
  {
    id: 4,
    nombre: 'Zapatillas destalonadas doradas',
    categoria: 'zapatos',
    color: 'Champán dorado',
    imagen: '#EAD7B7',
    ocasion: 'Formal',
  },
  {
    id: 5,
    nombre: 'Bolso estructurado pétalo',
    categoria: 'accesorios',
    color: 'Rosa medio',
    imagen: '#F4A6BD',
    ocasion: 'Diario',
  },
  {
    id: 6,
    nombre: 'Falda plisada crema',
    categoria: 'bottoms',
    color: 'Crema',
    imagen: '#F5E6D3',
    ocasion: 'Oficina',
  },
];

export default prendas;
