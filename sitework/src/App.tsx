import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, FileText } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CareersSection } from './components/CareersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InsightsSection } from './components/InsightsSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { HERO_BACKDROP_IMAGE, INSIGHTS, SERVICES, type ServiceCategoryId } from './data/siteData';

const pageTitle: Record<string, string> = {
  '/': 'Technology that moves business forward',
  '/services': 'Our Services', '/insights': 'TechBlitz Insights',
  '/careers': 'Build your future with TechBlitz', '/about': 'About TechBlitz Systems',
  '/reviews': 'What our partners say', '/contact': 'Let’s build something durable.',
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try { return localStorage.getItem('tb-theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; }
  });
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/');
  const [prefilledService, setPrefilledService] = useState(new URLSearchParams(window.location.search).get('service') || '');
  const [prefilledMessage, setPrefilledMessage] = useState(new URLSearchParams(window.location.search).get('message') || '');
  const { scrollYProgress } = useScroll();
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('tb-theme', theme); } catch { /* Storage can be unavailable. */ }
  }, [theme]);

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname.replace(/\/$/, '') || '/');
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  const goTo = (nextPath: string) => {
    window.history.pushState({}, '', nextPath);
    setPath(nextPath.split('?')[0]);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const requestContact = (service: string, message: string) => {
    setPrefilledService(service); setPrefilledMessage(message); goTo('/contact');
  };
  const handleRequestService = (serviceTitle: string, subServices: string[]) => {
    requestContact(serviceTitle, subServices.length ? `I am interested in ${serviceTitle}: ${subServices.join(', ')}.` : `I would like to discuss ${serviceTitle} for our team.`);
  };
  const handleApplyRole = (roleTitle: string) => requestContact('Careers', `I would like to apply for the ${roleTitle} position.`);

  const serviceSlug = path.split('/')[2];
  const service = SERVICES.find(item => item.id === serviceSlug);
  const insightSlug = path.split('/')[2];
  const insight = INSIGHTS.find(item => item.id === insightSlug);
  const isHome = path === '/';

  return <div className="relative min-h-screen overflow-x-clip">
    <div className="fixed inset-0 -z-30 overflow-hidden bg-[#03040d]" aria-hidden="true">
      {!heroImgFailed && <motion.img src={HERO_BACKDROP_IMAGE.src} alt={HERO_BACKDROP_IMAGE.alt} referrerPolicy="no-referrer" onError={() => setHeroImgFailed(true)} style={{ scale: bgScale }} className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.28] saturate-[1.28]" />}
    </div>
    <div aria-hidden="true" className="fixed inset-0 -z-20 bg-gradient-to-b from-white/75 via-[#f4f5fb]/72 to-[#eceef8]/85 transition-colors duration-300 dark:from-[#040511]/68 dark:via-[#050716]/42 dark:to-[#040511]/82" />
    <div aria-hidden="true" className="fixed inset-0 -z-20 hidden dark:block" style={{ background: 'radial-gradient(ellipse 65% 60% at 24% 44%, rgba(4, 5, 16, 0.56) 0%, transparent 72%), radial-gradient(ellipse 45% 40% at 72% 38%, rgba(255, 10, 92, 0.14) 0%, transparent 65%)' }} />
    <div className="wallpaper-backdrop opacity-20 mix-blend-soft-light dark:opacity-25" aria-hidden="true" />
    <div className="wallpaper-grid opacity-55" aria-hidden="true" />
    <Navbar />

    <main className="pt-[76px]">
      {isHome && <>
        <HeroSection onExploreServices={() => goTo('/services')} onContactClick={() => goTo('/contact')} onSelectServiceCategory={(id) => goTo(`/services/${id}`)} />
        <HomePositioning onContact={() => goTo('/contact')} />
        <ServicesSection selectedCategory="all" onSelectCategory={(id) => goTo(id === 'all' ? '/services' : `/services/${id}`)} theme={theme} onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} onRequestService={handleRequestService} />
        <HomeDelivery />
        <HomeIndustries />
        <InsightsSection activeInsightId={null} onSelectInsight={(id) => id && goTo(`/insights/${id}`)} onRequestInsightFollowup={requestContact} />
        <HomeCallout onContact={() => goTo('/contact')} onServices={() => goTo('/services')} />
      </>}

      {path === '/services' && <PageIntro eyebrow="What we do" title={pageTitle[path]} description="Explore our specialist teams and the services we deliver to help businesses operate, scale, and innovate." />}
      {(path === '/services' || service) && <ServicesSection selectedCategory={service ? service.id as ServiceCategoryId : 'all'} onSelectCategory={(id) => goTo(id === 'all' ? '/services' : `/services/${id}`)} theme={theme} onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} onRequestService={handleRequestService} />}

      {path === '/insights' && <InsightsSection activeInsightId={null} onSelectInsight={(id) => id && goTo(`/insights/${id}`)} onRequestInsightFollowup={requestContact} />}
      {insight && <InsightDetail insight={insight} onRequest={requestContact} />}

      {path === '/careers' && <CareersSection onApplyRole={handleApplyRole} />}
      {path === '/about' && <AboutSection />}
      {path === '/reviews' && <ReviewsSection />}
      {path === '/contact' && <ContactSection prefilledService={prefilledService} prefilledMessage={prefilledMessage} />}

      {!isHome && !service && !insight && !['/services', '/insights', '/careers', '/about', '/reviews', '/contact'].includes(path) && <NotFound />}
    </main>
    <Footer />
  </div>;
}

function HomePositioning({ onContact }: { onContact: () => void }) {
  return <section className="border-y border-slate-900/10 bg-white/45 py-20 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0e24]/55">
    <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>
        <p className="text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">A practical technology partner</p>
        <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-4xl">One partner for the work behind better business.</h2>
      </div>
      <div>
        <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">TechBlitz Systems brings business process support and technology delivery together. We help teams manage information accurately, build useful digital products, modernize cloud environments and improve the way everyday work gets done.</p>
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">Start with a focused requirement or combine capabilities across a larger initiative. We shape the engagement around your goals, working practices and operational needs.</p>
        <button onClick={onContact} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#e60050] hover:underline dark:text-[#ff5f8f]">Talk to our team <ArrowRight size={16}/></button>
      </div>
    </div>
  </section>;
}

function HomeDelivery() {
  const steps = [
    { n: '01', title: 'Understand the requirement', body: 'We begin with your business objective, current process, users, constraints and definition of success.' },
    { n: '02', title: 'Shape the right solution', body: 'We define the scope, delivery approach, milestones, responsibilities and the technology or operating model.' },
    { n: '03', title: 'Build, operate and improve', body: 'We execute in clear stages, communicate progress and use feedback to refine the outcome.' },
  ];
  return <section className="py-20">
    <div className="mx-auto max-w-[1200px] px-6">
      <p className="text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">How we work</p>
      <div className="mt-2 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h2 className="font-display max-w-2xl text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">Clear thinking. Focused delivery. Continuous improvement.</h2>
        <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">A straightforward engagement model designed to keep priorities visible and work moving.</p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map(step => <article key={step.n} className="glass-panel rounded-2xl p-7">
          <span className="font-mono-num text-sm font-bold text-[#ff0a5c] dark:text-[#ff5f8f]">{step.n}</span>
          <h3 className="font-display mt-5 text-xl font-bold text-slate-950 dark:text-white">{step.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.body}</p>
        </article>)}
      </div>
    </div>
  </section>;
}

function HomeIndustries() {
  const areas = [
    ['Business operations', 'Data processing, document workflows, customer support and back-office assistance.'],
    ['Technology teams', 'Application engineering, QA, platform operations and cloud automation.'],
    ['Growing businesses', 'Flexible digital foundations, practical automation and support as needs evolve.'],
    ['Enterprise functions', 'Structured delivery for IT, operations, service management and reporting teams.'],
  ];
  return <section className="border-y border-slate-900/10 bg-white/35 py-20 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0e24]/45">
    <div className="mx-auto max-w-[1200px] px-6">
      <p className="text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">Where we create value</p>
      <h2 className="font-display mt-2 max-w-3xl text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">Support for the teams that keep your business moving.</h2>
      <div className="mt-9 grid gap-x-10 md:grid-cols-2">
        {areas.map(([title, body], i) => <div key={title} className="flex gap-5 border-t border-slate-900/10 py-6 dark:border-white/10">
          <span className="font-mono-num pt-1 text-sm font-bold text-[#ff0a5c] dark:text-[#ff5f8f]">0{i + 1}</span>
          <div><h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{title}</h3><p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p></div>
        </div>)}
      </div>
    </div>
  </section>;
}

function HomeCallout({ onContact, onServices }: { onContact: () => void; onServices: () => void }) {
  return <section className="px-6 py-20">
    <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-white/15 bg-[#090b20] px-7 py-10 text-white shadow-2xl sm:px-12 sm:py-14 lg:flex-row lg:items-center">
      <div className="max-w-2xl"><p className="text-sm font-semibold text-[#ff6b98]">Let’s move forward</p><h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">Have a process to improve or an idea to build?</h2><p className="mt-4 leading-relaxed text-slate-300">Tell us what you’re working toward. We’ll help identify a practical next step.</p></div>
      <div className="flex shrink-0 flex-wrap gap-3"><button onClick={onContact} className="btn-accent rounded-lg px-6 py-3 text-sm font-bold">Start a conversation <ArrowRight className="ml-2 inline" size={16}/></button><button onClick={onServices} className="rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">Explore capabilities</button></div>
    </div>
  </section>;
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="mx-auto max-w-[1200px] px-6 pb-4 pt-14"><p className="text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">{eyebrow}</p><h1 className="font-display mt-2 text-4xl font-bold text-slate-900 dark:text-white">{title}</h1><p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{description}</p></section>;
}

function InsightDetail({ insight, onRequest }: { insight: (typeof INSIGHTS)[number]; onRequest: (service: string, message: string) => void }) {
  const Icon = insight.id === 'events' ? CalendarDays : insight.id === 'blogs' ? BookOpen : FileText;
  return <section className="mx-auto max-w-[1100px] px-6 pb-24 pt-14">
    <a href="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]"><ArrowLeft size={16}/> All Insights</a>
    <div className="glass-panel mt-7 rounded-3xl p-7 sm:p-12">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff0a5c]/10 text-[#ff0a5c]"><Icon size={28}/></div>
      <p className="mt-7 text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">{insight.category} · {insight.scheduleOrMeta}</p>
      <h1 className="font-display mt-2 text-4xl font-bold text-slate-900 dark:text-white">{insight.title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{insight.summary}</p>
      <h2 className="mt-10 text-xl font-bold text-slate-900 dark:text-white">Featured {insight.title}</h2>
      <div className="mt-5 space-y-4">{insight.highlights.map((headline, index) => <article key={headline} className="flex flex-col justify-between gap-4 rounded-xl border border-slate-900/10 bg-white/40 p-5 dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-center"><div className="flex gap-4"><span className="font-mono-num text-sm font-bold text-[#ff0a5c]">0{index + 1}</span><p className="font-semibold text-slate-900 dark:text-white">{headline}</p></div><button onClick={() => onRequest(insight.prefillService, `Please share access or briefing details for: "${headline}".`)} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#ff0a5c] dark:text-[#ff5f8f]">Request details <ArrowRight size={15}/></button></article>)}</div>
    </div>
  </section>;
}

function NotFound() { return <section className="mx-auto max-w-[900px] px-6 py-32 text-center"><h1 className="text-4xl font-bold text-slate-900 dark:text-white">Page not found</h1><p className="mt-3 text-slate-600 dark:text-slate-300">The page you are looking for does not exist.</p><a href="/" className="btn-accent mt-7 inline-flex rounded-lg px-5 py-3 font-semibold">Back to home</a></section>; }
