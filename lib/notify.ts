type Message = { name: string; email: string; company: string; service: string; message: string };

// Sends a plain-text notification. A failure is logged and never blocks saving the message.
export async function notify(m: Message) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: 'FELFEL Website <onboarding@resend.dev>',
        to: process.env.NOTIFY_EMAIL || 'felfel.startup@gmail.com',
        reply_to: m.email,
        subject: `رسالة جديدة من الموقع: ${m.name.replace(/\s+/g, ' ').slice(0, 80)}`,
        text: `الاسم: ${m.name}\nالإيميل: ${m.email}\nالشركة: ${m.company}\nالخدمة: ${m.service}\n\n${m.message}`,
      }),
    });
    if (!res.ok) console.error('Email notification failed', res.status, await res.text());
  } catch (e) {
    console.error('Email notification failed', e instanceof Error ? e.message : e);
  }
}
