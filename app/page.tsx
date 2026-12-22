import Link from 'next/link'
import CaseTabs from '@/components/CaseTabs'
import { CopyEmail, ScrollProgress, Wordmark } from '@/components/Chrome'
import Work from '@/components/Work'
import { process, services } from '@/lib/data'

export default function Page() {
  return <main id="main">
    <ScrollProgress />
    <header className="site-header">
      <Wordmark />
      <nav className="site-nav" aria-label="Primary navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <a className="availability" href="#contact"><span className="status-dot" />Available for select projects</a>
    </header>

    <section className="hero container" id="top">
      <p className="eyebrow reveal">Independent designer / Kenya + everywhere</p>
      <h1 className="hero-title reveal">Designing <em>useful</em><br />things with feeling.</h1>
      <div className="hero-bottom reveal"><p>Graphic designer and UI/UX partner for teams building what comes next. I make identities, interfaces, and motion that earn attention.</p><a className="circle-link" href="#work" aria-label="Scroll to selected work">↓</a></div>
      <div className="hero-stamp" aria-hidden="true">GOOD<br />WORK<br /><span>↓</span></div>
    </section>

    <section className="marquee-band" aria-label="Services"><div className="marquee-track">IDENTITY <span>✳</span> DIGITAL PRODUCTS <span>✳</span> MOTION <span>✳</span> EDITORIAL <span>✳</span> IDENTITY <span>✳</span> DIGITAL PRODUCTS <span>✳</span></div></section>

    <Work />

    <section className="case-section" id="case-studies"><div className="container"><div className="section-heading case-heading"><div><p className="eyebrow">02 / UI/UX case studies</p><h2>From the first<br /><em>question</em> to shipped.</h2></div><p className="section-intro">Every interface starts with listening. Here is how I turn ambiguity into products people want to use.</p></div><CaseTabs /></div></section>

    <section className="graphic-section container" id="graphic-work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 / Graphic design</p>
          <h2>Built to live<br /><em>outside the screen.</em></h2>
        </div>
        <p className="section-intro">Identity systems with enough structure to stay 
          consistent and enough spirit to stay alive.</p>
      </div>
      <div className="graphic-grid">
        <Link className="graphic-tile tile-poster" href="/case-study/pure-uxels">
          <span className="tile-label">Pure Uxels / 2025</span>
          <strong>CRAFT<br />YOUR<br /><i>identity</i></strong>
          <span className="tile-footer">Creative studio <br/>Brand & digital experiences.</span>
        </Link>
        <Link className="graphic-tile tile-editorial" href="/case-study/pxl-prints">
          <span className="tile-label">PXL-Prints / 2026</span>
          <strong>FIND<br />YOUR<br /><i>STYLE</i></strong>
          <span className="tile-footer">Apparel branding</span>
        </Link>
        <Link className="graphic-tile tile-motion" href="/case-study/newlife-fountain-ministries">
          <span className="tile-label">Newlife Fountain Ministries / 2024</span>
          <div className="motion-type">FAITH<br />IN<br /><i>ACTION</i></div>
          <span className="tile-footer">Ministry identity</span>
        </Link>
      </div>
      <Link className="view-all-designs" href="/designs">View all designs <span>↗</span></Link>
    </section>

        <section className="services-section container" id="services">
      <div className="section-heading">
        <div>
          <p className="eyebrow">04 / What I do</p>
          <h2>Services built<br />around <em>your</em> goals.</h2>
        </div>
        <p className="section-intro">From a first logo to a full product interface, here is how I can help your idea take shape.</p>
      </div>
      <div className="service-list">
        {services.map((service) => (
          <a className={`service-row service-${service.tone}`} href="#contact" key={service.id} aria-label={`Start a ${service.title} project`}>
            <span className="service-id">{service.id}</span>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
            <ul className="service-tags">{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <span className="service-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>

        <section className="process-section" id="process">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">05 / How I work</p>
            <h2>A simple path from<br /><em>idea</em> to done.</h2>
          </div>
          <p className="section-intro">A clear process keeps projects on time, on budget, and free of surprises.</p>
        </div>
        <div className="process-grid">
          {process.map((step) => (
            <article className={`process-step process-${step.tone}`} key={step.id}>
              <span className="process-num">{step.id}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <span className="process-time">{step.time}</span>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="about-section" id="about">
      <div className="container about-layout">
        <div>
          <p className="eyebrow">06 / A little about me</p>
          <h2>Equal parts<br /><em>curious</em> and<br />particular.</h2>
        </div>
        <div className="about-copy">
          <p className="lead">I’m Oscah, a multidisciplinary designer who likes complex problems, clear systems, and the small details that make a thing feel right.</p>
          <p>For the last 5 years I’ve partnered with founders, cultural teams, and product people to turn early ideas into work with a point of view. I work across brand, digital, and motion — usually all three at once.</p>
          <div className="about-links">
            <a href="#contact">Let’s work together <span>↗</span></a>
          </div>
        </div>
      </div>
    </section>

    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-top">
          <p className="eyebrow">07 / Start a conversation</p>
          <h2>Have a good<br /><em>one?</em> Say hello.</h2>
          <div className="contact-actions">
            <a className="email-link" href="mailto:oscahjuma270@gmail.com">oscahjuma270@gmail.com <span>↗</span></a>
            <CopyEmail email="oscahjuma270@gmail.com" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Oscah Juma</span>
          <div>
            <a href="#top">Back to top ↑</a>
            <a href="https://www.linkedin.com/in/oscah-juma-042295226/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://dribbble.com/oscah-juma" target="_blank" rel="noopener noreferrer">Dribbble ↗</a>
          </div>
          <span>Built with intent.</span>
        </div>
      </div>
    </footer>
  </main>
}
