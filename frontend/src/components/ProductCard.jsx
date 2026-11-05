import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext.jsx';

function ProductCard({ product }) {
  const { t } = useTranslation();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);
  const { name, price, oldPrice, discount, image } = product;

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="shop-card">
      {discount && <span className="shop-card-badge">{discount}</span>}

      <div className="shop-card-media">
        <img src={image} alt={name} loading="lazy" />
      </div>

      <div className="shop-card-body">
        <h3>{name}</h3>
        <div className="shop-card-price">
          {oldPrice && <s>{oldPrice}</s>}
          <strong>{price}</strong>
        </div>

        <button
          type="button"
          className={`zn-btn ${added ? 'zn-btn-accent' : 'zn-btn-primary'} shop-card-btn`}
          onClick={handleAdd}
          aria-label={t('cards.addToCartAria', { name })}
        >
          <i className={`fa-solid ${added ? 'fa-check' : 'fa-cart-plus'}`} aria-hidden="true"></i>
          {added ? t('cards.added') : t('cards.addToCart')}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
