import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import TopicPage, { TOPIC_SLUGS, type TopicKey } from '@/components/TopicPage';
import { hreflangAlternates, localizedUrl } from '@/lib/site';

const KEY: TopicKey = 'visitJohnOGroats';
const slug = TOPIC_SLUGS[KEY];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default as any;
  const topic = messages?.topics?.[KEY] ?? {};
  const selfUrl = localizedUrl(locale, `/${slug}`);

  return {
    title: topic.title ?? 'John o’ Groats Signpost',
    description: topic.intro ?? '',
    alternates: {
      canonical: selfUrl,
      languages: hreflangAlternates(`/${slug}`),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TopicPage topicKey={KEY} />;
}
