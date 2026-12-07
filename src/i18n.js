import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// New design (header, footer, homepage)
import layoutEn from './locales/en/layout.json';
import layoutAr from './locales/ar/layout.json';
import homeEn from './locales/en/home.json';
import homeAr from './locales/ar/home.json';

// Existing pages carried over from the original project
import navbarEn from './locales/en/navbar.json';
import navbarAr from './locales/ar/navbar.json';
import trackingEn from './locales/en/tracking.json';
import trackingAr from './locales/ar/tracking.json';
import contactPageEn from './locales/en/contactPage.json';
import contactPageAr from './locales/ar/contactPage.json';
import loginEn from './locales/en/login.json';
import loginAr from './locales/ar/login.json';
import createAccountEn from './locales/en/createAccount.json';
import createAccountAr from './locales/ar/createAccount.json';
import profileEn from './locales/en/profile.json';
import profileAr from './locales/ar/profile.json';
import createShipmentEn from './locales/en/createShipment.json';
import createShipmentAr from './locales/ar/createShipment.json';

const resources = {
  en: {
    layout: layoutEn,
    home: homeEn,
    navbar: navbarEn,
    tracking: trackingEn,
    contactPage: contactPageEn,
    login: loginEn,
    createAccount: createAccountEn,
    profile: profileEn,
    createShipment: createShipmentEn,
  },
  ar: {
    layout: layoutAr,
    home: homeAr,
    navbar: navbarAr,
    tracking: trackingAr,
    contactPage: contactPageAr,
    login: loginAr,
    createAccount: createAccountAr,
    profile: profileAr,
    createShipment: createShipmentAr,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar'], // "ar-SA" / "en-US" from the browser resolve to "ar" / "en"
    debug: false,
    interpolation: {
      escapeValue: false, // react already escapes output
    },
    ns: ['layout', 'home', 'navbar', 'tracking', 'contactPage', 'login', 'createAccount', 'profile', 'createShipment'],
    defaultNS: 'layout',
  });

export default i18n;
