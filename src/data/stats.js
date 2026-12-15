import { chronicle } from './achievements.js'
import { projects } from './projects.js'

const published = chronicle.filter(item => item.publicationApproved && item.date)

// TODO: добавить число получателей помощи после подтверждения клубом.
export const stats = [
  { id: 'projects', label: 'Проектов', value: projects.length },
  { id: 'years', label: 'Года в хронике', value: new Set(published.map(item => item.date.slice(0, 4))).size },
  { id: 'stories', label: 'Записей в хронике', value: published.length },
]
