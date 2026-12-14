import presentation from '../media/easygo-presentation.jpg'
import ecoBrewPresentation from '../media/ecobrew-presentation.webp'
import ecoBrewLogo from '../media/project-logos/ecobrew.webp'
import easyGoLogo from '../media/project-logos/easygo.webp'
import keepoLogo from '../media/project-logos/keepo.webp'
import saktaLogo from '../media/project-logos/sakta.webp'

const easyGoSolution = 'В EasyGO водители и пассажиры находят друг друга и сами выбирают подходящую поездку.'

export const projects = [
  {
    id: 'ecobrew',
    name: 'EcoBrew',
    logo: ecoBrewLogo,
    exhibition: 'EXPO 2026 «Жаштар Стартаптары»',
    direction: null, // TODO: заполнить у команды.
    description: 'EcoBrew перерабатывает кофейный жмых в продукт, который можно использовать в цветочном салоне.',
    result: 'По сообщению команды, первую партию EcoBrew использует цветочный салон CMD.',
    image: ecoBrewPresentation,
    imageAlt: 'Участники презентации показывают упаковки EcoBrew',
    instagram: 'https://www.instagram.com/eco_brew.ec/',
  },
  {
    id: 'easygo',
    name: 'EasyGO',
    logo: easyGoLogo,
    instagram: 'https://www.instagram.com/easygo_kg_/',
    wordmark: ['Easy', 'GO!'],
    exhibition: 'EXPO 2026 «Жаштар Стартаптары»',
    direction: null, // TODO: заполнить у команды.
    description: easyGoSolution,
    problem: 'Команда хочет уменьшить пробки в Бишкеке и сократить выбросы от автомобилей.',
    solution: easyGoSolution,
    result: null, // TODO: заполнить у команды.
    image: presentation,
    imageAlt: 'Студенты представляют EasyGO на сцене',
    statusNote: 'Некоторые функции в разработке',
    statusLabel: 'В разработке',
    hero: {
      lead: 'В твоей машине есть',
      headline: 'свободное место.',
      subtitle: 'А кто-то едет в ту же сторону, что и ты.',
      match: 'Вам по пути!',
      notification: 'Попутчик ждёт на маршруте',
      passenger: 'Попутчик по пути',
      find: 'Подобрать по пути',
    },
    ride: {
      title: 'Совместные поездки по Бишкеку',
      steps: [
        'Водитель едет своим маршрутом',
        'Приложение находит попутчика',
        'Пассажир садится по пути',
      ],
    },
    payment: {
      title: ['Оплата', 'Токенами'],
      status: 'В разработке',
      steps: ['Пополнение', 'Токены', 'Поездка'],
      summary: 'Токены — внутренняя валюта EasyGO. Вы пополняете баланс и получаете Токены. Их можно потратить только на поездки внутри приложения.',
      passenger: 'Вы заранее выбираете сумму на поездки. При оплате с баланса не придётся каждый раз вводить данные карты и подтверждать платёж в банке. Возвраты будут поступать на баланс EasyGO.',
      service: 'Команда планирует автоматизировать расчёт комиссий, бонусов и скидок, а также распределение оплаты между водителем и сервисом.',
    },
    featuresTitle: 'Безопасность',
    featuresStatus: 'В тестировании',
    features: [
      {
        id: 'verification', label: 'Проверка личности и документов',
        text: 'У водителя планируют проверять паспорт или ID, водительское удостоверение, техпаспорт и полис ОСАГО.',
      },
      {
        id: 'sos', label: 'Кнопка SOS',
        text: 'Поможет связаться с экстренными службами. Способ вызова зависит от возможностей телефона и выданных разрешений.',
      },
      {
        id: 'sharing', label: 'Поделиться поездкой',
        text: 'Только с вашего согласия выбранные близкие смогут увидеть маршрут и ваше местоположение.',
      },
      {
        id: 'ratings', label: 'Рейтинги',
        text: 'После поездки водитель и пассажир смогут оценить друг друга и оставить отзыв.',
      },
    ],
    verificationPlan: 'Проверка личности через «Тундук» пока в планах. Для неё нужны разрешения и техническая возможность подключения.',
    team: {
      history: 'Студенты Инженерного колледжа Light Academy начали разработку EasyGO в декабре 2025 года.',
      members: ['Айдин Калысбеков', 'Оятулло Сидиков', 'Камиль Али Гюрлер'],
    },
    todo: false,
  },
  {
    id: 'keepo',
    name: 'KEEPO',
    logo: keepoLogo,
    direction: null, // TODO: подтвердить направление у клуба.
    description: 'KEEPO разрабатывает решения для личной безопасности.',
    featuresTitle: 'Направления проекта',
    features: [
      { id: 'kids', label: 'KEEPO Kids — компактный GPS-трекер для детей.' },
      { id: 'sos', label: 'KEEPO SOS — экстренная помощь для женщин.' },
    ],
    instagram: 'https://www.instagram.com/keepo_kg/',
  },
  {
    id: 'sakta',
    name: 'SAKTA',
    logo: saktaLogo,
    direction: null, // TODO: подтвердить направление у клуба.
    description: 'SAKTA помогает покупать боксы с едой из пекарен, кафе и магазинов Бишкека со скидкой от 50%.',
    website: 'https://sakta.aprd.kg/',
    appStore: 'https://apps.apple.com/ru/app/sakta/id6836420543',
    partnerUrl: 'https://sakta.aprd.kg/login',
    instagram: 'https://www.instagram.com/kg_sakta/',
    hero: {
      title: 'Свежая еда со скидкой',
      summary: 'В Бишкеке пекарни, кафе и магазины собирают в боксы еду, которую не успели продать за день. Покупатели экономят, а заведения выбрасывают меньше еды.',
    },
    priceExample: {
      product: 'Бокс с выпечкой',
      regular: 450,
      discounted: 150,
    },
    steps: [
      { title: 'Найдите бокс рядом', text: 'Посмотрите предложения на карте или в списке заведений.' },
      { title: 'Забронируйте и оплатите', text: 'Бронь действует 10 минут. Оплатите заказ в приложении.' },
      { title: 'Заберите заказ', text: 'Придите в указанное время и покажите QR-код на кассе. Состав бокса определяет заведение.' },
    ],
    partner: {
      title: 'Для кафе, пекарен и магазинов',
      text: 'Заведения подключаются бесплатно. В кабинете партнёра можно выбрать количество боксов, назначить цену и время выдачи.',
    },
  },
]
