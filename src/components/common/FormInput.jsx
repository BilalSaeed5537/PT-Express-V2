import React from 'react';

const FormInput = ({
  id,
  name,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  touched,
  required = false,
  maxLength,
  className = '',
  icon,
  prefix,
  onBlur,
  ...props
}) => {
  const hasError = touched && error;

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label
          className='text-sm font-semibold text-gray-700 block'
          htmlFor={id}
        >
          {label} {required && <span className='text-red-500'>*</span>}
        </label>
      )}
      <div className='relative flex items-stretch'>
        {prefix && (
          <div className='flex items-center gap-2 px-4 bg-gray-50 border border-gray-200 border-r-0 rtl:border-r rtl:border-l-0 rounded-l-xl rtl:rounded-l-none rtl:rounded-r-xl whitespace-nowrap transition-colors'>
            {prefix}
          </div>
        )}
        <input
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          type={type}
          maxLength={maxLength}
          className={`flex-1 min-w-0 bg-white border rounded-xl py-3 px-4 text-gray-900 transition-all outline-none focus:ring-2 focus:ring-primary/20 text-left rtl:text-right ${
            prefix ? 'rounded-l-none rtl:rounded-r-none' : ''
          } ${
            hasError
              ? 'border-red-500 focus:border-red-500 z-10'
              : 'border-gray-200 focus:border-primary z-10'
          }`}
          placeholder={placeholder}
          {...props}
        />
        {icon && (
          <div className='absolute right-4 rtl:left-4 text-gray-400'>
            {icon}
          </div>
        )}
      </div>
      {hasError && <p className='text-xs text-red-500 font-medium'>{error}</p>}
    </div>
  );
};

export default FormInput;
