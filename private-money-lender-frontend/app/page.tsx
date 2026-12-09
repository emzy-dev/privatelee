import Link from "next/link";

const loanTypes = [
  { icon: "⚡", title: "Personal Loans", text: "A flexible option for planned personal expenses and everyday needs." },
  { icon: "🏡", title: "Home Improvement", text: "Explore funding options for repairs, upgrades and home projects." },
  { icon: "💼", title: "Business Loans", text: "Support for business plans, equipment and working-capital needs." },
  { icon: "🎓", title: "Education Loans", text: "A financing option for tuition, learning and professional development." },
  { icon: "🚗", title: "Auto Loans", text: "Explore financing for a vehicle purchase or related expenses." },
  { icon: "🧾", title: "Debt Consolidation", text: "Learn whether combining eligible balances could simplify payments." },
];

const steps = [
  ["01", "Choose a loan type", "Review the loan categories and select what best describes your needs."],
  ["02", "Complete the form", "Share the basic information requested in the application form."],
  ["03", "Application received", "You will see an on-screen confirmation after submitting the demo form."],
];

const testimonials = [
  { quote: "The application layout was simple to understand and easy to complete.", name: "Jordan M.", label: "Sample client story" },
  { quote: "I liked being able to review the information before submitting the form.", name: "Taylor R.", label: "Sample client story" },
  { quote: "The process felt clear, with the details organised in one place.", name: "Alex P.", label: "Sample client story" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link href="/" className="brand"><span className="brand-mark">P</span><span>PRIVATE <b>MONEY LENDER</b></span></Link>
        <nav><a href="#loans">Loan options</a><a href="#how-it-works">How it works</a><a href="#stories">Client stories</a></nav>
        <Link href="/apply" className="button button-small">Get a loan <span>↗</span></Link>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> FINANCING OPTIONS, MADE CLEAR</div>
          <h1>Move forward<br/>with <em>confidence.</em></h1>
          <p className="hero-text">Explore flexible loan categories and take the first step with a simple application experience.</p>
          <div className="hero-actions"><Link href="/apply" className="button">Get a loan <span>↗</span></Link><a href="#loans" className="text-link">Explore loan options <span>↓</span></a></div>
          <div className="hero-note"><span className="note-icon">✓</span><span>Simple online application<br/><b>Clear steps from start to finish</b></span></div>
        </div>
        <div className="hero-art">
          <div className="art-glow"></div>
          <div className="floating-card card-top"><span className="tiny-label">YOUR NEXT STEP</span><strong>Start here.</strong><span className="card-line"></span><span className="card-caption">A straightforward application</span></div>
          <div className="main-card">
            <div className="card-topline"><span>PRIVATE MONEY LENDER</span><span className="card-dot">●</span></div>
            <div className="card-symbol">↗</div>
            <div className="main-card-title">A clearer path<br/>to your goals.</div>
            <div className="main-card-bottom"><span>FINANCING OPTIONS</span><span>01 / 06</span></div>
          </div>
          <div className="floating-card card-bottom"><span className="check-badge">✓</span><span><b>Application form</b><small>Quick and straightforward</small></span></div>
          <div className="decor decor-one"></div><div className="decor decor-two"></div>
        </div>
      </section>

      <section className="trust-strip"><div><b>6</b><span>Loan categories to explore</span></div><div><b>01</b><span>Simple application form</span></div><div><b>24/7</b><span>Online access to the form</span></div><div><b>100%</b><span>Clear demo experience</span></div></section>

      <section className="section loans-section" id="loans">
        <div className="section-heading"><div><div className="eyebrow">FIND YOUR STARTING POINT</div><h2>Loan options for<br/><em>different needs.</em></h2></div><p>Explore the categories below. Select “Get a loan” when you’re ready to complete the application form.</p></div>
        <div className="loan-grid">{loanTypes.map((loan, i) => <article className="loan-card" key={loan.title}><div className="loan-card-top"><span className="loan-icon">{loan.icon}</span><span className="loan-number">0{i+1}</span></div><h3>{loan.title}</h3><p>{loan.text}</p><Link href="/apply" className="arrow-link">Apply now <span>↗</span></Link></article>)}</div>
      </section>

      <section className="how-section" id="how-it-works"><div className="section-heading light-heading"><div><div className="eyebrow">A SIMPLE START</div><h2>Three steps.<br/><em>One clear process.</em></h2></div><p>Our demo experience is designed to make the application journey easy to follow.</p></div><div className="steps-grid">{steps.map(([num,title,desc]) => <div className="step" key={num}><span className="step-number">{num}</span><div className="step-rule"></div><h3>{title}</h3><p>{desc}</p></div>)}</div><Link href="/apply" className="button button-light">Start your application <span>↗</span></Link></section>

      <section className="section stories-section" id="stories"><div className="section-heading"><div><div className="eyebrow">KIND WORDS</div><h2>Client <em>stories.</em></h2></div><p>Illustrative sample feedback for this website demo. These are not verified customer testimonials.</p></div><div className="testimonial-grid">{testimonials.map((t) => <article className="testimonial" key={t.name}><div className="quote-mark">“</div><p>{t.quote}</p><div className="testimonial-person"><div className="avatar">{t.name[0]}</div><div><b>{t.name}</b><small>{t.label}</small></div><span className="stars">★★★★★</span></div></article>)}</div></section>

      <section className="cta-section"><div><div className="eyebrow">READY WHEN YOU ARE</div><h2>Take the first step<br/>towards <em>what’s next.</em></h2></div><Link href="/apply" className="button">Get a loan <span>↗</span></Link></section>
      <footer className="footer"><Link href="/" className="brand"><span className="brand-mark">P</span><span>PRIVATE <b>MONEY LENDER</b></span></Link><p>© 2026 Private Money Lender. Website demo.</p><div><a href="#loans">Loan options</a><Link href="/apply">Apply</Link></div></footer>
      <div className="demo-notice">DEMO WEBSITE — No loan is offered, approved or disbursed through this prototype. Sample stories are illustrative, not real customer reviews.</div>
    </main>
  );
}
