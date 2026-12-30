import Arrow from '@/components/Arrow';

export default function Hero() {
  return (
    <section className="oh" id="top">
      <h1>Data operations services.</h1>
      <div className="oh-text">
        <p className="lead">
          We run the daily data work your team has no time for: backlogs, change requests, product data, checks and
          reports. You get a trained team that works in your own systems.
        </p>
        <div className="oh-buttons">
          <a className="btn" href="#talk">
            Talk to a data expert
            <Arrow />
          </a>
          <a className="btn alt" href="#calculator">
            Estimate your backlog
          </a>
        </div>
      </div>
      <div
        className="oh-pic"
        data-dots="conveyor"
        data-raw="conveyor_side"
        data-raw-fg="#ff6bdc"
        role="img"
        aria-label="A conveyor carries cubes through an inspection gate. One faulty cube, in pink, is pushed onto a side track."
      />
    </section>
  );
}
