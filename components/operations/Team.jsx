export default function Team() {
  return (
    <section className="ot" id="team">
      <div className="ot-head">
        <h2>How our data team joins yours.</h2>
        <p className="lead">
          Hiring specialists takes months and a backlog does not wait. We bring people who already know healthcare data and
          train them on your rules before they touch a live record.
        </p>
      </div>
      <ol>
        <li>
          <p className="ot-when">Weeks 1 and 2</p>
          <h3>Train</h3>
          <p>
            Your systems, terms and approval rules, practiced on a test copy. One team of four was ready in five days. A
            more complex product project took two weeks.
          </p>
        </li>
        <li>
          <p className="ot-when">Months 1 and 2</p>
          <h3>Start small</h3>
          <p>
            Small batches with a full review. In the product project accuracy was 96% at this stage. Every mistake is
            discussed the same week, and the rule behind it is written down so the whole team learns from it.
          </p>
          <b className="scan">96%</b>
        </li>
        <li>
          <p className="ot-when">After that</p>
          <h3>Full pace</h3>
          <p>
            Larger batches, audits every two weeks and a fixed report on volume, speed and errors. Accuracy held at 99% and
            rework fell by 40%. You can grow or shrink the team as the work changes, and coverage around the clock is
            possible when your operation needs it.
          </p>
          <b className="scan">99%</b>
        </li>
      </ol>
    </section>
  );
}
