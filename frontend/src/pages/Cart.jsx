import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import { useCart } from '../context/CartContext.jsx';
import { parsePrice, formatPrice } from '../utils/price.js';
import './Boutique.css';

function Cart() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { items, updateQuantity, removeItem, totalItems, totalAmount } = useCart();

  return (
    <div className="page-cart">
      <PageHero
        compact
        eyebrow={t('cart.hero.badge')}
        title={t('cart.hero.title')}
        crumbs={[{ to: '/boutique', label: t('footer.shop') }]}
      />

      <section className="zp-section">
        <div className="zn-wrap">
          {items.length === 0 ? (
            <div className="zp-empty">
              <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
              <p>{t('cart.empty.text')}</p>
              <Link to="/boutique" className="zn-btn zn-btn-primary">
                {t('cart.empty.cta')}
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
          ) : (
            <div className="order-layout">
              <div className="cart-list">
                {items.map((item) => (
                  <div className="cart-row" key={item.id}>
                    <div className="cart-row-media">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="cart-row-info">
                      <h3>{item.name}</h3>
                      <span>{item.price}</span>
                    </div>

                    <div className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label={t('cart.items.decrease')}
                      >
                        <i className="fa-solid fa-minus" aria-hidden="true"></i>
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label={t('cart.items.increase')}
                      >
                        <i className="fa-solid fa-plus" aria-hidden="true"></i>
                      </button>
                    </div>

                    <strong className="cart-row-total">
                      {formatPrice(parsePrice(item.price) * item.quantity, lang)}
                    </strong>

                    <button
                      type="button"
                      className="cart-row-remove"
                      onClick={() => removeItem(item.id)}
                      aria-label={t('cart.items.remove')}
                    >
                      <i className="fa-regular fa-trash-can" aria-hidden="true"></i>
                    </button>
                  </div>
                ))}
              </div>

              <aside className="zp-aside order-summary">
                <h2>{t('cart.summary.title')}</h2>

                <div className="order-line">
                  <span>{t('cart.summary.itemsCount', { count: totalItems })}</span>
                  <span>{formatPrice(totalAmount, lang)}</span>
                </div>

                <div className="order-total">
                  <span>{t('cart.summary.total')}</span>
                  <strong>{formatPrice(totalAmount, lang)}</strong>
                </div>

                <Link to="/commande" className="zn-btn zn-btn-primary order-cta">
                  {t('cart.summary.checkout')}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>

                <Link to="/boutique" className="zp-back order-continue">
                  <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                  {t('cart.summary.continue')}
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Cart;
