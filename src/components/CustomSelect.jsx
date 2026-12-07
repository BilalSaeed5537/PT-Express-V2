import React, { useState, useRef, useEffect } from 'react';

const CustomSelect = ({ 
  label, 
  options = [], 
  value, 
  onChange, 
  placeholder = 'Select an option',
  name,
  required = false,
  labelClassName = 'text-gray-400',
  bgColor = 'bg-slate-100'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || '');
  const dropdownRef = useRef(null);

  // Detect if this is for ContactPage (transparent background with floating label)
  const isFloatingLabel = bgColor === 'bg-transparent';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    const optionValue = typeof option === 'string' ? option : option.value;
    setSelectedValue(optionValue);
    setIsOpen(false);
    
    if (onChange) {
      // Create a synthetic event to match native select behavior
      const syntheticEvent = {
        target: {
          name: name,
          value: optionValue
        }
      };
      onChange(syntheticEvent);
    }
  };

  const getDisplayValue = () => {
    if (!selectedValue) return placeholder;
    const selected = options.find(opt => 
      (typeof opt === 'string' ? opt : opt.value) === selectedValue
    );
    return typeof selected === 'string' ? selected : selected?.label || placeholder;
  };

  return (
    <div className="space-y-2" ref={dropdownRef}>
      {label && !isFloatingLabel && (
        <label className={`text-xs font-bold ${labelClassName} uppercase tracking-wider`}>
          {label}
        </label>
      )}
      <div className="relative">
        {/* Hidden native select for form submission */}
        <select
          name={name}
          value={selectedValue}
          onChange={() => {}}
          required={required}
          className="sr-only"
          tabIndex={-1}
        >
          <option value="">{placeholder}</option>
          {options.map((option, index) => (
            <option 
              key={index} 
              value={typeof option === 'string' ? option : option.value}
            >
              {typeof option === 'string' ? option : option.label}
            </option>
          ))}
        </select>

        {/* Custom select button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full ${bgColor} ${
            isFloatingLabel 
              ? 'border-0 border-b-2 border-gray-200 focus:border-primary px-0 py-3 rounded-none' 
              : 'border-2 border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary p-3 rounded-xl shadow-md'
          } text-gray-900 transition-all outline-none cursor-pointer text-left flex items-center justify-between ${!selectedValue ? 'text-gray-400' : ''}`}
        >
          <span>{getDisplayValue()}</span>
          <span className={`material-symbols-outlined text-gray-500 text-2xl transition-transform ${isOpen ? 'rotate-180' : ''}`}>
            expand_more
          </span>
        </button>

        {/* Dropdown menu */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border-2 border-slate-300 rounded-xl shadow-xl max-h-60 overflow-auto">
            {options.map((option, index) => {
              const optionValue = typeof option === 'string' ? option : option.value;
              const optionLabel = typeof option === 'string' ? option : option.label;
              const isSelected = selectedValue === optionValue;

              return (
                <div
                  key={index}
                  onClick={() => handleSelect(option)}
                  className={`px-5 py-3 cursor-pointer transition-colors ${
                    isSelected 
                      ? 'bg-primary text-white font-bold' 
                      : 'hover:bg-slate-100 text-gray-900'
                  }`}
                >
                  {optionLabel}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomSelect;
