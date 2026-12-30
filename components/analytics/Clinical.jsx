export default function Clinical() {
  return (
    <section className="al" id="clinical">
      <div
        className="al-pic"
        data-dots="w_hosp"
        data-cover=""
        role="img"
        aria-label="Doctors reviewing charts on a large screen, drawn in white squares"
      />
      <div className="al-text">
        <h2>Clinical data management and reporting.</h2>
        <p>
          Clinical data carries more weight than any other kind. A wrong value can affect care, funding or a study. We
          collect patient records, clinical reports and operational figures from the systems your teams already use, check
          them and prepare them for reporting.
        </p>
        <ul>
          <li>
            <h3>For providers</h3>
            <p>Follow outcomes, waiting times and care gaps by department or site, and see which patients missed a follow-up.</p>
          </li>
          <li>
            <h3>For research teams</h3>
            <p>Track study progress and safety signals, and keep a clear record of every change to the data.</p>
          </li>
          <li>
            <h3>For compliance</h3>
            <p>Prepare reports that line up with HIPAA and CMS requirements, with the source of each figure one click away.</p>
          </li>
        </ul>
        <p>
          Protected health information stays separate from business data. Reports use only what they need, and access is
          limited to named people.
        </p>
      </div>
    </section>
  );
}
