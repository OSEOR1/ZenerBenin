/**
 * Bloc d'appel à l'action de fin de page (encart bleu arrondi).
 * Les boutons sont passés en children.
 */
function CtaBand({ eyebrow, title, text, image = '/images/station1.png', children }) {
  return (
    <section className="zp-section zp-cta-section">
      <div className="zn-wrap">
        <div className="zp-cta">
          <div className="zp-cta-text">
            {eyebrow && <span className="zn-eyebrow zp-cta-eyebrow">{eyebrow}</span>}
            <h2 className="zn-h2">{title}</h2>
            {text && <p>{text}</p>}
            {children && <div className="zp-cta-actions">{children}</div>}
          </div>
          {image && (
            <div className="zp-cta-media" aria-hidden="true">
              <img src={image} alt="" loading="lazy" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
