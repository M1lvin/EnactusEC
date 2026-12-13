const easyGoSolution = 'В EasyGO водители и пассажиры находят друг друга и сами выбирают подходящую поездку.'

export const projects = [
  {
    id: 'ecobrew',
    name: 'EcoBrew',
    exhibition: 'EXPO 2026 «Жаштар Стартаптары»',
    direction: null, // TODO: заполнить у команды.
    description: null, // TODO: заполнить у команды.
    problem: null, // TODO: заполнить у команды.
    solution: null, // TODO: заполнить у команды.
    result: null, // TODO: заполнить у команды.
    image: null, // TODO: заполнить у команды.
    statusNote: null, // TODO: заполнить у команды.
    features: [],
    todo: true,
  },
  {
    id: 'easygo',
    name: 'EasyGO',
    exhibition: 'EXPO 2026 «Жаштар Стартаптары»',
    direction: null, // TODO: заполнить у команды.
    description: easyGoSolution,
    problem: 'Команда хочет уменьшить пробки в Бишкеке и сократить выбросы от автомобилей.',
    solution: easyGoSolution,
    result: null, // TODO: заполнить у команды.
    image: null, // TODO: заполнить у команды.
    statusNote: 'Некоторые функции в разработке',
    payment: {
      title: 'Оплата Токенами',
      summary: 'Токены — внутренняя валюта EasyGO. Вы пополняете баланс и получаете Токены. Их можно потратить только на поездки внутри приложения.',
      passenger: 'Вы заранее выбираете сумму на поездки. При оплате с баланса не придётся каждый раз вводить данные карты и подтверждать платёж в банке. Возвраты будут поступать на баланс EasyGO.',
      service: 'Команда планирует автоматизировать расчёт комиссий, бонусов и скидок, а также распределение оплаты между водителем и сервисом.',
    },
    featuresTitle: 'Безопасность',
    features: [
      { id: 'verification', label: 'Проверка личности и документов' },
      { id: 'sos', label: 'Кнопка SOS' },
      { id: 'sharing', label: 'Возможность поделиться деталями поездки с близкими' },
      { id: 'ratings', label: 'Рейтинги' },
    ],
    team: {
      history: 'Студенты Инженерного колледжа Light Academy начали разработку EasyGO в декабре 2025 года.',
      members: ['Айдин Калысбеков', 'Оятулло Сидиков', 'Камиль Али Гюрлер'],
    },
    todo: false,
  },
]
