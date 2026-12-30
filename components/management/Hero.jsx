import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function Hero() {
  return (
    <section className="mh" id="top">
      <h1>Data management services.</h1>
      <div className="mh-text">
        <p className="lead">
          We clean, connect and move healthcare data for hospitals, clinics and MedTech companies. You get one accurate
          record for every customer, product and supplier.
        </p>
        <div className="mh-buttons">
          <a className="btn" href="#talk">
            Talk to a data expert
            <Arrow />
          </a>
          <a className="btn alt" href="#matching">
            Try record matching
          </a>
        </div>
        <a className="mh-proof" href={caseUrl('data-optimization-for-system-migration')}>
          <b>500,000+</b>
          <span>entries cleaned for one migration, with zero critical data errors</span>
          <Arrow />
        </a>
      </div>
      <div
        className="mh-pic"
        data-dots="tray"
        data-raw="tray_loose"
        data-raw-fg="#ff6bdc"
        data-cover=""
        role="img"
        aria-label="A sorting tray filled with equal cubes. Five cubes of the wrong size lie beside it, in pink."
      />
    </section>
  );
}
