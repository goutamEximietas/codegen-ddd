import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OAuth2Authentication from '../../components/authentication/OAuth2Authentication';

describe('OAuth2Authentication', () => {
  test('renders login button initially', () => {
    render(<OAuth2Authentication />);
    expect(screen.getByRole('button', { name: /login with oauth2/i })).toBeInTheDocument();
  });

  test('handles login success', async () => {
    render(<OAuth2Authentication />);
    fireEvent.click(screen.getByRole('button', { name: /login with oauth2/i }));
    await waitFor(() => {
      expect(screen.getByText(/logged in with access token/i)).toBeInTheDocument();
    });
  });

  test('displays error on login failure', async () => {
    // Override login to simulate failure
    const originalLogin = OAuth2Authentication.prototype.login;
    OAuth2Authentication.prototype.login = jest.fn(() => { throw new Error('Login failed'); });

    render(<OAuth2Authentication />);
    fireEvent.click(screen.getByRole('button', { name: /login with oauth2/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    OAuth2Authentication.prototype.login = originalLogin;
  });
});
