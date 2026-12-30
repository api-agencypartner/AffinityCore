const ROLES = [
  ['Project lead', 'Your contact person. Agrees scope and dates, answers questions and reports progress.', 'From the first call to the end'],
  ['Data specialists', 'Clean, enter and check records in your systems, following your written rules.', 'Data management, data operations'],
  ['Data engineers', 'Connect sources, build the data model and automate the refresh.', 'Data management, analytics'],
  ['Dashboard developers', 'Turn questions into measures and measures into reports people read.', 'Analytics and visualization'],
  ['Quality reviewers', 'Check samples of finished work, run audits and send feedback to the team.', 'Every project'],
];

export default function Roles() {
  return (
    <section className="br" id="team">
      <div>
        <h2>Who works on your project.</h2>
        <p className="lead">Every project combines the roles it needs. One contact person stays responsible from beginning to end.</p>
      </div>
      <dl>
        {ROLES.map(([role, does, where]) => (
          <div key={role}>
            <dt>{role}</dt>
            <dd>{does}</dd>
            <dd>{where}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
