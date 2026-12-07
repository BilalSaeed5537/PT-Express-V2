import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomSelect from './CustomSelect';
import { useSendContactMessageMutation } from '../services/api';
import { showSuccess, showError } from '../utils/toast';
import { isValidTrackingId } from '../utils/validation';
import {
  setContactMessageSent,
  selectContactMessageSent,
} from '../store/uiSlice';

const ContactPage = () => {
  const { t } = useTranslation('contactPage');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const messageSent = useSelector(selectContactMessageSent);
  const [sendMessage, { isLoading }] = useSendContactMessageMutation();

  const [formData, setFormData] = useState({
    fullName: '',
    corporateEmail: '',
    serviceOfInterest: '',
    message: '',
  });

  const [trackingId, setTrackingId] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e) => {
    setFormData((prev) => ({ ...prev, serviceOfInterest: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (messageSent) {
      return;
    }

    try {
      // POST /customers/contact
      // Body: { fullName, corporateEmail, serviceOfInterest, message }
      const response = await sendMessage(formData).unwrap();

      console.log('[CONTACT] Raw API response:', response);

      // Only mark as sent on real API success
      dispatch(setContactMessageSent(true));
      showSuccess(t('messageSentSuccessToast') || 'Message sent successfully!');

      // Reset form
      setFormData({
        fullName: '',
        corporateEmail: '',
        serviceOfInterest: '',
        message: '',
      });
    } catch (error) {
      console.error('[CONTACT] Failed to send message:', error);
      showError(
        error?.data?.message ||
          t('messageSentErrorToast') ||
          'Failed to send message. Please try again.'
      );
    }
  };

  const handleTrack = () => {
    const trimmedId = trackingId.trim();
    if (!trimmedId) {
      showError('Please enter a tracking ID');
      return;
    }

    if (!isValidTrackingId(trimmedId)) {
      showError(
        'Invalid Tracking ID. Please enter a valid tracking number starting with SHP-',
      );
      return;
    }

    navigate(`/tracking/${trimmedId}`);
  };

  const handleTrackingKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleTrack();
    }
  };

  return (
    <div className='min-h-screen bg-background-light font-sans transition-colors duration-300'>
      <header className='relative pt-40 pb-24 hero-contact flex items-center text-left rtl:text-right'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full'>
          <div className='max-w-3xl'>
            <div className='inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6'>
              <span className='text-xs font-bold tracking-widest uppercase'>
                {t('supportInfrastructure')}
              </span>
            </div>
            <h1 className='text-5xl md:text-6xl font-display font-extrabold text-white mb-6 leading-tight'>
              {t('title')}
            </h1>
            <p className='text-xl text-gray-400 max-w-2xl'>{t('subtitle')}</p>
          </div>
        </div>
      </header>

      <main className='relative z-10 -mt-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
            <div className='lg:col-span-7 bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-slate-200 text-left rtl:text-right'>
              <h2 className='text-2xl font-display font-extrabold text-gray-900 mb-8'>
                {t('sendUsAMessage')}
              </h2>

              {messageSent ? (
                <div className='py-16 flex flex-col items-center justify-center text-center space-y-4'>
                  <div className='w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center'>
                    <span className='material-symbols-outlined text-green-500 text-6xl'>
                      check_circle
                    </span>
                  </div>
                  <h3 className='text-3xl font-bold text-gray-900'>
                    {t('messageSentTitle') || 'Message Sent Successfully!'}
                  </h3>
                  <p className='text-gray-600 max-w-md text-lg'>
                    {t('messageSentDesc') ||
                      'Thank you for contacting us. We have received your message and our team will get back to you within 24-48 hours.'}
                  </p>
                </div>
              ) : (
                <form className='space-y-8' onSubmit={handleSubmit}>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <div className='floating-label-group relative'>
                      <input
                        className='block w-full px-0 py-3 text-gray-900 bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer transition-all'
                        id='fullName'
                        name='fullName'
                        placeholder=' '
                        required
                        type='text'
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                      <label
                        className='absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary rtl:right-0 rtl:left-auto rtl:origin-right'
                        htmlFor='fullName'
                      >
                        {t('contactForm.name')}
                      </label>
                    </div>
                    <div className='floating-label-group relative'>
                      <input
                        className='block w-full px-0 py-3 text-gray-900 bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer transition-all'
                        id='corporateEmail'
                        name='corporateEmail'
                        placeholder=' '
                        required
                        type='email'
                        value={formData.corporateEmail}
                        onChange={handleChange}
                      />
                      <label
                        className='absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary rtl:right-0 rtl:left-auto rtl:origin-right'
                        htmlFor='corporateEmail'
                      >
                        {t('contactForm.email')}
                      </label>
                    </div>
                  </div>
                  <div className='relative'>
                    <CustomSelect
                      name='serviceOfInterest'
                      options={[
                        {
                          value: 'sales',
                          label: t('contactForm.inquiries.sales'),
                        },
                        {
                          value: 'tracking',
                          label: t('contactForm.inquiries.tracking'),
                        },
                        {
                          value: 'technical',
                          label: t('contactForm.inquiries.technical'),
                        },
                        {
                          value: 'billing',
                          label: t('contactForm.inquiries.billing'),
                        },
                      ]}
                      placeholder={t('contactForm.selectInquiry')}
                      bgColor='bg-transparent'
                      labelClassName='text-gray-500'
                      onChange={handleSelectChange}
                      value={formData.serviceOfInterest}
                    />
                  </div>
                  <div className='floating-label-group relative'>
                    <textarea
                      className='block w-full px-0 py-3 text-gray-900 bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer transition-all resize-none'
                      id='message'
                      name='message'
                      placeholder=' '
                      required
                      rows='4'
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                    <label
                      className='absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 origin-left peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary rtl:right-0 rtl:left-auto rtl:origin-right'
                      htmlFor='message'
                    >
                      {t('contactForm.message')}
                    </label>
                  </div>
                  <button
                    className='w-full md:w-auto px-8 py-4 bg-primary hover:bg-sky-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                    type='submit'
                    disabled={isLoading}
                  >
                    {isLoading
                      ? t('sending') || 'Sending...'
                      : t('contactForm.send')}
                    <span className='material-symbols-outlined text-xl rtl:rotate-180'>
                      send
                    </span>
                  </button>
                </form>
              )}
            </div>
            <div className='lg:col-span-5 space-y-6 text-left rtl:text-right'>
              <div className='group bg-white p-6 rounded-2xl border-2 border-slate-200 hover:border-primary transition-all shadow-lg hover:shadow-xl'>
                <div className='flex items-start gap-4'>
                  <div className='w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary'>
                    <span className='material-symbols-outlined'>
                      corporate_fare
                    </span>
                  </div>
                  <div>
                    <h4 className='text-lg font-bold text-gray-900 mb-1'>
                      {t('corporateHQ')}
                    </h4>
                    <p className='text-sm text-gray-600 mb-2'>{t('hqAddr')}</p>
                    <span className='text-xs font-bold text-primary uppercase tracking-widest'>
                      {t('availableHours')}
                    </span>
                  </div>
                </div>
              </div>
              <div className='group bg-white p-6 rounded-2xl border-2 border-slate-200 hover:border-primary transition-all shadow-lg hover:shadow-xl'>
                <div className='flex items-start gap-4'>
                  <div className='w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500'>
                    <span className='material-symbols-outlined'>
                      headset_mic
                    </span>
                  </div>
                  <div>
                    <h4 className='text-lg font-bold text-gray-900 mb-1'>
                      {t('support')}
                    </h4>
                    <p className='text-sm text-gray-600 mb-2'>
                      {t('supportDesc')}
                    </p>
                    <p className='text-primary font-bold'>{t('hqPhone')}</p>
                  </div>
                </div>
              </div>
              <div className='group bg-white p-6 rounded-2xl border-2 border-slate-200 hover:border-primary transition-all shadow-lg hover:shadow-xl'>
                <div className='flex items-start gap-4'>
                  <div className='w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center text-sky-500'>
                    <span className='material-symbols-outlined'>mail</span>
                  </div>
                  <div>
                    <h4 className='text-lg font-bold text-gray-900 mb-1'>
                      {t('globalPartnerships')}
                    </h4>
                    <p className='text-sm text-gray-600 mb-2'>
                      {t('partnershipsDesc')}
                    </p>
                    <p className='text-primary font-bold'>{t('hqEmail')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section
        className='py-24 text-left rtl:text-right'
        style={{ backgroundColor: '#F0F4F8' }}
      >
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Container with border and background */}
          <div className='bg-white border-2 border-slate-200 rounded-[3rem] p-8 sm:p-12 lg:p-16 shadow-md'>
            <div className='text-center mb-16'>
              <h2 className='text-sm font-bold tracking-widest uppercase text-primary mb-4'>
                {t('knowledgeBase')}
              </h2>
              <h3 className='text-4xl font-display font-extrabold text-gray-900'>
                {t('faqs')}
              </h3>
            </div>
            <div className='space-y-4'>
              <div className='mb-8'>
                <h4 className='text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4'>
                  {t('shippingLogistics')}
                </h4>
                <div className='space-y-3'>
                  {t('faqItems', { returnObjects: true }).map((faq, index) => (
                    <div
                      key={index}
                      className='accordion-item group outline-none'
                      tabIndex='0'
                    >
                      <div className='flex items-center justify-between p-5 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-primary/20'>
                        <span className='font-semibold text-gray-900'>
                          {faq.question}
                        </span>
                        <span className='material-symbols-outlined accordion-icon transition-transform duration-300'>
                          expand_more
                        </span>
                      </div>
                      <div className='accordion-content'>
                        <div className='p-5 text-gray-600 text-sm leading-relaxed'>
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-24 bg-background-dark overflow-hidden relative'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
            <div className='relative bg-white/5 rounded-[2.5rem] p-10 md:p-14 border border-white/10 shadow-2xl'>
              <div className='relative z-10 flex flex-col h-full justify-between'>
                <div>
                  <span className='inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4'>
                    {t('trackingSection.badge')}
                  </span>
                  <h3 className='text-3xl md:text-4xl font-display font-extrabold text-white mb-6'>
                    {t('trackingSection.title')}
                  </h3>
                  <p className='text-gray-400 mb-10 max-w-md'>
                    {t('trackingSection.desc')}
                  </p>
                </div>
                <div className='relative group'>
                  <input
                    className='w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-white placeholder:text-gray-500 focus:ring-primary focus:border-primary transition-all outline-none text-left rtl:text-right'
                    placeholder={t('trackingSection.placeholder')}
                    type='text'
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    onKeyPress={handleTrackingKeyPress}
                  />
                  <button
                    onClick={handleTrack}
                    className='absolute right-3 rtl:right-auto rtl:left-3 top-1/2 -translate-y-1/2 bg-primary hover:bg-sky-500 text-white p-3 rounded-xl transition-all shadow-lg shadow-primary/20 cursor-pointer'
                  >
                    <span className='material-symbols-outlined rtl:rotate-180'>
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className='relative bg-gradient-to-br from-primary to-sky-600 rounded-[2.5rem] p-10 md:p-14 shadow-2xl'>
              <div className='relative z-10 flex flex-col h-full justify-between'>
                <div>
                  <span className='inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-widest mb-4'>
                    {t('appSection.badge')}
                  </span>
                  <h3 className='text-3xl md:text-4xl font-display font-extrabold text-white mb-6'>
                    {t('appSection.title')}
                  </h3>
                  <p className='text-sky-50 mb-10 max-w-md'>
                    {t('appSection.desc')}
                  </p>
                </div>
                <div className='flex flex-wrap gap-4'>
                  <a
                    className='flex items-center gap-3 bg-background-dark text-white px-6 py-3 rounded-2xl border border-white/10 hover:bg-slate-800 transition-all shadow-lg'
                    href='#'
                  >
                    <span className='material-symbols-outlined text-2xl'>
                      phone_iphone
                    </span>
                    <div className='text-left rtl:text-right'>
                      <p className='text-[10px] uppercase font-bold text-gray-400 leading-none'>
                        {t('appSection.downloadOn')}
                      </p>
                      <p className='text-sm font-bold'>
                        {t('appSection.appStore')}
                      </p>
                    </div>
                  </a>
                  <a
                    className='flex items-center gap-3 bg-background-dark text-white px-6 py-3 rounded-2xl border border-white/10 hover:bg-slate-800 transition-all shadow-lg'
                    href='#'
                  >
                    <span className='material-symbols-outlined text-2xl'>
                      robot
                    </span>
                    <div className='text-left rtl:text-right'>
                      <p className='text-[10px] uppercase font-bold text-gray-400 leading-none'>
                        {t('appSection.getItOn')}
                      </p>
                      <p className='text-sm font-bold'>
                        {t('appSection.googlePlay')}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
