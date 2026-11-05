import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SearchOverlay from './SearchOverlay.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useCart } from '../context/CartContext.jsx';
import './Navbar.css';

function Navbar() {
  const { t } = useTranslation();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchTriggerRef = useRef(null);
  const location = useLocation();

  const NAV_LINKS = [
    { to: '/', label: t('nav.home') },
    { to: '/a-propos', label: t('nav.about') },
    { to: '/services', label: t('nav.services') },
    { to: '/stations', label: t('nav.stations') },
    { to: '/zencard', label: t('nav.zencard') },
    { to: '/boutique', label: t('footer.shop') },
    { to: '/actualites', label: t('nav.news') },
    { to: '/carrieres', label: t('nav.careers') },
    { to: '/bon_plan', label: t('nav.bonPlan') },
  ];

  const phone = t('contact.info.phone.value');
  const email = t('contact.info.email.value');

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1180) closeMenu();
    };
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (to) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));

  return (
    <header className={`zn-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="zn-topbar">
        <div className="zn-wrap zn-topbar-inner">
          <ul className="zn-topbar-info">
            <li>
              <a href={`tel:+229${phone.replace(/\s/g, '')}`}>
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                {phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`}>
                <i className="fa-regular fa-envelope" aria-hidden="true"></i>
                {email}
              </a>
            </li>
            <li className="zn-topbar-loc">
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
              {t('footer.locations')}, Bénin
            </li>
          </ul>

          <div className="zn-topbar-actions">
            <Link to="/portail-client/connexion" className="zn-topbar-link">
              <i className="fa-regular fa-user" aria-hidden="true"></i>
              {t('topbar.clientSpace')}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div className="zn-mainbar">
        <div className="zn-wrap zn-mainbar-inner">
          <Link to="/" className="zn-logo" aria-label="ZENER">
            <img src="/images/logo.png" alt="ZENER" />
          </Link>

          <nav className={`zn-nav${menuOpen ? ' is-open' : ''}`} id="znNav" aria-label="Navigation principale">
            {/* en-tête du menu mobile : logo + bouton fermer toujours visible */}
            <div className="zn-nav-head">
              <Link to="/" className="zn-logo zn-logo--menu" aria-label="ZENER" onClick={closeMenu}>
                <img src="/images/logo.png" alt="ZENER" />
              </Link>
              <button type="button" className="zn-nav-close" onClick={closeMenu} aria-label={t('nav.closeMenu')}>
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={isActive(link.to) ? 'is-active' : ''}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="zn-nav-mobile-extra">
              <Link to="/contact" className="zn-btn zn-btn-primary">
                {t('nav.contactCta')}
              </Link>
              <Link to="/portail-client/connexion" className="zn-btn zn-btn-ghost">
                {t('topbar.clientSpace')}
              </Link>
              <LanguageSwitcher />
            </div>
          </nav>

          <div className="zn-actions">
            <button
              type="button"
              className="zn-icon-btn"
              aria-label={t('nav.search')}
              title={t('nav.search')}
              ref={searchTriggerRef}
              onClick={() => setSearchOpen(true)}
            >
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            </button>

            <Link to="/panier" className="zn-icon-btn" aria-label={t('nav.cart')} title={t('nav.cart')}>
              <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
              {totalItems > 0 && <span className="zn-badge">{totalItems}</span>}
            </Link>

            <Link to="/contact" className="zn-btn zn-btn-primary zn-cta">
              {t('nav.contactCta')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>

            <button
              type="button"
              className={`zn-burger${menuOpen ? ' is-open' : ''}`}
              aria-label={t('nav.openMenu')}
              aria-controls="znNav"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>

      <div className={`zn-nav-overlay${menuOpen ? ' is-open' : ''}`} onClick={closeMenu} aria-hidden="true"></div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} triggerRef={searchTriggerRef} />
    </header>
  );
}

export default Navbar;
