import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import NewsletterForm from './NewsletterForm.jsx';
import './Footer.css';

const SOCIAL_LINKS = [
  { icon: 'fa-facebook-f', href: 'https://www.facebook.com/zenertg?_rdc=1&_rdr', label: 'Facebook' },
  { icon: 'fa-x-twitter', href: 'https://x.com/Zenertg', label: 'X (Twitter)' },
  { icon: 'fa-instagram', href: 'https://www.instagram.com/zenertg/', label: 'Instagram' },
  { icon: 'fa-linkedin-in', href: '#', label: 'LinkedIn' },
  { icon: 'fa-tiktok', href: '#', label: 'TikTok' },
];

function Footer() {
  const { t } = useTranslation();
  const phone = t('contact.info.phone.value');
  const email = t('contact.info.email.value');

  const columns = [
    {
      title: t('footer.products'),
      links: [
        { to: '/services', label: t('footer.fuels') },
        { to: '/boutique', label: t('footer.gas') },
        { to: '/services', label: t('footer.lubricants') },
        { to: '/zencard', label: t('nav.zencard') },
      ],
    },
    {
      title: t('footer.services'),
      links: [
        { to: '/stations', label: t('footer.gasStations') },
        { to: '/services', label: t('footer.businessSolutions') },
        { to: '/boutique', label: t('footer.shop') },
        { to: '/bon_plan', label: t('nav.bonPlan') },
        { to: '/portail-client/connexion', label: t('footer.clientPortal') },
      ],
    },
    {
      title: t('footer.information'),
      links: [
        { to: '/a-propos', label: t('nav.about') },
        { to: '/actualites', label: t('nav.news') },
        { to: '/carrieres', label: t('nav.careers') },
        { to: '/faq', label: t('nav.faq') },
        { to: '/contact', label: t('nav.contactCta') },
      ],
    },
  ];

  return (
    <footer className="zf-footer">
      <div className="zn-wrap">
        <div className="zf-newsletter">
          <NewsletterForm />
        </div>

        <div className="zf-grid">
          <div className="zf-brand">
            <Link to="/" className="zf-logo" aria-label="ZENER">
              <img src="/images/logo.png" alt="ZENER" loading="lazy" />
            </Link>

            <p className="zf-tagline">{t('footer.tagline')}</p>
            <p>{t('footer.about')}</p>

            <ul className="zf-contact">
              <li>
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                <a href={`tel:+229${phone.replace(/\s/g, '')}`}>{phone}</a>
              </li>
              <li>
                <i className="fa-regular fa-envelope" aria-hidden="true"></i>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                <span>{t('contact.info.address.line1')}</span>
              </li>
              <li>
                <i className="fa-solid fa-globe" aria-hidden="true"></i>
                <a href="https://www.zener.tg" target="_blank" rel="noopener noreferrer">
                  www.zener.tg <small>({t('footer.website')})</small>
                </a>
              </li>
            </ul>
          </div>

          {columns.map((col) => (
            <div className="zf-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="zf-social-row">
          <span>{t('footer.follow')}</span>
          <div className="zf-socials">
            {SOCIAL_LINKS.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                <i className={`fa-brands ${social.icon}`} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="zf-bottom">
        <div className="zn-wrap zf-bottom-inner">
          <span>
            © {new Date().getFullYear()} ZENER Bénin SA. {t('footer.rights')}
          </span>
          <nav className="zf-legal" aria-label={t('footer.information')}>
            <Link to="/news/2">{t('footer.qhse')}</Link>
            <Link to="/a-propos#politique-rse">{t('footer.rse')}</Link>
            <Link to="/confidentialite">{t('footer.privacyPolicy')}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
