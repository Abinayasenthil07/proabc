import { Link } from 'react-router-dom'
import { Camera, BriefcaseBusiness } from 'lucide-react'

const navigation = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Our Engineer', '/engineer'],
  ['Contact', '/contact'],
]

const services = [
  ['Residential Construction', '/services'],
  ['Commercial Construction', '/services'],
  ['Structural Engineering', '/services'],
  ['Renovation & Development', '/services'],
]

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1C1C1C]">
      <div className="site-container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr_0.8fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border-2 border-[#F5B82E] text-sm font-bold text-[#F5B82E]">AB</span>
            <span className="font-heading text-sm font-bold tracking-[0.16em] text-white">CONSTRUCTIONS</span>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-[#E5E5E5]/70">
            AB CONSTRUCTIONS provides construction solutions shaped by engineering knowledge,
            quality workmanship and professional project execution.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#E5E5E5]/70">
            {navigation.map(([label, to]) => (
              <Link key={label} to={to} className="transition-colors hover:text-[#F5B82E]">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Services</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#E5E5E5]/70">
            {services.map(([label, to]) => (
              <Link key={label} to={to} className="transition-colors hover:text-[#F5B82E]">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Connect</h3>
          <p className="mt-5 text-sm text-[#E5E5E5]/70">Contact details to be provided.</p>
          <div className="mt-5 flex gap-3">
            <a href="#social" aria-label="Instagram" className="grid h-10 w-10 place-items-center border border-white/20 text-white transition-colors hover:border-[#F5B82E] hover:text-[#F5B82E]">
              <Camera size={18} />
            </a>
            <a href="#social" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center border border-white/20 text-white transition-colors hover:border-[#F5B82E] hover:text-[#F5B82E]">
              <BriefcaseBusiness size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col gap-3 py-5 text-xs text-[#E5E5E5]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AB CONSTRUCTIONS. All rights reserved.</p>
          <p>Engineering excellence. Building tomorrow.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
