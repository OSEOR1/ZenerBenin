import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Reveal from '../components/Reveal.jsx';
import { offres } from '../data/mockData.js';
import { formatDate } from '../utils/locale.js';
import { pickLang } from '../utils/i18nData.js';
import './Carrieres.css';

const initialForm = { nom: '', email: '', telephone: '', poste: '', message: '' };

function Carrieres() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const fmtDate = (d) => formatDate(d, lang);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: remplacer par un vrai appel API (POST multipart avec le CV et
    // la lettre de motivation) une fois le backend PostgreSQL branché.
    setSubmitted(true);
    setForm(initialForm);
    e.target.reset();
  };

  const values = [
    { key: 'training', icon: 'fa-graduation-cap' },
    { key: 'innovation', icon: 'fa-lightbulb' },
    { key: 'growth', icon: 'fa-chart-line' },
    { key: 'wellbeing', icon: 'fa-heart' },
  ];

  const stats = [
    { value: '350+', label: t('careers.stats.partners') },
    { value: '25+', label: t('careers.stats.stations') },
    { value: '15+', label: t('careers.stats.experience') },
    { value: '100%', label: t('careers.stats.commitment') },
  ];

  return (
    <div className="page-carrieres">
      <PageHero
        image="/images/career-team.png"
        eyebrow={t('careers.hero.badge')}
        title={t('careers.hero.title')}
        text={t('careers.hero.text')}
        current={t('nav.careers')}
      >
        <a href="#offres" className="zn-btn zn-btn-accent">
          {t('careers.jobs.sectionTitle')}
          <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
        <a href="#candidature" className="zn-btn zn-btn-light">
          {t('careers.application.title')}
        </a>
      </PageHero>

      {/* POURQUOI NOUS REJOINDRE */}
      <section className="zp-section">
        <div className="zn-wrap zp-split">
          <Reveal className="zp-media zp-media--deco">
            <img src="/images/hero-zener.png" alt="" loading="lazy" />
          </Reveal>
          <Reveal className="zp-prose">
            <span className="zn-eyebrow">ZENER</span>
            <h2 className="zn-h2">{t('careers.intro.title')}</h2>
            <p>{t('careers.intro.text')}</p>
          </Reveal>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="zp-section--tight careers-stats">
        <div className="zn-wrap">
          <div className="zp-stats">
            {stats.map((s) => (
              <div className="zp-stat" key={s.label}>
                <span className="zp-stat-num">{s.value}</span>
                <span className="zp-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS RH */}
      <section className="zp-section zp-white">
        <div className="zn-wrap">
          <div className="zp-head zp-head--center">
            <span className="zn-eyebrow">{t('careers.hero.badge')}</span>
            <h2 className="zn-h2">{t('careers.values.sectionTitle')}</h2>
          </div>

          <div className="zp-grid zp-grid--4">
            {values.map((v) => (
              <Reveal className="zp-card" key={v.key}>
                <span className="zp-card-icon">
                  <i className={`fa-solid ${v.icon}`} aria-hidden="true"></i>
                </span>
                <h3>{t(`careers.values.${v.key}.title`)}</h3>
                <p>{t(`careers.values.${v.key}.text`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section className="zp-section zp-tint" id="offres">
        <div className="zn-wrap">
          <div className="zp-head zp-head--row">
            <div>
              <span className="zn-eyebrow">{t('careers.hero.badge')}</span>
              <h2 className="zn-h2">{t('careers.jobs.sectionTitle')}</h2>
            </div>
            {offres.length > 0 && (
              <span className="zn-pill zn-pill-green">{t('home.careers.openings', { count: offres.length })}</span>
            )}
          </div>

          {offres.length === 0 ? (
            <div className="zp-empty">
              <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
              <h3>{t('careers.jobs.emptyTitle')}</h3>
              <p>{t('careers.jobs.emptyText')}</p>
            </div>
          ) : (
            <div className="jobs-list">
              {offres.map((offre) => (
                <Reveal as="article" className="job-row" key={offre.id}>
                  <span className="job-row-icon">
                    <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
                  </span>

                  <div className="job-row-info">
                    <h3>
                      <Link to={`/carrieres/offre/${offre.id}`}>{pickLang(offre.titre, lang)}</Link>
                    </h3>
                    <div className="job-row-tags">
                      <span>
                        <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                        {offre.ville}
                      </span>
                      <span>
                        <i className="fa-solid fa-file-signature" aria-hidden="true"></i>
                        {pickLang(offre.type_contrat, lang)}
                      </span>
                      {offre.departement && (
                        <span>
                          <i className="fa-solid fa-sitemap" aria-hidden="true"></i>
                          {pickLang(offre.departement, lang)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="job-row-date">
                    {offre.date_limite && (
                      <>
                        <small>{t('careers.jobs.deadline')}</small>
                        <strong>{fmtDate(offre.date_limite)}</strong>
                      </>
                    )}
                  </div>

                  <Link to={`/carrieres/offre/${offre.id}`} className="zn-btn zn-btn-primary">
                    {t('careers.jobs.apply')}
                    <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CANDIDATURE SPONTANÉE */}
      <section className="zp-section" id="candidature">
        <div className="zn-wrap application-layout">
          <div className="zp-prose application-intro">
            <span className="zn-eyebrow">{t('careers.hero.badge')}</span>
            <h2 className="zn-h2">{t('careers.application.title')}</h2>
            <p>{t('careers.application.text')}</p>
            <ul className="zp-checklist">
              {values.map((v) => (
                <li key={v.key}>
                  <strong>{t(`careers.values.${v.key}.title`)}</strong> — {t(`careers.values.${v.key}.text`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="zp-panel">
            {submitted && (
              <div className="zp-alert" role="status">
                <span className="zp-alert-icon">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>
                <div>
                  <strong>{t('careers.successMessage')}</strong>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="zp-form-grid">
                <div className="zp-field">
                  <label htmlFor="sp-nom">{t('careers.application.namePlaceholder')} *</label>
                  <input id="sp-nom" type="text" name="nom" autoComplete="name" value={form.nom} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="sp-email">{t('careers.application.emailPlaceholder')} *</label>
                  <input id="sp-email" type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="sp-tel">{t('careers.application.phonePlaceholder')} *</label>
                  <input id="sp-tel" type="tel" name="telephone" autoComplete="tel" value={form.telephone} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="sp-poste">{t('careers.application.positionPlaceholder')}</label>
                  <input id="sp-poste" type="text" name="poste" value={form.poste} onChange={handleChange} />
                </div>

                <div className="zp-field">
                  <label htmlFor="sp-cv">{t('careers.application.cvLabel')}</label>
                  <input id="sp-cv" type="file" name="cv" accept=".pdf,.doc,.docx" required />
                </div>

                <div className="zp-field">
                  <label htmlFor="sp-lettre">{t('careers.application.coverLetterLabel')}</label>
                  <input id="sp-lettre" type="file" name="lettre_motivation" accept=".pdf,.doc,.docx" />
                </div>

                <div className="zp-field zp-field--full">
                  <label htmlFor="sp-message" className="sr-only">
                    {t('careers.application.messagePlaceholder')}
                  </label>
                  <textarea
                    id="sp-message"
                    name="message"
                    placeholder={t('careers.application.messagePlaceholder')}
                    value={form.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>

              <div className="zp-form-actions">
                <button type="submit" className="zn-btn zn-btn-primary">
                  <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                  {t('careers.application.submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <CtaBand title={t('careers.cta.title')} text={t('careers.cta.text')} image="/images/about-company.png">
        <Link to="/contact" className="zn-btn zn-btn-accent">
          {t('careers.cta.button')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </CtaBand>
    </div>
  );
}

export default Carrieres;
