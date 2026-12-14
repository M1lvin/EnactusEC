import { projects } from './projects.js'

// Имена команды EasyGO уже согласованы для раздела проекта.
// TODO: получить согласие на публикацию данных остальных участников и эдвайзера.
const easyGo = projects.find(project => project.id === 'easygo')
export const team = easyGo.team.members.map(name => ({
  name,
  role: 'Команда EasyGO',
  publicationApproved: true,
}))

export const advisor = {
  role: 'Академический эдвайзер',
  description: 'Помогает студентам развивать проекты и поддерживает команду как наставник.',
  achievement: '/achievements#advisor-2026',
}
