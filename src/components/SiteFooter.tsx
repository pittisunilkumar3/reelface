import { Link } from 'react-router-dom';

// The rest of the site, reached from the footer of every page.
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

const SiteFooter = () => (
  <footer>
    <div className="wrap footer-inner">
      <a className="footer-logo" href="/#home">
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

export default SiteFooter;
