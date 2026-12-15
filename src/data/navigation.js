import { projects } from './projects.js'

export const navigation = [
  { id: 'about', label: 'О нас', to: '/about', children: [
    { id: 'about-club', label: 'О клубе', to: '/about' },
    { id: 'about-team', label: 'Команда', to: '/team' },
    { id: 'about-phrases', label: 'Слова, которые объединяют', to: '/about/phrases' },
    { id: 'about-contacts', label: 'Контакты', to: '/about/contacts' },
  ] },
  { id: 'projects', label: 'Проекты', to: '/projects', children: projects.map(project => ({
    id: `project-${project.id}`, label: project.name, logo: project.logo, to: `/projects/${project.id}`,
  })) },
  { id: 'achievements', label: 'Достижения', to: '/achievements', children: [
    { id: 'awards', label: 'Достижения команды', to: '/achievements' },
    { id: 'awards-stats', label: 'В цифрах', to: '/achievements/stats' },
    { id: 'awards-team', label: 'Команда', to: '/team' },
  ] },
  { id: 'partners', label: 'Партнёрам', to: '/partners', children: [
    { id: 'partners-info', label: 'Партнёрам', to: '/partners' },
    { id: 'partners-projects', label: 'Проекты', to: '/projects' },
  ] },
  { id: 'students', label: 'Студенты', to: '/students', children: [
    { id: 'students-team', label: 'Команда', to: '/team' },
    { id: 'students-join', label: 'Присоединиться', to: '/join' },
  ] },
  { id: 'join', label: 'Присоединиться', to: '/join' },
]
