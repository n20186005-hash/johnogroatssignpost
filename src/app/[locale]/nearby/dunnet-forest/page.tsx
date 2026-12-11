import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import NearbyLayout from '@/components/NearbyLayout';
import { routing, type Locale } from '@/i18n/routing';
import { faqPageSchema, hreflangAlternates, localizedUrl, ORIGIN } from '@/lib/site';

type Props = { params: Promise<{ locale: Locale }> };
const path = '/nearby/dunnet-forest';
const map = 'https://www.google.com/maps/dir/?api=1&destination=58.6094487%2C-3.343121';
const trails = 'https://dunnetcommunityforest.org/wp-content/uploads/2023/11/footpaths-and-compartments-2019-web-compressed-1.pdf';
const sources = [
  ['Dunnet Forestry Trust — visiting the forest', 'https://dunnetcommunityforest.org/your-forest/'],
  ['Dunnet Forestry Trust — woodland history', 'https://dunnetcommunityforest.org/about-me/'],
  ['Dunnet Forestry Trust — community ownership', 'https://dunnetcommunityforest.org/'],
  ['Venture North — arrival and nearby facilities', 'https://www.venture-north.co.uk/listing/dunnet-community-forest/'],
  ['Caithness Broch Project — forest entrance and walking options', 'https://www.thebrochproject.co.uk/locations/dunnet-forest'],
];
const copy = {
  en: {
    name: 'Dunnet Community Forest',
    description: 'Find the forest entrance, choose a woodland trail and plan a stop among sculptures near Dunnet Bay, with parking, accessibility and storm advice.',
    intro: 'A woodland stop between the north-coast headlands: Dunnet Community Forest offers a different visit from the beach at Dunnet Bay. Start with a short walk rather than trying to cover every path. The community owns the forest and Dunnet Forestry Trust manages it.',
    sections: [
      ['Arrival and facilities', 'Use the forest car park off the A836 between Dunnet and Castletown. From John o’ Groats, plan the road journey along the north coast before setting off. Venture North identifies public toilets at the separate Dunnet Beach car park beside the campsite; do not assume they are at the forest entrance or open at all times. Bring drinking water and check your onward transport before leaving the car park.'],
      ['Choose your walk', 'Consult the Trust’s trail map at the entrance. The red trail is the all-abilities option with a firm, even surface. The yellow trail has longer walking options and resting places, while the blue trail is shared with horses. Follow the current signs: forestry work can change which paths are available. A route described as accessible does not guarantee that every woodland path suits every mobility aid.'],
      ['Things to look for', 'The roundhouse, log cabin and carved figures make useful stopping points for a family walk. Choose a few features on the map rather than promising children a visit to everything. Stop for photographs beside a carving or with the roundhouse in the background, keeping the path clear and respecting any barriers.'],
      ['How the woodland developed', 'The Forestry Commission bought the land in 1954 to test tree planting on poor soils. Conifers formed much of the original planting. Later path improvements helped turn the plantation into a recreation space. Community ownership followed an asset transfer in 2020/2021; the Trust now works towards a mixed woodland while maintaining its local educational and recreational role.'],
      ['Plan a north-coast day', 'Treat the forest, Dunnet Bay and Dunnet Head as separate stops. Check the weather before deciding their order, and use the same-language guides below for each destination. Thurso is a possible overnight base for this part of the coast; arrange accommodation and meals separately. A forest visit involves no ferry, and this guide supplies no sailing timetable.'],
    ],
    faq: [
      ['Which entrance should I use?', 'Follow signs for Dunnet Forest’s own public car park on the A836, between Dunnet and Castletown. The directions link below uses the entrance coordinates published by Caithness Broch Project.'],
      ['Is it open in winter?', 'The Trust describes year-round public access. Visit in daylight and obey closures; it explicitly advises staying out during storms and immediately afterwards because trees may fall.'],
      ['Is there a parking charge?', 'Venture North lists free parking. This is a public woodland walk rather than a timed museum visit; check the Trust separately for organised activities and any participation conditions.'],
      ['Which path is best for limited mobility?', 'Start by checking the red all-abilities trail. Its hard, even surface is the Trust’s designated accessible option; ask the Trust about current conditions if surface, gradient or equipment needs determine whether you can visit.'],
      ['Where are the toilets?', 'The regional tourism listing points to public toilets at the Dunnet Beach car park by the campsite, separate from the forest car park. Check availability before relying on them.'],
      ['Can children find play features?', 'The Trust lists a play area near the log cabin and a dinosaur trail. Use its map and current signs, supervise children, and avoid timber stacks and active forestry areas.'],
      ['Are the paths only for walkers?', 'No. Some routes are shared with cyclists or horses. Keep alert at junctions, give riders room and follow the waymarks for your activity.'],
      ['Can I have a barbecue?', 'No. The Trust prohibits fires and barbecues. Bring food that needs no cooking, take litter away and keep access clear for forestry vehicles.'],
    ],
    checked: 'Sources checked 11 December 2026. Check the Trust’s latest notices before travelling.',
    photo: 'Historical view of the forest boundary, photographed 12 February 2008; it does not show the current accessible trail.',
  },
  zh: {
    name: '邓尼特社区森林',
    description: '邓尼特社区森林入口、步道选择与木雕看点指南，附停车、无障碍步道、周边厕所和风暴避行说明。',
    intro: '在北岸海岬之间，邓尼特社区森林适合安排一次林间步行，与邓尼特海湾的沙滩游览不同。初次到访可先走一段短路，不必把所有小径走完。森林由社区拥有，由 Dunnet Forestry Trust 管理。',
    sections: [
      ['入口与设施', '从邓尼特和卡斯尔敦之间的 A836 公路进入森林专用公共停车场。从约翰奥格罗茨出发，可先规划沿北岸公路前往的行程。Venture North 将公共厕所列在海湾露营地旁的邓尼特海滩停车场，那里与森林入口停车场不同；不要假设入口就有厕所，也不要假设厕所全天开放。带好饮水，并在离开停车场前确认后续交通。'],
      ['选择适合自己的步道', '先看管理方的入口步道图。红线是硬质、较平整的全能力步道；黄线提供较长的步行选择和休息点，蓝线会与骑马者共用。以当天路标为准，林业作业可能改变可通行路线。“无障碍”不代表森林内每条小径都适合所有轮椅或助行设备。'],
      ['沿途看点与拍照', '圆屋、小木屋和木雕适合作为亲子步行的停靠点。先在地图上选几个目标，不必向孩子承诺每个设施都能走到。可在木雕旁，或以圆屋为背景拍照，但要让出通道并遵守围挡。'],
      ['从试验林到社区空间', '林业委员会于 1954 年购入土地，尝试在贫瘠土壤上植树，早期种植以针叶树为主。后来的步道改善使林地逐步成为休闲空间。2020／2021 年的资产转移让森林归社区所有；管理信托在维护教育和休闲用途的同时，推动林地向混合林发展。'],
      ['如何安排北岸行程', '把森林、邓尼特海湾和邓尼特角视为三个独立停靠点，先看天气再决定顺序，下方提供同语言指南。若需过夜，瑟索可作为这一段北岸的住宿候选，房间与餐食需另行安排。森林游览不涉及轮渡，本页不提供船期。'],
    ],
    faq: [
      ['应从哪个入口进入？', '沿 A836 在邓尼特与卡斯尔敦之间寻找森林专用公共停车场标识。下方导航采用 Caithness Broch Project 公布的森林入口坐标。'],
      ['冬季也能进去吗？', '管理方说明森林全年提供公共通行。建议白天到访并遵守封闭标识；风暴期间和刚过后不要入林，因为树木可能折断或倒下。'],
      ['停车收费吗？', 'Venture North 列出的停车安排为免费。普通游览是公共林地步行，不是定时入场的博物馆；如参加组织活动，需另向信托确认条件。'],
      ['行动不便者应选哪条路？', '先了解红色全能力步道，管理方将其描述为硬质、较平整的路线。如坡度、路面或设备条件会影响出行，应提前向信托确认当天状况。'],
      ['厕所在哪里？', '地区旅游资料将公共厕所列在露营地旁的邓尼特海滩停车场，与森林停车场分开。若行程依赖厕所，请先确认可用情况。'],
      ['孩子能找到游乐设施吗？', '管理方列有小木屋附近的游乐区和恐龙主题小径。按地图及当天标识寻找，照看好孩子，远离木材堆和作业区。'],
      ['步道只供行人使用吗？', '不是，部分路段与自行车或马匹共用。交叉口注意观察，为骑马者留出空间，并遵循对应活动的路标。'],
      ['可以烧烤吗？', '不可以。管理方禁止生火和烧烤。可自备无需加热的食物，带走垃圾，并为林业车辆保持通道畅通。'],
    ],
    checked: '资料核对：2026 年 12 月 11 日。出发前请再看信托的最新公告。',
    photo: '森林边界历史照片，拍摄于 2008 年 2 月 12 日；并非现行无障碍步道的照片。',
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  const c = copy[locale];
  return { title: locale === 'zh' ? `${c.name}游览指南` : `${c.name} Visitor Guide`, description: c.description,
    alternates: { canonical: localizedUrl(locale, path), languages: hreflangAlternates(path) },
    openGraph: { title: locale === 'zh' ? `${c.name}游览指南` : `${c.name} Visitor Guide`, description: c.description, url: localizedUrl(locale, path), images: [{ url: `${ORIGIN}/nearby/dunnet-forest.jpg`, alt: c.name }] } };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const c = copy[locale];
  const zh = locale === 'zh';
  const faq = c.faq.map(([q, a]) => ({ q, a }));
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'TouristAttraction', name: c.name, url: localizedUrl(locale, path), hasMap: map,
      description: c.description, image: `${ORIGIN}/nearby/dunnet-forest.jpg` },
    faqPageSchema(faq),
  ] };
  return <NearbyLayout locale={locale}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <a href={`/${locale}/nearby`} className="underline">← {zh ? '周边景点' : 'Nearby attractions'}</a>
    <article className="space-y-8 mt-5">
      <div><h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">{c.name}</h1><p className="text-lg">{c.intro}</p></div>
      <p>Dunnet, Caithness, Scotland · <a className="underline" href={map}>{zh ? '森林入口 Google Maps 导航' : 'Google Maps directions to the forest entrance'}</a></p>
      <figure><img src="/nearby/dunnet-forest.jpg" alt={zh ? '石墙旁的邓尼特森林边界小径，2008 年' : 'Path beside a stone wall at the Dunnet Forest boundary, 2008'} width="640" height="480" className="w-full max-h-[28rem] object-contain rounded-xl" fetchPriority="high" />
        <figcaption className="text-sm mt-2">{c.photo} <a className="underline" href="https://commons.wikimedia.org/wiki/File:Dunnet_Forest_-_geograph.org.uk_-_688259.jpg">david glass / Geograph</a> · <a className="underline" href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></figcaption>
      </figure>
      {c.sections.map(([title, body]) => <section key={title} className="space-y-3"><h2 className="font-display text-2xl font-semibold">{title}</h2><p>{body}</p></section>)}
      <p><a className="underline" href={trails}>{zh ? '管理方森林步道图（PDF）' : 'The Trust’s forest trail map (PDF)'}</a></p>
      <section className="space-y-4" aria-labelledby="forest-faq"><h2 id="forest-faq" className="font-display text-2xl font-semibold">{zh ? '常见问题' : 'Frequently asked questions'}</h2>
        {faq.map(({q, a}) => <div key={q}><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}
      </section>
      <section className="space-y-3"><h2 className="font-display text-2xl font-semibold">{zh ? '资料与行前核对' : 'Sources and planning'}</h2><p>{c.checked}</p>
        <ul className="list-disc pl-5 space-y-2">{sources.map(([title, url]) => <li key={url}><a className="underline" href={url}>{title}</a></li>)}</ul>
      </section>
      <nav aria-label={zh ? '附近独立景点' : 'Separate nearby places'} className="flex flex-wrap gap-5">
        <a className="underline" href={`/${locale}/nearby/dunnet-bay`}>{zh ? '邓尼特海湾' : 'Dunnet Bay'}</a>
        <a className="underline" href={`/${locale}/nearby/dunnet-head`}>{zh ? '邓尼特角' : 'Dunnet Head'}</a>
        <a className="underline" href={`/${locale}/nearby`}>{zh ? '全部周边景点' : 'All nearby attractions'}</a>
      </nav>
    </article>
  </NearbyLayout>;
}
