import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function StationCard({ id, name, image, city, address, phone }) {
  const { t } = useTranslation();

  return (
    <article className="station-card">
      <Link to={`/stations/${id}`} className="station-card-media" tabIndex={-1} aria-hidden="true">
        <img src={image} alt="" loading="lazy" />
      </Link>

      <div className="station-card-body">
        <span className="zn-pill">
          <i className="fa-solid fa-location-dot" aria-hidden="true"></i>&nbsp;{city}
        </span>

        <h3>
          <Link to={`/stations/${id}`}>{name}</Link>
        </h3>

        {address && <p>{address}</p>}

        <div className="station-card-actions">
          {phone && (
            <a className="zp-link-pill" href={`tel:${phone.replace(/\s+/g, '')}`} aria-label={t('stations.card.call')}>
              <i className="fa-solid fa-phone" aria-hidden="true"></i>
              {phone}
            </a>
          )}
          <Link to={`/stations/${id}`} className="station-card-more" aria-label={name}>
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default StationCard;
