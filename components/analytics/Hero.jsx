import Arrow from '@/components/Arrow';

export default function Hero() {
  return (
    <section className="ah" id="top">
      <div
        className="ah-pic"
        data-dots="bars"
        role="img"
        aria-label="A steel plate with square columns that rise from left to right like a three-dimensional bar chart"
      />
      <h1>Data analytics and visualization.</h1>
      <div className="ah-text">
        <p className="lead">
          We turn healthcare data into dashboards, reports and forecasts your teams can act on. Built in Power BI,
          Tableau or Looker, on the systems you already have.
        </p>
        <div className="ah-buttons">
          <a className="btn" href="#talk">
            Talk to a data expert
            <Arrow />
          </a>
          <a className="btn alt" href="#questions">
            See four real answers
          </a>
        </div>
      </div>
    </section>
  );
}
