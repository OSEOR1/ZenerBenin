import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import './BonPlan.css';

/** Fenêtre modale simple : fond cliquable, touche Échap, focus sur le bouton fermer. */
function Modal({ open, onClose, label, closeLabel, className = '', children }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="bp-modal-bg" onClick={onClose}>
      <div
        className={`bp-modal ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="bp-modal-close" onClick={onClose} aria-label={closeLabel} ref={closeRef}>
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        {children}
      </div>
    </div>
  );
}

function BonPlan() {
  const { t } = useTranslation();
  const [lightbox, setLightbox] = useState(null); // { image, title } | null
  const [zencardOpen, setZencardOpen] = useState(false);

  const galleryItems = ['pub2', 'pub3', 'pub5', 'pub5b', 'pub6', 'pub6b', 'pub7', 'product'].map((key) => ({
    key,
    img: key === 'product' ? '/images/zencard_product.jpg' : `/images/zencard_${key}.jpg`,
    alt: t(`bonPlan.gallery.items.${key}.alt`),
    title: t(`bonPlan.gallery.items.${key}.title`),
  }));

  // Le texte du bouton contient un emoji (💳) dans les traductions : on le retire,
  // l'icône est déjà affichée à côté.
  const rechargeLabel = t('bonPlan.hero.cta').replace(/^[^\p{L}]+/u, '');

  return (
    <div className="page-bonplan">
      <PageHero
        image="/images/zencard_pub7.jpg"
        eyebrow={t('bonPlan.hero.tag')}
        title={`${t('bonPlan.hero.titleLine1')} ${t('bonPlan.hero.titleAmp')} ${t('bonPlan.hero.titleLine2')}`}
        text={t('bonPlan.hero.text')}
        current={t('nav.bonPlan')}
      >
        <button type="button" className="zn-btn zn-btn-accent" onClick={() => setZencardOpen(true)}>
          <i className="fa-solid fa-credit-card" aria-hidden="true"></i>
          {rechargeLabel}
        </button>
        <Link to="/zencard" className="zn-btn zn-btn-light">
          {t('nav.zencard')}
        </Link>
      </PageHero>

      {/* BANDEAU ANNIVERSAIRE */}
      <section className="bp-anniv-wrap">
        <div className="zn-wrap">
          <div className="bp-anniv">
            <span className="bp-anniv-badge">{t('bonPlan.anniv.badge')}</span>
            <p>
              {t('bonPlan.anniv.textBefore')} <strong>{t('bonPlan.anniv.textStrong')}</strong>{' '}
              {t('bonPlan.anniv.textAfter')}
            </p>
          </div>
        </div>
      </section>

      {/* GALERIE */}
      <section className="zp-section">
        <div className="zn-wrap">
          <div className="zp-head zp-head--center">
            <span className="zn-eyebrow">{t('bonPlan.section.tag')}</span>
            <h2 className="zn-h2">{t('bonPlan.section.title')}</h2>
          </div>

          <div className="bp-grid">
            {galleryItems.map((item) => (
              <Reveal as="article" className="bp-card" key={item.key}>
                <button
                  type="button"
                  className="bp-card-media"
                  onClick={() => setLightbox({ image: item.img, title: item.title })}
                  aria-label={`${item.title} — ${t('bonPlan.gallery.enlarge').replace(/^[^\p{L}]+/u, '')}`}
                >
                  <img src={item.img} alt={item.alt} loading="lazy" />
                  <span className="bp-card-zoom" aria-hidden="true">
                    <i className="fa-solid fa-magnifying-glass-plus"></i>
                  </span>
                </button>
                <div className="bp-card-body">
                  <span className="zn-pill">{t('bonPlan.gallery.badge')}</span>
                  <h3>{item.title}</h3>
                </div>
              </Reveal>
            ))}

            {/* carte texte (partenaire) */}
            <Reveal as="article" className="bp-text-card">
              <span className="zp-card-icon">
                <i className="fa-solid fa-lightbulb" aria-hidden="true"></i>
              </span>
              <span className="zn-pill zn-pill-green">{t('bonPlan.textCard.badge')}</span>
              <h3>{t('bonPlan.textCard.title')}</h3>
              <p>{t('bonPlan.textCard.text')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        label={lightbox?.title}
        closeLabel={t('careers.jobDetail.success.close')}
        className="bp-lightbox"
      >
        {lightbox && (
          <>
            <img src={lightbox.image} alt="" />
            <p>{lightbox.title}</p>
          </>
        )}
      </Modal>

      <Modal
        open={zencardOpen}
        onClose={() => setZencardOpen(false)}
        label={t('bonPlan.zencardModal.title')}
        closeLabel={t('careers.jobDetail.success.close')}
        className="bp-info"
      >
        <span className="bp-info-icon">
          <i className="fa-solid fa-credit-card" aria-hidden="true"></i>
        </span>
        <h2>{t('bonPlan.zencardModal.title')}</h2>
        <p>{t('bonPlan.zencardModal.text')}</p>
        <Link to="/zencard" className="zn-btn zn-btn-primary">
          {t('nav.zencard')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </Modal>
    </div>
  );
}

export default BonPlan;
