import { useEffect, useState, useRef } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { useVerifyEmailMutation } from '../services/api';
import PageLoader from './PageLoader';
import { showSuccess, showError } from '../utils/toast';

const VerifyEmail = () => {
  const [params] = useSearchParams();
  const token = params.get('token');

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [verifyEmail] = useVerifyEmailMutation();
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [verificationError, setVerificationError] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [isNavigating, setIsNavigating] = useState(false);
  const verifyTokenRef = useRef(null);

  useEffect(() => {
    const performVerification = async () => {
      // Prevent double invocation in Strict Mode
      if (!token || verifyTokenRef.current === token) return;
      verifyTokenRef.current = token;

      try {
        const result = await verifyEmail(token).unwrap();

        // Auto-login the user with the returned data
        dispatch(
          login({
            id: result.data.user.id,
            email: result.data.user.email,
            name: result.data.user.email.split('@')[0], // Use email prefix as name
            token: result.data.token,
            role: result.data.user.roles[0]?.name || 'customer',
          }),
        );

        setVerificationSuccess(true);
        showSuccess('Email verified successfully! You are now logged in.');
      } catch (error) {
        console.error('Email verification failed:', error);
        setVerificationError(true);
        showError('Verification failed. The link is invalid or has expired.');
      }
    };

    performVerification();
  }, [token, verifyEmail, dispatch]);

  useEffect(() => {
    if (verificationSuccess && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (verificationSuccess && countdown === 0) {
      // Show loader before navigating
      setIsNavigating(true);
      // Navigate after showing loader for smooth transition
      setTimeout(() => {
        navigate('/');
      }, 500);
    }
  }, [verificationSuccess, countdown, navigate]);

  return (
    <>
      {isNavigating && <PageLoader />}
      <div className='min-h-screen bg-[#F8FAFC] font-sans transition-colors duration-300 flex flex-col'>
        <main className='flex-grow flex items-center justify-center pt-12 pb-20 px-4'>
          <div className='max-w-lg w-full'>
            <div className='bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-8 md:p-12'>
              {/* Success State */}
              {verificationSuccess ? (
                <div className='text-center space-y-6'>
                  <div className='flex justify-center'>
                    <div className='relative'>
                      <div className='w-20 h-20 rounded-full bg-green-100 flex items-center justify-center'>
                        <span className='material-symbols-outlined text-5xl text-green-600'>
                          check_circle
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
                    <h1 className='text-3xl font-display font-extrabold text-gray-900'>
                      Email Verified!
                    </h1>
                    <p className='text-gray-600 text-lg'>
                      Your email has been successfully verified and you are now
                      logged in.
                    </p>
                    <p className='text-gray-500'>
                      Redirecting to home page in{' '}
                      <span className='inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold'>
                        {countdown}
                      </span>{' '}
                      second{countdown !== 1 ? 's' : ''}...
                    </p>
                  </div>
                  <div className='pt-4'>
                    <Link
                      to='/'
                      className='inline-flex items-center gap-2 bg-primary hover:bg-sky-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/20'
                    >
                      <span>Go to Home Now</span>
                      <span className='material-symbols-outlined text-xl'>
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              ) : verificationError ? (
                <div className='text-center space-y-6'>
                  <div className='flex justify-center'>
                    <div className='relative'>
                      <div className='w-20 h-20 rounded-full bg-red-100 flex items-center justify-center'>
                        <span className='material-symbols-outlined text-5xl text-red-600'>
                          error
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className='space-y-3'>
                    <h1 className='text-3xl font-display font-extrabold text-gray-900'>
                      Verification Failed
                    </h1>
                    <p className='text-gray-600 text-lg'>
                      The verification link is invalid or has expired.
                    </p>
                    <div className='bg-red-50 border border-red-200 rounded-xl p-4 mt-4'>
                      <p className='text-sm text-red-800'>
                        Please request a new verification email or contact
                        support if the problem persists.
                      </p>
                    </div>
                  </div>
                  <div className='flex flex-col sm:flex-row gap-3 justify-center pt-4'>
                    <Link
                      to='/create-account'
                      className='inline-flex items-center justify-center gap-2 bg-primary hover:bg-sky-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-primary/20'
                    >
                      <span className='material-symbols-outlined text-xl'>
                        person_add
                      </span>
                      <span>Register Again</span>
                    </Link>
                    <Link
                      to='/'
                      className='inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-xl transition-all'
                    >
                      <span className='material-symbols-outlined text-xl'>
                        home
                      </span>
                      <span>Go to Home</span>
                    </Link>
                  </div>
                </div>
              ) : (
                /* Loading State */
                <div className='text-center space-y-6'>
                  <div className='flex justify-center'>
                    <div className='relative'>
                      <div className='w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center'>
                        <span className='material-symbols-outlined text-5xl text-primary animate-spin'>
                          sync
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className='space-y-3'>
                    <h1 className='text-3xl font-display font-extrabold text-gray-900'>
                      Verifying Your Email
                    </h1>
                    <p className='text-gray-500 text-lg'>
                      Please wait while we verify your email address...
                    </p>
                  </div>
                  <div className='flex justify-center'>
                    <div className='flex gap-2'>
                      <div className='w-2 h-2 rounded-full bg-primary animate-bounce'></div>
                      <div
                        className='w-2 h-2 rounded-full bg-primary animate-bounce'
                        style={{ animationDelay: '0.1s' }}
                      ></div>
                      <div
                        className='w-2 h-2 rounded-full bg-primary animate-bounce'
                        style={{ animationDelay: '0.2s' }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default VerifyEmail;
