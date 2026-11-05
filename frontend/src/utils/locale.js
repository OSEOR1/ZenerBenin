// Locale (format des dates et des nombres) correspondant à la langue du site.
const DATE_LOCALES = { fr: 'fr-FR', en: 'en-GB', pt: 'pt-PT' };
const NUMBER_LOCALES = { fr: 'fr-FR', en: 'en-US', pt: 'pt-PT' };

export function dateLocale(lang) {
  return DATE_LOCALES[lang] || DATE_LOCALES.fr;
}

export function numberLocale(lang) {
  return NUMBER_LOCALES[lang] || NUMBER_LOCALES.fr;
}

export function formatDate(date, lang, options) {
  return new Date(date).toLocaleDateString(dateLocale(lang), options);
}

export const LONG_DATE = { day: 'numeric', month: 'long', year: 'numeric' };
