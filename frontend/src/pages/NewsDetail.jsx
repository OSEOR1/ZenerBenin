import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import ShareButtons from '../components/ShareButtons.jsx';
import { actualites } from '../data/mockData.js';
import { formatDate, LONG_DATE } from '../utils/locale.js';
import { pickLang } from '../utils/i18nData.js';
import './Actualites.css';

const FALLBACK_IMAGE = '/images/station-banner.png';

function NewsDetail() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { id } = useParams();
  const actualite = actualites.find((a) => String(a.id) === id);
  const newsCrumb = [{ to: '/actualites', label: t('nav.news') }];
  const fmtDate = (d) => formatDate(d, lang, LONG_DATE);

  if (!actualite) {
    return (
      <div className="page-newsdetail">
        <PageHero compact title={t('news.notFound.title')} crumbs={newsCrumb} />
        <section className="zp-section">
          <div className="zn-wrap">
            <div className="zp-empty">
              <i className="fa-regular fa-newspaper" aria-hidden="true"></i>
              <h3>{t('news.notFound.title')}</h3>
              <Link to="/actualites" className="zn-btn zn-btn-primary">
                {t('news.notFound.back')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const titre = pickLang(actualite.titre, lang);
  const categorie = pickLang(actualite.categorie, lang);
  const contenu = pickLang(actualite.contenu, lang);

  const pageUrl = `${window.location.origin}/news/${actualite.id}`;
  const image = actualite.image || FALLBACK_IMAGE;
  const excerpt = contenu.slice(0, 160);
  const others = actualites.filter((a) => a.id !== actualite.id).slice(0, 3);

  return (
    <div className="page-newsdetail">
      <Helmet>
        <title>{titre} — ZENER</title>
        <meta name="description" content={excerpt} />

        <meta property="og:title" content={titre} />
        <meta property="og:description" content={excerpt} />
        <meta property="og:image" content={`${window.location.origin}${image}`} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={titre} />
        <meta name="twitter:description" content={excerpt} />
        <meta name="twitter:image" content={`${window.location.origin}${image}`} />
      </Helmet>

      <PageHero image={image} eyebrow={categorie} title={titre} crumbs={newsCrumb} current={categorie}>
        <span className="zp-hero-meta">
          <i className="fa-regular fa-calendar" aria-hidden="true"></i>
          <time dateTime={actualite.created_at}>{fmtDate(actualite.created_at)}</time>
        </span>
        <span className="zp-hero-meta">
          <i className="fa-regular fa-user" aria-hidden="true"></i>
          {t('news.detail.author')}
        </span>
      </PageHero>

      <section className="zp-section">
        <div className="zn-wrap article-layout">
          <article className="article-main">
            <figure className={`article-cover${actualite.poster ? ' is-poster' : ''}`}>
              <img
                src={image}
                alt={titre}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </figure>

            <div className="article-body">
              {contenu.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <div className="article-foot">
              <Link to="/actualites" className="zp-back">
                <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                {t('news.notFound.back')}
              </Link>
              <ShareButtons url={pageUrl} title={titre} />
            </div>
          </article>

          {others.length > 0 && (
            <aside className="zp-aside article-aside">
              <h2>{t('home.newsBlock.title')}</h2>
              <ul className="article-related">
                {others.map((a) => (
                  <li key={a.id}>
                    <Link to={`/news/${a.id}`}>
                      <img src={a.image || FALLBACK_IMAGE} alt="" loading="lazy" />
                      <span>
                        <small>{fmtDate(a.created_at)}</small>
                        <strong>{pickLang(a.titre, lang)}</strong>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/actualites" className="zp-link-pill">
                {t('home.newsBlock.seeAll')}
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}

export default NewsDetail;
