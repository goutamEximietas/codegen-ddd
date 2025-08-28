import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OrderSubmissionForm from '../../components/orderSubmission/OrderSubmissionForm';

describe('OrderSubmissionForm', () => {
  test('renders form inputs and submit button', () => {
    render(<OrderSubmissionForm />);
    expect(screen.getByLabelText(/Product ID/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit order/i })).toBeInTheDocument();
  });

  test('validates form inputs', async () => {
    render(<OrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Product ID/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Product ID is required/i);
    });
  });

  test('submits order successfully', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve({}) }));
    render(<OrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Product ID/i), { target: { value: '123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Order submitted successfully/i);
    });
    global.fetch.mockRestore();
  });

  test('handles submission error', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, json: () => Promise.resolve({ message: 'Error occurred' }) }));
    render(<OrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Product ID/i), { target: { value: '123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Error occurred/i);
    });
    global.fetch.mockRestore();
  });
});
