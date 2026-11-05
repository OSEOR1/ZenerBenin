import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import StationsMap from '../components/StationsMap.jsx';
import { stations } from '../data/stations.js';
import './Contact.css';

const initialForm = { nom: '', email: '', telephone: '', sujet: '', message: '' };

function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const phone = t('contact.info.phone.value');
  const email = t('contact.info.email.value');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: remplacer par un vrai appel API (POST /api/contact) une fois
    // le backend PostgreSQL branché. Pour l'instant on simule l'envoi.
    setSubmitted(true);
    setForm(initialForm);

    if (window.confetti) {
      window.confetti({ particleCount: 250, spread: 180, origin: { y: 0.6 } });
    }
  };

  const infos = [
    {
      icon: 'fa-location-dot',
      title: t('contact.info.address.title'),
      lines: [t('contact.info.address.line1'), t('contact.info.address.line2')],
    },
    {
      icon: 'fa-phone',
      title: t('contact.info.phone.title'),
      lines: [phone],
      href: `tel:+229${phone.replace(/\s/g, '')}`,
    },
    {
      icon: 'fa-envelope',
      title: t('contact.info.email.title'),
      lines: [email],
      href: `mailto:${email}`,
    },
    {
      icon: 'fa-clock',
      title: t('contact.info.hours.title'),
      lines: [t('contact.info.hours.days'), t('contact.info.hours.time')],
    },
  ];

  return (
    <div className="page-contact">
      <PageHero
        image="/images/about-company.png"
        eyebrow={t('contact.hero.badge')}
        title={t('contact.hero.title')}
        text={t('contact.hero.description')}
        current={t('footer.contact')}
      />

      {/* COORDONNÉES — remontent sur le bandeau */}
      <section className="zp-section zp-overlap contact-infos-section">
        <div className="zn-wrap">
          <div className="contact-infos">
            {infos.map((info) => {
              const body = (
                <>
                  <span className="zp-card-icon">
                    <i className={`fa-solid ${info.icon}`} aria-hidden="true"></i>
                  </span>
                  <h3>{info.title}</h3>
                  {info.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </>
              );
              return info.href ? (
                <a className="zp-card contact-info" href={info.href} key={info.icon}>
                  {body}
                </a>
              ) : (
                <div className="zp-card contact-info" key={info.icon}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORMULAIRE + CARTE */}
      <section className="zp-section contact-main-section">
        <div className="zn-wrap contact-layout">
          <div className="zp-panel">
            <div className="zp-panel-head">
              <span className="zn-eyebrow">{t('contact.info.header.title')}</span>
              <h2 className="zn-h2">{t('contact.form.header.title')}</h2>
              <p>{t('contact.form.header.text')}</p>
            </div>

            {submitted && (
              <div className="zp-alert" role="status">
                <span className="zp-alert-icon">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                </span>
                <div>
                  <strong>{t('contact.form.success.title')}</strong>
                  <p>{t('contact.form.success.text')}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="zp-form-grid">
                <div className="zp-field">
                  <label htmlFor="ct-nom">{t('contact.form.fields.name.label')}</label>
                  <input
                    id="ct-nom"
                    type="text"
                    name="nom"
                    autoComplete="name"
                    placeholder={t('contact.form.fields.name.placeholder')}
                    value={form.nom}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="zp-field">
                  <label htmlFor="ct-email">{t('contact.form.fields.email.label')}</label>
                  <input
                    id="ct-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder={t('contact.form.fields.email.placeholder')}
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="zp-field">
                  <label htmlFor="ct-tel">{t('contact.form.fields.phone.label')}</label>
                  <input
                    id="ct-tel"
                    type="tel"
                    name="telephone"
                    autoComplete="tel"
                    placeholder={t('contact.form.fields.phone.placeholder')}
                    value={form.telephone}
                    onChange={handleChange}
                  />
                </div>

                <div className="zp-field">
                  <label htmlFor="ct-sujet">{t('contact.form.fields.subject.label')}</label>
                  <input
                    id="ct-sujet"
                    type="text"
                    name="sujet"
                    placeholder={t('contact.form.fields.subject.placeholder')}
                    value={form.sujet}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="zp-field zp-field--full">
                  <label htmlFor="ct-message">{t('contact.form.fields.message.label')}</label>
                  <textarea
                    id="ct-message"
                    name="message"
                    placeholder={t('contact.form.fields.message.placeholder')}
                    value={form.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
              </div>

              <div className="zp-form-actions">
                <button type="submit" className="zn-btn zn-btn-primary">
                  <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                  {t('contact.form.submitCta')}
                </button>
              </div>
            </form>
          </div>

          <aside className="contact-map">
            <h2 className="zp-h3">{t('contact.map.title')}</h2>
            <p>{t('contact.info.header.text')}</p>
            <div className="contact-map-frame">
              <StationsMap stations={stations} />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default Contact;
