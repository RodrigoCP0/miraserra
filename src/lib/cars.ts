export type Fuel = 'Gasolina' | 'Gasóleo' | 'Híbrido' | 'Elétrico'

export type Car = {
  id: string
  brand: 'BMW' | 'Volkswagen' | 'Audi'
  model: string
  version: string
  color: string
  year: number
  month: string
  km: number
  price: number
  fuel: Fuel
  hp: number
  torque: number
  accel: number
  top: number
  engine: string
  transmission: string
  drive: string
  doors: number
  seats: number
  consumption: number
  owners: number
  warranty: number
  images: { name: string; label: string; alt: string }[]
  tagline: string
  description: string
  equipment: string[]
  added: number
}

const shots = (prefix: string, car: string, extra: { interior?: boolean } = {}) => {
  const list = [
    { name: `${prefix}-front`, label: 'Frente', alt: `${car} visto de frente, em estrada de serra` },
    { name: `${prefix}-rear`, label: 'Traseira', alt: `${car} visto de trás, a três quartos` },
    { name: `${prefix}-light`, label: 'Farol', alt: `Pormenor do farol do ${car}` },
  ]
  if (extra.interior) list.push({ name: `${prefix}-interior`, label: 'Interior', alt: `Volante e painel de instrumentos do ${car}` })
  return list
}

export const cars: Car[] = [
  {
    id: 'bmw-m4-competition-austin-yellow',
    brand: 'BMW',
    model: 'M4 Competition',
    version: 'Coupé F82 · DCT',
    color: 'Austin Yellow',
    year: 2018,
    month: 'Mar',
    km: 38500,
    price: 62900,
    fuel: 'Gasolina',
    hp: 450,
    torque: 550,
    accel: 4.0,
    top: 280,
    engine: '3.0 L seis cilindros biturbo',
    transmission: 'Automática DCT 7 vel.',
    drive: 'Traseira',
    doors: 2,
    seats: 4,
    consumption: 8.8,
    owners: 1,
    warranty: 18,
    images: shots('m4y', 'BMW M4 Competition Austin Yellow', { interior: true }),
    tagline: 'A cor que não pede licença.',
    description:
      'Um único dono, revisões na marca e o pacote Competition que lhe dá mais 19 cv e outra atitude. O Austin Yellow é raro em Portugal. Este está impecável.',
    equipment: ['Pacote Competition', 'M Driver’s Package', 'Escape M Performance', 'Bancos M em pele Merino', 'Head-Up Display', 'Harman Kardon', 'Teto em carbono', 'Jantes forjadas 20"'],
    added: 9,
  },
  {
    id: 'bmw-m4-competition-g82-preto',
    brand: 'BMW',
    model: 'M4 Competition',
    version: 'Coupé G82 · Steptronic',
    color: 'Black Sapphire',
    year: 2021,
    month: 'Jun',
    km: 24800,
    price: 89900,
    fuel: 'Gasolina',
    hp: 510,
    torque: 650,
    accel: 3.9,
    top: 290,
    engine: '3.0 L seis cilindros biturbo S58',
    transmission: 'Automática M Steptronic 8 vel.',
    drive: 'Traseira',
    doors: 2,
    seats: 4,
    consumption: 10.2,
    owners: 1,
    warranty: 24,
    images: shots('m4c', 'BMW M4 Competition preto'),
    tagline: 'Silêncio escuro. Até carregares.',
    description:
      'A geração G82 no seu estado mais puro: 510 cv, chassis afinado e faróis Laser. Ainda com garantia de fábrica e histórico completo na BMW.',
    equipment: ['Faróis BMW Laserlight', 'Bancos M Carbon', 'M Driver’s Package', 'Live Cockpit Professional', 'Harman Kardon', 'Câmara 360°', 'Jantes M 19"/20"', 'Pinças M azuis'],
    added: 10,
  },
  {
    id: 'bmw-m4-yas-marina',
    brand: 'BMW',
    model: 'M4',
    version: 'Coupé F82 · DCT',
    color: 'Yas Marina Blue',
    year: 2017,
    month: 'Set',
    km: 54200,
    price: 54900,
    fuel: 'Gasolina',
    hp: 431,
    torque: 550,
    accel: 4.1,
    top: 250,
    engine: '3.0 L seis cilindros biturbo',
    transmission: 'Automática DCT 7 vel.',
    drive: 'Traseira',
    doors: 2,
    seats: 4,
    consumption: 8.8,
    owners: 2,
    warranty: 18,
    images: shots('m4b', 'BMW M4 Yas Marina Blue'),
    tagline: 'Azul de pista, uso de todos os dias.',
    description:
      'A cor de lançamento do M4, num exemplar bem cuidado e sem modificações. Pneus novos, travões revistos e pronto para a próxima estrada.',
    equipment: ['Teto em carbono', 'Bancos M desportivos', 'Navegação Professional', 'Head-Up Display', 'Sensores de estacionamento', 'Jantes M 19"', 'Volante M em Alcantara'],
    added: 7,
  },
  {
    id: 'bmw-m4-black-sapphire',
    brand: 'BMW',
    model: 'M4',
    version: 'Coupé F82 · DCT',
    color: 'Black Sapphire',
    year: 2016,
    month: 'Mai',
    km: 72300,
    price: 49500,
    fuel: 'Gasolina',
    hp: 431,
    torque: 550,
    accel: 4.1,
    top: 250,
    engine: '3.0 L seis cilindros biturbo',
    transmission: 'Automática DCT 7 vel.',
    drive: 'Traseira',
    doors: 2,
    seats: 4,
    consumption: 8.8,
    owners: 2,
    warranty: 12,
    images: shots('m4k', 'BMW M4 Black Sapphire'),
    tagline: 'A porta de entrada no mundo M.',
    description:
      'Seis cilindros, tração traseira e um preço que faz sentido. Histórico de manutenção completo e embraiagens do DCT verificadas por nós.',
    equipment: ['Teto em carbono', 'Faróis LED adaptativos', 'Bancos M em pele', 'Navegação Professional', 'Câmara traseira', 'Jantes M 19"'],
    added: 3,
  },
  {
    id: 'vw-golf-gti-clubsport',
    brand: 'Volkswagen',
    model: 'Golf GTI Clubsport',
    version: 'Mk8 · DSG',
    color: 'Pure White',
    year: 2022,
    month: 'Fev',
    km: 21300,
    price: 46900,
    fuel: 'Gasolina',
    hp: 300,
    torque: 400,
    accel: 5.6,
    top: 250,
    engine: '2.0 L TSI quatro cilindros',
    transmission: 'Automática DSG 7 vel.',
    drive: 'Dianteira',
    doors: 5,
    seats: 5,
    consumption: 7.1,
    owners: 1,
    warranty: 24,
    images: shots('gcs', 'Volkswagen Golf GTI Clubsport branco', { interior: true }),
    tagline: 'O GTI que gosta de curvas.',
    description:
      'O Clubsport tem modo Special para o Nürburgring e um diferencial que puxa o carro para dentro da curva. Branco, jantes de 19" e muita vontade.',
    equipment: ['Diferencial VAQ', 'DCC adaptativo', 'Faróis IQ.Light', 'Digital Cockpit Pro', 'Harman Kardon', 'Bancos GTI', 'Jantes Adelaide 19"'],
    added: 8,
  },
  {
    id: 'vw-golf-gti-performance',
    brand: 'Volkswagen',
    model: 'Golf GTI Performance',
    version: 'Mk7.5 · DSG',
    color: 'Indium Grey',
    year: 2019,
    month: 'Jan',
    km: 61400,
    price: 28900,
    fuel: 'Gasolina',
    hp: 245,
    torque: 370,
    accel: 6.2,
    top: 250,
    engine: '2.0 L TSI quatro cilindros',
    transmission: 'Automática DSG 7 vel.',
    drive: 'Dianteira',
    doors: 5,
    seats: 5,
    consumption: 6.6,
    owners: 1,
    warranty: 18,
    images: shots('gti', 'Volkswagen Golf GTI cinzento', { interior: true }),
    tagline: 'O clássico, na sua melhor forma.',
    description:
      'O Mk7.5 Performance é para muitos o GTI mais equilibrado de sempre. Este tem teto panorâmico, Active Info Display e pinças vermelhas de origem.',
    equipment: ['Pacote Performance', 'Teto panorâmico', 'Active Info Display', 'Faróis LED', 'Bancos em xadrez Clark', 'Jantes Milton Keynes 18"'],
    added: 5,
  },
  {
    id: 'vw-golf-gti-tcr',
    brand: 'Volkswagen',
    model: 'Golf GTI TCR',
    version: 'Mk7.5 · DSG',
    color: 'Pure White',
    year: 2020,
    month: 'Abr',
    km: 33900,
    price: 38500,
    fuel: 'Gasolina',
    hp: 290,
    torque: 370,
    accel: 5.6,
    top: 260,
    engine: '2.0 L TSI quatro cilindros',
    transmission: 'Automática DSG 7 vel.',
    drive: 'Dianteira',
    doors: 5,
    seats: 5,
    consumption: 7.0,
    owners: 1,
    warranty: 18,
    images: shots('tcr', 'Volkswagen Golf GTI TCR branco', { interior: true }),
    tagline: 'Nascido na pista, matriculado cá.',
    description:
      'O último Golf 7 e o mais rápido. Limitador a 260 km/h, autoblocante e jantes de 19" em preto. Um carro que já está a ganhar valor.',
    equipment: ['Diferencial autoblocante', 'Limitador 260 km/h', 'DCC adaptativo', 'Digital Cockpit', 'Bancos TCR em microfibra', 'Jantes Pretoria 19"'],
    added: 6,
  },
  {
    id: 'audi-rs3-sedan-nardo',
    brand: 'Audi',
    model: 'RS3 Sedan',
    version: '8Y · S tronic · quattro',
    color: 'Nardo Grey',
    year: 2022,
    month: 'Out',
    km: 18700,
    price: 71900,
    fuel: 'Gasolina',
    hp: 400,
    torque: 500,
    accel: 3.8,
    top: 290,
    engine: '2.5 L TFSI cinco cilindros',
    transmission: 'Automática S tronic 7 vel.',
    drive: 'Integral quattro',
    doors: 4,
    seats: 5,
    consumption: 9.1,
    owners: 1,
    warranty: 24,
    images: shots('rs3', 'Audi RS3 Sedan Nardo Grey'),
    tagline: 'Cinco cilindros. Uma só voz.',
    description:
      'O RS Torque Splitter faz o RS3 rodar como um tração traseira. Nardo Grey, jantes em bronze e escape RS. Ainda com garantia Audi.',
    equipment: ['RS Torque Splitter', 'Escape RS', 'Velocidade máx. 290 km/h', 'Matrix LED', 'Bancos RS em favo', 'Bang & Olufsen', 'Teto panorâmico', 'Jantes 19" em bronze'],
    added: 11,
  },
]

export const featured = cars[0]
export const brands = ['BMW', 'Volkswagen', 'Audi'] as const
export const fuels: Fuel[] = ['Gasolina', 'Gasóleo', 'Híbrido', 'Elétrico']
export const getCar = (id?: string) => cars.find((c) => c.id === id)
export const carName = (c: Car) => `${c.brand} ${c.model}`
