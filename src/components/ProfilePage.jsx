import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentUser, logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CustomSelect from './CustomSelect';
import FullScreenLoader from './FullScreenLoader';
import { useLogoutUserMutation, useGetShipmentsQuery } from '../services/api';
import { showSuccess, showError } from '../utils/toast';

const ProfilePage = () => {
  const userData = useSelector(selectCurrentUser);
  const [logoutUser] = useLogoutUserMutation();
  // const { data: shipmentsData, isLoading: isLoadingShipments } =
  //   useGetShipmentsQuery();

  const { data: shipmentsData, isLoading: isLoadingShipments } =
    useGetShipmentsQuery(undefined, {
      skip: !userData?.user || !userData?.token, // Skip if no user or token
    });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { t, i18n } = useTranslation('profile');

  // Extract the nested user object
  const user = userData?.user || userData;
  const userToken = userData?.token;

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      // Call backend logout to deactivate session
      await logoutUser().unwrap();
    } catch (error) {
      console.error('Logout error:', error);
      // Continue with frontend logout even if backend fails
    } finally {
      // Clear frontend state and redirect
      dispatch(logout());
      showSuccess('Logged out successfully');
      navigate('/');
      // Don't reset isLoggingOut - component will unmount anyway
    }
  };

  const shipments = shipmentsData?.data?.shipments || shipmentsData?.data || [];
  const pendingShipmentsCount = shipments.filter(
    (s) => s.status === 'PENDING_APPROVAL' || s.status === 'APPROVED',
  ).length;

  const getStatusDisplay = (status) => {
    switch (status) {
      case 'DELIVERED':
        return {
          label: t('shipments.statuses.delivered'),
          color: 'emerald',
          progress: 100,
          icon: 'check_circle',
        };
      case 'IN_TRANSIT':
        return {
          label: t('shipments.statuses.inTransit'),
          color: 'amber',
          progress: 65,
          icon: 'local_shipping',
        };
      case 'PENDING_APPROVAL':
      case 'APPROVED':
      default:
        return {
          label: t('shipments.statuses.processing'),
          color: 'primary',
          progress: 25,
          icon: 'pending_actions',
        };
    }
  };

  if (isLoggingOut || isLoadingShipments) {
    return <FullScreenLoader />;
  }

  if (!userData || !user) {
    return (
      <div className='min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4'>
        <h2 className='text-3xl font-display font-bold text-gray-900 mb-4'>
          {t('pleaseLogin')}
        </h2>
        <button
          onClick={() => navigate('/login')}
          className='bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-sky-500 transition-all shadow-lg shadow-primary/20'
        >
          {t('goToLogin')}
        </button>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: t('tabs.overview'), icon: 'grid_view' },
    { id: 'orders', label: t('tabs.shipments'), icon: 'local_shipping' },
  ];

  return (
    <div className='min-h-screen bg-slate-50/50 pb-20'>
      {/* Background Header Decoration */}
      <div className='h-[350px] w-full relative overflow-hidden bg-slate-900'>
        <img
          src='https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=2000&q=80'
          alt='Technical Logistics Background'
          className='absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-50/50'></div>
        <div className='absolute inset-0 map-pattern opacity-10'></div>
      </div>

      <div className='max-w-6xl mx-auto px-4 -mt-40 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
          {/* Sidebar Info Card */}
          <div className='lg:col-span-4'>
            <div className='bg-white rounded-[2rem] shadow-md shadow-slate-200/40 p-8 border border-white/80 sticky top-24 text-center'>
              <div className='flex flex-col items-center'>
                <div className='relative group'>
                  <div className='w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-primary to-sky-600 p-1 shadow-2xl transition-transform duration-500 group-hover:scale-105'>
                    <div className='w-full h-full rounded-[2.2rem] bg-white p-1'>
                      <div className='w-full h-full rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary text-5xl font-black'>
                        {user.firstName?.charAt(0) ||
                          user.name?.charAt(0) ||
                          user.email?.charAt(0).toUpperCase() ||
                          'U'}
                      </div>
                    </div>
                  </div>
                  <button className='absolute bottom-1 right-1 rtl:right-auto rtl:left-1 w-10 h-10 bg-white shadow-lg rounded-xl flex items-center justify-center text-gray-500 hover:text-primary hover:scale-110 transition-all border border-gray-100'>
                    <span className='material-symbols-outlined text-xl'>
                      photo_camera
                    </span>
                  </button>
                </div>

                <div className='mt-6'>
                  <h1 className='text-2xl font-display font-black text-gray-900'>
                    {user.firstName && user.lastName
                      ? `${user.firstName} ${user.lastName}`
                      : user.name || user.email?.split('@')[0]}
                  </h1>
                  <p className='text-primary font-bold text-sm tracking-wide mt-1'>
                    {user.roles?.[0]?.toUpperCase() || 'CUSTOMER'}
                  </p>
                  <div className='flex items-center justify-center gap-2 mt-4 py-1.5 px-3 bg-slate-50 rounded-full border border-slate-100'>
                    <span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse'></span>
                    <span className='text-[11px] font-bold text-slate-500 uppercase tracking-tighter'>
                      {t('verifiedAccount')}
                    </span>
                  </div>
                </div>

                <div className='w-full h-px bg-slate-100 my-8'></div>

                <div className='w-full space-y-4'>
                  <div className='flex items-center gap-4 text-left rtl:text-right p-3 rounded-2xl hover:bg-slate-50 transition-colors'>
                    <div className='w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400'>
                      <span className='material-symbols-outlined text-xl'>
                        mail
                      </span>
                    </div>
                    <div>
                      <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest'>
                        {t('email')}
                      </p>
                      <p className='text-sm font-bold text-slate-800 break-all'>
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-4 text-left rtl:text-right p-3 rounded-2xl hover:bg-slate-50 transition-colors'>
                    <div className='w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400'>
                      <span className='material-symbols-outlined text-xl'>
                        phone
                      </span>
                    </div>
                    <div>
                      <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest'>
                        {t('phone')}
                      </p>
                      <p className='text-sm font-bold text-slate-800'>
                        {user.phoneNumber || user.phone || '--'}
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-4 text-left rtl:text-right p-3 rounded-2xl hover:bg-slate-50 transition-colors'>
                    <div className='w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400'>
                      <span className='material-symbols-outlined text-xl'>
                        fingerprint
                      </span>
                    </div>
                    <div>
                      <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest'>
                        {t('clientId')}
                      </p>
                      <p className='text-sm font-bold text-slate-800'>
                        #PTX-{user.id?.toString().padStart(4, '0')}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className='w-full mt-8 py-4 rounded-2xl bg-slate-900 text-white font-black text-sm hover:bg-red-600 transition-all shadow-md shadow-slate-200/40 flex items-center justify-center gap-2 group'
                >
                  <span className='material-symbols-outlined text-xl group-hover:rotate-12 transition-transform rtl:rotate-180 rtl:group-hover:-rotate-12'>
                    logout
                  </span>
                  {t('signOut')}
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className='lg:col-span-8'>
            {/* Tabs Navigation */}
            <div className='bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-white flex mb-8'>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-primary shadow-sm ring-1 ring-slate-100'
                      : 'text-slate-900 hover:text-slate-900 hover:bg-white/40'
                  }`}
                >
                  <span className='material-symbols-outlined text-xl'>
                    {tab.icon}
                  </span>
                  <span className='hidden sm:inline'>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className='space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-left rtl:text-right'>
              {activeTab === 'overview' && (
                <>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <div className='bg-gradient-to-br from-primary to-sky-600 rounded-[2rem] p-8 text-white shadow-md shadow-primary/20 relative overflow-hidden group text-left rtl:text-right'>
                      <div className='absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform'></div>
                      <div className='relative'>
                        <span className='material-symbols-outlined text-4xl mb-4'>
                          account_balance_wallet
                        </span>
                        <h3 className='text-lg font-bold opacity-90'>
                          {t('overview.totalShipments')}
                        </h3>
                        <p className='text-5xl font-black mt-2'>
                          {shipments.length}
                        </p>
                        <button
                          onClick={() => setActiveTab('orders')}
                          className='mt-8 bg-white/20 hover:bg-white/30 backdrop-blur-md px-6 py-2 rounded-xl text-xs font-black transition-all'
                        >
                          {t('overview.viewHistory')}
                        </button>
                      </div>
                    </div>

                    <div className='bg-white rounded-[2rem] p-8 border border-white/80 shadow-md shadow-slate-200/40 relative overflow-hidden group text-left rtl:text-right'>
                      <div className='absolute -right-10 -bottom-10 w-40 h-40 bg-slate-50 rounded-full blur-2xl'></div>
                      <div className='relative'>
                        <div className='w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mb-4'>
                          <span className='material-symbols-outlined text-2xl'>
                            request_quote
                          </span>
                        </div>
                        <h3 className='text-lg font-bold text-slate-800'>
                          {t('overview.pendingQuotes')}
                        </h3>
                        <p className='text-5xl font-black text-slate-900 mt-2'>
                          {pendingShipmentsCount}
                        </p>
                        <button
                          onClick={() => navigate('/create-shipment')}
                          className='mt-8 bg-slate-50 hover:bg-slate-100 px-6 py-2 rounded-xl text-xs font-black text-slate-600 transition-all border border-slate-100'
                        >
                          {t('overview.requestNew')}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className='bg-white rounded-[2.5rem] p-8 border border-white/80 shadow-md shadow-slate-200/40'>
                    <div className='flex items-center justify-between mb-8 px-2'>
                      <h2 className='text-xl font-black text-gray-900'>
                        {t('overview.recentActivity')}
                      </h2>
                      <button className='text-primary text-sm font-black hover:underline px-4 py-2 bg-primary/5 rounded-xl'>
                        {t('overview.viewJournal')}
                      </button>
                    </div>

                    <div className='space-y-6'>
                      <div className='flex items-center gap-4 relative'>
                        <div className='absolute top-10 bottom-[-24px] left-5 rtl:left-auto rtl:right-5 w-px bg-slate-100'></div>
                        <div className='w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100'>
                          <span className='material-symbols-outlined text-xl'>
                            fiber_new
                          </span>
                        </div>
                        <div className='flex-1'>
                          <p className='text-sm font-bold text-gray-800'>
                            {t('overview.verified')}
                          </p>
                          <p className='text-xs text-gray-400 font-medium'>
                            {t('overview.verifiedSub')}
                          </p>
                        </div>
                        <p className='text-xs font-bold text-slate-400 uppercase'>
                          {t('overview.justNow')}
                        </p>
                      </div>

                      <div className='flex items-center gap-4 relative'>
                        <div className='absolute top-10 bottom-[-24px] left-5 rtl:left-auto rtl:right-5 w-px bg-slate-100'></div>
                        <div className='w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-100'>
                          <span className='material-symbols-outlined text-xl'>
                            local_shipping
                          </span>
                        </div>
                        <div className='flex-1'>
                          <p className='text-sm font-bold text-gray-800'>
                            {t('overview.departure')}
                          </p>
                          <p className='text-xs text-gray-400 font-medium'>
                            {t('overview.departureSub')}
                          </p>
                        </div>
                        <p className='text-xs font-bold text-slate-400 uppercase'>
                          {t('overview.2hAgo')}
                        </p>
                      </div>

                      <div className='flex items-center gap-4 relative'>
                        <div className='w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center shrink-0 border border-primary/10'>
                          <span className='material-symbols-outlined text-xl'>
                            login
                          </span>
                        </div>
                        <div className='flex-1'>
                          <p className='text-sm font-bold text-gray-800'>
                            {t('overview.sessionStarted')}
                          </p>
                          <p className='text-xs text-gray-400 font-medium'>
                            {t('overview.sessionSub')}
                          </p>
                        </div>
                        <p className='text-xs font-bold text-slate-400 uppercase'>
                          {t('overview.today')}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'orders' && (
                <div className='bg-white rounded-[2.5rem] p-8 border border-white/80 shadow-md shadow-slate-200/40'>
                  <div className='flex items-center justify-between mb-8 px-4'>
                    <h2 className='text-xl font-black text-gray-900'>
                      {t('shipments.title')}
                    </h2>
                    <div className='flex gap-2'>
                      <button className='p-2.5 rounded-xl bg-slate-50 text-slate-400 border border-slate-100 hover:text-primary transition-all'>
                        <span className='material-symbols-outlined'>
                          filter_list
                        </span>
                      </button>
                      <button className='p-2.5 rounded-xl bg-slate-50 text-slate-400 border border-slate-100 hover:text-primary transition-all'>
                        <span className='material-symbols-outlined'>
                          search
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className='space-y-4'>
                    {shipments.length === 0 ? (
                      <div className='text-center py-20 bg-slate-50/50 rounded-[2rem] border border-dashed border-slate-200'>
                        <span className='material-symbols-outlined text-5xl text-slate-300 mb-4'>
                          inventory_2
                        </span>
                        <p className='text-slate-500 font-bold'>
                          No shipments found
                        </p>
                      </div>
                    ) : (
                      shipments.map((shipment) => {
                        const style = getStatusDisplay(shipment.status);
                        const date = new Date(
                          shipment.createdAt,
                        ).toLocaleDateString(
                          i18n.language === 'ar' ? 'ar-EG' : 'en-US',
                          {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          },
                        );

                        return (
                          <div
                            key={shipment.id}
                            className='group p-6 rounded-[2rem] bg-slate-50/50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/30 transition-all duration-300'
                          >
                            <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
                              <div className='flex items-center gap-6'>
                                <div
                                  className={`w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200 group-hover:bg-primary group-hover:text-white transition-colors text-${style.color}-500 group-hover:text-white`}
                                >
                                  <span className='material-symbols-outlined text-3xl'>
                                    {style.icon}
                                  </span>
                                </div>
                                <div className='text-left rtl:text-right'>
                                  <h4 className='font-black text-gray-900 group-hover:text-primary transition-colors'>
                                    {shipment.referenceNumber}
                                  </h4>
                                  <div className='flex items-center gap-3 mt-1'>
                                    <span className='text-[11px] font-bold text-slate-400 uppercase tracking-widest'>
                                      {date}
                                    </span>
                                    <span className='w-1 h-1 rounded-full bg-slate-200'></span>
                                    <span className='text-[11px] font-bold text-slate-400 uppercase tracking-widest'>
                                      {shipment.deliverySpeed || 'Standard'}
                                    </span>
                                    <span className='w-1 h-1 rounded-full bg-slate-200'></span>
                                    <span className='text-[11px] font-bold text-primary uppercase tracking-widest'>
                                      {style.label}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className='flex-1 md:max-w-[200px]'>
                                <div className='flex items-center justify-between mb-2'>
                                  <span className='text-[11px] font-black text-slate-400 uppercase tracking-tighter'>
                                    {t('shipments.progress')}
                                  </span>
                                  <span className='text-[11px] font-black text-slate-900'>
                                    {style.progress}%
                                  </span>
                                </div>
                                <div className='h-1.5 w-full bg-slate-100 rounded-full overflow-hidden'>
                                  <div
                                    className={`h-full bg-primary rounded-full transition-all duration-1000`}
                                    style={{ width: `${style.progress}%` }}
                                  ></div>
                                </div>
                              </div>

                              <div className='flex items-center justify-between md:justify-end gap-10'>
                                <div className='text-right rtl:text-left'>
                                  <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest'>
                                    {t('shipments.destination')}
                                  </p>
                                  <p className='text-sm font-bold text-slate-800'>
                                    {shipment.deliveryCity}, {shipment.country}
                                  </p>
                                </div>
                                <button
                                  onClick={() =>
                                    navigate(
                                      `/tracking/${shipment.referenceNumber}`,
                                    )
                                  }
                                  className='w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-400 hover:text-primary hover:border-primary/20 hover:shadow-lg transition-all flex items-center justify-center'
                                >
                                  <span className='material-symbols-outlined rtl:rotate-180'>
                                    chevron_right
                                  </span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  <div className='mt-8 pt-8 border-t border-slate-50 flex justify-center'>
                    <button className='text-sm font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-widest'>
                      {t('shipments.older')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
