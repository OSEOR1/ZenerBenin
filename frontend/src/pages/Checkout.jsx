import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import { useCart } from '../context/CartContext.jsx';
import { stations } from '../data/stations.js';
import { parsePrice, formatPrice } from '../utils/price.js';
import './Boutique.css';

const initialForm = {
  nom: '',
  telephone: '',
  email: '',
  mode: 'retrait',
  station: stations[0]?.id ?? '',
  adresse: '',
  paiement: 'especes',
};

function Checkout() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { items, totalAmount, clearCart } = useCart();

  const [form, setForm] = useState(initialForm);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: remplacer par un vrai appel API (POST /api/commandes) une fois
    // le backend PostgreSQL branché. Pour l'instant on simule la commande.
    const number = `ZEN-${Date.now().toString().slice(-6)}`;
    setOrderNumber(number);
    setOrderPlaced(true);
    clearCart();

    if (window.confetti) {
      window.confetti({ particleCount: 250, spread: 180, origin: { y: 0.6 } });
    }
  };

  const hero = (
    <PageHero
      compact
      eyebrow={t('checkout.hero.badge')}
      title={t('checkout.hero.title')}
      crumbs={[
        { to: '/boutique', label: t('footer.shop') },
        { to: '/panier', label: t('nav.cart') },
      ]}
    />
  );

  if (orderPlaced) {
    return (
      <div className="page-checkout">
        {hero}
        <section className="zp-section">
          <div className="zn-wrap">
            <div className="zp-empty order-success">
              <i className="fa-solid fa-check" aria-hidden="true"></i>
              <h3>{t('checkout.success.title')}</h3>
              <p>{t('checkout.success.text', { orderNumber })}</p>
              <div className="order-success-actions">
                <Link to="/" className="zn-btn zn-btn-ghost">
                  {t('checkout.success.backHome')}
                </Link>
                <Link to="/boutique" className="zn-btn zn-btn-primary">
                  {t('checkout.success.backShop')}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="page-checkout">
        {hero}
        <section className="zp-section">
          <div className="zn-wrap">
            <div className="zp-empty">
              <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
              <p>{t('checkout.empty.text')}</p>
              <Link to="/boutique" className="zn-btn zn-btn-primary">
                {t('checkout.empty.cta')}
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-checkout">
      {hero}

      <section className="zp-section">
        <div className="zn-wrap">
          <form className="order-layout" onSubmit={handleSubmit}>
            <div className="checkout-steps">
              <fieldset className="zp-panel checkout-step">
                <legend>
                  <span className="checkout-step-num">1</span>
                  {t('checkout.form.contactTitle')}
                </legend>

                <div className="zp-form-grid">
                  <div className="zp-field zp-field--full">
                    <label htmlFor="co-nom">{t('checkout.form.fields.name.label')}</label>
                    <input
                      id="co-nom"
                      type="text"
                      name="nom"
                      autoComplete="name"
                      value={form.nom}
                      onChange={handleChange}
                      placeholder={t('checkout.form.fields.name.placeholder')}
                      required
                    />
                  </div>

                  <div className="zp-field">
                    <label htmlFor="co-tel">{t('checkout.form.fields.phone.label')}</label>
                    <input
                      id="co-tel"
                      type="tel"
                      name="telephone"
                      autoComplete="tel"
                      value={form.telephone}
                      onChange={handleChange}
                      placeholder={t('checkout.form.fields.phone.placeholder')}
                      required
                    />
                  </div>

                  <div className="zp-field">
                    <label htmlFor="co-email">{t('checkout.form.fields.email.label')}</label>
                    <input
                      id="co-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t('checkout.form.fields.email.placeholder')}
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset className="zp-panel checkout-step">
                <legend>
                  <span className="checkout-step-num">2</span>
                  {t('checkout.form.deliveryTitle')}
                </legend>

                <div className="zp-choices">
                  <label className="zp-choice">
                    <input
                      type="radio"
                      name="mode"
                      value="retrait"
                      checked={form.mode === 'retrait'}
                      onChange={handleChange}
                    />
                    <i className="fa-solid fa-store" aria-hidden="true"></i>
                    {t('checkout.form.delivery.pickup')}
                  </label>

                  <label className="zp-choice">
                    <input
                      type="radio"
                      name="mode"
                      value="livraison"
                      checked={form.mode === 'livraison'}
                      onChange={handleChange}
                    />
                    <i className="fa-solid fa-truck" aria-hidden="true"></i>
                    {t('checkout.form.delivery.home')}
                  </label>
                </div>

                {form.mode === 'retrait' ? (
                  <div className="zp-field checkout-sub">
                    <label htmlFor="co-station">{t('checkout.form.stationLabel')}</label>
                    <select id="co-station" name="station" value={form.station} onChange={handleChange} required>
                      <option value="" disabled>
                        {t('checkout.form.stationPlaceholder')}
                      </option>
                      {stations.map((station) => (
                        <option value={station.id} key={station.id}>
                          {station.name} — {station.city}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="zp-field checkout-sub">
                    <label htmlFor="co-adresse">{t('checkout.form.addressLabel')}</label>
                    <textarea
                      id="co-adresse"
                      name="adresse"
                      autoComplete="street-address"
                      value={form.adresse}
                      onChange={handleChange}
                      placeholder={t('checkout.form.addressPlaceholder')}
                      required
                    ></textarea>
                  </div>
                )}
              </fieldset>

              <fieldset className="zp-panel checkout-step">
                <legend>
                  <span className="checkout-step-num">3</span>
                  {t('checkout.form.paymentTitle')}
                </legend>

                <div className="zp-choices">
                  <label className="zp-choice">
                    <input
                      type="radio"
                      name="paiement"
                      value="especes"
                      checked={form.paiement === 'especes'}
                      onChange={handleChange}
                    />
                    <i className="fa-solid fa-money-bill-wave" aria-hidden="true"></i>
                    {t('checkout.form.payment.cash')}
                  </label>

                  <label className="zp-choice">
                    <input
                      type="radio"
                      name="paiement"
                      value="mobile"
                      checked={form.paiement === 'mobile'}
                      onChange={handleChange}
                    />
                    <i className="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
                    {t('checkout.form.payment.mobile')}
                  </label>
                </div>
              </fieldset>
            </div>

            <aside className="zp-aside order-summary">
              <h2>{t('checkout.summary.title')}</h2>

              <ul className="order-items">
                {items.map((item) => (
                  <li key={item.id}>
                    <img src={item.image} alt="" />
                    <span>
                      <strong>{item.name}</strong>
                      <small>× {item.quantity}</small>
                    </span>
                    <span className="order-item-total">
                      {formatPrice(parsePrice(item.price) * item.quantity, lang)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="order-total">
                <span>{t('checkout.summary.total')}</span>
                <strong>{formatPrice(totalAmount, lang)}</strong>
              </div>

              <button type="submit" className="zn-btn zn-btn-primary order-cta">
                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                {t('checkout.form.submitCta')}
              </button>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Checkout;
