// Homepage content. Sources only: veon/client.json, veon/client-digest.md, veon/research/site-pages.txt,
// smm/ads/business.md. Prices and counts are catalogue data as of 27.11.2026 (site-pages.txt «Дані оновлено»).

export const NBSP = " ";
export const DATA_DATE = "27.11.2026";
/** "$/міс" that never breaks after the slash. */
export const PER_MONTH = "$/⁠міс";

export const PHONE = { href: "tel:+380735319364", label: "+380 73 531 93 64" };

export const TELEGRAM = {
  sale: { href: "https://t.me/prodazh_nerukhomosti", label: "Telegram: продаж" },
  rent: { href: "https://t.me/orenda_nerukhomosti_the_capital", label: "Telegram: оренда" },
};

export const NOTE_SECTION = "Розділ у розробці";
export const NOTE_LANG = "Версія в розробці";
export const NOTE_FORM = "Онлайн-заявка з'явиться в повній версії сайту";

/** Group thousands with a no-break space: 650000 -> "650 000". */
export const money = (n: number) => n.toLocaleString("en-US").replace(/,/g, NBSP);

export type Market = "sale" | "rent";

export interface MarketStats {
  key: Market;
  title: string;
  count: string;
  countWord: string;
  min: number;
  max: number;
  median: number;
  medianM2: number;
  unit: string; // "$" or "$/міс"
}

export const STATS: Record<Market, MarketStats> = {
  sale: { key: "sale", title: "Продаж", count: "1 951", countWord: "об'єкт", min: 58800, max: 3200000, median: 243869, medianM2: 2600, unit: "$" },
  rent: { key: "rent", title: "Оренда", count: "891", countWord: "об'єкт", min: 450, max: 27550, median: 1200, medianM2: 15, unit: PER_MONTH },
};

export interface Lot {
  id: string;
  market: Market;
  price: number;
  district: string;
  complex: string;
  address?: string;
  metro?: string;
  area: string; // m², as published
  rooms?: number;
  floor: string; // "11 з 30"
  image?: { base: string; alt: string; caption: string };
}

// Sale: site-pages.txt, /prodazha-kvartir-v-kieve/ listing; order — by price, descending.
// Rent: site-pages.txt, /arenda-kvartir-v-kieve/ listing.
export const LOTS: Lot[] = [
  { id: "s-650", market: "sale", price: 650000, district: "Печерський р-н", complex: "ЖК Новопечерські Липки", address: "вул. Андрія Верхогляда, 11", area: "130", rooms: 4, floor: "11 з 30",
    image: { base: "lypky", alt: "Житловий комплекс Новопечерські Липки: висотні будинки навколо зеленого двору з фонтаном", caption: "ЖК Новопечерські Липки, візуалізація забудовника" } },
  { id: "s-550", market: "sale", price: 550000, district: "Шевченківський р-н", complex: "ЖК Покровський Посад", address: "вул. Глибочицька, 32Б", metro: "Лук'янівська", area: "144", rooms: 4, floor: "13 з 22" },
  { id: "s-500", market: "sale", price: 500000, district: "Шевченківський р-н", complex: "ЖК Ambassador House", address: "вул. Івана Франка, 4б", metro: "Золоті ворота", area: "129", rooms: 3, floor: "11 з 12" },
  { id: "s-280", market: "sale", price: 280000, district: "Печерський р-н", complex: "ЖК Новопечерські Липки", address: "вул. Андрія Верхогляда, 7", metro: "Звіринецька", area: "85", rooms: 2, floor: "13 з 30" },
  { id: "s-270", market: "sale", price: 270000, district: "Шевченківський р-н", complex: "ЖК Crystal Park Tower", address: "Берестейський, 42", metro: "Шулявська", area: "125,8", floor: "10 з 22" },
  { id: "r-2000", market: "rent", price: 2000, district: "Голосіївський р-н", complex: "ЖК Park Avenue", area: "124", rooms: 3, floor: "17 з 24" },
  { id: "r-1300", market: "rent", price: 1300, district: "Дніпровський р-н", complex: "ЖК Сонячна Рів'єра", address: "вул. Микільсько-Слобідська, 1", metro: "Лівобережна", area: "70", rooms: 2, floor: "13 з 30" },
  { id: "r-1250", market: "rent", price: 1250, district: "Печерський р-н", complex: "ЖК Alter Ego", address: "Лабораторний, 7", metro: "Палац України", area: "74", rooms: 2, floor: "16 з 24" },
  { id: "r-1200", market: "rent", price: 1200, district: "Голосіївський р-н", complex: "ЖК Royal Tower", address: "вул. Саксаганського, 37к", metro: "Олімпійська", area: "61", rooms: 1, floor: "12 з 30" },
];

export const roomsLabel = (n: number) => `${n}${NBSP}${n === 1 ? "кімната" : n < 5 ? "кімнати" : "кімнат"}`;

/** Position on a logarithmic scale between min and max, 0..1. */
export const logPos = (v: number, min: number, max: number) => (Math.log(v) - Math.log(min)) / (Math.log(max) - Math.log(min));

export const priceLabel = (lot: Lot) => `${money(lot.price)}${NBSP}${lot.market === "sale" ? "$" : PER_MONTH}`;

// /for-owners/ (site-pages.txt 310–321). Step 5: the unsourced «99 %» sentence is left out (W-I003).
export const OWNER_STEPS = [
  { title: "Сформуємо правильну стартову вартість", text: "Проведемо аналітику ринку та визначимо аргументовану вартість об'єкта, що дозволить прискорити продаж або здачу в оренду.", key: true },
  { title: "Зробимо професійну фото- та відеозйомку", text: "Наш фотограф зробить найкращі професійні кадри вашого об'єкта, що дасть змогу залучити максимальну кількість покупців." },
  { title: "Запустимо рекламу за допомогою новітніх digital-технологій", text: "Визначимо цільову аудиторію, під яку пропишемо опис об'єкта, що продає, і запустимо рекламну кампанію з використанням digital-інструментів." },
  { title: "Приведемо тільки потенційних покупців", text: "Наша ціль: продати або здати в оренду ваш об'єкт, а не показати його. Ми працюємо на якість, а не на кількість." },
  { title: "Проведемо переговори та відстоїмо ваші інтереси", text: "Найважливіший процес угоди: переговори, і ми є експертами в цьому." },
  { title: "Юридичний супровід угоди", text: "Наш юридичний відділ перевірить та підготує всі документи для укладання безпечної угоди.", key: true },
];

// /service/ (site-pages.txt 262–273).
export const MANAGEMENT = [
  "Пошук орендарів і комунікація з ними",
  "Отримання орендної плати та передача власнику",
  "Своєчасна оплата комунальних послуг",
  "Клінінг перед здачею та після виїзду орендарів",
  "Організація ремонтних робіт",
  "Цілодобовий зв'язок з персональним менеджером",
];

// Housing complexes from the homepage menu (site-pages.txt 92–113) with renders from design/client-media.
export const COMPLEXES = [
  { name: "Новопечерські Липки", base: "lypky", alt: "Висотні будинки ЖК Новопечерські Липки із зеленим двором" },
  { name: "Taryan Towers", base: "taryan-towers", alt: "Три вежі ЖК Taryan Towers з підсвіткою на тлі вечірнього Києва" },
  { name: "NVER", base: "nver", alt: "Дві скляні вежі ЖК NVER, з'єднані переходом на верхніх поверхах" },
  { name: "The Light", base: "the-light", alt: "Пішохідна вулиця з терасами кафе біля висотки ЖК The Light" },
  { name: "Stanford", base: "stanford", alt: "Цегляний будинок ЖК Stanford з класичним фасадом" },
  { name: "Maxima Residence", base: "maxima-residence", alt: "Висотні корпуси ЖК Maxima Residence серед дерев" },
  { name: "Nordica Residence", base: "nordica-residence", alt: "Вежі ЖК Nordica Residence над зеленим масивом" },
  { name: "Rybalsky", base: "rybalsky", alt: "Набережна з будинками ЖК Rybalsky та мостом на горизонті" },
  { name: "Illinsky House", base: "illinsky-house", alt: "Світлий кам'яний фасад клубного будинку Illinsky House" },
];

// /about-company/ (site-pages.txt 179–181).
export const TIMELINE = [
  { year: "2018", place: "Київ", text: "Засновано агентство" },
  { year: "2022", place: "Польща", text: "Відкрито офіс" },
  { year: "2022", place: "ОАЕ", text: "Відкрито офіс" },
  { year: "2024", place: "Іспанія", text: "Відкрито офіс" },
];

// Only wording that matches on the homepage and /about-company/ (W-F007, W-F008); no «№1».
export const AWARDS = [
  { year: "2024", org: "International Property Awards", title: "Best International Real Estate Agency 2-4 Offices" },
  { year: "2022", org: "European Property Awards", title: "Best Real Estate Agency 5-20 Offices Europe" },
  { year: "з 2021", org: "European Property Awards", title: "Переможець у категорії Real Estate Agency 5-20 Offices Ukraine" },
  { year: "2025", org: "Ukrainian Business Award", title: "Бізнес року 2025" },
];

// /about-company/ (site-pages.txt 210–218).
export const STANDARDS = [
  { word: "Відповідальність", text: "Кожна рекомендація має обґрунтування" },
  { word: "Надійність", text: "Працюємо на результат у часі" },
  { word: "Прозорість", text: "Ви розумієте кожен етап роботи" },
  { word: "Конфіденційність", text: "Дані клієнтів не виходять за межі команди" },
];

// client.json company.contacts.addresses (W-F004).
export const OFFICES = [
  { name: "Липки", address: "вул. Андрія Верхогляда, 18" },
  { name: "Оболонь", address: "просп. Володимира Івасюка, 4" },
  { name: "Бульвар Фонтанів", address: "вул. Саперне Поле, 3" },
  { name: "Stanford", address: "вул. Преславинська, 31/11" },
].map((o) => ({ ...o, map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Київ, ${o.address}`)}` }));

export const NAV = [
  { href: "#objects", label: "Об'єкти" },
  { href: "#owners", label: "Власникам" },
  { href: "#investors", label: "Інвесторам" },
  { href: "#trust", label: "Про агентство" },
  { href: "#contacts", label: "Офіси" },
];

export const CATEGORIES = ["Будинки", "Комерційна нерухомість", "Земельні ділянки", "Котеджні містечка", "Новобудови"];
