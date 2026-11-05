import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext.jsx';
import Counter from '../components/Counter.jsx';
import FAQSection from '../components/FAQSection.jsx';
import StationsMap from '../components/StationsMap.jsx';
import Reveal from '../components/Reveal.jsx';
import { boutiqueProducts, actualites, offres } from '../data/mockData.js';
import { stations } from '../data/stations.js';
import { faqs } from '../data/faq.js';
import { formatDate, LONG_DATE } from '../utils/locale.js';
import { pickLang } from '../utils/i18nData.js';
import './Home.css';

const homeFaqIds = [1, 3, 4, 5, 6];
const SLIDE_DELAY = 6500;

/* ---------- Hero : carrousel plein écran ---------- */
function HeroSlider() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = [
    { key: 'energy', image: '/images/hero-zener.png', to1: '/stations', to2: '/services' },
    { key: 'zencard', image: '/images/zencard_pub2.jpg', to1: '/zencard', to2: '/portail-client/connexion' },
    { key: 'gas', image: '/images/enora/enora-gamme.jpg', to1: '/boutique', to2: '/contact' },
  ];
  const count = slides.length;

  const go = useCallback((n) => setIndex((n + count) % count), [count]);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return undefined;
    const id = setTimeout(() => go(index + 1), SLIDE_DELAY);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  return (
    <section
      className="zh-hero"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.key}
          className={`zh-slide${i === index ? ' is-active' : ''}`}
          aria-hidden={i !== index}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} / ${count}`}
        >
          <img className="zh-slide-bg" src={s.image} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
          <div className="zh-slide-shade"></div>

          <div className="zn-wrap zh-slide-content">
            <span className="zh-hero-eyebrow">{t(`home.slides.${s.key}.eyebrow`)}</span>
            <h1 className="zh-hero-title">
              {t(`home.slides.${s.key}.title`)}{' '}
              <span>{t(`home.slides.${s.key}.titleAccent`)}</span>
            </h1>
            <p className="zh-hero-text">{t(`home.slides.${s.key}.text`)}</p>
            <div className="zh-hero-ctas">
              <Link to={s.to1} className="zn-btn zn-btn-accent" tabIndex={i === index ? 0 : -1}>
                {t(`home.slides.${s.key}.cta1`)}
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
              <Link to={s.to2} className="zn-btn zn-btn-light" tabIndex={i === index ? 0 : -1}>
                {t(`home.slides.${s.key}.cta2`)}
              </Link>
            </div>
          </div>
        </div>
      ))}

      <div className="zn-wrap zh-hero-controls">
        <div className="zh-dots">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className={`zh-dot${i === index ? ' is-active' : ''}`}
              aria-label={t('home.slides.goTo', { n: i + 1 })}
              aria-current={i === index}
              onClick={() => go(i)}
            >
              <span
                key={`${index}-${paused}`}
                style={{ animationDuration: `${SLIDE_DELAY}ms`, animationPlayState: paused ? 'paused' : 'running' }}
              ></span>
            </button>
          ))}
        </div>
        <div className="zh-arrows">
          <button type="button" onClick={() => go(index - 1)} aria-label={t('home.slides.prev')}>
            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label={t('home.slides.next')}>
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const fmtDate = (d) => formatDate(d, lang, LONG_DATE);
  const { addItem } = useCart();
  const navigate = useNavigate();

  // Ajoute le produit puis emmène directement au panier pour finaliser.
  const addToCartAndGo = (product) => {
    addItem(product);
    navigate('/panier');
  };

  const quickLinks = [
    { key: 'stations', icon: 'fa-gas-pump', to: '/stations' },
    { key: 'zencard', icon: 'fa-credit-card', to: '/zencard' },
    { key: 'gas', icon: 'fa-fire-flame-simple', to: '/boutique' },
    { key: 'business', icon: 'fa-building', to: '/services' },
  ];

  const stats = [
    { target: 3, prefix: '', label: t('home.stats.countries') },
    { target: 600, prefix: '+', label: t('home.stats.employees') },
    { target: 15, prefix: '+', label: t('home.stats.experience') },
    { target: 5, prefix: '', label: t('home.stats.businesses') },
  ];

  const solutions = [
    { key: 'fuel', img: '/images/card1.jpg' },
    { key: 'gas', img: '/images/card2.jpg' },
    { key: 'mobility', img: '/images/card3.jpg' },
    { key: 'lubricants', img: '/images/card4.jpg' },
    { key: 'business', img: '/images/card5.jpg' },
  ];

  const engagements = [
    { key: 'quality', icon: 'fa-award', img: '/images/station1.png' },
    { key: 'security', icon: 'fa-shield-halved', img: '/images/securite.jpg' },
    { key: 'responsibility', icon: 'fa-leaf', img: '/images/qualite2.jpg' },
  ];

  const openOffers = offres.filter((o) => o.actif).length;
  const hq = stations[0];

  const homeFaqs = homeFaqIds
    .map((id) => faqs.find((item) => item.id === id))
    .filter(Boolean)
    .map((item) => ({
      id: item.id,
      question: pickLang(item.question, lang),
      answer: pickLang(item.answer, lang),
    }));

  const productsRef = useRef(null);
  const scrollProducts = (dir) => {
    const el = productsRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="zh-page">
      <HeroSlider />

      {/* ACCÈS RAPIDES — chevauchent le bas du hero */}
      <section className="zh-quick" aria-label="Accès rapides">
        <div className="zn-wrap">
          <div className="zh-quick-grid">
            {quickLinks.map((q) => (
              <Link to={q.to} className="zh-quick-card" key={q.key}>
                <span className="zh-quick-icon">
                  <i className={`fa-solid ${q.icon}`} aria-hidden="true"></i>
                </span>
                <span className="zh-quick-body">
                  <strong>{t(`home.quick.${q.key}.title`)}</strong>
                  <span>{t(`home.quick.${q.key}.text`)}</span>
                </span>
                <i className="fa-solid fa-arrow-right zh-quick-arrow" aria-hidden="true"></i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUI SOMMES-NOUS + CHIFFRES */}
      <section className="zh-section zh-about">
        <div className="zn-wrap zh-about-grid">
          <Reveal className="zh-about-media">
            <img src="/images/station.png" alt="Station ZENER" loading="lazy" />
            <div className="zh-about-badge">
              <strong>+15</strong>
              <span>{t('home.stats.experience')}</span>
            </div>
          </Reveal>

          <Reveal className="zh-about-text">
            <span className="zn-eyebrow">{t('home.about.eyebrow')}</span>
            <h2 className="zn-h2">
              {t('home.about.title')} <span className="zn-accent">{t('home.about.titleAccent')}</span>
            </h2>
            <p className="zn-lead">{t('home.presentation.text')}</p>

            <div className="zh-stats">
              {stats.map((s) => (
                <div className="zh-stat" key={s.label}>
                  <span className="zh-stat-num">
                    {s.prefix}
                    <Counter target={s.target} />
                  </span>
                  <span className="zh-stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <Link to="/a-propos" className="zn-btn zn-btn-primary">
              {t('home.about.cta')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* MÉTIERS */}
      <section className="zh-section zh-solutions">
        <div className="zn-wrap">
          <div className="zh-head">
            <div>
              <span className="zn-eyebrow">{t('home.solutions.eyebrow')}</span>
              <h2 className="zn-h2">{t('home.expertise.sectionTitle')}</h2>
              <p className="zn-lead">{t('home.expertise.subtitle')}</p>
            </div>
            <Link to="/services" className="zn-btn zn-btn-ghost">
              {t('home.solutions.cta')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>

          <div className="zh-solutions-grid">
            {solutions.map((s, i) => (
              <Reveal as="article" className={`zh-solution zh-solution-${i + 1}`} key={s.key}>
                <img src={s.img} alt="" loading="lazy" />
                <div className="zh-solution-body">
                  <span className="zh-solution-index">0{i + 1}</span>
                  <h3>{t(`home.expertise.cards.${s.key}.title`)}</h3>
                  <p>{t(`home.expertise.cards.${s.key}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RÉSEAU + CARTE */}
      <section className="zh-section zh-network">
        <div className="zn-wrap zh-network-grid">
          <Reveal className="zh-network-text">
            <span className="zn-eyebrow">{t('home.network.eyebrow')}</span>
            <h2 className="zn-h2">
              {t('home.network.title')} <span className="zn-accent">{t('home.network.titleAccent')}</span>
            </h2>
            <p className="zn-lead">{t('home.network.text')}</p>

            {hq && (
              <div className="zh-hq-card">
                <span className="zh-hq-icon">
                  <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                </span>
                <div>
                  <strong>
                    {t('home.network.hq')} · {hq.city}
                  </strong>
                  <p>{t('contact.info.address.line1')}</p>
                  <p className="zh-hq-meta">
                    <i className="fa-regular fa-clock" aria-hidden="true"></i> {t('home.network.hours')}
                  </p>
                </div>
              </div>
            )}

            <Link to="/stations" className="zn-btn zn-btn-primary">
              {t('home.network.cta')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </Reveal>

          <Reveal className="zh-map-frame">
            <StationsMap stations={stations} />
          </Reveal>
        </div>
      </section>

      {/* PRODUITS ENORA */}
      <section className="zh-section zh-products">
        <div className="zn-wrap">
          <div className="zh-head">
            <div>
              <span className="zn-eyebrow">{t('home.products.eyebrow')}</span>
              <h2 className="zn-h2">{t('home.shop.title')}</h2>
            </div>
            <div className="zh-head-actions">
              <button type="button" className="zh-round-btn" onClick={() => scrollProducts(-1)} aria-label={t('home.slides.prev')}>
                <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              </button>
              <button type="button" className="zh-round-btn" onClick={() => scrollProducts(1)} aria-label={t('home.slides.next')}>
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </button>
              <Link to="/boutique" className="zn-btn zn-btn-ghost">
                {t('home.shop.cta')}
              </Link>
            </div>
          </div>

          <div className="zh-products-row" ref={productsRef}>
            {boutiqueProducts.map((p) => (
              <article className="zh-product" key={p.id}>
                <div className="zh-product-media">
                  <img src={p.image} alt={p.name} loading="lazy" />
                </div>
                <div className="zh-product-body">
                  <h3>{p.name}</h3>
                  <span className="zh-product-price">{p.price}</span>
                  <button
                    type="button"
                    className="zn-btn zn-btn-primary zh-product-btn"
                    onClick={() => addToCartAndGo(p)}
                    aria-label={t('cards.addToCartAria', { name: p.name })}
                  >
                    <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
                    {t('cards.addToCart')}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section className="zh-section zh-engagements">
        <div className="zn-wrap">
          <div className="zh-head zh-head-center">
            <div>
              <span className="zn-eyebrow">ZENER</span>
              <h2 className="zn-h2">{t('home.engagements.sectionTitle')}</h2>
            </div>
          </div>

          <div className="zh-engagements-grid">
            {engagements.map((e) => (
              <Reveal as="article" className="zh-engagement" key={e.key}>
                <div className="zh-engagement-media">
                  <img src={e.img} alt="" loading="lazy" />
                  <span className="zh-engagement-icon">
                    <i className={`fa-solid ${e.icon}`} aria-hidden="true"></i>
                  </span>
                </div>
                <h3>{t(`home.engagements.${e.key}.title`)}</h3>
                <p>{t(`home.engagements.${e.key}.text`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACTUALITÉS */}
      <section className="zh-section zh-news">
        <div className="zn-wrap">
          <div className="zh-head">
            <h2 className="zn-h2">{t('home.newsBlock.title')}</h2>
            <Link to="/actualites" className="zn-btn zn-btn-ghost">
              {t('home.newsBlock.seeAll')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>

          <div className="zh-news-grid">
            {actualites.slice(0, 3).map((item) => (
              <Reveal as="article" className="zh-news-card" key={item.id}>
                <Link to={`/news/${item.id}`} className={`zh-news-media${item.poster ? ' is-poster' : ''}`} tabIndex={-1} aria-hidden="true">
                  <img src={item.image} alt="" loading="lazy" />
                </Link>
                <div className="zh-news-body">
                  <div className="zh-news-meta">
                    <span className="zn-pill">{pickLang(item.categorie, lang)}</span>
                    <time dateTime={item.created_at}>{fmtDate(item.created_at)}</time>
                  </div>
                  <h3>
                    <Link to={`/news/${item.id}`}>{pickLang(item.titre, lang)}</Link>
                  </h3>
                  <Link to={`/news/${item.id}`} className="zh-news-more">
                    {t('home.newsBlock.readMore')}
                    <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CARRIÈRES */}
      <section className="zh-section zh-careers-wrap">
        <div className="zn-wrap">
          <Reveal className="zh-careers">
            <div className="zh-careers-text">
              <span className="zn-eyebrow zh-eyebrow-light">{t('home.careers.eyebrow')}</span>
              <h2 className="zn-h2">{t('home.careers.title')}</h2>
              <p>{t('home.careers.text')}</p>

              <div className="zh-careers-status">
                <span className="zn-pill zn-pill-green">
                  {openOffers > 0 ? t('home.careers.openings', { count: openOffers }) : t('home.careers.none')}
                </span>
              </div>

              <Link to="/carrieres" className="zn-btn zn-btn-white">
                {t('home.careers.cta')}
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
            <div className="zh-careers-media">
              <img src="/images/career-team.png" alt="" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="zh-section zh-faq">
        <div className="zn-wrap zh-faq-grid">
          <div className="zh-faq-intro">
            <span className="zn-eyebrow">FAQ</span>
            <h2 className="zn-h2">{t('home.faq.sectionTitle')}</h2>
            <Link to="/faq" className="zn-btn zn-btn-primary">
              {t('home.faq.cta')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
          <div className="zh-faq-list">
            <FAQSection items={homeFaqs} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
