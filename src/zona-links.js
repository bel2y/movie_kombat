// Verified against ZONA search, 2026-12-15. No cross-origin lookup on the TV.
(function () {
 const films = [
  {
    "id": 652,
    "title": "Троя",
    "year": 2004,
    "slug": "troya"
  },
  {
    "id": 77338,
    "title": "1+1",
    "year": 2011,
    "slug": "1-1-2011"
  },
  {
    "id": 278,
    "title": "Побег из Шоушенка",
    "year": 1994,
    "slug": "pobeg-iz-shoushenka"
  },
  {
    "id": 77,
    "title": "Мементо",
    "year": 2000,
    "slug": "memento-2000"
  },
  {
    "id": 79443,
    "title": "Ронал-варвар",
    "year": 2011,
    "slug": "ronal-varvar"
  },
  {
    "id": 1242898,
    "title": "Хищник: Планета смерти",
    "year": 2025,
    "slug": "hishchnik-planeta-smerti"
  },
  {
    "id": 602147,
    "title": "Тёмное наследие",
    "year": 2020,
    "slug": "temnoe-nasledie"
  },
  {
    "id": 497,
    "title": "Зелёная миля",
    "year": 1999,
    "slug": "zelenaya-milya"
  },
  {
    "id": 4922,
    "title": "Загадочная история Бенджамина Баттона",
    "year": 2008,
    "slug": "zagadochnaya-istoriya-bendzhamina-battona"
  },
  {
    "id": 12193,
    "title": "Четыре Рождества",
    "year": 2008,
    "slug": "chetyre-rozhdestva"
  },
  {
    "id": 384682,
    "title": "Новогодний корпоратив",
    "year": 2016,
    "slug": "novogodnii-korporativ"
  },
  {
    "id": 10147,
    "title": "Плохой Санта",
    "year": 2003,
    "slug": "plohoi-santa"
  },
  {
    "id": 11674,
    "title": "101 далматинец",
    "year": 1996,
    "slug": "101-dalmatinets"
  },
  {
    "id": 11823,
    "title": "Пережить Рождество",
    "year": 2004,
    "slug": "perezhit-rozhdestvo"
  },
  {
    "id": 335797,
    "title": "Зверопой",
    "year": 2016,
    "slug": "zveropoi"
  },
  {
    "id": 1005331,
    "title": "Ручная кладь",
    "year": 2024,
    "slug": "ruchnaya-klad"
  },
  {
    "id": 17979,
    "title": "Рождественская история",
    "year": 2009,
    "slug": "rozhdestvenskaya-istoriya-2009"
  },
  {
    "id": 137,
    "title": "День сурка",
    "year": 1993,
    "slug": "den-surka"
  },
  {
    "id": 1921,
    "title": "Сладкий ноябрь",
    "year": 2001,
    "slug": "sladkii-noyabr"
  },
  {
    "id": "local:you-are-my-only-one-1993",
    "title": "Ты у меня одна",
    "year": 1993,
    "slug": "ty-u-menya-odna"
  },
  {
    "id": 562,
    "title": "Крепкий орешек",
    "year": 1988,
    "slug": "krepkii-oreshek"
  },
  {
    "id": 8844,
    "title": "Джуманджи",
    "year": 1995,
    "slug": "dzhumandzhi"
  },
  {
    "id": 1573,
    "title": "Крепкий орешек 2",
    "year": 1990,
    "slug": "krepkii-oreshek-2"
  },
  {
    "id": "local:feedback-2020",
    "title": "Обратная связь",
    "year": 2020,
    "slug": "obratnaya-svyaz-2020"
  },
  {
    "id": 510,
    "title": "Пролетая над гнездом кукушки",
    "year": 1975,
    "slug": "proletaya-nad-gnezdom-kukushki"
  },
  {
    "id": 51828,
    "title": "Один день",
    "year": 2011,
    "slug": "odin-den-2011"
  },
  {
    "id": 3981,
    "title": "Чего хотят женщины",
    "year": 2000,
    "slug": "chego-hotyat-zhenshchiny"
  },
  {
    "id": 9535,
    "title": "Анализируй это",
    "year": 1999,
    "slug": "analizirui-eto"
  },
  {
    "id": 11036,
    "title": "Дневник памяти",
    "year": 2004,
    "slug": "dnevnik-pamyati"
  },
  {
    "id": 5255,
    "title": "Полярный экспресс",
    "year": 2004,
    "slug": "polyarnyi-ekspress"
  },
  {
    "id": 508,
    "title": "Реальная любовь",
    "year": 2003,
    "slug": "realnaya-lyubov"
  }
];
 const normalize = value => String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, '');
 window.MovieKombatZona = {url(movie) {
 const match = movie && films.find(item => String(item.id) === String(movie.id) && item.year === Number(movie.year) && normalize(item.title) === normalize(movie.title));
 return match ? 'https://msx.zona.ms/movies/' + match.slug : 'https://msx.zona.ms/find';
 }};
})();
