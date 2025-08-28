import React, { useEffect, useState } from 'react';

/**
 * OrderTrackingView component displays order status and inventory availability with real-time updates.
 *
 * Props: none
 *
 * State:
 * - orders: array of order objects with status
 * - inventory: object mapping productId to availability
 * - error: string for error messages
 *
 * Features:
 * - Fetches order status and inventory data
 * - Uses WebSocket or polling for real-time updates
 * - Displays loading and error states
 */

const OrderTrackingView = () => {
  const [orders, setOrders] = useState([]);
  const [inventory, setInventory] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders/status');
        if (!res.ok) throw new Error('Failed to fetch orders');
        const data = await res.json();
        if (isMounted) setOrders(data.orders);
      } catch (err) {
        if (isMounted) setError(err.message);
      }
    };

    const fetchInventory = async () => {
      try {
        const res = await fetch('/api/inventory');
        if (!res.ok) throw new Error('Failed to fetch inventory');
        const data = await res.json();
        if (isMounted) setInventory(data.inventory);
      } catch (err) {
        if (isMounted) setError(err.message);
      }
    };

    fetchOrders();
    fetchInventory();

    // Polling every 10 seconds for real-time updates
    const intervalId = setInterval(() => {
      fetchOrders();
      fetchInventory();
    }, 10000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  if (error) {
    return <div role="alert" style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div aria-live="polite">
      <h2>Order Status</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <ul>
          {orders.map(order => (
            <li key={order.id}>
              Order #{order.id}: {order.status}
            </li>
          ))}
        </ul>
      )}

      <h2>Inventory Availability</h2>
      {Object.keys(inventory).length === 0 ? (
        <p>No inventory data available.</p>
      ) : (
        <ul>
          {Object.entries(inventory).map(([productId, available]) => (
            <li key={productId}>
              Product {productId}: {available ? 'Available' : 'Out of stock'}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrderTrackingView;
