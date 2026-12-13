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
]
