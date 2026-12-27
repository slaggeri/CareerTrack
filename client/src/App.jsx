import { useCallback, useEffect, useMemo, useState } from 'react';
import { BriefcaseBusiness, Plus, Search, LayoutDashboard, CalendarDays, TrendingUp, Users, MoreHorizontal, Pencil, Trash2, ExternalLink, Menu, X, RefreshCw } from 'lucide-react';
import ApplicationForm from './components/ApplicationForm';
import { api } from './services/api';

const statuses = ['All statuses', 'Applied', 'Shortlisted', 'Interview', 'Offered', 'Rejected'];
const statusClass = s => `status status-${s.toLowerCase()}`;
const dateText = value => value ? new Date(`${value.slice(0, 10)}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

function StatCard({ label, value, icon: Icon, tone, hint }) { return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value ?? '—'}</div><div className="stat-hint">{hint}</div></article>; }

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ total: 0, Applied: 0, Shortlisted: 0, Interview: 0, Offered: 0, Rejected: 0 });
  const [search, setSearch] = useState(''); const [status, setStatus] = useState('All statuses');
  const [modal, setModal] = useState(null); const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [list, summary] = await Promise.all([api.list({ search, status: status === 'All statuses' ? '' : status }), api.stats()]);
      setApplications(list.data); setStats(summary.data);
    } catch (err) { setError(`${err.message} Check that the API server and MongoDB are running.`); }
    finally { setLoading(false); }
  }, [search, status]);
  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [load]);
  const upcoming = useMemo(() => applications.filter(a => a.interviewDate && new Date(a.interviewDate) >= new Date(new Date().toDateString())).length, [applications]);

  const save = async data => {
    setSaving(true);
    try { if (modal?._id) await api.update(modal._id, data); else await api.create(data); setModal(null); setNotice(modal?._id ? 'Application updated successfully.' : 'Application added successfully.'); await load(); }
    finally { setSaving(false); }
  };
  const remove = async app => {
    if (!window.confirm(`Delete the ${app.role} application at ${app.company}?`)) return;
    try { await api.remove(app._id); setNotice('Application deleted.'); await load(); } catch (err) { setError(err.message); }
  };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><BriefcaseBusiness size={21}/></div><span>career<span className="brand-accent">track</span></span><button className="mobile-close icon-btn" onClick={() => setMobileNav(false)}><X/></button></div>
      <div className="workspace-label">WORKSPACE</div><button className="nav-link active"><LayoutDashboard size={18}/> Overview</button><button className="nav-link" onClick={() => { setStatus('All statuses'); setMobileNav(false); }}><BriefcaseBusiness size={18}/> Applications <span className="nav-count">{stats.total}</span></button><div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><TrendingUp size={17}/></div><strong>Stay on track</strong><p>Small steps today lead to your next opportunity.</p></div><div className="profile"><div className="avatar">SK</div><div><strong>My workspace</strong><span>Job search tracker</span></div><MoreHorizontal size={19}/></div></div>
    </aside>
    {mobileNav && <div className="mobile-overlay" onClick={() => setMobileNav(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu icon-btn" onClick={() => setMobileNav(true)}><Menu/></button><div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div><div className="topbar-right"><span className="today-label"><CalendarDays size={15}/>{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span><div className="avatar avatar-small">SK</div></div></header>
      <div className="content">
        <section className="welcome-row"><div><p className="eyebrow">YOUR CAREER, ORGANIZED</p><h1>Application overview</h1><p className="subheading">Keep every opportunity moving forward.</p></div><button className="btn btn-primary" onClick={() => setModal({})}><Plus size={18}/> Add application</button></section>
        {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')}>Dismiss</button></div>}
        <section className="stats-grid"><StatCard label="Total applications" value={stats.total} icon={BriefcaseBusiness} tone="blue" hint="All tracked opportunities"/><StatCard label="In progress" value={stats.Applied + stats.Shortlisted + stats.Interview} icon={TrendingUp} tone="purple" hint="Applied, shortlisted or interview"/><StatCard label="Interviews" value={stats.Interview} icon={CalendarDays} tone="orange" hint={`${upcoming} upcoming in current results`}/><StatCard label="Offers received" value={stats.Offered} icon={Users} tone="green" hint="Celebrate your progress"/></section>
        <section className="table-panel"><div className="panel-heading"><div><h2>Recent applications</h2><p>Manage and follow up on your job opportunities.</p></div><span className="result-count">{applications.length} records</span></div>
          <div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company, role or location..." aria-label="Search applications"/></div><select className="filter-select" value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status">{statuses.map(s => <option key={s}>{s}</option>)}</select><button className="icon-btn refresh-btn" onClick={load} title="Refresh"><RefreshCw size={17}/></button></div>
          {error && <div className="error-banner">{error}<button onClick={load}>Retry</button></div>}
          <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>TYPE</th><th>APPLIED DATE</th><th>STATUS</th><th>INTERVIEW</th><th></th></tr></thead><tbody>
            {loading ? <tr><td colSpan="6" className="empty-state">Loading applications...</td></tr> : applications.length === 0 ? <tr><td colSpan="6" className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={24}/></div><strong>No applications found</strong><span>{search || status !== 'All statuses' ? 'Try changing your search or filter.' : 'Add your first application to get started.'}</span>{!search && status === 'All statuses' && <button className="btn btn-primary btn-small" onClick={() => setModal({})}><Plus size={15}/> Add application</button>}</td></tr> : applications.map(app => <tr key={app._id}><td><div className="company-cell"><div className="company-logo">{app.company.slice(0, 1).toUpperCase()}</div><div><strong>{app.company}</strong><span>{app.role}{app.location ? ` · ${app.location}` : ''}</span></div></div></td><td>{app.jobType}</td><td>{dateText(app.appliedDate)}</td><td><span className={statusClass(app.status)}>{app.status}</span></td><td>{dateText(app.interviewDate)}</td><td><div className="row-actions">{app.jobUrl && <a href={app.jobUrl} target="_blank" rel="noreferrer" className="icon-btn" title="Open job link"><ExternalLink size={16}/></a>}<button className="icon-btn" onClick={() => setModal(app)} title="Edit"><Pencil size={16}/></button><button className="icon-btn danger-hover" onClick={() => remove(app)} title="Delete"><Trash2 size={16}/></button></div></td></tr>)}
          </tbody></table></div>
          <div className="table-footer"><span>Showing {applications.length} application{applications.length === 1 ? '' : 's'}</span><span>CareerTrack · Make your next move</span></div>
        </section>
        <footer className="footer">Built to keep your job search focused. <span>CareerTrack © {new Date().getFullYear()}</span></footer>
      </div>
    </main>
    {modal && <ApplicationForm initial={modal._id ? modal : null} onClose={() => setModal(null)} onSave={save} saving={saving}/>}
  </div>;
}
