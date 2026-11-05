import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import Reveal from '../components/Reveal.jsx';

function Services() {
  const { t } = useTranslation();

  const services = [
    { img: '/images/card1.jpg', key: 'fuel', icon: 'fa-gas-pump' },
    { img: '/images/card2.jpg', key: 'gas', icon: 'fa-fire-flame-simple' },
    { img: '/images/card3.jpg', key: 'lubricants', icon: 'fa-oil-can' },
    { img: '/images/card4.jpg', key: 'proximity', icon: 'fa-store' },
    { img: '/images/card5.jpg', key: 'environment', icon: 'fa-leaf' },
  ];

  const whyItems = ['network', 'products', 'service', 'innovation', 'team'];
  const steps = ['analysis', 'advice', 'implementation', 'monitoring'];

  return (
    <div className="page-services">
      <PageHero
        image="/images/card1.jpg"
        eyebrow={t('services.hero.badge')}
        title={t('services.hero.title')}
        text={t('services.intro.text')}
        current={t('nav.services')}
      >
        <Link to="/contact" className="zn-btn zn-btn-accent">
          {t('services.cta.button')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </PageHero>

      {/* NOS SERVICES */}
      <section className="zp-section">
        <div className="zn-wrap">
          <div className="zp-head zp-head--row">
            <div>
              <span className="zn-eyebrow">{t('services.grid.sectionTitle')}</span>
              <h2 className="zn-h2">{t('services.intro.title')}</h2>
            </div>
          </div>

          <div className="zp-grid">
            {services.map((s) => (
              <ServiceCard
                key={s.key}
                img={s.img}
                icon={s.icon}
                title={t(`services.grid.cards.${s.key}.title`)}
                text={t(`services.grid.cards.${s.key}.text`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* NOS ÉNERGIES */}
      <section className="zp-section zp-tint">
        <div className="zn-wrap zp-split">
          <Reveal className="zp-prose">
            <span className="zn-eyebrow">{t('services.energies.eyebrow')}</span>
            <h2 className="zn-h2">{t('services.energies.title')}</h2>
            <p>{t('services.energies.text')}</p>
            <ul className="energy-chips">
              {t('services.energies.items', { returnObjects: true }).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="zp-media zp-media--deco">
            <img src="/images/zener-depot.jpg" alt="" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* POURQUOI NOUS */}
      <section className="zp-section zp-white">
        <div className="zn-wrap zp-split">
          <Reveal className="zp-media zp-media--deco">
            <img src="/images/why-zener.png" alt="" loading="lazy" />
          </Reveal>

          <Reveal className="zp-prose">
            <span className="zn-eyebrow">ZENER</span>
            <h2 className="zn-h2">{t('services.why.title')}</h2>
            <ul className="zp-checklist">
              {whyItems.map((key) => (
                <li key={key}>{t(`services.why.items.${key}`)}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* PROCESSUS */}
      <section className="zp-section zp-tint">
        <div className="zn-wrap">
          <div className="zp-head zp-head--center">
            <span className="zn-eyebrow">{t('services.hero.badge')}</span>
            <h2 className="zn-h2">{t('services.process.title')}</h2>
          </div>

          <div className="zp-steps">
            {steps.map((key, i) => (
              <Reveal className="zp-step" key={key}>
                <span className="zp-step-num">0{i + 1}</span>
                <h3>{t(`services.process.steps.${key}`)}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="zp-tint">
        <CtaBand title={t('services.cta.title')} text={t('services.cta.text')} image="/images/card5.jpg">
          <Link to="/contact" className="zn-btn zn-btn-accent">
            {t('services.cta.button')}
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </Link>
        </CtaBand>
      </div>
    </div>
  );
}

export default Services;
