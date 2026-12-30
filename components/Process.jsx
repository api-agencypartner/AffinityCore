/* How a project runs. `rows` is [step, what we do, what we need, what you get]. */
const HEAD = ['Step', 'What we do', 'What we need from you', 'What you get'];
export default function Process({ rows, children }) {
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
          {rows.map(([step, ...cells]) => (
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
      <p className="lead">{children}</p>
    </section>
  );
}
