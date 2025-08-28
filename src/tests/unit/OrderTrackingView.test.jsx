import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import OrderTrackingView from '../../components/orderTracking/OrderTrackingView';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
  jest.resetAllMocks();
});

describe('OrderTrackingView', () => {
  test('renders loading and then data', async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ orders: [{ id: 1, status: 'Pending' }] }) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ inventory: { '123': true } }) });

    render(<OrderTrackingView />);

    await waitFor(() => {
      expect(screen.getByText(/Order #1: Pending/i)).toBeInTheDocument();
      expect(screen.getByText(/Product 123: Available/i)).toBeInTheDocument();
    });

    global.fetch.mockRestore();
  });

  test('handles fetch error', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false }));

    render(<OrderTrackingView />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    global.fetch.mockRestore();
  });
});
