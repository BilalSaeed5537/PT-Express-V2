import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useGetTrackingInfoQuery } from '../services/api';
import { showError } from '../utils/toast';
import { isValidTrackingId } from '../utils/validation';
import FullScreenLoader from './FullScreenLoader';
import { selectCurrentUser } from '../store/authSlice';

const TrackingResults = () => {
  const { t } = useTranslation('tracking');
  const { trackingId: urlTrackingId } = useParams();
  const navigate = useNavigate();
  const userData = useSelector(selectCurrentUser);
  const isLoggedIn = !!(userData?.token);
  const [searchTrackingId, setSearchTrackingId] = useState(urlTrackingId || '');
  const [isInternalSearching, setIsInternalSearching] = useState(false);

  // Only call the API if the user is logged in AND we have a tracking ID
  const { data: apiResponse, error: apiError, isLoading } = useGetTrackingInfoQuery(
    urlTrackingId,
    { skip: !urlTrackingId || !isLoggedIn }
  );

  // The real shipment object from the backend
  const shipment = apiResponse?.data || null;

  // Map backend status to tracking steps
  const getTrackingSteps = (status) => [
    {
      label: t('orderProcessed'),
      completed: true, // always completed if shipment exists
    },
    {
      label: t('inTransit'),
      completed: ['IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED'].includes(status),
    },
    {
      label: t('outForDelivery'),
      completed: ['OUT_FOR_DELIVERY', 'DELIVERED'].includes(status),
    },
    {
      label: t('delivered'),
      completed: status === 'DELIVERED',
    },
  ];

  const getStatusLabel = (status) => {
    const map = {
      PENDING_APPROVAL: t('statuses.pending', 'Pending Approval'),
      APPROVED: t('statuses.approved', 'Approved'),
      ACCEPTED: t('statuses.accepted', 'Accepted'),
      READY_FOR_DISPATCH: t('statuses.readyForDispatch', 'Ready for Dispatch'),
      ASSIGNED_TO_DRIVER: t('statuses.assignedToDriver', 'Assigned to Driver'),
      PICKED_UP: t('statuses.pickedUp', 'Picked Up'),
      IN_TRANSIT: t('inTransit'),
      OUT_FOR_DELIVERY: t('outForDelivery'),
      DELIVERED: t('delivered'),
      RETURNED: t('statuses.returned', 'Returned'),
      CANCELLED: t('statuses.cancelled', 'Cancelled'),
    };
    return map[status] || status;
  };

  // Show error toast for invalid tracking IDs
  useEffect(() => {
    if (urlTrackingId && apiError) {
      showError(
        apiError?.data?.message ||
          t('notFound', 'Shipment not found. Please check the tracking ID.')
      );
    }
  }, [urlTrackingId, apiError, t]);

  const handleSearch = () => {
    if (searchTrackingId.trim()) {
      setIsInternalSearching(true);
      setTimeout(() => {
        navigate(`/tracking/${searchTrackingId.trim()}`);
        setIsInternalSearching(false);
      }, 500);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (isLoading || isInternalSearching) {
    return <FullScreenLoader />;
  }

  return (
    <div className='min-h-screen bg-background-light font-sans transition-colors duration-300'>
      <header className='relative pt-40 pb-20 hero-tracking text-left rtl:text-right'>
        <div className='max-w-4xl mx-auto px-4 text-center'>
          <h1 className='text-3xl md:text-4xl font-display font-extrabold text-white mb-8'>
            {t('title')}
          </h1>
          <div className='bg-white/10 backdrop-blur-xl p-2 rounded-2xl border border-white/20 shadow-2xl max-w-2xl mx-auto'>
            <div className='flex flex-col md:flex-row gap-2'>
              <div className='flex-grow flex items-center px-4'>
                <span className='material-symbols-outlined text-primary mr-3 rtl:mr-0 rtl:ml-3'>
                  barcode_scanner
                </span>
                <input
                  className='w-full bg-transparent border-none text-white focus:ring-0 placeholder:text-gray-300 py-3 text-left rtl:text-right'
                  type='text'
                  value={searchTrackingId}
                  onChange={(e) => setSearchTrackingId(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    t('trackingPlaceholder') || 'Enter tracking ID...'
                  }
                />
              </div>
              <button
                onClick={handleSearch}
                className='bg-primary hover:bg-sky-500 text-white px-8 py-3 rounded-xl font-bold transition-all whitespace-nowrap'
              >
                {t('track')}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 pb-24'>
        {/* ── Login gate: shown when not logged in ── */}
        {!isLoggedIn && urlTrackingId && (
          <div className='bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden text-center p-12'>
            <span className='material-symbols-outlined text-5xl text-primary mb-4 block'>lock</span>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>
              {t('loginRequired', 'Login Required')}
            </h2>
            <p className='text-gray-500 mb-6'>
              {t('loginToTrack', 'Please log in to track your shipment.')}
            </p>
            <button
              onClick={() => navigate('/login')}
              className='bg-primary hover:bg-sky-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20'
            >
              {t('goToLogin', 'Go to Login')}
            </button>
          </div>
        )}

        {/* ── API error: shipment not found ── */}
        {isLoggedIn && urlTrackingId && apiError && (
          <div className='bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden text-center p-12'>
            <span className='material-symbols-outlined text-5xl text-red-400 mb-4 block'>search_off</span>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>
              {t('notFound', 'Shipment Not Found')}
            </h2>
            <p className='text-gray-500'>
              {apiError?.data?.message ||
                t('notFoundDesc', 'No shipment found with that tracking ID. Please double-check and try again.')}
            </p>
          </div>
        )}

        {/* ── No ID entered yet ── */}
        {!urlTrackingId && (
          <div className='bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden text-center p-12'>
            <span className='material-symbols-outlined text-5xl text-primary mb-4 block'>barcode_scanner</span>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>
              {t('enterTrackingId', 'Enter a Tracking ID')}
            </h2>
            <p className='text-gray-500'>
              {t('enterTrackingIdDesc', 'Type your shipment reference number above and press Track.')}
            </p>
          </div>
        )}

        {/* ── Real shipment data ── */}
        {isLoggedIn && shipment && (
          <>
            <div className='bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden text-left rtl:text-right'>
              <div className='p-8 md:p-12'>
                <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12'>
                  <div>
                    <span className='inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-3'>
                      {t('liveStatus')}
                    </span>
                    <h2 className='text-2xl md:text-3xl font-display font-extrabold text-gray-900'>
                      {t('shipmentId')}: {shipment.referenceNumber}
                    </h2>
                  </div>
                  <div className='text-right rtl:text-left'>
                    <p className='text-sm font-bold text-gray-400 uppercase mb-1'>
                      {t('status', 'Status')}
                    </p>
                    <p className='text-xl font-bold text-primary'>
                      {getStatusLabel(shipment.status)}
                    </p>
                  </div>
                </div>

                {/* Progress Steps */}
                <div className='relative py-12'>
                  <div className='absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 hidden md:block'></div>
                  <div className='relative flex flex-col md:flex-row justify-between items-center gap-12 md:gap-0'>
                    {getTrackingSteps(shipment.status).map((step, index) => (
                      <div
                        key={index}
                        className='flex flex-col items-center relative z-10'
                      >
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                            step.completed
                              ? 'step-active shadow-lg shadow-primary/30'
                              : 'step-inactive'
                          }`}
                        >
                          <span className='material-symbols-outlined'>
                            {index === 0 && 'inventory_2'}
                            {index === 1 && 'local_shipping'}
                            {index === 2 && 'home_pin'}
                            {index === 3 && 'verified'}
                          </span>
                        </div>
                        <p
                          className={`font-bold text-sm ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}
                        >
                          {step.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Destination Info */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-gray-100'>
                  <div>
                    <h4 className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-4'>
                      {t('destination')}
                    </h4>
                    <p className='font-bold text-gray-900'>{shipment.deliveryCity || '--'}</p>
                    <p className='text-sm text-gray-500'>{shipment.deliveryAddress || ''}</p>
                  </div>
                  <div>
                    <h4 className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-4'>
                      {t('receiver', 'Receiver')}
                    </h4>
                    <p className='font-bold text-gray-900'>{shipment.receiverName || '--'}</p>
                    <p className='text-sm text-gray-500'>{shipment.receiverPhone || ''}</p>
                  </div>
                  <div>
                    <h4 className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-4'>
                      {t('serviceType')}
                    </h4>
                    <p className='font-bold text-gray-900'>
                      {shipment.logisticsProduct || 'Standard'}
                    </p>
                    <p className='text-sm text-gray-500'>{shipment.paymentType || ''}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status History */}
            {shipment.statusHistory && shipment.statusHistory.length > 0 && (
              <div className='grid grid-cols-1 gap-8 mt-8 text-left rtl:text-right'>
                <div className='bg-white rounded-3xl p-8 border border-gray-100 shadow-xl'>
                  <h3 className='text-xl font-bold text-gray-900 mb-8 flex items-center gap-2'>
                    <span className='material-symbols-outlined text-primary'>history</span>
                    {t('trackingHistory')}
                  </h3>
                  <div className='space-y-8 relative before:absolute before:inset-0 before:left-4 before:w-px before:bg-gray-100 rtl:before:left-auto rtl:before:right-4'>
                    {shipment.statusHistory.map((item, index) => {
                      const date = new Date(item.changedAt).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric',
                      });
                      const time = new Date(item.changedAt).toLocaleTimeString('en-US', {
                        hour: '2-digit', minute: '2-digit',
                      });
                      return (
                        <div key={index} className='relative pl-12 rtl:pl-0 rtl:pr-12'>
                          <div className={`absolute left-2.5 rtl:left-auto rtl:right-2.5 top-1.5 w-3 h-3 rounded-full border-4 border-white z-10 ${
                            index === 0 ? 'bg-primary ring-4 ring-primary/20' : 'bg-gray-300'
                          }`} />
                          <div className='flex flex-col md:flex-row md:justify-between md:items-start'>
                            <div>
                              <p className='font-bold text-gray-900'>
                                {getStatusLabel(item.newStatus)}
                              </p>
                              {item.changedBy?.fullName && (
                                <p className='text-sm text-gray-500'>{item.changedBy.fullName}</p>
                              )}
                            </div>
                            <div className='text-right rtl:text-left mt-1 md:mt-0'>
                              <p className={`text-sm ${index === 0 ? 'font-bold text-gray-900' : 'font-medium text-gray-600'}`}>
                                {date}
                              </p>
                              <p className='text-xs text-gray-400'>{time}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default TrackingResults;
