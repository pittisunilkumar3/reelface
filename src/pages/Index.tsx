import { useLayoutEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import { cn } from '@/lib/utils';
import { sendEmail } from '@/utils/emailService';
import { initiateRazorpayBookCheckout, RAZORPAY_BOOK_CONFIG } from '@/utils/razorpayCheckout';
import './Index.css';

const BOOK_PRODUCT_ID = 'reelface-content-creation-book';
const BOOK_PRICE_INR = RAZORPAY_BOOK_CONFIG.amountInPaise / 100;
const BOOKING_SUBJECT = 'REELFACE Booking Enquiry';
// Same inbox the email pipeline delivers to.
const BOOKING_EMAIL = 'thereelface@gmail.com';

const BOOK_TOPICS = [
  'Understanding the Creator Economy',
  'Creator vs Business Owner Mindset',
  'Finding Your Niche and Target Audience',
  'Personal Branding and Brand Identity',
  'Storytelling and Content Hooks',
  'Content Pillars and Content Formats',
  'Instagram, YouTube, and Other Platforms',
  'Understanding Algorithms and Analytics',
  'Content Planning and 90-Day Strategy',
  'AI Tools for Content Creation',
  'Monetization and Building Income Streams',
];

// The rest of the site, reached from the footer of this page.
const SITE_LINKS = [
  { label: 'Crowd Face Marketing', to: '/crowd-face-marketing' },
  { label: 'Become a Face', to: '/becomeaface' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Community', to: '/community' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms-of-service' },
  { label: 'Cookies Policy', to: '/cookies-policy' },
];

const Header = () => (
  <header>
    <div className="wrap nav">
      <a className="logo" href="#home">
        REEL<span>FACE</span>.
      </a>
      <nav className="navlinks" aria-label="Main navigation">
        <a href="#services">Services</a>
        <a href="#learn">Learn</a>
        <a href="#booking">Book Me</a>
      </nav>
      <a className="btn" href="#booking">Book for an Ad ↗</a>
    </div>
  </header>
);

const Hero = () => (
  <section className="hero" id="home">
    <div className="wrap">
      <div className="eyebrow">Professional brand promotions & ad shoots</div>
      <h1>
        Your brand.
        <br />
        My <em>face.</em>
        <br />
        Your story.
      </h1>
      <p className="hero-copy">
        Give your brand a face people can connect with. Book me for promotional videos and
        advertisement shoots created around your brand and campaign.
      </p>
      <div className="hero-actions">
        <a className="btn" href="#booking">Book me for your ad ↗</a>
        <a className="btn light" href="#learn">Get the Book — ₹{BOOK_PRICE_INR} ↗</a>
        <a className="btn ghost" href="#services">Explore services ↓</a>
      </div>
      <div className="hero-note">Brand promotion videos · Advertisement shoots · Content creation book</div>
    </div>
  </section>
);

const Services = () => (
  <section id="services">
    <div className="wrap">
      <div className="section-head">
        <div className="eyebrow">What you can book</div>
        <h2>
          Two ways to put
          <br />
          your brand forward.
        </h2>
        <p className="intro">
          Choose the service you need and mention the number of videos or shoots required in
          your booking enquiry.
        </p>
      </div>
      <div className="offer-grid">
        <article className="offer red">
          <div className="number">01 / PROMOTION VIDEO</div>
          <div>
            <h3>Brand promotion videos.</h3>
            <p>
              Promotional videos featuring your brand, product or service with a clear message
              for your target audience.
            </p>
          </div>
        </article>
        <article className="offer">
          <div className="number">02 / AD SHOOT</div>
          <div>
            <h3>Advertisement shoots.</h3>
            <p>
              On-camera participation in planned advertisement shoots for your brand, campaign
              or product.
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
);

const CourseBookCard = () => {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <aside className="book-card" aria-label="Content Creation Course Book">
      <div className="book-badge">Digital Ebook · Instant Access</div>
      <h3 className="book-title">The Complete Content Creation Playbook</h3>
      <p className="book-subtitle">
        11 structured chapters covering strategy, storytelling, AI workflows, and monetization.
      </p>
      <div className="price-block">
        <div className="price-amount">
          <span>₹</span>
          {BOOK_PRICE_INR}
        </div>
        <div className="price-meta">
          One-time payment
          <br />
          Digital Edition
        </div>
      </div>
      <button
        type="button"
        className="btn book-cta"
        disabled={busy}
        onClick={() => initiateRazorpayBookCheckout(BOOK_PRODUCT_ID, setStatus, setBusy)}
      >
        Get the Book ↗
      </button>
      <div className="payment-note">
        <span>Secure checkout via Razorpay</span>
        <span>UPI · Cards · NetBanking</span>
      </div>
      <div className={cn('rzp-status', status && 'visible')} role="status" aria-live="polite">
        {status}
      </div>
    </aside>
  );
};

const Learn = () => (
  <section className="learn-section" id="learn" aria-labelledby="learn-heading">
    <div className="wrap learn-grid">
      <div>
        <div className="eyebrow">LEARN WITH REELFACE</div>
        <h2 id="learn-heading">Learn Content Creation. Build Your Influence.</h2>
        <p className="learn-desc">
          Whether you're a beginner, aspiring creator, or business owner, learn how to create
          meaningful content, build your personal brand, grow your audience, and turn your
          content into opportunities.
        </p>
        <div className="topics-label">What's inside the course book</div>
        <ul className="topics-list">
          {BOOK_TOPICS.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
      <CourseBookCard />
    </div>
  </section>
);

type SubmitState = 'idle' | 'sending' | 'sent' | 'fallback';

const BookingForm = () => {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (field: string) => String(data.get(field) ?? '').trim();

    const name = value('name');
    const email = value('email');
    const details = [
      `Phone / WhatsApp: ${value('phone')}`,
      `Service: ${value('service')}`,
      `Number of promotion videos: ${value('videos') || 'Not specified'}`,
      `Number of ad shoots: ${value('shoots') || 'Not specified'}`,
      `Platforms: ${value('platforms') || 'Not specified'}`,
      `Ad usage period: ${value('duration') || 'To be discussed'}`,
      'Advertising usage rights: Yes — discuss and obtain required advertising usage rights',
      '',
      'Campaign brief:',
      value('brief') || 'Not provided',
    ];

    setSubmitState('sending');
    const result = await sendEmail({ name, email, subject: BOOKING_SUBJECT, message: details.join('\n') });

    if (result.success) {
      form.reset();
      setSubmitState('sent');
      return;
    }

    // Email pipeline unreachable: hand the enquiry to the visitor's mail app instead.
    const enquiry = ['REELFACE BOOKING ENQUIRY', '', `Name / Company: ${name}`, `Email: ${email}`, ...details].join('\n');
    const mail = document.createElement('a');
    mail.href = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(BOOKING_SUBJECT)}&body=${encodeURIComponent(enquiry)}`;
    mail.click();
    setSubmitState('fallback');
  };

  return (
    <form id="bookingForm" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Your name / company *</label>
        <input id="name" name="name" required placeholder="Name or brand name" />
      </div>
      <div className="field">
        <label htmlFor="email">Email address *</label>
        <input id="email" name="email" type="email" required placeholder="you@company.com" />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone / WhatsApp *</label>
        <input id="phone" name="phone" type="tel" required placeholder="+91" />
      </div>
      <div className="field">
        <label htmlFor="service">What do you want to book? *</label>
        <select id="service" name="service" required>
          <option value="">Select a service</option>
          <option value="Brand promotion video">Brand promotion video</option>
          <option value="Advertisement shoot">Advertisement shoot</option>
          <option value="Both">Both</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="videos">Number of promotion videos</label>
        <input id="videos" name="videos" type="number" min="0" step="1" placeholder="e.g. 2" />
      </div>
      <div className="field">
        <label htmlFor="shoots">Number of ad shoots</label>
        <input id="shoots" name="shoots" type="number" min="0" step="1" placeholder="e.g. 1" />
      </div>
      <div className="field">
        <label htmlFor="platforms">Where will the ad be used?</label>
        <input id="platforms" name="platforms" placeholder="Instagram, YouTube, TV, website..." />
      </div>
      <div className="field">
        <label htmlFor="duration">Required ad usage period</label>
        <select id="duration" name="duration">
          <option value="">Select / discuss later</option>
          <option value="1 month">1 month</option>
          <option value="3 months">3 months</option>
          <option value="6 months">6 months</option>
          <option value="12 months">12 months</option>
          <option value="Perpetual / buyout request">Perpetual / buyout request</option>
          <option value="Not sure — please discuss">Not sure — please discuss</option>
        </select>
      </div>
      <div className="rights-box">
        <label>Advertising usage rights *</label>
        <p>
          Will you require permission to use the content as an advertisement on your brand's
          channels or in paid campaigns? Final rights, duration, platforms and fees are subject
          to a separate written agreement.
        </p>
        <label className="checkline">
          <input type="checkbox" id="rights" name="rights" required /> Yes, I would like to
          discuss and obtain the required advertising usage rights.
        </label>
      </div>
      <div className="field full">
        <label htmlFor="brief">Campaign brief / additional details</label>
        <textarea
          id="brief"
          name="brief"
          placeholder="Tell me about your brand, product, campaign idea, location and expected timeline..."
        />
      </div>
      <p className="form-foot">
        Submitting this enquiry does not confirm a booking or grant advertising usage rights.
        The scope, fee and rights will be agreed before work begins.
      </p>
      <div className="form-submit">
        <button className="btn" type="submit" disabled={submitState === 'sending'}>
          {submitState === 'sending' ? 'Sending…' : 'Send booking enquiry ↗'}
        </button>
        <small>Emailed directly — you'll get a confirmation.</small>
      </div>
      <div
        className={cn('form-status', (submitState === 'sent' || submitState === 'fallback') && 'visible')}
        role="status"
        aria-live="polite"
      >
        {submitState === 'sent' && <p>Enquiry sent. I'll review your brief and get back to you.</p>}
        {submitState === 'fallback' && (
          <p>
            Couldn't send directly — your email app should open with the enquiry filled in. If it doesn't, email{' '}
            <a href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>{' '}
            or WhatsApp{' '}
            <a href="https://wa.me/919505613553" target="_blank" rel="noopener noreferrer">
              +91 9505613553
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
};

const Booking = () => (
  <section className="booking" id="booking">
    <div className="wrap booking-grid">
      <div className="booking-copy">
        <div className="eyebrow">Booking enquiry</div>
        <h2>Tell me what your brand needs.</h2>
        <p>
          Share your requirements, the number of videos or ad shoots, and where you intend to
          use the advertisement. I'll review your brief and get back to you.
        </p>
        <div className="note">
          <strong>About ad usage rights</strong>
          <br />
          Advertising usage rights, platforms, duration and any paid-media usage must be
          discussed and agreed separately before the campaign is confirmed.
        </div>
      </div>
      <BookingForm />
    </div>
  </section>
);

const ClosingCta = () => (
  <section className="cta">
    <div className="wrap">
      <div className="eyebrow">For brands, agencies & businesses</div>
      <h2>Ready to put your brand in the spotlight?</h2>
      <p>
        Send your requirements and let's discuss your next promotion video or advertisement
        shoot.
      </p>
      <a className="btn light" href="#booking">Start a booking enquiry ↗</a>
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="wrap footer-inner">
      <a className="footer-logo" href="#home">
        REEL<span>FACE</span>.
      </a>
      <span>Brand promotion videos · Advertisement shoots</span>
      <span>
        Made by{' '}
        <a className="credit" href="https://devmithra.com" target="_blank" rel="noopener noreferrer">
          DevMithra
        </a>
      </span>
      <span>© {new Date().getFullYear()} REELFACE</span>
    </div>
    <nav className="wrap footer-links" aria-label="More from ReelFace">
      {SITE_LINKS.map(({ label, to }) => (
        <Link key={to} to={to}>
          {label}
        </Link>
      ))}
    </nav>
  </footer>
);

const Index = () => {
  useLayoutEffect(() => {
    // Smooth #anchor scrolling and a black canvas behind the page (see Index.css).
    document.documentElement.classList.add('rf-book-page');
    return () => document.documentElement.classList.remove('rf-book-page');
  }, []);

  return (
    <div className="rf-book">
      <SEO
        title="REELFACE — Book Me for Your Brand"
        description="Book REELFACE for brand promotion videos and advertisement shoots."
      />
      <div className="topline"></div>
      <Header />
      <main>
        <Hero />
        <Services />
        <Learn />
        <Booking />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
