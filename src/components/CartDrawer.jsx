import { useEffect, useState } from 'react';
import { CloseIcon, CheckCircleIcon, ClockIcon, MinusIcon, PlusIcon, TrashIcon, BagIcon } from './Icons';

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

const PICKUP_SLOTS = [
  'Today · 10:30 AM',
  'Today · 12:00 PM',
  'Today · 2:30 PM',
  'Tomorrow · 8:30 AM',
];

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [customerName, setCustomerName] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.06;
  const total = subtotal + tax;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const orderNumber = `GC-${Math.floor(4100 + Math.random() * 5800)}`;
    setOrderConfirmation({
      orderNumber,
      name: customerName.trim() || 'Guest',
      pickupSlot,
      total,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    });
    onClear();
    setCustomerName('');
  };

  const handleResetAndClose = () => {
    setOrderConfirmation(null);
    onClose();
  };

  return (
    <div
      className={`drawer-backdrop ${isOpen ? 'open' : ''}`}
      onClick={handleResetAndClose}
      aria-hidden={!isOpen}
    >
      <aside
        className={`cart-drawer ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Your Order Bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div>
            <h3>Your Pickup Bag</h3>
            <p className="drawer-subtitle">Freshly packed at 123 Maple Street</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={handleResetAndClose}
            aria-label="Close order bag"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="drawer-body">
          {orderConfirmation ? (
            <div className="order-confirmation">
              <div className="confirm-icon">
                <CheckCircleIcon />
              </div>
              <span className="kicker">Order Reserved</span>
              <h4>Thank you, {orderConfirmation.name}!</h4>
              <p>
                Your pickup order <strong>#{orderConfirmation.orderNumber}</strong> ({orderConfirmation.itemCount}{' '}
                {orderConfirmation.itemCount === 1 ? 'item' : 'items'}) is queued with our morning bakers.
              </p>
              <div className="confirm-summary">
                <div>
                  <span>Pickup Window</span>
                  <strong>{orderConfirmation.pickupSlot}</strong>
                </div>
                <div>
                  <span>Pay at Counter</span>
                  <strong>{formatPrice(orderConfirmation.total)}</strong>
                </div>
              </div>
              <p className="confirm-note">
                We&apos;ll hold your bakes warm behind the counter for 45 minutes past your window.
              </p>
              <button type="button" className="btn btn-primary btn-block" onClick={handleResetAndClose}>
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">
                <BagIcon />
              </div>
              <h4>Your bag is empty</h4>
              <p>Add warm sourdough loaves, flaky croissants, or treats from our daily menu to reserve for pickup.</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleResetAndClose}
              >
                Explore the Menu
              </button>
            </div>
          ) : (
            <>
              <ul className="cart-items">
                {items.map((item) => (
                  <li key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <span className="cart-item-name">{item.name}</span>
                      <span className="cart-item-unit">{formatPrice(item.price)} each</span>
                    </div>
                    <div className="cart-item-controls">
                      <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <MinusIcon />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <PlusIcon />
                        </button>
                      </div>
                      <span className="cart-item-total">{formatPrice(item.price * item.quantity)}</span>
                      <button
                        type="button"
                        className="remove-item-btn"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form className="checkout-options" onSubmit={handlePlaceOrder}>
                <div className="field-group">
                  <label htmlFor="pickup-slot">
                    <ClockIcon /> Pickup Window
                  </label>
                  <select
                    id="pickup-slot"
                    value={pickupSlot}
                    onChange={(e) => setPickupSlot(e.target.value)}
                  >
                    {PICKUP_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="pickup-name">Name for Pickup</label>
                  <input
                    id="pickup-name"
                    type="text"
                    placeholder="e.g. Hannah Brooks"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div className="cart-totals">
                  <div className="total-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="total-row muted">
                    <span>Est. Tax (6%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className="total-row grand">
                    <span>Due at Pickup</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Reserve Pickup Order · {formatPrice(total)}
                </button>
                <p className="drawer-footnote">No payment needed online — pay when you pick up warm.</p>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
