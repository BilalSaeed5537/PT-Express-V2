import { toast } from 'react-toastify';

/**
 * Centralized toast notification utility
 * Provides consistent styling and behavior across the application
 */

const defaultOptions = {
  position: 'top-right',
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

/**
 * Show a success toast notification
 * @param {string} message - The message to display
 * @param {object} options - Optional toast configuration
 */
export const showSuccess = (message, options = {}) => {
  toast.success(message, { ...defaultOptions, ...options });
};

/**
 * Show an error toast notification
 * @param {string} message - The message to display
 * @param {object} options - Optional toast configuration
 */
export const showError = (message, options = {}) => {
  toast.error(message, { ...defaultOptions, ...options });
};

/**
 * Show an info toast notification
 * @param {string} message - The message to display
 * @param {object} options - Optional toast configuration
 */
export const showInfo = (message, options = {}) => {
  toast.info(message, { ...defaultOptions, ...options });
};

/**
 * Show a warning toast notification
 * @param {string} message - The message to display
 * @param {object} options - Optional toast configuration
 */
export const showWarning = (message, options = {}) => {
  toast.warning(message, { ...defaultOptions, ...options });
};

/**
 * Show a generic toast notification
 * @param {string} message - The message to display
 * @param {object} options - Optional toast configuration
 */
export const showToast = (message, options = {}) => {
  toast(message, { ...defaultOptions, ...options });
};

// Export default object with all methods
export default {
  success: showSuccess,
  error: showError,
  info: showInfo,
  warning: showWarning,
  toast: showToast,
};
