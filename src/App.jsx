import { useEffect, useRef, useState } from 'react';
import Navbar from './Navbar.jsx';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

function getPage() {
  const route = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return route === 'plants' || route === 'cart' ? route : 'home';
}

export default function App() {
  const [page, setPage] = useState(getPage);
  const mainRef = useRef(null);
  const initialRender = useRef(true);
  useEffect(() => {
    const updatePage = () => setPage(getPage());
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);
  useEffect(() => {
    document.title = `${page === 'home' ? 'Welcome' : page === 'plants' ? 'Shop Plants' : 'Your Cart'} · Paradise Nursery`;
    window.scrollTo(0, 0);
    if (!initialRender.current) mainRef.current?.focus({ preventScroll: true });
    initialRender.current = false;
  }, [page]);
  return (
    <>
      <a href="#main-content" className="skip-link" onClick={(event) => { event.preventDefault(); mainRef.current?.focus(); }}>Skip to content</a>
      <Navbar page={page} />
      <main id="main-content" ref={mainRef} tabIndex="-1">
        {page === 'home' ? (
          <>
            <section className="landing-hero">
              <div className="hero-inner">
                <div className="hero-copy">
                  <p className="eyebrow"><span className="small-line" /> A little greener, every day</p>
                  <h1>Paradise<br /><em>Nursery.</em></h1>
                  <p className="hero-description">Bring a little paradise home.<br />Find the plants that make your space feel like you.</p>
                  <a className="button button-lime" href="#/plants">Get Started</a>
                  <span className="hero-footnote">18 plants. Endless possibilities.</span>
                </div>
                <AboutUs />
              </div>
            </section>
            <section className="welcome-strip" aria-label="Explore our collections">
              <div><span className="strip-symbol">✳</span><p><strong>A greener kind of everyday</strong><span>Leafy favorites, fragrant finds, and easy-care companions.</span></p></div>
              <a href="#/plants" className="text-link">Explore the collection</a>
            </section>
          </>
        ) : page === 'plants' ? <ProductList /> : <CartItem />}
      </main>
      <footer className="site-footer"><span>Paradise Nursery</span><p>A little greener, every day.</p><small>Demo storefront · Checkout coming soon</small></footer>
    </>
  );
}
