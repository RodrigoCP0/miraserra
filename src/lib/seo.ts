import { cars, getCar } from './cars'

export type Meta = { title: string; description: string }

const home: Meta = {
  title: 'MiraSerra · Stand automóvel em Viseu',
  description: 'Desportivos seminovos escolhidos um a um, em Viseu. BMW M4, Volkswagen Golf GTI e Audi RS3 com garantia, financiamento e test drive.',
}

export function meta(path: string): Meta {
  const p = path.replace(/\/+$/, '') || '/'
  if (p === '/') return home
  if (p === '/test-drive') {
    return {
      title: 'Marca test drive · MiraSerra',
      description: 'Escolhe o carro, o dia e a hora. Marca o teu test drive na MiraSerra, em Viseu, em três passos.',
    }
  }
  const m = p.match(/^\/stock\/([^/]+)$/)
  const car = m ? getCar(m[1]) : undefined
  if (car) {
    return {
      title: `${car.brand} ${car.model} ${car.color} (${car.year}) · MiraSerra`,
      description: `${car.brand} ${car.model} ${car.color} de ${car.year}, ${car.hp} cv. ${car.description}`,
    }
  }
  return {
    title: 'Página não encontrada · MiraSerra',
    description: 'Esta página não existe. Vê o stock da MiraSerra ou marca um test drive.',
  }
}

export const routes = ['/', '/test-drive', ...cars.map((c) => `/stock/${c.id}`)]
