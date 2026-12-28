import { Cairo } from 'next/font/google';

import { Nav } from '@/components/filfil/client';
import { config, getLang, getT } from '@/lib/filfil';
import s from '@/components/filfil/filfil.module.css';

const font = { variable: '' };

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const t = await getT();
  return (
    <div className={`${s.site} ${font.variable}`} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Nav t={t} lang={lang} />
      {children}
      <footer className={s.footer}>
        <div><strong>FELFEL</strong><small>{t.desc}</small><small>© {new Date().getFullYear()} FELFEL. {t.rights}</small></div>
        <div>{['about', 'services', 'team', 'contact'].map((id, i) => <a key={id} href={`/#${id}`}>{t.nav[i + 1]}</a>)}</div>
        <div>{t.services.map(([x]) => <a key={x} href="/#services">{x}</a>)}</div>
        <div>
          {Object.entries(config.socials).map(([n, url]) => url ? <a key={n} href={url} rel="noopener noreferrer" target="_blank">{n}</a> : <small key={n}>{n}</small>)}
          <a href="/privacy">{t.privacy}</a><a href="/terms">{t.terms}</a>
        </div>
      </footer>
    </div>
  );
}
