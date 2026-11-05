import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/PageHero.jsx';
import FAQSection from '../components/FAQSection.jsx';
import { faqs } from '../data/faq.js';
import { pickLang } from '../utils/i18nData.js';
import './FAQ.css';

function FAQ() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [query, setQuery] = useState('');

  const phone = t('contact.info.phone.value');
  const email = t('contact.info.email.value');

  const localizedFaqs = useMemo(
    () =>
      faqs.map((item) => ({
        id: item.id,
        category: item.category,
        question: pickLang(item.question, lang),
        answer: pickLang(item.answer, lang),
      })),
    [lang]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return localizedFaqs;
    return localizedFaqs.filter(
      (item) => item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    );
  }, [localizedFaqs, query]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: localizedFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="page-faq">
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>

      <PageHero
        image="/images/why-zener.png"
        eyebrow={t('faqPage.hero.badge')}
        title={t('faqPage.hero.title')}
        text={t('faqPage.hero.description')}
        current={t('nav.faq')}
      >
        <div className="faq-search">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <input
            type="search"
            placeholder={t('faqPage.search.placeholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t('faqPage.search.ariaLabel')}
          />
        </div>
      </PageHero>

      <section className="zp-section">
        <div className="zn-wrap faq-layout">
          <aside className="zp-aside faq-help">
            <span className="zp-card-icon">
              <i className="fa-solid fa-headset" aria-hidden="true"></i>
            </span>
            <h2>{t('faqPage.cta.title')}</h2>
            <p>{t('faqPage.cta.text')}</p>
            <ul className="zp-info-list">
              <li>
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                <a href={`tel:+229${phone.replace(/\s/g, '')}`}>
                  <span>{t('contact.info.phone.title')}</span>
                  <strong>{phone}</strong>
                </a>
              </li>
              <li>
                <i className="fa-regular fa-envelope" aria-hidden="true"></i>
                <a href={`mailto:${email}`}>
                  <span>{t('contact.info.email.title')}</span>
                  <strong>{email}</strong>
                </a>
              </li>
            </ul>
            <Link to="/contact" className="zn-btn zn-btn-primary faq-help-cta">
              {t('faqPage.cta.button')}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="zp-empty">
                <i className="fa-regular fa-circle-question" aria-hidden="true"></i>
                <p>{t('faqPage.empty')}</p>
              </div>
            ) : (
              <div className="zp-accordion">
                <FAQSection key={query} items={filtered} />
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}

export default FAQ;
