import { LeafIcon } from './Icons.jsx';

export default function AboutUs() {
  return (
    <section className="about-panel" aria-labelledby="about-title">
      <LeafIcon className="about-leaf" />
      <p className="eyebrow">A little about us</p>
      <h2 id="about-title">Rooted in a love<br />of growing things.</h2>
      <p>Welcome to Paradise Nursery, where every plant is a new beginning. We help you bring the beauty of the natural world into your everyday spaces.</p>
      <p>From your very first pothos to a sunny windowsill of fragrant herbs, explore plants that suit your home, your light, and your own pace of life.</p>
      <div className="about-signoff">Find your plant. Make yourself at home.</div>
    </section>
  );
}
