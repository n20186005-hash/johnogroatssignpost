import entries from './nearby-data.json';
import photos from './nearby-photos.json';
import type { Locale } from '@/i18n/routing';

type Photo = { path: string; source: string; credit: string; license: string; licenseUrl: string };
const photoBySlug: Record<string, Photo | undefined> = photos;

export const nearbyPlaces = entries;

export function nearbyPhoto(slug: string) {
  return photoBySlug[slug];
}

export function placeMap(name: string, place: string, address: string) {
  const query = [name, address || place, 'Scotland'].join(', ');
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
}

export function nearbyCopy(locale: Locale) {
  return locale === 'zh' ? {
    index: '周边景点', description: '从约翰奥格罗茨出发，探索凯斯内斯和苏格兰远北的海岬、古迹、渔港与博物馆。',
    map: '在 Google 地图查看', reviews: '游客评分与评价', reviewLink: '在地图上查看该景点的最新评分和游客评价',
    info: '基础信息', location: '位置', manager: '管理与访客信息', hours: '开放时间', fee: '门票价格',
    transport: '交通指南', route: '游览路线', features: '看点与拍照', faq: '常见问题', source: '访客公告与开放信息',
    photo: '照片', arrive: '出发前在地图中定位景点，再按现场标识前往访客入口。',
    paidHours: '按运营方访客日历开放。出发前查看开放时段及预约安排。',
    openHours: '建议在日间到访，通行以现场标识为准。',
    paidFee: '按运营方公布的票价或预约条件入场。',
    openFee: '按现场入口告示确认通行及收费安排。',
    coastCare: '海岸地段以现场封闭标识为准。遇强风、浓雾或路面湿滑，缩短步行范围。',
    otherCare: '按现场标识行走，提前安排返程交通。',
    questions: ['从哪里开始游览？', '最值得看什么？', '什么时候去合适？', '需要买票或预约吗？', '从哪里看最新游客评价？'],
  } : {
    index: 'Nearby attractions', description: 'Explore headlands, archaeological sites, fishing harbours and museums in Caithness and the far north from John o’ Groats.',
    map: 'Open in Google Maps', reviews: 'Visitor ratings and reviews', reviewLink: 'See current ratings and visitor reviews for this place on Google Maps',
    info: 'At a glance', location: 'Location', manager: 'Management and visitor information', hours: 'Opening hours', fee: 'Admission',
    transport: 'Getting there', route: 'Visiting route', features: 'What to see and photograph', faq: 'Frequently asked questions', source: 'Visitor information and opening notices',
    photo: 'Photo', arrive: 'Find the site on the map before setting off, then follow local signs to the visitor entrance.',
    paidHours: 'Use the operator’s visitor calendar to check opening times and booking arrangements before travelling.',
    openHours: 'Visit in daylight and follow access signs at the site.',
    paidFee: 'Use the operator’s published prices or booking conditions.',
    openFee: 'Check access and any charges on the entrance signs.',
    coastCare: 'Follow coastal closure signs and shorten the walk in high winds, poor visibility or slippery conditions.',
    otherCare: 'Follow visitor signs and plan the return journey in advance.',
    questions: ['Where should I start?', 'What should I look for?', 'When should I go?', 'Do I need tickets or a booking?', 'Where can I read recent visitor reviews?'],
  };
}

const stays: Record<string, Record<Locale, string>> = {
  groats: {
    en: 'Stay near John o’ Groats for a morning on the headland or an early Gills Bay sailing. Wick is a practical base if you also plan to visit the east-coast castles and museums.',
    zh: '次日一早去岬角或赶吉尔斯湾的早班船，可住约翰奥格罗茨附近。还要参观东岸城堡和博物馆时，威克适合作为落脚点。',
  },
  wick: {
    en: 'Use Wick as a base for this part of the east coast. Put the indoor museum visit and exposed coastal stops on separate parts of the day so you can swap their order with the weather.',
    zh: '游览这一段东海岸可住威克。把室内博物馆和开阔海岸分别安排在一天的前后两段，方便随天气互换顺序。',
  },
  thurso: {
    en: 'Stay in Thurso to group the Scrabster, Dunnet and north-coast stops. For an early ferry, allow extra time to drive from your accommodation to the correct terminal.',
    zh: '住瑟索方便串联斯克拉布斯特、邓尼特和北岸景点。若搭早班渡轮，从住宿地到对应码头的车程要留出余量。',
  },
  dunbeath: {
    en: 'Look around Dunbeath or Helmsdale if you want to stop overnight along the A9. Check evening meal times before travelling between the smaller villages.',
    zh: '沿 A9 途中想住一晚，可在邓比斯或赫尔姆斯代尔找住宿。往返较小的村庄前，记得看晚餐供应时间。',
  },
  north: {
    en: 'Choose Thurso for a wider range of services or look near the route through Bettyhill and the far north. Plan the next morning’s drive or train before choosing your base.',
    zh: '希望餐饮和补给选择多一些，可住瑟索，也可沿贝蒂希尔及更北面的路线找住宿。先排好次日的车程或火车，再选落脚点。',
  },
  orkney: {
    en: 'St Margaret’s Hope is convenient for the South Ronaldsay ferry and Hoxa Head. For trips that also cover central Mainland, consider Kirkwall and allow time to drive back across the Churchill Barriers.',
    zh: '圣玛格丽特霍普适合衔接南罗纳尔赛岛渡轮和霍克萨角。还要去奥克尼主岛中部时，可考虑住柯克沃尔，同时给经丘吉尔堤道返程留时间。',
  },
};

export function nearbyStay(base: string, locale: Locale) {
  return stays[base][locale];
}

export const pentlandFerryStops = [
  'gills-bay-ferry-terminal', 'st-margarets-hope-ferry-terminal', 'hoxa-head', 'italian-chapel',
];
