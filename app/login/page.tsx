'use client';
import { FormEvent, useState } from 'react';
import { signIn } from 'next-auth/react';
import s from '@/components/filfil/filfil.module.css';

export default function Login() {
  const [error, setError] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const res = await signIn('credentials', { email: f.get('email'), password: f.get('password'), redirect: false });
    if (res?.ok) window.location.href = '/dashboard';
    else setError(true);
  }
  return (
    <main className={s.site} dir="rtl" style={{ display: 'grid', placeItems: 'center', padding: '1rem' }}>
      <form className={s.form} onSubmit={submit} style={{ width: 'min(100%,360px)' }}>
        <h2 className={s.wide}>دخول الإدارة</h2>
        <label className={s.wide}>الإيميل<input name="email" type="email" required /></label>
        <label className={s.wide}>كلمة السر<input name="password" type="password" required /></label>
        <button className={`${s.btn} ${s.wide}`}>دخول</button>
        {error && <p className={s.wide} role="alert">تعذّر الدخول. تأكد من البيانات أو انتظر 5 دقائق.</p>}
      </form>
    </main>
  );
}
