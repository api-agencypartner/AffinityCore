const SOURCES = ['Salesforce', 'Oracle', 'IQVIA', 'Snowflake', 'BigQuery', 'Spreadsheets'];

export default function Integration() {
  return (
    <section className="mi" id="integration">
      <div className="mi-type" aria-hidden="true">
        <div className="mi-names">
          {SOURCES.map((s) => (
            <p key={s}>
              <span>{s}</span>
            </p>
          ))}
          <p className="mi-one">
            <span>One connected source</span>
          </p>
        </div>
      </div>
      <div className="mi-text">
        <h2>Data integration.</h2>
        <p>
          Most healthcare teams run on systems that were never designed to talk to each other. Sales keeps customers in
          Salesforce. Orders sit in Oracle. Provider data arrives from IQVIA. The rest lives in spreadsheets on
          somebody’s desktop.
        </p>
        <p>
          We connect those sources and keep them in step. Each one is mapped field by field to your shared model, so
          “Account name”, “Cust_Name” and “Facility” land in the same place. New and changed rows move on a schedule that
          suits the work, from a nightly run to near real time.
        </p>
        <p>
          Every run is checked. If a file arrives late, a column changes or a total does not add up, the run stops and
          the right person is told before the wrong number reaches a report.
        </p>
        <p>
          Your teams keep the tools they know. We work with Salesforce, Oracle, IQVIA, Snowflake, BigQuery and Redshift,
          plus the files your suppliers still send by email.
        </p>
      </div>
    </section>
  );
}
