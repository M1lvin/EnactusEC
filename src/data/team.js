import { projects } from './projects.js'

// Руководство и отделы из enactus-ec-main (версия от 13 декабря 2026 года).
export const leadership = [
  { name: 'Улук', role: 'Капитан команды' },
  { name: 'Адина', role: 'Вице-капитан' },
  { name: 'Умай', role: 'Вице-капитан' },
]

const easyGo = projects.find(project => project.id === 'easygo')
// TODO: уточнить фамилии руководства, PR и HR, состав Fundraising и других проектов.
export const teamGroups = [
  {
    id: 'pr',
    title: 'Медиа-отдел (PR)',
    members: [
      { name: 'Оятуллох', role: 'Координатор медиа-отдела' },
      { name: 'Эрбол', role: 'Заместитель координатора, отчётность' },
      { name: 'Арлан', role: 'Видеограф и видеомонтажёр' },
    ],
  },
  {
    id: 'hr',
    title: 'HR-отдел',
    members: [
      { name: 'Злата', role: 'Координатор HR' },
      { name: 'Алим', role: 'Заместитель координатора HR' },
      { name: 'Нурмухаммед', role: 'HR-специалист' },
      { name: 'Анеля', role: 'Ассистент HR' },
      { name: 'Бегай', role: 'Координатор онлайн-опросов' },
    ],
  },
  {
    id: 'easygo',
    title: 'Команда EasyGO',
    members: easyGo.team.members.map(name => ({ name })),
  },
]

export const advisors = [
  {
    id: 'academic',
    name: 'Жибек Эргешовна Алыкулова',
    role: 'Куратор и академический эдвайзер',
    description: 'Помогает студентам развивать проекты и поддерживает команду как наставник.',
    source: 'https://www.instagram.com/enactus_kyrgyzstan/reel/DZS1CqgiQOi/',
    sourceLabel: 'Награда от Enactus Кыргызстан',
  },
  {
    id: 'business',
    name: 'Максим Алексеевич Саткеев',
    role: 'Бизнес-эдвайзер',
    description: 'Делится опытом работы в Enactus и помогает команде развивать проекты.',
    source: 'https://www.instagram.com/enactus_ec/p/DgaC92NjbPx/',
    sourceLabel: 'Представление от команды',
  },
]
