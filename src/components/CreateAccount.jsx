import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useRegisterUserMutation } from '../services/api';
import FullScreenLoader from './FullScreenLoader';
import FormInput from './common/FormInput';
import { showError, showSuccess } from '../utils/toast';
import { isValidSaudiPhone, isValidPassword } from '../utils/validation';

const CreateAccount = () => {
  const [registerUser, { isLoading }] = useRegisterUserMutation();
  const { t } = useTranslation('createAccount');
  // The homepage sign-up box sends ?phone=5XXXXXXXX or ?email=… to pre-fill the form
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState(() => ({
    firstName: '',
    lastName: '',
    email: searchParams.get('email') || '',
    phoneNumber: (searchParams.get('phone') || '').replace(/\D/g, '').slice(0, 9),
    password: '',
    confirmPassword: '',
    terms: false,
    privacy: false,
    notRobot: false,
  }));

  const [imagePreview, setImagePreview] = useState(null);
  const [iqamaImage, setIqamaImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');

  // Cleanup image preview URL on unmount or change
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear error when user changes value
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      'firstName',
      'lastName',
      'email',
      'phoneNumber',
      'password',
    ];

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] =
          field === 'phoneNumber'
            ? t('validation.contact')
            : t('validation.required');
      }
    });

    // Saudi phone number validation (9 digits starting with 5)
    if (formData.phoneNumber && !isValidSaudiPhone(formData.phoneNumber)) {
      newErrors.phoneNumber = t('validation.phoneInvalid');
    }

    // Password complexity check
    if (formData.password && !isValidPassword(formData.password)) {
      newErrors.password = t('validation.passComplexity');
    }

    // Password match
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t('validation.passMatch');
    }

    // Checkboxes
    if (!formData.terms) newErrors.terms = t('validation.terms');
    if (!formData.privacy) newErrors.privacy = t('validation.privacy');
    if (!formData.notRobot) newErrors.notRobot = t('validation.notRobot');

    setErrors(newErrors);

    // Mark all as touched
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {},
    );
    setTouched(allTouched);

    return Object.keys(newErrors).length === 0;
  };

  const handleIqamaImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validation
      const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          iqama:
            t('validation.invalidFileType') ||
            'Invalid file type. Only JPG, PNG, and PDF are allowed.',
        }));
        return;
      }

      if (file.size > maxSize) {
        setErrors((prev) => ({
          ...prev,
          iqama:
            t('validation.fileTooLarge') || 'File size must be less than 5MB.',
        }));
        return;
      }

      // Clear previous errors/previews
      if (imagePreview) URL.revokeObjectURL(imagePreview);
      setErrors((prev) => ({ ...prev, iqama: null })); // Clear error

      setIqamaImage(file);
      if (file.type.startsWith('image/')) {
        setImagePreview(URL.createObjectURL(file));
      } else {
        setImagePreview(null); // No preview for PDF
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const data = new FormData();
    data.append('firstName', formData.firstName);
    data.append('lastName', formData.lastName);
    data.append('email', formData.email);
    data.append('phoneNumber', `+966${formData.phoneNumber}`);
    data.append('password', formData.password);

    if (iqamaImage) {
      data.append('iqama', iqamaImage);
    }

    try {
      await registerUser(data).unwrap();
      setRegisteredEmail(formData.email);

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: '',
        terms: false,
        privacy: false,
        notRobot: false,
      });
      setIqamaImage(null);
      setImagePreview(null);
      setErrors({});
      setTouched({});
      showSuccess(t('success.message') || 'Account created successfully!');
      setShowSuccessModal(true);
    } catch (error) {
      showError(error?.data?.message || t('errors.registrationFailed'));
    }
  };

  return (
    <div>
      {isLoading && <FullScreenLoader />}
      <div className='min-h-screen bg-[#F8FAFC] font-sans transition-colors duration-300 flex flex-col'>
        <main className='flex-grow pt-12 pb-20 text-left rtl:text-right'>
          <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
            <Link
              to='/'
              className='inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-6 group'
            >
              <span className='material-symbols-outlined text-xl group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform rtl:rotate-180'>
                arrow_back
              </span>
              <span className='font-semibold'>{t('backToHome')}</span>
            </Link>

            <div className='bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 md:p-12'>
              <div className='mb-10 text-center'>
                <h1 className='text-3xl font-display font-extrabold text-gray-900 mb-2'>
                  {t('title')}
                </h1>
                <p className='text-gray-500'>{t('subtitle')}</p>
              </div>

              <form className='space-y-8' onSubmit={handleSubmit}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  <FormInput
                    id='firstName'
                    name='firstName'
                    label={t('firstName')}
                    value={formData.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('placeholders.firstName')}
                    error={errors.firstName}
                    touched={touched.firstName}
                    required
                  />
                  <FormInput
                    id='lastName'
                    name='lastName'
                    label={t('lastName')}
                    value={formData.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('placeholders.lastName')}
                    error={errors.lastName}
                    touched={touched.lastName}
                    required
                  />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  <FormInput
                    id='email'
                    name='email'
                    label={t('email')}
                    type='email'
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('placeholders.email')}
                    error={errors.email}
                    touched={touched.email}
                    required
                  />
                  <FormInput
                    id='phoneNumber'
                    name='phoneNumber'
                    label={t('phoneNumber')}
                    type='tel'
                    value={formData.phoneNumber}
                    onChange={(e) => {
                      const cleaned = e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 9);
                      handleChange({
                        target: { name: 'phoneNumber', value: cleaned },
                      });
                    }}
                    onBlur={handleBlur}
                    placeholder='5X XXX XXXX'
                    error={errors.phoneNumber}
                    touched={touched.phoneNumber}
                    required
                    prefix={
                      <>
                        <img
                          alt='SA'
                          className='rounded-sm'
                          src='https://flagcdn.com/w20/sa.png'
                          width='20'
                          height='15'
                        />
                        <span className='text-sm font-medium text-gray-600'>
                          +966
                        </span>
                      </>
                    }
                  />
                </div>

                {/* Iqama Upload Section */}
                <div className='space-y-2'>
                  <label className='text-sm font-semibold text-gray-700 block'>
                    {t('iqamaUpload') || 'Upload Iqama/ID'}
                  </label>
                  <div
                    className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
                      errors.iqama
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-300 hover:border-primary bg-gray-50'
                    }`}
                  >
                    <input
                      type='file'
                      id='iqama'
                      name='iqama'
                      onChange={handleIqamaImageChange}
                      accept='.jpg,.jpeg,.png,.pdf'
                      className='hidden'
                    />
                    <label
                      htmlFor='iqama'
                      className='cursor-pointer flex flex-col items-center gap-2'
                    >
                      {imagePreview ? (
                        <div className='relative'>
                          <img
                            src={imagePreview}
                            alt='Iqama Preview'
                            className='h-32 object-contain rounded-lg border border-gray-200'
                          />
                          <div className='mt-2 text-sm text-primary font-medium'>
                            {t('changeFile') || 'Change File'}
                          </div>
                        </div>
                      ) : iqamaImage ? (
                        <div className='flex flex-col items-center'>
                          <span className='material-symbols-outlined text-4xl text-gray-400'>
                            description
                          </span>
                          <span className='text-gray-900 font-medium mt-2'>
                            {iqamaImage.name}
                          </span>
                          <span className='text-sm text-primary mt-1'>
                            {t('changeFile') || 'Change File'}
                          </span>
                        </div>
                      ) : (
                        <>
                          <span className='material-symbols-outlined text-4xl text-gray-400'>
                            cloud_upload
                          </span>
                          <span className='text-gray-600 font-medium'>
                            {t('clickToUpload') ||
                              'Click to upload your Iqama/ID'}
                          </span>
                          <span className='text-xs text-gray-400'>
                            {t('fileConstraints') ||
                              'JPG, PNG or PDF (Max 5MB)'}
                          </span>
                        </>
                      )}
                    </label>
                  </div>
                  {errors.iqama && (
                    <p className='text-xs text-red-500 font-medium'>
                      {errors.iqama}
                    </p>
                  )}
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  <FormInput
                    id='password'
                    name='password'
                    label={t('password')}
                    type='password'
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder='••••••••'
                    error={errors.password}
                    touched={touched.password}
                    required
                  />
                  <FormInput
                    id='confirmPassword'
                    name='confirmPassword'
                    label={t('confirmPassword')}
                    type='password'
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder='••••••••'
                    error={errors.confirmPassword}
                    touched={touched.confirmPassword}
                    required
                  />
                </div>

                <div className='space-y-4'>
                  <div className='space-y-1'>
                    <label className='flex items-start gap-3 cursor-pointer group'>
                      <input
                        name='terms'
                        type='checkbox'
                        className='w-5 h-5 rounded border-gray-300 accent-primary ring-offset-2 transition-all cursor-pointer mt-0.5'
                        checked={formData.terms}
                        onChange={handleChange}
                      />
                      <span className='text-sm text-gray-600'>
                        {t('terms')}{' '}
                        <a
                          className='text-primary font-semibold hover:underline'
                          href='#'
                        >
                          {t('navbar:termsOfUse')}
                        </a>
                      </span>
                    </label>
                    {touched.terms && errors.terms && (
                      <p className='text-xs text-red-500 font-medium pl-8 rtl:pl-0 rtl:pr-8'>
                        {errors.terms}
                      </p>
                    )}
                  </div>

                  <div className='space-y-1'>
                    <label className='flex items-start gap-3 cursor-pointer group'>
                      <input
                        name='privacy'
                        type='checkbox'
                        className='w-5 h-5 rounded border-gray-300 accent-primary ring-offset-2 transition-all cursor-pointer mt-0.5'
                        checked={formData.privacy}
                        onChange={handleChange}
                      />
                      <span className='text-sm text-gray-600'>
                        {t('privacy')}{' '}
                        <a
                          className='text-primary font-semibold hover:underline'
                          href='#'
                        >
                          {t('navbar:privacyPolicy')}
                        </a>
                      </span>
                    </label>
                    {touched.privacy && errors.privacy && (
                      <p className='text-xs text-red-500 font-medium pl-8 rtl:pl-0 rtl:pr-8'>
                        {errors.privacy}
                      </p>
                    )}
                  </div>
                </div>

                <div className='bg-gray-50 border border-gray-200 rounded-xl p-4 max-w-sm'>
                  <div className='flex items-center gap-4'>
                    <label className='flex items-center gap-3 cursor-pointer'>
                      <input
                        name='notRobot'
                        className='w-5 h-5 rounded border-gray-300 accent-primary ring-offset-2 transition-all cursor-pointer'
                        type='checkbox'
                        checked={formData.notRobot}
                        onChange={handleChange}
                      />
                      <span className='text-sm font-bold text-slate-700'>
                        {t('notRobot')}
                      </span>
                    </label>
                    <div className='ml-auto rtl:ml-0 rtl:mr-auto flex flex-col items-center justify-center opacity-80'>
                      <img
                        alt='reCAPTCHA'
                        src='https://www.gstatic.com/recaptcha/api2/logo_48.png'
                        width='24'
                        height='24'
                      />
                      <span className='text-[8px] text-gray-400 mt-1 uppercase font-black tracking-tighter'>
                        reCAPTCHA
                      </span>
                    </div>
                  </div>
                  {touched.notRobot && errors.notRobot && (
                    <p className='text-xs text-red-500 font-medium mt-2'>
                      {errors.notRobot}
                    </p>
                  )}
                </div>

                <button
                  type='submit'
                  disabled={isLoading}
                  className='bg-primary hover:bg-sky-500 text-white font-bold py-4 px-12 rounded-xl transition-all shadow-lg shadow-primary/20 text-lg disabled:opacity-50'
                >
                  {isLoading ? t('creating') : t('signUp')}
                </button>
              </form>

              <div className='mt-8 text-center text-sm text-gray-500'>
                {t('alreadyAccount')}{' '}
                <Link
                  to='/login'
                  className='text-primary font-bold hover:underline'
                >
                  {t('signIn')}
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in'>
          <div className='bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-8 md:p-12 max-w-md mx-4 animate-in zoom-in-95 duration-300'>
            <div className='text-center space-y-6'>
              <div className='flex justify-center'>
                <div className='relative'>
                  <div className='w-20 h-20 rounded-full bg-green-100 flex items-center justify-center'>
                    <span className='material-symbols-outlined text-5xl text-green-600'>
                      mark_email_read
                    </span>
                  </div>
                  <div className='absolute -top-1 -right-1 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center animate-ping opacity-75'>
                    <span className='material-symbols-outlined text-sm text-white'>
                      done
                    </span>
                  </div>
                </div>
              </div>

              <div className='space-y-3'>
                <h2 className='text-3xl font-display font-extrabold text-gray-900'>
                  {t('registrationSuccessful') || 'Registration Successful!'}
                </h2>
                <p className='text-gray-600 text-base'>
                  {t('verificationEmailSent') ||
                    'A verification email has been sent to:'}
                </p>
                <p className='text-primary font-bold text-lg break-all px-4'>
                  {registeredEmail}
                </p>
                <div className='bg-blue-50 border border-blue-200 rounded-xl p-4 mt-4'>
                  <p className='text-sm text-blue-800'>
                    {t('pleaseCheckEmail') ||
                      'Please check your email and click the verification link to activate your account.'}
                  </p>
                </div>
              </div>

              <div className='flex flex-col gap-3 pt-4'>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className='w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-xl transition-all'
                >
                  {t('close') || 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateAccount;
