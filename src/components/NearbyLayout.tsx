import Footer from './Footer';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import type { Locale } from '@/i18n/routing';

export default function NearbyLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <>
    <header style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
        <a href={`/${locale}`} className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          {locale === 'zh' ? '约翰奥格罗茨路标' : 'John o’ Groats Signpost'}
        </a>
        <div className="flex items-center gap-2"><LanguageToggle /><ThemeToggle /></div>
      </div>
    </header>
    <main className="section-padding" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">{children}</div>
    </main>
    <Footer />
  </>;
}
