import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'Crowd Face Marketing', path: '/crowd-face-marketing' },
  { name: 'Become a Face', path: '/becomeaface' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Community', path: '/community' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="topline" />
      <header>
        <div className="wrap nav">
          <Link className="logo" to="/">
            REEL<span>FACE</span>.
          </Link>
          <nav className="navlinks" aria-label="Main navigation">
            {NAV_ITEMS.map(({ name, path }) => (
              <NavLink key={path} to={path} end={path === '/'}>
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <Link className="btn" to="/#booking">
              Book for an Ad ↗
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <nav className="wrap nav-mobile" aria-label="Mobile navigation">
            {NAV_ITEMS.map(({ name, path }) => (
              <NavLink key={path} to={path} end={path === '/'} onClick={() => setIsMenuOpen(false)}>
                {name}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  );
};

export default Navbar;
