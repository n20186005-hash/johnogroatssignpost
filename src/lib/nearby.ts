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
