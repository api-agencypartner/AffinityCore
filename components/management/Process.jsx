const HEAD = ['Step', 'What we do', 'What we need from you', 'What you get'];
const ROWS = [
  ['Assess', 'Review a sample of your data and count the problems', 'A sample export and one contact person', 'A report of errors, duplicates and gaps'],
  ['Clean', 'Agree the rules, then match, correct and complete records', 'Answers about records only your team can judge', 'Clean data on a copy, with a log of every change'],
  ['Check', 'Compare counts, totals and real records', 'One or two people to review the result', 'A data set your team has approved'],
  ['Hand over', 'Load the data and document the rules', 'A date for the switch', 'The rules, a data dictionary and a backup plan'],
];

export default function Process() {
  return (
    <section className="mpr" id="process">
      <h2>How a project runs.</h2>
      <table>
        <thead>
          <tr>
            {HEAD.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([step, ...cells]) => (
            <tr key={step}>
              <th scope="row">{step}</th>
              {cells.map((c, i) => (
                <td key={c} data-label={HEAD[i + 1]}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="lead">
        Data starts to age the day a project ends. If you want it kept clean, the same team can stay on to run the checks,
        handle change requests and connect new sources.
      </p>
    </section>
  );
}
