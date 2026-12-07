import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CustomSelect from './CustomSelect';
import { useCreateShipmentMutation } from '../services/api';
import { showSuccess, showError } from '../utils/toast';
import { isValidSaudiPhone } from '../utils/validation';

const CreateShipment = () => {
  const navigate = useNavigate();
  const { t } = useTranslation('createShipment');
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4; // Extended from 2 to 4 steps

  // API mutation hook
  const [createShipment, { isLoading, isError, error }] =
    useCreateShipmentMutation();

  // Get today's date in YYYY-MM-DD format for drop-off date default
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    // Receiver Information (Step 1)
    receiverName: '',
    receiverPhone: '',
    receiverAddress: '',
    receiverCity: '',
    receiverState: '',
    receiverCountry: 'SA', // Default to Saudi Arabia
    receiverPostalCode: '',
    deliveryNotes: '', // Optional

    // Parcel Details (Step 2)
    packageType: 'box', // Updated options: document/box/other
    weight: '',
    length: '',
    width: '',
    height: '',
    contentsDescription: '',
    numberOfPieces: '1',

    // Shipping Options (Step 3)
    deliverySpeed: 'standard', // standard or express
    paymentType: 'prepaid', // prepaid or cod
    codAmount: '', // Only required if paymentType is 'cod'

    // Drop-Off Details (Step 4)
    dropOffBranch: '',
    dropOffDate: today,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // For phone number, only allow digits and limit to 9 digits starting with 5
    if (name === 'receiverPhone') {
      const cleaned = value.replace(/\D/g, ''); // Remove non-digits
      if (cleaned.length <= 9) {
        setFormData((prev) => ({ ...prev, [name]: cleaned }));
      }
    }
    // For numeric fields (dimensions, pieces, postal code), allow only numbers
    else if (
      ['length', 'width', 'height', 'numberOfPieces', 'receiverPostalCode'].includes(
        name,
      )
    ) {
      const cleaned = value.replace(/\D/g, ''); // Remove non-digits
      setFormData((prev) => ({ ...prev, [name]: cleaned }));
    }
    // For decimal fields (weight, COD amount), allow numbers and decimal point
    else if (['weight', 'codAmount'].includes(name)) {
      const cleaned = value.replace(/[^\d.]/g, ''); // Allow digits and decimal
      setFormData((prev) => ({ ...prev, [name]: cleaned }));
    }
    // All other fields
    else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate Saudi phone number format (9 digits starting with 5)
    if (!isValidSaudiPhone(formData.receiverPhone)) {
      showError(
        t(
          'error.invalidPhone',
          'Phone number must be 9 digits starting with 5 (e.g., 501234567)',
        ),
      );
      return;
    }

    // Validate COD amount if payment type is COD
    if (formData.paymentType === 'cod' && !formData.codAmount) {
      alert(t('error.codRequired', 'COD amount is required when payment type is Cash on Delivery'));
      return;
    }

    try {
      // Map form data to API format aligned with successful Postman test
      const shipmentData = {
        // Receiver Information
        receiverName: formData.receiverName,
        receiverPhone: `+966${formData.receiverPhone}`, // Add +966 prefix
        addressLine: formData.receiverAddress,
        city: formData.receiverCity,
        state: formData.receiverState,
        postalCode: formData.receiverPostalCode,

        // Parcel Details
        packageType: mapPackageType(formData.packageType),
        weight: parseFloat(formData.weight),
        length: parseInt(formData.length),
        width: parseInt(formData.width),
        height: parseInt(formData.height),
        contentsDescription: formData.contentsDescription,
        piecesCount: parseInt(formData.numberOfPieces),

        // Shipping Options
        deliverySpeed: formData.deliverySpeed === 'express' ? 'Express' : 'Standard',
        paymentType: formData.paymentType === 'cod' ? 'Cash on Delivery' : 'Prepaid',
        codAmount: formData.paymentType === 'cod' ? parseFloat(formData.codAmount) : undefined,

        // Drop-Off Details
        dropOffBranchId: parseInt(formData.dropOffBranch),
        dropOffDate: formData.dropOffDate,
      };

      const response = await createShipment(shipmentData).unwrap();

      // Handle success
      console.log('Shipment created successfully:', response);
      showSuccess(
        t('success.message', {
          referenceNumber: response.data.referenceNumber,
        }),
      );

      // Navigate to profile or shipments page
      navigate('/profile');
    } catch (err) {
      // Handle error
      console.error('Failed to create shipment:', err);
      const errorMessage =
        err?.data?.message ||
        t('error.message', 'Failed to create shipment. Please try again.');
      showError(errorMessage);
    }
  };

  // Map frontend package types to backend enum values
  const mapPackageType = (type) => {
    const typeMap = {
      document: 'Document',
      box: 'Box',
      other: 'Other',
    };
    return typeMap[type] || 'Box';
  };

  return (
    <div className='min-h-screen bg-white'>
      {/* Hero Section */}
      <section className='relative pt-32 pb-20 hero-gradient'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <div className='inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6'>
              <span className='text-[10px] font-bold tracking-widest uppercase'>
                {t('badge')}
              </span>
            </div>
            <h1 className='text-5xl md:text-6xl font-display font-extrabold text-white mb-6 leading-tight'>
              {t('title')}{' '}
              <span className='text-primary'>{t('titleHighlight')}</span>
            </h1>
            <p className='text-xl text-gray-100 max-w-2xl mx-auto'>
              {t('description')}
            </p>
          </div>

          {/* Progress Stepper */}
          <div className='max-w-3xl mx-auto mb-8'>
            <div className='flex items-center justify-between'>
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className='flex items-center flex-1'>
                  <div className='flex flex-col items-center flex-1'>
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                        currentStep >= step
                          ? 'bg-primary text-white shadow-lg shadow-primary/30'
                          : 'bg-white/10 text-white/50 border-2 border-white/20'
                      }`}
                    >
                      {currentStep > step ? (
                        <span className='material-symbols-outlined text-xl'>
                          check
                        </span>
                      ) : (
                        step
                      )}
                    </div>
                    <span
                      className={`mt-2 text-xs font-bold uppercase tracking-wider ${
                        currentStep >= step ? 'text-white' : 'text-white/50'
                      }`}
                    >
                      {step === 1
                        ? t('stepper.receiver')
                        : step === 2
                          ? t('stepper.parcel')
                          : step === 3
                            ? t('stepper.shipping')
                            : t('stepper.dropoff')}
                    </span>
                  </div>
                  {step < 4 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 transition-all ${
                        currentStep > step ? 'bg-primary' : 'bg-white/20'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className='py-16' style={{ backgroundColor: '#F0F4F8' }}>
        <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Error Alert */}
          {isError && (
            <div className='mb-6 bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-start gap-3'>
              <span className='material-symbols-outlined text-red-600'>
                error
              </span>
              <div className='flex-1'>
                <h3 className='font-bold text-red-900'>
                  {t('error.title', 'Error Creating Shipment')}
                </h3>
                <p className='text-sm text-red-700 mt-1'>
                  {error?.data?.message ||
                    t(
                      'error.message',
                      'Failed to create shipment. Please try again.',
                    )}
                </p>
              </div>
            </div>
          )}

          <div className='bg-white border-2 border-slate-200 rounded-[3rem] p-8 sm:p-12 lg:p-16 shadow-md'>
            <form onSubmit={handleSubmit}>
              {/* Step 1: Receiver Information */}
              {currentStep === 1 && (
                <div className='space-y-8'>
                  <div className='flex items-center gap-4 mb-8'>
                    <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center'>
                      <span className='material-symbols-outlined text-primary text-2xl'>
                        location_on
                      </span>
                    </div>
                    <div>
                      <h2 className='text-3xl font-display font-extrabold text-gray-900'>
                        {t('receiver.title')}
                      </h2>
                      <p className='text-gray-600 mt-1'>
                        {t('receiver.subtitle')}
                      </p>
                    </div>
                  </div>

                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* Full Name */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.fullName')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='receiverName'
                        value={formData.receiverName}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('receiver.placeholders.fullName')}
                        required
                      />
                    </div>

                    {/* Phone Number */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.phone')} {t('required')}
                      </label>
                      <div className='relative flex'>
                        <div className='flex items-center gap-2 px-4 bg-slate-100 border-2 border-r-0 border-slate-300 rounded-l-xl'>
                          <img
                            alt='Saudi Arabia Flag'
                            className='rounded-sm'
                            src='https://flagcdn.com/w20/sa.png'
                            width='20'
                            height='15'
                          />
                          <span className='text-sm font-bold text-gray-700'>
                            +966
                          </span>
                        </div>
                        <input
                          type='tel'
                          name='receiverPhone'
                          value={formData.receiverPhone}
                          onChange={handleInputChange}
                          className='flex-grow bg-slate-50 border-2 border-slate-300 rounded-r-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                          placeholder={t('receiver.placeholders.phone')}
                          pattern='5[0-9]{8}'
                          title='Phone number must be 9 digits starting with 5'
                          required
                        />
                      </div>
                    </div>

                    {/* City */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.city')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='receiverCity'
                        value={formData.receiverCity}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('receiver.placeholders.city')}
                        required
                      />
                    </div>

                    {/* State/Region */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.state')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='receiverState'
                        value={formData.receiverState}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('receiver.placeholders.state')}
                        required
                      />
                    </div>

                    {/* Country */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.country')} {t('required')}
                      </label>
                      <CustomSelect
                        name='receiverCountry'
                        value={formData.receiverCountry}
                        onChange={handleInputChange}
                        options={[
                          { value: 'SA', label: t('countries.SA') },
                          { value: 'AE', label: t('countries.AE') },
                          { value: 'KW', label: t('countries.KW') },
                          { value: 'QA', label: t('countries.QA') },
                          { value: 'BH', label: t('countries.BH') },
                          { value: 'OM', label: t('countries.OM') },
                        ]}
                        bgColor='bg-slate-50'
                        labelClassName='text-gray-700'
                        required
                      />
                    </div>

                    {/* Postal Code */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.postalCode')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='receiverPostalCode'
                        value={formData.receiverPostalCode}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('receiver.placeholders.postalCode')}
                        maxLength='10'
                        required
                      />
                    </div>

                    {/* Address Line */}
                    <div className='space-y-2 md:col-span-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.address')} {t('required')}
                      </label>
                      <textarea
                        name='receiverAddress'
                        value={formData.receiverAddress}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('receiver.placeholders.address')}
                        rows='3'
                        required
                      />
                    </div>

                    {/* Delivery Notes (Optional) */}
                    <div className='space-y-2 md:col-span-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('receiver.deliveryNotes')}
                      </label>
                      <textarea
                        name='deliveryNotes'
                        value={formData.deliveryNotes}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('receiver.placeholders.deliveryNotes')}
                        rows='2'
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Parcel Details */}
              {currentStep === 2 && (
                <div className='space-y-8'>
                  <div className='flex items-center gap-4 mb-8'>
                    <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center'>
                      <span className='material-symbols-outlined text-primary text-2xl'>
                        package
                      </span>
                    </div>
                    <div>
                      <h2 className='text-3xl font-display font-extrabold text-gray-900'>
                        {t('parcel.title')}
                      </h2>
                      <p className='text-gray-600 mt-1'>
                        {t('parcel.subtitle')}
                      </p>
                    </div>
                  </div>

                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* Package Type */}
                    <CustomSelect
                      label={`${t('parcel.packageType')} ${t('required')}`}
                      name='packageType'
                      value={formData.packageType}
                      onChange={handleInputChange}
                      options={[
                        { value: 'document', label: t('packageTypes.document') },
                        { value: 'box', label: t('packageTypes.box') },
                        { value: 'other', label: t('packageTypes.other') },
                      ]}
                      bgColor='bg-slate-50'
                      labelClassName='text-gray-700'
                      required
                    />

                    {/* Weight */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('parcel.weight')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='weight'
                        value={formData.weight}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('parcel.placeholders.weight')}
                        required
                      />
                    </div>

                    {/* Length */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('parcel.length')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='length'
                        value={formData.length}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('parcel.placeholders.length')}
                        required
                      />
                    </div>

                    {/* Width */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('parcel.width')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='width'
                        value={formData.width}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('parcel.placeholders.width')}
                        required
                      />
                    </div>

                    {/* Height */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('parcel.height')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='height'
                        value={formData.height}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('parcel.placeholders.height')}
                        required
                      />
                    </div>

                    {/* Number of Pieces */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('parcel.numberOfPieces')} {t('required')}
                      </label>
                      <input
                        type='text'
                        name='numberOfPieces'
                        value={formData.numberOfPieces}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('parcel.placeholders.numberOfPieces')}
                        required
                      />
                    </div>

                    {/* Contents Description */}
                    <div className='space-y-2 md:col-span-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('parcel.contentsDescription')} {t('required')}
                      </label>
                      <textarea
                        name='contentsDescription'
                        value={formData.contentsDescription}
                        onChange={handleInputChange}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        placeholder={t('parcel.placeholders.contentsDescription')}
                        rows='3'
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Shipping Options */}
              {currentStep === 3 && (
                <div className='space-y-8'>
                  <div className='flex items-center gap-4 mb-8'>
                    <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center'>
                      <span className='material-symbols-outlined text-primary text-2xl'>
                        local_shipping
                      </span>
                    </div>
                    <div>
                      <h2 className='text-3xl font-display font-extrabold text-gray-900'>
                        {t('shipping.title')}
                      </h2>
                      <p className='text-gray-600 mt-1'>
                        {t('shipping.subtitle')}
                      </p>
                    </div>
                  </div>

                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* Delivery Speed */}
                    <CustomSelect
                      label={`${t('shipping.deliverySpeed')} ${t('required')}`}
                      name='deliverySpeed'
                      value={formData.deliverySpeed}
                      onChange={handleInputChange}
                      options={[
                        {
                          value: 'standard',
                          label: t('deliverySpeeds.standard'),
                        },
                        {
                          value: 'express',
                          label: t('deliverySpeeds.express'),
                        },
                      ]}
                      bgColor='bg-slate-50'
                      labelClassName='text-gray-700'
                      required
                    />

                    {/* Payment Type */}
                    <CustomSelect
                      label={`${t('shipping.paymentType')} ${t('required')}`}
                      name='paymentType'
                      value={formData.paymentType}
                      onChange={handleInputChange}
                      options={[
                        {
                          value: 'prepaid',
                          label: t('paymentTypes.prepaid'),
                        },
                        {
                          value: 'cod',
                          label: t('paymentTypes.cod'),
                        },
                      ]}
                      bgColor='bg-slate-50'
                      labelClassName='text-gray-700'
                      required
                    />

                    {/* COD Amount - Conditional rendering */}
                    {formData.paymentType === 'cod' && (
                      <div className='space-y-2 md:col-span-2'>
                        <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                          {t('shipping.codAmount')} {t('required')}
                        </label>
                        <input
                          type='text'
                          name='codAmount'
                          value={formData.codAmount}
                          onChange={handleInputChange}
                          className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                          placeholder={t('shipping.placeholders.codAmount')}
                          required
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Drop-Off Details */}
              {currentStep === 4 && (
                <div className='space-y-8'>
                  <div className='flex items-center gap-4 mb-8'>
                    <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center'>
                      <span className='material-symbols-outlined text-primary text-2xl'>
                        store
                      </span>
                    </div>
                    <div>
                      <h2 className='text-3xl font-display font-extrabold text-gray-900'>
                        {t('dropoff.title')}
                      </h2>
                      <p className='text-gray-600 mt-1'>
                        {t('dropoff.subtitle')}
                      </p>
                    </div>
                  </div>

                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* Drop-Off Branch */}
                    <CustomSelect
                      label={`${t('dropoff.branch')} ${t('required')}`}
                      name='dropOffBranch'
                      value={formData.dropOffBranch}
                      onChange={handleInputChange}
                      options={[
                        {
                          value: '1',
                          label: t('branches.riyadh_main'),
                        },
                        {
                          value: '2',
                          label: t('branches.riyadh_north'),
                          },
                        {
                          value: '3',
                          label: t('branches.jeddah_main'),
                        },
                        {
                          value: '4',
                          label: t('branches.dammam_main'),
                        },
                      ]}
                      bgColor='bg-slate-50'
                      labelClassName='text-gray-700'
                      required
                    />

                    {/* Drop-Off Date */}
                    <div className='space-y-2'>
                      <label className='text-xs font-bold text-gray-700 uppercase tracking-wider'>
                        {t('dropoff.date')} {t('required')}
                      </label>
                      <input
                        type='date'
                        name='dropOffDate'
                        value={formData.dropOffDate}
                        onChange={handleInputChange}
                        min={today}
                        className='w-full bg-slate-50 border-2 border-slate-300 rounded-xl py-4 px-5 text-gray-900 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-md'
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className='flex items-center justify-between mt-12 pt-8 border-t-2 border-slate-200'>
                <button
                  type='button'
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all ${
                    currentStep === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-slate-100 text-gray-700 hover:bg-slate-200'
                  }`}
                >
                  <span className='material-symbols-outlined'>arrow_back</span>
                  {t('buttons.previous')}
                </button>

                {currentStep < totalSteps ? (
                  <button
                    type='button'
                    onClick={handleNext}
                    className='flex items-center gap-2 bg-primary hover:bg-sky-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/20'
                  >
                    {t('buttons.next')}
                    <span className='material-symbols-outlined'>
                      arrow_forward
                    </span>
                  </button>
                ) : (
                  <button
                    type='submit'
                    disabled={isLoading}
                    className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all shadow-lg ${
                      isLoading
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-primary hover:bg-sky-500 shadow-primary/20'
                    } text-white`}
                  >
                    {isLoading ? (
                      <>
                        <span className='material-symbols-outlined animate-spin'>
                          progress_activity
                        </span>
                        {t('buttons.submitting', 'Submitting...')}
                      </>
                    ) : (
                      <>
                        <span className='material-symbols-outlined'>
                          check_circle
                        </span>
                        {t('buttons.submit')}
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CreateShipment;
