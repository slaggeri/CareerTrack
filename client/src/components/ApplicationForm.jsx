import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { company: '', role: '', location: '', jobType: 'Full-time', status: 'Applied', appliedDate: new Date().toISOString().slice(0, 10), interviewDate: '', jobUrl: '', notes: '' };

export default function ApplicationForm({ initial, onClose, onSave, saving }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  useEffect(() => {
    if (initial) setForm({ ...empty, ...initial, appliedDate: initial.appliedDate?.slice(0, 10) || empty.appliedDate, interviewDate: initial.interviewDate?.slice(0, 10) || '' });
  }, [initial]);
  const change = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }));
  const submit = async e => {
    e.preventDefault(); setError('');
    if (!form.company.trim() || !form.role.trim()) return setError('Company and role are required.');
    try { await onSave({ ...form, company: form.company.trim(), role: form.role.trim(), interviewDate: form.interviewDate || null }); }
    catch (err) { setError(err.message); }
  };
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-heading"><div><p className="eyebrow">APPLICATION DETAILS</p><h2 id="form-title">{initial ? 'Update application' : 'Add application'}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={20}/></button></div>
      <form onSubmit={submit} className="application-form">
        <label>Company name *<input name="company" value={form.company} onChange={change} maxLength="100" placeholder="e.g. Frigga Cloud" required/></label>
        <label>Job role *<input name="role" value={form.role} onChange={change} maxLength="100" placeholder="e.g. Software Developer Intern" required/></label>
        <div className="form-grid"><label>Location<input name="location" value={form.location} onChange={change} placeholder="Hyderabad / Remote"/></label><label>Job type<select name="jobType" value={form.jobType} onChange={change}><option>Full-time</option><option>Internship</option><option>Contract</option><option>Part-time</option></select></label></div>
        <div className="form-grid"><label>Status<select name="status" value={form.status} onChange={change}><option>Applied</option><option>Shortlisted</option><option>Interview</option><option>Offered</option><option>Rejected</option></select></label><label>Applied date<input type="date" name="appliedDate" value={form.appliedDate} onChange={change}/></label></div>
        <div className="form-grid"><label>Interview date<input type="date" name="interviewDate" value={form.interviewDate} onChange={change}/></label><label>Job link<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://..."/></label></div>
        <label>Notes<textarea name="notes" value={form.notes} onChange={change} rows="3" maxLength="1000" placeholder="Recruiter details, preparation notes..."/></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions"><button type="button" className="btn btn-light" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : initial ? 'Save changes' : 'Add application'}</button></div>
      </form>
    </section>
  </div>;
}
