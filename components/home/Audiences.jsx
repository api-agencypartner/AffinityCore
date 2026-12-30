export default function Audiences() {
  return (
    <section className="wh" id="who">
      <div className="ph" data-dots="desk" data-cover="" role="img" aria-label="A hospital staff member working on records, drawn in white squares" />
      <div className="wt">
        <h2>Healthcare organizations we serve.</h2>
        <div className="wg">
          <div data-photo="w_med">
            <h3>
              <button type="button" aria-pressed="false">MedTech companies</button>
            </h3>
            <p>Product, customer and payment data management.</p>
          </div>
          <div data-photo="w_hosp">
            <h3>
              <button type="button" aria-pressed="false">Hospitals</button>
            </h3>
            <p>Dashboards for departments, stock and compliance.</p>
          </div>
          <div data-photo="w_clin">
            <h3>
              <button type="button" aria-pressed="false">Clinics and medical groups</button>
            </h3>
            <p>KPI reporting for one site or many.</p>
          </div>
          <div data-photo="w_treat">
            <h3>
              <button type="button" aria-pressed="false">Treatment centers</button>
            </h3>
            <p>Secure management of patient and clinical records.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
