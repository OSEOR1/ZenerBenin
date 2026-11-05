import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import { offres } from '../data/mockData.js';
import { formatDate } from '../utils/locale.js';
import { pickLang } from '../utils/i18nData.js';
import './Carrieres.css';

const initialForm = { nom: '', email: '', telephone: '', message: '' };

function JobDetail() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { id } = useParams();
  const offre = offres.find((o) => String(o.id) === id);
  const careersCrumb = [{ to: '/carrieres', label: t('nav.careers') }];

  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: remplacer par un vrai appel API (POST multipart avec le CV et
    // la lettre de motivation) une fois le backend PostgreSQL branché.
    setSuccess(true);
    setForm(initialForm);
    e.target.reset();
  };

  if (!offre) {
    return (
      <div className="page-jobdetail">
        <PageHero compact title={t('careers.jobDetail.notFound.title')} crumbs={careersCrumb} />
        <section className="zp-section">
          <div className="zn-wrap">
            <div className="zp-empty">
              <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
              <h3>{t('careers.jobDetail.notFound.title')}</h3>
              <p>{t('careers.jobDetail.notFound.text')}</p>
              <Link to="/carrieres" className="zn-btn zn-btn-primary">
                {t('careers.jobDetail.notFound.backLink')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const titre = pickLang(offre.titre, lang);
  const sections = [
    { key: 'description', icon: 'fa-file-lines', text: pickLang(offre.description, lang) },
    { key: 'missions', icon: 'fa-list-check', text: pickLang(offre.missions, lang), list: true },
    { key: 'profile', icon: 'fa-user-check', text: pickLang(offre.profil, lang), list: true },
  ];

  return (
    <div className="page-jobdetail">
      <PageHero
        image="/images/career-team.png"
        eyebrow={pickLang(offre.departement, lang)}
        title={titre}
        text={t('careers.jobDetail.hero.tagline')}
        crumbs={careersCrumb}
      >
        <span className="zp-hero-meta">
          <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
          {offre.ville}
        </span>
        <span className="zp-hero-meta">
          <i className="fa-solid fa-file-signature" aria-hidden="true"></i>
          {pickLang(offre.type_contrat, lang)}
        </span>
        <a href="#postuler" className="zn-btn zn-btn-accent">
          {t('careers.jobs.apply')}
          <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
      </PageHero>

      <section className="zp-section">
        <div className="zn-wrap job-layout">
          <div className="job-main">
            <Link to="/carrieres" className="zp-back">
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              {t('careers.jobDetail.backLink')}
            </Link>

            {sections.map((s) => (
              <div className="job-block" key={s.key}>
                <h2>
                  <span className="job-block-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
                  </span>
                  {t(`careers.jobDetail.sections.${s.key}`)}
                </h2>
                {s.list ? (
                  <ul className="zp-checklist">
                    {s.text.split('\n').filter(Boolean).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  s.text.split('\n').map((line, i) => <p key={i}>{line}</p>)
                )}
              </div>
            ))}
          </div>

          <aside className="zp-aside">
            <span className="zn-pill zn-pill-green job-status">
              <i className="fa-solid fa-circle" aria-hidden="true"></i>&nbsp;{t('careers.jobDetail.sidebar.active')}
            </span>
            <ul className="zp-info-list">
              <li>
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                <div>
                  <span>{t('careers.jobDetail.sidebar.location')}</span>
                  <strong>{offre.ville}</strong>
                </div>
              </li>
              <li>
                <i className="fa-solid fa-file-signature" aria-hidden="true"></i>
                <div>
                  <span>{t('careers.jobDetail.sidebar.contract')}</span>
                  <strong>{pickLang(offre.type_contrat, lang)}</strong>
                </div>
              </li>
              <li>
                <i className="fa-solid fa-sitemap" aria-hidden="true"></i>
                <div>
                  <span>{t('careers.jobDetail.sidebar.department')}</span>
                  <strong>{pickLang(offre.departement, lang)}</strong>
                </div>
              </li>
              <li>
                <i className="fa-regular fa-calendar" aria-hidden="true"></i>
                <div>
                  <span>{t('careers.jobDetail.sidebar.publishedDate')}</span>
                  <strong>{formatDate(offre.created_at, lang)}</strong>
                </div>
              </li>
              {offre.date_limite && (
                <li>
                  <i className="fa-regular fa-hourglass-half" aria-hidden="true"></i>
                  <div>
                    <span>{t('careers.jobs.deadline')}</span>
                    <strong>{formatDate(offre.date_limite, lang)}</strong>
                  </div>
                </li>
              )}
            </ul>
            <a href="#postuler" className="zn-btn zn-btn-primary job-aside-cta">
              {t('careers.jobs.apply')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
          </aside>
        </div>
      </section>

      <section className="zp-section zp-tint" id="postuler">
        <div className="zn-wrap job-apply">
          <div className="zp-panel">
            <div className="zp-panel-head">
              <span className="zn-eyebrow">{titre}</span>
              <h2 className="zn-h2">{t('careers.jobDetail.apply.title')}</h2>
              <p>{t('careers.jobDetail.apply.subtitle')}</p>
            </div>

            {success && (
              <div className="zp-alert" role="status">
                <span className="zp-alert-icon">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>
                <div>
                  <strong>{t('careers.jobDetail.success.title')}</strong>
                  <p>{t('careers.jobDetail.success.text')}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="zp-form-grid">
                <div className="zp-field">
                  <label htmlFor="jd-nom">{t('careers.jobDetail.apply.nameLabel')}</label>
                  <input id="jd-nom" type="text" name="nom" autoComplete="name" value={form.nom} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="jd-email">{t('careers.jobDetail.apply.emailLabel')}</label>
                  <input id="jd-email" type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="jd-tel">{t('careers.jobDetail.apply.phoneLabel')}</label>
                  <input id="jd-tel" type="tel" name="telephone" autoComplete="tel" value={form.telephone} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="jd-cv">{t('careers.jobDetail.apply.cvLabel')}</label>
                  <input id="jd-cv" type="file" name="cv" accept=".pdf,.doc,.docx" required />
                </div>

                <div className="zp-field zp-field--full">
                  <label htmlFor="jd-message">{t('careers.jobDetail.apply.motivationLabel')}</label>
                  <textarea
                    id="jd-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t('careers.jobDetail.apply.messagePlaceholder')}
                  ></textarea>
                </div>
              </div>

              <div className="zp-form-actions">
                <button type="submit" className="zn-btn zn-btn-primary">
                  <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                  {t('careers.jobDetail.apply.submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default JobDetail;
