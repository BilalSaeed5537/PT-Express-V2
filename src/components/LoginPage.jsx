import React, { use, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { useTranslation } from 'react-i18next';
import { useLoginUserMutation } from '../services/api';
import { showError, showSuccess } from '../utils/toast';
import FullScreenLoader from './FullScreenLoader';

const LoginPage = () => {
  const location = useLocation();
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t } = useTranslation('login');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Show success message from location state (e.g., after registration)
  useEffect(() => {
    const message = location.state?.message;
    if (message) {
      showSuccess(message);
      // Clear the message from location state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      // BASIC FRONTEND VALIDATION
      setErrors({
        email: !email ? t('errors.emailRequired') : null,
        password: !password ? t('errors.passwordRequired') : null,
      });
      showError(t('errors.fillAllFields'));

      return;
    }

    try {
      const result = await loginUser({ email, password }).unwrap();
      setIsLoggingIn(true);
      dispatch(login(result.data));

      // Show loader briefly before navigation for smooth transition
      setTimeout(() => {
        navigate('/');
        setIsLoggingIn(false);
      }, 500);
    } catch (error) {
      console.log('Login error:', error);
      showError(error?.data?.message || t('errors.loginFailed'));
    }
  };

  return (
    <div>
      {(isLoading || isLoggingIn) && <FullScreenLoader />}
      <div className='min-h-screen bg-[#F8FAFC] font-sans transition-colors duration-300 flex flex-col'>
        <main className='flex-grow flex items-center justify-center pt-12 pb-20 text-left rtl:text-right'>
          <div className='max-w-xl w-full px-4 sm:px-6 lg:px-8'>
            {/* Back Button */}
            <Link
              to='/'
              className='inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-6 group'
            >
              <span className='material-symbols-outlined text-xl group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform rtl:rotate-180'>
                arrow_back
              </span>
              <span className='font-semibold'>{t('backToHome')}</span>
            </Link>

            <div className='bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-8 md:p-12'>
              <div className='mb-10 text-center'>
                <h1 className='text-3xl font-display font-extrabold text-gray-900 mb-2'>
                  {t('title')}
                </h1>
                <p className='text-gray-500'>{t('subtitle')}</p>
              </div>
              <form className='space-y-6' onSubmit={handleSubmit}>
                <div className='space-y-2'>
                  <label
                    className='text-sm font-semibold text-gray-700'
                    htmlFor='email'
                  >
                    {t('email')}
                  </label>
                  <input
                    id='email'
                    name='email'
                    type='email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full bg-white border rounded-xl py-3 px-4 text-gray-900 transition-all outline-none focus:ring-2 focus:ring-primary/20 text-left rtl:text-right ${
                      email && errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-gray-200 focus:border-primary'
                    }`}
                    placeholder={t('placeholderEmail')}
                  />
                  {email && errors.email ? (
                    <p className='text-xs text-red-500 font-medium'>
                      {errors.email}
                    </p>
                  ) : null}
                </div>
                <div className='space-y-2'>
                  <div className='flex justify-between'>
                    <label
                      className='text-sm font-semibold text-gray-700'
                      htmlFor='password'
                    >
                      {t('password')}
                    </label>
                    <a
                      href='#'
                      className='text-xs font-semibold text-primary hover:underline'
                    >
                      {t('forgot')}
                    </a>
                  </div>
                  <input
                    id='password'
                    name='password'
                    type='password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full bg-white border rounded-xl py-3 px-4 text-gray-900 transition-all outline-none focus:ring-2 focus:ring-primary/20 text-left rtl:text-right ${
                      password && errors.password
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-gray-200 focus:border-primary'
                    }`}
                    placeholder='••••••••'
                  />
                  {password && errors.password ? (
                    <p className='text-xs text-red-500 font-medium'>
                      {errors.password}
                    </p>
                  ) : null}
                </div>
                <div className='flex items-center gap-3 cursor-pointer group'>
                  <input
                    id='remember'
                    name='remember'
                    type='checkbox'
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className='w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary transition-all cursor-pointer'
                  />
                  <label
                    htmlFor='remember'
                    className='text-sm text-gray-600 cursor-pointer'
                  >
                    {t('remember')}
                  </label>
                </div>
                <button
                  type='submit'
                  className='w-full bg-primary hover:bg-sky-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 text-lg disabled:opacity-50'
                  disabled={isLoading}
                >
                  {isLoading ? t('signingIn') : t('signIn')}
                </button>
              </form>
              <div className='mt-8 text-center text-sm text-gray-500'>
                {t('noAccount')}{' '}
                <Link
                  to='/create-account'
                  className='text-primary font-bold hover:underline'
                >
                  {t('createAccount')}
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LoginPage;
