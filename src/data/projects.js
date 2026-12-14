import presentation from '../media/easygo-presentation.jpg'
import ecoBrewPresentation from '../media/ecobrew-presentation.webp'
import ecoBrewHero from '../media/ecobrew-hero.webp'
import grounds from '../media/ecobrew-grounds.webp'
import mix from '../media/ecobrew-mix.webp'
import plant from '../media/ecobrew-plant.webp'
import ecoBrewProcessing from '../media/ecobrew-processing.webp'
import ecoBrewTest from '../media/ecobrew-test.webp'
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
    description: 'EcoBrew делает натуральное удобрение для растений из кофейного жмыха и яичной скорлупы.',
    hero: {
      image: ecoBrewHero,
      title: 'Натуральное удобрение из кофейного жмыха и яичной скорлупы',
      alt: 'Упаковка EcoBrew рядом с ростком и яичной скорлупой',
    },
    steps: [
      {
        image: grounds,
        title: 'Собираем сырьё',
        text: 'Забираем у кофеен жмых, а у кондитерских — яичную скорлупу. Так меньше отходов попадает на свалку.',
      },
      {
        image: mix,
        title: 'Готовим смесь',
        text: 'Подготавливаем и взвешиваем оба компонента, затем смешиваем их и фасуем удобрение в пакеты.',
      },
      {
        image: plant,
        title: 'Возвращаем в почву',
        text: 'Садоводы и флористы могут использовать готовую смесь для подкормки растений.',
      },
    ],
    trial: {
      text: 'Сначала мы проверили смесь на комнатном растении и сравнили фотографии до и после подкормки.',
      photos: [
        { src: ecoBrewProcessing, alt: 'Участник проекта взвешивает сырьё для EcoBrew' },
        { src: ecoBrewTest, alt: 'Комнатное растение из опыта EcoBrew' },
      ],
    },
    videos: [
      { title: 'Подготовка смеси', url: 'https://www.instagram.com/enactus_ec/reel/DWl3XzeAiLo/' },
      { title: 'Запуск в салоне CMD', url: 'https://www.instagram.com/enactus_ec/reel/DWZTwnNjVaP/' },
      { title: 'Первые продажи', url: 'https://www.instagram.com/enactus_ec/reel/DYtng1RtBh4/' },
    ],
    team: {
      intro: 'Студенты Инженерного колледжа Light Academy представили EcoBrew на EXPO 2026 в составе команды Enactus EC.',
      plans: 'Теперь команда планирует собирать жмых у новых кофеен, поставлять удобрение в магазины оптом и запустить проект в других городах.',
    },
    result: 'Первую партию EcoBrew использовали флористы салона CMD. Позже мы начали продавать удобрение.',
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
    headline: 'Ближе к тем, кто дорог',
    intro: 'Команда KEEPO разрабатывает носимые устройства и приложение для личной безопасности.',
    notice: 'Проект в разработке. Вызвать помощь через эту страницу нельзя.',
    products: [
      {
        name: 'KEEPO Kids',
          id: 'kids',
          example: 'Выход за границу зоны',
        description: 'Компактный GPS-трекер для детей.',
        concept: 'В приложении родители смогут посмотреть, где ребёнок и каким маршрутом он шёл. Если ребёнок выйдет за границы выбранной зоны, родители получат уведомление.',
        post: 'https://www.instagram.com/keepo_kg/p/DgkTPQBl9PJ/',
      },
      {
        name: 'KEEPO SOS',
          id: 'sos',
          example: 'Близкий просит о помощи',
        description: 'Носимое устройство с кнопкой помощи для женщин.',
        concept: 'Если телефон трудно достать, достаточно будет нажать кнопку на устройстве. По замыслу команды, выбранные заранее близкие получат сигнал SOS и местоположение отправителя.',
      },
    ],
    tests: [
      'Насколько точно трекер определяет местоположение и как долго работает без подзарядки.',
      'Как подключить устройство к приложению и выбрать, кому доступно местоположение.',
      'Что происходит с уведомлениями при слабом интернете или потере связи.',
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
      location: 'Бишкек',
      discount: 'Скидки от 50%',
      summary: 'Пекарни, кафе и магазины собирают непроданную за день еду в боксы. Вы экономите, а хорошая еда не пропадает.',
    },
    categories: ['Выпечка', 'Готовые блюда', 'Десерты', 'Продукты'],
    priceExample: {
      product: 'Бокс с выпечкой',
      regular: 450,
      discounted: 150,
    },
    steps: [
      { id: 'find', title: 'Найдите бокс рядом', text: 'Посмотрите предложения на карте или в списке заведений.' },
      { id: 'pay', title: 'Забронируйте и оплатите', text: 'Бронь действует 10 минут. Оплатите заказ в приложении.' },
      { id: 'pickup', title: 'Заберите заказ', text: 'Придите в указанное время и покажите QR-код на кассе. Состав бокса определяет заведение.' },
    ],
    faq: [
      {
        question: 'Что внутри бокса?',
        answer: 'Заведение собирает бокс из еды, оставшейся к концу дня. В приложении видны категория и примерная стоимость содержимого. Точный состав узнаете при получении.',
      },
      {
        question: 'Можно ли отменить заказ?',
        answer: 'SAKTA возвращает оплату, если вы отменили заказ не позднее чем за два часа до начала выдачи. При отмене со стороны заведения деньги возвращаются автоматически.',
      },
    ],
    partner: {
      title: 'Для кафе, пекарен и магазинов',
      text: 'Заведения подключаются бесплатно. В кабинете партнёра можно выбрать количество боксов, назначить цену и время выдачи.',
    },
  },
]
