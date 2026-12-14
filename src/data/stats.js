import { chronicle } from './achievements.js'
import { projects } from './projects.js'

export const stats = [
  { id: 'projects', label: 'Проектов', value: projects.length },
  { id: 'years', label: 'Года в хронике', value: new Set(chronicle.filter(item => item.publicationApproved).map(item => item.date.slice(0, 4))).size },
  { id: 'people', label: 'Людей получили помощь', value: null }, // TODO: получить подтверждённое число от клуба.
]
