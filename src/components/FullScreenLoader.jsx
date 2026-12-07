import React from 'react';

const FullScreenLoader = () => {
  return (
    <div className='fixed inset-0 z-[2000] bg-white/80 backdrop-blur-sm flex items-center justify-center'>
      <div className='flex flex-col items-center gap-4'>
        {/* Spinner */}
        <div className='w-14 h-14 border-4 border-primary border-t-transparent rounded-full animate-spin'></div>

        {/* Text */}
        <p className='text-gray-600 font-semibold text-sm'>Please wait...</p>
      </div>
    </div>
  );
};

export default FullScreenLoader;
