import { getMessages } from '@/lib/db';
import { updateMessage } from './actions';
import { Delete } from './ui';

export const dynamic = 'force-dynamic';
const labels: Record<string, string> = { new: 'جديدة', read: 'مقروءة', replied: 'تم الرد' };

export default async function Dashboard({ searchParams: query }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const searchParams = await query;
  let all: any[];
  try {
    all = await (await getMessages()).find().sort({ createdAt: -1 }).limit(1000).toArray();
  } catch {
    return <div className="alert alert-danger">تعذّر الاتصال بقاعدة البيانات. تأكد من قيمة MONGODB_URI.</div>;
  }
  const q = (searchParams.q || '').toLowerCase();
  const rows = all.filter((m) => (!searchParams.status || m.status === searchParams.status) && `${m.name} ${m.email} ${m.company || ''} ${m.message}`.toLowerCase().includes(q));
  const day = (d: Date) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'Asia/Amman' });
  const days = Array.from({ length: 14 }, (_, i) => day(new Date(Date.now() - (13 - i) * 864e5)));
  const perDay = days.map((d) => all.filter((m) => day(m.createdAt) === d).length);
  const max = Math.max(1, ...perDay);
  const count = (s: string) => all.filter((m) => m.status === s).length;
  const stats = [['كل الرسائل', all.length, 'inbox'], ['جديدة', count('new'), 'envelope'], ['تم الرد', count('replied'), 'check'], ['آخر 7 أيام', perDay.slice(7).reduce((a, b) => a + b, 0), 'calendar']] as const;
  const services = Object.entries(all.reduce<Record<string, number>>((o, m) => ({ ...o, [m.service || 'غير محدد']: (o[m.service || 'غير محدد'] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
  return (
    <>
      <div className="row">{stats.map(([label, n, icon]) => <div className="col-lg-3 col-6" key={label}><div className="small-box"><div className="inner"><h3>{n}</h3><p>{label}</p></div><div className="icon"><i className={`fas fa-${icon}`} /></div></div></div>)}</div>
      <div className="row">
        <div className="col-lg-8"><div className="card"><div className="card-body"><h5>الرسائل خلال 14 يوماً</h5>
          <div dir="ltr" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 160 }}>{perDay.map((n, i) => <div key={days[i]} title={`${days[i]}: ${n}`} style={{ flex: 1, height: `${(n / max) * 100}%`, minHeight: 3, background: '#e31b23' }} />)}</div>
        </div></div></div>
        <div className="col-lg-4"><div className="card"><div className="card-body"><h5>الخدمات المطلوبة</h5>{services.map(([name, n]) => <div className="d-flex justify-content-between py-1" key={name}><span>{name}</span><span className="badge badge-danger">{n}</span></div>)}</div></div></div>
      </div>
      <div className="card"><div className="card-body">
        <form className="d-flex mb-3">{searchParams.status && <input type="hidden" name="status" value={searchParams.status} />}<input className="form-control" name="q" defaultValue={searchParams.q} placeholder="ابحث بالاسم أو الإيميل أو النص" /><button className="btn btn-danger mr-2">بحث</button></form>
        <div className="table-responsive"><table className="table">
          <thead><tr><th>المرسل</th><th>الخدمة</th><th>الرسالة</th><th>الحالة</th><th>إجراءات</th></tr></thead>
          <tbody>
            {rows.slice(0, 100).map((m) => (
              <tr key={String(m._id)}>
                <td>{m.name}<br /><a href={`mailto:${encodeURIComponent(m.email)}`} className="text-danger">{m.email}</a><br /><small>{m.company} {day(m.createdAt)}</small></td>
                <td>{m.service}</td>
                <td style={{ whiteSpace: 'pre-wrap', minWidth: 240 }}>{m.message}</td>
                <td>{labels[m.status] || m.status}</td>
                <td><form action={updateMessage} className="d-flex" style={{ gap: 4 }}><input type="hidden" name="id" value={String(m._id)} />
                  <button name="action" value="read" className="btn btn-xs btn-outline-light">مقروءة</button>
                  <button name="action" value="replied" className="btn btn-xs btn-danger">تم الرد</button><Delete />
                </form></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} className="text-center">لا توجد رسائل</td></tr>}
          </tbody>
        </table></div>
      </div></div>
    </>
  );
}
