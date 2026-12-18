import type { RetreatDay, RetreatExperience, RetreatScheduleItem } from './experience';
import type { RetreatLanguage, RetreatSeed } from './types';

const MEDIA = '/assets/retreats/yoga-and-ski';
const ARRIVAL_DATE = '2027-02-05';
const SLOPES_DATE = '2027-02-06';
const DEPARTURE_DATE = '2027-02-07';

type ScheduleEntry = readonly [time: string, ru: string, en: string];

function programme(language: RetreatLanguage): RetreatDay[] {
  const ru = language === 'ru';
  const videoLabels = {
    arrival: ru ? 'Вечер с гитарой у камина' : 'An evening with a guitar by the fire',
    slopes: ru ? 'Поднимаемся на склон на кресельном подъёмнике' : 'Riding the chairlift together',
    departure: ru ? 'Участники ретрита на заснеженном склоне' : 'Retreat guests on the snowy slope',
  };

  function day(
    id: keyof typeof videoLabels, date: string, title: string, entries: readonly ScheduleEntry[],
  ): RetreatDay {
    const schedule = entries.map(([time, ru, en]: ScheduleEntry): RetreatScheduleItem => ({
      time, text: language === 'ru' ? ru : en,
    }));
    return {
      id, date, title, layout: 'text', images: [], schedule,
      video: { src: `${MEDIA}/${id}.mp4`, poster: `${MEDIA}/${id}.webp`, label: videoLabels[id] },
      summary: schedule.map((item: RetreatScheduleItem): string => item.text).join(' '),
      pace: title, highlights: [title],
    };
  }

  return [
    day('arrival', ARRIVAL_DATE, ru ? 'Заезд и йога-нидра у камина' : 'Arrival and yoga nidra by the fire', [
      ['16:00-17:30', 'Заезд, расселение и открытие ретрита.', 'Arrive, settle into your room and open the retreat together.'],
      ['18:00', 'Расслабляющая хатха-йога.', 'Relaxing hatha yoga.'],
      ['20:00', 'Ужин.', 'Dinner.'],
      ['21:00', 'Буддийская медитация и йога-нидра с поющими чашами и гонгом.',
        'Buddhist meditation and yoga nidra with singing bowls and a gong.'],
    ]),
    day('slopes', SLOPES_DATE, ru ? 'День в горах и вечер в сауне' : 'A day in the mountains and an evening sauna', [
      ['7:50', 'Йога «Здоровая спина».', 'Yoga for a healthy back.'],
      ['8:45-9:30', 'Завтрак.', 'Breakfast.'],
      ['9:40', 'Вместе готовим обед с собой.', 'Make packed lunches together.'],
      ['10:00', 'Выезд в горы или свободное время. Одни едут кататься, другие идут гулять.',
        'Head into the mountains or take some time for yourself. We split into groups for skiing and walking.'],
      ['18:30', 'Сауна и аюрведический ритуал для молодости и балансировки элемента воздуха.',
        'Sauna and an Ayurvedic ritual for rejuvenation and balancing the air element.'],
      ['20:00', 'Ужин.', 'Dinner.'],
      ['20:40', 'Практика LSD-дыхания.', 'LSD breathing practice.'],
    ]),
    day('departure', DEPARTURE_DATE, ru ? 'Утренняя йога и закрытие ретрита' : 'Morning yoga and closing circle', [
      ['7:50', 'Йога молодости для тела и лица.', 'Rejuvenating yoga for the body and face.'],
      ['9:20', 'Завтрак.', 'Breakfast.'],
      ['10:00', 'Закрытие ретрита, обмен впечатлениями.', 'Share reflections and close the retreat together.'],
      ['10:30', 'Выезд из дома. Если захочется, в воскресенье после чек-аута можно ещё покататься.',
        'Check out. You can spend the rest of Sunday on the slopes if you like.'],
    ]),
  ];
}

const russianExperience: RetreatExperience = {
  heroTitle: 'Yoga & Ski retreat\nв Крконошах',
  heroText: 'Представь, что ты просыпаешься в уютном доме в горах, открываешь глаза, а за окном только снег, лес и вершины. Куда ни посмотри, из каждого окна вид на горы.',
  introTitle: 'Выходные\nв горах',
  introText: 'Это выходные про горы, тело, вкус жизни и ту самую перезагрузку, после которой возвращаешься домой другим человеком. Дом, еда, практики и программа по часам уже продуманы для тебя. Просто приезжай, а дальше мы позаботимся обо всём остальном.',
  reasons: [
    {
      title: 'Лыжи, сноуборд или санки',
      text: 'Утром мы мягко просыпаемся на ковриках, а днём каждый выбирает своё зимнее удовольствие. Дом недалеко от Пеца под Снежкой, поэтому кататься удобно и начинающим, и тем, кто уже уверенно стоит на склоне. А если кататься не хочется, можно гулять по заснеженному лесу, дышать и никуда не спешить.',
      image: { src: `${MEDIA}/snowboard.webp`, alt: 'Девушка в голубом шлеме со сноубордом на снегу' },
    },
    {
      title: 'Сауна после катания',
      text: 'Вечером ты возвращаешься в тёплый дом, где трещит камин. После катания или прогулки идём в сауну и проводим аюрведический ритуал. Потом можно закутаться в плед и выпить чаю у огня.',
      image: { src: `${MEDIA}/sauna.webp`, alt: 'Участники ретрита в деревянной сауне' },
    },
    {
      title: 'Ужин и практики у огня',
      text: 'После итальянского ужина с легендарным апельсиновым тирамису мы собираемся у камина. Дышим, медитируем, практикуем йога-нидру под звуки поющих чаш и гонга. За окном тишина, и внутри тоже становится тихо и тепло.',
      image: { src: `${MEDIA}/dinner.webp`, alt: 'Итальянский ужин за общим столом при свечах' },
    },
  ],
  days: programme('ru'),
  stayTitle: 'Где будем жить',
  stayText: [
    'Уединённый дом прямо в горах, в Крконошах. Мы будем жить вдали от городского шума, среди леса, снега и горных вершин. Из окон открывается вид на горы, а вокруг только тишина и чистый воздух.',
    'Внутри дом современный и очень ухоженный. Номера отремонтированные, чистые и светлые, в каждом свой санузел. Всё продумано для комфортного отдыха, чтобы после практик и дня в горах ты могла по-настоящему расслабиться.',
    'Сердце дома - просторная гостиная с камином. Именно здесь, у живого огня, будут проходить наши вечерние практики, медитации и йога-нидра. А после катания или прогулки можно будет попариться в сауне, отдохнуть с чаем у камина и просто побыть в тишине.',
    'Рядом склоны для лыж и сноуборда, места для зимних прогулок и катания на санках. Но даже если ты решишь никуда не ехать, в доме можно наслаждаться видом из окна, теплом камина и сауной.',
  ].join('\n\n'),
  stayImages: [{ src: `${MEDIA}/window.webp`, alt: 'Заснеженный склон и огни домов за окном в сумерках' }],
  inclusions: {
    included: [
      'Проживание в уединённом доме в горах, в современном отремонтированном номере с собственным санузлом',
      'Все завтраки, обеды и ужины на протяжении ретрита',
      'Все практики по программе, включая йогу, дыхание, йогу для лица, медитации и йога-нидру с поющими чашами и гонгом',
      'Сауна и аюрведический ритуал',
      'Трансфер от подножия горы к дому и обратно на снегоходе или ратраке',
      'Вся организация ретрита',
      'Моё время, внимание и сопровождение на протяжении всех выходных',
    ],
    excluded: [
      'Страховка',
      'Ски-пасс',
      'Аренда лыжного или сноубордического оборудования, если оно тебе понадобится',
      'Дорога до места встречи у подножия горы',
    ],
  },
  bookingTitle: 'Едешь с нами?',
  bookingText: 'Тебе нужно только приехать. Всё остальное уже продумано за тебя. Напиши мне в Telegram или WhatsApp, чтобы узнать стоимость и забронировать место.',
  bookingSteps: ['Напиши мне в Telegram или WhatsApp.', 'Уточни стоимость и наличие мест.'],
  bookingNote: 'Стоимость по запросу.',
};

const englishExperience: RetreatExperience = {
  heroTitle: 'Yoga & Ski retreat\nin the Krkonoše',
  heroText: 'Imagine waking up in a cosy mountain house. You open your eyes to snow, forest and peaks. Every window looks out onto the mountains.',
  introTitle: 'A weekend in\nthe mountains',
  introText: 'A weekend to enjoy the mountains, reconnect with your body and savour the little things that leave you feeling different when you get home. We’ve taken care of the house, meals, yoga sessions and the schedule. All you need to do is arrive.',
  reasons: [
    {
      title: 'Ski, snowboard or go sledging',
      text: 'We wake up gently on our mats. Then you choose how to spend the day. The slopes near Pec pod Sněžkou suit beginners and confident skiers alike. If you’d rather walk, take a deep breath and explore the snowy woods at your own pace.',
      image: { src: `${MEDIA}/snowboard.webp`, alt: 'A snowboarder in a blue helmet sitting in the snow' },
    },
    {
      title: 'A sauna after the slopes',
      text: 'Come home to a crackling fire after skiing or walking. Warm up in the sauna, join an Ayurvedic ritual and wrap yourself in a blanket with a cup of tea by the fire.',
      image: { src: `${MEDIA}/sauna.webp`, alt: 'Retreat guests relaxing in the wood-lined sauna' },
    },
    {
      title: 'Dinner and fireside practice',
      text: 'After an Italian dinner with our legendary orange tiramisu, we gather by the fire for breathwork, meditation and yoga nidra to the sound of singing bowls and a gong. Soon the quiet outside the window settles inside you too.',
      image: { src: `${MEDIA}/dinner.webp`, alt: 'An Italian dinner by candlelight at the shared table' },
    },
  ],
  days: programme('en'),
  stayTitle: 'Where we’ll stay',
  stayText: [
    'Our secluded house in the Krkonoše mountains is far from the noise of the city, surrounded by forest, snow and peaks. There are mountain views from every window, fresh air and quiet.',
    'The house is modern and well cared for. Each of the bright, freshly renovated rooms has its own bathroom so you can unwind after yoga and a day outdoors.',
    'The heart of the house is a spacious living room with a fireplace. We’ll gather here for evening practice, meditation and yoga nidra. After skiing or walking, warm up in the sauna or sit quietly with a cup of tea by the fire.',
    'Ski and snowboard slopes, winter walking trails and sledging spots are nearby. You can also spend the day at home enjoying the view, the fire and the sauna.',
  ].join('\n\n'),
  stayImages: [{ src: `${MEDIA}/window.webp`, alt: 'Snowy hillside and lights at dusk seen from the house' }],
  inclusions: {
    included: [
      'A modern, renovated room with a private bathroom in a secluded mountain house',
      'All breakfasts, lunches and dinners throughout the retreat',
      'All scheduled practices, including yoga, breathwork, face yoga, meditation and yoga nidra with singing bowls and a gong',
      'Sauna and an Ayurvedic ritual',
      'Return transfer between the foot of the mountain and the house by snowmobile or snowcat',
      'All retreat arrangements',
      'My time, attention and guidance throughout the weekend',
    ],
    excluded: [
      'Insurance',
      'Ski pass',
      'Ski or snowboard equipment hire if you need it',
      'Travel to the meeting point at the foot of the mountain',
    ],
  },
  bookingTitle: 'Coming with us?',
  bookingText: 'Just come along. Everything else is taken care of. Message me on Telegram or WhatsApp for the price and to book your place.',
  bookingSteps: ['Message me on Telegram or WhatsApp.', 'Ask about pricing and availability.'],
  bookingNote: 'Price on request.',
};

export const yogaAndSkiRetreat: RetreatSeed = {
  id: 5,
  slug: 'yoga-and-ski-retreat',
  status: 'active',
  title: 'Yoga & Ski retreat',
  location: 'Krkonoše, Czech Republic',
  startDate: ARRIVAL_DATE,
  endDate: DEPARTURE_DATE,
  dateLabel: '5-7 February 2027',
  price: 'On request',
  bookingUrl: 'https://t.me/AnastasiaPagliacci',
  coverImage: `${MEDIA}/cover.webp`,
  experience: englishExperience,
  translations: {
    ru: {
      title: 'Yoga & Ski retreat',
      location: 'Крконоше, Чехия',
      dateLabel: '5-7 февраля 2027',
      experience: russianExperience,
    },
  },
  blocks: [],
};
