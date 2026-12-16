import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { INSIGHTS, SERVICES } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

const primaryLinks = [
  { label: 'Careers', href: '/careers' },
  { label: 'About', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
];

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<'services' | 'insights' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpenMenu(null); setMobileOpen(false); }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const closeMenus = () => { setOpenMenu(null); setMobileOpen(false); };
  const linkClass = (href: string) => `py-1.5 text-sm font-medium whitespace-nowrap transition-colors hover:text-white ${path === href ? 'text-[#ff4d85]' : 'text-slate-200'}`;

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-white/10 backdrop-blur-xl" style={{ backgroundColor: 'var(--nav-bg)' }}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5 lg:px-10">
        <a href="/" onClick={closeMenus} aria-label="TechBlitz Systems home" className="shrink-0 rounded"><BrandLogo size={36} /></a>
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <div className="relative" onMouseEnter={() => setOpenMenu('services')} onMouseLeave={() => setOpenMenu(null)}>
            <a href="/services" onClick={closeMenus} aria-expanded={openMenu === 'services'} className={`${linkClass('/services')} inline-flex items-center gap-1`}>
              Services <ChevronDown size={15} className={openMenu === 'services' ? 'rotate-180 text-[#ff4d85]' : ''} />
            </a>
            {openMenu === 'services' && <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3">
              <div className="rounded-xl border border-white/15 bg-[#0b0e24]/95 p-4 shadow-2xl backdrop-blur-2xl">
                <div className="mb-3 border-b border-white/10 px-2 pb-2.5 text-xs font-medium text-slate-400">Enterprise Delivery Capabilities</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SERVICES.map(svc => <a key={svc.id} href={`/services/${svc.id}`} onClick={closeMenus} className="group rounded-lg px-3 py-2.5 hover:bg-white/8">
                    <div className="text-sm font-semibold text-white group-hover:text-[#ff4d85]"><span className="mr-2 font-mono-num text-xs text-slate-400">{svc.number}</span>{svc.title}</div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{svc.shortDesc}</p>
                  </a>)}
                </div>
              </div>
            </div>}
          </div>
          <div className="relative" onMouseEnter={() => setOpenMenu('insights')} onMouseLeave={() => setOpenMenu(null)}>
            <a href="/insights" onClick={closeMenus} aria-expanded={openMenu === 'insights'} className={`${linkClass('/insights')} inline-flex items-center gap-1`}>
              Insights <ChevronDown size={15} className={openMenu === 'insights' ? 'rotate-180 text-[#ff4d85]' : ''} />
            </a>
            {openMenu === 'insights' && <div className="absolute left-0 top-full w-[320px] pt-3">
              <div className="rounded-xl border border-white/15 bg-[#0b0e24]/95 p-3 shadow-2xl backdrop-blur-2xl">
                <div className="mb-2 border-b border-white/10 px-2 pb-2 text-xs font-medium text-slate-400">Research &amp; Briefings</div>
                {INSIGHTS.map(ins => <a key={ins.id} href={`/insights/${ins.id}`} onClick={closeMenus} className="group block rounded-lg px-3 py-2.5 hover:bg-white/8">
                  <div className="text-sm font-semibold text-white group-hover:text-[#ff4d85]">{ins.title}</div><p className="mt-0.5 text-xs text-slate-400">{ins.category}</p>
                </a>)}
              </div>
            </div>}
          </div>
          {primaryLinks.map(link => <a key={link.href} href={link.href} onClick={closeMenus} className={linkClass(link.href)}>{link.label}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a href="/contact" onClick={closeMenus} className="btn-accent hidden sm:inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold">Contact Us</a>
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 text-white hover:bg-white/10 md:hidden">{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
      {mobileOpen && <div className="border-t border-white/10 bg-[#090b1d]/95 px-6 py-4 backdrop-blur-xl md:hidden">
        <div className="space-y-2 text-sm">
          <a href="/services" onClick={closeMenus} className="block py-2 font-semibold text-white">All Services</a>
          {SERVICES.map(svc => <a key={svc.id} href={`/services/${svc.id}`} onClick={closeMenus} className="block py-2 pl-3 text-slate-300">{svc.title}</a>)}
          <div className="border-t border-white/10 pt-2"><a href="/insights" onClick={closeMenus} className="block py-2 font-semibold text-white">All Insights</a>
            {INSIGHTS.map(ins => <a key={ins.id} href={`/insights/${ins.id}`} onClick={closeMenus} className="block py-2 pl-3 text-slate-300">{ins.title}</a>)}
          </div>
          {primaryLinks.map(link => <a key={link.href} href={link.href} onClick={closeMenus} className="block border-t border-white/10 py-3 text-slate-200">{link.label}</a>)}
          <a href="/contact" onClick={closeMenus} className="btn-accent mt-2 block rounded-lg py-3 text-center font-semibold">Contact Us</a>
        </div>
      </div>}
    </header>
  );
}
