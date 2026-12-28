'use client';
import { useEffect } from 'react';
import s from './filfil.module.css';

export function Effects() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.animate([{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 700, delay: i * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('main h1, main h2, main section p, main article, main li, main form, main h3').forEach((el) => io.observe(el));
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(`.${s.card}`);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - r.left}px`);
      card.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move);
    return () => { io.disconnect(); document.removeEventListener('pointermove', move); };
  }, []);
  return <div className={s.progress} aria-hidden />;
}
