import type { Motorcycle } from '@/lib/types';

export const motorcyclesSeedData: Omit<Motorcycle, 'id'>[] = [
  {
    make: 'Ducati',
    model: 'Panigale V4',
    year: 2023,
    engine_size: 1103,
    type: 'Deportiva',
    specs: {
      power_hp: 215.5,
      torque_nm: 123.6,
      weight_kg: 198.5,
      seat_height_mm: 850,
    },
    image_ids: ['panigale1', 'panigale2', 'panigale3'],
    description:
      'La Panigale V4 representa la máxima expresión de las motos deportivas de Ducati, una síntesis de tecnología, estilo y prestaciones. Es la moto más cercana a una MotoGP que un aficionado puede conducir.',
  },
  {
    make: 'Harley-Davidson',
    model: 'Fat Boy 114',
    year: 2023,
    engine_size: 1868,
    type: 'Cruiser',
    specs: {
      power_hp: 94,
      torque_nm: 155,
      weight_kg: 317,
      seat_height_mm: 675,
    },
    image_ids: ['fatboy1', 'fatboy2', 'fatboy3'],
    description:
      'La Fat Boy 114 es un icono del custom con un acabado en cromo satinado y una imponente presencia. Su motor Milwaukee-Eight 114 ofrece un par motor que sentirás en cada golpe de gas.',
  },
  {
    make: 'BMW',
    model: 'R 1250 GS Adventure',
    year: 2023,
    engine_size: 1254,
    type: 'Aventura',
    specs: {
      power_hp: 136,
      torque_nm: 143,
      weight_kg: 268,
      seat_height_mm: 890,
    },
    image_ids: ['gs1', 'gs2', 'gs3'],
    description:
      'La reina de las maxitrail de aventura. Con su motor bóxer y la tecnología ShiftCam, la R 1250 GS Adventure está preparada para conquistar cualquier terreno, desde el asfalto hasta los caminos más remotos del mundo.',
  },
  {
    make: 'Kawasaki',
    model: 'Z900',
    year: 2023,
    engine_size: 948,
    type: 'Naked',
    specs: {
      power_hp: 125,
      torque_nm: 98.6,
      weight_kg: 212,
      seat_height_mm: 820,
    },
    image_ids: ['z900_1', 'z900_2', 'z900_3'],
    description:
      'La Kawasaki Z900 sigue la filosofía "Sugomi" de la marca, con un diseño agresivo y un rendimiento emocionante. Es una naked que combina potencia, agilidad y tecnología avanzada para una experiencia de conducción pura.',
  },
  {
    make: 'Honda',
    model: 'Gold Wing Tour',
    year: 2023,
    engine_size: 1833,
    type: 'Turismo',
    specs: {
      power_hp: 125,
      torque_nm: 170,
      weight_kg: 385,
      seat_height_mm: 745,
    },
    image_ids: ['goldwing1', 'goldwing2', 'goldwing3'],
    description:
      'La Honda Gold Wing Tour es el referente en lujo y confort para viajes largos. Equipada con un motor de seis cilindros, transmisión DCT opcional y un completo sistema de infoentretenimiento, cada viaje es una experiencia de primera clase.',
  },
  {
    make: 'Yamaha',
    model: 'MT-07',
    year: 2023,
    engine_size: 689,
    type: 'Naked',
    specs: {
      power_hp: 73.4,
      torque_nm: 67,
      weight_kg: 184,
      seat_height_mm: 805,
    },
    image_ids: ['mt07_1', 'mt07_2', 'mt07_3'],
    description:
      'La MT-07 es una de las naked más populares gracias a su motor CP2 lleno de par y su chasis ágil. Es una moto divertida, accesible y con el ADN "Dark Side of Japan" de Yamaha.',
  },
  {
    make: 'Suzuki',
    model: 'Hayabusa',
    year: 2023,
    engine_size: 1340,
    type: 'Deportiva',
    specs: {
      power_hp: 190,
      torque_nm: 150,
      weight_kg: 264,
      seat_height_mm: 800,
    },
    image_ids: ['hayabusa1', 'hayabusa2', 'hayabusa3'],
    description:
      'El "Halcón Peregrino" es una leyenda de la velocidad y la potencia. La última generación de la Hayabusa combina su icónica silueta aerodinámica con la más avanzada electrónica para ofrecer un rendimiento estratosférico con mayor control.',
  },
implements seedDatabase function
  {
    make: 'KTM',
    model: '1290 Super Duke R Evo',
    year: 2023,
    engine_size: 1301,
    type: 'Naked',
    specs: {
      power_hp: 180,
      torque_nm: 140,
      weight_kg: 200,
      seat_height_mm: 835,
    },
    image_ids: ['superduke1', 'superduke2', 'superduke3'],
    description:
      'Conocida como "The Beast", la 1290 Super Duke R Evo es la hypernaked definitiva. Su potente motor V-twin y su chasis ultra-reactivo se complementan con suspensiones semiactivas para dominar tanto la carretera como el circuito.',
  },
  {
    make: 'Triumph',
    model: 'Bonneville T120',
    year: 2023,
    engine_size: 1200,
    type: 'Cruiser',
    specs: {
      power_hp: 80,
      torque_nm: 105,
      weight_kg: 236,
      seat_height_mm: 790,
    },
    image_ids: ['bonneville1', 'bonneville2', 'bonneville3'],
    description:
      'La Bonneville T120 es un icono británico atemporal. Combina el estilo clásico de los años 50 con la tecnología y el rendimiento modernos. Su motor bicilíndrico ofrece un par generoso y una conducción relajada y con carácter.',
  },
  {
    make: 'Aprilia',
    model: 'RSV4 Factory',
    year: 2023,
    engine_size: 1099,
    type: 'Deportiva',
    specs: {
      power_hp: 217,
      torque_nm: 125,
      weight_kg: 202,
      seat_height_mm: 845,
    },
    image_ids: ['rsv4_1', 'rsv4_2', 'rsv4_3'],
    description:
      'La RSV4 Factory es una superbike nacida de la experiencia de Aprilia en competición. Su chasis excepcional y su motor V4 de altas prestaciones la convierten en una de las motos más eficaces en circuito, directamente de serie.',
  },
];
