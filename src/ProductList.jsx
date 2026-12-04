import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems } from './CartSlice.jsx';
import plantsArray from './plants.json';
import { assetUrl, formatMoney } from './utils.js';

// Three categories with six distinct plants each. The shared navbar in App.jsx
// stays visible on both this product listing and the CartItem shopping cart.
export default function ProductList() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const [category, setCategory] = useState('All plants');
  const [announcement, setAnnouncement] = useState('');
  const categories = ['All plants', ...plantsArray.map((group) => group.category)];
  const visibleGroups = plantsArray.filter((group) => category === 'All plants' || group.category === category);
  const addPlant = (plant) => {
    dispatch(addItem(plant));
    setAnnouncement(`${plant.name} added to your cart.`);
  };
  return (
    <div className="catalog page-width">
      <div className="page-intro">
        <div><p className="eyebrow">The plant collection</p><h1>Make room for <em>green.</em></h1><p>Meet your next leafy companion. A little something for every space.</p></div>
        <span className="collection-stamp">GROW AT<br /><strong>your own pace</strong></span>
      </div>
      <div className="catalog-toolbar">
        <div className="category-filters" role="group" aria-label="Filter plants by category">
          {categories.map((name) => <button key={name} type="button" className={category === name ? 'filter active' : 'filter'} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
        </div>
        <span className="result-count">{visibleGroups.reduce((sum, group) => sum + group.plants.length, 0)} plants</span>
      </div>
      <p className="cart-announcement" role="status">{announcement || 'A new leaf starts here.'}</p>
      {visibleGroups.map((group) => (
        <section key={group.category} className="plant-category" aria-labelledby={`category-${group.plants[0].id}`}>
          <div className="category-heading"><h2 id={`category-${group.plants[0].id}`}>{group.category}<span>{group.plants.length}</span></h2><p>{group.subtitle}</p></div>
          <div className="product-grid">
            {group.plants.map((plant) => {
              const added = items.some((item) => item.id === plant.id);
              return (
                <article className="plant-card" key={plant.id} aria-label={plant.name}>
                  <div className="plant-photo"><img src={assetUrl(plant.image)} alt={plant.name} loading="lazy" width="600" height="450" />{added && <span className="in-cart-label">In your cart</span>}</div>
                  <div className="plant-card-body">
                    <div className="plant-title"><h3>{plant.name}</h3><span className="plant-price">{formatMoney(plant.priceCents)}</span></div>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-care"><span aria-hidden="true">☼</span> {plant.care}</p>
                    <button type="button" className="button add-button" disabled={added} aria-label={added ? `${plant.name} added to cart` : `Add ${plant.name} to cart`} onClick={() => addPlant(plant)}>{added ? 'Added to Cart' : 'Add to Cart'}<span aria-hidden="true">{added ? '✓' : '+'}</span></button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
      <aside className="catalog-note"><span aria-hidden="true">✳</span><div><strong>Your space. Your pace. Your little paradise.</strong><p>Choose a bright spot, check your plant's light needs, and enjoy watching it grow.</p></div></aside>
    </div>
  );
}
