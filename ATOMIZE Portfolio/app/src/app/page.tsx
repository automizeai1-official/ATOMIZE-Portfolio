import { Navbar } from '@/components/Navbar'
import { HeroMockup } from '@/components/HeroMockup'
import { ContactForm } from '@/components/ContactForm'

const services = [
  {
    title: 'Websites',
    problem: 'Clear, fast company websites that turn visitors into direct enquiries.',
  },
  {
    title: 'Web apps',
    problem: 'Custom portals and internal tools built for the workflows spreadsheets cannot handle.',
  },
  {
    title: 'CRMs',
    problem: 'Lead, client, and follow-up tracking shaped around your actual sales stages.',
  },
  {
    title: 'Dashboards',
    problem: 'Live views of orders, revenue, and team activity without manual weekly reports.',
  },
]

const processSteps = [
  {
    step: '01',
    title: 'We learn how you work today.',
    detail: 'We sit with your team, map the current steps, and spot where time is lost.',
  },
  {
    step: '02',
    title: 'We scope it and agree on price.',
    detail: 'You get a written scope, fixed milestones, and a clear delivery date before we start.',
  },
  {
    step: '03',
    title: 'We build in stages you can see and approve.',
    detail: 'Every week brings a working build on a staging link so nothing is a surprise.',
  },
  {
    step: '04',
    title: 'We train your team and stay on support.',
    detail: 'We walk your staff through every screen and remain available for fixes and updates.',
  },
]

const workCases = [
  {
    client: '[Placeholder Client: Regional Clinic Group]',
    result: '42%',
    resultLabel: 'faster booking turnaround (placeholder)',
    summary: 'Built a custom patient intake web app and daily schedule dashboard.',
  },
  {
    client: '[Placeholder Client: Wholesale Distributor]',
    result: '11 hrs/wk',
    resultLabel: 'saved on order reporting (placeholder)',
    summary: 'Replaced manual Excel sheets with an internal CRM and inventory dashboard.',
  },
  {
    client: '[Placeholder Client: Service Contractor]',
    result: '3.1x',
    resultLabel: 'more qualified quote requests (placeholder)',
    summary: 'Designed and launched a company website with an integrated quote intake form.',
  },
]

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-navy text-white">
      {/* 1. Nav */}
      <Navbar />

      <main>
        {/* 2. Hero */}
        <section className="py-16 lg:py-[120px] border-b border-white/[0.08]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-medium leading-[1.15] tracking-[-0.02em] text-white mb-6">
                Software built around your business, not the other way round.
              </h1>
              <p className="text-[17px] sm:text-[18px] font-light leading-[1.65] text-white/80 mb-8 max-w-[52ch]">
                Custom websites, web apps, CRMs and dashboards shaped around how your team already works.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="btn-primary inline-flex items-center justify-center px-6 py-3.5 text-[15px]"
                >
                  Book a free consultation
                </a>
                <a
                  href="#process"
                  className="btn-secondary inline-flex items-center justify-center px-6 py-3.5 text-[15px]"
                >
                  See how it works
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroMockup />
            </div>
          </div>
        </section>

        {/* 3. Services */}
        <section id="services" className="py-16 lg:py-[120px] border-b border-white/[0.08]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="inline-block w-2.5 h-2.5 bg-lime-brand" aria-hidden="true" />
                  <span className="text-[13px] font-normal text-white/70">Services</span>
                </div>
                <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.2] text-white">
                  Four things we build well.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
              {services.map((service) => (
                <div key={service.title} className="lg:col-span-3 atom-card p-6">
                  <h3 className="text-[20px] font-medium text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[15px] font-light leading-[1.6] text-white/75">
                    {service.problem}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Process */}
        <section id="process" className="py-16 lg:py-[120px] border-b border-white/[0.08]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="inline-block w-2.5 h-2.5 bg-lime-brand" aria-hidden="true" />
                  <span className="text-[13px] font-normal text-white/70">Process</span>
                </div>
                <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.2] text-white">
                  How a project runs.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
              {processSteps.map((item) => (
                <div key={item.step} className="lg:col-span-3 atom-card p-6">
                  <span className="block text-[13px] font-normal text-white/50 mb-4 tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="text-[18px] font-medium text-white leading-[1.35] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15px] font-light leading-[1.6] text-white/75">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Work (clearly marked placeholder copy) */}
        <section id="work" className="py-16 lg:py-[120px] border-b border-white/[0.08]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="inline-block w-2.5 h-2.5 bg-lime-brand" aria-hidden="true" />
                  <span className="text-[13px] font-normal text-white/70">
                    Work — Placeholder case studies
                  </span>
                </div>
                <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.2] text-white">
                  Selected client outcomes.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {workCases.map((item) => (
                <article key={item.client} className="md:col-span-4 atom-card p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-[13px] font-normal text-white/60 mb-4">
                      {item.client}
                    </p>
                    <p className="text-[36px] font-medium text-white leading-none mb-2 tabular-nums">
                      {item.result}
                    </p>
                    <p className="text-[13px] font-light text-white/60 mb-6">
                      {item.resultLabel}
                    </p>
                  </div>
                  <p className="text-[15px] font-light leading-[1.6] text-white/80 pt-4 border-t border-white/[0.08]">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Support */}
        <section id="support" className="py-16 lg:py-[120px] border-b border-white/[0.08]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="inline-block w-2.5 h-2.5 bg-lime-brand" aria-hidden="true" />
                <span className="text-[13px] font-normal text-white/70">Support</span>
              </div>
              <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.2] text-white">
                Training and ongoing support after launch.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[17px] sm:text-[18px] font-light leading-[1.7] text-white/80 max-w-[58ch]">
                Launch is not the end of our job. We train your staff in plain language, write short guides for new hires, and stay on for bug fixes, updates, and new features as your business changes.
              </p>
            </div>
          </div>
        </section>

        {/* 7. Contact */}
        <section id="contact" className="py-16 lg:py-[120px] border-b border-white/[0.08]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.2] text-white mb-4">
                Book a free consultation.
              </h2>
              <p className="text-[16px] font-light leading-[1.65] text-white/75 mb-8 max-w-[42ch]">
                Tell us what your business needs. We will review your current setup and reply with clear next steps.
              </p>

              <div className="space-y-4">
                <a
                  href="https://wa.me/201112550714"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atom-card p-4 flex items-center justify-between hover:border-white/25 transition-colors"
                >
                  <div>
                    <p className="text-[13px] font-light text-white/60">WhatsApp</p>
                    <p className="text-[15px] font-normal text-white">+20 111 255 0714</p>
                  </div>
                  <span className="text-[14px] font-normal text-white/80">Message</span>
                </a>

                <a
                  href="mailto:automizeai1@gmail.com"
                  className="atom-card p-4 flex items-center justify-between hover:border-white/25 transition-colors"
                >
                  <div>
                    <p className="text-[13px] font-light text-white/60">Email</p>
                    <p className="text-[15px] font-normal text-white">automizeai1@gmail.com</p>
                  </div>
                  <span className="text-[14px] font-normal text-white/80">Send email</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="py-12 bg-navy">
        <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <a href="#top" aria-label="Atomize AI home" className="inline-flex items-center">
              <img
                src="/logo-primary.svg"
                alt="Atomize AI"
                width={140}
                height={24}
                className="h-6 w-auto"
              />
            </a>
            <p className="text-[13px] font-light text-white/55">
              © {new Date().getFullYear()} Atomize AI. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[14px] font-normal text-white/75">
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#work" className="hover:text-white transition-colors">Work</a>
              <a href="#process" className="hover:text-white transition-colors">Process</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </nav>
            <div className="flex items-center gap-4 border-l border-white/[0.12] pl-6">
              <a
                href="https://www.instagram.com/atomize.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.tiktok.com/@atomize.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
