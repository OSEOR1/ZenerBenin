import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import StationsMap from '../components/StationsMap.jsx';
import { stations } from '../data/stations.js';
import { pickLang } from '../utils/i18nData.js';
import './Stations.css';

function StationDetail() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { id } = useParams();
  const station = stations.find((s) => String(s.id) === id);
  const stationsCrumb = [{ to: '/stations', label: t('nav.stations') }];

  if (!station) {
    return (
      <div className="page-stationdetail">
        <PageHero compact title={t('stations.detail.notFoundTitle')} crumbs={stationsCrumb} />
        <section className="zp-section">
          <div className="zn-wrap">
            <div className="zp-empty">
              <i className="fa-solid fa-map-location-dot" aria-hidden="true"></i>
              <h3>{t('stations.detail.notFoundTitle')}</h3>
              <Link to="/stations" className="zn-btn zn-btn-primary">
                {t('stations.detail.backToStations')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${station.lat},${station.lng}`;

  return (
    <div className="page-stationdetail">
      <PageHero image={station.image} eyebrow={station.city} title={station.name} crumbs={stationsCrumb}>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="zn-btn zn-btn-accent">
          {t('stations.detail.directionsCta')}
          <i className="fa-solid fa-diamond-turn-right" aria-hidden="true"></i>
        </a>
      </PageHero>

      <section className="zp-section">
        <div className="zn-wrap station-detail-layout">
          <div className="station-detail-main">
            <Link to="/stations" className="zp-back">
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              {t('stations.detail.backToStations')}
            </Link>

            <p className="station-detail-desc">{pickLang(station.description, lang)}</p>

            <div className="zp-card station-detail-services">
              <span className="zp-card-icon">
                <i className="fa-solid fa-gas-pump" aria-hidden="true"></i>
              </span>
              <h3>{t('stations.detail.servicesTitle')}</h3>
              <p>{pickLang(station.services, lang)}</p>
            </div>

            <div className="station-detail-map">
              <StationsMap stations={[station]} />
            </div>
          </div>

          <aside className="zp-aside">
            <h2>{station.name}</h2>
            <ul className="zp-info-list">
              {station.address && (
                <li>
                  <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                  <div>
                    <span>{t('contact.info.address.title')}</span>
                    <strong>{station.address}</strong>
                  </div>
                </li>
              )}
              {station.phone && (
                <li>
                  <i className="fa-solid fa-phone" aria-hidden="true"></i>
                  <a href={`tel:${station.phone.replace(/\s+/g, '')}`}>
                    <span>{t('contact.info.phone.title')}</span>
                    <strong>{station.phone}</strong>
                  </a>
                </li>
              )}
              <li>
                <i className="fa-regular fa-clock" aria-hidden="true"></i>
                <div>
                  <span>{t('contact.info.hours.title')}</span>
                  <strong>
                    {t('contact.info.hours.days')}, {t('contact.info.hours.time')}
                  </strong>
                </div>
              </li>
            </ul>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="zn-btn zn-btn-primary station-detail-cta"
            >
              {t('stations.detail.directionsCta')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default StationDetail;
