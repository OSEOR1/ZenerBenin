import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import CtaBand from '../components/CtaBand.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { boutiqueProducts } from '../data/mockData.js';
import './Boutique.css';

const ALL_KEY = 'all';
const CATEGORY_KEYS = ['fuel', 'gas', 'lubricant', 'uncategorized'];

function categoryOf(product) {
  return CATEGORY_KEYS.includes(product.category) ? product.category : 'uncategorized';
}

function Boutique() {
  const { t } = useTranslation();
  const [state, setState] = useState({ status: 'loading', data: [], error: null });
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('categorie') || ALL_KEY;

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    setState({ status: 'loading', data: [], error: null });

    // TODO: remplacer par un vrai fetch('/api/produits', { signal: controller.signal })
    // une fois le backend PostgreSQL branché. La forme de `state` (status/data/error)
    // n'a pas besoin de changer.
    const timer = setTimeout(() => {
      if (cancelled) return;
      setState({ status: 'success', data: boutiqueProducts, error: null });
    }, 300);

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  const retry = () => {
    setState({ status: 'loading', data: [], error: null });
    setTimeout(() => setState({ status: 'success', data: boutiqueProducts, error: null }), 300);
  };

  const categoryCounts = useMemo(() => {
    const counts = { [ALL_KEY]: state.data.length };
    CATEGORY_KEYS.forEach((key) => {
      counts[key] = 0;
    });
    state.data.forEach((product) => {
      counts[categoryOf(product)] += 1;
    });
    return counts;
  }, [state.data]);

  const filteredProducts = useMemo(
    () =>
      activeCategory === ALL_KEY
        ? state.data
        : state.data.filter((product) => categoryOf(product) === activeCategory),
    [state.data, activeCategory]
  );

  const setCategory = (key) => {
    if (key === ALL_KEY) setSearchParams({});
    else setSearchParams({ categorie: key });
  };

  // N'affiche que les catégories qui ont des produits (+ "Tout").
  const visibleCategories = [ALL_KEY, ...CATEGORY_KEYS.filter((key) => categoryCounts[key] > 0)];

  const perks = [
    { icon: 'fa-store', label: t('checkout.form.delivery.pickup') },
    { icon: 'fa-truck', label: t('checkout.form.delivery.home') },
    { icon: 'fa-mobile-screen-button', label: t('checkout.form.payment.mobile') },
  ];

  return (
    <div className="page-boutique">
      <PageHero
        image="/images/enora/enora-gamme.jpg"
        eyebrow={t('boutique.hero.badge')}
        title={t('boutique.hero.title')}
        text={t('boutique.hero.description')}
        current={t('footer.shop')}
      >
        {perks.map((p) => (
          <span className="zp-hero-meta" key={p.icon}>
            <i className={`fa-solid ${p.icon}`} aria-hidden="true"></i>
            {p.label}
          </span>
        ))}
      </PageHero>

      <section className="zp-section">
        <div className="zn-wrap">
          {state.status === 'success' && (
            <div className="shop-toolbar">
              <div className="zp-filters" role="group" aria-label={t('boutique.products.filterAriaLabel')}>
                {visibleCategories.map((key) => (
                  <button
                    type="button"
                    key={key}
                    className={`zp-filter${activeCategory === key ? ' is-active' : ''}`}
                    onClick={() => setCategory(key)}
                    aria-pressed={activeCategory === key}
                  >
                    {t(`boutique.categories.${key}`)}
                    <span className="zp-filter-count">{categoryCounts[key]}</span>
                  </button>
                ))}
              </div>

              <Link to="/panier" className="zn-btn zn-btn-ghost">
                <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                {t('nav.cart')}
              </Link>
            </div>
          )}

          {state.status === 'loading' && (
            <div className="shop-grid">
              {[1, 2, 3, 4].map((i) => (
                <div className="shop-skeleton" key={i}>
                  <div className="shop-skeleton-img"></div>
                  <div className="shop-skeleton-line short"></div>
                  <div className="shop-skeleton-line"></div>
                </div>
              ))}
            </div>
          )}

          {state.status === 'error' && (
            <div className="zp-empty">
              <i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
              <p>{t('boutique.products.error')}</p>
              <button type="button" className="zn-btn zn-btn-primary" onClick={retry}>
                {t('boutique.products.retry')}
              </button>
            </div>
          )}

          {state.status === 'success' && state.data.length === 0 && (
            <div className="zp-empty">
              <i className="fa-solid fa-box-open" aria-hidden="true"></i>
              <p>{t('boutique.products.empty')}</p>
            </div>
          )}

          {state.status === 'success' && state.data.length > 0 && filteredProducts.length === 0 && (
            <div className="zp-empty">
              <i className="fa-solid fa-box-open" aria-hidden="true"></i>
              <p>{t('boutique.products.emptyCategory')}</p>
            </div>
          )}

          {state.status === 'success' && filteredProducts.length > 0 && (
            <div className="shop-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand title={t('boutique.cta.title')} text={t('boutique.cta.text')} image="/images/enora/enora-6kg.jpg">
        <Link to="/contact" className="zn-btn zn-btn-accent">
          {t('boutique.cta.button')}
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </CtaBand>
    </div>
  );
}

export default Boutique;
