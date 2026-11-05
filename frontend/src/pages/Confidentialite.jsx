import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';

function Confidentialite() {
  const { t } = useTranslation();

  return (
    <div className="page-confidentialite">
      <PageHero compact title={t('confidentialite.title')} />

      <section className="zp-section">
        <div className="zn-wrap">
          <div className="zp-panel legal-panel">
            <div className="zp-alert" role="note">
              <span className="zp-alert-icon">
                <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
              </span>
              <p>{t('confidentialite.draftNotice')}</p>
            </div>

            <div className="zp-prose">
              <p>{t('confidentialite.paragraph1')}</p>
              <p>{t('confidentialite.paragraph2')}</p>
              <Link to="/contact" className="zn-btn zn-btn-primary">
                {t('nav.contactCta')}
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Confidentialite;
