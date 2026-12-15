import { media, partnershipPhoto, teamLifeAlternates } from './media.js'
import ecoBrewStage from '../media/ecobrew-presentation.webp'

const expo2026 = 'EXPO 2026 «Жаштар Стартаптары»'

// Публикуем только проверенные тексты из раздела «Достижения» в content.md.
export const achievements = [
  {
    id: 'breakthrough-2026',
    year: 2026,
    event: expo2026,
    label: 'Награда команды',
    title: '«Прорыв года»',
    intro: 'На выставке молодёжных стартапов EXPO 2026 команда Enactus EC получила награду «Прорыв года».',
    description: 'Нас отметили за активность, инновационный подход и стремление создавать проекты с реальным потенциалом. На выставке мы представили EcoBrew и EasyGO.',
    report: 'https://www.instagram.com/engineering.college.la/p/DZrli75jtr6/',
    reportLabel: 'Фотографии с выставки',
    publicationApproved: true,
  },
  {
    id: 'advisor-2026',
    year: 2026,
    event: expo2026,
    label: 'Номинация',
    title: '«Лучший академический эдвайзер года»',
    description: 'Академического эдвайзера Enactus EC отметили за наставничество и поддержку студенческих проектов.',
    report: 'https://www.instagram.com/enactus_ec/reel/DZP4V7cNU6u/',
    reportLabel: 'Видео с церемонии',
    publicationApproved: true,
    // TODO: отдельно согласовать имя, портрет и сведения о делегации.
  },
  {
    id: 'hult-prize-2026',
    year: 2026,
    month: 5,
    title: 'Hult Prize',
    label: 'Национальный этап',
    description: 'Мы прошли отбор на национальный этап Hult Prize в Кыргызстане. С проектом EcoBrew команда стала номинантом конкурса.',
    detail: 'На сцену мы принесли образцы удобрения. Для него мы собираем кофейный жмых в кофейнях и яичную скорлупу в кондитерских.',
    links: [
      { label: 'Итоги отбора', url: 'https://www.instagram.com/enactus_ec/reel/DYRXf86N8qI/' },
      { label: 'Номинация EcoBrew', url: 'https://www.instagram.com/enactus_ec/reel/DYXOqMgiDIf/' },
    ],
    photos: [
      {
        src: ecoBrewStage, width: 1440, height: 961,
        alt: 'Участники презентации показывают упаковки EcoBrew',
        caption: 'Образцы EcoBrew на сцене Hult Prize',
      },
      { ...partnershipPhoto, caption: 'Как работает EasyGO. Презентация на Hult Prize' },
      { ...teamLifeAlternates[0], caption: 'Команда EasyGO на сцене Hult Prize' },
    ],
    publicationApproved: true,
    // TODO: до подтверждения организаторами не указывать призовое место или дальнейший отбор.
  },
]

// Месяц публикации в Instagram. События клуба и анонсы проектов учитываем отдельно от наград.
export const chronicle = [
  {
    date: '2026-12',
    mark: 'stage',
    title: 'Снова на Pre-EXPO',
    description: 'Через год после дебюта мы вернулись на выставку и познакомились с новыми проектами других команд.',
    report: 'https://www.instagram.com/enactus_ec/reel/Dgw5g7IvWDc/',
    publicationApproved: true,
  },
  {
    date: '2026-12',
    project: 'keepo',
    title: 'Знакомство с KEEPO Kids',
    description: 'Представили идею GPS-трекера, который крепится к одежде. Родители смогут видеть в приложении, где находится ребёнок.',
    report: 'https://www.instagram.com/enactus_ec/p/Dge5J64jUAM/',
    publicationApproved: true,
  },
  {
    date: '2026-11',
    project: 'sakta',
    title: 'SAKTA ищет первые пекарни',
    description: 'Объявили о поиске партнёров в Бишкеке. Через приложение покупатели смогут забрать оставшуюся к вечеру выпечку со скидкой.',
    report: 'https://www.instagram.com/kg_sakta/reel/DgPWDmAhoUM/',
    publicationApproved: true,
  },
  {
    date: '2026-10',
    mark: 'chess',
    title: 'Enactus Chess Cup',
    description: 'Провели шахматный турнир. После онлайн-отбора игроки любительской и профессиональной лиг встретились в финале в колледже.',
    report: 'https://www.instagram.com/enactus_ec/reel/De18c2vtvsg/',
    publicationApproved: true,
  },
  {
    date: '2026-10',
    project: 'easygo',
    title: 'Совместные поездки с EasyGO',
    description: 'Показали, как водитель и пассажир смогут найти друг друга в Бишкеке и выбрать поездку по общему маршруту.',
    report: 'https://www.instagram.com/easygo_kg_/p/DeRs_q1FSiE/',
    publicationApproved: true,
  },
  {
    date: '2026-10',
    mark: 'flag',
    title: 'Свой фан-клуб сборной',
    description: 'Вместе с колледжем мы объявили о создании фан-клуба национальной сборной Кыргызстана по футболу.',
    report: 'https://www.instagram.com/enactus_ec/p/DeRis43AngI/',
    publicationApproved: true,
  },
  {
    date: '2026-05',
    project: 'ecobrew',
    title: 'Первые продажи EcoBrew',
    description: 'Начали продавать удобрение для растений, которое готовим из отходов кофеен и кондитерских.',
    report: 'https://www.instagram.com/enactus_ec/reel/DYtng1RtBh4/',
    publicationApproved: true,
  },
  {
    date: '2026-04',
    mark: 'water',
    title: 'Уборка берега водохранилища',
    description: 'Вместе с другими командами Enactus мы собирали мусор на берегу Ала-Арчинского водохранилища.',
    report: 'https://www.instagram.com/enactus_ec/reel/DXjqMmyAgru/',
    publicationApproved: true,
  },
  {
    date: '2026-04',
    mark: 'check',
    title: 'Пре-аудит Enactus',
    description: 'В апреле мы успешно прошли предварительную проверку работы команды.',
    report: 'https://www.instagram.com/enactus_ec/reel/DXJco6wDey4/',
    publicationApproved: true,
  },
  {
    date: '2026-03',
    project: 'ecobrew',
    title: 'Первая партия EcoBrew',
    description: 'Наше удобрение начали использовать флористы цветочного салона CMD.',
    report: 'https://www.instagram.com/enactus_ec/reel/DWZTwnNjVaP/',
    publicationApproved: true,
  },
  {
    date: '2026-03',
    mark: 'mountain',
    title: 'Winter Camp на Иссык-Куле',
    description: 'В Бостери мы три дня дорабатывали проекты с предпринимателями и готовились к национальным соревнованиям Enactus.',
    report: 'https://www.instagram.com/enactus_ec/reel/DVVya-IiBw3/',
    publicationApproved: true,
  },
  {
    date: '2025-12',
    mark: 'mountain',
    title: 'Первый Innovation Bootcamp',
    description: 'Впервые прошли программу для студенческих команд, которую организовали Enactus Кыргызстан и ЮНФПА.',
    report: 'https://www.instagram.com/enactus_ec/reel/DS1ygLzDY3O/',
    publicationApproved: true,
  },
  {
    date: '2025-12',
    mark: 'stage',
    title: 'Дебют на Pre-EXPO',
    description: 'На Pre-EXPO 2025 мы впервые вышли на сцену как команда Enactus EC.',
    report: 'https://www.instagram.com/enactus_ec/reel/DR_TmwTgi3b/',
    publicationApproved: true,
  },
  {
    date: '2025-11',
    mark: 'shield',
    title: '«Караван цифровой безопасности»',
    description: 'На старте проекта Enactus при поддержке ЮНИСЕФ мы прошли тренинг по защите личных данных и распознаванию мошенничества.',
    report: 'https://www.instagram.com/enactus_ec/reel/DRkRdxNjNPN/',
    publicationApproved: true,
  },
]

export const yearPhotos = {
  2026: { ...media.teamApplause, caption: 'В зале на Hult Prize Kyrgyzstan' },
  2025: { ...media.team, caption: 'Команда Enactus EC на Pre-EXPO 2025' },
}
