'use client';
export function Toggle() {
  return (
    <button className="btn nav-link" aria-label="القائمة" onClick={() => document.getElementById('dash')!.classList.toggle(window.innerWidth < 992 ? 'sidebar-open' : 'sidebar-collapse')}>
      <i className="fas fa-bars" />
    </button>
  );
}
export function Delete() {
  return (
    <button name="action" value="delete" className="btn btn-xs btn-outline-danger" title="حذف" onClick={(e) => { if (!confirm('حذف الرسالة نهائياً؟')) e.preventDefault(); }}>
      <i className="fas fa-trash" />
    </button>
  );
}
