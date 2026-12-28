import Image from 'next/image';
import { AppWindow, Bot, Compass, Database, Globe, Headset, PenTool, Smartphone, Workflow } from 'lucide-react';
import { Effects } from '@/components/filfil/effects';
import { Form } from '@/components/filfil/client';
import { config, getLang, getT } from '@/lib/filfil';
import s from '@/components/filfil/filfil.module.css';

export async function generateMetadata() { const t = await getT();
  const lang = await getLang(); return { title: t.title, description: t.desc }; }
const icons = [AppWindow, Globe, Smartphone, Bot, Workflow, PenTool, Database, Compass, Headset];

export default async function Home() {
  const t = await getT();
  const lang = await getLang();
  return (
    <main>
      <Effects />
      <section id="home" className={s.hero}>
        <div>
          <span className={s.tag}>{t.tag}</span>
          <h1>{t.h1}</h1>
          <p className={s.lead}>{t.sub}</p>
          <a className={s.btn} href="#contact">{t.talk}</a><a className={s.ghost} href="#services">{t.nav[2]}</a>
          <ul className={s.pillars}>{[1, 3, 4, 8].map((i) => <li key={i}>{t.services[i][0]}</li>)}</ul>
        </div>
        <div className={s.stage}>
          <b /><b /><b />
          <Image src="/filfil-logo.png" alt="FELFEL" width={650} height={620} priority />
          {['</>', 'AI', '{ }', 'UI'].map((x) => <span key={x} dir="ltr">{x}</span>)}
        </div>
      </section>
      <section id="about">
        <h2>{t.aboutH}</h2>
        <div className={s.grid}>{t.about.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      </section>
      <section id="services">
        <h2>{t.servicesH}</h2>
        <div className={s.grid}>{t.services.map(([h, p], i) => {
          const Icon = icons[i];
          return <div className={s.card} key={h}><span className={s.num}>{String(i + 1).padStart(2, '0')}</span><Icon className={s.icon} aria-hidden /><h3>{h}</h3><p>{p}</p></div>;
        })}</div>
      </section>
      <section>
        <h2>{t.whyH}</h2>
        <div className={s.grid}>{t.why.map((x) => <h3 className={s.card} key={x}>{x}</h3>)}</div>
      </section>
      <section>
        <h2>{t.processH}</h2>
        <ol className={s.steps}>{t.process.map((x) => <li key={x}>{x}</li>)}</ol>
      </section>
      <section id="team">
        <h2>{t.teamH}</h2>
        <div className={s.grid}>{config.team.map((m) => (
          <article className={`${s.card} ${s.person}`} key={m.role}>
            <img src={m.photo} alt="" width={140} height={140} />
            <h3>{lang === "ar" ? m.ar : m.en}</h3><p dir="ltr">{m.role}</p>
          </article>
        ))}</div>
      </section>
      <div className={s.band}><h2>{t.tag}</h2><a href="#contact">{t.cta}</a></div>
      <section id="contact" className={s.contact}>
        <div>
          <h2>{t.contactH}</h2>
          <p><a href={`mailto:${config.email}`}>{config.email}</a></p>
          {Object.entries(config.socials).map(([n, url]) => <a key={n} className={s.ghost} href={url} target="_blank" rel="noopener noreferrer">{n}</a>)}
        </div>
        <Form t={t} email={config.email} />
      </section>
    </main>
  );
}
