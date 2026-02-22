/**
 * Format timestamp to a readable date string
 * @param {number} timestamp - Unix timestamp in seconds
 * @param {string} format - Format type ('full', 'short', 'time')
 * @returns {string} Formatted date string
 */
export const formatDate = (timestamp, format = 'full') => {
  const date = new Date(timestamp * 1000);

  if (format === 'full') {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  if (format === 'short') {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }
  if (format === 'time') {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return date.toString();
};

/**
 * Get current day name
 * @returns {string} Day name
 */
export const getCurrentDayName = () => {
  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  return days[new Date().getDay()];
};

/**
 * Get current date formatted
 * @returns {string} Formatted current date
 */
export const getCurrentDate = () => {
  const date = new Date();
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
