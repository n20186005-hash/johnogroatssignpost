import { getLocale } from 'next-intl/server';
import { officialForecastUrl } from '@/lib/weather';

const forecastCopy = {
  "en": {
    "heading": "Weather and sea conditions",
    "intro": "Check the regional forecast before visiting the exposed coast.",
    "link": "Met Office forecast for Wick John O’ Groats Airport",
    "privacy": "This site does not automatically request weather data. If you follow an external link, the destination’s privacy policy applies."
  },
  "zh": {
    "heading": "天气与海况",
    "intro": "这段海岸无遮蔽，出发前请查看地区预报。",
    "link": "英国气象局：威克约翰奥格罗茨机场预报",
    "privacy": "本站不会自动请求天气数据。打开外部链接后，适用目标网站的隐私政策。"
  }
};

export default async function WeatherSection() {
  const locale = await getLocale();
  const copy = forecastCopy[locale as keyof typeof forecastCopy] ?? forecastCopy.en;
  return (
    <section id="weather" className="section-padding">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-3">{copy.heading}</h2>
        <p className="mb-4">{copy.intro}</p>
        <ul className="space-y-2">
          <li><a className="underline underline-offset-4" href={officialForecastUrl} rel="noreferrer">{copy.link}</a></li>
        </ul>
        <p className="mt-4 text-sm" style={{ color: 'var(--text-muted)' }}>{copy.privacy}</p>
      </div>
    </section>
  );
}
