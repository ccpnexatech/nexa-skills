import type { Person } from '@/shared/ui/avatar-stack'
import type { Task } from './model'

/** Sample data. Replace it with your API and remove the watermark in app/page.tsx. */
export const PEOPLE: Person[] = [
  { id: 'lia', name: 'Lia Moura' },
  { id: 'davi', name: 'Davi Reis' },
  { id: 'nara', name: 'Nara Pinho' },
  { id: 'ivo', name: 'Ivo Sales' },
]

export const TASKS: Task[] = [
  {
    id: 't1',
    title: 'Medição',
    client: 'Café Mirante',
    start: 0,
    hours: 4,
    after: null,
    team: ['lia'],
    confirmed: true,
  },
  {
    id: 't2',
    title: 'Corte das peças',
    client: 'Café Mirante',
    start: 5,
    hours: 9,
    after: 't1',
    team: ['davi', 'ivo'],
    confirmed: true,
  },
  {
    id: 't3',
    title: 'Montagem',
    client: 'Café Mirante',
    start: 16,
    hours: 10,
    after: 't2',
    team: ['davi', 'nara', 'ivo'],
    confirmed: false,
  },
  {
    id: 't4',
    title: 'Vistoria',
    client: 'Estúdio Jangada',
    start: 3,
    hours: 5,
    after: null,
    team: ['nara'],
    confirmed: true,
  },
  {
    id: 't5',
    title: 'Pintura',
    client: 'Estúdio Jangada',
    start: 20,
    hours: 12,
    after: 't4',
    team: ['nara', 'lia'],
    confirmed: true,
  },
  {
    id: 't6',
    title: 'Entrega',
    client: 'Estúdio Jangada',
    start: 34,
    hours: 4,
    after: 't5',
    team: ['lia'],
    confirmed: false,
  },
  {
    id: 't7',
    title: 'Manutenção',
    client: 'Pousada Serena',
    start: 30,
    hours: 8,
    after: null,
    team: ['ivo'],
    confirmed: true,
  },
]
