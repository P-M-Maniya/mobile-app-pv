import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { EN, HI } from './src/locales';

const resources = {
  en: {
    translation: EN,
  },
  hi: {
    translation: HI,
  },
};

i18n.use(initReactI18next).init({
  debug: true,
  resources,
  // language to use if translations in user language are not available
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // not needed for react!!
  },
});

export default i18n;
