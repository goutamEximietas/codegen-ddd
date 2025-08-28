import React from 'react';
import PropTypes from 'prop-types';

/**
 * ErrorDisplay component shows error messages based on backend error codes.
 *
 * Props:
 * - errorCode: string or number representing the error code
 * - errorMessage: string with the error message
 *
 * Features:
 * - Maps error codes to user-friendly messages
 * - Displays error message with accessible alert role
 */

const errorMessages = {
  400: 'Bad request. Please check your input.',
  401: 'Unauthorized. Please login again.',
  403: 'Forbidden. You do not have access.',
  404: 'Resource not found.',
  429: 'Too many requests. Please try later.',
  500: 'Server error. Please try again later.',
};

const ErrorDisplay = ({ errorCode, errorMessage }) => {
  const message = errorMessages[errorCode] || errorMessage || 'An unknown error occurred.';

  return (
    <div role="alert" style={{ color: 'red' }} aria-live="assertive">
      {message}
    </div>
  );
};

ErrorDisplay.propTypes = {
  errorCode: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  errorMessage: PropTypes.string,
};

ErrorDisplay.defaultProps = {
  errorCode: null,
  errorMessage: '',
};

export default ErrorDisplay;
