import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import FAQSection from '../components/FAQSection.jsx';
import Reveal from '../components/Reveal.jsx';
import { faqs } from '../data/faq.js';
import { stations } from '../data/stations.js';
import { pickLang } from '../utils/i18nData.js';
import './ZenCard.css';

const initialForm = { nom: '', telephone: '', email: '', ville: '', type: '', station: '' };

function ZenCard() {
  const { t, i18n } = useTranslation();

  const zencardFaqs = faqs
    .filter((item) => item.category === 'zencard')
    .map((item) => ({
      id: item.id,
      question: pickLang(item.question, i18n.language),
      answer: pickLang(item.answer, i18n.language),
    }));

  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: remplacer par un vrai appel API (POST multipart avec la photo
    // de CNI) une fois le backend PostgreSQL branché.
    setSubmitted(true);
    setForm(initialForm);
    e.target.reset();
  };

  const benefits = [
    { key: 'speed', icon: 'fa-bolt' },
    { key: 'security', icon: 'fa-shield-halved' },
    { key: 'tracking', icon: 'fa-chart-pie' },
    { key: 'accepted', icon: 'fa-gas-pump' },
  ];

  const steps = ['form', 'validation', 'pickup'];

  return (
    <div className="page-zencard">
      <PageHero
        image="/images/zencard_pub3.jpg"
        eyebrow={t('zencard.hero.badge')}
        title={t('zencard.hero.title')}
        text={t('home.slides.zencard.text')}
        current={t('nav.zencard')}
      >
        <a href="#demande" className="zn-btn zn-btn-accent">
          {t('zencard.cta.button')}
          <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
        <Link to="/bon_plan" className="zn-btn zn-btn-light">
          {t('nav.bonPlan')}
        </Link>
      </PageHero>

      {/* AVANTAGES */}
      <section className="zp-section">
        <div className="zn-wrap zc-benefits">
          <Reveal className="zp-media zp-media--deco">
            <img src="/images/zencard_pub2.jpg" alt={t('zencard.benefits.imageAlt')} loading="lazy" />
          </Reveal>

          <div>
            <div className="zp-head">
              <span className="zn-eyebrow">{t('zencard.hero.badge')}</span>
              <h2 className="zn-h2">{t('zencard.benefits.heading')}</h2>
            </div>
            <div className="zp-grid zp-grid--2">
              {benefits.map((b) => (
                <Reveal className="zp-card" key={b.key}>
                  <span className="zp-card-icon">
                    <i className={`fa-solid ${b.icon}`} aria-hidden="true"></i>
                  </span>
                  <h3>{t(`zencard.benefits.cards.${b.key}.title`)}</h3>
                  <p>{t(`zencard.benefits.cards.${b.key}.text`)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ÉTAPES */}
      <section className="zp-section zp-tint">
        <div className="zn-wrap">
          <div className="zp-head zp-head--center">
            <span className="zn-eyebrow">{t('zencard.hero.badge')}</span>
            <h2 className="zn-h2">{t('zencard.steps.heading')}</h2>
          </div>

          <div className="zp-steps" style={{ '--zp-steps': 3 }}>
            {steps.map((key, i) => (
              <Reveal className="zp-step" key={key}>
                <span className="zp-step-num">{i + 1}</span>
                <h3>{t(`zencard.steps.items.${key}.title`)}</h3>
                <p>{t(`zencard.steps.items.${key}.text`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section className="zp-section" id="demande">
        <div className="zn-wrap zc-form-layout">
          <div className="zc-form-intro">
            <div className="zc-card-visual" aria-hidden="true">
              <span className="zc-card-chip"></span>
              <span className="zc-card-brand">ZenCard</span>
              <span className="zc-card-number">•••• •••• •••• 2026</span>
              <span className="zc-card-name">ZENER BÉNIN</span>
            </div>
            <ul className="zp-checklist">
              {benefits.map((b) => (
                <li key={b.key}>{t(`zencard.benefits.cards.${b.key}.text`)}</li>
              ))}
            </ul>
          </div>

          <div className="zp-panel">
            <div className="zp-panel-head">
              <span className="zn-eyebrow">{t('zencard.hero.badge')}</span>
              <h2 className="zn-h2">{t('zencard.form.heading')}</h2>
            </div>

            {submitted && (
              <div className="zp-alert" role="status">
                <span className="zp-alert-icon">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>
                <div>
                  <p>{t('zencard.form.successMessage')}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="zp-form-grid">
                <div className="zp-field">
                  <label htmlFor="zc-nom">{t('zencard.form.labels.fullName')}</label>
                  <input id="zc-nom" type="text" name="nom" autoComplete="name" value={form.nom} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="zc-tel">{t('zencard.form.labels.phone')}</label>
                  <input id="zc-tel" type="tel" name="telephone" autoComplete="tel" value={form.telephone} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="zc-email">{t('zencard.form.labels.email')}</label>
                  <input id="zc-email" type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="zc-ville">{t('zencard.form.labels.city')}</label>
                  <input id="zc-ville" type="text" name="ville" autoComplete="address-level2" value={form.ville} onChange={handleChange} required />
                </div>

                <div className="zp-field">
                  <label htmlFor="zc-type">{t('zencard.form.labels.type')}</label>
                  <select id="zc-type" name="type" value={form.type} onChange={handleChange} required>
                    <option value="">{t('zencard.form.typeOptions.select')}</option>
                    <option value="Particulier">{t('zencard.form.typeOptions.individual')}</option>
                    <option value="Entreprise">{t('zencard.form.typeOptions.business')}</option>
                  </select>
                </div>

                <div className="zp-field">
                  <label htmlFor="zc-station">{t('zencard.form.labels.station')}</label>
                  <select id="zc-station" name="station" value={form.station} onChange={handleChange} required>
                    <option value="">{t('zencard.form.stationPlaceholder')}</option>
                    {stations.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} — {s.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="zp-field zp-field--full">
                  <label htmlFor="zc-cni">{t('zencard.form.labels.idPhoto')}</label>
                  <input id="zc-cni" type="file" name="cni" accept="image/*" required />
                </div>
              </div>

              <div className="zp-form-actions">
                <button type="submit" className="zn-btn zn-btn-primary">
                  <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                  {t('zencard.form.submitCta')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {zencardFaqs.length > 0 && (
        <section className="zp-section zp-white">
          <div className="zn-wrap zc-faq">
            <div className="zp-head">
              <span className="zn-eyebrow">FAQ</span>
              <h2 className="zn-h2">{t('zencard.faq.heading')}</h2>
              <Link to="/faq" className="zn-btn zn-btn-ghost zc-faq-more">
                {t('home.faq.cta')}
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
            <div className="zp-accordion">
              <FAQSection items={zencardFaqs} />
            </div>
          </div>
        </section>
      )}

      <div className="zp-white">
        <CtaBand title={t('zencard.cta.title')} text={t('zencard.cta.text')} image="/images/zencard_product.jpg">
          <a href="#demande" className="zn-btn zn-btn-accent">
            {t('zencard.cta.button')}
            <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
          </a>
        </CtaBand>
      </div>
    </div>
  );
}

export default ZenCard;
