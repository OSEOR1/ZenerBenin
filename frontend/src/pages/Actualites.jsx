import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Reveal from '../components/Reveal.jsx';
import { actualites } from '../data/mockData.js';
import { formatDate, LONG_DATE } from '../utils/locale.js';
import { pickLang } from '../utils/i18nData.js';
import './Actualites.css';

const FALLBACK_IMAGE = '/images/station-banner.png';
const ALL_KEY = 'Tout';

function truncateWords(text, count) {
  const words = text.trim().split(/\s+/);
  if (words.length <= count) return text;
  return words.slice(0, count).join(' ') + '…';
}

function onImgError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_IMAGE;
}

function Actualites() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('categorie') || ALL_KEY;
  const fmtDate = (d) => formatDate(d, lang, LONG_DATE);

  // Catégories indexées sur le libellé français (stable quand on change de
  // langue), affichées via pickLang pour suivre la langue courante.
  const categories = useMemo(() => {
    const seen = new Map();
    actualites.forEach((a) => {
      if (!seen.has(a.categorie.fr)) seen.set(a.categorie.fr, a.categorie);
    });
    return [ALL_KEY, ...seen.values()];
  }, []);

  const filtered = useMemo(
    () => (activeCategory === ALL_KEY ? actualites : actualites.filter((a) => a.categorie.fr === activeCategory)),
    [activeCategory]
  );

  const setCategory = (catKey) => {
    if (catKey === ALL_KEY) setSearchParams({});
    else setSearchParams({ categorie: catKey });
  };

  const [featured, ...others] = filtered;

  return (
    <div className="page-actualites">
      <PageHero
        image="/images/station1.png"
        eyebrow={t('news.hero.badge')}
        title={t('news.hero.title')}
        text={t('news.hero.text')}
        current={t('nav.news')}
      />

      <section className="zp-section">
        <div className="zn-wrap">
          <div className="zp-head zp-head--row">
            <div>
              <span className="zn-eyebrow">{t('news.intro.subtitle')}</span>
              <h2 className="zn-h2">{t('news.intro.title')}</h2>
              <p className="zn-lead">{t('news.intro.text')}</p>
            </div>
          </div>

          <div className="zp-filters" role="group" aria-label={t('news.filters.ariaLabel')}>
            {categories.map((cat) => {
              const catKey = cat === ALL_KEY ? ALL_KEY : cat.fr;
              const label = cat === ALL_KEY ? t('news.filters.all') : pickLang(cat, lang);
              return (
                <button
                  type="button"
                  key={catKey}
                  className={`zp-filter${activeCategory === catKey ? ' is-active' : ''}`}
                  onClick={() => setCategory(catKey)}
                  aria-pressed={activeCategory === catKey}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="zp-empty">
              <i className="fa-regular fa-newspaper" aria-hidden="true"></i>
              <p>{t('news.empty')}</p>
            </div>
          ) : (
            <>
              {/* article à la une */}
              <article className="news-featured">
                <Link to={`/news/${featured.id}`} className={`news-featured-media${featured.poster ? ' is-poster' : ''}`} tabIndex={-1} aria-hidden="true">
                  <img src={featured.image || FALLBACK_IMAGE} alt="" onError={onImgError} />
                </Link>
                <div className="news-featured-body">
                  <div className="zp-meta">
                    <span className="zn-pill">{pickLang(featured.categorie, lang)}</span>
                    <time dateTime={featured.created_at}>{fmtDate(featured.created_at)}</time>
                  </div>
                  <h3>
                    <Link to={`/news/${featured.id}`}>{pickLang(featured.titre, lang)}</Link>
                  </h3>
                  <p>{truncateWords(pickLang(featured.contenu, lang), 40)}</p>
                  <Link to={`/news/${featured.id}`} className="zn-btn zn-btn-primary">
                    {t('home.newsBlock.readMore')}
                    <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </article>

              {others.length > 0 && (
                <div className="zp-grid news-grid">
                  {others.map((act) => {
                    const titre = pickLang(act.titre, lang);
                    return (
                      <Reveal as="article" className="zp-img-card" key={act.id}>
                        <Link to={`/news/${act.id}`} className={`zp-img-card-media${act.poster ? ' is-poster' : ''}`} tabIndex={-1} aria-hidden="true">
                          <img src={act.image || FALLBACK_IMAGE} alt="" loading="lazy" onError={onImgError} />
                        </Link>
                        <div className="zp-img-card-body">
                          <div className="zp-meta">
                            <span className="zn-pill">{pickLang(act.categorie, lang)}</span>
                            <time dateTime={act.created_at}>{fmtDate(act.created_at)}</time>
                          </div>
                          <h3>
                            <Link to={`/news/${act.id}`}>{titre}</Link>
                          </h3>
                          <p>{truncateWords(pickLang(act.contenu, lang), 22)}</p>
                          <Link to={`/news/${act.id}`} className="zp-link-pill">
                            {t('home.newsBlock.readMore')}
                            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                          </Link>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CtaBand title={t('news.cta.title')} text={t('news.cta.text')} image="/images/about-company.png">
        <Link to="/contact" className="zn-btn zn-btn-accent">
          {t('news.cta.button')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </CtaBand>
    </div>
  );
}

export default Actualites;
