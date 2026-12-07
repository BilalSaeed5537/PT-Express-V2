import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectIsLanguageChanging } from './store/uiSlice';

import SiteHeader from './layout/SiteHeader';
import SiteFooter from './layout/SiteFooter';
import HomePage from './home/HomePage';
import PageLoader from './components/PageLoader';
import TrackingResults from './components/TrackingResults';
import ContactPage from './components/ContactPage';
import CreateAccount from './components/CreateAccount';
import LoginPage from './components/LoginPage';
import ProfilePage from './components/ProfilePage';
import TermsPage from './components/TermsPage';
import PrivacyPage from './components/PrivacyPage';
import CreateShipment from './components/CreateShipment';
import VerifyEmail from './components/VerifyEmail';

// Pages that use their own full-screen layout (no header / footer)
const BARE_PAGES = ['/login', '/create-account'];

function App() {
  const { pathname, hash } = useLocation();
  const { i18n } = useTranslation();
  const isLanguageChanging = useSelector(selectIsLanguageChanging);
  const isAr = i18n.language === 'ar';
  const bare = BARE_PAGES.includes(pathname);

  React.useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = isAr ? 'ar' : 'en';
  }, [isAr]);

  React.useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className='bg-background-light font-sans min-h-screen'>
      <ToastContainer
        key={i18n.language}
        position='top-right'
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={isAr}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme='light'
        style={{ zIndex: 100000 }}
      />
      {isLanguageChanging && <PageLoader />}
      {!bare && <SiteHeader />}
      <main>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/tracking/:trackingId' element={<TrackingResults />} />
          <Route path='/tracking' element={<TrackingResults />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/create-account' element={<CreateAccount />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/profile' element={<ProfilePage />} />
          <Route path='/terms' element={<TermsPage />} />
          <Route path='/privacy' element={<PrivacyPage />} />
          <Route path='/create-shipment' element={<CreateShipment />} />
          <Route path='/verify-email' element={<VerifyEmail />} />
        </Routes>
      </main>
      {!bare && <SiteFooter />}
    </div>
  );
}

export default App;
