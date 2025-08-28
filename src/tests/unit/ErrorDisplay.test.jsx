import React from 'react';
import { render, screen } from '@testing-library/react';
import ErrorDisplay from '../../components/errorHandling/ErrorDisplay';

describe('ErrorDisplay', () => {
  test('displays known error message by code', () => {
    render(<ErrorDisplay errorCode={404} />);
    expect(screen.getByRole('alert')).toHaveTextContent(/Resource not found/i);
  });

  test('displays custom error message', () => {
    render(<ErrorDisplay errorMessage="Custom error" />);
    expect(screen.getByRole('alert')).toHaveTextContent(/Custom error/i);
  });

  test('displays default message for unknown code', () => {
    render(<ErrorDisplay errorCode={999} />);
    expect(screen.getByRole('alert')).toHaveTextContent(/unknown error occurred/i);
  });
});
