import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import About from './pages/About'
import Engineer from './pages/Engineer'
import Services from './pages/Services'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Quote from './pages/Quote'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import ProtectedAdminRoute from './pages/admin/ProtectedAdminRoute'
import PagePlaceholder from './pages/PagePlaceholder'

const pages = []

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedAdminRoute><AdminDashboard page="overview" /></ProtectedAdminRoute>} />
        <Route path="/admin/contacts" element={<ProtectedAdminRoute><AdminDashboard page="contacts" /></ProtectedAdminRoute>} />
        <Route path="/admin/quotes" element={<ProtectedAdminRoute><AdminDashboard page="quotes" /></ProtectedAdminRoute>} />
        <Route path="*" element={
          <div className="app-shell">
            <Navbar />
            <div className="main-content">
              <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/engineer" element={<Engineer />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/quote" element={<Quote />} />
            {pages.map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={<PagePlaceholder title={page.title} />}
              />
            ))}
            <Route path="*" element={<PagePlaceholder title="Page Not Found" />} />
              </Routes>
            </div>
            <Footer />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
