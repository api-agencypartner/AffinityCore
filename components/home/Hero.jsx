import Arrow from '@/components/Arrow';

export default function Hero() {
  return (
    <section className="scene" id="top">
      <div className="stage">
        <canvas id="field" aria-hidden="true" />
        <div className="hc">
          <h1>We manage and analyze healthcare data.</h1>
          <div className="in">
            <p className="lead">
              Data management, analytics, dashboards and managed data services for hospitals, clinics and MedTech companies.
            </p>
            <div className="bt">
              <a className="btn " href="#talk">
                Talk to a data expert
                <Arrow />
              </a>
              <a className="btn alt" href="#services">Our services</a>
            </div>
          </div>
        </div>
        <div className="stat">
          <b className="scan">16M+</b>
          <p>CMS Open Payments records analyzed for one compliance team</p>
        </div>
        <p className="beat">One team for your data management, analytics and reporting.</p>
      </div>
    </section>
  );
}
