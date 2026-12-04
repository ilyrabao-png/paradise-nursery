import { useSelector } from 'react-redux';
import { selectTotalQuantity } from './CartSlice.jsx';
import { LeafIcon, CartIcon } from './Icons.jsx';

export default function Navbar({ page }) {
  const count = useSelector(selectTotalQuantity);
  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="brand" href="#/" aria-label="Paradise Nursery home">
          <span className="brand-mark"><LeafIcon /></span>
          <span>Paradise<span className="brand-subtitle">NURSERY</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#/" aria-current={page === 'home' ? 'page' : undefined}>Home</a>
          <a href="#/plants" aria-current={page === 'plants' ? 'page' : undefined}>Plants</a>
          <a className="cart-link" href="#/cart" aria-current={page === 'cart' ? 'page' : undefined} aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
            <CartIcon /><span className="cart-label">Cart</span><span className="cart-count" aria-live="polite" aria-atomic="true">{count}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
