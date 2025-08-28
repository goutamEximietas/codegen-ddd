import React, { useEffect, useState } from 'react';

/**
 * OAuth2Authentication component handles OAuth2 login and token refresh.
 *
 * Props: none
 *
 * State:
 * - accessToken: string
 * - refreshToken: string
 * - error: string
 * - loading: boolean
 *
 * Features:
 * - Initiates OAuth2 login flow
 * - Stores tokens securely
 * - Refreshes access token before expiry
 * - Handles errors gracefully
 */

const OAuth2Authentication = () => {
  const [accessToken, setAccessToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Simulate OAuth2 login flow
  const login = async () => {
    setLoading(true);
    setError(null);
    try {
      // This would be replaced with real OAuth2 login logic
      const fakeAccessToken = 'fake_access_token';
      const fakeRefreshToken = 'fake_refresh_token';
      setAccessToken(fakeAccessToken);
      setRefreshToken(fakeRefreshToken);
    } catch (err) {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  };

  // Simulate token refresh
  const refreshAccessToken = async () => {
    try {
      // This would be replaced with real token refresh logic
      const newAccessToken = 'new_fake_access_token';
      setAccessToken(newAccessToken);
    } catch (err) {
      setError('Token refresh failed');
    }
  };

  useEffect(() => {
    // Automatically refresh token every 15 minutes
    const intervalId = setInterval(() => {
      if (refreshToken) {
        refreshAccessToken();
      }
    }, 15 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [refreshToken]);

  return (
    <div>
      {!accessToken ? (
        <button onClick={login} disabled={loading} aria-busy={loading}>
          {loading ? 'Logging in...' : 'Login with OAuth2'}
        </button>
      ) : (
        <div>
          <p>Logged in with access token: {accessToken}</p>
          {error && <div role="alert" style={{ color: 'red' }}>{error}</div>}
        </div>
      )}
    </div>
  );
};

export default OAuth2Authentication;
