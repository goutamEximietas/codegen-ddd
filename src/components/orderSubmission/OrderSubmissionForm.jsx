import React, { useState } from 'react';

/**
 * OrderSubmissionForm component allows users to submit orders with validation and idempotency support.
 *
 * Props: none
 *
 * State:
 * - orderData: object containing order details
 * - submitting: boolean indicating submission in progress
 * - error: string for error messages
 * - success: boolean indicating successful submission
 *
 * Features:
 * - Form validation for required fields
 * - Idempotency support via unique client-generated key
 * - Displays success or error messages
 */

const OrderSubmissionForm = () => {
  const [orderData, setOrderData] = useState({ productId: '', quantity: 1 });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Generate a unique idempotency key for each submission attempt
  const generateIdempotencyKey = () => {
    return `idempotency_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const validateForm = () => {
    if (!orderData.productId) {
      setError('Product ID is required');
      return false;
    }
    if (orderData.quantity <= 0) {
      setError('Quantity must be greater than zero');
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    const idempotencyKey = generateIdempotencyKey();

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey
        },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Order submission failed');
      }

      setSuccess(true);
      setOrderData({ productId: '', quantity: 1 });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Order Submission Form">
      <div>
        <label htmlFor="productId">Product ID:</label>
        <input
          id="productId"
          name="productId"
          type="text"
          value={orderData.productId}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>
      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min="1"
          value={orderData.quantity}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>
      <button type="submit" disabled={submitting} aria-busy={submitting}>
        {submitting ? 'Submitting...' : 'Submit Order'}
      </button>
      {error && <div role="alert" style={{ color: 'red' }}>{error}</div>}
      {success && <div role="status" style={{ color: 'green' }}>Order submitted successfully!</div>}
    </form>
  );
};

export default OrderSubmissionForm;
