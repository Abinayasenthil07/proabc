import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Mail, ReceiptText, LogOut, Menu, X, Search, Trash2, Eye } from 'lucide-react'
import { adminLogout, adminRequest } from '../../services/api'
import './Admin.css'

const nav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/admin/contacts', label: 'Contact Messages', icon: Mail },
  { to: '/admin/quotes', label: 'Quote Requests', icon: ReceiptText },
]

function AdminDashboard({ page = 'overview' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [dashboard, setDashboard] = useState(null)
  const [contacts, setContacts] = useState([])
  const [quotes, setQuotes] = useState([])
  const [search, setSearch] = useState('')
  const [readFilter, setReadFilter] = useState('')
  const [quoteFilter, setQuoteFilter] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      if (page === 'overview') setDashboard((await adminRequest('/dashboard')).data)
      if (page === 'contacts') {
        const query = new URLSearchParams({ search, ...(readFilter ? { read: readFilter } : {}) })
        setContacts((await adminRequest(`/contacts?${query}`)).data)
      }
      if (page === 'quotes') {
        const query = new URLSearchParams({ search, ...(quoteFilter ? { projectType: quoteFilter } : {}) })
        setQuotes((await adminRequest(`/quotes?${query}`)).data)
      }
    } catch (err) {
      if (err?.message?.toLowerCase().includes('authentication') || err?.message?.toLowerCase().includes('session')) {
        navigate('/admin/login', { replace: true })
      } else {
        setError(err instanceof Error ? err.message : 'Unable to load admin data.')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [page, search, readFilter, quoteFilter])

  const logout = async () => {
    try { await adminLogout() } catch {}
    navigate('/admin/login', { replace: true })
  }

  const confirmAction = (message) => window.confirm(message)

  const updateContactRead = async (id, isRead) => {
    await adminRequest(`/contacts/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isRead }) })
    load()
  }

  const deleteContact = async (id) => {
    if (!confirmAction('Delete this contact message?')) return
    await adminRequest(`/contacts/${id}`, { method: 'DELETE' })
    load()
  }

  const updateQuoteStatus = async (id, status) => {
    await adminRequest(`/quotes/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) })
    load()
  }

  const deleteQuote = async (id) => {
    if (!confirmAction('Delete this quote request?')) return
    await adminRequest(`/quotes/${id}`, { method: 'DELETE' })
    load()
  }

  const date = (value) => value ? new Date(value).toLocaleString() : '—'

  return (
    <div className="admin-dashboard">
      <aside className={menuOpen ? 'admin-sidebar is-open' : 'admin-sidebar'}>
        <div className="admin-sidebar__brand"><span>AB</span><p>CONSTRUCTIONS</p></div>
        <nav>
          {nav.map((item) => {
            const Icon = item.icon
            const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to)
            return <Link key={item.to} to={item.to} className={active ? 'active' : ''} onClick={() => setMenuOpen(false)}><Icon size={19} />{item.label}</Link>
          })}
        </nav>
        <button type="button" className="admin-sidebar__logout" onClick={logout}><LogOut size={19} />Logout</button>
      </aside>
      {menuOpen && <button className="admin-sidebar__backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <section className="admin-main">
        <header className="admin-topbar">
          <button type="button" className="admin-menu-button" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
          <h1>{page === 'overview' ? 'Dashboard Overview' : page === 'contacts' ? 'Contact Messages' : 'Quote Requests'}</h1>
        </header>

        {loading ? <div className="admin-loading">Loading…</div> : error ? <div className="admin-error">{error}</div> : (
          <>
            {page === 'overview' && dashboard && (
              <>
                <div className="admin-cards">
                  <article><Mail /><span>Total Contacts</span><strong>{dashboard.totals.contacts}</strong></article>
                  <article><ReceiptText /><span>Total Quotes</span><strong>{dashboard.totals.quotes}</strong></article>
                  <article><Eye /><span>Unread Messages</span><strong>{dashboard.totals.unread}</strong></article>
                  <article><LayoutDashboard /><span>New Quotes</span><strong>{dashboard.totals.newQuotes}</strong></article>
                </div>
                <div className="admin-recent">
                  <section><h2>Recent Contacts</h2>{dashboard.recentContacts.map((item) => <article key={item._id}><b>{item.name}</b><span>{item.email}</span><small>{date(item.createdDate)}</small></article>)}</section>
                  <section><h2>Recent Quotes</h2>{dashboard.recentQuotes.map((item) => <article key={item._id}><b>{item.customerName}</b><span>{item.projectType}</span><small>{date(item.createdDate)}</small></article>)}</section>
                </div>
              </>
            )}

            {page === 'contacts' && (
              <>
                <div className="admin-tools">
                  <label><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name or email" /></label>
                  <select value={readFilter} onChange={(event) => setReadFilter(event.target.value)}><option value="">All messages</option><option value="read">Read</option><option value="unread">Unread</option></select>
                </div>
                <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>{contacts.map((item) => <tr key={item._id}><td>{item.name}</td><td>{item.email}</td><td>{item.phone}</td><td>{item.subject}</td><td>{date(item.createdDate)}</td><td>{item.isRead ? 'Read' : 'Unread'}</td><td>
                    <button type="button" onClick={() => updateContactRead(item._id, !item.isRead)}>{item.isRead ? 'Mark unread' : 'Mark read'}</button>
                    <button type="button" aria-label="Delete" onClick={() => deleteContact(item._id)}><Trash2 size={16} /></button>
                  </td></tr>)}</tbody>
                </table></div>
              </>
            )}

            {page === 'quotes' && (
              <>
                <div className="admin-tools">
                  <label><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search customer or email" /></label>
                  <select value={quoteFilter} onChange={(event) => setQuoteFilter(event.target.value)}><option value="">All project types</option>{['Residential Construction','Commercial Construction','Structural Engineering','Renovation and Remodeling','Interior and Exterior Works','Industrial Construction','Foundation and Civil Works','Infrastructure Development','Other'].map((item) => <option key={item}>{item}</option>)}</select>
                </div>
                <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Project</th><th>Location</th><th>Budget</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>{quotes.map((item) => <tr key={item._id}><td>{item.customerName}</td><td>{item.email}</td><td>{item.phone}</td><td>{item.projectType}</td><td>{item.projectLocation || '—'}</td><td>{item.estimatedBudget || '—'}</td><td>{date(item.createdDate)}</td><td><select value={item.status} onChange={(event) => updateQuoteStatus(item._id, event.target.value)}><option>New</option><option>In Progress</option><option>Completed</option></select></td><td><button type="button" aria-label="Delete" onClick={() => deleteQuote(item._id)}><Trash2 size={16} /></button></td></tr>)}</tbody>
                </table></div>
              </>
            )}
          </>
        )}
      </section>
    </div>
  )
}

export default AdminDashboard
