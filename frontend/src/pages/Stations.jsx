import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import StationCard from '../components/StationCard.jsx';
import StationsMap from '../components/StationsMap.jsx';
import { stations } from '../data/stations.js';
import './Stations.css';

function Stations() {
  const { t } = useTranslation();

  return (
    <div className="page-stations">
      <PageHero
        image="/images/station-banner.png"
        eyebrow={t('stations.hero.badge')}
        title={t('stations.hero.title')}
        text={t('stations.hero.text')}
        current={t('nav.stations')}
      />

      {/* LISTE + CARTE */}
      <section className="zp-section">
        <div className="zn-wrap stations-layout">
          <div className="stations-side">
            <div className="zp-head">
              <span className="zn-eyebrow">{t('stations.map.title')}</span>
              <h2 className="zn-h2">{t('stations.list.title')}</h2>
              <p className="zn-lead">{t('stations.map.text')}</p>
            </div>

            <div className="stations-list">
              {stations.map((station) => (
                <StationCard
                  key={station.id}
                  id={station.id}
                  name={station.name}
                  image={station.image}
                  city={station.city}
                  address={station.address}
                  phone={station.phone}
                />
              ))}
            </div>
          </div>

          <div className="stations-map">
            <StationsMap stations={stations} />
          </div>
        </div>
      </section>

      <CtaBand title={t('stations.cta.title')} text={t('stations.cta.text')} image="/images/station1.png">
        <Link to="/contact" className="zn-btn zn-btn-accent">
          {t('stations.cta.button')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </CtaBand>
    </div>
  );
}

export default Stations;
