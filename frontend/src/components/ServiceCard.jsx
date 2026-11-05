import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Reveal from './Reveal.jsx';

function ServiceCard({ img, icon, title, text }) {
  const { t } = useTranslation();

  return (
    <Reveal as="article" className="zp-img-card service-card">
      <div className="zp-img-card-media">
        <img src={img} alt="" loading="lazy" />
      </div>

      <div className="zp-img-card-body">
        {icon && (
          <span className="service-card-icon">
            <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
          </span>
        )}
        <h3>{title}</h3>
        <p>{text}</p>

        <Link to="/contact" className="zp-link-pill">
          {t('cards.learnMore')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </div>
    </Reveal>
  );
}

export default ServiceCard;
