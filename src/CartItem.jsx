import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrementQuantity, incrementQuantity, removeItem, selectCartItems, selectTotalCost, selectTotalQuantity } from './CartSlice.jsx';
import { CartIcon, TrashIcon } from './Icons.jsx';
import { assetUrl, formatMoney } from './utils.js';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalCents = useSelector(selectTotalCost);
  const quantity = useSelector(selectTotalQuantity);
  const [announcement, setAnnouncement] = useState('');
  const dialogRef = useRef(null);
  const checkoutRef = useRef(null);
  const closeCheckout = () => { dialogRef.current?.close(); checkoutRef.current?.focus(); };
  return (
    <div className="cart-page page-width">
      <div className="page-intro"><div><p className="eyebrow">A little paradise in the making</p><h1>Your plant <em>collection.</em></h1><p>{quantity ? `${quantity} ${quantity === 1 ? 'plant' : 'plants'} ready for a place in your home.` : 'Good things start with a little green.'}</p></div></div>
      <p className="sr-only" role="status">{announcement}</p>
      {items.length === 0 ? (
        <section className="empty-cart"><span className="empty-cart-icon"><CartIcon /></span><h2>Your cart is waiting to grow.</h2><p>Discover a new leafy friend, or start a whole windowsill.</p><a className="button" href="#/plants">Continue Shopping</a></section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Plants in your cart">
            <div className="cart-table-heading"><span>Your plants</span><span>Item total</span></div>
            {items.map((item) => (
              <article className="cart-item" key={item.id} aria-label={item.name}>
                <img src={assetUrl(item.image)} alt={item.name} width="130" height="150" />
                <div className="cart-item-info"><h2>{item.name}</h2><p className="unit-price">Unit price: {formatMoney(item.priceCents)}</p>
                  <div className="quantity-controls" role="group" aria-label={`Quantity for ${item.name}`}>
                    <button type="button" aria-label={`Decrease ${item.name} quantity`} disabled={item.quantity <= 1} onClick={() => dispatch(decrementQuantity(item.id))}>−</button>
                    <span className="quantity-value" aria-label={`${item.name} quantity`} aria-live="polite">{item.quantity}</span>
                    <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
                  </div>
                </div>
                <div className="cart-item-end"><strong className="item-total">{formatMoney(item.priceCents * item.quantity)}</strong><button type="button" className="delete-button" aria-label={`Delete ${item.name}`} onClick={() => { dispatch(removeItem(item.id)); setAnnouncement(`${item.name} removed from your cart.`); }}><TrashIcon />Delete</button></div>
              </article>
            ))}
            <a className="continue-link" href="#/plants">Continue Shopping</a>
          </section>
          <aside className="order-summary" aria-labelledby="summary-title"><p className="eyebrow">Your next green chapter</p><h2 id="summary-title">Order summary</h2><div className="summary-line"><span>Total plants</span><span data-testid="total-quantity">{quantity}</span></div><div className="summary-line"><span>Plant subtotal</span><span>{formatMoney(totalCents)}</span></div><div className="summary-total"><span>Total</span><strong data-testid="cart-total" aria-live="polite">{formatMoney(totalCents)}</strong></div><button type="button" className="button checkout-button" ref={checkoutRef} onClick={() => dialogRef.current?.showModal()}>Checkout</button><p className="checkout-note">A little more growing to do.<br />Online checkout is coming soon.</p></aside>
        </div>
      )}
      <dialog className="checkout-dialog" ref={dialogRef} onClick={(event) => { if (event.target === dialogRef.current) closeCheckout(); }} onCancel={(event) => { event.preventDefault(); closeCheckout(); }} aria-labelledby="checkout-title" aria-describedby="checkout-description">
        <span className="dialog-plant" aria-hidden="true">✳</span><p className="eyebrow">Good things are growing</p><h2 id="checkout-title">Coming Soon</h2><p id="checkout-description">We're putting down the final roots. Online checkout will be available soon. No order has been placed.</p><button type="button" className="button" onClick={closeCheckout}>Keep exploring</button>
      </dialog>
    </div>
  );
}
