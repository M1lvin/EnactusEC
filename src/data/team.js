import { projects } from './projects.js'
import captainPortrait from '../media/team-uluk.jpg'
import adinaPortrait from '../media/team-adina.jpg'
import umayPortrait from '../media/team-umay.jpg'
import zhibekPhoto from '../media/team-zhibek-alykulova.jpg'

// Портреты и написание имени капитана предоставлены владельцем сайта.
export const leadership = [
  {
    name: 'Улук',
    role: 'Капитан команды',
    portrait: { src: captainPortrait, width: 960, height: 1280 },
    framing: { width: '214.3%', left: '-61.6%', top: '-92.9%' },
  },
  {
    name: 'Адина',
    role: 'Вице-капитан',
    portrait: { src: adinaPortrait, width: 1920, height: 2560 },
    framing: { width: '283%', left: '-88.4%', top: '-100.8%' },
  },
  {
    name: 'Умай',
    role: 'Вице-капитан',
    portrait: { src: umayPortrait, width: 1112, height: 1280 },
    framing: { width: '152.7%', left: '-32.4%', top: '-26.9%' },
  },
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
    photo: {
      src: zhibekPhoto,
      width: 1200,
      height: 795,
      alt: 'Жибек Эргешовна Алыкулова с табличкой «Инженерный колледж»',
    },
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
