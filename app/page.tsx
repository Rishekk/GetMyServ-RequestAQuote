'use client';

import {useEffect, useState, type FormEvent} from 'react';
import {categories} from '../api/domain.js';

type RequestRow = {
  id: number; title: string; category: string; budget: string; city: string; quoteCount: number;
};
type Fields = Record<string, string>;
const money = new Intl.NumberFormat('en-AE', {maximumFractionDigits: 2});

export default function Board() {
  const [rows, setRows] = useState<RequestRow[]>([]);
  const [filter, setFilter] = useState('');
  const [revision, refresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState('');
  const [errors, setErrors] = useState<Fields>({});
  const [notice, setNotice] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setListError('');
      try {
        const query = filter ? '?' + new URLSearchParams({category:filter}) : '';
        const response = await fetch('/api/requests' + query, {signal:controller.signal, cache:'no-store'});
        if (!response.ok) throw new Error();
        const items = await response.json();
        if (!controller.signal.aborted) setRows(items);
      } catch {
        if (!controller.signal.aborted) setListError('Could not load requests. Check your connection and try again.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [filter, revision]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSaving(true);
    setErrors({});
    setNotice('');
    setSuccess('');
    try {
      const response = await fetch('/api/requests', {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) {
        const invalid = result.errors || {};
        setErrors(invalid);
        setNotice(result.message || 'Could not post the request.');
        (form.elements.namedItem(Object.keys(invalid)[0]) as HTMLElement | null)?.focus();
        return;
      }
      form.reset();
      setSuccess('Request posted.');
      if (filter && filter !== result.category) setFilter(result.category);
      refresh(n => n + 1);
    } catch {
      setNotice('Could not confirm the post. Refresh the board before trying again.');
    } finally {
      setSaving(false);
    }
  }

  function field(name: string) {
    return {id:name, name, 'aria-invalid':Boolean(errors[name]), 'aria-describedby':errors[name] ? name+'-error' : undefined};
  }
  function error(name: string) {
    return errors[name] && <small id={name+'-error'}>{errors[name]}</small>;
  }

  return <>
    <header><div className="brand"><b aria-hidden>↗</b> GetMyServ</div><span>Service workspace</span></header>
    <main>
      <div className="intro"><h1>Request board<span>.</span></h1>
        <p>Post a service request and track incoming quotes.</p></div>
      <div className="columns">
        <section className="board"><div className="board-head"><h2>Service requests</h2>
          <select aria-label="Filter by category" value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}
          </select></div>
          {loading ? <p role="status">Loading requests…</p> : listError ? <div role="alert">{listError} <button onClick={()=>refresh(n=>n+1)}>Retry</button></div> :
            rows.length === 0 ? <p>No requests {filter ? 'in this category' : 'yet'}.</p> :
            <ul>{rows.map(row=><li key={row.id}><div className="meta"><span className="tag">{row.category}</span><span>{row.city}</span></div>
              <h3>{row.title}</h3><div className="amount"><strong>AED {money.format(Number(row.budget))}</strong>
              <span>{row.quoteCount} {row.quoteCount===1?'quote':'quotes'}</span></div></li>)}</ul>}
        </section>
        <section className="form-panel"><h2>Request a quote</h2>
          <form onSubmit={submit} noValidate>
            <label htmlFor="title">Request title</label><input {...field('title')} required maxLength={120} placeholder="e.g. Service two AC units"/>{error('title')}
            <label htmlFor="category">Category</label><select {...field('category')} defaultValue="" required><option value="" disabled>Select category</option>{categories.map(c=><option key={c}>{c}</option>)}</select>{error('category')}
            <label htmlFor="budget">Budget (AED)</label><input {...field('budget')} inputMode="decimal" placeholder="0.00" required/>{error('budget')}
            <label htmlFor="city">City</label><input {...field('city')} placeholder="e.g. Dubai" maxLength={80} required/>{error('city')}
            {notice && <p role="alert">{notice}</p>}<button className="submit" disabled={saving}>{saving?'Posting…':'Post request'} <span aria-hidden>↗</span></button>
            <output>{success}</output>
          </form>
        </section>
      </div>
    </main></>;
}
