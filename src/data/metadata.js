// Public routes also define the HTML entry points generated at build time.
export const pages = {
  '/': {
    ru: ['Enactus EC — идеи превращаются в действия', 'Студенческая команда Инженерного колледжа Light Academy в Бишкеке. Наши проекты, достижения и возможности участия.'],
    en: ['Enactus EC — ideas into action', 'Meet the Enactus team at Light Academy Engineering College in Bishkek. Explore our projects, achievements and ways to get involved.'],
  },
  '/about': {
    ru: ['О нас', 'Как устроено движение Enactus и над чем работают студенты Инженерного колледжа Light Academy.'],
    en: ['About us', 'Learn about the Enactus movement and the work of Light Academy Engineering College students.'],
  },
  '/about/phrases': {
    ru: ['Слова, которые объединяют', 'Фразы Enactus EC о дружбе, общих идеях и командной работе.'],
    en: ['Words that bring us together', 'Messages from Enactus EC about friendship, shared ideas and teamwork.'],
  },
  '/about/contacts': {
    ru: ['Контакты', 'Адрес Enactus EC в Бишкеке, Instagram клуба, телефон и сайт колледжа.'],
    en: ['Contact us', 'Find Enactus EC in Bishkek, visit our Instagram profile or contact the college.'],
  },
  '/projects': {
    ru: ['Проекты клуба', 'Один день в Бишкеке с EcoBrew, EasyGO, KEEPO и SAKTA. Выберите интересующую вас тему.'],
    en: ['Our projects', 'Spend a day in Bishkek with EcoBrew, EasyGO, KEEPO and SAKTA. Browse projects by topic.'],
  },
  '/projects/ecobrew': {
    ru: ['EcoBrew', 'Как студенты делают удобрение для растений из кофейного жмыха и яичной скорлупы.'],
    en: ['EcoBrew', 'How students turn used coffee grounds and eggshells into plant fertiliser.'],
  },
  '/projects/easygo': {
    ru: ['EasyGO!', 'Идея совместных поездок по Бишкеку, команда EasyGO и функции приложения в разработке.'],
    en: ['EasyGO!', 'Meet the team designing a carpooling app for Bishkek and explore the features in development.'],
  },
  '/projects/keepo': {
    ru: ['KEEPO', 'Как задуманы носимые устройства KEEPO Kids и KEEPO SOS для личной безопасности.'],
    en: ['KEEPO', 'Explore the KEEPO Kids and KEEPO SOS wearable concepts for personal safety.'],
  },
  '/projects/sakta': {
    ru: ['SAKTA', 'Как выбрать бокс еды со скидкой в Бишкеке, забронировать его и забрать в заведении.'],
    en: ['SAKTA', 'Find out how to choose, book and collect a discounted food box in Bishkek.'],
  },
  '/achievements': {
    ru: ['Достижения', 'Награды Enactus EC, национальный этап Hult Prize и хроника событий команды за 2025–2026 годы.'],
    en: ['Achievements', 'Enactus EC awards, the national stage of the Hult Prize and our 2025–2026 timeline.'],
  },
  '/achievements/stats': {
    ru: ['Клуб в цифрах', 'Сколько проектов развивает Enactus EC и сколько лет охватывает хроника команды.'],
    en: ['By the numbers', 'See how many projects Enactus EC develops and how many years our timeline covers.'],
  },
  '/students': {
    ru: ['Студентам', 'Выберите занятие в Enactus EC и подготовьте первое сообщение команде клуба.'],
    en: ['For students', 'Find an activity with Enactus EC and draft your first message to the team.'],
  },
  '/team': {
    ru: ['Команда', 'Познакомьтесь с руководством, куратором и участниками студенческой команды Enactus EC.'],
    en: ['Team', 'Meet the student leaders, academic advisor and members of Enactus EC.'],
  },
  '/partners': {
    ru: ['Партнёрам', 'Предложите наставничество, совместный пилот или поддержку одного из студенческих проектов.'],
    en: ['For partners', 'Offer mentoring, a joint pilot or support for one of our student projects.'],
  },
  '/join': {
    ru: ['Присоединиться', 'Попробуйте заполнить демонстрационную анкету и узнайте, как связаться с командой Enactus EC.'],
    en: ['Join us', 'Try the demo application form and find out how to contact the Enactus EC team.'],
  },
}

const missing = {
  ru: ['Страница не найдена', 'Проверьте адрес или вернитесь на главную страницу.'],
  en: ['Page not found', 'Check the address or return to the home page.'],
}

const origin = 'https://spectacular-brioche-7b7123.netlify.app'

export function getMetadata(pathname, language = 'ru') {
  const path = pathname.replace(/\/+$/, '') || '/'
  const entry = pages[path]
  const [label, description] = (entry ?? missing)[language]
  const title = path === '/' ? label : label + ' — Enactus EC'
  return {
    title,
    description,
    robots: entry ? 'index,follow' : 'noindex',
    'og:type': 'website',
    'og:title': title,
    'og:description': description,
    'og:locale': language === 'en' ? 'en_US' : 'ru_RU',
    'og:url': origin + (entry ? path : '/404'),
    'og:image': origin + '/team-preview.jpg',
    'og:image:alt': language === 'en' ? 'Enactus EC team' : 'Команда Enactus EC',
  }
}
