import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Counter from '../components/Counter.jsx';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Reveal from '../components/Reveal.jsx';
import './About.css';

function SplitBlock({ image, eyebrow, title, paragraphs, reverse = false, tint = false, id, children }) {
  return (
    <section className={`zp-section ${tint ? 'zp-tint' : 'zp-white'}`} id={id}>
      <div className={`zn-wrap zp-split${reverse ? ' zp-split--reverse' : ''}`}>
        <Reveal className="zp-media zp-media--deco">
          <img src={image} alt="" loading="lazy" />
        </Reveal>
        <Reveal className="zp-prose">
          <span className="zn-eyebrow">{eyebrow}</span>
          <h2 className="zn-h2">{title}</h2>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  const { t } = useTranslation();

  const metiers = [
    { img: '/images/card3.jpg', key: 'maritime' },
    { img: '/images/card1.jpg', key: 'fuel' },
    { img: '/images/card2.jpg', key: 'gas' },
    { img: '/images/zencard_product.jpg', key: 'cards', subtitle: true },
    { img: '/images/card4.jpg', key: 'lubricants' },
  ];

  const profils = [
    { icon: 'fa-building', key: 'business' },
    { icon: 'fa-utensils', key: 'horeca' },
    { icon: 'fa-handshake', key: 'partners' },
  ];

  const aboutStats = [
    { target: 25, prefix: '', label: t('about.stats.stations') },
    { target: 15, prefix: '', label: t('about.stats.partners') },
    { target: 5000000, prefix: '', label: t('about.stats.clients') },
    { target: 15, prefix: '', label: t('about.stats.experience') },
  ];

  const digitalSolutions = [
    { icon: 'fa-credit-card', key: 'zencard' },
    { icon: 'fa-users', key: 'zenfamili' },
    { icon: 'fa-shield-halved', key: 'security' },
    { icon: 'fa-route', key: 'zenmobility' },
  ];

  return (
    <div className="page-about">
      <PageHero
        image="/images/about-hero.png"
        eyebrow={t('about.hero.badge')}
        title={t('about.hero.title')}
        text={t('about.hero.description')}
        current={t('nav.about')}
      />

      {/* ZENER EN QUELQUES MOTS */}
      <section className="zp-section">
        <div className="zn-wrap zp-split">
          <Reveal className="zp-media zp-media--deco">
            <img src="/images/about-company.png" alt="" loading="lazy" />
            <div className="zp-media-badge">
              <strong>15+</strong>
              <span>{t('about.company.badge')}</span>
            </div>
          </Reveal>

          <Reveal className="zp-prose">
            <span className="zn-eyebrow">{t('about.company.subtitle')}</span>
            <h2 className="zn-h2">{t('about.company.title')}</h2>
            <p>{t('about.company.p1')}</p>
            <p>{t('about.company.p2')}</p>
            <ul className="zp-checklist zp-checklist--cols">
              <li>{t('about.company.list.quality')}</li>
              <li>{t('about.company.list.coverage')}</li>
              <li>{t('about.company.list.support')}</li>
              <li>{t('about.company.list.innovation')}</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="zp-section--tight about-stats-band">
        <div className="zn-wrap">
          <div className="zp-stats">
            {aboutStats.map((stat) => (
              <div className="zp-stat" key={stat.label}>
                <span className="zp-stat-num">
                  {stat.prefix}
                  <Counter target={stat.target} />
                </span>
                <span className="zp-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SplitBlock
        image="/images/why-zener.png"
        eyebrow={t('about.vision.eyebrow')}
        title={t('about.vision.title')}
        paragraphs={[t('about.vision.p1'), t('about.vision.p2')]}
      />

      <SplitBlock
        tint
        reverse
        image="/images/qualite2.jpg"
        eyebrow={t('about.governance.eyebrow')}
        title={t('about.governance.title')}
        paragraphs={[t('about.governance.p1'), t('about.governance.p2')]}
      />

      <SplitBlock
        image="/images/zener-depot.jpg"
        eyebrow={t('about.presence.eyebrow')}
        title={t('about.presence.title')}
        paragraphs={[t('about.presence.p1'), t('about.presence.p2')]}
      >
        <Link to="/stations" className="zn-btn zn-btn-primary">
          {t('about.presence.cta')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </SplitBlock>

      <SplitBlock
        tint
        reverse
        image="/images/career-team.png"
        eyebrow={t('about.careers.eyebrow')}
        title={t('about.careers.title')}
        paragraphs={[t('about.careers.text')]}
      >
        <Link to="/carrieres" className="zn-btn zn-btn-primary">
          {t('about.careers.cta')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </SplitBlock>

      {/* FILIALES & MÉTIERS */}
      <section className="zp-section zp-white">
        <div className="zn-wrap">
          <div className="zp-head zp-head--center">
            <span className="zn-eyebrow">{t('about.subsidiaries.eyebrow')}</span>
            <h2 className="zn-h2">{t('about.subsidiaries.title')}</h2>
            <p className="zn-lead">{t('about.subsidiaries.intro')}</p>
          </div>

          <div className="about-metiers-head">
            <h3 className="zp-h3">{t('about.subsidiaries.metiersTitle')}</h3>
            <p>{t('about.subsidiaries.metiersIntro')}</p>
          </div>

          <div className="about-mosaic">
            {metiers.map((m) => (
              <Reveal as="article" className="zp-photo-card" key={m.key}>
                <img src={m.img} alt="" loading="lazy" />
                <div className="zp-photo-card-body">
                  <h3>{t(`about.subsidiaries.metiers.${m.key}.title`)}</h3>
                  {m.subtitle && <h4>{t(`about.subsidiaries.metiers.${m.key}.subtitle`)}</h4>}
                  <p>{t(`about.subsidiaries.metiers.${m.key}.text`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VOTRE PROFIL */}
      <section className="zp-section zp-tint">
        <div className="zn-wrap">
          <div className="zp-head zp-head--center">
            <span className="zn-eyebrow">{t('about.profile.eyebrow')}</span>
            <h2 className="zn-h2">{t('about.profile.title')}</h2>
          </div>

          <div className="zp-grid">
            {profils.map((p) => (
              <Reveal className="zp-card" key={p.key}>
                <span className="zp-card-icon">
                  <i className={`fa-solid ${p.icon}`} aria-hidden="true"></i>
                </span>
                <h3>{t(`about.profile.cards.${p.key}.title`)}</h3>
                <p>{t(`about.profile.cards.${p.key}.text`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL & INNOVATION */}
      <section className="zp-section zp-white">
        <div className="zn-wrap">
          <div className="zp-head zp-head--center">
            <span className="zn-eyebrow">{t('about.digital.eyebrow')}</span>
            <h2 className="zn-h2">{t('about.digital.title')}</h2>
            <p className="zn-lead">{t('about.digital.p1')}</p>
            <p className="zn-lead">{t('about.digital.p2')}</p>
          </div>

          <div className="zp-grid zp-grid--4">
            {digitalSolutions.map((d) => (
              <Reveal className="zp-card" key={d.key}>
                <span className="zp-card-icon">
                  <i className={`fa-solid ${d.icon}`} aria-hidden="true"></i>
                </span>
                <h3>{t(`about.digital.cards.${d.key}.title`)}</h3>
                <p>{t(`about.digital.cards.${d.key}.text`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SplitBlock
        tint
        id="politique-rse"
        image="/images/station1.png"
        eyebrow={t('about.rse.eyebrow')}
        title={t('about.rse.title')}
        paragraphs={[t('about.rse.p1'), t('about.rse.p2'), t('about.rse.p3')]}
      />

      {/* MISSION & VISION */}
      <section className="zp-section">
        <div className="zn-wrap">
          <div className="zp-grid zp-grid--2">
            <Reveal className="about-mission about-mission--blue">
              <i className="fa-solid fa-bullseye" aria-hidden="true"></i>
              <h3>{t('about.mission.mission.title')}</h3>
              <p>{t('about.mission.mission.text')}</p>
            </Reveal>
            <Reveal className="about-mission about-mission--green">
              <i className="fa-solid fa-eye" aria-hidden="true"></i>
              <h3>{t('about.mission.vision.title')}</h3>
              <p>{t('about.mission.vision.text')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand title={t('about.cta.title')} text={t('about.cta.text')} image="/images/hero-zener.png">
        <Link to="/contact" className="zn-btn zn-btn-accent">
          {t('about.cta.button')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </CtaBand>
    </div>
  );
}

export default About;
