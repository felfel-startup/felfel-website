'use client';
import { FormEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import type { T } from '@/lib/filfil';
import s from './filfil.module.css';

const ids = ['home', 'about', 'services', 'team', 'contact'];

export function Nav({ t, lang }: { t: T; lang: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  const toggle = () => {
    document.cookie = `lang=${lang === 'ar' ? 'en' : 'ar'};path=/;max-age=31536000;samesite=lax`;
    window.location.reload();
  };
  return (
    <header className={s.nav}>
      <a href="/" className={s.brand}><Image src="/filfil-logo.png" alt="" width={40} height={38} />FELFEL</a>
      <button className={s.menu} aria-expanded={open} onClick={() => setOpen(!open)}>{t.menu}</button>
      <nav className={open ? s.open : ''} onClick={() => setOpen(false)}>
        {ids.map((id, i) => <a key={id} href={`/#${id}`}>{t.nav[i]}</a>)}
        <button onClick={toggle} lang={lang === 'ar' ? 'en' : 'ar'}>{lang === 'ar' ? 'English' : 'العربية'}</button>
        <a href="/#contact" className={s.btn}>{t.cta}</a>
      </nav>
    </header>
  );
}

export function Form({ t, email }: { t: T; email: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error();
      form.reset();
      setState('sent');
    } catch {
      setState('failed');
    }
  }
  return (
    <form className={s.form} onSubmit={submit}>
      {['name', 'email', 'company'].map((n, i) => (
        <label key={n}>{t.fields[i]}<input name={n} type={n === 'email' ? 'email' : 'text'} required={n !== 'company'} maxLength={120} /></label>
      ))}
      <label>{t.fields[3]}<select name="service">{t.services.map(([x]) => <option key={x}>{x}</option>)}</select></label>
      <label className={s.wide}>{t.fields[4]}<textarea name="message" rows={5} required maxLength={3000} /></label>
      <button className={s.btn} disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
      <p role="status">{state === 'sent' && t.sent}{state === 'failed' && <>{t.failed} <a href={`mailto:${email}`}>{email}</a></>}</p>
    </form>
  );
}
