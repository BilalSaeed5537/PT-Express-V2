/**
 * Utility functions for data validation
 */

/**
 * Validates if a tracking ID matches the PT-Express format
 * Format: starts with 'SHP-'
 * @param {string} id - The tracking ID to validate
 * @returns {boolean}
 */
export const isValidTrackingId = (id) => {
  if (!id) return false;
  // Must start with SHP- and have a numeric/alphanumeric suffix
  return id.startsWith('SHP-') && id.length > 4;
};

/**
 * Validates Saudi phone number format
 * Format: 9 digits starting with 5 (e.g., 501234567)
 * @param {string} phone
 * @returns {boolean}
 */
export const isValidSaudiPhone = (phone) => {
  const phoneRegex = /^5\d{8}$/;
  return phoneRegex.test(phone);
};

/**
 * Validates password complexity
 * Requirements: 8+ chars, upper, lower, digit, special char
 * @param {string} password
 * @returns {boolean}
 */
export const isValidPassword = (password) => {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};
