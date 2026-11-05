import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

/**
 * Bandeau de titre commun aux pages internes du site public.
 *
 * - image   : visuel de fond (optionnel ; sans image → fond bleu nuit uni)
 * - crumbs  : étapes intermédiaires du fil d'Ariane [{ to, label }]
 *             (Accueil est ajouté automatiquement, la page courante = title)
 * - compact : version basse, pour les pages utilitaires (panier, commande…)
 * - children: boutons / méta affichés sous le texte
 */
function PageHero({ eyebrow, title, text, image, crumbs = [], current, compact = false, children }) {
  const { t } = useTranslation();

  return (
    <section className={`zp-hero${compact ? ' zp-hero--compact' : ''}${image ? '' : ' zp-hero--plain'}`}>
      {image && <img className="zp-hero-bg" src={image} alt="" />}
      <div className="zp-hero-shade" aria-hidden="true"></div>

      <div className="zn-wrap zp-hero-inner">
        <nav className="zp-crumbs" aria-label={t('breadcrumb.label')}>
          <ol>
            <li>
              <Link to="/">{t('nav.home')}</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.to}>
                <Link to={c.to}>{c.label}</Link>
              </li>
            ))}
            <li aria-current="page">{current || title}</li>
          </ol>
        </nav>

        {eyebrow && <span className="zp-hero-eyebrow">{eyebrow}</span>}
        <h1 className="zp-hero-title">{title}</h1>
        {text && <p className="zp-hero-text">{text}</p>}
        {children && <div className="zp-hero-extra">{children}</div>}
      </div>
    </section>
  );
}

export default PageHero;
