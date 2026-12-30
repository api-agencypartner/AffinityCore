/* sample report shown on the laptop and, on small screens, below it */
export default function ReportDash() {
  return (
    <div className="dash">
      <div className="dh">
        <b>Open Payments report</b>
        <span>All years</span>
      </div>
      <div className="k">
        <p>
          <b>16M+</b>
          records
        </p>
        <p>
          <b>$13.18B</b>
          in payments
        </p>
        <p>
          <b>1,800+</b>
          physicians paid over $50K a year
        </p>
      </div>
      <div className="w">
        <div>
          <p className="dash-title">Who was paid most</p>
          <div className="bar">
            <i style={{'--v':"61%"}}>
              <b>61%</b>
            </i>
          </div>
          <p>went through the top 25 companies</p>
        </div>
        <div>
          <p className="dash-title">Where it happened</p>
          <div className="sts">
            {Array.from({ length: 50 }, (_, i) => <i key={i} className={[4, 9, 13, 21, 30, 33, 43].includes(i) ? 'on' : undefined} />)}
          </div>
          <p>7 states made up 49% of the volume</p>
        </div>
      </div>
    </div>
  );
}
