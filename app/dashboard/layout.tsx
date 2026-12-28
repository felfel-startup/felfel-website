import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { Toggle } from './ui';

export const metadata = { title: 'FELFEL | لوحة التحكم', robots: { index: false, follow: false } };

const theme = `#dash,#dash .content-wrapper{background:#0b0b0c;color:#eee}#dash .main-header,#dash .main-sidebar,#dash .main-footer,#dash .card{background:#141416;border-color:#2a2a2e;color:#eee}
#dash .nav-link,#dash h1,#dash .brand-link{color:#eee}#dash .nav-sidebar .nav-link:hover,#dash .nav-sidebar .active{background:#e31b23;color:#fff}
#dash .card{border-top:3px solid #e31b23}#dash .table{color:#eee}#dash .table td,#dash .table th{border-color:#2a2a2e}
#dash .main-sidebar{left:auto;right:0;position:fixed;top:0;bottom:0}
@media(min-width:992px){#dash .content-wrapper,#dash .main-header,#dash .main-footer{margin-left:0!important;margin-right:250px!important}#dash.sidebar-collapse .content-wrapper,#dash.sidebar-collapse .main-header,#dash.sidebar-collapse .main-footer{margin-right:4.6rem!important}}
@media(max-width:991px){#dash .main-sidebar{margin:0!important;transform:translateX(100%);transition:transform .3s}#dash.sidebar-open .main-sidebar{transform:none}#dash .content-wrapper,#dash .main-header,#dash .main-footer{margin:0!important}}
#dash .small-box{background:linear-gradient(135deg,#e31b23,#5c0000);color:#fff;border-radius:12px}#dash .form-control{background:#0b0b0c;color:#eee;border-color:#2a2a2e}`;

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect('/login?callbackUrl=/dashboard');
  const links = [['/dashboard', 'chart-pie', 'الإحصائيات'], ['/dashboard?status=new', 'envelope', 'رسائل جديدة'], ['/dashboard?status=replied', 'check-double', 'تم الرد'], ['/', 'globe', 'عرض الموقع'], ['/api/auth/signout', 'sign-out-alt', 'تسجيل الخروج']];
  return (
    <>
      <link rel="stylesheet" href="/vendor/css/all.min.css" />
      <link rel="stylesheet" href="/vendor/css/adminlte.min.css" />
      <style dangerouslySetInnerHTML={{ __html: theme }} />
      <div id="dash" className="sidebar-mini" dir="rtl">
        <div className="wrapper">
          <nav className="main-header navbar navbar-expand"><Toggle /><span className="mr-auto">{session.user?.email}</span></nav>
          <aside className="main-sidebar sidebar-dark-danger">
            <a href="/dashboard" className="brand-link"><img src="/filfil-logo.png" alt="" width={33} height={31} className="brand-image" /><span className="brand-text font-weight-bold">FELFEL</span></a>
            <div className="sidebar">
              <ul className="nav nav-pills nav-sidebar flex-column mt-3">
                {links.map(([href, icon, label]) => <li className="nav-item" key={href}><a href={href} className="nav-link"><i className={`nav-icon fas fa-${icon}`} /><p>{label}</p></a></li>)}
              </ul>
            </div>
          </aside>
          <div className="content-wrapper p-3">{children}</div>
          <footer className="main-footer">© {new Date().getFullYear()} FELFEL</footer>
        </div>
      </div>
    </>
  );
}
